import React from 'react';
import { clamp, easeOut } from './ui';

// Saat videosu için ortak hareket yardımcıları ve yeni animasyonlu parçalar. Hepsi <svg> içinde kullanılır.
const K = '#0a0a0a';
const L = { stroke: K, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

// Kamera: sürekli yavaş yaklaşma + hafif el titremesi. <svg style={cam(...)}> olarak kullan.
export const cam = (p: number, frame: number, o: { push?: number; max?: number; sway?: number; origin?: string; extra?: string } = {}): React.CSSProperties => {
  const { push = 0.03, max = 0.16, sway = 7, origin = '50% 62%', extra = '' } = o;
  return {
    position: 'absolute', inset: 0, transformOrigin: origin,
    transform: `translate(${Math.sin(frame / 41) * sway}px, ${Math.cos(frame / 53) * sway * 0.6}px) scale(${1 + Math.min(p * push, max)}) ${extra}`,
  };
};
// Darbe sarsıntısı (çan, damga, düdük...). at = vuruş anı (sn).
export const shake = (t: number, at: number, amp = 16, dur = 0.55) => {
  const k = clamp(1 - (t - at) / dur);
  if (t < at || k <= 0) return { x: 0, y: 0 };
  return { x: Math.sin((t - at) * 95) * amp * k, y: Math.cos((t - at) * 83) * amp * k };
};
export const mixHex = (a: string, b: string, k: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b); k = clamp(k);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join('');
};

export const Sun: React.FC<{ x: number; y: number; r?: number; frame: number; col?: string }> = ({ x, y, r = 110, frame, col = '#fff1a0' }) => (
  <g transform={`translate(${x} ${y})`}>
    <g transform={`rotate(${frame * 0.35})`}>{Array.from({ length: 14 }, (_, i) => <path key={i} transform={`rotate(${i * (360 / 14)})`} d={`M-14 ${-r - 16} L0 ${-r - 78} L14 ${-r - 16} Z`} fill={col} opacity="0.55" />)}</g>
    <circle r={r + 14 + Math.sin(frame / 14) * 5} fill={col} opacity="0.35" />
    <circle r={r} fill={col} stroke={K} strokeWidth="7" />
  </g>
);

export const Dust: React.FC<{ frame: number; n?: number; col?: string; op?: number; speed?: number; up?: boolean }> = ({ frame, n = 26, col = '#fff', op = 0.5, speed = 1, up = false }) => (
  <g fill={col}>{Array.from({ length: n }, (_, i) => {
    const sp = (0.5 + (i % 5) * 0.3) * speed;
    const x = up ? (i * 397) % 1080 + Math.sin(frame / 25 + i) * 30 : ((i * 397 + frame * sp * 2) % 1200) - 60;
    const y = up ? 1900 - ((i * 211 + frame * sp * 2.2) % 1900) : ((i * 211) % 1700) + 100 + Math.sin(frame / 30 + i) * 40;
    return <circle key={i} cx={x} cy={y} r={3 + (i % 4) * 2} opacity={op * (0.4 + 0.6 * ((i % 3) / 2))} />;
  })}</g>
);

// "Simülasyon değişti" cızırtısı (kahve S2 ile aynı mantık).
export const Glitch: React.FC<{ frame: number }> = ({ frame }) => (
  <g opacity={frame % 8 < 5 ? 1 : 0.5}>
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={Math.sin(frame * (i + 1)) * 80} y={(i * 331 + frame * 40) % 1920} width="1080" height={14 + i * 6} fill={i % 2 ? '#39f0ff' : '#ff3d9a'} opacity="0.6" />)}
  </g>
);

