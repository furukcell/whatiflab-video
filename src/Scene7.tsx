import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt } from './timing';
import { beats } from './scene';
import { Stage } from './Stage';
import { SimGrid, Street } from './sets2';
import { Person } from './chars';
import { BigText, Chip, OutputCard, Bubble, clamp } from './ui';
import { EmptyHorizon, SmallCity, IronKey, IronNail, MachineFailure, IronKeyDetail, IronNailDetail, CopperOre, BronzeShip, BronzeMapDetail } from './demir';
import { BronzeAtmosphere, BronzeNightVillage, CandleNight, CandlePhoneCloseup, GhostInfrastructure, CoastBoundShip, BronzeDock, BronzeBridge, SimulationHUD, IronShockLayer, ImpactLabel, BronzeTower } from './demir2';
import { Stamp, Glitch, Dust } from './fx';
import CARDS from './ciktilar.json';

const K='#0a0a0a';
const YearHUD:React.FC<{p:number}> = ({p})=>{
 const year=Math.round(1800+226*clamp(p/8));
 return <g>
  <rect x="48" y="65" width="370" height="105" rx="22" fill="#07121e" stroke="#39f0a0" strokeWidth="7"/>
  <text x="233" y="135" textAnchor="middle" fontSize="54" fontWeight="900" fill="#39f0a0" fontFamily="monospace">YIL {year}</text>
  <rect x="710" y="70" width="320" height="62" rx="18" fill="#07121e" stroke="#ff5a4a" strokeWidth="6"/>
  <text x="870" y="113" textAnchor="middle" fontSize="32" fontWeight="900" fill="#ff5a4a">KALAY STOĞU</text>
  <rect x="710" y="145" width="320" height="38" rx="14" fill="#252a32" stroke={K} strokeWidth="5"/>
  <rect x="716" y="151" width="12" height="26" rx="6" fill="#e0342c"/>
  <text x="870" y="230" textAnchor="middle" fontSize="36" fontWeight="900" fill="#ff5a4a">TÜKENDİ</text>
 </g>;
};

/** Mumlu gece ve boş ufuk: gökyüzü, dumanlı köy, vinyet ve sıcak kandil parallax'ı. */
const TodayAtmosphere:React.FC<{frame:number;n:number;p:number}> = ({frame,n,p})=>(
 <g>
  <BronzeAtmosphere frame={frame} mode="night" p={p}/>
  <g opacity=".24">
   <path d={`M0 ${1250+Math.sin(frame/40)*18} L160 1040 L340 1210 L540 990 L780 1190 L1080 1030 V1530 H0 Z`} fill="#111827"/>
   <path d={`M0 ${1420+Math.cos(frame/32)*20} L220 1260 L430 1390 L680 1240 L900 1390 L1080 1280 V1680 H0 Z`} fill="#05080e"/>
  </g>
  <BronzeNightVillage x={540} y={1580} s={.42} frame={frame} lamp={.4}/>
  {Array.from({length:20},(_,i)=><g key={i} transform={`translate(${(i*193+frame*.22)%1080} ${180+(i*107)%700+Math.sin(frame/15+i)*20})`} opacity={.2+.25*Math.sin(frame/7+i)}>
   <circle r={3+i%3*2} fill="#ffd21f"/>
   <path d="M-10 0 H10 M0 -10 V10" stroke="#fff4b0" strokeWidth="3"/>
  </g>)}
  <Dust frame={frame} n={26} col="#8d969e" op={.35} speed={.6}/>
  <rect width="1080" height="1920" fill="#000" opacity={.12+.06*Math.sin(frame/9)}/>
 </g>
);

