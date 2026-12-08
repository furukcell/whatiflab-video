import React from 'react';

export const rnd = (seed: number) => {
  let t = seed + 0x6d2b79f5;
  return () => {
    t = Math.imul(t ^ (t >>> 15), 1 | t);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));

/* ---------------- KAHVALTI MASASI (üstten görünüm) ---------------- */
const planks = ['#8c5a32', '#80522c', '#946036', '#7a4b27', '#8a5730', '#86552f'];
const Grain = () => {
  const r = rnd(11);
  const lines = Array.from({ length: 70 }, (_, i) => {
    const x = r() * 1080, y0 = r() * 1920, len = 200 + r() * 500, w = (r() - 0.5) * 14;
    return <path key={i} d={`M${x} ${y0} q ${w} ${len / 2} 0 ${len}`} stroke="rgba(55,28,10,0.22)" strokeWidth={1 + r() * 2} fill="none" />;
  });
  return <g>{lines}</g>;
};
const Olives = () => {
  const r = rnd(5);
  return <g>{Array.from({ length: 26 }, (_, i) => {
    const a = r() * 6.28, d = Math.sqrt(r()) * 88, black = i % 3 !== 0;
    const x = Math.cos(a) * d, y = Math.sin(a) * d;
    return <g key={i} transform={`translate(${x} ${y}) rotate(${r() * 180})`}>
      <ellipse rx="19" ry="14" fill={black ? '#1d1a24' : '#6f8130'} />
      <ellipse cx="-5" cy="-5" rx="6" ry="3" fill="rgba(255,255,255,0.35)" />
    </g>;
  })}</g>;
};
const Slice = ({ x, y, rot }: any) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x="-62" y="-34" width="124" height="68" rx="14" fill="#f9efc0" stroke="#e0cc84" strokeWidth="4" />
    {[[-30, -8], [10, 12], [34, -14], [-8, 16]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={5} fill="#e6d58a" />)}
  </g>
);