// Kayıp saat: duvarda/kulede/bilekte boş, kesik çizgili daire. p: 0..1 belirme.
export const Ghost: React.FC<{ x: number; y: number; r?: number; frame: number; p?: number; q?: boolean }> = ({ x, y, r = 90, frame, p = 1, q = true }) => (
  <g transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * easeOut(p)})`} opacity={easeOut(p)}>
    <circle r={r} fill="rgba(255,255,255,0.08)" stroke="#fff" strokeWidth="8" strokeDasharray="22 16" strokeDashoffset={-frame * 1.2} />
    {q && <text y={r * 0.34} textAnchor="middle" fontSize={r * 1.0} fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="5">?</text>}
  </g>
);

// Gerçek saat yüzü (tarih anlatılırken kulede görünür). spin: ibrelerin hızı.
export const ClockFace: React.FC<{ x: number; y: number; r?: number; frame: number; spin?: number }> = ({ x, y, r = 80, frame, spin = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#fffaf0" stroke={K} strokeWidth="8" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d={`M0 ${-r + 8} v${i % 3 ? 10 : 18}`} stroke={K} strokeWidth="5" />)}
    <path transform={`rotate(${frame * 1.2 * spin})`} d={`M0 0 V${-r * 0.8}`} stroke={K} strokeWidth="7" strokeLinecap="round" />
    <path transform={`rotate(${frame * 0.1 * spin})`} d={`M0 0 V${-r * 0.5}`} stroke="#c8342f" strokeWidth="9" strokeLinecap="round" />
    <circle r="8" fill={K} />
  </g>
);

// Mısır çubuğu + dönen gölge. ang: gölge açısı (derece, 0 = sağa), len: gölge boyu
export const Stick: React.FC<{ x: number; y: number; s?: number; ang: number; len: number; shadow?: boolean }> = ({ x, y, s = 1, ang, len, shadow = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {shadow && <g transform={`rotate(${ang})`} opacity="0.35"><path d={`M0 -10 L${len} -22 L${len} 22 L0 10 Z`} fill={K} /></g>}
    <path d="M0 0 V-300" stroke={K} strokeWidth="26" strokeLinecap="round" />
    <path d="M0 0 V-300" stroke="#a8703e" strokeWidth="14" strokeLinecap="round" />
    <ellipse cy="6" rx="46" ry="14" fill="#c9a06a" {...L} strokeWidth="5" />
  </g>
);

export const Rooster: React.FC<{ x: number; y: number; s?: number; frame: number; crow?: boolean; flip?: boolean }> = ({ x, y, s = 1, frame, crow = false, flip = false }) => {
  const peck = crow ? 0 : Math.max(0, Math.sin(frame / 6)) * 34;
  const up = crow ? 34 + Math.sin(frame * 1.7) * 4 : 0;
  const hx = 62 + (crow ? 6 : 0), hy = -176 - up + peck;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {[-1, 1].map((d) => <path key={d} d={`M${d * 20} -64 V-6`} stroke={K} strokeWidth="22" strokeLinecap="round" />)}
      {[-1, 1].map((d) => <path key={d} d={`M${d * 20} -64 V-6`} stroke="#f0a020" strokeWidth="11" strokeLinecap="round" />)}
      {[-44, -22, 0].map((a, i) => (
        <path key={i} transform={`rotate(${a + Math.sin(frame / 7 + i) * 5} -62 -120)`} d="M-62 -120 C-196 -150 -200 -290 -112 -312 C-124 -236 -92 -170 -62 -120 Z" fill={['#2f7d3a', '#2f6fd6', '#c8342f'][i]} {...L} strokeWidth="5" />
      ))}
      <ellipse cy="-124" rx="88" ry="68" fill="#d9772b" {...L} />
      <path d="M-34 -122 q34 56 86 4 q-20 -48 -86 -4 Z" fill="#b85a1c" {...L} strokeWidth="5" />
      <path d={`M34 -150 L${hx - 6} ${hy + 20}`} stroke={K} strokeWidth="58" strokeLinecap="round" />
      <path d={`M34 -150 L${hx - 6} ${hy + 20}`} stroke="#e08a30" strokeWidth="44" strokeLinecap="round" />
      <g transform={`translate(${hx} ${hy})`}>
        <circle r="44" fill="#e08a30" {...L} />
        <path d="M-20 -38 q-6 -44 14 -34 q6 -34 22 -6 q24 -10 8 34 Z" fill="#e0342c" {...L} strokeWidth="5" />
        <circle cx="12" cy="-8" r="10" fill="#fff" stroke={K} strokeWidth="4" /><circle cx="15" cy="-8" r="4.5" fill={K} />
        <path d={`M38 -6 L${crow ? 92 : 82} ${crow ? -22 : 2} L38 8 Z`} fill="#ffd21f" {...L} strokeWidth="5" />
        {crow && <path d="M38 8 L86 28 L34 24 Z" fill="#f0b020" {...L} strokeWidth="5" />}
        <path d="M30 24 q10 40 -4 44 q-14 -18 -6 -42 Z" fill="#e0342c" {...L} strokeWidth="4" />
      </g>
      {crow && [0, 1, 2].map((i) => { const k = ((frame * 0.05 + i / 3) % 1); return <path key={i} d={`M${130 + k * 150} ${-210 - up - k * 30} q30 -26 0 -52`} fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity={1 - k} />; })}
    </g>
  );
};

// Çan kulesi. clock: saat yüzü var mı; ring: çan sallanma genliği
export const Tower: React.FC<{ x: number; y: number; s?: number; frame: number; ring?: number; clock?: boolean; ghost?: number }> = ({ x, y, s = 1, frame, ring = 0, clock = false, ghost = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-120" y="-700" width="240" height="700" fill="#b9a98d" {...L} />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M-120 ${-80 - i * 90} H120`} stroke="#8f805f" strokeWidth="5" />)}
    <path d="M-145 -700 L0 -900 L145 -700 Z" fill="#8a3f33" {...L} />
    <path d="M-70 -600 V-520 Q-70 -660 0 -660 Q70 -660 70 -520 V-600 Z" fill="#2a2a33" {...L} strokeWidth="6" />
    <rect x="-70" y="-640" width="140" height="130" rx="40" fill="#2a2a33" {...L} strokeWidth="6" />
    <g transform={`translate(0 -640) rotate(${Math.sin(frame / 3.2) * ring * 26})`}>
      <path d="M-46 92 Q-46 24 0 4 Q46 24 46 92 Z" fill="#e8b830" {...L} strokeWidth="6" />
      <circle cy="100" r="11" fill={K} />
    </g>
    {clock && <ClockFace x={0} y={-340} r={78} frame={frame} spin={1.5} />}
    {ghost > 0 && <Ghost x={0} y={-340} r={78} frame={frame} p={ghost} />}
    <rect x="-150" y="-12" width="300" height="24" rx="8" fill="#8f805f" {...L} />
  </g>
);

