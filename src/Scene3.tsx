import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L, cardAt } from './timing';
import { Tekke, GROUND } from './sets';
import { Cup, Person, Zzz } from './chars';
import { BigText, Chip, OutputCard, clamp, ease, easeOut } from './ui';
import CARDS from './ciktilar.json';

const K = '#0a0a0a';
const SH = ['#b5653a', '#6f8f4e', '#8a5a8f', '#3d7be0'];
const XS = [170, 410, 670, 910];

export const Scene3: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const at = (n: number) => L(`s3_${String(n).padStart(2, '0')}`).start - 0.1;
  let n = 1;
  for (let i = 2; i <= 10; i++) if (t >= at(i)) n = i;
  const p = Math.max(0, t - (n === 1 ? s : at(n)));
  const zoom = 1 + Math.min(p * 0.025, 0.12);
  const group = (act: 'idle' | 'wave' | 'sleep' | 'sip', cups = false) => XS.map((x, i) => (
    <g key={x}>
      <Person x={x} y={1760 + (i % 2) * 40} s={1.15} frame={frame + i * 13} act={act} hat="turban" shirt={SH[i]} flip={i > 1} />
      {act === 'sleep' && <Zzz x={x + 40} y={1380 + (i % 2) * 40} frame={frame + i * 20} s={0.9} />}
      {cups && <Cup x={x + (i > 1 ? -150 : 150)} y={1790 + (i % 2) * 40} s={0.38} frame={frame + i * 9} />}
    </g>
  ));
  // gün/gece sayacı: p ilerledikçe güneş-ay yayı döner
  const sky = (k: number) => (
    <g transform={`translate(540 760) rotate(${k * 360})`}>
      <circle cx="0" cy="-420" r="70" fill="#ffd21f" stroke={K} strokeWidth="8" />
      <circle cx="0" cy="420" r="60" fill="#fff3b0" stroke={K} strokeWidth="8" />
    </g>
  );

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '50% 65%' }}>
        <Tekke frame={frame} />
        {n === 1 && group('idle', true)}
        {n === 2 && group('wave', true)}
        {n === 3 && (<g>{group('idle')}<text x="540" y={900 + Math.sin(frame / 9) * 25} textAnchor="middle" fontSize="520" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="16">?</text></g>)}
        {n === 4 && group('sleep')}
        {n === 5 && (
          <g>
            <rect width="1080" height="1920" fill="#10183a" opacity={0.3 + 0.3 * Math.sin(p * 2)} />
            {sky(p * 0.35)}
            <rect x="140" y="1130" width="800" height="46" rx="23" fill="#33363f" stroke={K} strokeWidth="7" />
            <rect x="140" y="1130" width={800 * clamp(1 - p * 0.28)} height="46" rx="23" fill="#ffd21f" stroke={K} strokeWidth="7" />
            <text x="540" y="1100" textAnchor="middle" fontSize="48" fontWeight="900" fill="#fff">GECE SOHBETİ</text>
            {group('sleep')}
          </g>
        )}
        {n === 6 && (
          <g>
            {sky(0.5 + p * 0.5)}
            {group(p % 4 < 2 ? 'sleep' : 'idle')}
          </g>
        )}
        {n === 8 && (<g><rect width="1080" height="1920" fill="#10183a" opacity="0.45" />{group('sleep')}</g>)}
        {n === 9 && <rect width="1080" height="1920" fill="#000" opacity={0.55 * easeOut(p / 0.5)} />}
        {n === 10 && (
          <g>
            <rect width="1080" height="1920" fill="#ff9a4a" opacity="0.28" />
            <Person x={420} y={1740} s={1.7} frame={frame} act="idle" hat="turban" shirt="#b5653a" />
            <g transform={`translate(735 1130) scale(${easeOut(p / 0.35)})`}>
              <ellipse rx="270" ry="150" fill="#fff" stroke={K} strokeWidth="10" strokeDasharray="26 14" />
              <text textAnchor="middle" fontSize="50" fontWeight="900" fill={K}><tspan x="0" y="-12">sadece bir</tspan><tspan x="0" y="52">fincan daha…</tspan></text>
              {p > 1.2 && <path d="M-250 -120 L250 120" stroke="#e0342c" strokeWidth="26" strokeLinecap="round" />}
            </g>
          </g>
        )}
      </svg>
      {n === 1 && <Chip txt="YEMEN" at={s + 0.3} t={t} x={540} y={330} size={58} />}
      <BigText t={t} start={at(2) + 0.8} end={at(3)} y={420} lines={[[{ t: 'UZUN ' }, { t: 'GECELER', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(4)} end={at(5)} y={420} lines={[[{ t: 'KİMSE UYANIK' }], [{ t: 'KALAMIYOR', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(7) + 0.2} end={at(8)} y={420} lines={[[{ t: 'GECE SOHBETİ' }], [{ t: 'BİTTİ', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(8) + 0.6} end={at(9)} y={520} lines={[[{ t: '8 SAAT', c: '#ffd21f' }], [{ t: 'UYKU' }]]} />
      <BigText t={t} start={at(9) + 0.2} end={at(10)} y={560} lines={[[{ t: 'AMA BİR ' }, { t: 'BEDELİ VAR', c: '#ff4438' }]]} />
      <OutputCard t={t} at={cardAt('s3')} rows={(CARDS as any).s3} />
    </AbsoluteFill>
  );
};
