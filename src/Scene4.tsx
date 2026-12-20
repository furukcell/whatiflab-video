import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt } from './timing';
import { beats } from './scene';
import { Stage } from './Stage';
import { Meso, Silk, SimGrid } from './sets2';
import { Person } from './chars';
import { BigText, Chip, OutputCard, Bubble, clamp } from './ui';
import { BronzeSword, BronzeMap, WoodenPlough, TradeRoute, SmallCity, CrackEffect, BronzeMapDetail, WoodenPloughDetail } from './demir';
import { BronzeAtmosphere, BronzeLegion, BronzeShield, ArrowVolley, BronzeForest, BronzeBridge, BronzeTower, BronzeNightVillage, SimulationHUD, IronShockLayer, ImpactLabel } from './demir2';
import { Stamp, Dust } from './fx';
import CARDS from './ciktilar.json';

const K = '#0a0a0a';
const YearHUD: React.FC<{p:number; frame:number}> = ({p,frame}) => {
 const year=Math.round(100+400*clamp(p/8));
 const stock=1-clamp(p/8);
 return <g>
  <rect x="48" y="65" width="370" height="105" rx="22" fill="#07121e" stroke="#39f0a0" strokeWidth="7"/>
  <text x="233" y="135" textAnchor="middle" fontSize="54" fontWeight="900" fill="#39f0a0" fontFamily="monospace">YIL {year}</text>
  <rect x="710" y="70" width="320" height="62" rx="18" fill="#07121e" stroke="#ff5a4a" strokeWidth="6"/>
  <text x="870" y="113" textAnchor="middle" fontSize="32" fontWeight="900" fill="#ff5a4a">KALAY STOĞU</text>
  <rect x="710" y="145" width="320" height="38" rx="14" fill="#252a32" stroke={K} strokeWidth="5"/>
  <rect x="716" y="151" width={308*stock} height="26" rx="10" fill="#e0342c"/>
  {p>5&&<text x="870" y="230" textAnchor="middle" fontSize="40" fontWeight="900" fill="#ff5a4a">KRİTİK!</text>}
 </g>;
};

/** Savaş tozu atmosferi ve parallax surlar; kırmızı/amber ışık her beat'e nefes verir. */
const WarAtmosphereLayers:React.FC<{frame:number;n:number;p:number}> = ({frame,n,p})=>(
 <g>
  <BronzeAtmosphere frame={frame} mode="war" p={p}/>
  <g opacity=".28">
   <path d={`M0 ${1180+Math.sin(frame/35)*20} L170 980 L360 1160 L560 920 L820 1140 L1080 1000 V1520 H0 Z`} fill="#382a25"/>
   <path d={`M0 ${1350+Math.cos(frame/30)*22} L240 1180 L440 1320 L660 1140 L900 1320 L1080 1200 V1640 H0 Z`} fill="#241c1a"/>
  </g>
  <BronzeNightVillage x={540} y={1590} s={.38} frame={frame} lamp={.15}/>
  <Dust frame={frame} n={34} col="#c9b49b" op={.48} speed={1.3} up/>
  {Array.from({length:16},(_,i)=><path key={i} d={`M${i*72} ${480+Math.sin(frame/8+i)*35} l60 -25`} stroke="#ff9a36" strokeWidth="7" opacity={.2+.2*Math.sin(frame/5+i)}/>)}
 </g>
);

