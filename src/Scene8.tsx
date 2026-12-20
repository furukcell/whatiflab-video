import React from 'react';
import { AbsoluteFill } from 'remotion';
import { beats, lerp } from './scene';
import { cardAt } from './timing';
import { Stage } from './Stage';
import { SimGrid, Street } from './sets2';
import { Person } from './chars';
import { BigText, Chip, Bubble, OutputCard, clamp, easeOut } from './ui';
import CARDS from './ciktilar.json';
import { IronRail, WoodenPlough, IronKey, IronKnife, IronNail, WhatIfLabOutro, EmptyHorizon, MeteorDagger, IronRailDetail, WoodenPloughDetail, IronKeyDetail, IronNailDetail, IronKnifeDetail, BronzeMapDetail } from './demir';
import { BronzeAtmosphere, TinyWorld, BronzeBridge, GhostInfrastructure, BronzeArmory, BronzeCasting, MetalFlare, IronShockLayer, Dust, ImpactLabel, BronzeTower, SimulationCornerBadge } from './demir2';
import { Stamp, Glitch } from './fx';

const K='#0a0a0a';
const FONT="Inter,'DejaVu Sans',sans-serif";
const Label:React.FC<{x:number;y:number;txt:string;s?:number;c?:string}>=({x,y,txt,s=60,c='#ffd21f'})=><text x={x} y={y} textAnchor="middle" fontSize={s} fontWeight="900" fill={c} stroke={K} strokeWidth="10" paintOrder="stroke fill" fontFamily={FONT}>{txt}</text>;


/** Final parallax: dünya ufku, sıcak bronz ışık ve kamera pullback sırasında yıldız tozu. */
const FinaleAtmosphere:React.FC<{frame:number;n:number;p:number}> = ({frame,n,p})=>(
 <g>
  <BronzeAtmosphere frame={frame} mode={n>=6?'night':'sunset'} p={p}/>
  <g opacity=".22">
   <path d={`M0 ${1280+Math.sin(frame/35)*20} L180 1040 L350 1200 L540 980 L780 1180 L1080 1020 V1540 H0 Z`} fill="#493324"/>
   <path d={`M0 ${1450+Math.cos(frame/30)*22} L240 1280 L430 1400 L680 1260 L900 1400 L1080 1300 V1700 H0 Z`} fill="#120f13"/>
  </g>
  {Array.from({length:26},(_,i)=><g key={i} transform={`translate(${(i*197+frame*.35)%1080} ${150+(i*97)%900+Math.sin(frame/13+i)*18})`} opacity={.25+.3*Math.sin(frame/6+i)}>
   <circle r={3+i%4*2} fill="#ffd21f"/>
   <path d="M-12 0 H12 M0 -12 V12" stroke="#fff4b0" strokeWidth="3"/>
  </g>)}
  <Dust frame={frame} n={30} col="#d5a45d" op={.42} speed={.7}/>
  <rect width="1080" height="1920" fill="#000" opacity={.08+.06*Math.sin(frame/8)}/>
 </g>
);

