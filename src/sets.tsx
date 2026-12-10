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

export const Bedroom = ({ frame, time = '04.17', day }: F & { time?: string; day?: boolean }) => (
  <g>
    <Sky top={day ? '#6fbfe8' : '#161b3d'} low={day ? '#ffe9b8' : '#2a2f5c'} />
    <Box x={620} y={280} w={340} h={420} c={day ? '#9fdcf5' : '#0b1030'} />
    <circle cx="860" cy="390" r="55" fill={day ? '#ffd21f' : '#fff3b0'} />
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

export const Egypt = ({ frame, sun = true }: F & { sun?: boolean }) => (
  <g>
    <Sky top="#f09a4a" low="#ffe6a6" />
    {sun && <circle cx="830" cy="360" r={110 + Math.sin(frame / 20) * 6} fill="#fff1a0" />}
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

// ================= KAHVE BÖLÜMÜ ARKA PLANLARI =================
export const Highlands = ({ frame }: F) => (
  <g>
    <Sky top="#4fb0e8" low="#d8f0c8" />
    <Clouds frame={frame} />
    <path d="M-10 1100 Q250 820 560 1050 T1090 900 V1460 H-10 Z" fill="#8fc36a" {...L} />
    <path d="M-10 1250 Q300 1050 700 1230 T1090 1150 V1460 H-10 Z" fill="#6fae52" {...L} />
    <Ground c="#5a9a45" />
    {[90, 330, 600, 850, 980].map((x, i) => (<g key={x} transform={`translate(${x} ${1500 + (i % 2) * 120})`}><path d="M-6 0 V-120" stroke={K} strokeWidth="22" strokeLinecap="round" />{[-1, 1].map((d) => <path key={d} d={`M0 -90 q${d * 90} -90 ${d * 150} -10 q${d * -70} 60 ${d * -150} 10 Z`} fill="#2f7d3a" {...L} strokeWidth="6" />)}{[0, 1, 2].map((j) => <circle key={j} cx={-40 + j * 40} cy={-60 - (j % 2) * 20} r="14" fill="#d6342c" stroke={K} strokeWidth="4" />)}</g>))}
  </g>
);
export const Tekke = ({ frame }: F) => (
  <g>
    <Sky top="#20254f" low="#e8864e" />
    <Stars frame={frame} />
    <circle cx="840" cy="560" r="85" fill="#fff3b0" />
    <rect x="-10" y="1180" width="1100" height="280" fill="#d9a766" {...L} />
    <path d="M120 1180 V820 Q120 700 270 700 H810 Q960 700 960 820 V1180 Z" fill="#c99556" {...L} />
    <path d="M410 1180 V960 Q410 880 540 880 Q670 880 670 960 V1180 Z" fill={`rgb(255,${190 + Math.sin(frame / 6) * 20},90)`} {...L} />
    {[220, 860].map((x) => <g key={x}><path d={`M${x} 960 V900`} stroke={K} strokeWidth="8" /><circle cx={x} cy="1000" r={34 + Math.sin(frame / 5) * 3} fill="#ffd36b" stroke={K} strokeWidth="7" /></g>)}
    <Ground c="#b58a52" />
  </g>
);
export const Kahvehane = ({ frame, empty = false }: F & { empty?: boolean }) => (
  <g>
    <rect width="1080" height="1920" fill="#7a4a2b" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${i * 140} 0 V1450`} stroke="#5f3a20" strokeWidth="10" />)}
    {[100, 640].map((x) => <g key={x}><Box x={x} y={430} w={340} h={430} c="#9fdcf5" /><path d={`M${x + 170} 430 V860 M${x} 645 H${x + 340}`} {...L} /></g>)}
    {[200, 540, 880].map((x, i) => <g key={x}><path d={`M${x} 0 V${160 + i * 20}`} stroke={K} strokeWidth="6" /><path d={`M${x - 55} ${220 + i * 20} Q${x} ${110 + i * 20} ${x + 55} ${220 + i * 20} Z`} fill="#e8a93a" {...L} /></g>)}
    <rect y="1450" width="1080" height="470" fill="#4a2f1c" {...L} />
    {[-30, 560].map((x) => <g key={x}><Box x={x} y={1130} w={540} h={320} c="#a8483a" />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${x + 20 + i * 90} 1150 l45 40 l45 -40`} stroke="#f0d890" strokeWidth="7" fill="none" />)}</g>)}
    {!empty && [300, 800].map((x) => <g key={x}><Box x={x - 90} y={1330} w={180} h={20} c="#c98f52" /><path d={`M${x - 60} 1350 V1450 M${x + 60} 1350 V1450`} stroke={K} strokeWidth="14" /></g>)}
  </g>
);
export const LondonHall = ({ frame }: F) => (
  <g>
    <rect width="1080" height="1920" fill="#5a3a26" />
    {Array.from({ length: 6 }, (_, i) => <Box key={i} x={30 + i * 170} y={380} w={140} h={900} c="#6d4630" />)}
    <path d="M540 0 V190" stroke={K} strokeWidth="8" />
    <g transform={`translate(540 ${250 + Math.sin(frame / 25) * 6})`}><path d="M-170 0 H170 L110 60 H-110 Z" fill="#d8b14a" {...L} />{[-120, -40, 40, 120].map((x) => <path key={x} d={`M${x} 0 q-14 -60 0 -80 q14 20 0 80`} fill="#ffd36b" stroke={K} strokeWidth="4" />)}</g>
    <rect y="1450" width="1080" height="470" fill="#3a2518" {...L} />
    <Box x={40} y={1240} w={1000} h={90} c="#8a5a2e" />
    <path d="M110 1330 V1470 M970 1330 V1470" stroke={K} strokeWidth="26" />
  </g>
);
export const Office = ({ frame, time = '08.45', clock = true }: F & { time?: string; clock?: boolean }) => (
  <g>
    <rect width="1080" height="1920" fill="#e6ecf2" />
    <rect x="40" y="280" width="1000" height="780" fill="#bfe8f5" stroke={K} strokeWidth="9" />
    {[0, 1, 2, 3, 4].map((i) => { const h = 180 + ((i * 97) % 280); return <rect key={i} x={70 + i * 190} y={1060 - h} width="150" height={h} fill="#7c93b8" stroke={K} strokeWidth="6" />; })}
    {clock && <g transform="translate(540 160)"><circle r="90" fill="#fff" stroke={K} strokeWidth="9" /><text y="14" textAnchor="middle" fontSize="42" fontWeight="900" fill={K}>{time}</text></g>}
    <rect y="1450" width="1080" height="470" fill="#9aa3b0" {...L} />
    {[100, 640].map((x) => <g key={x}><Box x={x} y={1260} w={340} h={30} c="#c9a06a" /><path d={`M${x + 40} 1290 V1450 M${x + 300} 1290 V1450`} stroke={K} strokeWidth="14" /><Box x={x + 90} y={1140} w={150} h={110} c="#2a2f3a" /><rect x={x + 100} y="1150" width="130" height="85" fill={Math.floor(frame / 40) % 2 ? '#7fd0ff' : '#5fa8d8'} /></g>)}
  </g>
);
export const GelinSalon = ({ frame }: F) => (
  <g>
    <rect width="1080" height="1920" fill="#e8d3c0" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${i * 135 + 40} 0 V1450`} stroke="#d4b99f" strokeWidth="12" />)}
    <Box x={110} y={300} w={230} h={300} c="#c9a06a" /><rect x="125" y="315" width="200" height="270" fill="#9fdcf5" />
    <path d="M60 0 Q120 400 70 900 H400 Q350 400 420 0 Z" fill="#b84a5a" opacity="0.92" stroke={K} strokeWidth="8" />
    <Box x={640} y={380} w={300} h={220} c="#f6efe0" />
    <path d="M700 560 q40 -120 80 0 M790 560 q40 -100 80 0" stroke="#4a8a5a" strokeWidth="9" fill="none" />
    <rect y="1450" width="1080" height="470" fill="#6e2c36" {...L} />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${60 + i * 150} 1500 l60 60 l-60 60 l-60 -60 Z`} fill="#c9a06a" opacity="0.6" />)}
    <path d="M60 1380 Q60 1180 220 1180 H860 Q1020 1180 1020 1380 V1500 H60 Z" fill="#3d6f9a" {...L} />
    <g transform="translate(540 1650)"><rect x="-300" y="-40" width="600" height="60" rx="14" fill="#a8703e" stroke={K} strokeWidth="8" /><path d="M-250 20 V120 M250 20 V120" stroke={K} strokeWidth="16" /><ellipse cx="-120" cy="-55" rx="70" ry="22" fill="#fff" stroke={K} strokeWidth="6" />{[0, 1, 2].map((i) => <rect key={i} x={30 + i * 70} y="-80" width="52" height="42" rx="8" fill="#f2c4d0" stroke={K} strokeWidth="5" />)}</g>
  </g>
);
export const CityDay = ({ frame }: F) => (
  <g>
    <Sky top="#7cc4ee" low="#ffe9b8" />
    <Clouds frame={frame} />
    {Array.from({ length: 6 }, (_, i) => { const h = 450 + ((i * 337) % 500); return (
      <g key={i}><rect x={i * 182} y={GROUND - h} width="170" height={h} fill={['#7a8fb8', '#8fa3c8', '#6a7fa8'][i % 3]} stroke={K} strokeWidth="7" />
        {Array.from({ length: 12 }, (_, j) => <rect key={j} x={i * 182 + 28 + (j % 2) * 70} y={GROUND - h + 35 + Math.floor(j / 2) * 68} width="42" height="38" fill="#cfeeff" />)}</g>); })}
    <rect y={GROUND} width="1080" height="470" fill="#4a4d56" {...L} />
  </g>
);
