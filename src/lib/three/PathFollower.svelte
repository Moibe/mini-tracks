<script lang="ts">
	import { T, useTask } from '@threlte/core';
	import * as THREE from 'three';
	import { untrack, type Snippet } from 'svelte';
	import { linear, type Easing } from '$lib/utils/easing';

	type Props = {
		curve: THREE.Curve<THREE.Vector3>;
		duration?: number;
		offset?: number;
		easing?: Easing;
		paused?: boolean;
		reversed?: boolean;
		children: Snippet;
	};

	let {
		curve,
		duration = 8,
		offset = 0,
		easing = linear,
		paused = false,
		reversed = false,
		children
	}: Props = $props();

	let group = $state<THREE.Group | undefined>();
	let elapsed = untrack(() => ((offset % duration) + duration) % duration);

	const pos = new THREE.Vector3();
	const tangent = new THREE.Vector3();
	const target = new THREE.Vector3();

	useTask((delta) => {
		if (!group) return;
		if (!paused) elapsed = (((elapsed + delta) % duration) + duration) % duration;

		const tRaw = elapsed / duration;
		const tFlow = reversed ? 1 - tRaw : tRaw;
		const t = Math.min(Math.max(easing(tFlow), 0), 1);

		curve.getPointAt(t, pos);
		curve.getTangentAt(t, tangent);
		if (reversed) tangent.negate();

		group.position.copy(pos);
		target.copy(pos).add(tangent);
		group.lookAt(target);
	});
</script>

<T.Group bind:ref={group}>
	{@render children()}
</T.Group>