/** Final closeup sequence: nail/plough/rail each receive macro lens and bright edge highlights. */
const FinaleBeatLayers:React.FC<{frame:number;n:number;p:number}> = ({frame,n,p})=>(
 <g>
  {n===1&&<g>
   <IronKeyDetail x={540} y={1050} s={.8} frame={frame}/>
   <MetalFlare x={540} y={1050} frame={frame} strength={.9}/>
   <BronzeMapDetail x={540} y={1350} s={.5} frame={frame}/>
   <ImpactLabel x={540} y={720} s={.62} frame={frame} txt="BİR METAL" col="#ffd21f"/>
  </g>}
  {n===2&&<g>
   <WoodenPloughDetail x={540} y={1170} s={.78} frame={frame}/>
   <BronzeBridge x={540} y={1390} s={.5} frame={frame} fracture={.15}/>
   <Person x={250} y={1600} s={.72} frame={frame} act="hold" shirt="#8b5a2b" hat="straw"/>
   <Person x={830} y={1600} s={.72} frame={frame} act="think" shirt="#3a3a52" hat="hood" flip/>
   <Dust frame={frame} n={28} col="#d5a45d" op={.4} speed={1}/>
  </g>}
  {n===3&&<g>
   <IronRailDetail x={540} y={1320} s={.9} frame={frame}/>
   <IronKnifeDetail x={540} y={930} s={.62} frame={frame}/>
   <MetalFlare x={540} y={930} frame={frame} strength={.85}/>
   <GhostInfrastructure x={540} y={1080} s={.48} frame={frame} vanish={.9}/>
   <Stamp p={p} txt="YOK!" x={540} y={720} col="#e0342c" rot={-8}/>
  </g>}
  {n===4&&<g>
   <IronNailDetail x={260} y={1180} s={.7} frame={frame}/>
   <IronKeyDetail x={540} y={1180} s={.62} frame={frame}/>
   <IronKnifeDetail x={820} y={1180} s={.58} frame={frame}/>
   <BronzeCasting x={540} y={1480} s={.52} frame={frame} pour={clamp(p/2)}/>
   <ImpactLabel x={540} y={720} s={.6} frame={frame} txt="MEDENİYET" col="#ff9a36"/>
  </g>}
  {n===5&&<g>
   <g transform={`translate(540 980) scale(${1.1-clamp(p/3)*.45})`}><IronNailDetail x={0} y={0} s={.8} frame={frame}/></g>
   <g transform={`translate(540 1200) scale(${1.1-clamp(p/3)*.45})`}><WoodenPloughDetail x={0} y={0} s={.55} frame={frame}/></g>
   <g transform={`translate(540 1420) scale(${1.1-clamp(p/3)*.45})`}><IronRailDetail x={0} y={0} s={.52} frame={frame}/></g>
   <MetalFlare x={540} y={980} frame={frame} strength={.75}/>
  </g>}
  {n===6&&<g>
   <TinyWorld x={540} y={1100} s={.9} frame={frame} zoom={.8+clamp(p/3)*.45}/>
   <g opacity={.65}><path d="M-30 700 L1110 1280 M1110 700 L-30 1280" stroke="#ffd21f" strokeWidth="10"/></g>
   <Dust frame={frame} n={50} col="#fff4b0" op={.5} speed={1.2} up/>
   <ImpactLabel x={540} y={720} s={.58} frame={frame} txt="KÜÇÜK PARÇALAR" col="#39f0a0"/>
  </g>}
  {n===7&&<g>
   <g transform={`translate(540 950) scale(${.8+clamp(p/3)*.3})`}><TinyWorld x={0} y={0} s={.65} frame={frame} zoom={.85}/></g>
   <g transform={`translate(540 1420) scale(${1+.08*Math.sin(frame/7)})`}><WhatIfLabOutro x={0} y={0} s={1.15}/></g>
   <Stamp p={p} txt="WHAT IF LAB" x={540} y={720} col="#39f0a0" rot={-5}/>
   <Glitch frame={frame}/>
   <Dust frame={frame} n={36} col="#39f0a0" op={.45} speed={1.2}/>
  </g>}
 </g>
);

/** Final ekranın imza grafiği: alt çizgi, vinyet, titreşen logo çerçevesi. */
const FinaleBrand:React.FC<{frame:number;p:number}> = ({frame,p})=>(
 <g>
  <circle cx="540" cy="900" r={330+Math.sin(frame/8)*12} fill="none" stroke="#39f0a0" strokeWidth="8" strokeDasharray="24 18" opacity={.65}/>
  <circle cx="540" cy="900" r={285+Math.sin(frame/9)*8} fill="none" stroke="#ffd21f" strokeWidth="4" strokeDasharray="10 24" opacity={.4}/>
  <path d={`M180 ${1510+Math.sin(frame/7)*8} H900`} stroke="#39f0a0" strokeWidth="12" strokeLinecap="round"/>
  <path d="M250 1545 H830" stroke="#ffd21f" strokeWidth="5" strokeDasharray="18 12"/>
  {Array.from({length:12},(_,i)=><circle key={i} cx={180+i*75} cy={1510+Math.sin(frame/5+i)*16} r={5+i%3*2} fill="#ffd21f" opacity={.35+.4*Math.sin(frame/4+i)}/>)}
  <rect width="1080" height="1920" fill="#000" opacity={clamp(p/2)*.12}/>
 </g>
);


