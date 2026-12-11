import React from 'react';
import { G, K, line, Leg, Eyes, swing, P } from './chars';

const sk = { stroke: K, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
export const rnd = (seed: number) => { const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/* ---------------- TAVUK ---------------- */
export type HenPose = 'idle' | 'walk' | 'peck' | 'flap' | 'run' | 'sit';
export const Hen: React.FC<P & { pose?: HenPose; color?: string; crown?: boolean }> = (p) => {
  const { frame: f, pose = 'idle', color = '#f3ece0', crown } = p;
  const run = pose === 'run', walk = pose === 'walk' || run, peck = pose === 'peck', flap = pose === 'flap' || run;
  const bob = walk ? Math.abs(Math.sin(f / (run ? 2 : 3.5))) * (run ? 14 : 7) : pose === 'flap' ? Math.abs(Math.sin(f / 2.2)) * 24 : 0;
  const head = peck ? Math.max(0, Math.sin(f / 5)) * 42 : Math.sin(f / 9) * 2;
  const wing = flap ? Math.sin(f / 1.6) * 38 - 20 : Math.sin(f / 18) * 3;
  const sit = pose === 'sit';
  return (
    <G {...p}>
      {!sit && [-14, 22].map((lx, i) => <Leg key={i} x={lx} y={-48} h={44} w={9} c="#f08a24" a={swing(f, walk || flap, i * 2.4, run ? 46 : 26)} />)}
      <g transform={`translate(0 ${-bob + (sit ? 26 : 0)})`}>
        <path d="M-52 -80 Q-110 -120 -92 -150 Q-72 -112 -48 -104 Q-96 -92 -86 -60 Z" fill="#c9702c" {...sk} />
        <ellipse cx="0" cy="-76" rx="62" ry="46" fill={color} {...sk} />
        <g transform={`rotate(${wing} -8 -90)`}><path d="M-34 -96 Q10 -128 42 -86 Q6 -52 -34 -96 Z" fill="#e6dccb" {...sk} strokeWidth="6" /></g>
        <g transform={`translate(${52 + (peck ? head * 0.5 : 0)} ${-124 + head}) rotate(${peck ? head * 0.7 : 0})`}>
          {crown && <path d="M-16 -24 L-20 -58 L-8 -42 L0 -62 L8 -42 L20 -58 L16 -24 Z" fill="#ffd21f" {...sk} strokeWidth="5" />}
          <path d="M-12 -22 q4 -22 12 -10 q6 -20 14 -4 q8 -12 8 8 Z" fill="#e0342c" {...sk} strokeWidth="5" />
          <ellipse rx="26" ry="23" fill={color} {...sk} />
          <path d="M20 -4 l26 8 l-26 10 Z" fill="#f2a22a" {...sk} strokeWidth="5" />
          <path d="M14 20 q-4 18 4 22 q8 -6 4 -22" fill="#e0342c" {...sk} strokeWidth="4" />
          <circle cx="4" cy="-6" r="6.5" fill={K} /><circle cx="6" cy="-8" r="2" fill="#fff" />
        </g>
      </g>
    </G>
  );
};
export const Chick: React.FC<P & { walk?: boolean }> = (p) => {
  const { frame: f, walk = true } = p; const hop = walk ? Math.abs(Math.sin(f / 3)) * 14 : 0;
  return (
    <G {...p}>
      {[-8, 10].map((lx, i) => <Leg key={i} x={lx} y={-20} h={18} w={5} c="#f08a24" a={swing(f, walk, i * 2, 30)} />)}
      <g transform={`translate(0 ${-hop})`}>
        <circle cy="-40" r="28" fill="#ffd93a" {...sk} />
        <circle cx="22" cy="-62" r="18" fill="#ffd93a" {...sk} />
        <path d="M36 -62 l16 5 l-16 6 Z" fill="#f08a24" {...sk} strokeWidth="4" />
        <circle cx="26" cy="-66" r="4.5" fill={K} />
        <path d="M-26 -42 q-14 4 -10 -14" fill="none" stroke={K} strokeWidth="5" strokeLinecap="round" />
      </g>
    </G>
  );
};
export const Egg: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><ellipse rx="22" ry="29" fill="#fbf4e4" {...sk} strokeWidth="6" /><path d="M-8 -10 q4 -8 10 -8" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" /></g>
);

/* ---------------- EŞYALAR ---------------- */
export const Jug: React.FC<{ x: number; y: number; s?: number; rot?: number; c?: string }> = ({ x, y, s = 1, rot = 0, c = '#c9703a' }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-30 -150 Q-86 -110 -70 -50 Q-62 0 -34 0 H34 Q62 0 70 -50 Q86 -110 30 -150 Z" fill={c} {...sk} />
    <path d="M-24 -150 V-176 H24 V-150" fill={c} {...sk} />
    <ellipse cy="-176" rx="30" ry="9" fill="#7a3d18" {...sk} strokeWidth="5" />
    <path d="M-66 -110 q-52 -6 -42 38 q8 22 40 18 M66 -110 q52 -6 42 38 q-8 22 -40 18" fill="none" stroke={K} strokeWidth="14" strokeLinecap="round" />
    <path d="M-66 -110 q-52 -6 -42 38 q8 22 40 18 M66 -110 q52 -6 42 38 q-8 22 -40 18" fill="none" stroke={c} strokeWidth="6" strokeLinecap="round" />
    <path d="M-70 -90 q35 22 70 0 q35 -22 70 0 M-66 -66 q33 20 66 0 q33 -20 66 0" fill="none" stroke="#f7d9a0" strokeWidth="7" strokeLinecap="round" />
  </g>
);
export const Apricot: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <circle r="34" fill="#ff9d2e" {...sk} /><path d="M0 -34 q-4 14 0 28" stroke="#c9601a" strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M0 -34 q18 -22 34 -10 q-14 18 -34 10 Z" fill="#4fae52" {...sk} strokeWidth="5" /><circle cx="-12" cy="-12" r="7" fill="#ffc778" />
  </g>
);
export const Carpet: React.FC<{ x: number; y: number; s?: number; rot?: number; roll?: boolean }> = ({ x, y, s = 1, rot = 0, roll }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {roll ? (<g><rect x="-110" y="-40" width="220" height="80" rx="40" fill="#b3262c" {...sk} /><circle cx="-110" cy="0" r="40" fill="#e8a04a" {...sk} /><circle cx="-110" cy="0" r="20" fill="#b3262c" {...sk} strokeWidth="5" /><path d="M-70 -20 h140 M-70 20 h140" stroke="#f7d9a0" strokeWidth="6" /></g>)
      : (<g><rect x="-150" y="-90" width="300" height="180" fill="#b3262c" {...sk} /><rect x="-124" y="-66" width="248" height="132" fill="#1f4e8c" {...sk} strokeWidth="5" /><path d="M0 -50 L56 0 L0 50 L-56 0 Z" fill="#f7d9a0" {...sk} strokeWidth="5" /><circle r="14" fill="#b3262c" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-138 + i * 25} 90 v22 M${-138 + i * 25} -90 v-22`} stroke="#f7d9a0" strokeWidth="6" strokeLinecap="round" />)}</g>)}
  </g>
);
export const Silk: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#9b4fd0' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x="-70" y="-50" width="140" height="100" rx="14" fill={c} {...sk} /><ellipse cx="70" cy="0" rx="22" ry="50" fill="#d9a8f5" {...sk} /><path d="M-50 -20 q30 -20 60 0 M-50 10 q30 -20 60 0" stroke="#fff" strokeWidth="5" fill="none" opacity="0.6" /></g>
);
export const Sack: React.FC<{ x: number; y: number; s?: number; c?: string; top?: string }> = ({ x, y, s = 1, c = '#d8b878', top = '#e0342c' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-60 0 Q-80 -90 -34 -130 H34 Q80 -90 60 0 Z" fill={c} {...sk} /><ellipse cy="-128" rx="40" ry="14" fill={top} {...sk} strokeWidth="5" /><path d="M-36 -122 q36 20 72 0" stroke={K} strokeWidth="6" fill="none" /></g>
);
export const Camel: React.FC<P & { load?: React.ReactNode; walk?: boolean }> = (p) => {
  const { frame: f, walk = true, load } = p; const sw = (i: number) => swing(f, walk, i * 1.6, 18);
  const bob = walk ? Math.sin(f / 7) * 6 : 0;
  return (
    <G {...p}>
      {[-100, -64, 62, 98].map((lx, i) => <g key={i}><Leg x={lx} y={-170} h={160} w={18} c="#c99a5a" a={sw(i)} /></g>)}
      <g transform={`translate(0 ${-bob})`}>
        <path d="M-150 -190 Q-150 -240 -100 -250 Q-70 -300 -40 -250 Q10 -250 30 -250 Q60 -310 90 -250 Q150 -240 140 -190 Q130 -140 60 -140 H-80 Q-150 -140 -150 -190 Z" fill="#d4a766" {...sk} />
        <path d="M-150 -200 q-30 10 -24 50" fill="none" stroke={K} strokeWidth="10" strokeLinecap="round" />
        <path d="M110 -230 Q170 -300 190 -380" fill="none" stroke={K} strokeWidth="58" strokeLinecap="round" /><path d="M110 -230 Q170 -300 190 -380" fill="none" stroke="#d4a766" strokeWidth="44" strokeLinecap="round" />
        <g transform={`translate(205 ${-392 + Math.sin(f / 9) * 4})`}><ellipse rx="48" ry="30" fill="#d4a766" {...sk} /><ellipse cx="32" cy="8" rx="26" ry="20" fill="#e6c48d" {...sk} strokeWidth="5" /><circle cx="-4" cy="-8" r="8" fill="#fff" stroke={K} strokeWidth="4" /><circle cx="-2" cy="-8" r="4" fill={K} /><path d="M-24 -26 q-8 -24 10 -26" stroke={K} strokeWidth="7" fill="none" strokeLinecap="round" /></g>
        <path d="M-90 -250 h130" stroke="#b3262c" strokeWidth="16" strokeLinecap="round" opacity="0.9" />
        {load && <g transform="translate(-10 -290)">{load}</g>}
      </g>
    </G>
  );
};
export const Sheep: React.FC<P & { walk?: boolean }> = (p) => {
  const { frame: f, walk = true } = p; const hop = walk ? Math.abs(Math.sin(f / 4)) * 8 : 0;
  return (
    <G {...p}>
      {[-50, -20, 28, 56].map((lx, i) => <Leg key={i} x={lx} y={-70} h={62} w={11} c="#3a2f2a" a={swing(f, walk, i * 1.6, 22)} />)}
      <g transform={`translate(0 ${-hop})`}>
        {[[-50, -105, 40], [0, -125, 48], [52, -105, 40], [-20, -88, 44], [30, -85, 42]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#f4f1ea" {...sk} strokeWidth="6" />)}
        <g transform="translate(88 -112)"><ellipse rx="30" ry="26" fill="#3a2f2a" {...sk} /><circle cx="8" cy="-4" r="6" fill="#fff" /><circle cx="10" cy="-4" r="3" fill={K} /><ellipse cx="-22" cy="-6" rx="16" ry="8" fill="#3a2f2a" {...sk} strokeWidth="5" transform="rotate(30 -22 -6)" /></g>
      </g>
    </G>
  );
};
export const Seal: React.FC<{ x: number; y: number; s?: number; press?: number }> = ({ x, y, s = 1, press = 0 }) => (
  <g transform={`translate(${x} ${y + press * 30}) scale(${s})`}><rect x="-26" y="-130" width="52" height="82" rx="14" fill="#c98f52" {...sk} /><rect x="-60" y="-52" width="120" height="30" rx="8" fill="#ffd21f" {...sk} /><rect x="-52" y="-22" width="104" height="20" rx="6" fill="#b88a1f" {...sk} strokeWidth="5" /></g>
);
export const Throne: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-110 0 V-250 Q-110 -330 0 -330 Q110 -330 110 -250 V0 Z" fill="#ffd21f" {...sk} /><path d="M-70 0 V-240 Q-70 -290 0 -290 Q70 -290 70 -240 V0 Z" fill="#b3262c" {...sk} /><rect x="-130" y="-110" width="260" height="34" rx="12" fill="#ffd21f" {...sk} /><circle cy="-330" r="18" fill="#e0342c" {...sk} strokeWidth="5" /></g>
);
export const Ledger: React.FC<{ x: number; y: number; s?: number; rot?: number; open?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x="-80" y="-100" width="160" height="200" rx="10" fill="#8a5a2e" {...sk} /><rect x="-66" y="-88" width="132" height="176" rx="6" fill="#f4ead2" {...sk} strokeWidth="5" />{[-52, -28, -4, 20, 44].map((yy) => <path key={yy} d={`M-48 ${yy} h96`} stroke="#9a8a6a" strokeWidth="5" strokeLinecap="round" />)}</g>
);
export const Quill: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><path d="M0 0 Q-30 -120 70 -220 Q70 -100 10 -10 Z" fill="#f7f1e2" {...sk} /><path d="M0 0 L-20 40" stroke={K} strokeWidth="8" strokeLinecap="round" /></g>
);
export const Cart: React.FC<{ x: number; y: number; s?: number; frame: number; hens?: number; roll?: boolean }> = ({ x, y, s = 1, frame, hens = 4, roll = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-210 -150 H210 V-60 H-210 Z" fill="#9b6a38" {...sk} />
    {[-170, -60, 60, 170].map((cx, i) => <path key={i} d={`M${cx} -150 V-60`} stroke={K} strokeWidth="6" />)}
    <path d="M-200 -150 V-330 H200 V-150" fill="#b88650" {...sk} />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${-170 + i * 57} -150 V-330`} stroke={K} strokeWidth="6" />)}
    {Array.from({ length: hens }, (_, i) => <Hen key={i} x={-130 + i * 90} y={-150} s={0.52} frame={frame + i * 5} pose={i % 2 ? 'peck' : 'idle'} color={['#f3ece0', '#d9a066', '#e8e0d0', '#b9784a'][i % 4]} />)}
    {[-120, 120].map((cx, i) => <g key={i} transform={`translate(${cx} -34) rotate(${roll ? frame * 6 : 0})`}><circle r="62" fill="#7a4a2b" {...sk} /><circle r="14" fill="#d9a066" {...sk} strokeWidth="5" />{[0, 45, 90, 135].map((a) => <path key={a} d={`M0 0 L${Math.cos((a * Math.PI) / 180) * 58} ${Math.sin((a * Math.PI) / 180) * 58} M0 0 L${-Math.cos((a * Math.PI) / 180) * 58} ${-Math.sin((a * Math.PI) / 180) * 58}`} stroke={K} strokeWidth="6" />)}</g>)}
  </g>
);
export const Cage: React.FC<{ x: number; y: number; s?: number; frame: number; hens?: number }> = ({ x, y, s = 1, frame, hens = 2 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: hens }, (_, i) => <Hen key={i} x={-60 + i * 100} y={-6} s={0.62} frame={frame + i * 9} pose={i % 2 ? 'peck' : 'walk'} color={['#f3ece0', '#d9a066', '#e8e0d0'][i % 3]} />)}
    <rect x="-130" y="-170" width="260" height="170" rx="16" fill="none" stroke={K} strokeWidth="16" /><rect x="-130" y="-170" width="260" height="170" rx="16" fill="none" stroke="#b9bfc7" strokeWidth="7" />
    {[-90, -45, 0, 45, 90].map((cx) => <path key={cx} d={`M${cx} -170 V0`} stroke="#b9bfc7" strokeWidth="7" />)}
    <path d="M-60 -170 Q0 -240 60 -170" fill="none" stroke={K} strokeWidth="16" strokeLinecap="round" /><path d="M-60 -170 Q0 -240 60 -170" fill="none" stroke="#b9bfc7" strokeWidth="7" strokeLinecap="round" />
  </g>
);
export const Drum: React.FC<{ x: number; y: number; s?: number; frame: number }> = ({ x, y, s = 1, frame }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx="100" ry="30" cy="-140" fill="#f4ead2" {...sk} /><path d="M-100 -140 V-30 Q0 20 100 -30 V-140" fill="#a23a2c" {...sk} /><path d="M-100 -100 L-50 -40 L0 -100 L50 -40 L100 -100" fill="none" stroke="#ffd21f" strokeWidth="7" />
    {[0, 1].map((i) => <path key={i} d={`M${i ? 70 : -70} ${-210 + Math.abs(Math.sin(frame / 3 + i * 1.5)) * 70} l${i ? -30 : 30} ${-60}`} stroke={K} strokeWidth="14" strokeLinecap="round" />)}</g>
);

