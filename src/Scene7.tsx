import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt } from './timing';
import { beats, lerp } from './scene';
import { Stage } from './Stage';
import { Person } from './chars';
import { Emote, Burst, Zigzag } from './para';
import { BigText, Chip, OutputCard, clamp, easeOut } from './ui';
import { HomeKitchen, Pan, EggCarton, Cheese, Cross, Tag, Bubble2, SChip } from './tavuk';
import CARDS from './ciktilar.json';

const K = '#0a0a0a';
const Table: React.FC = () => <g><rect x="-10" y="1400" width="1100" height="40" fill="#c99a66" stroke={K} strokeWidth="7" /><rect x="-10" y="1440" width="1100" height="480" fill="#7a4a2b" stroke={K} strokeWidth="7" /></g>;
const Tea: React.FC<{ x: number; y: number; frame: number }> = ({ x, y, frame }) => (
  <g transform={`translate(${x} ${y})`}>
    {[0, 1].map((i) => { const k = ((frame + i * 20) % 50) / 50; return <path key={i} d={`M${-8 + i * 16} ${-90 - k * 70} q14 -22 0 -44`} stroke="#fff" strokeWidth="7" fill="none" strokeLinecap="round" opacity={1 - k} />; })}
    <path d="M-34 -80 Q-30 0 0 0 Q30 0 34 -80 Z" fill="#fff" opacity="0.9" stroke={K} strokeWidth="7" strokeLinejoin="round" /><path d="M-30 -62 H30 Q28 -4 0 -4 Q-28 -4 -30 -62 Z" fill="#b5381f" />
    <ellipse cy="6" rx="52" ry="12" fill="#e8e0d0" stroke={K} strokeWidth="6" />
  </g>
);
const Stove: React.FC<{ x: number; y: number; frame: number; on?: boolean }> = ({ x, y, frame, on }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-150" y="-380" width="300" height="380" rx="14" fill="#cfd5dc" stroke={K} strokeWidth="8" />
    <rect x="-120" y="-330" width="240" height="190" rx="10" fill="#2a2e36" stroke={K} strokeWidth="6" />
    <ellipse cy="-390" rx="140" ry="22" fill="#8a98a8" stroke={K} strokeWidth="7" />
    {[-70, 70].map((c, i) => <g key={i}><circle cx={c} cy="-390" r="30" fill="#3a3f4a" stroke={K} strokeWidth="5" />{on && <path d={`M${c - 18} -396 q18 ${-26 - Math.sin(frame / 3 + i) * 10} 36 0`} stroke="#ff8a1f" strokeWidth="9" fill="none" strokeLinecap="round" />}</g>)}
    {[-80, 0, 80].map((c, i) => <circle key={i} cx={c} cy="-90" r="16" fill="#e0342c" stroke={K} strokeWidth="5" />)}
  </g>
);
const Dad: React.FC<{ x: number; y: number; frame: number; act?: any; flip?: boolean }> = ({ x, y, frame, act = 'idle', flip }) => <Person x={x} y={y} s={1.7} frame={frame} act={act} shirt="#3da86b" mustache flip={flip} />;
const Mom: React.FC<{ x: number; y: number; frame: number; act?: any; flip?: boolean }> = ({ x, y, frame, act = 'idle', flip }) => <Person x={x} y={y} s={1.7} frame={frame} act={act} shirt="#d85a8a" hat="scarf" flip={flip} />;

