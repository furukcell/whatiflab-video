import { LINES } from './timing';
export const GROUND = 1450;
/** Sahnenin hangi cümlesindeyiz: n (1..N), p = o cümlenin başından beri geçen süre */
export const beats = (sc: string, t: number, s: number) => {
  const ls = LINES.filter((l: any) => l.scene === sc);
  const at = (n: number) => ls[Math.min(n, ls.length) - 1].start - 0.1;
  let n = 1;
  for (let i = 2; i <= ls.length; i++) if (t >= at(i)) n = i;
  const p = Math.max(0, t - (n === 1 ? s : at(n)));
  const dur = (n: number) => (ls[n - 1].end - ls[n - 1].start);
  return { n, p, at, N: ls.length, dur, ls };
};
export const lerp = (a: number, b: number, k: number) => a + (b - a) * Math.min(1, Math.max(0, k));

import { LINES as _LN } from './timing';
/** Kelimeyi tırnak/noktalama fark etmeden bulur: içinde `sub` geçen n. kelimenin başlangıcı */
export const WX = (id: string, sub: string, n = 0): number => {
  const ln = _LN.find((l: any) => l.id === id);
  const hits = ln.words.filter((x: any) => x.w.toLocaleLowerCase('tr').replace(/[^a-zçğıöşü0-9]/g, '').includes(sub.toLocaleLowerCase('tr')));
  if (!hits[n]) throw new Error(`kelime yok: ${id}/${sub}`);
  return hits[n].start;
};
