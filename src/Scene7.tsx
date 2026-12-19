import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt } from './timing';
import { beats, lerp } from './scene';
import { Stage } from './Stage';
import { Burst } from './para';
import { OutputCard, BigText, Chip, clamp, easeOut } from './ui';
import CARDS from './ciktilar.json';
import { Sea, Fish } from './fish';
import { CageTop, SayBubble, rr } from './fish2';
import { TurkeyMap, proj, MUGLA, EGE_COAST, Flag } from './fish3';

const K = '#0a0a0a';
const FONT = "Inter,'DejaVu Sans',sans-serif";
const MAP_Y = 960;

export const Scene7: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { n, p, at } = beats('s7', t, s);
  const zoom = n === 1 ? 1.5 - Math.min(p * 0.18, 0.5) : n === 3 ? 2.2 : 1 + Math.min(p * 0.01, 0.04);
  const cx = n === 3 ? 540 + MUGLA[0] * 1.1 : 540;
  const cy = n === 3 ? MAP_Y + MUGLA[1] * 1.1 : 1000;
  const dots = Math.floor(clamp(p / 4) * EGE_COAST.length);
  const node = (i: number) => clamp((p - i * 0.55) / 0.3);
  return (
    <AbsoluteFill>
      <Stage frame={frame} zoom={zoom} cx={cx} cy={cy} shake={0}>
        <Sea frame={frame} deep={n === 1 ? 0 : 0.1} />

        {/* 1: senin kafesin zincirin ilk halkası: kafes kalabalığı */}
        {n === 1 && (
          <g>
            {Array.from({ length: 12 }, (_, i) => <CageTop key={i} x={200 + (i % 3) * 340 + (Math.floor(i / 3) % 2) * 60} y={500 + Math.floor(i / 3) * 330} r={120} frame={frame + i * 7} count={10} />)}
          </g>
        )}

        {/* 2-3: Türkiye ve Ege kıyısı */}
        {(n === 2 || n === 3) && (
          <g>
            <TurkeyMap x={540} y={MAP_Y} s={1.1} />
            {n === 2 && EGE_COAST.filter((_, i) => i % 7 === 0).map(([lo, la], i) => {
              const [px, py] = proj(lo, la);
              return <text key={i} x={540 + px * 1.1 - 22} y={MAP_Y + py * 1.1 + 14} fontSize="40" opacity={clamp((p - 1 - i * 0.25) / 0.3)}>🐟</text>;
            })}
            {n === 3 && EGE_COAST.slice(0, dots).map(([lo, la], i) => {
              const [px, py] = proj(lo, la);
              return <circle key={i} cx={540 + px * 1.1} cy={MAP_Y + py * 1.1} r="5" fill="#ffd21f" stroke={K} strokeWidth="2" />;
            })}
            {n === 3 && (
              <g transform={`translate(${540 + MUGLA[0] * 1.1} ${MAP_Y + MUGLA[1] * 1.1})`}>
                <circle r="16" fill="#e0342c" stroke={K} strokeWidth="5" />
                <text y="-30" textAnchor="middle" fontSize="40" fontWeight="900" fill="#e0342c" stroke="#fff" strokeWidth="7" paintOrder="stroke fill" fontFamily={FONT}>MUĞLA</text>
              </g>
            )}
          </g>
        )}

        {/* 4: ihracat zincirinin ilk halkası */}
        {n === 4 && (
          <g>
            <path d="M540 560 V1440" stroke="#fff" strokeWidth="12" strokeDasharray="30 16" opacity="0.7" />
            {[{ i: '🐟', l: '1. HALKA: SEN', c: '#ffd21f' }, { i: '🚚', l: 'KARAYOLU', c: '#fff' }, { i: '✈️', l: 'HAVAYOLU', c: '#fff' }, { i: '🍽️', l: 'SOFRA', c: '#fff' }].map((it, i) => (
              <g key={i} transform={`translate(540 ${560 + i * 290}) scale(${easeOut(node(i))})`}>
                <circle r="110" fill="#fff" stroke={i === 0 ? '#ffd21f' : K} strokeWidth={i === 0 ? 16 : 10} />
                <text y="38" textAnchor="middle" fontSize="110">{it.i}</text>
                <text x="140" y="14" fontSize="52" fontWeight="900" fill={it.c} stroke={K} strokeWidth="9" paintOrder="stroke fill" fontFamily={FONT}>{it.l}</text>
              </g>
            ))}
          </g>
        )}

        {/* 5: milli ürün */}
        {n === 5 && (
          <g>
            <Flag x={540} y={700} w={760} frame={frame} />
            <Fish x={540} y={1320} s={1.5} frame={frame} />
            <g transform="translate(700 1250) rotate(-14)" opacity={clamp((p - 1.2) / 0.2)}>
              <circle r="190" fill="none" stroke="#e30a17" strokeWidth="14" /><circle r="168" fill="none" stroke="#e30a17" strokeWidth="5" />
              <text y="16" textAnchor="middle" fontSize="64" fontWeight="900" fill="#e30a17" fontFamily={FONT}>MİLLİ ÜRÜN</text>
            </g>
            <Burst x={700} y={1250} t0={at(5) + 1.2} t={t} />
          </g>
        )}

        {/* 6: pasaport yok, dış ticaret var */}
        {n === 6 && (
          <g>
            <g transform="translate(300 900)">
              <rect x="-150" y="-210" width="300" height="420" rx="22" fill="#14325c" stroke={K} strokeWidth="10" />
              <circle cy="-40" r="70" fill="none" stroke="#ffd21f" strokeWidth="10" /><text y="-14" textAnchor="middle" fontSize="70" fill="#ffd21f">★</text>
              <text y="130" textAnchor="middle" fontSize="40" fontWeight="900" fill="#ffd21f" fontFamily={FONT}>PASAPORT</text>
              <path d="M-190 -250 L190 250 M190 -250 L-190 250" stroke="#e0342c" strokeWidth="26" strokeLinecap="round" opacity={clamp((p - 0.5) / 0.3)} />
            </g>
            <g transform="translate(760 1100)">
              {[0, 1, 2, 3].map((i) => <rect key={i} x={-170 + i * 90} y={-80 - i * 110 * easeOut(clamp((p - 1 - i * 0.25) / 0.5)) } width="70" height={80 + i * 110 * easeOut(clamp((p - 1 - i * 0.25) / 0.5))} fill="#39f0a0" stroke={K} strokeWidth="8" />)}
              <path d="M-190 0 H190" stroke="#fff" strokeWidth="8" />
              <text y="90" textAnchor="middle" fontSize="48" fontWeight="900" fill="#fff" stroke={K} strokeWidth="8" paintOrder="stroke fill" fontFamily={FONT}>DIŞ TİCARET ↑</text>
            </g>
          </g>
        )}

        {/* 7: bu kadar önemli olmak yoruyor */}
        {n === 7 && (
          <g>
            <Fish x={540} y={1100} s={1.8} frame={frame} wag={0.25} mood="worried" />
            <SayBubble x={540} y={700} txt="..." k={(p - 0.6) / 0.3} w={260} size={90} />
          </g>
        )}
      </Stage>
      {n === 1 && <Chip txt="BU İŞ SENİN KAFESİNDE BİTMİYOR" at={at(1) + 0.4} t={t} x={540} y={330} size={46} />}
      {n === 2 && <BigText t={t} start={at(2) + 0.3} end={at(3)} y={330} lines={[[{ t: 'DÜNYANIN EN BÜYÜK ' }], [{ t: 'ÜRETİCİLERİNDEN BİRİ', c: '#ffd21f' }]]} />}
      {n === 3 && <Chip txt="YÜZLERCE KAFES" at={at(3) + 0.4} t={t} x={540} y={330} size={66} />}
      {n === 5 && <BigText t={t} start={at(5) + 0.1} end={at(6)} y={330} lines={[[{ t: 'SEN BİR ' }, { t: 'MİLLİ ÜRÜNSÜN', c: '#ffd21f' }]]} />}
      {n === 6 && <Chip txt="PASAPORT: YOK" at={at(6) + 0.5} t={t} x={540} y={330} size={66} />}
      {n === 7 && <Chip txt="ÖNEMLİ OLMAK YORUCU" at={at(7) + 0.8} t={t} x={540} y={330} size={60} />}
      <OutputCard t={t} at={cardAt('s7')} rows={(CARDS as any).s7} y={330} />
    </AbsoluteFill>
  );
};
