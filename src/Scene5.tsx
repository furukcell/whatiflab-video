import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt } from './timing';
import { beats } from './scene';
import { Stage } from './Stage';
import { Meso, Silk, SimGrid } from './sets2';
import { Person } from './chars';
import { BigText, Chip, OutputCard, Bubble, clamp } from './ui';
import { BronzeMap, TradeRoute, BronzeShip, SmallCity, CrackEffect } from './demir';
import CARDS from './ciktilar.json';

const K='#0a0a0a';
const YearHUD:React.FC<{p:number}> = ({p}) => {
 const year=Math.round(500+1000*clamp(p/8));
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
    <Chip txt="YIL 500 → 1500" at={at(1)+0.25} t={t} x={540} y={430} size={60} col="#39f0a0"/>
   </g>}
   {n===2&&<g>
    <SmallCity x={230} y={1320} s={0.8}/><SmallCity x={850} y={1320} s={0.8}/>
    <BronzeMap x={540} y={880} s={1.1}/><TradeRoute x={540} y={1080} s={1.25}/>
    {[0,1,2,3].map(i=><g key={i} transform={`translate(${180+i*240} 1580)`}><Person x={0} y={0} s={0.75} frame={frame+i*4} act="hold" shirt="#8b4a32" hat="helmet"/></g>)}
    <Chip txt="ŞEHİRLER BİRBİRİNDEN KOPUK" at={at(2)+0.2} t={t} x={540} y={430} size={45} col="#ff5a4a"/>
   </g>}
   {n===3&&<g>
    <BronzeShip x={540} y={1120} s={1.3} frame={frame}/>
    <TradeRoute x={540} y={930} s={1.0}/>
    <Chip txt="KIYIDAN UZAĞA GİTMEK PAHALI" at={at(3)+0.25} t={t} x={540} y={430} size={45}/>
   </g>}
   {n===4&&<g>
    <BronzeShip x={540} y={1120} s={1.2} frame={frame}/>
    <CrackEffect x={540} y={1050} s={1.2}/>
    <g transform="translate(540 700)"><rect x="-360" y="-100" width="720" height="200" rx="22" fill="#fff" stroke="#e0342c" strokeWidth="12"/><text y="28" textAnchor="middle" fontSize="64" fontWeight="900" fill="#e0342c">BRONZ ÇİVİ!</text></g>
    <Chip txt="HER BAĞLANTI BRONZ" at={at(4)+0.25} t={t} x={540} y={430} size={54} col="#ff5a4a"/>
   </g>}
   {n===5&&<g>
    <BronzeMap x={540} y={920} s={1.25}/><TradeRoute x={540} y={1050} s={1.15}/>
    <Person x={250} y={1600} s={1.5} frame={frame} act="think" shirt="#3da86b" hat="straw"/>
    <Person x={830} y={1600} s={1.5} frame={frame} act="hold" shirt="#3a3a52" hat="top"/>
    <Chip txt="USTA • ÇIRAK" at={at(5)+0.25} t={t} x={540} y={430} size={54}/>
   </g>}
   {n===6&&<g>
    <Person x={260} y={1620} s={1.8} frame={frame} act="talk" shirt="#8b4a32" hat="helmet" mustache/>
    <Person x={820} y={1620} s={1.7} frame={frame} act="talk" shirt="#b58b4a" hat="hood" flip/>
    <BronzeShip x={540} y={1050} s={0.85} frame={frame}/>
    <Bubble x={350} y={720} lines={["O BRONZ KESKİYİ","DİKKATLİ KULLAN!"]} p={(p-0.1)/0.35} w={520} fs={44}/>
    <Bubble x={760} y={1250} lines={["MAAŞIMIN YARISI","KESKİYE GİDİYOR!"]} p={(p-0.5)/0.35} w={570} fs={42}/>
    <Chip txt="USTA • ÇIRAK" at={at(6)+0.2} t={t} x={540} y={430} size={50}/>
   </g>}
   {n===7&&<g>
    <Person x={280} y={1620} s={1.8} frame={frame} act="shrug" shirt="#3da86b" hat="straw"/>
    <Person x={800} y={1620} s={1.7} frame={frame} act="hold" shirt="#3a3a52" hat="top" flip/>
    <g transform="translate(540 920)"><rect x="-330" y="-170" width="660" height="340" rx="24" fill="#1b2734" stroke={K} strokeWidth="10"/><text y="-70" textAnchor="middle" fontSize="48" fontWeight="900" fill="#ffd21f">ŞEHİR ŞEHİR</text><text y="20" textAnchor="middle" fontSize="58" fontWeight="900" fill="#fff">AYRI KRALLIK</text><path d="M-250 100 H250" stroke="#ff5a4a" strokeWidth="16" strokeDasharray="20 18"/></g>
    <Chip txt="BÜYÜK İMPARATORLUK YOK" at={at(7)+0.25} t={t} x={540} y={430} size={48} col="#ff5a4a"/>
   </g>}
   {n>=8&&<g>
    <BronzeMap x={540} y={900} s={1.25}/><CrackEffect x={540} y={900} s={1.2}/>
    <SmallCity x={540} y={1430} s={1.0}/>
    <Chip txt="KALAY YOLU: ÇATIŞMA" at={at(8)+0.25} t={t} x={540} y={430} size={54} col="#ff5a4a"/>
   </g>}
  </Stage>
  {n===1&&title('YIL 500 → 1500','#39f0a0')}
  {n===2&&title('ŞEHİRLER KOPUK','#ff5a4a')}
  {n===3&&title('KIYIYA MAHKÛM','#fff')}
  {n===4&&title('BRONZ ÇİVİLER','#ff5a4a')}
  {n===5&&title('USTA • ÇIRAK')}
  {n===6&&title('KESKİ MAAŞTAN PAHALI','#ff5a4a')}
  {n===7&&title('İMPARATORLUK YOK','#ff5a4a')}
  {n>=8&&title('KALAY YOLU ÇATIŞMASI','#ff5a4a')}
  <OutputCard t={t} at={cardAt('s5')} rows={(CARDS as any).s5}/>
 </AbsoluteFill>;
};
