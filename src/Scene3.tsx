import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L, cardAt } from './timing';
import { Village } from './sets';
import { Person, Zzz } from './chars';
import { BigText, Chip, OutputCard, Bubble, clamp, ease, easeOut } from './ui';
import { cam, shake, Dust, Tower, Rooster, Stamp, Confetti } from './fx';
import CARDS from './ciktilar.json';

const K = '#0a0a0a';
const SH = ['#b5653a', '#3d7be0', '#49a86a', '#e8a93a', '#8a5a8f'];
const Stall = ({ x, y, open = 1, c = '#e0524a' }: { x: number; y: number; open?: number; c?: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-110 0 V-210 M110 0 V-210" stroke={K} strokeWidth="14" strokeLinecap="round" />
    <rect x="-120" y="-70" width="240" height="40" fill="#a8703e" stroke={K} strokeWidth="7" />
    {[0, 1, 2].map((i) => <circle key={i} cx={-60 + i * 60} cy="-90" r="20" fill={['#e0342c', '#ffd21f', '#49a86a'][i]} stroke={K} strokeWidth="5" />)}
    <g transform={`translate(0 -210) scale(1 ${0.15 + 0.85 * open})`}>
      <path d="M-140 0 H140 L120 -70 H-120 Z" fill={c} stroke={K} strokeWidth="7" strokeLinejoin="round" />
      {[-80, -26, 28, 82].map((dx) => <path key={dx} d={`M${dx} 0 L${dx * 0.86} -70`} stroke="#fff" strokeWidth="14" />)}
    </g>
  </g>
);

export const Scene3: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const at = (n: number) => L(`s3_${String(n).padStart(2, '0')}`).start - 0.1;
  let n = 1;
  for (let i = 2; i <= 10; i++) if (t >= at(i)) n = i;
  const p = Math.max(0, t - (n === 1 ? s : at(n)));
  const randRing = Math.abs(Math.sin(t * 2.3)) > 0.86 ? 1 : 0;           // keşiş canı isteyince çalar
  const ring = n === 1 ? 0.25 : n === 2 ? 1 : n === 5 ? randRing : 0;
  const sh = shake(t, at(2) + 0.1, 10, 1.2);
  const crowOpen = p < 2.4 ? easeOut(p / 0.4) : 1 - easeOut((p - 2.4) / 0.4);
  const stalls = [200, 540, 880];

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={cam(p, frame, { push: 0.025, max: 0.13, extra: `translate(${sh.x}px, ${sh.y}px)` })}>
        <Village frame={frame} />
        <Tower x={540} y={1470} s={0.98} frame={frame} ring={ring} clock={n <= 3} ghost={n >= 4 ? clamp(p / 0.6) : 0} />
        {n <= 3 && [0, 1, 2].map((i) => <Person key={i} x={((i * 400 + frame * (1.5 + i * 0.4)) % 1400) - 150} y={1700 + (i % 2) * 40} s={1} frame={frame + i * 8} act="walk" hat="hood" shirt="#6b4f35" />)}
        {n === 2 && [0, 1, 2].map((i) => { const k = (frame * 0.04 + i / 3) % 1; return <path key={i} d={`M${700 + i * 70} ${700 - i * 30} q50 -60 0 -120`} fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" opacity={1 - k} transform={`translate(${k * 60} 0)`} />; })}
        {n === 3 && stalls.map((x, i) => <g key={x}><Stall x={x} y={1560} open={easeOut((p - i * 0.5) / 0.5)} c={['#e0524a', '#3d7be0', '#49a86a'][i]} />{p > i * 0.5 + 0.6 && <Person x={x} y={1700} s={0.95} frame={frame + i * 5} act="tray" shirt={SH[i]} />}</g>)}
        {n === 5 && (
          <g>
            <Person x={300} y={1720} s={1.5} frame={frame} act="sleep" hat="hood" shirt="#6b4f35" />
            <Zzz x={340} y={1380} frame={frame} s={1.2} />
            <path d={`M420 1480 Q470 1560 ${540 + Math.sin(frame / 3) * randRing * 14} 1170`} fill="none" stroke="#e6c27a" strokeWidth="10" strokeDasharray="14 10" />
          </g>
        )}
        {(n === 4 || n === 6) && stalls.map((x, i) => (
          <g key={x}>
            <Stall x={x} y={1560} open={n === 6 ? 0.4 : 0.15} c="#8a8f98" />
            {n === 6 && <Person x={x} y={1720} s={0.95} frame={frame + i * 12} act="idle" shirt={SH[i]} />}
            {n === 6 && <text x={x} y={1330 - Math.abs(Math.sin(frame / 8 + i)) * 24} textAnchor="middle" fontSize="140" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="6">?</text>}
          </g>
        ))}
        {n === 6 && p > 2.4 && <Stamp p={p - 2.4} txt="BİR ARA" y={900} col="#e0342c" />}
        {n === 7 && (
          <g>
            <path d="M540 200 L200 1760 H880 Z" fill="#fff3b0" opacity={0.18} />
            <Rooster x={-200 + ease(p / 1.2) * 740} y={1720} s={1.5} frame={frame} />
          </g>
        )}
        {n >= 8 && n <= 10 && (
          <g>
            {n === 8 && stalls.map((x, i) => <g key={x}><Stall x={x} y={1500} open={crowOpen} c={['#e0524a', '#3d7be0', '#49a86a'][i]} />{crowOpen > 0.6 && <Person x={x} y={1640} s={0.9} frame={frame + i * 5} act="tray" shirt={SH[i]} />}</g>)}
            {n >= 9 && (
              <g>
                <path d="M540 200 L160 1760 H920 Z" fill="#fff3b0" opacity={0.2 + 0.05 * Math.sin(frame / 5)} />
                <rect x="360" y="1600" width="360" height="130" fill="#c9a06a" stroke={K} strokeWidth="8" />
                <rect x="400" y="1480" width="280" height="120" fill="#a8703e" stroke={K} strokeWidth="8" />
              </g>
            )}
            <Rooster x={540} y={n === 8 ? 1760 : 1480} s={n === 8 ? 1.4 : 1.25} frame={frame} crow={n === 8 ? p < 2.4 : n === 9 || (n === 10 && p % 3 < 1.4)} />
            {n >= 9 && <path transform="translate(600 1180)" d="M-50 0 L-60 -60 L-28 -34 L0 -76 L28 -34 L60 -60 L50 0 Z" fill="#ffd21f" stroke={K} strokeWidth="7" strokeLinejoin="round" />}
            {n === 10 && (
              <g>
                <Person x={170} y={1740} s={1.3} frame={frame} act="angry" hat="fez" shirt="#3d7be0" mustache />
                <Bubble x={420} y={820} lines={['SAATİN', 'YANLIŞ!']} p={p - 0.4} crossed={p > 1.6} w={620} fs={72} />
              </g>
            )}
            {n === 9 && <Confetti frame={frame} n={36} />}
          </g>
        )}
        <Dust frame={frame} n={10} col="#fff" op={0.3} />
      </svg>
      {n === 1 && <Chip txt="GERÇEK TARİH · AVRUPA" at={s + 0.4} t={t} x={540} y={300} size={52} />}
      <BigText t={t} start={at(2) + 0.2} end={at(3)} y={420} lines={[[{ t: 'İBADET' }], [{ t: 'VAKİTLERİ', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(4) + 0.3} end={at(5)} y={470} lines={[[{ t: 'KULE VAR' }], [{ t: 'ÇAN VAR' }], [{ t: 'SAAT YOK', c: '#ffd21f' }]]} base={120} />
      {n === 5 && <Chip txt="ÇAN: CANI İSTEYİNCE" at={at(5) + 0.5} t={t} x={540} y={400} size={56} />}
      <BigText t={t} start={at(7) + 0.4} end={at(8)} y={500} lines={[[{ t: 'HOROZ', c: '#ffd21f' }]]} base={210} />
      <BigText t={t} start={at(9) + 0.4} end={at(10)} y={430} lines={[[{ t: 'ZAMAN' }], [{ t: 'OTORİTESİ', c: '#ffd21f' }]]} />
      <OutputCard t={t} at={cardAt('s3')} rows={(CARDS as any).s3} />
    </AbsoluteFill>
  );
};
