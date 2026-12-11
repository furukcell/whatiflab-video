import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt } from './timing';
import { beats, lerp, WX } from './scene';
import { Stage } from './Stage';
import { Silk as SilkBg, SimGrid } from './sets2';
import { Person } from './chars';
import { Camel, Silk, Sack, Carpet, Apricot, Emote, Burst, Feathers, Confetti, SpeedLines, Zigzag, Cloud, Dust, rnd } from './para';
import { BigText, Chip, OutputCard, Bubble, clamp, easeOut } from './ui';
import CARDS from './ciktilar.json';

const K = '#0a0a0a';
const FONTSTR = "Inter,'DejaVu Sans',sans-serif";
const Label: React.FC<{ x: number; y: number; txt: string; s?: number; c?: string }> = ({ x, y, txt, s = 44, c = '#fff' }) => <text x={x} y={y} textAnchor="middle" fontSize={s} fontWeight="900" fill={c} stroke={K} strokeWidth="10" paintOrder="stroke fill" fontFamily={FONTSTR}>{txt}</text>;
const Smile: React.FC<{ x: number; y: number; s?: number; frame: number }> = ({ x, y, s = 1, frame }) => (
  <g transform={`translate(${x} ${y - Math.abs(Math.sin(frame / 4)) * 40}) rotate(${Math.sin(frame / 4) * 10}) scale(${s})`}><circle r="110" fill="#ff9d2e" stroke={K} strokeWidth="9" /><path d="M0 -110 q-8 24 0 48" stroke="#c9601a" strokeWidth="8" fill="none" strokeLinecap="round" /><path d="M0 -108 q34 -44 66 -22 q-28 36 -66 22 Z" fill="#4fae52" stroke={K} strokeWidth="7" /><circle cx="-38" cy="-12" r="14" fill={K} /><circle cx="38" cy="-12" r="14" fill={K} /><path d="M-48 30 q48 54 96 0" stroke={K} strokeWidth="10" fill="none" strokeLinecap="round" /><circle cx="-62" cy="22" r="14" fill="#ff7a5a" opacity="0.7" /><circle cx="62" cy="22" r="14" fill="#ff7a5a" opacity="0.7" /></g>
);
const Cross: React.FC<{ x: number; y: number; k: number; r?: number }> = ({ x, y, k, r = 110 }) => k <= 0 ? null : <path d={`M${x - r} ${y - r} L${x - r + 2 * r * clamp(k * 2)} ${y - r + 2 * r * clamp(k * 2)} M${x + r} ${y - r} L${x + r - 2 * r * clamp(k * 2 - 1)} ${y - r + 2 * r * clamp(k * 2 - 1)}`} stroke="#e0342c" strokeWidth="28" strokeLinecap="round" />;
const Icon: React.FC<{ x: number; y: number; k: number; label: string; children: React.ReactNode; crossed?: number; s?: number }> = ({ x, y, k, label, children, crossed = 0, s = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${(0.5 + 0.5 * easeOut(k)) * s})`} opacity={easeOut(k)}><circle r="150" fill="#fff" opacity="0.94" stroke={K} strokeWidth="10" /><g>{children}</g><Label x={0} y={215} txt={label} s={42} /><Cross x={0} y={0} k={crossed} r={120} /></g>
);
const CamelLine: React.FC<{ x0: number; y: number; frame: number; n: number; gap?: number; s?: number; walk?: boolean }> = ({ x0, y, frame, n, gap = 520, s = 0.95, walk = true }) => (
  <g>{Array.from({ length: n }, (_, i) => <Camel key={i} x={x0 + i * gap} y={y} s={s} frame={frame + i * 5} walk={walk} load={<g><Silk x={-6} y={-30} s={0.8} c={['#9b4fd0', '#3da8a8', '#e0623d'][i % 3]} /></g>} />)}</g>
);

export const Scene4: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { n, p, at, dur } = beats('s4', t, s);
  const merchant = { shirt: '#7a3fb0', hat: 'turban' as const, mustache: true };
  const zoom = 1.12 * (1 + Math.min(p * 0.008, 0.04));
  const sim = n === 5 && p < 0.8;
  return (
    <AbsoluteFill>
      <Stage frame={frame} zoom={zoom} cy={1500}>
        {sim ? <SimGrid frame={frame} /> : <SilkBg frame={frame} />}

        {n === 1 && (
          <g>
            <CamelLine x0={lerp(1300, -2200, clamp(p / 6))} y={1620} frame={frame} n={5} gap={520} s={1.1} />
            <SpeedLines frame={frame} a={0.35} />
            <Chip txt="TİCARET YOLLARI" at={at(1) + 0.4} t={t} x={540} y={460} size={64} />
          </g>
        )}

        {n === 2 && (() => { const k = clamp(p / dur(2)); return (
          <g>
            <path d="M120 760 Q540 420 960 760" stroke="#fff" strokeWidth="14" fill="none" strokeDasharray="30 26" strokeDashoffset={-frame * 2} strokeLinecap="round" />
            <circle cx="120" cy="760" r="34" fill="#e0342c" stroke={K} strokeWidth="8" /><circle cx="960" cy="760" r="34" fill="#e0342c" stroke={K} strokeWidth="8" />
            <Label x={130} y={850} txt="AKDENİZ" s={44} /><Label x={950} y={850} txt="ASYA" s={44} />
            <g transform={`translate(${lerp(120, 960, k)} ${760 - Math.sin(k * Math.PI) * 230 - 40})`}><circle r="46" fill="#ffd21f" stroke={K} strokeWidth="8" /><text y="16" textAnchor="middle" fontSize="54" fontWeight="900" fill="#b88a1f">₺</text></g>
            <CamelLine x0={lerp(-700, 700, k) - 300} y={1620} frame={frame} n={2} gap={520} s={1.2} />
          </g>
        ); })()}

        {n === 3 && (() => { const sw = clamp((t - WX('s4_03', 'kğıt', 0) + 0.2) / 0.4); return (
          <g>
            {sw < 1 ? <g><Person x={330} y={1580} s={2.0} frame={frame} act="idle" shirt="#c8342f" hat="cap" /><g transform="translate(760 1230)">{[0, 1, 2].map((i) => <ellipse key={i} cx={(i - 1) * 80} cy={-i % 2 * 30} rx="70" ry="70" fill="#ffd21f" stroke={K} strokeWidth="8" />)}<rect x="-190" y="-30" width="380" height="220" rx="60" fill="#8a5a2e" stroke={K} strokeWidth="10" opacity="0.0" /></g>
              <Sack x={760} y={1600} s={2.2} c="#b99a64" top="#ffd21f" /><Emote x={330} y={900} t0={at(3) + 0.5} t={t} kind="💧" s={1.4} dur={5} />
              <Label x={760} y={1020} txt="AĞIR SİKKE" s={60} c="#ffd21f" /></g>
              : <g><Person x={540} y={1580} s={2.0} frame={frame} act="cheer" shirt="#c8342f" hat="cap" />
                <g transform={`translate(540 ${760 + Math.sin(frame / 8) * 14}) rotate(${Math.sin(frame / 12) * 6})`}><rect x="-300" y="-150" width="600" height="300" rx="26" fill="#bfe8c0" stroke={K} strokeWidth="12" /><rect x="-264" y="-114" width="528" height="228" rx="14" fill="none" stroke="#3f8f52" strokeWidth="8" strokeDasharray="14 10" /><circle r="70" fill="#8fd09a" stroke="#3f8f52" strokeWidth="8" /><text y="22" textAnchor="middle" fontSize="80" fontWeight="900" fill="#2f6f3f" fontFamily={FONTSTR}>₺</text><text x="-210" y="-70" fontSize="52" fontWeight="900" fill="#2f6f3f">100</text><text x="150" y="110" fontSize="52" fontWeight="900" fill="#2f6f3f">100</text></g>
                <Burst x={540} y={760} t0={WX('s4_03', 'kğıt', 0)} t={t} r={320} c="#fff" /><Label x={540} y={1010} txt="KÂĞIT PARA!" s={64} c="#39f0a0" /></g>}
          </g>
        ); })()}

        {n === 4 && (
          <g>
            {[[170, '#3a3a52', 'top'], [540, '#6b4f35', 'hood'], [900, '#a23a2c', 'fez']].map(([x, c, h], i) => <g key={i}><Person x={x as number} y={1580} s={1.8} frame={frame + i * 5} act="shrug" shirt={c as string} hat={h as any} mustache flip={i === 2} /><Emote x={(x as number) + 30} y={1000} t0={at(4) + 0.5 + i * 0.4} t={t} kind={i === 1 ? '!?' : '!'} s={1.2} dur={3.5} /></g>)}
            <g transform={`translate(540 ${700 + Math.sin(frame / 9) * 10}) rotate(-4)`}><rect x="-250" y="-90" width="500" height="180" rx="24" fill="#bfe8c0" stroke={K} strokeWidth="10" /><text y="22" textAnchor="middle" fontSize="60" fontWeight="900" fill="#2f6f3f" fontFamily={FONTSTR}>KÂĞIT PARA</text></g>
            <Bubble x={560} y={480} lines={['KÂĞIDA DEĞER Mİ?']} p={(p - 0.9) / 0.4} w={900} fs={56} />
            <Zigzag x={380} y={1000} w={300} frame={frame} />
          </g>
        )}

        {n === 5 && (
          <g>
            <CamelLine x0={lerp(1200, -300, clamp(p / 5))} y={1620} frame={frame} n={2} gap={540} s={1.2} />
            <Chip txt="İPEK YOLU" at={at(5) + 0.9} t={t} x={540} y={460} size={72} col="#39f0a0" />
          </g>
        )}

        {n === 6 && (() => { const k = clamp(p / dur(6)); return (
          <g>
            <Person x={lerp(-100, 260, clamp(p / 2))} y={1590} s={1.7} frame={frame} act="walk" {...merchant} />
            <CamelLine x0={lerp(-900, 1500, k) - 1700} y={1620} frame={frame} n={6} gap={470} s={0.95} />
            <g transform="translate(870 520)"><rect x="-170" y="-80" width="340" height="160" rx="26" fill="#fff" stroke={K} strokeWidth="10" /><text y="-6" textAnchor="middle" fontSize="40" fontWeight="900" fill={K} fontFamily={FONTSTR}>DEVE</text><text y="50" textAnchor="middle" fontSize="64" fontWeight="900" fill="#e0342c" fontFamily={FONTSTR}>{Math.min(20, Math.round(20 * clamp(p / 4)))}</text></g>
            <Silk x={230} y={760} s={1.2} /><Label x={230} y={860} txt="İPEK" s={44} />
          </g>
        ); })()}

        {n === 7 && (
          <g>
            <Person x={250} y={1580} s={1.9} frame={frame} act="hold" {...merchant} />
            <Person x={830} y={1580} s={1.9} frame={frame} act="hold" shirt="#c8342f" hat="fez" mustache flip />
            <Silk x={250} y={700} s={1.0} />
            <Sack x={830} y={1130} s={1.2} c="#d8a860" top="#e0342c" /><Label x={830} y={1230} txt="BAHARAT" s={40} />
            <Bubble x={540} y={520} lines={['İPEK?']} p={(p - 0.3) / 0.4} w={420} crossed showCross={p > 1.4} />
            {p > 2.4 && <Icon x={830} y={600} k={(p - 2.4) / 0.4} label="HALI!" s={0.8}><Carpet x={0} y={0} s={0.5} roll /></Icon>}
            <Emote x={250} y={900} t0={at(7) + 1.8} t={t} kind="…" s={1.2} />
          </g>
        )}

        {n === 8 && (
          <g>
            <Person x={540} y={1580} s={2.1} frame={frame} act="shrug" shirt="#2f6fd6" hat="turban" mustache />
            <Carpet x={150} y={1380} s={0.9} roll /><Carpet x={930} y={1380} s={0.9} roll />
            <Icon x={190} y={700} k={(t - WX('s4_08', 'ipek', 0) + 0.2) / 0.3} label="İPEK" crossed={clamp((t - WX('s4_08', 'ipek', 0) - 0.2) / 0.3)} s={0.78}><Silk x={0} y={0} s={1.3} /></Icon>
            <Icon x={540} y={560} k={(t - WX('s4_08', 'baharat', 0) + 0.2) / 0.3} label="BAHARAT" crossed={clamp((t - WX('s4_08', 'baharat', 0) - 0.2) / 0.3)} s={0.78}><Sack x={0} y={70} s={1.3} c="#d8a860" top="#e0342c" /></Icon>
            <Icon x={890} y={700} k={(t - WX('s4_08', 'kayısı', 0) + 0.2) / 0.3} label="KAYISI!" s={0.9}><Apricot x={-34} y={20} s={1.3} /><Apricot x={40} y={-14} s={1.3} rot={20} /></Icon>
          </g>
        )}

        {n === 9 && (() => { const tri: [number, number][] = [[540, 620], [880, 1130], [200, 1130]]; const names = ['HALI', 'KAYISI', 'İPEK']; const cues = [WX('s4_09', 'halı', 0), WX('s4_09', 'kayısı', 0), WX('s4_09', 'ipek', 0)];
          return (
          <g>
            {[0, 1, 2].map((i) => { const a = tri[i], b = tri[(i + 1) % 3]; const k = clamp((t - cues[(i + 1) % 3] + 0.3) / 0.5); return <g key={i}><path d={`M${a[0]} ${a[1]} L${lerp(a[0], b[0], k)} ${lerp(a[1], b[1], k)}`} stroke="#fff" strokeWidth="26" strokeLinecap="round" opacity="0.95" /><path d={`M${a[0]} ${a[1]} L${lerp(a[0], b[0], k)} ${lerp(a[1], b[1], k)}`} stroke="#e0342c" strokeWidth="12" strokeLinecap="round" strokeDasharray="30 22" strokeDashoffset={-frame * 3} /></g>; })}
            {[0, 1, 2].map((i) => <Icon key={i} x={tri[i][0]} y={tri[i][1]} k={(t - cues[i] + 0.5) / 0.3 + 1} label={names[i]} s={0.85}>{i === 0 ? <Carpet x={0} y={0} s={0.5} roll /> : i === 1 ? <g><Apricot x={-34} y={20} s={1.3} /><Apricot x={40} y={-14} s={1.3} rot={20} /></g> : <Silk x={0} y={0} s={1.3} />}</Icon>)}
            <Chip txt="SONSUZ DÖNGÜ" at={at(9) + 3.4} t={t} x={540} y={420} size={60} col="#ff7a7a" />
          </g>
        ); })()}

        {n === 10 && (() => { const k = clamp(p / dur(10)); return (
          <g>
            <g transform="translate(540 600)"><rect x="-440" y="-60" width="880" height="64" rx="32" fill="#2a1d44" stroke={K} strokeWidth="9" /><rect x="-430" y="-52" width={Math.min(880, 880 * clamp(p / 1.3)) * 0.5 - 10 + Math.max(0, clamp((p - 1.8) / 2)) * 420} height="48" rx="24" fill={p < 1.8 ? '#ffd21f' : '#e0342c'} /><Label x={-300} y={-90} txt="3 AY" s={54} c="#ffd21f" /><Label x={260} y={-90} txt="6 AY" s={54} c="#ff7a7a" /></g>
            {Array.from({ length: 6 }, (_, i) => <g key={i}><Person x={110 + i * 175} y={1590 - (i % 2) * 20} s={1.0} frame={frame + i * 4} act="hold" shirt={['#7a3fb0', '#c8342f', '#2f6fd6', '#3da86b', '#b5653a', '#6b4f35'][i]} hat={(['turban', 'fez', 'hood', 'straw', 'cap', 'scarf'] as const)[i]} /><g transform={`translate(${110 + i * 175 + 60 + ((frame + i * 9) % 26) * 0} 1330)`}><Apricot x={0} y={0 + Math.sin(frame / 6 + i) * 8} s={0.55} /></g></g>)}
            {Array.from({ length: 6 }, (_, i) => { const kk = (frame / 20 + i * 0.4) % 1; return <path key={i} d={`M${110 + i * 175 + 70} 1300 q${50} ${-60} ${105} 0`} stroke="#fff" strokeWidth="6" strokeDasharray="10 12" fill="none" opacity={0.5 + 0.5 * Math.sin(kk * 6)} />; })}
            <g transform="translate(540 950)">{Array.from({ length: 8 }, (_, i) => { const pg = (frame / 4 + i * 6) % 48; return <g key={i} transform={`translate(${(i - 3.5) * 120} ${Math.sin(pg / 7.6) * 20}) rotate(${(i - 3.5) * 6})`} opacity={0.35 + i * 0.08}><rect x="-44" y="-52" width="88" height="104" rx="8" fill="#fff" stroke={K} strokeWidth="6" /><rect x="-44" y="-52" width="88" height="28" rx="8" fill="#e0342c" stroke={K} strokeWidth="6" /></g>; })}</g>
          </g>
        ); })()}

        {n === 11 && (
          <g>
            <Camel x={250} y={1620} s={1.1} frame={frame} walk={false} />
            <Person x={830} y={1600} s={1.8} frame={frame} act="think" {...merchant} />
            <Emote x={250} y={960} t0={at(11) + 0.2} t={t} kind="💧" s={1.2} dur={3} />
            <Emote x={830} y={1030} t0={at(11) + 1.2} t={t} kind="💧" s={1.2} dur={3} />
            <Smile x={540} y={820} s={1.15} frame={frame} />
            <Label x={540} y={1030} txt="BİR TEK KAYISI MUTLU" s={46} c="#ffd21f" />
          </g>
        )}

        {n === 12 && (
          <g>
            <CamelLine x0={lerp(1300, -1500, clamp(p / dur(12)))} y={1640} frame={frame} n={4} gap={500} s={1.05} />
            <g transform={`translate(540 1040) scale(${easeOut((p - 0.2) / 0.4)})`}><rect x="-26" y="-20" width="52" height="520" fill="#9b6a38" stroke={K} strokeWidth="9" /><g transform="rotate(-3)"><path d="M-420 -250 H400 L470 -170 L400 -90 H-420 Z" fill="#f4ead2" stroke={K} strokeWidth="12" strokeLinejoin="round" /><text x="-10" y="-150" textAnchor="middle" fontSize="62" fontWeight="900" fill="#8a3a1a" fontFamily={FONTSTR}>İPEK VE KAYISI</text><text x="-10" y="-102" textAnchor="middle" fontSize="40" fontWeight="900" fill="#8a3a1a" fontFamily={FONTSTR}>YOLU →</text></g></g>
            <Confetti t={t} t0={at(12) + 0.6} n={26} />
            {Array.from({ length: 10 }, (_, i) => { const kk = (p * 0.6 + rnd(i) * 3) % 3; return <Apricot key={i} x={60 + rnd(i + 4) * 960} y={300 + kk * 500} s={0.6} rot={kk * 200} />; })}
          </g>
        )}
      </Stage>
      {n === 3 && <BigText t={t} start={at(3) + 0.2} end={at(4)} y={330} lines={[[{ t: 'ÇİN • ', c: '#ff7a7a' }, { t: 'BİN YIL ÖNCE' }]]} />}
      {n === 7 && <BigText t={t} start={at(7) + 3.2} end={at(8)} y={330} lines={[[{ t: 'AMA ' }, { t: 'HALI!', c: '#ffd21f' }]]} />}
      {n === 9 && <BigText t={t} start={at(9) + 0.1} end={at(10)} y={330} lines={[[{ t: 'TAKAS ' }, { t: 'ZİNCİRİ', c: '#ffd21f' }]]} />}
      {n === 10 && <BigText t={t} start={at(10) + 0.2} end={at(11)} y={330} lines={[[{ t: 'GECİKME ', c: '#ff5a4a' }, { t: 'x2' }]]} />}
      <OutputCard t={t} at={cardAt('s4')} rows={(CARDS as any).s4} />
    </AbsoluteFill>
  );
};
