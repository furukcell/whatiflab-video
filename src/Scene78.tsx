import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L, cardAt } from './timing';
import { Globe } from './Globe';
import { GelinSalon, Office } from './sets';
import { Person, Zzz } from './chars';
import { BigText, Chip, OutputCard, Bubble, clamp, ease, easeOut } from './ui';
import { cam, shake, mixHex, Dust, Ghost, Fireworks, Confetti, Stamp } from './fx';
import CARDS from './ciktilar.json';

type S = { t: number; frame: number; s: number; e: number };
const K = '#0a0a0a';
const SH = ['#e0524a', '#3d7be0', '#49a86a', '#e8a93a', '#8a5a8f'];
const Night = ({ frame }: { frame: number }) => (
  <g>
    <defs><linearGradient id="nt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#070b24" /><stop offset="1" stopColor="#2b2260" /></linearGradient></defs>
    <rect width="1080" height="1920" fill="url(#nt)" />
    {Array.from({ length: 50 }, (_, i) => <circle key={i} cx={(i * 211) % 1080} cy={(i * 97) % 900} r={2 + (i % 3)} fill="#fff" opacity={0.3 + 0.7 * Math.abs(Math.sin(frame / 16 + i))} />)}
    {[0, 1, 2, 3, 4, 5, 6].map((i) => { const h = 300 + ((i * 251) % 380); return <rect key={i} x={i * 160 - 20} y={1500 - h} width="150" height={h} fill="#141238" stroke={K} strokeWidth="7" />; })}
    <rect y="1500" width="1080" height="420" fill="#1c1b3a" stroke={K} strokeWidth="7" />
  </g>
);

export const Scene7: React.FC<S> = ({ t, frame, s }) => {
  const at = (n: number) => L(`s7_${String(n).padStart(2, '0')}`).start - 0.1;
  let n = 1;
  for (let i = 2; i <= 12; i++) if (t >= at(i)) n = i;
  const p = Math.max(0, t - (n === 1 ? s : at(n)));
  const sh = shake(t, at(5) + 0.4, 12, 0.5);
  const crowd = (act: 'idle' | 'sip' | 'wave', y = 1700) => [0, 1, 2, 3, 4].map((i) => <Person key={i} x={110 + i * 215} y={y + (i % 2) * 40} s={1.0} frame={frame + i * 9} act={act} shirt={SH[i]} flip={i % 2 === 1} />);
  const fwA = [{ x: 300, y: 600, f0: Math.round((at(5) + 1.2) * 30), c: '#ffd21f' }, { x: 700, y: 480, f0: Math.round((at(5) + 1.6) * 30), c: '#ff5a8a' }];
  const fwB = [{ x: 540, y: 560, f0: Math.round((at(6) + 3.2) * 30), c: '#39f0ff' }, { x: 250, y: 760, f0: Math.round((at(6) + 3.6) * 30), c: '#9bff6a' }];
  const fwC = [0, 1, 2].map((i) => ({ x: 200 + i * 340, y: 560 + (i % 2) * 220, f0: Math.round((at(7) + 0.5 + i * 2.2) * 30), c: ['#ffd21f', '#ff5a8a', '#39f0ff'][i] }));
  const day = Math.min(3, 1 + Math.floor(p / 1.5));

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={cam(p, frame, { push: 0.025, max: 0.13, extra: `translate(${sh.x}px, ${sh.y}px)` })}>
        {n <= 8 && <Night frame={frame} />}
        {n <= 2 && crowd(n === 1 ? 'idle' : 'sip')}
        {n === 3 && <g>{crowd('wave')}{[5, 4, 3, 2, 1].map((d, i) => <text key={d} x="540" y="900" textAnchor="middle" fontSize="560" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="18" opacity={Math.abs(p - 0.4 - i * 0.9) < 0.45 ? 1 : 0} transform={`scale(${1 + 0.15 * Math.sin((p - i * 0.9) * 8)})`} style={{ transformOrigin: '540px 700px' }}>{d}</text>)}</g>}
        {n === 4 && <g>{crowd('idle')}{[0, 1, 2, 3].map((i) => <text key={i} x={180 + i * 240} y={820 + Math.sin(frame / 7 + i) * 30} textAnchor="middle" fontSize="220" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="10" opacity={0.85}>{['?', '☐', '?', '..'][i]}</text>)}</g>}
        {n === 5 && <g>{crowd('wave')}<Fireworks frame={frame} bursts={fwA} /><Bubble x={540} y={900} lines={['ŞİMDİ!']} p={p} w={620} fs={130} /></g>}
        {n === 6 && <g>{crowd('idle')}<Fireworks frame={frame} bursts={fwA} /><Fireworks frame={frame} bursts={fwB} /></g>}
        {n === 7 && <g>{[0, 1, 2].map((i) => <g key={i}><rect x={80 + i * 340} y={1450} width="280" height="180" fill="#3a2a5a" stroke={K} strokeWidth="8" /><path d={`M${60 + i * 340} 1450 L${220 + i * 340} 1330 L${380 + i * 340} 1450 Z`} fill="#8a3f33" stroke={K} strokeWidth="8" /></g>)}<Fireworks frame={frame} bursts={fwC} /></g>}
        {n === 8 && <g>{crowd('wave')}<Confetti frame={frame} n={50} /></g>}
        {n === 9 && <g><rect width="1080" height="1920" fill="#2b1d52" /><Dust frame={frame} n={30} col="#ffd21f" op={0.5} up /></g>}
        {n >= 10 && (
          <g>
            <GelinSalon frame={frame} />
            <Ghost x={540} y={330} r={110} frame={frame} p={n === 10 ? clamp(p / 0.6) : 1} />
            <Person x={540} y={1700} s={1.3} frame={frame} act={n === 12 ? 'wave' : 'idle'} shirt="#7ec8ff" />
            <path d="M370 1790 Q540 1560 710 1790 Z" fill="#7ec8ff" stroke={K} strokeWidth="8" strokeLinejoin="round" /><path d="M450 1700 Q540 1600 630 1700" fill="none" stroke="#fff" strokeWidth="8" opacity="0.7" />
            <Person x={900} y={1720} s={1.2} frame={frame + 5} act="idle" hat="top" shirt="#1d3a6e" tie flip />
            {n === 11 && <g><Person x={170} y={1720} s={1.2} frame={frame} act="wave" shirt="#c77dff" /><Bubble x={420} y={640} lines={['BİR ARA', 'DÖNMEN LAZIM.']} p={p} w={720} fs={80} /></g>}
            {n === 12 && <g>
              <path d="M600 1760 q40 -70 90 -40 l30 40 Z" fill="#cfeeff" stroke={K} strokeWidth="6" opacity="0.9" />
              <Confetti frame={frame} n={24} />
              {p > 2 && <Stamp p={p - 2} txt="KAYBOLMADI" y={880} col="#2fa84a" rot={-8} />}
            </g>}
          </g>
        )}
      </svg>
      {n === 2 && <Chip txt="YILBAŞI GECESİ" at={at(2) + 0.2} t={t} x={540} y={330} size={64} />}
      {n === 3 && <Chip txt="GERÇEK DÜNYA" at={at(3) + 0.2} t={t} x={540} y={330} size={54} col="#fff" />}
      <BigText t={t} start={at(4) + 0.5} end={at(5)} y={470} lines={[[{ t: 'KİMSE NEYİ' }], [{ t: 'SAYACAĞINI BİLMİYOR', c: '#ffd21f' }]]} base={90} />
      {n === 7 && <Chip txt={`YILBAŞI · GÜN ${day}`} at={at(7)} t={t} x={540} y={330} size={68} />}
      <BigText t={t} start={at(9) + 0.2} end={at(10)} y={800} lines={[[{ t: 'KÜLKEDİSİ', c: '#ffd21f' }]]} base={180} />
      <BigText t={t} start={at(10) + 1.2} end={at(11)} y={460} lines={[[{ t: 'GECE YARISI' }], [{ t: 'YOK', c: '#ffd21f' }]]} />
      <OutputCard t={t} at={cardAt('s7')} rows={(CARDS as any).s7} />
    </AbsoluteFill>
  );
};

