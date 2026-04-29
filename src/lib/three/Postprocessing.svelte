<script lang="ts">
	import { useThrelte, useTask } from '@threlte/core';
	import {
		EffectComposer,
		EffectPass,
		RenderPass,
		BloomEffect,
		SMAAEffect,
		SMAAPreset,
		KernelSize,
		BlendFunction
	} from 'postprocessing';
	import { HalfFloatType } from 'three';

	const { renderer, scene, camera, size, autoRender, renderStage } = useThrelte();

	let composer: EffectComposer | undefined = $state();

	$effect(() => {
		autoRender.set(false);
		return () => autoRender.set(true);
	});

	$effect(() => {
		const cam = $camera;
		if (!cam) return;

		const c = new EffectComposer(renderer, { frameBufferType: HalfFloatType });
		c.addPass(new RenderPass(scene, cam));
		c.addPass(
			new EffectPass(
				cam,
				new BloomEffect({
					intensity: 0.55,
					luminanceThreshold: 0.45,
					luminanceSmoothing: 0.35,
					kernelSize: KernelSize.MEDIUM,
					blendFunction: BlendFunction.ADD
				}),
				new SMAAEffect({ preset: SMAAPreset.MEDIUM })
			)
		);
		composer = c;

		return () => {
			c.dispose();
			composer = undefined;
		};
	});

	$effect(() => {
		composer?.setSize($size.width, $size.height);
	});

	useTask(
		(delta) => {
			composer?.render(delta);
		},
		{ stage: renderStage, autoInvalidate: false }
	);
</script>
