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

// Çıktı kartı: sahnenin son cümlesi biterken açılır, satırlar CARD_ROW sn arayla yazılır, make_timing.py aynı sabitleri kullanır.
export const CARD_ROW = 1.3;
export const cardAt = (sc: string): number => {
  const ls = LINES.filter((l: any) => l.scene === sc);
  return ls[ls.length - 1].end - 0.2;
};
