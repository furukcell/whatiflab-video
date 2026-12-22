import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt } from './timing';
import { beats } from './scene';
import { Stage } from './Stage';
import { Meso, Silk, SimGrid } from './sets2';
import { Person } from './chars';
import { BigText, OutputCard, Bubble, clamp } from './ui';
import { BronzeMap, TradeRoute, BronzeShip, SmallCity, CrackEffect, BronzeMapDetail, IronRailDetail } from './demir';
import { BronzeAtmosphere, TinQueue, CoastBoundShip, BronzeDock, BronzeBridge, BronzeArmory, PalacePriceTag, SimulationHUD, IronShockLayer, BronzeTower } from './demir2';
import { Dust } from './fx';
import CARDS from './ciktilar.json';

const K='#0a0a0a';
const YearHUD:React.FC<{p:number}> = ({p}) => {
 const year=Math.round(500+1000*clamp(p/8));
 const stock=1-clamp(p/8);
 return <g>
  <rect x="48" y="65" width="370" height="105" rx="22" fill="#07121e" stroke="#39f0a0" strokeWidth="7"/>
  <text x="233" y="135" textAnchor="middle" fontSize="30" fontWeight="700" fill="#39f0a0" opacity=".42" fontFamily="monospace">YIL {year}</text>
  <rect x="710" y="70" width="320" height="62" rx="18" fill="#07121e" stroke="#ff5a4a" strokeWidth="6"/>
  <text x="870" y="113" textAnchor="middle" fontSize="22" fontWeight="700" fill="#ff5a4a" opacity=".4>KALAY STOĞU</text>
  <rect x="710" y="145" width="320" height="38" rx="14" fill="#252a32" stroke={K} strokeWidth="5"/>
  <rect x="716" y="151" width={308*stock} height="26" rx="10" fill="#e0342c"/>
  {p>5&&<text x="870" y="230" textAnchor="middle" fontSize="24" fontWeight="700" fill="#ff5a4a" opacity=".4>KRİTİK!</text>}
 </g>;
};

/** 500–1500 yıllarında birbirinden kopuk şehirleri, kıyı ekonomisini ve bronz bağlantılarını canlandırır. */
const TradeEraLayers:React.FC<{frame:number;n:number;p:number}> = ({frame,n,p})=>(
 <g>
  <BronzeAtmosphere frame={frame} mode={n===5?'war':'sunset'} p={p}/>
  {n===1&&<g>
   <BronzeMapDetail x={540} y={1000} s={.95} frame={frame}/>
   <BronzeBridge x={540} y={1340} s={.58} frame={frame} fracture={.08}/>
   <BronzeTower x={220} y={1420} s={.42} frame={frame}/>
   <BronzeTower x={860} y={1420} s={.42} frame={frame}/>
  </g>}
  {n===2&&<g>
   <TinQueue x={540} y={1510} s={.82} frame={frame} price={.4}/>
   <PalacePriceTag x={540} y={860} s={.62} frame={frame} price="KUYRUK: 1000 KİŞİ"/>
   
   
  </g>}
  {n===3&&<g>
   <BronzeArmory x={540} y={1290} s={.72} frame={frame}/>
   <IronRailDetail x={540} y={1120} s={.52} frame={frame}/>
   <g opacity={.5}><path d="M-40 760 L1120 1240 M1120 760 L-40 1240" stroke="#e0342c" strokeWidth="22"/></g>
   
  </g>}
  {n===4&&<g>
   <BronzeMapDetail x={540} y={1020} s={.92} frame={frame}/>
   <BronzeTower x={220} y={1450} s={.45} frame={frame} breach={.15}/>
   <BronzeTower x={860} y={1450} s={.45} frame={frame} breach={.15}/>
   <BronzeBridge x={540} y={1370} s={.52} frame={frame} fracture={clamp(p/3)}/>
   
  </g>}
  {n===5&&<g>
   <CoastBoundShip x={540} y={1330} s={.78} frame={frame} range={.22}/>
   <BronzeDock x={540} y={1460} s={.58} frame={frame}/>
   <g transform={`translate(540 760) rotate(${Math.sin(frame/8)*4})`}><rect x="-260" y="-80" width="520" height="160" rx="22" fill="#1b2734" stroke={K} strokeWidth="10"/><text textAnchor="middle" y="22" fontSize="54" fontWeight="900" fill="#ff5a4a">MENZİL: KIYI</text></g>
  </g>}
  {n===7&&<g>
   <BronzeArmory x={540} y={1280} s={.78} frame={frame}/>
   <PalacePriceTag x={540} y={850} s={.58} frame={frame} price="KESKİ: MAAŞIN %50'Sİ"/>
   <Person x={240} y={1560} s={.75} frame={frame} act="wave" shirt="#8b4a32" hat="egypt"/>
   <Person x={850} y={1560} s={.75} frame={frame} act="shrug" shirt="#b58b4a" hat="hood" flip/>
   
  </g>}
  {n===8&&<g>
   <TinQueue x={540} y={1500} s={.75} frame={frame} price={clamp(p/2)}/>
   <BronzeBridge x={540} y={1320} s={.55} frame={frame} fracture={.65}/>
   
   <Dust frame={frame} n={30} col="#d5a45d" op={.48} speed={1.4}/>
  </g>}
  {n===8&&<g>
   <BronzeArmory x={540} y={1300} s={.58} frame={frame}/>
   <PalacePriceTag x={540} y={850} s={.58} frame={frame} price="KESKİ: MAAŞIN %50'Sİ"/>
   
  </g>}
 </g>
);

export const Scene5:React.FC<{t:number;frame:number;s:number;e:number}> = ({t,frame,s}) => {
 const {n,p,at}=beats('s5',t,s);
 const title=(txt:string,col='#ffd21f')=><BigText t={t} start={at(n)+0.22} end={at(n+1)} y={340} lines={[[{t:txt,c:col}]]} base={90}/>;
 return <AbsoluteFill>
  <Stage frame={frame} zoom={1.08+Math.min(p*0.01,0.1)} cy={1470} shake={n===4?Math.sin(frame*3)*6:0}>
   {n<=2?<Silk frame={frame}/>:n<=7?<Meso frame={frame}/>:<SimGrid frame={frame} tint="#39f0a0"/>}
   <YearHUD p={p}/>
   {n===1&&<g>
    <BronzeMap x={540} y={940} s={1.45}/><TradeRoute x={540} y={1080} s={1.25}/>
    <SmallCity x={210} y={1430} s={0.65}/><SmallCity x={850} y={1430} s={0.65}/>
    
   </g>}
   {n===2&&<g>
    <TinQueue x={540} y={1510} s={.82} frame={frame} price={.35}/>
    <PalacePriceTag x={540} y={860} s={.62} frame={frame} price="KALAY KUYRUĞU"/>
    
    
   </g>}
   {n===3&&<g>
    <BronzeArmory x={540} y={1290} s={.72} frame={frame}/>
    <IronRailDetail x={540} y={1120} s={.52} frame={frame}/>
    <BronzeShip x={540} y={1500} s={.62} frame={frame}/>
    
    
   </g>}
   {n===4&&<g>
    <BronzeMapDetail x={540} y={1020} s={.92} frame={frame}/>
    <BronzeTower x={220} y={1450} s={.45} frame={frame} breach={.15}/>
    <BronzeTower x={860} y={1450} s={.45} frame={frame} breach={.15}/>
    <BronzeBridge x={540} y={1370} s={.52} frame={frame} fracture={clamp(p/3)}/>
    
    
   </g>}
   {n===5&&<g>
    <CoastBoundShip x={540} y={1330} s={.78} frame={frame} range={.22}/>
    <BronzeDock x={540} y={1460} s={.58} frame={frame}/>
    <BronzeBridge x={540} y={1260} s={.48} frame={frame} fracture={clamp(p/3)}/>
    
    
   </g>}
   {n===6&&<g>
    <CoastBoundShip x={540} y={1330} s={.7} frame={frame} range={.08}/>
    <BronzeDock x={540} y={1460} s={.52} frame={frame}/>
    <PalacePriceTag x={540} y={850} s={.62} frame={frame} price="OKYANUS: ÇOK PAHALI"/>
    
    
   </g>}
   {n===7&&<g>
    <Person x={260} y={1620} s={1.8} frame={frame} act="wave" shirt="#8b4a32" hat="egypt" mustache/>
    
    <BronzeArmory x={540} y={1320} s={.58} frame={frame}/>
    <Bubble x={350} y={720} lines={["O BRONZ KESKİYİ","DİKKATLİ KULLAN!"]} p={(p-0.1)/0.35} w={520} fs={44}/>
    
   </g>}
   {n===8&&<g>
    <Person x={260} y={1620} s={1.8} frame={frame} act="shrug" shirt="#3da86b" hat="straw"/>
    
    <PalacePriceTag x={540} y={850} s={.62} frame={frame} price="MAAŞIN %50'Sİ"/>
    <Bubble x={760} y={1250} lines={["MAAŞIMIN YARISI","KESKİYE GİDİYOR!"]} p={(p-0.1)/0.35} w={570} fs={42}/>
    
    
   </g>}
  </Stage>
  {n===2&&}
  {n===6&&}
  {n===8&&}
  {n===1&&title('BİN YIL GEÇTİ','#39f0a0')}
  {n===2&&title('HÂLÂ AYNI KALAY KUYRUĞU','#ff5a4a')}
  {n===3&&title('GERÇEK TARİHTE BÜYÜK İMPARATORLUKLAR','#fff')}
  {n===4&&title('ŞEHİRLER KOPUK','#ff5a4a')}
  {n===5&&title('GEMİ YAPIMI YAVAŞ','#ff9a36')}
  {n===6&&title('OKYANUS AŞMAK PAHALI','#ff5a4a')}
  
  undefined
  <OutputCard t={t} at={cardAt('s5')} rows={(CARDS as any).s5}/>
 </AbsoluteFill>;
};