/** Final üçlü macro-cut: çivi → saban → ray, ayrı çerçeveler ve lens sweep ile hızlı kesmeler. */
const MacroCutPanels:React.FC<{frame:number;p:number}> = ({frame,p})=>(
 <g>
  {[
   {x:180,at:0.05,label:'ÇİVİ',col:'#aeb7bf'},
   {x:540,at:0.42,label:'SABAN',col:'#c58b4a'},
   {x:900,at:0.78,label:'RAY',col:'#8d969e'},
  ].map((item,i)=>{
   const reveal=clamp((p-item.at)/.35);
   const pulse=1+.025*Math.sin(frame/4+i);
   return <g key={item.label} transform={`translate(${item.x} 1080) scale(${(.72+.28*easeOut(reveal))*pulse})`} opacity={reveal}>
    <rect x="-155" y="-320" width="310" height="640" rx="32" fill="#07121e" stroke={K} strokeWidth="18"/>
    <rect x="-130" y="-295" width="260" height="590" rx="24" fill="#1b2734" stroke={item.col} strokeWidth="10"/>
    <path d="M-115 -260 H115" stroke="#ffd21f" strokeWidth="8" strokeLinecap="round"/>
    {i===0&&<IronNailDetail x={0} y={0} s={.58} frame={frame}/>}
    {i===1&&<WoodenPloughDetail x={0} y={0} s={.52} frame={frame}/>}
    {i===2&&<IronRailDetail x={0} y={0} s={.48} frame={frame}/>}
    <text textAnchor="middle" y="250" fontSize="48" fontWeight="900" fill={item.col} stroke={K} strokeWidth="7" paintOrder="stroke fill">{item.label}</text>
    <circle cx="0" cy="-240" r={14+Math.sin(frame/3+i)*4} fill="#fff4b0" stroke="#ffd21f" strokeWidth="6"/>
    <path d={`M-100 -170 L100 170`} stroke="#fff" strokeWidth="8" opacity={.08+.08*Math.sin(frame/5+i)}/>
   </g>;
  })}
  <path d={`M180 1080 Q540 ${900+Math.sin(frame/8)*30} 900 1080`} fill="none" stroke="#ffd21f" strokeWidth="12" strokeDasharray="24 18" opacity={clamp(p/2)*.7}/>
  <g opacity={.3+.4*Math.sin(frame/4)}>
   <path d="M0 1080 H1080" stroke="#fff4b0" strokeWidth="3"/>
   <path d="M0 1090 H1080" stroke="#ffd21f" strokeWidth="12"/>
  </g>
  {Array.from({length:18},(_,i)=>{
   const x=(i*61+frame*6)%1080;
   const y=960+Math.sin(frame/6+i)*100;
   return <path key={i} d={`M${x-18} ${y} L${x+18} ${y}`} stroke="#fff4b0" strokeWidth="6" strokeLinecap="round" opacity={.2+.5*Math.sin(frame/3+i)}/>;
  })}
 </g>
);

/** Outro pullback ring: camera retreats from the three material clues into a globe-scale idea. */
const PullbackRings:React.FC<{frame:number;p:number}> = ({frame,p})=>(
 <g>
  <circle cx="540" cy="1100" r={180+clamp(p/2)*360+Math.sin(frame/8)*10} fill="none" stroke="#39f0a0" strokeWidth="8" strokeDasharray="26 18" opacity={.4+.3*Math.sin(frame/7)}/>
  <circle cx="540" cy="1100" r={150+clamp(p/2)*260} fill="none" stroke="#ffd21f" strokeWidth="5" strokeDasharray="10 20" opacity=".3"/>
  <path d={`M540 500 V${1700-clamp(p/2)*350} M180 1100 H${900+clamp(p/2)*180}`} stroke="#39f0a0" strokeWidth="6" strokeDasharray="18 18" opacity=".3"/>
  {Array.from({length:16},(_,i)=>{const a=i*Math.PI/8+frame/90;return <g key={i} transform={`translate(${540+Math.cos(a)*(250+clamp(p/2)*340)} ${1100+Math.sin(a)*(250+clamp(p/2)*340)})`} opacity={.35+.4*Math.sin(frame/5+i)}><circle r="8" fill="#ffd21f"/><path d="M-15 0 H15 M0 -15 V15" stroke="#fff4b0" strokeWidth="4"/></g>;})}
 </g>
);


