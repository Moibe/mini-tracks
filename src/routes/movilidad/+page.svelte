<script lang="ts">
	import { T } from '@threlte/core';

	import Stage from '$lib/three/Stage.svelte';
	import Track from '$lib/three/Track.svelte';
	import PathFollower from '$lib/three/PathFollower.svelte';
	import Person from '$lib/three/Person.svelte';
	import Bicycle from '$lib/three/Bicycle.svelte';
	import Car from '$lib/three/Car.svelte';
	import { makeClosedPolygon } from '$lib/utils/curves';

	function makeRing(
		radius: number,
		jitter = 0.6,
		seed = 0,
		segments = 7
	): [number, number, number][] {
		const pts: [number, number, number][] = [];
		for (let i = 0; i < segments; i++) {
			const a = (i / segments) * Math.PI * 2;
			const r = radius + Math.sin(i * 1.7 + seed) * jitter;
			pts.push([Math.cos(a) * r, 0, Math.sin(a) * r]);
		}
		return pts;
	}

	const pedestrianPoints = makeRing(5.5, 0.4, 0.2);
	const bikePoints = makeRing(8.5, 0.6, 1.1);
	const carPoints = makeRing(11.5, 0.9, 2.3);

	const pedestrianCurve = makeClosedPolygon(pedestrianPoints);
	const bikeCurve = makeClosedPolygon(bikePoints);
	const carCurve = makeClosedPolygon(carPoints);

	const pedestrians = [
		{ color: '#c44536', skinColor: '#d4b896', duration: 18, offset: 0, reversed: false, phase: 0 },
		{ color: '#7d6b48', skinColor: '#a87f5d', duration: 20, offset: 5, reversed: false, phase: 0.3 },
		{ color: '#4a6e7a', skinColor: '#d4b896', duration: 19, offset: 10, reversed: true, phase: 0.6 },
		{ color: '#a8865f', skinColor: '#8a6442', duration: 21, offset: 14, reversed: true, phase: 0.1 }
	];

	const bikes = [
		{
			color: '#5a7670',
			riderColor: '#c44536',
			helmetColor: '#1a1612',
			duration: 11,
			offset: 0,
			reversed: false
		},
		{
			color: '#a86b4a',
			riderColor: '#3d4754',
			helmetColor: '#cd2026',
			duration: 12,
			offset: 4,
			reversed: false
		},
		{
			color: '#3d4f5a',
			riderColor: '#c4ad7d',
			helmetColor: '#2a2a2a',
			duration: 10,
			offset: 7,
			reversed: true
		}
	];

	const cars = [
		{ color: '#c44536', duration: 7.5, offset: 0, reversed: false },
		{ color: '#3d4754', duration: 8.2, offset: 2.5, reversed: false },
		{ color: '#7d6b48', duration: 7.8, offset: 5, reversed: false }
	];

	const personScale = 0.7;

	const allDots = [
		...pedestrianPoints.map((p) => ({ p, key: `ped${p[0]}_${p[2]}` })),
		...bikePoints.map((p) => ({ p, key: `bike${p[0]}_${p[2]}` })),
		...carPoints.map((p) => ({ p, key: `car${p[0]}_${p[2]}` }))
	];
</script>

<svelte:head>
	<title>mini-tracks · movilidad</title>
</svelte:head>

<div class="canvas">
	<Stage
		background="#e8e1ce"
		groundColor="#a99e84"
		size={50}
		fogNear={32}
		fogFar={92}
		keyLightColor="#fff1d4"
		keyLightIntensity={2.4}
		ambientColor="#dcd4be"
		ambientIntensity={0.55}
	>
		<Track curve={pedestrianCurve} radius={0.07} radialSegments={8} color="#c4ad7d" />
		<Track curve={bikeCurve} radius={0.1} radialSegments={8} color="#6b7d6e" />
		<Track curve={carCurve} radius={0.14} radialSegments={10} color="#3a3a3a" />

		{#each allDots as { p, key } (key)}
			<T.Mesh position={[p[0], 0.005, p[2]]} rotation.x={-Math.PI / 2}>
				<T.CircleGeometry args={[0.45, 28]} />
				<T.MeshStandardMaterial color="#ffffff" roughness={0.55} />
			</T.Mesh>
		{/each}

		{#each pedestrians as p, i (`p${i}`)}
			<PathFollower
				curve={pedestrianCurve}
				duration={p.duration}
				offset={p.offset}
				reversed={p.reversed}
			>
				<Person
					color={p.color}
					skinColor={p.skinColor}
					phase={p.phase}
					scale={personScale}
				/>
			</PathFollower>
		{/each}

		{#each bikes as b, i (`bike${i}`)}
			<PathFollower curve={bikeCurve} duration={b.duration} offset={b.offset} reversed={b.reversed}>
				<Bicycle color={b.color} riderColor={b.riderColor} helmetColor={b.helmetColor} />
			</PathFollower>
		{/each}

		{#each cars as c, i (`car${i}`)}
			<PathFollower curve={carCurve} duration={c.duration} offset={c.offset} reversed={c.reversed}>
				<Car color={c.color} />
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
