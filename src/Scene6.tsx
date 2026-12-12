import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt } from './timing';
import { beats, lerp } from './scene';
import { Stage } from './Stage';
import { Person } from './chars';
import { Hen, Emote, Burst, Confetti } from './para';
import { Office } from './sets';
import { BigText, Chip, OutputCard, clamp, easeOut } from './ui';
import { MarketSet, Bucket, Drumstick, Petition, Cross, Tag, Bubble2, SChip } from './tavuk';
import CARDS from './ciktilar.json';

const K = '#0a0a0a';
const Steak: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-100 10 Q-120 -60 -40 -80 Q60 -100 100 -30 Q120 40 40 60 Q-50 80 -100 10 Z" fill="#c8342f" stroke={K} strokeWidth="8" strokeLinejoin="round" /><circle cx="30" cy="-10" r="22" fill="#f4ecd8" stroke={K} strokeWidth="6" /><path d="M-60 -20 q30 -30 70 -20" stroke="#e8786a" strokeWidth="9" fill="none" strokeLinecap="round" /></g>;
const Tray: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x="-120" y="-30" width="240" height="50" rx="14" fill="#9aa6b2" stroke={K} strokeWidth="8" />{[-60, 20, 80].map((c, i) => <circle key={i} cx={c} cy="-46" r={i === 1 ? 34 : 24} fill={['#f0c060', '#fff', '#7bd05a'][i]} stroke={K} strokeWidth="6" />)}</g>;
const Mother: React.FC<{ x: number; y: number; frame: number; act?: any; flip?: boolean }> = ({ x, y, frame, act = 'idle', flip }) => <Person x={x} y={y} s={1.7} frame={frame} act={act} shirt="#d85a8a" hat="scarf" flip={flip} />;
const Kid: React.FC<{ x: number; y: number; frame: number; act?: any; flip?: boolean }> = ({ x, y, frame, act = 'idle', flip }) => <Person x={x} y={y} s={1.05} frame={frame} act={act} shirt="#3d7be0" flip={flip} />;

