// @ts-ignore
import T from './timing.json';
export const FPS: number = T.fps;
export const TOTAL: number = Math.ceil(T.total * T.fps);
export const TOTAL_SEC: number = T.total;
export const LINES: any[] = T.lines;
export const SCENES: any[] = T.scenes;
export const L = (id: string) => LINES.find((l: any) => l.id === id);
const cl = (w: string) => w.replace(/[.,!?…:;]/g, '').toLocaleLowerCase('tr');
export const W = (id: string, key: string, n = 0): number => {
  const hits = L(id).words.filter((x: any) => cl(x.w) === key.toLocaleLowerCase('tr'));
  if (!hits[n]) throw new Error(`kelime yok: ${id}/${key}`);
  return hits[n].start;
};