export const Scene8: React.FC<S> = ({ t, frame, s }) => {
  const at = (n: number) => L(`s8_${String(n).padStart(2, '0')}`).start - 0.1;
  let n = 1;
  for (let i = 2; i <= 15; i++) if (t >= at(i)) n = i;
  const p = Math.max(0, t - (n === 1 ? s : at(n)));
  const check = (x: number, y: number, a: number, label: string) => (
    <g transform={`translate(${x} ${y}) scale(${easeOut(a)})`}>
      <rect x="-210" y="-170" width="420" height="340" rx="40" fill="#fff" stroke={K} strokeWidth="9" />
      <text y="30" textAnchor="middle" fontSize="60" fontWeight="900" fill={K}>{label}</text>
      <circle cx="150" cy="-130" r="48" fill="#2fa84a" stroke={K} strokeWidth="7" /><path d="M126 -130 L144 -110 L176 -150" fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
  const inf = (sc: number, col = '#ffd21f') => <path transform={`translate(540 960) scale(${sc})`} d="M0 0 C60 -100 200 -100 200 0 C200 100 60 100 0 0 C-60 -100 -200 -100 -200 0 C-200 100 -60 100 0 0 Z" fill="none" stroke={col} strokeWidth="26" strokeLinejoin="round" />;
  const days = Math.floor(3 * Math.pow(10, clamp(p / 4) * 2));

  return (
    <AbsoluteFill>
      {n <= 5 && (
        <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={cam(p, frame, { push: 0.02 })}>
          <rect width="1080" height="1920" fill="#0d1b2a" />
          <Dust frame={frame} n={22} col="#39f0a0" op={0.35} />
          {n === 1 && <g><rect x="140" y="900" width="800" height="70" rx="35" fill="#1b2d44" stroke={K} strokeWidth="8" /><rect x="146" y="906" width={788 * clamp(p / 1.4)} height="58" rx="29" fill="#39f0a0" /><text x="540" y="1080" textAnchor="middle" fontSize="80" fontWeight="900" fill="#fff">%{Math.round(100 * clamp(p / 1.4))}</text></g>}
          {n === 2 && <text x="540" y="1000" textAnchor="middle" fontSize="260" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="12">{'.'.repeat(1 + (Math.floor(p * 3) % 3))}</text>}
          {n === 3 && <g>{check(300, 780, p / 0.4, 'TARIM')}{check(780, 780, (p - 1.3) / 0.4, 'ŞEHİR')}{check(540, 1220, (p - 2.6) / 0.4, 'İMPARATORLUK')}</g>}
          {n === 4 && <g><rect x="140" y="900" width="800" height="50" rx="25" fill="#1b2d44" stroke={K} strokeWidth="8" /><circle cx={200 + ease(p / 3) * 150} cy="925" r="46" fill="#ffd21f" stroke={K} strokeWidth="8" /><text x="540" y="780" textAnchor="middle" fontSize="90" fontWeight="900" fill="#fff">HIZ</text><text x="540" y="1100" textAnchor="middle" fontSize="70" fontWeight="900" fill="#39f0a0">BİRAZ DAHA RAHAT</text></g>}
          {n === 5 && [0, 1, 2, 3].map((i) => <Person key={i} x={((i * 330 + frame * 0.7) % 1400) - 150} y={1700 + (i % 2) * 40} s={1.1} frame={Math.floor(frame / 2) + i * 9} act="walk" shirt={SH[i]} />)}
        </svg>
      )}
      {n >= 6 && n <= 9 && (
        <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={cam(p, frame, { push: 0.02 })}>
          <rect width="1080" height="1920" fill="#0a0a14" />
          {n === 6 && <text x="540" y="1100" textAnchor="middle" fontSize="700" fontWeight="900" fill="#ffd21f" opacity="0.18">"</text>}
          {n === 7 && <g><text x="540" y="1000" textAnchor="middle" fontSize="150" fontWeight="900" fill="#fff">ZAMANIM YOK</text><path d="M110 960 H970" stroke="#e0342c" strokeWidth="30" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - clamp((p - 0.8) / 0.5)} /></g>}
          {n === 8 && <g><Ghost x={540} y={960} r={300} frame={frame} q={false} p={1} />{inf(0.55 + Math.sin(frame / 14) * 0.03, '#39f0ff')}</g>}
          {n === 9 && <g>{inf(1.3 + Math.sin(frame / 10) * 0.04)}</g>}
          <Dust frame={frame} n={20} col="#ffd21f" op={0.35} up />
        </svg>
      )}
      {n >= 10 && n <= 11 && (
        <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={cam(p, frame, { push: 0.03 })}>
          <Office frame={frame} clock={false} />
          <Ghost x={540} y={210} r={92} frame={frame} p={1} />
          {[0, 1, 2, 3, 4].map((i) => <g key={i}><Person x={150 + i * 195} y={1540 + (i % 2) * 40} s={1.0} frame={frame + i * 7} act="sleep" shirt={SH[i]} mustache />{n === 11 && <Zzz x={190 + i * 195} y={1220} frame={frame + i * 9} s={0.8} />}</g>)}
          {n === 11 && <rect width="1080" height="1920" fill="#0a0a14" opacity={clamp(p / 5) * 0.45} />}
        </svg>
      )}
      {n >= 12 && (
        <>
          <Globe lon={frame * 0.5} lat={20} scale={420} cy={1000} frame={frame} />
          {n === 14 && <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}><Confetti frame={frame} n={40} /></svg>}
        </>
      )}
      {n === 1 && <BigText t={t} start={at(1) + 0.3} end={at(2)} y={500} lines={[[{ t: 'SİMÜLASYON' }], [{ t: 'TAMAMLANDI', c: '#39f0a0' }]]} />}
      {n === 6 && <BigText t={t} start={at(6) + 0.5} end={at(7)} y={560} lines={[[{ t: 'TARİHTE İLK KEZ', c: '#ffd21f' }]]} base={110} />}
      {n === 9 && <BigText t={t} start={at(9) + 0.3} end={at(10)} y={500} lines={[[{ t: 'BİTMİYOR', c: '#ffd21f' }], [{ t: 'DA' }]]} base={190} />}
      {n === 10 && <BigText t={t} start={at(10) + 0.2} end={at(11)} y={420} lines={[[{ t: 'PAZARTESİ' }], [{ t: 'TOPLANTISI', c: '#ffd21f' }]]} />}
      {n === 11 && <Chip txt={`TOPLANTI: GÜN ${days}`} at={at(11)} t={t} x={540} y={400} size={72} col="#ff6a5a" />}
      <BigText t={t} start={at(12)} end={at(15)} y={420} lines={[[{ t: 'WHAT IF ' }, { t: 'LAB', c: '#ffd21f' }]]} base={190} />
      {n >= 15 && <BigText t={t} start={at(15) + 0.2} y={1180} lines={[[{ t: 'SIRADAKİ' }], [{ t: 'SİMÜLASYON?', c: '#ffd21f' }]]} base={120} />}
    </AbsoluteFill>
  );
};