export const Scene7: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { n, p, at, dur } = beats('s7', t, s);
  const zoom = 1.06 + Math.min(p * 0.008, 0.04);
  const drop = clamp((p - 0.6) / 1.2);
  const hours = 3 * clamp(p / (dur(9) * 0.9));
  return (
    <AbsoluteFill>
      <Stage frame={frame} zoom={zoom} cy={1300} shake={n === 9 && p > 1.4 ? 5 : 0}>
        <HomeKitchen frame={frame} />
        <Stove x={900} y={1440} frame={frame} on={n >= 3 && n <= 7} />
        <Table />

        {/* 1-2: 2026 pazar sabahı, sofra */}
        {(n === 1 || n === 2) && (
          <g>
            <Tea x={200} y={1400} frame={frame} /><Tea x={330} y={1400} frame={frame + 9} />
            <Cheese x={600} y={1400} s={0.9} kind="beyaz" />
            {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={760 + i * 22} cy={1380 - (i % 2) * 8} rx="14" ry="10" fill={i % 2 ? '#3a4a2a' : '#6a7a3a'} stroke={K} strokeWidth="4" />)}
            <SChip txt="2026" at={at(n) + 0.2} t={t} x={540} y={600} size={96} col="#ffd21f" />
            {n === 2 && <SChip txt="PAZAR SABAHI" at={at(2) + 0.4} t={t} x={540} y={730} size={56} col="#fff" />}
            <Mom x={380} y={1620} frame={frame} />
          </g>
        )}

        {/* 3: tava ocağa */}
        {n === 3 && (
          <g>
            <Mom x={560} y={1620} frame={frame} act="hold" />
            <Pan x={lerp(800, 900, drop)} y={lerp(1040, 1058, drop)} s={0.9} />
            <Tea x={200} y={1400} frame={frame} /><Cheese x={420} y={1400} s={0.8} kind="beyaz" />
          </g>
        )}

        {/* 4: menemen mi yapıyorsun */}
        {n === 4 && (
          <g>
            <Dad x={300} y={1620} frame={frame} act="think" />
            <Mom x={640} y={1620} frame={frame} flip />
            <Pan x={900} y={1058} s={0.9} />
            <Bubble2 x={540} y={820} txt="MENEMEN Mİ YAPIYORSUN?" p={p - 0.1} w={860} fs={46} tail={-240} />
          </g>
        )}

        {/* 5: yumurta yok */}
        {n === 5 && (
          <g>
            <Dad x={300} y={1620} frame={frame} />
            <Mom x={640} y={1620} frame={frame} act="shrug" flip />
            <EggCarton x={560} y={1390} s={1.3} empty />
            <Cross x={560} y={1320} r={110} p={clamp((p - 1.0) / 0.4)} />
            <Bubble2 x={640} y={780} txt="YUMURTA YOK." p={p - 0.1} w={640} fs={56} tail={-50} />
          </g>
        )}

        {/* 6: soğanlı mı soğansız mı */}
        {n === 6 && (
          <g>
            <Dad x={300} y={1620} frame={frame} act="think" />
            <Pan x={780} y={1130} s={1.2} />
            <Bubble2 x={540} y={800} txt="PEKİ SOĞANLI MI, SOĞANSIZ MI OLACAKTI?" p={p - 0.8} w={900} fs={32} tail={-240} />
            <Emote x={300} y={1010} t0={at(6) + 0.2} t={t} kind="?" s={1.2} dur={3} />
          </g>
        )}

        {/* 7: olacak bir şey yok */}
        {n === 7 && (
          <g>
            <Mom x={620} y={1620} frame={frame} act="shrug" flip />
            <Dad x={260} y={1620} frame={frame} />
            <Pan x={900} y={1058} s={0.9} />
            <Bubble2 x={600} y={820} txt="OLACAK BİR ŞEY YOK." p={p - 0.1} w={760} fs={50} tail={-20} />
          </g>
        )}

        {/* 8: tartışacak bir şey bulamıyor */}
        {n === 8 && (
          <g>
            <Dad x={540} y={1620} frame={frame} act="think" />
            <Emote x={540} y={1000} t0={at(8) + 0.8} t={t} kind="…" s={1.7} dur={4} />
            <Tag x={540} y={640} txt="TARTIŞACAK" s={96} c="#ffd21f" /><Tag x={540} y={750} txt="BİR ŞEY YOK" s={96} />
          </g>
        )}

        {/* 9: kaşar mı beyaz peynir mi, üç saat */}
        {n === 9 && (
          <g>
            <Dad x={140} y={1620} frame={frame} act="angry" />
            <Mom x={940} y={1620} frame={frame} act="angry" flip />
            <Cheese x={380} y={1400} s={1.3} kind="kasar" /><Cheese x={700} y={1400} s={1.3} kind="beyaz" />
            <Zigzag x={420} y={1230} w={240} frame={frame} />
            <Tag x={380} y={1020} txt="KAŞAR" s={64} c="#ffd21f" /><Tag x={700} y={1020} txt="BEYAZ" s={64} />
            <g transform="translate(540 760)"><circle r="130" fill="#fff" stroke={K} strokeWidth="10" /><path d={`M0 0 V-86`} stroke={K} strokeWidth="10" strokeLinecap="round" transform={`rotate(${hours * 120})`} /><path d="M0 0 V-60" stroke="#e0342c" strokeWidth="12" strokeLinecap="round" transform={`rotate(${hours * 10})`} /><circle r="10" fill={K} /></g>
            <Tag x={540} y={960} txt={`${Math.floor(hours)}. SAAT`} s={54} c="#ff5a4a" />
          </g>
        )}
      </Stage>
      {n === 5 && <BigText t={t} start={at(5) + 0.8} end={at(6)} y={330} lines={[[{ t: 'MENEMEN ' }, { t: 'YOK', c: '#ff5a4a' }]]} />}
      <OutputCard t={t} at={cardAt('s7')} rows={(CARDS as any).s7} />
    </AbsoluteFill>
  );
};
