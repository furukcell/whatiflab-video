import React from 'react';

// Tam ekran arka planlar (1080x1920). <svg> içinde karakterlerden ÖNCE çizilir. Zemin: y = 1450.
type F = { frame: number };
const K = '#0a0a0a';
const L = { stroke: K, strokeWidth: 7, strokeLinejoin: 'round' as const };
export const GROUND = 1450;
const Box = ({ x, y, w, h, c }: { x: number; y: number; w: number; h: number; c: string }) => <rect x={x} y={y} width={w} height={h} fill={c} {...L} />;
const Sky = ({ top, low }: { top: string; low: string }) => {
  const id = `sky${top.slice(1)}${low.slice(1)}`;
  return (<><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="0.75" stopColor={low} /></linearGradient></defs><rect width="1080" height="1920" fill={`url(#${id})`} /></>);
};
const Ground = ({ c }: { c: string }) => <rect x="-10" y={GROUND} width="1100" height="480" fill={c} {...L} />;
const Stars = ({ frame }: F) => <g fill="#fff">{Array.from({ length: 45 }, (_, i) => <circle key={i} cx={(i * 263) % 1080} cy={(i * 149) % 800} r={3 + (i % 3)} opacity={0.4 + 0.6 * Math.abs(Math.sin(frame / 18 + i))} />)}</g>;
const Clouds = ({ frame }: F) => <g fill="#fff" opacity="0.85">{[0, 1, 2].map((i) => <path key={i} transform={`translate(${((i * 450 + frame * (0.6 + i * 0.2)) % 1500) - 250} ${220 + i * 130})`} d="M0 60 Q0 10 55 20 Q80 -35 140 10 Q200 0 200 60 Z" />)}</g>;
const Smoke = ({ x, y, frame }: F & { x: number; y: number }) => <g fill="#8d9097">{[0, 1, 2, 3].map((i) => { const t = ((frame + i * 22) % 88) / 88; return <circle key={i} cx={x + t * 140} cy={y - t * 260} r={22 + t * 55} opacity={1 - t} />; })}</g>;

export const Bedroom = ({ frame, time = '04.17' }: F & { time?: string }) => (
  <g>
    <Sky top="#161b3d" low="#2a2f5c" />
    <Box x={620} y={280} w={340} h={420} c="#0b1030" />
    <circle cx="860" cy="390" r="55" fill="#fff3b0" />
    <path d="M790 280 V700 M620 490 H960" {...L} />
    <Ground c="#4a3529" />
    <Box x={60} y={950} w={70} h={560} c="#7a4a2b" />
    <Box x={110} y={1240} w={760} h={220} c="#e8e4da" />
    <rect x="150" y="1160" width="230" height="110" rx="45" fill="#fff" {...L} />
    <path d={`M340 1260 Q600 ${1150 + Math.sin(frame / 20) * 12} 880 1250 V1470 H340 Z`} fill="#3d6fb8" {...L} />
    <Box x={890} y={1300} w={170} h={170} c="#7a4a2b" />
    <Box x={895} y={1200} w={160} h={90} c="#111" />
    <text x="975" y="1266" textAnchor="middle" fontSize="55" fontWeight="900" fill="#ff4438" opacity={frame % 30 < 22 ? 1 : 0.4}>{time}</text>
  </g>
);

export const Village = ({ frame }: F) => (
  <g>
    <Sky top="#62b6e8" low="#ffe3a8" />
    <Clouds frame={frame} />
    <path d="M-10 1150 Q270 850 600 1120 T1090 1000 V1460 H-10 Z" fill="#a8b860" {...L} />
    {[60, 400, 760].map((x, i) => (<g key={x}><Box x={x} y={1100 - (i % 2) * 60} w={250} h={230} c="#c99a66" /><path d={`M${x - 30} ${1100 - (i % 2) * 60} l155 -140 l155 140 Z`} fill="#8a5a2e" {...L} /><Box x={x + 90} y={1200 - (i % 2) * 60} w={70} h={130} c="#4a2f1c" /></g>))}
    <Ground c="#c8953f" />
    {Array.from({ length: 28 }, (_, i) => <path key={i} d={`M${i * 40 + 10} 1800 q${Math.sin(frame / 15 + i) * 18} -80 ${Math.sin(frame / 15 + i) * 26} -160`} stroke="#f2cd4e" strokeWidth="14" strokeLinecap="round" fill="none" />)}
  </g>
);

