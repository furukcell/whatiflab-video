import React from 'react';
import { AbsoluteFill } from 'remotion';
import { beats } from './scene';
import { Stage } from './Stage';
import { Meso, SimGrid } from './sets2';
import { clamp } from './ui';
import { IronKeyDetail, IronNailDetail, IronKnifeDetail, CrackEffect, WhatIfLabOutro } from './demir';
import { BronzeAtmosphere, SimulationCornerBadge } from './demir2';
import { Glitch } from './fx';

const K = '#0a0a0a';

/** Hook kesmelerinde her metalin kontür, highlight ve lens parıltısı ayrı hareket eder. */
const HookLighting:React.FC<{frame:number;n:number}> = ({frame,n})=>(
 <g>
  <rect width="1080" height="1920" fill="#0a101a" opacity={n===1?.42:.62}/>
  <g opacity=".25">
   <path d={`M0 ${300+Math.sin(frame/12)*40} L1080 ${800+Math.cos(frame/10)*50}`} stroke="#9fd8ff" strokeWidth="24"/>
   <path d={`M0 ${600+Math.cos(frame/14)*35} L1080 ${1200+Math.sin(frame/11)*45}`} stroke="#fff" strokeWidth="8"/>
  </g>
  {Array.from({length:14},(_,i)=>(
   <g key={i} transform={`translate(${(i*173+frame*2)%1080} ${180+(i*211)%1500+Math.sin(frame/8+i)*24})`} opacity=".4">
    <circle r={3+i%4*2} fill={i%2?'#dce5ec':'#ffd21f'}/>
    <path d="M-14 0 H14 M0 -14 V14" stroke="#fff" strokeWidth="3"/>
   </g>
  ))}
  <g opacity={.35+.3*Math.sin(frame/6)}>
   <path d="M-80 840 H1160" stroke="#fff" strokeWidth="3"/>
   <path d="M-80 850 H1160" stroke="#9fd8ff" strokeWidth="14"/>
  </g>
 </g>
);

/** Simülasyon açılışının 3 ayrı shock hit'i: glitch, metal flaşı, damga. */
const HookShock:React.FC<{frame:number;t:number;p:number;n:number}> = ({frame,t,p,n})=>{
 const hit=n===4||n===5||n===6;
 return <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,pointerEvents:'none'}}>
  {n===4&&frame%18<5&&<Glitch frame={frame}/>}
  {n===5&&p<.42&&}
  {n===6&&p<.45&&}
  {hit&&<Dust frame={frame} n={42} col={n===4?'#ff9a36':'#dce5ec'} op={.55} speed={1.5} up/>}
  <rect width="1080" height="1920" fill="#000" opacity={hit&&p<.08?.28:0}/>
 </svg>;
};



/** Metal yüzeyinin parlak çelikten kül grisine dönüşen renk sweep'i. */
const MetalSpectrum:React.FC<{frame:number;p:number}> = ({frame,p})=>(
 <g opacity={clamp(p/1.1)}>
  <defs>
   <linearGradient id="hook-metal-sweep" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stopColor="#303943"/>
    <stop offset="28%" stopColor="#dce5ec"/>
    <stop offset="52%" stopColor="#fff"/>
    <stop offset="74%" stopColor="#8d969e"/>
    <stop offset="100%" stopColor="#303943"/>
   </linearGradient>
   <radialGradient id="hook-metal-glow">
    <stop offset="0%" stopColor="#fff4b0" stopOpacity=".7"/>
    <stop offset="100%" stopColor="#ffd21f" stopOpacity="0"/>
   </radialGradient>
  </defs>
  <rect x={-1080+((frame*14)%2160)} y="0" width="320" height="1920" fill="url(#hook-metal-sweep)" opacity=".16"/>
  <circle cx={540+Math.sin(frame/7)*240} cy={900+Math.cos(frame/9)*180} r={220+Math.sin(frame/5)*18} fill="url(#hook-metal-glow)"/>
  {Array.from({length:20},(_,i)=>{
   const k=(frame*2.1+i*53)%1080;
   return <g key={i} transform={`translate(${k} ${200+(i*83)%1500})`} opacity={.35+.4*Math.sin(frame/4+i)}>
    <path d="M-22 0 H22 M0 -22 V22" stroke="#fff" strokeWidth="5" strokeLinecap="round"/>
    <path d="M-12 -12 L12 12 M12 -12 L-12 12" stroke="#ffd21f" strokeWidth="3"/>
   </g>;
  })}
 </g>
);

