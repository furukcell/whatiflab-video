import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L } from './timing';
import { Globe } from './Globe';
import { Bedroom, Egypt, Factory, Phone, Port, Village } from './sets';
import { Cat, Mouse, Person, Trap } from './chars';
import { BigText, Chip, clamp, easeOut } from './ui';

const K = '#0a0a0a';
type S = { t: number; frame: number; s: number; e: number };
const pick = (sc: string, count: number, t: number, s: number) => {
  const at = (n: number) => L(`${sc}_${String(n).padStart(2, '0')}`).start - 0.1;
  let n = 1;
  for (let i = 2; i <= count; i++) if (t >= at(i)) n = i;
  return { at, n, p: Math.max(0, t - (n === 1 ? s : at(n))) };
};
const Stage: React.FC<{ p: number; children: React.ReactNode }> = ({ p, children }) => (
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, transform: `scale(${1 + Math.min(p * 0.025, 0.12)})`, transformOrigin: '50% 65%' }}>{children}</svg>
);
const Em = ({ x, y, c, size = 220 }: { x: number; y: number; c: string; size?: number }) => <text x={x} y={y} fontSize={size} textAnchor="middle">{c}</text>;
const Room = () => (<g><rect width="1080" height="1920" fill="#e9dcc4" /><rect y="1500" width="1080" height="420" fill="#8a5a2e" stroke={K} strokeWidth="9" /></g>);
// Olmayan kedi: kesik çizgili hayalet
const Ghost = ({ x, y, frame, s = 1.5 }: { x: number; y: number; frame: number; s?: number }) => (
  <g opacity={0.3 + 0.25 * Math.sin(frame / 5)}><Cat x={x} y={y} s={s} frame={frame} color="#ffffff" /></g>
);

