import React from 'react';
import { C110, C50, GRAT, HILAL_IDS } from './geo';
import { makeView } from './cam';
import { FONT, clamp, easeOut } from './ui';

export const MapLayer: React.FC<{ cam: { lon: number; lat: number; z: number }; cy: number; glow: number; frame: number; hl2?: { ids: string[]; a: number; rgb?: string }; children?: (v: ReturnType<typeof makeView>) => React.ReactNode }> = ({ cam, cy, glow, frame, hl2, children }) => {
  const v = makeView(cam, cy);
  const list = cam.z < 2.6 ? C110 : C50;
  const vis = (c: any) => { const [[x0, y0], [x1, y1]] = c.b; const ax = 540 + cam.z * (x0 - v.cx0), bx = 540 + cam.z * (x1 - v.cx0), ay = cy + cam.z * (y0 - v.cy0), by = cy + cam.z * (y1 - v.cy0); return bx > -80 && ax < 1160 && by > -80 && ay < 2000; };
  const pulse = 0.55 + 0.45 * Math.sin(frame / 7);
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', left: 0, top: 0 }}>
      <defs>
        <radialGradient id="ocean" cx="50%" cy="40%" r="90%"><stop offset="0" stopColor="#0f3558" /><stop offset="1" stopColor="#051427" /></radialGradient>
        <linearGradient id="land" gradientUnits="userSpaceOnUse" x1="0" y1="-1600" x2="0" y2="800">
          <stop offset="0" stopColor="#5f6f55" /><stop offset="0.17" stopColor="#44603d" /><stop offset="0.33" stopColor="#566b43" /><stop offset="0.46" stopColor="#6f7a4a" /><stop offset="0.6" stopColor="#4c7a3c" /><stop offset="0.8" stopColor="#6d7c47" /><stop offset="1" stopColor="#4f6a3f" />
        </linearGradient>
        <filter id="glowF" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      <rect width="1080" height="1920" fill="url(#ocean)" />
      <g transform={v.transform}>
        <path d={GRAT} fill="none" stroke="rgba(160,200,255,0.10)" strokeWidth={1 / cam.z} />
        {list.filter(vis).map((c: any) => <path key={c.id} d={c.d} fill="url(#land)" stroke="rgba(255,255,255,0.38)" strokeWidth={0.9 / cam.z} />)}
        {glow > 0 && <g filter="url(#glowF)">{list.filter((c: any) => HILAL_IDS.has(c.id)).map((c: any) => <path key={c.id} d={c.d} fill={`rgba(255,190,60,${(0.30 + 0.18 * pulse) * glow})`} stroke={`rgba(255,214,90,${glow})`} strokeWidth={2.6 / cam.z} />)}</g>}
        {hl2 && hl2.a > 0 && <g filter="url(#glowF)">{list.filter((c: any) => hl2.ids.includes(c.id)).map((c: any) => <path key={c.id} d={c.d} fill={`rgba(${hl2.rgb || '90,200,170'},${0.45 * hl2.a})`} stroke={`rgba(${hl2.rgb || '140,240,210'},${hl2.a})`} strokeWidth={2.4 / cam.z} />)}</g>}
      </g>
      {children && children(v)}
    </svg>
  );
};

export const Pin: React.FC<{ x: number; y: number; label?: string; t: number; at: number; frame: number; side?: 'l' | 'r'; size?: number; color?: string; dy?: number }> = ({ x, y, label, t, at, frame, side = 'r', size = 30, color = '#ffd21f', dy = 0 }) => {
  const a = easeOut((t - at) / 0.35);
  if (a <= 0) return null;
  const ring = ((frame + at * 7) % 40) / 40;
  const w = (label?.length || 0) * size * 0.62 + 28;
  return (
    <g opacity={a}>
      <circle cx={x} cy={y} r={14 + ring * 34} fill="none" stroke={color} strokeWidth="3" opacity={1 - ring} />
      <circle cx={x} cy={y} r={11} fill={color} stroke="#fff" strokeWidth="3.5" />
      {label && <g transform={`translate(${side === 'r' ? x + 22 : x - 22 - w} ${y - size * 0.95 + dy})`}>
        <rect width={w} height={size * 1.4} rx={size * 0.7} fill="rgba(8,12,24,0.78)" stroke="rgba(255,255,255,0.45)" strokeWidth="2" />
        <text x={w / 2} y={size * 1.0} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={size} fill="#fff">{label}</text></g>}
    </g>
  );
};

/* ekran uzayında çizilen, ilerleyen rota (ok başlı) */
export const Route: React.FC<{ pts: [number, number][]; p: number; color?: string; width?: number }> = ({ pts, p, color = '#ffd21f', width = 7 }) => {
  if (p <= 0 || pts.length < 2) return null;
  const n = Math.max(2, Math.floor(clamp(p) * (pts.length - 1)) + 1);
  const seg = pts.slice(0, n);
  const d = 'M' + seg.map((q) => q.join(' ')).join(' L');
  const a = seg[seg.length - 2], b = seg[seg.length - 1];
  const ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  return (
    <g>
      <path d={d} fill="none" stroke="rgba(0,0,0,0.5)" strokeWidth={width + 6} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 14" />
      <path d={d} fill="none" stroke={color} strokeWidth={width * 0.45} strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
      <g transform={`translate(${b[0]} ${b[1]}) rotate(${ang})`}><path d="M-6 -20 L24 0 L-6 20Z" fill={color} stroke="#0a0a0a" strokeWidth="4" strokeLinejoin="round" /></g>
    </g>
  );
};