/** Bugünün alternatif medeniyeti: mum-phone, boş gökdelen silüeti, ray ve kısa menzilli gemi. */
const TodayBeatLayers:React.FC<{frame:number;n:number;p:number}> = ({frame,n,p})=>(
 <g>
  {n===1&&<g>
   <GhostInfrastructure x={540} y={1300} s={.62} frame={frame} vanish={.9}/>
   <BronzeTower x={220} y={1450} s={.42} frame={frame}/>
   <BronzeTower x={860} y={1450} s={.42} frame={frame}/>
   <ImpactLabel x={540} y={760} s={.62} frame={frame} txt="2026" col="#39f0a0"/>
  </g>}
  {n===2&&<g>
   <CandlePhoneCloseup x={540} y={1150} s={.58} frame={frame} battery={0}/>
   <CandleNight x={540} y={1470} s={.72} frame={frame} phone/>
   <Stamp p={p} txt="YOK!" x={540} y={700} col="#e0342c" rot={-9}/>
   <Dust frame={frame} n={24} col="#ff9a36" op={.55} speed={1.2} up/>
  </g>}
  {n===3&&<g>
   <BronzeNightVillage x={540} y={1510} s={.58} frame={frame} lamp={.25}/>
   <SmallCity x={260} y={1420} s={.55}/><SmallCity x={820} y={1420} s={.55}/>
   <EmptyHorizon x={540} y={1250} s={1.35}/>
   <ImpactLabel x={540} y={760} s={.58} frame={frame} txt="TAŞ • AHŞAP" col="#ff9a36"/>
   <Stamp p={p} txt="KÜÇÜK ŞEHİRLER" x={540} y={700} col="#ffd21f" rot={-5}/>
  </g>}
  {n===4&&<g>
   <GhostInfrastructure x={540} y={1260} s={.72} frame={frame} vanish={1}/>
   <BronzeBridge x={540} y={1420} s={.55} frame={frame} fracture={.75}/>
   <ImpactLabel x={260} y={760} s={.52} frame={frame} txt="GÖKDELEN: YOK" col="#e0342c"/>
   <ImpactLabel x={820} y={940} s={.52} frame={frame} txt="TREN: YOK" col="#e0342c"/>
   <Stamp p={p} txt="YOK!" x={540} y={700} col="#e0342c" rot={-8}/>
  </g>}
  {n===5&&<g>
   <CoastBoundShip x={540} y={1330} s={.72} frame={frame} range={.12}/>
   <BronzeDock x={540} y={1480} s={.5} frame={frame}/>
   <BronzeMapDetail x={540} y={1080} s={.52} frame={frame}/>
   <ImpactLabel x={540} y={760} s={.58} frame={frame} txt="KITALAR KOPUK" col="#e0342c"/>
   <Stamp p={p} txt="BAĞLANMIYOR!" x={540} y={700} col="#e0342c" rot={8}/>
  </g>}
  {n===6&&<g>
   <CopperOre x={540} y={1100} s={.78}/>
   <g transform={`translate(540 1320) rotate(${Math.sin(frame/6)*5})`}>
    <path d="M-360 -80 Q-180 -150 0 -80 T360 -80" fill="none" stroke="#c58b4a" strokeWidth="24" strokeLinecap="round"/>
    <path d="M-360 -80 Q-180 -150 0 -80 T360 -80" fill="none" stroke="#ffd21f" strokeWidth="10" strokeLinecap="round"/>
    {Array.from({length:9},(_,i)=><g key={i} transform={`translate(${-320+i*80} ${-80+Math.sin(frame/4+i)*8})`}><circle r="18" fill="#ffd21f" stroke={K} strokeWidth="6"/><path d="M-35 -30 L35 30 M35 -30 L-35 30" stroke="#fff4b0" strokeWidth="6" strokeLinecap="round"/></g>)}
   </g>
   <ImpactLabel x={540} y={760} s={.62} frame={frame} txt="ELEKTRİK?" col="#39f0a0"/>
  </g>}
  {n===7&&<g>
   <GhostInfrastructure x={540} y={1280} s={.72} frame={frame} vanish={1}/>
   <CandleNight x={540} y={1500} s={.62} frame={frame} phone/>
   <ImpactLabel x={540} y={760} s={.62} frame={frame} txt="1700'LERDE" col="#e0342c"/>
   <Stamp p={p} txt="YOK!" x={540} y={700} col="#e0342c" rot={7}/>
   <Glitch frame={frame}/>
  </g>}
 </g>
);