export const Scene7: React.FC<S> = ({ t, frame, s }) => {
  const { at, n, p } = pick('s7', 11, t, s);
  return (
    <AbsoluteFill>
      <Stage p={p}>
        {(n === 1 || n === 2) && <Phone frame={frame} />}
        {n === 3 && (<g><Room /><Ghost x={540} y={1420} frame={frame} /><path d="M270 1250 H810 V1600 H270 Z" fill="#c9a06a" stroke={K} strokeWidth="10" /><path d="M270 1250 L180 1160 M810 1250 L900 1160" stroke={K} strokeWidth="26" strokeLinecap="round" /></g>)}
        {n === 4 && (<g><Room /><rect x="100" y="1150" width="640" height="50" fill="#a8703e" stroke={K} strokeWidth="9" /><path d="M160 1200 V1500 M680 1200 V1500" stroke={K} strokeWidth="30" /><Ghost x={330} y={1150} frame={frame} s={1.2} /><g transform={`translate(660 1090) rotate(${Math.sin(frame / 3) * 4})`}><path d="M-45 -80 H45 L32 60 H-32 Z" fill="#9fdcf5" stroke={K} strokeWidth="9" /></g></g>)}
        {n === 5 && (<g><Room /><rect x="150" y="1180" width="780" height="300" rx="30" fill="#33363f" stroke={K} strokeWidth="10" />{Array.from({ length: 27 }, (_, i) => <rect key={i} x={185 + (i % 9) * 80} y={1215 + Math.floor(i / 9) * 80} width="62" height="62" rx="10" fill="#f4f4f7" />)}<Ghost x={540} y={1260} frame={frame} s={1.4} /></g>)}
        {n === 6 && (<g><rect width="1080" height="1920" fill="#2b1d52" />{Array.from({ length: 20 }, (_, i) => p > i * 0.08 && <g key={i}><rect x={80 + (i % 4) * 240} y={450 + Math.floor(i / 4) * 230} width="200" height="200" rx="24" fill="#dcdce4" stroke={K} strokeWidth="7" /><Em x={180 + (i % 4) * 240} y={590 + Math.floor(i / 4) * 230} c="∅" size={120} /></g>)}</g>)}
        {n === 7 && (<g><Phone frame={0} empty={false} /><Em x={540} y={1000} c="🥚" size={360} />{p > 1.5 && <path d="M300 720 L780 1200 M780 720 L300 1200" stroke="#e0342c" strokeWidth="44" strokeLinecap="round" />}</g>)}
        {n === 8 && (<g><Phone frame={frame} empty={false} />{[0, 1, 2, 3, 4].map((i) => <Em key={i} x={540} y={((i * 300 + frame * 8) % 1500) + 250} c={['🐕', '🦜', '🐇', '🐹', '🐢'][i]} size={230} />)}</g>)}
        {n === 9 && (<g><Room /><Ghost x={540} y={1500} frame={frame} s={2.2} /></g>)}
        {n === 10 && (<g><Village frame={frame} />{[0, 1, 2].map((i) => <Person key={i} x={220 + i * 320} y={1650} s={1.15} frame={frame + i * 15} shirt={['#e0524a', '#3d7be0', '#49a86a'][i]} />)}<Em x={540} y={900} c="❓" size={260} /></g>)}
        {n === 11 && (<g><rect width="1080" height="1920" fill="#0b0d1c" />{[360, 720].map((x) => <g key={x} transform={`translate(${x} 900) scale(1 ${frame % 70 < 4 ? 0.1 : 1})`}><ellipse rx="140" ry="170" fill="#d8ff3a" /><ellipse rx={30 + Math.sin(frame / 20) * 12} ry="140" fill={K} /></g>)}</g>)}
      </Stage>
      {n === 1 && <Chip txt="SOSYAL MEDYA · 2026" at={s + 0.3} t={t} x={540} y={230} size={52} />}
      <BigText t={t} start={at(2)} end={at(3)} y={520} lines={[[{ t: 'KEDİ VİDEOSU' }], [{ t: 'YOK', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(11) + 0.3} y={500} lines={[[{ t: 'NEDEN BÖYLE' }], [{ t: 'BAKIYOR?', c: '#ffd21f' }]]} />
    </AbsoluteFill>
  );
};

export const Scene8: React.FC<S> = ({ t, frame, s }) => {
  const { at, n, p } = pick('s8', 20, t, s);
  const quote = (a: string, b: string) => (
    <g transform={`translate(540 700) scale(${easeOut(p / 0.35)})`}><rect x="-460" y="-170" width="920" height="340" rx="60" fill="#fff" stroke={K} strokeWidth="12" /><text textAnchor="middle" fontSize="70" fontWeight="900" fill={K}><tspan x="0" y="-25">{a}</tspan><tspan x="0" y="75">{b}</tspan></text></g>
  );
  return (
    <AbsoluteFill style={{ background: '#05070f' }}>
      {(n <= 2 || n >= 18) && <Globe lon={30 + (t - s) * 5} lat={25} scale={n >= 18 ? 380 : 700 - Math.min(t - s, 6) * 55} cy={900} frame={frame} />}
      {n >= 3 && n <= 17 && (
        <Stage p={p}>
          {n === 3 && (<g><Village frame={frame} /><Person x={540} y={1650} s={1.3} frame={frame} act="sow" hat="straw" /></g>)}
          {n === 4 && <Port frame={frame} />}
          {n === 5 && (<g><Egypt frame={frame} /><Em x={540} y={900 + Math.sin(frame / 8) * 20} c="👑" size={340} /></g>)}
          {n === 6 && (<g><Factory frame={frame} /><Em x={540} y={1100 - p * 280} c="🚀" size={260} /></g>)}
          {n === 7 && (<g><Port frame={frame} /><Trap x={600} y={1650} s={2} snap={clamp((p - 1) / 0.15)} /><Mouse x={150 + p * 180} y={1700} s={1.4} frame={frame} /></g>)}
          {(n === 8 || n === 9) && (<g><Village frame={frame} />{(n === 8 ? ['🐕', '🐦', '🐇'] : ['🎨', '💰', '🏠']).map((c, i) => <Em key={c} x={220 + i * 320} y={900 + Math.sin(frame / 7 + i * 2) * 40} c={c} />)}</g>)}
          {(n === 10 || n === 11) && (<g><Room /><Person x={540} y={1650} s={1.6} frame={frame} /><Ghost x={860} y={1650} frame={frame} s={1.2} /></g>)}
          {n === 12 && (<g><Room /><Person x={540} y={1700} s={1.6} frame={frame} act="wave" /><Ghost x={860} y={1700} frame={frame} s={1.2} />{quote('Benim kedim çok tatlı', 'ama biraz deli.')}</g>)}
          {(n === 13 || n === 14) && (<g><Bedroom frame={frame} /><Ghost x={600} y={1215} frame={frame} s={1.1} /></g>)}
          {(n === 15 || n === 16) && (<g><Bedroom frame={frame} />{[0, 1, 2].map((i) => { const k = (frame / 60 + i / 3) % 1; return <text key={i} x={330 + k * 220} y={1130 - k * 450} fontSize={80 + k * 90} fontWeight="900" fill="#fff" opacity={1 - k}>Z</text>; })}</g>)}
          {n === 17 && <Phone frame={frame} />}
        </Stage>
      )}
      <BigText t={t} start={s + 0.3} end={at(3)} y={420} lines={[[{ t: 'SİMÜLASYON' }], [{ t: 'TAMAMLANDI', c: '#ffd21f' }]]} />
      {n >= 3 && n <= 6 && <Chip txt={`✓ ${['TARIM', 'ŞEHİRLER', 'İMPARATORLUKLAR', 'TEKNOLOJİ'][n - 3]}`} at={at(n)} t={t} x={540} y={400} size={62} />}
      <BigText t={t} start={at(14) + 1} end={at(15)} y={560} lines={[[{ t: '04.17', c: '#ff4438' }]]} base={250} />
      <BigText t={t} start={at(18)} end={at(20)} y={420} lines={[[{ t: 'WHAT IF ' }, { t: 'LAB', c: '#ffd21f' }]]} base={190} />
      <BigText t={t} start={at(20) + 0.2} y={480} lines={[[{ t: 'SIRADA NEYİ' }], [{ t: 'DEĞİŞTİRELİM?', c: '#ffd21f' }]]} />
    </AbsoluteFill>
  );
};