export const Train: React.FC<{ x: number; y: number; s?: number; frame: number; speed?: number }> = ({ x, y, s = 1, frame, speed = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2, 3, 4].map((i) => { const k = (((frame * speed + i * 14) % 70) / 70); return <circle key={i} cx={80 - k * 260} cy={-290 - k * 190} r={26 + k * 62} fill="#f4f4f4" stroke={K} strokeWidth="5" opacity={1 - k} />; })}
    <path d="M50 -200 l-14 -70 h72 l-14 70 Z" fill="#222" {...L} />
    <rect x="-210" y="-200" width="350" height="116" rx="58" fill="#2f6fd6" {...L} />
    <rect x="-210" y="-280" width="140" height="196" rx="14" fill="#c8342f" {...L} />
    <rect x="-186" y="-250" width="92" height="76" rx="10" fill="#bfe8f5" stroke={K} strokeWidth="6" />
    <path d="M140 -70 L214 -14 H140 Z" fill="#8a8f98" {...L} />
    {[-140, -20, 90].map((cx, i) => (
      <g key={i} transform={`translate(${cx} -48)`}><circle r="48" fill="#3a3f4a" {...L} /><g transform={`rotate(${frame * speed * 9})`}>{[0, 60, 120].map((a) => <path key={a} transform={`rotate(${a})`} d="M-40 0 H40" stroke="#cfd3d8" strokeWidth="9" strokeLinecap="round" />)}</g><circle r="9" fill="#cfd3d8" /></g>
    ))}
    <path d="M-200 -96 H150" stroke="#ffd21f" strokeWidth="10" />
  </g>
);

