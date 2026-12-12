import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt } from './timing';
import { beats, lerp } from './scene';
import { Stage } from './Stage';
import { Person } from './chars';
import { Hen, Emote, Burst, Feathers } from './para';
import { Rooster } from './fx';
import { BigText, Chip, OutputCard, clamp, easeOut } from './ui';
import { Forest, Egg2, Drumstick, Cross, Tag, Bubble2, SChip } from './tavuk';
import CARDS from './ciktilar.json';

const K = '#0a0a0a';
const Nugget: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-70 10 Q-86 -40 -30 -56 Q30 -76 70 -30 Q96 20 40 40 Q-20 58 -70 10 Z" fill="#d9993a" stroke={K} strokeWidth="8" strokeLinejoin="round" /><path d="M-30 -20 q20 -16 46 -6" stroke="#f0c070" strokeWidth="9" fill="none" strokeLinecap="round" /></g>;

export const Scene2: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { n, p, at, dur } = beats('s2', t, s);
  const zoom = n === 9 ? 1.1 + Math.min(p * 0.08, 0.22) : 1.06 + Math.min(p * 0.008, 0.04);
  const walkK = clamp(p / dur(11));
  return (
    <AbsoluteFill>
      <Stage frame={frame} zoom={zoom} cy={1300}>
        <Forest frame={frame} />

        {/* 1-2: orman horozu */}
        {(n === 1 || n === 2) && (
          <g>
            <Rooster x={540} y={1420} s={1.15} frame={frame} crow={n === 1 && p > 1.0} />
            {n === 1 && <SChip txt="KIRMIZI ORMAN HOROZU" at={at(1) + 0.3} t={t} x={540} y={620} size={50} col="#ff5a4a" />}
            {n === 2 && (
              <g>
                <SChip txt="UÇAR" at={at(2) + 0.5} t={t} x={230} y={760} size={54} col="#6ab0ff" />
                <SChip txt="ÜRKEK" at={at(2) + 1.8} t={t} x={850} y={860} size={54} col="#ffd21f" />
                <SChip txt="HUYSUZ" at={at(2) + 3.4} t={t} x={260} y={980} size={54} col="#ff5a4a" />
                <Emote x={560} y={820} t0={at(2) + 3.4} t={t} kind="!" s={1.3} dur={2.5} />
              </g>
            )}
          </g>
        )}

        {/* 3: yılda 15-20 yumurta */}
        {n === 3 && (
          <g>
            <Hen x={200} y={1420} s={1.2} frame={frame} pose="idle" />
            {Array.from({ length: 18 }, (_, i) => { const show = clamp((p - 0.4 - i * 0.16) / 0.2); return show > 0 ? <Egg2 key={i} x={380 + (i % 6) * 120} y={900 + Math.floor(i / 6) * 120 - (1 - show) * 40} s={1.4 * show} /> : null; })}
            <Tag x={640} y={720} txt="YILDA ~15-20" s={80} c="#ffd21f" />
          </g>
        )}

        {/* 4: yılda ~300 */}
        {n === 4 && (
          <g>
            <Hen x={140} y={1420} s={1.0} frame={frame} pose="peck" />
            {Array.from({ length: 300 }, (_, i) => { const shown = 300 * clamp(p / (dur(4) * 0.9)); return i < shown ? <Egg2 key={i} x={120 + (i % 20) * 42} y={560 + Math.floor(i / 20) * 52} s={0.7} /> : null; })}
            <Tag x={540} y={470} txt={`${Math.min(300, Math.round(300 * clamp(p / (dur(4) * 0.9))))} / YIL`} s={90} c="#39f0a0" />
          </g>
        )}

        {/* 5: yumurta makinesi */}
        {n === 5 && (
          <g>
            <Rooster x={240} y={1400} s={0.6} frame={frame} />
            <path d="M300 1280 H380" stroke="#fff" strokeWidth="14" strokeLinecap="round" /><path d="M360 1250 L400 1280 L360 1310" stroke="#fff" strokeWidth="14" fill="none" strokeLinecap="round" />
            <g transform="translate(540 1200)">
              <rect x="-150" y="-260" width="300" height="300" rx="30" fill="#8a98a8" stroke={K} strokeWidth="9" />
              {[[-70, -150, 1], [60, -90, -1]].map(([gx, gy, d], i) => <g key={i} transform={`translate(${gx} ${gy}) rotate(${frame * 4 * (d as number)})`}><circle r="54" fill="#cfd5dc" stroke={K} strokeWidth="7" />{[0, 45, 90, 135].map((a) => <path key={a} transform={`rotate(${a})`} d="M-54 0 H54" stroke={K} strokeWidth="8" />)}<circle r="10" fill={K} /></g>)}
              <text y="-190" textAnchor="middle" fontSize="36" fontWeight="900" fill="#fff" stroke={K} strokeWidth="7" paintOrder="stroke fill">SEÇİLİM</text>
            </g>
            <path d="M690 1280 H770" stroke="#fff" strokeWidth="14" strokeLinecap="round" />
            <Hen x={900} y={1400} s={1.1} frame={frame} pose="idle" />
            {Array.from({ length: 5 }, (_, i) => { const k = ((frame * 0.03 + i * 0.2) % 1); return <Egg2 key={i} x={720 + k * 90} y={1250 - Math.sin(k * Math.PI) * 60} s={0.9} />; })}
            <Tag x={540} y={640} txt="YUMURTA MAKİNESİ" s={72} c="#ffd21f" />
          </g>
        )}

        {/* 6: yemek için bile değil */}
        {n === 6 && (
          <g>
            <Drumstick x={540} y={1180} s={3.4} />
            <Cross x={540} y={1000} r={250} p={clamp((p - 0.8) / 0.4)} />
            <Tag x={540} y={560} txt="YEMEK İÇİN" s={90} /><Tag x={540} y={670} txt="DEĞİL" s={110} c="#ff5a4a" />
          </g>
        )}

        {/* 7: horoz dövüşü ve nugget */}
        {n === 7 && (
          <g>
            <Rooster x={290} y={1400} s={0.85} frame={frame} crow={p > 1.2} />
            <Rooster x={790} y={1400} s={0.85} frame={frame + 11} flip />
            {[0, 1, 2].map((i) => <Burst key={i} x={540} y={1150} t0={at(7) + 0.4 + i * 0.7} t={t} r={150} c="#ff5a4a" />)}
            <Feathers x={540} y={1150} t0={at(7) + 0.9} t={t} n={12} c="#d9772b" />
            <SChip txt="HOROZ DÖVÜŞÜ" at={at(7) + 0.2} t={t} x={540} y={620} size={56} col="#ff5a4a" />
            <g opacity={clamp((p - 3.0) / 0.4)}><Nugget x={540} y={900} s={clamp((p - 3.0) / 0.4) * 1.6} /><SChip txt="NUGGET'IN ATASI" at={at(7) + 3.2} t={t} x={540} y={1010} size={50} col="#ffd21f" /></g>
          </g>
        )}

        {/* 8-9: avcı ve horoz */}
        {(n === 8 || n === 9 || n === 10) && (
          <g>
            <Person x={n === 8 ? lerp(-60, 300, clamp(p / 2.2)) : 300} y={1560} s={1.7} frame={frame} act={n === 8 && p < 2.2 ? 'walk' : n === 10 ? 'think' : 'idle'} shirt="#6b4f35" hat="hood" />
            <Rooster x={800} y={1480} s={0.85} frame={frame} flip />
            {n === 9 && <><Emote x={300} y={1000} t0={at(9) + 0.4} t={t} kind="…" s={1.3} dur={3} /><Emote x={800} y={1040} t0={at(9) + 1.2} t={t} kind="…" s={1.1} dur={3} /></>}
            {n === 10 && <Bubble2 x={470} y={840} txt="UÇUYOR, HUYSUZ, ÖTÜYOR" p={p - 0.2} w={820} fs={46} tail={-120} />}
          </g>
        )}

        {/* 11-12: ters yöne yürüyorlar */}
        {n === 11 && (
          <g>
            <Person x={lerp(300, -140, walkK)} y={1560} s={1.7} frame={frame} act="walk" shirt="#6b4f35" hat="hood" flip />
            <Rooster x={lerp(800, 1260, walkK)} y={1480} s={0.85} frame={frame} />
          </g>
        )}
        {n === 12 && (
          <g>
            <circle cx="540" cy="1000" r="260" fill="rgba(0,0,0,0.5)" stroke="#fff" strokeWidth="14" />
            <path d={`M540 ${1000 - 260} A260 260 0 ${clamp(p / 4) > 0.5 ? 1 : 0} 1 ${540 + Math.sin(clamp(p / 4) * Math.PI * 2) * 260} ${1000 - Math.cos(clamp(p / 4) * Math.PI * 2) * 260}`} stroke="#ffd21f" strokeWidth="26" fill="none" strokeLinecap="round" />
            <Tag x={540} y={1060} txt={`0:0${Math.min(4, Math.floor(p) + 0)}`} s={170} c="#ffd21f" />
            <Tag x={540} y={640} txt="TARİHİN EN KISA İLİŞKİSİ" s={54} />
          </g>
        )}
      </Stage>
      {n === 6 && <BigText t={t} start={at(6) + 0.2} end={at(7)} y={330} lines={[[{ t: 'ASIL AMAÇ ' }, { t: 'YEMEK DEĞİL', c: '#ffd21f' }]]} />}
      {n === 12 && p > 3.6 && <BigText t={t} start={at(12) + 3.6} y={1300} lines={[[{ t: 'DÖRT SANİYE', c: '#ff5a4a' }]]} />}
      <OutputCard t={t} at={cardAt('s2')} rows={(CARDS as any).s2} />
    </AbsoluteFill>
  );
};
