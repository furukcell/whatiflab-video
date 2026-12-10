import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L, cardAt } from './timing';
import { Village, CityDay, Factory, GROUND } from './sets';
import { Person } from './chars';
import { BigText, Chip, OutputCard, Bubble, clamp, ease, easeOut } from './ui';
import { cam, shake, Dust, Sun, Train, ClockFace, Ghost, Stamp } from './fx';
import CARDS from './ciktilar.json';

const K = '#0a0a0a';
const SH = ['#e0524a', '#3d7be0', '#49a86a', '#e8a93a', '#8a5a8f'];

export const Scene5: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const at = (n: number) => L(`s5_${String(n).padStart(2, '0')}`).start - 0.1;
  let n = 1;
  for (let i = 2; i <= 10; i++) if (t >= at(i)) n = i;
  const p = Math.max(0, t - (n === 1 ? s : at(n)));
  const sh = shake(t, at(10) + 0.5, 12, 0.6);
  const trainX = n === 1 ? -500 + p * 340 : n === 8 ? 420 + Math.sin(p * 1.1) * 260 : 540;
  const sync = clamp((p - 0.4) / 1.2);                               // n4: iki saat eşitlenir
  const angA = frame * 1.2, angB = n === 4 ? angA * (1 - sync) + (angA) * sync + 140 * (1 - sync) : angA + 140;
  const workers = (act: 'idle' | 'carry' | 'angry') => [0, 1, 2, 3].map((i) => <Person key={i} x={150 + i * 260} y={1700 + (i % 2) * 40} s={1.05} frame={frame + i * 9} act={act} shirt={SH[i]} flip={i % 2 === 1} />);

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={cam(p, frame, { push: 0.025, max: 0.13, extra: `translate(${sh.x}px, ${sh.y}px)` })}>
        {n === 1 && (
          <g>
            <Village frame={frame} />
            <path d="M-20 1560 H1100" stroke={K} strokeWidth="14" /><path d="M-20 1590 H1100" stroke="#8a8f98" strokeWidth="10" />
            {Array.from({ length: 28 }, (_, i) => <rect key={i} x={i * 44 - ((frame * 3) % 44)} y="1566" width="16" height="40" fill="#5a3d28" stroke={K} strokeWidth="3" />)}
            <Train x={trainX} y={1560} s={1.5} frame={frame} speed={1.3} />
          </g>
        )}
        {n >= 2 && n <= 5 && (
          <g>
            <CityDay frame={frame} />
            <Sun x={270} y={n === 2 ? 330 : 360} r={80} frame={frame} />
            {n >= 3 && <Sun x={810} y={n === 3 ? 800 : 800} r={80} frame={frame} col="#ffb066" />}
            {n <= 4 && <g><ClockFace x={270} y={1000} r={140} frame={frame} spin={1} /><g transform={`translate(810 1000)`}><ClockFace x={0} y={0} r={140} frame={n === 4 ? frame : frame + 100} spin={1} /></g></g>}
            {n === 4 && sync > 0.9 && <g transform={`translate(540 1300) scale(${easeOut((p - 1.6) / 0.4)})`}><circle r="90" fill="#2fa84a" stroke={K} strokeWidth="9" /><path d="M-42 4 L-12 36 L46 -34" fill="none" stroke="#fff" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" /></g>}
            {n === 5 && <g><Ghost x={270} y={1000} r={140} frame={frame} p={p / 0.5} /><Ghost x={810} y={1000} r={140} frame={frame} p={(p - 0.4) / 0.5} /></g>}
            <Train x={-300 + ((frame * 4) % 1700)} y={1700} s={0.9} frame={frame} speed={1.1} />
          </g>
        )}
        {(n === 6 || n === 7) && (
          <g>
            <Village frame={frame} />
            <rect x="60" y="1200" width="960" height="40" fill="#a8703e" stroke={K} strokeWidth="8" />
            <path d="M-20 1560 H1100" stroke={K} strokeWidth="14" />
            {[0, 1, 2, 3].map((i) => <g key={i}><Person x={140 + i * 220} y={1700} s={1.05} frame={frame + i * 11} act="idle" shirt={SH[i]} /><text x={140 + i * 220} y={1330 - Math.abs(Math.sin(frame / 8 + i)) * 20} textAnchor="middle" fontSize="120" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="6" opacity={n === 6 ? 1 : 0.3}>?</text></g>)}
            {n === 6 && <Bubble x={540} y={640} lines={['TREN NE ZAMAN', 'GELİR?']} p={p} w={800} fs={66} />}
            {n === 7 && <g><Person x={880} y={1620} s={1.25} frame={frame} act="wave" hat="top" shirt="#1d3a6e" tie /><Bubble x={640} y={700} lines={['GELİNCE.']} p={p} w={560} fs={100} /></g>}
          </g>
        )}
        {n === 8 && (
          <g>
            <Village frame={frame} />
            <path d="M-20 1560 H1100" stroke={K} strokeWidth="14" />
            <Train x={trainX} y={1560} s={1.5} frame={frame} speed={Math.max(0, Math.cos(p * 1.1)) * 1.4} />
            <Person x={trainX - 190} y={1480} s={0.7} frame={frame} act="wave" hat="top" shirt="#1d3a6e" />
            <Bubble x={540} y={620} lines={['YOLA ÇIKARSAK', 'ÇIKARIZ.']} p={p - 0.2} w={840} fs={70} />
          </g>
        )}
        {n >= 9 && (
          <g>
            <Factory frame={frame} />
            {n === 9 && <g><Person x={540} y={1640} s={1.5} frame={frame} act="angry" hat="top" shirt="#1d3a6e" tie mustache />{[0, 1].map((i) => <Person key={i} x={150 + i * 770} y={1740} s={1.05} frame={frame + i * 9} act="carry" shirt={SH[i + 1]} flip={i === 1} />)}
              <Bubble x={300} y={800} lines={['BİTTİ!']} p={p - 0.5} w={420} fs={100} crossed={p > 2.2} /><Bubble x={800} y={1020} lines={['BİTTİ!']} p={p - 1.6} w={420} fs={100} crossed={p > 3.4} /></g>}
            {n === 10 && (
              <g>
                {[0, 1, 2, 3].map((i) => <Person key={i} x={((i * 260 + frame * 2.6) % 1500) - 150} y={1720 + (i % 2) * 40} s={1.05} frame={frame + i * 9} act="walk" shirt={SH[i]} />)}
                <g transform={`translate(540 ${1020 + Math.sin(frame / 10) * 10}) rotate(${Math.sin(frame / 14) * 3})`}><path d="M-12 0 V560" stroke={K} strokeWidth="14" /><rect x="-380" y="-130" width="760" height="260" rx="20" fill="#fff" stroke={K} strokeWidth="10" /><text y="52" textAnchor="middle" fontSize="170" fontWeight="900" fill="#e0342c">BİTTİ</text></g>
              </g>
            )}
          </g>
        )}
        <Dust frame={frame} n={8} col="#fff" op={0.25} />
      </svg>
      {n === 1 && <Chip txt="19. YÜZYIL" at={s + 0.4} t={t} x={540} y={330} size={64} />}
      {n === 2 && <Chip txt="HER ŞEHRİN KENDİ SAATİ" at={at(2) + 0.4} t={t} x={540} y={400} size={50} />}
      {n === 3 && <BigText t={t} start={at(3) + 0.2} end={at(4)} y={470} lines={[[{ t: 'BİRİNDE ÖĞLE' }], [{ t: 'ÖTEKİNDE DEĞİL', c: '#ffd21f' }]]} base={100} />}
      {n === 4 && <Chip txt="ORTAK SAAT" at={at(4) + 0.3} t={t} x={540} y={420} size={64} col="#7be08a" />}
      <BigText t={t} start={at(5) + 0.2} end={at(6)} y={470} lines={[[{ t: 'ORTAK SAAT' }], [{ t: 'YOK', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(10) + 0.3} y={430} lines={[[{ t: 'İLK SENDİKA' }], [{ t: 'TEK KELİME', c: '#ffd21f' }]]} />
      <OutputCard t={t} at={cardAt('s5')} rows={(CARDS as any).s5} />
    </AbsoluteFill>
  );
};
