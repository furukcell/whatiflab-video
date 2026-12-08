import React from 'react';
import { rnd } from './art';

const Frame: React.FC<{ w?: number; h?: number; children: React.ReactNode; id: string; label?: string; lx?: number }> = ({ w = 1000, h = 380, children, id, label, lx = 40 }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
    <defs><clipPath id={id}><rect width={w} height={h} rx="34" /></clipPath></defs>
    <g clipPath={`url(#${id})`}>{children}</g>
    <rect x="3" y="3" width={w - 6} height={h - 6} rx="32" fill="none" stroke="#fff" strokeWidth="6" />
    {label && <g transform={`translate(${lx} 22)`}><rect width={label.length * 14 + 30} height="40" rx="20" fill="#ffd21f" /><text x={(label.length * 14 + 30) / 2} y="28" textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize="19" fill="#111">{label}</text></g>}
  </svg>
);

/* ---------- MEZOPOTAMYA ŞEHRİ ---------- */
export const CityCard: React.FC<{ frame: number }> = ({ frame }) => {
  const r = rnd(4);
  const houses = Array.from({ length: 16 }, (_, i) => ({ x: 30 + i * 52 + r() * 10, h: 36 + r() * 34, w: 40 + r() * 10 }));
  const walkers = [0, 1, 2, 3].map((k) => { const x = (((frame * (0.9 + k * 0.15)) + k * 300) % 1100) - 60; const sw = Math.sin(frame / 4 + k) * 6;
    return <g key={k} transform={`translate(${k % 2 ? 1060 - x : x} ${352 - k * 3}) ${k % 2 ? 'scale(-1 1)' : ''}`} fill={['#4b2f22', '#2f3d4b', '#5a3a2a', '#3a2f4b'][k]}><circle cy="-60" r="9" /><path d="M-9 -50 L9 -50 L12 -14 L-12 -14Z" /><path d={`M-5 -14 L${-7 + sw} 0 M5 -14 L${7 - sw} 0`} stroke="currentColor" strokeWidth="5" />{k === 1 && <ellipse cx="16" cy="-40" rx="12" ry="14" fill="#a56a2a" />}</g>; });
  return (
    <Frame id="cityc" label="MEZOPOTAMYA">
      <rect width="1000" height="380" fill="#f3c98a" /><rect width="1000" height="180" fill="#9cc7e6" opacity="0.7" />
      <circle cx="140" cy="90" r="46" fill="#fff4d6" />
      <g transform="translate(700 60)"><rect x="0" y="190" width="230" height="60" fill="#b9874a" /><rect x="28" y="150" width="174" height="40" fill="#c79457" /><rect x="56" y="112" width="118" height="38" fill="#d4a367" /><rect x="84" y="78" width="62" height="34" fill="#e0b57a" /><rect x="100" y="52" width="30" height="26" fill="#3b78a8" /><rect x="105" y="190" width="20" height="60" fill="#6b4a28" /></g>
      {houses.map((h, i) => <g key={i}><rect x={h.x} y={300 - h.h} width={h.w} height={h.h} fill={i % 2 ? '#c9a066' : '#d6b27a'} /><rect x={h.x + h.w / 2 - 5} y={300 - 20} width="10" height="20" fill="#6b4a28" /></g>)}
      {[[170, 'ffffff', 'c0392b'], [330, 'ffffff', '2f7d4a'], [490, 'ffffff', '2a5d9a']].map(([x, a, b], i) => <g key={i} transform={`translate(${x} 250)`}><rect x="-6" y="0" width="6" height="60" fill="#5a3a22" /><rect x="86" y="0" width="6" height="60" fill="#5a3a22" /><path d="M-14 0 L100 0 L88 -26 L-2 -26Z" fill={'#' + b} />{[0, 1, 2, 3].map((k) => <rect key={k} x={-2 + k * 22} y="-26" width="11" height="26" fill="#fff" opacity="0.85" />)}
        <rect x="6" y="32" width="72" height="28" fill="#8a6030" />{[14, 34, 54].map((q, k) => <ellipse key={k} cx={q + 6} cy="28" rx="9" ry="8" fill={['#c9a23d', '#7a4a1e', '#b04a2a'][(i + k) % 3]} />)}</g>)}
      <rect y="300" width="1000" height="80" fill="#a98558" />
      {[620, 660, 700].map((x, i) => <g key={i} transform={`translate(${x} 325)`}><path d="M-12 -30 Q-20 0 0 8 Q20 0 12 -30 L8 -38 L-8 -38Z" fill="#b9663a" stroke="#7a3f1e" strokeWidth="3" /></g>)}
      <g>{walkers}</g>
    </Frame>
  );
};

/* ---------- ÇELTİK vs. KURAK TARLA ---------- */
export const PaddyCard: React.FC<{ frame: number }> = ({ frame }) => (
  <Frame w={488} h={380} id="paddy" label="PİRİNÇ">
    <rect width="488" height="380" fill="#bfe3f2" /><path d="M0 130 L90 70 L190 120 L300 50 L420 110 L488 80 L488 160 L0 160Z" fill="#7a9cb0" />
    {Array.from({ length: 6 }, (_, k) => <g key={k}><rect y={150 + k * 38} width="488" height="38" fill={k % 2 ? '#5aa9c9' : '#6fb7d4'} />{Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${i * 23 + (k % 2) * 11} ${188 + k * 38} q ${Math.sin(frame / 10 + i + k) * 3} -14 0 -24`} stroke="#3f9a45" strokeWidth="3" fill="none" />)}</g>)}
  </Frame>
);
export const DryCard: React.FC<{ frame: number }> = ({ frame }) => (
  <Frame w={488} h={380} id="dry" label="DARI · MISIR" lx={30}>
    <rect width="488" height="380" fill="#f6d9a0" /><circle cx="400" cy="70" r="40" fill="#fff4d6" /><path d="M0 170 Q120 130 240 165 T488 150 L488 380 L0 380Z" fill="#d6a85e" />
    {Array.from({ length: 22 }, (_, i) => { const x = 20 + (i % 11) * 44 + (i > 10 ? 22 : 0), y = i > 10 ? 350 : 310, h = 90 + (i % 3) * 14, sw = Math.sin(frame / 12 + i) * 3;
      return <g key={i} transform={`translate(${x} ${y}) rotate(${sw})`}><path d={`M0 0 L0 ${-h}`} stroke="#4f8a37" strokeWidth="5" /><path d={`M0 ${-h * 0.4} q 28 -16 40 -34 M0 ${-h * 0.65} q -28 -16 -40 -30`} stroke="#4f8a37" strokeWidth="5" fill="none" />{i % 2 ? <ellipse cx="9" cy={-h * 0.55} rx="7" ry="18" fill="#f1c24a" /> : <ellipse cx="0" cy={-h - 8} rx="5" ry="14" fill="#c9a23d" />}</g>; })}
  </Frame>
);
