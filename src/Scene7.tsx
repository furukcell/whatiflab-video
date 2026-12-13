import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt, L } from './timing';
import { Stage } from './Stage';
import { K } from './chars';
import { Stamp } from './fx';
import { Typed } from './para';
import { Globe } from './Globe';
import { Chip, OutputCard, clamp, easeOut } from './ui';
import { Sky, Stars, Snow, Frost, Tree, Txt, FS, hs } from './gunes';
import { cur } from './gutil';
import CARDS from './ciktilar.json';

const Dome: React.FC<{ x: number; y: number; s?: number; frame: number }> = ({ x, y, s = 1, frame }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-360 0 A360 360 0 0 1 360 0 Z" fill="#8fd0ff" opacity="0.3" stroke={K} strokeWidth="10" />
    {[[-190, '#e0623d'], [-10, '#3da86b'], [170, '#a23de0']].map(([hx, c], i) => <g key={i} transform={`translate(${hx} 0)`}><rect x="-60" y="-110" width="120" height="110" fill={c as string} stroke={K} strokeWidth="7" /><path d="M-72 -110 L0 -170 L72 -110 Z" fill="#7a4a2a" stroke={K} strokeWidth="7" strokeLinejoin="round" /><rect x="-18" y="-80" width="36" height="40" fill={0.6 + 0.4 * Math.sin(frame / 10 + i) > 0.5 ? '#ffd86a' : '#c9a24a'} /></g>)}
    {[0, 1, 2].map((i) => <circle key={i} cx={-100 + i * 110 + Math.sin(frame / 12 + i) * 10} cy={-240 - ((frame * 1.2 + i * 50) % 120)} r={22} fill="#fff" opacity={0.5 - ((frame * 1.2 + i * 50) % 120) / 260} />)}
  </g>
);

