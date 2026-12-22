import React from 'react';

const K = '#0a0a0a';
type XY = { x: number; y: number; s?: number; frame?: number };

export const IronKey: React.FC<XY> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cx="-70" cy="0" r="55" fill="#8d969e" stroke={K} strokeWidth="10"/><circle cx="-70" cy="0" r="22" fill="#343a40"/><path d="M-15 0 H130 V35 H95 V65 H65 V35 H-15 Z" fill="#8d969e" stroke={K} strokeWidth="10" strokeLinejoin="round"/></g>;

export const IronNail: React.FC<XY> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(-25) scale(${s})`}><path d="M0 -130 L20 -95 V100 Q0 130 -20 100 V-95 Z" fill="#aeb7bf" stroke={K} strokeWidth="9"/><ellipse cy="-120" rx="44" ry="18" fill="#cbd2d8" stroke={K} strokeWidth="9"/></g>;

export const IronKnife: React.FC<XY> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(-25) scale(${s})`}><path d="M-25 0 H40 L170 -55 Q190 -5 170 45 H40 Z" fill="#c4cbd1" stroke={K} strokeWidth="9" strokeLinejoin="round"/><rect x="-110" y="-28" width="100" height="56" rx="18" fill="#7b4b2a" stroke={K} strokeWidth="9"/><circle cx="-75" r="8" fill="#d9dde2"/></g>;

export const BronzeMap: React.FC<XY> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-170 -100 L-50 -130 L60 -85 L170 -120 V120 L60 85 L-50 130 L-170 100 Z" fill="#d5a45d" stroke={K} strokeWidth="10"/><path d="M-50 -130 V130 M60 -85 V85" stroke="#8d592d" strokeWidth="8"/><path d="M-130 30 Q-60 -40 0 20 T130 -30" fill="none" stroke="#4b8fba" strokeWidth="12"/></g>;

export const CopperOre: React.FC<XY> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-120 30 L-90 -80 L-20 -120 L90 -80 L130 20 L50 100 L-70 90 Z" fill="#b96b43" stroke={K} strokeWidth="10"/><path d="M-65 -60 L-10 -95 L45 -50 L10 10 L-55 0 Z" fill="#e5a078" stroke={K} strokeWidth="6"/></g>;

export const TinOre: React.FC<XY> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-120 25 L-70 -100 L35 -120 L120 -25 L70 95 L-45 100 Z" fill="#8e9da9" stroke={K} strokeWidth="10"/><path d="M-45 -70 L30 -85 L70 -15 L15 45 L-55 5 Z" fill="#d8e0e6" stroke="#65727d" strokeWidth="7"/></g>;

export const TradeRoute: React.FC<XY> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-250 0 C-120 -130 80 130 250 0" fill="none" stroke="#ffd21f" strokeWidth="18" strokeDasharray="24 18"/><circle cx="-250" r="25" fill="#b96b43" stroke={K} strokeWidth="8"/><circle cx="250" r="25" fill="#8e9da9" stroke={K} strokeWidth="8"/></g>;

