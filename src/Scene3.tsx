import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt } from './timing';
import { beats, lerp, WX } from './scene';
import { Stage } from './Stage';
import { Sard, SimGrid } from './sets2';
import { Person } from './chars';
import { Hen, Seal, Throne, CoinBig, Emote, Burst, Feathers, Confetti, Zigzag, rnd } from './para';
import { BigText, Chip, OutputCard, Bubble, clamp, easeOut } from './ui';
import CARDS from './ciktilar.json';

const K = '#0a0a0a';
const FONTSTR = "Inter,'DejaVu Sans',sans-serif";
const Coin: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><ellipse rx="52" ry="52" fill="#ffd21f" stroke={K} strokeWidth="7" /><circle r="38" fill="#ffc400" stroke="#b88a1f" strokeWidth="5" /><path d="M-18 14 q-6 -30 14 -34 q-4 -16 14 -14 q6 12 -4 22 q10 14 -2 26 Z" fill="#b88a1f" /></g>
);
const Nugget: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-44 10 Q-52 -30 -10 -40 Q40 -52 50 -6 Q56 22 8 28 Q-30 34 -44 10 Z" fill="#e8d27a" stroke={K} strokeWidth="7" strokeLinejoin="round" /><path d="M-16 -14 q14 -10 28 0" stroke="#fff" strokeWidth="7" fill="none" strokeLinecap="round" /></g>;
const Check: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${easeOut(k)})`}><circle r="58" fill="#39f0a0" stroke={K} strokeWidth="8" /><path d="M-26 2 L-8 22 L28 -20" stroke={K} strokeWidth="14" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;
const Label: React.FC<{ x: number; y: number; txt: string; s?: number; c?: string }> = ({ x, y, txt, s = 44, c = '#fff' }) => <text x={x} y={y} textAnchor="middle" fontSize={s} fontWeight="900" fill={c} stroke={K} strokeWidth="10" paintOrder="stroke fill" fontFamily={FONTSTR}>{txt}</text>;
const Banner: React.FC<{ x: number; y: number; txt: string; at: number; t: number; c?: string; w?: number; rot?: number; fs?: number }> = ({ x, y, txt, at, t, c = '#fff', w = 800, rot = 0, fs = 62 }) => { const k = easeOut((t - at) / 0.3); if (k <= 0) return null; return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${0.5 + 0.5 * k})`} opacity={k}><rect x={-w / 2} y="-60" width={w} height="120" rx="28" fill={c} stroke={K} strokeWidth="10" /><text y="22" textAnchor="middle" fontSize={fs} fontWeight="900" fill={K} fontFamily={FONTSTR}>{txt}</text></g>; };

