<script lang="ts">
	import { T } from '@threlte/core';
	import { Grid } from '@threlte/extras';

	type Props = {
		size?: number;
		groundColor?: string;
		showGrid?: boolean;
		gridCellColor?: string;
		gridSectionColor?: string;
	};

	let {
		size = 60,
		groundColor = '#c9c1ad',
		showGrid = true,
		gridCellColor = '#a39b87',
		gridSectionColor = '#7d7565'
	}: Props = $props();
</script>

<T.Mesh receiveShadow rotation.x={-Math.PI / 2} position.y={0}>
	<T.PlaneGeometry args={[size, size]} />
	<T.MeshStandardMaterial color={groundColor} roughness={0.95} metalness={0} />
</T.Mesh>

{#if showGrid}
	<Grid
		cellSize={1}
		cellColor={gridCellColor}
		sectionSize={5}
		sectionColor={gridSectionColor}
		sectionThickness={1.2}
		cellThickness={0.6}
		fadeDistance={45}
		fadeStrength={1.4}
		infiniteGrid={false}
		gridSize={[size, size]}
		position.y={0.001}
	/>
{/if}
