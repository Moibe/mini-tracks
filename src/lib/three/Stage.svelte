<script lang="ts">
	import { Canvas, T } from '@threlte/core';
	import * as THREE from 'three';
	import type { Snippet } from 'svelte';
	import Scene from './Scene.svelte';
	import World from './World.svelte';
	import { settings } from '$lib/stores/settings.svelte';

	type Props = {
		background?: string;
		groundColor?: string;
		size?: number;
		showGrid?: boolean | undefined;
		gridCellColor?: string;
		gridSectionColor?: string;
		fogColor?: string;
		fogNear?: number;
		fogFar?: number;
		cameraPosition?: [number, number, number];
		cameraTarget?: [number, number, number];
		ambientColor?: string;
		ambientIntensity?: number;
		keyLightColor?: string;
		keyLightIntensity?: number;
		rimLightColor?: string;
		rimLightIntensity?: number;
		children: Snippet;
	};

	let {
		background = '#dfe5e8',
		groundColor = '#c9c1ad',
		size = 40,
		showGrid,
		gridCellColor,
		gridSectionColor,
		fogColor,
		fogNear,
		fogFar,
		cameraPosition,
		cameraTarget,
		ambientColor,
		ambientIntensity,
		keyLightColor,
		keyLightIntensity,
		rimLightColor,
		rimLightIntensity,
		children
	}: Props = $props();
</script>

<Canvas
	shadows={THREE.PCFShadowMap}
	toneMapping={THREE.ACESFilmicToneMapping}
	colorManagementEnabled
>
	<Scene
		fogColor={fogColor ?? background}
		{fogNear}
		{fogFar}
		{cameraPosition}
		{cameraTarget}
		{ambientColor}
		{ambientIntensity}
		{keyLightColor}
		{keyLightIntensity}
		{rimLightColor}
		{rimLightIntensity}
	>
		<T.Color attach="background" args={[background]} />
		<World
			{size}
			{groundColor}
			showGrid={showGrid ?? settings.grid}
			{gridCellColor}
			{gridSectionColor}
		/>
		{@render children()}
	</Scene>
</Canvas>
