import { project } from './geo';
export type Key = { t: number; lon: number; lat: number; z: number };
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const camAt = (t: number, keys: Key[]) => {
  if (t <= keys[0].t) return keys[0];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (t <= b.t) {
      const e = ease((t - a.t) / (b.t - a.t));
      return { t, lon: a.lon + (b.lon - a.lon) * e, lat: a.lat + (b.lat - a.lat) * e, z: Math.exp(Math.log(a.z) + (Math.log(b.z) - Math.log(a.z)) * e) };
    }
  }
  return keys[keys.length - 1];
};
export const makeView = (cam: { lon: number; lat: number; z: number }, cy: number) => {
  const [cx0, cy0] = project(cam.lon, cam.lat);
  return {
    z: cam.z, cx0, cy0,
    transform: `translate(540 ${cy}) scale(${cam.z}) translate(${-cx0} ${-cy0})`,
    toScreen: (lon: number, lat: number): [number, number] => {
      const [px, py] = project(lon, lat);
      return [540 + cam.z * (px - cx0), cy + cam.z * (py - cy0)];
    },
  };
};