/* ---------------- DEKOR PARÇALARI ---------------- */
export const Palm: React.FC<{ x: number; y: number; s?: number; frame: number }> = ({ x, y, s = 1, frame }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d={`M0 0 Q${20 + Math.sin(frame / 30) * 4} -170 0 -330`} stroke={K} strokeWidth="38" fill="none" strokeLinecap="round" /><path d={`M0 0 Q${20 + Math.sin(frame / 30) * 4} -170 0 -330`} stroke="#9b6a38" strokeWidth="24" fill="none" strokeLinecap="round" />
    {[-70, -35, 0, 35, 70].map((r, i) => <path key={i} transform={`translate(0 -330) rotate(${r + Math.sin(frame / 20 + i) * 4})`} d="M0 0 Q60 -90 150 -40 Q70 -50 0 0 Z" fill="#3f9a4a" {...sk} strokeWidth="6" />)}</g>
);
export const Ziggurat: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#d9a45a' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x="-300" y="-110" width="600" height="110" fill={c} {...sk} /><rect x="-220" y="-210" width="440" height="100" fill={c} {...sk} /><rect x="-140" y="-300" width="280" height="90" fill={c} {...sk} /><rect x="-70" y="-370" width="140" height="70" fill="#c98a3c" {...sk} />
    <path d="M-30 0 V-110 M30 0 V-110 M-30 -110 L-60 -210 M30 -110 L60 -210" stroke={K} strokeWidth="6" fill="none" /></g>
);
export const Column: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x="-70" y="-60" width="140" height="60" fill="#e8e0cc" {...sk} /><rect x="-46" y="-460" width="92" height="400" fill="#f3ecd8" {...sk} />{[-24, 0, 24].map((c) => <path key={c} d={`M${c} -440 V-70`} stroke="#c9bfa0" strokeWidth="5" />)}<rect x="-76" y="-500" width="152" height="44" rx="10" fill="#e8e0cc" {...sk} /></g>
);
export const Dune: React.FC<{ y: number; c: string; amp?: number; ph?: number; h?: number }> = ({ y, c, amp = 90, ph = 0, h = 600 }) => (
  <path d={`M-10 ${y} ${Array.from({ length: 6 }, (_, i) => `Q${i * 200 + 100 + ph} ${y - amp * (i % 2 ? 0.5 : 1)} ${i * 200 + 200} ${y}`).join(' ')} V${y + h} H-10 Z`} fill={c} {...sk} />
);
export const Sun: React.FC<{ x: number; y: number; r?: number; frame: number; c?: string }> = ({ x, y, r = 110, frame, c = '#fff1a0' }) => (
  <g>{Array.from({ length: 14 }, (_, i) => <path key={i} transform={`translate(${x} ${y}) rotate(${i * 25.7 + frame * 0.35})`} d={`M${r + 18} -10 L${r + 80 + (i % 2) * 36} 0 L${r + 18} 10 Z`} fill={c} opacity="0.5" />)}<circle cx={x} cy={y} r={r} fill={c} {...sk} /></g>
);
export const Cloud: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#fff' }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 60 Q0 10 55 20 Q80 -35 140 10 Q200 0 200 60 Z" fill={c} opacity="0.9" />
);
export const Bird: React.FC<{ x: number; y: number; frame: number; s?: number }> = ({ x, y, frame, s = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d={`M-30 0 Q-15 ${-22 * Math.sin(frame / 3)} 0 0 Q15 ${-22 * Math.sin(frame / 3)} 30 0`} stroke={K} strokeWidth="6" fill="none" strokeLinecap="round" />
);
export const Castle: React.FC<{ x: number; y: number; s?: number; frame: number }> = ({ x, y, s = 1, frame }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x="-200" y="-260" width="400" height="260" fill="#b9b3a6" {...sk} />{[-200, -120, -40, 40, 120].map((cx) => <rect key={cx} x={cx} y="-300" width="60" height="44" fill="#b9b3a6" {...sk} />)}<rect x="-300" y="-380" width="110" height="380" fill="#a9a396" {...sk} /><rect x="190" y="-380" width="110" height="380" fill="#a9a396" {...sk} /><path d="M-310 -380 l65 -90 l65 90 Z M180 -380 l65 -90 l65 90 Z" fill="#a23a2c" {...sk} /><path d="M-60 0 V-110 Q0 -170 60 -110 V0 Z" fill="#4a2f1c" {...sk} />
    <path d={`M245 -470 v-70 l${50 + Math.sin(frame / 6) * 10} 16 l-50 18`} fill="#e0342c" {...sk} strokeWidth="5" /></g>
);
export const Windmill: React.FC<{ x: number; y: number; s?: number; frame: number }> = ({ x, y, s = 1, frame }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-60 0 L-36 -220 H36 L60 0 Z" fill="#d9c9a6" {...sk} /><path d="M-48 -220 L0 -290 L48 -220 Z" fill="#a23a2c" {...sk} /><g transform={`translate(0 -240) rotate(${frame * 1.8})`}>{[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M0 0 V-170" stroke={K} strokeWidth="9" /><rect x="6" y="-170" width="38" height="110" fill="#f4ead2" {...sk} strokeWidth="5" /></g>)}<circle r="14" fill="#7a4a2b" {...sk} strokeWidth="5" /></g></g>
);
export const Apartment: React.FC<{ x: number; y: number; s?: number; frame: number; hens?: number[] }> = ({ x, y, s = 1, frame, hens = [] }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x="-230" y="-760" width="460" height="760" fill="#cfc6b4" {...sk} />
    {Array.from({ length: 12 }, (_, i) => { const cx = -170 + (i % 3) * 120, cy = -700 + Math.floor(i / 3) * 160; const lit = (i * 7 + 3) % 5 !== 0; return <g key={i}><rect x={cx} y={cy} width="84" height="104" fill={lit ? '#ffe9a8' : '#6a7a8c'} {...sk} strokeWidth="6" /><path d={`M${cx + 42} ${cy} V${cy + 104} M${cx} ${cy + 52} H${cx + 84}`} stroke={K} strokeWidth="5" />{hens.includes(i) && <Hen x={cx + 42} y={cy + 96} s={0.34} frame={frame + i * 7} pose="peck" />}</g>; })}
    <rect x="-52" y="-120" width="104" height="120" fill="#5a3d28" {...sk} /><rect x="-250" y="-780" width="500" height="40" fill="#8a7e68" {...sk} /></g>
);
export const Lights: React.FC<{ frame: number; y?: number }> = ({ frame, y = 200 }) => (
  <g>{[0, 1].map((r) => <g key={r}><path d={`M-10 ${y + r * 70} Q540 ${y + 120 + r * 70} 1090 ${y + r * 70}`} stroke={K} strokeWidth="6" fill="none" />{Array.from({ length: 13 }, (_, i) => { const tt = (i + 0.5) / 13; const px = -10 + tt * 1100; const py = y + r * 70 + 120 * 2 * tt * (1 - tt) * 0.98; return <g key={i}><circle cx={px} cy={py + 18} r="16" fill={['#ffd21f', '#ff6a8a', '#6ae0ff', '#9bff6a'][(i + r) % 4]} stroke={K} strokeWidth="4" opacity={0.65 + 0.35 * Math.abs(Math.sin(frame / 7 + i * 1.3))} /></g>; })}</g>)}</g>
);
export const GuestSil: React.FC<{ x: number; y: number; s?: number; frame: number; c?: string; clap?: boolean; seed?: number }> = ({ x, y, s = 1, frame, c = '#3a3a52', clap = true, seed = 0 }) => {
  const b = Math.abs(Math.sin(frame / 5 + seed)) * 12;
  return <g transform={`translate(${x} ${y - b}) scale(${s})`}><path d="M-46 0 Q-50 -110 0 -130 Q50 -110 46 0 Z" fill={c} {...sk} strokeWidth="6" /><circle cy="-170" r="38" fill="#f0b98a" {...sk} strokeWidth="6" /><circle cx="-12" cy="-176" r="5" fill={K} /><circle cx="14" cy="-176" r="5" fill={K} />{clap && <path d={`M-28 -90 q${-10 + Math.sin(frame / 3 + seed) * 12} -50 28 -70 M28 -90 q${10 - Math.sin(frame / 3 + seed) * 12} -50 -28 -70`} stroke={K} strokeWidth="10" fill="none" strokeLinecap="round" />}</g>;
};

/* ---------------- EFEKTLER ---------------- */
export const Feathers: React.FC<{ x: number; y: number; t0: number; t: number; n?: number; spread?: number; c?: string }> = ({ x, y, t0, t, n = 14, spread = 260, c = '#fff' }) => {
  const k = t - t0; if (k < 0 || k > 2.6) return null;
  return <g>{Array.from({ length: n }, (_, i) => { const a = rnd(i + 3) * Math.PI * 2, d = (0.4 + rnd(i + 9)) * spread * Math.min(1, k * 2.2); const fall = k * k * 90; const px = x + Math.cos(a) * d + Math.sin(k * 3 + i) * 14, py = y + Math.sin(a) * d * 0.6 + fall; return <path key={i} transform={`translate(${px} ${py}) rotate(${k * 260 + i * 40})`} d="M0 -16 Q9 0 0 16 Q-9 0 0 -16 Z" fill={c} stroke={K} strokeWidth="3" opacity={Math.max(0, 1 - k / 2.6)} />; })}</g>;
};
export const Dust: React.FC<{ x: number; y: number; t0: number; t: number; dir?: number }> = ({ x, y, t0, t, dir = 1 }) => {
  const k = t - t0; if (k < 0 || k > 1.2) return null;
  return <g>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={x - dir * (i * 30 + k * 90)} cy={y - k * 40 - i * 4} r={14 + i * 5 + k * 18} fill="#e8dcc0" stroke={K} strokeWidth="4" opacity={Math.max(0, 0.9 - k / 1.2)} />)}</g>;
};
export const Burst: React.FC<{ x: number; y: number; t0: number; t: number; c?: string; r?: number }> = ({ x, y, t0, t, c = '#ffd21f', r = 160 }) => {
  const k = (t - t0) / 0.6; if (k < 0 || k > 1) return null;
  return <g transform={`translate(${x} ${y})`} opacity={1 - k}>{Array.from({ length: 10 }, (_, i) => <path key={i} transform={`rotate(${i * 36})`} d={`M${r * 0.35 * (0.3 + k)} -8 L${r * (0.5 + k * 0.6)} 0 L${r * 0.35 * (0.3 + k)} 8 Z`} fill={c} stroke={K} strokeWidth="4" />)}</g>;
};
export const Emote: React.FC<{ x: number; y: number; t0: number; t: number; kind: '?' | '!' | '…' | '💧' | '!?'; s?: number; dur?: number }> = ({ x, y, t0, t, kind, s = 1, dur = 1.6 }) => {
  const k = t - t0; if (k < 0 || k > dur) return null;
  const pop = Math.min(1, k / 0.18); const sc = (0.4 + 0.6 * (1 - Math.pow(1 - pop, 3))) * s * (k > dur - 0.25 ? (dur - k) / 0.25 : 1);
  return <g transform={`translate(${x} ${y - Math.sin(k * 6) * 5}) scale(${sc})`}>
    {kind === '💧' ? [0, 1, 2].map((i) => <path key={i} transform={`translate(${(i - 1) * 46} ${i === 1 ? -20 : 0}) translate(0 ${(k * 60 + i * 20) % 60})`} d="M0 -26 Q22 4 0 20 Q-22 4 0 -26 Z" fill="#7fd4ff" {...sk} strokeWidth="5" />)
      : <text textAnchor="middle" fontSize="120" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="10" paintOrder="stroke fill" fontFamily="Inter, 'DejaVu Sans', sans-serif">{kind}</text>}
  </g>;
};
export const SpeedLines: React.FC<{ frame: number; a?: number }> = ({ frame, a = 0.5 }) => (
  <g opacity={a}>{Array.from({ length: 16 }, (_, i) => { const y = (i * 131 + frame * 37) % 1920; return <rect key={i} x={(i * 97 + frame * 61) % 1080 - 200} y={y} width={220 + (i % 3) * 140} height="8" rx="4" fill="#fff" opacity="0.7" />; })}</g>
);
export const Confetti: React.FC<{ t: number; t0: number; n?: number }> = ({ t, t0, n = 40 }) => {
  const k = t - t0; if (k < 0 || k > 3) return null;
  return <g>{Array.from({ length: n }, (_, i) => { const x = rnd(i) * 1080, y = -60 + ((k * (260 + rnd(i + 5) * 260)) % 2100) ; return <rect key={i} transform={`translate(${x + Math.sin(k * 4 + i) * 30} ${y}) rotate(${k * 300 + i * 25})`} width="22" height="14" fill={['#ffd21f', '#ff6a8a', '#6ae0ff', '#9bff6a', '#fff'][i % 5]} stroke={K} strokeWidth="3" />; })}</g>;
};
export const Zigzag: React.FC<{ x: number; y: number; w?: number; frame: number }> = ({ x, y, w = 200, frame }) => (
  <path d={`M${x} ${y} l${w / 6} ${-20 * Math.sin(frame / 2)} l${w / 6} 40 l${w / 6} -40 l${w / 6} 40 l${w / 6} -40 l${w / 6} 20`} stroke="#ffd21f" strokeWidth="9" fill="none" strokeLinecap="round" />
);

