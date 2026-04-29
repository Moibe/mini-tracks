<script lang="ts">
	import { T } from '@threlte/core';

	import Stage from '$lib/three/Stage.svelte';
	import Track from '$lib/three/Track.svelte';
	import PathFollower from '$lib/three/PathFollower.svelte';
	import Pylon from '$lib/three/Pylon.svelte';
	import Postprocessing from '$lib/three/Postprocessing.svelte';
	import { makeClosedPolygon } from '$lib/utils/curves';

	const cableY = 4.5;
	const nodes: [number, number, number][] = [
		[-9, 0, -6],
		[4, 0, -7],
		[9, 0, 0],
		[0, 0, 8],
		[-9, 0, 0]
	];
	const cablePoints = nodes.map(
		([x, , z]) => [x, cableY, z] as [number, number, number]
	);
	const cableCurve = makeClosedPolygon(cablePoints);

	const pulseCount = 5;
	const pulseDuration = 3.4;
</script>

<svelte:head>
	<title>mini-tracks · electricidad</title>
</svelte:head>

<div class="canvas">
	<Stage
		background="#222731"
		groundColor="#363b46"
		gridCellColor="#4d5564"
		gridSectionColor="#6b768a"
		fogNear={20}
		fogFar={75}
		keyLightColor="#dde0e8"
		keyLightIntensity={1.4}
		ambientColor="#3d4452"
		ambientIntensity={0.45}
		rimLightColor="#5a6b88"
		rimLightIntensity={0.3}
	>
		<Track curve={cableCurve} radius={0.06} radialSegments={6} color="#16181d" />

		{#each nodes as p, i (i)}
			<T.Group position={p}>
				<Pylon detailed />
			</T.Group>
		{/each}

		{#each Array(pulseCount) as _, i (i)}
			<PathFollower
				curve={cableCurve}
				duration={pulseDuration}
				offset={(i / pulseCount) * pulseDuration}
			>
				<T.Mesh scale={[0.18, 0.18, 0.55]}>
					<T.SphereGeometry args={[1, 16, 12]} />
					<T.MeshStandardMaterial
						color="#bef2ff"
						emissive="#7eddff"
						emissiveIntensity={3.5}
						roughness={0.15}
						metalness={0}
					/>
				</T.Mesh>
			</PathFollower>
		{/each}

		<Postprocessing />
	</Stage>
</div>

<style>
	.canvas {
		position: fixed;
		inset: 0;
	}
</style>
