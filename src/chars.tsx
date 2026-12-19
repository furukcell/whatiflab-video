import React from 'react';

// Tüm karakterler <svg> içinde kullanılır. (x, y) = ayakların bastığı orta nokta. flip = sola bakar.
export type P = { x: number; y: number; s?: number; frame: number; flip?: boolean };
export const K = '#0a0a0a';
export const line = { stroke: K, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
export const G: React.FC<P & { children: React.ReactNode }> = ({ x, y, s = 1, flip, children }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>{children}</g>
);
export const blink = (f: number) => (f % 80 < 4 ? 0.12 : 1);
export const swing = (f: number, on: boolean, ph = 0, amp = 22) => (on ? Math.sin(f / 3.5 + ph) * amp : 0);
export const Leg: React.FC<{ x: number; y: number; h: number; a: number; c: string; w?: number }> = ({ x, y, h, a, c, w = 18 }) => (
  <g transform={`rotate(${a} ${x} ${y})`}>
    <path d={`M${x} ${y} v${h}`} stroke={K} strokeWidth={w + 12} strokeLinecap="round" />
    <path d={`M${x} ${y} v${h}`} stroke={c} strokeWidth={w} strokeLinecap="round" />
  </g>
);
export const Eyes: React.FC<{ x: number; y: number; gap: number; f: number; r?: number; iris?: string }> = ({ x, y, gap, f, r = 11, iris = '#fff' }) => (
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

export type Act = 'idle' | 'walk' | 'sow' | 'carry' | 'wave' | 'angry' | 'sleep' | 'tray' | 'sip' | 'cheer' | 'shrug' | 'hold' | 'think';
export type Hat = 'none' | 'straw' | 'egypt' | 'hood' | 'fez' | 'top' | 'turban' | 'crown' | 'cap' | 'veil' | 'scarf';
export const Person: React.FC<P & { act?: Act; shirt?: string; hat?: Hat; hair?: boolean | 'long' | 'bob' | 'ponytail' | 'bun'; hairc?: string; mustache?: boolean; tie?: boolean }> = (p) => {
  const { frame: f, act = 'idle', shirt = '#3d7be0', hat = 'none', hair, hairc = '#3b2a20', mustache, tie } = p;
  const hs_ = hair === true ? 'long' : hair || '';
  const walk = act === 'walk' || act === 'carry';
  const arm = act === 'sow' ? -60 + Math.sin(f / 6) * 55 : act === 'wave' ? -140 + Math.sin(f / 4) * 25
    : act === 'angry' ? -150 + Math.sin(f / 2) * 18 : act === 'carry' ? -150 : act === 'tray' ? -90 : act === 'sip' ? -150 + Math.sin(f / 25) * 12 : act === 'sleep' ? 6 : act === 'cheer' ? -150 + Math.sin(f / 3) * 22 : act === 'shrug' ? -70 + Math.sin(f / 9) * 8 : act === 'hold' ? -95 : act === 'think' ? -140 : swing(f, walk, 0, 28);
  const arm2 = act === 'angry' ? 150 - Math.sin(f / 2) * 18 : act === 'carry' ? 150 : act === 'tray' ? -90 : act === 'sleep' ? -6 : act === 'cheer' ? 150 - Math.sin(f / 3 + 1) * 22 : act === 'shrug' ? 70 - Math.sin(f / 9) * 8 : act === 'hold' ? -95 : act === 'think' ? 8 : -swing(f, walk, 0, 28);
  const bob = walk ? Math.abs(Math.sin(f / 3.5)) * 7 : Math.sin(f / 14) * 2;
  const sleep = act === 'sleep';
  const skin = '#f0b98a';
  return (
    <G {...p}>
      <Leg x={-22} y={-110} h={100} w={26} c="#3b2f28" a={swing(f, walk)} />
      <Leg x={22} y={-110} h={100} w={26} c="#3b2f28" a={-swing(f, walk)} />
      <g transform={`translate(0 ${-bob})`}>
        <Leg x={-40} y={-220} h={90} c={skin} a={-arm2} />
        <path d="M-50 -105 L-42 -230 Q0 -255 42 -230 L50 -105 Z" fill={shirt} {...line} />
        {tie && <path d="M-9 -238 L9 -238 L14 -150 L0 -128 L-14 -150 Z" fill="#b3262c" {...line} strokeWidth="5" />}
        <Leg x={40} y={-220} h={90} c={skin} a={arm} />
        {act === 'carry' && <path d="M-65 -350 C-90 -420 -30 -440 0 -415 C40 -445 90 -400 65 -350 Z" fill="#c9a06a" {...line} />}
        {act === 'tray' && <g transform="translate(130 -222)"><rect x="-70" y="-8" width="140" height="14" rx="7" fill="#d9dde2" {...line} strokeWidth="5" /><path d="M-22 -8 L-17 -72 H17 L22 -8 Z" fill="#bfe8f5" stroke={K} strokeWidth="5" strokeLinejoin="round" /><path d="M-19 -40 H19" stroke="#fff" strokeWidth="4" /></g>}
        {act === 'sip' && <g transform="translate(88 -296)"><Cup x={0} y={0} s={0.28} frame={f} steam={false} /></g>}
        <g transform={sleep ? `translate(22 ${-272 + Math.sin(f / 18) * 4}) rotate(24)` : 'translate(0 -290)'}>
          {hs_ && <g fill={hairc} {...line}>
            {hs_ === 'long' && <path d="M-56 -24 Q-78 -70 0 -80 Q78 -70 56 -24 Q86 30 70 96 Q54 108 38 92 L34 30 L-34 30 L-38 92 Q-54 108 -70 96 Q-86 30 -56 -24 Z" />}
            {hs_ === 'bob' && <path d="M-56 -24 Q-76 -66 0 -76 Q76 -66 56 -24 Q72 20 60 56 Q40 66 34 50 L34 20 L-34 20 L-34 50 Q-40 66 -60 56 Q-72 20 -56 -24 Z" />}
            {hs_ === 'ponytail' && <><path d="M-54 -20 Q-66 -72 0 -74 Q66 -72 54 -20 L40 -10 L-40 -10 Z" /><path d="M26 -58 Q112 -96 108 8 Q104 76 72 58 Q88 6 44 -34 Z" /></>}
            {hs_ === 'bun' && <><path d="M-54 -20 Q-66 -72 0 -74 Q66 -72 54 -20 L40 -10 L-40 -10 Z" /><circle cx="0" cy="-86" r="28" /></>}
          </g>}
          {hs_ && <><ellipse cx="-50" cy="6" rx="10" ry="15" fill={skin} {...line} strokeWidth="5" /><ellipse cx="50" cy="6" rx="10" ry="15" fill={skin} {...line} strokeWidth="5" /></>}
          <circle r="50" fill={skin} {...line} />
          {hs_ && <g><path d="M-51 -12 Q-62 -74 0 -72 Q62 -74 51 -12 Q44 -30 30 -42 Q4 -40 -28 -22 Q-40 -26 -51 -12 Z" fill={hairc} {...line} /><path d="M-6 -68 Q-30 -56 -40 -34 M12 -69 Q-8 -52 -16 -38 M34 -62 Q44 -50 46 -34" stroke={K} strokeWidth="3" fill="none" opacity="0.45" strokeLinecap="round" /></g>}
          {hs_ && !sleep && <path d="M-20 -9 l-9 -6 M-13 -14 l-4 -9 M31 -9 l9 -6 M38 -13 l4 -9" stroke={K} strokeWidth="4.5" strokeLinecap="round" fill="none" />}
          {sleep ? <path d="M-26 -6 q10 8 20 0 M8 -6 q10 8 20 0" fill="none" stroke={K} strokeWidth="5" strokeLinecap="round" /> : <Eyes x={6} y={-6} gap={34} f={f} r={8} />}
          {act === 'angry' && <path d="M-34 -26 L-6 -14 M42 -26 L14 -14" stroke={K} strokeWidth="7" strokeLinecap="round" />}
          {mustache && <path transform="translate(6 0)" d="M-30 14 Q-16 -6 0 6 Q16 -6 30 14 Q16 8 0 15 Q-16 8 -30 14 Z" fill="#2a1d14" stroke="#2a1d14" strokeWidth="4" strokeLinejoin="round" />}
          {hs_ && act !== 'angry' && <path d="M-9 20 q15 13 30 0 q-15 4 -30 0 Z" fill="#e0607a" />}
          <path d={act === 'angry' ? 'M-10 26 q16 -14 32 0' : 'M-10 18 q16 14 32 0'} fill="none" stroke={K} strokeWidth="5" strokeLinecap="round" />
          {hat === 'straw' && <path d="M-80 -28 H80 M-40 -32 Q0 -100 40 -32 Z" fill="#e6c25a" stroke={K} strokeWidth="12" strokeLinejoin="round" />}
          {hat === 'egypt' && <path d="M-52 -10 Q-50 -72 0 -70 Q50 -72 52 -10 L70 45 L45 45 L40 -28 H-40 L-45 45 L-70 45 Z" fill="#2f6fd6" {...line} />}
          {hat === 'hood' && <path d="M-60 35 Q-75 -75 0 -72 Q75 -75 60 35 Q55 -45 0 -42 Q-55 -45 -60 35 Z" fill="#6b4f35" {...line} />}
          {hat === 'turban' && <path d="M-56 -14 Q-54 -78 0 -80 Q54 -78 56 -14 Q0 -40 -56 -14 Z" fill="#f4ecd8" {...line} />}
          {hat === 'fez' && <path d="M-32 -42 L-24 -92 H24 L32 -42 Z" fill="#c8342f" {...line} />}
          {hat === 'crown' && <path d="M-46 -40 L-50 -108 L-24 -76 L0 -118 L24 -76 L50 -108 L46 -40 Z" fill="#ffd21f" {...line} />}
          {hat === 'cap' && <path d="M-54 -18 Q-50 -80 6 -78 Q56 -76 54 -18 L96 -10 Q60 -4 54 -18 Z" fill="#3a6ea5" {...line} />}
          {hat === 'veil' && <g><path fillRule="evenodd" d="M-64 30 Q-88 -86 0 -86 Q88 -86 64 30 Q74 150 38 205 H-38 Q-74 150 -64 30 Z M-52 -4 Q-52 -64 0 -64 Q52 -64 52 -4 Q52 54 0 60 Q-52 54 -52 -4 Z" fill="#fff" opacity="0.92" {...line} /><path d="M-30 -70 L-24 -98 L-10 -78 L0 -104 L10 -78 L24 -98 L30 -70 Z" fill="#ffd21f" {...line} strokeWidth="5" /></g>}
          {hat === 'scarf' && <path d="M-58 30 Q-70 -76 0 -74 Q70 -76 58 30 Q50 -34 0 -38 Q-50 -34 -58 30 Z" fill="#c8342f" {...line} />}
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

// ---- KAHVE BÖLÜMÜ İÇİN YENİ PARÇALAR ----
export const Cup: React.FC<{ x: number; y: number; s?: number; frame: number; steam?: boolean; salt?: boolean }> = ({ x, y, s = 1, frame, steam = true, salt }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {steam && [-30, 0, 30].map((dx, i) => { const t = ((frame + i * 20) % 60) / 60; return <path key={i} d={`M${dx} ${-70 - t * 70} q-14 -22 0 -44 q14 -22 0 -44`} fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity={0.85 * (1 - t)} />; })}
    <ellipse cx="0" cy="-4" rx="125" ry="26" fill="#f1f1f1" {...line} />
    <path d="M-80 -88 H80 Q78 -4 40 -4 H-40 Q-78 -4 -80 -88 Z" fill="#fff" {...line} />
    <path d="M80 -70 q50 0 40 34 q-10 26 -46 20" fill="none" stroke={K} strokeWidth="18" strokeLinecap="round" />
    <path d="M80 -70 q50 0 40 34 q-10 26 -46 20" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
    <ellipse cx="0" cy="-88" rx="80" ry="14" fill="#4a2c1a" {...line} strokeWidth="5" />
    {salt && [-40, -8, 26].map((dx, i) => <rect key={i} x={dx} y={-135 - i * 4} width="9" height="9" fill="#fff" stroke={K} strokeWidth="2" transform={`rotate(${frame * 4 + i * 30} ${dx} -130)`} />)}
  </g>
);
export const Cezve: React.FC<{ x: number; y: number; s?: number; frame: number; foam?: number }> = ({ x, y, s = 1, frame, foam = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-30 -230 L-95 0 H95 L30 -230 Z" fill="#c98a4a" {...line} />
    <path d="M-30 -230 H30 L40 -258 H-40 Z" fill="#d9a066" {...line} />
    <path d="M-34 -250 q-26 12 -6 24" fill="none" stroke={K} strokeWidth="7" strokeLinecap="round" />
    <path d="M90 -90 L270 -200" stroke={K} strokeWidth="26" strokeLinecap="round" />
    <path d="M90 -90 L270 -200" stroke="#3b2a20" strokeWidth="12" strokeLinecap="round" />
    {foam > 0 && <ellipse cx="0" cy={-262} rx={34 + foam * 14} ry={10 + foam * 16} fill="#c79a6b" {...line} strokeWidth="5" />}
    {[0, 1, 2].map((i) => { const t = ((frame + i * 18) % 54) / 54; return <path key={i} d={`M${-20 + i * 20} ${-270 - t * 60} q-12 -20 0 -40`} fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity={1 - t} />; })}
  </g>
);
export const Bean: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse rx="38" ry="52" fill="#5a3320" {...line} strokeWidth="6" />
    <path d="M0 -44 Q-16 0 0 44" fill="none" stroke="#2a150b" strokeWidth="6" strokeLinecap="round" />
  </g>
);
export const CoffeeBush: React.FC<{ x: number; y: number; s?: number; frame: number; cherries?: number }> = ({ x, y, s = 1, frame, cherries = 6 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-8 0 V-190" stroke={K} strokeWidth="26" strokeLinecap="round" />
    {[[-130, -150, -20], [120, -160, 22], [-60, -260, -8], [70, -270, 8], [0, -190, 0]].map(([lx, ly, r], i) => (
      <path key={i} transform={`translate(${lx} ${ly}) rotate(${r + Math.sin(frame / 20 + i) * 3})`} d="M-70 0 Q0 -90 70 0 Q0 60 -70 0 Z" fill="#3f8f4a" {...line} strokeWidth="6" />
    ))}
    {Array.from({ length: cherries }, (_, i) => <circle key={i} cx={-110 + ((i * 97) % 230)} cy={-140 - ((i * 53) % 130)} r="19" fill="#d6342c" stroke={K} strokeWidth="5" />)}
  </g>
);
export const Goat: React.FC<P & { hop?: boolean; wild?: boolean }> = (p) => {
  const { frame: f, hop, wild } = p;
  const up = hop ? Math.abs(Math.sin(f / 3)) * 70 : 0;
  return (
    <G {...p}>
      <g transform={`translate(0 ${-up})`}>
        {[-60, -30, 40, 70].map((lx, i) => <Leg key={i} x={lx} y={-95} h={82} w={14} c="#e8e2d4" a={swing(f, hop, i * 1.6, 28)} />)}
        <ellipse cx="0" cy="-125" rx="105" ry="55" fill="#f2ede0" {...line} />
        <path d="M-102 -135 q-26 -14 -12 -38" fill="none" stroke={K} strokeWidth="9" strokeLinecap="round" />
        <g transform="translate(110 -175)">
          <path d="M-22 -34 q-12 -50 30 -62 M10 -34 q8 -52 52 -50" fill="none" stroke="#7a5a30" strokeWidth="16" strokeLinecap="round" />
          <ellipse rx="42" ry="36" fill="#f2ede0" {...line} />
          <ellipse cx="-34" cy="-2" rx="26" ry="11" fill="#f2ede0" {...line} transform="rotate(25 -34 -2)" />
          <path d="M16 30 q-6 40 6 50" fill="none" stroke={K} strokeWidth="9" strokeLinecap="round" />
          <circle cx="12" cy="-6" r="9" fill={wild ? '#ff4438' : '#fff'} stroke={K} strokeWidth="4" />
          <ellipse cx="12" cy="-6" rx="7" ry="2.6" fill={K} />
          <circle cx="40" cy="10" r="5" fill={K} />
        </g>
      </g>
    </G>
  );
};
export const Tray: React.FC<{ x: number; y: number; s?: number; glass?: boolean; salt?: boolean; frame?: number }> = ({ x, y, s = 1, glass = true, salt, frame = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse rx="150" ry="22" fill="#d9dde2" {...line} />
    {glass && <g><path d="M-38 -10 L-30 -150 H30 L38 -10 Z" fill="#bfe8f5" stroke={K} strokeWidth="7" strokeLinejoin="round" /><path d="M-33 -80 H33" stroke="#fff" strokeWidth="6" />{salt && [-14, 6, 18].map((dx, i) => <rect key={i} x={dx} y={-170 - i * 6 + Math.sin(frame / 5 + i) * 4} width="9" height="9" fill="#fff" stroke={K} strokeWidth="2" />)}</g>}
  </g>
);
export const Zzz: React.FC<{ x: number; y: number; frame: number; s?: number }> = ({ x, y, frame, s = 1 }) => (
  <g>{[0, 1, 2].map((i) => { const k = ((frame + i * 20) % 60) / 60; return <text key={i} x={x + k * 70} y={y - k * 160} fontSize={(46 + i * 14) * s} fontWeight="900" fill="#fff" stroke={K} strokeWidth="3" opacity={1 - k}>Z</text>; })}</g>
);
