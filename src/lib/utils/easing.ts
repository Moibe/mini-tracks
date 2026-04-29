export type Easing = (t: number) => number;

export const linear: Easing = (t) => t;

export const easeInOutSine: Easing = (t) => -(Math.cos(Math.PI * t) - 1) / 2;

export const easeInOutCubic: Easing = (t) =>
	t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export const easeOutQuad: Easing = (t) => 1 - (1 - t) * (1 - t);
