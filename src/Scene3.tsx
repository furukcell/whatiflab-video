import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt } from './timing';
import { beats, lerp } from './scene';
import { Stage } from './Stage';
import { Person } from './chars';
import { Cage, Emote, Burst, Feathers } from './para';
import { Glitch } from './fx';
import { BigText, Chip, OutputCard, clamp, easeOut } from './ui';
import { Rome, Sea, Turtle, Cross, Tag, Bubble2, SChip } from './tavuk';
import CARDS from './ciktilar.json';

const K = '#0a0a0a';
const RED = '#b3262c', BLUE = '#2f6fd6';
const Grain: React.FC<{ x: number; y: number; t0: number; t: number }> = ({ x, y, t0, t }) => {
  const k = t - t0; if (k < 0 || k > 1.4) return null;
  return <g>{Array.from({ length: 7 }, (_, i) => <circle key={i} cx={x + (i - 3) * 18 + Math.sin(k * 6 + i) * 6} cy={y + k * 160 + (i % 3) * 14} r="6" fill="#e6c25a" stroke={K} strokeWidth="3" opacity={1 - k / 1.4} />)}</g>;
};

export const Scene3: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { n, p, at, dur } = beats('s3', t, s);
  const zoom = 1.06 + Math.min(p * 0.008, 0.04);
  const toss = clamp((p - 1.4) / 1.4);
  const day = Math.min(3, Math.floor(p / (dur(10) / 3)) + 1);
  return (
    <AbsoluteFill>
      <Stage frame={frame} zoom={zoom} cy={1300} shake={n === 9 && p > 1.0 && p < 2.6 ? 6 : 0}>
        {n === 5 ? <g><Rome frame={frame} /><Sea frame={frame} y={1180} amp={26} /></g> : <Rome frame={frame} />}

        {/* 1: Roma ordusu */}
        {n === 1 && (
          <g>
            {[0, 1, 2, 3, 4].map((i) => <Person key={i} x={lerp(-100, 200 + i * 170, clamp(p / 2.2 - i * 0.05))} y={1560 - (i % 2) * 40} s={1.15} frame={frame + i * 6} act={p < 2.4 ? 'walk' : 'idle'} shirt={RED} hat="cap" mustache={i % 2 === 0} />)}
            <SChip txt="YAKLAŞIK 2300 YIL ÖNCE" at={at(1) + 0.3} t={t} x={540} y={600} size={50} col="#ffd21f" />
            <SChip txt="ROMA" at={at(1) + 1.2} t={t} x={540} y={700} size={64} col="#ff5a4a" />
          </g>
        )}

        {/* 2: yem atılıyor */}
        {n === 2 && (
          <g>
            <Cage x={700} y={1440} s={1.9} frame={frame} hens={2} />
            <Person x={260} y={1560} s={1.6} frame={frame} act="sow" shirt={RED} hat="cap" />
            <Grain x={420} y={1130} t0={at(2) + 0.8} t={t} /><Grain x={440} y={1130} t0={at(2) + 2.4} t={t} />
            <SChip txt="KUTSAL TAVUKLAR" at={at(2) + 0.4} t={t} x={540} y={640} size={54} col="#ffd21f" />
          </g>
        )}

        {/* 3: yerlerse zafer */}
        {n === 3 && (
          <g>
            <Cage x={540} y={1440} s={2.1} frame={frame} hens={2} />
            <g opacity={clamp((p - 0.6) / 0.3)} transform={`translate(540 860) scale(${0.6 + 0.4 * easeOut((p - 0.6) / 0.3)})`}><circle r="170" fill="#39f0a0" stroke={K} strokeWidth="12" /><path d="M-80 4 L-24 62 L86 -62" stroke="#fff" strokeWidth="34" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
            <Tag x={540} y={1130} txt="ZAFER" s={110} c="#39f0a0" />
          </g>
        )}

        {/* 4: konsül, yemiyorlar */}
        {n === 4 && (
          <g>
            <Cage x={760} y={1440} s={1.9} frame={0} hens={2} />
            <Person x={280} y={1560} s={1.8} frame={frame} act="angry" shirt="#7a1a22" hat="crown" mustache />
            <Emote x={760} y={960} t0={at(4) + 1.4} t={t} kind="…" s={1.3} dur={3} />
            <SChip txt="KONSÜL CLAUDIUS PULCHER" at={at(4) + 0.3} t={t} x={540} y={600} size={42} col="#fff" />
            <SChip txt="RİVAYET" at={at(4) + 1.4} t={t} x={540} y={700} size={48} col="#ffd21f" />
          </g>
        )}

        {/* 5: denize atıyor */}
        {n === 5 && (
          <g>
            <rect x="-10" y="1190" width="480" height="300" fill="#c9b48a" stroke="#0a0a0a" strokeWidth="7" /><Person x={220} y={1190} s={1.7} frame={frame} act="angry" shirt="#7a1a22" hat="crown" mustache />
            {toss < 1 && <g transform={`translate(${lerp(360, 860, toss)} ${1060 - Math.sin(toss * Math.PI) * 360}) rotate(${toss * 420})`}><Cage x={0} y={90} s={0.9} frame={frame} hens={2} /></g>}
            <Burst x={860} y={1230} t0={at(5) + 2.8} t={t} r={260} c="#9fd8f0" />
            <Bubble2 x={540} y={620} txt="YEMİYORLARSA İÇSİNLER!" p={p - 0.2} w={900} fs={52} tail={-250} />
            {p > 3.6 && <Tag x={540} y={1000} txt="SAVAŞI KAYBETTİ" s={92} c="#ff5a4a" />}
          </g>
        )}

        {/* 6: simülasyon, kutsal tavuk yok */}
        {n === 6 && (
          <g>
            <Cage x={540} y={1440} s={2.1} frame={frame} hens={0} />
            <Cross x={540} y={1230} r={170} p={clamp((p - 0.9) / 0.4)} />
            {[0, 1, 2, 3].map((i) => <Person key={i} x={170 + i * 250} y={1620} s={1.0} frame={frame + i * 7} act="idle" shirt={RED} hat="cap" />)}
            <Tag x={540} y={640} txt="KUTSAL TAVUK: 0" s={76} c="#ff5a4a" />
            {p < 0.7 && <Glitch frame={frame} />}
          </g>
        )}

        {/* 7-9: general ve danışman */}
        {(n === 7 || n === 8 || n === 9) && (
          <g>
            <Person x={330} y={1560} s={1.8} frame={frame} act={n === 9 ? 'shrug' : n === 7 ? 'think' : 'idle'} shirt="#7a1a22" hat="crown" mustache />
            <Person x={790} y={1560} s={1.6} frame={frame} act={n === 8 ? 'shrug' : 'idle'} shirt="#6b4f35" hat="hood" flip />
            {n === 7 && <Bubble2 x={540} y={800} txt="KİM KARAR VERECEK?" p={p - 0.2} w={820} fs={50} tail={-200} />}
            {n === 8 && <><Bubble2 x={720} y={820} txt="SİZ?" p={p - 0.1} w={360} fs={74} tail={70} /><Emote x={330} y={1000} t0={at(8) + 0.8} t={t} kind="!?" s={1.3} dur={3} /></>}
            {n === 9 && <><Bubble2 x={540} y={800} txt="HAYIR. ÇOK SORUMLULUK." p={p - 0.1} w={860} fs={46} tail={-200} /><Bubble2 x={600} y={1010} txt="BANA BİR HAYVAN BULUN!" p={p - 2.0} w={880} fs={46} tail={-300} /></>}
          </g>
        )}

        {/* 10: kaplumbağa ve bekleyiş */}
        {n === 10 && (
          <g>
            <Turtle x={lerp(-220, 540, clamp(p / 2.0))} y={1500} s={1.5} frame={frame} walk={p < 2.0} />
            {[0, 1, 2].map((i) => <Person key={i} x={150 + i * 130} y={1620} s={0.95} frame={frame + i * 6} act="idle" shirt={RED} hat="cap" mustache={i === 1} />)}
            <SChip txt="KUTSAL KAPLUMBAĞA" at={at(10) + 0.4} t={t} x={540} y={620} size={52} col="#6fb04a" />
            <SChip txt={`GÜN ${day}`} at={at(10) + 0.2} t={t} x={540} y={760} size={78} col="#ffd21f" />
          </g>
        )}

        {/* 11: düşman da bekliyor */}
        {n === 11 && (
          <g>
            {[0, 1, 2].map((i) => <Person key={i} x={110 + i * 130} y={1620} s={1.0} frame={frame + i * 6} act="idle" shirt={RED} hat="cap" />)}
            {[0, 1, 2].map((i) => <g key={i}><Person x={970 - i * 130} y={1620} s={1.0} frame={frame + i * 5} act="idle" shirt={BLUE} hat="cap" flip /><Emote x={970 - i * 130} y={1220} t0={at(11) + 0.6 + i * 0.5} t={t} kind="?" s={0.9} dur={2.4} /></g>)}
            <Turtle x={540} y={1540} s={1.3} frame={frame} walk={false} />
            <SChip txt="DÜŞMAN DA BEKLİYOR" at={at(11) + 0.2} t={t} x={540} y={640} size={52} col="#6ab0ff" />
          </g>
        )}
      </Stage>
      {n === 8 && <BigText t={t} start={at(8) + 0.2} end={at(9)} y={330} lines={[[{ t: 'SORUMLULUK ' }, { t: 'KİMDE?', c: '#ffd21f' }]]} />}
      {n === 11 && <BigText t={t} start={at(11) + 1.6} y={330} lines={[[{ t: 'SAVAŞ ' }, { t: 'ERTELENDİ', c: '#39f0a0' }]]} />}
      <OutputCard t={t} at={cardAt('s3')} rows={(CARDS as any).s3} />
    </AbsoluteFill>
  );
};