/* ---------------- BÜYÜK PARÇALAR ---------------- */
export const PhoneBig: React.FC<{ x: number; y: number; s?: number; rot?: number; glow?: string; children?: React.ReactNode }> = ({ x, y, s = 1, rot = 0, glow, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {glow && <rect x="-250" y="-470" width="500" height="940" rx="70" fill={glow} opacity="0.35" />}
    <rect x="-230" y="-450" width="460" height="900" rx="64" fill="#1d1f27" {...sk} strokeWidth="10" />
    <rect x="-200" y="-410" width="400" height="820" rx="40" fill="#0f1a2c" />
    <rect x="-46" y="-430" width="92" height="22" rx="11" fill="#000" />
    <g>{children}</g>
  </g>
);
export const CoinBig: React.FC<{ x: number; y: number; r?: number; spin?: number; frame?: number; glitch?: number }> = ({ x, y, r = 150, spin = 0, glitch = 0 }) => {
  const sx = Math.cos(spin); const jit = glitch > 0 ? (rnd(Math.floor(glitch * 30)) - 0.5) * 40 * glitch : 0;
  return (
    <g transform={`translate(${x + jit} ${y}) scale(${sx} 1)`} opacity={1 - Math.min(1, glitch) * 0.2}>
      <circle r={r} fill="#ffd21f" {...sk} strokeWidth="10" /><circle r={r * 0.78} fill="#ffc400" stroke="#b88a1f" strokeWidth="8" />
      <text textAnchor="middle" y={r * 0.34} fontSize={r * 1.0} fontWeight="900" fill="#b88a1f" stroke={K} strokeWidth="5" paintOrder="stroke fill" fontFamily="Inter, 'DejaVu Sans', sans-serif">₺</text>
      <path d={`M${-r * 0.6} ${-r * 0.5} q${r * 0.3} ${-r * 0.3} ${r * 0.7} ${-r * 0.2}`} stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round" opacity="0.7" />
    </g>
  );
};
export const Earth: React.FC<{ x: number; y: number; r?: number; frame: number }> = ({ x, y, r = 200, frame }) => (
  <g transform={`translate(${x} ${y})`}>
    <clipPath id="earthclip"><circle r={r} /></clipPath>
    <circle r={r} fill="#3f9fe0" />
    <g clipPath="url(#earthclip)">
      {[0, 1].map((k) => <g key={k} transform={`translate(${((frame * 1.6 + k * r * 2.6) % (r * 5.2)) - r * 2.6} 0)`}>
        <path d={`M${-r * 0.8} ${-r * 0.3} q${r * 0.4} ${-r * 0.5} ${r * 0.8} ${-r * 0.1} q${r * 0.3} ${r * 0.4} ${-r * 0.1} ${r * 0.7} q${-r * 0.5} ${r * 0.2} ${-r * 0.7} ${-r * 0.6} Z`} fill="#5fbf5a" stroke={K} strokeWidth="5" />
        <path d={`M${r * 0.9} ${r * 0.1} q${r * 0.5} ${-r * 0.2} ${r * 0.6} ${r * 0.3} q${-r * 0.2} ${r * 0.5} ${-r * 0.6} ${r * 0.2} Z`} fill="#5fbf5a" stroke={K} strokeWidth="5" />
      </g>)}
      <ellipse cx={-r * 0.3} cy={-r * 0.35} rx={r * 0.5} ry={r * 0.28} fill="#fff" opacity="0.18" />
    </g>
    <circle r={r} fill="none" {...sk} strokeWidth="10" />
  </g>
);
export const Typed: React.FC<{ x: number; y: number; lines: string[]; t: number; at: number; cps?: number; size?: number; color?: string }> = ({ x, y, lines, t, at, cps = 26, size = 44, color = '#39f0a0' }) => {
  let budget = Math.max(0, (t - at) * cps);
  return <g fontFamily='"DejaVu Sans Mono","Courier New",monospace' fontWeight="800" fontSize={size} fill={color}>{lines.map((ln, i) => { const c = Math.min(ln.length, Math.floor(budget)); budget = Math.max(0, budget - ln.length - 4); const cur = c < ln.length || (i === lines.length - 1 && Math.floor(t * 3) % 2 === 0); return <text key={i} x={x} y={y + i * (size * 1.5)}>{ln.slice(0, c)}{cur && c > 0 ? '▌' : ''}</text>; })}</g>;
};
export const Mug: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (<g transform={`translate(${x} ${y}) scale(${s})`}><rect x="-40" y="-70" width="80" height="70" rx="10" fill="#fff" {...sk} /></g>);
