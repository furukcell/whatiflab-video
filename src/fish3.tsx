import React from 'react';
import { clamp } from './ui';
import { rr } from './fish2';

const K = '#0a0a0a';
const FONT = "Inter,'DejaVu Sans',sans-serif";
export type Mood = 'day' | 'storm' | 'dusk' | 'night';

const PAL: Record<Mood, [string, string, string, string]> = {
  day: ['#8fc8e8', '#d6efff', '#1b9fd0', '#0a4a73'],
  storm: ['#2f3a47', '#6d7c8c', '#2a5a78', '#0b2536'],
  dusk: ['#3a2a5a', '#f08a4b', '#7a4a6a', '#1a1030'],
  night: ['#070d24', '#16204a', '#0b2c4a', '#020814'],
};

/** Yüzey görünümü: gökyüzü + dalgalı deniz. seaTop: su çizgisi */
export const Sky: React.FC<{ frame: number; mood: Mood; amp?: number; seaTop?: number }> = ({ frame, mood, amp = 14, seaTop = 760 }) => {
  const c = PAL[mood];
  const wave = Array.from({ length: 28 }, (_, i) => `${i === 0 ? 'M' : 'L'}${i * 40} ${seaTop + Math.sin(i * 0.9 + frame / 8) * amp}`).join(' ');
  return (
    <g>
      <defs>
        <linearGradient id={`sky-${mood}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient>
        <linearGradient id={`sea-${mood}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[2]} /><stop offset="1" stopColor={c[3]} /></linearGradient>
      </defs>
      <rect width="1080" height={seaTop + 100} fill={`url(#sky-${mood})`} />
      {mood === 'night' && Array.from({ length: 40 }, (_, i) => <circle key={i} cx={rr(i) * 1080} cy={rr(i + 50) * (seaTop - 100)} r={1.5 + rr(i + 9) * 2.5} fill="#fff" opacity={0.5 + 0.5 * Math.sin(frame / 9 + i)} />)}
      {mood === 'night' && <circle cx="860" cy="250" r="70" fill="#f4f1d0" />}
      {Array.from({ length: 4 }, (_, i) => <ellipse key={i} cx={((rr(i) * 1400 + frame * (0.4 + rr(i + 3) * 0.8)) % 1500) - 200} cy={150 + rr(i + 7) * 300} rx={150 + rr(i + 2) * 80} ry={46} fill={mood === 'storm' ? '#27303b' : mood === 'night' ? '#0d1636' : '#fff'} opacity={mood === 'storm' ? 0.85 : 0.55} />)}
      <path d={`${wave} L1080 1920 L0 1920 Z`} fill={`url(#sea-${mood})`} />
      <path d={wave} stroke="#fff" strokeWidth="7" fill="none" opacity="0.75" />
    </g>
  );
};

/** Yüzen kafes (yandan): halka + sarkan ağ */
export const FloatCage: React.FC<{ x: number; y: number; w?: number; depth?: number; tilt?: number }> = ({ x, y, w = 700, depth = 700, tilt = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    <defs><pattern id="netF" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M0 0 L44 44 M44 0 L0 44" stroke="#e8fbff" strokeWidth="3" opacity="0.55" /></pattern></defs>
    <path d={`M${-w / 2} 14 L${-w / 2 + 50} ${depth} L${w / 2 - 50} ${depth} L${w / 2} 14 Z`} fill="url(#netF)" stroke="#e8fbff" strokeWidth="6" opacity="0.9" />
    <rect x={-w / 2 - 16} y="-20" width={w + 32} height="34" rx="17" fill="#f4f4f4" stroke={K} strokeWidth="7" />
    <rect x={-w / 2 + 40} y="-110" width="14" height="92" fill="#c9bfa0" stroke={K} strokeWidth="5" /><rect x={w / 2 - 54} y="-110" width="14" height="92" fill="#c9bfa0" stroke={K} strokeWidth="5" />
  </g>
);

export const Bolt: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <polygon transform={`translate(${x} ${y}) scale(${s})`} points="0,0 70,0 25,120 90,120 -30,290 0,150 -55,150" fill="#fff6a8" stroke="#ffd21f" strokeWidth="6" strokeLinejoin="round" />
);

