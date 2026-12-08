import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L, W } from './timing';
import { MapLayer, Pin } from './MapLayer';
import { camAt } from './cam';
import { FieldsCard, HuntersCard, WheatBreak } from './art';
import { PLACES } from './geo';
import { BigText, ease, easeOut, clamp, FONT } from './ui';

const P = PLACES as any;
const CROPS: any[] = [
  { k: 'mercimek', id: 's2_06', lon: 38.0, lat: 35.5, name: 'MERCİMEK · NOHUT', side: 'l' },
  { k: 'pirinç', id: 's2_06', lon: 113.0, lat: 29.5, name: 'PİRİNÇ', side: 'l', ids: ['156'] },
  { k: 'darı', id: 's2_06', lon: 111.0, lat: 36.5, name: 'DARI', side: 'r' },
  { k: 'tahıllar', id: 's2_06', lon: -98.0, lat: 18.0, name: 'MISIR', side: 'r', ids: ['484'] },
  { k: 'kök', id: 's2_06', lon: -70.0, lat: -14.5, name: 'PATATES', side: 'r', ids: ['604', '068'] },
];
export const Scene2: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s, e }) => {
  const l1 = L('s2_01'), l2 = L('s2_02'), l3 = L('s2_03'), l5 = L('s2_05'), l6 = L('s2_06'), l7 = L('s2_07'), l8 = L('s2_08');
  const cam = camAt(t, [
    { t: s, lon: 34, lat: 30, z: 0.32 },
    { t: l1.start + 2.6, lon: 40.5, lat: 34, z: 1.9 },
    { t: l6.start, lon: 40.5, lat: 34, z: 2.05 },
    { t: l6.start + 1.6, lon: 10, lat: 22, z: 0.27 },
    { t: l7.end, lon: 10, lat: 22, z: 0.27 },
    { t: l8.start + 2.0, lon: 106, lat: 31, z: 0.95 },
    { t: l8.end, lon: 108, lat: 31, z: 1.2 },
  ]);
  const tHun = l2.start, tFarm = W('s2_02', 'bitkileri'), tWheatOut = W('s2_04', 'buğdayı'), tSlash = W('s2_04', 'çıkaralım');
  const glow = ease((t - (l1.start + 1.0)) / 0.8) * (1 - 0.65 * ease((t - l7.start) / 1.5));
  const crops = CROPS.map((c) => ({ ...c, at: W(c.id, c.k) }));
  const ids2: string[] = []; let a2 = 0;
  crops.forEach((c) => { if (c.ids && t > c.at + 0.2) { ids2.push(...c.ids); a2 = Math.max(a2, clamp((t - c.at - 0.2) / 0.8)); } });
  const eastA = ease((t - (l8.start + 1.2)) / 1.2);
  const cardIn = easeOut((t - tHun) / 0.6), cardOut = ease((t - (l5.end + 0.1)) / 0.5);
  const cardY = 1950 - 940 * cardIn + 1000 * cardOut;
  const wheatAlpha = 1 - ease((t - (tSlash + 0.4)) / 0.9);
  const showCard = t >= tHun && t < l5.end + 0.7;
  const slash = clamp((t - tSlash) / 0.45) + clamp((t - tSlash - 0.5) / 0.9);
  const wb = easeOut((t - tWheatOut) / 0.5);
  const pill = (txt: string, a: number, y: number) => a > 0 && <div style={{ position: 'absolute', top: y, left: 0, width: 1080, textAlign: 'center', opacity: a, fontFamily: FONT, fontWeight: 800, fontSize: 28, color: '#fff' }}><span style={{ background: 'rgba(8,12,24,0.78)', border: '2px solid rgba(255,255,255,0.45)', borderRadius: 30, padding: '8px 22px' }}>{txt}</span></div>;
  return (
    <AbsoluteFill>
      <MapLayer cam={cam} cy={700} glow={glow} frame={frame} hl2={{ ids: eastA > 0 ? [...ids2, '156'] : ids2, a: Math.max(a2, eastA), rgb: '120,220,170' }}>
        {(v) => (
          <g>
            {t > l3.start && t < l6.start + 0.5 && [P.gobekli, P.catal, P.eriha].map((c, i) => { const [x, y] = v.toScreen(c.lon, c.lat); return <Pin key={i} x={x} y={y} label={c.name} t={t} at={W('s2_03', 'bereketli') + 0.2 + i * 0.35} frame={frame} size={26} side={i === 2 ? 'l' : 'r'} dy={i === 1 ? 52 : 0} />; })}
            {crops.map((c, i) => { const [x, y] = v.toScreen(c.lon, c.lat); return t > l6.start + 1.5 || i === 0 ? <Pin key={i} x={x} y={y} label={c.name} t={t} at={c.at} frame={frame} size={i === 0 ? 24 : 30} side={c.side} color="#7be3b0" /> : null; })}
          </g>
        )}
      </MapLayer>
      {pill('YAKLAŞIK 10.000 YIL ÖNCE', clamp((t - l1.start - 0.4) / 0.4) * (1 - clamp((t - (tHun - 0.1)) / 0.3)), 470)}
      {pill('BEREKETLİ HİLAL · İLK TARIM', clamp((t - W('s2_03', 'bereketli')) / 0.4) * (1 - clamp((t - l6.start) / 0.3)), 470)}
      {showCard && <div style={{ position: 'absolute', left: 40, top: cardY, filter: 'drop-shadow(0 18px 30px rgba(0,0,0,0.55))' }}>
        <div style={{ opacity: 1 - ease((t - tFarm) / 0.5), position: 'absolute' }}><HuntersCard frame={frame} /></div>
        <div style={{ opacity: ease((t - tFarm) / 0.5) }}><FieldsCard frame={frame} wheat={wheatAlpha} /></div>
      </div>}
      {wb > 0 && t < tSlash + 2.6 && <svg width="1080" height="1920" style={{ position: 'absolute', left: 0, top: 0 }}><WheatBreak p={wb} slash={slash} /></svg>}
      <BigText t={t} start={tSlash - 0.05} end={tSlash + 2.2} y={380} lines={[[{ t: 'BUĞDAYI ' }, { t: 'ÇIKAR!', c: '#ffd21f' }]]} />
      <BigText t={t} start={W('s2_05', 'tamamen') - 0.1} end={W('s2_05', 'hayır') - 0.05} y={380} lines={[[{ t: 'TARIM ' }, { t: 'BİTER Mİ?', c: '#ffd21f' }]]} />
      <BigText t={t} start={W('s2_05', 'hayır')} end={l5.end + 0.6} y={380} lines={[[{ t: 'HAYIR!', c: '#ffd21f' }]]} base={190} />
      <BigText t={t} start={W('s2_07', 'hangi')} end={l7.end} y={380} lines={[[{ t: 'HANGİ ' }, { t: 'BÖLGE?', c: '#ffd21f' }], [{ t: 'HANGİ ' }, { t: 'ÜRÜN?', c: '#ffd21f' }]]} base={130} />
      <BigText t={t} start={W('s2_08', 'başka')} y={380} lines={[[{ t: 'BAŞKA ÜRÜN,' }], [{ t: 'BAŞKA ', c: '#fff' }, { t: 'COĞRAFYA', c: '#ffd21f' }]]} base={120} />
    </AbsoluteFill>
  );
};
