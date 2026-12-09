import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L } from './timing';
import { Village, GROUND } from './sets';
import { Cat, Mouse, Person, Trap } from './chars';
import { BigText, Chip, clamp, easeOut } from './ui';

const K = '#0a0a0a';
const Sack = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M-90 0 C-120 -90 -70 -170 -30 -180 L-50 -225 H50 L30 -180 C70 -170 120 -90 90 0 Z" fill="#c9a06a" stroke={K} strokeWidth="8" strokeLinejoin="round" />
);
const Barn = ({ frame, mice = 0 }: { frame: number; mice?: number }) => (
  <g>
    <rect width="1080" height="1920" fill="#3a281b" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${i * 180} 0 V${GROUND}`} stroke="#2a1c12" strokeWidth="14" />)}
    <rect y={GROUND} width="1080" height="470" fill="#5a4028" stroke={K} strokeWidth="8" />
    {[150, 340, 760, 950].map((x) => <Sack key={x} x={x} y={GROUND} s={1.3} />)}
    {[245, 855].map((x) => <Sack key={x} x={x} y={GROUND - 250} s={1.1} />)}
    {Array.from({ length: mice }, (_, i) => {
      const dir = i % 2 ? -1 : 1;
      const x = ((i * 217 + frame * (9 + (i % 4) * 2)) % 1400) - 160;
      return <Mouse key={i} x={dir > 0 ? x : 1080 - x} y={GROUND + 40 + (i % 5) * 55} s={1.2} frame={frame + i * 5} flip={dir < 0} />;
    })}
  </g>
);

export const Scene2: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const at = (n: number) => L(`s2_${String(n).padStart(2, '0')}`).start - 0.1;
  let n = 1;
  for (let i = 2; i <= 15; i++) if (t >= at(i)) n = i;
  const p = Math.max(0, t - (n === 1 ? s : at(n)));
  const zoom = 1 + Math.min(p * 0.025, 0.12);
  const farmers = (act: 'sow' | 'carry') => [0, 1, 2].map((i) => (
    <Person key={i} x={act === 'carry' ? ((i * 340 + frame * 4) % 1300) - 100 : 200 + i * 340} y={GROUND + 90 + (i % 2) * 80} s={1.15} frame={frame + i * 11} act={act} hat="straw" shirt={['#b5653a', '#6f8f4e', '#8a5a8f'][i]} />
  ));
  const seller = (
    <g>
      <Person x={300} y={1500} s={1.5} frame={frame} act="wave" hat="straw" shirt="#b5653a" />
      <rect x="120" y="1330" width="420" height="230" fill="#8a5a2e" stroke={K} strokeWidth="9" />
      <text x="330" y="1470" textAnchor="middle" fontSize="80" fontWeight="900" fill="#ffd21f">KAPANCI</text>
      {[190, 330, 470].map((x) => <Trap key={x} x={x} y={1330} s={0.7} />)}
    </g>
  );

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '50% 65%' }}>
        {[1, 2, 6, 7, 8, 9, 10, 14, 15].includes(n) && <Village frame={frame} />}
        {[3, 4, 11, 12, 13].includes(n) && <Barn frame={frame} mice={n === 3 ? 0 : n === 4 ? 12 : n === 11 ? 18 : 4} />}
        {(n === 1 || n === 2) && farmers(n === 1 ? 'sow' : 'carry')}
        {n === 3 && [[200, 1080], [560, 1250], [840, 960]].map(([x, y], i) => p > 0.4 + i * 0.4 && (
          <g key={x} fill="#ff4438" opacity={(frame + i * 13) % 45 < 4 ? 0 : 1}><circle cx={x} cy={y} r="14" /><circle cx={x + 55} cy={y} r="14" /></g>
        ))}
        {n === 5 && (
          <g>
            <rect width="1080" height="1920" fill="#1b2440" />
            <circle cx="850" cy="380" r="100" fill="#fff3b0" />
            <rect y={GROUND} width="1080" height="470" fill="#2c3a2c" />
            <Mouse x={820 + p * 90} y={1520} s={1.4} frame={frame} />
            <Cat x={120 + p * 100} y={1520} s={1.8} frame={frame} pose="walk" color="#a89068" glow />
          </g>
        )}
        {n === 6 && (<g><Person x={280} y={1600} s={1.4} frame={frame} act="wave" hat="straw" shirt="#b5653a" /><Cat x={780 - Math.min(p, 4) * 40} y={1600} s={1.5} frame={frame} pose={p < 4 ? 'walk' : 'sit'} color="#a89068" flip /></g>)}
        {n === 7 && (
          <g opacity={frame % 8 < 5 ? 1 : 0.5}>
            {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={Math.sin(frame * (i + 1)) * 80} y={(i * 331 + frame * 40) % 1920} width="1080" height={14 + i * 6} fill={i % 2 ? '#39f0ff' : '#ff3d9a'} opacity="0.6" />)}
          </g>
        )}
        {n === 8 && (<g><path d={`M540 900 V1920`} stroke="#e0342c" strokeWidth="22" strokeDasharray="60 40" strokeDashoffset={-frame * 3} /><Cat x={850} y={1600} s={1.5} frame={frame} pose="sit" color="#a89068" flip /></g>)}
        {n === 9 && (<g><Person x={300} y={1600} s={1.4} frame={frame} hat="straw" shirt="#b5653a" /><Cat x={780} y={1600} s={1.5} frame={frame} color="#a89068" flip /><text x="540" y="1100" textAnchor="middle" fontSize={260 * easeOut(p / 0.4)} fontWeight="900" fill="#e0342c" stroke={K} strokeWidth="10">✕</text></g>)}
        {n === 10 && <Cat x={450 + p * 220} y={1560 - p * 30} s={Math.max(0.6, 1.8 - p * 0.35)} frame={frame} pose="walk" color="#a89068" />}
        {n === 11 && <Person x={540 + Math.sin(frame / 12) * 240} y={1620} s={1.6} frame={frame} act="angry" hat="straw" shirt="#b5653a" flip={Math.cos(frame / 12) < 0} />}
        {n === 12 && (<g><Person x={230} y={1640} s={1.4} frame={frame} act="sow" hat="straw" shirt="#b5653a" />{[520, 720, 920].map((x, i) => p > i * 0.6 && <Trap key={x} x={x} y={1640} s={1.1} />)}</g>)}
        {n === 13 && (<g><Trap x={640} y={1640} s={2.4} snap={clamp((p - 1.4) / 0.12)} /><Mouse x={Math.min(520, -100 + p * 450) + Math.max(0, p - 1.4) * 600} y={1640} s={1.6} frame={frame} cheese={p > 1.4} /></g>)}
        {n === 14 && seller}
        {n === 15 && (<g>{seller}{[0, 1, 2].map((i) => <Person key={i} x={Math.max(660 + i * 170, 1300 + i * 300 - p * 260)} y={1580} s={1} frame={frame + i * 7} act={p < 3 ? 'walk' : 'idle'} flip shirt={['#3d7be0', '#e0524a', '#49a86a'][i]} />)}{Array.from({ length: 14 }, (_, i) => <circle key={i} cx={100 + ((i * 83) % 460)} cy={((i * 140 + frame * 14) % 750) + 550} r="26" fill="#ffd21f" stroke={K} strokeWidth="6" />)}</g>)}
      </svg>
      {n === 1 && <Chip txt="TARIM BAŞLIYOR" at={s + 0.4} t={t} x={540} y={380} size={56} />}
      <BigText t={t} start={at(4)} end={at(5)} y={500} lines={[[{ t: 'FARELER!', c: '#ffd21f' }]]} base={220} />
      <BigText t={t} start={at(7) + 0.3} end={at(8)} y={560} lines={[[{ t: 'SİMÜLASYON' }], [{ t: 'DEĞİŞTİ', c: '#ffd21f' }]]} />
      {n === 12 && <Chip txt="İLK SONUÇ: GÜVENLİK" at={at(12) + 0.3} t={t} x={540} y={420} size={56} />}
      <BigText t={t} start={at(13) + 0.5} end={at(14)} y={500} lines={[[{ t: 'FARE KAPANI' }], [{ t: 'SANAYİSİ', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(15) + 1} y={480} lines={[[{ t: 'İLK BÜYÜK' }], [{ t: 'GİRİŞİMCİ?', c: '#ffd21f' }]]} />
    </AbsoluteFill>
  );
};
