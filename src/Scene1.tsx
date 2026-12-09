import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L } from './timing';
import { Globe } from './Globe';
import { Bedroom, CityDay, Office, GROUND } from './sets';
import { Cup, Person, Zzz } from './chars';
import { BigText, Chip, clamp, ease, easeOut } from './ui';

const K = '#0a0a0a';
const Stage: React.FC<{ children: React.ReactNode; zoom?: number }> = ({ children, zoom = 1 }) => (
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '50% 62%' }}>{children}</svg>
);
const SHIRTS = ['#e0524a', '#3d7be0', '#49a86a', '#e8a93a', '#8a5a8f'];

export const Scene1: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const at = (n: number) => L(`s1_${String(n).padStart(2, '0')}`).start - 0.1;
  let n = 0;
  for (let i = 1; i <= 10; i++) if (t >= at(i)) n = i;
  n = Math.max(n, 1);
  const p = Math.max(0, t - (n === 1 ? s : at(n)));
  const zoom = 1 + Math.min(p * 0.025, 0.12);
  const sleepy = (k: number) => [0, 1, 2, 3].map((i) => (
    <g key={i}>
      <Person x={((i * 330 + frame * 1.6) % 1350) - 130} y={GROUND + 40 + (i % 2) * 70} s={0.85} frame={Math.floor(frame / 2) + i * 9} act="walk" shirt={SHIRTS[(i + k) % 5]} />
      <Zzz x={((i * 330 + frame * 1.6) % 1350) - 100} y={GROUND - 330 + (i % 2) * 70} frame={frame + i * 17} s={0.7} />
    </g>
  ));
  const crossed = (label: string, i: number) => {
    const a = easeOut((p - i * 0.8) / 0.35);
    if (a <= 0) return null;
    return (
      <g key={label} transform={`translate(540 ${540 + i * 330}) scale(${a})`}>
        <rect x="-410" y="-120" width="820" height="240" rx="40" fill="#fff" stroke={K} strokeWidth="10" />
        <text textAnchor="middle" y="28" fontSize="76" fontWeight="900" fill={K}>{label}</text>
        <path d="M-360 90 L360 -90" stroke="#e0342c" strokeWidth="34" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - clamp((p - i * 0.8 - 0.35) / 0.3)} />
      </g>
    );
  };
  const globe = (lon: number, lat: number, sc: number, extra: object = {}) => <Globe lon={lon} lat={lat} scale={sc} cy={880} frame={frame} {...extra} />;
  const office = (asleep: boolean) => (
    <Stage zoom={zoom}>
      <Office frame={frame} />
      {[190, 730].map((x, i) => (
        <g key={x}>
          <Person x={x + 170} y={1470} s={1.05} frame={frame + i * 20} act={asleep ? 'sleep' : 'idle'} shirt={SHIRTS[i + 1]} />
          {asleep && <Zzz x={x + 210} y={1140} frame={frame + i * 25} />}
        </g>
      ))}
    </Stage>
  );

  return (
    <AbsoluteFill style={{ background: '#05070f' }}>
      {n === 1 && <Stage zoom={zoom}><Bedroom frame={frame} time="08.45" day /><Zzz x={440} y={1140} frame={frame} s={1.2} /></Stage>}
      {n === 2 && <Stage zoom={zoom}><CityDay frame={frame} />{sleepy(0)}</Stage>}
      {n === 3 && (
        <Stage zoom={zoom}>
          <CityDay frame={frame} />
          <Person x={420} y={1700} s={1.9} frame={frame} act="idle" shirt="#3d7be0" />
          <g opacity={0.4 + 0.25 * Math.sin(frame / 5)}><Cup x={760} y={1500} s={1.1} frame={frame} steam={false} /><path d="M640 1380 L880 1560 M880 1380 L640 1560" stroke="#e0342c" strokeWidth="26" strokeLinecap="round" /></g>
        </Stage>
      )}
      {n === 4 && <Stage><rect width="1080" height="1920" fill="#2b1d52" />{['KAHVE', 'KAHVEHANE', 'KAHVE KOKUSU'].map(crossed)}</Stage>}
      {n === 5 && office(false)}
      {n === 6 && office(true)}
      {n === 7 && (
        <Stage>
          <rect width="1080" height="1920" fill="#14102c" />
          <g transform={`translate(540 1150) scale(${1.4 + Math.sin(frame / 12) * 0.04})`} opacity="0.55"><Cup x={0} y={0} frame={frame} steam={false} /></g>
          <text x="540" y={900 + Math.sin(frame / 9) * 22} textAnchor="middle" fontSize="560" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="16">?</text>
        </Stage>
      )}
      {n === 8 && globe(-20 + p * 6, 20, 520 - ease(p / 2) * 140)}
      {n === 9 && (
        <>
          {globe(-10 + p * 40, 20, 380)}
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
            {[0, 1, 2].map((i) => { const k = ((p * 0.9 + i / 3) % 1); return <circle key={i} cx="540" cy="880" r={200 + k * 520} fill="none" stroke="#39f0a0" strokeWidth="8" opacity={1 - k} />; })}
          </svg>
        </>
      )}
      {n === 10 && globe(25 + ease(p / 2.5) * 12, 8, 380 + ease(p / 3) * 700, { pin: { lon: 38.7, lat: 9.0 } })}

      <BigText t={t} start={s + 0.3} end={at(2)} y={400} lines={[[{ t: 'PAZARTESİ', c: '#ffd21f' }], [{ t: '08.45', c: '#ff4438' }]]} base={190} />
      {n === 2 && <Chip txt="NÜFUS: MİLYARLARCA" at={at(2) + 0.2} t={t} x={540} y={300} size={54} />}
      <BigText t={t} start={at(3) + 0.4} end={at(4)} y={420} lines={[[{ t: 'ELDE FİNCAN' }], [{ t: 'YOK!', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(6) + 0.3} end={at(7)} y={360} lines={[[{ t: 'KİMSE UYANIK' }], [{ t: 'DEĞİL', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(7) + 0.2} end={at(8)} y={1420} lines={[[{ t: 'YA KAHVE HİÇ' }], [{ t: 'KEŞFEDİLMESEYDİ?', c: '#ffd21f' }]]} />
      {n === 9 && <Chip txt="▶ SİMÜLASYON 003" at={at(9) + 0.3} t={t} x={540} y={420} size={62} />}
      <BigText t={t} start={at(10) + 0.3} y={400} lines={[[{ t: 'ETİYOPYA' }], [{ t: '~1200 YIL ÖNCE', c: '#ffd21f' }]]} base={130} />
    </AbsoluteFill>
  );
};
