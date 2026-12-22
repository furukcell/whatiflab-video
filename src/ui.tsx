import React from 'react';
import { spring, useVideoConfig } from 'remotion';
import { FPS, LINES, CARD_ROW } from './timing';

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ease = (x: number) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const easeOut = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
export const FONT = 'Inter, "DejaVu Sans", sans-serif';

export type Seg = { t: string; c?: string };
export const BigText: React.FC<{ t: number; start: number; end?: number; y: number; lines: Seg[][]; max?: number; base?: number }> = ({ t, start, end, y, lines, max = 960, base = 150 }) => {
  const { fps } = useVideoConfig();
  if (t < start || (end !== undefined && t > end + 0.3)) return null;
  const s = spring({ frame: (t - start) * fps, fps, config: { damping: 9, mass: 0.7, stiffness: 170 } });
  const out = end !== undefined ? 1 - clamp((t - end) / 0.25) : 1;
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: y, transform: `translateY(-50%) scale(${0.55 + 0.45 * s})`, opacity: clamp(s * 2) * out, textAlign: 'center' }}>
      {lines.map((ln, i) => {
        const chars = ln.reduce((a, x) => a + x.t.length, 0);
        const size = Math.min(base, max / (chars * 0.74));
        return (
          <div key={i} style={{ fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1.04, letterSpacing: -1, whiteSpace: 'nowrap', paintOrder: 'stroke fill', WebkitTextStroke: `${Math.max(8, size * 0.1)}px #0a0a0a`, textShadow: '0 10px 28px rgba(0,0,0,0.55)' }}>
            {ln.map((x, k) => <span key={k} style={{ color: x.c || '#fff' }}>{x.t}</span>)}
          </div>
        );
      })}
    </div>
  );
};

/* ---- Altyazı (kelime kelime vurgulu) ---- */
const KEY = new Set(['para','tavuk','tavuğa','tavuğu','tavukla','tavuklu','maaş','takas','kayısı','kira','sikke','sikkeler','testi','borç','banka','borsa','vergi','altın','krezüs','karun','simülasyon','civciv','patates','söz','hikâye']);
const cl = (w: string) => w.replace(/[.,!?…]/g, '').toLocaleLowerCase('tr');
type Chunk = { start: number; end: number; words: { w: string; start: number; end: number }[] };
const chunks: Chunk[] = [];
for (const L of LINES) {
  let cur: any[] = [];
  L.words.forEach((w: any, i: number) => {
    cur.push(w);
    if (cur.length >= 4 || /[.!?,…]$/.test(w.w) || i === L.words.length - 1) {
      chunks.push({ start: cur[0].start - 0.05, end: cur[cur.length - 1].end + 0.35, words: cur });
      cur = [];
    }
  });
}
chunks.forEach((c, i) => { if (chunks[i + 1]) c.end = Math.min(c.end, chunks[i + 1].start); });

export const Subtitles: React.FC<{ t: number }> = ({ t }) => {
  const c = chunks.find((x) => t >= x.start && t < x.end);
  if (!c) return null;
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: 1440, display: 'flex', justifyContent: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignContent: 'flex-start', columnGap: 30, rowGap: 4, maxWidth: 980, padding: '14px 34px 18px', borderRadius: 44, background: 'rgba(8,8,12,0.62)' }}>
      {c.words.map((w, i) => {
        const active = t >= w.start && t < w.end;
        const key = KEY.has(cl(w.w));
        const pop = active ? 1 + 0.1 * Math.sin(clamp((t - w.start) / 0.18) * Math.PI) : 1;
        return <span key={i} style={{ fontFamily: FONT, fontWeight: 900, fontSize: 70, lineHeight: 1.12, color: active || key ? '#ffd21f' : '#fff', transform: `scale(${pop})`, display: 'inline-block', paintOrder: 'stroke fill', WebkitTextStroke: '11px #0a0a0a', textShadow: '0 6px 18px rgba(0,0,0,0.6)' }}>{w.w}</span>;
      })}
    </div>
    </div>
  );
};

export const Vignette: React.FC = () => (
  <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(rgba(0,0,0,0.42) 0, rgba(0,0,0,0) 28%, rgba(0,0,0,0) 62%, rgba(0,0,0,0.5) 100%), radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.38) 100%)' }} />
);

export const slide = (t: number, B: number, mode: 'out' | 'in', axis: 'x' | 'y', D = 0.12) => {
  const p = clamp((t - (B - D)) / (2 * D));
  const e = ease(p);
  const size = axis === 'x' ? 1080 : 1920;
  const off = mode === 'out' ? -size * e : size * (1 - e);
  const blur = Math.sin(p * Math.PI) * 26;
  const visible = mode === 'out' ? p < 1 : p > 0;
  return { visible, style: { position: 'absolute', inset: 0, overflow: 'hidden', transform: axis === 'x' ? `translateX(${off}px)` : `translateY(${off}px)`, filter: blur > 0.5 ? `blur(${blur}px)` : undefined } as React.CSSProperties };
};
export { FPS };

