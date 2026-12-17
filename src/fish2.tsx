import React from 'react';
import { FishLite } from './fish';
import { clamp, easeOut } from './ui';

const K = '#0a0a0a';
const FONT = "Inter,'DejaVu Sans',sans-serif";
export const FPS = 30;
export const rr = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/** 3 mm'lik larva: yarı saydam gövde, iri göz, karın kesesi */
export const Larva: React.FC<{ x: number; y: number; s?: number; frame: number }> = ({ x, y, s = 1, frame }) => (
  <g transform={`translate(${x} ${y + Math.sin(frame / 9) * 8}) scale(${s})`}>
    <g transform={`rotate(${Math.sin(frame / 3) * 14} -75 0)`}><path d="M-72 0 L-112 -22 Q-102 0 -112 22 Z" fill="#cfeff6" stroke={K} strokeWidth="6" strokeLinejoin="round" /></g>
    <path d="M-80 0 Q-40 -16 0 -12 Q40 -10 70 0 Q40 14 0 12 Q-40 16 -80 0 Z" fill="#cfeff6" opacity="0.92" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    <ellipse cx="14" cy="14" rx="24" ry="15" fill="#ffe28a" stroke={K} strokeWidth="5" />
    <circle cx="46" cy="-3" r="15" fill="#fff" stroke={K} strokeWidth="5" /><circle cx="50" cy="-3" r="7" fill={K} />
  </g>
);

/** Yırtıcı: koyu gövde, kırmızı göz, dişli ağız (sola bakması için flip) */
export const Predator: React.FC<{ x: number; y: number; s?: number; frame: number; flip?: boolean; phase?: number }> = ({ x, y, s = 1, frame, flip, phase = 0 }) => {
  const bite = (Math.sin(frame / 4 + phase) + 1) / 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <g transform={`rotate(${Math.sin(frame / 4 + phase) * 10} -95 0)`}><path d="M-92 0 L-168 -52 Q-148 0 -168 52 Z" fill="#1b2733" stroke={K} strokeWidth="8" strokeLinejoin="round" /></g>
      <path d="M-100 0 Q-70 -62 20 -60 Q90 -55 125 -4 L125 4 Q90 55 20 58 Q-70 62 -100 0 Z" fill="#26333f" stroke={K} strokeWidth="8" strokeLinejoin="round" />
      <circle cx="82" cy="-14" r="14" fill="#fff" stroke={K} strokeWidth="5" /><circle cx="84" cy="-14" r="6" fill="#d61f1f" />
      <path d="M60 -34 L102 -24" stroke={K} strokeWidth="7" strokeLinecap="round" />
      <path d={`M125 ${-2 - bite * 8} l-12 14 l-9 -13 l-10 14 l-9 -12 l-9 12`} fill="#fff" stroke={K} strokeWidth="3" strokeLinejoin="round" />
    </g>
  );
};

/** Levrek: çipuradan uzun ve ince, koyu sırtlı */
export const Levrek: React.FC<{ x: number; y: number; s?: number; frame: number; flip?: boolean; phase?: number }> = ({ x, y, s = 1, frame, flip, phase = 0 }) => (
  <g transform={`translate(${x} ${y + Math.sin(frame / 14 + phase) * 6}) scale(${flip ? -s : s} ${s})`}>
    <defs><linearGradient id="levG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#56656f" /><stop offset="0.55" stopColor="#aebdc7" /><stop offset="1" stopColor="#eef3f5" /></linearGradient></defs>
    <g transform={`rotate(${Math.sin(frame / 3 + phase) * 10} -125 0)`}><path d="M-122 0 L-200 -46 Q-182 0 -200 46 Z" fill="#6f808c" stroke={K} strokeWidth="8" strokeLinejoin="round" /></g>
    <path d="M-40 -42 Q0 -86 60 -40 Z" fill="#6f808c" stroke={K} strokeWidth="8" strokeLinejoin="round" />
    <path d="M-130 0 Q-90 -44 30 -42 Q115 -38 155 0 Q115 38 30 40 Q-90 44 -130 0 Z" fill="url(#levG)" stroke={K} strokeWidth="8" strokeLinejoin="round" />
    <path d="M70 -30 Q58 0 70 30" stroke={K} strokeWidth="5" fill="none" strokeLinecap="round" />
    <circle cx="112" cy="-10" r="15" fill="#fff" stroke={K} strokeWidth="5" /><circle cx="116" cy="-10" r="7" fill={K} />
    <path d="M155 4 Q138 14 122 8" stroke={K} strokeWidth="5" fill="none" strokeLinecap="round" />
  </g>
);

