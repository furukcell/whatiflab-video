import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt } from './timing';
import { beats, lerp } from './scene';
import { Stage } from './Stage';
import { Person, Mouse } from './chars';
import { Hen, Emote, Burst } from './para';
import { BigText, Chip, OutputCard, clamp, easeOut } from './ui';
import { Lab, Bowl, Egg2, Virus, Syringe, Cross, Tag, Bubble2, SChip } from './tavuk';
import CARDS from './ciktilar.json';

const K = '#0a0a0a';
const SCI = { shirt: '#f4f1ea', hair: true } as const;
const Bench: React.FC = () => <g><rect x="-10" y="1380" width="1100" height="50" fill="#d9e4ea" stroke={K} strokeWidth="7" /><rect x="-10" y="1430" width="1100" height="490" fill="#8fa3b3" stroke={K} strokeWidth="7" /></g>;
const Calendar: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => {
  const year = 1940 + Math.floor(k * 60);
  return <g transform={`translate(${x} ${y})`}><rect x="-150" y="-150" width="300" height="300" rx="24" fill="#fff" stroke={K} strokeWidth="10" /><rect x="-150" y="-150" width="300" height="80" rx="24" fill="#e0342c" stroke={K} strokeWidth="10" /><text y="40" textAnchor="middle" fontSize="110" fontWeight="900" fill={K} fontFamily="Inter,'DejaVu Sans',sans-serif">{year}</text></g>;
};

