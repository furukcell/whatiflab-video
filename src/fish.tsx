import React from 'react';

const K = '#0a0a0a';
// deterministik sahte rastgele (kare kare aynı sonucu verir)
const rr = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/** Su altı arka planı: gradyan, ışık huzmeleri, yükselen kabarcıklar. deep: 0 (yüzey) → 1 (derin/gece) */
export const Sea: React.FC<{ frame: number; deep?: number }> = ({ frame, deep = 0 }) => (
  <g>
    <defs>
      <linearGradient id="seaG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#52c7e8" /><stop offset="0.55" stopColor="#1b7fb0" /><stop offset="1" stopColor="#062a45" />
      </linearGradient>
    </defs>
    <rect width="1080" height="1920" fill="url(#seaG)" />
    {[0, 1, 2, 3, 4].map((i) => {
      const x0 = 60 + i * 230 + Math.sin(frame / 60 + i) * 40;
      return <polygon key={i} points={`${x0},0 ${x0 + 90},0 ${x0 + 260},1500 ${x0 + 110},1500`} fill="#fff" opacity={0.11 * (1 - deep)} />;
    })}
    {Array.from({ length: 14 }, (_, i) => {
      const x = rr(i) * 1080 + Math.sin(frame / 20 + i) * 14;
      const y = 1920 - ((frame * (1.2 + rr(i + 30) * 1.8) + rr(i + 60) * 1920) % 2000);
      return <circle key={i} cx={x} cy={y} r={6 + rr(i + 90) * 14} fill="none" stroke="#fff" strokeWidth="3" opacity="0.45" />;
    })}
    <rect width="1080" height="1920" fill="#02101e" opacity={deep * 0.65} />
  </g>
);

/** Kalabalık için sade balık (gövde + kuyruk + göz) */
export const FishLite: React.FC<{ x: number; y: number; s: number; frame: number; phase: number; flip?: boolean; c?: string }> = ({ x, y, s, frame, phase, flip, c = '#c9d4db' }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <g transform={`rotate(${Math.sin(frame / 3 + phase) * 12} -95 0)`}><path d="M-92 0 L-168 -52 Q-148 0 -168 52 Z" fill="#8795a0" stroke={K} strokeWidth="8" strokeLinejoin="round" /></g>
    <path d="M-100 0 Q-70 -62 20 -60 Q90 -55 120 0 Q90 55 20 58 Q-70 62 -100 0 Z" fill={c} stroke={K} strokeWidth="8" strokeLinejoin="round" />
    <circle cx="84" cy="-12" r="13" fill="#fff" stroke={K} strokeWidth="5" /><circle cx="88" cy="-12" r="6" fill={K} />
  </g>
);

/** Ana karakter: çipura (alında altın şerit, iri çizgi film gözleri). mood: 'idle' | 'worried' | 'shock' */
export const Fish: React.FC<{ x: number; y: number; s?: number; frame: number; phase?: number; flip?: boolean; wag?: number; mood?: 'idle' | 'worried' | 'shock' }> = ({ x, y, s = 1, frame, phase = 0, flip, wag = 1, mood = 'idle' }) => {
  const wob = Math.sin(frame / 14 + phase) * 6;
  const pupilDx = mood === 'shock' ? 0 : 5;
  return (
    <g transform={`translate(${x} ${y + wob}) scale(${flip ? -s : s} ${s})`}>
      <defs>
        <linearGradient id="fishG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6f808c" /><stop offset="0.5" stopColor="#c9d4db" /><stop offset="1" stopColor="#f2f6f8" />
        </linearGradient>
      </defs>
      <g transform={`rotate(${Math.sin(frame / 3 + phase) * 10 * wag} -95 0)`}>
        <path d="M-92 0 L-168 -52 Q-148 0 -168 52 Z" fill="#8795a0" stroke={K} strokeWidth="8" strokeLinejoin="round" />
      </g>
      <path d="M-30 -58 Q0 -108 55 -58 Z" fill="#8795a0" stroke={K} strokeWidth="8" strokeLinejoin="round" />
      <path d="M-100 0 Q-70 -62 20 -60 Q90 -55 120 0 Q90 55 20 58 Q-70 62 -100 0 Z" fill="url(#fishG)" stroke={K} strokeWidth="8" strokeLinejoin="round" />
      <path d="M-40 -20 q12 10 0 22 M-10 -28 q12 10 0 24 M20 -26 q12 10 0 24" stroke="#8a99a5" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.7" />
      <path d="M50 -52 Q92 -38 112 -10" stroke="#ffcf1f" strokeWidth="13" fill="none" strokeLinecap="round" />
      <path d="M48 -42 Q34 0 48 42" stroke={K} strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M30 14 Q0 42 -12 20 Q10 4 30 14 Z" fill="#8795a0" stroke={K} strokeWidth="5" strokeLinejoin="round" />
      <circle cx="84" cy="-14" r={mood === 'shock' ? 22 : 18} fill="#fff" stroke={K} strokeWidth="5" />
      <circle cx={84 + pupilDx} cy="-14" r={mood === 'shock' ? 5 : 8} fill={K} />
      {mood === 'worried' && <path d="M66 -40 L100 -32" stroke={K} strokeWidth="6" strokeLinecap="round" />}
      <path d={mood === 'shock' ? 'M118 4 Q108 22 98 6' : 'M118 6 Q108 14 100 10'} stroke={K} strokeWidth="5" fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Sürü: hepsi aynı yöne yüzen küçük balıklar */
export const School: React.FC<{ frame: number; count?: number; top?: number; bottom?: number }> = ({ frame, count = 36, top = 420, bottom = 1500 }) => (
  <g>
    {Array.from({ length: count }, (_, i) => {
      const lane = top + ((i % 9) / 8) * (bottom - top) + rr(i) * 40;
      const speed = 2.4 + rr(i + 3) * 0.8;
      const x = ((rr(i + 7) * 1400 + frame * speed) % 1500) - 210;
      return <FishLite key={i} x={x} y={lane} s={0.42 + rr(i + 11) * 0.12} frame={frame} phase={i} />;
    })}
  </g>
);
