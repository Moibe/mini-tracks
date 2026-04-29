<script lang="ts">
	import { T } from '@threlte/core';
	import { Edges } from '@threlte/extras';

	type Props = {
		detailed?: boolean;
		height?: number;
	};

	let { detailed = false, height = 4.5 }: Props = $props();

	const cableY = 4.5;
	const armY = $derived(cableY + 0.1);
</script>

{#if detailed}
	<T.Group>
		<T.Mesh castShadow position.y={armY / 2}>
			<T.BoxGeometry args={[0.22, armY, 0.22]} />
			<T.MeshStandardMaterial color="#2c2f37" roughness={0.85} />
			<Edges color="#0a0a0d" thresholdAngle={15} />
		</T.Mesh>

		<T.Mesh castShadow position={[0, armY - 0.06, 0]}>
			<T.BoxGeometry args={[1.45, 0.18, 0.22]} />
			<T.MeshStandardMaterial color="#2c2f37" roughness={0.85} />
			<Edges color="#0a0a0d" thresholdAngle={15} />
		</T.Mesh>

		<T.Mesh castShadow position={[-0.6, armY - 0.22, 0]}>
			<T.CylinderGeometry args={[0.05, 0.05, 0.18, 8]} />
			<T.MeshStandardMaterial color="#bbb1a5" roughness={0.55} />
		</T.Mesh>
		<T.Mesh castShadow position={[0.6, armY - 0.22, 0]}>
			<T.CylinderGeometry args={[0.05, 0.05, 0.18, 8]} />
			<T.MeshStandardMaterial color="#bbb1a5" roughness={0.55} />
		</T.Mesh>

		<T.Mesh castShadow position={[-0.18, 0.4, -0.18]} rotation={[0.3, 0, -0.3]}>
			<T.BoxGeometry args={[0.05, 0.7, 0.05]} />
			<T.MeshStandardMaterial color="#2c2f37" roughness={0.85} />
		</T.Mesh>
		<T.Mesh castShadow position={[0.18, 0.4, 0.18]} rotation={[-0.3, 0, 0.3]}>
			<T.BoxGeometry args={[0.05, 0.7, 0.05]} />
			<T.MeshStandardMaterial color="#2c2f37" roughness={0.85} />
		</T.Mesh>
	</T.Group>
{:else}
	<T.Mesh castShadow receiveShadow position.y={height / 2}>
		<T.BoxGeometry args={[0.3, height, 0.3]} />
		<T.MeshStandardMaterial color="#2c2f37" roughness={0.85} />
		<Edges color="#0a0a0d" thresholdAngle={15} />
	</T.Mesh>
{/if}
