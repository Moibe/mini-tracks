<script lang="ts">
	import { T, useThrelte } from '@threlte/core';
	import { OrbitControls } from '@threlte/extras';
	import * as THREE from 'three';
	import type { Snippet } from 'svelte';

	type Props = {
		cameraPosition?: [number, number, number];
		cameraTarget?: [number, number, number];
		fov?: number;
		fogColor?: string;
		fogNear?: number;
		fogFar?: number;
		ambientColor?: string;
		ambientIntensity?: number;
		keyLightColor?: string;
		keyLightIntensity?: number;
		rimLightColor?: string;
		rimLightIntensity?: number;
		children?: Snippet;
	};

	let {
		cameraPosition = [20, 20, 20],
		cameraTarget = [0, 0, 0],
		fov = 35,
		fogColor = '#dfe5e8',
		fogNear = 30,
		fogFar = 90,
		ambientColor = '#cfd8e3',
		ambientIntensity = 0.55,
		keyLightColor = '#fff4e0',
		keyLightIntensity = 2.2,
		rimLightColor = '#a8c4d8',
		rimLightIntensity = 0.4,
		children
	}: Props = $props();

	const { renderer } = useThrelte();

	$effect(() => {
		renderer.toneMappingExposure = 1.0;
		renderer.outputColorSpace = THREE.SRGBColorSpace;
	});
</script>

<T.PerspectiveCamera makeDefault position={cameraPosition} {fov} near={0.1} far={200}>
	<OrbitControls
		enableDamping
		dampingFactor={0.08}
		target={cameraTarget}
		maxPolarAngle={Math.PI / 2.1}
		minDistance={3}
		maxDistance={60}
	/>
</T.PerspectiveCamera>

<T.Fog attach="fog" args={[fogColor, fogNear, fogFar]} />

<T.AmbientLight intensity={ambientIntensity} color={ambientColor} />

<T.DirectionalLight
	position={[12, 18, 8]}
	intensity={keyLightIntensity}
	color={keyLightColor}
	castShadow
	shadow.mapSize.width={2048}
	shadow.mapSize.height={2048}
	shadow.camera.near={1}
	shadow.camera.far={60}
	shadow.camera.left={-25}
	shadow.camera.right={25}
	shadow.camera.top={25}
	shadow.camera.bottom={-25}
	shadow.bias={-0.0005}
	shadow.normalBias={0.02}
/>

<T.DirectionalLight position={[-10, 6, -8]} intensity={rimLightIntensity} color={rimLightColor} />

{@render children?.()}
