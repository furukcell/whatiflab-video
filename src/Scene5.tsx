import React from 'react';
import { AbsoluteFill } from 'remotion';
import { geoInterpolate } from 'd3-geo';
import { L, W } from './timing';
import { MapLayer } from './MapLayer';
import { camAt } from './cam';
import { EconCard, Balance } from './art4';
import { BigText, Chip, ease, easeOut, clamp, FONT } from './ui';

const PORTS: any = { rot: [4.4, 51.9], sha: [121.5, 31.2], sing: [103.8, 1.3], san: [-46.3, -23.9], nol: [-90, 29.9], alex: [29.9, 31.2], mum: [72.8, 18.9], dur: [31, -29.9], van: [-123, 49.3], ist: [29, 41] };
const ROUTES: [string, string][] = [['rot', 'sha'], ['san', 'rot'], ['nol', 'alex'], ['mum', 'dur'], ['sing', 'sha'], ['van', 'sha'], ['ist', 'mum']];
export const Scene5: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s, e }) => {
  const l1 = L('s5_01'), l2 = L('s5_02'), l3 = L('s5_03'), l4 = L('s5_04'), l5 = L('s5_05'), l6 = L('s5_06');
  const cam = camAt(t, [{ t: s, lon: 30, lat: 25, z: 0.3 }, { t: e, lon: 40, lat: 22, z: 0.36 }]);
  const dim = ease((t - l2.start + 0.3) / 0.5) * (1 - ease((t - (l3.end + 0.1)) / 0.5)) * 0.6 + ease((t - l5.start) / 0.5) * 0.35;
  const nodes: [string, string, number, number][] = [['TARIM', 'tarım', 540, 520], ['GIDA SANAYİSİ', 'gıda', 230, 660], ['HAYVANCILIK', 'hayvancılık', 850, 660], ['ULUSLARARASI TİCARET', 'uluslararası', 300, 960], ['LOJİSTİK', 'lojistik', 800, 960]];
  const tWheat = W('s5_02', 'buğday'), tX = W('s5_03', 'kalksaydı'), tOther = W('s5_03', 'başka');
  const chainOn = t > l2.start - 0.2 && t < l3.end + 0.4;
  const cross = ease((t - tX) / 0.4), other = ease((t - tOther) / 0.5);
  const econShow = t >= W('s5_04', 'fabrikaları') ? (t >= W('s5_04', 'yemi') ? 3 : t >= W('s5_04', 'üreticileri') ? 2 : 1) : 0;
  const econA = easeOut((t - l4.start) / 0.6), econOut = ease((t - (l4.end + 0.1)) / 0.5);
  const bars: [string, string, number, string][] = [['MISIR', 'mısır', 0.62, '#f7c93a'], ['PİRİNÇ', 'pirinç', 0.8, '#fffdf6'], ['PATATES', 'patates', 0.5, '#e0a95a']];
  const tilt = (t < l6.start ? -16 : -16 * Math.exp(-(t - l6.start) * 1.2) * Math.cos((t - l6.start) * 4.5));
  return (
    <AbsoluteFill>
      <MapLayer cam={cam} cy={820} glow={0} frame={frame}>
        {(v) => (
          <g>
            {ROUTES.map(([a, b], i) => { const it = geoInterpolate(PORTS[a], PORTS[b]); const pts = Array.from({ length: 40 }, (_, k) => { const [lo, la] = it(k / 39); const [x, y] = v.toScreen(lo, la); return [x, y - Math.sin((k / 39) * Math.PI) * 26] as [number, number]; });
              const f = ((t * 0.09 + i * 0.17) % 1) * 38, k0 = Math.floor(f), sh = pts[Math.min(39, k0)];
              return <g key={i} opacity={ease((t - l1.start - i * 0.25) / 0.6)}><path d={'M' + pts.map((q) => q.join(' ')).join(' L')} stroke="rgba(255,255,255,0.55)" strokeWidth="3" strokeDasharray="3 10" strokeLinecap="round" fill="none" /><g transform={`translate(${sh[0]} ${sh[1]})`}><path d="M-16 0 L16 0 L10 10 L-10 10Z" fill="#fff" stroke="#0a0a0a" strokeWidth="3" /><rect x="-8" y="-9" width="16" height="9" fill="#ffd21f" stroke="#0a0a0a" strokeWidth="3" /></g></g>; })}
            {Object.values(PORTS).map((p: any, i) => { const [x, y] = v.toScreen(p[0], p[1]); return <circle key={i} cx={x} cy={y} r={8 + 3 * Math.sin(frame / 8 + i)} fill="#ffd21f" stroke="#fff" strokeWidth="3" opacity={ease((t - l1.start - i * 0.15) / 0.5)} />; })}
          </g>
        )}
      </MapLayer>
      <div style={{ position: 'absolute', inset: 0, background: `rgba(4,8,18,${dim})` }} />
      {chainOn && <svg width="1080" height="1920" style={{ position: 'absolute', left: 0, top: 0, opacity: ease((t - l2.start + 0.2) / 0.4) * (1 - ease((t - (l3.end - 0.1)) / 0.5)) }}>
        {nodes.map(([n, k, x, y], i) => <line key={i} x1="540" y1="800" x2={x} y2={y} stroke={cross > 0.5 ? '#ff6b6b' : '#ffd21f'} strokeWidth="6" strokeDasharray={cross > 0.5 ? '10 12' : '0'} opacity={clamp((t - W('s5_02', k)) / 0.3)} />)}
        <g opacity={1 - cross * 0.85}><circle cx="540" cy="800" r="92" fill="#ffd21f" stroke="#0a0a0a" strokeWidth="8" opacity={clamp((t - tWheat) / 0.3)} /><g transform="translate(540 820) scale(0.33)" opacity={clamp((t - tWheat) / 0.3)}><path d="M0 100 C4 40 -4 -20 0 -80" stroke="#7a5a10" strokeWidth="12" fill="none" />{[0, 1, 2, 3].map((i) => [<ellipse key={'a' + i} cx="-22" cy={-70 + i * 28} rx="13" ry="26" fill="#f1c24a" stroke="#7a5a10" strokeWidth="4" transform={`rotate(-24 -22 ${-70 + i * 28})`} />, <ellipse key={'b' + i} cx="22" cy={-70 + i * 28} rx="13" ry="26" fill="#f1c24a" stroke="#7a5a10" strokeWidth="4" transform={`rotate(24 22 ${-70 + i * 28})`} />])}</g></g>
        {cross > 0 && <path d={`M${460} ${720} L${460 + 160 * cross} ${720 + 160 * cross} M${620} ${720} L${620 - 160 * cross} ${720 + 160 * cross}`} stroke="#ff4d4d" strokeWidth="18" strokeLinecap="round" />}
        {other > 0 && <g opacity={other}><circle cx="540" cy="800" r="92" fill="#7be3b0" stroke="#0a0a0a" strokeWidth="8" /><text x="540" y="842" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="110" fill="#0a0a0a">?</text></g>}
      </svg>}
      {chainOn && nodes.map(([n, k, x, y], i) => <Chip key={i} txt={n} at={W('s5_02', k)} t={t} x={x} y={y} col={['#ffd21f', '#9fd8ff', '#7be3b0', '#ff8f6b', '#fff'][i]} size={34} />)}
      {t >= l4.start && t < l4.end + 0.7 && <div style={{ position: 'absolute', left: 40, top: 1950 - 940 * econA + 1000 * econOut, filter: 'drop-shadow(0 18px 30px rgba(0,0,0,0.55))' }}><EconCard frame={frame} show={econShow} /></div>}
      {t >= l4.start && t < l4.end + 0.4 && <><Chip txt="UN FABRİKASI" at={W('s5_04', 'fabrikaları')} t={t} x={220} y={470} col="#ffd21f" size={32} /><Chip txt="FIRIN" at={W('s5_04', 'üreticileri')} t={t} x={560} y={470} col="#ff8f6b" size={32} /><Chip txt="HAYVAN YEMİ" at={W('s5_04', 'yemi')} t={t} x={850} y={470} col="#7be3b0" size={32} /></>}
      {t >= l5.start && t < l5.end + 0.5 && <svg width="1080" height="1920" style={{ position: 'absolute', left: 0, top: 0, opacity: 1 - ease((t - l5.end) / 0.4) }}>
        <rect x="70" y="480" width="940" height="650" rx="40" fill="rgba(8,12,24,0.8)" stroke="rgba(255,255,255,0.45)" strokeWidth="4" />
        <text x="540" y="545" textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize="32" fill="#fff">KÜRESEL TİCARETTEKİ AĞIRLIK ↑ (VARSAYIM)</text>
        {bars.map(([n, k, h, c], i) => { const g = ease((t - W('s5_05', k)) / 0.8); return <g key={i} transform={`translate(${190 + i * 300} 1060)`}><rect x="-70" y={-h * 420 * g} width="140" height={h * 420 * g} rx="14" fill={c} stroke="#0a0a0a" strokeWidth="6" /><text y="52" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="34" fill="#fff">{n}</text></g>; })}
      </svg>}
      {t >= l6.start - 0.2 && <svg width="1080" height="1920" style={{ position: 'absolute', left: 0, top: 0, opacity: ease((t - l6.start + 0.2) / 0.5) }}><g transform="translate(0 -150)"><Balance tilt={tilt} /></g></svg>}
      <BigText t={t} start={l1.start + 0.3} end={l2.start - 0.2} y={330} lines={[[{ t: 'EKONOMİ ' }, { t: 'DEĞİŞİR', c: '#ffd21f' }]]} base={120} />
      <BigText t={t} start={tX} end={l3.end} y={330} lines={[[{ t: 'BAŞKA ÜRÜNLERE' }], [{ t: 'YÖNELİRDİ', c: '#ffd21f' }]]} base={110} />
      <BigText t={t} start={l6.start + 0.6} y={330} lines={[[{ t: 'DENGELER' }], [{ t: 'YENİDEN ', c: '#fff' }, { t: 'KURULUR', c: '#ffd21f' }]]} base={120} />
    </AbsoluteFill>
  );
};
