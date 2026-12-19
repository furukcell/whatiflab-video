import React from 'react';
import { AbsoluteFill } from 'remotion';
import { W, cardAt } from './timing';
import { beats, lerp } from './scene';
import { Stage } from './Stage';
import { Emote } from './para';
import { OutputCard, BigText, Chip, clamp, easeOut } from './ui';
import CARDS from './ciktilar.json';
import { Sea, Fish } from './fish';
import { Levrek, Gull, Plate, SayBubble } from './fish2';

const K = '#0a0a0a';
const FONT = "Inter,'DejaVu Sans',sans-serif";

const Label: React.FC<{ x: number; y: number; txt: string; size?: number; c?: string }> = ({ x, y, txt, size = 64, c = '#fff' }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight="900" fill={c} stroke={K} strokeWidth="9" paintOrder="stroke fill" fontFamily={FONT}>{txt}</text>
);

export const Scene4: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { n, p, at } = beats('s4', t, s);
  const zoom = n === 6 ? 1 + Math.min(p * 0.015, 0.08) : 1 + Math.min(p * 0.012, 0.05);
  const shake = n === 5 && p < 0.3 ? 4 : 0;
  const bub = (id: string, key: string) => (t - W(id, key) + 0.05) / 0.3;
  const wave = (y0: number) => Array.from({ length: 28 }, (_, i) => `${i === 0 ? 'M' : 'L'}${i * 40} ${y0 + Math.sin(i * 0.9 + frame / 8) * 14}`).join(' ');
  return (
    <AbsoluteFill>
      <Stage frame={frame} zoom={zoom} cx={540} cy={1000} shake={shake}>
        <Sea frame={frame} deep={n === 7 ? 0.2 : 0} />
        <defs><pattern id="net" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M0 0 L44 44 M44 0 L0 44" stroke="#e8fbff" strokeWidth="3" opacity="0.55" /></pattern></defs>

        {/* 1: yan kafeste levrekler */}
        {n === 1 && (
          <g>
            <rect x="50" y="700" width="450" height="800" rx="20" fill="url(#net)" stroke="#e8fbff" strokeWidth="9" />
            <rect x="580" y="700" width="450" height="800" rx="20" fill="url(#net)" stroke="#e8fbff" strokeWidth="9" />
            <Fish x={275} y={1100} s={0.95} frame={frame} />
            <Levrek x={805} y={1100} s={0.85} frame={frame} flip phase={2} />
            <Label x={275} y={1600} txt="ÇİPURA" size={56} /><Label x={805} y={1600} txt="LEVREK" size={56} />
          </g>
        )}

        {/* 2: görünmez rekabet */}
        {n === 2 && (
          <g>
            <Fish x={230 + Math.sin(frame / 3) * 6} y={1100} s={1.1} frame={frame} mood="worried" />
            <Levrek x={850 + Math.sin(frame / 3 + 1) * 6} y={1100} s={0.95} frame={frame} flip phase={2} />
            <g transform={`translate(540 1100) scale(${1 + Math.sin(frame / 5) * 0.08})`}>
              <circle r="110" fill="#e0342c" stroke={K} strokeWidth="10" />
              <text y="30" textAnchor="middle" fontSize="90" fontWeight="900" fill="#fff" fontFamily={FONT}>VS</text>
            </g>
          </g>
        )}

        {/* 3: o uzun, sen yassı */}
        {n === 3 && (
          <g>
            <Levrek x={500} y={820} s={1.5} frame={frame} />
            <Fish x={500} y={1300} s={1.5} frame={frame} />
            <g opacity={clamp((p - 0.4) / 0.4)}><Label x={880} y={820} txt="UZUN" size={60} c="#ffd21f" /><Label x={880} y={1310} txt="YASSI" size={60} c="#ffd21f" /></g>
          </g>
        )}

        {/* 4: aynı tabak, yan mahalle */}
        {n === 4 && (
          <g>
            <Plate x={540} y={1000} r={430} />
            <Fish x={400} y={900} s={0.95} frame={frame} mood="worried" wag={0.2} />
            <Levrek x={700} y={1110} s={0.85} frame={frame} flip phase={3} />
          </g>
        )}

        {/* 5: öğle vakti, gölge */}
        {n === 5 && (
          <g>
            <path d={wave(150)} stroke="#fff" strokeWidth="8" fill="none" opacity="0.8" />
            <Gull x={lerp(-200, 1280, clamp(p / 4))} y={230} s={2.1} frame={frame} shadow />
            <Fish x={540} y={1250} s={1.3} frame={frame} mood="shock" />
            <Emote x={640} y={1010} t0={at(5) + 0.9} t={t} kind="!?" s={1.8} dur={3} />
          </g>
        )}

        {/* 6: martı üç şey düşünüyor */}
        {n === 6 && (
          <g>
            <Gull x={540} y={1380} s={2.4} frame={frame} />
            <SayBubble x={540} y={430} txt="KARNIM AÇ" k={bub('s4_06', 'karnım')} w={640} size={64} />
            <SayBubble x={540} y={720} txt="BU BANA YETER" k={bub('s4_06', 'yeter')} w={760} size={64} />
            <SayBubble x={540} y={1010} txt="NEDEN BU KADAR KOLAY?" k={bub('s4_06', 'neden')} w={900} size={58} />
          </g>
        )}

        {/* 7: derine dalış, ağ, martı vazgeçiyor */}
        {n === 7 && (
          <g>
            <path d={wave(150)} stroke="#fff" strokeWidth="8" fill="none" opacity="0.8" />
            <Gull x={540 + Math.max(0, p - 2.2) * 520} y={260 - Math.max(0, p - 2.2) * 90} s={1.8} frame={frame} flip={false} />
            <Fish x={540} y={lerp(600, 1250, easeOut(p / 1.4))} s={1.2} frame={frame} mood="worried" />
            <rect x="0" y="1520" width="1080" height="300" fill="url(#net)" stroke="#e8fbff" strokeWidth="9" />
            <Label x={540} y={1700} txt="AĞ" size={110} c="#ffd21f" />
          </g>
        )}

        {/* 8: "3 saniye" efsane */}
        {n === 8 && (
          <g transform="translate(540 900)">
            <Label x={0} y={60} txt="3 SANİYE" size={230} />
            <path d="M-420 -120 L420 220 M420 -120 L-420 220" stroke="#e0342c" strokeWidth="30" strokeLinecap="round" opacity={clamp((p - 0.5) / 0.3)} />
            <g transform="translate(60 320) rotate(-8)" opacity={clamp((p - 1.6) / 0.2)}>
              <rect x="-280" y="-80" width="560" height="160" rx="16" fill="none" stroke="#e0342c" strokeWidth="16" />
              <text y="34" textAnchor="middle" fontSize="110" fontWeight="900" fill="#e0342c" fontFamily={FONT}>EFSANE</text>
            </g>
          </g>
        )}

        {/* 9: haftalarca hatırlıyor, martı da seni */}
        {n === 9 && (
          <g>
            {Array.from({ length: 7 }, (_, i) => {
              const k = easeOut(clamp((p - i * 0.25) / 0.3));
              const x = 190 + (i % 4) * 233, y = 760 + Math.floor(i / 4) * 250;
              return (
                <g key={i} transform={`translate(${x} ${y}) scale(${k})`}>
                  <rect x="-95" y="-95" width="190" height="190" rx="22" fill="#fff" stroke={K} strokeWidth="8" />
                  <rect x="-95" y="-95" width="190" height="52" rx="22" fill="#e0342c" stroke={K} strokeWidth="8" />
                  <text y="62" textAnchor="middle" fontSize="92" fontWeight="900" fill={K} fontFamily={FONT}>{i + 1}</text>
                </g>
              );
            })}
            <Label x={540} y={1330} txt="HAFTALARCA" size={110} c="#ffd21f" />
            <Gull x={900} y={1560} s={1.4} frame={frame} flip />
            <text x="840" y="1470" fontSize="90" textAnchor="middle" opacity={clamp((p - 2.2) / 0.3)}>👀</text>
          </g>
        )}
      </Stage>
      {n === 1 && <Chip txt="AYNI ÇİFTLİK • AYNI SU • AYNI YEM" at={at(1) + 0.6} t={t} x={540} y={330} size={48} />}
      {n === 2 && <Chip txt="GÖRÜNMEZ REKABET" at={at(2) + 0.4} t={t} x={540} y={330} size={66} />}
      {n === 4 && <Chip txt="YAN MAHALLE" at={at(4) + 2.2} t={t} x={540} y={330} size={76} />}
      {n === 5 && <BigText t={t} start={at(5) + 0.3} end={at(6)} y={330} lines={[[{ t: 'KANATLI. ' }, { t: 'HIZLI.', c: '#ff5a4a' }]]} />}
      {n === 7 && <Chip txt="MARTI VAZGEÇİYOR" at={at(7) + 2.4} t={t} x={540} y={330} size={64} />}
      {n === 8 && <BigText t={t} start={at(8) + 0.2} end={at(9)} y={330} lines={[[{ t: 'BALIĞIN HAFIZASI' }]]} />}
      {n === 9 && <BigText t={t} start={at(9) + 3.0} end={at(9) + 9} y={330} lines={[[{ t: 'MARTI DA SENİ ' }], [{ t: 'HATIRLIYOR OLABİLİR', c: '#ffd21f' }]]} />}
      <OutputCard t={t} at={cardAt('s4')} rows={(CARDS as any).s4} y={330} />
    </AbsoluteFill>
  );
};