/** Final sözü tam olarak serinin mottosuyla kapanır; kelime vurgusu animasyonlu. */
const FinaleTagline:React.FC<{frame:number;p:number}> = ({frame,p})=>(
 <g transform={`translate(540 1660) scale(${.85+.15*easeOut(p/1.4)})`} opacity={clamp(p/1.2)}>
  <rect x="-490" y="-115" width="980" height="210" rx="34" fill="#07121e" stroke="#39f0a0" strokeWidth="10"/>
  <text textAnchor="middle" y="-35" fontSize="46" fontWeight="900" fill="#fff" stroke={K} strokeWidth="8" paintOrder="stroke fill">BİR KÜÇÜK DEĞİŞİKLİK,</text>
  <text textAnchor="middle" y="45" fontSize="54" fontWeight="900" fill="#39f0a0" stroke={K} strokeWidth="8" paintOrder="stroke fill">BAMBAŞKA BİR DÜNYA.</text>
  <path d={`M-420 75 H${-420+840*clamp(p/2)}`} stroke="#ffd21f" strokeWidth="12" strokeLinecap="round"/>
  <circle cx={420*Math.sin(frame/8)} cy="75" r="12" fill="#fff4b0" stroke="#ffd21f" strokeWidth="6"/>
 </g>
);


const OutroLensFlare:React.FC<{frame:number}> = ({frame})=><g opacity={.3+.45*Math.sin(frame/4)}>
 <path d="M0 900 H1080 M540 0 V1920" stroke="#39f0a0" strokeWidth="5"/>
 <path d="M180 900 H900" stroke="#fff4b0" strokeWidth="16" strokeLinecap="round"/>
 <circle cx={540+Math.sin(frame/6)*220} cy="900" r="24" fill="#fff" stroke="#ffd21f" strokeWidth="10"/>
 <circle cx={540+Math.sin(frame/6)*220} cy="900" r="80" fill="#ffd21f" opacity=".12"/>
 <path d={`M${540+Math.sin(frame/6)*220-100} 900 L${540+Math.sin(frame/6)*220+100} 900`} stroke="#fff" strokeWidth="28" strokeLinecap="round"/>
</g>;

