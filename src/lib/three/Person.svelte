<script lang="ts">
	import { T, useTask } from '@threlte/core';
	import { Edges } from '@threlte/extras';
	import * as THREE from 'three';
	import { untrack } from 'svelte';

	type Props = {
		color?: string;
		skinColor?: string;
		hatColor?: string;
		bobAmount?: number;
		bobSpeed?: number;
		phase?: number;
		detailed?: boolean;
		scale?: number;
	};

	let {
		color = '#c44536',
		skinColor = '#d4b896',
		hatColor = '#3a2e26',
		bobAmount = 0.07,
		bobSpeed = 9,
		phase = 0,
		detailed = false,
		scale = 1
	}: Props = $props();

	let group = $state<THREE.Group | undefined>();
	let leftArm = $state<THREE.Mesh | undefined>();
	let rightArm = $state<THREE.Mesh | undefined>();
	let elapsed = untrack(() => phase);

	useTask((delta) => {
		if (!group) return;
		elapsed += delta;
		group.position.y = Math.abs(Math.sin(elapsed * bobSpeed)) * bobAmount * scale;

		if (leftArm && rightArm) {
			const swing = Math.sin(elapsed * bobSpeed) * 0.35;
			leftArm.rotation.set(swing, 0, 0.18);
			rightArm.rotation.set(-swing, 0, -0.18);
		}
	});
</script>

<T.Group bind:ref={group} {scale}>
	<T.Mesh castShadow position.y={0.45}>
		<T.CapsuleGeometry args={[0.18, 0.45, 4, 8]} />
		<T.MeshStandardMaterial {color} roughness={0.7} />
		<Edges color="#1a1612" thresholdAngle={15} />
	</T.Mesh>

	<T.Mesh castShadow position.y={0.95}>
		<T.SphereGeometry args={[0.17, 14, 10]} />
		<T.MeshStandardMaterial color={skinColor} roughness={0.85} />
		<Edges color="#1a1612" thresholdAngle={15} />
	</T.Mesh>

	{#if detailed}
		<T.Mesh bind:ref={leftArm} castShadow position={[-0.22, 0.55, 0]}>
			<T.CapsuleGeometry args={[0.06, 0.36, 4, 6]} />
			<T.MeshStandardMaterial {color} roughness={0.7} />
			<Edges color="#1a1612" thresholdAngle={15} />
		</T.Mesh>

		<T.Mesh bind:ref={rightArm} castShadow position={[0.22, 0.55, 0]}>
			<T.CapsuleGeometry args={[0.06, 0.36, 4, 6]} />
			<T.MeshStandardMaterial {color} roughness={0.7} />
			<Edges color="#1a1612" thresholdAngle={15} />
		</T.Mesh>

		<T.Mesh castShadow position={[0, 1.13, 0]}>
			<T.CylinderGeometry args={[0.21, 0.18, 0.06, 16]} />
			<T.MeshStandardMaterial color={hatColor} roughness={0.85} />
			<Edges color="#0a0808" thresholdAngle={15} />
		</T.Mesh>
		<T.Mesh castShadow position={[0, 1.21, 0]}>
			<T.CylinderGeometry args={[0.13, 0.13, 0.16, 16]} />
			<T.MeshStandardMaterial color={hatColor} roughness={0.85} />
			<Edges color="#0a0808" thresholdAngle={15} />
		</T.Mesh>
	{/if}
</T.Group>