export const Fireworks: React.FC<{ frame: number; bursts: { x: number; y: number; f0: number; c: string }[] }> = ({ frame, bursts }) => (
  <g>{bursts.map(({ x, y, f0, c }, bi) => {
    const k = (frame - f0) / 42; if (k < 0 || k > 1.4) return null;
    return (
      <g key={bi} opacity={clamp(1.4 - k)}>
        {Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * Math.PI * 2; const r1 = easeOut(k) * 210, r0 = r1 * 0.55, g = k * k * 70;
          return <path key={i} d={`M${x + Math.cos(a) * r0} ${y + Math.sin(a) * r0 + g} L${x + Math.cos(a) * r1} ${y + Math.sin(a) * r1 + g}`} stroke={i % 2 ? c : '#fff'} strokeWidth="13" strokeLinecap="round" />; })}
        <circle cx={x} cy={y} r={Math.max(0, 60 - k * 70)} fill="#fff" opacity="0.8" />
      </g>
    );
  })}</g>
);

export const Confetti: React.FC<{ frame: number; n?: number }> = ({ frame, n = 40 }) => (
  <g>{Array.from({ length: n }, (_, i) => {
    const y = ((i * 173 + frame * (3 + (i % 4))) % 2000) - 80;
    return <rect key={i} x={(i * 271) % 1080 + Math.sin(frame / 12 + i) * 30} y={y} width="16" height="26" fill={['#ffd21f', '#e0524a', '#3d7be0', '#49a86a', '#ff7ac8'][i % 5]} transform={`rotate(${frame * 6 + i * 40} ${(i * 271) % 1080} ${y})`} />;
  })}</g>
);

// Futbol sahası (dikey dar kadraj) + zıplayan top
export const Pitch: React.FC<{ frame: number; ballX?: number }> = ({ frame, ballX }) => {
  const bx = ballX ?? 540 + Math.sin(frame / 17) * 330;
  const by = 1390 - Math.abs(Math.sin(frame / 8)) * 150;
  return (
    <g>
      <rect width="1080" height="1920" fill="#7cc4ee" />
      <rect y="1100" width="1080" height="820" fill="#4aa64a" {...L} />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x="0" y={1100 + i * 140} width="1080" height="70" fill="#56b356" />)}
      <path d="M0 1260 H1080 M540 1100 V1260" stroke="#fff" strokeWidth="9" fill="none" />
      <ellipse cx="540" cy="1380" rx="300" ry="90" fill="none" stroke="#fff" strokeWidth="9" />
      <path d="M140 1100 V860 H940 V1100" fill="none" stroke="#fff" strokeWidth="16" strokeLinecap="round" />
      <path d="M140 860 L240 1100 M240 860 L340 1100 M340 860 L440 1100 M440 860 L540 1100 M540 860 L640 1100 M640 860 L740 1100 M740 860 L840 1100 M840 860 L940 1100" stroke="#fff" strokeWidth="3" opacity="0.5" />
      <ellipse cx={bx} cy="1450" rx={60 - (1450 - by) * 0.1} ry="14" fill={K} opacity="0.3" />
      <g transform={`translate(${bx} ${by}) rotate(${frame * 9})`}>
        <circle r="48" fill="#fff" {...L} />
        {[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -14 L12 -30 L0 -46 L-12 -30 Z" fill={K} />)}
      </g>
    </g>
  );
};

// Zaman çizgisi sayacı yerine kullanılan "BİR ARA" damgası
export const Stamp: React.FC<{ p: number; txt: string; x?: number; y?: number; col?: string; rot?: number }> = ({ p, txt, x = 540, y = 820, col = '#e0342c', rot = -12 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${2 - easeOut(p / 0.25)})`} opacity={clamp(p / 0.15)}>
    <rect x="-340" y="-110" width="680" height="220" rx="30" fill="#fff" stroke={col} strokeWidth="24" />
    <text y="54" textAnchor="middle" fontSize={txt.length > 8 ? 112 : 150} fontWeight="900" fill={col}>{txt}</text>
  </g>
);
