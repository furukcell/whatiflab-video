import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt } from './timing';
import { beats, lerp } from './scene';
import { Stage } from './Stage';
import { Street, SimGrid } from './sets2';
import { Person } from './chars';
import { BigText, Chip, OutputCard, Bubble, clamp } from './ui';
import { BronzeSteamEngine, BronzeFactory, MachineFailure, CrackEffect, SmallCity } from './demir';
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
export const Scene6:React.FC<{t:number;frame:number;s:number;e:number}> = ({t,frame,s})=>{
 const {n,p,at}=beats('s6',t,s);
 const title=(txt:string,col='#ffd21f')=><BigText t={t} start={at(n)+0.2} end={at(n+1)} y={330} lines={[[{t:txt,c:col}]]} base={88}/>;
 return <AbsoluteFill>
  <Stage frame={frame} zoom={1.08+Math.min(p*0.01,0.1)} cy={1470} shake={n===4?Math.sin(frame*3)*5:0}>
   {n<=2?<Street frame={frame}/>:<SimGrid frame={frame} tint="#39f0a0"/>}
   <YearHUD p={p}/>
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
    <Person x={270} y={1620} s={1.8} frame={frame} act="think" shirt="#3da86b" hat="straw"/>
    <Person x={820} y={1620} s={1.8} frame={frame} act="hold" shirt="#3a3a52" hat="top" flip/>
    <BronzeSteamEngine x={540} y={1130} s={1.1} frame={frame}/>
    <Chip txt="MUCİT • MAKİNE" at={at(5)+0.25} t={t} x={540} y={430} size={54}/>
   </g>}
   {n===6&&<g>
    <Person x={260} y={1620} s={1.8} frame={frame} act="wave" shirt="#3da86b" hat="straw"/>
    <Person x={820} y={1620} s={1.8} frame={frame} act="wave" shirt="#3a3a52" hat="top" flip/>
    <BronzeSteamEngine x={540} y={1130} s={1.1} frame={frame}/>
    <Bubble x={340} y={720} lines={["ÇALIŞMASI","LAZIM!"]} p={(p-0.1)/0.35} w={470} fs={48}/>
    <Chip txt="MUCİT" at={at(6)+0.2} t={t} x={540} y={430} size={54}/>
   </g>}
   {n===7&&<g>
    <Person x={260} y={1620} s={1.8} frame={frame} act="think" shirt="#3da86b" hat="straw"/>
    <Person x={820} y={1620} s={1.8} frame={frame} act="wave" shirt="#3a3a52" hat="top" flip/>
    <BronzeSteamEngine x={540} y={1130} s={1.1} frame={frame}/>
    <MachineFailure x={540} y={960} s={0.8}/>
    <Bubble x={760} y={700} lines={["BENİ BRONZDAN","YAPTIN. NE BEKLİYORSUN?"]} p={(p-0.35)/0.35} w={600} fs={42}/>
    <Chip txt="MAKİNE CEVAP VERİYOR" at={at(7)+0.2} t={t} x={540} y={430} size={48} col="#ff5a4a"/>
   </g>}
   {n>=8&&<g>
    <BronzeFactory x={540} y={1150} s={1.4}/><MachineFailure x={540} y={950} s={1.2}/>
    <Person x={260} y={1620} s={1.7} frame={frame} act="shrug" shirt="#3da86b" hat="straw"/>
    <Person x={820} y={1620} s={1.7} frame={frame} act="hold" shirt="#3a3a52" hat="top" flip/>
    <Chip txt="SANAYİ DEVRİMİ: DURAKLADI" at={at(8)+0.2} t={t} x={540} y={430} size={48} col="#ff5a4a"/>
   </g>}
  </Stage>
  {n===1&&title('YIL 1500 → 1800','#39f0a0')}
  {n===2&&title('BRONZ MAKİNE')}
  {n===3&&title('İMKÂNSIZ MALİYET','#ff5a4a')}
  {n===4&&title('FABRİKA SARAY KADAR PAHALI','#ff5a4a')}
  {n===5&&title('MUCİT MAKİNEYE BAKIYOR')}
  {n===6&&title('ÇALIŞMASI LAZIM!','#fff')}
  {n===7&&title('MAKİNE: NE BEKLİYORSUN?','#ff5a4a')}
  {n>=8&&title('SANAYİ DEVRİMİ DURDU','#ff5a4a')}
  <OutputCard t={t} at={cardAt('s6')} rows={(CARDS as any).s6}/>
 </AbsoluteFill>;
};
