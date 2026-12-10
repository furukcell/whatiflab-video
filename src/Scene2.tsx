import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L, cardAt } from './timing';
import { Egypt } from './sets';
import { Goat, Person } from './chars';
import { BigText, Chip, OutputCard, clamp, ease, easeOut } from './ui';
import { cam, shake, Sun, Dust, Glitch, Stick, ClockFace } from './fx';
import CARDS from './ciktilar.json';

const K = '#0a0a0a';
const Night = ({ a }: { a: number }) => (
  <g><rect width="1080" height="1920" fill="#10183a" opacity={a} /><circle cx="860" cy="380" r="80" fill="#fff3b0" opacity={Math.min(1, a * 2)} /></g>
);

export const Scene2: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const at = (n: number) => L(`s2_${String(n).padStart(2, '0')}`).start - 0.1;
  let n = 1;
  for (let i = 2; i <= 10; i++) if (t >= at(i)) n = i;
  const p = Math.max(0, t - (n === 1 ? s : at(n)));
  // gölge: sabah uzun (sola) -> öğle kısa -> akşam uzun (sağa)
  const shadowLen = n === 1 ? -520 + ease(p / 4) * 260 : n === 2 ? -260 + ease(p / 5) * 780 : n === 3 ? 520 - p * 20 : 380;
  const sh = shake(t, at(4) + 0.2, 18, 0.7);
  const sunX = 150 + clamp((t - at(9)) / 5) * 780, sunY = 520 - Math.sin(clamp((t - at(9)) / 5) * Math.PI) * 300;

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={cam(p, frame, { push: 0.025, max: 0.14, extra: `translate(${sh.x}px, ${sh.y}px)` })}>
        <Egypt frame={frame} sun={n !== 8 && n !== 9} />
        {n <= 3 && (
          <g>
            <Stick x={540} y={1700} s={1.5} ang={0} len={shadowLen * 1.5} />
            {n === 1 && <Person x={240} y={1700} s={1.3} frame={frame} act="idle" hat="egypt" shirt="#2f6fd6" />}
            {n === 2 && <Person x={880} y={1700} s={1.3} frame={frame} act="wave" hat="egypt" shirt="#2f6fd6" flip />}
            {n === 3 && (
              <g transform={`translate(540 ${1250 - easeOut(p / 0.5) * 60}) scale(${easeOut(p / 0.5)})`}>
                <ClockFace x={0} y={-30} r={110} frame={frame} spin={3} />
                {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} transform={`rotate(${i * 60 + frame * 2})`} d="M0 -150 V-190" stroke="#ffd21f" strokeWidth="10" strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(frame / 4 + i)} />)}
              </g>
            )}
          </g>
        )}
        {n === 4 && <g><Stick x={540} y={1700} s={1.5} ang={0} len={380} /><Glitch frame={frame} /></g>}
        {n === 5 && (
          <g>
            <Stick x={540} y={1700} s={1.5} ang={0} len={420 - p * 60} />
            <Person x={300 + p * 170} y={1700} s={1.3} frame={frame} act="walk" hat="egypt" shirt="#2f6fd6" />
            <Person x={90 + p * 190} y={1760} s={1.1} frame={frame + 9} act="walk" hat="egypt" shirt="#e8a93a" />
          </g>
        )}
        {n >= 6 && n <= 7 && (
          <g>
            <Stick x={540} y={1700} s={1.5} ang={0} len={300} />
            <path d={`M540 1262 Q${610 + Math.sin(frame / 6) * 8} 1480 ${676 + Math.sin(frame / 5) * 6} 1520`} fill="none" stroke={K} strokeWidth="14" strokeLinecap="round" />
            <path d={`M540 1262 Q${610 + Math.sin(frame / 6) * 8} 1480 ${676 + Math.sin(frame / 5) * 6} 1520`} fill="none" stroke="#e6c27a" strokeWidth="7" strokeLinecap="round" />
            <Goat x={800} y={1700} s={1.15} frame={frame} flip hop={n === 7} />
          </g>
        )}
        {n === 8 && (
          <g>
            <Stick x={540} y={1700} s={1.5} ang={0} len={300 - p * 30} />
            <Sun x={830} y={360 + Math.sin(frame / 20) * 10} r={116} frame={frame} />
            {[0, 1, 2].map((i) => <Person key={i} x={170 + i * 370} y={1720 + (i % 2) * 40} s={1.1} frame={frame + i * 11} act={i === 1 ? 'wave' : 'idle'} hat="egypt" shirt={['#2f6fd6', '#e8a93a', '#49a86a'][i]} flip={i === 2} />)}
          </g>
        )}
        {n === 9 && (
          <g>
            <Night a={clamp((t - at(9) - 3.2) / 2.2) * 0.6} />
            <Sun x={sunX} y={sunY} r={100} frame={frame} />
            <Stick x={540} y={1700} s={1.5} ang={0} len={-380 + clamp((t - at(9)) / 5) * 760} />
            {[0, 1].map((i) => { const home = clamp((t - at(9) - 3.4) / 1.6); return <Person key={i} x={250 + i * 160 + home * (i ? 520 : 650)} y={1720 + i * 40} s={1.1} frame={frame + i * 9} act={home > 0 && home < 1 ? 'walk' : 'sip'} hat="egypt" shirt={['#2f6fd6', '#e8a93a'][i]} flip={home > 0} />; })}
          </g>
        )}
        {n === 10 && (
          <g>
            <Night a={0.55} />
            <path d="M540 380 L240 1760 H840 Z" fill="#fff3b0" opacity={0.2 + 0.05 * Math.sin(frame / 6)} />
            <Stick x={540} y={1700} s={1.5} ang={0} len={0} shadow={false} />
            <path d="M540 1262 Q610 1480 676 1520" fill="none" stroke="#e6c27a" strokeWidth="9" strokeLinecap="round" />
            <Goat x={800} y={1700} s={1.15} frame={frame} flip />
            <Dust frame={frame} n={22} col="#ffd21f" op={0.55} up />
          </g>
        )}
        {(n === 1 || n === 2) && <Dust frame={frame} n={12} col="#fff" op={0.3} />}
      </svg>
      {(n === 1 || n === 2) && <Chip txt={n === 1 ? 'SABAH' : p > 2.6 ? 'AKŞAM' : p > 1.6 ? 'ÖĞLE' : 'SABAH'} at={n === 1 ? s + 0.6 : at(2) + 0.1} t={t} x={540} y={300} size={64} />}
      {n === 1 && <Chip txt="GERÇEK TARİH · MISIR" at={s + 0.4} t={t} x={540} y={380} size={46} col="#fff" />}
      <BigText t={t} start={at(3) + 0.6} end={at(4)} y={520} lines={[[{ t: 'İLK SAAT' }], [{ t: 'BİR ÇUBUK', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(4) + 0.3} end={at(5)} y={560} lines={[[{ t: 'SİMÜLASYON' }], [{ t: 'DEĞİŞTİ', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(5) + 0.5} end={at(6)} y={420} lines={[[{ t: 'GÖLGEYE ' }, { t: 'BAKAN YOK', c: '#ffd21f' }]]} base={120} />
      {n === 7 && <Chip txt="KEÇİ: İŞ BAŞINDA" at={at(7) + 0.9} t={t} x={540} y={400} size={58} />}
      <BigText t={t} start={at(8) + 0.4} end={at(9)} y={1000} lines={[[{ t: 'HESAP ' }, { t: 'YOK', c: '#ffd21f' }]]} base={150} />
      <BigText t={t} start={at(10) + 0.5} y={420} lines={[[{ t: 'KEÇİ BAĞLAMA' }], [{ t: 'APARATI', c: '#ffd21f' }]]} />
      <OutputCard t={t} at={cardAt('s2')} rows={(CARDS as any).s2} />
    </AbsoluteFill>
  );
};
