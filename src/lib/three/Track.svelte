<script lang="ts">
	import { T } from '@threlte/core';
	import * as THREE from 'three';

	type Props = {
		curve: THREE.Curve<THREE.Vector3>;
		tubularSegments?: number;
		radius?: number;
		radialSegments?: number;
		color?: string;
		opacity?: number;
		roughness?: number;
		metalness?: number;
	};

	let {
		curve,
		tubularSegments = 200,
		radius = 0.18,
		radialSegments = 8,
		color = '#6f6657',
		opacity = 1,
		roughness = 0.7,
		metalness = 0.05
	}: Props = $props();

	const geometry = $derived(
		new THREE.TubeGeometry(
			curve as THREE.CatmullRomCurve3,
			tubularSegments,
			radius,
			radialSegments,
			(curve as THREE.CatmullRomCurve3).closed ?? false
		)
	);

	const isTransparent = $derived(opacity < 1);
</script>

<T.Mesh receiveShadow castShadow={!isTransparent} geometry={geometry}>
	<T.MeshStandardMaterial
		{color}
		{roughness}
		{metalness}
		transparent={isTransparent}
		{opacity}
		side={isTransparent ? THREE.DoubleSide : THREE.FrontSide}
		depthWrite={!isTransparent}
	/>
</T.Mesh>
