import React from 'react';
import { AbsoluteFill } from 'remotion';
import { beats, lerp } from './scene';
import { Stage } from './Stage';
import { SimGrid, Street } from './sets2';
import { Person } from './chars';
import { BigText, Chip, Bubble, clamp, easeOut } from './ui';
import { IronRail, WoodenPlough, IronKey, IronKnife, IronNail, WhatIfLabOutro, EmptyHorizon, MeteorDagger } from './demir';

const K='#0a0a0a';
const FONT="Inter,'DejaVu Sans',sans-serif";
const Label:React.FC<{x:number;y:number;txt:string;s?:number;c?:string}>=({x,y,txt,s=60,c='#ffd21f'})=><text x={x} y={y} textAnchor="middle" fontSize={s} fontWeight="900" fill={c} stroke={K} strokeWidth="10" paintOrder="stroke fill" fontFamily={FONT}>{txt}</text>;

export const Scene8:React.FC<{t:number;frame:number;s:number;e:number}>=({t,frame,s})=>{
 const {n,p,at,dur}=beats('s8',t,s);
 const zoom=1.08+Math.min(p*0.01,0.16);
 return <AbsoluteFill>
  <Stage frame={frame} zoom={zoom} cy={n>=6?960:1450} shake={n===3?Math.sin(frame*2)*4:0}>
   {n<3?<Street frame={frame}/>:<SimGrid frame={frame} tint="#39f0a0"/>}
   {n===0&&<g>
    <EmptyHorizon x={540} y={1250} s={1.5}/>
    <Person x={260} y={1620} s={1.8} frame={frame} act="think" shirt="#3da86b" hat="straw"/>
    <Person x={820} y={1620} s={1.8} frame={frame} act="shrug" shirt="#3a3a52" hat="top" flip/>
    <Bubble x={540} y={700} lines={["DEMİR OLMASAYDI…","NE DEĞİŞİRDİ?"]} p={(p-0.15)/0.35} w={760} fs={58}/>
   </g>}
   {n===1&&<g>
    <g transform={`translate(540 980) rotate(${Math.sin(frame/5)*8})`}><IronKey x={0} y={0} s={1.6}/></g>
    <Label x={540} y={1360} txt="BİR ANAHTAR…"/>
    <Chip txt="KÜÇÜK PARÇA, BÜYÜK ETKİ" at={at(1)+0.3} t={t} x={540} y={430} size={46} col="#39f0a0"/>
   </g>}
   {n===2&&<g>
    <WoodenPlough x={540} y={1100} s={1.6}/>
    <Person x={250} y={1620} s={1.8} frame={frame} act="hold" shirt="#8b5a2b" hat="straw"/>
    <Person x={830} y={1620} s={1.8} frame={frame} act="think" shirt="#3a3a52" hat="hood" flip/>
    <Bubble x={540} y={650} lines={["TARIMDAN","SANAYİYE KADAR…"]} p={(p-0.2)/0.35} w={700} fs={56}/>
   </g>}
   {n===3&&<g>
    <IronRail x={540} y={1240} s={1.5}/>
    <g transform={`translate(${lerp(-200,780,easeOut(clamp(p/2)))} 930)`}><IronKnife x={0} y={0} s={1.2}/></g>
    <Label x={540} y={550} txt="RAYLAR, MAKİNELER, ALETler" s={48} c="#ff5a4a"/>
    <Chip txt="MODERN DÜNYA SARSILIR" at={at(3)+0.35} t={t} x={540} y={430} size={48} col="#ff5a4a"/>
   </g>}
   {n===4&&<g>
    <MeteorDagger x={540} y={1040} s={1.7}/>
    <IronNail x={270} y={1280} s={1.1}/><IronKey x={810} y={1270} s={1.0}/>
    <Bubble x={540} y={650} lines={["DEMİR SADECE METAL DEĞİL…","MEDENİYETİN İSKELETİ!"]} p={(p-0.15)/0.4} w={840} fs={50}/>
   </g>}
   {n===5&&<g>
    <Person x={270} y={1620} s={1.8} frame={frame} act="talk" shirt="#3da86b" hat="straw"/>
    <Person x={820} y={1620} s={1.8} frame={frame} act="talk" shirt="#3a3a52" hat="top" flip/>
    <Bubble x={540} y={650} lines={["PEKİ SIRADAKİ","WHAT IF NE OLSUN?"]} p={(p-0.2)/0.4} w={760} fs={56}/>
    <Chip txt="YORUMLARA YAZ ↓" at={at(5)+0.4} t={t} x={540} y={430} size={54} col="#39f0a0"/>
   </g>}
   {n===6&&<g>
    <g transform={`translate(540 900) scale(${1+0.12*Math.sin(frame/8)})`}><WhatIfLabOutro x={0} y={0} s={1.5}/></g>
    <Label x={540} y={1320} txt="WHAT IF LAB" s={100} c="#39f0a0"/>
    <Label x={540} y={1450} txt="BİR SORU, BİR EVREN" s={48} c="#fff"/>
   </g>}
   {n>=7&&<g>
    <g transform={`translate(540 900) scale(${1+0.1*Math.sin(frame/8)})`}><WhatIfLabOutro x={0} y={0} s={1.8}/></g>
    <Label x={540} y={1320} txt="ABONE OL • YENİ EVRENLER" s={48} c="#39f0a0"/>
   </g>}
  </Stage>
  {n===1&&<BigText t={t} start={at(1)+0.2} end={at(2)} y={330} lines={[[{t:'KÜÇÜK ',c:'#fff'},{t:'DEĞİŞİKLİK',c:'#39f0a0'}]]}/>}
  {n===3&&<BigText t={t} start={at(3)+0.2} end={at(4)} y={330} lines={[[{t:'DÜNYA ',c:'#fff'},{t:'BAŞKA',c:'#ff5a4a'}]], [{t:'BİR YERE',c:'#fff'}]]}/>}
  {n===6&&<BigText t={t} start={at(6)+0.2} end={at(7)} y={330} lines={[[{t:'WHAT IF LAB',c:'#39f0a0'}]]}/>}
 </AbsoluteFill>;
};