/** Savaş/orman beat'leri için derin aksiyon ekleri: mızraklar, oklar, kalkanlar ve yıkılan sur. */
const WarBeatLayers:React.FC<{frame:number;n:number;p:number}> = ({frame,n,p})=>(
 <g>
  {n===1&&<g>
   <BronzeLegion x={540} y={1490} s={.58} frame={frame} count={5}/>
   <BronzeShield x={240} y={1180} s={.58} frame={frame}/>
   <BronzeShield x={840} y={1180} s={.58} frame={frame}/>
   <BronzeTower x={540} y={1080} s={.48} frame={frame}/>
  </g>}
  {n===2&&<g>
   <BronzeMapDetail x={540} y={1030} s={.9} frame={frame}/>
   <ArrowVolley x={540} y={1000} s={.82} frame={frame} progress={clamp(p/2.2)}/>
   <BronzeShield x={300} y={1300} s={.48} frame={frame} hit={clamp(p/2)}/>
   <BronzeShield x={780} y={1300} s={.48} frame={frame} hit={clamp(p/2)}/>
   <Stamp p={p} txt="YOK!" x={540} y={740} col="#e0342c" rot={-9}/>
  </g>}
  {n===3&&<g>
   <BronzeLegion x={540} y={1530} s={.65} frame={frame} count={3} alarm/>
   <BronzeShield x={540} y={1050} s={.82} frame={frame}/>
   <ImpactLabel x={540} y={760} s={.65} frame={frame} txt="PAHALI" col="#e0342c" scaleIn={.85+.1*Math.sin(frame/5)}/>
  </g>}
  {n===4&&<g>
   <BronzeTower x={540} y={1220} s={.72} frame={frame} breach={clamp(p/3)}/>
   <BronzeLegion x={540} y={1510} s={.52} frame={frame} count={4}/>
   <Dust frame={frame} n={32} col="#c9b49b" op={.65} speed={1.7} up/>
  </g>}
  {n===5&&<g>
   <BronzeMapDetail x={540} y={1040} s={.92} frame={frame}/>
   <ArrowVolley x={540} y={1110} s={.65} frame={frame} progress={clamp(p/3)} reverse/>
   <BronzeBridge x={540} y={1420} s={.52} frame={frame} fracture={clamp(p/3)}/>
  </g>}
  {n===8&&<g>
   <SmallCity x={540} y={1050} s={.9}/>
   <Person x={260} y={1530} s={1.1} frame={frame} act="think" shirt="#c58b4a" hat="hood"/>
   <Person x={820} y={1530} s={1.1} frame={frame} act="shrug" shirt="#3d7be0" hat="turban"/>
   <ImpactLabel x={540} y={760} s={.55} frame={frame} txt="NÜFUS: SINIRLI" col="#e0342c"/>
  </g>}
  {n===7&&<g>
   <BronzeForest x={540} y={1400} s={.65} frame={frame} cut={.25}/>
   <BronzeTower x={540} y={1200} s={.55} frame={frame} breach={.2}/>
   <g opacity={.55}><path d="M-30 760 L1110 1280 M1110 760 L-30 1280" stroke="#e0342c" strokeWidth="22"/></g>
  </g>}
  {n===9&&<g>
   <BronzeMapDetail x={540} y={1000} s={.95} frame={frame}/>
   <ArrowVolley x={540} y={1050} s={.85} frame={frame} progress={clamp(p/2.4)}/>
   <BronzeShield x={220} y={1300} s={.5} frame={frame}/>
   <BronzeShield x={860} y={1300} s={.5} frame={frame} hit={clamp(p/2)}/>
   <Stamp p={p} txt="MADEN!" x={540} y={700} col="#e0342c" rot={-8}/>
  </g>}
  {n>=9&&<g>
   <BronzeBridge x={540} y={1320} s={.72} frame={frame} fracture={clamp(p/2)}/>
   <BronzeTower x={540} y={1160} s={.55} frame={frame} breach={clamp(p/2)}/>
   <Dust frame={frame} n={30} col="#c9b49b" op={.5} speed={1.5} up/>
  </g>}
 </g>
);