export const Caravan: React.FC<XY> = ({ x, y, s = 1, frame = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><g transform={`translate(${Math.sin(frame/20)*8} 0)`}><path d="M-150 -20 L-120 -90 H-20 L20 -20 Z" fill="#c99b61" stroke={K} strokeWidth="9"/><path d="M-40 -20 L0 -90 H100 L150 -20 Z" fill="#d7b17b" stroke={K} strokeWidth="9"/>{[-100,0,100].map(cx=><circle key={cx} cx={cx} cy="15" r="30" fill="#4a4035" stroke={K} strokeWidth="8"/>)}</g></g>;

export const RuinedCity: React.FC<XY> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-240 100 V-120 H-150 V-20 H-90 V-180 H0 V100 H70 V-90 H150 V100 H240" fill="#9a8874" stroke={K} strokeWidth="10"/><path d="M-200 -70 L-150 -20 M-50 -140 L0 -80 M100 -50 L150 0" stroke="#51483f" strokeWidth="12"/></g>;

export const MeteorDagger: React.FC<XY> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(-35) scale(${s})`}><path d="M-20 0 L0 -180 L20 0 Z" fill="#dce5ec" stroke={K} strokeWidth="8"/><rect x="-55" y="0" width="110" height="25" rx="8" fill="#9b6a3d" stroke={K} strokeWidth="8"/><path d="M0 25 V100" stroke="#9b6a3d" strokeWidth="28" strokeLinecap="round"/><path d="M-120 -220 L-70 -180 M70 -190 L130 -230" stroke="#ff9a36" strokeWidth="14" strokeLinecap="round"/></g>;

export const WoodenPlough: React.FC<XY> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-160 -100 L80 80 L130 40 L-80 -130 Z" fill="#8b5a2b" stroke={K} strokeWidth="10"/><path d="M-40 0 L100 130 L180 80 L70 -20 Z" fill="#aeb7bf" stroke={K} strokeWidth="10"/></g>;

export const BronzeSword: React.FC<XY> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(-25) scale(${s})`}><path d="M0 -220 L45 -35 H-45 Z" fill="#c58b4a" stroke={K} strokeWidth="9"/><path d="M-90 -35 H90" stroke="#7b4b2a" strokeWidth="22" strokeLinecap="round"/><rect x="-20" y="-35" width="40" height="105" rx="12" fill="#8b5a2b" stroke={K} strokeWidth="8"/></g>;

export const BronzeShip: React.FC<XY> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-220 0 H220 L150 100 H-150 Z" fill="#8b5a2b" stroke={K} strokeWidth="10"/><path d="M0 -200 V0 M0 -190 L-130 -40 H0 Z M20 -180 L150 -40 H20 Z" fill="#e8d4a2" stroke={K} strokeWidth="9"/></g>;

export const BronzeSteamEngine: React.FC<XY> = ({ x, y, s = 1, frame = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x="-170" y="-100" width="250" height="130" rx="20" fill="#39434b" stroke={K} strokeWidth="10"/><rect x="70" y="-150" width="70" height="180" fill="#8a9299" stroke={K} strokeWidth="9"/><circle cx="-100" cy="55" r="65" fill="#6d747b" stroke={K} strokeWidth="10"/><circle cx="65" cy="55" r="65" fill="#6d747b" stroke={K} strokeWidth="10"/><path d={`M-100 55 L65 55 L${Math.sin(frame/8)*45} 110`} fill="none" stroke="#dce5ec" strokeWidth="10"/></g>;

export const BronzeFactory: React.FC<XY> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-230 100 V-50 L-100 20 V-90 L40 20 V-120 H220 V100 Z" fill="#7a858d" stroke={K} strokeWidth="10"/><rect x="90" y="-210" width="60" height="100" fill="#606970" stroke={K} strokeWidth="9"/><rect x="-150" y="20" width="60" height="80" fill="#f6c66a" stroke={K} strokeWidth="7"/></g>;

export const MachineFailure: React.FC<XY> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle r="100" fill="#7b858d" stroke={K} strokeWidth="10"/><path d="M-80 -80 L80 80 M80 -80 L-80 80" stroke="#e0342c" strokeWidth="28" strokeLinecap="round"/><path d="M-160 -130 L-110 -90 M110 90 L160 130" stroke="#ff9a36" strokeWidth="14"/></g>;

export const SmallCity: React.FC<XY> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{[-180,-90,0,90,180].map((cx,i)=><rect key={cx} x={cx-35} y={-60-(i%3)*45} width="70" height={160+(i%3)*45} fill="#a8aeb4" stroke={K} strokeWidth="8"/> )}</g>;

export const EmptyHorizon: React.FC<XY> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-500 0 H500" stroke="#aeb7bf" strokeWidth="10" strokeDasharray="22 20"/><circle cx="-300" cy="-100" r="55" fill="#dce5ec" opacity=".7"/></g>;

export const IronRail: React.FC<XY> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-300 -20 H300 M-300 30 H300" stroke="#8b969f" strokeWidth="20"/>{Array.from({length:9},(_,i)=><rect key={i} x={-280+i*70} y="-50" width="22" height="110" fill="#795a3b" stroke={K} strokeWidth="5"/> )}</g>;

export const SpeechBubble: React.FC<XY & { text: string }> = ({ x, y, s = 1, text }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x="-190" y="-65" width="380" height="130" rx="28" fill="#fff" stroke={K} strokeWidth="9"/><path d="M-70 65 L-100 110 L-30 65" fill="#fff" stroke={K} strokeWidth="9"/><text textAnchor="middle" y="15" fontSize="42" fontWeight="900" fill={K}>{text}</text></g>;

export const CrackEffect: React.FC<XY> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 -150 L-30 -30 L60 0 L-60 60 L0 150" fill="none" stroke="#e0342c" strokeWidth="18" strokeLinecap="round"/><path d="M0 -30 L100 -100 M-60 60 L-130 120" stroke="#e0342c" strokeWidth="12"/></g>;

export const WhatIfLabOutro: React.FC<XY> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle r="150" fill="#07121e" stroke="#39f0a0" strokeWidth="10"/><text textAnchor="middle" y="-15" fontSize="52" fontWeight="900" fill="#39f0a0">WHAT IF</text><text textAnchor="middle" y="55" fontSize="42" fontWeight="900" fill="#fff">LAB</text></g>;


/* -------------------------------------------------------------------------- */
/* Enhanced close-up props: layered contour, reflected metal, moving specular. */
/* -------------------------------------------------------------------------- */

export const IronKeyDetail: React.FC<XY> = ({x,y,s=1,frame=0}) => (
 <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(frame/12)*3})`}>
  <ellipse cx="0" cy="115" rx="230" ry="32" fill={K} opacity=".32"/>
  <circle cx="-95" cy="0" r="118" fill="#303943" stroke={K} strokeWidth="18"/>
  <circle cx="-95" cy="0" r="92" fill="#8d969e" stroke="#dce5ec" strokeWidth="10"/>
  <circle cx="-95" cy="0" r="65" fill="#343a40" stroke={K} strokeWidth="12"/>
  <circle cx="-95" cy="0" r="42" fill="#101722" stroke="#cbd2d8" strokeWidth="8"/>
  <path d="M-30 -42 H260 V25 H205 V75 H150 V25 H-30 Z" fill="#8d969e" stroke={K} strokeWidth="16" strokeLinejoin="round"/>
  <path d="M-18 -28 H245 V-5 H-18 Z" fill="#e7f2fa" opacity=".55"/>
  <path d="M-20 30 H185 V52 H-20 Z" fill="#59636d" opacity=".75"/>
  <g opacity={.5+.4*Math.sin(frame/7)}><path d="M-170 -65 L-125 -88 L-78 -72 M45 -25 L145 -25" stroke="#fff" strokeWidth="10" strokeLinecap="round"/></g>
  {Array.from({length:8},(_,i)=><path key={i} d={`M${-220+i*24} ${-160+Math.sin(frame/4+i)*8} l10 -22 l10 22`} fill="#fff4b0" stroke="#ffd21f" strokeWidth="5" opacity={.45+.45*Math.sin(frame/3+i)}/>)}
 </g>
);

export const IronNailDetail: React.FC<XY> = ({x,y,s=1,frame=0}) => (
 <g transform={`translate(${x} ${y}) rotate(${-22+Math.sin(frame/15)*4}) scale(${s})`}>
  <ellipse cy="80" rx="95" ry="25" fill={K} opacity=".3"/>
  <path d="M-25 -210 L25 -210 L42 -145 L35 100 Q0 150 -35 100 L-42 -145 Z" fill="#59636d" stroke={K} strokeWidth="16"/>
  <path d="M-18 -190 L-8 -120 L-8 85" fill="none" stroke="#e7f2fa" strokeWidth="13" strokeLinecap="round"/>
  <path d="M15 -180 L25 -90 L20 65" fill="none" stroke="#303943" strokeWidth="12" strokeLinecap="round"/>
  <ellipse cy="-210" rx="75" ry="30" fill="#8d969e" stroke={K} strokeWidth="16"/>
  <ellipse cy="-215" rx="45" ry="14" fill="#dce5ec" opacity=".8"/>
  <g transform={`translate(0 ${Math.sin(frame/5)*8})`} opacity=".8"><path d="M-80 -250 L-35 -270 L0 -250 L35 -270 L80 -250" fill="none" stroke="#fff4b0" strokeWidth="10"/></g>
 </g>
);

export const IronKnifeDetail: React.FC<XY> = ({x,y,s=1,frame=0}) => (
 <g transform={`translate(${x} ${y}) rotate(${-18+Math.sin(frame/16)*2}) scale(${s})`}>
  <ellipse cx="20" cy="95" rx="220" ry="28" fill={K} opacity=".32"/>
  <path d="M-130 -40 H-15 L205 -105 Q255 -12 205 75 H-15 Z" fill="#8d969e" stroke={K} strokeWidth="18" strokeLinejoin="round"/>
  <path d="M-15 -20 L190 -88 Q215 -12 190 50 L-15 20 Z" fill="#dce5ec"/>
  <path d="M20 -2 L195 -62" stroke="#fff" strokeWidth="12" strokeLinecap="round" opacity={.5+.4*Math.sin(frame/7)}/>
  <path d="M-190 -48 H-115 L-35 -28 V28 L-115 48 H-190 Q-230 0 -190 -48 Z" fill="#7b4b2a" stroke={K} strokeWidth="16"/>
  <path d="M-180 -25 H-115 L-45 -10" stroke="#c99b61" strokeWidth="10" strokeLinecap="round"/>
  {[-150,-100].map(cx=><circle key={cx} cx={cx} cy="0" r="12" fill="#dce5ec" stroke={K} strokeWidth="6"/>)}
  <g opacity={.55}><path d="M-250 -80 l-35 -25 M-250 80 l-35 25" stroke="#ffd21f" strokeWidth="12" strokeLinecap="round"/></g>
 </g>
);

export const BronzeMapDetail: React.FC<XY> = ({x,y,s=1,frame=0}) => (
 <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(frame/25)*2})`}>
  <ellipse cy="140" rx="330" ry="45" fill={K} opacity=".3"/>
  <path d="M-300 -190 L-100 -240 L90 -170 L300 -220 V220 L90 170 L-100 240 L-300 190 Z" fill="#d5a45d" stroke={K} strokeWidth="18"/>
  <path d="M-100 -240 V240 M90 -170 V170" stroke="#8d592d" strokeWidth="14"/>
  <path d="M-260 -155 L-100 -200 L55 -130 L265 -180 V-70 L55 -15 L-100 -80 L-260 -35 Z" fill="#e8c68d" opacity=".45"/>
  <path d="M-250 30 Q-170 -100 -70 0 T110 -35 T260 20" fill="none" stroke="#4b8fba" strokeWidth="24" strokeLinecap="round"/>
  <path d="M-250 35 Q-170 -95 -70 5 T110 -30 T260 25" fill="none" stroke="#a9e3ff" strokeWidth="8" strokeLinecap="round"/>
  {Array.from({length:9},(_,i)=><g key={i} transform={`translate(${-240+i*60} ${Math.sin(frame/8+i)*12})`}><circle cy={-70+(i%3)*55} r="18" fill={i%2?'#b96b43':'#8e9da9'} stroke={K} strokeWidth="6"/><circle cy={-70+(i%3)*55} r="6" fill="#ffd21f"/></g>)}
  <path d="M-210 125 Q-80 75 40 125 T230 125" fill="none" stroke="#8b5a2b" strokeWidth="12" strokeDasharray="18 14"/>
 </g>
);

export const MeteorImpact: React.FC<XY> = ({x,y,s=1,frame=0}) => (
 <g transform={`translate(${x} ${y}) scale(${s})`}>
  <g transform={`translate(${Math.sin(frame/3)*12} ${Math.cos(frame/4)*10}) rotate(-35)`}>
   <path d="M-30 -300 L20 -235 L45 -75 L15 20 L-45 -30 L-60 -180 Z" fill="#303943" stroke={K} strokeWidth="14"/>
   <path d="M-15 -270 L25 -190 L18 -70 L-12 -20 L-35 -70 L-35 -180 Z" fill="#dce5ec" stroke="#8d969e" strokeWidth="8"/>
   <path d="M-40 -220 L-110 -330 M40 -190 L130 -285 M-20 -90 L-150 -130" stroke="#ff5a2a" strokeWidth="24" strokeLinecap="round"/>
   <path d="M-40 -220 L-110 -330 M40 -190 L130 -285" stroke="#ffd21f" strokeWidth="9" strokeLinecap="round"/>
  </g>
  <ellipse cy="160" rx="230" ry="40" fill="#e0342c" opacity={.3+.2*Math.sin(frame/5)}/>
  {Array.from({length:18},(_,i)=>{const a=i*Math.PI/9+frame/12;return <path key={i} d={`M${Math.cos(a)*120} ${Math.sin(a)*100} L${Math.cos(a)*260} ${Math.sin(a)*220}`} stroke={i%2?'#ff9a36':'#ffd21f'} strokeWidth="10" strokeLinecap="round" opacity=".7"/>;})}
 </g>
 );

export const WoodenPloughDetail: React.FC<XY> = ({x,y,s=1,frame=0}) => (
 <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(frame/20)*2})`}>
  <ellipse cy="130" rx="270" ry="36" fill={K} opacity=".28"/>
  <path d="M-250 -160 L190 130 L260 65 L-150 -210 Z" fill="#8b5a2b" stroke={K} strokeWidth="18"/>
  <path d="M-200 -145 L155 100" stroke="#c99b61" strokeWidth="15" strokeLinecap="round"/>
  <path d="M-20 -10 L190 180 L300 105 L75 -55 Z" fill="#aeb7bf" stroke={K} strokeWidth="18"/>
  <path d="M80 20 L250 130 L290 105 L110 -20 Z" fill="#dce5ec"/>
  <path d="M-120 -180 L-60 -140 M-80 -150 L-20 -110" stroke="#ffd21f" strokeWidth="12" strokeLinecap="round"/>
  <g transform={`translate(0 ${Math.sin(frame/6)*8})`}><path d="M-300 150 Q-120 90 40 150 T300 150" fill="none" stroke="#8b5a2b" strokeWidth="18" strokeDasharray="22 14"/></g>
 </g>
);

export const IronRailDetail: React.FC<XY> = ({x,y,s=1,frame=0}) => (
 <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-380 -40 L380 -40 M-380 55 L380 55" stroke={K} strokeWidth="38" strokeLinecap="round"/>
  <path d="M-380 -40 L380 -40 M-380 55 L380 55" stroke="#8d969e" strokeWidth="22" strokeLinecap="round"/>
  <path d="M-350 -40 L350 -40" stroke="#e7f2fa" strokeWidth="7" strokeLinecap="round" opacity={.5+.4*Math.sin(frame/6)}/>
  {Array.from({length:13},(_,i)=><g key={i} transform={`translate(${-340+i*57} ${Math.sin(frame/9+i)*3})`}><rect x="-18" y="-100" width="36" height="210" rx="8" fill="#795a3b" stroke={K} strokeWidth="9"/><path d="M-10 -75 V80" stroke="#c99b61" strokeWidth="7"/></g>)}
  {Array.from({length:12},(_,i)=><path key={i} d={`M${-300+i*55} -130 l20 -25 l20 25`} fill="#ffd21f" stroke={K} strokeWidth="5" opacity={.25+.5*Math.sin(frame/4+i)}/>)}
 </g>
);

export const BronzeSteamEngineDetail: React.FC<XY> = ({x,y,s=1,frame=0}) => (
 <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse cy="205" rx="350" ry="55" fill={K} opacity=".3"/>
  <rect x="-300" y="-150" width="600" height="330" rx="36" fill="#39434b" stroke={K} strokeWidth="18"/>
  <rect x="-275" y="-125" width="550" height="280" rx="26" fill="#8a9299" stroke="#cfd6dc" strokeWidth="10"/>
  <path d="M-250 -80 H250 M-250 -25 H250 M-250 30 H250" stroke="#59636d" strokeWidth="15"/>
  <circle cx="-150" cy="-10" r="125" fill="#303943" stroke={K} strokeWidth="15"/>
  <circle cx="-150" cy="-10" r="92" fill="#b96b43" stroke="#e7bd83" strokeWidth="10"/>
  <g transform={`rotate(${frame*9} -150 -10)`}><path d="M-150 -10 L-150 -100 M-150 -10 L-70 20 M-150 -10 L-230 20" stroke="#303943" strokeWidth="20" strokeLinecap="round"/><circle cx="-150" cy="-10" r="20" fill="#ffd21f" stroke={K} strokeWidth="8"/></g>
  <rect x="0" y="-110" width="140" height="230" rx="24" fill="#b96b43" stroke={K} strokeWidth="12"/><rect x="25" y="-85" width="90" height="180" rx="14" fill="#e5a078" stroke="#6b3925" strokeWidth="8"/>
  <g transform={`translate(210 ${Math.sin(frame*1.3)*50})`}><path d="M0 -170 V110" stroke={K} strokeWidth="30"/><path d="M0 -170 V110" stroke="#dce5ec" strokeWidth="15"/><rect x="-60" y="-205" width="120" height="65" rx="14" fill="#aeb7bf" stroke={K} strokeWidth="10"/></g>
  <rect x="-280" y="150" width="560" height="70" rx="20" fill="#6e4c31" stroke={K} strokeWidth="12"/>
  {[-220,220].map(cx=><g key={cx} transform={`translate(${cx} 210) rotate(${frame*7})`}><circle r="58" fill="#303943" stroke={K} strokeWidth="12"/><circle r="28" fill="#aeb7bf" stroke={K} strokeWidth="8"/>{[0,60,120].map(a=><path key={a} transform={`rotate(${a})`} d="M-45 0 H45" stroke="#dce5ec" strokeWidth="8"/>)}</g>)}
  {Array.from({length:14},(_,i)=>{const a=i*Math.PI/7+frame/4;return <path key={i} d={`M${Math.cos(a)*250} ${Math.sin(a)*150} L${Math.cos(a)*330} ${Math.sin(a)*220}`} stroke={i%2?'#ff9a36':'#ffd21f'} strokeWidth="10" strokeLinecap="round" opacity={.45+.4*Math.sin(frame/3+i)}/>;})}
  {Array.from({length:8},(_,i)=><g key={i} transform={`translate(${-170+i*48} ${-245-Math.sin(frame/7+i)*18})`} opacity=".45"><ellipse rx="45" ry="25" fill="#59636d"/><ellipse cx="25" cy="-20" rx="35" ry="22" fill="#8d969e"/></g>)}
 </g>
);
