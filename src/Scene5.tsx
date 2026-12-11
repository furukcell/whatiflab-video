import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt } from './timing';
import { beats, lerp, WX } from './scene';
import { Stage } from './Stage';
import { Medieval, SimGrid } from './sets2';
import { Person, Goat } from './chars';
import { Hen, Cart, Sack, Ledger, Quill, Castle, Emote, Burst, Feathers, Confetti, SpeedLines, Zigzag, Dust, rnd } from './para';
import { BigText, Chip, OutputCard, Bubble, clamp, easeOut } from './ui';
import CARDS from './ciktilar.json';

const K = '#0a0a0a';
const FONTSTR = "Inter,'DejaVu Sans',sans-serif";
const sk = { stroke: K, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const Label: React.FC<{ x: number; y: number; txt: string; s?: number; c?: string }> = ({ x, y, txt, s = 44, c = '#fff' }) => <text x={x} y={y} textAnchor="middle" fontSize={s} fontWeight="900" fill={c} stroke={K} strokeWidth="10" paintOrder="stroke fill" fontFamily={FONTSTR}>{txt}</text>;
const Cow: React.FC<{ x: number; y: number; s?: number; frame: number; flip?: boolean }> = ({ x, y, s = 1, frame, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {[-80, -40, 50, 90].map((lx, i) => <path key={i} d={`M${lx} -90 v${80 + Math.sin(frame / 5 + i * 1.6) * 6}`} stroke={K} strokeWidth="30" strokeLinecap="round" />)}
    {[-80, -40, 50, 90].map((lx, i) => <path key={i} d={`M${lx} -90 v${80 + Math.sin(frame / 5 + i * 1.6) * 6}`} stroke="#f4f1ea" strokeWidth="17" strokeLinecap="round" />)}
    <ellipse cy="-140" rx="130" ry="72" fill="#f4f1ea" {...sk} /><path d="M-60 -170 q30 -30 50 0 q-10 40 -50 0 Z M30 -130 q40 -20 56 10 q-20 36 -56 -10 Z" fill="#2a2a2a" />
    <path d="M-128 -160 q-36 20 -22 66" stroke={K} strokeWidth="9" fill="none" strokeLinecap="round" />
    <g transform="translate(150 -170)"><path d="M-14 -46 q-16 -34 -34 -20 M22 -46 q16 -34 34 -20" stroke={K} strokeWidth="9" fill="none" strokeLinecap="round" /><ellipse rx="52" ry="44" fill="#f4f1ea" {...sk} /><ellipse cx="34" cy="14" rx="30" ry="22" fill="#ffb3b8" {...sk} strokeWidth="5" /><circle cx="-2" cy="-10" r="8" fill={K} /><circle cx="26" cy="12" r="4" fill={K} /></g>
  </g>
);
const Chest: React.FC<{ x: number; y: number; s?: number; open?: number }> = ({ x, y, s = 1, open = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x="-110" y="-110" width="220" height="110" rx="12" fill="#8a5a2e" {...sk} /><path d="M-110 -110 Q0 -190 110 -110 Z" fill="#a8703a" {...sk} transform={`rotate(${-open * 40} -110 -110)`} /><rect x="-18" y="-96" width="36" height="46" rx="8" fill="#ffd21f" {...sk} strokeWidth="5" />{open > 0 && [0, 1, 2, 3].map((i) => <circle key={i} cx={-60 + i * 40} cy={-116} r="22" fill="#ffd21f" {...sk} strokeWidth="5" />)}</g>
);
const Scale: React.FC<{ x: number; y: number; s?: number; tilt: number; children?: React.ReactNode }> = ({ x, y, s = 1, tilt, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0 V-300 M-80 0 H80" stroke={K} strokeWidth="22" strokeLinecap="round" /><path d="M0 0 V-300 M-80 0 H80" stroke="#c98f52" strokeWidth="10" strokeLinecap="round" />
    <g transform={`translate(0 -300) rotate(${tilt})`}><path d="M-190 0 H190" stroke={K} strokeWidth="20" strokeLinecap="round" /><path d="M-190 0 H190" stroke="#d9a066" strokeWidth="8" strokeLinecap="round" />
      <g transform={`translate(-190 0) rotate(${-tilt})`}><path d="M0 0 L-70 120 M0 0 L70 120" stroke={K} strokeWidth="6" /><path d="M-90 120 H90 Q80 170 0 170 Q-80 170 -90 120 Z" fill="#cfd5dc" {...sk} /><g transform="translate(0 112)">{children}</g></g>
      <g transform={`translate(190 0) rotate(${-tilt})`}><path d="M0 0 L-70 120 M0 0 L70 120" stroke={K} strokeWidth="6" /><path d="M-90 120 H90 Q80 170 0 170 Q-80 170 -90 120 Z" fill="#cfd5dc" {...sk} /><rect x="-30" y="76" width="60" height="44" rx="6" fill="#6b6f78" {...sk} strokeWidth="5" /></g></g></g>
);
const Board: React.FC<{ x: number; y: number; frame: number; broken?: number; children?: React.ReactNode }> = ({ x, y, frame, broken = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${broken * 8})`}><rect x="-380" y="-300" width="760" height="560" rx="26" fill="#1a2a3a" {...sk} strokeWidth="12" /><text x="0" y="-232" textAnchor="middle" fontSize="60" fontWeight="900" fill="#39f0a0" fontFamily={FONTSTR}>BORSA</text>
    <path d={`M-320 140 L-210 40 L-120 100 L0 -60 L120 20 L240 -120 L330 -90`} stroke={broken ? '#e0342c' : '#39f0a0'} strokeWidth="16" fill="none" strokeLinecap="round" strokeLinejoin="round" />{children}</g>
);

export const Scene5: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { n, p, at, dur } = beats('s5', t, s);
  const col = { shirt: '#3a3a52', hat: 'top' as const, tie: true, mustache: true };
  const peas = { shirt: '#3da86b', hat: 'straw' as const };
  const sim = n === 4 && p < 0.8;
  const zoom = 1.14 * (1 + Math.min(p * 0.008, 0.05));
  return (
    <AbsoluteFill>
      <Stage frame={frame} zoom={zoom} cy={1500}>
        {sim ? <SimGrid frame={frame} /> : <Medieval frame={frame} />}

        {n === 1 && (
          <g>
            {[
              { k: 'kasası', x: 200, d: <Chest x={0} y={50} s={1.2} open={1} />, l: 'KASA' },
              { k: 'maaşı', x: 540, d: <g>{[0, 1, 2].map((i) => <Person key={i} x={-90 + i * 90} y={90} s={0.45} frame={frame + i * 4} act="walk" shirt="#a23a2c" hat="cap" />)}</g>, l: 'ORDU' },
              { k: 'kalbi', x: 880, d: <g><Castle x={0} y={110} s={0.3} frame={frame} /><path d="M0 -40 C-70 -110 -140 -30 0 60 C140 -30 70 -110 0 -40 Z" fill="#e0342c" {...sk} transform={`translate(0 -90) scale(${1 + Math.sin(frame / 4) * 0.08})`} /></g>, l: 'ŞEHİR' },
            ].map((it, i) => { const k = clamp((t - WX('s5_01', it.k, 0) + 0.3) / 0.4); if (k <= 0) return null; return <g key={i} transform={`translate(${it.x} 1020) scale(${0.5 + 0.5 * easeOut(k)})`} opacity={easeOut(k)}><circle r="180" fill="#fff" opacity="0.94" stroke={K} strokeWidth="10" /><g>{it.d}</g><Label x={0} y={250} txt={it.l} s={46} /></g>; })}
            <Person x={540} y={1640} s={1.5} frame={frame} act="hold" {...col} />
          </g>
        )}

        {n === 2 && (
          <g>
            <rect x="60" y="1080" width="960" height="400" rx="20" fill="#7a4a2b" {...sk} strokeWidth="10" />
            <rect x="40" y="1040" width="1000" height="60" rx="14" fill="#a8703a" {...sk} />
            {[0, 1, 2, 3, 4].map((i) => <g key={i}>{Array.from({ length: Math.min(7, 2 + Math.floor(clamp((p - i * 0.3) / 1.2) * 6)) }, (_, k) => <ellipse key={k} cx={180 + i * 180} cy={1030 - k * 24} rx="56" ry="16" fill="#ffd21f" {...sk} strokeWidth="5" />)}</g>)}
            <Person x={540} y={1640} s={1.9} frame={frame} act="hold" shirt="#a23a2c" hat="fez" mustache />
            <Ledger x={880} y={880} s={0.8} rot={8} />
            <Chip txt="MEDICI BANKASI • İTALYA" at={at(2) + 1.0} t={t} x={540} y={470} size={52} />
          </g>
        )}

        {n === 3 && (
          <g>
            <Board x={540} y={760} frame={frame} />
            {[[170, '#3a3a52', 'top'], [540, '#6b4f35', 'hood'], [900, '#c8342f', 'fez']].map(([x, c, h], i) => <g key={i}><Person x={x as number} y={1640} s={1.6} frame={frame + i * 5} act={i === 1 ? 'cheer' : 'hold'} shirt={c as string} hat={h as any} mustache /><g transform={`translate(${(x as number) + (i === 2 ? -80 : 80)} 1330)`}><rect x="-50" y="-60" width="100" height="120" rx="6" fill="#f4ead2" {...sk} strokeWidth="6" transform={`rotate(${Math.sin(frame / 8 + i) * 6})`} /><text y="14" textAnchor="middle" fontSize="40" fontWeight="900" fill="#8a3a1a" fontFamily={FONTSTR}>HİSSE</text></g></g>)}
            <Chip txt="HOLLANDA • İLK HİSSE" at={at(3) + 0.8} t={t} x={540} y={400} size={54} />
          </g>
        )}

        {n === 4 && (
          <g>
            <g transform={`translate(540 ${700 + Math.sin(frame / 12) * 8}) rotate(-5)`} opacity={easeOut((p - 0.8) / 0.3)}><rect x="-340" y="-90" width="680" height="180" rx="22" fill="#fff" stroke="#e0342c" strokeWidth="14" /><text y="26" textAnchor="middle" fontSize="92" fontWeight="900" fill="#e0342c" fontFamily={FONTSTR}>VERGİ GÜNÜ</text></g>
            <Person x={800} y={1620} s={1.7} frame={frame} act="idle" {...peas} />
            <Cow x={260} y={1600} s={1.0} frame={frame} />
          </g>
        )}

        {n === 5 && (() => { const k = clamp(p / 3.0); const cx = lerp(-500, 560, easeOut(k)); return (
          <g>
            <Person x={lerp(-60, 840, easeOut(k * 1.2))} y={1620} s={1.9} frame={frame} act={k < 0.9 ? 'walk' : 'idle'} {...col} flip />
            <Cart x={cx} y={1640} s={0.95} frame={frame} hens={4} roll={k < 0.95} />
            {p > 0.6 && <g transform="translate(250 620)" opacity={easeOut((p - 0.6) / 0.3)}><circle r="120" fill="#fff" stroke={K} strokeWidth="9" /><rect x="-60" y="-34" width="120" height="86" rx="10" fill="#7a4a2b" stroke={K} strokeWidth="7" /><path d="M-90 -90 L90 90 M90 -90 L-90 90" stroke="#e0342c" strokeWidth="22" strokeLinecap="round" opacity={clamp((p - 1.2) / 0.2)} /><Label x={0} y={190} txt="ÇANTA" s={40} /></g>}
            {p > 1.6 && <g transform="translate(830 620)" opacity={easeOut((p - 1.6) / 0.3)}><circle r="120" fill="#fff" stroke={K} strokeWidth="9" /><rect x="-76" y="-30" width="110" height="60" rx="8" fill="#e0623d" stroke={K} strokeWidth="7" /><rect x="34" y="-14" width="42" height="44" fill="#9fd8f0" stroke={K} strokeWidth="7" /><path d="M-90 -90 L90 90 M90 -90 L-90 90" stroke="#e0342c" strokeWidth="22" strokeLinecap="round" opacity={clamp((p - 2.0) / 0.2)} /><Label x={0} y={190} txt="KAMYON" s={40} /></g>}
          </g>
        ); })()}

        {n === 6 && (() => { const c0 = clamp((t - WX('s5_06', 'inek', 0) + 0.3) / 0.4); const c1 = clamp((t - WX('s5_06', 'çuval', 0) + 0.3) / 0.4); const c2 = clamp((t - WX('s5_06', 'tavuk', 0) + 0.3) / 0.4); return (
          <g>
            <Person x={880} y={1620} s={1.8} frame={frame} act="hold" {...peas} flip />
            <Person x={110} y={1620} s={1.6} frame={frame} act="idle" {...col} />
            {c0 > 0 && <g transform={`translate(${lerp(1000, 330, easeOut(c0))} 1480)`}><Cow x={0} y={0} s={1.0} frame={frame} flip /></g>}
            {c1 > 0 && [0, 1, 2].map((i) => <g key={i} opacity={clamp(c1 * 3 - i)}><Sack x={420 + i * 110} y={1640 - Math.abs(Math.sin(c1 * 3 + i)) * 0} s={1.0} /></g>)}
            {c2 > 0 && Array.from({ length: 7 }, (_, i) => <g key={i} opacity={clamp(c2 * 7 - i)}><Hen x={90 + i * 130} y={1740 + (i % 2) * 30} s={0.7} frame={frame + i * 6} pose={i % 3 ? 'idle' : 'peck'} color={['#f3ece0', '#d9a066', '#e8e0d0', '#b9784a'][i % 4]} /></g>)}
            <g transform="translate(540 600)"><rect x="-370" y="-80" width="740" height="160" rx="26" fill="#fff" stroke={K} strokeWidth="10" /><text x="-300" y="26" fontSize="52" fontWeight="900" fill={K} fontFamily={FONTSTR}>🐄 {c0 > 0 ? 1 : 0}   🌾 {c1 > 0 ? 3 : 0}   🐔 {c2 > 0 ? Math.min(7, Math.ceil(c2 * 7)) : 0}</text></g>
          </g>
        ); })()}

        {n === 7 && (() => { const esc = clamp((t - WX('s5_07', 'kaçıyor', 0) + 0.3) / 1.5); return (
          <g>
            <Scale x={540} y={1530} s={1.15} tilt={Math.sin(frame / 14) * 8 + (esc > 0 ? -10 : 8)}>{esc < 0.05 && <Hen x={0} y={0} s={0.55} frame={frame} pose="flap" />}</Scale>
            <Person x={170} y={1640} s={1.7} frame={frame} act="hold" {...col} />
            <Ledger x={170} y={1180} s={0.65} rot={-6} />
            {esc > 0 && <g transform={`translate(${lerp(540, 1250, esc)} ${lerp(1330, 1560, easeOut(esc))})`}><Hen x={0} y={0} s={0.9} frame={frame} pose="run" /></g>}
            {esc > 0 && esc < 0.6 && <Feathers x={540} y={1250} t0={WX('s5_07', 'kaçıyor', 0) - 0.2} t={t} n={14} />}
            <Emote x={170} y={960} t0={at(7) + 0.4} t={t} kind="…" s={1.2} dur={2.5} />
            <SpeedLines frame={frame} a={esc > 0 && esc < 0.9 ? 0.4 : 0} />
          </g>
        ); })()}

        {n === 8 && (
          <g>
            <Person x={330} y={1620} s={2.2} frame={frame} act="hold" {...col} />
            <Bubble x={640} y={700} lines={['EKSİK VAR.']} p={(p - 0.4) / 0.4} w={640} fs={80} />
            <g transform="translate(850 1180)"><rect x="-190" y="-110" width="380" height="220" rx="24" fill="#fff" stroke={K} strokeWidth="9" /><text y="-30" textAnchor="middle" fontSize="40" fontWeight="900" fill={K} fontFamily={FONTSTR}>TAVUK</text><text y="70" textAnchor="middle" fontSize="80" fontWeight="900" fill="#e0342c" fontFamily={FONTSTR}>6 / 7</text></g>
            <Zigzag x={560} y={1010} w={220} frame={frame} />
          </g>
        )}

        {n === 9 && (() => { const k = clamp(p / dur(9)); return (
          <g>
            <Person x={300} y={1620} s={2.0} frame={frame} act="shrug" {...peas} />
            <Person x={820} y={1620} s={1.8} frame={frame} act="hold" {...col} flip />
            <Bubble x={420} y={720} lines={['KENDİ KENDİNE KAÇTI!']} p={(p - 0.3) / 0.4} w={900} fs={52} />
            <g transform={`translate(${lerp(1100, -200, k)} 1740)`}><Hen x={0} y={0} s={0.8} frame={frame} pose="run" flip /></g>
            <Chip txt="KAÇAK TAVUK" at={at(9) + 1.4} t={t} x={540} y={450} size={56} col="#ff7a7a" />
          </g>
        ); })()}

        {n === 10 && (
          <g>
            <Person x={260} y={1620} s={2.0} frame={frame} act="think" {...col} />
            <g transform={`translate(700 930) rotate(${Math.sin(frame / 10) * 3})`}><Ledger x={0} y={0} s={2.0} /><text y="-60" textAnchor="middle" fontSize="54" fontWeight="900" fill="#e0342c" fontFamily={FONTSTR}>BORÇ:</text><text y="40" textAnchor="middle" fontSize="110" fontWeight="900" fill={K} fontFamily={FONTSTR}>{Math.floor(frame / 8) % 2 ? '?' : '??'}</text></g>
            <Quill x={880 + Math.sin(frame / 5) * 14} y={760} s={0.8} rot={-30 + Math.sin(frame / 5) * 10} />
            <Emote x={260} y={950} t0={at(10) + 0.3} t={t} kind="?" s={1.8} dur={4} />
            <Emote x={420} y={1090} t0={at(10) + 2.2} t={t} kind="💧" s={1.1} dur={4} />
          </g>
        )}

        {n === 11 && (
          <g>
            <rect x="-10" y="560" width="1100" height="980" fill="#6a5a46" {...sk} strokeWidth="9" />
            <g transform="translate(540 1100)"><rect x="-300" y="-420" width="600" height="560" rx="260" fill="#3a2f2a" {...sk} strokeWidth="12" /><rect x="-250" y="-370" width="500" height="470" rx="220" fill="#7a6a56" /><text y="-250" textAnchor="middle" fontSize="70" fontWeight="900" fill="#ffd21f" fontFamily={FONTSTR}>BANKA</text>{[0, 1, 2].map((i) => <Hen key={i} x={-130 + i * 130} y={100} s={0.8} frame={frame + i * 9} pose={i === 1 ? 'peck' : 'idle'} color={['#f3ece0', '#d9a066', '#e8e0d0'][i]} />)}</g>
            <Person x={170} y={1640} s={1.8} frame={frame} act="sow" shirt="#a23a2c" hat="fez" mustache />
            {Array.from({ length: 16 }, (_, i) => { const kk = ((frame * 0.05 + i * 0.13) % 1); return <circle key={i} cx={260 + kk * 360 + rnd(i) * 40} cy={1300 + kk * 300 - Math.sin(kk * Math.PI) * 140} r="8" fill="#e8cf8a" stroke={K} strokeWidth="3" />; })}
            <Emote x={170} y={1010} t0={at(11) + 3.0} t={t} kind="…" s={1.2} dur={3} />
          </g>
        )}

        {n === 12 && (() => { const gust = clamp((t - WX('s5_12', 'rüzgrda', 0) + 0.4) / 1.4); return (
          <g>
            <Board x={540} y={780} frame={frame} broken={gust > 0.3 ? 1 : 0} />
            {Array.from({ length: 7 }, (_, i) => { const px = 220 + i * 105, py = 640 + (i % 3) * 90; const fly = clamp(gust * 1.3 - i * 0.08); return <path key={i} transform={`translate(${px + fly * (900 + i * 60)} ${py - fly * 260 + Math.sin(frame / 4 + i) * fly * 80}) rotate(${fly * 700 + i * 30})`} d="M0 -40 Q22 0 0 40 Q-22 0 0 -40 Z" fill="#f7f1e2" stroke={K} strokeWidth="6" />; })}
            {gust > 0.1 && Array.from({ length: 10 }, (_, i) => <rect key={i} x={((frame * 40 + i * 190) % 1500) - 300} y={430 + i * 110} width={260 + (i % 3) * 120} height="9" rx="4" fill="#fff" opacity="0.7" />)}
            <Person x={190} y={1640} s={1.7} frame={frame} act={gust > 0.3 ? 'angry' : 'hold'} {...col} />
            <Person x={900} y={1640} s={1.6} frame={frame} act={gust > 0.3 ? 'cheer' : 'idle'} shirt="#c8342f" hat="fez" mustache flip />
            <Emote x={190} y={1010} t0={WX('s5_12', 'rüzgrda', 0) + 0.2} t={t} kind="!" s={1.5} dur={3} />
          </g>
        ); })()}
      </Stage>
      {n === 4 && <BigText t={t} start={at(4) + 0.2} end={at(5)} y={360} lines={[[{ t: 'ORTA ' }, { t: 'ÇAĞ', c: '#39f0a0' }]]} />}
      {n === 8 && <BigText t={t} start={at(8) + 0.3} end={at(9)} y={330} lines={[[{ t: 'EKSİK ', c: '#ff5a4a' }, { t: 'VAR' }]]} />}
      {n === 10 && <BigText t={t} start={at(10) + 2.4} end={at(11)} y={330} lines={[[{ t: 'SAYI ' }, { t: 'YOK', c: '#ff5a4a' }]]} />}
      {n === 12 && <BigText t={t} start={at(12) + 3.6} end={at(12) + 99} y={330} lines={[[{ t: 'BORSA ' }, { t: 'UÇTU', c: '#ffd21f' }]]} />}
      <OutputCard t={t} at={cardAt('s5')} rows={(CARDS as any).s5} />
    </AbsoluteFill>
  );
};
