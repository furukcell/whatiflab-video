import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt } from './timing';
import { beats, lerp, WX } from './scene';
import { Stage } from './Stage';
import { Street, SimGrid } from './sets2';
import { Person } from './chars';
import { Hen, Egg, Apartment, PhoneBig, Emote, Burst, Feathers, Confetti, Zigzag, SpeedLines, rnd } from './para';
import { BigText, Chip, OutputCard, Bubble, clamp, easeOut } from './ui';
import CARDS from './ciktilar.json';

const K = '#0a0a0a';
const FONTSTR = "Inter,'DejaVu Sans',sans-serif";
const Label: React.FC<{ x: number; y: number; txt: string; s?: number; c?: string }> = ({ x, y, txt, s = 44, c = '#fff' }) => <text x={x} y={y} textAnchor="middle" fontSize={s} fontWeight="900" fill={c} stroke={K} strokeWidth="10" paintOrder="stroke fill" fontFamily={FONTSTR}>{txt}</text>;
const BigCage: React.FC<{ x: number; y: number; s?: number; frame: number; n?: number }> = ({ x, y, s = 1, frame, n = 6 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }, (_, i) => <Hen key={i} x={-120 + (i % 3) * 120} y={i < 3 ? -6 : -118} s={0.42} frame={frame + i * 7} pose={i % 2 ? 'peck' : 'walk'} color={['#f3ece0', '#d9a066', '#e8e0d0', '#b9784a'][i % 4]} />)}
    <rect x="-190" y="-250" width="380" height="250" rx="18" fill="none" stroke={K} strokeWidth="18" /><rect x="-190" y="-250" width="380" height="250" rx="18" fill="none" stroke="#b9bfc7" strokeWidth="8" />
    {[-130, -65, 0, 65, 130].map((cx) => <path key={cx} d={`M${cx} -250 V0`} stroke="#b9bfc7" strokeWidth="8" />)}
    <path d="M-80 -250 Q0 -340 80 -250" fill="none" stroke={K} strokeWidth="18" strokeLinecap="round" /><path d="M-80 -250 Q0 -340 80 -250" fill="none" stroke="#b9bfc7" strokeWidth="8" strokeLinecap="round" />
  </g>
);
const Door: React.FC<{ x: number; y: number; s?: number; open?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x="-150" y="-520" width="300" height="520" fill="#5a3d28" stroke={K} strokeWidth="12" /><rect x="-110" y="-480" width="220" height="190" fill="#7a5a3c" stroke={K} strokeWidth="8" /><rect x="-110" y="-250" width="220" height="190" fill="#7a5a3c" stroke={K} strokeWidth="8" /><circle cx="100" cy="-240" r="14" fill="#ffd21f" stroke={K} strokeWidth="5" /><rect x="-60" y="-570" width="120" height="54" rx="8" fill="#fff" stroke={K} strokeWidth="7" /><text y="-528" textAnchor="middle" fontSize="38" fontWeight="900" fill={K} fontFamily={FONTSTR}>No:5</text></g>
);
const Tumble: React.FC<{ x: number; y: number; frame: number }> = ({ x, y, frame }) => (
  <g transform={`translate(${x} ${y}) rotate(${frame * 9})`}><circle r="52" fill="none" stroke={K} strokeWidth="18" /><circle r="52" fill="none" stroke="#b08a4a" strokeWidth="8" strokeDasharray="24 10" />{[0, 60, 120].map((a) => <path key={a} transform={`rotate(${a})`} d="M-50 0 H50" stroke="#b08a4a" strokeWidth="7" />)}</g>
);

