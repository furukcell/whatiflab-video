import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt } from './timing';
import { beats } from './scene';
import { Stage } from './Stage';
import { Meso, Silk, SimGrid } from './sets2';
import { Person } from './chars';
import { BigText, Chip, OutputCard, Bubble, clamp } from './ui';
import { BronzeSword, BronzeMap, WoodenPlough, TradeRoute, SmallCity, CrackEffect } from './demir';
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
export const Scene4: React.FC<{t:number;frame:number;s:number;e:number}> = ({t,frame,s}) => {
 const {n,p,at}=beats('s4',t,s);
 const title=(txt:string,col='#ffd21f')=><BigText t={t} start={at(n)+0.22} end={at(n+1)} y={340} lines={[[{t:txt,c:col}]]} base={100}/>;
 return <AbsoluteFill>
  <Stage frame={frame} zoom={1.08+Math.min(p*0.01,0.1)} cy={1470} shake={n===4?Math.sin(frame*3)*6:0}>
   {n<=2?<Silk frame={frame}/>:n<=7?<Meso frame={frame}/>:<SimGrid frame={frame} tint="#39f0a0"/>}
   <YearHUD p={p} frame={frame}/>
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
    {[0,1,2].map(i=><g key={i} transform={`translate(${280+i*260} 1080) rotate(${Math.sin(frame/5+i)*8})`}><Person x={0} y={250} s={1.2} frame={frame+i*3} act="hold" shirt="#9b4d37" hat="helmet"/><BronzeSword x={0} y={-80} s={0.55}/></g>)}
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
    <Person x={300} y={1530} s={1.6} frame={frame} act="hold" shirt="#3da86b" hat="straw"/>
    <WoodenPlough x={540} y={1000} s={1.4}/>
    <g transform={`translate(790 1080) rotate(${Math.sin(frame/4)*12})`}><path d="M-120 120 L120 -120 M-140 20 L20 140" stroke="#6b4b2e" strokeWidth="38" strokeLinecap="round"/><path d="M-180 160 L180 -160" stroke="#c58b4a" strokeWidth="12" strokeDasharray="12 10"/></g>
    <Chip txt="ORMAN: ELLE TEMİZLENİYOR" at={at(6)+0.25} t={t} x={540} y={430} size={48}/>
   </g>}
   {n===7&&<g>
    <SmallCity x={540} y={1050} s={1.2}/>
    <Person x={260} y={1530} s={1.4} frame={frame} act="think" shirt="#c58b4a" hat="hood"/>
    <Person x={820} y={1530} s={1.4} frame={frame} act="shrug" shirt="#3d7be0" hat="turban"/>
    <Chip txt="NÜFUS BÜYÜMÜ DURDU" at={at(7)+0.25} t={t} x={540} y={430} size={52} col="#ff5a4a"/>
   </g>}
   {n===8&&<g>
    <Person x={250} y={1530} s={1.65} frame={frame} act="talk" shirt="#8b4a32" hat="helmet" mustache/>
    <Person x={830} y={1530} s={1.65} frame={frame} act="talk" shirt="#b58b4a" hat="turban" mustache/>
    <BronzeMap x={540} y={770} s={0.9}/>
    <TradeRoute x={540} y={940} s={0.95}/>
    <Bubble x={350} y={850} lines={['ŞU KALAY','MADENİNİ AL!']} p={(p-0.1)/0.35} w={500} fs={46}/>
    <Bubble x={740} y={1160} lines={['HERKES AYNI','HARİTAYA BAKIYOR']} p={(p-0.5)/0.35} w={590} fs={40}/>
    <Chip txt="KOMUTAN • DANIŞMAN" at={at(8)+0.2} t={t} x={540} y={430} size={48}/>
   </g>}
   {n>=9&&<g>
    <BronzeMap x={540} y={920} s={1.2}/>
    <CrackEffect x={540} y={920} s={1.2}/>
    <Chip txt="KALAY YOLU: ÇATIŞMA" at={at(9)+0.25} t={t} x={540} y={430} size={56} col="#ff5a4a"/>
   </g>}
  </Stage>
  {n===1&&title('YIL 100 → 500','#39f0a0')}
  {n===2&&title('MADEN İÇİN SAVAŞ','#ff5a4a')}
  {n===3&&title('BRONZ PAHALI')}
  {n===4&&title('KÜÇÜK KRALLIK','#ff5a4a')}
  {n===5&&title('GURUR BÜYÜK','#fff')}
  {n===6&&title('AHŞAP ALETLE ORMAN','#fff')}
  {n===7&&title('NÜFUS SINIRLI','#ff5a4a')}
  {n===8&&title('HARİTA HERKESİN','#fff')}
  <OutputCard t={t} at={cardAt('s4')} rows={(CARDS as any).s4}/>
 </AbsoluteFill>;
};
