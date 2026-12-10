import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L } from './timing';
import { Globe } from './Globe';
import { Office, GROUND } from './sets';
import { Person, Zzz } from './chars';
import { BigText, Chip, clamp, ease, easeOut } from './ui';
import { cam, mixHex, Sun, Dust, Ghost, Glitch } from './fx';

const K = '#0a0a0a';
const SHIRTS = ['#e0524a', '#3d7be0', '#49a86a', '#e8a93a', '#8a5a8f'];
const Stage: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, ...style }}>{children}</svg>
);

// Gün doğumu: gökyüzü rengi ve güneşin yüksekliği q (0..1) ile değişir
const Dawn = ({ q, frame }: { q: number; frame: number }) => {
  const top = mixHex('#1b1e4a', '#62b6e8', q), low = mixHex('#d9705a', '#ffe9b8', q);
  return (
    <g>
      <defs><linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="0.8" stopColor={low} /></linearGradient></defs>
      <rect width="1080" height="1920" fill="url(#dawn)" />
      {q < 0.7 && <g fill="#fff" opacity={1 - q * 1.4}>{Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 263) % 1080} cy={(i * 149) % 800} r={3 + (i % 3)} opacity={0.4 + 0.6 * Math.abs(Math.sin(frame / 18 + i))} />)}</g>}
      <Sun x={540} y={1250 - ease(q) * 700} r={120} frame={frame} col={mixHex('#ff8a4a', '#fff1a0', q)} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => { const h = 380 + ((i * 337) % 520); return (
        <g key={i}><rect x={i * 160 - 20} y={1450 - h} width="150" height={h} fill={mixHex('#1a1a3a', '#7a8fb8', q)} stroke={K} strokeWidth="7" />
          {Array.from({ length: 10 }, (_, j) => <rect key={j} x={i * 160 + 14 + (j % 2) * 58} y={1450 - h + 30 + Math.floor(j / 2) * 70} width="36" height="40" fill={Math.sin(i * 7 + j * 3) + q * 3 > 1.2 ? '#cfeeff' : '#ffd36b'} opacity={0.5 + 0.5 * Math.abs(Math.sin(frame / 30 + i + j))} />)}</g>); })}
      <rect y="1450" width="1080" height="470" fill={mixHex('#22222e', '#4a4d56', q)} stroke={K} strokeWidth="7" />
    </g>
  );
};