export const Chip: React.FC<{ txt: string; at: number; t: number; x: number; y: number; col?: string; size?: number }> = ({ txt, at, t, x, y, col = '#ffd21f', size = 38 }) => {
  const a = easeOut((t - at) / 0.3); if (a <= 0) return null;
  return <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${0.6 + 0.4 * a})`, opacity: a, fontFamily: FONT, fontWeight: 900, fontSize: size, color: '#111', background: col, borderRadius: 40, padding: '8px 24px', border: '5px solid #0a0a0a', boxShadow: '0 8px 20px rgba(0,0,0,0.5)', whiteSpace: 'nowrap' }}>{txt}</div>;
};
export const CITIES_LL: [number, number][] = [[139.7,35.7],[77.2,28.6],[121.5,31.2],[-46.6,-23.5],[-99.1,19.4],[31.2,30.0],[72.9,19.1],[116.4,39.9],[90.4,23.8],[135.5,34.7],[-74,40.7],[67,24.9],[29,41],[3.4,6.5],[37.6,55.8],[-0.1,51.5],[2.3,48.9],[-118.2,34.0],[-58.4,-34.6],[106.8,-6.2],[127,37.6],[100.5,13.8],[51.4,35.7],[-77,-12],[28,-26.2],[36.8,-1.3],[151.2,-33.9],[-87.6,41.9],[-79.4,43.7],[-3.7,40.4],[13.4,52.5],[12.5,41.9],[46.7,24.7],[-74.1,4.7],[15.3,-4.3],[121,14.6],[114.2,22.3],[106.7,10.8],[44.4,33.3],[38.7,9.0]];

// SİMÜLASYON ÇIKTISI kartı. rows: ["Etiket: değer", ...] -- satırlar sırayla yazılır.
export const OutputCard: React.FC<{ t: number; at: number; end?: number; title?: string; rows?: string[] | null; y?: number }> = ({ t, at, end, title = 'SİMÜLASYON ÇIKTISI', rows, y = 230 }) => {
  // Scene data can omit rows or pass null; normalize before indexing or mapping.
  rows = Array.isArray(rows) ? rows : [];
  if (rows[0] && rows[0].startsWith('SİMÜLASYON ÇIKTISI')) { title = rows[0]; rows = rows.slice(1); }
  const a = easeOut((t - at) / 0.3) * (end ? 1 - easeOut((t - end) / 0.25) : 1);
  if (a <= 0) return null;
  const shown = Math.floor(Math.max(0, t - at - 0.35) / CARD_ROW) + 1;
  const mono = '"DejaVu Sans Mono", "Courier New", monospace';
  const longest = Math.max(...rows.map((r) => r.length + 3));
  const rowSize = Math.min(40, Math.floor(790 / (longest * 0.602)));   // uzun satır alt satıra sarmasın
  return (
    <div style={{ position: 'absolute', left: 90, right: 90, top: y, opacity: a, transform: `translateY(${(1 - a) * -40}px)`, background: 'rgba(8,12,22,0.94)', border: '5px solid #39f0a0', borderRadius: 28, padding: '26px 34px 30px', boxShadow: '0 14px 40px rgba(0,0,0,0.6)', fontFamily: mono }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontWeight: 900, fontSize: 38, color: '#39f0a0', letterSpacing: 1 }}>
        <span style={{ width: 20, height: 20, borderRadius: 10, background: '#39f0a0', opacity: Math.floor((t - at) * 3) % 2 ? 0.25 : 1 }} />
        {title}
      </div>
      <div style={{ height: 3, background: '#39f0a0', opacity: 0.4, margin: '16px 0' }} />
      {rows.slice(0, shown).map((r, i) => {
        const k = r.indexOf(':'); const label = k < 0 ? r : r.slice(0, k + 1); const val = k < 0 ? '' : r.slice(k + 1).trim();
        return (
          <div key={i} style={{ fontSize: rowSize, lineHeight: 1.45, whiteSpace: 'nowrap', color: '#d8e4f0', fontWeight: 700 }}>
            <span style={{ opacity: 0.85 }}>{'> '}{label} </span><span style={{ color: '#ffd21f', fontWeight: 900 }}>{val}</span>
          </div>
        );
      })}
    </div>
  );
};

// Konuşma balonu: kuyruk balonun ALT kenarında (satır sayısına göre), yazının üstüne binmez.
export const Bubble: React.FC<{ x: number; y: number; lines: string[]; p: number; crossed?: boolean; w?: number; fs?: number; showCross?: boolean }> = ({ x, y, lines, p, crossed, w = 760, fs = 60, showCross = true }) => {
  const K = '#0a0a0a'; const bottom = -40 + lines.length * 80;           // rect: y=-110, height=70+80n  -> alt kenar
  const sc = easeOut(p / 0.3);
  return (
    <g transform={`translate(${x} ${y}) scale(${sc})`}>
      <path d={`M-55 ${bottom - 8} L-85 ${bottom + 62} L10 ${bottom - 8} Z`} fill="#fff" stroke={K} strokeWidth="10" strokeLinejoin="round" />
      <rect x={-w / 2} y="-110" width={w} height={70 + lines.length * 80} rx="50" fill="#fff" stroke={K} strokeWidth="10" />
      <rect x="-50" y={bottom - 14} width="55" height="22" fill="#fff" />
      <text textAnchor="middle" fontSize={fs} fontWeight="900" fill={K}>{lines.map((l, i) => <tspan key={i} x="0" y={i * 80 - 20}>{l}</tspan>)}</text>
      {crossed && showCross && <path d={`M${-w / 2 + 30} -80 L${w / 2 - 30} ${lines.length * 80 - 30}`} stroke="#e0342c" strokeWidth="26" strokeLinecap="round" />}
    </g>
  );
};
