<script lang="ts">
	import { T } from '@threlte/core';
	import { Edges } from '@threlte/extras';

	type Props = {
		color?: string;
	};

	let { color = '#7d6b48' }: Props = $props();

	const wheelPositions: [number, number, number][] = [
		[0.36, 0.16, 0.42],
		[-0.36, 0.16, 0.42],
		[0.36, 0.16, -0.42],
		[-0.36, 0.16, -0.42]
	];
</script>

<T.Group>
	<T.Mesh castShadow position.y={0.4}>
		<T.BoxGeometry args={[0.7, 0.4, 1.3]} />
		<T.MeshStandardMaterial {color} roughness={0.5} metalness={0.15} />
		<Edges color="#1a1612" thresholdAngle={15} />
	</T.Mesh>

	<T.Mesh castShadow position={[0, 0.72, 0.05]}>
		<T.BoxGeometry args={[0.62, 0.32, 0.7]} />
		<T.MeshStandardMaterial color="#dadbe0" roughness={0.25} metalness={0.6} />
		<Edges color="#1a1612" thresholdAngle={15} />
	</T.Mesh>

	{#each wheelPositions as p, i (i)}
		<T.Mesh castShadow position={p} rotation.z={Math.PI / 2}>
			<T.CylinderGeometry args={[0.16, 0.16, 0.1, 14]} />
			<T.MeshStandardMaterial color="#1a1612" roughness={0.85} metalness={0.2} />
		</T.Mesh>
	{/each}
</T.Group>
