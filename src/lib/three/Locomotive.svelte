<script lang="ts">
	import { T } from '@threlte/core';
	import { Edges } from '@threlte/extras';

	type Props = {
		bodyColor?: string;
		noseColor?: string;
		accentTopColor?: string;
		accentBottomColor?: string;
	};

	let {
		bodyColor = '#f4f4f4',
		noseColor = '#cd2026',
		accentTopColor = '#0a8043',
		accentBottomColor = '#cd2026'
	}: Props = $props();

	const wheelPositions: [number, number, number][] = [
		[0.46, 0.18, 0.2],
		[-0.46, 0.18, 0.2],
		[0.46, 0.18, -0.65],
		[-0.46, 0.18, -0.65]
	];
</script>

<T.Group>
	<T.Mesh castShadow receiveShadow position={[0, 0.55, -0.2]}>
		<T.BoxGeometry args={[0.85, 0.7, 1.4]} />
		<T.MeshStandardMaterial color={bodyColor} roughness={0.32} metalness={0.3} />
		<Edges color="#2a2a2a" thresholdAngle={20} />
	</T.Mesh>

	<T.Mesh castShadow position={[0, 0.55, 0.55]} scale={[0.425, 0.35, 0.55]}>
		<T.SphereGeometry args={[1, 28, 18]} />
		<T.MeshStandardMaterial color={noseColor} roughness={0.3} metalness={0.3} />
	</T.Mesh>

	<T.Mesh castShadow position={[0, 0.62, 0.85]} rotation.x={0.18}>
		<T.BoxGeometry args={[0.42, 0.18, 0.04]} />
		<T.MeshStandardMaterial color="#15181d" roughness={0.16} metalness={0.65} />
	</T.Mesh>

	<T.Mesh position={[0.428, 0.78, -0.2]}>
		<T.BoxGeometry args={[0.014, 0.05, 1.4]} />
		<T.MeshStandardMaterial color={accentTopColor} roughness={0.55} />
	</T.Mesh>
	<T.Mesh position={[-0.428, 0.78, -0.2]}>
		<T.BoxGeometry args={[0.014, 0.05, 1.4]} />
		<T.MeshStandardMaterial color={accentTopColor} roughness={0.55} />
	</T.Mesh>

	<T.Mesh position={[0.428, 0.32, -0.2]}>
		<T.BoxGeometry args={[0.014, 0.025, 1.4]} />
		<T.MeshStandardMaterial color={accentBottomColor} roughness={0.55} />
	</T.Mesh>
	<T.Mesh position={[-0.428, 0.32, -0.2]}>
		<T.BoxGeometry args={[0.014, 0.025, 1.4]} />
		<T.MeshStandardMaterial color={accentBottomColor} roughness={0.55} />
	</T.Mesh>

	{#each wheelPositions as p, i (`w${i}`)}
		<T.Mesh castShadow position={p} rotation.z={Math.PI / 2}>
			<T.CylinderGeometry args={[0.18, 0.18, 0.12, 14]} />
			<T.MeshStandardMaterial color="#1a1612" roughness={0.8} metalness={0.25} />
		</T.Mesh>
	{/each}
</T.Group>
