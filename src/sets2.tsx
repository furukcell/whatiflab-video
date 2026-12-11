import React from 'react';
import { K, line } from './chars';
import { Palm, Ziggurat, Column, Dune, Sun, Cloud, Bird, Castle, Windmill, Lights, rnd } from './para';
import { GROUND } from './scene';

type F = { frame: number };
const Sky: React.FC<{ id: string; top: string; low: string }> = ({ id, top, low }) => (
  <><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="0.8" stopColor={low} /></linearGradient></defs><rect width="1080" height="1920" fill={`url(#${id})`} /></>
);
const Ground: React.FC<{ c: string; y?: number }> = ({ c, y = GROUND }) => <rect x="-10" y={y} width="1100" height="500" fill={c} {...line} />;
const Flame: React.FC<{ x: number; y: number; frame: number; s?: number }> = ({ x, y, frame, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x="-8" y="0" width="16" height="70" fill="#5a3d28" {...line} strokeWidth="5" /><path d={`M0 -4 Q-34 -40 0 ${-86 - Math.sin(frame / 2) * 10} Q34 -40 0 -4 Z`} fill="#ff8a1f" {...line} strokeWidth="5" /><path d={`M0 -4 Q-16 -26 0 ${-50 - Math.sin(frame / 2.4) * 6} Q16 -26 0 -4 Z`} fill="#ffd21f" /></g>
);

/* simülasyon ekranı: koyu ızgara + tarama çizgileri */
export const SimGrid: React.FC<F & { tint?: string }> = ({ frame, tint = '#39f0a0' }) => (
  <g>
    <Sky id="simsky" top="#050a18" low="#0d1f3a" />
    {Array.from({ length: 22 }, (_, i) => { const k = ((i * 90 + frame * 2.4) % 1980); const y = 900 + k * 0.52; return <path key={i} d={`M0 ${y} H1080`} stroke={tint} strokeWidth={2 + k / 500} opacity={0.12 + k / 3000} />; })}
    {Array.from({ length: 25 }, (_, i) => <path key={i} d={`M${540 + (i - 12) * 40} 900 L${540 + (i - 12) * 240} 1920`} stroke={tint} strokeWidth="2" opacity="0.18" />)}
    {Array.from({ length: 36 }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={((rnd(i + 40) * 1800 - frame * (0.4 + rnd(i + 7)) * 1.4) % 1800 + 1800) % 1800} r={2 + rnd(i + 3) * 4} fill={tint} opacity={0.25 + 0.5 * Math.abs(Math.sin(frame / 20 + i))} />)}
    {Array.from({ length: 60 }, (_, i) => <rect key={i} x="0" y={i * 32 + (frame % 32)} width="1080" height="3" fill="#000" opacity="0.18" />)}
  </g>
);

/* Mezopotamya */
export const Meso: React.FC<F> = ({ frame }) => (
  <g>
    <Sky id="meso" top="#f2a24e" low="#ffe9b0" />
    <Sun x={820} y={330} frame={frame} />
    {[0, 1, 2].map((i) => <Cloud key={i} x={((i * 470 + frame * (0.5 + i * 0.25)) % 1500) - 260} y={180 + i * 110} s={1 + i * 0.2} c="#fff6dc" />)}
    {[0, 1, 2, 3].map((i) => <Bird key={i} x={(((frame * 2.2 + i * 150) % 1300) - 100)} y={420 + Math.sin(frame / 20 + i) * 30 + i * 36} frame={frame + i * 3} s={0.9} />)}
    <Ziggurat x={250} y={1230} s={0.8} />
    <path d="M-10 1230 Q300 1190 700 1225 T1100 1215 V1280 H-10 Z" fill="#c9a060" {...line} />
    <rect x="-10" y="1260" width="1100" height="190" fill="#3f9fc4" {...line} />
    {[1290, 1340, 1395].map((y, i) => <path key={y} d={`M${-200 + ((frame * (1.6 + i)) % 200)} ${y} ${'q50 -20 100 0 t100 0 '.repeat(7)}`} stroke="#bfe8f5" strokeWidth="7" fill="none" />)}
    <Palm x={90} y={1270} s={0.9} frame={frame} /><Palm x={980} y={1260} s={0.75} frame={frame + 12} />
    <Ground c="#d8b070" />
    {[[140, 1560], [420, 1700], [760, 1600], [940, 1780], [260, 1830]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={60 + (i % 2) * 26} ry="14" fill="#c49a5c" opacity="0.7" />)}
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${620 + i * 150} ${1180})`}><path d={`M-60 0 L-50 -90 H50 L60 0 Z`} fill={['#e0342c', '#2f6fd6', '#f2b53a'][i]} {...line} strokeWidth="6" /><path d="M-70 -90 Q0 -140 70 -90 Z" fill={['#f7d9a0', '#f7d9a0', '#fff'][i]} {...line} strokeWidth="6" /></g>)}
  </g>
);

/* Lidya sarayı */
export const Sard: React.FC<F> = ({ frame }) => (
  <g>
    <Sky id="sard" top="#3a2f5c" low="#8a6aa0" />
    <rect x="300" y="420" width="480" height="720" rx="240" fill="#9fd8f0" {...line} />
    <path d="M300 900 Q540 840 780 900 V1140 H300 Z" fill="#3f9fc4" /><path d="M360 960 q60 -20 120 0 t120 0 t120 0" stroke="#ffd21f" strokeWidth="8" fill="none" opacity="0.8" />
    <circle cx="640" cy="640" r="60" fill="#fff1a0" />
    <rect x="-10" y="1230" width="1100" height="720" fill="#e8dcc0" {...line} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-100 + i * 200} 1230 L${540 + (i - 3.5) * 420} 1920`} stroke="#b9a984" strokeWidth="4" />)}
    {[1300, 1400, 1540, 1720].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke="#b9a984" strokeWidth="4" />)}
    <Column x={120} y={1260} s={1.35} /><Column x={960} y={1260} s={1.35} />
    <path d="M30 520 H230 V760 L130 700 L30 760 Z" fill="#b3262c" {...line} /><path d="M850 520 H1050 V760 L950 700 L850 760 Z" fill="#b3262c" {...line} />
    <circle cx="130" cy="620" r="36" fill="#ffd21f" {...line} strokeWidth="5" /><circle cx="950" cy="620" r="36" fill="#ffd21f" {...line} strokeWidth="5" />
    <Flame x={250} y={1000} frame={frame} s={1.4} /><Flame x={830} y={1000} frame={frame + 5} s={1.4} />
  </g>
);

