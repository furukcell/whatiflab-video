import React from 'react';
import { AbsoluteFill } from 'remotion';
import { W, cardAt } from './timing';
import { beats, lerp } from './scene';
import { Stage } from './Stage';
import { Emote } from './para';
import { OutputCard, BigText, Chip, clamp, easeOut } from './ui';
import CARDS from './ciktilar.json';
import { Sea, Fish, FishLite } from './fish';
import { Pellets, SchoolX, SayBubble, FPS, rr } from './fish2';

const K = '#0a0a0a';
const FONT = "Inter,'DejaVu Sans',sans-serif";

const Sack: React.FC<{ x: number; y: number; k: number; label: string }> = ({ x, y, k, label }) => (
  <g transform={`translate(${x} ${y}) scale(${easeOut(k)})`}>
    <path d="M-90 -110 Q-112 0 -90 110 L90 110 Q112 0 90 -110 L40 -142 L-40 -142 Z" fill="#b07a45" stroke={K} strokeWidth="8" strokeLinejoin="round" />
    <text y="20" textAnchor="middle" fontSize="60" fontWeight="900" fill="#fff" stroke={K} strokeWidth="8" paintOrder="stroke fill" fontFamily={FONT}>{label}</text>
  </g>
);

export const Scene3: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { n, p, at } = beats('s3', t, s);
  const age = (t - W('s3_01', 'pırrrt')) * FPS;
  const zoom = n === 7 ? 1 + Math.min(p * 0.03, 0.1) : 1 + Math.min(p * 0.012, 0.05);
  const shake = n === 4 && p > 1.5 && p < 1.9 ? 8 : 0;
  const flipF = (at(9) + 1.0) * FPS;
  return (
    <AbsoluteFill>
      <Stage frame={frame} zoom={zoom} cx={540} cy={1000} shake={shake}>
        <Sea frame={frame} deep={n === 8 ? 0.5 : 0} />

        {/* 1: sabah sekiz, pırrrt */}
        {n === 1 && (
          <g>
            <SchoolX frame={frame} count={24} top={700} bottom={1500} speed={0.6} />
            <path d="M390 0 L690 0 L600 150 L480 150 Z" fill="#c9bfa0" stroke={K} strokeWidth="8" strokeLinejoin="round" />
            <text x="540" y="100" textAnchor="middle" fontSize="48" fontWeight="900" fill={K} fontFamily={FONT}>YEM</text>
            <Pellets age={age} count={70} />
          </g>
        )}

        {/* 2: indirim başladı */}
        {n === 2 && (
          <g>
            <SchoolX frame={frame} count={32} top={650} bottom={1500} speed={2.2} />
            <Pellets age={age} count={80} speed={1.1} />
            <g transform={`translate(540 420) rotate(${-6 + Math.sin(frame / 7) * 3})`}>
              <rect x="-330" y="-90" width="660" height="180" rx="24" fill="#e0342c" stroke={K} strokeWidth="10" />
              <text y="-8" textAnchor="middle" fontSize="92" fontWeight="900" fill="#fff" fontFamily={FONT}>İNDİRİM</text>
              <text y="64" textAnchor="middle" fontSize="48" fontWeight="900" fill="#ffd21f" fontFamily={FONT}>PELET %100 BEDAVA</text>
            </g>
          </g>
        )}

        {/* 3: kimse "önce sen" demiyor */}
        {n === 3 && (
          <g>
            <Pellets age={age} count={50} speed={0.7} />
            {Array.from({ length: 30 }, (_, i) => {
              const k = easeOut(clamp(p / 1.6));
              return <FishLite key={i} x={lerp(rr(i) * 1080, 540 + (rr(i + 40) - 0.5) * 300, k)} y={lerp(700 + rr(i + 9) * 800, 1050 + (rr(i + 50) - 0.5) * 200, k)} s={0.5} frame={frame} phase={i} />;
            })}
          </g>
        )}

        {/* 4: aynı peleti kapıyorsunuz */}
        {n === 4 && (
          <g>
            <circle cx="540" cy="1000" r={14 + Math.sin(frame / 4) * 2} fill="#8a5a2b" stroke={K} strokeWidth="4" />
            <circle cx="540" cy="1000" r="40" fill="none" stroke="#ffd21f" strokeWidth="6" opacity="0.6" />
            <Fish x={lerp(-120, 330, easeOut(p / 1.5))} y={1000} s={1.0} frame={frame} mood={p > 1.5 ? 'shock' : 'idle'} />
            <Fish x={lerp(1200, 750, easeOut(p / 1.5))} y={1000} s={1.0} frame={frame} flip phase={2} mood={p > 1.5 ? 'shock' : 'idle'} />
            <Emote x={540} y={760} t0={at(4) + 1.6} t={t} kind="!?" s={2} dur={3} />
          </g>
        )}

        {/* 5: iki kilo yem, bir kilo balık */}
        {n === 5 && (
          <g>
            <Sack x={190} y={1040} k={(p - 0.2) / 0.4} label="YEM" />
            <Sack x={340} y={1000} k={(p - 0.6) / 0.4} label="YEM" />
            <text x="270" y="1230" textAnchor="middle" fontSize="80" fontWeight="900" fill="#fff" stroke={K} strokeWidth="9" paintOrder="stroke fill" fontFamily={FONT} opacity={clamp((p - 0.6) / 0.4)}>2 KG</text>
            <text x="540" y="1060" textAnchor="middle" fontSize="140" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="9" paintOrder="stroke fill" fontFamily={FONT} opacity={clamp((p - 1.0) / 0.3)}>➜</text>
            <g opacity={clamp((p - 1.3) / 0.4)}>
              <Fish x={830} y={1020} s={1.0} frame={frame} />
              <text x="830" y="1230" textAnchor="middle" fontSize="80" fontWeight="900" fill="#fff" stroke={K} strokeWidth="9" paintOrder="stroke fill" fontFamily={FONT}>1 KG</text>
            </g>
          </g>
        )}

        {/* 6: teşekkür bile etmiyorsun */}
        {n === 6 && (
          <g>
            <Fish x={560} y={1120} s={1.6} frame={frame} flip mood="idle" />
            <SayBubble x={560} y={760} txt="..." k={(p - 0.5) / 0.3} w={260} size={90} />
          </g>
        )}

        {/* 7: göz kapağın yok */}
        {n === 7 && (
          <g transform="translate(540 900)">
            <circle r="260" fill="#fff" stroke={K} strokeWidth="14" />
            <circle r="132" fill="#e2b100" stroke={K} strokeWidth="10" />
            <circle cx={Math.sin(frame / 20) * 26} cy={Math.cos(frame / 26) * 14} r="64" fill={K} />
            <circle cx={Math.sin(frame / 20) * 26 + 22} cy={Math.cos(frame / 26) * 14 - 22} r="16" fill="#fff" />
            <path d="M-250 -60 Q0 -340 250 -60" fill="none" stroke="#e0342c" strokeWidth="18" strokeDasharray="30 22" strokeLinecap="round" />
            <path d="M-70 -330 L70 -230 M70 -330 L-70 -230" stroke="#e0342c" strokeWidth="26" strokeLinecap="round" opacity={clamp((p - 0.6) / 0.3)} />
          </g>
        )}

        {/* 8: uyumuyorsun, dinleniyorsun */}
        {n === 8 && (
          <g>
            <Fish x={540} y={1050} s={2.0} frame={frame} wag={0.3} />
            <g opacity={clamp((p - 0.5) / 0.4)}>
              <text x="800" y="760" fontSize="130" fontWeight="900" fill="#fff" stroke={K} strokeWidth="8" paintOrder="stroke fill" fontFamily={FONT}>Zzz</text>
              <path d="M780 720 L1000 780" stroke="#e0342c" strokeWidth="18" strokeLinecap="round" />
            </g>
          </g>
        )}

        {/* 9: herkes sola dönüyor */}
        {n === 9 && <SchoolX frame={frame} count={36} flipFrame={flipF} />}

        {/* 10: yanal çizgi */}
        {n === 10 && (
          <g>
            {[0, 1, 2].map((i) => [-1, 1].map((d) => {
              const r = 120 + ((frame * 3 + i * 90) % 270);
              return <circle key={`${i}${d}`} cx={540 + d * 430} cy="950" r={r} fill="none" stroke="#39f0ff" strokeWidth="5" opacity={0.6 * (1 - r / 400)} />;
            }))}
            <FishLite x={110} y={950} s={0.9} frame={frame} phase={1} /><FishLite x={970} y={950} s={0.9} frame={frame} phase={2} flip />
            <Fish x={540} y={950} s={2.2} frame={frame} />
            <g transform="translate(540 950) scale(2.2)"><path d="M-90 8 Q0 20 100 8" stroke="#39f0ff" strokeWidth="14" fill="none" opacity="0.35" strokeLinecap="round" /><path d="M-90 8 Q0 20 100 8" stroke="#fff" strokeWidth="5" fill="none" strokeDasharray="10 8" strokeLinecap="round" /></g>
          </g>
        )}

        {/* 11: liderlik yok, toplantı yok */}
        {n === 11 && (
          <g>
            {Array.from({ length: 28 }, (_, i) => {
              const th = frame * 0.02 + i * ((Math.PI * 2) / 28);
              return <g key={i} transform={`translate(${540 + Math.cos(th) * 330} ${1000 + Math.sin(th) * 330}) rotate(${(th * 180) / Math.PI + 90})`}><FishLite x={0} y={0} s={0.5} frame={frame} phase={i} /></g>;
            })}
          </g>
        )}
      </Stage>
      {n === 1 && <Chip txt="08:00" at={at(1) + 0.3} t={t} x={540} y={330} size={90} />}
      {n === 2 && <BigText t={t} start={at(2) + 0.6} end={at(3)} y={1620} lines={[[{ t: 'KİMSE ' }, { t: 'SIRA BEKLEMİYOR', c: '#ffd21f' }]]} />}
      {n === 3 && <BigText t={t} start={at(3) + 0.3} end={at(4)} y={330} lines={[[{ t: 'ÖNCE SEN? ' }, { t: 'YOK', c: '#ff5a4a' }]]} />}
      {n === 5 && <Chip txt="2 KG YEM = 1 KG BALIK" at={at(5) + 1.6} t={t} x={540} y={330} size={58} />}
      {n === 6 && <Chip txt="TEŞEKKÜR: 0" at={at(6) + 0.6} t={t} x={540} y={330} size={72} />}
      {n === 7 && <BigText t={t} start={at(7) + 0.4} end={at(8)} y={330} lines={[[{ t: 'GÖZ KAPAĞI: ' }, { t: '0', c: '#ff5a4a' }]]} />}
      {n === 8 && <Chip txt="UYKU: YOK" at={at(8) + 0.6} t={t} x={540} y={330} size={64} />}
      {n === 8 && <Chip txt="DİNLENME MODU" at={at(8) + 2.0} t={t} x={540} y={1620} size={60} />}
      {n === 9 && <Chip txt="◀ SOLA!" at={at(9) + 1.0} t={t} x={540} y={330} size={84} />}
      {n === 10 && <Chip txt="YANAL ÇİZGİ" at={at(10) + 0.8} t={t} x={540} y={330} size={72} />}
      {n === 11 && <Chip txt="LİDER: YOK" at={at(11) + 0.4} t={t} x={540} y={330} size={66} />}
      {n === 11 && <Chip txt="TOPLANTI: 0" at={at(11) + 1.6} t={t} x={540} y={1500} size={66} />}
      {n === 11 && <BigText t={t} start={at(11) + 4.2} end={at(11) + 9} y={330} lines={[[{ t: 'İNSANLAR ' }], [{ t: 'HÂLÂ BAŞARAMADI', c: '#ffd21f' }]]} />}
      <OutputCard t={t} at={cardAt('s3')} rows={(CARDS as any).s3} y={330} />
    </AbsoluteFill>
  );
};