export const Scene6: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { n, p, at, dur } = beats('s6', t, s);
  const zoom = 1.06 + Math.min(p * 0.008, 0.04);
  const priceK = clamp((p - 1.2) / 2.4);
  return (
    <AbsoluteFill>
      <Stage frame={frame} zoom={zoom} cy={1300}>
        {n >= 8 ? <Office frame={frame} clock={false} /> : <MarketSet frame={frame} />}

        {/* 1: en ucuz protein */}
        {n === 1 && (
          <g>
            <Hen x={540} y={1420} s={2.3} frame={frame} pose="idle" />
            <g transform={`translate(800 880) rotate(${-8 + Math.sin(frame / 12) * 4})`}><path d="M-120 -60 H90 L130 0 L90 60 H-120 Z" fill="#ffd21f" stroke={K} strokeWidth="9" strokeLinejoin="round" /><text x="-10" y="18" textAnchor="middle" fontSize="60" fontWeight="900" fill={K} fontFamily="Inter,'DejaVu Sans',sans-serif">UCUZ!</text></g>
            <SChip txt="EN UCUZ PROTEİNLERDEN" at={at(1) + 0.5} t={t} x={540} y={640} size={48} col="#ffd21f" />
          </g>
        )}

        {/* 2: fast food, yemekhane, dışarıda yiyelim */}
        {n === 2 && (
          <g>
            <g opacity={0.35}><Hen x={540} y={1500} s={3.2} frame={frame} pose="idle" /></g>
            {[
              { x: 200, k: 0.9, d: <Bucket x={0} y={90} s={1.1} />, l: 'FAST FOOD' },
              { x: 540, k: 2.1, d: <Tray x={0} y={30} s={1.15} />, l: 'YEMEKHANE' },
              { x: 880, k: 3.4, d: <g><circle r="90" fill="#fff" stroke={K} strokeWidth="9" /><path d="M-40 -20 L0 -60 L40 -20 V50 H-40 Z" fill="#c99a66" stroke={K} strokeWidth="7" strokeLinejoin="round" /></g>, l: 'DIŞARIDA' },
            ].map((it, i) => { const a = easeOut((p - it.k) / 0.35); return a > 0 ? <g key={i} transform={`translate(${it.x} 960) scale(${0.5 + 0.5 * a})`} opacity={a}><circle r="150" fill="#fff" opacity="0.92" stroke={K} strokeWidth="10" /><g transform="translate(0 -10)">{it.d}</g><Tag x={0} y={230} txt={it.l} s={40} /></g> : null; })}
            {p > 5 && <Tag x={540} y={560} txt="HEPSİNİN ARKASINDA O VAR" s={50} c="#ffd21f" />}
          </g>
        )}

        {/* 3: market, çocuk soruyor */}
        {n === 3 && (
          <g>
            <Mother x={280} y={1580} frame={frame} />
            <Kid x={560} y={1590} frame={frame} />
            <Bubble2 x={540} y={880} txt="ANNE, AKŞAM NE YİYECEĞİZ?" p={p - 0.4} w={900} fs={42} tail={20} />
            <SChip txt="SİMÜLASYON: MARKET" at={at(3) + 0.1} t={t} x={540} y={640} size={44} col="#39f0a0" />
          </g>
        )}

        {/* 4: dana */}
        {n === 4 && (
          <g>
            <Mother x={280} y={1580} frame={frame} act="hold" />
            <Kid x={640} y={1590} frame={frame} />
            <Bubble2 x={300} y={860} txt="DANA." p={p - 0.1} w={420} fs={80} tail={-30} />
            <Steak x={820} y={1000} s={1.7} />
          </g>
        )}

        {/* 5: ben tavuk istiyorum */}
        {n === 5 && (
          <g>
            <Mother x={280} y={1580} frame={frame} />
            <Kid x={640} y={1590} frame={frame} act="angry" />
            <Bubble2 x={540} y={880} txt="BEN TAVUK İSTİYORUM!" p={p - 0.1} w={820} fs={48} tail={100} />
            <Drumstick x={880} y={1100} s={1.4} rot={14} />
          </g>
        )}

        {/* 6: tavuk diye bir şey yok */}
        {n === 6 && (
          <g>
            <Mother x={280} y={1580} frame={frame} act="shrug" />
            <Kid x={640} y={1590} frame={frame} />
            <Bubble2 x={540} y={820} txt="TAVUK DİYE BİR ŞEY YOK OĞLUM" p={p - 0.1} w={900} fs={36} tail={-260} />
            <Drumstick x={860} y={1160} s={1.4} rot={14} />
            <Cross x={860} y={1060} r={110} p={clamp((p - 1.4) / 0.4)} />
          </g>
        )}

        {/* 7: dana neden pahalı */}
        {n === 7 && (
          <g>
            <Mother x={280} y={1580} frame={frame} act="shrug" />
            <Kid x={640} y={1590} frame={frame} />
            <Bubble2 x={540} y={850} txt="DANA NEDEN BU KADAR PAHALI?" p={p - 0.1} w={900} fs={38} tail={100} />
            <g transform="translate(850 1280)"><Steak x={0} y={0} s={1.1} /><path d="M-70 -110 V-10" stroke="none" /></g>
            <Tag x={850} y={1130} txt={`${Math.round(100 + 200 * priceK)} ₺`} s={74} c="#ff5a4a" />
            <Emote x={280} y={1100} t0={at(7) + 3.0} t={t} kind="…" s={1.3} dur={3} />
          </g>
        )}

        {/* 8: öğrenciler dilekçe */}
        {n === 8 && (
          <g>
            {[0, 1, 2].map((i) => <Person key={i} x={220 + i * 320} y={1600} s={1.5} frame={frame + i * 5} act="cheer" shirt={['#3d7be0', '#d85a8a', '#3da86b'][i]} hair={i === 1} />)}
            <Petition x={540} y={1020} s={1.5} rot={Math.sin(frame / 10) * 3} />
            <Bubble2 x={540} y={600} txt="BİZE TAVUK VERİN, YOKSA NOTLARI VERMEYİZ" p={p - 0.4} w={900} fs={30} tail={0} />
            <Confetti t={t} t0={at(8) + 3.0} n={20} />
          </g>
        )}

        {/* 9: okuyacak kimse yok */}
        {n === 9 && (
          <g>
            <Petition x={540} y={1180} s={1.3} rot={-4} />
            <Emote x={760} y={900} t0={at(9) + 0.6} t={t} kind="…" s={1.5} dur={4} />
            <Tag x={540} y={640} txt="OKUYACAK KİMSE YOK" s={72} c="#ffd21f" />
          </g>
        )}
      </Stage>
      {n === 7 && p > 3.2 && <BigText t={t} start={at(7) + 3.2} y={330} lines={[[{ t: 'LÜKS', c: '#ffd21f' }, { t: ' PROTEİN' }]]} />}
      <OutputCard t={t} at={cardAt('s6')} rows={(CARDS as any).s6} />
    </AbsoluteFill>
  );
};