export const Scene4: React.FC<{t:number;frame:number;s:number;e:number}> = ({t,frame,s}) => {
 const {n,p,at}=beats('s4',t,s);
 const title=(txt:string,col='#ffd21f')=><BigText t={t} start={at(n)+0.22} end={at(n+1)} y={340} lines={[[{t:txt,c:col}]]} base={100}/>;
 return <AbsoluteFill>
  <Stage frame={frame} zoom={1.08+Math.min(p*0.01,0.1)} cy={1470} shake={n===4?Math.sin(frame*3)*6:0}>
   {n<=2?<Silk frame={frame}/>:n<=7?<Meso frame={frame}/>:<SimGrid frame={frame} tint="#39f0a0"/>}
   <SimulationHUD frame={frame} year={Math.round(100+400*clamp((n-1+p/4)/10))} stock={.55-.35*clamp((n-1+p/4)/10)} red={n>=5}/>
   {n===1&&<g>
    <BronzeMap x={540} y={960} s={1.3}/>
    <TradeRoute x={540} y={1120} s={1.1}/>
    <Chip txt="YIL 100 → 500" at={at(1)+0.25} t={t} x={540} y={430} size={62}/>
   </g>}
   {n===2&&<g>
    <TradeRoute x={540} y={1000} s={1.2}/>
    <path d={`M220 820 Q540 650 860 820`} stroke="#e0342c" strokeWidth="18" fill="none" strokeDasharray="26 20" strokeDashoffset={-frame*4}/>
    <Chip txt="MADEN YOLU = SAVAŞ" at={at(2)+0.25} t={t} x={540} y={430} size={54} col="#ff5a4a"/>
   </g>}
   {n===3&&<g>
    {[0,1,2].map(i=><g key={i} transform={`translate(${280+i*260} 1080) rotate(${Math.sin(frame/5+i)*8})`}><Person x={0} y={250} s={1.2} frame={frame+i*3} act="hold" shirt="#9b4d37" hat="egypt"/><BronzeSword x={0} y={-80} s={0.55}/></g>)}
    <Chip txt="KÜÇÜK BRONZ ORDULAR" at={at(3)+0.25} t={t} x={540} y={430} size={54}/>
   </g>}
   {n===4&&<g>
    <SmallCity x={540} y={1000} s={1.3}/>
    <BronzeSword x={540} y={760} s={1.2}/>
    <CrackEffect x={540} y={950} s={1.1}/>
    <Chip txt="KÜÇÜK ORDU • KÜÇÜK KRALLIK" at={at(4)+0.2} t={t} x={540} y={430} size={46} col="#ff5a4a"/>
   </g>}
   {n===5&&<g>
    <BronzeMap x={540} y={1020} s={1.35}/>
    <TradeRoute x={540} y={1000} s={1.35}/>
    {[0,1,2,3].map(i=><path key={i} d={`M${260+i*170} 1300 L${500+i*18} 980`} stroke={['#ff5a4a','#ffd21f','#39f0a0','#fff'][i]} strokeWidth="14" strokeLinecap="round" strokeDasharray="16 12" strokeDashoffset={-frame*3}/>)}
    <Chip txt="GURUR BÜYÜK • ORDU KÜÇÜK" at={at(5)+0.25} t={t} x={540} y={430} size={48}/>
   </g>}
   {n===6&&<g>
    <BronzeMapDetail x={540} y={980} s={.9} frame={frame}/>
    <SmallCity x={230} y={1420} s={.6}/><SmallCity x={850} y={1420} s={.6}/>
    <Stamp p={p} txt="YOK!" x={540} y={720} col="#e0342c" rot={-8}/>
    <Chip txt="BÜYÜK İMPARATORLUK KURULAMIYOR" at={at(6)+0.25} t={t} x={540} y={430} size={46} col="#ff5a4a"/>
   </g>}
   {n===7&&<g>
    <Person x={300} y={1530} s={1.6} frame={frame} act="hold" shirt="#3da86b" hat="straw"/>
    <BronzeForest x={540} y={1420} s={.68} frame={frame} cut={clamp(p/3)}/>
    <WoodenPloughDetail x={540} y={1170} s={.55} frame={frame}/>
    <Stamp p={p} txt="YOK!" x={540} y={720} col="#e0342c" rot={7}/>
    <Chip txt="ORMAN ELLE TEMİZLENİYOR" at={at(7)+0.25} t={t} x={540} y={430} size={48}/>
   </g>}
   {n===8&&<g>
    <SmallCity x={540} y={1050} s={1.2}/>
    <Person x={260} y={1530} s={1.4} frame={frame} act="think" shirt="#c58b4a" hat="hood"/>
    <Person x={820} y={1530} s={1.4} frame={frame} act="shrug" shirt="#3d7be0" hat="turban"/>
    <Chip txt="NÜFUS BÜYÜMÜ DURDU" at={at(8)+0.25} t={t} x={540} y={430} size={52} col="#ff5a4a"/>
   </g>}
   {n===9&&<g>
    <Person x={250} y={1530} s={1.65} frame={frame} act="wave" shirt="#8b4a32" hat="egypt" mustache/>
    <Person x={830} y={1530} s={1.65} frame={frame} act="think" shirt="#b58b4a" hat="turban" mustache/>
    <BronzeMap x={540} y={770} s={0.9}/>
    <TradeRoute x={540} y={940} s={0.95}/>
    <Bubble x={350} y={850} lines={['ŞU KALAY','MADENİNİ AL!']} p={(p-0.1)/0.35} w={500} fs={46}/>
    <Chip txt="KOMUTANIN EMRİ" at={at(9)+0.2} t={t} x={540} y={430} size={48}/>
   </g>}
   <WarBeatLayers frame={frame} n={n} p={p}/>
   {n===10&&<g>
    <Person x={250} y={1530} s={1.65} frame={frame} act="think" shirt="#8b4a32" hat="egypt" mustache/>
    <Person x={830} y={1530} s={1.65} frame={frame} act="shrug" shirt="#b58b4a" hat="turban" mustache/>
    <BronzeMapDetail x={540} y={970} s={.8} frame={frame}/>
    <Bubble x={740} y={1160} lines={['HERKES AYNI','HARİTAYA BAKIYOR']} p={(p-0.1)/0.35} w={590} fs={40}/>
    <Chip txt="DANIŞMANIN CEVABI" at={at(10)+0.2} t={t} x={540} y={430} size={48}/>
   </g>}
  </Stage>
  {n===2&&<IronShockLayer frame={frame} t={t} p={p} scene={4} stamp="YOK!" hot/>}
  {n===4&&<IronShockLayer frame={frame} t={t} p={p} scene={4} stamp="ÇÖKTÜ!" hot/>}
  {n===9&&<IronShockLayer frame={frame} t={t} p={p} scene={4} stamp="MADEN!" hot/>}
  {n===10&&<IronShockLayer frame={frame} t={t} p={p} scene={4} stamp="YOK!" hot/>}
  {n===1&&title('YIL 100 → 500','#39f0a0')}
  {n===2&&title('MADEN İÇİN SAVAŞ','#ff5a4a')}
  {n===3&&title('BRONZ PAHALI')}
  {n===4&&title('KÜÇÜK KRALLIK','#ff5a4a')}
  {n===5&&title('GURUR BÜYÜK','#fff')}
  {n===6&&title('BÜYÜK İMPARATORLUK YOK','#ff5a4a')}
  {n===7&&title('ORMAN ELLE TEMİZLENİYOR','#fff')}
  {n===8&&title('NÜFUS BÜYÜMÜYOR','#ff5a4a')}
  
  {n===9&&title('KOMUTAN: MADENİ AL','#ff5a4a')}
  {n===10&&title('DANIŞMAN: HERKES AYNI HARİTADA','#ff5a4a')}
  <OutputCard t={t} at={cardAt('s4')} rows={(CARDS as any).s4}/>
 </AbsoluteFill>;
};
