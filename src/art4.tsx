import React from 'react';
import { rnd } from './art';
const Frame: React.FC<{ children: React.ReactNode; id: string; w?: number; h?: number }> = ({ children, id, w = 1000, h = 380 }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}><defs><clipPath id={id}><rect width={w} height={h} rx="34" /></clipPath></defs><g clipPath={`url(#${id})`}>{children}</g><rect x="3" y="3" width={w - 6} height={h - 6} rx="32" fill="none" stroke="#fff" strokeWidth="6" /></svg>
);
/* --- ekonomi: fabrika / fırın / hayvan yemi --- */
export const EconCard: React.FC<{ frame: number; show: number }> = ({ frame, show }) => (
  <Frame id="econ">
    <rect width="1000" height="380" fill="#cfe3ee" /><rect y="300" width="1000" height="80" fill="#8c8f94" />
    <g opacity={show >= 1 ? 1 : 0.15}><g transform="translate(40 80)"><rect x="0" y="100" width="260" height="120" fill="#9a5a4a" /><rect x="30" y="60" width="60" height="40" fill="#b16a58" /><rect x="190" y="0" width="40" height="100" fill="#7a4a3c" />
      {[0, 1, 2].map((i) => <circle key={i} cx={210 + Math.sin(frame / 12 + i) * 10} cy={-10 - ((frame * 1.2 + i * 30) % 90)} r={14 + i * 4} fill="rgba(255,255,255,0.7)" />)}
      {[0, 1, 2, 3].map((i) => <rect key={i} x={20 + i * 56} y="130" width="36" height="40" fill="#d6e6f0" stroke="#5a3a30" strokeWidth="3" />)}
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${60 + i * 56} 232)`}><path d="M0 0 Q-6 -30 8 -42 Q22 -30 16 0Z" fill={['#f2e6b8', '#f6d46a', '#e8d2a6'][i]} stroke="#5a4a2a" strokeWidth="3" /></g>)}</g></g>
    <g opacity={show >= 2 ? 1 : 0.15} transform="translate(360 90)"><rect x="0" y="100" width="260" height="110" fill="#e9c58a" /><path d="M-12 100 L272 100 L250 60 L10 60Z" fill="#c0392b" />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={i * 44 - 6 + 10} y="60" width="22" height="40" fill="#fff" opacity="0.85" />)}
      <rect x="30" y="130" width="200" height="30" fill="#8a5a2a" />{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={64 + i * 44} cy="126" rx="18" ry="8" fill={['#d9b36a', '#c99a4a', '#e0bf7a', '#cfa45a'][i]} />)}
      <g transform="translate(210 150)"><circle cy="-22" r="12" fill="#f0c9a0" /><path d="M-14 -10 L14 -10 L18 40 L-18 40Z" fill="#fff" /><path d="M-10 -40 Q0 -62 10 -40Z" fill="#fff" /></g></g>
    <g opacity={show >= 3 ? 1 : 0.15} transform="translate(710 100)"><rect x="0" y="130" width="260" height="90" fill="#7aa35a" rx="10" /><ellipse cx="110" cy="130" rx="80" ry="46" fill="#f5f2ea" stroke="#2a2a2a" strokeWidth="4" /><circle cx="178" cy="106" r="30" fill="#f5f2ea" stroke="#2a2a2a" strokeWidth="4" /><circle cx="170" cy="100" r="5" fill="#111" /><circle cx="200" cy="106" r="5" fill="#111" opacity="0.0" /><ellipse cx="100" cy="124" rx="24" ry="16" fill="#2a2a2a" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${30 + i * 60} 205 l0 -40 q 12 -20 0 -40`} stroke="#d8a93a" strokeWidth="9" fill="none" transform={`rotate(${Math.sin(frame / 10 + i) * 3} ${30 + i * 60} 205)`} />)}</g>
  </Frame>
);
/* --- terazi --- */
export const Balance: React.FC<{ tilt: number }> = ({ tilt }) => (
  <g transform="translate(540 760)">
    <rect x="-14" y="-10" width="28" height="380" rx="10" fill="#d8d2c4" stroke="#0a0a0a" strokeWidth="6" /><rect x="-120" y="360" width="240" height="30" rx="12" fill="#b8b2a4" stroke="#0a0a0a" strokeWidth="6" />
    <g transform={`rotate(${tilt} 0 0)`}><rect x="-300" y="-10" width="600" height="20" rx="10" fill="#ffd21f" stroke="#0a0a0a" strokeWidth="6" />
      {[-300, 300].map((x, i) => <g key={i} transform={`translate(${x} 0) rotate(${-tilt})`}><path d="M0 0 L-70 150 M0 0 L70 150" stroke="#0a0a0a" strokeWidth="5" /><path d="M-90 150 L90 150 L70 190 L-70 190Z" fill={i ? '#7be3b0' : '#ff8f6b'} stroke="#0a0a0a" strokeWidth="6" /><text y="182" textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize="34" fill="#0a0a0a">{i ? 'YENİ' : 'ESKİ'}</text></g>)}</g>
  </g>
);
/* --- süpermarket rafı --- */
export const ShelfCard: React.FC<{ frame: number }> = ({ frame }) => {
  const r = rnd(8); const cols = ['#e07a5f', '#81b29a', '#f2cc8f', '#3d85c6', '#c9a0dc', '#f4a261'];
  return (
    <Frame id="shelf">
      <rect width="1000" height="380" fill="#e8ecef" />
      {[0, 1, 2].map((row) => <g key={row} transform={`translate(0 ${30 + row * 115})`}><rect y="86" width="1000" height="14" fill="#8a8f96" />
        {Array.from({ length: 14 }, (_, i) => { const unk = (i * 5 + row * 3) % 7 === 0; const h = 56 + r() * 20; return <g key={i} transform={`translate(${24 + i * 70} ${86 - h})`}><rect width="56" height={h} rx="6" fill={unk ? '#dfe3e8' : cols[(i + row * 2) % 6]} stroke={unk ? '#9aa1a8' : '#0a0a0a'} strokeWidth="3" strokeDasharray={unk ? '6 5' : '0'} />{unk ? <text x="28" y={h / 2 + 12} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize="34" fill="#9aa1a8">?</text> : <rect x="8" y="10" width="40" height="16" rx="4" fill="#fff" opacity="0.8" />}</g>; })}</g>)}
    </Frame>
  );
};
/* --- avuç içinde tohum --- */
export const SeedHand: React.FC<{ p: number; frame: number }> = ({ p, frame }) => (
  <g transform={`translate(540 1000) scale(${0.7 + 0.3 * Math.min(1, p)})`} opacity={Math.min(1, p * 2)}>
    <circle r={260 + Math.sin(frame / 8) * 10} fill="rgba(255,210,31,0.16)" /><circle r="170" fill="rgba(255,210,31,0.18)" />
    <path d="M-260 140 Q-180 220 0 230 Q180 220 260 140 L220 90 Q0 190 -220 90Z" fill="#e0b08a" stroke="#0a0a0a" strokeWidth="8" strokeLinejoin="round" />
    <path d="M-220 90 Q0 190 220 90 Q120 40 0 40 Q-120 40 -220 90Z" fill="#c9966e" stroke="#0a0a0a" strokeWidth="8" strokeLinejoin="round" />
    {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={-110 + (i % 6) * 44 + (i > 5 ? 22 : 0)} cy={i > 5 ? 86 : 68} rx="16" ry="28" fill="#f1c24a" stroke="#7a5a10" strokeWidth="4" transform={`rotate(${(i % 5) * 14 - 28} ${-110 + (i % 6) * 44} ${i > 5 ? 86 : 68})`} />)}
    <g transform="translate(0 40)" opacity={Math.max(0, Math.min(1, (p - 0.5) * 2))}><path d="M0 0 C-4 -60 4 -120 0 -170" stroke="#3f9a45" strokeWidth="12" fill="none" strokeLinecap="round" /><path d="M0 -110 q 70 -40 100 -100 q -90 10 -100 100Z" fill="#5fc15f" stroke="#0a0a0a" strokeWidth="6" /><path d="M0 -80 q -70 -40 -100 -100 q 90 10 100 100Z" fill="#4faf55" stroke="#0a0a0a" strokeWidth="6" /></g>
  </g>
);
/* --- yemek tabakları (üstten) --- */
export const Dish: React.FC<{ kind: string; r?: number; frame?: number }> = ({ kind, r = 150, frame = 0 }) => {
  const q = rnd(kind.length * 7 + 3);
  const plate = <><circle r={r} fill="#fbf7ee" stroke="#d8cdb6" strokeWidth="6" /><circle r={r * 0.82} fill="#fff" stroke="#ece4d2" strokeWidth="3" /></>;
  if (kind === 'pirinç') return <g>{plate}{Array.from({ length: 90 }, (_, i) => { const a = q() * 6.28, d = Math.sqrt(q()) * r * 0.62; return <ellipse key={i} cx={Math.cos(a) * d} cy={Math.sin(a) * d * 0.9} rx="9" ry="4" fill="#fffdf6" stroke="#e6dcc0" strokeWidth="1.5" transform={`rotate(${q() * 180} ${Math.cos(a) * d} ${Math.sin(a) * d})`} />; })}<circle cx={r * 0.22} cy={-r * 0.18} r="22" fill="#6aa84f" opacity="0.9" /></g>;
  if (kind === 'mısır') return <g>{plate}<ellipse rx={r * 0.62} ry={r * 0.18} fill="#f3d36b" stroke="#9a7b1e" strokeWidth="4" transform="rotate(-18)" />{Array.from({ length: 30 }, (_, i) => <circle key={i} cx={-r * 0.5 + (i % 10) * r * 0.11} cy={(Math.floor(i / 10) - 1) * r * 0.1 - 6} r="6" fill="#f7c93a" stroke="#c59a12" strokeWidth="1.5" transform="rotate(-18)" />)}<circle cx={r * 0.3} cy={r * 0.38} r="28" fill="#e6b84a" stroke="#9a7b1e" strokeWidth="3" /></g>;
  if (kind === 'patates') return <g>{plate}{[[-50, -30, 0], [30, -50, 40], [-10, 30, 80], [58, 18, 120], [-62, 40, 20]].map(([x, y, a], i) => <rect key={i} x={x - 38} y={y - 12} width="76" height="24" rx="10" fill="#f0c04a" stroke="#b8872a" strokeWidth="3" transform={`rotate(${a} ${x} ${y})`} />)}<circle cx={r * 0.4} cy={r * 0.45} r="20" fill="#d63a2a" /></g>;
  if (kind === 'mercimek') return <g><circle r={r} fill="#2a4a7a" stroke="#1c2f4d" strokeWidth="6" /><circle r={r * 0.82} fill="#c8741f" />{Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(q() - 0.5) * r * 1.3} cy={(q() - 0.5) * r * 1.3} r={4 + q() * 4} fill="#e29a3a" opacity="0.8" />)}<ellipse cx={-r * 0.2} cy={-r * 0.3} rx={r * 0.3} ry={r * 0.08} fill="rgba(255,255,255,0.35)" /><circle cx={r * 0.2} cy={0} r="18" fill="#7aa84f" /></g>;
  if (kind === 'nohut') return <g>{plate}{Array.from({ length: 36 }, (_, i) => { const a = q() * 6.28, d = Math.sqrt(q()) * r * 0.6; return <circle key={i} cx={Math.cos(a) * d} cy={Math.sin(a) * d} r="14" fill="#e3c27a" stroke="#b9954a" strokeWidth="2" />; })}<circle cx={r * 0.3} cy={-r * 0.3} r="22" fill="#6aa84f" /></g>;
  return <g>{plate}<text y="30" textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize="110" fill="#c9c2b0">?</text></g>;
};
export const KitchenTable: React.FC = () => (
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', left: 0, top: 0 }}>
    <defs><radialGradient id="kl" cx="50%" cy="45%" r="75%"><stop offset="0" stopColor="rgba(255,230,180,0.2)" /><stop offset="1" stopColor="rgba(10,4,0,0.55)" /></radialGradient><pattern id="kcheck" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#f7efe4" /><rect width="30" height="60" fill="rgba(60,120,170,0.35)" /><rect width="60" height="30" fill="rgba(60,120,170,0.35)" /></pattern></defs>
    <rect width="1080" height="1920" fill="url(#kcheck)" /><rect width="1080" height="1920" fill="url(#kl)" />
  </svg>
);
