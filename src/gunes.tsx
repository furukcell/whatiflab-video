import React from 'react';
import { K, line } from './chars';
import { mixHex } from './fx';
import { clamp } from './ui';

export const FS = "Inter,'DejaVu Sans',sans-serif";
export const MONO = '"DejaVu Sans Mono","Courier New",monospace';
export const hs = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export const Sky: React.FC<{ id: string; top: string; low: string }> = ({ id, top, low }) => (
  <><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={low} /></linearGradient></defs><rect width="1080" height="1920" fill={`url(#${id})`} /></>
);
export const Stars: React.FC<{ frame: number; op?: number; n?: number; h?: number }> = ({ frame, op = 1, n = 90, h = 1400 }) => (
  <g opacity={op}>{Array.from({ length: n }, (_, i) => <circle key={i} cx={hs(i) * 1080} cy={hs(i + 77) * h} r={1.5 + hs(i + 9) * 3} fill="#fff" opacity={0.35 + 0.65 * Math.abs(Math.sin(frame / (18 + hs(i + 3) * 20) + i))} />)}</g>
);
export const Cloud: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#fff' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-120 30 Q-150 -20 -90 -30 Q-80 -90 -10 -70 Q50 -110 90 -50 Q150 -50 140 30 Z" fill={c} {...line} strokeWidth="6" /></g>
);
export const SunO: React.FC<{ x: number; y: number; r?: number; frame: number; on?: number; shades?: boolean }> = ({ x, y, r = 140, frame, on = 1, shades }) => (
  <g transform={`translate(${x} ${y})`}>
    <g transform={`rotate(${frame * 0.35})`}>{Array.from({ length: 14 }, (_, i) => <path key={i} transform={`rotate(${i * (360 / 14)})`} d={`M-16 ${-r - 18} L0 ${-r - 92} L16 ${-r - 18} Z`} fill="#ffd84a" opacity={0.7 * on} />)}</g>
    <circle r={r + 26 + Math.sin(frame / 14) * 6} fill="#ffe27a" opacity={0.35 * on} />
    <circle r={r} fill={mixHex('#2c2838', '#fff1a0', on)} stroke={K} strokeWidth="8" />
    {shades && <g><rect x={-r * 0.7} y={-r * 0.3} width={r * 0.55} height={r * 0.34} rx="10" fill={K} /><rect x={r * 0.15} y={-r * 0.3} width={r * 0.55} height={r * 0.34} rx="10" fill={K} /><path d={`M${-r * 0.15} ${-r * 0.2} H${r * 0.15}`} stroke={K} strokeWidth="8" /><path d={`M${-r * 0.35} ${r * 0.3} Q0 ${r * 0.65} ${r * 0.35} ${r * 0.3}`} fill="none" stroke={K} strokeWidth="9" strokeLinecap="round" /></g>}
  </g>
);
export const Moon: React.FC<{ x: number; y: number; r?: number; op?: number }> = ({ x, y, r = 90, op = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={op}><circle r={r + 24} fill="#dfe8ff" opacity="0.18" /><circle r={r} fill="#eef2ff" stroke={K} strokeWidth="7" />{[[-30, -20, 18], [26, 10, 24], [-8, 38, 12]].map(([cx, cy, cr], i) => <circle key={i} cx={cx} cy={cy} r={cr} fill="#cdd6ee" />)}</g>
);
export const EarthI: React.FC<{ x: number; y: number; r?: number; frame: number; ice?: number; vapor?: number; id?: string }> = ({ x, y, r = 200, frame, ice = 0, vapor = 0, id = 'e0' }) => (
  <g transform={`translate(${x} ${y})`}>
    <clipPath id={`ec_${id}`}><circle r={r} /></clipPath>
    <circle r={r} fill={mixHex('#3f9fe0', '#cfe9f7', ice)} />
    <g clipPath={`url(#ec_${id})`}>
      {[0, 1].map((k) => <g key={k} transform={`translate(${((frame * 0.9 + k * r * 2.6) % (r * 5.2)) - r * 2.6} 0)`}>
        <path d={`M${-r * 0.8} ${-r * 0.3} q${r * 0.4} ${-r * 0.5} ${r * 0.8} ${-r * 0.1} q${r * 0.3} ${r * 0.4} ${-r * 0.1} ${r * 0.7} q${-r * 0.5} ${r * 0.2} ${-r * 0.7} ${-r * 0.6} Z`} fill={mixHex('#5fbf5a', '#eef7fb', ice)} stroke={K} strokeWidth="5" />
        <path d={`M${r * 0.9} ${r * 0.1} q${r * 0.5} ${-r * 0.2} ${r * 0.6} ${r * 0.3} q${-r * 0.2} ${r * 0.5} ${-r * 0.6} ${r * 0.2} Z`} fill={mixHex('#5fbf5a', '#eef7fb', ice)} stroke={K} strokeWidth="5" />
      </g>)}
      {ice > 0.2 && <g stroke="#7fb8dc" strokeWidth="4" opacity={ice} fill="none"><path d={`M${-r * 0.6} ${-r * 0.5} L${-r * 0.1} ${-r * 0.1} L${-r * 0.3} ${r * 0.4}`} /><path d={`M${r * 0.5} ${-r * 0.6} L${r * 0.2} ${r * 0.05} L${r * 0.6} ${r * 0.4}`} /><path d={`M${-r * 0.1} ${-r * 0.1} L${r * 0.2} ${r * 0.05}`} /></g>}
      {vapor > 0 && [[-0.4, -0.3], [0.3, -0.1], [-0.1, 0.35], [0.5, 0.4]].map(([a, b], i) => <ellipse key={i} cx={a * r + Math.sin(frame / 20 + i) * 14} cy={b * r - ((frame * 0.8 + i * 40) % 80) * vapor} rx={r * 0.35} ry={r * 0.16} fill="#fff" opacity={0.55 * vapor} />)}
      <ellipse cx={-r * 0.3} cy={-r * 0.35} rx={r * 0.5} ry={r * 0.28} fill="#fff" opacity="0.18" />
    </g>
    <circle r={r} fill="none" stroke={K} strokeWidth="10" />
  </g>
);
export const Beam: React.FC<{ x1: number; y1: number; x2: number; y2: number; frame: number; prog?: number; dots?: number; col?: string }> = ({ x1, y1, x2, y2, frame, prog = 1, dots = 7, col = '#ffe27a' }) => (
  <g>
    <path d={`M${x1} ${y1} L${x1 + (x2 - x1) * prog} ${y1 + (y2 - y1) * prog}`} stroke={col} strokeWidth="6" strokeDasharray="4 22" strokeLinecap="round" opacity="0.55" />
    {Array.from({ length: dots }, (_, i) => { const k = ((frame * 0.011 + i / dots) % 1) * prog; return <circle key={i} cx={x1 + (x2 - x1) * k} cy={y1 + (y2 - y1) * k} r="13" fill="#fff6c2" stroke={col} strokeWidth="4" />; })}
  </g>
);
export const Digi: React.FC<{ x: number; y: number; txt: string; size?: number; col?: string; w?: number }> = ({ x, y, txt, size = 120, col = '#39f0a0', w = 760 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-size * 0.85} width={w} height={size * 1.3} rx="24" fill="rgba(5,10,20,0.92)" stroke={col} strokeWidth="6" />
    <text textAnchor="middle" y={size * 0.25} fontSize={size} fontWeight="900" fill={col} fontFamily={MONO}>{txt}</text>
  </g>
);
const BLD = Array.from({ length: 11 }, (_, i) => ({ x: i * 100 - 10, w: 84 + hs(i) * 40, h: 300 + hs(i + 5) * 520 }));
export const City: React.FC<{ dark: number; y?: number }> = ({ dark, y = 1450 }) => (
  <g>
    {BLD.map((b, i) => {
      const cols = Math.floor(b.w / 38), rows = Math.floor(b.h / 70);
      return (
        <g key={i}>
          <rect x={b.x} y={y - b.h} width={b.w} height={b.h + 300} fill={mixHex('#6c8fb8', '#0f1830', dark)} {...line} />
          {Array.from({ length: cols * rows }, (_, k) => { const r = Math.floor(k / cols), c = k % cols; const on = dark > 0.5 && hs(i * 50 + r * 7 + c) > 0.45; return <rect key={k} x={b.x + 12 + c * 38} y={y - b.h + 20 + r * 70} width="22" height="34" rx="3" fill={on ? '#ffd86a' : mixHex('#cfe6ff', '#1a2848', dark)} />; })}
        </g>
      );
    })}
    <rect x="-10" y={y} width="1100" height="500" fill={mixHex('#79b05a', '#16202e', dark)} {...line} />
  </g>
);
export const Thermo: React.FC<{ x: number; y: number; temp: number; s?: number; lo?: number; hi?: number; label?: boolean }> = ({ x, y, temp, s = 1, lo = -80, hi = 25, label = true }) => {
  const H = 560, k = clamp((temp - lo) / (hi - lo)), zeroY = H - H * ((0 - lo) / (hi - lo)), col = temp < 0 ? '#3da3ff' : '#e0342c';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cy={H + 40} r="64" fill={col} {...line} />
      <rect x="-36" y="0" width="72" height={H + 30} rx="36" fill="#f4f8ff" {...line} />
      <circle cy={H + 40} r="46" fill={col} />
      <rect x="-20" y={H - H * k} width="40" height={H * k + 30} rx="20" fill={col} />
      <path d={`M-76 ${zeroY} H76`} stroke={K} strokeWidth="6" strokeDasharray="12 8" />
      <text x="96" y={zeroY + 14} fontSize="44" fontWeight="900" fill="#fff" stroke={K} strokeWidth="9" paintOrder="stroke fill" fontFamily={FS}>0°</text>
      {label && <text y={H + 190} textAnchor="middle" fontSize="120" fontWeight="900" fill="#fff" stroke={K} strokeWidth="16" paintOrder="stroke fill" fontFamily={FS}>{Math.round(temp)}°C</text>}
    </g>
  );
};
export const Snow: React.FC<{ frame: number; n?: number; op?: number }> = ({ frame, n = 60, op = 1 }) => (
  <g opacity={op}>{Array.from({ length: n }, (_, i) => <circle key={i} cx={((hs(i) * 1180 + Math.sin(frame / 25 + i) * 40 + frame * 0.6) % 1180) - 50} cy={((hs(i + 30) * 1900 + frame * (2 + hs(i + 5) * 3)) % 1950) - 20} r={3 + hs(i + 11) * 6} fill="#fff" opacity="0.75" />)}</g>
);
export const Frost: React.FC<{ k: number }> = ({ k }) => (
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}><defs><radialGradient id="frostg" cx="50%" cy="50%" r="70%"><stop offset="0.45" stopColor="rgba(200,235,255,0)" /><stop offset="1" stopColor="rgba(210,240,255,0.75)" /></radialGradient></defs><rect width="1080" height="1920" fill="url(#frostg)" opacity={clamp(k)} /></svg>
);
export const TeaGlass: React.FC<{ x: number; y: number; s?: number; frame: number; steam?: number }> = ({ x, y, s = 1, frame, steam = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse rx="120" ry="22" fill="#fff" {...line} />
    <path d="M-50 -160 Q-30 -90 -34 -80 Q-50 -40 -46 -6 H46 Q50 -40 34 -80 Q30 -90 50 -160 Z" fill="#dff1f8" opacity="0.9" {...line} />
    <path d="M-46 -135 Q-29 -90 -32 -80 Q-48 -40 -44 -8 H44 Q48 -40 32 -80 Q29 -90 46 -135 Z" fill="#b3261e" />
    {[-18, 6, 28].map((dx, i) => <path key={i} d={`M${dx} -180 q${-16 + Math.sin(frame / 9 + i) * 8} -26 0 -52 q16 -26 0 -52`} fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity={0.7 * steam} />)}
  </g>
);
export const Fridge: React.FC<{ x: number; y: number; s?: number; open?: number; children?: React.ReactNode }> = ({ x, y, s = 1, open = 0, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-170" y="-520" width="340" height="520" rx="24" fill="#e9eef3" {...line} />
    <rect x="-150" y="-500" width="300" height="480" rx="14" fill="#bfe3f5" stroke={K} strokeWidth="5" />
    <path d="M-150 -260 H150" stroke={K} strokeWidth="6" />
    {children}
    <g transform={`translate(-170 0) scale(${1 - open * 0.85} 1)`}><rect y="-520" width="340" height="520" rx="24" fill="#f4f7fa" {...line} /><rect x="296" y="-330" width="14" height="150" rx="7" fill="#9aa5b1" stroke={K} strokeWidth="4" /></g>
  </g>
);
export const SolarPanel: React.FC<{ x: number; y: number; s?: number; live?: boolean; frame?: number }> = ({ x, y, s = 1, live, frame = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-230 0 L-150 -200 H230 L150 0 Z" fill={live ? '#2f6fd6' : '#39445a'} {...line} />
    {[1, 2, 3].map((i) => <path key={i} d={`M${-230 + i * 95 - 0} 0 L${-150 + i * 95} -200`} stroke="#9fc4f5" strokeWidth="4" opacity="0.6" />)}
    {[1, 2].map((i) => <path key={i} d={`M${-230 + 80 * (i / 3) * 0 - i * 27} ${-i * 67} H${230 - 80 + 80 - i * 0 - 0 + i * -0}`} stroke="#9fc4f5" strokeWidth="4" opacity="0.6" />)}
    <path d="M0 0 V120 M-110 120 H110" stroke={K} strokeWidth="14" strokeLinecap="round" />
    <rect x="-90" y="-420" width="180" height="90" rx="16" fill="#0a0f18" stroke={K} strokeWidth="6" />
    <text y="-352" textAnchor="middle" fontSize="64" fontWeight="900" fill={live ? '#39f0a0' : '#ff5a4a'} fontFamily={MONO} opacity={live ? 1 : 0.6 + 0.4 * Math.abs(Math.sin(frame / 8))}>{live ? '5 kW' : '0 W'}</text>
  </g>
);
export const Tree: React.FC<{ x: number; y: number; s?: number; k?: number; face?: boolean; frame?: number }> = ({ x, y, s = 1, k = 0, face, frame = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-26" y="-280" width="52" height="280" fill="#6b4a2a" {...line} />
    {[[0, -350, 150], [-100, -280, 105], [100, -280, 105]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={mixHex(i ? '#3f9a45' : '#4cb050', '#8a6a3a', k)} {...line} />)}
    {face && <g><circle cx="-12" cy="-180" r="9" fill={K} /><circle cx="14" cy="-180" r="9" fill={K} /><path d={`M-12 -150 q${14} ${10 + Math.sin(frame / 20) * 2} 28 0`} fill="none" stroke={K} strokeWidth="6" strokeLinecap="round" /></g>}
  </g>
);
export const Fox: React.FC<{ x: number; y: number; s?: number; flip?: boolean; frame: number; cold?: boolean }> = ({ x, y, s = 1, flip, frame, cold }) => (
  <g transform={`translate(${x + (cold ? Math.sin(frame * 2.7) * 3 : 0)} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d={`M-100 -100 Q-190 ${-170 + Math.sin(frame / 8) * 14} -150 -40 Q-130 -90 -90 -80 Z`} fill="#e8782a" {...line} />
    <path d="M-150 -40 Q-135 -60 -118 -62 L-140 -20 Z" fill="#fff" />
    {[-70, -30, 50, 90].map((lx, i) => <rect key={i} x={lx - 10} y="-60" width="20" height="60" rx="8" fill="#5a3418" {...line} strokeWidth="5" />)}
    <ellipse cx="0" cy="-100" rx="115" ry="58" fill="#e8782a" {...line} />
    <circle cx="120" cy="-138" r="52" fill="#e8782a" {...line} />
    <path d="M150 -125 L215 -105 L152 -92 Z" fill="#fff" {...line} strokeWidth="5" /><circle cx="215" cy="-106" r="9" fill={K} />
    <path d="M92 -178 L100 -232 L135 -184 Z M128 -184 L150 -230 L168 -170 Z" fill="#e8782a" {...line} strokeWidth="5" />
    <circle cx="140" cy="-148" r="8" fill={K} />
  </g>
);
export const Turbine: React.FC<{ x: number; y: number; s?: number; ang: number }> = ({ x, y, s = 1, ang }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-16 0 L-8 -420 H8 L16 0 Z" fill="#e9eef3" {...line} />
    <g transform={`translate(0 -430) rotate(${ang})`}>
      {[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a})`} d="M-14 0 Q-10 -150 0 -260 Q10 -150 14 0 Z" fill="#fff" {...line} strokeWidth="6" />)}
      <circle r="22" fill="#cfd8e0" {...line} />
    </g>
  </g>
);
export const Crow: React.FC<{ x: number; y: number; s?: number; flip?: boolean; peck?: number }> = ({ x, y, s = 1, flip, peck = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-10 -20 V0 M10 -20 V0" stroke={K} strokeWidth="6" />
    <ellipse cy="-50" rx="58" ry="34" fill="#1d1d26" stroke="#000" strokeWidth="5" />
    <g transform={`rotate(${Math.sin(peck) * 25} 40 -70)`}><circle cx="50" cy="-78" r="24" fill="#1d1d26" stroke="#000" strokeWidth="5" /><path d="M70 -80 L104 -72 L70 -66 Z" fill="#e8a02a" stroke={K} strokeWidth="4" /><circle cx="56" cy="-84" r="5" fill="#fff" /></g>
    <path d="M-58 -52 L-98 -40 L-56 -36 Z" fill="#1d1d26" />
  </g>
);
export const Worms: React.FC<{ x: number; y: number; s?: number; frame: number }> = ({ x, y, s = 1, frame }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-110, -55, 0, 55, 110].map((dx, i) => {
      const tx = dx + Math.sin(frame / 12 + i) * 34, ty = -230 - (i % 2) * 60;
      return (
        <g key={i}>
          <path d={`M${dx} 0 Q${dx + Math.sin(frame / 14 + i) * 26} -120 ${tx} ${ty}`} fill="none" stroke={K} strokeWidth="40" strokeLinecap="round" />
          <path d={`M${dx} 0 Q${dx + Math.sin(frame / 14 + i) * 26} -120 ${tx} ${ty}`} fill="none" stroke="#f4f1ea" strokeWidth="28" strokeLinecap="round" />
          <circle cx={tx} cy={ty - 6} r="26" fill="#d6262c" stroke={K} strokeWidth="6" />
          {i === 2 && <g><circle cx={tx - 9} cy={ty - 10} r="7" fill="#fff" stroke={K} strokeWidth="3" /><circle cx={tx + 9} cy={ty - 10} r="7" fill="#fff" stroke={K} strokeWidth="3" /><circle cx={tx - 8} cy={ty - 9} r="3" fill={K} /><circle cx={tx + 10} cy={ty - 9} r="3" fill={K} /><path d={`M${tx - 10} ${ty + 4} q10 12 20 0`} fill="none" stroke={K} strokeWidth="4" strokeLinecap="round" /></g>}
        </g>
      );
    })}
  </g>
);
export const Vent: React.FC<{ x: number; y: number; s?: number; frame: number }> = ({ x, y, s = 1, frame }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={Math.sin(frame / 15 + i) * 26 + (i % 3 - 1) * 14} cy={-330 - ((frame * 2.2 + i * 60) % 520)} r={28 + ((frame * 2.2 + i * 60) % 520) / 12} fill="#2b2b36" opacity={0.7 - ((frame * 2.2 + i * 60) % 520) / 900} />)}
    <path d="M-90 0 L-40 -300 H40 L90 0 Z" fill="#2a2a34" {...line} />
    <ellipse cy="-300" rx="40" ry="12" fill="#ff6a2a" />
  </g>
);
export const Frame: React.FC<{ x: number; y: number; w: number; h: number; c?: string }> = ({ x, y, w, h, c = '#fff' }) => <rect x={x} y={y} width={w} height={h} rx="26" fill={c} {...line} strokeWidth="9" />;
export const Txt: React.FC<{ x: number; y: number; t: string; s?: number; c?: string; w?: number; anchor?: 'start' | 'middle' | 'end' }> = ({ x, y, t, s = 60, c = '#fff', w = 12, anchor = 'middle' }) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={s} fontWeight="900" fill={c} stroke={K} strokeWidth={w} paintOrder="stroke fill" fontFamily={FS}>{t}</text>
);
