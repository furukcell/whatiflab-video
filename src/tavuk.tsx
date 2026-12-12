import React from 'react';
import { K, line } from './chars';
import { rnd } from './para';
import { GROUND } from './scene';

// Video 7 (tavuk) için yeni parçalar. Eski videoların parçalarına dokunmaz, sadece ekler. Hepsi <svg> içinde kullanılır.
type F = { frame: number };
const sk = line;
const FONTSTR = "Inter,'DejaVu Sans',sans-serif";

const SkyG: React.FC<{ id: string; top: string; low: string }> = ({ id, top, low }) => (
  <><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="0.8" stopColor={low} /></linearGradient></defs><rect width="1080" height="1920" fill={`url(#${id})`} /></>
);
const Floor: React.FC<{ c: string; y?: number }> = ({ c, y = GROUND }) => <rect x="-10" y={y} width="1100" height="500" fill={c} {...sk} />;

/* ---------------- MEKÂNLAR ---------------- */
export const Forest: React.FC<F> = ({ frame }) => (
  <g>
    <SkyG id="tv-forest" top="#2f7d5a" low="#d4f0b4" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${160 + i * 250} 0 L${60 + i * 250} 1450 L${260 + i * 250} 1450 Z`} fill="#fff7c2" opacity={0.1 + 0.05 * Math.sin(frame / 30 + i)} />)}
    {Array.from({ length: 9 }, (_, i) => { const x = i * 140 - 20, h = 620 + rnd(i) * 300; return <g key={i} opacity="0.6"><rect x={x} y={1450 - h} width="46" height={h} fill="#3f5a3a" /><ellipse cx={x + 23} cy={1450 - h} rx="120" ry="150" fill="#3f9a5a" /></g>; })}
    {[[40, 1], [1040, -1]].map(([x, d], i) => (
      <g key={i}>
        <path d={`M${x - 70} 1450 Q${x - 50} 700 ${x - 20} 0 H${x + 90 * (d as number)} Q${x + 60 * (d as number)} 700 ${x + 90 * (d as number)} 1450 Z`} fill="#6b4a2a" {...sk} />
        <ellipse cx={(x as number) + 30 * (d as number)} cy="120" rx="260" ry="210" fill="#2f8a4a" {...sk} />
        {[0, 1, 2].map((k) => <path key={k} d={`M${(x as number) + 40 * (d as number) + k * 34 * (d as number)} 300 q${Math.sin(frame / 20 + k) * 14} 160 0 320`} stroke="#2f6a2f" strokeWidth="12" fill="none" strokeLinecap="round" />)}
      </g>
    ))}
    <Floor c="#6a8f3d" />
    {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${i * 50} 1900 q${Math.sin(frame / 15 + i) * 14} -60 ${Math.sin(frame / 15 + i) * 20} -130`} stroke="#4f8a2f" strokeWidth="10" strokeLinecap="round" fill="none" />)}
    {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={(i * 211 + frame * 0.6) % 1080} cy={300 + ((i * 331 + frame * (0.5 + (i % 3) * 0.2)) % 1000)} r="5" fill="#fff7a0" opacity="0.7" />)}
  </g>
);

