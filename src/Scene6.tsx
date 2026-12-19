import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt } from './timing';
import { beats, lerp } from './scene';
import { Stage } from './Stage';
import { OutputCard, BigText, Chip, clamp, easeOut } from './ui';
import CARDS from './ciktilar.json';
import { Sea, Fish, FishLite } from './fish';
import { SchoolX, rr } from './fish2';
import { Calendar } from './fish3';

const K = '#0a0a0a';
const FONT = "Inter,'DejaVu Sans',sans-serif";
const Label: React.FC<{ x: number; y: number; txt: string; size?: number; c?: string; anchor?: 'start' | 'middle' | 'end' }> = ({ x, y, txt, size = 56, c = '#fff', anchor = 'middle' }) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight="900" fill={c} stroke={K} strokeWidth="9" paintOrder="stroke fill" fontFamily={FONT}>{txt}</text>
);

export const Scene6: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { n, p, at } = beats('s6', t, s);
  const zoom = 1 + Math.min(p * 0.012, 0.05);
  const count = Math.min(9999, Math.floor(clamp(p / 4) * 4 * 2400));
  return (
    <AbsoluteFill>
      <Stage frame={frame} zoom={zoom} cx={540} cy={1000} shake={0}>
        <Sea frame={frame} deep={n === 1 ? 0.85 : 0.5} />
        <defs><pattern id="netS" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M0 0 L44 44 M44 0 L0 44" stroke="#e8fbff" strokeWidth="4" opacity="0.8" /></pattern></defs>

        {/* 1: gece yarısı, ay ışığı, uyuyan sürü */}
        {n === 1 && (
          <g>
            <polygon points="620,0 780,0 960,1500 400,1500" fill="#fff6c8" opacity="0.07" />
            <SchoolX frame={frame} count={26} top={800} bottom={1500} speed={0.25} />
            <rect width="1080" height="1920" fill="#000" opacity="0.25" />
          </g>
        )}

        {/* 2: erkek doğar, 2-3 yaşında dişiye dönüşür */}
        {n === 2 && (
          <g>
            <path d="M140 1100 H940" stroke="#fff" strokeWidth="14" strokeLinecap="round" />
            <circle cx="140" cy="1100" r="40" fill="#3d7be0" stroke={K} strokeWidth="8" /><circle cx="940" cy="1100" r="40" fill="#ff6fb0" stroke={K} strokeWidth="8" />
            <Label x={140} y={1230} txt="♂ DOĞUM" size={46} /><Label x={940} y={1230} txt="♀ 2-3 YIL" size={46} />
            <Fish x={lerp(200, 880, clamp(p / 6))} y={900} s={0.8} frame={frame} />
          </g>
        )}

        {/* 3: bu gece erkeksin */}
        {n === 3 && (
          <g>
            <circle cx="540" cy="900" r={250 + Math.sin(frame / 6) * 10} fill="#3d7be0" stroke={K} strokeWidth="14" />
            <text x="540" y="1040" textAnchor="middle" fontSize="360" fontWeight="900" fill="#fff" fontFamily={FONT}>♂</text>
            <Fish x={540} y={1450} s={1.1} frame={frame} />
          </g>
        )}

        {/* 4: sofraya, dişiye dönüşmeden çıkıyor */}
        {n === 4 && (
          <g>
            <Label x={140} y={760} txt="DİŞİYE DÖNÜŞME" size={50} anchor="start" />
            <rect x="140" y="800" width="800" height="70" rx="35" fill="#04101c" stroke="#fff" strokeWidth="6" />
            <rect x="146" y="806" width={788 * easeOut(clamp(p / 2.4))} height="58" rx="29" fill="#39f0a0" />
            <Label x={140} y={1100} txt="SOFRAYA ÇIKIŞ" size={50} anchor="start" />
            <rect x="140" y="1140" width="800" height="70" rx="35" fill="#04101c" stroke="#fff" strokeWidth="6" />
            <rect x="146" y="1146" width={788 * 0.5 * easeOut(clamp(p / 2.4))} height="58" rx="29" fill="#e0342c" />
            <text x={146 + 788 * 0.5 * easeOut(clamp(p / 2.4)) + 40} y="1200" fontSize="80" opacity={clamp((p - 2) / 0.4)}>🍽️</text>
          </g>
        )}

        {/* 5: bu bir takvim */}
        {n === 5 && <Calendar x={540} y={1000} s={1.35} crossed={Math.floor(clamp(p / 2) * 29)} final={p > 2.2} />}

        {/* 6: sabaha karşı ağ, sayım */}
        {n === 6 && (
          <g>
            <SchoolX frame={frame} count={24} top={700} bottom={1300} speed={0.5} />
            <rect x="0" y={lerp(1900, 560, easeOut(clamp(p / 3.6)))} width="1080" height="900" fill="url(#netS)" stroke="#e8fbff" strokeWidth="10" opacity="0.9" />
            <Label x={540} y={1700} txt={`SAYIM: ${String(count).padStart(4, '0')}`} size={84} c="#ffd21f" />
          </g>
        )}

        {/* 7: boyuna göre ayırma */}
        {n === 7 && (
          <g>
            <path d="M80 1500 H500 V1740 H80 Z" fill="#8a5a2b" stroke={K} strokeWidth="9" /><path d="M580 1500 H1000 V1740 H580 Z" fill="#8a5a2b" stroke={K} strokeWidth="9" />
            <Label x={290} y={1680} txt="KÜÇÜK" size={60} /><Label x={790} y={1680} txt="BÜYÜK" size={60} />
            {Array.from({ length: 8 }, (_, i) => {
              const big = i % 3 === 0; const k = clamp((p - i * 0.35) / 0.9);
              const x = lerp(540, big ? 790 : 290, easeOut(k)); const y = lerp(560, 1560, k * k);
              return <FishLite key={i} x={x} y={y} s={big ? 0.85 : 0.5} frame={frame} phase={i} flip={!big} />;
            })}
          </g>
        )}

        {/* 8: tabak boyu 300-400 gram */}
        {n === 8 && (
          <g>
            <rect x="200" y="1250" width="680" height="120" rx="26" fill="#cfd8dc" stroke={K} strokeWidth="10" />
            <rect x="330" y="1000" width="420" height="160" rx="18" fill="#04101c" stroke={K} strokeWidth="10" />
            <text x="540" y="1112" textAnchor="middle" fontSize="92" fontWeight="900" fill="#39f0a0" fontFamily="'DejaVu Sans Mono',monospace">300-400 g</text>
            <Fish x={540} y={1170} s={0.9} frame={frame} wag={0.3} />
          </g>
        )}

        {/* 9: sen daha o boyda değilsin, mezuniyet henüz değil */}
        {n === 9 && (
          <g>
            <rect x="140" y="1100" width="800" height="70" rx="35" fill="#04101c" stroke="#fff" strokeWidth="6" />
            <rect x="146" y="1106" width={788 * 0.62} height="58" rx="29" fill="#ffd21f" />
            <path d="M880 1060 V1210" stroke="#e0342c" strokeWidth="12" strokeLinecap="round" /><Label x={880} y={1020} txt="HEDEF" size={44} c="#e0342c" />
            <Fish x={146 + 788 * 0.62} y={940} s={0.8} frame={frame} mood="worried" />
            <g opacity={clamp((p - 2.2) / 0.4)}>
              <text x="540" y="1420" textAnchor="middle" fontSize="170">🎓</text>
              <path d="M420 1290 L660 1480 M660 1290 L420 1480" stroke="#e0342c" strokeWidth="26" strokeLinecap="round" />
            </g>
          </g>
        )}
      </Stage>
      {n === 1 && <Chip txt="00:00" at={at(1) + 0.4} t={t} x={540} y={330} size={90} />}
      {n === 2 && <Chip txt="ÇİPURA ERKEK DOĞAR" at={at(2) + 0.6} t={t} x={540} y={330} size={58} />}
      {n === 3 && <BigText t={t} start={at(3) + 0.1} end={at(4)} y={330} lines={[[{ t: 'BU GECE ' }, { t: 'ERKEKSİN', c: '#7fb0ff' }]]} />}
      {n === 4 && <Chip txt="ÖNCE SOFRA, SONRA DÖNÜŞÜM" at={at(4) + 2.6} t={t} x={540} y={330} size={52} />}
      {n === 5 && <BigText t={t} start={at(5) + 0.4} end={at(6)} y={330} lines={[[{ t: 'BU BİR ' }, { t: 'TAKVİM', c: '#ffd21f' }]]} />}
      {n === 6 && <Chip txt="PANİK YOK" at={at(6) + 0.8} t={t} x={540} y={330} size={72} />}
      {n === 7 && <Chip txt="BOYUNA GÖRE AYIRMA" at={at(7) + 0.4} t={t} x={540} y={330} size={62} />}
      {n === 9 && <BigText t={t} start={at(9) + 2.4} end={at(9) + 9} y={330} lines={[[{ t: 'MEZUNİYET ' }], [{ t: 'HENÜZ DEĞİL', c: '#ff5a4a' }]]} />}
      <OutputCard t={t} at={cardAt('s6')} rows={(CARDS as any).s6} y={330} />
    </AbsoluteFill>
  );
};
