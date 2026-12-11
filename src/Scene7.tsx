import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt } from './timing';
import { beats, lerp, WX } from './scene';
import { Stage } from './Stage';
import { Salon, Street, SimGrid } from './sets2';
import { Person } from './chars';
import { Hen, Chick, Sack, Ledger, Drum, GuestSil, Emote, Burst, Feathers, Confetti, Dust, Zigzag, SpeedLines, rnd } from './para';
import { BigText, Chip, OutputCard, Bubble, clamp, easeOut } from './ui';
import CARDS from './ciktilar.json';

const K = '#0a0a0a';
const FONTSTR = "Inter,'DejaVu Sans',sans-serif";
const Label: React.FC<{ x: number; y: number; txt: string; s?: number; c?: string }> = ({ x, y, txt, s = 44, c = '#fff' }) => <text x={x} y={y} textAnchor="middle" fontSize={s} fontWeight="900" fill={c} stroke={K} strokeWidth="10" paintOrder="stroke fill" fontFamily={FONTSTR}>{txt}</text>;
const Gold: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><circle r="30" fill="#ffd21f" stroke={K} strokeWidth="6" /><circle r="19" fill="#ffc400" stroke="#b88a1f" strokeWidth="4" /></g>;
const Mic: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x="-8" y="-10" width="16" height="140" fill="#555" stroke={K} strokeWidth="6" /><ellipse cy="-30" rx="30" ry="38" fill="#cfd5dc" stroke={K} strokeWidth="8" /></g>;
const Notes: React.FC<{ frame: number; x: number; y: number }> = ({ frame, x, y }) => <g>{[0, 1, 2].map((i) => { const k = ((frame / 40) + i / 3) % 1; return <text key={i} x={x + Math.sin(k * 6 + i) * 40 + i * 50} y={y - k * 260} fontSize="76" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="6" paintOrder="stroke fill" opacity={1 - k}>♪</text>; })}</g>;
const bride = { shirt: '#fafafa', hat: 'veil' as const, hair: true as const };
const groom = { shirt: '#23263a', hat: 'top' as const, tie: true, mustache: false };
const Guests: React.FC<{ frame: number; clap?: boolean; y?: number }> = ({ frame, clap = true, y = 1860 }) => (
  <g>{Array.from({ length: 7 }, (_, i) => <GuestSil key={i} x={40 + i * 165} y={y + (i % 2) * 30} s={1.05} frame={frame} clap={clap} seed={i * 1.7} c={['#3a3a52', '#5a2f4a', '#2f4a5a', '#4a3a2f'][i % 4]} />)}</g>
);