export const Rome: React.FC<F> = ({ frame }) => (
  <g>
    <SkyG id="tv-rome" top="#e58a3b" low="#ffe7b0" />
    <circle cx="820" cy="330" r="120" fill="#fff1a0" stroke={K} strokeWidth="7" />
    <path d="M-10 1180 Q260 1040 540 1140 T1090 1080 V1300 H-10 Z" fill="#b9a57a" {...sk} />
    {[120, 300, 760, 940].map((x, i) => <g key={i} transform={`translate(${x} 1360)`}><rect x="-26" y="-340" width="52" height="340" fill="#f0e6d0" {...sk} /><rect x="-44" y="-362" width="88" height="26" fill="#f0e6d0" {...sk} /><rect x="-44" y="-12" width="88" height="22" fill="#f0e6d0" {...sk} /></g>)}
    <path d="M60 1000 H980 L520 800 Z" fill="#c9b48a" {...sk} />
    {[330, 540, 760].map((x, i) => <g key={i} transform={`translate(${x} 1400)`}><path d="M-100 0 L0 -130 L100 0 Z" fill="#b3262c" {...sk} /><rect x="-18" y="-60" width="36" height="60" fill="#4a2f1c" {...sk} strokeWidth="5" /></g>)}
    {[200, 880].map((x, i) => <g key={i} transform={`translate(${x} 1450)`}><path d="M0 0 V-330" stroke={K} strokeWidth="14" strokeLinecap="round" /><path d={`M0 -330 q60 ${Math.sin(frame / 8 + i) * 12 + 18} 130 0 V-240 q-60 ${Math.sin(frame / 8 + i) * 12 + 18} -130 0 Z`} fill="#b3262c" {...sk} strokeWidth="6" /></g>)}
    <Floor c="#c9b48a" />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${i * 120 - 20} 1450 V1920`} stroke="#a89468" strokeWidth="5" />)}
  </g>
);

export const Sea: React.FC<F & { y?: number; amp?: number }> = ({ frame, y = 1300, amp = 20 }) => (
  <g>
    <rect x="-10" y={y} width="1100" height={1920 - y} fill="#2d7fc4" />
    {[0, 1, 2].map((r) => <path key={r} d={`M-10 ${y + r * 70} ` + Array.from({ length: 14 }, (_, i) => `q40 ${Math.sin(frame / 10 + i + r) * amp - 30} 80 0`).join(' ')} fill="none" stroke={r ? '#9fd8f0' : '#fff'} strokeWidth="9" strokeLinecap="round" opacity={0.9 - r * 0.2} />)}
    <rect x="-10" y={y} width="1100" height={1920 - y} fill="none" {...sk} />
  </g>
);

export const PalaceKitchen: React.FC<F> = ({ frame }) => (
  <g>
    <SkyG id="tv-palace" top="#7a2e22" low="#e8a85a" />
    {Array.from({ length: 6 }, (_, c) => Array.from({ length: 11 }, (_, r) => <rect key={`${c}${r}`} x={c * 190 - 40} y={r * 120 - 20} width="180" height="110" rx="10" fill={(c + r) % 2 ? '#2d6fb5' : '#fff'} opacity="0.25" />))}
    {[200, 540, 880].map((x, i) => <g key={i} transform={`translate(${x} 1000)`}><path d="M-110 450 V-120 Q-110 -300 0 -300 Q110 -300 110 -120 V450 Z" fill="#2b1620" {...sk} />{i === 1 && <><path d="M-70 450 Q-50 200 0 190 Q50 200 70 450 Z" fill="#ff8a1f" {...sk} strokeWidth="6" /><path d={`M-34 450 Q-20 300 0 ${280 - Math.sin(frame / 3) * 18} Q20 300 34 450 Z`} fill="#ffd21f" /></>}</g>)}
    {[130, 330, 540, 750, 950].map((x, i) => <g key={i} transform={`translate(${x} ${300 + (i % 2) * 60})`}><path d="M0 -300 V0" stroke={K} strokeWidth="6" /><circle r="62" cy="30" fill="#c9702c" {...sk} /><ellipse rx="62" ry="12" cy="-14" fill="#e09050" {...sk} strokeWidth="5" /></g>)}
    <Floor c="#8a5a3a" />
    <rect x="-10" y="1380" width="1100" height="80" fill="#b98550" {...sk} />
  </g>
);

export const Lab: React.FC<F> = ({ frame }) => (
  <g>
    <SkyG id="tv-lab" top="#1d5a66" low="#9fd8d0" />
    {[0, 1].map((r) => <g key={r}><rect x="60" y={420 + r * 330} width="960" height="26" fill="#cfd5dc" {...sk} />{Array.from({ length: 6 }, (_, i) => { const x = 140 + i * 160, col = ['#ff5a8a', '#39d0a0', '#ffd21f', '#6ab0ff', '#b56bff', '#ff9a3a'][(i + r * 2) % 6]; return <g key={i} transform={`translate(${x} ${420 + r * 330})`}><path d="M-20 0 V-70 L-52 -150 H52 L20 -70 V0 Z" fill="#e8f6ff" opacity="0.9" {...sk} strokeWidth="5" /><path d="M-30 -20 H30 L48 -120 H-48 Z" fill={col} opacity="0.85" />{[0, 1, 2].map((b) => <circle key={b} cx={-14 + b * 14} cy={-30 - ((frame * (1 + b * 0.4) + i * 11 + b * 30) % 80)} r="5" fill="#fff" opacity="0.8" />)}</g>; })}</g>)}
    <Floor c="#d9e4ea" />
    <rect x="-10" y="1380" width="1100" height="90" fill="#8fa3b3" {...sk} />
  </g>
);

export const MarketSet: React.FC<F> = ({ frame }) => (
  <g>
    <SkyG id="tv-market" top="#f4f0e6" low="#d9e2ea" />
    {[0, 1, 2].map((r) => <g key={r}><rect x="40" y={520 + r * 260} width="1000" height="20" fill="#8a98a8" {...sk} />{Array.from({ length: 8 }, (_, i) => <g key={i} transform={`translate(${100 + i * 120} ${520 + r * 260})`}><rect x="-44" y="-100" width="88" height="100" rx="10" fill={['#e0524a', '#ff8a4a', '#fff', '#3da86b'][(i + r) % 4]} {...sk} strokeWidth="5" /><rect x="-30" y="-60" width="60" height="26" rx="6" fill="#fff" opacity="0.9" /></g>)}</g>)}
    {[200, 540, 880].map((x, i) => <g key={i}><path d={`M${x} 0 V120`} stroke={K} strokeWidth="6" /><ellipse cx={x} cy="150" rx="90" ry="26" fill="#fffbe0" opacity={0.9 - 0.2 * Math.abs(Math.sin(frame / 40 + i))} stroke={K} strokeWidth="5" /></g>)}
    <Floor c="#b9c3cc" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${i * 220 - 40} 1450 L${i * 300 - 200} 1920`} stroke="#9aa6b2" strokeWidth="5" />)}
  </g>
);