export const Scene3: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { n, p, at, dur } = beats('s3', t, s);
  const king = { shirt: '#6a2f9a', hat: 'crown' as const, mustache: true };
  const adv = { shirt: '#2f6fd6', hat: 'turban' as const, mustache: true };
  const sim = n === 6 && p < 0.9;
  const zoom = 1.15 * (1 + Math.min(p * 0.01, 0.05));
  const shake = n === 4 ? 4 : 0;
  return (
    <AbsoluteFill>
      <Stage frame={frame} zoom={zoom} cy={1500} shake={shake}>
        {sim ? <SimGrid frame={frame} /> : <Sard frame={frame} />}

        {n === 1 && (
          <g>
            <Throne x={540} y={1470} s={1.6} />
            <Person x={540} y={1560} s={1.9} frame={frame} act="hold" {...king} />
            <Person x={190} y={1570} s={1.5} frame={frame} act="idle" {...adv} />
            <g transform="translate(540 700)"><rect x="-330" y="-76" width="660" height="152" rx="36" fill="#1b1040" stroke="#ffd21f" strokeWidth="10" opacity={easeOut(p / 0.4)} /><text y="-6" textAnchor="middle" fontSize="40" fontWeight="900" fill="#ffd21f" fontFamily={FONTSTR}>LİDYA KRALLIĞI • SARD</text><text y="52" textAnchor="middle" fontSize="54" fontWeight="900" fill="#fff" fontFamily={FONTSTR}>M.Ö. ~600 • ANADOLU</text></g>
          </g>
        )}

        {n === 2 && (() => { const press = clamp((t - WX('s3_02', 'mührünü', 0) + 0.3) / 0.35); const done = press >= 1; return (
          <g>
            <rect x="120" y="1180" width="840" height="60" rx="16" fill="#7a4a2b" stroke={K} strokeWidth="9" />
            {[0, 1, 2].map((i) => <g key={i}>{done ? <Coin x={260 + i * 280} y={1140} s={1.1} rot={i * 8 - 8} /> : <Nugget x={260 + i * 280} y={1140} s={1.2} />}</g>)}
            <Seal x={540} y={Math.min(1140, 700 + press * 300)} s={1.9} press={0} />
            <Person x={880} y={1560} s={1.8} frame={frame} act="hold" {...king} />
            {done && <Burst x={540} y={1130} t0={WX('s3_02', 'mührünü', 0) + 0.05} t={t} r={260} />}
            <Banner x={540} y={560} txt="ELEKTRUM (ALTIN + GÜMÜŞ)" at={at(2) + 0.6} t={t} c="#ffe08a" w={900} fs={50} />
          </g>
        ); })()}

        {n === 3 && (
          <g>
            <CoinBig x={540} y={820} r={230} spin={Math.sin(frame / 20) * 0.7} />
            <Person x={190} y={1570} s={1.7} frame={frame} act="idle" {...adv} />
            <Person x={880} y={1560} s={1.8} frame={frame} act="hold" {...king} />
            <Bubble x={750} y={1060} lines={['DEĞERİ BELLİ!']} p={(p - 0.4) / 0.4} w={640} fs={56} />
            <g transform={`translate(540 1190) rotate(-8) scale(${1 + 0.5 * Math.max(0, 1 - (p - 1.6) * 6)})`} opacity={clamp((p - 1.6) / 0.1)}><rect x="-300" y="-56" width="600" height="112" rx="14" fill="none" stroke="#e0342c" strokeWidth="14" /><text y="26" textAnchor="middle" fontSize="70" fontWeight="900" fill="#e0342c" fontFamily={FONTSTR}>KRALIN SÖZÜ</text></g>
          </g>
        )}

        {n === 4 && (
          <g>
            {Array.from({ length: 16 }, (_, i) => { const k = (p * 0.9 + rnd(i) * 3) % 3; return <Coin key={i} x={80 + rnd(i + 2) * 920} y={400 + k * 420} s={0.7 + rnd(i + 5) * 0.4} rot={k * 360 + i * 20} />; })}
            <Person x={220} y={1560} s={1.7} frame={frame} act={Math.floor(frame / 12) % 2 ? 'cheer' : 'idle'} shirt="#3da86b" hat="straw" />
            <Person x={560} y={1560} s={1.7} frame={frame} act="cheer" shirt="#c8342f" hat="fez" mustache />
            <Person x={880} y={1560} s={1.7} frame={frame} act={Math.floor(frame / 12) % 2 ? 'idle' : 'cheer'} shirt="#3d7be0" hat="turban" flip />
            <g transform={`translate(540 700) scale(${1 + Math.sin(frame / 6) * 0.04})`}><path d="M-240 120 L-80 -20 L20 70 L220 -150" stroke="#39f0a0" strokeWidth="36" fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M120 -150 H220 V-50" stroke="#39f0a0" strokeWidth="36" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
            <Banner x={540} y={430} txt="TİCARET HIZLANDI!" at={at(4) + 0.9} t={t} c="#ffd21f" w={860} />
          </g>
        )}

        {n === 5 && (
          <g>
            <Throne x={540} y={1470} s={1.6} />
            <Person x={540} y={1560} s={1.9} frame={frame} act="cheer" {...king} />
            {[0, 1, 2, 3, 4].map((i) => <Coin key={'a' + i} x={150 + (i % 2) * 20} y={1440 - i * 38} s={0.8} />)}
            {[0, 1, 2, 3, 4].map((i) => <g key={'g' + i} transform={`translate(930 ${1440 - i * 38})`}><ellipse rx="42" ry="42" fill="#d9dde2" stroke={K} strokeWidth="7" /><circle r="30" fill="#c2c8d0" stroke="#8a919b" strokeWidth="5" /></g>)}
            <Label x={160} y={1210} txt="ALTIN" s={40} c="#ffd21f" /><Label x={930} y={1210} txt="GÜMÜŞ" s={40} />
            <Banner x={540} y={470} txt='BATIDA: "KREZÜS KADAR ZENGİN"' at={WX('s3_05', 'batıda', 0)} t={t} c="#fff" w={960} fs={44} rot={-2} />
            <Banner x={540} y={640} txt='BİZDE: "KARUN KADAR ZENGİN"' at={WX('s3_05', 'karun', 0) - 0.1} t={t} c="#ffe08a" w={960} fs={44} rot={2} />
          </g>
        )}

        {n === 6 && (
          <g>
            <Throne x={540} y={1470} s={1.6} />
            <Person x={540} y={1560} s={1.9} frame={frame} act="idle" {...king} />
            <Person x={170} y={1570} s={1.5} frame={frame} act="idle" {...adv} />
            {[0, 1].map((i) => <Hen key={i} x={((frame * (1.4 + i * 0.5) + i * 600) % 1400) - 150} y={1700 + i * 60} s={0.75} frame={frame + i * 8} pose="walk" />)}
            <Chip txt="SİMÜLASYON" at={at(6) + 0.9} t={t} x={540} y={470} size={60} col="#39f0a0" />
          </g>
        )}

        {n === 7 && (
          <g>
            {[
              { k: 'altın', x: 270, d: <g>{[0, 1, 2, 3].map((i) => <Coin key={i} x={(i % 2) * 50 - 25} y={-i * 26} s={0.9} />)}</g>, l: 'ALTIN' },
              { k: 'ateş', x: 540, d: <g><path d={`M0 20 Q-70 -50 0 ${-170 - Math.sin(frame / 2) * 14} Q70 -50 0 20 Z`} fill="#ff8a1f" stroke={K} strokeWidth="8" /><path d={`M0 20 Q-34 -20 0 ${-80 - Math.sin(frame / 2.4) * 8} Q34 -20 0 20 Z`} fill="#ffd21f" /></g>, l: 'ATEŞ' },
              { k: 'kralın', x: 810, d: <Seal x={0} y={60} s={1.2} />, l: 'MÜHÜR' },
            ].map((it, i) => { const c = clamp((t - WX('s3_07', it.k, 0) + 0.2) / 0.4); const ck = clamp((t - WX('s3_07', 'hazır', i) - 0.1) / 0.3);
              return <g key={i}>{c > 0 && <g transform={`translate(${it.x} 1000) scale(${0.5 + 0.5 * easeOut(c)})`} opacity={easeOut(c)}><circle r="190" fill="#fff" stroke={K} strokeWidth="10" opacity="0.92" /><g transform="translate(0 10)">{it.d}</g><Label x={0} y={270} txt={it.l} s={46} /></g>}<Check x={it.x + 110} y={820} k={ck} /></g>; })}
            <Person x={540} y={1650} s={1.3} frame={frame} act="idle" {...king} />
          </g>
        )}

        {n === 8 && (
          <g>
            <Person x={260} y={1570} s={1.9} frame={frame} act="hold" {...adv} />
            <Person x={840} y={1560} s={1.8} frame={frame} act="think" {...king} />
            <g transform="translate(540 520) rotate(-3) scale(0.85)"><rect x="-340" y="-230" width="680" height="460" rx="30" fill="#f4ead2" stroke={K} strokeWidth="10" />
              <Nugget x={-210} y={-10} s={1.4} />
              <path d={`M-120 -10 H${-120 + 70 * clamp((p - 0.5) / 0.4)}`} stroke={K} strokeWidth="12" strokeLinecap="round" /><path d="M-40 -34 L-10 -10 L-40 14" stroke={K} strokeWidth="12" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={clamp((p - 0.9) / 0.2)} />
              {[0, 1, 2].map((i) => <g key={i} opacity={clamp((p - 1.2 - i * 0.25) / 0.2)}><Coin x={80 + i * 90} y={-40 + (i % 2) * 70} s={0.95} /></g>)}
              <text x="0" y="170" textAnchor="middle" fontSize="40" fontWeight="900" fill={K} opacity={clamp((p - 2.4) / 0.3)} fontFamily={FONTSTR}>+ KRALIN RESMİ</text></g>
          </g>
        )}

        {n === 9 && (
          <g>
            <Throne x={540} y={1470} s={1.6} />
            <Person x={540} y={1560} s={1.9} frame={frame} act="think" {...king} />
            <Person x={170} y={1570} s={1.5} frame={frame} act="idle" {...adv} />
            <Coin x={150} y={1130} s={1.2} rot={frame * 3} />
            <Bubble x={560} y={760} lines={['NE İŞE', 'YARAYACAK?']} p={p / 0.4} w={640} fs={62} />
            <Emote x={800} y={1020} t0={at(9) + 0.8} t={t} kind="?" s={1.6} dur={3} />
          </g>
        )}

        {n === 10 && (
          <g>
            <Person x={300} y={1570} s={2.0} frame={frame} act="shrug" {...adv} />
            <Person x={860} y={1560} s={1.7} frame={frame} act="idle" {...king} />
            <Emote x={300} y={1010} t0={at(10) + 0.3} t={t} kind="💧" s={1.2} dur={5} />
            <Bubble x={420} y={720} lines={['ŞEY… ÖYLE…']} p={(p - 0.2) / 0.4} w={640} fs={58} />
            <g transform="translate(560 1110)" opacity={clamp((p - 2.4) / 0.4)}><rect x="-290" y="-110" width="580" height="190" rx="24" fill="#f4ead2" stroke={K} strokeWidth="10" /><text y="-40" textAnchor="middle" fontSize="36" fontWeight="900" fill="#8a5a2e" fontFamily={FONTSTR}>SÖZLÜK</text>
              <text y="40" textAnchor="middle" fontSize="80" fontWeight="900" fill={K} letterSpacing="14" fontFamily={FONTSTR}>{['P', 'A', 'R', 'A'].map((c, i) => (clamp((p - 3.4) / 0.4) > i / 4 ? '_' : c)).join(' ')}</text></g>
          </g>
        )}

        {n === 11 && (() => { const pr = clamp((t - WX('s3_11', 'mührünü', 0) + 0.2) / 0.4); const th = clamp((t - WX('s3_11', 'taht', 0) + 0.8) / 0.5); return (
          <g>
            {th > 0 && <g transform={`translate(780 ${1470 + (1 - easeOut(th)) * 400})`}><Throne x={0} y={0} s={1.5} /></g>}
            <Person x={330} y={1570} s={1.9} frame={frame} act={p < 1.3 ? 'shrug' : 'hold'} {...king} />
            <g><ellipse cx="560" cy="1330" rx="130" ry="56" fill="#e0b070" stroke={K} strokeWidth="9" />{pr >= 1 && <path d="M520 1330 q40 -30 80 0 q-40 24 -80 0 Z" fill="#b88a1f" opacity="0.9" />}</g>
            <Seal x={560} y={Math.min(1290, 980 + pr * 310)} s={1.2} />
            {pr >= 1 && <Burst x={560} y={1290} t0={WX('s3_11', 'mührünü', 0) + 0.2} t={t} c="#fff" r={140} />}
            <Emote x={330} y={960} t0={at(11) + 0.2} t={t} kind="…" s={1.2} dur={1.5} />
            {th >= 1 && <Burst x={780} y={1100} t0={WX('s3_11', 'taht', 0) + -0.3} t={t} r={260} />}
          </g>
        ); })()}

        {n === 12 && (
          <g>
            <rect x="-10" y="860" width="1100" height="420" fill="#3f9fc4" stroke={K} strokeWidth="9" />
            {[900, 980, 1060, 1140, 1220].map((y, i) => <path key={y} d={`M${-200 + ((frame * (2 + i * 0.7)) % 200)} ${y} ${'q50 -20 100 0 t100 0 '.repeat(8)}`} stroke="#bfe8f5" strokeWidth="7" fill="none" />)}
            {Array.from({ length: 26 }, (_, i) => <g key={i} transform={`translate(${((frame * (3 + (i % 4)) + i * 170) % 1250) - 80} ${900 + (i * 53) % 340})`}><circle r={8 + (i % 3) * 4} fill="#ffd21f" stroke={K} strokeWidth="3" opacity={0.6 + 0.4 * Math.abs(Math.sin(frame / 6 + i))} /></g>)}
            <Hen x={((frame * 1.3) % 1300) - 100} y={1560} s={1.1} frame={frame} pose="peck" />
            <Person x={880} y={1570} s={1.8} frame={frame} act="idle" {...adv} />
            <Emote x={880} y={1000} t0={at(12) + 2.4} t={t} kind="…" s={1.4} dur={3} />
            <Chip txt="PAKTOLOS NEHRİ" at={at(12) + 0.3} t={t} x={540} y={780} size={52} />
          </g>
        )}

        {n === 13 && (() => { const sc = clamp((t - WX('s3_13', 'hiç', 1) + 0.2) / 0.3); return (
          <g>
            <Throne x={540} y={1470} s={1.6} />
            <Person x={540} y={1560} s={1.9} frame={frame} act="shrug" {...king} />
            <Banner x={540} y={470} txt={'"KREZÜS KADAR ZENGİN"'} at={at(13) + 0.3} t={t} c="#fff" w={920} fs={50} />
            {sc > 0 && <g><path d={`M110 ${470 - 70} L${110 + 860 * sc} ${470 + 70 * sc}`} stroke="#e0342c" strokeWidth="26" strokeLinecap="round" /><Burst x={540} y={470} t0={WX('s3_13', 'hiç', 1) - 0.1} t={t} c="#e0342c" r={300} /></g>}
            <g opacity={clamp((p - 0.8) / 0.3)}><rect x="120" y="610" width="840" height="250" rx="24" fill="#f4ead2" stroke={K} strokeWidth="10" /><text x="540" y="680" textAnchor="middle" fontSize="44" fontWeight="900" fill="#8a5a2e" fontFamily={FONTSTR}>EN ZENGİN İNSANLAR</text><text x="540" y="790" textAnchor="middle" fontSize="70" fontWeight="900" fill="#c9b99a" fontFamily={FONTSTR}>— boş —</text></g>
          </g>
        ); })()}

        {n === 14 && (
          <g>
            <Throne x={540} y={1470} s={1.7} />
            <Person x={540} y={1560} s={1.9} frame={frame} act="cheer" {...king} />
            {[[220, 1580, 1.0], [860, 1600, 1.1], [100, 1700, 0.8], [980, 1720, 0.9], [380, 1700, 0.9], [700, 1720, 0.85], [540, 1180, 0.8]].map(([x, y, sc], i) => <Hen key={i} x={x as number} y={y as number} s={(sc as number) * clamp(1.2 - (at(14) + i * 0.25 - t + 0.2))} frame={frame + i * 6} pose={i % 3 === 0 ? 'peck' : 'idle'} flip={i % 2 === 1} color={['#f3ece0', '#d9a066', '#e8e0d0', '#b9784a'][i % 4]} />)}
            <Banner x={540} y={460} txt='"KRAL KADAR TAVUKLU"' at={at(14) + 0.8} t={t} c="#ffd21f" w={940} fs={56} />
            <Feathers x={540} y={760} t0={at(14) + 0.9} t={t} n={22} />
            <Confetti t={t} t0={at(14) + 1.0} n={36} />
          </g>
        )}
      </Stage>
      {n === 2 && <BigText t={t} start={at(2) + 2.6} end={at(3)} y={340} lines={[[{ t: 'İLK ' }, { t: 'SİKKE', c: '#ffd21f' }]]} />}
      {n === 6 && <BigText t={t} start={at(6) + 0.2} end={at(7)} y={360} lines={[[{ t: 'SİMÜLASYON' }], [{ t: 'DEVREDE', c: '#39f0a0' }]]} />}
      {n === 10 && <BigText t={t} start={at(10) + 3.2} end={at(11)} y={340} lines={[[{ t: 'PARA ' }, { t: 'YOK', c: '#ff5a4a' }]]} />}
      <OutputCard t={t} at={cardAt('s3')} rows={(CARDS as any).s3} />
    </AbsoluteFill>
  );
};