/* İpek Yolu */
export const Silk: React.FC<F> = ({ frame }) => (
  <g>
    <Sky id="silk" top="#6a3d8f" low="#ffb35a" />
    <Sun x={540} y={620} r={170} frame={frame} c="#ffe08a" />
    <path d="M-10 900 L160 640 L300 840 L470 560 L640 860 L820 600 L1090 900 V1100 H-10 Z" fill="#7a4a8a" {...line} />
    <path d="M-10 1000 L200 800 L380 960 L560 780 L760 960 L940 820 L1090 980 V1200 H-10 Z" fill="#a8587a" {...line} />
    {[0, 1, 2, 3].map((i) => <Bird key={i} x={(((frame * 1.8 + i * 210) % 1300) - 100)} y={300 + i * 50 + Math.sin(frame / 22 + i) * 20} frame={frame + i * 4} s={0.8} />)}
    <Dune y={1200} c="#f0b860" amp={110} ph={frame * 0.4 % 200} /><Dune y={1330} c="#e8a448" amp={90} ph={-(frame * 0.8 % 200)} />
    <Ground c="#d89a3c" y={1450} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${((frame * (8 + (i % 4) * 3) + i * 140) % 1400) - 200} ${1300 + i * 48} h${120 + (i % 3) * 60}`} stroke="#fff" strokeWidth="5" opacity="0.35" strokeLinecap="round" />)}
    {[[160, 1520], [880, 1560]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M0 0 V-90 M0 -50 q-36 0 -36 -40 M0 -34 q36 0 36 -44" stroke={K} strokeWidth="22" fill="none" strokeLinecap="round" /><path d="M0 0 V-90 M0 -50 q-36 0 -36 -40 M0 -34 q36 0 36 -44" stroke="#4fae52" strokeWidth="10" fill="none" strokeLinecap="round" /></g>)}
  </g>
);

/* Orta Çağ köyü */
export const Medieval: React.FC<F> = ({ frame }) => (
  <g>
    <Sky id="med" top="#7da6c9" low="#e8efe0" />
    {[0, 1, 2].map((i) => <Cloud key={i} x={((i * 480 + frame * (0.5 + i * 0.2)) % 1500) - 260} y={170 + i * 120} s={1.1} />)}
    <path d="M-10 1100 Q300 960 560 1060 T1090 1000 V1300 H-10 Z" fill="#9bb86a" {...line} />
    <Castle x={800} y={1040} s={0.55} frame={frame} /><Windmill x={170} y={1130} s={0.75} frame={frame} />
    <path d="M-10 1240 Q300 1160 620 1230 T1090 1190 V1470 H-10 Z" fill="#7fa650" {...line} />
    {[[330, 1250], [520, 1290]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x="-70" y="-110" width="140" height="110" fill="#c99a66" {...line} /><path d="M-90 -110 l90 -80 l90 80 Z" fill="#8a5a2e" {...line} /><rect x="-20" y="-70" width="40" height="70" fill="#4a2f1c" {...line} strokeWidth="5" /></g>)}
    <Ground c="#a98a54" />
    {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${i * 70 - 10} 1450 v-60 M${i * 70 - 10} 1420 h70`} stroke="#6b4a28" strokeWidth="9" strokeLinecap="round" />)}
    {Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${i * 46} 1900 q${Math.sin(frame / 15 + i) * 12} -50 ${Math.sin(frame / 15 + i) * 18} -100`} stroke="#6f9a45" strokeWidth="9" strokeLinecap="round" fill="none" />)}
  </g>
);

/* 2026 sokağı */
export const Street: React.FC<F> = ({ frame }) => (
  <g>
    <Sky id="st" top="#79c3ee" low="#e8f6ff" />
    {[0, 1].map((i) => <Cloud key={i} x={((i * 600 + frame * (0.6 + i * 0.3)) % 1500) - 260} y={170 + i * 150} s={1.1} />)}
    {[[-20, 560, 190, '#8aa0bd'], [160, 760, 150, '#a9b7c9'], [820, 640, 200, '#8a9ab0'], [980, 820, 140, '#b3becd']].map(([x, h, w, c], i) => <g key={i}><rect x={x as number} y={GROUND - (h as number) - 200} width={w as number} height={h as number} fill={c as string} {...line} />{Array.from({ length: 14 }, (_, k) => <rect key={k} x={(x as number) + 24 + (k % 3) * 46} y={GROUND - (h as number) - 170 + Math.floor(k / 3) * 70} width="26" height="40" fill={(k * 5 + i) % 4 === 0 ? '#ffe9a8' : '#dfeaf7'} stroke={K} strokeWidth="3" />)}</g>)}
    <rect x="-10" y="1380" width="1100" height="90" fill="#9aa3ad" {...line} />
    <Ground c="#6f7783" y={1450} />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={((i * 260 - frame * 6) % 1560 + 1560) % 1560 - 200} y="1640" width="150" height="16" rx="8" fill="#fff" opacity="0.9" />)}
    {[[40, 1450], [1010, 1450]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M0 0 V-190" stroke={K} strokeWidth="26" strokeLinecap="round" /><path d="M0 0 V-190" stroke="#7a4a2b" strokeWidth="14" strokeLinecap="round" /><circle cy="-240" r="90" fill="#4fae52" {...line} /></g>)}
  </g>
);

/* Düğün salonu */
export const Salon: React.FC<F> = ({ frame }) => (
  <g>
    <Sky id="sal" top="#4a1f3a" low="#a8506a" />
    <path d="M-10 -10 H1090 V420 Q540 520 -10 420 Z" fill="#b3262c" {...line} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${i * 270 - 10} 0 Q${i * 270 + 60} 400 ${i * 270 + 130} 60`} fill="none" stroke="#7a1a22" strokeWidth="10" opacity="0.5" />)}
    <Lights frame={frame} y={150} />
    <g transform="translate(540 1000)"><path d="M-260 450 V-120 Q-260 -330 0 -330 Q260 -330 260 -120 V450" fill="none" stroke="#ffd21f" strokeWidth="26" strokeLinecap="round" /><path d="M-260 450 V-120 Q-260 -330 0 -330 Q260 -330 260 -120 V450" fill="none" stroke={K} strokeWidth="6" strokeLinecap="round" />
      {Array.from({ length: 12 }, (_, i) => { const a = Math.PI + (i / 11) * Math.PI; return <circle key={i} cx={Math.cos(a) * 258} cy={-120 + Math.sin(a) * 210} r="22" fill={['#ff6a8a', '#fff', '#ff9ab0'][i % 3]} {...line} strokeWidth="5" />; })}
      <path d="M0 -150 C-60 -210 -140 -150 0 -50 C140 -150 60 -210 0 -150 Z" fill="#e0342c" {...line} /></g>
    <rect x="-10" y="1420" width="1100" height="500" fill="#7a4a2b" {...line} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${i * 140 - 40} 1420 V1920`} stroke="#5a3820" strokeWidth="5" />)}
    <rect x="300" y="1380" width="480" height="46" rx="10" fill="#d9a066" {...line} />
    {[[60, 1560], [1020, 1580]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 1, 2].map((k) => <g key={k} transform={`translate(${k * 22} ${-Math.sin((frame + i * 20) / 20 + k) * 8})`}><path d={`M0 0 V-${240 + k * 40}`} stroke={K} strokeWidth="5" /><ellipse cy={-270 - k * 40} rx="48" ry="62" fill={['#ff6a8a', '#ffd21f', '#6ae0ff'][k]} {...line} strokeWidth="5" /></g>)}</g>)}
  </g>
);
