import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L } from './timing';
import { CityDay, Office, GROUND } from './sets';
import { Person, Zzz } from './chars';
import { BigText, Chip, OutputCard, clamp, easeOut } from './ui';
import CARDS from './ciktilar.json';

const K = '#0a0a0a';
const SH = ['#3d7be0', '#e0524a', '#49a86a', '#8a5a8f'];
const Bubble = ({ x, y, lines, p, crossed, w = 760 }: { x: number; y: number; lines: string[]; p: number; crossed?: boolean; w?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${easeOut(p / 0.3)})`}>
    <rect x={-w / 2} y="-110" width={w} height={70 + lines.length * 80} rx="50" fill="#fff" stroke={K} strokeWidth="10" />
    <path d="M-40 -40 l-30 90 l90 -70 Z" fill="#fff" stroke={K} strokeWidth="10" strokeLinejoin="round" />
    <text textAnchor="middle" fontSize="58" fontWeight="900" fill={K}>{lines.map((l, i) => <tspan key={i} x="0" y={i * 80 - 20}>{l}</tspan>)}</text>
    {crossed && p > 1.1 && <path d={`M${-w / 2 + 30} ${-80} L${w / 2 - 30} ${lines.length * 80 - 30}`} stroke="#e0342c" strokeWidth="26" strokeLinecap="round" />}
  </g>
);
const Clock = ({ x, y, k }: { x: number; y: number; k: number }) => (
  <g transform={`translate(${x} ${y})`}><circle r="130" fill="#fff" stroke={K} strokeWidth="10" /><path d="M0 0 V-100" stroke={K} strokeWidth="10" strokeLinecap="round" transform={`rotate(${k * 360})`} /><path d="M0 0 V-65" stroke="#e0342c" strokeWidth="14" strokeLinecap="round" transform={`rotate(${k * 30})`} /></g>
);

export const Scene6: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const at = (n: number) => L(`s6_${String(n).padStart(2, '0')}`).start - 0.1;
  let n = 1;
  for (let i = 2; i <= 13; i++) if (t >= at(i)) n = i;
  const p = Math.max(0, t - (n === 1 ? s : at(n)));
  const zoom = 1 + Math.min(p * 0.025, 0.12);
  const duo = (a: 'idle' | 'wave' | 'sleep' | 'walk' | 'angry', b: 'idle' | 'wave' | 'sleep' | 'walk' | 'angry' = a) => (
    <g>
      <Person x={270} y={1470} s={1.2} frame={frame} act={a} shirt={SH[0]} tie />
      <Person x={810} y={1470} s={1.2} frame={frame + 15} act={b} shirt={SH[1]} flip hair />
      {a === 'sleep' && <Zzz x={310} y={1090} frame={frame} />}
      {b === 'sleep' && <Zzz x={770} y={1090} frame={frame + 20} />}
    </g>
  );
  const emailTxt = 'Sayın ilgili, bir de bakar mısınız';

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '50% 65%' }}>
        {n === 1 ? (
          <g><CityDay frame={frame} />{[0, 1, 2].map((i) => <Person key={i} x={((i * 400 + frame * 3) % 1350) - 130} y={1700} s={1} frame={frame + i * 9} act="walk" shirt={SH[i]} tie={i === 0} />)}</g>
        ) : (
          <g>
            <Office frame={frame} time={n === 12 || n === 13 ? '12.00' : '08.45'} />
            {n === 2 && [0, 1, 2, 3].map((i) => <Person key={i} x={170 + i * 250} y={1470} s={0.95} frame={frame + i * 10} act="idle" shirt={SH[i]} />)}
            {n === 3 && (
              <g>
                <rect x="140" y="1020" width="800" height="430" fill="#cfd5dd" stroke={K} strokeWidth="10" />
                <rect x="400" y="1150" width="280" height="300" rx="20" fill="none" stroke="#e0342c" strokeWidth="12" strokeDasharray="30 20" strokeDashoffset={-frame} />
                <text x="540" y="1330" textAnchor="middle" fontSize="150" fontWeight="900" fill="#e0342c" opacity={0.5 + 0.4 * Math.sin(frame / 6)}>?</text>
              </g>
            )}
            {n === 4 && <g>{duo('wave', 'idle')}<Bubble x={540} y={800} lines={['Kahve içelim mi?']} p={p} crossed /></g>}
            {n === 5 && <g>{duo('idle')}<text x="540" y={820 + Math.sin(frame / 8) * 20} textAnchor="middle" fontSize="360" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="14">?</text></g>}
            {n === 6 && <g>{duo('walk', 'walk')}<Bubble x={540} y={800} lines={['Biraz yürüyelim mi?']} p={p} /></g>}
            {n === 7 && <g>{duo('idle', 'wave')}<Bubble x={540} y={800} lines={['Bir su alalım mı?']} p={p} /></g>}
            {n === 8 && <g>{duo('sleep', 'wave')}<Bubble x={540} y={760} lines={['Ya sen hâlâ', 'uyanık mısın?']} p={p} /></g>}
            {n === 9 && <g>{duo('sleep', 'sleep')}<Clock x={540} y={760} k={p * 1.4} /></g>}
            {n === 10 && <g>{duo('idle')}{[270, 810].map((x, i) => <text key={x} x={x} y={1050 - Math.abs(Math.sin(frame / 8 + i * 2)) * 24} textAnchor="middle" fontSize="170" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="7">?</text>)}</g>}
            {n === 11 && (
              <g>
                <rect x="90" y="500" width="900" height="760" rx="30" fill="#fff" stroke={K} strokeWidth="10" />
                <rect x="90" y="500" width="900" height="100" rx="30" fill="#4a6fd0" stroke={K} strokeWidth="10" />
                <text x="140" y="568" fontSize="44" fontWeight="900" fill="#fff">Yeni E-posta</text>
                <text x="140" y="700" fontSize="40" fontWeight="700" fill="#555">Konu: toplantı</text>
                <text x="140" y="850" fontSize="56" fontWeight="900" fill={K}>{emailTxt.slice(0, Math.floor(p * 14))}{frame % 20 < 10 ? '|' : ''}</text>
              </g>
            )}
            {n === 12 && <g>{duo('sleep', 'sleep')}</g>}
            {n === 13 && (
              <g>
                <Person x={540} y={1470} s={1.5} frame={frame} act="sleep" shirt={SH[2]} />
                <Zzz x={600} y={1000} frame={frame} s={1.2} />
                <Bubble x={540} y={640} lines={['Ben bugün hiçbir', 'şey yapmadım.']} p={p} w={820} />
              </g>
            )}
          </g>
        )}
      </svg>
      <BigText t={t} start={s + 0.3} end={at(2)} y={430} lines={[[{ t: '2026', c: '#ffd21f' }]]} base={240} />
      {n === 2 && <Chip txt="OFİS · TOPLANTI · TESLİM" at={at(2) + 0.2} t={t} x={540} y={330} size={48} />}
      <BigText t={t} start={at(3) + 0.3} end={at(4)} y={380} lines={[[{ t: 'KAHVE' }], [{ t: 'MAKİNESİ YOK', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(9) + 0.4} end={at(10)} y={380} lines={[[{ t: 'TOPLANTI:' }], [{ t: '1 SAAT', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(12)} end={at(13)} y={380} lines={[[{ t: 'ÖĞLEN OLDU', c: '#ffd21f' }]]} />
      <OutputCard t={t} at={at(13) + 2.2} rows={(CARDS as any).s6} y={200} />
    </AbsoluteFill>
  );
};
