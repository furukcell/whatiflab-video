import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L } from './timing';
import { GROUND } from './scene';
import { Stage } from './Stage';
import { SimGrid } from './sets2';
import { Person, K } from './chars';
import { Typed } from './para';
import { BigText, Chip, clamp, easeOut } from './ui';
import { Sky, Stars, SunO, EarthI, Beam, Digi, Cloud, Txt, FS } from './gunes';
import { cur, pad2 } from './gutil';

export const Scene1: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { id, p, d, at } = cur('s1', t, s);
  const space = ['s1_02', 's1_03', 's1_04', 's1_07'].includes(id);
  const sim = ['s1_06', 's1_08', 's1_09'].includes(id);
  const zoom = id === 's1_01' ? 1 + Math.min(p * 0.015, 0.06) : id === 's1_04' ? 1 + Math.min(p * 0.03, 0.1) : 1;
  const ln = (k: string) => L(k).start;
  return (
    <AbsoluteFill>
      <Stage frame={frame} zoom={zoom} cy={1000} shake={id === 's1_09' && p > d * 0.55 && p < d * 0.55 + 0.4 ? 14 : 0}>
        {sim ? <SimGrid frame={frame} /> : space ? <><Sky id="sp1" top="#02040b" low="#0a1630" /><Stars frame={frame} op={0.85} /></> : (
          <g>
            <Sky id="day1" top="#3f9fe8" low="#cfeaff" />
            <Cloud x={220 + Math.sin(frame / 90) * 30} y={880} s={1.1} /><Cloud x={860 - Math.sin(frame / 80) * 30} y={1010} s={0.9} />
            <rect x="-10" y={GROUND} width="1100" height="500" fill="#79b05a" stroke={K} strokeWidth="7" />
          </g>
        )}

        {id === 's1_01' && (
          <g>
            <SunO x={540} y={560} r={150} frame={frame} on={1} />
            <Person x={540} y={1570} s={1.8} frame={frame} act="idle" shirt="#3d7be0" hair="ponytail" />
            <Chip txt="8 DK ÖNCEKİ GÜNEŞ" at={ln('s1_01') + d * 0.55} t={t} x={540} y={900} size={54} />
          </g>
        )}

        {(id === 's1_02' || id === 's1_03') && (() => {
          const off = id === 's1_03' ? 0 : clamp((p - d * 0.5) / 0.6);
          return (
            <g>
              <SunO x={220} y={560} r={110} frame={frame} on={1 - off} />
              <EarthI x={850} y={1020} r={130} frame={frame} id="a" />
              <Beam x1={330} y1={600} x2={730} y2={960} frame={frame} />
              <Txt x={220} y={800} t="GÜNEŞ" s={48} /><Txt x={850} y={1230} t="DÜNYA" s={48} />
              {off > 0.5 && <text x={220} y={595} textAnchor="middle" fontSize="150" fontWeight="900" fill="#fff" stroke={K} strokeWidth="12" paintOrder="stroke fill" opacity={Math.abs(Math.sin(frame / 7))}>?</text>}
              {id === 's1_02' && <Chip txt="IŞIK YOLDA" at={ln('s1_02') + 0.4} t={t} x={540} y={800} col="#fff1a0" size={50} />}
            </g>
          );
        })()}
        {id === 's1_03' && (() => { const sec = Math.round(500 * easeOut(p / d)); return <Digi x={540} y={380} txt={`${pad2(sec / 60)}:${pad2(sec % 60)}`} size={150} col="#ff5a4a" w={560} />; })()}
        {id === 's1_03' && <Chip txt="FARK ETMEZSİN" at={ln('s1_03') + d * 0.5} t={t} x={540} y={1400} col="#ff5a4a" size={56} />}

        {id === 's1_04' && (
          <g>
            <EarthI x={540} y={960} r={260} frame={frame} id="b" />
            <text x="540" y={560 + Math.sin(frame / 8) * 12} textAnchor="middle" fontSize="360" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="22" paintOrder="stroke fill">?</text>
          </g>
        )}

        {id === 's1_06' && (
          <g>
            <Typed x={90} y={760} lines={['> video sonunda:', '> en mutlu canlı: ???', '> sen: değilsin']} t={t} at={ln('s1_06') + 0.2} cps={Math.max(14, 72 / d)} size={50} />
            <Chip txt="SPOILER" at={ln('s1_06') + d * 0.55} t={t} x={540} y={1180} col="#ff5a4a" size={70} />
          </g>
        )}

        {id === 's1_07' && (() => {
          const a = frame / 40;
          return (
            <g>
              <ellipse cx="540" cy="900" rx="380" ry="170" fill="none" stroke="#6fb3ff" strokeWidth="5" strokeDasharray="14 12" opacity="0.7" />
              <SunO x={540} y={900} r={120} frame={frame} on={0.02} />
              <EarthI x={540 + Math.cos(a) * 380} y={900 + Math.sin(a) * 170} r={48} frame={frame} id="c" />
              <Chip txt="IŞIK: KAPALI" at={ln('s1_07') + 0.3} t={t} x={540} y={420} col="#ff5a4a" size={64} />
              <Chip txt="KÜTLE: YERİNDE" at={ln('s1_07') + d * 0.4} t={t} x={540} y={1250} col="#39f0a0" size={64} />
            </g>
          );
        })()}

        {id === 's1_08' && (
          <g>
            <rect x="140" y="1000" width="800" height="48" rx="24" fill="rgba(0,0,0,0.5)" stroke="#39f0a0" strokeWidth="6" />
            <rect x="148" y="1008" width={784 * clamp(p / d)} height="32" rx="16" fill="#39f0a0" />
            <text x="540" y="1130" textAnchor="middle" fontSize="48" fontWeight="900" fill="#39f0a0" fontFamily="'DejaVu Sans Mono',monospace">{Math.round(100 * clamp(p / d))}%</text>
          </g>
        )}

        {id === 's1_09' && (() => {
          const press = clamp((p - d * 0.5) / 0.15);
          return (
            <g>
              <circle cx="540" cy="900" r="250" fill="#2a2f45" stroke={K} strokeWidth="12" />
              <circle cx="540" cy={900 + press * 24} r="190" fill={press > 0.5 ? '#9a1d1d' : '#e0342c'} stroke={K} strokeWidth="12" />
              <ellipse cx="500" cy={850 + press * 24} rx="90" ry="40" fill="#fff" opacity={0.3 * (1 - press)} />
              <Txt x={540} y={1300} t="T = 0" s={120} c="#ffd21f" w={18} />
            </g>
          );
        })()}
      </Stage>
      {id === 's1_08' && <BigText t={t} start={ln('s1_08') + 0.1} y={520} lines={[[{ t: 'SİMÜLASYON' }], [{ t: 'BAŞLIYOR', c: '#39f0a0' }]]} />}
      {id === 's1_09' && <BigText t={t} start={ln('s1_09') + 0.1} end={ln('s1_09') + d * 0.5} y={460} lines={[[{ t: 'SAAT ', c: '#fff' }, { t: 'SIFIR', c: '#ffd21f' }]]} />}
      {id === 's1_04' && <BigText t={t} start={ln('s1_04') + 0.3} y={330} lines={[[{ t: '8 DAKİKADAN' }], [{ t: 'SONRA?', c: '#ffd21f' }]]} />}
      {id === 's1_09' && p > d * 0.5 && <AbsoluteFill style={{ background: '#fff', opacity: 0.95 * (1 - clamp((p - d * 0.5) / 0.6)) }} />}
    </AbsoluteFill>
  );
};
