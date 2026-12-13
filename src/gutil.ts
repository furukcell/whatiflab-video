import { L } from './timing';
import { WX, beats } from './scene';
/** Kelime bulunamazsa çökmesin: satır başına + off sn düşer */
export const wt = (id: string, sub: string, off = 0.3): number => { try { return WX(id, sub); } catch (e) { return L(id).start + off; } };
/** Şu an hangi cümledeyiz: id + o cümlenin başından beri geçen süre (p) */
export const cur = (sc: string, t: number, s: number) => {
  const b = beats(sc, t, s);
  const id: string = b.ls[b.n - 1].id;
  const d = L(id).end - L(id).start;
  return { ...b, id, d };
};
export const dur = (id: string) => L(id).end - L(id).start;
export const pad2 = (n: number) => String(Math.floor(n)).padStart(2, '0');