/** Yarım daire gösterge. v: 0 (kırmızı) → 1 (yeşil) */
export const Gauge: React.FC<{ x: number; y: number; r: number; v: number; label?: string }> = ({ x, y, r, v, label }) => {
  const pt = (a: number): string => `${r * Math.cos((a * Math.PI) / 180)} ${-r * Math.sin((a * Math.PI) / 180)}`;
  const arc = (a0: number, a1: number, c: string) => <path d={`M${pt(a0)} A${r} ${r} 0 0 1 ${pt(a1)}`} stroke={c} strokeWidth="46" fill="none" />;
  const a = (180 - clamp(v) * 180) * (Math.PI / 180);
  return (
    <g transform={`translate(${x} ${y})`}>
      {arc(180, 120, '#e0342c')}{arc(120, 60, '#ffd21f')}{arc(60, 0, '#39f0a0')}
      <path d={`M0 0 L${r * 0.85 * Math.cos(a)} ${-r * 0.85 * Math.sin(a)}`} stroke={K} strokeWidth="14" strokeLinecap="round" />
      <circle r="26" fill={K} />
      {label && <text y="110" textAnchor="middle" fontSize="70" fontWeight="900" fill="#fff" stroke={K} strokeWidth="9" paintOrder="stroke fill" fontFamily={FONT}>{label}</text>}
    </g>
  );
};

/** Türkiye (yaklaşık siluet). proj: boylam/enlem -> göreli piksel */
export const proj = (lon: number, lat: number): [number, number] => [(lon - 35.5) * 46, -(lat - 39) * 59];
const OUTLINE: [number, number][] = [[26.0, 41.7], [28.0, 41.95], [29.0, 41.2], [31.0, 41.1], [33.0, 42.0], [35.0, 42.0], [36.5, 41.3], [38.0, 41.0], [39.7, 41.0], [41.5, 41.5], [43.5, 41.1], [44.8, 39.7], [44.5, 38.4], [44.2, 37.3], [42.4, 37.1], [41.0, 37.1], [38.8, 36.9], [36.7, 36.6], [36.0, 35.9], [35.5, 36.5], [34.5, 36.7], [33.0, 36.2], [32.0, 36.1], [30.5, 36.8], [29.5, 36.2], [28.2, 36.7], [27.4, 37.0], [27.3, 37.9], [26.7, 38.4], [26.3, 39.3], [26.2, 40.0], [26.7, 40.4], [27.5, 40.9]];
export const MUGLA = proj(28.4, 37.1);
export const EGE_COAST: [number, number][] = [[26.3, 39.8], [26.5, 39.3], [26.7, 38.9], [26.9, 38.4], [27.2, 38.2], [27.3, 37.9], [27.4, 37.5], [27.5, 37.1], [27.9, 36.95], [28.3, 36.75], [28.6, 36.9], [28.9, 36.7], [29.2, 36.5]];
export const TurkeyMap: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={OUTLINE.map(([lo, la], i) => `${i === 0 ? 'M' : 'L'}${proj(lo, la).join(' ')}`).join(' ') + ' Z'} fill="#e8d9a8" stroke={K} strokeWidth={8 / s} strokeLinejoin="round" />
  </g>
);

