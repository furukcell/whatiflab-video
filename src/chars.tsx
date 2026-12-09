import React from 'react';

// Tüm karakterler <svg> içinde kullanılır. (x, y) = ayakların bastığı orta nokta. flip = sola bakar.
type P = { x: number; y: number; s?: number; frame: number; flip?: boolean };
const K = '#0a0a0a';
const line = { stroke: K, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const G: React.FC<P & { children: React.ReactNode }> = ({ x, y, s = 1, flip, children }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>{children}</g>
);
const blink = (f: number) => (f % 80 < 4 ? 0.12 : 1);
const swing = (f: number, on: boolean, ph = 0, amp = 22) => (on ? Math.sin(f / 3.5 + ph) * amp : 0);
const Leg: React.FC<{ x: number; y: number; h: number; a: number; c: string; w?: number }> = ({ x, y, h, a, c, w = 18 }) => (
  <g transform={`rotate(${a} ${x} ${y})`}>
    <path d={`M${x} ${y} v${h}`} stroke={K} strokeWidth={w + 12} strokeLinecap="round" />
    <path d={`M${x} ${y} v${h}`} stroke={c} strokeWidth={w} strokeLinecap="round" />
  </g>
);
const Eyes: React.FC<{ x: number; y: number; gap: number; f: number; r?: number; iris?: string }> = ({ x, y, gap, f, r = 11, iris = '#fff' }) => (
  <g>{[-1, 1].map((d) => (
    <g key={d} transform={`translate(${x + (d * gap) / 2} ${y}) scale(1 ${blink(f)})`}>
      <circle r={r} fill={iris} stroke={K} strokeWidth="4" />
      <ellipse rx={r * 0.35} ry={r * 0.7} fill={K} />
    </g>
  ))}</g>
);

export type CatPose = 'sit' | 'walk' | 'jump' | 'loaf';
export const Cat: React.FC<P & { pose?: CatPose; color?: string; paw?: number; glow?: boolean }> = (p) => {
  const { frame: f, pose = 'sit', color: c = '#e8913a', paw = 0, glow } = p;
  const walk = pose === 'walk';
  const tail = Math.sin(f / 9) * 18;
  const up = pose === 'jump' ? Math.abs(Math.sin(f / 9)) * 110 : walk ? Math.abs(Math.sin(f / 3.5)) * 6 : 0;
  const low = pose === 'loaf';
  const sit = pose === 'sit';
  const hx = sit ? 20 : 85, hy = sit ? -185 : low ? -100 : -150;
  return (
    <G {...p}>
      <g transform={`translate(0 ${-up})`}>
        <g transform={`rotate(${tail} -70 -60)`}>
          <path d="M-70 -60 C-150 -60 -150 -140 -120 -180" fill="none" stroke={K} strokeWidth="38" strokeLinecap="round" />
          <path d="M-70 -60 C-150 -60 -150 -140 -120 -180" fill="none" stroke={c} strokeWidth="25" strokeLinecap="round" />
        </g>
        {!sit && !low && [-55, -25, 35, 65].map((lx, i) => <Leg key={i} x={lx} y={-70} h={62} c={c} a={pose === 'jump' ? (i < 2 ? 40 : -40) : swing(f, walk, i * 1.7)} />)}
        {sit ? <path d="M-80 0 C-95 -100 -30 -160 20 -150 C75 -140 70 -60 60 0 Z" fill={c} {...line} />
          : <ellipse cx="0" cy={low ? -50 : -90} rx="95" ry={low ? 52 : 48} fill={c} {...line} />}
        {sit && <><Leg x={15} y={-65} h={58} a={0} c={c} /><Leg x={50} y={-65} h={58} a={-paw * 95} c={c} /></>}
        <g transform={`translate(${hx} ${hy})`}>
          <path d="M-52 -20 L-48 -82 L-10 -48 Z M52 -20 L48 -82 L10 -48 Z" fill={c} {...line} />
          <ellipse rx="60" ry="52" fill={c} {...line} />
          <Eyes x={0} y={-8} gap={48} f={f} r={14} iris={glow ? '#d8ff3a' : '#b8e05a'} />
          <path d="M-8 14 h16 l-8 9 Z" fill="#ff8f9b" stroke={K} strokeWidth="3" />
          <path d="M0 23 q-8 12 -18 4 M0 23 q8 12 18 4 M-28 14 l-46 -6 M-28 24 l-44 8 M28 14 l46 -6 M28 24 l44 8" fill="none" stroke={K} strokeWidth="3.5" strokeLinecap="round" />
        </g>
      </g>
    </G>
  );
};

export const Mouse: React.FC<P & { run?: boolean; cheese?: boolean }> = (p) => {
  const { frame: f, run = true, cheese } = p;
  return (
    <G {...p}>
      <g transform={`translate(0 ${run ? -Math.abs(Math.sin(f / 2)) * 5 : 0})`}>
        <path d={`M-45 -20 q-35 ${Math.sin(f / 4) * 20} -75 0`} fill="none" stroke="#d98c95" strokeWidth="8" strokeLinecap="round" />
        {[-25, 20].map((lx, i) => <Leg key={i} x={lx} y={-16} h={14} w={8} c="#d98c95" a={swing(f * 2, run, i * 3, 35)} />)}
        <path d="M-50 -15 C-45 -75 20 -70 70 -25 C45 -5 -30 -5 -50 -15 Z" fill="#9aa0a8" {...line} />
        <circle cx="20" cy="-58" r="20" fill="#d98c95" {...line} />
        <circle cx="40" cy="-38" r="6" fill={K} />
        <circle cx="70" cy="-25" r="7" fill="#d98c95" stroke={K} strokeWidth="4" />
        {cheese && <path d="M55 -20 l55 -22 v30 Z" fill="#ffd21f" {...line} />}
      </g>
    </G>
  );
};

export type Act = 'idle' | 'walk' | 'sow' | 'carry' | 'wave' | 'angry';
export type Hat = 'none' | 'straw' | 'egypt' | 'hood' | 'fez' | 'top';
export const Person: React.FC<P & { act?: Act; shirt?: string; hat?: Hat }> = (p) => {
  const { frame: f, act = 'idle', shirt = '#3d7be0', hat = 'none' } = p;
  const walk = act === 'walk' || act === 'carry';
  const arm = act === 'sow' ? -60 + Math.sin(f / 6) * 55 : act === 'wave' ? -140 + Math.sin(f / 4) * 25
    : act === 'angry' ? -150 + Math.sin(f / 2) * 18 : act === 'carry' ? -150 : swing(f, walk, 0, 28);
  const arm2 = act === 'angry' ? 150 - Math.sin(f / 2) * 18 : act === 'carry' ? 150 : -swing(f, walk, 0, 28);
  const bob = walk ? Math.abs(Math.sin(f / 3.5)) * 7 : Math.sin(f / 14) * 2;
  const skin = '#f0b98a';
  return (
    <G {...p}>
      <Leg x={-22} y={-110} h={100} w={26} c="#3b2f28" a={swing(f, walk)} />
      <Leg x={22} y={-110} h={100} w={26} c="#3b2f28" a={-swing(f, walk)} />
      <g transform={`translate(0 ${-bob})`}>
        <Leg x={-40} y={-220} h={90} c={skin} a={-arm2} />
        <path d="M-50 -105 L-42 -230 Q0 -255 42 -230 L50 -105 Z" fill={shirt} {...line} />
        <Leg x={40} y={-220} h={90} c={skin} a={arm} />
        {act === 'carry' && <path d="M-65 -350 C-90 -420 -30 -440 0 -415 C40 -445 90 -400 65 -350 Z" fill="#c9a06a" {...line} />}
        <g transform="translate(0 -290)">
          <circle r="50" fill={skin} {...line} />
          <Eyes x={6} y={-6} gap={34} f={f} r={8} />
          <path d={act === 'angry' ? 'M-10 26 q16 -14 32 0' : 'M-10 18 q16 14 32 0'} fill="none" stroke={K} strokeWidth="5" strokeLinecap="round" />
          {hat === 'straw' && <path d="M-80 -28 H80 M-40 -32 Q0 -100 40 -32 Z" fill="#e6c25a" stroke={K} strokeWidth="12" strokeLinejoin="round" />}
          {hat === 'egypt' && <path d="M-52 -10 Q-50 -72 0 -70 Q50 -72 52 -10 L70 45 L45 45 L40 -28 H-40 L-45 45 L-70 45 Z" fill="#2f6fd6" {...line} />}
          {hat === 'hood' && <path d="M-60 35 Q-75 -75 0 -72 Q75 -75 60 35 Q55 -45 0 -42 Q-55 -45 -60 35 Z" fill="#6b4f35" {...line} />}
          {hat === 'fez' && <path d="M-32 -42 L-24 -92 H24 L32 -42 Z" fill="#c8342f" {...line} />}
          {hat === 'top' && <path d="M-60 -40 H60 V-52 H35 V-115 H-35 V-52 H-60 Z" fill="#1d1d24" stroke="#ffd21f" strokeWidth="5" />}
        </g>
      </g>
    </G>
  );
};

export const Ferret: React.FC<P & { leash?: boolean; walk?: boolean }> = (p) => {
  const { frame: f, leash, walk = true } = p;
  return (
    <G {...p}>
      <path d="M-100 -50 q-60 0 -80 -35" fill="none" stroke="#5a3d28" strokeWidth="22" strokeLinecap="round" />
      {[-75, -50, 45, 70].map((lx, i) => <Leg key={i} x={lx} y={-35} h={28} w={14} c="#5a3d28" a={swing(f, walk, i * 1.6)} />)}
      <path d={`M-110 -40 Q-60 ${-100 - Math.sin(f / 4) * (walk ? 14 : 3)} 0 -60 T105 -75 L100 -35 Q0 -20 -110 -30 Z`} fill="#c89b6d" {...line} />
      <g transform="translate(115 -85)">
        <circle cx="-14" cy="-30" r="13" fill="#5a3d28" {...line} />
        <ellipse rx="42" ry="34" fill="#f1dfc4" {...line} />
        <Eyes x={8} y={-6} gap={28} f={f} r={8} />
        <circle cx="40" cy="8" r="7" fill={K} />
      </g>
      {leash && <path d="M80 -62 Q150 -40 200 -170" fill="none" stroke="#e0413a" strokeWidth="9" />}
    </G>
  );
};

export const Goose: React.FC<P & { holy?: boolean }> = (p) => {
  const { frame: f, holy } = p;
  const n = Math.sin(f / 12) * 6;
  return (
    <G {...p}>
      {holy && <circle cx="55" cy="-235" r={75 + Math.sin(f / 8) * 8} fill="rgba(255,210,31,0.35)" stroke="#ffd21f" strokeWidth="8" />}
      {[-15, 25].map((lx, i) => <Leg key={i} x={lx} y={-50} h={44} w={11} c="#f08a24" a={0} />)}
      <path d="M-105 -105 Q-80 -30 10 -40 Q95 -50 70 -125 Q10 -135 -105 -105 Z" fill="#fff" {...line} />
      <path d="M-60 -95 Q-10 -60 40 -100" fill="none" {...line} />
      <g transform={`rotate(${n} 50 -110)`}>
        <path d="M48 -110 Q75 -170 45 -225" fill="none" stroke={K} strokeWidth="42" strokeLinecap="round" />
        <path d="M48 -110 Q75 -170 45 -225" fill="none" stroke="#fff" strokeWidth="29" strokeLinecap="round" />
        <circle cx="52" cy="-232" r="30" fill="#fff" {...line} />
        <path d="M76 -240 l48 14 l-48 14 Z" fill="#f08a24" {...line} />
        <circle cx="60" cy="-240" r="6" fill={K} />
      </g>
    </G>
  );
};

// snap: 0 = kurulu, 1 = kapandı
export const Trap: React.FC<{ x: number; y: number; s?: number; snap?: number }> = ({ x, y, s = 1, snap = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-90" y="-22" width="180" height="24" rx="6" fill="#c98f52" {...line} />
    <path d="M15 -22 l45 -26 v26 Z" fill="#ffd21f" {...line} />
    <g transform={`rotate(${snap * 175} 0 -22)`}>
      <path d="M0 -22 H-78 V-36" fill="none" stroke="#cfd3d8" strokeWidth="11" strokeLinecap="round" />
    </g>
  </g>
);
