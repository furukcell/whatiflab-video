import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L, W } from './timing';
import { MapLayer, Pin } from './MapLayer';
import { camAt } from './cam';
import { CityCard, PaddyCard, DryCard } from './art2';
import { FieldsCard } from './art';
import { PLACES, RIVERS, CITIES } from './geo';
import { BigText, ease, easeOut, clamp, FONT } from './ui';

const P = PLACES as any, C = CITIES as any;
const Chip: React.FC<{ txt: string; at: number; t: number; x: number; y: number; col?: string }> = ({ txt, at, t, x, y, col = '#ffd21f' }) => {
  const a = easeOut((t - at) / 0.3); if (a <= 0) return null;
  return <div style={{ position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${0.6 + 0.4 * a})`, opacity: a, fontFamily: FONT, fontWeight: 900, fontSize: 40, color: '#111', background: col, borderRadius: 40, padding: '8px 26px', border: '5px solid #0a0a0a', boxShadow: '0 8px 20px rgba(0,0,0,0.5)' }}>{txt}</div>;
};
export const Scene3: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s, e }) => {
  const l1 = L('s3_01'), l2 = L('s3_02'), l3 = L('s3_03'), l4 = L('s3_04'), l5 = L('s3_05'), l6 = L('s3_06'), l7 = L('s3_07');
  const tRice = W('s3_05', 'pirincin'), tMaize = W('s3_05', 'mısırın');
  const cam = camAt(t, [
    { t: s, lon: 40, lat: 32, z: 0.9 },
    { t: l1.start + 1.8, lon: 44.2, lat: 33.6, z: 4.4 },
    { t: l4.end, lon: 44.0, lat: 33.6, z: 4.0 },
    { t: tRice - 0.3, lon: 44.0, lat: 33.6, z: 3.6 },
    { t: tRice + 1.2, lon: 108, lat: 30, z: 1.5 },
    { t: tMaize - 0.2, lon: 108, lat: 30, z: 1.5 },
    { t: tMaize + 1.4, lon: -98, lat: 20, z: 1.5 },
    { t: l6.start + 0.3, lon: -98, lat: 20, z: 1.5 },
    { t: l6.start + 2.0, lon: 12, lat: 22, z: 0.27 },
    { t: l7.end, lon: 22, lat: 24, z: 0.34 },
  ]);
  const near = cam.z > 2;
  const roleT = ['zanaatkâr', 'tüccar', 'asker', 'yönetici', 'inşaatçı'].map((k) => W('s3_02', k));
  const roles: [string, number, number, string][] = [['ZANAATKÂR', 270, 520, '#ffd21f'], ['TÜCCAR', 760, 520, '#7be3b0'], ['ASKER', 190, 620, '#ff8f6b'], ['YÖNETİCİ', 560, 620, '#9fd8ff'], ['İNŞAATÇI', 860, 620, '#ffd21f']];
  const cityBoost = ease((t - W('s3_03', 'yerleşimler')) / 0.8);
  const cardIn = easeOut((t - l1.start) / 0.6), cardOut = ease((t - (l4.end + 0.1)) / 0.5);
  const showCity = t >= l1.start && t < l4.end + 0.7;
  const pairIn = easeOut((t - (tRice - 0.2)) / 0.5), pairOut = ease((t - (l5.end + 0.1)) / 0.5);
  const xA = ease((t - W('s3_06', 'hiç')) / 0.6), newA = ease((t - W('s3_06', 'erken')) / 0.6);
  return (
    <AbsoluteFill>
      <MapLayer cam={cam} cy={700} glow={near ? 0.5 : 0} frame={frame} hl2={t > tRice && t < l6.start ? { ids: t < tMaize - 0.2 ? ['156'] : ['484'], a: 0.9, rgb: '120,220,170' } : undefined}>
        {(v) => (
          <g>
            {near && t < l5.start && Object.entries(RIVERS).map(([n, pts]) => { const pl = pts.map(([lo, la]) => v.toScreen(lo, la).join(' ')).join(' L'); const mid = v.toScreen(pts[3][0], pts[3][1]);
              return <g key={n}><path d={'M' + pl} stroke="rgba(0,0,0,0.5)" strokeWidth="13" fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={'M' + pl} stroke="#59b7ff" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" /><text x={mid[0] + 18} y={mid[1] - 12} fontFamily={FONT} fontWeight={900} fontSize="30" fill="#bfe6ff" stroke="#06101c" strokeWidth="7" paintOrder="stroke">{n}</text></g>; })}
            {near && t < l5.start && Object.values(C).map((c: any, i) => { const [x, y] = v.toScreen(c.lon, c.lat); return <g key={i}><circle cx={x} cy={y} r={(8 + i * 0) + 16 * cityBoost * (i % 2 ? 0.7 : 1)} fill="rgba(255,210,31,0.28)" /><Pin x={x} y={y} label={c.name} t={t} at={l1.start + 1.6 + i * 0.3} frame={frame} size={24} side={i % 2 ? 'l' : 'r'} /></g>; })}
            {t > l6.start - 0.2 && [C.babil, C.uruk, C.ninova].map((c: any, i) => { const [x, y] = v.toScreen(c.lon, c.lat); return <g key={i} opacity={1 - 0.0}><Pin x={x} y={y} label={undefined} t={t} at={l6.start - 0.2} frame={frame} size={22} color={xA > 0.5 ? '#ff6b6b' : '#ffd21f'} />{xA > 0 && i === 0 && <g stroke="#ff4d4d" strokeWidth="9" strokeLinecap="round" opacity={xA}><path d={`M${x - 24} ${y - 24} L${x + 24} ${y + 24} M${x + 24} ${y - 24} L${x - 24} ${y + 24}`} /></g>}</g>; })}
            {t > W('s3_06', 'erken') - 0.1 && [[113, 29.5], [111, 36.5], [-98, 18], [-70, -14.5], [-10, 8]].map(([lo, la], i) => { const [x, y] = v.toScreen(lo, la); return <g key={i} opacity={newA}><circle cx={x} cy={y} r={16 + 14 * Math.sin(frame / 6 + i)} fill="rgba(123,227,176,0.35)" /><text x={x} y={y + 14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="72" fill="#fff" stroke="#06101c" strokeWidth="10" paintOrder="stroke">?</text></g>; })}
          </g>
        )}
      </MapLayer>
      {showCity && <div style={{ position: 'absolute', left: 40, top: 1950 - 940 * cardIn + 1000 * cardOut, filter: 'drop-shadow(0 18px 30px rgba(0,0,0,0.55))' }}><CityCard frame={frame} /></div>}
      {pairIn > 0 && t < l5.end + 0.7 && <div style={{ position: 'absolute', left: 40, top: 1950 - 940 * pairIn + 1000 * pairOut, display: 'flex', gap: 24, filter: 'drop-shadow(0 18px 30px rgba(0,0,0,0.55))' }}><PaddyCard frame={frame} /><DryCard frame={frame} /></div>}
      {t < l2.end + 0.5 && roles.map(([txt, x, y, c], i) => <Chip key={i} txt={txt} at={roleT[i]} t={t} x={x} y={y} col={c} />)}
      {t < l4.start && <><Chip txt="DEPO" at={W('s3_03', 'depolarsın')} t={t} x={230} y={470} col="#fff" /><Chip txt="TAKAS" at={W('s3_03', 'takas')} t={t} x={540} y={470} col="#fff" /><Chip txt="VERGİ" at={W('s3_03', 'vergi')} t={t} x={850} y={470} col="#fff" /></>}
      {t >= l4.start && t < l5.start && <><Chip txt="DEPOLAMA" at={W('s3_04', 'depolama')} t={t} x={230} y={470} col="#9fd8ff" /><Chip txt="YETİŞTİRME" at={W('s3_04', 'yetiştirme')} t={t} x={560} y={470} col="#7be3b0" /><Chip txt="TAŞIMA" at={W('s3_04', 'taşıma')} t={t} x={880} y={470} col="#ffd21f" /></>}
      <BigText t={t} start={W('s3_01', 'fazla')} end={l1.end} y={330} lines={[[{ t: 'ARTI ' }, { t: 'ÜRÜN!', c: '#ffd21f' }]]} />
      <BigText t={t} start={W('s3_03', 'yerleşimler')} end={l3.end + 0.2} y={330} lines={[[{ t: 'ŞEHİRLER ' }, { t: 'BÜYÜR', c: '#ffd21f' }]]} base={120} />
      <BigText t={t} start={W('s3_06', 'hiç')} end={l6.end} y={330} lines={[[{ t: 'BAZI ŞEHİRLER' }], [{ t: 'HİÇ KURULMAZ', c: '#ffd21f' }]]} base={110} />
      <BigText t={t} start={l7.start + 0.3} y={330} lines={[[{ t: 'BAMBAŞKA BİR' }], [{ t: 'HARİTA', c: '#ffd21f' }]]} base={130} />
    </AbsoluteFill>
  );
};