export const HomeKitchen: React.FC<F & { dim?: number }> = ({ frame }) => (
  <g>
    <SkyG id="tv-home" top="#ffe9b8" low="#fff6dc" />
    <g transform="translate(180 380)"><rect width="320" height="360" rx="16" fill="#bfe8f5" {...sk} strokeWidth="10" /><path d="M160 0 V360 M0 180 H320" stroke={K} strokeWidth="8" /><circle cx="250" cy="90" r="46" fill="#fff1a0" opacity="0.9" /><path d="M-30 -20 Q60 150 -30 380 M350 -20 Q260 150 350 380" fill="#f08a8a" opacity="0.8" stroke={K} strokeWidth="6" /></g>
    {[620, 860].map((x, i) => <rect key={i} x={x} y="300" width="210" height="260" rx="14" fill="#c99a66" {...sk} />)}
    <rect x="620" y="900" width="420" height="40" fill="#8a5a2e" {...sk} />
    <Floor c="#d9b88a" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${i * 140} 1450 V1920`} stroke="#b8946a" strokeWidth="5" />)}
  </g>
);

/* ---------------- NESNELER ---------------- */
export const Drumstick: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0 -20 V60" stroke={K} strokeWidth="26" strokeLinecap="round" /><path d="M0 -20 V60" stroke="#fff" strokeWidth="14" strokeLinecap="round" />
    <circle cx="-10" cy="64" r="14" fill="#fff" {...sk} strokeWidth="5" /><circle cx="10" cy="64" r="14" fill="#fff" {...sk} strokeWidth="5" />
    <path d="M-44 -70 Q-52 -140 0 -142 Q52 -140 46 -70 Q40 -20 0 -16 Q-40 -20 -44 -70 Z" fill="#c9742a" {...sk} />
    <path d="M-20 -110 q14 -16 32 -6" stroke="#f0b070" strokeWidth="9" fill="none" strokeLinecap="round" />
  </g>
);
export const Bone: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-60 0 H60" stroke={K} strokeWidth="30" strokeLinecap="round" /><path d="M-60 0 H60" stroke="#f4ecd8" strokeWidth="18" strokeLinecap="round" />
    {[[-68, -12], [-68, 12], [68, -12], [68, 12]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r="14" fill="#f4ecd8" {...sk} strokeWidth="5" />)}
  </g>
);
export const Bucket: React.FC<{ x: number; y: number; s?: number; pop?: number }> = ({ x, y, s = 1, pop = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (0.4 + 0.6 * Math.min(1, pop))})`}>
    {[[-70, -150, -24], [-10, -176, 6], [60, -156, 26], [-30, -130, -8]].map(([dx, dy, r], i) => <Drumstick key={i} x={dx} y={dy} rot={r} s={0.8} />)}
    <path d="M-122 -140 H122 L92 0 H-92 Z" fill="#d62828" {...sk} />
    {[-84, -28, 28, 84].map((c, i) => <path key={i} d={`M${c - 13} -140 L${c * 0.76 - 10} 0 H${c * 0.76 + 10} L${c + 13} -140 Z`} fill="#fff" />)}
    <path d="M-122 -140 H122 L92 0 H-92 Z" fill="none" {...sk} />
    <rect x="-134" y="-162" width="268" height="26" rx="12" fill="#fff" {...sk} />
  </g>
);
export const Egg2: React.FC<{ x: number; y: number; s?: number; rot?: number; c?: string }> = ({ x, y, s = 1, rot = 0, c = '#fbf4e4' }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><ellipse rx="22" ry="29" fill={c} {...sk} strokeWidth="6" /></g>
);
export const Virus: React.FC<{ x: number; y: number; s?: number; frame: number }> = ({ x, y, s = 1, frame }) => (
  <g transform={`translate(${x} ${y}) rotate(${frame * 0.8}) scale(${s})`}>
    {Array.from({ length: 10 }, (_, i) => <g key={i} transform={`rotate(${i * 36})`}><path d="M0 -40 V-66" stroke={K} strokeWidth="9" strokeLinecap="round" /><circle cy="-72" r="11" fill="#9b5de5" {...sk} strokeWidth="5" /></g>)}
    <circle r="42" fill="#7bd05a" {...sk} /><circle cx="-12" cy="-8" r="8" fill="#fff" {...sk} strokeWidth="4" /><circle cx="14" cy="-6" r="8" fill="#fff" {...sk} strokeWidth="4" /><circle cx="-10" cy="-8" r="3.5" fill={K} /><circle cx="16" cy="-6" r="3.5" fill={K} />
  </g>
);
export const Syringe: React.FC<{ x: number; y: number; s?: number; rot?: number; fill?: number; c?: string }> = ({ x, y, s = 1, rot = 0, fill = 1, c = '#39f0a0' }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-160 0 H-110" stroke={K} strokeWidth="10" strokeLinecap="round" /><path d="M-120 -30 V30" stroke={K} strokeWidth="14" strokeLinecap="round" />
    <rect x="-110" y="-26" width="210" height="52" rx="10" fill="#e8f6ff" {...sk} /><rect x={-104} y="-20" width={198 * fill} height="40" rx="6" fill={c} opacity="0.85" />
    <path d="M100 0 H190" stroke={K} strokeWidth="10" strokeLinecap="round" /><path d="M100 -18 V18" stroke={K} strokeWidth="12" strokeLinecap="round" />
  </g>
);
export const Bowl: React.FC<{ x: number; y: number; s?: number; frame: number; c?: string; steam?: boolean; empty?: boolean }> = ({ x, y, s = 1, frame, c = '#f0c060', steam = true, empty }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {steam && !empty && [0, 1, 2].map((i) => { const k = ((frame + i * 18) % 54) / 54; return <path key={i} d={`M${-40 + i * 40} ${-70 - k * 90} q16 -24 0 -48`} stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round" opacity={1 - k} />; })}
    <path d="M-110 -60 Q-100 40 0 44 Q100 40 110 -60 Z" fill="#f4f1ea" {...sk} />
    <ellipse cy="-60" rx="110" ry="24" fill={empty ? '#e0dccf' : c} {...sk} />
  </g>
);
export const Pan: React.FC<{ x: number; y: number; s?: number; rot?: number; heat?: boolean }> = ({ x, y, s = 1, rot = 0, heat }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M90 -10 H270" stroke={K} strokeWidth="30" strokeLinecap="round" /><path d="M90 -10 H270" stroke="#7a4a2b" strokeWidth="18" strokeLinecap="round" />
    <path d="M-120 -30 H120 L100 20 H-100 Z" fill="#3a3f4a" {...sk} />
    <ellipse cy="-30" rx="120" ry="22" fill={heat ? '#6a3a3a' : '#2a2e36'} {...sk} />
  </g>
);
export const EggCarton: React.FC<{ x: number; y: number; s?: number; empty?: boolean }> = ({ x, y, s = 1, empty = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-150 0 L-130 -80 H130 L150 0 Z" fill="#c9b48a" {...sk} />
    {[-90, -30, 30, 90].map((cx, i) => <g key={i}><ellipse cx={cx} cy="-52" rx="22" ry="12" fill="#a89468" stroke={K} strokeWidth="5" />{!empty && <Egg2 x={cx} y={-64} s={0.8} />}</g>)}
  </g>
);
export const Cheese: React.FC<{ x: number; y: number; s?: number; kind: 'kasar' | 'beyaz' }> = ({ x, y, s = 1, kind }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {kind === 'kasar'
      ? <><path d="M-110 0 L110 0 L110 -60 L-110 -110 Z" fill="#ffd44a" {...sk} />{[[-50, -30], [20, -22], [70, -40]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r="12" fill="#e0a82a" {...sk} strokeWidth="4" />)}</>
      : <><rect x="-90" y="-90" width="180" height="90" rx="10" fill="#fffdf4" {...sk} />{[[-40, -50], [30, -30], [50, -62]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r="8" fill="#e8e2cc" {...sk} strokeWidth="4" />)}</>}
  </g>
);
export const Turtle: React.FC<{ x: number; y: number; s?: number; frame: number; walk?: boolean; flip?: boolean }> = ({ x, y, s = 1, frame, walk = true, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {[-70, -20, 40, 90].map((lx, i) => <ellipse key={i} cx={lx + (walk ? Math.sin(frame / 7 + i * 1.6) * 8 : 0)} cy="-12" rx="22" ry="16" fill="#6b9a3a" {...sk} strokeWidth="6" />)}
    <path d="M-120 -40 Q-110 -160 0 -170 Q110 -160 120 -40 Z" fill="#4a8a3a" {...sk} />
    {[[-50, -100], [0, -120], [50, -100], [0, -70]].map(([cx, cy], i) => <path key={i} d={`M${cx - 28} ${cy} l14 -24 h28 l14 24 l-14 24 h-28 Z`} fill="#6fb04a" stroke={K} strokeWidth="5" strokeLinejoin="round" />)}
    <g transform={`translate(${128 + Math.sin(frame / 12) * 4} -64)`}><ellipse rx="40" ry="30" fill="#6b9a3a" {...sk} strokeWidth="6" /><circle cx="14" cy="-8" r="7" fill="#fff" stroke={K} strokeWidth="4" /><circle cx="16" cy="-8" r="3" fill={K} /><path d="M10 12 q14 8 28 0" stroke={K} strokeWidth="4" fill="none" strokeLinecap="round" /></g>
    <path d="M-120 -34 l-34 10 l34 6 Z" fill="#6b9a3a" {...sk} strokeWidth="5" />
  </g>
);
export const Petition: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x="-130" y="-170" width="260" height="340" rx="10" fill="#fffdf0" {...sk} />
    <text y="-110" textAnchor="middle" fontSize="40" fontWeight="900" fill="#e0342c" fontFamily={FONTSTR}>DİLEKÇE</text>
    {[-60, -20, 20, 60, 100].map((ly, i) => <path key={i} d={`M-90 ${ly} H${90 - (i % 2) * 40}`} stroke="#8a8a8a" strokeWidth="8" strokeLinecap="round" />)}
  </g>
);
export const Bubble2: React.FC<{ x: number; y: number; txt: string; p: number; w?: number; fs?: number; tail?: number }> = ({ x, y, txt, p, w = 560, fs = 56, tail = -60 }) => {
  const sc = Math.min(1, Math.max(0, p / 0.3)); if (sc <= 0) return null;
  const e = 1 - Math.pow(1 - sc, 3);
  return (
    <g transform={`translate(${x} ${y}) scale(${e})`}>
      <path d={`M${tail - 30} 60 L${tail - 60} 130 L${tail + 30} 60 Z`} fill="#fff" {...sk} strokeWidth="9" />
      <rect x={-w / 2} y="-70" width={w} height="140" rx="50" fill="#fff" {...sk} strokeWidth="9" />
      <rect x={tail - 30} y="52" width="60" height="18" fill="#fff" />
      <text y={fs * 0.34} textAnchor="middle" fontSize={fs} fontWeight="900" fill={K} fontFamily={FONTSTR}>{txt}</text>
    </g>
  );
};
export const Tag: React.FC<{ x: number; y: number; txt: string; s?: number; c?: string; fg?: string }> = ({ x, y, txt, s = 44, c = '#fff', fg = K }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={s} fontWeight="900" fill={fg === K ? c : fg} stroke={K} strokeWidth="10" paintOrder="stroke fill" fontFamily={FONTSTR}>{txt}</text>
);
export const Cross: React.FC<{ x: number; y: number; r?: number; p?: number }> = ({ x, y, r = 120, p = 1 }) => (
  <g opacity={Math.min(1, p * 4)}><path d={`M${x - r} ${y - r} L${x + r} ${y + r} M${x + r} ${y - r} L${x - r} ${y + r}`} stroke="#e0342c" strokeWidth="26" strokeLinecap="round" strokeDasharray="900" strokeDashoffset={900 * (1 - Math.min(1, p))} /></g>
);
export const Spot: React.FC<{ a?: number }> = ({ a = 0.55 }) => (
  <g><defs><radialGradient id="tv-spot"><stop offset="0.4" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity={a} /></radialGradient></defs><rect width="1080" height="1920" fill="url(#tv-spot)" /></g>
);

// SVG içinde çalışan etiket (ui.tsx'teki Chip HTML olduğu için <Stage> içinde görünmez).
export const SChip: React.FC<{ txt: string; at: number; t: number; x: number; y: number; col?: string; size?: number }> = ({ txt, at, t, x, y, col = '#ffd21f', size = 38 }) => {
  const a = Math.min(1, Math.max(0, (t - at) / 0.3)); if (a <= 0) return null;
  const e = 1 - Math.pow(1 - a, 3);
  const w = txt.length * size * 0.7 + 56, h = size + 34;
  return (
    <g transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * e})`} opacity={e}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={col} stroke={K} strokeWidth="6" />
      <text y={size * 0.36} textAnchor="middle" fontSize={size} fontWeight="900" fill="#111" fontFamily={FONTSTR}>{txt}</text>
    </g>
  );
};
