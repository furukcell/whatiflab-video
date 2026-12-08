import React from 'react';
import { geoOrthographic, geoPath, geoDistance } from 'd3-geo';
import { FEATS110 } from './geo';
import { rnd } from './art';

const stars = (() => { const r = rnd(9); return Array.from({ length: 150 }, () => ({ x: r() * 1080, y: r() * 1920, s: 0.8 + r() * 2.2, o: 0.3 + r() * 0.7 })); })();

export const Globe: React.FC<{ lon: number; lat: number; scale: number; cy: number; frame: number; pin?: { lon: number; lat: number } | null; hilal?: number; lights?: [number, number][]; night?: number }> = ({ lon, lat, scale, cy, frame, pin, hilal = 0, lights, night = 0 }) => {
  const proj = geoOrthographic().rotate([-lon, -lat]).scale(scale).translate([540, cy]).clipAngle(90).precision(0.8);
  const path = geoPath(proj as any);
  const paths = FEATS110.map((f: any) => ({ id: String(f.id), d: path(f) || '' }));
  const p = pin ? (proj([pin.lon, pin.lat]) as [number, number]) : null;
  const glow = Math.min(1, scale / 380);
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', left: 0, top: 0 }}>
      <defs>
        <radialGradient id="gOcean" cx="40%" cy="35%" r="80%"><stop offset="0" stopColor="#1d5a93" /><stop offset="1" stopColor="#06213f" /></radialGradient>
        <radialGradient id="gLimb" cx="50%" cy="50%" r="50%"><stop offset="0.6" stopColor="rgba(0,0,12,0)" /><stop offset="1" stopColor="rgba(0,0,14,0.7)" /></radialGradient>
        <radialGradient id="gAtm" cx="50%" cy="50%" r="50%"><stop offset="0.88" stopColor="rgba(110,190,255,0)" /><stop offset="0.97" stopColor="rgba(120,200,255,0.55)" /><stop offset="1" stopColor="rgba(120,200,255,0)" /></radialGradient>
        <linearGradient id="gLand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5d7a4c" /><stop offset="0.5" stopColor="#8a8b57" /><stop offset="1" stopColor="#4c6f43" /></linearGradient>
      </defs>
      <rect width="1080" height="1920" fill="#02040b" />
      {stars.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#fff" opacity={s.o * (0.7 + 0.3 * Math.sin(frame / 20 + i))} />)}
      <circle cx="540" cy={cy} r={scale * 1.12} fill="url(#gAtm)" opacity={glow} />
      <circle cx="540" cy={cy} r={scale} fill="url(#gOcean)" />
      {paths.map((c) => <path key={c.id} d={c.d} fill={hilal > 0 && ['368', '760', '422', '376', '275', '400'].includes(c.id) ? `rgba(255,196,70,${0.55 + 0.4 * hilal})` : 'url(#gLand)'} stroke="rgba(255,255,255,0.28)" strokeWidth="0.8" />)}
      <circle cx="540" cy={cy} r={scale} fill="url(#gLimb)" />
      {night > 0 && <circle cx="540" cy={cy} r={scale} fill={`rgba(2,6,18,${0.62 * night})`} />}
      {lights && lights.filter(([lo, la]) => geoDistance([lo, la], [lon, lat]) < 1.45).map(([lo, la], i) => { const q = proj([lo, la]) as [number, number]; return <g key={i}><circle cx={q[0]} cy={q[1]} r={scale / 28 * (1 + 0.3 * Math.sin(frame / 9 + i))} fill="rgba(255,210,90,0.35)" /><circle cx={q[0]} cy={q[1]} r={Math.max(2, scale / 140)} fill="#fff3c4" /></g>; })}
      {p && <g><circle cx={p[0]} cy={p[1]} r={10 + ((frame % 36) / 36) * 40} fill="none" stroke="#ffd21f" strokeWidth="3" opacity={1 - (frame % 36) / 36} /><circle cx={p[0]} cy={p[1]} r="9" fill="#ffd21f" stroke="#fff" strokeWidth="3" /></g>}
    </svg>
  );
};