export const BreakfastTable: React.FC<{ frame: number; pulse: number }> = ({ frame, pulse }) => {
  const rim = Array.from({ length: 16 }, (_, i) => i);
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', left: 0, top: 0 }}>
      <defs>
        <filter id="sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="8" dy="14" stdDeviation="10" floodColor="#000" floodOpacity="0.45" /></filter>
        <radialGradient id="lightT" cx="50%" cy="46%" r="75%"><stop offset="0" stopColor="rgba(255,226,170,0.20)" /><stop offset="1" stopColor="rgba(10,4,0,0.55)" /></radialGradient>
        <radialGradient id="tea" cx="45%" cy="40%" r="65%"><stop offset="0" stopColor="#c8561f" /><stop offset="1" stopColor="#6a210b" /></radialGradient>
        <pattern id="gingham" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#fbf4ec" /><rect width="20" height="40" fill="rgba(200,50,50,0.35)" /><rect width="40" height="20" fill="rgba(200,50,50,0.35)" /></pattern>
      </defs>
      {planks.map((c, i) => <rect key={i} x={i * 180} y="0" width="181" height="1920" fill={c} />)}
      {planks.map((_, i) => <line key={i} x1={i * 180} y1="0" x2={i * 180} y2="1920" stroke="#4a2a14" strokeWidth="4" />)}
      <Grain />
      {/* reçel & bal */}
      <g transform="translate(380 430)" filter="url(#sh)"><circle r="78" fill="#f1e5c8" /><circle r="62" fill="#e46a1e" /><ellipse cx="-18" cy="-22" rx="22" ry="10" fill="rgba(255,255,255,0.35)" /></g>
      <g transform="translate(560 410)" filter="url(#sh)"><circle r="78" fill="#f1e5c8" /><circle r="62" fill="#e7a21f" /><ellipse cx="-18" cy="-22" rx="22" ry="10" fill="rgba(255,255,255,0.4)" /></g>
      {/* zeytin kasesi */}
      <g transform="translate(230 640)" filter="url(#sh)"><circle r="140" fill="#2a4a7a" /><circle r="122" fill="#35609b" /><circle r="108" fill="#1c2f4d" /><Olives /></g>
      {/* sahanda yumurta */}
      <g transform="translate(810 690)" filter="url(#sh)">
        <rect x="120" y="-24" width="190" height="48" rx="22" fill="#18181c" transform="rotate(32)" />
        <circle r="158" fill="#1b1b1f" /><circle r="136" fill="#2b2b31" />
        {[[-45, -20], [40, 36]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>
          <path d="M-62 -6 C-60 -52 -10 -62 20 -48 C62 -44 72 -4 52 28 C28 62 -34 58 -56 30 C-66 16 -66 4 -62 -6Z" fill="#fffdf5" />
          <circle r="30" cx="2" cy="-2" fill="#ffb21a" /><ellipse cx="-6" cy="-12" rx="9" ry="5" fill="rgba(255,255,255,0.6)" />
        </g>)}
      </g>
      {/* peynir tabağı */}
      <g transform="translate(250 1490)" filter="url(#sh)">
        <circle r="200" fill="#f7f5f0" stroke="#d9d4c8" strokeWidth="6" /><circle r="158" fill="#fff" stroke="#ece8de" strokeWidth="4" />
        <Slice x={-40} y={-50} rot={-18} /><Slice x={40} y={20} rot={14} /><Slice x={-30} y={64} rot={72} />
        {[[110, -70], [128, 20], [96, 96]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r="34" fill="#d63a2a" /><circle r="24" fill="#ec6a50" /></g>)}
        {[[-120, -60], [-130, 40], [-84, 108]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r="30" fill="#6fa443" /><circle r="22" fill="#c9e39a" /><circle r="4" cx="6" cy="2" fill="#9ac35e" /></g>)}
      </g>
      {/* çay */}
      <g transform="translate(830 1500)" filter="url(#sh)">
        <circle r="128" fill="#fbf7ee" stroke="#d8cdb6" strokeWidth="5" /><circle r="98" fill="none" stroke="#e8dec8" strokeWidth="3" />
        <circle r="68" fill="rgba(235,245,250,0.9)" stroke="#bcd0d8" strokeWidth="5" />
        <circle r="56" fill="url(#tea)" />
        <circle r={56 + Math.sin(frame / 8) * 2} fill="none" stroke="rgba(255,200,140,0.35)" strokeWidth="2" />
        <path d="M-34 -22 A42 42 0 0 1 12 -40" stroke="rgba(255,255,255,0.65)" strokeWidth="6" fill="none" strokeLinecap="round" />
        <rect x="76" y="-6" width="64" height="9" rx="4" fill="#c9ccd1" transform="rotate(-24 76 -6)" />
        <rect x="-122" y="60" width="26" height="26" rx="3" fill="#fff" stroke="#ddd" /><rect x="-96" y="72" width="24" height="24" rx="3" fill="#fff" stroke="#ddd" />
      </g>
      {/* BOŞ EKMEK SEPETİ */}
      <g transform="translate(540 1010)" filter="url(#sh)">
        <circle r="262" fill="#8f5c2a" />
        {rim.map((i) => <circle key={i} r={262 - i * 4} fill="none" stroke={i % 2 ? '#b98748' : '#8a5827'} strokeWidth="4" />)}
        {Array.from({ length: 36 }, (_, i) => <line key={i} x1="0" y1="0" x2={Math.cos((i / 36) * 6.283) * 262} y2={Math.sin((i / 36) * 6.283) * 262} stroke="rgba(70,40,12,0.22)" strokeWidth="3" />)}
        <circle r="206" fill="#6f4520" /><circle r="192" fill="url(#gingham)" />
        <circle r="192" fill="none" stroke="rgba(0,0,0,0.25)" strokeWidth="14" />
        {[[-40, 20, 7], [50, -30, 5], [20, 60, 6], [-70, -40, 4]].map(([x, y, s], i) => <ellipse key={i} cx={x} cy={y} rx={s} ry={s * 0.6} fill="#d8b878" />)}
        <circle r={286 + pulse * 18} fill="none" stroke="#ffd21f" strokeWidth={10} opacity={pulse * 0.9} strokeDasharray="26 22" />
      </g>
      <rect width="1080" height="1920" fill="url(#lightT)" />
    </svg>
  );
};

