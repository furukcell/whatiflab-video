import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L, cardAt } from './timing';
import { Highlands, GROUND } from './sets';
import { Goat, Person, Zzz } from './chars';
import { BigText, Chip, OutputCard, clamp, easeOut } from './ui';
import CARDS from './ciktilar.json';

const K = '#0a0a0a';
const Night = ({ a = 0.55 }: { a?: number }) => (
  <g><rect width="1080" height="1920" fill="#10183a" opacity={a} /><circle cx="860" cy="380" r="80" fill="#fff3b0" opacity={Math.min(1, a * 2)} /></g>
);
const Berries = ({ n, frame }: { n: number; frame: number }) => (
  <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={140 + ((i * 131) % 820)} cy={1520 + ((i * 47) % 180) - Math.abs(Math.sin(frame / 10 + i)) * 6} r="20" fill="#d6342c" stroke={K} strokeWidth="5" />)}</g>
);

export const Scene2: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const at = (n: number) => L(`s2_${String(n).padStart(2, '0')}`).start - 0.1;
  let n = 1;
  for (let i = 2; i <= 8; i++) if (t >= at(i)) n = i;
  const p = Math.max(0, t - (n === 1 ? s : at(n)));
  const zoom = 1 + Math.min(p * 0.025, 0.12);
  const herd = (x0: number, speed: number, flip = false, hop = false, wild = false) =>
    [0, 1, 2].map((i) => <Goat key={i} x={x0 + i * 270 + p * speed} y={1700 + (i % 2) * 70} s={0.95} frame={frame + i * 7} hop={hop} wild={wild} flip={flip} />);

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '50% 65%' }}>
        <Highlands frame={frame} />
        {n === 1 && (<g>{herd(100, 25)}<Person x={120 + p * 25} y={1650} s={1.3} frame={frame} act="walk" hat="turban" shirt="#b5653a" /></g>)}
        {n === 2 && (<g><Night a={0.5} />{herd(60, 0, false, true, true)}</g>)}
        {n === 3 && (
          <g>
            <Person x={420} y={1700} s={1.7} frame={frame} act="idle" hat="turban" shirt="#b5653a" />
            <circle cx={620} cy={1500 - Math.sin(frame / 10) * 6} r="24" fill="#d6342c" stroke={K} strokeWidth="6" />
            <g transform="translate(850 520)"><circle r="120" fill="#fff" stroke={K} strokeWidth="10" /><text y="22" textAnchor="middle" fontSize="70" fontWeight="900" fill={K}>03.00</text></g>
            <g transform="translate(830 800)"><text textAnchor="middle" fontSize="160" fontWeight="900" fill="#fff" stroke={K} strokeWidth="8">Z</text><path d="M740 710 L920 890 M920 710 L740 890" stroke="#e0342c" strokeWidth="26" strokeLinecap="round" /></g>
          </g>
        )}
        {n === 4 && (
          <g opacity={frame % 8 < 5 ? 1 : 0.5}>
            {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={Math.sin(frame * (i + 1)) * 80} y={(i * 331 + frame * 40) % 1920} width="1080" height={14 + i * 6} fill={i % 2 ? '#39f0ff' : '#ff3d9a'} opacity="0.6" />)}
          </g>
        )}
        {n === 5 && (
          <g>
            <path d="M540 1000 V1920" stroke="#e0342c" strokeWidth="22" strokeDasharray="60 40" strokeDashoffset={-frame * 3} />
            {herd(800, -70, true)}
          </g>
        )}
        {n === 6 && (
          <g>
            {Array.from({ length: 18 }, (_, i) => { const k = clamp((p - i * 0.12) / 0.9); return <circle key={i} cx={90 + ((i * 163) % 900)} cy={1280 + k * 380} r={20 * (1 - 0.5 * k)} fill="#d6342c" stroke={K} strokeWidth="5" opacity={1 - clamp((k - 0.8) / 0.2)} />; })}
          </g>
        )}
        {(n === 7 || n === 8) && (
          <g>
            <Night a={n === 7 ? clamp(p / 2) * 0.55 : 0.55} />
            <Person x={540} y={1720} s={1.6} frame={frame} act="sleep" hat="turban" shirt="#b5653a" />
            <Zzz x={600} y={1250} frame={frame} s={1.3} />
            {herd(-60, 0, false)}
          </g>
        )}
      </svg>
      {n === 1 && <Chip txt="EFSANEYE GÖRE" at={s + 0.4} t={t} x={540} y={330} size={58} />}
      <BigText t={t} start={at(2) + 1} end={at(3)} y={420} lines={[[{ t: 'BÜTÜN GECE' }], [{ t: 'ZIPLADI!', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(4) + 0.3} end={at(5)} y={560} lines={[[{ t: 'SİMÜLASYON' }], [{ t: 'DEĞİŞTİ', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(5) + 0.4} end={at(6)} y={420} lines={[[{ t: 'KEÇİLER ' }, { t: 'UZAKTA', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(7) + 0.5} end={at(8)} y={420} lines={[[{ t: 'ÇOBAN ' }, { t: 'UYUYOR', c: '#ffd21f' }]]} />
      <OutputCard t={t} at={cardAt('s2')} rows={(CARDS as any).s2} />
    </AbsoluteFill>
  );
};
