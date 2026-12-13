import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt, L } from './timing';
import { Stage } from './Stage';
import { Person, K } from './chars';
import { Stamp } from './fx';
import { Chip, OutputCard, Bubble, clamp } from './ui';
import { Sky, Stars, Snow, Frost, EarthI, Fridge, Worms, Vent, SunO, Txt, FS } from './gunes';
import { cur } from './gutil';
import CARDS from './ciktilar.json';

export const Scene6: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { id, p, d } = cur('s6', t, s);
  const ln = (k: string) => L(k).start;
  const sea = ['s6_06', 's6_07', 's6_08', 's6_09'].includes(id);
  const deg = Math.round(18 + 55 * clamp(p / d));
  return (
    <AbsoluteFill>
      <Stage frame={frame} cy={1000}>
        {sea ? <Sky id="sea6" top="#021a33" low="#010a14" /> : <><Sky id="sk6" top="#0b1a33" low="#22406e" /><Stars frame={frame} op={0.6} /></>}
        {!sea && id !== 's6_04' && id !== 's6_10' && <Snow frame={frame} n={50} />}

        {id === 's6_01' && (
          <g>
            <EarthI x={540} y={900} r={330} frame={frame} ice={clamp(p / d)} id="f" />
            <Chip txt="1 YIL SONRA" at={ln('s6_01')} t={t} x={540} y={420} col="#9fd8ff" size={80} />
          </g>
        )}
        {id === 's6_02' && (
          <g>
            <Txt x={540} y={560} t="ORTALAMA" s={70} c="#9fd8ff" />
            <text x="540" y="940" textAnchor="middle" fontSize="300" fontWeight="900" fill="#fff" stroke={K} strokeWidth="22" paintOrder="stroke fill" fontFamily={FS}>{`−${deg}°`}</text>
            <Txt x={540} y={1120} t="CELSIUS" s={70} c="#9fd8ff" />
          </g>
        )}
        {id === 's6_03' && (
          <g>
            <Fridge x={270} y={1330} s={1.05} open={1} />
            <Txt x={270} y={1010} t="DONDURUCU" s={44} /><Txt x={270} y={1380} t="−18°" s={100} c="#9fd8ff" />
            {p > d * 0.45 && <g><EarthI x={800} y={1000} r={150} frame={frame} ice={1} id="g" /><Txt x={800} y={1250} t="DÜNYA" s={44} /><Txt x={800} y={1380} t="−73°" s={110} c="#ff5a4a" /></g>}
            <Txt x={540} y={640} t="VS" s={110} c="#ffd21f" w={16} />
          </g>
        )}
        {id === 's6_04' && (
          <g>
            <rect x="0" y="640" width="1080" height="150" fill="#e3f4ff" stroke={K} strokeWidth="8" />
            {[120, 380, 700, 930].map((x, i) => <path key={i} d={`M${x} 640 l${20 - i * 8} 70 l${-24} 80`} fill="none" stroke="#7fb8dc" strokeWidth="6" />)}
            <rect x="0" y="790" width="1080" height="560" fill="#0d4a8a" stroke={K} strokeWidth="8" />
            {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={(i * 83) % 1080} cy={850 + ((frame * 1.2 + i * 70) % 460)} r="8" fill="#fff" opacity="0.25" />)}
            <rect x="0" y="1350" width="1080" height="600" fill="#3a2f2a" stroke={K} strokeWidth="8" />
            <Chip txt="BUZ = BATTANİYE" at={ln('s6_04') + d * 0.4} t={t} x={540} y={520} col="#9fd8ff" size={66} />
            <Txt x={540} y={1100} t="SIVI SU" s={80} c="#9fd8ff" />
          </g>
        )}
        {sea && (
          <g>
            <rect x="0" y="1450" width="1080" height="500" fill="#2a2420" stroke={K} strokeWidth="7" />
            <Vent x={250} y={1450} s={1.2} frame={frame} />
            <Worms x={740} y={1450} s={1.45} frame={frame} />
            {id === 's6_06' && <Chip txt="DEV TÜP KURTLAR" at={ln('s6_06') + d * 0.5} t={t} x={540} y={330} col="#39f0a0" size={68} />}
            {id === 's6_07' && <><g transform="translate(180 420)"><SunO x={0} y={0} r={60} frame={frame} on={1} /><path d="M-90 -90 L90 90 M90 -90 L-90 90" stroke="#e0342c" strokeWidth="18" strokeLinecap="round" /></g><Chip txt="ENERJİ: YERİN DERİNLİĞİ" at={ln('s6_07') + d * 0.45} t={t} x={600} y={330} col="#ffd21f" size={50} /></>}
            {id === 's6_08' && <Bubble x={720} y={690} lines={['Güneş mi?', 'Hangi Güneş?']} p={p} fs={66} w={680} />}
            {id === 's6_09' && (
              <g>
                <rect width="1080" height="1920" fill="#021a33" opacity="0.55" />
                <Person x={260} y={1580} s={1.7} frame={frame} act="idle" shirt="#6fb3ff" hair />
                <Stamp p={(p - 0.3) / 0.6} txt="SEN DEĞİLSİN" x={540} y={620} rot={-8} />
              </g>
            )}
          </g>
        )}
        {id === 's6_10' && (
          <g>
            <rect x="0" y="560" width="1080" height="130" fill="#e3f4ff" stroke={K} strokeWidth="8" />
            {['#6b4f35', '#5a4129', '#4a3320', '#3a281a'].map((c, i) => <rect key={i} x="0" y={690 + i * 175} width="1080" height="175" fill={c} stroke={K} strokeWidth="6" />)}
            {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={60 + (i * 197) % 960} cy={760 + ((i * 331) % 620)} r="9" fill="#39f0a0" opacity={0.5 + 0.5 * Math.abs(Math.sin(frame / 14 + i))} />)}
            {[1, 2, 3].map((k) => <Txt key={k} x={90} y={690 + k * 200} t={`${k} KM`} s={40} anchor="start" />)}
            <Chip txt="YERİN KİLOMETRELERCE ALTI" at={ln('s6_10') + 0.4} t={t} x={540} y={430} col="#39f0a0" size={52} />
          </g>
        )}
      </Stage>
      {!sea && <Frost k={0.5} />}
      <OutputCard t={t} at={cardAt('s6')} rows={(CARDS as any).s6} />
    </AbsoluteFill>
  );
};