/* ---------------- MARTI ---------------- */
export const Seagull: React.FC<{ frame: number; look: number; q: number }> = ({ frame, look, q }) => {
  const bob = Math.sin(frame / 9) * 1.5;
  const head = look * 16 + Math.sin(frame / 5) * 1.5;
  const blink = frame % 70 < 3 ? 0.1 : 1;
  return (
    <g transform={`translate(0 ${bob})`}>
      <g stroke="#e8892b" strokeWidth="7" strokeLinecap="round"><line x1="-14" y1="-38" x2="-14" y2="0" /><line x1="14" y1="-38" x2="14" y2="0" />
        <path d="M-14 0 l-14 4 M-14 0 l-4 6 M14 0 l-14 4 M14 0 l-4 6" strokeWidth="5" /></g>
      <path d="M52 -70 L112 -58 L56 -48Z" fill="#efeeea" />
      <ellipse cx="0" cy="-78" rx="70" ry="46" fill="#fbfaf7" />
      <path d="M-4 -102 C30 -118 76 -92 98 -62 C60 -60 20 -56 -20 -70Z" fill="#9aa4ad" />
      <path d="M70 -76 L100 -62 L74 -60Z" fill="#2b2f36" />
      <g transform={`rotate(${head} -42 -108)`}>
        <rect x="-60" y="-132" width="40" height="40" rx="18" fill="#fbfaf7" />
        <circle cx="-50" cy="-128" r="28" fill="#fdfcfa" />
        <path d="M-74 -128 L-122 -118 L-74 -112Z" fill="#f2b705" /><circle cx="-100" cy="-117" r="3.5" fill="#d8352a" />
        <circle cx="-56" cy="-134" r="8" fill="#fff" stroke="#c9ccd1" strokeWidth="1.5" />
        <ellipse cx={-58 + look * 2} cy="-134" rx="4" ry={4 * blink} fill="#111" />
      </g>
      {q > 0 && <g transform={`translate(-110 ${-210 - (1 - q) * 20}) scale(${q})`} opacity={q}>
        <ellipse rx="44" ry="38" fill="#fff" stroke="#111" strokeWidth="5" /><path d="M20 28 l22 26 l-36 -16Z" fill="#fff" stroke="#111" strokeWidth="5" />
        <text y="22" textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize="62" fill="#111">?</text></g>}
    </g>
  );
};

