import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L, cardAt } from './timing';
import { Istanbul, Kahvehane, Tekke } from './sets';
import { Person, Tray } from './chars';
import { BigText, Chip, OutputCard, Bubble, clamp, ease, easeOut } from './ui';
import { cam, shake, Dust, Sun, Stamp, Confetti } from './fx';
import CARDS from './ciktilar.json';

const K = '#0a0a0a';
const SH = ['#7a4a4a', '#3d7be0', '#49a86a', '#e8a93a'];

export const Scene4: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const at = (n: number) => L(`s4_${String(n).padStart(2, '0')}`).start - 0.1;
  let n = 1;
  for (let i = 2; i <= 11; i++) if (t >= at(i)) n = i;
  const p = Math.max(0, t - (n === 1 ? s : at(n)));
  const sh = shake(t, at(7) + 0.3, 14, 0.6);
  const crowd = (act: 'idle' | 'wave' | 'sip', y = 1480) => [0, 1, 2, 3].map((i) => (
    <Person key={i} x={170 + i * 250} y={y} s={1.05} frame={frame + i * 11} act={act} hat="fez" shirt={SH[i]} flip={i % 2 === 1} mustache={i % 2 === 0} />
  ));
  const phrase = (k: number) => {
    const L3 = [['AKŞAMA DOĞRU', 'GELİRİM.'], ['BİR ARA', 'UĞRARIM.'], ['ŞİMDİ', 'GELİYORUM.']][k];
    return <Bubble key={k} x={300 + k * 250} y={560 + k * 270} lines={L3} p={p - k * 1.0} w={560} fs={56} />;
  };
  const sunY = 700 + ease(clamp(p / 4)) * 520;

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={cam(p, frame, { push: 0.025, max: 0.13, extra: `translate(${sh.x}px, ${sh.y}px)` })}>
        {n === 1 && <Istanbul frame={frame} />}
        {(n === 2 || n === 3) && (
          <g>
            <Tekke frame={frame} />
            <rect width="1080" height="1920" fill="#ff7a3a" opacity={0.12 + 0.2 * clamp(p / 4)} />
            <Sun x={n === 2 ? 840 : 840} y={n === 2 ? sunY : 1180} r={90} frame={frame} col="#ffb066" />
            {n === 3 && [0, 1, 2].map((i) => <Person key={i} x={((i * 420 + frame * (1.4 + i * 0.3)) % 1400) - 150} y={1700 + (i % 2) * 40} s={1.05} frame={frame + i * 7} act="walk" hat="fez" shirt={SH[i]} mustache />)}
          </g>
        )}
        {n >= 4 && n <= 11 && <Kahvehane frame={frame} />}
        {n === 4 && crowd('idle')}
        {n === 5 && crowd('sip')}
        {n === 6 && <g>{crowd('wave', 1560)}{[0, 1, 2].map(phrase)}</g>}
        {n === 7 && <g>{crowd('idle')}<g transform={`translate(540 760) scale(${1 + Math.sin(frame / 6) * 0.04})`}><text textAnchor="middle" y="0" fontSize="230" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="14">2</text></g></g>}
        {n === 8 && (
          <g>
            {crowd('idle')}
            <rect x="140" y="520" width="800" height="440" rx="50" fill="#fff" stroke={K} strokeWidth="10" />
            <text x="540" y="700" textAnchor="middle" fontSize="220" fontWeight="900" fill={K} opacity={1 - clamp((p - 1.2) / 0.5)}>2 DK</text>
            <text x="540" y="700" textAnchor="middle" fontSize="220" fontWeight="900" fill="#e0342c" opacity={clamp((p - 1.4) / 0.5)}>20 DK</text>
            <path d="M160 880 H920" stroke="#e0342c" strokeWidth="18" strokeLinecap="round" strokeDasharray="1000" strokeDashoffset={1000 - clamp((p - 1.2) / 1.5) * 1000} />
          </g>
        )}
        {n === 9 && <g>{crowd('wave')}{p > 1.2 && <Stamp p={p - 1.2} txt="YALAN DEĞİL" y={820} col="#2fa84a" />}</g>}
        {n === 10 && (
          <g>
            {crowd('idle')}
            <Bubble x={540} y={640} lines={['İKİ DAKİKA!']} p={p} w={680} fs={84} />
            <g transform={`translate(780 1000) scale(${easeOut((p - 1.2) / 0.4)})`}><circle r="110" fill="#2fa84a" stroke={K} strokeWidth="10" /><path d="M-52 4 L-14 46 L58 -42" fill="none" stroke="#fff" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" /></g>
          </g>
        )}
        {n === 11 && (
          <g>
            {crowd('sip')}
            {[0, 1].map((i) => <Tray key={i} x={330 + i * 430} y={1480} s={0.6} />)}
            <Confetti frame={frame} n={22} />
          </g>
        )}
        <Dust frame={frame} n={8} col="#fff" op={0.25} />
      </svg>
      {n === 1 && <Chip txt="TÜRKİYE" at={s + 0.4} t={t} x={540} y={330} size={64} />}
      {n === 2 && <Chip txt="GÜN BATIMI = 12" at={at(2) + 0.6} t={t} x={540} y={330} size={64} />}
      <BigText t={t} start={at(3) + 0.5} end={at(4)} y={470} lines={[[{ t: 'GÜNEŞE GÖRE' }], [{ t: 'YAŞADIK', c: '#ffd21f' }]]} />
      {n === 4 && <Chip txt="ŞAŞKINLIK: %0" at={at(4) + 0.6} t={t} x={540} y={400} size={62} />}
      <BigText t={t} start={at(5) + 0.2} end={at(6)} y={500} lines={[[{ t: '"BİR ARA"' }], [{ t: 'BİZDEN', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(7) + 0.4} end={at(8)} y={1100} lines={[[{ t: 'İKİ DAKİKA', c: '#ffd21f' }]]} base={150} />
      <BigText t={t} start={at(11) + 0.4} y={430} lines={[[{ t: 'SAATSİZ' }], [{ t: 'HAZIRDIK', c: '#ffd21f' }]]} />
      <OutputCard t={t} at={cardAt('s4')} rows={(CARDS as any).s4} />
    </AbsoluteFill>
  );
};
