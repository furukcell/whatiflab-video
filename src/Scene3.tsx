import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt } from './timing';
import { beats } from './scene';
import { Stage } from './Stage';
import { Meso, Silk, SimGrid } from './sets2';
import { Person } from './chars';
import { BigText, Chip, OutputCard, Bubble, clamp, easeOut } from './ui';
import { TinOre, WoodenPlough, BronzeSword, SpeechBubble, CrackEffect, WoodenPloughDetail } from './demir';
import { TinQueue, EmptyTinCrate, BronzeLegion, BronzeShield, WoodenField, BronzeNightVillage, BronzeAtmosphere, SimulationHUD, IronShockLayer, PalacePriceTag, BronzeTower } from './demir2';
import { Stamp, Dust } from './fx';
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


/** Köy sahnesinin ortak ışık/katman planı: gün batımı, uzakta köy ve ön planda toz. */
const FarmAtmosphere:React.FC<{frame:number;n:number;p:number}> = ({frame,n,p})=>(
 <g>
  <BronzeAtmosphere frame={frame} mode="sunset" p={p}/>
  <g opacity=".25">
   <path d={`M0 ${1160+Math.sin(frame/35)*18} L180 980 L360 1150 L580 940 L790 1120 L1080 970 V1500 H0 Z`} fill="#493324"/>
   <path d={`M0 ${1310+Math.cos(frame/30)*20} L230 1160 L430 1280 L650 1120 L880 1300 L1080 1160 V1580 H0 Z`} fill="#241c1a"/>
  </g>
  <BronzeNightVillage x={540} y={1550} s={.42} frame={frame} lamp={n===1?.45:.2}/>
  <Dust frame={frame} n={22} col="#d5a45d" op={.35} speed={.7}/>
 </g>
);

/** Tarım/kral kaynak dağıtımı için canlı props, hareketli kuyruk ve asker tepkileri. */
const FarmBeatLayers:React.FC<{frame:number;n:number;p:number}> = ({frame,n,p})=>(
 <g>
  {n===1&&<g>
   <EmptyTinCrate x={540} y={1210} s={.72} frame={frame} open={.85}/>
   <TinQueue x={540} y={1510} s={.7} frame={frame} price={.15}/>
   <BronzeTower x={540} y={1100} s={.5} frame={frame} breach={.05}/>
   <g transform={`translate(540 750) rotate(${Math.sin(frame/7)*4})`}><rect x="-260" y="-80" width="520" height="160" rx="22" fill="#5b2c28" stroke={K} strokeWidth="10"/><text textAnchor="middle" y="25" fontSize="58" fontWeight="900" fill="#ffd21f">KRALİYET PANİĞİ</text></g>
  </g>}
  {n===2&&<g>
   <EmptyTinCrate x={540} y={1240} s={.95} frame={frame} open={1}/>
   <Stamp p={p} txt="YOK!" x={540} y={850} col="#e0342c" rot={-12}/>
   <g opacity={.5}><path d="M-20 780 L1100 1280 M1100 780 L-20 1280" stroke="#e0342c" strokeWidth="22"/></g>
   <Dust frame={frame} n={36} col="#9baab5" op={.5} speed={1.4} up/>
  </g>}
  {n===3&&<g>
   <BronzeLegion x={540} y={1490} s={.7} frame={frame} count={5} alarm/>
   <BronzeShield x={250} y={1090} s={.68} frame={frame}/>
   <BronzeShield x={830} y={1090} s={.68} frame={frame} hit={clamp(p/2)}/>
   <g transform={`translate(540 730) scale(${.9+Math.sin(frame/6)*.05})`}><rect x="-270" y="-80" width="540" height="160" rx="22" fill="#b96b43" stroke={K} strokeWidth="10"/><text textAnchor="middle" y="22" fontSize="56" fontWeight="900" fill="#fff">ASKERE TAHSİS</text></g>
  </g>}
  {n===4&&<g>
   <WoodenField x={540} y={1270} s={.85} frame={frame} furrow={clamp(p/3)}/>
   <WoodenPloughDetail x={540} y={1160} s={.75} frame={frame}/>
   <g transform={`translate(540 700) rotate(${Math.sin(frame/8)*5})`}><rect x="-250" y="-80" width="500" height="160" rx="22" fill="#30251e" stroke={K} strokeWidth="10"/><text textAnchor="middle" y="24" fontSize="56" fontWeight="900" fill="#ffd21f">AHŞAP ALET</text></g>
  </g>}
  {n===5&&<g>
   <TinQueue x={540} y={1510} s={.9} frame={frame} price={clamp(p/2)}/>
   <PalacePriceTag x={540} y={920} s={.75} frame={frame} price="KALAY +%300"/>
   <Stamp p={p} txt="ZAMLANDI!" x={540} y={680} col="#e0342c" rot={8}/>
  </g>}
  {(n===6||n===7)&&<g>
   <WoodenField x={540} y={1390} s={.65} frame={frame} furrow={.45}/>
   <Person x={180} y={1580} s={.8} frame={frame} act="wave" shirt="#3da86b" hat="straw"/>
   <Person x={900} y={1580} s={.8} frame={frame} act="shrug" shirt="#c58b4a" hat="straw" flip/>
   <g opacity={.6}><path d="M120 1150 Q540 980 960 1150" fill="none" stroke="#ffd21f" strokeWidth="12" strokeDasharray="24 18"/></g>
   <Dust frame={frame} n={28} col="#d5a45d" op={.4} speed={1}/>
  </g>}
  {n===8&&<g>
   <EmptyTinCrate x={540} y={1280} s={.72} frame={frame} open={1}/>
   <WoodenField x={540} y={1460} s={.52} frame={frame} furrow={.45}/>
   <Stamp p={p} txt="YOK!" x={540} y={820} col="#e0342c" rot={-7}/>
   <Dust frame={frame} n={28} col="#d5a45d" op={.45} speed={.8}/>
  </g>}
 </g>
);

