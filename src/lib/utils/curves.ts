import * as THREE from 'three';

export type Point3 = readonly [number, number, number];

export function makeClosedCurve(
	points: readonly Point3[],
	tension = 0.5
): THREE.CatmullRomCurve3 {
	const vecs = points.map(([x, y, z]) => new THREE.Vector3(x, y, z));
	return new THREE.CatmullRomCurve3(vecs, true, 'catmullrom', tension);
}

export function makeOpenCurve(
	points: readonly Point3[],
	tension = 0.5
): THREE.CatmullRomCurve3 {
	const vecs = points.map(([x, y, z]) => new THREE.Vector3(x, y, z));
	return new THREE.CatmullRomCurve3(vecs, false, 'catmullrom', tension);
}

export function makeClosedPolygon(points: readonly Point3[]): THREE.CurvePath<THREE.Vector3> {
	const path = new THREE.CurvePath<THREE.Vector3>();
	const vecs = points.map(([x, y, z]) => new THREE.Vector3(x, y, z));
	for (let i = 0; i < vecs.length; i++) {
		path.add(new THREE.LineCurve3(vecs[i], vecs[(i + 1) % vecs.length]));
	}
	(path as unknown as { closed: boolean }).closed = true;
	return path;
}