export const Scene1: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { n, p, at } = beats('s1', t, s);
  const zoom = n === 5 ? 1.12 + Math.min(p * 0.025, 0.08) : 1 + Math.min(p * 0.01, 0.04);
  return (
    <AbsoluteFill>
      <Stage frame={frame} zoom={zoom} cy={1450} shake={n===4&&p<.35?Math.sin(frame*4)*12:n===6&&p<.25?Math.sin(frame*5)*8:0}>
        <BronzeAtmosphere frame={frame} mode={n===4?'war':n>=6?'night':'sunset'} p={p}/>{n>=4&&<SimulationCornerBadge frame={frame}/>}{n <= 3 ? null : n <= 5 ? <Meso frame={frame} /> : <SimGrid frame={frame} />}
        {n>=4&&<HookLighting frame={frame} n={n}/>}
        {n===3&&<MetalSpectrum frame={frame} p={p}/>}  
        {n === 1 && <g transform={`translate(${540+Math.sin(frame/18)*8} ${850+Math.cos(frame/20)*10}) scale(${1.08+0.02*Math.sin(frame/16)})`}><IronKeyDetail x={0} y={0} s={1.35} frame={frame}/></g>}
        {n === 2 && <g transform={`translate(${540+Math.sin(frame/14)*7} ${850+Math.cos(frame/17)*12}) scale(${1.15+0.025*Math.sin(frame/12)})`}><IronNailDetail x={0} y={0} s={1.35} frame={frame}/></g>}
        {n === 3 && <g transform={`translate(${540+Math.sin(frame/12)*6} ${850+Math.cos(frame/15)*10}) scale(${1.08+0.02*Math.sin(frame/10)})`}><IronKnifeDetail x={0} y={0} s={1.25} frame={frame}/></g>}
        {n === 4 && <g><IronKeyDetail x={540} y={900} s={1.05} frame={frame}/><CrackEffect x={540} y={900} s={0.9}/></g>}
        {n === 5 && <g transform={`translate(540 ${980+Math.sin(frame/16)*12}) scale(${0.9+0.025*Math.sin(frame/12)})`}><CrackEffect x={0} y={0} s={1.0}/></g>}
        {n === 6 && <g>
          <rect width="1080" height="1920" fill="#06101c" opacity="0.8" />
          <g transform="translate(100 520)">
            <rect width="880" height="700" rx="28" fill="#04101c" stroke="#39f0a0" strokeWidth="7" />
            <text x="50" y="100" fontSize="48" fontWeight="900" fill="#39f0a0" fontFamily="'DejaVu Sans Mono',monospace"> {'>'} SİMÜLASYON BAŞLATILIYOR</text>
            <text x="50" y="210" fontSize="42" fontWeight="900" fill="#fff" fontFamily="'DejaVu Sans Mono',monospace"> {'>'} demir.isleme = false</text>
            <text x="50" y="320" fontSize="42" fontWeight="900" fill="#fff" fontFamily="'DejaVu Sans Mono',monospace"> {'>'} bronz.cag = sonsuz</text>
            <rect x="50" y="430" width="780" height="34" rx="17" fill="none" stroke="#39f0a0" strokeWidth="5" />
            <rect x="56" y="436" width={768 * clamp(p / 2.8)} height="22" rx="11" fill="#39f0a0" />
            <text x="440" y="570" textAnchor="middle" fontSize="52" fontWeight="900" fill="#39f0a0">{Math.round(clamp(p / 2.8) * 100)}%</text>
          </g>
          <WhatIfLabOutro x={540} y={1450} s={0.65} />
        </g>}
        {n >= 7 && <g>
          <rect width="1080" height="1920" fill="#050a18" opacity="0.82" />
          <circle cx="540" cy="850" r={260 + Math.sin(frame / 12) * 10} fill="none" stroke="#39f0a0" strokeWidth="8" strokeDasharray="20 18" />
          <IronKeyDetail x={540} y={850} s={0.95} frame={frame}/>
          <text x="540" y="1240" textAnchor="middle" fontSize="76" fontWeight="900" fill="#fff" stroke={K} strokeWidth="10" paintOrder="stroke fill">WHAT IF LAB</text>
          <Chip txt="#10 • DEMİR" at={at(7) + 0.2} t={t} x={540} y={430} size={66} />
        </g>}
      </Stage>
      <HookShock frame={frame} t={t} p={p} n={n}/>
  {n===4&&frame%18<5&&<svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position:"absolute",inset:0,pointerEvents:"none"}}><Glitch frame={frame}/></svg>}
      </AbsoluteFill>
  );
};
