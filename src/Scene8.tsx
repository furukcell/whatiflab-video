import React from 'react';
import { AbsoluteFill } from 'remotion';
import { beats, lerp } from './scene';
import { Stage } from './Stage';
import { SimGrid } from './sets2';
import { Typed, Emote, Burst, Earth } from './para';
import { Person } from './chars';
import { BigText, Chip, clamp, easeOut } from './ui';
import { Sea, Fish } from './fish';
import { SayBubble, Plate, rr } from './fish2';
import { GrilledFish, Flask } from './fish3';

const K = '#0a0a0a';
const FONT = "Inter,'DejaVu Sans',sans-serif";

const Menu: React.FC<{ x: number; y: number; s: number; frame: number; hot?: boolean; open?: number }> = ({ x, y, s, frame, hot, open = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * open} ${s}) rotate(-2)`}>
    <rect x="-290" y="-360" width="580" height="720" rx="26" fill="#f6ecd2" stroke={K} strokeWidth="10" />
    <text y="-270" textAnchor="middle" fontSize="84" fontWeight="900" fill="#7a3b12" fontFamily="Georgia,serif">MENÜ</text>
    <path d="M-220 -235 H220" stroke="#7a3b12" strokeWidth="6" />
    {['Çorba', 'Salata', 'Köfte'].map((r, i) => <text key={r} x="-230" y={-140 + i * 80} fontSize="50" fill="#5a4a38" fontFamily="Georgia,serif">{r}</text>)}
    <rect x="-260" y="120" width="520" height="120" rx="16" fill="#ffd21f" stroke={K} strokeWidth="8" opacity={hot ? 0.65 + 0.35 * Math.sin(frame / 5) : 0.35} />
    <text y="198" textAnchor="middle" fontSize="60" fontWeight="900" fill={K} fontFamily={FONT}>ÇİPURA IZGARA</text>
  </g>
);

const Shell: React.FC<{ k: number }> = ({ k }) => (
  <g>
    <g transform={`translate(${-30 * k} ${-70 * k}) rotate(${-24 * k})`}><path d="M-100 0 A100 80 0 0 1 100 0 Z" fill="#4a5a6a" stroke={K} strokeWidth="8" strokeLinejoin="round" /></g>
    <g transform={`translate(0 ${40 * k})`}><path d="M-100 0 A100 80 0 0 0 100 0 Z" fill="#34424f" stroke={K} strokeWidth="8" strokeLinejoin="round" /></g>
    {k > 0.3 && <circle cy="10" r="16" fill="#fff" stroke={K} strokeWidth="4" />}
  </g>
);

export const Scene8: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { n, p, at } = beats('s8', t, s);
  const warm = n >= 6 && n <= 9;
  const dark = n >= 11;
  const zoom = n === 7 ? 1 + Math.min(p * 0.06, 0.15) : n === 9 ? 1 + Math.min(p * 0.02, 0.08) : 1 + Math.min(p * 0.012, 0.05);
  const ring = clamp(p / 2);
  const crack = easeOut(clamp((p - 1.6) / 0.4));
  const prog = clamp((p - 0.1) / 1.6);
  const drop = lerp(300, 760, clamp(p / 1.4));
  return (
    <AbsoluteFill>
      <Stage frame={frame} zoom={zoom} cx={540} cy={1000} shake={0}>
        {n <= 5 && <Sea frame={frame} deep={n === 3 ? 0.6 : 0} />}
        {warm && <g><rect width="1080" height="1920" fill="#2a140d" /><rect x="90" y="260" width="900" height="560" rx="20" fill="#0d1636" stroke="#5a3a22" strokeWidth="14" />{Array.from({ length: 24 }, (_, i) => <rect key={i} x={120 + rr(i) * 840} y={300 + rr(i + 9) * 380} width="22" height="30" fill="#ffd21f" opacity={0.4 + 0.5 * Math.sin(frame / 12 + i)} />)}<rect x="0" y="1500" width="1080" height="420" fill="#f1ece0" stroke={K} strokeWidth="8" /></g>}
        {n === 10 && <SimGrid frame={frame} />}
        {dark && <rect width="1080" height="1920" fill="#050a18" />}

        {/* 1: yirmi dört saat doldu */}
        {n === 1 && (
          <g>
            <g transform="translate(540 820)">
              <circle r="300" fill="#04101c" opacity="0.8" stroke="#39f0a0" strokeWidth="8" />
              <circle r="300" fill="none" stroke="#39f0a0" strokeWidth="22" strokeLinecap="round" strokeDasharray={`${1885 * ring} 1885`} transform="rotate(-90)" />
              <text y="30" textAnchor="middle" fontSize="150" fontWeight="900" fill="#39f0a0" stroke={K} strokeWidth="9" paintOrder="stroke fill" fontFamily="'DejaVu Sans Mono',monospace">00:00</text>
              <text y="150" textAnchor="middle" fontSize="110" fill="#39f0a0">✓</text>
            </g>
            <Fish x={540} y={1450} s={1.5} frame={frame} />
            <Burst x={540} y={820} t0={at(1) + 0.6} t={t} />
          </g>
        )}

        {/* 2: tebrikler, madalya */}
        {n === 2 && (
          <g>
            <path d="M440 520 L400 860 L470 820 L520 880 L540 520 Z M640 520 L680 860 L610 820 L560 880 L540 520 Z" fill="#e0342c" stroke={K} strokeWidth="8" strokeLinejoin="round" />
            <g transform={`translate(540 960) scale(${1 + Math.sin(frame / 8) * 0.03})`}>
              <circle r="190" fill="#ffd21f" stroke={K} strokeWidth="14" /><circle r="150" fill="none" stroke="#b8860b" strokeWidth="8" />
              <text y="62" textAnchor="middle" fontSize="190" fill="#b8860b">★</text>
            </g>
            <Fish x={540} y={1450} s={1.4} frame={frame} />
            <Burst x={540} y={960} t0={at(2) + 0.2} t={t} />
          </g>
        )}

        {/* 3: söz verdiğim şey */}
        {n === 3 && (
          <g>
            <Fish x={540} y={1200} s={1.6} frame={frame} />
            <text x="540" y="800" textAnchor="middle" fontSize="420" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="14" paintOrder="stroke fill" fontFamily={FONT} opacity={0.6 + 0.4 * Math.sin(frame / 6)}>?</text>
          </g>
        )}

        {/* 4: altın şerit */}
        {n === 4 && (
          <g>
            <Fish x={540} y={1000} s={3.2} frame={frame} wag={0.4} />
            <circle cx="799" cy="901" r={110 + Math.sin(frame / 5) * 10} fill="none" stroke="#ffd21f" strokeWidth="12" strokeDasharray="26 14" />
            <path d="M960 620 L850 800" stroke="#ffd21f" strokeWidth="12" strokeLinecap="round" />
          </g>
        )}

        {/* 5: midye kabuğunu kıran dişler, ama pelet */}
        {n === 5 && (
          <g>
            <Fish x={330} y={1100} s={1.3} frame={frame} mood={p > 3.2 ? 'worried' : 'idle'} />
            {p < 3.2
              ? <g transform="translate(780 1100)"><Shell k={crack} />{crack > 0 && <path d="M-20 -10 l-26 -50 M10 -12 l8 -56 M30 -6 l40 -40" stroke="#ffd21f" strokeWidth="8" strokeLinecap="round" opacity={1 - crack * 0.6} />}</g>
              : <g transform="translate(780 1100)"><path d="M-110 0 H110 Q100 90 0 100 Q-100 90 -110 0 Z" fill="#cfd8dc" stroke={K} strokeWidth="8" />{Array.from({ length: 10 }, (_, i) => <circle key={i} cx={-80 + (i % 5) * 40} cy={-8 - Math.floor(i / 5) * 16} r="12" fill="#8a5a2b" stroke={K} strokeWidth="3" />)}</g>}
          </g>
        )}

        {/* 6: restoranda menüyü açacaksın */}
        {n === 6 && (
          <g>
            <Person x={260} y={1500} s={2.1} frame={frame} act="hold" shirt="#3d7be0" mustache />
            <Menu x={720} y={1060} s={0.72} frame={frame} open={easeOut(clamp(p / 0.8))} />
            <g transform="translate(900 1440)"><rect x="-8" y="-80" width="16" height="80" fill="#fff" stroke={K} strokeWidth="5" /><ellipse cy="-96" rx="14" ry="24" fill="#ffb21f" opacity={0.7 + 0.3 * Math.sin(frame / 4)} /></g>
          </g>
        )}

        {/* 7: "Çipura ızgara." */}
        {n === 7 && (
          <g>
            <Menu x={540} y={960} s={1.5} frame={frame} hot />
            <text x="900" y="1540" fontSize="150" textAnchor="middle" transform={`rotate(${Math.sin(frame / 2) * 8 * (p > 0.7 && p < 1.4 ? 1 : 0)} 900 1500)`}>🛎️</text>
          </g>
        )}

        {/* 8: artık o satırı eskisi gibi okuyamayacaksın */}
        {n === 8 && (
          <g>
            <Menu x={540} y={960} s={1.5} frame={frame} hot />
            <Fish x={180} y={1250} s={0.5} frame={frame} mood="worried" />
            <SayBubble x={330} y={1130} txt="..." k={(p - 0.6) / 0.3} w={200} size={60} />
          </g>
        )}

        {/* 9: tabakta biter */}
        {n === 9 && (
          <g>
            <Plate x={540} y={1000} r={430} />
            <GrilledFish x={520} y={1000} s={1.5} />
            <g transform="translate(820 1290)"><circle r="76" fill="#ffe66d" stroke={K} strokeWidth="8" /><circle r="58" fill="none" stroke="#fff3a0" strokeWidth="6" />{[0, 60, 120].map((a) => <path key={a} d="M0 0 L0 -58" stroke="#fff3a0" strokeWidth="5" transform={`rotate(${a})`} />)}</g>
          </g>
        )}

        {/* 10: simülasyon tamamlandı */}
        {n === 10 && (
          <g transform="translate(90 560)">
            <rect width="900" height="620" rx="30" fill="#04101c" stroke="#39f0a0" strokeWidth="6" opacity="0.92" />
            <Typed x={40} y={90} t={t} at={at(10) + 0.1} cps={26} size={38} lines={['> süre = 24 saat [TAMAM]', '> hayatta_kal = ✓', '> menü = ÇİPURA IZGARA', '> SİMÜLASYON TAMAMLANDI']} />
            <rect x="40" y="440" width="820" height="34" rx="17" fill="none" stroke="#39f0a0" strokeWidth="5" />
            <rect x="46" y="446" width={808 * prog} height="22" rx="11" fill="#39f0a0" />
            <text x="450" y="540" textAnchor="middle" fontSize="44" fontWeight="900" fill="#39f0a0" fontFamily="'DejaVu Sans Mono',monospace">{Math.round(100 * prog)}%</text>
          </g>
        )}

        {/* 11: yorumlara yaz */}
        {n === 11 && (
          <g>
            {[0, 1, 2].map((i) => {
              const k = easeOut(clamp((p - 0.3 - i * 0.5) / 0.3));
              return (
                <g key={i} transform={`translate(540 ${780 + i * 300}) scale(${k})`} opacity={k}>
                  <rect x="-440" y="-120" width="880" height="240" rx="30" fill="#fff" stroke={K} strokeWidth="8" />
                  <circle cx="-350" cy="-20" r="56" fill={['#3d7be0', '#e0623d', '#3da86b'][i]} stroke={K} strokeWidth="6" />
                  <rect x="-260" y="-66" width="320" height="24" rx="12" fill="#cfd8dc" /><rect x="-260" y="-18" width="640" height="22" rx="11" fill="#e4e9ec" /><rect x="-260" y="26" width="520" height="22" rx="11" fill="#e4e9ec" />
                </g>
              );
            })}
          </g>
        )}

        {/* 12: WHAT IF LAB */}
        {n === 12 && (
          <g>
            <circle cx="540" cy="860" r={330 + Math.sin(frame / 10) * 14} fill="#39f0a0" opacity="0.12" />
            <Flask x={540} y={820} s={1.6} frame={frame} />
            <text x="540" y="1290" textAnchor="middle" fontSize="150" fontWeight="900" fill="#fff" letterSpacing="6" fontFamily={FONT}>WHAT IF</text>
            <text x="540" y="1440" textAnchor="middle" fontSize="150" fontWeight="900" fill="#39f0a0" letterSpacing="14" fontFamily={FONT}>LAB</text>
          </g>
        )}

        {/* 13: bir küçük değişiklik */}
        {n === 13 && (
          <g>
            <Flask x={540} y={1000} s={1.5} frame={frame} fill="#39f0a0" />
            <g opacity={clamp((p - 1.4) / 0.6)}><Flask x={540} y={1000} s={1.5} frame={frame} fill="#39b8f0" /></g>
            <path d={`M540 ${drop - 40} q-26 40 0 70 q26 -30 0 -70 Z`} fill="#ffd21f" stroke={K} strokeWidth="5" opacity={p < 1.5 ? 1 : 0} />
          </g>
        )}

        {/* 14: bambaşka bir dünya */}
        {n === 14 && (
          <g>
            <Earth x={540} y={940} r={300 + Math.sin(frame / 12) * 8} frame={frame} />
            <Burst x={540} y={940} t0={at(14) + 0.1} t={t} c="#39f0ff" r={340} />
          </g>
        )}

        {/* 15: sıradaki simülasyon */}
        {n === 15 && (
          <g>
            <text x="540" y="1180" textAnchor="middle" fontSize="760" fontWeight="900" fill="#39f0a0" opacity={0.75 + 0.25 * Math.sin(frame / 7)} fontFamily={FONT}>?</text>
            <Emote x={220} y={800} t0={at(15) + 0.6} t={t} kind="?" s={1.8} dur={4} /><Emote x={860} y={1500} t0={at(15) + 1.2} t={t} kind="?" s={1.6} dur={4} />
          </g>
        )}
      </Stage>
      {n === 1 && <BigText t={t} start={at(1) + 0.4} end={at(2)} y={330} lines={[[{ t: 'HAYATTA ' }, { t: 'KALDIN', c: '#39f0a0' }]]} />}
      {n === 2 && <BigText t={t} start={at(2) + 0.4} end={at(3)} y={330} lines={[[{ t: 'BİR GÜNÜ ' }, { t: 'ATLATTIN', c: '#ffd21f' }]]} />}
      {n === 3 && <Chip txt="SÖZ VERDİĞİM ŞEY" at={at(3) + 0.3} t={t} x={540} y={330} size={66} />}
      {n === 4 && <Chip txt="ALTIN ŞERİT" at={at(4) + 1.2} t={t} x={540} y={330} size={72} />}
      {n === 4 && <Chip txt="AURATA = ALTIN" at={at(4) + 2.6} t={t} x={540} y={1640} size={64} />}
      {n === 5 && <Chip txt="MİDYE KABUĞUNU KIRAR" at={at(5) + 0.4} t={t} x={540} y={330} size={56} />}
      {n === 5 && <Chip txt="AMA BİR ÖMÜR PELET YEDİ" at={at(5) + 3.0} t={t} x={540} y={1620} size={54} />}
      {n === 6 && <Chip txt="BU AKŞAM" at={at(6) + 0.3} t={t} x={540} y={330} size={80} />}
      {n === 9 && <BigText t={t} start={at(9) + 1.6} end={at(10)} y={330} lines={[[{ t: 'BAZI SİMÜLASYONLAR' }], [{ t: 'TABAKTA BİTER', c: '#ffd21f' }]]} />}
      {n === 10 && <BigText t={t} start={at(10) + 0.1} end={at(11)} y={330} lines={[[{ t: 'SİMÜLASYON' }], [{ t: 'TAMAMLANDI', c: '#39f0a0' }]]} />}
      {n === 11 && <BigText t={t} start={at(11) + 0.2} end={at(12)} y={330} lines={[[{ t: 'KAÇINCI SAATTE' }], [{ t: 'PES EDERDİN?', c: '#ffd21f' }]]} />}
      {n === 11 && <Chip txt="YORUMLARA YAZ" at={at(11) + 2.6} t={t} x={540} y={1640} size={68} />}
      {n === 13 && <BigText t={t} start={at(13) + 0.2} end={at(14)} y={330} lines={[[{ t: 'BİR KÜÇÜK ' }, { t: 'DEĞİŞİKLİK…', c: '#39f0a0' }]]} />}
      {n === 14 && <BigText t={t} start={at(14) + 0.2} end={at(15)} y={330} lines={[[{ t: 'BAMBAŞKA BİR ' }, { t: 'DÜNYA', c: '#39f0ff' }]]} />}
      {n === 15 && <BigText t={t} start={at(15) + 0.2} end={at(15) + 9} y={330} lines={[[{ t: 'SIRADAKİ SİMÜLASYONDA' }], [{ t: 'NEYİ DEĞİŞTİRELİM?', c: '#39f0a0' }]]} />}
    </AbsoluteFill>
  );
};
