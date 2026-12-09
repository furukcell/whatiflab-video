import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L } from './timing';
import { Egypt } from './sets';
import { Cat, Goose, Person } from './chars';
import { BigText, Chip, clamp, easeOut } from './ui';

const K = '#0a0a0a';
const Plinth = ({ x }: { x: number }) => <path d={`M${x - 150} 1640 L${x - 115} 1470 H${x + 115} L${x + 150} 1640 Z`} fill="#b98a3e" stroke={K} strokeWidth="9" strokeLinejoin="round" />;
// fade: 0 = heykel duruyor, 1 = tamamen silindi
const Statue = ({ x, frame, fade = 0 }: { x: number; frame: number; fade?: number }) => (
  <g>
    <Plinth x={x} />
    <g opacity={1 - fade} transform={`translate(0 ${-fade * 120})`}><Cat x={x} y={1470} s={1.2} frame={frame * 0} color="#3a3f4a" /></g>
    {fade > 0 && fade < 1 && Array.from({ length: 16 }, (_, i) => <circle key={i} cx={x - 120 + ((i * 53) % 240)} cy={1420 - ((i * 71) % 260) - fade * 250} r={14 * (1 - fade)} fill="#ffe6a6" />)}
  </g>
);
const Wall = ({ children }: { children: React.ReactNode }) => (
  <g>
    <rect width="1080" height="1920" fill="#d9ae62" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M0 ${i * 220} H1080 M${(i % 2) * 180 + 270} ${i * 220} v220 M${(i % 2) * 180 + 760} ${i * 220} v220`} stroke="#b98a3e" strokeWidth="8" />)}
    {children}
  </g>
);

export const Scene3: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const at = (n: number) => L(`s3_${String(n).padStart(2, '0')}`).start - 0.1;
  let n = 1;
  for (let i = 2; i <= 12; i++) if (t >= at(i)) n = i;
  const p = Math.max(0, t - (n === 1 ? s : at(n)));
  const zoom = 1 + Math.min(p * 0.025, 0.12);
  const crowd = [0, 1, 2].map((i) => <Person key={i} x={((i * 360 + frame * 3) % 1350) - 130} y={1780} s={0.95} frame={frame + i * 9} act="walk" hat="egypt" shirt="#f4ecd8" />);
  const query = 'Antik Mısır kedileri neden sevmiyordu?';
  const typed = query.slice(0, Math.floor(p * 18));

  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '50% 65%' }}>
        {n !== 7 && n !== 10 && n !== 12 && <Egypt frame={frame + (n === 1 ? p * 200 : 0)} />}
        {n === 1 && (<g transform="translate(540 760)"><circle r="230" fill="#fff" stroke={K} strokeWidth="16" /><path d="M0 0 V-180" stroke={K} strokeWidth="18" strokeLinecap="round" transform={`rotate(${p * 720})`} /><path d="M0 0 V-110" stroke="#e0342c" strokeWidth="24" strokeLinecap="round" transform={`rotate(${p * 90})`} /></g>)}
        {n === 2 && crowd}
        {n === 3 && (<g><Statue x={540} frame={frame} />{[0, 1].map((i) => <Person key={i} x={180 + i * 720} y={1720} s={1.1} frame={frame + i * 20} act="sow" hat="egypt" shirt="#f4ecd8" flip={i === 1} />)}</g>)}
        {n === 4 && (<g><Statue x={540} frame={frame} /><text x="540" y={850 + Math.sin(frame / 6) * 25} textAnchor="middle" fontSize="360" fontWeight="900" fill="#fff" stroke={K} strokeWidth="14">?</text></g>)}
        {n === 5 && [200, 540, 880].map((x, i) => <Statue key={x} x={x} frame={frame} fade={clamp((p - i * 0.25) / 0.8)} />)}
        {n === 6 && (<g><path d="M-10 1500 Q300 1280 620 1500 Z" fill="#cfa85c" stroke={K} strokeWidth="8" /><Cat x={300} y={1390} s={1.1} frame={frame} color="#a89068" glow /><Cat x={((p * 230) % 1400) - 150} y={1720} s={1.5} frame={frame} pose={p % 3 > 2 ? 'jump' : 'walk'} color="#a89068" /></g>)}
        {n === 7 && (
          <Wall>
            {[0, 1, 2].map((i) => (<g key={i} opacity={1 - clamp((p - 1 - i) / 0.8)}><Cat x={220 + i * 320} y={1100} s={1} frame={0} color="#3a3f4a" /></g>))}
            {[0, 1, 2].map((i) => <text key={i} x={220 + i * 320} y="1060" textAnchor="middle" fontSize="200" fontWeight="900" fill="#6b4a1e" opacity={clamp((p - 1.6 - i) / 0.5)}>?</text>)}
          </Wall>
        )}
        {n === 8 && ['🐕', '🐍', '🐊', '🦅'].map((a, i) => (<g key={a} transform={`translate(${300 + (i % 2) * 480} ${820 + Math.floor(i / 2) * 480}) scale(${easeOut((p - i * 0.4) / 0.3)})`}><circle r="190" fill="#fff6da" stroke="#b98a3e" strokeWidth="18" /><text textAnchor="middle" y="75" fontSize="220">{a}</text></g>))}
        {n === 9 && (<g><Plinth x={540} /><g transform={`translate(540 ${1470 - 200 * (1 - easeOut(p / 0.8))})`} opacity={clamp(p)}><Goose x={0} y={0} s={1.6} frame={frame} holy /></g></g>)}
        {n === 10 && (
          <Wall>
            {Array.from({ length: 9 }, (_, i) => p > i * 0.18 && <Goose key={i} x={200 + (i % 3) * 320} y={720 + Math.floor(i / 3) * 420} s={0.9} frame={frame + i * 8} holy={i === 4} />)}
          </Wall>
        )}
        {n === 11 && (<g>{crowd}<Goose x={540} y={1600} s={1.8} frame={frame} holy />{[0, 1, 2, 3].map((i) => { const k = (p * 0.6 + i * 0.25) % 1; return <text key={i} x={150 + i * 260} y={1300 - k * 700} fontSize="110" opacity={1 - k} textAnchor="middle">👍</text>; })}</g>)}
        {n === 12 && (
          <g>
            <rect width="1080" height="1920" fill="#f4f4f7" />
            <rect x="60" y="720" width="960" height="140" rx="70" fill="#fff" stroke={K} strokeWidth="9" />
            <text x="105" y="805" fontSize="44" fontWeight="700" fill={K}>{typed}{frame % 20 < 10 ? '|' : ''}</text>
            {[0, 1, 2].map((i) => p > 2.3 + i * 0.2 && <rect key={i} x="80" y={950 + i * 150} width={880 - i * 130} height="80" rx="20" fill="#d4d4de" />)}
          </g>
        )}
      </svg>
      <BigText t={t} start={at(2)} end={at(3)} y={440} lines={[[{ t: 'ANTİK ' }, { t: 'MISIR!', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(5) + 0.2} end={at(6)} y={480} lines={[[{ t: 'EVCİL KEDİ ' }, { t: 'YOK', c: '#ffd21f' }]]} />
      {n === 6 && <Chip txt="YABANİ AVCI" at={at(6) + 1} t={t} x={540} y={420} size={58} />}
      <BigText t={t} start={at(9) + 0.2} end={at(10)} y={520} lines={[[{ t: 'DÜŞÜNSENİZE…', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(10) + 2} end={at(11)} y={1330} lines={[[{ t: 'KUTSAL ' }, { t: 'KAZ', c: '#ffd21f' }]]} />
    </AbsoluteFill>
  );
};
