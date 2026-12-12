import React from 'react';
import { AbsoluteFill } from 'remotion';
import { beats, lerp } from './scene';
import { Stage } from './Stage';
import { SimGrid } from './sets2';
import { Person } from './chars';
import { Hen, Earth, Typed, Emote, Burst, Feathers, Confetti } from './para';
import { Rooster } from './fx';
import { BigText, Chip, clamp, easeOut } from './ui';
import { Forest, Bucket, Drumstick, Turtle, Virus, HomeKitchen, Cross, Tag, Bubble2, Spot, SChip } from './tavuk';
import { Strata } from './Scene1';

const K = '#0a0a0a';
const FONTSTR = "Inter,'DejaVu Sans',sans-serif";

export const Scene8: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { n, p, at, dur } = beats('s8', t, s);
  const simBg = n <= 6 || n === 11 || n >= 14;
  const zoom = n === 11 ? 1 + Math.min(p * 0.04, 0.2) : 1.06 + Math.min(p * 0.006, 0.04);
  const night = n === 9 || n === 10;
  return (
    <AbsoluteFill>
      <Stage frame={frame} zoom={zoom} cy={n >= 14 ? 960 : 1250}>
        {n === 7 || n === 8 ? <Strata reveal={1} /> : night ? <Forest frame={frame} /> : n === 12 ? <HomeKitchen frame={frame} /> : n === 13 ? <HomeKitchen frame={frame} /> : <SimGrid frame={frame} tint={n === 11 ? '#8888ff' : '#39f0a0'} />}
        {night && <g><rect width="1080" height="1920" fill="#0a1430" opacity="0.6" /><circle cx="820" cy="360" r="120" fill="#fff6c0" stroke={K} strokeWidth="7" /><circle cx="860" cy="330" r="100" fill="#0a1430" opacity="0.18" /></g>}

        {/* 1-2: simülasyon tamamlandı */}
        {n === 1 && (
          <g transform="translate(70 520)"><rect width="940" height="620" rx="30" fill="#04101c" stroke="#39f0a0" strokeWidth="6" opacity="0.94" />
            <Typed x={44} y={110} t={t} at={at(1) + 0.1} cps={34} size={40} lines={['> simülasyon.bitir()', '> yıl = 2026', '> tavuk.evcilleştir = HAYIR', '> sonuçlar hesaplanıyor...']} /></g>
        )}
        {n === 2 && (
          <g>
            <rect x="140" y="1000" width="800" height="48" rx="24" fill="#04101c" stroke="#39f0a0" strokeWidth="6" /><rect x="148" y="1008" width={784 * easeOut(p / dur(2))} height="32" rx="16" fill="#39f0a0" />
            <Tag x={540} y={820} txt="SONUÇLARA GÖRE…" s={96} c="#ffd21f" />
          </g>
        )}

        {/* 3: yine tarım, yine şehir */}
        {n === 3 && (
          <g>
            <Earth x={540} y={950} r={300} frame={frame} />
            {[[200, 1380, '#c99a66'], [380, 1420, '#b88650'], [700, 1400, '#c99a66'], [880, 1370, '#b88650']].map(([x, y, c], i) => <g key={i} opacity={clamp((p - 0.4 - i * 0.5) / 0.3)} transform={`translate(${x} ${y})`}><rect x="-70" y="-110" width="140" height="110" fill={c as string} stroke={K} strokeWidth="7" /><path d="M-90 -110 L0 -190 L90 -110 Z" fill="#8a3f33" stroke={K} strokeWidth="7" strokeLinejoin="round" /></g>)}
            <SChip txt="YİNE TARIM" at={at(3) + 0.8} t={t} x={300} y={560} size={56} col="#39f0a0" /><SChip txt="YİNE ŞEHİRLER" at={at(3) + 2.6} t={t} x={720} y={660} size={56} col="#6ab0ff" />
          </g>
        )}

        {/* 4: pahalı, yavaş, hasta */}
        {n === 4 && (
          <g>
            {[
              { x: 190, k: 0.5, l: 'PAHALI', d: <g><circle r="80" fill="#ffd21f" stroke={K} strokeWidth="9" /><text y="30" textAnchor="middle" fontSize="90" fontWeight="900" fill="#b88a1f" stroke={K} strokeWidth="4" paintOrder="stroke fill" fontFamily={FONTSTR}>₺</text><path d="M110 -40 L110 -120 M80 -90 L110 -124 L140 -90" stroke="#ff5a4a" strokeWidth="14" fill="none" strokeLinecap="round" /></g> },
              { x: 540, k: 2.0, l: 'YAVAŞ', d: <Turtle x={0} y={50} s={0.8} frame={frame} /> },
              { x: 890, k: 3.4, l: 'HASTA', d: <Virus x={0} y={0} s={1.2} frame={frame} /> },
            ].map((it, i) => { const a = easeOut((p - it.k) / 0.35); return a > 0 ? <g key={i} transform={`translate(${it.x} 960) scale(${0.5 + 0.5 * a})`} opacity={a}><circle r="150" fill="#fff" opacity="0.92" stroke={K} strokeWidth="10" /><g transform="translate(0 -6)">{it.d}</g><Tag x={0} y={230} txt={it.l} s={52} c="#ffd21f" /></g> : null; })}
          </g>
        )}

        {/* 5: tavuk sadece yemek değildi */}
        {n === 5 && (
          <g>
            <Hen x={540} y={1400} s={2.4} frame={frame} pose="idle" crown />
            <g opacity={clamp((p - 0.8) / 0.4)}><Drumstick x={850} y={1000} s={1.6} rot={14} /><Cross x={850} y={900} r={120} p={clamp((p - 1.2) / 0.4)} /></g>
            <Tag x={540} y={640} txt="SADECE BİR YEMEK" s={72} /><Tag x={540} y={750} txt="DEĞİLDİ" s={96} c="#ff5a4a" />
          </g>
        )}

        {/* 6: en sessiz ortak */}
        {n === 6 && (
          <g>
            <Person x={270} y={1450} s={1.8} frame={frame} act="idle" shirt="#3d7be0" />
            <Hen x={800} y={1450} s={1.6} frame={frame} pose="idle" flip />
            <path d="M420 1250 Q540 1170 660 1250" stroke="#ffd21f" strokeWidth="14" fill="none" strokeLinecap="round" strokeDasharray="30 20" strokeDashoffset={-frame * 1.5} />
            <Tag x={540} y={700} txt="İNSANLIĞIN" s={72} /><Tag x={540} y={810} txt="EN SESSİZ ORTAĞI" s={80} c="#ffd21f" />
          </g>
        )}

        {/* 7: KFC kovası bulacaklar */}
        {n === 7 && (
          <g>
            <Person x={250} y={780} s={1.1} frame={frame} act="sow" shirt="#b5653a" hat="cap" />
            <Bucket x={640} y={1240} s={1.9} pop={clamp((p - 0.6) / 0.4)} />
            <Burst x={640} y={1060} t0={at(7) + 0.6} t={t} r={360} />
            <SChip txt="BİN YIL SONRA" at={at(7) + 0.2} t={t} x={780} y={600} size={50} col="#ffd21f" />
          </g>
        )}

        {/* 8: bu evrende kova bile yok */}
        {n === 8 && (
          <g>
            <Person x={250} y={780} s={1.1} frame={frame} act="shrug" shirt="#b5653a" hat="cap" />
            <circle cx="640" cy="1130" r="240" fill="none" stroke="#fff" strokeWidth="10" strokeDasharray="26 18" strokeDashoffset={-frame * 1.3} />
            <Tag x={640} y={1190} txt="?" s={260} c="#ffd21f" />
            <Emote x={250} y={470} t0={at(8) + 0.6} t={t} kind="?" s={1.4} dur={4} />
            <Tag x={690} y={620} txt="KOVA BİLE YOK" s={80} c="#ff5a4a" />
          </g>
        )}

        {/* 9-10: ormanda yabani horoz */}
        {(n === 9 || n === 10) && (
          <g>
            <path d="M-20 1000 H1100" stroke={K} strokeWidth="46" strokeLinecap="round" /><path d="M-20 1000 H1100" stroke="#6b4a2a" strokeWidth="32" strokeLinecap="round" />
            <Rooster x={540} y={990} s={1.1} frame={frame} crow={n === 9 ? p > 1.4 : true} />
            {n === 10 && <><Burst x={540} y={640} t0={at(10) + 2.0} t={t} r={300} c="#ffd21f" /><Confetti t={t} t0={at(10) + 2.2} n={30} /></>}
          </g>
        )}

        {/* 11: özür borcuna gelince */}
        {n === 11 && (
          <g>
            <Spot a={0.85} />
            <Hen x={540} y={1400} s={2.6} frame={frame} pose="idle" />
            <Tag x={540} y={640} txt="ÖZÜR BORCU" s={120} c="#ffd21f" />
          </g>
        )}

        {/* 12: tabakta tavuk, teşekkür etmedin */}
        {n === 12 && (
          <g>
            <rect x="-10" y="1400" width="1100" height="40" fill="#c99a66" stroke={K} strokeWidth="7" /><rect x="-10" y="1440" width="1100" height="480" fill="#7a4a2b" stroke={K} strokeWidth="7" />
            <g transform="translate(560 1390)"><ellipse rx="200" ry="40" fill="#fff" stroke={K} strokeWidth="8" /><Drumstick x={0} y={10} s={1.3} rot={80} /></g>
            <Person x={190} y={1620} s={1.7} frame={frame} act="sip" shirt="#3d7be0" />
            <g opacity={0.6}><Hen x={880} y={1400} s={1.2} frame={frame} pose="idle" flip /></g>
            <Emote x={900} y={1180} t0={at(12) + 1.6} t={t} kind="💧" s={1.2} dur={4} />
            <Tag x={540} y={640} txt="TEŞEKKÜR ETMEDİN" s={82} c="#ff5a4a" />
          </g>
        )}

        {/* 13: yirmi beş milyarlık ordu */}
        {n === 13 && (
          <g>
            {Array.from({ length: 24 }, (_, i) => { const c = i % 8, r = Math.floor(i / 8), show = clamp(p * 5 - i * 0.18); return show > 0 ? <g key={i} opacity={show}><Hen x={120 + c * 120 + (r % 2) * 40} y={1180 + r * 120} s={0.55} frame={frame + i * 3} pose="walk" /></g> : null; })}
            <Person x={540} y={1000} s={1.0} frame={frame} act="carry" shirt="#3d7be0" />
            <Bubble2 x={540} y={640} txt="KÜMES HAYVANI" p={p - 4.2} w={720} fs={64} tail={0} />
            <Tag x={540} y={500} txt="25.000.000.000" s={74} c="#ffd21f" />
          </g>
        )}

        {/* 14: WHAT IF LAB logosu */}
        {n === 14 && (
          <g>
            <g transform="translate(540 700)"><path d="M-70 -200 V-60 L-210 200 Q-230 260 -170 260 H170 Q230 260 210 200 L70 -60 V-200" fill="#9fe8ff" opacity="0.35" stroke="#39f0a0" strokeWidth="14" strokeLinejoin="round" strokeLinecap="round" /><path d="M-170 140 L170 140 L210 200 Q230 260 170 260 H-170 Q-230 260 -210 200 Z" fill="#39f0a0" opacity="0.8" />
              {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={-100 + i * 34} cy={200 - ((frame * (1 + (i % 3)) + i * 30) % 150)} r={8 + (i % 3) * 4} fill="#fff" opacity="0.8" />)}<rect x="-100" y="-216" width="200" height="30" rx="10" fill="#cfd5dc" stroke={K} strokeWidth="8" /></g>
            <text x="540" y="1180" textAnchor="middle" fontSize="150" fontWeight="900" fill="#fff" stroke={K} strokeWidth="14" paintOrder="stroke fill" fontFamily={FONTSTR}>WHAT IF</text>
            <text x="540" y="1340" textAnchor="middle" fontSize="190" fontWeight="900" fill="#39f0a0" stroke={K} strokeWidth="14" paintOrder="stroke fill" fontFamily={FONTSTR}>LAB</text>
          </g>
        )}

        {/* 15: bir küçük değişiklik */}
        {n === 15 && (
          <g>
            {Array.from({ length: 63 }, (_, i) => { const c = i % 9, r = Math.floor(i / 9), changed = i === 31, k = changed ? clamp((p - 0.5) / 0.4) : 0; return <rect key={i} x={140 + c * 100} y={560 + r * 100} width="80" height="80" rx="14" fill={changed && k > 0.5 ? '#ffd21f' : '#39f0a0'} opacity={changed ? 1 : 0.5} />; })}
            <Tag x={540} y={1400} txt="BİR KÜÇÜK DEĞİŞİKLİK" s={52} c="#ffd21f" />
          </g>
        )}

        {/* 16: bambaşka bir dünya */}
        {n === 16 && (() => { const sw = clamp((p - 0.4) / 0.6); return (
          <g>
            <g transform="translate(290 900)"><Earth x={0} y={0} r={200} frame={frame} />{[[-80, -60], [60, -90], [100, 50], [-60, 90]].map(([hx, hy], i) => <Hen key={i} x={hx} y={hy + 40} s={0.35} frame={frame + i * 6} pose="walk" />)}</g>
            <Earth x={790} y={900} r={200} frame={frame} />
            <g opacity={1 - sw}>{[[-80, -60], [60, -90], [100, 50], [-60, 90]].map(([hx, hy], i) => <g key={i} transform="translate(790 900)"><Hen x={hx} y={hy + 40} s={0.35} frame={frame + i * 6} pose="walk" /></g>)}</g>
            <text x="540" y="920" textAnchor="middle" fontSize="120" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="10" paintOrder="stroke fill">≠</text>
          </g>
        ); })()}

        {/* 17: sıradaki simülasyon */}
        {n === 17 && (
          <g>
            {[[200, 600, 1], [880, 640, 1.4], [260, 1250, 1.2], [840, 1260, 1]].map(([x, y, sc], i) => <text key={i} x={x} y={(y as number) + Math.sin(frame / 12 + i) * 18} textAnchor="middle" fontSize={160 * (sc as number)} fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="10" paintOrder="stroke fill" opacity={0.85}>?</text>)}
            <Tag x={540} y={900} txt="NEYİ" s={150} /><Tag x={540} y={1060} txt="DEĞİŞTİRELİM?" s={110} c="#39f0a0" />
          </g>
        )}
      </Stage>
      {n === 10 && <BigText t={t} start={at(10) + 1.8} y={330} lines={[[{ t: 'BİR TEK O ' }, { t: 'MUTLU', c: '#ffd21f' }]]} />}
      {n === 17 && <Chip txt="YORUMLARA YAZ ↓" at={at(17) + 1.6} t={t} x={540} y={1720} size={60} col="#39f0a0" />}
    </AbsoluteFill>
  );
};
