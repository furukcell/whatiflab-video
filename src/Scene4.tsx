import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt, L } from './timing';
import { Stage } from './Stage';
import { Person, K, line } from './chars';
import { Stamp } from './fx';
import { Chip, OutputCard, clamp, easeOut } from './ui';
import { Sky, Stars, Thermo, Snow, Frost, Turbine, Txt, FS } from './gunes';
import { cur } from './gutil';
import CARDS from './ciktilar.json';

const Loaf: React.FC<{ x: number; y: number }> = ({ x, y }) => <ellipse cx={x} cy={y} rx="46" ry="26" fill="#d9a15a" stroke={K} strokeWidth="5" />;

export const Scene4: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { id, p, d } = cur('s4', t, s);
  const ln = (k: string) => L(k).start;
  const cold = id === 's4_01' ? 0.3 : 0.7;
  return (
    <AbsoluteFill>
      <Stage frame={frame} cy={1000}>
        <Sky id="sk4" top="#030612" low="#10264d" />
        <Stars frame={frame} op={0.8} />
        <rect x="-10" y="1450" width="1100" height="500" fill="#d6e6f2" stroke={K} strokeWidth="7" />
        <Snow frame={frame} n={50} op={id === 's4_01' ? 0.3 : 1} />

        {id === 's4_01' && (
          <g>
            <rect x="170" y="420" width="740" height="780" rx="36" fill="#fff" stroke={K} strokeWidth="10" />
            <rect x="170" y="420" width="740" height="130" rx="36" fill="#e0342c" stroke={K} strokeWidth="10" />
            <Txt x={540} y={520} t="1 HAFTA" s={84} />
            {Array.from({ length: 7 }, (_, i) => { const x = 250 + (i % 4) * 190, y = 680 + Math.floor(i / 4) * 230, k = clamp((p - 0.3 - i * 0.18) / 0.2); return <g key={i}><rect x={x - 70} y={y - 70} width="140" height="140" rx="20" fill="#eef4fa" stroke={K} strokeWidth="6" /><text x={x} y={y + 24} textAnchor="middle" fontSize="70" fontWeight="900" fill={K} fontFamily={FS}>{i + 1}</text>{k > 0 && <path d={`M${x - 60} ${y - 60} L${x - 60 + 120 * k} ${y - 60 + 120 * k} M${x + 60} ${y - 60} L${x + 60 - 120 * k} ${y - 60 + 120 * k}`} stroke="#e0342c" strokeWidth="14" strokeLinecap="round" />}</g>; })}
          </g>
        )}
        {id === 's4_02' && (
          <g>
            <Thermo x={540} y={300} temp={15 - 36 * clamp(p / d)} s={1.0} />
            <Chip txt="0°C = DONMA NOKTASI" at={ln('s4_02') + d * 0.35} t={t} x={540} y={240} col="#9fd8ff" size={50} />
          </g>
        )}
        {id === 's4_04' && (
          <g>
            <Turbine x={540} y={1450} s={2.3} ang={720 * (1 - Math.exp(-p / 1.6))} />
            <Chip txt="RÜZGÂRI YAPAN: GÜNEŞ" at={ln('s4_04') + d * 0.5} t={t} x={540} y={330} col="#ffd21f" size={54} />
          </g>
        )}
        {id === 's4_05' && (
          <g>
            <rect x="110" y="560" width="860" height="560" rx="20" fill="#8a6a4a" stroke={K} strokeWidth="9" />
            {[0, 1].map((r) => <rect key={r} x="130" y={760 + r * 180} width="820" height="16" fill="#5a3d28" />)}
            {Array.from({ length: 12 }, (_, i) => { const r = Math.floor(i / 6), c = i % 6; return clamp((p - 0.4 - i * 0.12) / 0.3) < 1 ? <Loaf key={i} x={220 + c * 128} y={730 + r * 180} /> : null; })}
            {[0, 1, 2].map((i) => <Person key={i} x={clamp(p / 2.4) * (200 + i * 40) + 90 + i * 330 - 140} y={1590} s={1.2} frame={frame + i * 7} act="walk" shirt={['#e0623d', '#3da86b', '#a23de0'][i]} hair={i !== 1} />)}
            <Chip txt="EKMEK: 0" at={ln('s4_05') + d * 0.7} t={t} x={540} y={400} col="#ff5a4a" size={80} />
          </g>
        )}
        {id === 's4_06' && (
          <g>
            <g transform="translate(300 880)"><rect x="-70" y="-120" width="140" height="240" rx="18" fill="#3da86b" stroke={K} strokeWidth="8" /><rect x="-30" y="-150" width="60" height="30" rx="8" fill="#cfd5dc" stroke={K} strokeWidth="6" /><text y="20" textAnchor="middle" fontSize="48" fontWeight="900" fill="#fff" fontFamily={FS}>PİL</text></g>
            <g transform="translate(780 880)"><rect x="-110" y="-60" width="220" height="120" rx="12" fill="#e0342c" stroke={K} strokeWidth="8" /><rect x="-90" y="-40" width="180" height="80" rx="6" fill="#ffd21f" /><text y="18" textAnchor="middle" fontSize="42" fontWeight="900" fill={K} fontFamily={FS}>KİBRİT</text></g>
            <g transform="translate(300 880) scale(0.45)"><Stamp p={(p - 0.6) / 0.5} txt="BİTTİ" x={0} y={0} /></g>
            <g transform="translate(780 880) scale(0.45)"><Stamp p={(p - d * 0.4) / 0.5} txt="BİTTİ" x={0} y={0} /></g>
            <g transform="translate(540 1230)" opacity={clamp((p - d * 0.7) / 0.3)}><rect x="-130" y="-34" width="260" height="68" rx="34" fill="#8a5a2a" stroke={K} strokeWidth="8" /><circle cx="-130" cy="0" r="34" fill="#c9985a" stroke={K} strokeWidth="6" /><Txt x={0} y={-70} t="ODUN?" s={64} c="#ffd21f" /></g>
          </g>
        )}
        {id === 's4_07' && (
          <g>
            <rect x="140" y="600" width="360" height="460" rx="30" fill="#e9eef3" stroke={K} strokeWidth="10" />
            <path d={`M320 ${980} Q250 ${900} 320 ${820 - Math.sin(frame / 3) * 14} Q390 ${900} 320 980 Z`} fill="#3da3ff" stroke={K} strokeWidth="6" />
            <Txt x={320} y={690} t="KOMBİ" s={50} />
            <g transform={`translate(${760 + (1 - easeOut((p - 0.6) / 0.4)) * 700} 830) rotate(${-6})`}><rect x="-170" y="-250" width="340" height="500" rx="14" fill="#fff" stroke={K} strokeWidth="9" /><rect x="-170" y="-250" width="340" height="80" rx="14" fill="#e0342c" stroke={K} strokeWidth="9" /><text y="-192" textAnchor="middle" fontSize="48" fontWeight="900" fill="#fff" fontFamily={FS}>FATURA</text>{[0, 1, 2, 3].map((i) => <rect key={i} x="-120" y={-110 + i * 60} width={200 - i * 20} height="20" rx="8" fill="#cfd5dc" />)}<text y="170" textAnchor="middle" fontSize="60" fontWeight="900" fill="#e0342c" fontFamily={FS}>GELDİ</text></g>
          </g>
        )}
        {id === 's4_08' && (() => {
          const w = clamp(p / d);
          return (
            <g>
              <circle cx="540" cy="520" r="110" fill="#ffd84a" opacity="0.25" stroke="#ffd84a" strokeWidth="8" strokeDasharray="10 10" />
              <path d="M450 430 L630 610 M630 430 L450 610" stroke="#e0342c" strokeWidth="22" strokeLinecap="round" />
              <path d="M440 1450 L460 1180 H620 L640 1450 Z" fill="#b8643a" stroke={K} strokeWidth="9" />
              <path d={`M540 1180 Q540 ${1000 + w * 70} ${540 + w * 70} ${850 + w * 150}`} fill="none" stroke="#3f9a45" strokeWidth="14" strokeLinecap="round" />
              {[[-1, 0], [1, 1], [-1, 2]].map(([sd, i]) => <path key={i} transform={`translate(540 ${1110 - i * 90}) rotate(${sd * (30 + w * 70)})`} d="M0 0 Q60 -30 130 0 Q60 30 0 0 Z" fill={w > 0.5 ? '#8a6a3a' : '#4cb050'} stroke={K} strokeWidth="6" />)}
            </g>
          );
        })()}
      </Stage>
      <Frost k={id === 's4_02' ? clamp(p / d) : cold * 0.8} />
      <OutputCard t={t} at={cardAt('s4')} rows={(CARDS as any).s4} />
    </AbsoluteFill>
  );
};
