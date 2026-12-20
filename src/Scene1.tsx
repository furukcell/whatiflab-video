import React from 'react';
import { AbsoluteFill } from 'remotion';
import { beats } from './scene';
import { Stage } from './Stage';
import { Street, Meso, SimGrid } from './sets2';
import { Person } from './chars';
import { BigText, Chip, clamp, easeOut } from './ui';
import { IronKey, IronNail, IronKnife, BronzeMap, CrackEffect, WhatIfLabOutro } from './demir';

const K = '#0a0a0a';

export const Scene1: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { n, p, at } = beats('s1', t, s);
  const zoom = n === 5 ? 1.12 + Math.min(p * 0.025, 0.08) : 1 + Math.min(p * 0.01, 0.04);
  return (
    <AbsoluteFill>
      <Stage frame={frame} zoom={zoom} cy={1450}>
        {n <= 3 ? <Street frame={frame} /> : n <= 5 ? <Meso frame={frame} /> : <SimGrid frame={frame} />}
        {n === 1 && <g>
          <circle cx="540" cy="780" r="210" fill="#f4ead5" stroke={K} strokeWidth="12" />
          <IronKey x={540} y={780} s={1.15} />
          <Person x={540} y={1530} s={1.8} frame={frame} act="hold" shirt="#3d7be0" hair />
          <Chip txt="ANAHTAR" at={at(1) + 0.35} t={t} x={540} y={430} size={68} />
        </g>}
        {n === 2 && <g>
          <IronNail x={350} y={850} s={1.8} />
          <IronKnife x={720} y={850} s={1.35} />
          <Person x={540} y={1530} s={1.65} frame={frame} act="think" shirt="#3d7be0" hair />
          <Chip txt="ÇİVİ + BIÇAK" at={at(2) + 0.25} t={t} x={540} y={430} size={62} />
        </g>}
        {n === 3 && <g>
          <IronKey x={280} y={750} s={0.9} />
          <IronNail x={540} y={750} s={1.25} />
          <IronKnife x={800} y={750} s={0.85} />
          <circle cx="540" cy="1050" r={220 + Math.sin(frame / 8) * 8} fill="#9da8b2" opacity="0.22" stroke="#cbd4dc" strokeWidth="14" />
          <Chip txt="AYNI METAL" at={at(3) + 0.25} t={t} x={540} y={430} size={68} />
        </g>}
        {n === 4 && <g>
          <rect width="1080" height="1920" fill="#101722" opacity="0.65" />
          <BronzeMap x={540} y={850} s={1.45} />
          <IronKey x={540} y={840} s={1.3} />
          <CrackEffect x={540} y={850} s={1.15} />
          <Person x={540} y={1530} s={1.8} frame={frame} act="shrug" shirt="#c58b4a" hat="fez" />
          <Chip txt="DEMİR İŞLENMİYOR" at={at(4) + 0.4} t={t} x={540} y={430} size={54} />
        </g>}
        {n === 5 && <g>
          <rect width="1080" height="1920" fill="#160d22" opacity="0.55" />
          <BronzeMap x={540} y={900} s={1.5} />
          <g transform={`translate(540 1080) scale(${0.85 + easeOut(p / 1.4) * 0.2})`}>
            <text textAnchor="middle" fontSize="84" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="10" paintOrder="stroke fill">BRONZ ÇAĞI</text>
            <text textAnchor="middle" y="110" fontSize="72" fontWeight="900" fill="#fff" stroke={K} strokeWidth="9" paintOrder="stroke fill">SONSUZA KADAR</text>
          </g>
          <CrackEffect x={830} y={700} s={0.7} />
        </g>}
        {n === 6 && <g>
          <rect width="1080" height="1920" fill="#06101c" opacity="0.8" />
          <g transform="translate(100 520)">
            <rect width="880" height="700" rx="28" fill="#04101c" stroke="#39f0a0" strokeWidth="7" />
            <text x="50" y="100" fontSize="48" fontWeight="900" fill="#39f0a0" fontFamily="'DejaVu Sans Mono',monospace"> {'>'} SİMÜLASYON BAŞLATILIYOR</text>
            <text x="50" y="210" fontSize="42" fontWeight="900" fill="#fff" fontFamily="'DejaVu Sans Mono',monospace"> {'>'} demir.isleme = false</text>
            <text x="50" y="320" fontSize="42" fontWeight="900" fill="#fff" fontFamily="'DejaVu Sans Mono',monospace"> {'>'} bronz.cag = sonsuz</text>
            <rect x="50" y="430" width="780" height="34" rx="17" fill="none" stroke="#39f0a0" strokeWidth="5" />
            <rect x="56" y="436" width={768 * clamp(p / 2.8)} height="22" rx="11" fill="#39f0a0" />
            <text x="440" y="570" textAnchor="middle" fontSize="52" fontWeight="900" fill="#39f0a0">{Math.round(clamp(p / 2.8) * 100)}%</text>
          </g>
          <WhatIfLabOutro x={540} y={1450} s={0.65} />
        </g>}
        {n >= 7 && <g>
          <rect width="1080" height="1920" fill="#050a18" opacity="0.82" />
          <circle cx="540" cy="850" r={260 + Math.sin(frame / 12) * 10} fill="none" stroke="#39f0a0" strokeWidth="8" strokeDasharray="20 18" />
          <IronKey x={540} y={850} s={1.5} />
          <text x="540" y="1240" textAnchor="middle" fontSize="76" fontWeight="900" fill="#fff" stroke={K} strokeWidth="10" paintOrder="stroke fill">WHAT IF LAB</text>
          <Chip txt="#10 • DEMİR" at={at(7) + 0.2} t={t} x={540} y={430} size={66} />
        </g>}
      </Stage>
      {n === 1 && <BigText t={t} start={at(1) + 0.35} end={at(2)} y={300} lines={[[{ t: 'ELİNDE BİR ' }, { t: 'ANAHTAR', c: '#ffd21f' }]]} />}
      {n === 2 && <BigText t={t} start={at(2) + 0.25} end={at(3)} y={300} lines={[[{ t: 'ÇİVİ. BIÇAK.', c: '#ffd21f' }]]} />}
      {n === 3 && <BigText t={t} start={at(3) + 0.25} end={at(4)} y={300} lines={[[{ t: 'AYNI METAL', c: '#ffd21f' }]]} />}
      {n === 4 && <BigText t={t} start={at(4) + 0.25} end={at(5)} y={300} lines={[[{ t: 'HİÇ İŞLENMEDİ' }, { t: ' DEMİR', c: '#aeb7bf' }]]} />}
      {n === 5 && <BigText t={t} start={at(5) + 0.25} end={at(6)} y={300} lines={[[{ t: 'BRONZ ÇAĞI ' }, { t: 'BİTMİYOR', c: '#ffd21f' }]]} />}
      {n === 6 && <BigText t={t} start={at(6) + 0.25} end={at(7)} y={300} lines={[[{ t: 'SİMÜLASYON ' }, { t: 'BAŞLIYOR', c: '#39f0a0' }]]} />}
    </AbsoluteFill>
  );
};
