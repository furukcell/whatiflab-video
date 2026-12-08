import React from 'react';
import { AbsoluteFill } from 'remotion';
import { geoInterpolate } from 'd3-geo';
import { L, W } from './timing';
import { MapLayer, Pin, Route } from './MapLayer';
import { camAt } from './cam';
import { ArmyCard, TabletCard } from './art3';
import { PLACES } from './geo';
import { BigText, ease, easeOut, clamp, FONT } from './ui';

const P = PLACES as any;
const CITY = { roma: P.roma, atina: P.atina, giza: P.giza, babil: { lon: 44.42, lat: 32.54, name: 'BABİL' }, persep: { lon: 52.89, lat: 29.93, name: 'PERSEPOLİS' }, ist: P.istanbul } as any;
const arc = (a: any, b: any, v: any, bulge = 40) => { const it = geoInterpolate([a.lon, a.lat], [b.lon, b.lat]); return Array.from({ length: 36 }, (_, i) => { const s = i / 35; const [lo, la] = it(s); const [x, y] = v.toScreen(lo, la); return [x, y - Math.sin(s * Math.PI) * bulge] as [number, number]; }); };
const Chip: React.FC<{ txt: string; at: number; t: number; x: number; y: number; col?: string }> = ({ txt, at, t, x, y, col = '#ffd21f' }) => {
  const a = easeOut((t - at) / 0.3); if (a <= 0) return null;
  return <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${0.6 + 0.4 * a})`, opacity: a, fontFamily: FONT, fontWeight: 900, fontSize: 38, color: '#111', background: col, borderRadius: 40, padding: '8px 24px', border: '5px solid #0a0a0a', boxShadow: '0 8px 20px rgba(0,0,0,0.5)', whiteSpace: 'nowrap' }}>{txt}</div>;
};
export const Scene4: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s, e }) => {
  const l1 = L('s4_01'), l2 = L('s4_02'), l3 = L('s4_03'), l4 = L('s4_04'), l5 = L('s4_05'), l6 = L('s4_06'), l7 = L('s4_07');
  const cam = camAt(t, [
    { t: s, lon: 24, lat: 30, z: 0.4 }, { t: l1.start + 1.6, lon: 32, lat: 35, z: 1.35 }, { t: l5.end, lon: 32, lat: 35, z: 1.35 },
    { t: l6.start + 2, lon: 32, lat: 34, z: 1.2 }, { t: l7.start + 2.5, lon: 20, lat: 25, z: 0.3 }, { t: e, lon: 24, lat: 26, z: 0.34 },
  ]);
  const tint = ease((t - l1.start) / 1.2) * (1 - ease((t - l7.start) / 1.5)) * 0.18;
  const cardA = easeOut((t - l2.start) / 0.6), cardB = ease((t - (l3.start - 0.2)) / 0.6), cardOut = ease((t - (l3.end + 0.2)) / 0.5);
  const cy = 1950 - 940 * cardA + 1000 * cardOut;
  const showCard = t >= l2.start && t < l3.end + 0.8;
  const arcsT = t > l4.start;
  const bad = [[CITY.roma, CITY.persep], [CITY.atina, CITY.babil]], good = [[CITY.giza, CITY.atina], [CITY.ist, CITY.babil], [CITY.giza, CITY.babil]];
  const pulse = (k: number) => 1 + 0.35 * Math.sin((t - l6.start) * 2 + k * 1.7);
  const emp = t > l6.start - 0.2 && t < l7.start + 0.5;
  return (
    <AbsoluteFill>
      <MapLayer cam={cam} cy={700} glow={0} frame={frame}>
        {(v) => (
          <g>
            {Object.values(CITY).map((c: any, i) => { const [x, y] = v.toScreen(c.lon, c.lat); return t > l3.end ? <Pin key={i} x={x} y={y} label={t < l6.start ? c.name : undefined} t={t} at={l4.start + i * 0.18} frame={frame} size={22} color="#ffd21f" side={i % 2 ? 'l' : 'r'} /> : null; })}
            {arcsT && t < l5.start && [...bad, ...good].map(([a, b], i) => <g key={i} opacity={ease((t - l4.start - 0.5 - i * 0.2) / 0.6)}><path d={'M' + arc(a, b, v).map((q) => q.join(' ')).join(' L')} stroke="rgba(255,255,255,0.8)" strokeWidth="5" strokeDasharray="4 14" strokeLinecap="round" fill="none" />{(() => { const m = arc(a, b, v)[18]; return <text x={m[0]} y={m[1] + 16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="48" fill="#fff" stroke="#06101c" strokeWidth="9" paintOrder="stroke">?</text>; })()}</g>)}
            {t >= l5.start && t < l6.start + 1 && <g>{bad.map(([a, b], i) => <Route key={'b' + i} pts={arc(a, b, v)} p={ease((t - l5.start - 0.5 - i * 0.2) / 0.9)} color="#ff6b6b" width={6} />)}{good.map(([a, b], i) => <Route key={'g' + i} pts={arc(a, b, v)} p={ease((t - W('s4_05', 'ticaret') - i * 0.2) / 0.9)} color="#7be3b0" width={8} />)}</g>}
            {emp && [CITY.roma, CITY.babil, CITY.persep, CITY.giza].map((c: any, i) => { const [x, y] = v.toScreen(c.lon, c.lat); const up = i % 2 === 0; return <g key={i} opacity={clamp((t - l6.start) / 0.5)}><circle cx={x} cy={y} r={46 * pulse(i)} fill={up ? 'rgba(123,227,176,0.35)' : 'rgba(255,107,107,0.35)'} stroke={up ? '#7be3b0' : '#ff6b6b'} strokeWidth="4" /><text x={x} y={y + 16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="44" fill="#fff" stroke="#06101c" strokeWidth="8" paintOrder="stroke">{up ? '↑' : '↓'}</text></g>; })}
          </g>
        )}
      </MapLayer>
      <div style={{ position: 'absolute', inset: 0, background: `rgba(120,10,10,${tint})`, pointerEvents: 'none' }} />
      {showCard && <div style={{ position: 'absolute', left: 40, top: cy, filter: 'drop-shadow(0 18px 30px rgba(0,0,0,0.55))' }}><div style={{ opacity: 1 - cardB, position: 'absolute' }}><ArmyCard frame={frame} /></div><div style={{ opacity: cardB }}><TabletCard frame={frame} /></div></div>}
      {t >= l2.start && t < l3.start && <><Chip txt="BESLEMEK" at={W('s4_02', 'beslemek')} t={t} x={200} y={470} col="#ffd21f" /><Chip txt="DEPOLAMAK" at={W('s4_02', 'depolamak')} t={t} x={540} y={470} col="#9fd8ff" /><Chip txt="TAŞIMAK" at={W('s4_02', 'taşımak')} t={t} x={860} y={470} col="#7be3b0" /></>}
      {t >= l7.start && <><Chip txt="COĞRAFYA" at={W('s4_07', 'coğrafya')} t={t} x={260} y={540} col="#7be3b0" /><Chip txt="TEKNOLOJİ" at={W('s4_07', 'teknoloji')} t={t} x={780} y={540} col="#9fd8ff" /><Chip txt="SİYASET" at={W('s4_07', 'siyaset')} t={t} x={270} y={650} col="#ffd21f" /><Chip txt="İNSAN GÜCÜ" at={W('s4_07', 'insan')} t={t} x={770} y={650} col="#ff8f6b" /></>}
      <BigText t={t} start={l1.start + 0.4} end={l1.end + 0.5} y={380} lines={[[{ t: 'SAVAŞ', c: '#ff6b6b' }]]} base={210} />
      <BigText t={t} start={W('s4_02', 'on') - 0.1} end={W('s4_02', 'beslemek') - 0.2} y={330} lines={[[{ t: 'ON BİNLERCE' }], [{ t: 'AĞIZ ', c: '#ffd21f' }, { t: 'DOYURMAK' }]]} base={110} />
      <BigText t={t} start={W('s4_05', 'seferler') - 0.1} end={l5.end} y={330} lines={[[{ t: 'SEFERLER ' }, { t: 'ZORLAŞIR', c: '#ff6b6b' }]]} base={105} />
      <BigText t={t} start={W('s4_05', 'ticaret') - 0.1} end={l5.end + 1} y={440} lines={[[{ t: 'YOLLAR ' }, { t: 'ÖNEM KAZANIR', c: '#7be3b0' }]]} base={95} />
      <BigText t={t} start={W('s4_07', 'yalnızca')} y={330} lines={[[{ t: 'TEK BİR TAHIL' }], [{ t: 'YETMEZ', c: '#ffd21f' }]]} base={130} />
    </AbsoluteFill>
  );
};
