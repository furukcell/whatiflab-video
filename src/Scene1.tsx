import React from 'react';
import { AbsoluteFill } from 'remotion';
import { W } from './timing';
import { beats, lerp } from './scene';
import { Stage } from './Stage';
import { SimGrid } from './sets2';
import { Typed, Emote, Burst } from './para';
import { BigText, Chip, clamp, easeOut } from './ui';
import { Sea, Fish, School } from './fish';

const K = '#0a0a0a';
const FONT = "Inter,'DejaVu Sans',sans-serif";

export const Scene1: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { n, p, at } = beats('s1', t, s);
  const sim = n >= 6;
  const zoom = n === 3 ? 1 + Math.min(p * 0.1, 0.25) : n === 1 ? 1.05 : 1 + Math.min(p * 0.01, 0.04);
  const shake = n === 3 && p < 0.3 ? 5 : 0;
  const prog = (off: number, dur: number) => clamp((t - at(6) - off) / dur);
  return (
    <AbsoluteFill>
      <Stage frame={frame} zoom={zoom} cx={540} cy={n === 3 ? 900 : 1000} shake={shake}>
        {!sim ? <Sea frame={frame} /> : <SimGrid frame={frame} />}

        {/* 1: ellerin yok, ayakların yok, telefonun yok */}
        {n === 1 && (
          <g>
            <Fish x={540} y={1400} s={1.5} frame={frame} />
            {[
              { k: 'ellerin', x: 200, icon: '✋', l: 'ELLER' },
              { k: 'ayakların', x: 540, icon: '🦶', l: 'AYAK' },
              { k: 'telefonun', x: 880, icon: '📱', l: 'TELEFON' },
            ].map((it, i) => {
              const k = clamp((t - W('s1_01', it.k) + 0.15) / 0.35); if (k <= 0) return null;
              const x = clamp((t - W('s1_01', it.k) - 0.5) / 0.2);
              return (
                <g key={i} transform={`translate(${it.x} 640) scale(${0.5 + 0.5 * easeOut(k)})`} opacity={easeOut(k)}>
                  <circle r="150" fill="#fff" opacity="0.93" stroke={K} strokeWidth="10" />
                  <text y="52" textAnchor="middle" fontSize="150">{it.icon}</text>
                  <text y="230" textAnchor="middle" fontSize="46" fontWeight="900" fill="#fff" stroke={K} strokeWidth="10" paintOrder="stroke fill" fontFamily={FONT}>{it.l}</text>
                  {x > 0 && <path d={`M-125 -125 L${-125 + 250 * x} ${-125 + 250 * x} M125 -125 L${125 - 250 * clamp(x * 1.4 - 0.4)} ${-125 + 250 * clamp(x * 1.4 - 0.4)}`} stroke="#e0342c" strokeWidth="28" strokeLinecap="round" />}
                </g>
              );
            })}
          </g>
        )}

        {/* 2: on bin akraban, hepsi aynı yöne */}
        {n === 2 && <School frame={frame} count={36} />}

        {/* 3: sen bir çipurasın */}
        {n === 3 && (
          <g>
            <Fish x={540} y={1000} s={2.6} frame={frame} />
            <Burst x={540} y={900} t0={at(3) + 0.1} t={t} />
          </g>
        )}

        {/* 4: yirmi dört saat */}
        {n === 4 && (
          <g>
            <g transform="translate(540 860)">
              <circle r="300" fill="#04101c" opacity="0.8" stroke="#39f0a0" strokeWidth="8" />
              <circle r="300" fill="none" stroke="#ffd21f" strokeWidth="22" strokeLinecap="round" strokeDasharray={`${1885 * clamp(p / 2.5)} 1885`} transform="rotate(-90)" />
              <text y="30" textAnchor="middle" fontSize="150" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="9" paintOrder="stroke fill" fontFamily="'DejaVu Sans Mono',monospace">24:00</text>
              <text y="130" textAnchor="middle" fontSize="60" fontWeight="900" fill="#fff" fontFamily={FONT}>SAAT</text>
            </g>
            <Fish x={540} y={1480} s={1.5} frame={frame} mood="worried" />
          </g>
        )}

        {/* 5: menü teaser */}
        {n === 5 && (
          <g>
            <g transform={`translate(540 ${lerp(1300, 760, easeOut(p / 0.6))}) rotate(-3)`}>
              <rect x="-300" y="-330" width="600" height="660" rx="30" fill="#f6ecd2" stroke={K} strokeWidth="10" />
              <text y="-240" textAnchor="middle" fontSize="80" fontWeight="900" fill="#7a3b12" fontFamily="Georgia,serif">MENÜ</text>
              <path d="M-220 -205 H220" stroke="#7a3b12" strokeWidth="6" />
              {['Çorba', 'Salata'].map((r, i) => <text key={r} x="-230" y={-110 + i * 90} fontSize="52" fill="#5a4a38" fontFamily="Georgia,serif">{r}</text>)}
              <rect x="-250" y="50" width="500" height="110" rx="16" fill="#ffd21f" stroke={K} strokeWidth="8" opacity={0.6 + 0.4 * Math.sin(frame / 5)} />
              <text y="124" textAnchor="middle" fontSize="60" fontWeight="900" fill={K} fontFamily={FONT}>ÇİPURA IZGARA</text>
              <text x="230" y="250" textAnchor="end" fontSize="130" fontWeight="900" fill="#e0342c" fontFamily={FONT}>?</text>
            </g>
            <Fish x={300} y={1560} s={1.2} frame={frame} mood="worried" />
            <Emote x={460} y={1440} t0={at(5) + 0.8} t={t} kind="💧" />
          </g>
        )}

        {/* 6: simülasyon başlıyor */}
        {sim && (
          <g transform="translate(90 560)">
            <rect width="900" height="620" rx="30" fill="#04101c" stroke="#39f0a0" strokeWidth="6" opacity="0.92" />
            <Typed x={40} y={90} t={t} at={at(6) + 0.1} cps={22} size={38} lines={['> SİMÜLASYON BAŞLATILIYOR...', '> denek = çipura', '> süre = 24 saat', '> hedef = hayatta_kal', '> menü = ???']} />
            <rect x="40" y="440" width="820" height="34" rx="17" fill="none" stroke="#39f0a0" strokeWidth="5" />
            <rect x="46" y="446" width={808 * prog(0.2, 2.2)} height="22" rx="11" fill="#39f0a0" />
            <text x="450" y="540" textAnchor="middle" fontSize="44" fontWeight="900" fill="#39f0a0" fontFamily="'DejaVu Sans Mono',monospace">{Math.round(100 * prog(0.2, 2.2))}%</text>
          </g>
        )}
      </Stage>
      {n === 1 && <BigText t={t} start={at(1) + 1.2} end={at(2)} y={330} lines={[[{ t: 'HİÇBİR ŞEYİN ' }, { t: 'YOK', c: '#ffd21f' }]]} />}
      {n === 2 && <Chip txt="10.000 AKRABA" at={at(2) + 1.2} t={t} x={540} y={330} size={64} />}
      {n === 3 && <BigText t={t} start={at(3) + 0.2} end={at(4)} y={330} lines={[[{ t: 'SEN BİR ' }, { t: 'ÇİPURASIN', c: '#ffd21f' }]]} />}
      {n === 3 && <Chip txt="Sparus aurata" at={at(3) + 1.0} t={t} x={540} y={1560} size={52} />}
      {n === 4 && <BigText t={t} start={at(4) + 0.4} end={at(5)} y={330} lines={[[{ t: 'HAYATTA ' }, { t: 'KAL', c: '#39f0a0' }]]} />}
      {n === 5 && <BigText t={t} start={at(5) + 2.4} end={at(6)} y={330} lines={[[{ t: 'TEHDİT DEĞİL', c: '#ffd21f' }], [{ t: 'BİLGİLENDİRME' }]]} />}
      {n === 6 && <BigText t={t} start={at(6) + 0.1} end={at(6) + 4} y={330} lines={[[{ t: 'SİMÜLASYON' }], [{ t: 'BAŞLIYOR', c: '#39f0a0' }]]} />}
    </AbsoluteFill>
  );
};
