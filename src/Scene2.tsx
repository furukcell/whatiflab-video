import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L, W, cardAt } from './timing';
import { beats, lerp } from './scene';
import { Stage } from './Stage';
import { Meso, SimGrid } from './sets2';
import { Person } from './chars';
import { Hen, Jug, Sack, Sheep, Emote, Burst, Feathers, Dust, Zigzag, rnd, Apricot } from './para';
import { BigText, Chip, OutputCard, Bubble, clamp, easeOut } from './ui';
import CARDS from './ciktilar.json';

const K = '#0a0a0a';
const FONTSTR = "Inter,'DejaVu Sans',sans-serif";
const Silver: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-90 40 L-60 -40 H60 L90 40 Z" fill="#cfd5dc" stroke={K} strokeWidth="8" strokeLinejoin="round" /><path d="M-50 -20 H40" stroke="#fff" strokeWidth="9" strokeLinecap="round" /></g>;
const Shell: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-70 30 Q-80 -60 0 -70 Q80 -60 70 30 Q0 60 -70 30 Z" fill="#ffc2c8" stroke={K} strokeWidth="8" strokeLinejoin="round" />{[-36, -12, 12, 36].map((c) => <path key={c} d={`M${c} -62 Q${c * 1.2} -10 ${c * 0.8} 40`} stroke="#e08a95" strokeWidth="6" fill="none" />)}</g>;
const StoneDisc: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle r="170" fill="#aab0b8" stroke={K} strokeWidth="10" /><circle r="34" fill="#4a4f58" stroke={K} strokeWidth="8" /><path d="M-100 -90 q40 -50 110 -50" stroke="#d9dde2" strokeWidth="12" fill="none" strokeLinecap="round" />
    <g transform="translate(250 130)"><rect x="-90" y="-60" width="180" height="62" rx="20" fill="#e0342c" stroke={K} strokeWidth="7" /><rect x="-50" y="-100" width="100" height="46" rx="16" fill="#9fd8f0" stroke={K} strokeWidth="7" />{[-52, 52].map((c) => <circle key={c} cx={c} cy="4" r="22" fill="#2a2a2a" stroke={K} strokeWidth="6" />)}</g></g>
);
const Bulb: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle r="70" fill="#fff3a0" stroke={K} strokeWidth="9" /><rect x="-30" y="62" width="60" height="44" rx="10" fill="#cfd5dc" stroke={K} strokeWidth="8" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} transform={`rotate(${i * 36 - 90})`} d="M0 -96 V-130" stroke="#ffd21f" strokeWidth="10" strokeLinecap="round" />)}</g>;
const Label: React.FC<{ x: number; y: number; txt: string; s?: number }> = ({ x, y, txt, s = 44 }) => <text x={x} y={y} textAnchor="middle" fontSize={s} fontWeight="900" fill="#fff" stroke={K} strokeWidth="10" paintOrder="stroke fill" fontFamily={FONTSTR}>{txt}</text>;

