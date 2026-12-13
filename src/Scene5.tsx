import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt, L } from './timing';
import { Stage } from './Stage';
import { K } from './chars';
import { Chip, OutputCard, Bubble, clamp, easeOut } from './ui';
import { Sky, Stars, Snow, Frost, Tree, Fox, Crow, Txt, FS } from './gunes';
import { cur } from './gutil';
import CARDS from './ciktilar.json';

const CHAIN = ['🌱', '🐇', '🦊', '🦅'];

export const Scene5: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { id, p, d } = cur('s5', t, s);
  const ln = (k: string) => L(k).start;
  const field = ['s5_07', 's5_08', 's5_09', 's5_10'].includes(id);
  const foxX = id === 's5_08' ? 260 - p * 70 : id === 's5_09' ? 150 : id === 's5_10' ? 120 : 260;
  return (
    <AbsoluteFill>
      <Stage frame={frame} cy={1000}>
        <Sky id="sk5" top="#0a1426" low="#2a3a58" />
        <Stars frame={frame} op={0.7} />
        <rect x="-10" y="1450" width="1100" height="500" fill={field ? '#d6e6f2' : '#5a4a3a'} stroke={K} strokeWidth="7" />
        {field && <Snow frame={frame} n={45} />}

        {id === 's5_01' && (
          <g>
            {[120, 330, 540, 750, 960].map((x, i) => <Tree key={i} x={x} y={1450} s={0.9 + (i % 2) * 0.15} k={clamp(p / d * 1.15)} />)}
            <Chip txt="1 AY SONRA" at={ln('s5_01')} t={t} x={540} y={400} col="#ffd21f" size={76} />
          </g>
        )}
        {id === 's5_02' && (
          <g>
            {CHAIN.map((em, i) => {
              const x = 150 + i * 260, dead = clamp((p - (0.15 + i * 0.2) * d) / 0.25);
              return (
                <g key={i}>
                  {i > 0 && <path d={`M${x - 170} 820 H${x - 100}`} stroke="#fff" strokeWidth="10" strokeLinecap="round" opacity={0.8} />}
                  <circle cx={x} cy="820" r="92" fill={dead > 0.5 ? '#4a5568' : '#fff'} stroke={K} strokeWidth="8" />
                  <text x={x} y="860" textAnchor="middle" fontSize="110" opacity={1 - dead * 0.6}>{em}</text>
                  {dead > 0 && <path d={`M${x - 70} 750 L${x + 70} 890 M${x + 70} 750 L${x - 70} 890`} stroke="#e0342c" strokeWidth="18" strokeLinecap="round" opacity={dead} />}
                </g>
              );
            })}
            <Chip txt="ZİNCİRİN BAŞI: GÜNEŞ" at={ln('s5_02') + 0.3} t={t} x={540} y={560} col="#ffd21f" size={58} />
          </g>
        )}
        {id === 's5_04' && (
          <g>
            <circle cx="540" cy="820" r="240" fill="none" stroke="#1f6a4d" strokeWidth="46" />
            <path d="M540 580 A240 240 0 1 1 539 580" fill="none" stroke="#39f0a0" strokeWidth="46" strokeLinecap="round" />
            <text x="540" y="900" textAnchor="middle" fontSize="230" fontWeight="900" fill="#fff" stroke={K} strokeWidth="16" paintOrder="stroke fill" fontFamily={FS}>O₂</text>
            <Chip txt="BİNLERCE YIL YETİYOR" at={ln('s5_04') + d * 0.5} t={t} x={540} y={1190} col="#39f0a0" size={58} />
          </g>
        )}
        {id === 's5_05' && (
          <g>
            {[['NEFES', '✓', '#39f0a0'], ['SOĞUK', '✗', '#ff5a4a'], ['YEMEK', '✗', '#ff5a4a']].map(([a, b, c], i) => {
              const k = easeOut((p - 0.5 - i * 0.9) / 0.35); if (k <= 0) return null;
              return (
                <g key={i} transform={`translate(540 ${560 + i * 270}) scale(${0.6 + 0.4 * k})`} opacity={k}>
                  <rect x="-400" y="-100" width="800" height="200" rx="40" fill="#fff" stroke={c} strokeWidth="14" />
                  <text x="-340" y="34" fontSize="100" fontWeight="900" fill={K} fontFamily={FS}>{a}</text>
                  <text x="300" y="38" textAnchor="middle" fontSize="130" fontWeight="900" fill={c} fontFamily={FS}>{b}</text>
                </g>
              );
            })}
          </g>
        )}
        {id === 's5_06' && (() => {
          const lvl = 1 - 0.12 * clamp(p / d);
          return (
            <g>
              <Tree x={540} y={1450} s={1.9} k={0.35} />
              <rect x="490" y="1090" width="100" height="270" rx="14" fill="#f4f1e6" stroke={K} strokeWidth="7" />
              <rect x="497" y={1090 + 256 * (1 - lvl) + 7} width="86" height={256 * lvl} rx="8" fill="#ffd84a" />
              <Txt x={540} y={1040} t="ŞEKER DEPOSU" s={44} w={10} />
              <Chip txt="ONLARCA YIL" at={ln('s5_06') + d * 0.55} t={t} x={540} y={380} col="#ffd21f" size={80} />
            </g>
          );
        })()}
        {field && (
          <g>
            <Tree x={770} y={1450} s={1.5} k={0.45} face frame={frame} />
            <Fox x={foxX} y={1450} s={1.05} flip={id !== 's5_07'} frame={frame} cold={id === 's5_10'} />
            {id === 's5_08' && <Bubble x={300} y={900} lines={['Ben', 'gidiyorum.']} p={p} fs={64} w={560} />}
            {id === 's5_09' && <Bubble x={720} y={640} lines={['Ben', 'buradayım.']} p={p} fs={64} w={560} />}
            {id === 's5_10' && <><text x="150" y={960 + Math.sin(frame / 7) * 10} textAnchor="middle" fontSize="260" fontWeight="900" fill="#fff" stroke={K} strokeWidth="18" paintOrder="stroke fill">?</text><Chip txt="GİDECEK YER YOK" at={ln('s5_10') + 0.5} t={t} x={540} y={560} col="#ff5a4a" size={62} /></>}
          </g>
        )}
        {id === 's5_11' && (
          <g>
            <Crow x={360} y={1450} s={1.7} peck={frame / 5} />
            <Crow x={760} y={1450} s={1.5} flip peck={frame / 6 + 2} />
            <g transform="translate(560 1420)"><rect x="-80" y="-12" width="160" height="24" rx="12" fill="#f4f1e6" stroke={K} strokeWidth="6" /><circle cx="-80" cy="0" r="20" fill="#f4f1e6" stroke={K} strokeWidth="6" /><circle cx="80" cy="0" r="20" fill="#f4f1e6" stroke={K} strokeWidth="6" /></g>
            <Chip txt="LEŞ YİYENLER: GEÇİCİ" at={ln('s5_11') + d * 0.5} t={t} x={540} y={520} col="#ffd21f" size={58} />
          </g>
        )}
      </Stage>
      <Frost k={id === 's5_11' ? clamp(p / d) * 0.9 : 0.3} />
      <OutputCard t={t} at={cardAt('s5')} rows={(CARDS as any).s5} />
    </AbsoluteFill>
  );
};
