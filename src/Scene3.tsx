import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt, L } from './timing';
import { Stage } from './Stage';
import { Person, K, line } from './chars';
import { mixHex } from './fx';
import { Chip, OutputCard, Bubble, clamp, easeOut } from './ui';
import { Sky, Stars, Moon, City, Thermo, TeaGlass, Fridge, SolarPanel, Txt } from './gunes';
import { cur } from './gutil';
import CARDS from './ciktilar.json';

export const Scene3: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { id, p, d } = cur('s3', t, s);
  const ln = (k: string) => L(k).start;
  const dark = id === 's3_01' ? clamp((p - 0.5) / 0.5) : 1;
  const moonOp = id === 's3_01' ? dark : id === 's3_02' ? 1 - clamp(p / (d * 0.8)) : 0;
  const cityView = ['s3_01', 's3_02', 's3_03', 's3_05', 's3_09'].includes(id);
  const temp = id === 's3_07' ? 15 - p * 1.2 : id === 's3_08' ? 13.5 - p * 0.3 : 13 - clamp(p / d) * 3;
  return (
    <AbsoluteFill>
      <Stage frame={frame} cy={1000}>
        <Sky id="sk3" top={mixHex('#3f9fe8', '#050a1a', dark)} low={mixHex('#cfeaff', '#0d1a38', dark)} />
        <Stars frame={frame} op={dark} />
        {cityView && <City dark={dark} />}
        <Moon x={800} y={420} r={100} op={moonOp} />

        {id === 's3_01' && (() => {
          const k = clamp((p - 0.25) / 0.25);
          return (
            <g>
              <rect x="380" y="640" width="320" height="400" rx="30" fill="#2a2f45" stroke={K} strokeWidth="10" />
              <text x="540" y="720" textAnchor="middle" fontSize="54" fontWeight="900" fill="#ffd21f" fontFamily="Inter,'DejaVu Sans',sans-serif">GÜNEŞ</text>
              <rect x="520" y="760" width="40" height="190" rx="14" fill="#10131f" stroke={K} strokeWidth="6" />
              <g transform={`translate(540 ${855 + (k - 0.5) * 120}) rotate(${(0.5 - k) * 0})`}><rect x="-14" y="-110" width="28" height="220" rx="14" fill="#d9dde2" stroke={K} strokeWidth="6" transform={`rotate(${(1 - k) * 0 + (k - 0.5) * 0})`} /><circle cy={-110 + k * 220} r="34" fill="#e0342c" stroke={K} strokeWidth="7" /></g>
              <text x="540" y="1010" textAnchor="middle" fontSize="40" fontWeight="900" fill={k > 0.5 ? '#ff5a4a' : '#39f0a0'} fontFamily="Inter,'DejaVu Sans',sans-serif">{k > 0.5 ? 'KAPALI' : 'AÇIK'}</text>
            </g>
          );
        })()}
        {id === 's3_02' && <Chip txt="AY = ÖDÜNÇ IŞIK" at={ln('s3_02') + d * 0.35} t={t} x={540} y={760} col="#cfe0ff" size={64} />}
        {id === 's3_03' && (
          <g>
            <Person x={300} y={1580} s={1.5} frame={frame} act="think" shirt="#3d7be0" hair />
            <Person x={760} y={1590} s={1.3} frame={frame} act="idle" shirt="#e0623d" hat="scarf" />
            <Chip txt="SADECE YILDIZLAR" at={ln('s3_03') + 0.4} t={t} x={540} y={640} col="#fff" size={64} />
          </g>
        )}
        {id === 's3_05' && (
          <g>
            <Person x={540} y={1580} s={1.9} frame={frame} act="think" shirt="#3da86b" hair mustache />
            <Bubble x={540} y={720} lines={['Bulut var', 'herhalde']} p={p} fs={72} w={640} />
            <Chip txt="BULUT YOK" at={ln('s3_05') + d * 0.62} t={t} x={540} y={1030} col="#ff5a4a" size={70} />
          </g>
        )}
        {id === 's3_06' && (
          <g>
            <SolarPanel x={540} y={1100} s={2.0} live={false} frame={frame} />
            <Chip txt="PAHALI CAM" at={ln('s3_06') + d * 0.55} t={t} x={540} y={1400} col="#ffd21f" size={72} />
          </g>
        )}
        {(id === 's3_07' || id === 's3_08') && (
          <g>
            <rect width="1080" height="1920" fill="#0b1226" opacity="0.6" />
            {id === 's3_07' && <Thermo x={540} y={340} temp={temp} s={1.05} />}
            {id === 's3_07' && <Chip txt="HEMEN ÇÖKMÜYOR" at={ln('s3_07') + 0.2} t={t} x={540} y={250} col="#39f0a0" size={60} />}
            {id === 's3_08' && (
              <g>
                <Fridge x={400} y={1400} s={1.45} open={easeOut(p / 0.8)}><TeaGlass x={0} y={-262} s={0.95} frame={frame} steam={1 - clamp((p - d * 0.4) / (d * 0.5)) * 0.4} /></Fridge>
                <Thermo x={850} y={420} temp={temp} s={0.72} lo={-20} hi={20} />
                <Chip txt="ÖNCE YAVAŞ YAVAŞ" at={ln('s3_08') + d * 0.55} t={t} x={540} y={250} col="#39f0a0" size={58} />
              </g>
            )}
          </g>
        )}
        {id === 's3_09' && (
          <g>
            <Thermo x={160} y={330} temp={temp} s={0.62} lo={-20} hi={20} />
            <Chip txt="İLK GÜN = BİR UZUN GECE" at={ln('s3_09') + 0.3} t={t} x={560} y={560} col="#cfe0ff" size={56} />
          </g>
        )}
      </Stage>
      <OutputCard t={t} at={cardAt('s3')} rows={(CARDS as any).s3} />
    </AbsoluteFill>
  );
};
