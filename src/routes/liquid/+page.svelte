<script lang="ts">
	import { T } from '@threlte/core';

	import Stage from '$lib/three/Stage.svelte';
	import Track from '$lib/three/Track.svelte';
	import PathFollower from '$lib/three/PathFollower.svelte';
	import { makeClosedPolygon } from '$lib/utils/curves';

	const pipePoints: [number, number, number][] = [
		[-8, 0.5, -6],
		[-2, 0.5, -9],
		[6, 0.5, -7],
		[9, 0.5, -1],
		[7, 0.5, 6],
		[1, 0.5, 8],
		[-5, 0.5, 7],
		[-9, 0.5, 2]
	];
	const pipeCurve = makeClosedPolygon(pipePoints);

	const dropletCount = 40;
	const dropletDuration = 7.5;
</script>

<svelte:head>
	<title>mini-tracks · líquido</title>
</svelte:head>

<div class="canvas">
	<Stage
		background="#d6dde2"
		groundColor="#9ca096"
		fogNear={28}
		fogFar={88}
		ambientColor="#c4cbd1"
		ambientIntensity={0.6}
	>
		<Track
			curve={pipeCurve}
			radius={0.46}
			radialSegments={24}
			color="#4a525c"
			opacity={0.42}
			roughness={0.22}
			metalness={0.65}
		/>

		{#each pipePoints as p, i (i)}
			<T.Mesh castShadow position={p}>
				<T.SphereGeometry args={[0.6, 20, 14]} />
				<T.MeshStandardMaterial color="#3a4048" roughness={0.4} metalness={0.65} />
			</T.Mesh>
		{/each}

		{#each Array(dropletCount) as _, i (i)}
			<PathFollower
				curve={pipeCurve}
				duration={dropletDuration}
				offset={(i / dropletCount) * dropletDuration}
			>
				<T.Mesh>
					<T.SphereGeometry args={[0.22, 16, 12]} />
					<T.MeshStandardMaterial
						color="#5b8a9a"
						roughness={0.18}
						metalness={0.15}
						emissive="#0e2a36"
						emissiveIntensity={0.35}
					/>
				</T.Mesh>
			</PathFollower>
		{/each}
	</Stage>
</div>

<style>
	.canvas {
		position: fixed;
		inset: 0;
	}
</style>
