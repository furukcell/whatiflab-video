import React from 'react';
const Frame: React.FC<{ children: React.ReactNode; id: string; label?: string }> = ({ children, id, label }) => (
  <svg width="1000" height="380" viewBox="0 0 1000 380">
    <defs><clipPath id={id}><rect width="1000" height="380" rx="34" /></clipPath></defs>
    <g clipPath={`url(#${id})`}>{children}</g>
    <rect x="3" y="3" width="994" height="374" rx="32" fill="none" stroke="#fff" strokeWidth="6" />
    {label && <g transform="translate(40 22)"><rect width={label.length * 14 + 30} height="40" rx="20" fill="#ffd21f" /><text x={(label.length * 14 + 30) / 2} y="28" textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize="19" fill="#111">{label}</text></g>}
  </svg>
);
const Soldier: React.FC<{ x: number; k: number; frame: number }> = ({ x, k, frame }) => { const sw = Math.sin(frame / 4 + k) * 7;
  return <g transform={`translate(${x} ${344 - (k % 2) * 8})`} fill="#2a2024"><path d="M-12 -86 Q0 -104 12 -86 L12 -78 L-12 -78Z" fill="#6a4a2a" /><circle cy="-70" r="9" /><path d="M-10 -60 L10 -60 L13 -20 L-13 -20Z" /><path d={`M-6 -20 L${-9 + sw} 0 M6 -20 L${9 - sw} 0`} stroke="#2a2024" strokeWidth="6" /><path d="M16 -62 L22 -150" stroke="#2a2024" strokeWidth="4" /><path d="M22 -150 l-5 14 l10 0Z" fill="#c9c9d0" /><ellipse cx="-14" cy="-42" rx="12" ry="20" fill="#7a3a2a" stroke="#2a2024" strokeWidth="3" /></g>; };
export const ArmyCard: React.FC<{ frame: number }> = ({ frame }) => {
  const off = (frame * 1.4) % 1300;
  return (
    <Frame id="army" label="ORDUYU BESLEMEK">
      <rect width="1000" height="380" fill="#e8b277" /><rect width="1000" height="170" fill="#c9a98f" opacity="0.8" /><circle cx="840" cy="80" r="44" fill="#fff0cc" />
      <path d="M0 230 L140 150 L260 220 L420 130 L580 215 L760 140 L1000 230 L1000 380 L0 380Z" fill="#a97a55" opacity="0.8" />
      <rect y="320" width="1000" height="60" fill="#8a6440" />
      <g transform={`translate(${-off + 1100} 0)`}>
        {[0, 70, 140, 210, 280, 350].map((x, k) => <Soldier key={k} x={x} k={k} frame={frame} />)}
        <g transform="translate(470 330)"><rect x="-40" y="-60" width="120" height="44" rx="6" fill="#6b4a28" />{[-24, 0, 26, 50].map((q, i) => <ellipse key={i} cx={q} cy="-66" rx="15" ry="13" fill={['#d8c08a', '#c9a96a', '#b99a5a', '#d8c08a'][i]} stroke="#6b4a28" strokeWidth="3" />)}<circle cx="-20" cy="-8" r="22" fill="#2a1d14" /><circle cx="50" cy="-8" r="22" fill="#2a1d14" /></g>
        <g transform="translate(640 318)" fill="#6b5a4a"><ellipse cx="0" cy="-34" rx="44" ry="26" /><circle cx="46" cy="-52" r="16" /><path d="M-30 -16 l0 26 M30 -16 l0 26" stroke="#6b5a4a" strokeWidth="8" /><rect x="-30" y="-74" width="50" height="30" rx="6" fill="#d8c08a" stroke="#6b4a28" strokeWidth="3" /></g>
        {[760, 830, 900, 970].map((x, k) => <Soldier key={k} x={x} k={k + 3} frame={frame} />)}
      </g>
    </Frame>
  );
};
export const TabletCard: React.FC<{ frame: number }> = ({ frame }) => {
  const wedges = Array.from({ length: 5 }, (_, r) => Array.from({ length: 11 }, (_, c) => ((r * 7 + c * 3) % 4)));
  return (
    <Frame id="tab" label="TAHIL · VERGİ KAYITLARI">
      <rect width="1000" height="380" fill="#6e553c" /><rect y="300" width="1000" height="80" fill="#4f3d2a" />
      <g transform="translate(70 70) rotate(-3 220 120)"><rect width="440" height="250" rx="24" fill="#c9a06a" stroke="#8a6234" strokeWidth="6" />
        {wedges.map((row, r) => row.map((v, c) => <g key={r + '-' + c} transform={`translate(${34 + c * 34} ${40 + r * 40}) rotate(${v * 45})`}><path d="M0 0 L16 4 L0 8Z" fill="#7a5226" /><path d="M-2 10 L14 14 L-2 18Z" fill="#7a5226" opacity={v % 2 ? 1 : 0.5} /></g>))}
        <g transform="translate(330 150)"><path d="M0 40 C4 10 -4 -20 0 -44" stroke="#7a5226" strokeWidth="5" fill="none" />{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={i % 2 ? 9 : -9} cy={-30 + i * 12} rx="6" ry="12" fill="#7a5226" transform={`rotate(${i % 2 ? 24 : -24} ${i % 2 ? 9 : -9} ${-30 + i * 12})`} />)}</g></g>
      <g transform="translate(640 60)"><path d="M0 240 L0 120 Q150 10 300 120 L300 240Z" fill="#b8884a" stroke="#6b4a28" strokeWidth="6" /><rect x="110" y="170" width="80" height="70" rx="6" fill="#4f3d2a" />{[0, 1, 2].map((i) => <path key={i} d={`M${30 + i * 40} 112 L${40 + i * 40} 96`} stroke="#6b4a28" strokeWidth="5" />)}
        <g transform="translate(-70 230)">{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${i * 56} ${(i % 2) * -10})`}><path d="M0 0 Q-6 -34 8 -50 Q22 -34 16 0Z" fill="#d8c08a" stroke="#6b4a28" strokeWidth="3" /><path d="M3 -50 q5 -8 10 0" stroke="#6b4a28" strokeWidth="4" fill="none" /></g>)}</g>
        <path d="M-60 250 L360 250" stroke="#4f3d2a" strokeWidth="10" /></g>
    </Frame>
  );
};
