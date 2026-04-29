<script lang="ts">
	import { T } from '@threlte/core';
	import { Edges } from '@threlte/extras';
	import * as THREE from 'three';

	import Stage from '$lib/three/Stage.svelte';
	import PathFollower from '$lib/three/PathFollower.svelte';
	import Track from '$lib/three/Track.svelte';
	import { makeClosedCurve } from '$lib/utils/curves';

	const center: [number, number, number] = [0, 0, 0];
	const satellites: [number, number, number][] = [
		[8, 0, 0],
		[-4, 0, 7],
		[-4, 0, -7]
	];
	const satelliteColors = ['#7d6b48', '#5a7670', '#a86b4a'];

	function makeFlowCurve(sat: [number, number, number]): THREE.CatmullRomCurve3 {
		const [sx, , sz] = sat;
		const [cx, , cz] = center;
		const dx = sx - cx;
		const dz = sz - cz;
		const len = Math.hypot(dx, dz);
		const ux = dx / len;
		const uz = dz / len;
		const px = -uz;
		const pz = ux;
		const off = 0.85;
		const mx = (cx + sx) / 2;
		const mz = (cz + sz) / 2;

		return makeClosedCurve([
			[cx + 1.5 * ux, 1.05, cz + 1.5 * uz],
			[mx + px * off, 1.6, mz + pz * off],
			[sx - 1.3 * ux, 1.05, sz - 1.3 * uz],
			[mx - px * off, 1.6, mz - pz * off]
		]);
	}

	const flows = satellites.map((s, i) => ({
		curve: makeFlowCurve(s),
		duration: 6.2 + i * 0.7
	}));

	const coinsPerFlow = 4;

	function makeDollarTexture(): THREE.Texture {
		const canvas = document.createElement('canvas');
		canvas.width = 128;
		canvas.height = 128;
		const ctx = canvas.getContext('2d');
		if (!ctx) return new THREE.Texture();
		ctx.fillStyle = '#ffffff';
		ctx.fillRect(0, 0, 128, 128);
		ctx.fillStyle = '#1a1612';
		ctx.font = 'bold 92px Georgia, serif';
		ctx.textAlign = 'center';
		ctx.textBaseline = 'middle';
		ctx.fillText('$', 64, 70);
		const tex = new THREE.CanvasTexture(canvas);
		tex.colorSpace = THREE.SRGBColorSpace;
		tex.anisotropy = 8;
		return tex;
	}

	const dollarTexture = makeDollarTexture();
</script>

<svelte:head>
	<title>mini-tracks · dinero</title>
</svelte:head>

<div class="canvas">
	<Stage
		background="#e2dcc8"
		groundColor="#a09574"
		size={50}
		fogNear={30}
		fogFar={92}
		keyLightColor="#fff5dd"
	>
		<T.Mesh castShadow receiveShadow position={[center[0], 1.2, center[2]]}>
			<T.BoxGeometry args={[2.6, 2.4, 2.6]} />
			<T.MeshStandardMaterial color="#3d4754" roughness={0.7} />
			<Edges color="#1a1612" thresholdAngle={15} />
		</T.Mesh>
		<T.Mesh castShadow receiveShadow position={[center[0], 2.85, center[2]]}>
			<T.BoxGeometry args={[1.8, 0.9, 1.8]} />
			<T.MeshStandardMaterial color="#2d3540" roughness={0.7} />
			<Edges color="#1a1612" thresholdAngle={15} />
		</T.Mesh>

		{#each satellites as s, i (i)}
			<T.Mesh castShadow receiveShadow position={[s[0], 0.7, s[2]]}>
				<T.BoxGeometry args={[1.5, 1.4, 1.5]} />
				<T.MeshStandardMaterial color={satelliteColors[i]} roughness={0.7} />
				<Edges color="#1a1612" thresholdAngle={15} />
			</T.Mesh>
		{/each}

		{#each flows as flow, i (i)}
			<Track curve={flow.curve} radius={0.04} radialSegments={4} color="#6b5a3a" />
		{/each}

		{#each flows as flow, i (`flow${i}`)}
			{#each Array(coinsPerFlow) as _, j (`flow${i}-${j}`)}
				{@const silver = (i + j) % 2 === 0}
				<PathFollower
					curve={flow.curve}
					duration={flow.duration}
					offset={(j / coinsPerFlow) * flow.duration}
				>
					<T.Mesh castShadow>
						<T.CylinderGeometry args={[0.24, 0.24, 0.06, 28]} />
						<T.MeshStandardMaterial
							color={silver ? '#dadada' : '#dcb874'}
							roughness={silver ? 0.3 : 0.32}
							metalness={silver ? 0.85 : 0.78}
							map={dollarTexture}
						/>
						<Edges color={silver ? '#3d3d3d' : '#5a4520'} thresholdAngle={15} />
					</T.Mesh>
				</PathFollower>
			{/each}
		{/each}
	</Stage>
</div>

<style>
	.canvas {
		position: fixed;
		inset: 0;
	}
</style>
