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