/* ---------------- İSTANBUL SİMİT TEZGÂHI ---------------- */
export const SimitStand: React.FC<{ frame: number; gull: boolean; look: number; q: number }> = ({ frame, gull, look, q }) => {
  const ferryX = ((frame * 1.2) % 1500) - 200;
  const r = rnd(3);
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', left: 0, top: 0 }}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6aa8d9" /><stop offset="0.7" stopColor="#ffd9ae" /><stop offset="1" stopColor="#ffe9cf" /></linearGradient>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4f97bd" /><stop offset="1" stopColor="#245f86" /></linearGradient>
        <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="rgba(255,225,190,0)" /><stop offset="1" stopColor="rgba(255,225,190,0.55)" /></linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="rgba(205,235,248,0.55)" /><stop offset="1" stopColor="rgba(150,200,225,0.25)" /></linearGradient>
        <filter id="sh2" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="6" dy="12" stdDeviation="9" floodColor="#000" floodOpacity="0.35" /></filter>
      </defs>
      <rect width="1080" height="1000" fill="url(#sky)" />
      <circle cx="870" cy="640" r="70" fill="#fff3d6" opacity="0.9" />
      {/* silüet: Galata + Süleymaniye */}
      <g fill="#4a5a78">
        <rect x="215" y="560" width="70" height="440" /><path d="M205 560 L250 470 L295 560Z" /><rect x="198" y="548" width="104" height="16" /><rect x="244" y="440" width="12" height="36" />
        <path d="M600 1000 A150 150 0 0 1 900 1000Z" /><path d="M560 1000 A60 60 0 0 1 680 1000Z" /><path d="M820 1000 A60 60 0 0 1 940 1000Z" />
        <rect x="948" y="640" width="16" height="360" /><path d="M944 640 L956 580 L968 640Z" /><rect x="940" y="740" width="32" height="10" />
        <rect x="528" y="700" width="16" height="300" /><path d="M524 700 L536 640 L548 700Z" /><rect x="520" y="790" width="32" height="10" />
        <rect x="0" y="930" width="1080" height="80" opacity="0.8" />
        {Array.from({ length: 16 }, (_, i) => <rect key={i} x={i * 70 + r() * 20} y={880 + r() * 40} width={40 + r() * 30} height={120} />)}
      </g>
      <rect y="760" width="1080" height="250" fill="url(#haze)" />
      <rect y="1000" width="1080" height="260" fill="url(#sea)" />
      {Array.from({ length: 16 }, (_, i) => <rect key={i} x={(i * 97 + frame * 1.4) % 1180 - 50} y={1030 + (i % 6) * 38} width={60 + (i % 3) * 20} height="4" rx="2" fill="rgba(255,255,255,0.35)" />)}
      <g transform={`translate(${ferryX} 1070)`}><path d="M0 40 L240 40 L270 0 L20 0Z" fill="#f4f1ea" /><rect x="0" y="40" width="240" height="14" fill="#c0392b" /><rect x="60" y="-26" width="120" height="26" fill="#f4f1ea" /><rect x="100" y="-52" width="22" height="26" fill="#d6453a" /></g>
      {/* rıhtım */}
      <rect y="1250" width="1080" height="670" fill="#b3a998" />
      {Array.from({ length: 9 }, (_, i) => <line key={i} x1="0" y1={1270 + i * i * 9} x2="1080" y2={1270 + i * i * 9} stroke="rgba(80,70,55,0.25)" strokeWidth="3" />)}
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={540 + (i - 6) * 40} y1="1250" x2={540 + (i - 6) * 160} y2="1920" stroke="rgba(80,70,55,0.18)" strokeWidth="3" />)}
      <ellipse cx="540" cy="1640" rx="400" ry="40" fill="rgba(0,0,0,0.22)" />
      {/* tezgâh */}
      <g filter="url(#sh2)">
        {[330, 750].map((x) => <g key={x} transform={`translate(${x} 1590)`}><circle r="116" fill="#1f2024" /><circle r="92" fill="#cfcfd3" /><circle r="84" fill="#2a2b30" />
          {Array.from({ length: 10 }, (_, i) => <line key={i} x1="0" y1="0" x2={Math.cos(i * 0.628) * 88} y2={Math.sin(i * 0.628) * 88} stroke="#cfcfd3" strokeWidth="4" />)}<circle r="16" fill="#cfcfd3" /></g>)}
        <rect x="240" y="1240" width="600" height="320" rx="22" fill="#b7282e" />
        <rect x="270" y="1400" width="540" height="130" rx="14" fill="#e9d9b5" stroke="#8e1c22" strokeWidth="6" />
        <text x="540" y="1486" textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize="64" fill="#b7282e">TAZE SİMİT</text>
        <rect x="260" y="1040" width="560" height="210" rx="16" fill="url(#glass)" stroke="#d9e8ee" strokeWidth="8" />
        <rect x="278" y="1214" width="524" height="22" rx="6" fill="#a9aeb3" />
        {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={320 + i * 34 + (i % 3) * 5} cy={1208 - (i % 4) * 2} rx="6" ry="3" fill="#e5d6a3" />)}
        <path d="M290 1060 L360 1060 L300 1200Z" fill="rgba(255,255,255,0.25)" />
        <rect x="240" y="1018" width="600" height="26" rx="10" fill="#8e1c22" />
        <rect x="330" y="920" width="420" height="96" rx="16" fill="#f4e7c5" stroke="#b7282e" strokeWidth="7" />
        <text x="540" y="990" textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize="68" fill="#b7282e">SİMİT</text>
      </g>
      {gull && <g transform="translate(650 920) scale(1.5)"><Seagull frame={frame} look={look} q={q} /></g>}
    </svg>
  );
};