export const Egypt = ({ frame }: F) => (
  <g>
    <Sky top="#f09a4a" low="#ffe6a6" />
    <circle cx="830" cy="360" r={110 + Math.sin(frame / 20) * 6} fill="#fff1a0" />
    {[[40, 560, 520], [480, 400, 380], [800, 300, 280]].map(([x, w, h]) => (<g key={x}><path d={`M${x} 1250 l${w / 2} ${-h} l${w / 2} ${h} Z`} fill="#e0b25e" {...L} /><path d={`M${x + w / 2} ${1250 - h} l${w / 6} ${h} h${w / 3} Z`} fill="#b98a3e" {...L} /></g>))}
    <rect x="-10" y="1250" width="1100" height="200" fill="#3f9fc4" {...L} />
    {[1300, 1360, 1410].map((y, i) => <path key={y} d={`M${-200 + ((frame * (2 + i)) % 200)} ${y} ${'q50 -22 100 0 t100 0 '.repeat(7)}`} stroke="#bfe8f5" strokeWidth="7" fill="none" />)}
    <Ground c="#e6c27a" />
  </g>
);

export const Port = ({ frame }: F) => (
  <g>
    <Sky top="#7d8aa0" low="#c9c3b5" />
    <Clouds frame={frame} />
    {[0, 230, 460].map((x, i) => (<g key={x}><Box x={x} y={850 - i * 40} w={220} h={600 + i * 40} c="#a89f8c" /><path d={`M${x - 10} ${850 - i * 40} l120 -150 l120 150 Z`} fill="#7a3f33" {...L} />{[0, 1, 2].map((r) => <Box key={r} x={x + 70} y={930 + r * 150} w={70} h={90} c="#f5c45a" />)}</g>))}
    <g transform={`translate(880 ${1230 + Math.sin(frame / 18) * 12})`}><path d="M-170 0 H190 L130 120 H-120 Z" fill="#6b4328" {...L} /><path d="M0 0 V-400" {...L} /><path d={`M10 -380 Q${170 + Math.sin(frame / 12) * 20} -240 10 -90 Z`} fill="#f1e8d2" {...L} /></g>
    <Ground c="#6f665a" />
  </g>
);

export const Istanbul = ({ frame }: F) => (
  <g>
    <Sky top="#1b1e4a" low="#d9705a" />
    <Stars frame={frame} />
    <g fill="#241c3a">
      <path d="M180 1150 Q200 880 430 870 Q660 880 680 1150 Z M700 1150 Q720 1020 830 1010 Q950 1020 960 1150 Z" />
      {[110, 720, 1000].map((x) => <path key={x} d={`M${x - 18} 1150 V700 L${x} 610 L${x + 18} 700 V1150 Z`} />)}
      <rect x="0" y="1140" width="1080" height="320" />
    </g>
    {[0, 360, 720].map((x, i) => (<g key={x}><Box x={x + 20} y={1450} w={320} h={480} c={['#7a4d38', '#8c6240', '#6a4350'][i]} /><path d={`M${x - 10} 1450 l190 -130 l190 130 Z`} fill="#a8483a" {...L} /><Box x={x + 140} y={1550} w={80} h={110} c="#ffd36b" /></g>))}
  </g>
);

export const Factory = ({ frame }: F) => (
  <g>
    <Sky top="#8a7f78" low="#d8b99a" />
    {[220, 560, 880].map((x, i) => (<g key={x}><Smoke x={x} y={620} frame={frame + i * 17} /><Box x={x - 40} y={620} w={80} h={450} c="#8c4a3a" /></g>))}
    <path d="M40 1450 V1050 l200 -110 v110 l200 -110 v110 l200 -110 v110 l200 -110 v110 h200 v400 Z" fill="#5d5a63" {...L} />
    {[0, 1, 2, 3, 4].map((i) => <Box key={i} x={100 + i * 190} y={1180} w={100} h={130} c="#f5c45a" />)}
    <Ground c="#4c4a50" />
  </g>
);

export const Phone = ({ frame, empty = true }: F & { empty?: boolean }) => (
  <g>
    <Sky top="#2b1d52" low="#12102a" />
    <rect x="140" y="260" width="800" height="1400" rx="80" fill="#f4f4f7" stroke={K} strokeWidth="22" />
    <svg x="160" y="360" width="760" height="1200" viewBox="0 0 760 1200">
      {[0, 1, 2, 3, 4].map((i) => (<g key={i} transform={`translate(30 ${i * 420 - ((frame * 7) % 420)})`}><rect width="700" height="380" rx="28" fill="#dcdce4" />{empty && <text x="350" y="215" textAnchor="middle" fontSize="54" fontWeight="900" fill="#8a8a99">İçerik bulunamadı</text>}</g>))}
    </svg>
  </g>
);