/** Sayaç: sahne içi n/p ile yıl ve kalay stoğu monotonic ilerler, bar S4'e yaklaşırken kızarır. */
const FarmHUD:React.FC<{frame:number;n:number;p:number}> = ({frame,n,p})=>{
 const progress=clamp((n-1+p/4)/8);
 const year=Math.round(progress*100);
 const stock=.75-.20*progress;
 return <SimulationHUD frame={frame} year={year} stock={stock} red={false}/>;
};

export const Scene3: React.FC<{t:number;frame:number;s:number;e:number}> = ({t,frame,s}) => {
 const {n,p,at}=beats('s3',t,s);
 const zoom=1.04+Math.min(p*0.012,0.08);
 const title=(txt:string,col='#ffd21f')=><BigText t={t} start={at(n)+0.22} end={at(n+1)} y={330} lines={[[{t:txt,c:col}]]} base={105}/>;
 return <AbsoluteFill>
  <Stage frame={frame} zoom={zoom} cy={1250} shake={n===2&&p<.3?Math.sin(frame*4)*12:n===5&&p<.25?Math.sin(frame*3)*10:0}>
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
    <Person x={250} y={1530} s={1.7} frame={frame} act="hold" shirt="#3da86b" hat="straw"/>
    <Person x={830} y={1530} s={1.7} frame={frame} act="think" shirt="#c58b4a" hat="straw" flip/>
    <WoodenField x={540} y={1350} s={.65} frame={frame} furrow={clamp(p/3)}/>
    <WoodenPloughDetail x={540} y={1120} s={.58} frame={frame}/>
    <Chip txt="KÖYLÜ TOPRAĞI EŞİYOR" at={at(6)+0.25} t={t} x={540} y={450} size={50}/>
   </g>}
   {n===7&&<g>
    <Person x={250} y={1530} s={1.7} frame={frame} act="wave" shirt="#3da86b" hat="straw"/>
    <Person x={830} y={1530} s={1.7} frame={frame} act="think" shirt="#c58b4a" hat="straw" flip/>
    <Bubble x={350} y={900} lines={['KALAY','GELDİ Mİ?']} p={(p-0.1)/0.35} w={500} fs={54}/>
    <TinOre x={540} y={690} s={0.45}/>
    <Chip txt="ÇİFTÇİ KOMŞUSUNA SESLENİYOR" at={at(7)+0.25} t={t} x={540} y={450} size={48}/>
   </g>}
   {n===8&&<g>
    <Person x={250} y={1530} s={1.7} frame={frame} act="shrug" shirt="#3da86b" hat="straw"/>
    <Person x={830} y={1530} s={1.7} frame={frame} act="wave" shirt="#c58b4a" hat="straw" flip/>
    <Bubble x={740} y={1120} lines={['GELMEDİ.','TOPRAĞI İKNA EDECEĞİZ.']} p={(p-0.1)/0.4} w={620} fs={44}/>
    <EmptyTinCrate x={540} y={1320} s={.55} frame={frame} open={1}/>
    <Chip txt="KOMŞU: KALAY YOK" at={at(8)+0.25} t={t} x={540} y={450} size={50} col="#ff5a4a"/>
   </g>}
   <FarmBeatLayers frame={frame} n={n} p={p}/>
  </Stage>
  {n===2&&<IronShockLayer frame={frame} t={t} p={p} scene={3} stamp="YOK!" hot/>}
  {n===5&&<IronShockLayer frame={frame} t={t} p={p} scene={3} stamp="ZAMLANDI!" hot/>}
  {n===7&&<IronShockLayer frame={frame} t={t} p={p} scene={3} stamp="YOK!" hot/>}
  {n===8&&<IronShockLayer frame={frame} t={t} p={p} scene={3} stamp="BAŞLAMADI!" hot/>}
  {n===1&&title('KRALLAR PANİKTE','#fff')}
  {n===2&&title('KALAY KASASI BOŞ','#ff5a4a')}
  {n===3&&title('ASKER ÖNCELİKLİ','#ffd21f')}
  {n===4&&title('PULLUK AHŞAPTA','#fff')}
  {n===5&&title('KALAY FİYATI: UÇTU','#ff5a4a')}
  {n===6&&title('TOPRAK EŞİLİYOR','#fff')}
  {n===7&&title('KALAY GELDİ Mİ?','#fff')}
  {n===8&&title('BU YIL DA TOPRAĞI İKNA','#ff5a4a')}
  {n===1&&title('YIL 0 → 100','#39f0a0')}
  <OutputCard t={t} at={cardAt('s3')} rows={(CARDS as any).s3}/>
 </AbsoluteFill>;
};
