import React from 'react';
import { AbsoluteFill } from 'remotion';
import { beats } from './scene';
import { Stage } from './Stage';
import { SimGrid } from './sets2';
import { Person } from './chars';
import { Hen, Earth, Typed, Emote, Burst, rnd } from './para';
import { Rooster } from './fx';
import { BigText, Chip, clamp, easeOut } from './ui';
import { Bucket, Bone, Forest, Tag, SChip } from './tavuk';

const K = '#0a0a0a';
const fmt = (v: number) => Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

export const Strata: React.FC<{ reveal: number }> = ({ reveal }) => (
  <g>
    <rect width="1080" height="1920" fill="#9fd8f0" />
    <rect y="760" width="1080" height="1160" fill="#6a8f3d" stroke={K} strokeWidth="7" />
    {['#8a6a3a', '#a8844e', '#7a5a34', '#9a7442'].map((c, i) => <rect key={i} x="-10" y={830 + i * 270} width="1100" height="270" fill={c} stroke={K} strokeWidth="6" />)}
    {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={rnd(i + 1) * 1080} cy={880 + rnd(i + 30) * 1000} r={6 + rnd(i + 60) * 10} fill="#5a4024" opacity="0.7" />)}
    {Array.from({ length: 16 }, (_, i) => <g key={i} opacity={clamp(reveal * 18 - i)}><Bone x={80 + rnd(i + 90) * 920} y={950 + rnd(i + 120) * 850} s={0.5 + rnd(i + 5) * 0.3} rot={rnd(i + 7) * 180} /></g>)}
  </g>
);

