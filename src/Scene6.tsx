import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L, W } from './timing';
import { KitchenTable, Dish } from './art4';
import { BigText, Chip, ease, easeOut, clamp, FONT } from './ui';

const pop = (t: number, at: number) => easeOut((t - at) / 0.45);
export const Scene6: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s, e }) => {
  const l1 = L('s6_01'), l2 = L('s6_02'), l3 = L('s6_03'), l4 = L('s6_04'), l5 = L('s6_05'), l6 = L('s6_06'), l7 = L('s6_07');
  const place = (kind: string, x: number, y: number, sc: number, a = 1, rot = 0) => a > 0.01 && <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc * (0.5 + 0.5 * a)})`} opacity={a}><Dish kind={kind} frame={frame} /></g>;
  const q = [[300, 700], [780, 700], [540, 1100]];
  const unk = t >= l1.start && t < l3.end + 0.8;
  const sw = ease((t - l3.start - 0.2) / 1.0) ;
  const kinds3 = ['mercimek', 'pirinç', 'mısır'];
  const grid: [string, string, number, number][] = [['mısır', 'mısır', 300, 640], ['pirinç', 'pirinç', 780, 640], ['patates', 'patates', 300, 1060], ['mercimek', 'baklagiller', 780, 1060]];
  const gridA = (k: number) => (t < l4.start - 0.2 ? 0 : t >= l5.start + 0.4 ? 0.4 : 1);
  const belt = t >= l6.start - 0.3 && t < l7.start;
  const beltK = ['pirinç', 'mısır', 'patates', 'mercimek', 'nohut'];
  const bowl = pop(t, l7.start);
  return (
    <AbsoluteFill>
      <KitchenTable />
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', left: 0, top: 0 }}>
      {unk && q.map(([x, y], i) => place(t < l3.start + 0.2 ? '?' : kinds3[i], x, y, 1, pop(t, l1.start + i * 0.25) * (1 - clamp((t - l3.end - 0.3) / 0.4)), t < l3.start ? 0 : sw * 360))}
      {t >= l4.start - 0.2 && t < l6.start && grid.map(([kind, k, x, y], i) => <g key={i}>{place(kind, x, y, 1, pop(t, W('s6_04', k)) * (t >= l5.start + 0.4 ? 0.45 : 1))}</g>)}
      {belt && [0, 1, 2, 3, 4, 5].map((i) => { const x = ((t - l6.start) * 160 + i * 330) % 1980 - 450; return <g key={i}>{place(beltK[i % 5], x, 640 + (i % 2) * 380, 0.95, clamp((t - l6.start + 0.3) / 0.4) * (1 - clamp((t - l6.end) / 0.4)))}</g>; })}
      {t >= l7.start && <g>{place('mercimek', 540, 940, 1.7, bowl)}<g transform="translate(700 1060) rotate(-30)" opacity={bowl}><ellipse rx="52" ry="30" fill="#cfd3d8" stroke="#0a0a0a" strokeWidth="6" /><rect x="40" y="-10" width="250" height="20" rx="10" fill="#cfd3d8" stroke="#0a0a0a" strokeWidth="6" /></g></g>}
      </svg>
      {t >= l2.start && t < l3.start && <><Chip txt="EKMEK ?" at={W('s6_02', 'ekmek')} t={t} x={540} y={440} col="#ffd21f" /><Chip txt="MAKARNA ?" at={W('s6_02', 'makarna')} t={t} x={300} y={890} col="#ff8f6b" /><Chip txt="BULGUR ?" at={W('s6_02', 'bulgur')} t={t} x={780} y={890} col="#9fd8ff" /></>}
      {t >= l4.start - 0.2 && t < l5.start + 0.4 && grid.map(([kind, k, x, y], i) => <Chip key={i} txt={k.toUpperCase()} at={W('s6_04', k)} t={t} x={x} y={y + 215} col={['#f7c93a', '#fff', '#e0a95a', '#e29a3a'][i]} size={34} />)}
      {t >= l5.start + 0.4 && t < l6.start && <><Chip txt="TOPLAM BESLENME DÜZENİ" at={W('s6_05', 'toplam')} t={t} x={540} y={560} col="#7be3b0" size={34} /><Chip txt="ÇEŞİTLİLİK" at={W('s6_05', 'çeşitliliğine')} t={t} x={540} y={860} col="#ffd21f" size={40} /><Chip txt="YAŞAM KOŞULLARI" at={W('s6_05', 'yaşam')} t={t} x={540} y={1160} col="#9fd8ff" size={36} /></>}
      {t >= l7.start + 0.3 && <svg width="1080" height="1920" style={{ position: 'absolute', left: 0, top: 0, opacity: pop(t, W('s6_07', 'ekmek')) }}><g transform={`translate(${860} ${600 + Math.sin(frame / 10) * 8})`}><ellipse rx="110" ry="84" fill="#fff" stroke="#0a0a0a" strokeWidth="7" /><path d="M-70 70 L-110 130 L-30 90Z" fill="#fff" stroke="#0a0a0a" strokeWidth="7" /><text y="40" textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize="120" fill="#0a0a0a">?</text></g></svg>}
      <BigText t={t} start={l1.start} end={l2.start} y={330} lines={[[{ t: 'KENDİ ' }, { t: 'MUTFAĞIMIZA', c: '#ffd21f' }]]} base={110} />
      <BigText t={t} start={W('s6_03', 'bambaşka')} end={l3.end} y={330} lines={[[{ t: 'BAMBAŞKA ' }, { t: 'TARİFLER', c: '#ffd21f' }]]} base={110} />
      <BigText t={t} start={l6.start + 0.4} end={l6.end} y={330} lines={[[{ t: 'ÇOK FARKLI' }], [{ t: 'BİR ', c: '#fff' }, { t: 'DÜNYA MUTFAĞI', c: '#ffd21f' }]]} base={105} />
      <BigText t={t} start={W('s6_07', 'yaratıcı')} y={330} lines={[[{ t: 'BİRAZ DAHA' }], [{ t: 'YARATICI', c: '#ffd21f' }, { t: ' OLMAK...' }]]} base={115} />
    </AbsoluteFill>
  );
};
