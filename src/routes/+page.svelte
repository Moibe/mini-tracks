<script lang="ts">
	import { T } from '@threlte/core';

	import Stage from '$lib/three/Stage.svelte';
	import Track from '$lib/three/Track.svelte';
	import PathFollower from '$lib/three/PathFollower.svelte';
	import Locomotive from '$lib/three/Locomotive.svelte';
	import Wagon from '$lib/three/Wagon.svelte';
	import { makeClosedPolygon } from '$lib/utils/curves';

	const trackPoints: [number, number, number][] = [
		[-8, 0.5, -6],
		[-2, 0.5, -9],
		[6, 0.5, -7],
		[9, 0.5, -1],
		[7, 0.5, 6],
		[1, 0.5, 8],
		[-5, 0.5, 7],
		[-9, 0.5, 2]
	];
	const trackCurve = makeClosedPolygon(trackPoints);

	const trainDuration = 9;
	const locoToWagonGap = 0.32;
	const wagonToWagonGap = 0.27;
</script>

<svelte:head>
	<title>mini-tracks · trenes</title>
</svelte:head>

<div class="canvas">
	<Stage>
		<Track curve={trackCurve} />

		{#each trackPoints as p, i (i)}
			<T.Mesh position={[p[0], 0.005, p[2]]} rotation.x={-Math.PI / 2}>
				<T.CircleGeometry args={[0.7, 32]} />
				<T.MeshStandardMaterial color="#ffffff" roughness={0.55} />
			</T.Mesh>
		{/each}

		<PathFollower curve={trackCurve} duration={trainDuration} offset={0}>
			<Locomotive />
		</PathFollower>
		<PathFollower curve={trackCurve} duration={trainDuration} offset={-locoToWagonGap}>
			<Wagon />
		</PathFollower>
		<PathFollower
			curve={trackCurve}
			duration={trainDuration}
			offset={-(locoToWagonGap + wagonToWagonGap)}
		>
			<Wagon />
		</PathFollower>
	</Stage>
</div>

<style>
	.canvas {
		position: fixed;
		inset: 0;
	}
</style>
