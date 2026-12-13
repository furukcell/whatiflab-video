import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L } from './timing';
import { Stage } from './Stage';
import { SimGrid } from './sets2';
import { Person, K } from './chars';
import { Typed } from './para';
import { BigText, Chip, clamp, easeOut } from './ui';
import { Sky, Stars, SunO, EarthI, Digi, TeaGlass, Txt, FS, MONO } from './gunes';
import { cur, pad2 } from './gutil';

const Lab: React.FC<{ x: number; y: number; txt: string; s?: number; c?: string }> = ({ x, y, txt, s = 52, c = '#fff' }) => <text x={x} y={y} textAnchor="middle" fontSize={s} fontWeight="900" fill={c} stroke={K} strokeWidth="12" paintOrder="stroke fill" fontFamily={FS}>{txt}</text>;

export const Scene8: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { id, p, d } = cur('s8', t, s);
  const ln = (k: string) => L(k).start;
  const simIds = ['s8_01', 's8_02', 's8_12', 's8_13', 's8_14', 's8_15', 's8_16'];
  const sun = ['s8_09', 's8_10'].includes(id);
  const flick = id === 's8_10' ? (frame % 36 < 5 ? 0.08 : 1) : 1;
  return (
    <AbsoluteFill>
      <Stage frame={frame} cy={1000} shake={id === 's8_10' ? 3 : 0}>
        {simIds.includes(id) ? <SimGrid frame={frame} /> : sun ? <Sky id="sun8" top="#2a1450" low="#ff9a4a" /> : id === 's8_11' ? <Sky id="tea8" top="#3a2418" low="#8a5a34" /> : <><Sky id="sk8" top="#050a1a" low="#14305c" /><Stars frame={frame} op={0.8} /></>}

        {id === 's8_01' && <Typed x={110} y={800} lines={['> güneş yarın söndü', '> simülasyon: tamamlandı ✓']} t={t} at={ln('s8_01') + 0.1} cps={Math.max(14, 54 / d)} size={46} />}
        {id === 's8_02' && <g><Txt x={540} y={820} t="SONUÇLAR" s={110} c="#39f0a0" w={16} /><text x="540" y="980" textAnchor="middle" fontSize="150" fontWeight="900" fill="#39f0a0" fontFamily={MONO}>{'.'.repeat(1 + (Math.floor(frame / 8) % 3))}</text></g>}
        {id === 's8_03' && (
          <g>
            <path d="M140 900 H940" stroke="#fff" strokeWidth="12" strokeLinecap="round" />
            {[['8 DK', 'HİÇBİR ŞEY', '#39f0a0', 0.12], ['1 HAFTA', 'DONUYOR', '#ffd21f', 0.45], ['1 YIL', 'YAŞANMAZ', '#ff5a4a', 0.78]].map(([a, b, c, f], i) => {
              const k = easeOut((p - (f as number) * d) / 0.35); if (k <= 0) return null;
              const x = 230 + i * 310;
              return <g key={i} opacity={k}><circle cx={x} cy="900" r={34 * k + 4} fill={c as string} stroke={K} strokeWidth="8" /><Lab x={x} y={800} txt={a as string} s={58} /><Lab x={x} y={1040} txt={b as string} s={i === 2 ? 54 : 50} c={c as string} /></g>;
            })}
          </g>
        )}
        {id === 's8_04' && (
          <g>
            <rect x="260" y="400" width="560" height="640" rx="20" fill="#bfe6ff" stroke={K} strokeWidth="12" />
            <SunO x={540} y={640} r={80} frame={frame} on={1} />
            <path d="M260 1040 L820 1040 L1000 1450 L80 1450 Z" fill="#ffe27a" opacity="0.28" />
            <rect x="260" y="400" width={250 * (1 - easeOut(p / 1.2))} height="640" fill="#c8342f" stroke={K} strokeWidth="8" />
            <rect x={820 - 250 * (1 - easeOut(p / 1.2))} y="400" width={250 * (1 - easeOut(p / 1.2))} height="640" fill="#c8342f" stroke={K} strokeWidth="8" />
            <g transform="translate(540 1240)"><rect x="-200" y="-70" width="400" height="140" rx="22" fill="#e9eef3" stroke={K} strokeWidth="10" /><rect x="200" y="-30" width="30" height="60" rx="8" fill="#cfd8e0" stroke={K} strokeWidth="8" /><rect x="-184" y="-54" width={368 * clamp((p - 0.6) / 0.8)} height="108" rx="12" fill="#39f0a0" /></g>
            <Chip txt="GEZEGENİN ANA PİLİ" at={ln('s8_04') + d * 0.55} t={t} x={540} y={300} col="#ffd21f" size={56} />
          </g>
        )}
        {id === 's8_05' && (
          <g>
            <SunO x={540} y={560} r={120} frame={frame} on={1 - 0.3 * clamp(p / d)} />
            <rect x="130" y="900" width="820" height="90" rx="45" fill="rgba(0,0,0,0.5)" stroke="#ffd21f" strokeWidth="8" />
            <rect x="142" y="912" width={796 * (1 - 0.85 * clamp(p / d))} height="66" rx="33" fill="#ffd21f" />
            <Lab x={540} y={860} txt="GÜNEŞ'İN YAKITI" s={52} />
            <Chip txt="5 MİLYAR YIL" at={ln('s8_05') + d * 0.5} t={t} x={540} y={1180} col="#ffd21f" size={76} />
          </g>
        )}
        {id === 's8_06' && (
          <g>
            <SunO x={540} y={480} r={190 + 40 * clamp(p / d)} frame={frame} on={1} />
            <EarthI x={540} y={1180} r={170} frame={frame} vapor={clamp((p - 0.5) / (d * 0.6))} id="h" />
            <Chip txt="1 MİLYAR YIL" at={ln('s8_06') + 0.3} t={t} x={540} y={850} col="#ff9a1f" size={70} />
          </g>
        )}
        {id === 's8_07' && (
          <g>
            <SunO x={540} y={900} r={250} frame={frame} on={1} shades />
          </g>
        )}
        {sun && (
          <g>
            <circle cx="540" cy="1180" r="320" fill="#ffd84a" opacity={0.25 * flick} />
            <SunO x={540} y={1180} r={170} frame={frame} on={flick} />
            <rect x="-10" y="1260" width="1100" height="700" fill="#1a1230" stroke={K} strokeWidth="7" />
            <Person x={540} y={1650} s={1.9} frame={frame} act="idle" shirt="#20263a" hair />
            {id === 's8_09' && <Chip txt="8 DK ÖNCEKİ HÂLİ" at={ln('s8_09') + d * 0.5} t={t} x={540} y={560} col="#fff1a0" size={64} />}
            {id === 's8_10' && <text x="540" y={640 + Math.sin(frame / 6) * 10} textAnchor="middle" fontSize="300" fontWeight="900" fill="#fff" stroke={K} strokeWidth="20" paintOrder="stroke fill">?</text>}
          </g>
        )}
        {id === 's8_11' && (() => {
          const sec = Math.round(480 - 30 * clamp(p / d));
          return (
            <g>
              <TeaGlass x={540} y={1250} s={2.3} frame={frame} />
              <Digi x={540} y={520} txt={`${pad2(sec / 60)}:${pad2(sec % 60)}`} size={160} col="#ffd21f" w={560} />
              <Chip txt="ÇAYINI DEMLE" at={ln('s8_11') + 0.4} t={t} x={540} y={760} col="#fff" size={70} />
            </g>
          );
        })()}
        {id === 's8_13' && (
          <g>
            <g transform="translate(540 700)"><path d="M-70 -200 V-60 L-210 200 Q-230 260 -170 260 H170 Q230 260 210 200 L70 -60 V-200" fill="#9fe8ff" opacity="0.35" stroke="#39f0a0" strokeWidth="14" strokeLinejoin="round" strokeLinecap="round" /><path d="M-170 140 L170 140 L210 200 Q230 260 170 260 H-170 Q-230 260 -210 200 Z" fill="#39f0a0" opacity="0.75" />
              {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={-100 + i * 34} cy={200 - ((frame * (1 + i % 3) + i * 30) % 150)} r={8 + (i % 3) * 4} fill="#fff" opacity="0.8" />)}<rect x="-100" y="-216" width="200" height="30" rx="10" fill="#cfd5dc" stroke={K} strokeWidth="8" /></g>
            <text x="540" y="1180" textAnchor="middle" fontSize="150" fontWeight="900" fill="#fff" stroke={K} strokeWidth="14" paintOrder="stroke fill" fontFamily={FS}>WHAT IF</text>
            <text x="540" y="1340" textAnchor="middle" fontSize="190" fontWeight="900" fill="#39f0a0" stroke={K} strokeWidth="14" paintOrder="stroke fill" fontFamily={FS}>LAB</text>
          </g>
        )}
        {id === 's8_14' && (
          <g>
            {Array.from({ length: 63 }, (_, i) => { const c = i % 9, r = Math.floor(i / 9); const ch = i === 31; const k = ch ? clamp((p - 0.5) / 0.4) : 0; return <rect key={i} x={140 + c * 100} y={560 + r * 100} width="80" height="80" rx="14" fill={ch ? (k > 0.5 ? '#ffd21f' : '#39f0a0') : '#39f0a0'} opacity={ch ? 1 : 0.25} stroke={K} strokeWidth="5" />; })}
            <Lab x={540} y={1400} txt="BİR KÜÇÜK DEĞİŞİKLİK" s={52} c="#ffd21f" />
          </g>
        )}
        {id === 's8_15' && (() => { const sw = clamp((p - 0.4) / 0.6); return (
          <g>
            <EarthI x={290} y={900} r={200} frame={frame} id="i" />
            <EarthI x={790} y={900} r={200} frame={frame} ice={sw} id="j" />
            <text x="540" y="920" textAnchor="middle" fontSize="120" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="10" paintOrder="stroke fill">≠</text>
          </g>
        ); })()}
        {id === 's8_16' && (
          <g>
            {[[200, 600, 1], [880, 640, 1.4], [260, 1250, 1.2], [840, 1260, 1]].map(([x, y, sc], i) => <text key={i} x={x} y={y + Math.sin(frame / 12 + i) * 18} textAnchor="middle" fontSize={160 * sc} fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="10" paintOrder="stroke fill" opacity="0.85">?</text>)}
            <Lab x={540} y={900} txt="NEYİ" s={150} />
            <Lab x={540} y={1060} txt="DEĞİŞTİRELİM?" s={110} c="#39f0a0" />
          </g>
        )}
      </Stage>
      {id === 's8_07' && <BigText t={t} start={ln('s8_07') + 0.2} y={330} lines={[[{ t: 'SÖNMESİ DEĞİL,' }], [{ t: 'PARLAMASI', c: '#ffd21f' }]]} />}
      {id === 's8_12' && <BigText t={t} start={ln('s8_12') + 0.1} y={520} lines={[[{ t: 'SEN KAÇ GÜN' }], [{ t: 'DAYANIRDIN?', c: '#39f0a0' }]]} />}
      {id === 's8_12' && <Chip txt="YORUMLARA YAZ ↓" at={ln('s8_12') + d * 0.5} t={t} x={540} y={1740} size={60} col="#39f0a0" />}
    </AbsoluteFill>
  );
};
