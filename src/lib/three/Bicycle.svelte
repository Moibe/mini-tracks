<script lang="ts">
	import { T } from '@threlte/core';
	import { Edges } from '@threlte/extras';

	type Props = {
		color?: string;
		riderColor?: string;
		riderSkinColor?: string;
		helmetColor?: string;
	};

	let {
		color = '#4a6e7a',
		riderColor = '#3d4754',
		riderSkinColor = '#d4b896',
		helmetColor = '#1a1612'
	}: Props = $props();

	const wheelPositions: [number, number, number][] = [
		[0, 0.22, 0.36],
		[0, 0.22, -0.36]
	];
</script>

<T.Group>
	<T.Mesh castShadow position={[0, 0.36, 0]}>
		<T.BoxGeometry args={[0.1, 0.06, 0.65]} />
		<T.MeshStandardMaterial {color} roughness={0.5} metalness={0.45} />
		<Edges color="#1a1612" thresholdAngle={15} />
	</T.Mesh>

	<T.Mesh castShadow position={[0, 0.5, -0.05]}>
		<T.BoxGeometry args={[0.1, 0.22, 0.06]} />
		<T.MeshStandardMaterial {color} roughness={0.5} metalness={0.45} />
		<Edges color="#1a1612" thresholdAngle={15} />
	</T.Mesh>

	<T.Mesh castShadow position={[0, 0.62, 0.18]}>
		<T.BoxGeometry args={[0.18, 0.05, 0.05]} />
		<T.MeshStandardMaterial color="#1a1612" roughness={0.7} />
	</T.Mesh>

	<T.Mesh castShadow position={[0, 0.85, 0.02]} rotation.x={0.2}>
		<T.CapsuleGeometry args={[0.13, 0.3, 4, 8]} />
		<T.MeshStandardMaterial color={riderColor} roughness={0.7} />
		<Edges color="#1a1612" thresholdAngle={15} />
	</T.Mesh>

	<T.Mesh castShadow position={[0, 1.1, 0.06]}>
		<T.SphereGeometry args={[0.12, 14, 10]} />
		<T.MeshStandardMaterial color={riderSkinColor} roughness={0.85} />
		<Edges color="#1a1612" thresholdAngle={15} />
	</T.Mesh>

	<T.Mesh castShadow position={[0, 1.18, 0.06]} scale={[1, 0.7, 1.05]}>
		<T.SphereGeometry args={[0.135, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
		<T.MeshStandardMaterial color={helmetColor} roughness={0.45} metalness={0.4} />
		<Edges color="#0a0808" thresholdAngle={20} />
	</T.Mesh>

	{#each wheelPositions as p, i (i)}
		<T.Mesh castShadow position={p} rotation.z={Math.PI / 2}>
			<T.CylinderGeometry args={[0.22, 0.22, 0.05, 16]} />
			<T.MeshStandardMaterial color="#1a1612" roughness={0.85} metalness={0.2} />
		</T.Mesh>
	{/each}
</T.Group>
