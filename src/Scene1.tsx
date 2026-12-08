import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L, W } from './timing';
import { Globe } from './Globe';
import { MapLayer, Pin } from './MapLayer';
import { camAt } from './cam';
import { BreakfastTable, SimitStand } from './art';
import { PLACES } from './geo';
import { BigText, ease, easeOut, clamp, slide } from './ui';

const P = PLACES as any;
export const Scene1: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s, e }) => {
  const a1 = L('s1_01'), a2 = L('s1_02'), a3 = L('s1_03'), a4 = L('s1_04'), a5 = L('s1_05'), a6 = L('s1_06'), a7 = L('s1_07');
  const tG = a1.start - 0.2;                       // küre → düz harita geçişi
  const tMapEnd = tG + 2.6;                        // İstanbul'a iniş
  const tTable = tMapEnd;                          // masaya geçiş
  const tEkmek = W('s1_02', 'ekmek');
  const tStand = a3.start - 0.1;                   // simit tezgâhı
  const tBack = a5.start - 0.1;                    // dünyaya geri çekilme
  const tTitle = W('s1_07', 'hiç') - 0.1;

  // ---- küre (uzaydan) ----
  const gScale = 330 + (1900 - 330) * ease((t - s) / (tG + 0.4 - s));
  const showGlobe = t < tG + 0.4;
  const gl = { lon: -20 + (29 + 20) * ease((t - s) / (tG + 0.4 - s)), lat: 15 + (41 - 15) * ease((t - s) / (tG + 0.4 - s)) };
  const mapIn = clamp((t - (tG - 0.3)) / 0.6);
  const cam = camAt(t, [{ t: tG - 0.3, lon: 28, lat: 40, z: 3.6 }, { t: tMapEnd, lon: P.istanbul.lon, lat: P.istanbul.lat, z: 16 }]);
  // ---- masa ----
  const push = ease((t - (tTable + 0.8)) / Math.max(0.5, tEkmek - 0.3 - (tTable + 0.8)));
  const sc = 1 + 1.4 * push, cyc = 960 + 50 * push, syc = 960 - 80 * push;
  const arrive = clamp((t - (tEkmek - 0.6)) / 0.5);
  const pulse = arrive * (0.5 + 0.5 * Math.sin(frame / 5));
  const sTable = slide(t, tTable, 'in', 'x', 0.1), sTableOut = slide(t, tStand, 'out', 'x', 0.1);
  const sStand = slide(t, tStand, 'in', 'x', 0.1), sStandOut = slide(t, tBack, 'out', 'x', 0.1);
  const bile = W('s1_04', 'varoluş');
  const look = Math.sin((t - tStand) * 2.2) > 0 ? -1 : 1;
  // ---- geri çekilme ----
  const back = clamp((t - tBack) / 0.3);
  const gScale2 = 900 - 560 * ease((t - tBack) / (a6.end - tBack));
  return (
    <AbsoluteFill>
      {showGlobe && <div style={{ position: 'absolute', inset: 0 }}><Globe lon={gl.lon} lat={gl.lat} scale={gScale} cy={900} frame={frame} pin={t > tG - 1.2 ? P.istanbul : null} /></div>}
      {mapIn > 0 && t < tTable + 0.3 && <div style={{ position: 'absolute', inset: 0, opacity: mapIn }}><MapLayer cam={cam} cy={900} glow={0} frame={frame}>{(v) => { const [x, y] = v.toScreen(P.istanbul.lon, P.istanbul.lat); return <Pin x={x} y={y} label="İSTANBUL" t={t} at={tG + 1.6} frame={frame} size={34} />; }}</MapLayer></div>}
      {t >= tTable - 0.12 && t < tStand + 0.12 && sTable.visible && sTableOut.visible && <div style={t < tTable + 0.12 ? sTable.style : sTableOut.style}><div style={{ position: 'absolute', inset: 0, transformOrigin: '0 0', transform: `translate(540px, ${syc}px) scale(${sc}) translate(-540px, ${-cyc}px)` }}><BreakfastTable frame={frame} pulse={pulse} /></div></div>}
      {t >= tStand - 0.12 && t < tBack + 0.12 && sStand.visible && sStandOut.visible && <div style={t < tStand + 0.12 ? sStand.style : sStandOut.style}><SimitStand frame={frame} gull look={look} q={easeOut((t - bile) / 0.3)} /></div>}
      {t >= tBack - 0.05 && <div style={{ position: 'absolute', inset: 0, opacity: back }}><Globe lon={34} lat={32} scale={gScale2 + 0} cy={800} frame={frame} hilal={ease((t - (a6.start + 1)) / 1.2)} /></div>}
      <BigText t={t} start={tEkmek + 0.05} end={tStand - 0.1} y={400} lines={[[{ t: 'EKMEK ' }, { t: 'YOK!', c: '#ffd21f' }]]} />
      <BigText t={t} start={W('s1_03', 'simit') - 0.05} end={tBack - 0.1} y={400} lines={[[{ t: 'SİMİT ' }, { t: 'YOK!', c: '#ffd21f' }]]} />
      <BigText t={t} start={tTitle} y={560} lines={[[{ t: 'YA BUĞDAY' }], [{ t: 'HİÇ VAR' }], [{ t: 'OLMASAYDI?', c: '#ffd21f' }]]} base={165} />
    </AbsoluteFill>
  );
};
