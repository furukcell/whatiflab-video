import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt } from './timing';
import { beats, lerp, WX } from './scene';
import { Stage } from './Stage';
import { Medieval, Street, SimGrid } from './sets2';
import { Person } from './chars';
import { Hen, Cart, Earth, CoinBig, Castle, Typed, Emote, Burst, Feathers, Confetti, Dust, Zigzag, Throne, Ledger, rnd } from './para';
import { BigText, Chip, clamp, easeOut } from './ui';

const K = '#0a0a0a';
const FONTSTR = "Inter,'DejaVu Sans',sans-serif";
const sk = { stroke: K, strokeWidth: 7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const Label: React.FC<{ x: number; y: number; txt: string; s?: number; c?: string }> = ({ x, y, txt, s = 44, c = '#fff' }) => <text x={x} y={y} textAnchor="middle" fontSize={s} fontWeight="900" fill={c} stroke={K} strokeWidth="10" paintOrder="stroke fill" fontFamily={FONTSTR}>{txt}</text>;
const Spot: React.FC<{ x: number; y: number; r?: number; a?: number }> = ({ x, y, r = 420, a = 0.9 }) => (<g><defs><radialGradient id="spot"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity={a} /></radialGradient></defs><rect width="1080" height="1920" fill="url(#spot)" transform={`translate(${x - 540} ${y - 960})`} /><circle cx={x} cy={y} r={r} fill="none" /></g>);
const Rocket: React.FC<{ x: number; y: number; frame: number; s?: number }> = ({ x, y, frame, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-30 20 Q0 120 30 20 Z" fill="#ff8a1f" stroke={K} strokeWidth="7" opacity={0.6 + 0.4 * Math.sin(frame / 2)} />
    <path d="M-80 0 V-380 Q0 -540 80 -380 V0 Z" fill="#f4f1ea" {...sk} /><circle cy="-300" r="42" fill="#9fd8f0" {...sk} /><path d="M-80 -80 L-150 40 L-80 0 Z M80 -80 L150 40 L80 0 Z" fill="#e0342c" {...sk} /><path d="M-80 -200 H80" stroke="#e0342c" strokeWidth="18" />
    {[[-130, -210], [130, -210], [-122, -120]].map(([hx, hy], i) => <Hen key={i} x={hx} y={hy} s={0.38} frame={frame + i * 5} pose="flap" flip={hx > 0} />)}
  </g>
);
const Coop: React.FC<{ x: number; y: number; s?: number; open: number }> = ({ x, y, s = 1, open }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x="-170" y="-230" width="340" height="230" fill="#b88650" {...sk} /><path d="M-200 -230 L0 -360 L200 -230 Z" fill="#8a5a2e" {...sk} />{[-120, -60, 60, 120].map((c) => <path key={c} d={`M${c} -230 V0`} stroke={K} strokeWidth="5" />)}<rect x="-60" y="-170" width="120" height="170" fill="#3a2418" stroke={K} strokeWidth="7" /><path d={`M-60 -170 L${-60 - open * 70} -150 V${-10 + 0} L-60 0 Z`} fill="#8a5a2e" {...sk} /></g>
);

export const Scene8: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { n, p, at, dur } = beats('s8', t, s);
  const simBg = n <= 2 || n >= 7 && n <= 11 || n >= 16;
  const zoom = n === 11 ? 1 + Math.min(p * 0.04, 0.2) : 1.1 * (1 + Math.min(p * 0.006, 0.04));
  const pct = (k: number) => Math.round(100 * clamp(k));
  const hens = [0, 1, 2, 3, 4];
  return (
    <AbsoluteFill>
      <Stage frame={frame} zoom={zoom} cy={n >= 16 ? 960 : 1500}>
        {simBg ? <SimGrid frame={frame} tint={n === 11 ? '#8888ff' : '#39f0a0'} /> : n === 4 || n === 6 || n >= 12 ? <Street frame={frame} /> : <Medieval frame={frame} />}

        {n === 1 && (
          <g>
            <g transform="translate(90 560)"><rect width="900" height="620" rx="30" fill="#04101c" stroke="#39f0a0" strokeWidth="6" opacity="0.92" /><Typed x={40} y={100} t={t} at={s} cps={60} size={38} lines={['> evren.çalıştır()', '> yıl = 2026', '> para = null', '> tavuk = çok', '> SİMÜLASYON TAMAMLANDI']} /><rect x="40" y="440" width="820" height="34" rx="17" fill="none" stroke="#39f0a0" strokeWidth="5" /><rect x="46" y="446" width="808" height="22" rx="11" fill="#39f0a0" /><text x="450" y="540" textAnchor="middle" fontSize="44" fontWeight="900" fill="#39f0a0" fontFamily="'DejaVu Sans Mono',monospace">100%</text></g>
            <Confetti t={t} t0={s + 1.0} n={30} />
          </g>
        )}
        {n === 2 && (
          <g>
            <g transform={`translate(540 800) rotate(${(frame * 6) % 360})`}><path d="M-110 -180 H110 L0 0 L110 180 H-110 L0 0 Z" fill="#fff" opacity="0.15" stroke="#39f0a0" strokeWidth="10" strokeLinejoin="round" /></g>
            <g transform="translate(540 800)"><path d="M-110 -180 H110 L0 0 L110 180 H-110 L0 0 Z" fill="none" stroke="#39f0a0" strokeWidth="10" strokeLinejoin="round" /><path d={`M-70 ${180 - 20} H70 L0 ${60 + (1 - clamp(p / 2)) * 60} Z`} fill="#ffd21f" opacity="0.9" /></g>
            <g transform="translate(540 1180)"><rect x="-330" y="-26" width="660" height="52" rx="26" fill="none" stroke="#39f0a0" strokeWidth="6" /><rect x="-322" y="-18" width={644 * clamp(p / 2)} height="36" rx="18" fill="#39f0a0" /></g>
            <Label x={540} y={1300} txt={`SONUÇLAR HESAPLANIYOR ${pct(p / 2)}%`} s={42} c="#39f0a0" />
          </g>
        )}

        {n === 3 && (
          <g>
            {[170, 450, 740, 960].map((x, i) => <g key={i}><Person x={x} y={1640} s={1.5} frame={frame + i * 8} act="sow" shirt={['#3da86b', '#b5653a', '#6b4f35', '#c8342f'][i]} hat={(['straw', 'scarf', 'hood', 'cap'] as const)[i]} /></g>)}
            {Array.from({ length: 16 }, (_, i) => { const gr = clamp((p - i * 0.12) / 1.2); return <g key={i} transform={`translate(${40 + i * 68} 1790)`}><path d={`M0 0 V${-50 * gr}`} stroke="#4fae52" strokeWidth="10" strokeLinecap="round" /><path d={`M0 ${-50 * gr} q14 -24 26 -10`} stroke="#d9c25a" strokeWidth="9" fill="none" strokeLinecap="round" opacity={gr} /></g>; })}
            <Chip txt="TARIM" at={at(3) + 0.6} t={t} x={540} y={450} size={72} />
          </g>
        )}
        {n === 4 && (
          <g>
            {Array.from({ length: 8 }, (_, i) => { const h = 260 + (i * 97) % 380; const k = easeOut(clamp((p - i * 0.12) / 0.7)); const x = 20 + i * 132; return <g key={i}><rect x={x} y={1450 - h * k} width="116" height={h * k} fill={['#8aa0bd', '#a9b7c9', '#c9b99a', '#9ab0a0'][i % 4]} {...sk} />{Array.from({ length: 12 }, (_, w) => <rect key={w} x={x + 18 + (w % 2) * 48} y={1450 - h * k + 24 + Math.floor(w / 2) * 54} width="28" height="30" fill={(w + i) % 3 ? '#ffe9a8' : '#dfeaf7'} stroke={K} strokeWidth="3" opacity={k > 0.9 ? 1 : 0} />)}</g>; })}
            <Chip txt="ŞEHİRLER" at={at(4) + 0.4} t={t} x={540} y={450} size={72} />
          </g>
        )}
        {n === 5 && (
          <g>
            <Throne x={250} y={1470} s={1.2} /><Person x={250} y={1540} s={1.6} frame={frame} act="cheer" shirt="#6a2f9a" hat="crown" mustache />
            <Cart x={lerp(1300, 700, easeOut(clamp(p / 2.2)))} y={1640} s={0.8} frame={frame} hens={4} roll={p < 2.2} />
            <Chip txt="İMPARATORLUK • VERGİ: TAVUK" at={at(5) + 1.8} t={t} x={540} y={450} size={50} />
          </g>
        )}
        {n === 6 && (() => { const up = clamp(p / dur(6)); return (
          <g>
            <Rocket x={540} y={1520 - up * 420} frame={frame} s={1.35} />
            <Feathers x={540} y={1500 - up * 380} t0={at(6) + 0.6} t={t} n={14} />
            <Feathers x={540} y={1500 - up * 380} t0={at(6) + 2.6} t={t} n={14} />
            <g transform="translate(850 700)"><rect x="-190" y="-80" width="380" height="160" rx="26" fill="#fff" stroke={K} strokeWidth="10" /><text y="-14" textAnchor="middle" fontSize="38" fontWeight="900" fill={K} fontFamily={FONTSTR}>HIZ</text><text y="50" textAnchor="middle" fontSize="60" fontWeight="900" fill="#e0342c" fontFamily={FONTSTR}>0.1x 🐌</text></g>
          </g>
        ); })()}

        {n === 7 && (
          <g>
            <CoinBig x={540} y={820} r={210} spin={Math.sin(frame / 25) * 0.6} />
            {['🔧', '🔨', '🪛'].map((ic, i) => <text key={i} x={540 + Math.cos(frame / 30 + i * 2.1) * 360} y={830 + Math.sin(frame / 30 + i * 2.1) * 240} fontSize="110" textAnchor="middle" opacity={0.8}>{ic}</text>)}
            <Label x={540} y={1200} txt="SADECE BİR ARAÇ DEĞİL" s={58} c="#ffd21f" />
          </g>
        )}
        {n === 8 && (() => { const pts = Array.from({ length: 18 }, (_, i) => ({ x: 540 + Math.cos(i * 0.349) * (i % 2 ? 400 : 300), y: 860 + Math.sin(i * 0.349) * (i % 2 ? 420 : 320) })); return (
          <g>
            {pts.map((a, i) => <path key={i} d={`M${a.x} ${a.y} L540 860`} stroke="#39f0a0" strokeWidth="5" opacity={0.5 * clamp((p - i * 0.18) / 0.3)} />)}
            {pts.map((a, i) => { const k = (frame / 40 + i * 0.13) % 1; return <circle key={'d' + i} cx={lerp(a.x, 540, k)} cy={lerp(a.y, 860, k)} r="9" fill="#ffd21f" opacity={clamp((p - i * 0.18) / 0.3)} />; })}
            {pts.map((a, i) => <g key={'p' + i} transform={`translate(${a.x} ${a.y}) scale(${easeOut(clamp((p - i * 0.18) / 0.3))})`}><circle r="40" fill="#fff" stroke={K} strokeWidth="7" /><circle cx="-12" cy="-6" r="5" fill={K} /><circle cx="12" cy="-6" r="5" fill={K} /><path d="M-14 12 q14 12 28 0" stroke={K} strokeWidth="5" fill="none" strokeLinecap="round" /></g>)}
            <CoinBig x={540} y={860} r={120} spin={0} />
            <Label x={540} y={1250} txt="GÜVEN" s={80} c="#ffd21f" />
          </g>
        ); })()}
        {n === 9 && (
          <g>
            <g transform={`translate(540 860) rotate(${Math.sin(frame / 14) * 4})`}><rect x="-240" y="-130" width="480" height="260" rx="20" fill="#bfe8c0" stroke={K} strokeWidth="12" /><circle r="70" fill="#8fd09a" stroke="#3f8f52" strokeWidth="8" /><text y="24" textAnchor="middle" fontSize="80" fontWeight="900" fill="#2f6f3f" fontFamily={FONTSTR}>₺</text></g>
            {Array.from({ length: 10 }, (_, i) => { const a = i * 0.628 + 0.3; const x = 540 + Math.cos(a) * 430, y = 860 + Math.sin(a) * 430; const k = clamp((p - i * 0.2) / 0.3); return <g key={i} opacity={k}><path d={`M${x - Math.cos(a) * 80} ${y - Math.sin(a) * 80} L${540 + Math.cos(a) * 250} ${860 + Math.sin(a) * 250}`} stroke="#ffd21f" strokeWidth="12" strokeLinecap="round" /><text x={x} y={y} fontSize="64" textAnchor="middle">👈</text></g>; })}
            <Label x={540} y={1300} txt="'DEĞERLİ!'" s={64} c="#fff" />
          </g>
        )}
        {n === 10 && (
          <g>
            <g transform="translate(540 760)"><rect x="-300" y="-240" width="600" height="400" rx="24" fill="#f4ead2" stroke={K} strokeWidth="11" /><path d="M0 -240 V160" stroke={K} strokeWidth="8" />{[-1, 1].map((d) => <g key={d}>{[-120, -50, 20, 90].map((y) => <path key={y} d={`M${d * 40} ${y} h${d * 200}`} stroke="#d9cfb2" strokeWidth="7" strokeLinecap="round" />)}</g>)}<Label x={0} y={-290} txt="BOŞ SAYFA" s={50} /></g>
            {p > 2.4 && Array.from({ length: 6 }, (_, i) => { const a = i * 1.047; const x = 540 + Math.cos(a) * 330, y = 1300 + Math.sin(a) * 160; const nx = 540 + Math.cos(a + 1.047) * 330, ny = 1300 + Math.sin(a + 1.047) * 160; const k = clamp((p - 2.4 - i * 0.3) / 0.3); return <g key={i} opacity={k}><path d={`M${x} ${y} L${nx} ${ny}`} stroke="#ffd21f" strokeWidth="9" strokeLinecap="round" strokeDasharray="14 12" /><circle cx={x} cy={y} r="36" fill="#fff" stroke={K} strokeWidth="6" /><text x={x} y={y + 14} fontSize="40" textAnchor="middle">🐔</text></g>; })}
          </g>
        )}
        {n === 11 && (
          <g>
            <rect width="1080" height="1920" fill="#02030a" opacity="0.8" />
            <Spot x={540} y={900} r={300} a={0.95} />
            <text x="540" y="940" textAnchor="middle" fontSize="110" fontWeight="900" fill="#fff" stroke={K} strokeWidth="10" paintOrder="stroke fill" fontFamily={FONTSTR} opacity={0.85 + 0.15 * Math.sin(frame / 3)}>EN ÖNEMLİSİ…</text>
          </g>
        )}

        {n === 12 && (
          <g>
            <g transform="translate(300 480)"><circle r="150" fill="#fff" stroke={K} strokeWidth="12" /><path d="M0 0 V-100" stroke={K} strokeWidth="12" strokeLinecap="round" /><path d="M0 0 L-100 0" stroke="#e0342c" strokeWidth="14" strokeLinecap="round" /><circle r="14" fill={K} /><Label x={0} y={230} txt="09:00" s={64} c="#ffd21f" /></g>
            <g transform="translate(780 480)"><rect x="-130" y="-120" width="260" height="240" rx="24" fill="#fff" stroke={K} strokeWidth="10" /><rect x="-130" y="-120" width="260" height="66" rx="24" fill="#e0342c" stroke={K} strokeWidth="10" /><text y="-72" textAnchor="middle" fontSize="40" fontWeight="900" fill="#fff" fontFamily={FONTSTR}>AYIN</text><text y="82" textAnchor="middle" fontSize="130" fontWeight="900" fill={K} fontFamily={FONTSTR}>1</text></g>
            {[[190, '#3d7be0'], [540, '#d85a8a'], [890, '#3da86b']].map(([x, c], i) => <g key={i}><Person x={x as number} y={1640} s={1.5} frame={frame + i * 7} act="idle" shirt={c as string} hair={i === 1} hat={i === 2 ? 'cap' : 'none'} /><Hen x={(x as number) + 90} y={1700} s={0.7} frame={frame + i * 5} pose={i === 1 ? 'peck' : 'idle'} /></g>)}
            <Emote x={540} y={1000} t0={at(12) + 1.4} t={t} kind="…" s={1.2} dur={3} />
          </g>
        )}
        {n === 13 && (
          <g>
            <Person x={190} y={1620} s={1.9} frame={frame} act="hold" shirt="#3d7be0" hat="straw" />
            <Person x={890} y={1620} s={1.9} frame={frame} act="hold" shirt="#c8342f" hat="fez" mustache flip />
            {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${420 + i * 24} 1500 v100 M${420 + i * 24} 1530 h0`} stroke="#6b4a28" strokeWidth="12" strokeLinecap="round" />)}<path d="M410 1530 H680 M410 1580 H680" stroke="#6b4a28" strokeWidth="12" strokeLinecap="round" />
            <g transform={`translate(${lerp(300, 780, clamp(p / 1.2))} ${1250 - Math.sin(clamp(p / 1.2) * Math.PI) * 260})`}><Hen x={0} y={0} s={1.0} frame={frame} pose="flap" crown /></g>
            <g transform={`translate(540 ${640})`} opacity={clamp((p - 0.6) / 0.3)}><rect x="-380" y="-110" width="760" height="220" rx="30" fill="#fff" stroke={K} strokeWidth="11" /><text y="-18" textAnchor="middle" fontSize="60" fontWeight="900" fill="#e0342c" fontFamily={FONTSTR}>BORÇ DURUMU</text><text y="70" textAnchor="middle" fontSize="76" fontWeight="900" fill={K} fontFamily={FONTSTR}>1 TAVUK 🐔</text></g>
            <Confetti t={t} t0={at(13) + 0.9} n={34} /><Feathers x={780} y={1200} t0={at(13) + 1.2} t={t} n={14} />
          </g>
        )}
        {n === 14 && (
          <g>
            <Person x={540} y={1640} s={2.2} frame={frame} act="cheer" shirt="#3d7be0" hair />
            <g transform={`translate(540 ${700 - p * 40}) scale(${Math.max(0, 1 - p * 0.5)}) rotate(${p * 40})`} opacity={Math.max(0, 1 - p * 0.45)}><rect x="-130" y="-120" width="260" height="240" rx="24" fill="#fff" stroke={K} strokeWidth="10" /><rect x="-130" y="-120" width="260" height="66" rx="24" fill="#e0342c" stroke={K} strokeWidth="10" /><text y="82" textAnchor="middle" fontSize="130" fontWeight="900" fill={K} fontFamily={FONTSTR}>30</text></g>
            <Burst x={540} y={700} t0={at(14) + 1.6} t={t} r={320} c="#fff" />
            <Confetti t={t} t0={at(14) + 1.8} n={30} />
          </g>
        )}
        {n === 15 && (() => { const out = clamp((t - WX('s8_15', 'kümes', 0) + 0.1) / 0.5); const stamp = clamp((t - WX('s8_15', 'iflas', 0) + 0.2) / 0.2); return (
          <g>
            <Coop x={330} y={1500} s={1.5} open={out} />
            {out > 0 && hens.map((i) => <g key={i} transform={`translate(${lerp(300, 300 + 760 + i * 80, easeOut(clamp(out * 1.2 - i * 0.08)))} ${1600 + (i % 2) * 90})`}><Hen x={0} y={0} s={0.75} frame={frame + i * 3} pose="run" /></g>)}
            <Person x={900} y={1620} s={1.8} frame={frame} act="angry" shirt="#3da86b" hat="straw" flip />
            <Emote x={900} y={980} t0={WX('s8_15', 'kümes', 0) + 0.4} t={t} kind="!" s={1.6} dur={4} />
            {stamp > 0 && <g transform={`translate(540 ${760}) rotate(-12) scale(${1 + 0.6 * Math.max(0, 1 - (stamp - 0.0) * 4)})`}><rect x="-300" y="-100" width="600" height="200" rx="14" fill="none" stroke="#e0342c" strokeWidth="20" /><text y="48" textAnchor="middle" fontSize="150" fontWeight="900" fill="#e0342c" fontFamily={FONTSTR}>İFLAS</text></g>}
          </g>
        ); })()}

        {n === 16 && (
          <g>
            <g transform="translate(540 700)"><path d="M-70 -200 V-60 L-210 200 Q-230 260 -170 260 H170 Q230 260 210 200 L70 -60 V-200" fill="#9fe8ff" opacity="0.35" stroke="#39f0a0" strokeWidth="14" strokeLinejoin="round" strokeLinecap="round" /><path d="M-170 140 L170 140 L210 200 Q230 260 170 260 H-170 Q-230 260 -210 200 Z" fill="#39f0a0" opacity="0.75" />
              {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={-100 + i * 34} cy={200 - ((frame * (1 + i % 3) + i * 30) % 150)} r={8 + (i % 3) * 4} fill="#fff" opacity="0.8" />)}<rect x="-100" y="-216" width="200" height="30" rx="10" fill="#cfd5dc" stroke={K} strokeWidth="8" /></g>
            <text x="540" y="1180" textAnchor="middle" fontSize="150" fontWeight="900" fill="#fff" stroke={K} strokeWidth="14" paintOrder="stroke fill" fontFamily={FONTSTR}>WHAT IF</text>
            <text x="540" y="1340" textAnchor="middle" fontSize="190" fontWeight="900" fill="#39f0a0" stroke={K} strokeWidth="14" paintOrder="stroke fill" fontFamily={FONTSTR}>LAB</text>
          </g>
        )}
        {n === 17 && (
          <g>
            {Array.from({ length: 63 }, (_, i) => { const c = i % 9, r = Math.floor(i / 9); const changed = i === 31; const k = changed ? clamp((p - 0.9) / 0.4) : 0; return <rect key={i} x={140 + c * 100} y={560 + r * 100} width="80" height="80" rx="14" fill={changed ? (k > 0.5 ? '#ffd21f' : '#39f0a0') : '#39f0a0'} opacity={changed ? 1 : 0.25} stroke={K} strokeWidth="5" transform={changed ? `translate(${(140 + c * 100) + 40} ${(560 + r * 100) + 40}) scale(${1 + k * 0.6 * (1 - k)}) translate(${-(140 + c * 100) - 40} ${-(560 + r * 100) - 40})` : undefined} />; })}
            <Label x={540} y={1400} txt="BİR KÜÇÜK DEĞİŞİKLİK" s={52} c="#ffd21f" />
          </g>
        )}
        {n === 18 && (() => { const sw = clamp((p - 0.6) / 0.6); return (
          <g>
            <Earth x={290} y={900} r={200} frame={frame} />
            <g transform={`translate(790 900)`}><Earth x={0} y={0} r={200} frame={frame} />{[[-80, -60], [60, -90], [100, 50], [-60, 90]].map(([hx, hy], i) => <g key={i} opacity={sw}><Hen x={hx} y={hy + 40} s={0.35} frame={frame + i * 6} pose="walk" /></g>)}</g>
            <text x="540" y="920" textAnchor="middle" fontSize="120" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="10" paintOrder="stroke fill">≠</text>
          </g>
        ); })()}
        {n === 19 && (
          <g>
            {[[200, 600, 1], [880, 640, 1.4], [260, 1250, 1.2], [840, 1260, 1]].map(([x, y, sc], i) => <text key={i} x={x} y={y + Math.sin(frame / 12 + i) * 18} textAnchor="middle" fontSize={160 * sc} fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="10" paintOrder="stroke fill" opacity={0.85}>?</text>)}
            <Label x={540} y={900} txt="NEYİ" s={150} />
            <Label x={540} y={1060} txt="DEĞİŞTİRELİM?" s={110} c="#39f0a0" />
          </g>
        )}
      </Stage>
      {n === 3 && <BigText t={t} start={at(3) + 2.6} end={at(4)} y={330} lines={[[{ t: 'PARA ' }, { t: 'YOK', c: '#ff5a4a' }, { t: ' AMA' }], [{ t: 'TARIM ' }, { t: 'VAR', c: '#39f0a0' }]]} />}
      {n === 6 && <BigText t={t} start={at(6) + 1.5} end={at(7)} y={330} lines={[[{ t: 'ÇOK DAHA ' }, { t: 'TÜYLÜ', c: '#ffd21f' }]]} />}
      {n === 19 && <Chip txt="YORUMLARA YAZ ↓" at={at(19) + 1.6} t={t} x={540} y={1540} size={60} col="#39f0a0" />}
    </AbsoluteFill>
  );
};