/* ---------------- BEREKETLİ HİLAL TARLA KARTI ---------------- */
const Stalk: React.FC<{ x: number; y: number; h: number; sway: number; col: string; grain: string; barley?: boolean }> = ({ x, y, h, sway, col, grain, barley }) => (
  <g transform={`translate(${x} ${y}) rotate(${sway})`}>
    <path d={`M0 0 C2 ${-h * 0.4} -2 ${-h * 0.7} 0 ${-h}`} stroke={col} strokeWidth="3" fill="none" />
    {Array.from({ length: 5 }, (_, i) => <ellipse key={i} cx={i % 2 ? 4 : -4} cy={-h - i * 7 + 8} rx="3.2" ry="6.5" fill={grain} transform={`rotate(${i % 2 ? 20 : -20} ${i % 2 ? 4 : -4} ${-h - i * 7 + 8})`} />)}
    {barley && <path d={`M0 ${-h - 30} l0 -16`} stroke={grain} strokeWidth="2" />}
  </g>
);
export const FieldsCard: React.FC<{ frame: number; wheat?: number }> = ({ frame, wheat = 1 }) => {
  const r = rnd(21);
  const wheatS = Array.from({ length: 46 }, (_, i) => ({ x: 20 + (i % 23) * 20 + (i > 22 ? 10 : 0), y: i > 22 ? 300 : 280, h: 34 + r() * 14, p: r() * 6 }));
  const barley = Array.from({ length: 22 }, (_, i) => ({ x: 500 + (i % 11) * 18 + (i > 10 ? 9 : 0), y: i > 10 ? 338 : 318, h: 30 + r() * 10, p: r() * 6 }));
  const flow = -frame * 2;
  return (
    <svg width="1000" height="380" viewBox="0 0 1000 380">
      <defs>
        <linearGradient id="fsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6c56e" /><stop offset="1" stopColor="#fdebc4" /></linearGradient>
        <linearGradient id="fgrd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9a35a" /><stop offset="1" stopColor="#7e6f34" /></linearGradient>
        <clipPath id="fclip"><rect width="1000" height="380" rx="34" /></clipPath>
      </defs>
      <g clipPath="url(#fclip)">
        <rect width="1000" height="380" fill="url(#fsky)" />
        <circle cx="170" cy="86" r="46" fill="#fff6d8" opacity="0.95" />
        <path d="M0 170 L110 90 L210 150 L330 70 L450 150 L560 100 L700 160 L820 80 L1000 160 L1000 220 L0 220Z" fill="#a69bb3" opacity="0.8" />
        <path d="M0 190 L140 130 L260 180 L420 120 L600 185 L760 125 L1000 190 L1000 240 L0 240Z" fill="#8d8196" />
        {/* zigurat + kerpiç evler */}
        <g transform={`translate(${760 + Math.sin(frame / 40) * 6} 0)`}>
          <rect x="30" y="170" width="170" height="38" fill="#c49a5a" /><rect x="52" y="140" width="126" height="30" fill="#cfa766" /><rect x="76" y="112" width="78" height="28" fill="#d9b476" /><rect x="96" y="88" width="38" height="24" fill="#e2c188" />
          <rect x="108" y="170" width="16" height="38" fill="#7a5a30" />
          {[[-90, 190], [-60, 182], [-30, 192], [220, 188], [250, 184]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width="36" height="26" fill="#c9a569" /><rect x={x + 12} y={y + 10} width="9" height="16" fill="#6b4e2a" /></g>)}
        </g>
        {[[640, 120], [600, 132], [940, 128]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y + 100})`}><path d="M0 0 C2 -40 -2 -80 0 -100" stroke="#6a4a22" strokeWidth="6" fill="none" />{[-50, -20, 20, 50].map((a, k) => <path key={k} d={`M0 -100 q ${a} ${-26} ${a * 1.7} 4`} stroke="#4f7a32" strokeWidth="6" fill="none" strokeLinecap="round" />)}</g>)}
        <rect y="240" width="1000" height="150" fill="url(#fgrd)" />
        {/* sulama kanalı */}
        <path d="M420 380 C 470 330 560 290 640 260 C 740 226 820 232 1000 214 L1000 244 C 840 262 780 262 700 290 C 610 320 540 360 520 380Z" fill="#4d9fcf" />
        <path d="M470 372 C 530 330 600 300 690 270 C 780 242 860 240 1000 228" stroke="rgba(255,255,255,0.7)" strokeWidth="4" fill="none" strokeDasharray="22 26" strokeDashoffset={flow} />
        {/* ürünler */}
        <rect x="8" y="262" width="470" height="100" rx="8" fill="#c9a23d" opacity={0.35 * wheat} />
        {wheatS.map((s, i) => <g key={i} opacity={wheat}><Stalk key={i} x={s.x} y={s.y} h={s.h} sway={Math.sin(frame / 12 + s.p) * 5} col="#8a7a2c" grain="#f1c24a" /></g>)}
        <rect x="490" y="300" width="214" height="62" rx="8" fill="#b9b259" opacity="0.35" />
        {barley.map((s, i) => <Stalk key={i} x={s.x} y={s.y} h={s.h} sway={Math.sin(frame / 12 + s.p) * 5} col="#7d8a3c" grain="#d9d17a" barley />)}
        {Array.from({ length: 18 }, (_, i) => <g key={i} transform={`translate(${730 + (i % 9) * 26} ${326 + (i > 8 ? 22 : 0)})`}><path d="M0 0 q-6 -14 0 -22 q6 8 0 22" fill="#4f9a45" /><circle cy="-24" r="4" fill={i % 2 ? '#6aa6e8' : '#4f9a45'} /></g>)}
        {/* çiftçiler */}
        {[0, 1].map((k) => { const x = ((frame * 1.1 + k * 420) % 1100) - 60; const sw = Math.sin(frame / 4 + k) * 6;
          return <g key={k} transform={`translate(${x} ${352 - k * 4})`} fill="#3b2a1f"><circle cy="-62" r="10" /><path d="M-10 -50 L10 -50 L14 -14 L-14 -14Z" /><path d={`M-6 -14 L${-8 + sw} 0 M6 -14 L${8 - sw} 0`} stroke="#3b2a1f" strokeWidth="6" /><ellipse cx="14" cy="-46" rx="14" ry="9" fill="#a9772f" /></g>; })}
      </g>
      <rect x="3" y="3" width="994" height="374" rx="32" fill="none" stroke="#fff" strokeWidth="6" />
      {([...(wheat > 0.5 ? [['BUĞDAY', 40, '#ffd21f', '#111']] : []), ['ARPA', 520, '#fff', '#111'], ['MERCİMEK · NOHUT · KETEN', 625, '#fff', '#111']] as any[]).map(([t, x, bg, fg], i) => (
        <g key={i} transform={`translate(${x} 22)`}><rect width={String(t).length * 13.5 + 26} height="40" rx="20" fill={bg as string} /><text x={(String(t).length * 13.5 + 26) / 2} y="28" textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize="19" fill={fg as string}>{t}</text></g>))}
    </svg>
  );
};

/* ---------------- AVCI-TOPLAYICI KARTI ---------------- */
export const HuntersCard: React.FC<{ frame: number }> = ({ frame }) => {
  const walk = (x0: number, k: number) => { const x = ((frame * 1.3 + x0) % 1150) - 80; const sw = Math.sin(frame / 4 + k) * 7;
    return <g key={k} transform={`translate(${x} ${338 - (k % 2) * 6})`} fill="#241a24"><circle cy="-70" r="10" /><path d="M-10 -58 L10 -58 L13 -18 L-13 -18Z" /><path d={`M-6 -18 L${-9 + sw} 0 M6 -18 L${9 - sw} 0`} stroke="#241a24" strokeWidth="6" />
      {k !== 2 ? <path d="M14 -64 L26 -140" stroke="#241a24" strokeWidth="4" /> : <ellipse cx="16" cy="-44" rx="15" ry="10" fill="#6b4a2a" />}</g>; };
  const dx = ((frame * 2.6) % 1300) - 150;
  return (
    <svg width="1000" height="380" viewBox="0 0 1000 380">
      <defs><linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a3a6e" /><stop offset="0.55" stopColor="#e1795a" /><stop offset="1" stopColor="#f6c276" /></linearGradient><clipPath id="hclip"><rect width="1000" height="380" rx="34" /></clipPath></defs>
      <g clipPath="url(#hclip)">
        <rect width="1000" height="380" fill="url(#hsky)" />
        <circle cx="720" cy="190" r="58" fill="#ffe3a8" opacity="0.95" />
        <path d="M0 250 L120 160 L240 230 L380 130 L520 220 L660 150 L820 230 L1000 170 L1000 380 L0 380Z" fill="#5a3f5f" opacity="0.8" />
        <path d="M0 290 L180 240 L360 280 L560 235 L760 280 L1000 245 L1000 380 L0 380Z" fill="#3a2a40" />
        <rect y="320" width="1000" height="60" fill="#2a1d2f" />
        {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M${i * 26 + 6} 322 q ${Math.sin(frame / 14 + i) * 4} -14 0 -26`} stroke="#4b3a3f" strokeWidth="3" fill="none" />)}
        <g transform={`translate(${dx} 332)`} fill="#1d1620"><ellipse cx="0" cy="-34" rx="38" ry="17" /><path d="M-30 -42 L-50 -66 M-24 -44 L-38 -72 M-28 -52 l-12 -14" stroke="#1d1620" strokeWidth="4" fill="none" /><circle cx="-36" cy="-48" r="9" /><path d="M-26 -22 l${Math.sin(frame / 3) * 8} 22 M20 -24 l${-Math.sin(frame / 3) * 8} 24" stroke="#1d1620" strokeWidth="5" /></g>
        {[0, 330, 640].map((x, k) => walk(x, k))}
      </g>
      <rect x="3" y="3" width="994" height="374" rx="32" fill="none" stroke="#fff" strokeWidth="6" />
      <g transform="translate(40 22)"><rect width="250" height="40" rx="20" fill="#fff" /><text x="125" y="28" textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize="19" fill="#111">AVCI-TOPLAYICI</text></g>
    </svg>
  );
};