export const Scene1: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const at = (n: number) => L(`s1_${String(n).padStart(2, '0')}`).start - 0.1;
  let n = 1;
  for (let i = 2; i <= 10; i++) if (t >= at(i)) n = i;
  const p = Math.max(0, t - (n === 1 ? s : at(n)));
  const q = clamp((t - s) / Math.max(1, at(3) - s));      // gün doğumu ilerlemesi
  const walkers = [0, 1, 2, 3, 4].map((i) => {
    const x = ((i * 290 + frame * 2.2) % 1500) - 200;
    return (
      <g key={i}>
        <Person x={x} y={GROUND + 60 + (i % 2) * 90} s={0.9} frame={Math.floor(frame / 2) + i * 9} act="walk" shirt={SHIRTS[i % 5]} flip={i % 2 === 1} />
        <Zzz x={x + 30} y={GROUND - 300 + (i % 2) * 90} frame={frame + i * 17} s={0.7} />
      </g>
    );
  });
  const cross = (label: string, i: number) => {
    const a = easeOut((p - i * 0.75) / 0.35); if (a <= 0) return null;
    return (
      <g key={label} transform={`translate(540 ${560 + i * 330}) scale(${a})`}>
        <rect x="-410" y="-120" width="820" height="240" rx="40" fill="#fff" stroke={K} strokeWidth="10" />
        <text textAnchor="middle" y="28" fontSize="76" fontWeight="900" fill={K}>{label}</text>
        <path d="M-360 90 L360 -90" stroke="#e0342c" strokeWidth="34" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - clamp((p - i * 0.75 - 0.35) / 0.3)} />
      </g>
    );
  };
  const arrive = (i: number) => {                                  // ofise herkes ayrı zamanda gelir
    const k = clamp((t - at(6) - i * 0.9) / 1.4);
    return <Person key={i} x={-120 + k * (260 + i * 210)} y={1560 + (i % 2) * 40} s={1.05} frame={frame + i * 7} act={k < 1 ? 'walk' : 'idle'} shirt={SHIRTS[i % 5]} />;
  };

  return (
    <AbsoluteFill style={{ background: '#05070f' }}>
      {(n === 1 || n === 2) && (
        <Stage style={cam(p, frame, { push: 0.02, max: 0.1 })}>
          <Dawn q={n === 1 ? q * 0.8 : 0.8 + 0.2 * clamp(p / 2)} frame={frame} />
          {n === 2 && walkers}
          <Dust frame={frame} n={14} col="#fff" op={0.35} />
        </Stage>
      )}
      {n === 3 && (
        <Stage style={cam(p, frame, { push: 0.03 })}>
          <Dawn q={1} frame={frame} />
          <Person x={420} y={1700} s={1.9} frame={frame} act="idle" shirt="#3d7be0" />
          <Ghost x={640} y={1290} r={80} frame={frame} p={p / 0.5} />
          <Ghost x={230} y={900} r={90} frame={frame} p={(p - 0.9) / 0.5} />
          <Ghost x={860} y={900} r={90} frame={frame} p={(p - 1.8) / 0.5} />
        </Stage>
      )}
      {n === 4 && <Stage><rect width="1080" height="1920" fill="#2b1d52" />{['SAAT', 'ALARM', '"SAAT KAÇ?"'].map(cross)}<Dust frame={frame} n={20} col="#8f7fe8" op={0.4} /></Stage>}
      {(n === 5 || n === 6) && (
        <Stage style={cam(p, frame, { push: 0.02, max: 0.1 })}>
          <Office frame={frame} clock={false} />
          <Ghost x={540} y={210} r={92} frame={frame} p={n === 5 ? p / 0.6 : 1} />
          {n === 5 && [0, 1].map((i) => <Person key={i} x={360 + i * 540} y={1470} s={1.05} frame={frame + i * 20} act="idle" shirt={SHIRTS[i + 1]} />)}
          {n === 6 && [0, 1, 2, 3].map(arrive)}
        </Stage>
      )}
      {n === 7 && (
        <Stage>
          <rect width="1080" height="1920" fill="#14102c" />
          <g transform={`translate(540 1100) scale(${1.4 + Math.sin(frame / 12) * 0.04})`} opacity={0.7}><Ghost x={0} y={0} r={230} frame={frame} q={false} /></g>
          <text x="540" y={930 + Math.sin(frame / 9) * 22} textAnchor="middle" fontSize="560" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="16">?</text>
          <Dust frame={frame} n={26} col="#ffd21f" op={0.4} up />
        </Stage>
      )}
      {n === 8 && <Globe lon={-20 + p * 8} lat={20} scale={520 - ease(p / 2) * 140} cy={880} frame={frame} />}
      {n === 9 && (
        <>
          <Globe lon={-10 + p * 40} lat={20} scale={380} cy={880} frame={frame} />
          <Stage>
            {[0, 1, 2].map((i) => { const k = (p * 0.9 + i / 3) % 1; return <circle key={i} cx="540" cy="880" r={200 + k * 520} fill="none" stroke="#39f0a0" strokeWidth="8" opacity={1 - k} />; })}
            {p < 1.2 && <Glitch frame={frame} />}
          </Stage>
        </>
      )}
      {n === 10 && <Globe lon={25 + ease(p / 2.5) * 7} lat={14 + ease(p / 2.5) * 10} scale={380 + ease(p / 3) * 700} cy={880} frame={frame} pin={{ lon: 32.6, lat: 25.7 }} />}

      <BigText t={t} start={s + 0.3} end={at(2)} y={400} lines={[[{ t: 'PAZARTESİ', c: '#ffd21f' }], [{ t: 'SABAHI', c: '#fff' }]]} base={190} />
      {n === 2 && <Chip txt="NÜFUS: MİLYARLARCA" at={at(2) + 0.2} t={t} x={540} y={300} size={54} />}
      <BigText t={t} start={at(3) + 0.4} end={at(4)} y={420} lines={[[{ t: 'ELDE SAAT' }], [{ t: 'YOK!', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(5) + 1.6} end={at(6)} y={420} lines={[[{ t: 'DOKUZ DİYE' }], [{ t: 'BİR ŞEY YOK', c: '#ffd21f' }]]} base={130} />
      <BigText t={t} start={at(6) + 0.3} end={at(7)} y={380} lines={[[{ t: 'GEÇ KALAN: 0' }], [{ t: 'ERKEN GELEN: 0', c: '#ffd21f' }]]} base={110} />
      <BigText t={t} start={at(7) + 0.2} end={at(8)} y={1230} lines={[[{ t: 'YA SAAT HİÇ' }], [{ t: 'İCAT EDİLMESEYDİ?', c: '#ffd21f' }]]} />
      {n === 9 && <Chip txt="▶ SİMÜLASYON 004" at={at(9) + 0.3} t={t} x={540} y={420} size={62} />}
      <BigText t={t} start={at(10) + 0.3} y={400} lines={[[{ t: 'NİL KIYISI' }], [{ t: 'BİNLERCE YIL ÖNCE', c: '#ffd21f' }]]} base={130} />
    </AbsoluteFill>
  );
};