export const Scene8:React.FC<{t:number;frame:number;s:number;e:number}>=({t,frame,s})=>{
 const {n,p,at,dur}=beats('s8',t,s);
 const zoom=n>=6?1.25-clamp(p/3)*.22:1.08+Math.min(p*0.01,0.16);
 return <AbsoluteFill>
  <Stage frame={frame} zoom={zoom} cy={n>=6?960:1450} shake={n===3&&p<.3?Math.sin(frame*4)*10:n===4&&p<.25?Math.sin(frame*4)*12:n===7&&p<.2?Math.sin(frame*3)*8:0}>
   <SimulationCornerBadge frame={frame}/><FinaleAtmosphere frame={frame} n={n} p={p}/>{n<3?<Street frame={frame}/>:<SimGrid frame={frame} tint="#39f0a0"/>}
   {n===1&&<g>
    <EmptyHorizon x={540} y={1250} s={1.5}/>
    <Person x={260} y={1620} s={1.8} frame={frame} act="think" shirt="#3da86b" hat="straw"/>
    <Person x={820} y={1620} s={1.8} frame={frame} act="shrug" shirt="#3a3a52" hat="top" flip/>
    <Bubble x={540} y={700} lines={["DEMİR OLMASAYDI…","NE DEĞİŞİRDİ?"]} p={(p-0.15)/0.35} w={760} fs={58}/>
    <g transform={`translate(540 980) rotate(${Math.sin(frame/5)*8})`}><IronKey x={0} y={0} s={1.6}/></g>
    <Label x={540} y={1360} txt="BİR ANAHTAR…"/>
    <Chip txt="KÜÇÜK PARÇA, BÜYÜK ETKİ" at={at(1)+0.3} t={t} x={540} y={430} size={46} col="#39f0a0"/>
   </g>}
   {n===2&&<g>
    <WoodenPloughDetail x={540} y={1120} s={.72} frame={frame}/>
    <Person x={250} y={1620} s={1.8} frame={frame} act="hold" shirt="#8b5a2b" hat="straw"/>
    <Person x={830} y={1620} s={1.8} frame={frame} act="wave" shirt="#3a3a52" hat="hood" flip/>
    <Bubble x={350} y={700} lines={["TARIM VAR.","ŞEHİRLER VAR."]} p={(p-0.1)/0.35} w={520} fs={52}/>
    <Bubble x={760} y={1120} lines={["İNSANLAR HÂLÂ","SAVAŞIYOR, GÜLÜYOR."]} p={(p-0.5)/0.35} w={600} fs={42}/>
    <Chip txt="HAYAT DEVAM EDİYOR" at={at(2)+0.25} t={t} x={540} y={430} size={48} col="#39f0a0"/>
   </g>}
   {n===3&&<g>
    <EmptyHorizon x={540} y={1250} s={1.5}/>
    <GhostInfrastructure x={540} y={1260} s={.72} frame={frame} vanish={1}/>
    <BronzeTower x={220} y={1450} s={.42} frame={frame}/>
    <BronzeTower x={860} y={1450} s={.42} frame={frame}/>
    <Stamp p={p} txt="YOK!" x={540} y={720} col="#e0342c" rot={-8}/>
    <Chip txt="GÖĞE UZANAN YAPI YOK" at={at(3)+0.25} t={t} x={540} y={430} size={48} col="#ff5a4a"/>
   </g>}
   {n===4&&<g>
    <MeteorDagger x={540} y={1040} s={1.35}/>
    <IronKeyDetail x={260} y={1260} s={.52} frame={frame}/>
    <IronNailDetail x={820} y={1260} s={.52} frame={frame}/>
    <BronzeCasting x={540} y={1480} s={.5} frame={frame} pour={clamp(p/2)}/>
    <Bubble x={540} y={650} lines={["MEDENİYETİN KADERİ","METALİN SERTLİĞİNE BAĞLI."]} p={(p-0.1)/0.4} w={840} fs={48}/>
   </g>}
   {n===5&&<g>
    <IronNailDetail x={260} y={1080} s={.58} frame={frame}/>
    <WoodenPloughDetail x={540} y={1180} s={.55} frame={frame}/>
    <IronRailDetail x={820} y={1280} s={.48} frame={frame}/>
    <MetalFlare x={260} y={1080} frame={frame} strength={.75}/>
    <MetalFlare x={540} y={1180} frame={frame} strength={.65}/>
    <MetalFlare x={820} y={1280} frame={frame} strength={.6}/>
    <Chip txt="BİR ÇİVİ • BİR SABAN • BİR RAY" at={at(5)+0.25} t={t} x={540} y={430} size={46} col="#39f0a0"/>
   </g>}
   {n===6&&<g>
    <g transform={`translate(540 980) scale(${.82+clamp(p/2)*.25})`}><TinyWorld x={0} y={0} s={.75} frame={frame} zoom={.85}/></g>
    <ImpactLabel x={540} y={700} s={.62} frame={frame} txt="KÜÇÜK PARÇALAR" col="#39f0a0"/>
    <Chip txt="DÜNYAYI ONLAR TAŞIYOR" at={at(6)+0.25} t={t} x={540} y={430} size={50} col="#fff"/>
    <Dust frame={frame} n={42} col="#fff4b0" op={.5} speed={1.2} up/>
   </g>}
   <FinaleBeatLayers frame={frame} n={n} p={p}/>
   {n===5&&<MacroCutPanels frame={frame} p={p}/>}
   {(n===6||n===7)&&<PullbackRings frame={frame} p={p}/>} 
   {n>=7&&<g>
    <g transform={`translate(540 900) scale(${1+0.1*Math.sin(frame/8)})`}><WhatIfLabOutro x={0} y={0} s={1.8}/></g>
    <Label x={540} y={1320} txt="ABONE OL • YENİ EVRENLER" s={48} c="#39f0a0"/>
   </g>}
  </Stage>
  {n===3&&<IronShockLayer frame={frame} t={t} p={p} scene={8} stamp="YOK!" hot/>}
  {n===7&&<IronShockLayer frame={frame} t={t} p={p} scene={8} stamp="WHAT IF LAB"/>}
  {n===1&&<BigText t={t} start={at(1)+0.2} end={at(2)} y={330} lines={[[{t:'BİR ',c:'#fff'},{t:'METALİN YOKLUĞU',c:'#39f0a0'}]]}/>} 
  {n===3&&<BigText t={t} start={at(3)+0.2} end={at(4)} y={330} lines={[[{t:'GÖĞE ',c:'#fff'},{t:'UZANAN YOK',c:'#ff5a4a'}]]}/>} 
  {n===7&&<BigText t={t} start={at(7)+0.2} end={at(7)+3} y={330} lines={[[{t:'WHAT IF LAB',c:'#39f0a0'}]]}/>} 
  {n===7&&<><FinaleTagline frame={frame} p={p}/><svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,pointerEvents:'none'}}><OutroLensFlare frame={frame}/></svg></>}  
  <OutputCard t={t} at={cardAt('s8')} rows={(CARDS as any).s8}/>
 </AbsoluteFill>;
};
