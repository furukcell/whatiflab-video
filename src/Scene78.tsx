import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L, W } from './timing';
import { MapLayer } from './MapLayer';
import { Globe } from './Globe';
import { camAt } from './cam';
import { ShelfCard, SeedHand } from './art4';
import { BigText, Chip, ease, easeOut, clamp, FONT, CITIES_LL } from './ui';

export const Scene7: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s, e }) => {
  const l1 = L('s7_01'), l2 = L('s7_02'), l3 = L('s7_03'), l4 = L('s7_04'), l5 = L('s7_05');
  const cam = camAt(t, [{ t: s, lon: 20, lat: 24, z: 0.3 }, { t: l3.start, lon: 28, lat: 26, z: 0.4 }, { t: e, lon: 25, lat: 24, z: 0.34 }]);
  const night = ease((t - l1.start) / 1.0);
  const cardA = easeOut((t - l2.start) / 0.6), cardOut = ease((t - (l2.end + 0.1)) / 0.5);
  const rows = [0, 1, 2, 3, 4].map((i) => { const ph = (t - l4.start) * 0.9 + i * 1.3; return { i, y: 520 + (((i + Math.floor(ph / 2)) % 5) * 130), w: 360 + 240 * (0.5 + 0.5 * Math.sin(ph + i)) }; });
  return (
    <AbsoluteFill>
      <MapLayer cam={cam} cy={800} glow={0} frame={frame}>
        {(v) => (<g>
          <rect x="0" y="0" width="1080" height="1920" fill={`rgba(2,6,18,${0.7 * night})`} />
          {CITIES_LL.map(([lo, la], i) => { const [x, y] = v.toScreen(lo, la); const fl = t > l3.start && t < l4.start ? 0.5 + 0.5 * Math.sin(t * 2.4 + i * 1.9) : 1; return <g key={i} opacity={night * fl}><circle cx={x} cy={y} r={16 + 5 * Math.sin(frame / 9 + i)} fill="rgba(255,205,90,0.35)" /><circle cx={x} cy={y} r="5" fill="#fff3c4" />{t > l3.start && t < l4.start && i % 4 === 0 && <text x={x} y={y - 22} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="38" fill="#fff" stroke="#06101c" strokeWidth="8" paintOrder="stroke">?</text>}</g>; })}
        </g>)}
      </MapLayer>
      {t >= l2.start && t < l2.end + 0.7 && <div style={{ position: 'absolute', left: 40, top: 1950 - 940 * cardA + 1000 * cardOut, filter: 'drop-shadow(0 18px 30px rgba(0,0,0,0.55))' }}><ShelfCard frame={frame} /></div>}
      {t >= l2.start && t < l2.end + 0.4 && <><Chip txt="RAFLAR" at={W('s7_02', 'süpermarket')} t={t} x={220} y={470} col="#ffd21f" /><Chip txt="ÜRÜNLER" at={W('s7_02', 'gıda')} t={t} x={540} y={470} col="#9fd8ff" /><Chip txt="TARIM TEKNOLOJİSİ" at={W('s7_02', 'tarım')} t={t} x={810} y={560} col="#7be3b0" size={32} /></>}
      {t >= l4.start - 0.2 && t < l5.start && <svg width="1080" height="1920" style={{ position: 'absolute', left: 0, top: 0, opacity: ease((t - l4.start + 0.2) / 0.5) * (1 - ease((t - l4.end) / 0.4)) }}>
        <rect x="70" y="430" width="940" height="740" rx="40" fill="rgba(8,12,24,0.82)" stroke="rgba(255,255,255,0.45)" strokeWidth="4" />
        <text x="540" y="500" textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize="32" fill="#fff">EN BÜYÜK TARIM GÜÇLERİ</text>
        {rows.map((r) => <g key={r.i} transform={`translate(110 ${r.y})`}><rect width={r.w} height="86" rx="20" fill={['#ffd21f', '#7be3b0', '#9fd8ff', '#ff8f6b', '#fff'][r.i]} stroke="#0a0a0a" strokeWidth="6" /><text x="40" y="62" fontFamily={FONT} fontWeight={900} fontSize="52" fill="#0a0a0a">?</text></g>)}
      </svg>}
      {t >= l5.start && <><Chip txt="ÜRETMEK" at={W('s7_05', 'üretmenin')} t={t} x={270} y={500} col="#ffd21f" /><Chip txt="TİCARET" at={W('s7_05', 'ticaret')} t={t} x={810} y={500} col="#9fd8ff" /><Chip txt="DAHA İYİ YAŞAMAK" at={W('s7_05', 'daha')} t={t} x={540} y={640} col="#7be3b0" size={34} /><Chip txt="KAYNAKLARI KORUMAK" at={W('s7_05', 'kaynaklarını')} t={t} x={540} y={780} col="#ff8f6b" size={34} /></>}
      <BigText t={t} start={l1.start + 0.3} end={l2.start} y={330} lines={[[{ t: 'BUGÜNÜN ' }, { t: 'DÜNYASI', c: '#ffd21f' }]]} base={120} />
      <BigText t={t} start={W('s7_03', 'zenginleşebilirdi') - 0.3} end={l3.end} y={330} lines={[[{ t: 'KİMİ ' }, { t: 'ZENGİNLEŞİR', c: '#7be3b0' }]]} base={105} />
      <BigText t={t} start={W('s7_05', 'ama')} y={330} lines={[[{ t: 'BİR ŞEY' }], [{ t: 'DEĞİŞMEZ', c: '#ffd21f' }]]} base={125} />
    </AbsoluteFill>
  );
};