/** Yukarıdan kafes: dış halka, ağ, içinde dönen balıklar */
export const CageTop: React.FC<{ x: number; y: number; r: number; frame: number; count?: number }> = ({ x, y, r, frame, count = 24 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#0d5f86" opacity="0.55" />
    {Array.from({ length: 16 }, (_, i) => <path key={i} transform={`rotate(${i * 22.5})`} d={`M0 0 L0 ${-r}`} stroke="#b9e0ee" strokeWidth="3" opacity="0.5" />)}
    <circle r={r * 0.66} fill="none" stroke="#b9e0ee" strokeWidth="3" opacity="0.5" /><circle r={r * 0.33} fill="none" stroke="#b9e0ee" strokeWidth="3" opacity="0.5" />
    {Array.from({ length: count }, (_, i) => {
      const th = frame * 0.012 * (0.7 + rr(i + 5) * 0.6) + i * ((Math.PI * 2) / count);
      const rad = r * (0.2 + 0.62 * rr(i));
      return <g key={i} transform={`translate(${Math.cos(th) * rad} ${Math.sin(th) * rad}) rotate(${(th * 180) / Math.PI + 90})`}><FishLite x={0} y={0} s={r / 1700 + 0.08} frame={frame} phase={i} /></g>;
    })}
    <circle r={r} fill="none" stroke="#f4f4f4" strokeWidth="22" /><circle r={r + 20} fill="none" stroke={K} strokeWidth="6" /><circle r={r - 12} fill="none" stroke={K} strokeWidth="6" />
  </g>
);

/** Şırınga (iğne solda). plunge: 0 → 1 */
export const Syringe: React.FC<{ x: number; y: number; s?: number; rot?: number; plunge?: number }> = ({ x, y, s = 1, rot = 0, plunge = 0 }) => {
  const liq = 220 * (1 - clamp(plunge));
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M-270 0 L-140 0" stroke="#cfd8dc" strokeWidth="9" strokeLinecap="round" />
      <rect x="-140" y="-34" width="240" height="68" rx="10" fill="#e8f6fb" stroke={K} strokeWidth="6" />
      <rect x="-130" y="-26" width={liq} height="52" fill="#39f0a0" />
      <path d={`M${-130 + liq} 0 H170`} stroke={K} strokeWidth="10" />
      <rect x="-130" y="-26" width={liq} height="52" fill="none" />
      <rect x="170" y="-46" width="16" height="92" rx="6" fill="#e8f6fb" stroke={K} strokeWidth="6" />
    </g>
  );
};