export const Scene1: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { n, p, at, dur } = beats('s1', t, s);
  const zoom = 1.04 + Math.min(p * 0.01, 0.05);
  const k = clamp(p / Math.max(0.5, dur(n) * 0.85));
  const dug = n === 6 ? clamp(p / dur(6)) : n >= 7 ? 1 : 0;
  return (
    <AbsoluteFill>
      <Stage frame={frame} zoom={zoom} cy={1100}>
        {n === 11 ? <Forest frame={frame} /> : n === 6 || n === 7 ? <Strata reveal={dug} /> : <SimGrid frame={frame} />}

        {/* 1-2: büyük tavuk, özür borcu */}
        {(n === 1 || n === 2) && (
          <g>
            <Hen x={540} y={1380} s={2.6} frame={frame} pose="idle" />
            <Emote x={760} y={900} t0={at(1) + 1.6} t={t} kind="?" s={1.6} dur={2.2} />
            {n === 2 && <SChip txt="ÖNCE BİR ŞEY GÖSTEREYİM" at={at(2) + 0.2} t={t} x={540} y={640} size={46} col="#ffd21f" />}
          </g>
        )}

        {/* 3: yirmi beş milyar tavuk */}
        {n === 3 && (
          <g>
            <Earth x={540} y={900} r={250} frame={frame} />
            {Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2 + frame * 0.012, show = clamp(k * 16 - i); return show > 0 ? <g key={i} opacity={show}><Hen x={540 + Math.cos(a) * 400} y={900 + Math.sin(a) * 330 + 40} s={0.42} frame={frame + i * 4} pose={i % 3 ? 'walk' : 'peck'} flip={Math.cos(a) < 0} /></g> : null; })}
            <Tag x={540} y={1260} txt={fmt(25e9 * easeOut(k))} s={92} c="#ffd21f" />
            <Tag x={540} y={1350} txt="TAVUK" s={64} />
          </g>
        )}

        {/* 4: sekiz milyar insan */}
        {n === 4 && (
          <g>
            <Earth x={540} y={900} r={250} frame={frame} />
            {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2 + frame * 0.012, show = clamp(k * 10 - i); return show > 0 ? <g key={i} opacity={show}><Person x={540 + Math.cos(a) * 400} y={900 + Math.sin(a) * 330 + 70} s={0.34} frame={frame + i * 5} act="idle" shirt={['#3d7be0', '#d85a8a', '#3da86b', '#e0a030'][i % 4]} hair={i % 2 === 1} /></g> : null; })}
            <Tag x={540} y={1260} txt={fmt(8e9 * easeOut(k))} s={92} c="#6ab0ff" />
            <Tag x={540} y={1350} txt="İNSAN" s={64} />
          </g>
        )}

        {/* 5: üçe bir */}
        {n === 5 && (
          <g>
            <Person x={260} y={1330} s={1.7} frame={frame} act="shrug" shirt="#3d7be0" />
            {[0, 1, 2].map((i) => { const show = clamp((p - 0.5 - i * 0.35) / 0.3); return show > 0 ? <g key={i} opacity={show} transform={`translate(${600 + i * 170} ${1330 - (i % 2) * 60})`}><Hen x={0} y={0} s={1.0} frame={frame + i * 7} pose={i === 1 ? 'peck' : 'idle'} /></g> : null; })}
            <Tag x={540} y={760} txt="3 : 1" s={200} c="#ffd21f" />
            <Emote x={260} y={880} t0={at(5) + 2.4} t={t} kind="!?" s={1.4} dur={2.5} />
          </g>
        )}

        {/* 6: arkeolog kazıyor */}
        {n === 6 && (
          <g>
            <Person x={250} y={780} s={1.1} frame={frame} act="sow" shirt="#b5653a" hat="cap" />
            <SChip txt="BİN YIL SONRA" at={at(6) + 0.2} t={t} x={780} y={560} size={52} col="#ffd21f" />
            <SChip txt="ARKEOLOGLAR" at={at(6) + 0.8} t={t} x={780} y={660} size={46} col="#fff" />
          </g>
        )}

        {/* 7: KFC kovası fosili */}
        {n === 7 && (
          <g>
            <Person x={250} y={780} s={1.1} frame={frame} act="cheer" shirt="#b5653a" hat="cap" />
            <Bucket x={640} y={1240} s={1.9} pop={clamp((p - 0.4) / 0.4)} />
            <Burst x={640} y={1060} t0={at(7) + 0.4} t={t} r={360} />
            <Emote x={250} y={470} t0={at(7) + 1.0} t={t} kind="!" s={1.4} dur={3} />
          </g>
        )}

        {/* 8: ya evcilleştirilmeseydi */}
        {n === 8 && (
          <g>
            <g opacity={1 - clamp((p - 1.6) / 1.2) * 0.8}><Hen x={540} y={1300} s={2.4} frame={frame} pose="idle" /></g>
            <circle cx="540" cy="1130" r="330" fill="none" stroke="#fff" strokeWidth="9" strokeDasharray="26 18" strokeDashoffset={-frame * 1.4} opacity={clamp((p - 1.4) / 0.6)} />
            <Tag x={540} y={780} txt="?" s={260} c="#ffd21f" />
          </g>
        )}

        {/* 9: dünya nasıl işlerdi */}
        {n === 9 && (
          <g>
            <Earth x={540} y={960} r={300} frame={frame} />
            <Tag x={540} y={500} txt="NASIL" s={130} />
            <Tag x={540} y={1400} txt="İŞLERDİ?" s={130} c="#39f0a0" />
          </g>
        )}

        {/* 10: terminal */}
        {n === 10 && (
          <g>
            <g transform="translate(70 520)"><rect width="940" height="620" rx="30" fill="#04101c" stroke="#39f0a0" strokeWidth="6" opacity="0.94" />
              <Typed x={44} y={110} t={t} at={at(10) + 0.1} cps={34} size={40} lines={['> evren.çalıştır()', '> yıl = -3000', '> tavuk.evcilleştir = HAYIR', '> SİMÜLASYON #7']} /></g>
            <rect x="140" y="1230" width="800" height="44" rx="22" fill="#04101c" stroke="#39f0a0" strokeWidth="6" />
            <rect x="148" y="1238" width={784 * easeOut(p / dur(10))} height="28" rx="14" fill="#39f0a0" />
          </g>
        )}

        {/* 11: orman, avcı */}
        {n === 11 && (
          <g>
            <Rooster x={830} y={1400} s={0.55} frame={frame} flip />
            <Person x={300} y={1560} s={1.7} frame={frame} act={p > 1.2 ? 'walk' : 'hold'} shirt="#6b4f35" hat="hood" />
            <SChip txt="GÜNEYDOĞU ASYA" at={at(11) + 0.4} t={t} x={540} y={560} size={52} col="#39f0a0" />
            <SChip txt="BİNLERCE YIL ÖNCE" at={at(11) + 1.4} t={t} x={540} y={660} size={46} col="#ffd21f" />
            {Array.from({ length: 5 }, (_, i) => <circle key={i} cx={430 + i * 14} cy={1210 + (i % 2) * 12} r="6" fill="#ffd21f" stroke={K} strokeWidth="3" opacity={clamp((p - 2.2) / 0.4)} />)}
          </g>
        )}
      </Stage>
      {n === 1 && <BigText t={t} start={at(1) + 0.3} end={at(2)} y={380} lines={[[{ t: 'BİR ' }, { t: 'TAVUĞA', c: '#ffd21f' }], [{ t: 'ÖZÜR BORCU', c: '#ff5a4a' }]]} />}
      {n === 5 && p > 3 && <BigText t={t} start={at(5) + 3.0} y={420} lines={[[{ t: 'FARK ETMEDİK', c: '#ff5a4a' }]]} />}
      {n === 7 && <BigText t={t} start={at(7) + 1.2} y={330} lines={[[{ t: 'İNSANLIK ÇAĞININ' }], [{ t: 'FOSİLİ', c: '#ff5a4a' }]]} />}
      {n === 10 && <BigText t={t} start={at(10) + 0.2} y={330} lines={[[{ t: 'SİMÜLASYON ' }, { t: '#7', c: '#39f0a0' }]]} />}
    </AbsoluteFill>
  );
};
