import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L } from './timing';
import { Port } from './sets';
import { Ferret, Mouse, Person, Trap } from './chars';
import { BigText, Chip, clamp, easeOut } from './ui';

const K = '#0a0a0a';
const Dog = ({ x, y, frame }: { x: number; y: number; frame: number }) => (
  <text x={x} y={y - Math.abs(Math.sin(frame / 4)) * 25} fontSize="260" textAnchor="middle">🐕</text>
);
const Coins = ({ frame, n = 18 }: { frame: number; n?: number }) => (
  <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={(i * 197) % 1080} cy={(i * 173 + frame * (12 + (i % 4) * 3)) % 1920} r="30" fill="#ffd21f" stroke={K} strokeWidth="7" />)}</g>
);
const Mice = ({ frame, count }: { frame: number; count: number }) => (
  <g>{Array.from({ length: count }, (_, i) => {
    const x = ((i * 211 + frame * (10 + (i % 4) * 2)) % 1400) - 160;
    return <Mouse key={i} x={i % 2 ? 1080 - x : x} y={1500 + (i % 6) * 60} s={1.1} frame={frame + i * 5} flip={i % 2 === 1} />;
  })}</g>
);

export const Scene4: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const at = (n: number) => L(`s4_${String(n).padStart(2, '0')}`).start - 0.1;
  let n = 1;
  for (let i = 2; i <= 14; i++) if (t >= at(i)) n = i;
  const p = Math.max(0, t - (n === 1 ? s : at(n)));
  const zoom = 1 + Math.min(p * 0.025, 0.12);
  const people = [0, 1, 2, 3].map((i) => <Person key={i} x={((i * 330 + frame * 4) % 1350) - 130} y={1560 + (i % 2) * 90} s={1} frame={frame + i * 9} act={i % 2 ? 'carry' : 'walk'} hat="hood" shirt={['#7a4a4a', '#4a6a5a', '#5a5a80', '#8a7a4a'][i]} />);
  const tycoon = (
    <g>
      <rect y="1500" width="1080" height="420" fill="#6a1f2b" stroke={K} strokeWidth="9" />
      <Person x={540} y={1580} s={1.9} frame={frame} act="wave" hat="top" shirt="#2a2a33" />
      <Trap x={200} y={1640} s={1.4} snap={Math.floor(frame / 15) % 2} />
      <Trap x={880} y={1640} s={1.4} snap={Math.floor(frame / 15 + 1) % 2} />
    </g>
  );

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '50% 65%' }}>
        <Port frame={frame} />
        {(n === 1 || n === 2 || n === 4) && people}
        {n === 3 && (<g>{people}{[0, 1, 2, 3, 4].map((i) => { const a = easeOut((p - i * 0.5) / 0.4); return <rect key={i} x={110 + i * 180} y={900 - a * (150 + i * 90)} width="130" height={a * (150 + i * 90)} fill="#ffd21f" stroke={K} strokeWidth="8" />; })}</g>)}
        {n === 5 && <Mice frame={frame} count={26} />}
        {n === 6 && (<g><Mice frame={frame} count={6} /><text x="540" y="900" fontSize="280" textAnchor="middle">🌍</text>{p > 1 && <path d="M360 640 L720 980 M720 640 L360 980" stroke="#e0342c" strokeWidth="40" strokeLinecap="round" />}</g>)}
        {n === 7 && (
          <g>
            {[0, 1, 2, 3].map((i) => <circle key={i} cx={180 + i * 240} cy="900" r="100" fill={i === 3 ? 'none' : '#6fbf5f'} stroke={i === 3 ? '#e0342c' : K} strokeWidth="14" strokeDasharray={i === 3 ? '40 25' : undefined} strokeDashoffset={frame} />)}
            <text x="900" y="945" textAnchor="middle" fontSize="130" fontWeight="900" fill="#fff">?</text>
            <Mice frame={frame} count={8} />
          </g>
        )}
        {n === 8 && (
          <g>
            {[0, 1, 2].map((i) => p > i * 0.4 && <Trap key={i} x={200 + i * 340} y={1760} s={1.2} />)}
            {p > 1.8 && (<g><rect x="90" y="1050" width="400" height="450" fill="#8d9097" stroke={K} strokeWidth="10" /><circle cx="290" cy="1280" r="70" fill="#ffd21f" stroke={K} strokeWidth="12" /></g>)}
            {p > 3.2 && (<g><Dog x={760} y={1500} frame={frame} /><Ferret x={760} y={1660} s={1.3} frame={frame} /></g>)}
          </g>
        )}
        {n === 9 && (<g><Dog x={((p * 260) % 1500) - 200} y={1520} frame={frame} />{[0, 1].map((i) => <Ferret key={i} x={((p * 300 + i * 420) % 1500) - 200} y={1660 + i * 120} s={1.3} frame={frame + i * 6} />)}<Mouse x={((p * 340 + 650) % 1500) - 200} y={1600} s={1.2} frame={frame} /></g>)}
        {n === 10 && (<g><Coins frame={frame} /><Person x={540} y={1640} s={1.7} frame={frame} act="wave" hat="hood" shirt="#8a7a4a" /><Trap x={850} y={1680} s={1.2} /></g>)}
        {n === 11 && (
          <g>
            <g transform={`translate(0 ${(1 - easeOut(p / 1.2)) * 700})`}>
              <path d="M190 1450 V700 H290 V620 H390 V700 H690 V620 H790 V700 H890 V1450 Z" fill="#c9bfa8" stroke={K} strokeWidth="10" />
              <rect x="250" y="800" width="580" height="260" fill="#6a1f2b" stroke={K} strokeWidth="9" />
              <text x="540" y="915" textAnchor="middle" fontSize="80" fontWeight="900" fill="#ffd21f">FARE KAPANI</text>
              <text x="540" y="1015" textAnchor="middle" fontSize="80" fontWeight="900" fill="#ffd21f">İMPARATORLUĞU</text>
            </g>
            <Trap x={540} y={1680} s={2} snap={clamp((p - 3) / 0.15)} />
          </g>
        )}
        {n === 12 && [0, 1, 2].map((i) => <circle key={i} cx={350 + i * 190} cy={900 - Math.abs(Math.sin(frame / 7 - i)) * 90} r="60" fill="#fff" stroke={K} strokeWidth="10" />)}
        {n === 13 && ['📱', '💻', '🚀'].map((a, i) => <text key={a} x={220 + i * 320} y={900 + Math.sin(frame / 9 + i * 2) * 60} fontSize="210" textAnchor="middle">{a}</text>)}
        {n === 14 && (<g><Coins frame={frame} n={30} />{tycoon}</g>)}
      </svg>
      <BigText t={t} start={at(2)} end={at(3)} y={440} lines={[[{ t: 'ORTA ' }, { t: 'ÇAĞ', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(5)} end={at(6)} y={500} lines={[[{ t: 'FARELER!', c: '#ffd21f' }]]} base={220} />
      {n === 9 && <Chip txt="YENİ AVCILAR" at={at(9) + 0.5} t={t} x={540} y={420} size={58} />}
      {n === 13 && <Chip txt="BİZİM DÜNYA" at={at(13)} t={t} x={540} y={420} size={58} />}
      <BigText t={t} start={at(14) + 1.5} y={430} lines={[[{ t: 'DÜNYANIN EN' }], [{ t: 'ZENGİNİ', c: '#ffd21f' }]]} />
    </AbsoluteFill>
  );
};