export const Calendar: React.FC<{ x: number; y: number; s?: number; crossed?: number; final?: boolean }> = ({ x, y, s = 1, crossed = 0, final }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-300" y="-330" width="600" height="660" rx="26" fill="#fff" stroke={K} strokeWidth="10" />
    <rect x="-300" y="-330" width="600" height="110" rx="26" fill="#e0342c" stroke={K} strokeWidth="10" />
    <text y="-250" textAnchor="middle" fontSize="64" fontWeight="900" fill="#fff" fontFamily={FONT}>TAKVİM</text>
    {Array.from({ length: 30 }, (_, i) => {
      const cx = -240 + (i % 7) * 80, cy = -150 + Math.floor(i / 7) * 100;
      return (
        <g key={i}>
          <text x={cx} y={cy + 16} textAnchor="middle" fontSize="44" fontWeight="800" fill={K} fontFamily={FONT}>{i + 1}</text>
          {i < crossed && <path d={`M${cx - 26} ${cy - 22} l52 52 M${cx + 26} ${cy - 22} l-52 52`} stroke="#e0342c" strokeWidth="7" strokeLinecap="round" />}
        </g>
      );
    })}
    {final && <g><circle cx={-240 + (29 % 7) * 80} cy={-150 + Math.floor(29 / 7) * 100} r="46" fill="none" stroke="#e0342c" strokeWidth="9" /><text x={-240 + (29 % 7) * 80} y={-150 + Math.floor(29 / 7) * 100 - 62} textAnchor="middle" fontSize="66">🍽️</text></g>}
  </g>
);

/** Izgara çipura: kızarmış, çapraz ızgara izleri, ✕ gözlü */
export const GrilledFish: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-92 0 L-168 -52 Q-148 0 -168 52 Z" fill="#a8672f" stroke={K} strokeWidth="8" strokeLinejoin="round" />
    <path d="M-30 -58 Q0 -108 55 -58 Z" fill="#a8672f" stroke={K} strokeWidth="8" strokeLinejoin="round" />
    <path d="M-100 0 Q-70 -62 20 -60 Q90 -55 120 0 Q90 55 20 58 Q-70 62 -100 0 Z" fill="#d49a58" stroke={K} strokeWidth="8" strokeLinejoin="round" />
    {[-60, -30, 0, 30, 60].map((px) => <path key={px} d={`M${px - 14} -46 L${px + 14} 46`} stroke="#5a3210" strokeWidth="9" strokeLinecap="round" opacity="0.8" />)}
    <path d="M76 -26 l20 20 M96 -26 l-20 20" stroke={K} strokeWidth="7" strokeLinecap="round" />
    <path d="M118 6 Q108 14 100 10" stroke={K} strokeWidth="5" fill="none" strokeLinecap="round" />
  </g>
);

/** Türk bayrağı (yaklaşık oranlar) */
export const Flag: React.FC<{ x: number; y: number; w: number; frame: number }> = ({ x, y, w, frame }) => {
  const h = (w * 2) / 3; const cx = -w / 2 + 0.34 * h; const R = 0.25 * h;
  const sx = cx + 0.36 * h; const star = Array.from({ length: 10 }, (_, i) => { const a = (-90 + i * 36) * (Math.PI / 180); const rad = i % 2 ? 0.045 * h : 0.12 * h; return `${sx + rad * Math.cos(a)},${rad * Math.sin(a)}`; }).join(' ');
  return (
    <g transform={`translate(${x} ${y}) skewY(${Math.sin(frame / 14) * 2})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#e30a17" stroke={K} strokeWidth="8" />
      <circle cx={cx} cy="0" r={R} fill="#fff" /><circle cx={cx + 0.05 * h} cy="0" r={0.2 * h} fill="#e30a17" />
      <polygon points={star} fill="#fff" />
    </g>
  );
};

/** Erlenmeyer şişe (laboratuvar) */
export const Flask: React.FC<{ x: number; y: number; s?: number; fill?: string; frame: number }> = ({ x, y, s = 1, fill = '#39f0a0', frame }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-110 40 L110 40 L150 120 Q170 170 120 170 H-120 Q-170 170 -150 120 Z" fill={fill} opacity="0.85" />
    {[0, 1, 2, 3].map((i) => <circle key={i} cx={-60 + i * 40} cy={150 - ((frame * 1.6 + i * 37) % 120)} r={8 + (i % 2) * 5} fill="#fff" opacity="0.7" />)}
    <path d="M-40 -200 H40 V-90 L150 120 Q170 170 120 170 H-120 Q-170 170 -150 120 L-40 -90 Z" fill="#cfeff6" opacity="0.35" stroke={K} strokeWidth="10" strokeLinejoin="round" />
    <rect x="-52" y="-216" width="104" height="26" rx="10" fill="#cfeff6" stroke={K} strokeWidth="8" />
  </g>
);