export const Scene7: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { n, p, at, dur } = beats('s7', t, s);
  const sim = n === 6 && p < 0.8;
  const night = n === 16 || n === 17;
  const zoom = 1.14 * (n === 17 ? 1 + Math.min(p * 0.05, 0.3) : 1 + Math.min(p * 0.008, 0.05));
  const gold = n < 6 ? clamp((n === 4 ? p / 3 : n > 4 ? 1 : 0)) : 0;
  const BX = 380, GX = 700;
  return (
    <AbsoluteFill>
      <Stage frame={frame} zoom={zoom} cy={n === 17 ? 1100 : 1500} shake={n === 9 && p > 2.4 && p < 2.9 ? 12 : 0}>
        {sim ? <SimGrid frame={frame} /> : night ? <Street frame={frame} /> : <Salon frame={frame} />}
        {night && <rect width="1080" height="1920" fill="#0a1030" opacity="0.72" />}
        {night && Array.from({ length: 24 }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 9) * 800} r={2 + rnd(i + 3) * 3} fill="#fff" opacity={0.4 + 0.6 * Math.abs(Math.sin(frame / 14 + i))} />)}
        {night && <circle cx="850" cy="360" r="90" fill="#fff6c8" stroke={K} strokeWidth="8" />}

        {n <= 5 && n !== 1 && <Guests frame={frame} clap={n !== 3} />}
        {n === 1 && (
          <g>
            <Guests frame={frame} />
            <Person x={BX} y={1600} s={1.8} frame={frame} act="idle" {...bride} /><Person x={GX} y={1600} s={1.8} frame={frame} act="idle" {...groom} />
            <Confetti t={t} t0={at(1) + 0.2} n={40} />
            <Chip txt="TÜRKİYE • DÜĞÜN" at={at(1) + 0.4} t={t} x={540} y={430} size={64} />
          </g>
        )}
        {(n === 2 || n === 3 || n === 4 || n === 5) && (
          <g>
            {n <= 3 && <Drum x={140} y={1680} s={1.0} frame={frame} />}
            {n <= 3 && <Person x={930} y={1640} s={1.6} frame={frame} act={Math.floor(frame / 6) % 2 ? 'sow' : 'hold'} shirt="#a23a2c" hat="fez" mustache flip />}
            {n <= 3 && <Notes frame={frame} x={780} y={1100} />}
            <Person x={n === 4 ? 300 : BX} y={1600} s={1.9} frame={frame} act={n === 5 ? 'cheer' : 'idle'} {...bride} />
            <Person x={n === 4 ? 560 : GX} y={1600} s={1.9} frame={frame} act={n === 5 ? 'cheer' : 'idle'} {...groom} />
            {n === 3 && [0, 1, 2, 3, 4].map((i) => <path key={i} transform={`translate(${BX - 60 + i * 60} ${1000 - ((frame / 3 + i * 14) % 80)})`} d="M0 -20 C-30 -50 -60 -10 0 30 C60 -10 30 -50 0 -20 Z" fill="#ff6a8a" stroke={K} strokeWidth="5" opacity="0.8" />)}
            {n === 3 && <Chip txt="TAKI MERASİMİ" at={at(3) + 1.6} t={t} x={540} y={430} size={70} />}
            {n === 4 && (
              <g>
                {Array.from({ length: 3 }, (_, i) => { const k = (p * 0.55 + i * 0.34) % 1; return <g key={i}><Person x={lerp(1250, 700, k)} y={1640} s={1.5} frame={frame + i * 7} act="walk" shirt={['#6b4f35', '#c8342f', '#3da86b'][i]} hat={(['hood', 'fez', 'straw'] as const)[i]} flip />{k > 0.7 && <Gold x={lerp(700, 330, (k - 0.7) / 0.3)} y={1260 - Math.sin(((k - 0.7) / 0.3) * Math.PI) * 140} s={1.2} />}</g>; })}
                <g transform="translate(300 1230)">{Array.from({ length: Math.floor(gold * 12) }, (_, i) => <Gold key={i} x={(i % 4) * 36 - 54} y={Math.floor(i / 4) * 34 - 20} s={0.75} />)}</g>
              </g>
            )}
            {n === 5 && <g><Mic x={880} y={1460} s={1.1} /><Bubble x={540} y={640} lines={['DAYISI,', 'ÇEYREK ALTIN TAKTI!']} p={(p - 0.3) / 0.4} w={880} fs={56} /><g transform="translate(300 1230)">{Array.from({ length: 12 }, (_, i) => <Gold key={i} x={(i % 4) * 36 - 54} y={Math.floor(i / 4) * 34 - 20} s={0.75} />)}</g><Confetti t={t} t0={at(5) + 1.2} n={28} /></g>}
          </g>
        )}

        {n === 6 && (
          <g>
            <Person x={BX} y={1600} s={1.9} frame={frame} act="shrug" {...bride} /><Person x={GX} y={1600} s={1.9} frame={frame} act="shrug" {...groom} />
            {[[270, 'ALTIN'], [810, 'PARA']].map(([x, l], i) => { const k = clamp((t - WX('s7_06', i ? 'para' : 'altın', 0) + 0.2) / 0.3); const xx = clamp((t - WX('s7_06', i ? 'para' : 'altın', 0) - 0.35) / 0.2); return k > 0 ? <g key={i} transform={`translate(${x as number} 780) scale(${0.5 + 0.5 * easeOut(k)})`}><circle r="170" fill="#fff" opacity="0.94" stroke={K} strokeWidth="10" /><g transform="scale(2.6)">{i ? <g><rect x="-34" y="-22" width="68" height="44" rx="5" fill="#6fd08a" stroke={K} strokeWidth="4" /><circle r="13" fill="#e8ffe8" stroke={K} strokeWidth="3" /></g> : <Gold x={0} y={0} />}</g><Label x={0} y={236} txt={l as string} s={44} />{xx > 0 && <path d={`M-140 -140 L${-140 + 280 * xx} ${-140 + 280 * xx} M140 -140 L${140 - 280 * clamp(xx * 1.5 - 0.5)} ${-140 + 280 * clamp(xx * 1.5 - 0.5)}`} stroke="#e0342c" strokeWidth="30" strokeLinecap="round" />}</g> : null; })}
          </g>
        )}

        {n === 7 && (() => { const k = clamp(p / 1.8); return (
          <g>
            <Guests frame={frame} clap={false} />
            <Person x={BX} y={1600} s={1.9} frame={frame} act="idle" {...bride} /><Person x={GX} y={1600} s={1.9} frame={frame} act="idle" {...groom} />
            <Person x={lerp(1250, 940, easeOut(k))} y={1640} s={1.7} frame={frame} act={k < 1 ? 'walk' : 'hold'} shirt="#d85a8a" hat="scarf" flip />
            <Chick x={lerp(1250, 940, easeOut(k)) - 90} y={1390} s={1.6} frame={frame} walk={false} />
            <Emote x={BX} y={1000} t0={at(7) + 1.8} t={t} kind="…" s={1.4} dur={2.5} />
          </g>
        ); })()}

        {n === 8 && (() => { const jump = clamp((t - WX('s7_08', 'korkup', 0) + 0.1) / 0.6); return (
          <g>
            <Guests frame={frame} clap={p > 0.9 && p < 2.6} />
            <Mic x={880} y={1460} s={1.1} /><Bubble x={540} y={600} lines={['TEYZESİ, BİR', 'CİVCİV TAKTI!']} p={p / 0.4} w={800} fs={60} />
            <Person x={BX} y={1600} s={1.9} frame={frame} act={jump > 0.5 ? 'shrug' : 'idle'} {...bride} /><Person x={GX} y={1600} s={1.9} frame={frame} act="idle" {...groom} />
            <Chick x={lerp(850, BX + 20, easeOut(jump))} y={lerp(1390, 960, easeOut(jump)) - Math.sin(jump * Math.PI) * 200} s={1.6} frame={frame} walk={jump <= 0} />
            {jump >= 1 && <Feathers x={BX} y={960} t0={WX('s7_08', 'korkup', 0) + 0.5} t={t} n={10} />}
            {jump >= 1 && <Emote x={BX + 150} y={940} t0={WX('s7_08', 'korkup', 0) + 0.7} t={t} kind="💧" s={1.1} dur={3} />}
          </g>
        ); })()}

        {(n === 9 || n === 10 || n === 11 || n === 12) && (
          <g>
            <Guests frame={frame} clap={false} />
            {(() => { const fall = n === 9 ? clamp((p - 2.3) / 0.5) : n === 10 ? 1 - clamp((p - 0.4) / 0.6) : 0; return (
              <g>
                <g transform={`translate(${BX + fall * 140} ${1600 + fall * 30}) rotate(${-fall * 82} 0 0)`}><Person x={0} y={0} s={1.9} frame={frame} act={fall > 0 ? 'idle' : 'idle'} {...bride} /></g>
                {n === 9 && <Sack x={BX - 20 + fall * 10} y={1210 + fall * 380} s={1.1} c="#c9a066" top="#8a5a2e" />}
                {fall > 0.9 && n === 9 && <Dust x={BX + 100} y={1690} t0={at(9) + 2.8} t={t} />}
              </g>
            ); })()}
            {n === 9 && <g><Person x={lerp(1250, 800, clamp(p / 1.6))} y={1640} s={1.7} frame={frame} act={p < 1.6 ? 'walk' : 'hold'} shirt="#6b4f35" hat="hood" flip /><Label x={540} y={560} txt="GÜM!" s={150} c="#ffd21f" /></g>}
            <Person x={GX} y={1600} s={1.9} frame={frame} act="shrug" {...groom} />
          </g>
        )}
        {n === 9 && p < 2.4 && <g />}
        {n === 10 && (
          <g>
            <Person x={900} y={1640} s={1.8} frame={frame} act="shrug" shirt="#3da86b" hat="straw" flip />
            <Bubble x={560} y={600} lines={['İKİ HAFTA BAHÇE', 'İŞLERİNDE YARDIM!']} p={(p - 0.8) / 0.4} w={880} fs={52} />
            <Chick x={BX + 60} y={1300} s={1.4} frame={frame} walk={false} />
          </g>
        )}
        {n === 11 && (
          <g>
            <Mic x={880} y={1460} s={1.1} /><Bubble x={540} y={760} lines={['…SÖZ TAKTI.']} p={p / 0.4} w={720} fs={64} />
            {[0, 1, 2, 3].map((i) => <Emote key={i} x={180 + i * 250} y={1100 + (i % 2) * 60} t0={at(11) + 0.8 + i * 0.5} t={t} kind="…" s={1.0} dur={3} />)}
            <g transform="translate(540 1000)"><path d="M-200 0 A200 200 0 0 1 200 0" fill="none" stroke={K} strokeWidth="26" strokeLinecap="round" /><path d="M-200 0 A200 200 0 0 1 200 0" fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round" /><g transform={`rotate(${Math.sin(frame / 3) * 50 - 10} 0 0)`}><path d="M0 0 L0 -180" stroke="#e0342c" strokeWidth="14" strokeLinecap="round" /></g><circle r="20" fill={K} /><Label x={0} y={80} txt="ALKIŞ ÖLÇER" s={34} /><text y="-60" textAnchor="middle" fontSize="80" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="8" paintOrder="stroke fill">?</text></g>
          </g>
        )}
        {n === 12 && (
          <g>
            <Person x={GX - 40} y={1600} s={1.9} frame={frame} act="think" {...groom} />
            <Person x={950} y={1640} s={1.7} frame={frame} act="shrug" shirt="#6b4f35" hat="cap" flip />
            <Bubble x={420} y={640} lines={['BU İYİ Mİ,', 'KÖTÜ MÜ?']} p={(p - 0.2) / 0.4} w={640} fs={60} />
            <g transform={`translate(540 1000) rotate(${Math.sin(frame / 6) * 6})`}><text x="-130" fontSize="150">👍</text><text x="30" fontSize="150" opacity="0.8">👎</text></g>
          </g>
        )}

        {n === 13 && (
          <g>
            <Guests frame={frame} clap={false} />
            <Person x={300} y={1640} s={2.1} frame={frame} act="think" shirt="#3d7be0" hat="cap" mustache />
            {['2 HAFTA = ? ALKIŞ', '1 CİVCİV = ? ALTIN', '1 PATATES = ?'].map((tx, i) => <g key={i} transform={`translate(${620 + (i % 2) * 40} ${560 + i * 160}) rotate(${i * 4 - 4})`} opacity={clamp((p - i * 0.7) / 0.3)}><rect x="-300" y="-60" width="600" height="120" rx="20" fill="#2f5a46" stroke={K} strokeWidth="9" /><text y="22" textAnchor="middle" fontSize="54" fontWeight="900" fill="#fff" fontFamily={FONTSTR}>{tx}</text></g>)}
            <Emote x={300} y={1000} t0={at(13) + 2.4} t={t} kind="💧" s={1.3} dur={4} />
          </g>
        )}

        {(n === 14 || n === 15) && (
          <g>
            <Person x={240} y={1640} s={1.9} frame={frame} act="hold" shirt="#23263a" hat="top" tie mustache />
            <g transform="translate(700 960)"><Ledger x={0} y={0} s={2.6} />
              {n === 14 && <g>{[['civciv', '1. SAYFA: CİVCİV', -150], ['patates', '2. SAYFA: PATATES', -20], ['sözler', '3. SAYFA: SÖZLER', 110]].map(([w, tx, y], i) => { const k = clamp((t - WX('s7_14', w as string, 0) + 0.2) / 0.3); return k > 0 ? <text key={i} x="0" y={(y as number)} textAnchor="middle" fontSize="38" fontWeight="900" fill={['#d98a00', '#8a5a2e', '#3d7be0'][i]} opacity={easeOut(k)} fontFamily={FONTSTR}>{tx as string}</text> : null; })}</g>}
              {n === 15 && <g><text y="-200" textAnchor="middle" fontSize="40" fontWeight="900" fill={K} fontFamily={FONTSTR}>4. SAYFA</text>{Array.from({ length: 8 }, (_, i) => <path key={i} transform={`translate(${-90 + i * 26} ${220 - i * 52})`} d="M0 0 l-10 -16 M0 0 l0 -20 M0 0 l10 -16" stroke="#222" strokeWidth="6" strokeLinecap="round" opacity={clamp((p - 0.3 - i * 0.12) / 0.1)} />)}<Chick x={lerp(-100, 230, clamp((p - 0.3) / 1.2))} y={lerp(260, -420, clamp((p - 0.3) / 1.2))} s={0.7} frame={frame} /></g>}
            </g>
            {n === 15 && <Emote x={240} y={940} t0={at(15) + 1.0} t={t} kind="!?" s={1.6} dur={2.5} />}
          </g>
        )}

        {n === 16 && (() => { const k = clamp(p / dur(16)); const X = lerp(-100, 780, k); return (
          <g>
            <g transform={`translate(${X} 1600)`}><Person x={0} y={0} s={1.7} frame={frame} act="walk" {...bride} /><Chick x={26} y={-420} s={0.9} frame={frame} walk={false} /></g>
            <g transform={`translate(${X + 220} 1600)`}><Person x={0} y={0} s={1.7} frame={frame} act="walk" {...groom} /><Sack x={-10} y={-210} s={0.8} c="#c9a066" top="#8a5a2e" /></g>
            {Array.from({ length: 14 }, (_, i) => <g key={i} transform={`translate(${X + 80 + (i % 7) * 46 - 140} ${900 - Math.floor(i / 7) * 70 + Math.sin(frame / 7 + i) * 8}) rotate(${(i - 7) * 4})`} opacity={clamp((p - 1.2 - i * 0.05) / 0.2)}><rect x="-18" y="-24" width="36" height="48" rx="4" fill="#fff6c8" stroke={K} strokeWidth="4" /><path d="M-8 -8 h16 M-8 4 h16" stroke="#888" strokeWidth="3" /></g>)}
            <Label x={540} y={560} txt="14 SÖZ" s={110} c="#ffd21f" />
          </g>
        ); })()}

        {n === 17 && (
          <g>
            <Person x={540} y={1640} s={2.4} frame={frame} act="think" {...bride} />
            <Emote x={760} y={900} t0={at(17) + 0.4} t={t} kind="?" s={2} dur={5} />
            <Emote x={340} y={1000} t0={at(17) + 1.2} t={t} kind="💧" s={1.3} dur={5} />
            <g transform="translate(540 540)"><rect x="-380" y="-150" width="760" height="300" rx="26" fill="#fff" stroke={K} strokeWidth="11" /><rect x="-380" y="-150" width="760" height="64" rx="26" fill="#3d9a4a" stroke={K} strokeWidth="11" /><text y="-104" textAnchor="middle" fontSize="42" fontWeight="900" fill="#fff" fontFamily={FONTSTR}>SULAMA TAKVİMİ</text>{Array.from({ length: 14 }, (_, i) => <g key={i} opacity={clamp((p - 0.6 - i * 0.18) / 0.15)}><rect x={-330 + (i % 7) * 96} y={-60 + Math.floor(i / 7) * 100} width="80" height="80" rx="10" fill="#cfeedd" stroke={K} strokeWidth="5" /><text x={-290 + (i % 7) * 96} y={-6 + Math.floor(i / 7) * 100} textAnchor="middle" fontSize="48">💧</text></g>)}</g>
          </g>
        )}
      </Stage>
      {n === 5 && p > 1.2 && <BigText t={t} start={at(5) + 1.2} end={at(6)} y={330} lines={[[{ t: 'ALKIŞ!', c: '#ffd21f' }]]} />}
      {n === 6 && <BigText t={t} start={at(6) + 0.2} end={at(7)} y={420} lines={[[{ t: 'SİMÜLASYON' }], [{ t: 'DEVREDE', c: '#39f0a0' }]]} />}
      {n === 11 && <BigText t={t} start={at(11) + 1.0} end={at(12)} y={330} lines={[[{ t: 'SESSİZLİK', c: '#9fd8ff' }]]} />}
      <OutputCard t={t} at={cardAt('s7')} rows={(CARDS as any).s7} />
    </AbsoluteFill>
  );
};
