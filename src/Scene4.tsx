import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L, cardAt } from './timing';
import { Istanbul, Kahvehane } from './sets';
import { Cup, Person, Tray } from './chars';
import { BigText, Chip, OutputCard, clamp, easeOut } from './ui';
import CARDS from './ciktilar.json';

const K = '#0a0a0a';
const SH = ['#7a4a4a', '#3d7be0', '#49a86a', '#e8a93a'];
const Chess = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>{Array.from({ length: 16 }, (_, i) => <rect key={i} x={(i % 4) * 70} y={Math.floor(i / 4) * 70} width="70" height="70" fill={(i + Math.floor(i / 4)) % 2 ? '#3a2518' : '#f0d890'} stroke={K} strokeWidth="4" />)}<circle cx="105" cy="105" r="22" fill="#fff" stroke={K} strokeWidth="5" /><circle cx="175" cy="35" r="22" fill="#222" stroke={K} strokeWidth="5" /></g>
);
const Stamp = ({ p, txt = 'YOK' }: { p: number; txt?: string }) => (
  <g transform={`translate(540 820) rotate(-12) scale(${2 - easeOut(p / 0.25)})`} opacity={clamp(p / 0.15)}>
    <rect x="-330" y="-120" width="660" height="240" rx="30" fill="#fff" stroke="#e0342c" strokeWidth="26" />
    <text y="58" textAnchor="middle" fontSize="150" fontWeight="900" fill="#e0342c">{txt}</text>
  </g>
);

export const Scene4: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const at = (n: number) => L(`s4_${String(n).padStart(2, '0')}`).start - 0.1;
  let n = 1;
  for (let i = 2; i <= 11; i++) if (t >= at(i)) n = i;
  const p = Math.max(0, t - (n === 1 ? s : at(n)));
  const zoom = 1 + Math.min(p * 0.025, 0.12);
  const crossed = (label: string, i: number) => {
    const a = easeOut((p - i * 0.6) / 0.35);
    if (a <= 0) return null;
    return (
      <g key={label} transform={`translate(540 ${700 + i * 300}) scale(${a})`}>
        <rect x="-330" y="-110" width="660" height="220" rx="40" fill="#fff" stroke={K} strokeWidth="10" />
        <text textAnchor="middle" y="26" fontSize="82" fontWeight="900" fill={K}>{label}</text>
        <path d="M-290 80 L290 -80" stroke="#e0342c" strokeWidth="32" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - clamp((p - i * 0.6 - 0.35) / 0.3)} />
      </g>
    );
  };
  const crowd = (act: 'idle' | 'wave' | 'sip', pairs = true) => [0, 1, 2, 3].map((i) => (
    <Person key={i} x={170 + i * 250} y={1470} s={1.05} frame={frame + i * 11} act={act} hat="fez" shirt={SH[i]} flip={i % 2 === 1} mustache={i % 2 === 0} />
  ));

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '50% 65%' }}>
        {n === 1 && <Istanbul frame={frame} />}
        {(n === 2 || n === 3) && (<g><Kahvehane frame={frame} />{crowd(n === 2 ? 'sip' : 'wave')}{n === 3 && <Chess x={380} y={1190} />}</g>)}
        {(n === 4 || n === 5) && <Kahvehane frame={frame} empty />}
        {n === 5 && [0, 1, 2].map((i) => {
          const x = 220 + i * 320 + Math.sin(frame / 20 + i * 2) * 60;
          return (<g key={i}><Person x={x} y={1700} s={1.15} frame={frame + i * 9} act="walk" hat="fez" shirt={SH[i]} flip={Math.cos(frame / 20 + i * 2) < 0} /><text x={x} y={1280 - Math.abs(Math.sin(frame / 8 + i)) * 20} textAnchor="middle" fontSize="150" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="6">?</text></g>);
        })}
        {n === 6 && <g><rect width="1080" height="1920" fill="#2b1d52" />{['ÇAYCI', 'KAHVECİ', 'FALCI'].map(crossed)}</g>}
        {n === 7 && (
          <g>
            <rect width="1080" height="1920" fill="#2b1d52" />
            <g transform="translate(540 1000) rotate(180) scale(1.5)"><Cup x={0} y={0} frame={0} steam={false} /></g>
            <g transform="translate(540 800)" fill="none" stroke="#ffd21f" strokeWidth="12" strokeLinecap="round"><path d="M-90 0 Q0 -90 90 0 Q0 90 -90 0 Z" /><circle r="26" fill="#ffd21f" /></g>
            {p > 1 && <path d="M200 560 L880 1240 M880 560 L200 1240" stroke="#e0342c" strokeWidth="40" strokeLinecap="round" />}
          </g>
        )}
        {n === 8 && (<g><rect width="1080" height="1920" fill="#14102c" /><text x="540" y="1000" textAnchor="middle" fontSize="360" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="14" opacity={easeOut(p / 0.6)}>“</text></g>)}
        {n === 9 && (
          <g>
            <rect width="1080" height="1920" fill="#14102c" />
            <circle cx="540" cy="1000" r={430 + Math.sin(frame / 8) * 14} fill="rgba(255,210,31,0.18)" stroke="#ffd21f" strokeWidth="10" strokeDasharray="30 20" />
            <g transform="translate(540 1130) scale(2)"><Cup x={0} y={0} frame={frame} /></g>
            <text x="540" y="560" textAnchor="middle" fontSize="360" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="14">40</text>
          </g>
        )}
        {n === 10 && (<g><rect width="1080" height="1920" fill="#14102c" /><g opacity={1 - clamp(p / 2)} transform="translate(540 1130) scale(2)"><Cup x={0} y={0} frame={frame} /></g>{p > 0.6 && <Stamp p={p - 0.6} />}</g>)}
        {n === 11 && (
          <g>
            <Kahvehane frame={frame} />
            {crowd('sip')}
            {[0, 1].map((i) => <Tray key={i} x={330 + i * 430} y={1470} s={0.6} />)}
          </g>
        )}
      </svg>
      {n === 1 && <Chip txt="İSTANBUL · 16. YÜZYIL" at={s + 0.4} t={t} x={540} y={330} size={52} />}
      <BigText t={t} start={at(2) + 0.8} end={at(3)} y={420} lines={[[{ t: 'ŞEHRİN' }], [{ t: 'İKİNCİ SALONU', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(4)} end={at(5)} y={420} lines={[[{ t: 'DÜKKÂNLAR ' }, { t: 'BOŞ', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(8)} end={at(9)} y={420} lines={[[{ t: 'BİR DE' }], [{ t: 'ŞU SÖZ VAR', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(9) + 0.3} end={at(10)} y={1290} lines={[[{ t: 'KIRK YIL' }], [{ t: 'HATIRI VAR', c: '#ffd21f' }]]} base={130} />
      {n === 11 && <Chip txt="YEDEK PLAN: ÇAY" at={at(11) + 0.4} t={t} x={540} y={330} size={54} />}
      <OutputCard t={t} at={cardAt('s4')} rows={(CARDS as any).s4} />
    </AbsoluteFill>
  );
};