export const Scene8: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s, e }) => {
  const l1 = L('s8_01'), l2 = L('s8_02'), l3 = L('s8_03'), l4 = L('s8_04'), l5 = L('s8_05');
  const rot = 20 + (t - s) * 7, sc = 560 - 120 * ease((t - s) / (e - s)) ;
  const seed = ease((t - l4.start) / 0.9) * (1 - ease((t - (l5.start - 0.2)) / 0.6));
  const fade = ease((t - (l5.end + 0.8)) / 1.4);
  const logo = ease((t - (l5.end + 1.7)) / 0.8), tag = ease((t - (l5.end + 2.4)) / 0.8);
  return (
    <AbsoluteFill>
      <Globe lon={rot} lat={22} scale={sc} cy={760} frame={frame} lights={CITIES_LL} night={0.5 + 0.4 * ease((t - l1.start) / 1.5)} />
      {t >= l2.start && t < l4.start - 0.2 && <><Chip txt="TARIM" at={W('s8_02', 'tarım')} t={t} x={270} y={1180} col="#7be3b0" /><Chip txt="ŞEHİRLER" at={W('s8_02', 'şehirler')} t={t} x={780} y={1180} col="#ffd21f" /><Chip txt="İMPARATORLUKLAR" at={W('s8_02', 'imparatorluklar')} t={t} x={540} y={1290} col="#9fd8ff" size={34} /><Chip txt="SAVAŞLAR" at={W('s8_02', 'savaşlar')} t={t} x={540} y={1380} col="#ff8f6b" /></>}
      {seed > 0 && <><div style={{ position: 'absolute', inset: 0, background: `rgba(2,6,18,${0.72 * seed})` }} /><svg width="1080" height="1920" style={{ position: 'absolute', left: 0, top: 0 }}><SeedHand p={seed} frame={frame} /></svg></>}
      <BigText t={t} start={l1.start + 0.2} end={l2.start} y={330} lines={[[{ t: 'İNSANLIK' }], [{ t: 'YOK ', c: '#fff' }, { t: 'OLMAZDI', c: '#ffd21f' }]]} base={125} />
      <BigText t={t} start={W('s8_04', 'avuç') - 0.1} end={l4.end + 0.2} y={330} lines={[[{ t: 'BİR AVUÇ' }], [{ t: 'TOHUM', c: '#ffd21f' }]]} base={150} />
      <BigText t={t} start={l5.start} end={l5.end + 0.5} y={330} lines={[[{ t: 'SIRADA' }], [{ t: 'HANGİ ', c: '#fff' }, { t: 'İHTİMAL?', c: '#ffd21f' }]]} base={125} />
      <div style={{ position: 'absolute', inset: 0, background: `rgba(0,0,0,${fade})` }} />
      {logo > 0 && <div style={{ position: 'absolute', left: 0, width: 1080, top: 780, textAlign: 'center', opacity: logo, transform: `scale(${0.85 + 0.15 * logo})` }}>
        <svg width="150" height="150" viewBox="0 0 76 76"><path d="M28 6 h20 v6 h-4 v18 l18 32 a6 6 0 0 1 -5 9 h-38 a6 6 0 0 1 -5 -9 l18 -32 v-18 h-4z" fill="#ffd21f" stroke="#0a0a0a" strokeWidth="4" strokeLinejoin="round" /><circle cx="38" cy="54" r="5" fill="#0a0a0a" /><circle cx="48" cy="46" r="3.5" fill="#0a0a0a" /></svg>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 130, color: '#fff', letterSpacing: 2, lineHeight: 1.1 }}>WHAT IF <span style={{ color: '#ffd21f' }}>LAB</span></div>
        <div style={{ marginTop: 28, fontFamily: FONT, fontWeight: 700, fontSize: 44, color: '#e8e8e8', opacity: tag, padding: '0 70px', lineHeight: 1.3 }}>Gerçek dünyadan, gerçekleşmemiş ihtimallere.</div>
      </div>}
    </AbsoluteFill>
  );
};