export const Scene2: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { n, p, at, dur } = beats('s2', t, s);
  const potter = { shirt: '#b5653a', hat: 'none' as const };
  const swapK = clamp((p - 0.3) / 1.3);
  const dusk = n < 10 ? 0 : n === 10 ? clamp(p / dur(10)) * 0.55 : n === 11 ? 0.55 : 0.6;
  const zoom = 1.2 * (n === 14 ? 1.04 + Math.min(p * 0.04, 0.14) : 1 + Math.min(p * 0.008, 0.04));
  const shake = n === 3 && p > 1.2 ? 8 : 0;
  const sim = n === 8 && p < 0.9;
  return (
    <AbsoluteFill>
      <Stage frame={frame} zoom={zoom} cy={1500} shake={shake}>
        {sim ? <SimGrid frame={frame} /> : <Meso frame={frame} />}
        {!sim && n < 14 && <rect width="1080" height="1920" fill="#1b1040" opacity={dusk} />}
        {n === 14 && <rect width="1080" height="1920" fill="#1b1040" opacity="0.5" />}

        {/* 1-3: takas */}
        {n <= 3 && (
          <g>
            <Person x={290} y={1520} s={1.7} frame={frame} act={n === 3 && p > 1.2 ? 'shrug' : 'idle'} shirt="#b5653a" />
            <Person x={790} y={1520} s={1.7} frame={frame} act={n === 3 && p > 1.2 ? 'shrug' : 'idle'} shirt="#3da86b" hat="straw" flip />
            {n === 1 && [0, 1].map((i) => { const k = clamp((p - 0.6 - i * 0.2) / 1.1); const a = i ? 1 - k : k; return <g key={i} transform={`translate(${lerp(i ? 760 : 300, i ? 300 : 760, k)} ${1070 - Math.sin(k * Math.PI) * 330})`} opacity={k > 0 && k < 1 ? 1 : 0}>{i ? <Jug x={0} y={40} s={0.7} rot={k * 360} /> : <Sack x={0} y={40} s={0.8} />}</g>; })}
            {n === 1 && <Chip txt="TAKAS" at={at(1) + 0.4} t={t} x={540} y={460} size={78} />}
            {n === 2 && <g><Bubble x={300} y={880} lines={['TESTİ']} p={p / 0.4} w={420} /><Bubble x={780} y={880} lines={['ARPA']} p={(p - 0.7) / 0.4} w={420} /><Jug x={300} y={1020} s={0.9} /><Sack x={780} y={1030} s={1} /></g>}
            {n === 3 && <g>{p < 1.2 ? <g><Burst x={540} y={1100} t0={at(3)} t={t} r={220} c="#6fd08a" /><path d="M360 1100 q180 -90 360 0" stroke="#fff" strokeWidth="14" fill="none" strokeLinecap="round" /></g> : <g><Zigzag x={380} y={1000} w={320} frame={frame} /><Emote x={540} y={820} t0={at(3) + 1.2} t={t} kind="!?" s={1.6} dur={3} /></g>}</g>}
          </g>
        )}

        {/* 4: reddediyor */}
        {n === 4 && (
          <g>
            <Person x={290} y={1520} s={1.7} frame={frame} act="idle" {...potter} />
            <Person x={790} y={1520} s={1.7} frame={frame} act="shrug" shirt="#3da86b" hat="straw" flip />
            <Bubble x={300} y={860} lines={['ARPA?']} p={p / 0.4} w={420} crossed showCross={p > 1.0} />
            <Sack x={780} y={1030} s={1} />
            <Emote x={290} y={1000} t0={at(4) + 1.2} t={t} kind="💧" />
            <path d={`M${560 - Math.min(1, Math.max(0, p - 0.9)) * 0} 1050`} />
          </g>
        )}

        {/* 5: koyun */}
        {n === 5 && (
          <g>
            <Person x={220} y={1520} s={1.6} frame={frame} act="idle" {...potter} />
            <Sheep x={800} y={1500} s={1.2} frame={frame} walk={false} flip />
            <Person x={930} y={1520} s={1.5} frame={frame} act="shrug" shirt="#6b4f35" hat="hood" flip />
            <Bubble x={300} y={880} lines={['KOYUN?']} p={p / 0.4} w={440} />
            <Bubble x={780} y={880} lines={['TESTİ?']} p={(p - 2.6) / 0.4} w={440} crossed showCross={p > 3.4} />
            {p > 2.6 && <Jug x={780} y={1010} s={0.8} />}
          </g>
        )}

        {/* 6: ekonomist */}
        {n === 6 && (
          <g>
            <rect x="110" y="420" width="860" height="700" rx="30" fill="#2f5a46" stroke={K} strokeWidth="14" />
            <rect x="90" y="1110" width="900" height="30" rx="12" fill="#7a4a2b" stroke={K} strokeWidth="8" />
            <circle cx="360" cy="780" r="170" fill="#3d7be0" opacity="0.55" stroke="#fff" strokeWidth="8" /><circle cx="720" cy="780" r="170" fill="#e0623d" opacity="0.55" stroke="#fff" strokeWidth="8" />
            <Label x={360} y={790} txt="İSTİYORUM" s={40} /><Label x={720} y={790} txt="İSTİYORUM" s={40} />
            <text x="540" y="800" textAnchor="middle" fontSize="150" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="10" paintOrder="stroke fill" opacity={0.5 + 0.5 * Math.abs(Math.sin(frame / 8))}>?</text>
            <text x="540" y="540" textAnchor="middle" fontSize="54" fontWeight="900" fill="#fff" fontFamily={FONTSTR}>İHTİYAÇLARIN ÇAKIŞMASI</text>
            <Person x={170} y={1560} s={1.5} frame={frame} act="think" shirt="#3a3a52" hat="top" tie mustache />
          </g>
        )}

        {/* 7: gerçek tarihte ölçü */}
        {n === 7 && (
          <g>
            <rect width="1080" height="1920" fill="#101a2e" opacity="0.55" />
            {[
              { k: 'arpa', x: 270, y: 640, d: <Sack x={0} y={70} s={1.3} c="#e8cf8a" top="#c9a24a" />, l: 'ARPA' },
              { k: 'gümüş', x: 810, y: 640, d: <Silver x={0} y={0} s={1.5} />, l: 'GÜMÜŞ' },
              { k: 'deniz', x: 270, y: 1050, d: <Shell x={0} y={0} s={1.5} />, l: 'DENİZ KABUĞU' },
              { k: 'taş', x: 790, y: 1030, d: <StoneDisc x={0} y={0} s={0.8} />, l: 'DEV TAŞ DİSK' },
            ].map((it, i) => { const k = clamp((t - W('s2_07', it.k) + 0.2) / 0.35); if (k <= 0) return null; const bob = Math.sin(frame / 8 + i) * 8;
              return <g key={i} transform={`translate(${it.x} ${it.y + bob}) scale(${0.4 + 0.6 * easeOut(k)})`} opacity={easeOut(k)}><circle r="210" fill="#fff" opacity="0.92" stroke={K} strokeWidth="10" /><g transform="translate(0 -10)">{it.d}</g><Label x={0} y={270} txt={it.l} s={42} /></g>; })}
          </g>
        )}

        {/* 9: kimse yanaşmıyor */}
        {n === 9 && (
          <g>
            {[[150, '#b5653a', 'none'], [400, '#3da86b', 'straw'], [680, '#6b4f35', 'hood'], [930, '#c8342f', 'fez']].map(([x, c, h], i) => <g key={i}><Person x={x as number} y={1540} s={1.35} frame={frame + i * 5} act={i % 2 ? 'shrug' : 'idle'} shirt={c as string} hat={h as any} flip={i > 1} /><Emote x={(x as number) + 20} y={1010} t0={at(9) + 0.4 + i * 0.5} t={t} kind={i % 2 ? '?' : '!'} s={1} dur={2.5} /></g>)}
            <g opacity={clamp((p - 0.2) / 0.3)} transform={`translate(540 ${700 + Math.sin(frame / 10) * 12})`}><Bulb x={0} y={0} s={1.3} /><path d="M-130 -130 L130 130 M130 -130 L-130 130" stroke="#e0342c" strokeWidth="26" strokeLinecap="round" opacity={clamp((p - 1.2) / 0.2)} /></g>
          </g>
        )}

        {/* 10-13: çömlekçi dolaşıyor */}
        {n === 10 && (() => { const k = clamp(p / dur(10)); const px = lerp(-100, 1100, k); return (
          <g>
            {[0, 1, 2, 3].map((i) => { const x = 140 + i * 280; const vend = ['#3da86b', '#6b4f35', '#c8342f', '#3d7be0'][i]; return <g key={i}><rect x={x - 90} y="1300" width="180" height="70" fill="#9b6a38" stroke={K} strokeWidth="7" /><Person x={x} y={1330} s={1.25} frame={frame + i * 9} act="shrug" shirt={vend} hat={(['straw', 'hood', 'fez', 'turban'] as const)[i]} /><Emote x={x} y={980} t0={at(10) + 0.5 + i * 0.9} t={t} kind="…" s={0.9} dur={1.5} /></g>; })}
            <Person x={px} y={1560} s={1.7} frame={frame} act="walk" {...potter} />
            {Array.from({ length: 5 }, (_, i) => <Jug key={i} x={px - 90 - (i % 2) * 20} y={1240 - i * 54 + Math.abs(Math.sin(frame / 3.5)) * 5} s={0.38} />)}
            <Bubble x={Math.min(700, Math.max(500, px))} y={780} lines={['KOYUNUN VAR MI?']} p={(p - 0.5) / 0.4} w={900} fs={58} />
            <g transform="translate(900 480)"><rect x="-130" y="-60" width="260" height="120" rx="26" fill="#fff" stroke={K} strokeWidth="9" /><text y="-4" textAnchor="middle" fontSize="38" fontWeight="900" fill={K} fontFamily={FONTSTR}>TESTİ</text><text y="40" textAnchor="middle" fontSize="48" fontWeight="900" fill="#e0342c" fontFamily={FONTSTR}>20</text></g>
          </g>
        ); })()}

        {/* 11: koyun yok */}
        {n === 11 && (
          <g>
            <Person x={260} y={1530} s={1.7} frame={frame} act="idle" {...potter} />
            <Person x={820} y={1530} s={1.6} frame={frame} act="shrug" shirt="#6b4f35" hat="hood" flip />
            <Sheep x={600} y={1500} s={1.0} frame={frame} walk={false} flip />
            <Emote x={820} y={980} t0={at(11) + 0.3} t={t} kind="…" s={1.2} />
            {p > 1.4 && <path d="M500 1090 L700 1290 M700 1090 L500 1290" stroke="#e0342c" strokeWidth="26" strokeLinecap="round" opacity={clamp((p - 1.4) / 0.2)} />}
            <Jug x={260} y={1080} s={0.7} />
            <Bubble x={780} y={820} lines={['İSTEMEM']} p={(p - 2) / 0.4} w={460} />
          </g>
        )}

        {/* 12: tek takas */}
        {n === 12 && (() => { const k = clamp((p - 0.8) / 0.9); return (
          <g>
            <Person x={260} y={1530} s={1.7} frame={frame} act="idle" {...potter} />
            <Person x={820} y={1530} s={1.6} frame={frame} act="idle" shirt="#3da86b" hat="straw" flip />
            <g transform={`translate(${lerp(300, 780, k)} ${1130 - Math.sin(k * Math.PI) * 260})`} opacity={k < 1 ? 1 : 0}><Jug x={0} y={40} s={0.7} rot={k * 200} /></g>
            {k >= 1 && <Jug x={820} y={1140} s={0.7} />}
            <g transform={`translate(${lerp(780, 330, k)} ${1330 - Math.sin(k * Math.PI) * 220})`}><Hen x={0} y={0} s={1.0} frame={frame} pose="flap" /></g>
            <Feathers x={540} y={1100} t0={at(12) + 1.7} t={t} />
            <Burst x={540} y={1060} t0={at(12) + 1.7} t={t} />
            <g transform="translate(900 480)"><rect x="-130" y="-60" width="260" height="120" rx="26" fill="#fff" stroke={K} strokeWidth="9" /><text y="-4" textAnchor="middle" fontSize="38" fontWeight="900" fill={K} fontFamily={FONTSTR}>TESTİ</text><text y="40" textAnchor="middle" fontSize="48" fontWeight="900" fill="#e0342c" fontFamily={FONTSTR}>{p > 1.7 ? 19 : 20}</text></g>
          </g>
        ); })()}

        {/* 13: eve gidiyor */}
        {n === 13 && (() => { const px = lerp(150, 760, clamp(p / dur(13))); return (
          <g>
            <g transform="translate(860 1230)"><rect x="-100" y="-120" width="200" height="120" fill="#c99a66" stroke={K} strokeWidth="8" /><path d="M-130 -120 L0 -230 L130 -120 Z" fill="#8a5a2e" stroke={K} strokeWidth="8" strokeLinejoin="round" /><rect x="-26" y="-70" width="52" height="70" fill="#4a2f1c" stroke={K} strokeWidth="6" /></g>
            <Person x={px} y={1540} s={1.7} frame={frame} act="walk" {...potter} />
            <Hen x={px + 60} y={1380} s={0.8} frame={frame} pose="idle" />
            <Emote x={px + 40} y={940} t0={at(13) + 0.5} t={t} kind="?" s={1.4} dur={2.5} />
            <Emote x={px + 160} y={1130} t0={at(13) + 1.8} t={t} kind="…" s={0.9} dur={2} />
            {Array.from({ length: 6 }, (_, i) => <Jug key={i} x={110 + (i % 3) * 80} y={1450 - Math.floor(i / 3) * 90} s={0.4} />)}
          </g>
        ); })()}

        {/* 14: kriz */}
        {n === 14 && (
          <g>
            {Array.from({ length: 19 }, (_, i) => { const row = Math.floor((Math.sqrt(8 * i + 1) - 1) / 2); const col = i - (row * (row + 1)) / 2; return <Jug key={i} x={250 + (col - row / 2) * 110} y={1420 - (5 - row) * 70 * 0 - row * 66} s={0.48} />; })}
            <Person x={720} y={1560} s={1.7} frame={frame} act="think" {...potter} />
            <Hen x={900} y={1440} s={0.9} frame={frame} pose="idle" flip />
            <Emote x={760} y={1020} t0={at(14) + 0.4} t={t} kind="💧" s={1.2} dur={4} />
          </g>
        )}
        <SimlessPad />
      </Stage>
      {n === 3 && p > 1.2 && <BigText t={t} start={at(3) + 1.2} end={at(4)} y={330} lines={[[{ t: 'AMA...', c: '#ffd21f' }]]} />}
      {n === 6 && <BigText t={t} start={at(6) + 0.3} end={at(7)} y={300} lines={[[{ t: 'TAKAS ' }, { t: 'SORUNU', c: '#ffd21f' }]]} />}
      {n === 8 && <BigText t={t} start={at(8) + 0.2} end={at(9)} y={380} lines={[[{ t: 'SİMÜLASYON' }], [{ t: 'DEĞİŞTİ', c: '#39f0a0' }]]} />}
      {n === 9 && <BigText t={t} start={at(9) + 1.2} end={at(10)} y={330} lines={[[{ t: 'ORTAK ÖLÇÜ ' }, { t: 'YOK', c: '#ff5a4a' }]]} />}
      {n === 12 && <BigText t={t} start={at(12) + 1.5} end={at(13)} y={330} lines={[[{ t: 'TEK TAKAS', c: '#ffd21f' }]]} />}
      {n === 14 && <BigText t={t} start={at(14) + 0.3} y={380} lines={[[{ t: 'EKONOMİK' }], [{ t: 'KRİZ #1', c: '#ff5a4a' }]]} />}
      <OutputCard t={t} at={cardAt('s2')} rows={(CARDS as any).s2} />
    </AbsoluteFill>
  );
};
const SimlessPad: React.FC = () => null;
