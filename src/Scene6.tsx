import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L } from './timing';
import { Bedroom, Factory, Phone, Port } from './sets';
import { Ferret, Mouse, Person, Trap } from './chars';
import { BigText, Chip, clamp, easeOut } from './ui';

const K = '#0a0a0a';
const Shelves = ({ label }: { label: string }) => (
  <g>
    <rect width="1080" height="1920" fill="#cfe3ea" />
    <rect x="90" y="520" width="900" height="130" rx="24" fill="#2b1d52" stroke={K} strokeWidth="9" />
    <text x="540" y="610" textAnchor="middle" fontSize="70" fontWeight="900" fill="#fff">{label}</text>
    {[900, 1150, 1400].map((y) => <rect key={y} x="90" y={y} width="900" height="40" fill="#8a5a2e" stroke={K} strokeWidth="8" />)}
    <path d="M110 650 V1650 M970 650 V1650" stroke={K} strokeWidth="18" />
  </g>
);
const Stamp = ({ p }: { p: number }) => (
  <g transform={`translate(540 1150) rotate(-14) scale(${2 - easeOut(p / 0.25)})`} opacity={clamp(p / 0.15)}>
    <rect x="-300" y="-110" width="600" height="220" rx="30" fill="#fff" stroke="#e0342c" strokeWidth="26" />
    <text y="55" textAnchor="middle" fontSize="160" fontWeight="900" fill="#e0342c">YOK</text>
  </g>
);

export const Scene6: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const at = (n: number) => L(`s6_${String(n).padStart(2, '0')}`).start - 0.1;
  let n = 1;
  for (let i = 2; i <= 17; i++) if (t >= at(i)) n = i;
  const p = Math.max(0, t - (n === 1 ? s : at(n)));
  const zoom = 1 + Math.min(p * 0.025, 0.12);
  const shop = ({ 8: 'KEDİ MAMASI', 9: 'KEDİ OYUNCAĞI', 10: 'KEDİ OTELİ', 11: 'KEDİ KUAFÖRÜ', 12: 'VETERİNER: KEDİ' } as Record<number, string>)[n];
  const gear = (x: number, y: number, r: number, dir: number) => (
    <g transform={`translate(${x} ${y}) rotate(${frame * 2 * dir})`}>
      <circle r={r} fill="none" stroke="#ffd21f" strokeWidth="60" strokeDasharray={`${r * 0.4} ${r * 0.385}`} />
      <circle r={r - 25} fill="#ffd21f" stroke={K} strokeWidth="10" />
      <circle r="40" fill="#33363f" />
    </g>
  );

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '50% 65%' }}>
        {n <= 5 && (n === 2 && p > 1.5 ? <Port frame={frame} /> : <Factory frame={frame} />)}
        {n === 1 && [0, 1, 2].map((i) => <Person key={i} x={((i * 400 + frame * 4) % 1350) - 130} y={1700} s={1} frame={frame + i * 9} act="walk" hat="top" shirt="#5a5a66" />)}
        {n === 2 && [0, 1, 2, 3, 4].map((i) => p > i * 0.4 && <text key={i} x={150 + i * 195} y="1700" fontSize="170" textAnchor="middle">📦</text>)}
        {n === 3 && (<g>{gear(390, 780, 180, 1)}{gear(720, 920, 130, -1.4)}</g>)}
        {n === 4 && (<g>{Array.from({ length: 9 }, (_, i) => <Mouse key={i} x={((i * 190 + frame * 11) % 1400) - 160} y={1520 + (i % 4) * 90} s={1.2} frame={frame + i * 4} />)}</g>)}
        {n === 5 && (<g><Trap x={250} y={1650} s={1.5} snap={Math.floor(frame / 20) % 2} />{p > 2 && <text x="560" y="1660" fontSize="230" textAnchor="middle">📦</text>}{p > 4 && <Ferret x={850} y={1680} s={1.2} frame={frame} />}</g>)}
        {(n === 6 || n === 7) && <rect width="1080" height="1920" fill="#141a3a" />}
        {n === 6 && <text x="540" y="960" textAnchor="middle" fontSize="330" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="14">{Math.round(1850 + 176 * easeOut(p / 2))}</text>}
        {n === 7 && (<g fill="none" stroke="#39f0ff" strokeWidth="14">{[120, 230, 340].map((r, i) => <circle key={r} cx="540" cy="960" r={r} strokeDasharray="90 40" transform={`rotate(${frame * (i % 2 ? -3 : 2)} 540 960)`} />)}</g>)}
        {shop && (<g><Shelves label={shop} />{p > 0.7 && <Stamp p={p - 0.7} />}</g>)}
        {n === 13 && (<g><Shelves label="YENİ SEKTÖRLER" />{['🐕', '🐦', '🐠', '🐇'].map((a, i) => p > i * 0.5 && <text key={a} x={300 + (i % 2) * 480} y={1130 + Math.floor(i / 2) * 250} fontSize="200" textAnchor="middle">{a}</text>)}</g>)}
        {n === 14 && (<g><Bedroom frame={frame} time="09.00" />{[250, 480, 700].map((x, i) => <text key={x} x={x} y={1230 - Math.abs(Math.sin(frame / 6 + i * 2)) * 60} fontSize="200" textAnchor="middle">🐕</text>)}<text x="560" y="1700" fontSize="200" textAnchor="middle">🐕</text></g>)}
        {n === 15 && (
          <g>
            <rect width="1080" height="1920" fill="#7cc4ee" />
            <rect y="1450" width="1080" height="470" fill="#79b85a" stroke={K} strokeWidth="9" />
            {[0, 1, 2].map((i) => { const x = ((i * 480 + frame * 5) % 1500) - 250; return (<g key={i}><Person x={x} y={1500 + i * 150} s={0.9} frame={frame + i * 7} act="walk" shirt={['#e0524a', '#3d7be0', '#e8a93a'][i]} /><Ferret x={x + 245} y={1500 + i * 150} s={0.9} frame={frame + i * 3} flip leash /></g>); })}
          </g>
        )}
        {n === 16 && <Phone frame={frame * 0.4} empty={false} />}
        {n === 17 && (<g transform={`translate(${Math.sin(frame * 2.3) * 14} 0)`}><Phone frame={frame * 3} />{frame % 12 < 6 && <rect width="1080" height="1920" fill="#e0342c" opacity="0.3" />}</g>)}
      </svg>
      <BigText t={t} start={at(1) + 0.2} end={at(2)} y={430} lines={[[{ t: 'SANAYİ ' }, { t: 'DEVRİMİ', c: '#ffd21f' }]]} />
      {n === 6 && <Chip txt="SİMÜLASYON YILI" at={at(6)} t={t} x={540} y={600} size={58} />}
      {n === 15 && <Chip txt="YENİ HOBİ: GELİNCİK" at={at(15) + 0.5} t={t} x={540} y={400} size={56} />}
      <BigText t={t} start={at(16)} end={at(17)} y={560} lines={[[{ t: 'VE İNTERNET?', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(17) + 0.3} y={560} lines={[[{ t: 'FELAKET!', c: '#ff4438' }]]} base={220} />
    </AbsoluteFill>
  );
};