/** Yıl sayacı hızlı biçimde 1800'den 2026'ya ilerler; simülasyon kimliği sabit. */
const TodayHUD:React.FC<{frame:number;n:number;p:number}> = ({frame,n,p})=>{
 const progress=clamp((n-1+p/4)/7);
 const year=Math.round(1800+226*progress);
 return <g>
  <rect x="42" y="44" width="300" height="70" rx="22" fill="#07121e" stroke="#ffd21f" strokeWidth="6"/>
  <text x="192" y="92" textAnchor="middle" fontSize="34" fontWeight="900" fill="#ffd21f" fontFamily="monospace">SİMÜLASYON #10</text>
  <rect x="42" y="130" width="300" height="78" rx="22" fill="#07121e" stroke="#39f0a0" strokeWidth="6"/>
  <text x="192" y="184" textAnchor="middle" fontSize="42" fontWeight="900" fill="#39f0a0" fontFamily="monospace">YIL {year}</text>
  <circle cx="310" cy="65" r={7+Math.sin(frame/3)*2} fill="#e0342c"/>
 </g>;
};

export const Scene7:React.FC<{t:number;frame:number;s:number;e:number}> = ({t,frame,s})=>{
 const {n,p,at}=beats('s7',t,s);
 const title=(txt:string,col='#ffd21f')=><BigText t={t} start={at(n)+0.2} end={at(n+1)} y={330} lines={[[{t:txt,c:col}]]} base={86}/>;
 return <AbsoluteFill>
  <Stage frame={frame} zoom={1.1+Math.min(p*0.012,0.14)} cy={1450} shake={n===4?Math.sin(frame*3)*5:0}>
   {n<=2?<Street frame={frame}/>:<SimGrid frame={frame} tint="#39f0a0"/>}
   <TodayHUD frame={frame} n={n} p={p}/>
   {n===1&&<g>
    <EmptyHorizon x={540} y={1300} s={1.4}/>
    <SmallCity x={260} y={1570} s={0.65}/><SmallCity x={820} y={1570} s={0.65}/>
    <Chip txt="YIL 1800 → 2026" at={at(1)+0.25} t={t} x={540} y={430} size={58} col="#39f0a0"/>
   </g>}
   {n===2&&<g>
    <CandlePhoneCloseup x={540} y={1120} s={.55} frame={frame} battery={0}/>
    <CandleNight x={540} y={1470} s={.72} frame={frame} phone/>
    <Person x={220} y={1620} s={.65} frame={frame} act="think" shirt="#3da86b" hat="straw"/>
    <Person x={860} y={1620} s={.65} frame={frame} act="shrug" shirt="#3a3a52" hat="top" flip/>
    <Chip txt="TELEFON YOK • MUM ÇOK" at={at(2)+0.25} t={t} x={540} y={430} size={48} col="#ff9a36"/>
   </g>}
   {n===3&&<g>
    <EmptyHorizon x={540} y={1250} s={1.4}/>
    <BronzeNightVillage x={540} y={1510} s={.62} frame={frame} lamp={.3}/>
    <SmallCity x={260} y={1450} s={.5}/><SmallCity x={820} y={1450} s={.5}/>
    <Person x={270} y={1620} s={1.2} frame={frame} act="think" shirt="#3da86b" hat="straw"/>
    <Person x={820} y={1620} s={1.2} frame={frame} act="shrug" shirt="#3a3a52" hat="top" flip/>
    <Chip txt="TAŞ VE AHŞAP ŞEHİRLER" at={at(3)+0.2} t={t} x={540} y={430} size={50} col="#ff9a36"/>
   </g>}
   {n===4&&<g>
    <GhostInfrastructure x={540} y={1260} s={.72} frame={frame} vanish={1}/>
    <BronzeBridge x={540} y={1420} s={.55} frame={frame} fracture={.75}/>
    <ImpactLabel x={260} y={760} s={.52} frame={frame} txt="GÖKDELEN: YOK" col="#e0342c"/>
    <ImpactLabel x={820} y={940} s={.52} frame={frame} txt="TREN: YOK" col="#e0342c"/>
    <Stamp p={p} txt="YOK!" x={540} y={700} col="#e0342c" rot={-8}/>
    <Chip txt="KÖPRÜLER KISA • TREN YOK" at={at(4)+0.2} t={t} x={540} y={430} size={46} col="#ff5a4a"/>
   </g>}
   {n===5&&<g>
    <CoastBoundShip x={540} y={1320} s={.75} frame={frame} range={.12}/>
    <BronzeDock x={540} y={1480} s={.55} frame={frame}/>
    <BronzeMapDetail x={540} y={980} s={.55} frame={frame}/>
    <Person x={250} y={1620} s={1.3} frame={frame} act="think" shirt="#3da86b" hat="straw"/>
    <Person x={830} y={1620} s={1.3} frame={frame} act="shrug" shirt="#3a3a52" hat="top" flip/>
    <Chip txt="GEMİLER KITALARI BAĞLAYAMIYOR" at={at(5)+0.2} t={t} x={540} y={430} size={44} col="#ff5a4a"/>
   </g>}
   {n===6&&<g>
    <CopperOre x={540} y={1100} s={1.1}/>
    <g transform={`translate(540 1320) rotate(${Math.sin(frame/6)*5})`}>
     <path d="M-360 -80 Q-180 -150 0 -80 T360 -80" fill="none" stroke="#c58b4a" strokeWidth="24" strokeLinecap="round"/>
     <path d="M-360 -80 Q-180 -150 0 -80 T360 -80" fill="none" stroke="#ffd21f" strokeWidth="10" strokeLinecap="round"/>
     {Array.from({length:9},(_,i)=><g key={i} transform={`translate(${-320+i*80} ${-80+Math.sin(frame/4+i)*8})`}><circle r="18" fill="#ffd21f" stroke={K} strokeWidth="6"/><path d="M-35 -30 L35 30 M35 -30 L-35 30" stroke="#fff4b0" strokeWidth="6" strokeLinecap="round"/></g>)}
    </g>
    <ImpactLabel x={540} y={760} s={.62} frame={frame} txt="ELEKTRİK?" col="#39f0a0"/>
    <Chip txt="BAKIR VAR • MAKİNE YOK" at={at(6)+0.2} t={t} x={540} y={430} size={48} col="#ff9a36"/>
   </g>}
   {n===7&&<g>
    <EmptyHorizon x={540} y={1250} s={1.5}/>
    <Person x={270} y={1620} s={1.8} frame={frame} act="shrug" shirt="#3da86b" hat="straw"/>
    <Person x={820} y={1620} s={1.8} frame={frame} act="think" shirt="#3a3a52" hat="top" flip/>
    <Bubble x={540} y={730} lines={["2026... AMA","ORTAÇAĞ GİBİ!"]} p={(p-0.2)/0.35} w={700} fs={58}/>
    <Chip txt="YIL 2026" at={at(7)+0.2} t={t} x={540} y={430} size={58} col="#39f0a0"/>
   </g>}
   <TodayBeatLayers frame={frame} n={n} p={p}/>
   {n>=8&&<g>
    <EmptyHorizon x={540} y={1250} s={1.5}/><MachineFailure x={540} y={980} s={1.0}/>
    <Chip txt="TEK BİR METAL EKSİKLİĞİ..." at={at(8)+0.2} t={t} x={540} y={430} size={50} col="#ff5a4a"/>
   </g>}
  </Stage>
  {n===2&&<IronShockLayer frame={frame} t={t} p={p} scene={7} stamp="YOK!" hot/>}
  {n===3&&<IronShockLayer frame={frame} t={t} p={p} scene={7} stamp="YOK!" hot/>}
  {n===5&&<IronShockLayer frame={frame} t={t} p={p} scene={7} stamp="TREN: YOK!" hot/>}
  {n===1&&title('YIL 1800 → 2026','#39f0a0')}
  {n===2&&title('GÖKDELENLER YOK','#ff5a4a')}
  {n===3&&title('TELEFON VAR… ŞARJ YOK','#fff')}
  {n===4&&title('BATARYA: MUM','#ff5a4a')}
  {n===5&&title('TREN BEKLEMEK HAYAL','#ff5a4a')}
  {n===6&&title('DEMİR NADİR HAZİNE')}
  {n===7&&title('2026: ORTAÇAĞ GİBİ','#ff5a4a')}
  {n>=8&&title('DEMİRİN YOKLUĞU','#ff5a4a')}
  <OutputCard t={t} at={cardAt('s7')} rows={(CARDS as any).s7}/>
 </AbsoluteFill>;
};