/* ---------------- KIRILAN BUĞDAY BAŞAĞI ---------------- */
export const WheatBreak: React.FC<{ p: number; slash: number }> = ({ p, slash }) => {
  const ear = (
    <g>
      <path d="M0 260 C6 160 -6 60 0 -60" stroke="#8a7a2c" strokeWidth="12" fill="none" strokeLinecap="round" />
      {Array.from({ length: 8 }, (_, i) => [<ellipse key={'l' + i} cx={-22} cy={-30 - i * 24 + 24} rx="13" ry="28" fill="#f1c24a" stroke="#9a7b1e" strokeWidth="3" transform={`rotate(-24 -22 ${-30 - i * 24 + 24})`} />, <ellipse key={'r' + i} cx={22} cy={-30 - i * 24 + 24} rx="13" ry="28" fill="#f1c24a" stroke="#9a7b1e" strokeWidth="3" transform={`rotate(24 22 ${-30 - i * 24 + 24})`} />])}
      <ellipse cx="0" cy="-210" rx="12" ry="30" fill="#f1c24a" stroke="#9a7b1e" strokeWidth="3" />
    </g>
  );
  const fall = Math.max(0, slash - 1);
  return (
    <g transform={`translate(540 700) scale(${0.5 + 0.5 * Math.min(1, p)})`} opacity={Math.min(1, p * 2) * (1 - Math.max(0, fall - 0.7) / 0.3)}>
      <defs><clipPath id="wA"><polygon points="-400,-400 400,-400 400,-60 -400,60" /></clipPath><clipPath id="wB"><polygon points="-400,60 400,-60 400,500 -400,500" /></clipPath></defs>
      <g clipPath="url(#wA)" transform={`translate(${-fall * 30} ${-fall * 40}) rotate(${-fall * 18})`}>{ear}</g>
      <g clipPath="url(#wB)" transform={`translate(${fall * 30} ${fall * 160}) rotate(${fall * 24})`}>{ear}</g>
      <line x1="-340" y1="62" x2={-340 + 680 * Math.min(1, slash)} y2={62 - 124 * Math.min(1, slash)} stroke="#e23b3b" strokeWidth="22" strokeLinecap="round" opacity={fall > 0.2 ? 0 : 1} />
    </g>
  );
};