export const Scene7: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { id, p, d } = cur('s7', t, s);
  const ln = (k: string) => L(k).start;
  const globe = id === 's7_03';
  return (
    <AbsoluteFill>
      {globe && <Globe lon={-19} lat={65} scale={640} cy={820} frame={frame} pin={{ lon: -19, lat: 64.9 }} />}
      <Stage frame={frame} cy={1000}>
        {!globe && <><Sky id="sk7" top="#050a1a" low="#1b2f55" /><Stars frame={frame} op={0.8} /></>}
        {!globe && id !== 's7_05' && id !== 's7_07' && <Snow frame={frame} n={40} />}

        {id === 's7_01' && (
          <g>
            <Txt x={540} y={430} t="8.000.000.000" s={110} c="#ffd21f" w={16} />
            {Array.from({ length: 96 }, (_, i) => { const c = i % 12, r = Math.floor(i / 12), k = clamp((p - i * 0.012) / 0.2); return <g key={i} transform={`translate(${130 + c * 72 + Math.sin(frame * 2.1 + i) * 2} ${640 + r * 100})`} opacity={k}><circle cy="-22" r="18" fill="#f0b98a" stroke={K} strokeWidth="4" /><path d="M-22 22 Q-22 -6 0 -6 Q22 -6 22 22 Z" fill={['#3d7be0', '#e0623d', '#3da86b', '#a23de0'][i % 4]} stroke={K} strokeWidth="4" /></g>; })}
            <Chip txt="İNSANLIK" at={ln('s7_01')} t={t} x={540} y={540} col="#9fd8ff" size={70} />
          </g>
        )}
        {id === 's7_02' && (
          <g>
            <g transform="translate(300 760)" opacity={easeOut((p - 0.8) / 0.4)}>
              <circle r="44" fill="#ffd21f" stroke={K} strokeWidth="8" />
              {[0, 60, 120].map((a) => <ellipse key={a} rx="150" ry="52" transform={`rotate(${a + frame * 2})`} fill="none" stroke="#39f0a0" strokeWidth="9" />)}
              <Txt x={0} y={260} t="NÜKLEER" s={60} />
            </g>
            <g transform="translate(790 760)" opacity={easeOut((p - 1.6) / 0.4)}>
              <path d="M-170 220 L-40 -120 H40 L170 220 Z" fill="#6b4f35" stroke={K} strokeWidth="9" strokeLinejoin="round" />
              <path d={`M-30 -120 Q0 ${-60 + Math.sin(frame / 5) * 10} 30 -120 Z`} fill="#ff6a2a" />
              {[0, 1].map((i) => <circle key={i} cx={i * 40 - 20} cy={-170 - ((frame * 1.5 + i * 50) % 100)} r="26" fill="#fff" opacity="0.6" />)}
              <Txt x={0} y={300} t="YER ALTI ISISI" s={52} />
            </g>
            <g transform="translate(540 1230)" opacity={easeOut((p - 0.2) / 0.4)}><path d="M-120 0 L-70 -90 H120 L70 0 Z" fill="#39445a" stroke={K} strokeWidth="8" /><path d="M-130 -100 L130 20 M130 -100 L-130 20" stroke="#e0342c" strokeWidth="16" strokeLinecap="round" /><Txt x={0} y={90} t="GÜNEŞ PANELİ" s={46} /></g>
          </g>
        )}
        {globe && <Chip txt="İZLANDA: YER ALTI ISISI" at={ln('s7_03') + 0.6} t={t} x={540} y={1400} col="#ffd21f" size={58} />}
        {id === 's7_04' && (
          <g>
            <Txt x={140} y={560} t="İZLANDA" s={56} anchor="start" />
            <rect x="140" y="600" width="6" height="70" fill="#39f0a0" stroke={K} strokeWidth="2" />
            <path d="M170 635 H330" stroke="#39f0a0" strokeWidth="6" strokeDasharray="10 8" /><Txt x={350} y={650} t="birkaç yüz bin" s={44} anchor="start" w={9} />
            <Txt x={140} y={900} t="DÜNYA" s={56} anchor="start" />
            <rect x="140" y="940" width={800 * clamp(p / 1.2)} height="90" rx="10" fill="#3da3ff" stroke={K} strokeWidth="8" />
            <Txt x={540} y={1100} t="8.000.000.000" s={72} c="#9fd8ff" />
            <Chip txt="20.000 KAT FARK" at={ln('s7_04') + d * 0.55} t={t} x={540} y={1330} col="#ff5a4a" size={66} />
          </g>
        )}
        {id === 's7_05' && (
          <g transform="translate(540 820) rotate(-5)">
            <rect x="-420" y="-190" width="840" height="380" rx="30" fill="#fff" stroke={K} strokeWidth="10" />
            <path d="M200 -190 V190" stroke={K} strokeWidth="6" strokeDasharray="14 12" />
            <Txt x={-390} y={-90} t="UÇAK BİLETİ" s={72} c="#e0342c" anchor="start" w={0} />
            <Txt x={-390} y={30} t="→ İZLANDA" s={90} c={K} anchor="start" w={0} />
            <Txt x={-390} y={140} t="FİYAT: ???" s={64} c="#3d7be0" anchor="start" w={0} />
            <g transform="translate(310 0)"><path d="M-50 30 L50 -10 L-50 -50 L-30 -10 Z" fill="#cfd8e0" stroke={K} strokeWidth="6" /></g>
            <g transform="translate(60 40) scale(0.5)"><Stamp p={(p - d * 0.5) / 0.5} txt="SORULMADI" x={0} y={0} /></g>
          </g>
        )}
        {id === 's7_07' && (
          <g>
            <rect x="110" y="380" width="860" height="920" rx="34" fill="#fff" stroke={K} strokeWidth="10" />
            <rect x="110" y="380" width="860" height="110" rx="34" fill="#e0342c" stroke={K} strokeWidth="10" />
            <Txt x={540} y={462} t="SATILIK" s={80} />
            <g transform="translate(540 760)"><path d="M-170 100 V-40 L0 -150 L170 -40 V100 Z" fill="#d9a15a" stroke={K} strokeWidth="9" strokeLinejoin="round" />{[0, 1, 2].map((i) => <circle key={i} cx={-60 + i * 60} cy={-190 - ((frame * 1.3 + i * 40) % 90)} r="22" fill="#cfe9f7" opacity="0.7" />)}{[[-120, -200], [100, -230], [180, -170]].map(([sx, sy], i) => <text key={i} x={sx} y={sy} fontSize="44" fill="#ffd21f" opacity={0.5 + 0.5 * Math.abs(Math.sin(frame / 10 + i))}>★</text>)}</g>
            <Typed x={160} y={1010} lines={['TERMAL KAYNAĞA SIFIR', 'MANZARA: YILDIZLAR', 'FİYAT: KONUŞURUZ']} t={t} at={ln('s7_07') + 0.3} cps={Math.max(14, 60 / d)} size={44} color="#1d1f27" />
          </g>
        )}
        {id === 's7_08' && (
          <g>
            <rect x="-10" y="1450" width="1100" height="500" fill="#d6e6f2" stroke={K} strokeWidth="7" />
            <Dome x={540} y={1450} s={1.45} frame={frame} />
            <Chip txt="YÜZLERCE YIL?" at={ln('s7_08') + d * 0.55} t={t} x={540} y={430} col="#ffd21f" size={80} />
          </g>
        )}
        {id === 's7_09' && (
          <g>
            <rect x="-10" y="1450" width="1100" height="500" fill="#d6e6f2" stroke={K} strokeWidth="7" />
            <Dome x={540} y={1450} s={1.45 - 1.0 * easeOut(p / d)} frame={frame} />
            <Chip txt="BİLDİĞİMİZ DÜNYA: BİTTİ" at={ln('s7_09') + 0.5} t={t} x={540} y={600} col="#ff5a4a" size={58} />
          </g>
        )}
      </Stage>
      {!globe && <Frost k={0.35} />}
      <OutputCard t={t} at={cardAt('s7')} rows={(CARDS as any).s7} />
    </AbsoluteFill>
  );
};
