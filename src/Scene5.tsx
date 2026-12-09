import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L } from './timing';
import { Istanbul, Port } from './sets';
import { Cat, Mouse, Person } from './chars';
import { BigText, Chip, easeOut } from './ui';

const K = '#0a0a0a';
const WILD = '#a89068';
const ROOF = 1385;

export const Scene5: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const at = (n: number) => L(`s5_${String(n).padStart(2, '0')}`).start - 0.1;
  let n = 1;
  for (let i = 2; i <= 12; i++) if (t >= at(i)) n = i;
  const p = Math.max(0, t - (n === 1 ? s : at(n)));
  const zoom = n === 11 ? 1 : 1 + Math.min(p * 0.025, 0.12);
  const roofCats = (pose: 'sit' | 'walk') => [180, 540, 900].map((x, i) => (
    <Cat key={x} x={pose === 'walk' ? ((i * 420 + p * 220) % 1400) - 150 : x} y={ROOF} s={0.85} frame={frame + i * 25} pose={pose} color={[WILD, '#5a5f6a', '#c9772f'][i]} glow />
  ));
  const feeder = (x: number, flip?: boolean) => (
    <g>
      <Person x={x} y={1790} s={1.25} frame={frame} act="wave" hat="fez" shirt={flip ? '#49a86a' : '#3d7be0'} flip={flip} />
      <text x={x + (flip ? -170 : 170)} y="1620" fontSize="130" textAnchor="middle">🐟</text>
    </g>
  );

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '50% 65%' }}>
        {n === 7 && p > 3 ? <Port frame={frame} /> : <Istanbul frame={frame} />}
        {n === 1 && [140, 330, 520, 710, 900].map((x, i) => p > 0.5 + i * 0.3 && <g key={x} fill="#d8ff3a" opacity={(frame + i * 17) % 60 < 5 ? 0 : 1}><circle cx={x} cy="1300" r="13" /><circle cx={x + 50} cy="1300" r="13" /></g>)}
        {n === 3 && (<g>{[0, 1, 2].map((i) => <Person key={i} x={230 + i * 310} y={1810} s={1.05} frame={frame + i * 12} hat="fez" shirt={['#7a4a4a', '#3d7be0', '#49a86a'][i]} />)}{[340, 750].map((x, i) => <Cat key={x} x={x} y={1810} s={0.8} frame={frame + i * 30} color="#c9772f" />)}</g>)}
        {(n === 4 || n === 5) && roofCats('sit')}
        {n === 6 && <Cat x={540} y={ROOF} s={1.8} frame={frame} color={WILD} glow />}
        {n === 7 && p <= 1.5 && (<g><Person x={150 + p * 220} y={1800} s={1.2} frame={frame} act="walk" hat="fez" /><Cat x={520 + p * 420} y={1800} s={1.1} frame={frame * 2} pose="jump" color={WILD} /></g>)}
        {n === 7 && p > 1.5 && p <= 3 && roofCats('walk')}
        {n === 7 && p > 3 && (<g><Mouse x={500 + (p - 3) * 260} y={1640} s={1.5} frame={frame} /><Cat x={100 + (p - 3) * 290} y={1640} s={1.4} frame={frame} pose="walk" color={WILD} /></g>)}
        {n === 8 && (<g>{roofCats('sit')}<Person x={540} y={1810} s={1.1} frame={frame} hat="fez" /><path d="M540 1480 L190 1250 M540 1480 L900 1250" stroke="#d8ff3a" strokeWidth="8" strokeDasharray="30 22" strokeDashoffset={frame * 3} /></g>)}
        {n === 9 && (<g>{feeder(200)}{feeder(880, true)}<Cat x={540} y={ROOF} s={1.2} frame={frame} color={WILD} glow /></g>)}
        {(n === 10 || n === 11) && (
          <g>
            <Cat x={400} y={1700} s={2.4} frame={frame} color={WILD} glow />
            {feeder(900, true)}
            {n === 11 && (
              <g transform={`translate(560 680) scale(${easeOut(p / 0.35)})`}>
                <ellipse rx="460" ry="200" fill="#fff" stroke={K} strokeWidth="12" />
                <circle cx="-120" cy="260" r="46" fill="#fff" stroke={K} strokeWidth="10" />
                <circle cx="-150" cy="350" r="26" fill="#fff" stroke={K} strokeWidth="8" />
                <text textAnchor="middle" fontSize="66" fontWeight="900" fill={K}><tspan x="0" y="-25">Bu iki ayaklılar</tspan><tspan x="0" y="65">yine ne istiyor?</tspan></text>
              </g>
            )}
          </g>
        )}
        {n === 12 && (
          <g>
            <Cat x={540} y={ROOF} s={1.1} frame={frame} color={WILD} glow />
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <Person x={150 + i * 260} y={1810 + (i % 2) * 40} s={1} frame={frame + i * 11} act="wave" shirt={['#e0524a', '#e8a93a', '#3d7be0', '#49a86a'][i]} hat={i % 2 ? 'straw' : 'none'} />
                <text x={150 + i * 260} y="1400" fontSize="90" textAnchor="middle">📷</text>
                {(frame + i * 9) % 38 < 3 && <circle cx={150 + i * 260} cy="1370" r="110" fill="#fff" opacity="0.8" />}
              </g>
            ))}
          </g>
        )}
      </svg>
      <BigText t={t} start={at(2)} end={at(3)} y={480} lines={[[{ t: 'İSTANBUL!', c: '#ffd21f' }]]} base={200} />
      <BigText t={t} start={at(5) + 0.1} end={at(6)} y={500} lines={[[{ t: 'HÂLÂ ' }, { t: 'VARLAR', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(6) + 0.2} end={at(7)} y={500} lines={[[{ t: 'AMA EVCİL ' }, { t: 'DEĞİL', c: '#ffd21f' }]]} />
      {n === 7 && <Chip txt={p <= 1.5 ? 'KAÇIYORLAR' : p <= 3 ? 'ÇATILARDA' : 'LİMANDA AVDALAR'} at={at(7)} t={t} x={540} y={420} size={60} />}
      {n === 12 && <Chip txt="TUR: YABANİ KEDİ GÖRMEK" at={at(12) + 1} t={t} x={540} y={420} size={50} />}
    </AbsoluteFill>
  );
};
