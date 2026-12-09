import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L, cardAt } from './timing';
import { LondonHall } from './sets';
import { Cup, Person, Zzz } from './chars';
import { BigText, Chip, OutputCard, clamp, easeOut } from './ui';
import CARDS from './ciktilar.json';

const K = '#0a0a0a';
const SH = ['#3a3a52', '#7a4a4a', '#2f6a5a', '#5a4a80'];
const XS = [190, 440, 690, 920];
const Bulb = ({ x, y, s = 1, on = 1 }: { x: number; y: number; s?: number; on?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {on > 0.1 && Array.from({ length: 8 }, (_, i) => <path key={i} d="M0 -105 V-150" stroke="#ffd21f" strokeWidth="9" strokeLinecap="round" opacity={on} transform={`rotate(${i * 45})`} />)}
    <circle r="72" fill={on > 0.5 ? '#fff3b0' : '#d8dde4'} stroke={K} strokeWidth="9" />
    <rect x="-34" y="62" width="68" height="46" rx="10" fill="#8d9097" stroke={K} strokeWidth="8" />
    <path d="M-20 -10 Q0 30 20 -10" fill="none" stroke={K} strokeWidth="7" strokeLinecap="round" />
  </g>
);
const Clock = ({ x, y, k }: { x: number; y: number; k: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r="130" fill="#fff" stroke={K} strokeWidth="10" />
    <path d="M0 0 V-100" stroke={K} strokeWidth="10" strokeLinecap="round" transform={`rotate(${k * 360})`} />
    <path d="M0 0 V-65" stroke="#e0342c" strokeWidth="14" strokeLinecap="round" transform={`rotate(${k * 30})`} />
  </g>
);

export const Scene5: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const at = (n: number) => L(`s5_${String(n).padStart(2, '0')}`).start - 0.1;
  let n = 1;
  for (let i = 2; i <= 10; i++) if (t >= at(i)) n = i;
  const p = Math.max(0, t - (n === 1 ? s : at(n)));
  const zoom = 1 + Math.min(p * 0.025, 0.12);
  const crowd = (act: 'idle' | 'sleep' | 'wave' | 'sip' | 'angry') => XS.map((x, i) => (
    <g key={x}>
      <Person x={x} y={1560} s={1.1} frame={frame + i * 14} act={act} hat="top" shirt={SH[i]} mustache={i % 2 === 1} flip={i > 1} />
      {act === 'sleep' && <Zzz x={x + 40} y={1180} frame={frame + i * 20} s={0.9} />}
    </g>
  ));

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '50% 65%' }}>
        <LondonHall frame={frame} />
        {n === 1 && (<g>{crowd('sip')}{[0, 2].map((i) => <Bulb key={i} x={XS[i] + 40} y={1000 - Math.abs(Math.sin(frame / 10 + i)) * 20} s={0.8} on={1} />)}</g>)}
        {n === 2 && (
          <g>{crowd('wave')}
            <circle cx={XS[0]} cy="1230" r="52" fill="#ffd21f" stroke={K} strokeWidth="8" />
            <path d={`M${XS[1] - 40} 1200 h80 v70 h-80 Z`} fill="#f6efe0" stroke={K} strokeWidth="8" />
            <path d={`M${XS[2] - 30} 1270 l12 -70 h36 l12 70 Z`} fill="#9fdcf5" stroke={K} strokeWidth="8" />
          </g>
        )}
        {n === 3 && (
          <g>
            <rect x="160" y="900" width="760" height="620" fill="#c9bfa8" stroke={K} strokeWidth="10" />
            <rect x="200" y="960" width="680" height="170" rx="20" fill="#2b4a7a" stroke={K} strokeWidth="9" />
            <text x="540" y="1078" textAnchor="middle" fontSize="110" fontWeight="900" fill="#fff">SİGORTA</text>
            {Array.from({ length: 6 }, (_, i) => <rect key={i} x={230 + (i % 3) * 210} y={1200 + Math.floor(i / 3) * 150} width="120" height="100" fill="#ffd36b" stroke={K} strokeWidth="7" />)}
            <g transform={`translate(540 ${760 - Math.abs(Math.sin(frame / 8)) * 30}) scale(${easeOut(p / 0.4)})`}>{Array.from({ length: 10 }, (_, i) => <path key={i} d="M0 -90 V-150" stroke="#ffd21f" strokeWidth="12" strokeLinecap="round" transform={`rotate(${i * 36})`} />)}<circle r="64" fill="#ffd21f" stroke={K} strokeWidth="9" /><text y="22" textAnchor="middle" fontSize="70" fontWeight="900" fill={K}>!</text></g>
          </g>
        )}
        {n === 4 && <rect width="1080" height="1920" fill="#000" opacity={0.5 + 0.2 * Math.sin(frame / 4)} />}
        {n === 5 && (
          <g>{crowd('idle')}
            <Bulb x={540} y={880} s={1.7} on={clamp((p - 2.2) / 0.4)} />
            <rect x="240" y="1130" width="600" height="40" rx="20" fill="#33363f" stroke={K} strokeWidth="7" />
            <rect x="240" y="1130" width={600 * clamp(p / 3.2)} height="40" rx="20" fill="#ffd21f" stroke={K} strokeWidth="7" />
          </g>
        )}
        {n === 6 && (<g>{crowd('idle')}<Clock x={540} y={820} k={p * 1.4} /></g>)}
        {n === 7 && (
          <g>{crowd('idle')}
            {[0, 1, 2].map((i) => p > i * 0.9 + 0.2 && <text key={i} x={[230, 540, 850][i]} y={[1030, 900, 1030][i]} textAnchor="middle" fontSize={78 + Math.min(10, (p - i * 0.9) * 4)} fontWeight="900" fill="#fff" stroke={K} strokeWidth="6" style={{ paintOrder: 'stroke fill' }}>AAAH</text>)}
          </g>
        )}
        {n === 8 && (<g>{crowd('idle')}<Bulb x={540} y={880} s={1.5} on={clamp(0.2 + Math.sin(frame / 14) * 0.2)} /></g>)}
        {n === 9 && (<g><rect width="1080" height="1920" fill="#2a2030" opacity="0.35" />{crowd('sleep')}</g>)}
        {n === 10 && (
          <g>
            <Person x={420} y={1700} s={1.8} frame={frame} act="angry" hat="top" shirt="#2f6a5a" mustache />
            <g transform="translate(800 1560) scale(0.9)" opacity="0.5"><Cup x={0} y={0} frame={frame} steam={false} /><path d="M-130 -150 L130 40 M130 -150 L-130 40" stroke="#e0342c" strokeWidth="22" strokeLinecap="round" /></g>
          </g>
        )}
      </svg>
      {n === 1 && <Chip txt="LONDRA · 17. YÜZYIL" at={s + 0.4} t={t} x={540} y={330} size={52} />}
      <BigText t={t} start={at(2) + 0.2} end={at(3)} y={420} lines={[[{ t: 'AYNI ' }, { t: 'MASA', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(3) + 0.5} end={at(4)} y={380} lines={[[{ t: 'KAHVEHANEDE' }], [{ t: 'DOĞDU', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(4)} end={at(5)} y={800} lines={[[{ t: 'SİMÜLASYONDA?', c: '#ffd21f' }]]} base={120} />
      <BigText t={t} start={at(5) + 0.2} end={at(6)} y={420} lines={[[{ t: 'FİKİRLER ' }, { t: 'GEÇ', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(8)} end={at(9)} y={420} lines={[[{ t: 'AYDINLANMA' }], [{ t: 'GELİYOR…', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(9) + 0.3} end={at(10)} y={420} lines={[[{ t: 'AMA ' }, { t: 'MAHMUR', c: '#ffd21f' }]]} />
      <OutputCard t={t} at={cardAt('s5')} rows={(CARDS as any).s5} />
    </AbsoluteFill>
  );
};