export const Scene5: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { n, p, at, dur } = beats('s5', t, s);
  const zoom = 1.06 + Math.min(p * 0.008, 0.04);
  return (
    <AbsoluteFill>
      <Stage frame={frame} zoom={zoom} cy={1300}>
        <Lab frame={frame} />
        <Bench />

        {/* 1: laboratuvar */}
        {n === 1 && (
          <g>
            <Person x={540} y={1570} s={1.8} frame={frame} act="idle" {...SCI} />
            <SChip txt="LABORATUVAR" at={at(1) + 0.3} t={t} x={540} y={620} size={64} col="#6ab0ff" />
          </g>
        )}

        {/* 2: grip aşısı yumurtada */}
        {n === 2 && (
          <g>
            <Egg2 x={540} y={1030} s={7} />
            <Syringe x={820} y={870} s={1.2} rot={-35} fill={1 - clamp((p - 1.2) / 1.5)} />
            <Tag x={540} y={1000} txt="GRİP" s={110} c="#7bd05a" /><Tag x={540} y={1100} txt="AŞISI" s={110} c="#39f0a0" />
            <SChip txt="YUMURTANIN İÇİNDE" at={at(2) + 0.6} t={t} x={540} y={640} size={54} col="#ffd21f" />
          </g>
        )}

        {/* 3: virüs çoğalıyor, aşı oluyor */}
        {n === 3 && (
          <g>
            <Egg2 x={540} y={1020} s={7} />
            {Array.from({ length: 6 }, (_, i) => { const k = clamp((p - 0.4 - i * 0.35) / 0.4); return k > 0 ? <Virus key={i} x={540 + Math.cos(i * 1.9) * 80} y={1020 + Math.sin(i * 2.3) * 120} s={0.42 * k} frame={frame + i * 9} /> : null; })}
            <g opacity={clamp((p - 3.0) / 0.5)}><Syringe x={540} y={1380} s={1.5} fill={1} /><SChip txt="AŞI" at={at(3) + 3.0} t={t} x={540} y={760} size={90} col="#39f0a0" /></g>
            <SChip txt="VİRÜS ÇOĞALIYOR" at={at(3) + 0.3} t={t} x={540} y={620} size={50} col="#b56bff" />
          </g>
        )}

        {/* 4: kümesteki şaşkın hayvan sağlığımızı taşıyor */}
        {n === 4 && (
          <g>
            <Hen x={540} y={1400} s={2.2} frame={frame} pose="idle" />
            <g transform="translate(540 820)" opacity={clamp((p - 1.0) / 0.5)}><circle r="150" fill="#fff" stroke={K} strokeWidth="11" /><path d="M-26 -90 H26 V-26 H90 V26 H26 V90 H-26 V26 H-90 V-26 H-26 Z" fill="#e0342c" stroke={K} strokeWidth="9" strokeLinejoin="round" /></g>
            <SChip txt="SESSİZ KAHRAMAN" at={at(4) + 1.2} t={t} x={540} y={600} size={54} col="#ffd21f" />
          </g>
        )}

        {/* 5: bilim insanı, virüs, yer arıyor */}
        {n === 5 && (
          <g>
            <Person x={400} y={1570} s={1.8} frame={frame} act="hold" {...SCI} />
            <Virus x={620} y={1180} s={1.1} frame={frame} />
            <Emote x={400} y={1030} t0={at(5) + 1.0} t={t} kind="?" s={1.4} dur={3} />
            <SChip txt="ÇOĞALTACAK YER ARIYOR" at={at(5) + 0.4} t={t} x={540} y={640} size={46} col="#ffd21f" />
          </g>
        )}

        {/* 6: yumurta? tavuk yok. */}
        {n === 6 && (
          <g>
            <Person x={220} y={1570} s={1.6} frame={frame} act="idle" shirt="#3a6ea5" />
            <Person x={860} y={1570} s={1.6} frame={frame} act="shrug" {...SCI} flip />
            <Bubble2 x={300} y={880} txt="YUMURTA?" p={p - 0.1} w={440} fs={52} tail={-70} />
            <Bubble2 x={760} y={930} txt="TAVUK YOK." p={p - 1.6} w={460} fs={52} tail={60} />
            <Egg2 x={540} y={1330} s={2.4} />
            <Cross x={540} y={1290} r={130} p={clamp((p - 2.2) / 0.4)} />
          </g>
        )}

        {/* 7: fare, sonuçlar karışık */}
        {n === 7 && (
          <g>
            <Mouse x={420} y={1420} s={2.4} frame={frame} run={false} />
            <Syringe x={760} y={1260} s={1.1} rot={-25} fill={0.8} />
            <SChip txt="SONUÇLAR KARIŞIK" at={at(7) + 0.9} t={t} x={540} y={640} size={54} col="#ffd21f" />
            <Emote x={420} y={1000} t0={at(7) + 1.2} t={t} kind="!?" s={1.3} dur={2.5} />
          </g>
        )}

        {/* 8: aşı gecikiyor, grip okulları dolaşıyor */}
        {n === 8 && (
          <g>
            <Calendar x={540} y={950} k={clamp(p / dur(8))} />
            {[0, 1, 2].map((i) => <g key={i}><Person x={200 + i * 340} y={1600} s={1.15} frame={frame + i * 6} act="idle" shirt={['#3d7be0', '#d85a8a', '#3da86b'][i]} /><Emote x={200 + i * 340} y={1260} t0={at(8) + 1.6 + i * 0.6} t={t} kind="💧" s={0.9} dur={3} /></g>)}
            <Tag x={540} y={640} txt="YILLARCA GECİKTİ" s={72} c="#ff5a4a" />
          </g>
        )}

        {/* 9: tavuk suyu çorbası yok */}
        {n === 9 && (
          <g>
            <Bowl x={540} y={1330} s={2.2} frame={frame} c="#f0c060" />
            <Cross x={540} y={1230} r={200} p={clamp((p - 0.8) / 0.4)} />
            <Tag x={540} y={640} txt="ANNE ÇORBASI" s={96} c="#ffd21f" />
            <Tag x={540} y={760} txt="TARİF YOK" s={96} c="#ff5a4a" />
          </g>
        )}
      </Stage>
      <OutputCard t={t} at={cardAt('s5')} rows={(CARDS as any).s5} />
    </AbsoluteFill>
  );
};