/** Konuşma balonu: k 0→1 ile belirir */
export const SayBubble: React.FC<{ x: number; y: number; txt: string; k: number; w?: number; size?: number }> = ({ x, y, txt, k, w = 520, size = 56 }) => {
  const a = clamp(k); if (a <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * easeOut(a)})`} opacity={a}>
      <path d={`M-22 ${size * 0.8} L0 ${size * 0.8 + 38} L26 ${size * 0.8} Z`} fill="#fff" stroke={K} strokeWidth="8" strokeLinejoin="round" />
      <rect x={-w / 2} y={-size * 0.95} width={w} height={size * 1.9} rx={size * 0.7} fill="#fff" stroke={K} strokeWidth="8" />
      <text y={size * 0.33} textAnchor="middle" fontSize={size} fontWeight="900" fill={K} fontFamily={FONT}>{txt}</text>
    </g>
  );
};

/** Yem peleti yağmuru. age: başlangıçtan beri geçen kare sayısı (0 = henüz yok) */
export const Pellets: React.FC<{ age: number; count?: number; speed?: number }> = ({ age, count = 60, speed = 1 }) => (
  <g>
    {age > 0 && Array.from({ length: count }, (_, i) => {
      const y = -40 + age * (6 + rr(i + 1) * 5) * speed - rr(i + 2) * 700;
      if (y < -40 || y > 1960) return null;
      return <circle key={i} cx={80 + rr(i) * 920 + Math.sin(age / 9 + i) * 10} cy={y} r={7 + rr(i + 3) * 4} fill="#8a5a2b" stroke={K} strokeWidth="3" />;
    })}
  </g>
);

/** Sürü: flipFrame verilirse o karede herkes aynı anda geri döner */
export const SchoolX: React.FC<{ frame: number; count?: number; top?: number; bottom?: number; flipFrame?: number; dy?: number; speed?: number }> = ({ frame, count = 36, top = 420, bottom = 1500, flipFrame, dy = 0, speed = 1 }) => {
  const eff = flipFrame === undefined ? frame : frame <= flipFrame ? frame : 2 * flipFrame - frame;
  const flip = flipFrame !== undefined && frame > flipFrame;
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const lane = top + ((i % 9) / 8) * (bottom - top) + rr(i) * 40 + dy;
        const sp = (2.4 + rr(i + 3) * 0.8) * speed;
        const x = ((((rr(i + 7) * 1400 + eff * sp) % 1500) + 1500) % 1500) - 210;
        return <FishLite key={i} x={x} y={lane} s={0.42 + rr(i + 11) * 0.12} frame={frame} phase={i} flip={flip} />;
      })}
    </g>
  );
};

/** Martı. shadow: suyun üstündeki gölge hâli */
export const Gull: React.FC<{ x: number; y: number; s?: number; frame: number; flip?: boolean; shadow?: boolean }> = ({ x, y, s = 1, frame, flip, shadow }) => {
  const a = Math.sin(frame / 4) * 32;
  const body = shadow ? '#06202f' : '#f6f8fa'; const wing = shadow ? '#06202f' : '#dfe6ec';
  const st = shadow ? 'none' : K;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={shadow ? 0.5 : 1}>
      <g transform={`rotate(${-a} -10 -5)`}><path d="M-10 -10 Q-80 -90 -180 -44 Q-100 -22 -10 2 Z" fill={wing} stroke={st} strokeWidth="6" strokeLinejoin="round" /></g>
      <path d="M-70 6 L-130 -6 L-120 20 Z" fill={wing} stroke={st} strokeWidth="6" strokeLinejoin="round" />
      <ellipse rx="76" ry="30" fill={body} stroke={st} strokeWidth="7" />
      <circle cx="72" cy="-10" r="24" fill={body} stroke={st} strokeWidth="7" />
      <path d="M92 -10 L134 -2 L94 6 Z" fill={shadow ? '#06202f' : '#ffb21f'} stroke={st} strokeWidth="5" strokeLinejoin="round" />
      {!shadow && <><circle cx="76" cy="-16" r="5" fill={K} /></>}
      <g transform={`rotate(${a} -10 -5)`}><path d="M-10 -10 Q-70 -78 -170 -36 Q-96 -18 -10 2 Z" fill={wing} stroke={st} strokeWidth="6" strokeLinejoin="round" opacity={shadow ? 1 : 0.95} /></g>
    </g>
  );
};

export const Plate: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#fff" stroke={K} strokeWidth="10" /><circle r={r * 0.82} fill="#f1f4f6" stroke="#cdd6dc" strokeWidth="6" />
  </g>
);
