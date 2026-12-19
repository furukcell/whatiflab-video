import React from 'react';
import { AbsoluteFill } from 'remotion';
import { W, cardAt } from './timing';
import { beats, lerp } from './scene';
import { Stage } from './Stage';
import { Emote, Burst } from './para';
import { Person } from './chars';
import { OutputCard, BigText, Chip, clamp, easeOut } from './ui';
import CARDS from './ciktilar.json';
import { Sea, Fish, FishLite } from './fish';
import { Larva, Predator, CageTop, Syringe, SayBubble, rr } from './fish2';

const K = '#0a0a0a';
const FONT = "Inter,'DejaVu Sans',sans-serif";

export const Scene2: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { n, p, at } = beats('s2', t, s);
  const zoom = n === 1 ? 1.12 - Math.min(p * 0.04, 0.1) : 1 + Math.min(p * 0.012, 0.05);
  const shake = n === 4 && p < 0.3 ? 6 : 0;
  const shot = clamp((t - W('s2_05', 'aşı') + 0.6) / 0.6);
  const COLS = 16, ROWS = 8;
  return (
    <AbsoluteFill>
      <Stage frame={frame} zoom={zoom} cx={540} cy={1000} shake={shake}>
        <Sea frame={frame} deep={n === 1 || n === 2 ? 0.25 : 0} />

        {/* 1: geri sarma, 3 milimetrelik larva */}
        {n === 1 && (
          <g>
            <g transform="translate(540 540)">
              <circle r="150" fill="#fff" stroke={K} strokeWidth="12" />
              {Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -128 V-108" stroke={K} strokeWidth="8" strokeLinecap="round" />)}
              <path d="M0 0 L0 -100" stroke={K} strokeWidth="12" strokeLinecap="round" transform={`rotate(${-frame * 9})`} />
              <path d="M0 0 L0 -62" stroke="#e0342c" strokeWidth="14" strokeLinecap="round" transform={`rotate(${-frame * 0.75})`} />
              <circle r="12" fill={K} />
            </g>
            <text x="540" y="800" textAnchor="middle" fontSize="64" fontWeight="900" fill="#fff" opacity={0.6 + 0.4 * Math.sin(frame / 4)} fontFamily={FONT}>◀◀ GERİ SARMA</text>
            <Larva x={540} y={1160} s={2.6} frame={frame} />
            <g transform="translate(540 1420)">
              <path d="M-260 0 H260" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
              {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-260 + i * 40} 0 v${i % 5 === 0 ? 34 : 20}`} stroke="#fff" strokeWidth="6" />)}
              <text y="110" textAnchor="middle" fontSize="70" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="9" paintOrder="stroke fill" fontFamily={FONT}>3 MM</text>
            </g>
            {Array.from({ length: 40 }, (_, i) => <rect key={i} y={i * 48} width="1080" height="6" fill="#000" opacity="0.07" />)}
          </g>
        )}

        {/* 2: dünya seni yemek için sıraya girmiş */}
        {n === 2 && (
          <g>
            <Larva x={280} y={1050} s={1.7} frame={frame} />
            {Array.from({ length: 6 }, (_, i) => <Predator key={i} x={860 + Math.sin(frame / 10 + i) * 8} y={470 + i * 190} s={0.8} flip frame={frame} phase={i} />)}
            <Emote x={330} y={800} t0={at(2) + 0.8} t={t} kind="!?" s={1.6} dur={3} />
          </g>
        )}

        {/* 3: yetişkin olan çok az */}
        {n === 3 && (
          <g transform="translate(540 960)">
            {Array.from({ length: COLS * ROWS }, (_, i) => {
              const cx = (i % COLS - (COLS - 1) / 2) * 56, cy = (Math.floor(i / COLS) - (ROWS - 1) / 2) * 56;
              const alive = i === 70 || p < 0.4 + rr(i) * 2.4;
              if (i === 70) return <circle key={i} cx={cx} cy={cy} r={22 + Math.sin(frame / 5) * 3} fill="#ffd21f" stroke={K} strokeWidth="6" />;
              return alive
                ? <circle key={i} cx={cx} cy={cy} r="15" fill="#bfefff" stroke={K} strokeWidth="4" />
                : <path key={i} d={`M${cx - 9} ${cy - 9} l18 18 M${cx + 9} ${cy - 9} l-18 18`} stroke="#e0342c" strokeWidth="6" strokeLinecap="round" opacity="0.55" />;
            })}
          </g>
        )}

        {/* 4: hayatın ilk piyangosu */}
        {n === 4 && (
          <g>
            <g transform={`translate(540 760) rotate(${-6 + Math.sin(frame / 8) * 2})`}>
              <rect x="-380" y="-170" width="760" height="340" rx="36" fill="#ffd21f" stroke={K} strokeWidth="12" />
              <circle cx="-380" cy="0" r="40" fill="#1b7fb0" /><circle cx="380" cy="0" r="40" fill="#1b7fb0" />
              <text y="-40" textAnchor="middle" fontSize="110" fontWeight="900" fill={K} fontFamily={FONT}>PİYANGO</text>
              <text y="80" textAnchor="middle" fontSize="64" fontWeight="900" fill="#b3261e" fontFamily={FONT}>HAYATTA KALDIN ✓</text>
            </g>
            <Fish x={540} y={1380} s={1.6} frame={frame} />
            <Burst x={540} y={760} t0={at(4) + 0.3} t={t} />
          </g>
        )}

        {/* 5: havuz, aşı */}
        {n === 5 && (
          <g>
            <rect x="160" y="720" width="760" height="620" rx="40" fill="#bfefff" opacity="0.18" stroke="#fff" strokeWidth="12" />
            <text x="540" y="1410" textAnchor="middle" fontSize="48" fontWeight="900" fill="#fff" fontFamily={FONT}>HAVUZ</text>
            <Fish x={460} y={1030} s={1.1} frame={frame} mood={shot > 0.8 ? 'shock' : 'worried'} />
            <Syringe x={lerp(1250, 700, easeOut(shot))} y={1000} s={1.1} rot={-6} plunge={clamp((shot - 0.8) / 0.2)} />
            <Emote x={470} y={760} t0={W('s2_05', 'aşı') + 0.4} t={t} kind="!?" s={1.6} dur={2.4} />
          </g>
        )}

        {/* 6: hasta bir balık bütün kafesi hasta eder */}
        {n === 6 && (
          <g>
            {Array.from({ length: 5 }, (_, i) => {
              const sick = p > 0.5 + Math.abs(i - 2) * 0.7;
              return (
                <g key={i}>
                  <FishLite x={130 + i * 205} y={1000} s={0.95} frame={frame} phase={i} c={sick ? '#9ad45a' : '#c9d4db'} />
                  {sick && <text x={130 + i * 205 + 20} y={900} textAnchor="middle" fontSize="80">🤒</text>}
                </g>
              );
            })}
          </g>
        )}

        {/* 7: çiftçi senin sağlığına dikkat ediyor */}
        {n === 7 && (
          <g>
            <rect x="0" y="1480" width="1080" height="46" fill="#9a6b3a" stroke={K} strokeWidth="8" />
            <Person x={300} y={1480} s={1.8} frame={frame} act="idle" shirt="#3d7be0" hat="cap" mustache />
            <Fish x={760} y={1120} s={1.2} frame={frame} />
            {[0, 1, 2].map((i) => <text key={i} x={700 + i * 60} y={900 - ((frame * 2 + i * 50) % 160)} fontSize="70" textAnchor="middle" opacity={1 - ((frame * 2 + i * 50) % 160) / 160}>❤️</text>)}
          </g>
        )}

        {/* 8: deniz, ağlarla çevrili dev daire */}
        {n === 8 && <CageTop x={540} y={980} r={380} frame={frame} count={30} />}

        {/* 9: sınırsız su, sınırlı alan */}
        {n === 9 && <CageTop x={540} y={1000} r={300} frame={frame} count={34} />}

        {/* 10: kapı yok */}
        {n === 10 && (
          <g>
            <g transform="translate(540 920)">
              <rect x="-130" y="-260" width="260" height="520" rx="16" fill="#c28a52" stroke={K} strokeWidth="10" />
              <circle cx="80" cy="0" r="16" fill="#ffd21f" stroke={K} strokeWidth="5" />
              <path d="M-190 -300 L190 300 M190 -300 L-190 300" stroke="#e0342c" strokeWidth="26" strokeLinecap="round" opacity={clamp((p - 0.3) / 0.3)} />
            </g>
            <Fish x={300} y={1450} s={1.3} frame={frame} mood="worried" />
            <Emote x={330} y={1250} t0={at(10) + 1.4} t={t} kind="?" s={1.6} dur={3} />
          </g>
        )}
      </Stage>
      {n === 1 && <BigText t={t} start={at(1) + 1.2} end={at(2)} y={330} lines={[[{ t: '3 MİLİMETRELİK ' }, { t: 'LARVA', c: '#ffd21f' }]]} />}
      {n === 2 && <BigText t={t} start={at(2) + 0.5} end={at(3)} y={330} lines={[[{ t: 'YEMEK İÇİN ' }, { t: 'SIRADA', c: '#ff5a4a' }]]} />}
      {n === 3 && <Chip txt="YETİŞKİN OLAN: ÇOK AZ" at={at(3) + 1.0} t={t} x={540} y={330} size={58} />}
      {n === 4 && <BigText t={t} start={at(4) + 0.1} end={at(5)} y={330} lines={[[{ t: 'TEBRİKLER', c: '#ffd21f' }]]} />}
      {n === 5 && <Chip txt="AŞI ✓" at={W('s2_05', 'aşı') + 0.8} t={t} x={540} y={330} size={70} />}
      {n === 6 && <BigText t={t} start={at(6) + 0.8} end={at(7)} y={330} lines={[[{ t: 'HASTA BALIK = ' }], [{ t: 'HASTA KAFES', c: '#9ad45a' }]]} />}
      {n === 7 && <Chip txt="SENİN SAĞLIĞIN ÖNCELİK" at={at(7) + 1.0} t={t} x={540} y={330} size={56} />}
      {n === 8 && <Chip txt="YENİ MAHALLEN" at={at(8) + 1.0} t={t} x={540} y={330} size={70} />}
      {n === 9 && <Chip txt="SINIRSIZ SU" at={at(9) + 0.3} t={t} x={540} y={330} size={64} />}
      {n === 9 && <Chip txt="SINIRLI ALAN" at={at(9) + 1.6} t={t} x={540} y={1500} size={64} />}
      {n === 9 && <Chip txt="ÖĞRENCİ EVİ" at={at(9) + 3.0} t={t} x={540} y={1640} size={64} />}
      {n === 10 && <BigText t={t} start={at(10) + 0.3} end={at(10) + 4} y={330} lines={[[{ t: 'KAPI ' }, { t: 'YOK', c: '#ff5a4a' }]]} />}
      <OutputCard t={t} at={cardAt('s2')} rows={(CARDS as any).s2} y={330} />
    </AbsoluteFill>
  );
};
