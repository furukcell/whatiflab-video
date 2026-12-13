import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt, L } from './timing';
import { GROUND } from './scene';
import { Stage } from './Stage';
import { Person, K } from './chars';
import { Bird } from './para';
import { Stamp } from './fx';
import { Chip, OutputCard, clamp, easeOut } from './ui';
import { Sky, Stars, SunO, EarthI, Beam, Digi, Cloud, Tree, Txt, FS } from './gunes';
import { cur, pad2 } from './gutil';
import CARDS from './ciktilar.json';

const simSec = (t: number) => {
  const A: [number, number][] = [[L('s2_01').start, 0], [L('s2_02').start, 60], [L('s2_03').start, 120], [L('s2_05').start, 200], [L('s2_06').start, 240], [L('s2_09').start, 420], [L('s2_10').start, 480], [L('s2_11').end, 500]];
  if (t <= A[0][0]) return 0;
  for (let i = 0; i < A.length - 1; i++) if (t <= A[i + 1][0]) return A[i][1] + (A[i + 1][1] - A[i][1]) * clamp((t - A[i][0]) / (A[i + 1][0] - A[i][0]));
  return 500;
};

export const Scene2: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { id, p, d } = cur('s2', t, s);
  const ln = (k: string) => L(k).start;
  const park = id === 's2_01' || id === 's2_02';
  const tv = ['s2_06', 's2_07', 's2_08'].includes(id);
  const sec = simSec(t);
  const last = id === 's2_11';
  const flash = last ? clamp((p - d * 0.55) / (d * 0.5)) : 0;
  return (
    <AbsoluteFill>
      <Stage frame={frame} zoom={1 + (last ? Math.min(p * 0.02, 0.05) : 0)} cy={1000} shake={last ? 2 + flash * 8 : 0}>
        {park ? (
          <g>
            <Sky id="day2" top="#3f9fe8" low="#cfeaff" />
            <Cloud x={250} y={760} s={1.1} /><Cloud x={840} y={900} s={0.9} />
            <SunO x={850} y={430} r={110} frame={frame} />
            <rect x="-10" y={GROUND} width="1100" height="500" fill="#79b05a" stroke={K} strokeWidth="7" />
            <Tree x={160} y={GROUND} s={1.1} /><Tree x={940} y={GROUND} s={0.9} />
            <Bird x={380} y={560 + Math.sin(frame / 10) * 14} frame={frame} s={1.2} /><Bird x={520} y={500} frame={frame + 5} s={1} />
            <Person x={330} y={1580} s={1.5} frame={frame} act="cheer" shirt="#e0623d" />
            <Person x={560} y={1590} s={1.2} frame={frame} act="cheer" shirt="#3da86b" />
            <Person x={790} y={1580} s={1.6} frame={frame} act="idle" shirt="#3d7be0" hat="straw" />
            {id === 's2_02' && p > d * 0.5 && <g transform="translate(900 1380)"><rect x="-26" y="-80" width="52" height="80" rx="10" fill="#ff9a1f" stroke={K} strokeWidth="6" /><rect x="-14" y="-100" width="28" height="22" rx="5" fill="#fff" stroke={K} strokeWidth="5" /><text y="-30" textAnchor="middle" fontSize="22" fontWeight="900" fill="#fff" fontFamily={FS}>SPF</text></g>}
          </g>
        ) : tv ? (
          <g>
            <rect width="1080" height="1920" fill="#262b42" />
            <rect x="-10" y="1450" width="1100" height="500" fill="#3a2f2a" stroke={K} strokeWidth="7" />
            <rect x="130" y="470" width="820" height="620" rx="46" fill="#1b1b22" stroke={K} strokeWidth="10" />
            <g>
              <rect x="170" y="510" width="740" height="540" rx="22" fill="#4aa8f0" />
              <circle cx="540" cy="720" r="120" fill="#ffd84a" stroke={K} strokeWidth="8" />
              <Txt x={540} y={930} t="YARIN" s={84} /><Txt x={780} y={640} t="22°" s={110} c="#ffd21f" />
            </g>
            <rect x="440" y="1090" width="200" height="60" fill="#1b1b22" /><rect x="360" y="1130" width="360" height="26" rx="12" fill="#1b1b22" stroke={K} strokeWidth="6" />
            <Person x={190} y={1580} s={1.7} frame={frame} act={id === 's2_07' ? 'wave' : 'idle'} shirt="#d94f8a" hair="bob" />
            {id === 's2_08' && <Stamp p={(p - 0.4) / 0.6} txt="YANLIŞ" x={540} y={760} />}
          </g>
        ) : (
          <g>
            <Sky id="sp2" top="#02040b" low="#0a1630" /><Stars frame={frame} op={0.85} />
            {['s2_03', 's2_04', 's2_05'].includes(id) ? (
              <g>
                <SunO x={200} y={540} r={100} frame={frame} on={0.12} />
                <EarthI x={860} y={1060} r={140} frame={frame} id="d" />
                <Beam x1={310} y1={590} x2={740} y2={1000} frame={frame} />
                <Txt x={200} y={740} t="GÜNEŞ (SÖNDÜ)" s={38} anchor="middle" /><Txt x={860} y={1260} t="DÜNYA" s={44} />
                {id === 's2_03' && <Chip txt="HABER HENÜZ YOLDA" at={ln('s2_03') + 0.5} t={t} x={540} y={400} col="#fff1a0" size={50} />}
                {id === 's2_04' && <><Chip txt="300.000 KM/SN" at={ln('s2_04') + 0.4} t={t} x={540} y={400} size={62} /><Chip txt="8 DK 20 SN" at={ln('s2_04') + d * 0.55} t={t} x={540} y={1380} col="#ff5a4a" size={62} /></>}
                {id === 's2_05' && <Chip txt="ESKİ IŞIK" at={ln('s2_05') + 0.4} t={t} x={540} y={400} col="#fff1a0" size={70} />}
              </g>
            ) : (
              <g>
                <circle cx="540" cy="940" r={360 + Math.sin(frame / 6) * 10} fill="#ffe27a" opacity={0.18 + 0.12 * Math.sin(frame / 5)} />
                <EarthI x={540} y={940} r={290} frame={frame} id="e" />
                <Beam x1={90} y1={300} x2={440} y2={760} frame={frame} dots={5} />
                <Beam x1={990} y1={300} x2={640} y2={760} frame={frame + 20} dots={5} />
                <Chip txt={id === 's2_09' ? 'DAKİKA 7' : id === 's2_10' ? 'DAKİKA 8' : '8:20'} at={ln(id)} t={t} x={540} y={1360} col={last ? '#ff5a4a' : '#39f0a0'} size={last ? 92 : 70} />
              </g>
            )}
          </g>
        )}
        <Digi x={540} y={200} txt={`T + ${pad2(sec / 60)}:${pad2(sec % 60)}`} size={96} col={last ? '#ff5a4a' : '#39f0a0'} w={660} />
      </Stage>
      {flash > 0 && <AbsoluteFill style={{ background: '#fff', opacity: 0.9 * easeOut(flash) }} />}
      <OutputCard t={t} at={cardAt('s2')} rows={(CARDS as any).s2} y={330} />
    </AbsoluteFill>
  );
};