export const Scene6: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { n, p, at, dur } = beats('s6', t, s);
  const land = { shirt: '#a23a2c', hat: 'cap' as const, mustache: true };
  const ten = { shirt: '#3d7be0', hair: true as const };
  const sim = n === 1 && p > 2.2 || n === 4 && p < 0.7;
  const zoom = 1.14 * (n === 13 ? 1 + Math.min(p * 0.06, 0.25) : 1 + Math.min(p * 0.008, 0.05));
  const door = n >= 4 && n <= 13 && n !== 9;
  return (
    <AbsoluteFill>
      <Stage frame={frame} zoom={zoom} cy={n === 13 ? 1100 : 1500} shake={n === 13 ? 2 : 0}>
        {sim ? <SimGrid frame={frame} /> : n === 9 ? <rect width="1080" height="1920" fill="#a89a82" /> : <Street frame={frame} />}
        {n === 13 && <rect width="1080" height="1920" fill="#101826" opacity={Math.min(0.55, p * 0.25)} />}

        {(n === 1 || n === 2) && <Apartment x={540} y={1560} s={1.35} frame={frame} hens={n === 2 ? [] : []} />}
        {n === 1 && (
          <g>
            <g transform="translate(540 560)"><text textAnchor="middle" fontSize="210" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="14" paintOrder="stroke fill" fontFamily="'DejaVu Sans Mono',monospace">{Math.round(lerp(-600, 2026, easeOut(clamp(p / 2.0))))  <= 0 ? `M.Ö. ${-Math.round(lerp(-600, 2026, easeOut(clamp(p / 2.0))))}` : Math.round(lerp(-600, 2026, easeOut(clamp(p / 2.0))))}</text></g>
          </g>
        )}
        {n === 2 && (
          <g>
            <Person x={150} y={1640} s={1.6} frame={frame} act="angry" {...land} />
            <g transform={`translate(540 460) rotate(${Math.sin(frame / 3) * (p < 1.3 ? 4 : 0)})`}><rect x="-210" y="-150" width="420" height="300" rx="28" fill="#fff" stroke={K} strokeWidth="12" /><rect x="-210" y="-150" width="420" height="80" rx="28" fill="#e0342c" stroke={K} strokeWidth="12" /><text y="-92" textAnchor="middle" fontSize="52" fontWeight="900" fill="#fff" fontFamily={FONTSTR}>AYIN</text><text y="78" textAnchor="middle" fontSize="190" fontWeight="900" fill={K} fontFamily={FONTSTR}>1</text></g>
            <g transform={`translate(720 760) rotate(-10) scale(${clamp((p - 1.0) / 0.15) > 0 ? 1 + 0.4 * Math.max(0, 1 - (p - 1.0) * 8) : 0})`}><rect x="-230" y="-70" width="460" height="140" rx="12" fill="none" stroke="#e0342c" strokeWidth="16" /><text y="34" textAnchor="middle" fontSize="100" fontWeight="900" fill="#e0342c" fontFamily={FONTSTR}>KİRA</text></g>
          </g>
        )}

        {n === 3 && (
          <g>
            <PhoneBig x={540} y={900} s={1.0} glow="#39f0a0">
              <text y="-330" textAnchor="middle" fontSize="44" fontWeight="900" fill="#9fb4c8" fontFamily={FONTSTR}>BANKA UYGULAMASI</text>
              <rect x="-170" y="-250" width="340" height="110" rx="22" fill="#16314f" stroke="#39f0ff" strokeWidth="5" /><text y="-175" textAnchor="middle" fontSize="60" fontWeight="900" fill="#fff" fontFamily={FONTSTR}>12.000 ₺</text>
              <rect x="-170" y="-110" width="340" height="80" rx="18" fill="#16314f" stroke="#39f0ff" strokeWidth="4" /><text y="-56" textAnchor="middle" fontSize="38" fontWeight="800" fill="#9fb4c8" fontFamily={FONTSTR}>Ev Sahibi • TR12 ...</text>
              {(() => { const pr = clamp((t - WX('s6_03', 'havale', 0) + 0.6) / 0.25); const ok = clamp((t - WX('s6_03', 'bitti', 0) + 0.2) / 0.25); return <g><g transform={`translate(0 ${60 + (pr > 0 && ok === 0 ? 8 : 0)}) scale(${1 - (pr > 0 && ok === 0 ? 0.04 : 0)})`}><rect x="-170" y="-50" width="340" height="100" rx="26" fill={ok ? '#39f0a0' : '#2f6fd6'} stroke={K} strokeWidth="6" /><text y="18" textAnchor="middle" fontSize="54" fontWeight="900" fill="#fff" fontFamily={FONTSTR}>{ok ? '✓ GÖNDERİLDİ' : 'HAVALE ET'}</text></g>{ok > 0 && <circle r={160 * ok} cy="60" fill="none" stroke="#39f0a0" strokeWidth="10" opacity={1 - ok} />}</g>; })()}
            </PhoneBig>
            <Person x={150} y={1660} s={1.3} frame={frame} act="hold" {...ten} />
            <Chip txt="NORMAL DÜNYA" at={at(3) + 0.2} t={t} x={540} y={400} size={56} col="#39f0a0" />
          </g>
        )}

        {door && <Door x={560} y={1500} s={1.6} />}
        {n >= 4 && n <= 8 && (
          <g>
            <Person x={190} y={1640} s={1.9} frame={frame} act={n === 5 || n === 6 ? 'angry' : n === 8 ? 'think' : 'hold'} {...land} />
            <Person x={870} y={1640} s={1.9} frame={frame} act="hold" {...ten} flip />
            <BigCage x={870} y={1380} s={0.8} frame={frame} />
          </g>
        )}
        {n === 4 && <g><Chip txt="6 TAVUK" at={at(4) + 2.4} t={t} x={540} y={420} size={74} /><Emote x={190} y={980} t0={at(4) + 1.2} t={t} kind="?" s={1.4} dur={3} /></g>}
        {n === 5 && <g><Bubble x={370} y={680} lines={['BU NE?']} p={p / 0.3} w={420} fs={70} /><Bubble x={760} y={820} lines={['KİRA.']} p={(p - 1.0) / 0.3} w={380} fs={70} /></g>}
        {n === 6 && (
          <g>
            <Bubble x={430} y={620} lines={['ANLAŞMA', '12 TAVUKTU!']} p={p / 0.3} w={560} fs={60} />
            <g transform="translate(540 1010)">{Array.from({ length: 12 }, (_, i) => <g key={i} opacity={clamp((p - 0.8 - i * 0.12) / 0.2)}><circle cx={(i % 6) * 100 - 250} cy={Math.floor(i / 6) * 100} r="42" fill={i < 6 ? '#fff' : '#ffe9a8'} stroke={K} strokeWidth="6" /><text x={(i % 6) * 100 - 250} y={Math.floor(i / 6) * 100 + 18} textAnchor="middle" fontSize="48">🐔</text></g>)}</g>
          </g>
        )}
        {n === 7 && (
          <g>
            <Bubble x={600} y={640} lines={['YUMURTAYI', 'DA SAY!']} p={p / 0.3} w={560} fs={60} />
            {Array.from({ length: 6 }, (_, i) => { const k = clamp((p - 0.9 - i * 0.2) / 0.5); return k > 0 ? <Egg key={i} x={680 + (i % 3) * 90 - 30} y={1100 + Math.floor(i / 3) * -60 - Math.sin(k * Math.PI) * 120 + 160 * (1 - k) * 0} s={1.2} rot={k * 360} /> : null; })}
            <g transform="translate(540 1010)" opacity={clamp((p - 2.4) / 0.4)}><rect x="-300" y="-70" width="600" height="140" rx="24" fill="#fff" stroke={K} strokeWidth="9" /><text y="26" textAnchor="middle" fontSize="66" fontWeight="900" fill={K} fontFamily={FONTSTR}>6🐔 + 6🥚 = 12</text></g>
          </g>
        )}
        {n === 8 && (
          <g>
            <Emote x={190} y={930} t0={at(8) + 0.2} t={t} kind="…" s={1.5} dur={2.4} />
            {p > 2.6 && <g><g transform={`translate(540 700) scale(${easeOut((p - 2.6) / 0.3)})`}><rect x="-280" y="-70" width="560" height="140" rx="24" fill="#39f0a0" stroke={K} strokeWidth="10" /><text y="26" textAnchor="middle" fontSize="80" fontWeight="900" fill={K} fontFamily={FONTSTR}>KABUL ✓</text></g><Burst x={540} y={700} t0={at(8) + 2.6} t={t} r={280} /></g>}
            {p > 3.4 && <Emote x={190} y={930} t0={at(8) + 3.4} t={t} kind="?" s={1.5} dur={2.5} />}
          </g>
        )}

        {n === 9 && (
          <g>
            <rect x="130" y="440" width="820" height="340" rx="18" fill="#fff" stroke={K} strokeWidth="12" /><text x="540" y="540" textAnchor="middle" fontSize="60" fontWeight="900" fill="#e0342c" fontFamily={FONTSTR}>BİNA YÖNETİMİ • ACİL</text><text x="540" y="640" textAnchor="middle" fontSize="52" fontWeight="900" fill={K} fontFamily={FONTSTR}>GÜNDEM:</text><text x="540" y="720" textAnchor="middle" fontSize="50" fontWeight="900" fill="#e0342c" fontFamily={FONTSTR}>2. KATTAN TAVUK SESİ</text>
            <rect x="100" y="1470" width="880" height="60" rx="14" fill="#7a4a2b" stroke={K} strokeWidth="9" />
            {[[170, '#3d7be0', 'cap'], [420, '#c8342f', 'fez'], [680, '#3da86b', 'straw'], [920, '#6b4f35', 'hood']].map(([x, c, h], i) => <g key={i}><Person x={x as number} y={1600} s={1.7} frame={frame + i * 5} act={i % 2 ? 'angry' : 'shrug'} shirt={c as string} hat={h as any} mustache={i !== 0} /><Emote x={(x as number) + 20} y={1000} t0={at(9) + 0.8 + i * 0.5} t={t} kind={i % 2 ? '!' : '?'} s={0.9} dur={2.5} /></g>)}
            {[0, 1, 2].map((i) => <text key={i} x={140 + i * 360} y={760 + Math.sin(frame / 5 + i) * 14} fontSize="64" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="9" paintOrder="stroke fill" opacity={clamp((p - 2.6 - i * 0.4) / 0.2)} transform={`rotate(${i * 8 - 8} ${140 + i * 360} 760)`} fontFamily={FONTSTR}>KOK KOK!</text>)}
          </g>
        )}

        {n >= 10 && n <= 13 && (
          <g>
            <Person x={n === 10 ? 220 : 820} y={1640} s={1.9} frame={frame} act={n === 10 ? 'angry' : n === 13 ? 'think' : 'shrug'} shirt="#6b4f35" hat="scarf" />
            <Person x={n === 10 ? 820 : 280} y={1640} s={1.9} frame={frame} act="hold" {...ten} flip={n === 10} />
          </g>
        )}
        {n === 10 && <g>{p < 1.2 && [0, 1, 2].map((i) => <path key={i} d={`M${380 + i * 20} ${1180 - i * 30} l${40} ${-10}`} stroke={K} strokeWidth="8" strokeLinecap="round" opacity={Math.floor(frame / 4) % 2 ? 1 : 0.3} />)}<Bubble x={540} y={660} lines={['BORÇ VERİR', 'MİSİN?']} p={(p - 0.9) / 0.4} w={640} fs={62} /><Hen x={800} y={1400} s={0.7} frame={frame} pose="idle" /></g>}
        {n === 11 && <g><Bubble x={600} y={690} lines={['PARAM YOK']} p={p / 0.3} w={640} fs={72} crossed showCross={p > 1.4} /><Tumble x={((frame * 4) % 1500) - 200} y={1730} frame={frame} /></g>}
        {n === 12 && (
          <g>
            <Bubble x={560} y={620} lines={['BUGÜN VEREBİLECEĞİM', 'HİÇBİR ŞEY BULAMADIM']} p={p / 0.4} w={860} fs={48} />
            {[0, 1].map((i) => <path key={i} d={`M${760 + i * 90} 1230 q30 60 0 100 q-30 -40 0 -100`} fill="#fff" stroke={K} strokeWidth="6" opacity={clamp((p - 1.2) / 0.3)} />)}
            <Emote x={820} y={1000} t0={at(12) + 2.2} t={t} kind="…" s={1.4} dur={3} />
          </g>
        )}
        {n === 13 && (
          <g>
            <g transform={`translate(540 ${700 + Math.sin(frame / 3) * 3})`}><text textAnchor="middle" fontSize="62" fontWeight="900" fill="#fff" stroke={K} strokeWidth="12" paintOrder="stroke fill" fontFamily={FONTSTR} opacity={clamp(p / 0.5)}>
              <tspan x="0" dy="0">bugün verebileceğim</tspan><tspan x="0" dy="96" fill="#ff7a7a">hiçbir şey</tspan><tspan x="0" dy="96">bulamadım</tspan></text></g>
            <Emote x={820} y={1000} t0={at(13) + 0.6} t={t} kind="💧" s={1.3} dur={4} />
            {Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${rnd(i) * 1080} ${((frame * 22 + i * 130) % 1900)} v40`} stroke="#9fd8ff" strokeWidth="4" opacity="0.6" />)}
          </g>
        )}

        {n === 14 && (
          <g>
            {[
              { k: 'kredi', x: 270, y: 640, d: <g><rect x="-110" y="-70" width="220" height="140" rx="18" fill="#3d7be0" stroke={K} strokeWidth="8" /><rect x="-110" y="-30" width="220" height="30" fill="#1d1f27" /></g>, l: 'KREDİ KARTI' },
              { k: 'taksit', x: 810, y: 640, d: <text y="30" textAnchor="middle" fontSize="110" fontWeight="900" fill={K} fontFamily={FONTSTR}>12x</text>, l: 'TAKSİT' },
              { k: 'ay', x: 540, y: 1080, d: <g><rect x="-100" y="-90" width="200" height="180" rx="20" fill="#fff" stroke={K} strokeWidth="8" /><rect x="-100" y="-90" width="200" height="50" rx="20" fill="#e0342c" stroke={K} strokeWidth="8" /><text y="58" textAnchor="middle" fontSize="100" fontWeight="900" fill={K}>30</text></g>, l: 'AY SONU' },
            ].map((it, i) => { const k = clamp((t - WX('s6_14', it.k, 0) + 0.2) / 0.3); const x = clamp((t - WX('s6_14', it.k, 0) - 0.35) / 0.2); if (k <= 0) return null; return <g key={i} transform={`translate(${it.x} ${it.y}) scale(${0.5 + 0.5 * easeOut(k)})`} opacity={easeOut(k)}><circle r="170" fill="#fff" opacity="0.94" stroke={K} strokeWidth="10" /><g transform="scale(0.9)">{it.d}</g><Label x={0} y={236} txt={it.l} s={42} />{x > 0 && <path d={`M-140 -140 L${-140 + 280 * x} ${-140 + 280 * x} M140 -140 L${140 - 280 * clamp(x * 1.5 - 0.5)} ${-140 + 280 * clamp(x * 1.5 - 0.5)}`} stroke="#e0342c" strokeWidth="30" strokeLinecap="round" />}</g>; })}
            {(() => { const k = clamp((t - WX('s6_14', 'kümes', 0) + 0.2) / 0.4); return k > 0 ? <g transform={`translate(540 1350) scale(${easeOut(k)})`}><rect x="-370" y="-80" width="740" height="160" rx="30" fill="#ffd21f" stroke={K} strokeWidth="12" /><text y="30" textAnchor="middle" fontSize="84" fontWeight="900" fill={K} fontFamily={FONTSTR}>KÜMES SEZONU 🐔</text></g> : null; })()}
            {Array.from({ length: 5 }, (_, i) => <Hen key={i} x={((frame * (2 + i * 0.3) + i * 260) % 1400) - 150} y={1740 + (i % 2) * 40} s={0.7} frame={frame + i * 5} pose="walk" color={['#f3ece0', '#d9a066', '#e8e0d0'][i % 3]} />)}
            <Feathers x={540} y={1350} t0={WX('s6_14', 'kümes', 0)} t={t} n={14} />
          </g>
        )}
      </Stage>
      {n === 1 && p > 2.2 && <BigText t={t} start={at(1) + 2.2} end={at(2)} y={380} lines={[[{ t: 'İKİ BİN ', c: '#fff' }, { t: 'YİRMİ ALTI', c: '#39f0a0' }]]} />}
      {n === 8 && <BigText t={t} start={at(8) + 0.3} end={at(8) + 2.4} y={330} lines={[[{ t: 'DÜŞÜNÜYOR...', c: '#ffd21f' }]]} />}
      {n === 11 && <BigText t={t} start={at(11) + 1.4} end={at(12)} y={330} lines={[[{ t: 'BAHANE ' }, { t: 'YOK', c: '#ff5a4a' }]]} />}
      <OutputCard t={t} at={cardAt('s6')} rows={(CARDS as any).s6} />
    </AbsoluteFill>
  );
};
