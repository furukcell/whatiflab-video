import React from 'react';
import { AbsoluteFill } from 'remotion';
import { W, cardAt } from './timing';
import { beats, lerp } from './scene';
import { Stage } from './Stage';
import { Emote } from './para';
import { Person } from './chars';
import { OutputCard, BigText, Chip, clamp, easeOut } from './ui';
import CARDS from './ciktilar.json';
import { Sea, FishLite } from './fish';
import { CageTop, SchoolX, SayBubble, rr } from './fish2';
import { Sky, FloatCage, Bolt, Gauge } from './fish3';

const K = '#0a0a0a';
const FONT = "Inter,'DejaVu Sans',sans-serif";

export const Scene5: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { n, p, at } = beats('s5', t, s);
  const flash = n === 2 && frame % 70 < 4;
  const shake = n === 2 ? 6 : 0;
  const zoom = 1 + Math.min(p * 0.012, 0.05);
  const tilt = n === 1 ? Math.sin(frame / 14) * 2 : n === 2 ? Math.sin(frame / 7) * 8 : 0;
  const cup = (i: number) => clamp((t - W('s5_09', 'kahve') - 0.6 - i * 0.5) / 0.3);
  return (
    <AbsoluteFill>
      <Stage frame={frame} zoom={zoom} cx={540} cy={1000} shake={shake}>
        {/* 1-2: yüzeyde rüzgâr ve fırtına */}
        {(n === 1 || n === 2) && (
          <g>
            <Sky frame={frame} mood={n === 1 ? 'day' : 'storm'} amp={n === 1 ? 20 : 60} />
            <FloatCage x={540} y={760 + Math.sin(frame / 10) * (n === 2 ? 40 : 10)} w={700} depth={800} tilt={tilt} />
            {[0, 1, 2, 3, 4, 5].map((i) => <FishLite key={i} x={300 + rr(i) * 460} y={1000 + rr(i + 9) * 300} s={0.45} frame={frame} phase={i} />)}
            {Array.from({ length: n === 2 ? 26 : 9 }, (_, i) => <path key={i} d={`M${((rr(i) * 1400 - frame * (14 + rr(i + 3) * 10)) % 1500 + 1500) % 1500 - 200} ${200 + rr(i + 8) * 500} h${120 + rr(i + 2) * 120}`} stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.6" />)}
            {n === 2 && <Bolt x={820} y={60} s={1.4} />}
            {flash && <rect width="1080" height="1920" fill="#fff" opacity="0.55" />}
          </g>
        )}

        {/* 3: derinde sessizlik, sürü aşağı iniyor */}
        {n === 3 && (
          <g>
            <Sea frame={frame} deep={0.3} />
            <path d={Array.from({ length: 28 }, (_, i) => `${i === 0 ? 'M' : 'L'}${i * 40} ${120 + Math.sin(i * 0.9 + frame / 6) * 50}`).join(' ')} stroke="#fff" strokeWidth="14" fill="none" opacity="0.8" />
            <SchoolX frame={frame} count={34} top={800} bottom={1500} dy={lerp(-350, 0, easeOut(p / 4))} speed={0.5} />
          </g>
        )}

        {/* 4: aynı anda aynı derinliğe */}
        {n === 4 && (
          <g>
            <Sea frame={frame} deep={0.4} />
            {[0, 1, 2].map((r) => Array.from({ length: 6 }, (_, c) => <FishLite key={`${r}${c}`} x={140 + c * 165 + Math.sin(frame / 18) * 10} y={lerp(700, 1000, easeOut(p / 2)) + r * 150} s={0.5} frame={frame} phase={r * 6 + c} />))}
            <path d="M40 700 V1500" stroke="#fff" strokeWidth="6" strokeDasharray="12 12" opacity="0.6" />
            <text x="50" y="1560" fontSize="44" fontWeight="900" fill="#fff" stroke={K} strokeWidth="8" paintOrder="stroke fill" fontFamily={FONT}>▼ DERİN</text>
          </g>
        )}

        {/* 5: korunaklı koy (yukarıdan harita) */}
        {n === 5 && (
          <g>
            <rect width="1080" height="1920" fill="#1b7fb0" />
            <path d="M0 0 H1080 V1000 Q1000 1100 900 900 Q800 700 700 640 Q540 580 380 640 Q280 700 180 900 Q80 1100 0 1000 Z" fill="#d9c58f" stroke={K} strokeWidth="10" />
            <path d="M0 1000 Q80 1100 180 900 Q280 700 380 640 Q540 580 700 640 Q800 700 900 900 Q1000 1100 1080 1000" fill="none" stroke="#fff" strokeWidth="10" opacity="0.7" strokeDasharray="22 16" />
            <CageTop x={540} y={860} r={130} frame={frame} count={14} />
            {[0, 1, 2].map((i) => <text key={i} x={((frame * 8 + i * 300) % 1300) - 100} y={1340 + i * 120 - ((frame * 4 + i * 300) % 1300) * 0.25} fontSize="110" fill="#fff" opacity="0.8" textAnchor="middle" transform={`rotate(-20 0 0)`}>➤</text>)}
          </g>
        )}

        {/* 6: akşam, oksijen */}
        {n === 6 && (
          <g>
            <Sky frame={frame} mood="dusk" amp={10} />
            <FloatCage x={540} y={760} w={700} depth={500} />
            <Gauge x={540} y={1450} r={250} v={lerp(1, 0.3, clamp(p / 4))} label="O₂" />
          </g>
        )}

        {/* 7: gece, kalabalık, oksijen düşüyor */}
        {n === 7 && (
          <g>
            <Sea frame={frame} deep={0.85} />
            {Array.from({ length: 60 }, (_, i) => <FishLite key={i} x={140 + rr(i) * 640 + Math.sin(frame / 12 + i) * 14} y={700 + rr(i + 20) * 700} s={0.4} frame={frame} phase={i} />)}
            <rect x="930" y="500" width="70" height="900" rx="20" fill="#04101c" stroke="#fff" strokeWidth="6" />
            <rect x="936" y={500 + 888 * (1 - lerp(0.65, 0.2, clamp(p / 6)))} width="58" height={888 * lerp(0.65, 0.2, clamp(p / 6))} rx="14" fill={p > 3 ? '#e0342c' : '#ffd21f'} />
            <text x="965" y="1470" textAnchor="middle" fontSize="48" fontWeight="900" fill="#fff" fontFamily={FONT}>O₂</text>
          </g>
        )}

        {/* 8: gece nöbeti */}
        {n === 8 && (
          <g>
            <Sky frame={frame} mood="night" amp={8} seaTop={800} />
            <rect x="120" y="800" width="840" height="40" fill="#8a6a3a" stroke={K} strokeWidth="8" />
            <Person x={380} y={800} s={1.7} frame={frame} act="idle" shirt="#e0623d" hat="cap" mustache />
            <circle cx="700" cy="700" r="170" fill="#ffd21f" opacity={0.25 + 0.05 * Math.sin(frame / 6)} /><circle cx="700" cy="700" r="40" fill="#ffe28a" stroke={K} strokeWidth="6" />
            {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={300 + rr(i) * 480} cy={1900 - ((frame * (2 + rr(i + 4) * 2) + rr(i + 8) * 1000) % 1000)} r={6 + rr(i + 12) * 10} fill="none" stroke="#fff" strokeWidth="3" opacity="0.5" />)}
          </g>
        )}

        {/* 9: uykusuz adam ve kahve */}
        {n === 9 && (
          <g>
            <Sky frame={frame} mood="night" amp={6} seaTop={1500} />
            <rect x="0" y="1500" width="1080" height="46" fill="#8a6a3a" stroke={K} strokeWidth="8" />
            <Person x={340} y={1500} s={2.3} frame={frame} act="idle" shirt="#e0623d" hat="cap" mustache />
            <SayBubble x={540} y={520} txt="10.000 CAN" k={(p - 0.3) / 0.3} w={620} size={72} />
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${760 + i * 90} ${1440 - cup(i) * 0}) scale(${easeOut(cup(i))})`}>
                <path d="M-34 -60 H34 L28 0 H-28 Z" fill="#fff" stroke={K} strokeWidth="6" strokeLinejoin="round" /><path d="M34 -48 q30 8 0 36" fill="none" stroke={K} strokeWidth="6" />
                <path d={`M-10 -80 q-10 -20 0 -36 M12 -80 q10 -20 0 -36`} stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.7" />
              </g>
            ))}
          </g>
        )}
      </Stage>
      {n === 1 && <BigText t={t} start={at(1) + 0.3} end={at(2)} y={330} lines={[[{ t: 'RÜZGÂR ' }, { t: 'ÇIKIYOR', c: '#ffd21f' }]]} />}
      {n === 2 && <BigText t={t} start={at(2) + 0.9} end={at(3)} y={1500} lines={[[{ t: 'YÜZEYDE ' }, { t: 'KIYAMET', c: '#ff5a4a' }]]} />}
      {n === 3 && <Chip txt="DERİNDE: SESSİZLİK" at={at(3) + 0.6} t={t} x={540} y={330} size={62} />}
      {n === 4 && <BigText t={t} start={at(4) + 1.6} end={at(5)} y={330} lines={[[{ t: '"BEN YUKARIDA' }], [{ t: 'KALAYIM" DEMEYEN YOK', c: '#ffd21f' }]]} />}
      {n === 5 && <Chip txt="KORUNAKLI KOY" at={at(5) + 0.4} t={t} x={540} y={330} size={72} />}
      {n === 6 && <BigText t={t} start={at(6) + 1.6} end={at(7)} y={330} lines={[[{ t: 'YENİ SORUN: ' }, { t: 'OKSİJEN', c: '#39f0ff' }]]} />}
      {n === 7 && <Chip txt="KALABALIK MESELESİ" at={at(7) + 3.4} t={t} x={540} y={330} size={62} />}
      {n === 8 && <Chip txt="GECE NÖBETİ" at={at(8) + 0.4} t={t} x={540} y={330} size={72} />}
      {n === 9 && <BigText t={t} start={at(9) + 2.2} end={at(9) + 9} y={330} lines={[[{ t: 'VE O ADAM ' }], [{ t: 'KAHVE İÇİYOR', c: '#ffd21f' }]]} />}
      <OutputCard t={t} at={cardAt('s5')} rows={(CARDS as any).s5} y={330} />
    </AbsoluteFill>
  );
};
