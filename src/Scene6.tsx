import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L, cardAt } from './timing';
import { Office, CityDay } from './sets';
import { Person, Zzz } from './chars';
import { BigText, Chip, OutputCard, Bubble, clamp, ease, easeOut } from './ui';
import { cam, shake, Dust, Ghost, Pitch, Stamp } from './fx';
import CARDS from './ciktilar.json';

const K = '#0a0a0a';
const SH = ['#e0524a', '#3d7be0', '#49a86a', '#e8a93a', '#8a5a8f'];

export const Scene6: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const at = (n: number) => L(`s6_${String(n).padStart(2, '0')}`).start - 0.1;
  let n = 1;
  for (let i = 2; i <= 14; i++) if (t >= at(i)) n = i;
  const p = Math.max(0, t - (n === 1 ? s : at(n)));
  const sh = shake(t, at(9) + 0.2, 16, 0.8);
  const day = Math.min(3, 1 + Math.floor(p / 1.6));
  const players = (flipAt: number) => [0, 1, 2, 3, 4, 5].map((i) => (
    <Person key={i} x={540 + Math.sin(frame / (20 + i * 3) + i * 1.7) * 380} y={1330 + (i % 3) * 55} s={0.62} frame={frame + i * 5} act="walk" shirt={i < 3 ? '#e0524a' : '#3d7be0'} flip={Math.cos(frame / (20 + i * 3) + i * 1.7) < 0} />
  ));
  const queue = Array.from({ length: 11 }, (_, i) => <Person key={i} x={120 + i * 85} y={1620 + (i % 2) * 38} s={0.72} frame={frame + i * 4} act="idle" shirt={SH[i % 5]} flip />);

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={cam(p, frame, { push: 0.025, max: 0.13, extra: `translate(${sh.x}px, ${sh.y}px)` })}>
        {n === 1 && <g><CityDay frame={frame} /><Person x={540} y={1700} s={1.7} frame={frame} act="walk" shirt="#3d7be0" tie /></g>}
        {n >= 2 && n <= 6 && (
          <g>
            <Office frame={frame} clock={false} />
            {n === 2 && [0, 1, 2].map((i) => <Person key={i} x={230 + i * 310} y={1480} s={1.0} frame={frame + i * 20} act="idle" shirt={SH[i]} tie />)}
            {(n === 3 || n === 4) && <Ghost x={540} y={n === 3 ? 560 : 210} r={n === 3 ? 230 : 92} frame={frame} p={n === 3 ? p / 0.5 : 1} />}
            {n === 4 && (
              <g transform={`translate(540 900) scale(${easeOut(p / 0.4)})`}>
                <rect x="-420" y="-170" width="840" height="340" rx="46" fill="#fff" stroke={K} strokeWidth="10" />
                <text y="-60" textAnchor="middle" fontSize="54" fontWeight="900" fill="#3d7be0">TOPLANTI DAVETİ</text>
                <text y="60" textAnchor="middle" fontSize="92" fontWeight="900" fill={K}>BUGÜN BİR ARA</text>
              </g>
            )}
            {n === 5 && [0, 1, 2, 3, 4].map((i) => { const k = clamp((t - at(5) - i * 1.05) / 1.4); return <Person key={i} x={-100 + k * (200 + i * 190)} y={1540 + (i % 2) * 40} s={1.0} frame={frame + i * 7} act={k < 1 ? 'walk' : 'idle'} shirt={SH[i]} />; })}
            {n === 6 && [0, 1, 2, 3, 4].map((i) => <g key={i}><Person x={150 + i * 195} y={1540 + (i % 2) * 40} s={1.0} frame={frame + i * 7} act={day >= 2 && i % 2 ? 'sleep' : 'idle'} shirt={SH[i]} />{day >= 2 && i % 2 === 1 && <Zzz x={190 + i * 195} y={1220} frame={frame + i * 9} s={0.8} />}</g>)}
          </g>
        )}
        {n >= 7 && n <= 9 && (
          <g>
            <Pitch frame={frame} />
            {n === 7 && <g>{players(0)}<Person x={880} y={1420} s={0.8} frame={frame} act="angry" shirt="#111" /></g>}
            {n === 8 && <g>{players(0)}{[0, 1, 2].map((i) => <Person key={i} x={200 + i * 340} y={1860} s={0.8} frame={frame + i * 6} act="wave" shirt={SH[i]} />)}<Bubble x={380} y={560} lines={['KAÇ DAKİKA', 'KALDI?']} p={p} w={640} fs={68} /><Bubble x={720} y={900} lines={['YETERİNCE', 'KALDI.']} p={p - 1.6} w={640} fs={68} /></g>}
            {n === 9 && <g>{[0, 1, 2, 3].map((i) => <Person key={i} x={300 + (i % 2) * 150 + (i > 1 ? 250 : 0) + Math.sin(frame / 2 + i) * 6} y={1500 + (i % 2) * 40} s={0.95} frame={frame + i} act="angry" shirt={i < 2 ? '#e0524a' : '#3d7be0'} flip={i % 2 === 1} />)}<Stamp p={p - 0.4} txt="UZATMA KAVGASI" y={900} col="#e0342c" rot={-8} /></g>}
          </g>
        )}
        {n === 10 && (
          <g>
            <CityDay frame={frame} />
            <rect x="620" y="1050" width="420" height="400" fill="#fff" stroke={K} strokeWidth="9" /><path d="M780 1160 H880 M830 1110 V1210" stroke="#e0342c" strokeWidth="26" />
            {queue}
            <Bubble x={420} y={640} lines={['SABAH GELİN.']} p={p} w={720} fs={84} />
          </g>
        )}
        {n >= 11 && (
          <g>
            <rect width="1080" height="1920" fill={n === 14 ? '#2a1015' : '#2b1d52'} />
            {n === 11 && <Stamp p={p - 0.3} txt="BAHANE" y={900} col="#e0342c" rot={-6} />}
            {n === 12 && <g><Bubble x={540} y={720} lines={['GEÇ KALDIM!']} p={p} crossed={p > 1.0} w={780} fs={96} /><text x="540" y={1250 + Math.sin(frame / 8) * 16} textAnchor="middle" fontSize="360" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="14" opacity={clamp((p - 2) / 0.5)}>?</text></g>}
            {n === 13 && <g><Person x={540} y={1700} s={1.7} frame={frame} act="sleep" shirt="#3d7be0" /><Zzz x={620} y={1250} frame={frame} s={1.4} /><Bubble x={540} y={620} lines={['YOLDAYIM.']} p={p} w={700} fs={100} /></g>}
            {n === 14 && <g><Person x={540} y={1700} s={1.7} frame={frame} act="sleep" shirt="#3d7be0" /><Stamp p={p - 0.4} txt="DOĞRU DEĞİL" y={820} col="#e0342c" /></g>}
          </g>
        )}
        <Dust frame={frame} n={8} col="#fff" op={0.25} />
      </svg>
      {n === 1 && <Chip txt="2026" at={s + 0.4} t={t} x={540} y={330} size={90} />}
      {n === 2 && <Chip txt="TESLİM TARİHİ: VAR" at={at(2) + 1.0} t={t} x={540} y={400} size={56} />}
      {n === 3 && <BigText t={t} start={at(3) + 0.6} end={at(4)} y={1000} lines={[[{ t: 'DUVARDA' }], [{ t: 'SAAT YOK', c: '#ffd21f' }]]} />}
      {n === 6 && <Chip txt={`GÜN ${day}`} at={at(6)} t={t} x={540} y={330} size={88} col={day === 3 ? '#ff6a5a' : '#ffd21f'} />}
      <BigText t={t} start={at(7) + 0.4} end={at(8)} y={420} lines={[[{ t: 'MAÇ' }], [{ t: 'BİTMİYOR', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(10) + 0.4} end={at(11)} y={1040} lines={[[{ t: 'YÜZLERCE' }], [{ t: 'KİŞİ', c: '#ffd21f' }]]} base={120} />
      <OutputCard t={t} at={cardAt('s6')} rows={(CARDS as any).s6} />
    </AbsoluteFill>
  );
};
