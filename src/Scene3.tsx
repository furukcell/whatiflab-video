import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt } from './timing';
import { beats } from './scene';
import { Stage } from './Stage';
import { Meso, Silk, SimGrid } from './sets2';
import { Person } from './chars';
import { BigText, Chip, OutputCard, Bubble, clamp, easeOut } from './ui';
import { TinOre, WoodenPlough, BronzeSword, SpeechBubble, CrackEffect } from './demir';
import CARDS from './ciktilar.json';

const K = '#0a0a0a';
const Year: React.FC<{t:number; p:number}> = ({t,p}) => <g>
  <rect x="48" y="70" width="360" height="104" rx="24" fill="#07121e" stroke="#39f0a0" strokeWidth="7"/>
  <text x="228" y="138" textAnchor="middle" fontSize="54" fontWeight="900" fill="#39f0a0" fontFamily="monospace">YIL {Math.round(clamp(p/7)*100)}</text>
  <rect x="720" y="80" width="310" height="72" rx="18" fill="#07121e" stroke="#8e9da9" strokeWidth="6"/>
  <text x="875" y="128" textAnchor="middle" fontSize="34" fontWeight="900" fill="#fff">KALAY STOĞU</text>
  <rect x="720" y="165" width="310" height="34" rx="14" fill="#202833" stroke={K} strokeWidth="5"/>
  <rect x="726" y="171" width={298*(1-clamp(p/7))} height="22" rx="10" fill="#ffd21f"/>
</g>;

export const Scene3: React.FC<{t:number;frame:number;s:number;e:number}> = ({t,frame,s}) => {
 const {n,p,at}=beats('s3',t,s);
 const zoom=1.04+Math.min(p*0.012,0.08);
 const title=(txt:string,col='#ffd21f')=><BigText t={t} start={at(n)+0.22} end={at(n+1)} y={330} lines={[[{t:txt,c:col}]]} base={105}/>;
 return <AbsoluteFill>
  <Stage frame={frame} zoom={zoom} cy={1450} shake={n===5?Math.sin(frame*2.7)*5:0}>
   {n<=2? <Silk frame={frame}/>:n<=6?<Meso frame={frame}/>:<SimGrid frame={frame} tint="#39f0a0"/>}
   <Year t={t} p={p}/>
   {n===1&&<g>
    <rect x="160" y="1040" width="760" height="230" rx="30" fill="#6b4b2e" stroke={K} strokeWidth="10"/>
    {[0,1,2,3].map(i=><rect key={i} x={220+i*160} y="1090" width="120" height="120" fill="#a47a4d" stroke={K} strokeWidth="8"/>)}
    <TinOre x={540} y={850} s={0.7}/>
    <Person x={280} y={1530} s={1.5} frame={frame} act="think" shirt="#bd7b45" hat="straw"/>
    <Person x={800} y={1530} s={1.5} frame={frame} act="shrug" shirt="#3d7be0" hat="turban"/>
    <Chip txt="KALAY BEKLENİYOR" at={at(1)+0.3} t={t} x={540} y={450} size={54}/>
   </g>}
   {n===2&&<g>
    <rect x="260" y="820" width="560" height="420" rx="24" fill="#5b4632" stroke={K} strokeWidth="12"/>
    <rect x="310" y="880" width="460" height="300" fill="#1a1a1a" stroke="#9c805f" strokeWidth="8"/>
    <text x="540" y="1040" textAnchor="middle" fontSize="76" fontWeight="900" fill="#e0342c" stroke={K} strokeWidth="8" paintOrder="stroke fill">BOŞ!</text>
    <CrackEffect x={540} y={1050} s={0.8}/>
    <Chip txt="KALAY KASASI: 0" at={at(2)+0.2} t={t} x={540} y={450} size={62} col="#ff5a4a"/>
   </g>}
   {n===3&&<g>
    <Person x={780} y={1530} s={1.9} frame={frame} act="hold" shirt="#6a2f9a" hat="crown" mustache/>
    {[0,1,2,3].map(i=><g key={i} transform={`translate(${260+i*170} 1050) rotate(${Math.sin(frame/7+i)*10})`}><rect x="-42" y="-100" width="84" height="190" rx="12" fill="#b88945" stroke={K} strokeWidth="8"/><path d="M-20 -50 H20 M-20 0 H20 M-20 50 H20" stroke="#f2d18a" strokeWidth="8"/></g>)}
    <Chip txt="BRONZ ÖNCE ASKERE" at={at(3)+0.25} t={t} x={540} y={450} size={58}/>
   </g>}
   {n===4&&<g>
    <WoodenPlough x={540} y={1050} s={1.7}/>
    <Person x={300} y={1530} s={1.7} frame={frame} act="hold" shirt="#3da86b" hat="straw"/>
    <Person x={800} y={1530} s={1.4} frame={frame} act="think" shirt="#c58b4a" hat="hood"/>
    <Chip txt="AHŞAP PULLUK" at={at(4)+0.25} t={t} x={540} y={450} size={64}/>
   </g>}
   {n===5&&<g>
    <TinOre x={540} y={1000} s={1.1}/>
    <g transform={`translate(540 700) scale(${0.8+0.3*Math.sin(frame/5)})`}><rect x="-280" y="-85" width="560" height="170" rx="24" fill="#e0342c" stroke={K} strokeWidth="10"/><text textAnchor="middle" y="25" fontSize="72" fontWeight="900" fill="#fff">+%300</text></g>
    <Person x={220} y={1530} s={1.5} frame={frame} act="shrug" shirt="#3da86b" hat="straw"/>
    <Chip txt="KALAY FİYATI ZAMLANDI" at={at(5)+0.2} t={t} x={540} y={450} size={48} col="#ff5a4a"/>
   </g>}
   {n===6&&<g>
    <Person x={250} y={1530} s={1.7} frame={frame} act="talk" shirt="#3da86b" hat="straw"/>
    <Person x={830} y={1530} s={1.7} frame={frame} act="talk" shirt="#c58b4a" hat="straw" flip/>
    <Bubble x={350} y={900} lines={['KALAY','GELDİ Mİ?']} p={(p-0.1)/0.35} w={500} fs={54}/>
    <Bubble x={740} y={1120} lines={['GELMEDİ...','TOPRAĞI İKNA EDELİM']} p={(p-0.55)/0.35} w={620} fs={44}/>
    <TinOre x={540} y={690} s={0.45}/>
    <Chip txt="KÖYLÜ DİYALOĞU" at={at(6)+0.3} t={t} x={540} y={450} size={56}/>
   </g>}
   {n>=7&&<g>
    <Person x={540} y={1530} s={1.7} frame={frame} act="shrug" shirt="#bd7b45" hat="straw"/>
    <SpeechBubble x={540} y={940} s={1.15} text="KALAY YOK"/>
    <Chip txt="#10 • STOĞUN SONU" at={at(7)+0.25} t={t} x={540} y={450} size={58} col="#ff5a4a"/>
   </g>}
  </Stage>
  {n===1&&title('KRALLAR PANİKTE','#fff')}
  {n===2&&title('KALAY KASASI BOŞ','#ff5a4a')}
  {n===3&&title('ASKER ÖNCELİKLİ','#ffd21f')}
  {n===4&&title('PULLUK AHŞAPTA','#fff')}
  {n===5&&title('KALAY FİYATI: UÇTU','#ff5a4a')}
  {n===6&&title('KALAY GELDİ Mİ?','#fff')}
  {n===7&&title('YIL 0 → 100','#39f0a0')}
  <OutputCard t={t} at={cardAt('s3')} rows={(CARDS as any).s3}/>
 </AbsoluteFill>;
};
