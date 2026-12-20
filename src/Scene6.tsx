import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt } from './timing';
import { beats, lerp } from './scene';
import { Stage } from './Stage';
import { Street, SimGrid } from './sets2';
import { Person } from './chars';
import { BigText, Chip, OutputCard, Bubble, clamp } from './ui';
import { BronzeSteamEngine, BronzeFactory, MachineFailure, CrackEffect, SmallCity, BronzeSteamEngineDetail } from './demir';
import { BronzeAtmosphere, BronzeForge, InventorMachine, PalacePriceTag, BronzeCasting, SimulationHUD, IronShockLayer, DebrisRain, BronzeTower, Dust, ImpactLabel } from './demir2';
import { Stamp, Glitch } from './fx';
import CARDS from './ciktilar.json';

const K='#0a0a0a';
const YearHUD:React.FC<{p:number}> = ({p})=>{
 const year=Math.round(1500+300*clamp(p/8));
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

/** Coal-smoke katmanları: baca bulutları kadraj boyunca akar, ocak sıcaklığı nabız atar. */
const CoalAtmosphere:React.FC<{frame:number;n:number;p:number}> = ({frame,n,p})=>(
 <g>
  <BronzeAtmosphere frame={frame} mode="coal" p={p}/>
  {Array.from({length:9},(_,i)=><g key={i} transform={`translate(${((i*180-frame*(.6+i%3*.2))%1300)-100} ${300+i*125+Math.sin(frame/16+i)*24})`} opacity={.18+i%3*.06}>
   <ellipse rx={130+i%4*30} ry={36+i%3*14} fill="#59636d"/>
   <ellipse cx="-65" cy="-15" rx="90" ry="45" fill="#8d969e"/>
   <ellipse cx="75" cy="12" rx="80" ry="40" fill="#303943"/>
  </g>)}
  <g opacity={.15+.12*Math.sin(frame/8)}><path d="M0 1500 L220 900 L300 900 L80 1500 Z" fill="#ff9a36"/><path d="M1080 1500 L820 900 L740 900 L1000 1500 Z" fill="#ffd21f"/></g>
  <Dust frame={frame} n={40} col="#8d969e" op={.55} speed={1.8} up/>
 </g>
);

/** Makinebeat'i: detay piston, dönen volan, maliyet etiketi ve titreyen kıvılcım çıkışları. */
const IndustrialBeatLayers:React.FC<{frame:number;n:number;p:number}> = ({frame,n,p})=>(
 <g>
  {n===1&&<g>
   <BronzeForge x={540} y={1440} s={.72} frame={frame} heat={.65}/>
   <BronzeTower x={230} y={1430} s={.42} frame={frame}/>
   <BronzeTower x={850} y={1430} s={.42} frame={frame}/>
   <ImpactLabel x={540} y={740} s={.6} frame={frame} txt="SANAYİ?" col="#ffd21f"/>
  </g>}
  {n===2&&<g>
   <BronzeSteamEngineDetail x={540} y={1120} s={.72} frame={frame}/>
   <BronzeForge x={540} y={1470} s={.62} frame={frame} heat={.8}/>
   <DebrisRain x={540} y={900} s={.6} frame={frame} amount={24} fall={.65}/>
  </g>}
  {n===3&&<g>
   <InventorMachine x={540} y={1200} s={.72} frame={frame} failed={false}/>
   <PalacePriceTag x={540} y={750} s={.68} frame={frame} price="HAZİNE: TÜKENDİ"/>
   <Stamp p={p} txt="ZAMLANDI!" x={540} y={680} col="#e0342c" rot={-8}/>
  </g>}
  {n===4&&<g>
   <BronzeFactory x={540} y={1300} s={.8}/>
   <PalacePriceTag x={540} y={820} s={.82} frame={frame} price="SARAY FİYATI"/>
   <ImpactLabel x={540} y={680} s={.58} frame={frame} txt="PAHALI" col="#e0342c"/>
   <Dust frame={frame} n={36} col="#8d969e" op={.6} speed={1.5} up/>
  </g>}
  {n===5&&<g>
   <BronzeFactory x={540} y={1280} s={.75}/>
   <PalacePriceTag x={540} y={850} s={.62} frame={frame} price="HAZİNE SATILDI"/>
   <BronzeCasting x={540} y={1500} s={.52} frame={frame} pour={clamp(p/2)}/>
  </g>}
  {n===6&&<g>
   <BronzeFactory x={540} y={1300} s={.8}/>
   <BronzeSteamEngineDetail x={540} y={1120} s={.62} frame={frame}/>
   <PalacePriceTag x={540} y={820} s={.72} frame={frame} price="FABRİKA = SARAY"/>
   <ImpactLabel x={540} y={700} s={.58} frame={frame} txt="AYNI FİYAT" col="#e0342c"/>
  </g>}
  {n===7&&<g>
   <InventorMachine x={540} y={1250} s={.72} frame={frame} failed={false}/>
   <BronzeSteamEngineDetail x={540} y={1120} s={.56} frame={frame}/>
   <ImpactLabel x={540} y={760} s={.65} frame={frame} txt="ÇALIŞ!" col="#ffd21f"/>
   <g opacity={.7}><path d="M-40 900 L1120 1280 M1120 900 L-40 1280" stroke="#ffd21f" strokeWidth="10"/></g>
  </g>}
  {n===8&&<g>
   <InventorMachine x={540} y={1250} s={.72} frame={frame} failed/>
   <BronzeSteamEngineDetail x={540} y={1120} s={.56} frame={frame}/>
   <Stamp p={p} txt="BAŞLAMADI!" x={540} y={720} col="#e0342c" rot={8}/>
   <Glitch frame={frame}/>
   <DebrisRain x={540} y={980} s={.72} frame={frame} amount={34} fall={1.35}/>
   <Dust frame={frame} n={42} col="#ff9a36" op={.65} speed={2.1} up/>
  </g>}
 </g>
);

export const Scene6:React.FC<{t:number;frame:number;s:number;e:number}> = ({t,frame,s})=>{
 const {n,p,at}=beats('s6',t,s);
 const title=(txt:string,col='#ffd21f')=><BigText t={t} start={at(n)+0.2} end={at(n+1)} y={330} lines={[[{t:txt,c:col}]]} base={88}/>;
 return <AbsoluteFill>
  <Stage frame={frame} zoom={1.08+Math.min(p*0.01,0.1)} cy={1470} shake={n===3&&p<.22?Math.sin(frame*4)*12:n===4&&p<.3?Math.sin(frame*3)*14:n===8&&p<.2?Math.sin(frame*4)*16:0}>
   {n<=2?<Street frame={frame}/>:<SimGrid frame={frame} tint="#39f0a0"/>}
   <SimulationHUD frame={frame} year={Math.round(1500+300*clamp((n-1+p/4)/8))} stock={1-clamp((n-1+p/4)/8)} red={n>=5}/>
   {n===1&&<g>
    <BronzeFactory x={540} y={1180} s={1.5}/>
    <SmallCity x={240} y={1510} s={0.8}/><SmallCity x={850} y={1510} s={0.8}/>
    <Chip txt="YIL 1500 → 1800" at={at(1)+0.25} t={t} x={540} y={430} size={60} col="#39f0a0"/>
   </g>}
   {n===2&&<g>
    <BronzeFactory x={540} y={1180} s={1.5}/>
    <BronzeSteamEngine x={540} y={970} s={1.2} frame={frame}/>
    <Chip txt="BRONZ MAKİNE ÜRETİLEBİLİR..." at={at(2)+0.25} t={t} x={540} y={430} size={48}/>
   </g>}
   {n===3&&<g>
    <BronzeSteamEngine x={540} y={1120} s={1.6} frame={frame}/>
    <g transform={`translate(540 690) rotate(${Math.sin(frame/7)*3})`}><rect x="-330" y="-90" width="660" height="180" rx="24" fill="#fff" stroke="#e0342c" strokeWidth="12"/><text y="28" textAnchor="middle" fontSize="62" fontWeight="900" fill="#e0342c">AMA ÇOK PAHALI!</text></g>
    <Chip txt="MALİYET: HAZİNE" at={at(3)+0.25} t={t} x={540} y={430} size={54} col="#ff5a4a"/>
   </g>}
   {n===4&&<g>
    <BronzeFactory x={540} y={1150} s={1.45}/>
    <MachineFailure x={540} y={930} s={1.3}/>
    <CrackEffect x={540} y={1020} s={1.25}/>
    <Chip txt="FABRİKA = SARAY FİYATI" at={at(4)+0.25} t={t} x={540} y={430} size={48} col="#ff5a4a"/>
   </g>}
   {n===5&&<g>
    <BronzeFactory x={540} y={1180} s={1.35}/>
    <PalacePriceTag x={540} y={850} s={.7} frame={frame} price="ÖNCE HAZİNE SATILDI"/>
    <Person x={260} y={1620} s={1.4} frame={frame} act="think" shirt="#3da86b" hat="straw"/>
    <Person x={820} y={1620} s={1.4} frame={frame} act="shrug" shirt="#3a3a52" hat="top" flip/>
    <Chip txt="FABRİKA İÇİN HAZİNE GEREK" at={at(5)+0.25} t={t} x={540} y={430} size={48} col="#ff5a4a"/>
   </g>}
   {n===6&&<g>
    <BronzeFactory x={540} y={1150} s={1.45}/>
    <BronzeSteamEngine x={540} y={970} s={1.2} frame={frame}/>
    <PalacePriceTag x={540} y={750} s={.68} frame={frame} price="FABRİKA = SARAY"/>
    <ImpactLabel x={540} y={690} s={.55} frame={frame} txt="AYNI FİYAT" col="#e0342c"/>
    <Chip txt="BRONZ FABRİKA SARAY KADAR PAHALI" at={at(6)+0.2} t={t} x={540} y={430} size={42} col="#ff5a4a"/>
   </g>}
   {n===7&&<g>
    <Person x={260} y={1620} s={1.8} frame={frame} act="wave" shirt="#3da86b" hat="straw"/>
    <Person x={820} y={1620} s={1.8} frame={frame} act="think" shirt="#3a3a52" hat="top" flip/>
    <BronzeSteamEngine x={540} y={1130} s={1.1} frame={frame}/>
    <MachineFailure x={540} y={960} s={0.8}/>
    <Bubble x={340} y={720} lines={["ÇALIŞMASI","LAZIM!"]} p={(p-0.1)/0.35} w={470} fs={48}/>
    <Chip txt="MUCİT: ÇALIŞMASI LAZIM" at={at(7)+0.2} t={t} x={540} y={430} size={48}/>
   </g>}
   <IndustrialBeatLayers frame={frame} n={n} p={p}/>
   {n===8&&<g>
    <Person x={260} y={1620} s={1.7} frame={frame} act="shrug" shirt="#3da86b" hat="straw"/>
    <Person x={820} y={1620} s={1.7} frame={frame} act="wave" shirt="#3a3a52" hat="top" flip/>
    <BronzeSteamEngineDetail x={540} y={1120} s={.62} frame={frame}/>
    <MachineFailure x={540} y={950} s={1.2}/>
    <Bubble x={760} y={700} lines={["BENİ BRONZDAN","YAPTIN. NE BEKLİYORSUN?"]} p={(p-0.1)/0.35} w={600} fs={42}/>
    <Chip txt="MAKİNE: NE BEKLİYORSUN?" at={at(8)+0.2} t={t} x={540} y={430} size={48} col="#ff5a4a"/>
   </g>}
  </Stage>
  {n===3&&<IronShockLayer frame={frame} t={t} p={p} scene={6} stamp="YOK!" hot/>}
  {n===4&&<IronShockLayer frame={frame} t={t} p={p} scene={6} stamp="ZAMLANDI!" hot/>}
  {n===8&&<IronShockLayer frame={frame} t={t} p={p} scene={6} stamp="BAŞLAMADI!" hot/>}
  {n===1&&title('YIL 1500 → 1800','#39f0a0')}
  {n===2&&title('BRONZ MAKİNE')}
  {n===3&&title('BÜYÜK ÖLÇEKTE ÜRETİM YOK','#ff5a4a')}
  {n===4&&title('BRONZ MAKİNE İNANILMAZ PAHALI','#ff5a4a')}
  {n===5&&title('ÖNCE HAZİNE SATILDI','#ff5a4a')}
  {n===6&&title('FABRİKA = SARAY FİYATI','#ff5a4a')}
  {n===7&&title('MUCİT: ÇALIŞMASI LAZIM!','#fff')}
  {n===8&&title('MAKİNE: NE BEKLİYORSUN?','#ff5a4a')}
  
  <OutputCard t={t} at={cardAt('s6')} rows={(CARDS as any).s6}/>
 </AbsoluteFill>;
};
