import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L } from './timing';
import { Globe } from './Globe';
import { Bedroom, Village, Phone, GROUND } from './sets';
import { Cat, Person } from './chars';
import { BigText, Chip, clamp, ease, easeOut } from './ui';

const K = '#0a0a0a';
const Stage: React.FC<{ children: React.ReactNode; zoom?: number }> = ({ children, zoom = 1 }) => (
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '50% 62%' }}>{children}</svg>
);
const City = ({ frame, night }: { frame: number; night?: boolean }) => (
  <g>
    <rect width="1080" height="1920" fill={night ? '#141a3a' : '#7cc4ee'} />
    {[0, 1, 2, 3, 4, 5].map((i) => { const h = 450 + ((i * 337) % 500); return (
      <g key={i}>
        <rect x={i * 182} y={GROUND - h} width="170" height={h} fill={['#46557a', '#5d6f96', '#394566'][i % 3]} stroke={K} strokeWidth="7" />
        {Array.from({ length: 12 }, (_, j) => <rect key={j} x={i * 182 + 28 + (j % 2) * 70} y={GROUND - h + 35 + Math.floor(j / 2) * 68} width="42" height="38" fill={(i + j + Math.floor(frame / 20)) % 4 ? '#ffd86b' : '#27304c'} />)}
      </g>); })}
    <rect y={GROUND} width="1080" height="470" fill="#33363f" />
  </g>
);

export const Scene1: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const at = (n: number) => L(`s1_${String(n).padStart(2, '0')}`).start - 0.1;
  let n = 0;
  for (let i = 1; i <= 12; i++) if (t >= at(i)) n = i;
  const from = n ? at(n) : s;
  const p = t - from;
  const zoom = 1 + Math.min(p * 0.025, 0.12);
  const walkers = (night?: boolean) => (
    <Stage zoom={zoom}>
      <City frame={frame} night={night} />
      {[0, 1, 2, 3].map((i) => <Person key={i} x={((i * 330 + frame * (3 + i)) % 1350) - 130} y={GROUND + 40 + (i % 2) * 60} s={0.8} frame={frame + i * 9} act="walk" shirt={['#e0524a', '#3d7be0', '#49a86a', '#e8a93a'][i]} />)}
    </Stage>
  );
  const crossed = (label: string, i: number) => {
    const a = easeOut((p - i * 0.9) / 0.35);
    if (a <= 0) return null;
    return (
      <g key={label} transform={`translate(540 ${480 + i * 330}) scale(${a})`}>
        <rect x="-400" y="-120" width="800" height="240" rx="40" fill="#fff" stroke={K} strokeWidth="10" />
        <text textAnchor="middle" y="28" fontSize="76" fontWeight="900" fill={K}>{label}</text>
        <path d="M-350 90 L350 -90" stroke="#e0342c" strokeWidth="34" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - clamp((p - i * 0.9 - 0.35) / 0.3)} />
      </g>
    );
  };

  return (
    <AbsoluteFill style={{ background: '#05070f' }}>
      {n <= 2 && <Globe lon={-30 + (t - s) * 7} lat={22} scale={330 + (t - s) * 30} cy={880} frame={frame} />}
      {n === 3 && (p < 2 ? walkers() : (
        <Stage>
          <City frame={frame} night />
          <g transform={`translate(540 ${1250 - ease((p - 2) / 2.5) * 1150})`}>
            <path d={`M-40 150 L0 ${260 + Math.sin(frame) * 40} L40 150 Z`} fill="#ff9a2e" />
            <path d="M-60 150 V-60 Q0 -220 60 -60 V150 Z" fill="#fff" stroke={K} strokeWidth="9" />
            <circle cy="-40" r="28" fill="#5cc8f0" stroke={K} strokeWidth="8" />
          </g>
        </Stage>
      ))}
      {n === 4 && (
        <Stage zoom={zoom}>
          <City frame={frame} night />
          <g transform="translate(540 1250)" opacity={0.5 + 0.4 * Math.sin(frame / 5)}>
            <path d="M-170 180 C-200 -60 -90 -120 -90 -170 L-120 -360 L-30 -280 H50 L140 -360 L110 -170 C110 -120 210 -60 180 180 Z" fill="none" stroke="#fff" strokeWidth="14" strokeDasharray="34 26" />
            <text y="40" textAnchor="middle" fontSize="220" fontWeight="900" fill="#ffd21f">?</text>
          </g>
        </Stage>
      )}
      {n === 5 && walkers()}
      {n === 6 && <Stage><rect width="1080" height="1920" fill="#2b1d52" />{['KEDİ MAMASI', 'KEDİ VİDEOSU', 'KEDİ KAFE'].map(crossed)}</Stage>}
      {n === 7 && <Stage zoom={1 + p * 0.25}><Bedroom frame={frame} time="04.16" /></Stage>}
      {n === 8 && (
        <Stage zoom={zoom}>
          <Bedroom frame={frame} />
          <g opacity={0.35 + 0.2 * Math.sin(frame / 4)}><Cat x={600} y={1215} s={1.1} frame={frame} pose="loaf" color="#cfe6ff" /></g>
        </Stage>
      )}
      {(n === 9 || n === 11) && (
        <Stage zoom={zoom}>
          <Village frame={frame} />
          <Cat x={-150 + p * 190} y={1650} s={1.7} frame={frame} pose="walk" />
        </Stage>
      )}
      {n === 10 && (p < 1 ? <Stage><Phone frame={frame} /></Stage> : walkers(true))}
      {n === 12 && <Globe lon={36 + p * 3} lat={34} scale={500 + ease(p / 3) * 500} cy={880} frame={frame} hilal={ease((p - 0.5) / 1.2)} />}

      <BigText t={t} start={s + 0.3} end={at(2)} y={380} lines={[[{ t: '2026', c: '#ffd21f' }]]} base={260} />
      {n === 2 && <Chip txt="NÜFUS: MİLYARLARCA" at={at(2)} t={t} x={540} y={380} size={54} />}
      <BigText t={t} start={at(5) + 0.4} end={at(6)} y={420} lines={[[{ t: 'KEDİ BESLEYEN' }], [{ t: 'YOK!', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(8) + 1} end={at(9)} y={520} lines={[[{ t: '04.17', c: '#ff4438' }]]} base={250} />
      <BigText t={t} start={at(9) + 0.2} end={at(10)} y={560} lines={[[{ t: 'YA KEDİLER' }], [{ t: 'HİÇ EVCİL-' }], [{ t: 'LEŞTİRİLMESEYDİ?', c: '#ffd21f' }]]} />
      {n === 11 && <Chip txt="▶ SİMÜLASYON 002" at={at(11) + 0.3} t={t} x={540} y={420} size={62} />}
      <BigText t={t} start={at(12) + 0.3} y={380} lines={[[{ t: '10.000 YIL' }], [{ t: 'ÖNCE', c: '#ffd21f' }]]} />
    </AbsoluteFill>
  );
};
