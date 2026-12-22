import React from 'react';

const K = '#0a0a0a';
const OUT = { stroke: K, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
type D = { x:number; y:number; s?:number; frame:number; p?:number; flip?:boolean };
const pulse = (f:number, a=1, b=0.08) => a + Math.sin(f/5)*b;
const dustX = (f:number, i:number) => ((i*173+f*2.6)%560)-280;

/** Çok katmanlı bakır/k​​alay galerisi: kemer, kaya damarları, ray, vagon ve kıvılcım/toz. */
export const OreMine:React.FC<D & {kind?:'copper'|'tin'; workers?:number}> = ({x,y,s=1,frame,kind='tin',workers=3}) => {
 const ore=kind==='copper'?'#bd6d43':'#9baab5', glint=kind==='copper'?'#f2b18a':'#e7f2fa';
 return <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse cy="100" rx="390" ry="255" fill="#120f13" opacity=".55"/>
  <path d="M-390 130 L-330 -220 L-190 -330 L190 -330 L330 -220 L390 130 L300 240 H-300 Z" fill="#55453a" stroke={K} strokeWidth="16"/>
  <path d="M-340 100 L-290 -190 L-170 -270 H170 L290 -190 L340 100 L260 190 H-260 Z" fill="#29252a" stroke="#806650" strokeWidth="10"/>
  {Array.from({length:8},(_,i)=><path key={i} d={`M${-290+i*78} -200 l${35+(i%3)*15} 90 l${-25+(i%2)*30} 80 l40 90`} fill="none" stroke={i%2?ore:'#6b5b4d'} strokeWidth={12+i%3*4} opacity=".8"/>)}
  <path d="M-260 100 Q-180 -40 -80 50 T100 -30 T260 80" fill="none" stroke={glint} strokeWidth="14" opacity=".7"/>
  <path d="M-300 190 H300 M-270 225 H270" stroke="#8d969e" strokeWidth="18"/>
  {Array.from({length:11},(_,i)=><rect key={i} x={-270+i*54} y="170" width="20" height="70" fill="#755238" stroke={K} strokeWidth="5"/>)}
  <g transform={`translate(${Math.sin(frame/16)*110} 0)`}>
   <rect x="-115" y="60" width="230" height="125" rx="18" fill="#9a6b3c" stroke={K} strokeWidth="12"/>
   <rect x="-95" y="75" width="190" height="86" rx="12" fill={ore} stroke="#f5d2a1" strokeWidth="7"/>
   {[-65,-20,25,70].map(cx=><path key={cx} d={`M${cx} 80 l18 35 l-12 35`} fill="none" stroke={glint} strokeWidth="9"/>)}
   {[-75,75].map(cx=><g key={cx}><circle cx={cx} cy="195" r="36" fill="#30343a" stroke={K} strokeWidth="10"/><circle cx={cx} cy="195" r="13" fill="#b7c0c8" stroke={K} strokeWidth="5"/><path d={`M${cx-22} 195 h44`} stroke={K} strokeWidth="5"/></g>)}
  </g>
  {Array.from({length:workers},(_,i)=><g key={i} transform={`translate(${-250+i*170} ${120+Math.sin(frame/7+i)*5})`}>
   <path d="M-20 0 l-22 70 h20 l20 -42 l18 42 h20 L15 0" fill="#6c4730" stroke={K} strokeWidth="8"/>
   <path d="M-28 -50 q0 -40 28 -40 q28 0 28 40 v52 h-56 z" fill={i%2?'#3d7be0':'#c58b4a'} stroke={K} strokeWidth="8"/>
   <circle cy="-75" r="30" fill="#c98d62" stroke={K} strokeWidth="8"/>
   <path d="M-38 -90 q38 -44 76 0" fill="#d5a45d" stroke={K} strokeWidth="8"/>
   <path d={`M0 -10 L${Math.sin(frame/6+i)*35} -85`} stroke={K} strokeWidth="16" strokeLinecap="round"/>
   <path d={`M0 -10 L${Math.sin(frame/6+i)*35} -85`} stroke="#c58b4a" strokeWidth="9" strokeLinecap="round"/>
  </g>)}
  {Array.from({length:16},(_,i)=><circle key={i} cx={dustX(frame,i)} cy={-180+(i*37)%330+Math.sin(frame/8+i)*20} r={3+i%4} fill="#d9b48a" opacity=".65"/>)}
 </g>;
};

/** Maden işçisi yakın plan: hareketli kazma, kask ışığı ve gölgeli beden. */
export const Miner:React.FC<D & {shirt?:string; tool?:boolean}> = ({x,y,s=1,frame,shirt='#b96b43',tool=true})=><g transform={`translate(${x} ${y}) scale(${s})`}>
 <ellipse cy="10" rx="110" ry="24" fill={K} opacity=".25"/>
 <path d="M-60 -10 L-95 170 H-35 L0 45 L40 170 H100 L60 -10 Z" fill="#45362d" stroke={K} strokeWidth="12"/>
 <path d="M-75 -125 Q0 -175 75 -125 L85 0 Q0 40 -85 0 Z" fill={shirt} stroke={K} strokeWidth="12"/>
 <path d="M-65 -100 L-15 -25 L-60 10 M65 -100 L15 -25 L60 10" fill="none" stroke="#f3c68d" strokeWidth="12"/>
 <circle cy="-180" r="70" fill="#c88c60" stroke={K} strokeWidth="12"/>
 <path d="M-85 -205 Q0 -290 85 -205 L65 -180 H-65 Z" fill="#c58b4a" stroke={K} strokeWidth="12"/>
 <path d="M-55 -205 H55 L40 -220 H-40 Z" fill="#ffd21f" stroke={K} strokeWidth="7"/>
 <ellipse cx="-25" cy="-180" rx="12" ry="15" fill="#fff" stroke={K} strokeWidth="5"/><ellipse cx="25" cy="-180" rx="12" ry="15" fill="#fff" stroke={K} strokeWidth="5"/>
 <circle cx="-25" cy="-180" r="5" fill={K}/><circle cx="25" cy="-180" r="5" fill={K}/>
 <path d="M-25 -140 Q0 -125 25 -140" fill="none" stroke={K} strokeWidth="7"/>
 {tool&&<g transform={`rotate(${Math.sin(frame/4)*32} 80 -80)`}><path d="M80 -80 L130 -260" stroke={K} strokeWidth="28" strokeLinecap="round"/><path d="M80 -80 L130 -260" stroke="#8b5a2b" strokeWidth="17" strokeLinecap="round"/><path d="M60 -270 Q130 -310 200 -270 L185 -240 H75 Z" fill="#9da8b2" stroke={K} strokeWidth="10"/></g>}
 <g opacity={.55+Math.sin(frame/8)*.25}><path d="M-115 -60 l-45 -25 M115 -60 l45 -25" stroke="#ffd21f" strokeWidth="8" strokeLinecap="round"/></g>
</g>;

/** Kalay/bronze vagonu: dönen tekerler ve kayan cevher yığınları. */
export const OreCart:React.FC<D> = ({x,y,s=1,frame})=><g transform={`translate(${x} ${y}) scale(${s})`}>
 <path d="M-170 -90 H170 L130 70 H-130 Z" fill="#8b5a2b" stroke={K} strokeWidth="12"/>
 <path d="M-145 -75 H145 L110 25 H-110 Z" fill="#b77b45" stroke="#e7bd83" strokeWidth="7"/>
 {Array.from({length:9},(_,i)=><path key={i} d={`M${-130+i*32} -55 l${12+i%3*5} -${18+i%4*10} l18 30`} fill="none" stroke={i%2?'#9baab5':'#c87a4d'} strokeWidth="10"/>)}
 {[-100,100].map(cx=><g key={cx} transform={`translate(${cx} 90) rotate(${frame*7})`}><circle r="42" fill="#343a40" stroke={K} strokeWidth="10"/><circle r="26" fill="#aeb7bf" stroke={K} strokeWidth="7"/>{[0,60,120].map(a=><path key={a} transform={`rotate(${a})`} d="M-20 0 H20" stroke={K} strokeWidth="6"/>)}</g>)}
 <path d="M-210 145 H210 M-210 180 H210" stroke="#aeb7bf" strokeWidth="14"/>{Array.from({length:8},(_,i)=><rect key={i} x={-190+i*54} y="125" width="20" height="70" fill="#6e4c31" stroke={K} strokeWidth="5"/>)}
 <g opacity={.6}><path d={`M-160 -120 q-45 -35 -15 -65 q35 -25 50 10`} fill="#dce5ec"/><path d={`M150 -130 q50 -40 20 -75`} fill="#dce5ec"/></g>
</g>;

/** Harita üzerinde parlayan, ilerleyen ve kırılma anında parçalanan ticaret koridoru. */
export const AnimatedTradeRoute:React.FC<D & {broken?:boolean;from?:string;to?:string}> = ({x,y,s=1,frame,p=1,broken=false,from='BAKIR',to='KALAY'})=>{
 const k=Math.max(0,Math.min(1,p));
 return <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-360 0 C-250 -190 -80 180 80 -20 S270 80 360 0" fill="none" stroke="#2a2119" strokeWidth="34" strokeLinecap="round"/>
  <path d="M-360 0 C-250 -190 -80 180 80 -20 S270 80 360 0" fill="none" stroke="#ffd21f" strokeWidth="18" strokeDasharray={`${700*k} 900`} strokeLinecap="round"/>
  <path d="M-360 0 C-250 -190 -80 180 80 -20 S270 80 360 0" fill="none" stroke="#fff4b0" strokeWidth="5" strokeDasharray={`${500*k} 900`} opacity=".8"/>
  <g transform={`translate(${-360+720*k} ${Math.sin(frame/10)*22})`}><circle r="30" fill="#ffd21f" stroke={K} strokeWidth="8"/><circle r="12" fill="#fff"/></g>
  <g transform="translate(-360 -10)"><circle r="48" fill="#b96b43" stroke={K} strokeWidth="10"/><path d="M-20 -15 L20 15 M-20 15 L20 -15" stroke="#f6c08c" strokeWidth="8"/></g>
  <g transform="translate(360 0)"><circle r="48" fill="#9baab5" stroke={K} strokeWidth="10"/><path d="M-22 0 H22 M0 -22 V22" stroke="#e7f2fa" strokeWidth="8"/></g>
  {broken&&<g opacity={Math.max(0,Math.min(1,(p-.72)*5))}><path d="M-45 -70 L-10 -10 L-55 40 L25 100 L10 20 L70 -45" fill="none" stroke="#e0342c" strokeWidth="22"/>{[-1,1].map(d=><path key={d} d={`M${d*90} -80 l${d*70} -65`} stroke="#ffd21f" strokeWidth="15" strokeLinecap="round"/>)}</g>}
 </g>;
};

/** Hareketli kervan: develer/atlılar, yük kumaşları, ayak döngüsü, arkada toz kuyruğu. */
export const AnimatedCaravan:React.FC<D> = ({x,y,s=1,frame})=><g transform={`translate(${x} ${y}) scale(${s})`}>
 <g opacity=".35"><ellipse cx="-80" cy="100" rx="260" ry="30" fill={K}/></g>
 {[-170,0,170].map((cx,i)=><g key={i} transform={`translate(${cx+Math.sin(frame/15+i)*8} ${Math.sin(frame/8+i)*4})`}>
  <path d="M-65 -50 Q-110 -110 -60 -170 Q-10 -205 35 -155 Q70 -105 45 -50 Z" fill="#b88753" stroke={K} strokeWidth="12"/>
  <path d="M-30 -145 Q-5 -215 45 -190 Q80 -165 60 -120 L40 -80" fill="none" stroke="#b88753" strokeWidth="32" strokeLinecap="round"/>
  <ellipse cx="45" cy="-190" rx="42" ry="30" fill="#c99a6b" stroke={K} strokeWidth="9"/>
  <path d="M65 -205 l40 -10 l-20 30 Z" fill="#e7bd83" stroke={K} strokeWidth="7"/>
  <circle cx="58" cy="-200" r="6" fill={K}/>
  <path d="M-50 -80 L-90 30 M-15 -75 L-25 35 M25 -75 L60 25" stroke={K} strokeWidth="24" strokeLinecap="round"/>
  <path d={`M-50 -80 L-90 ${30+Math.sin(frame/4+i)*25} M-15 -75 L-25 ${35+Math.sin(frame/4+i+1)*25} M25 -75 L60 ${25+Math.sin(frame/4+i+2)*25}`} stroke="#8b5a2b" strokeWidth="14" strokeLinecap="round"/>
  <path d="M-65 -135 L-5 -125 L30 -70 L-80 -70 Z" fill={i%2?'#c8342f':'#3d7be0'} stroke={K} strokeWidth="9"/>
  <path d="M-60 -125 L-5 -118 M-45 -105 L15 -100" stroke="#ffd21f" strokeWidth="7"/>
 </g>)}
 {Array.from({length:22},(_,i)=><circle key={i} cx={-320+((frame*3+i*47)%450)} cy={40+(i*19)%95+Math.sin(frame/10+i)*15} r={3+i%5} fill="#c9b49b" opacity={.4+(i%3)*.15}/>)}
 <path d="M-300 125 Q0 170 300 125" fill="none" stroke="#a88b68" strokeWidth="12" strokeDasharray="24 18"/>
</g>;

/** Bronz birlikleri: mızrak/alkan, senkron yürüyüş, kumaş sancak. */
export const BronzeLegion:React.FC<D & {count?:number; alarm?:boolean}> = ({x,y,s=1,frame,count=5,alarm=false})=><g transform={`translate(${x} ${y}) scale(${s})`}>
 {Array.from({length:count},(_,i)=><g key={i} transform={`translate(${-260+i*130} ${Math.sin(frame/3+i)*12})`}>
  <path d="M-25 0 L-42 110 H-8 L0 55 L22 110 H52 L30 0" fill="#795638" stroke={K} strokeWidth="8"/>
  <path d="M-45 -110 Q0 -145 45 -110 L50 0 H-50 Z" fill="#b77b45" stroke={K} strokeWidth="9"/>
  <path d="M-42 -70 H42 M-40 -35 H40" stroke="#e9c48d" strokeWidth="9"/>
  <circle cy="-155" r="42" fill="#c98c60" stroke={K} strokeWidth="9"/>
  <path d="M-55 -180 Q0 -235 55 -180 L45 -145 H-45 Z" fill="#c58b4a" stroke={K} strokeWidth="9"/>
  <path d="M-18 -155 H-5 M18 -155 H31" stroke={K} strokeWidth="8" strokeLinecap="round"/>
  <g transform={`rotate(${Math.sin(frame/4+i)*15} 35 -55)`}><path d="M35 -55 L90 -260" stroke={K} strokeWidth="16"/><path d="M35 -55 L90 -260" stroke="#aeb7bf" strokeWidth="8"/><path d="M70 -270 L90 -320 L110 -270 Z" fill="#dce5ec" stroke={K} strokeWidth="7"/></g>
  <path d="M-80 -85 Q-120 -45 -80 15 Q-30 0 -20 -45 Z" fill={alarm?'#e0342c':'#9baab5'} stroke={K} strokeWidth="9"/><path d="M-65 -70 L-35 -25" stroke="#e7f2fa" strokeWidth="7"/>
 </g>)}
 <g transform={`translate(${270+Math.sin(frame/6)*15} -300)`}><path d="M0 0 V260" stroke={K} strokeWidth="18"/><path d="M10 15 Q100 35 145 90 Q70 150 10 130 Z" fill={alarm?'#e0342c':'#ffd21f'} stroke={K} strokeWidth="9"/><path d="M25 40 L100 90 L25 110" fill="none" stroke="#f6e6a0" strokeWidth="7"/></g>
</g>;

/** Duvarlar parça parça düşerken toz/kırıntı: collapse progress. */
export const CollapsingCity:React.FC<D & {collapse?:number}> = ({x,y,s=1,frame,collapse=0})=><g transform={`translate(${x} ${y}) scale(${s})`}>
 <ellipse cy="110" rx="370" ry="35" fill={K} opacity=".3"/>
 {Array.from({length:9},(_,i)=>{const k=Math.max(0,Math.min(1,collapse*1.4-i*.11));return <g key={i} transform={`translate(${-300+i*75} ${k*180}) rotate(${k*(i%2?28:-32)})`}>
  <rect x="-42" y={-160-(i%3)*65} width="84" height={270+(i%3)*65} fill={i%2?'#8c7865':'#a6947f'} stroke={K} strokeWidth="9"/>
  <path d={`M-42 ${-125-(i%3)*65} H42 M-42 ${-65-(i%3)*65} H42 M-42 ${-5-(i%3)*65} H42`} stroke="#5c5044" strokeWidth="7"/>
  <path d={`M-25 ${-150-(i%3)*65} l20 30 l-18 24`} fill="none" stroke="#d6c1a4" strokeWidth="8"/>
 </g>})}
 {Array.from({length:30},(_,i)=>{const k=(frame*2.2+i*37)%260;return <path key={i} d={`M${-330+(i*67)%660} ${-100+k} l${-12+i%5*7} 20 l18 10`} fill="#b9a28a" stroke={K} strokeWidth="4" opacity={.6-k/420}/>})}
</g>;

/** Ağaç gövdesi, yaprak kütlesi ve baltayla kesme: kesim ilerleyince ağaç yatıyor. */
export const BronzeForest:React.FC<D & {cut?:number}> = ({x,y,s=1,frame,cut=0})=><g transform={`translate(${x} ${y}) scale(${s})`}>
 {[-260,-120,80,250].map((cx,i)=><g key={i} transform={`translate(${cx} 0) rotate(${i===2?cut*65:Math.sin(frame/15+i)*2} 0 0)`}>
  <path d="M-25 0 L-40 -300 H40 L25 0 Z" fill="#8b5a2b" stroke={K} strokeWidth="12"/>
  <path d="M0 -300 L-100 -230 L-80 -340 L-140 -390 L-60 -410 L0 -500 L65 -410 L140 -390 L80 -340 L100 -230 Z" fill={i%2?'#466b36':'#5b7d3b'} stroke={K} strokeWidth="12"/>
  <path d="M-75 -370 Q0 -440 75 -370 M-70 -300 Q0 -360 70 -300" fill="none" stroke="#9dbb68" strokeWidth="10"/>
 </g>)}
 <g transform={`translate(${Math.sin(frame/5)*30} -80) rotate(${-20+Math.sin(frame/4)*35})`}><path d="M0 0 L110 -160" stroke={K} strokeWidth="25" strokeLinecap="round"/><path d="M0 0 L110 -160" stroke="#8b5a2b" strokeWidth="15" strokeLinecap="round"/><path d="M90 -180 Q160 -220 200 -175 L165 -140 L100 -150 Z" fill="#aeb7bf" stroke={K} strokeWidth="9"/></g>
 {Array.from({length:12},(_,i)=><path key={i} d={`M${-150+i*28} 20 l${Math.sin(frame/4+i)*20} -${30+i%4*10}`} stroke="#b96b43" strokeWidth="8" strokeLinecap="round" opacity={cut*.7}/>)}
</g>;

/** Kalay bekleme kuyruğu: sıralanmış halk/kişiler ve ekrana animasyonla gelen fiyat etiketi. */
export const TinQueue:React.FC<D & {price?:number}> = ({x,y,s=1,frame,price=0})=><g transform={`translate(${x} ${y}) scale(${s})`}>
 {Array.from({length:7},(_,i)=><g key={i} transform={`translate(${-300+i*100} ${Math.sin(frame/7+i)*5})`}>
  <circle cy="-120" r="34" fill="#c98c60" stroke={K} strokeWidth="8"/><path d="M-42 -145 Q0 -190 42 -145 L30 -125 H-30 Z" fill="#c58b4a" stroke={K} strokeWidth="8"/>
  <path d="M-40 -75 H40 V35 H-40 Z" fill={i%2?'#3d7be0':'#b96b43'} stroke={K} strokeWidth="8"/>
  <path d="M-28 35 L-45 115 M28 35 L45 115" stroke="#795638" strokeWidth="16" strokeLinecap="round"/>
  {i===6&&<g transform={`translate(20 -250) rotate(-8) scale(${.7+Math.min(price,1)*.3})`}><rect x="-100" y="-55" width="200" height="110" rx="16" fill="#e0342c" stroke={K} strokeWidth="9"/><text textAnchor="middle" y="18" fontSize="50" fontWeight="900" fill="#fff">+${Math.round(price*900)}%</text></g>}
 </g>)}
 <path d="M-350 155 H350" stroke="#ffd21f" strokeWidth="12" strokeDasharray="30 22"/>
</g>;

/** Deniz kıyısında bronz gemi: kısa kıyı menzili, dönen kürekler ve dalga. */
export const CoastBoundShip:React.FC<D & {range?:number}> = ({x,y,s=1,frame,range=1})=><g transform={`translate(${x} ${y}) scale(${s})`}>
 <path d="M-360 40 Q-260 10 -160 40 T40 40 T240 40 T360 40 V170 H-360 Z" fill="#236c93" stroke={K} strokeWidth="10"/>
 {Array.from({length:7},(_,i)=><path key={i} d={`M${-320+i*100} ${75+Math.sin(frame/7+i)*14} q40 -20 80 0`} fill="none" stroke="#8bd4ed" strokeWidth="10" strokeLinecap="round"/>)}
 <g transform={`translate(${Math.sin(frame/12)*70*range} 0)`}>
  <path d="M-260 -10 H260 L170 100 H-170 Z" fill="#8b5a2b" stroke={K} strokeWidth="12"/>
  <path d="M0 -270 V0 M-5 -250 L-180 -40 H-5 Z M10 -230 L170 -40 H10 Z" fill="#e7d3a2" stroke={K} strokeWidth="10"/>
  <path d="M-200 0 L-200 60 M-120 0 L-120 60 M-40 0 L-40 60 M40 0 L40 60 M120 0 L120 60 M200 0 L200 60" stroke="#aeb7bf" strokeWidth="14"/>
  {[-200,-120,-40,40,120,200].map(cx=><g key={cx} transform={`translate(${cx} 30) rotate(${frame*4})`}><circle r="12" fill="#dce5ec"/><path d="M-40 0 H40" stroke="#cbd2d8" strokeWidth="10"/></g>)}
 </g>
 <path d="M-350 185 H350" stroke="#ffd21f" strokeWidth="10" strokeDasharray="22 18"/>
</g>;

/** Mucit ve arızalı bronz makine: piston döngüsü, duman, patlayan kıvılcımlar. */
export const InventorMachine:React.FC<D & {failed?:boolean}> = ({x,y,s=1,frame,failed=false})=><g transform={`translate(${x} ${y}) scale(${s})`}>
 <ellipse cy="170" rx="350" ry="55" fill={K} opacity=".3"/>
 <rect x="-300" y="-170" width="600" height="330" rx="34" fill="#5b6268" stroke={K} strokeWidth="15"/>
 <rect x="-270" y="-140" width="540" height="270" rx="25" fill="#8d969e" stroke="#c5cbd0" strokeWidth="8"/>
 <path d="M-250 -95 H250 M-250 -35 H250 M-250 25 H250" stroke="#626a71" strokeWidth="12"/>
 <circle cx="-150" cy="-40" r="110" fill="#41474e" stroke={K} strokeWidth="12"/><circle cx="-150" cy="-40" r="75" fill="#9baab5" stroke={K} strokeWidth="9"/>
 <g transform={`rotate(${frame*8} -150 -40)`}><path d="M-150 -40 L-150 -115 M-150 -40 L-80 -10 M-150 -40 L-220 -10" stroke="#30343a" strokeWidth="18" strokeLinecap="round"/><circle cx="-150" cy="-40" r="20" fill="#ffd21f" stroke={K} strokeWidth="8"/></g>
 <rect x="10" y="-120" width="140" height="240" rx="22" fill="#b96b43" stroke={K} strokeWidth="10"/><rect x="35" y="-90" width="90" height="180" rx="14" fill="#e5a078" stroke="#6b3925" strokeWidth="7"/>
 <g transform={`translate(200 ${Math.sin(frame*1.2)*45})`}><path d="M0 -160 V80" stroke={K} strokeWidth="26"/><path d="M0 -160 V80" stroke="#dce5ec" strokeWidth="14"/><rect x="-55" y="-190" width="110" height="55" rx="12" fill="#aeb7bf" stroke={K} strokeWidth="9"/></g>
 <rect x="-280" y="130" width="560" height="50" rx="18" fill="#6e4c31" stroke={K} strokeWidth="10"/>
 {failed&&Array.from({length:18},(_,i)=>{const a=i*Math.PI/9+frame/5;return <path key={i} d={`M${Math.cos(a)*250} ${Math.sin(a)*150} L${Math.cos(a)*350} ${Math.sin(a)*250}`} stroke="#ffd21f" strokeWidth="12" strokeLinecap="round"/>;})}
</g>;

/** Mumlu gece: titreyen alev, ışık halkası, karanlıkta boş ufuk ve telefon gag'i. */
export const CandleNight:React.FC<D & {phone?:boolean}> = ({x,y,s=1,frame,phone=true})=><g transform={`translate(${x} ${y}) scale(${s})`}>
 <circle cy="-180" r={250+Math.sin(frame/6)*18} fill="#ff9a36" opacity=".08"/>
 <circle cy="-180" r={170+Math.sin(frame/4)*12} fill="#ffd21f" opacity=".12"/>
 <rect x="-80" y="-120" width="160" height="300" rx="28" fill="#f0e2c4" stroke={K} strokeWidth="12"/>
 <path d="M-80 100 Q-45 70 -20 100 T40 100 T80 100 V180 H-80 Z" fill="#b9a28a" stroke="#806650" strokeWidth="8"/>
 <path d="M0 -120 Q-90 -220 -10 -340 Q100 -230 0 -120" fill="#ff9a36" stroke="#e0342c" strokeWidth="12"/>
 <path d={`M0 -145 Q-40 -220 0 -285 Q50 -220 0 -145`} fill="#fff1a0" stroke="#ffd21f" strokeWidth="8" transform={`scale(${pulse(frame,1,.06)})`}/>
 <path d="M0 -120 V-165" stroke={K} strokeWidth="12" strokeLinecap="round"/>
 {phone&&<g transform="translate(230 -30) rotate(8)"><rect x="-100" y="-210" width="200" height="400" rx="32" fill="#252b34" stroke={K} strokeWidth="14"/><rect x="-78" y="-175" width="156" height="300" rx="18" fill="#111827" stroke="#8d969e" strokeWidth="8"/><text textAnchor="middle" y="-20" fontSize="35" fontWeight="900" fill="#fff">NO</text><text textAnchor="middle" y="40" fontSize="30" fontWeight="900" fill="#ff5a4a">CHARGE</text><circle cy="155" r="12" fill="#8d969e"/></g>}
 {Array.from({length:10},(_,i)=><path key={i} d={`M${-160+i*35} ${-350-Math.sin(frame/5+i)*18} l${Math.sin(frame/3+i)*20} -${25+i%3*12}`} stroke="#ff9a36" strokeWidth="7" strokeLinecap="round" opacity=".55"/>)}
</g>;

/** Üst köşe HUD: simülasyon numarası, yılda hızlı rakam akışı ve kalay stoku meter. */
export const SimulationHUD:React.FC<{frame:number;year:number;stock:number;red?:boolean}> = ({frame,year,stock,red=false})=><g>
 <rect x="42" y="44" width="300" height="74" rx="22" fill="#07121e" stroke="#ffd21f" strokeWidth="6"/>
 <text x="192" y="92" textAnchor="middle" fontSize="34" fontWeight="900" fill="#ffd21f" fontFamily="monospace">SİMÜLASYON #10</text>
 <rect x="42" y="130" width="300" height="78" rx="22" fill="#07121e" stroke="#39f0a0" strokeWidth="6"/>
 <text x="192" y="184" textAnchor="middle" fontSize="42" fontWeight="900" fill="#39f0a0" fontFamily="monospace">YIL {Math.round(year+Math.sin(frame/2)*Math.min(8,year*.01))}</text>
 <rect x="730" y="55" width="300" height="60" rx="20" fill="#07121e" stroke={red?'#e0342c':'#ffd21f'} strokeWidth="6"/>
 <text x="880" y="96" textAnchor="middle" fontSize="30" fontWeight="900" fill={red?'#ff5a4a':'#ffd21f'}>KALAY STOĞU</text>
 <rect x="730" y="128" width="300" height="44" rx="12" fill="#252a32" stroke={K} strokeWidth="5"/>
 <rect x="737" y="135" width={286*Math.max(0,Math.min(1,stock))} height="30" rx="8" fill={red?'#e0342c':'#ffd21f'}/>
 <text x="880" y="218" textAnchor="middle" fontSize="34" fontWeight="900" fill={red?'#ff5a4a':'#fff'}>{stock<.08?'TÜKENDİ':stock<.28?'KRİTİK':`%${Math.round(stock*100)}`}</text>
</g>;

/** Arka plan katmanları: parallax bulut, güneş ışığı, sıcak hava ve kenar vignette. */
export const BronzeAtmosphere:React.FC<{frame:number;mode?:'sunset'|'war'|'coal'|'night';p?:number}> = ({frame,mode='sunset',p=0})=>{
 const sky=mode==='night'?'#090d1b':mode==='war'?'#6a3826':mode==='coal'?'#1b2027':'#d78a4a';
 const glow=mode==='night'?'#ff9a36':mode==='war'?'#e0342c':mode==='coal'?'#8d969e':'#ffd21f';
 return <g>
  <rect width="1080" height="1920" fill={sky}/>
  <circle cx={850+Math.sin(frame/70)*35} cy="350" r={220+Math.sin(frame/12)*10} fill={glow} opacity=".16"/>
  <circle cx={850+Math.sin(frame/70)*35} cy="350" r="145" fill={glow} opacity=".24"/>
  {Array.from({length:8},(_,i)=><g key={i} transform={`translate(${((i*220+frame*(mode==='war'?-.5:.3))%1400)-160} ${260+i*95+Math.sin(frame/25+i)*25})`} opacity={mode==='night'?.1:.3}>
   <ellipse rx={140+i%3*30} ry={35+i%2*15} fill={mode==='coal'?'#59616b':'#f5d0a0'}/><ellipse cx="-65" rx="80" ry="40" fill={mode==='coal'?'#59616b':'#f5d0a0'}/>
  </g>)}
  <path d="M0 1450 Q180 1260 360 1450 T720 1400 T1080 1440 V1920 H0 Z" fill={mode==='night'?'#0b1320':mode==='war'?'#382a25':mode==='coal'?'#282c31':'#7b4a2e'}/>
  <path d="M0 1660 Q270 1500 540 1660 T1080 1620 V1920 H0 Z" fill={mode==='night'?'#05080e':'#493324'} opacity=".8"/>
  {Array.from({length:24},(_,i)=><path key={i} d={`M${i*48} 0 V1920`} stroke="#fff" strokeWidth="2" opacity={.012+Math.sin(frame/20+i)*.006}/>)}
  <rect width="1080" height="1920" fill="none" stroke={K} strokeWidth="30"/>
 </g>;
};


/** Ortak sahne üstü kamera/partikül/şok imzası; üç beat vuruşunda damga cızırtısı. */
import { cam, shake, Dust, Glitch, Stamp } from './fx';

export const IronShockLayer:React.FC<{frame:number;t:number;p:number;scene:number;stamp?:string;hot?:boolean}> = ({frame,t,p,scene,stamp='ÇÖKTÜ!',hot=false})=>{
 const phase=p%3.2;
 const active=phase<.42;
 const stampP=phase;
 const glitchOn=hot&&phase>.08&&phase<.24;
 const hit=shake(t,t-phase,hot?18:10,.42);
 const camera=cam(p,frame,{push:.012,max:.055,sway:4,origin:'50% 55%'});
 return <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{...camera,transform:`translate(${hit.x}px,${hit.y}px) ${camera.transform}`,pointerEvents:'none'}}>
  <defs>
   <radialGradient id={`iron-vignette-${scene}`}>
    <stop offset="48%" stopColor="#000" stopOpacity="0"/>
    <stop offset="100%" stopColor="#000" stopOpacity=".48"/>
   </radialGradient>
   <linearGradient id={`iron-glow-${scene}`} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stopColor={hot?'#ff5a2a':'#ffd21f'} stopOpacity=".22"/>
    <stop offset="100%" stopColor="#ff9a36" stopOpacity="0"/>
   </linearGradient>
  </defs>
  <rect width="1080" height="1920" fill={`url(#iron-vignette-${scene})`}/>
  <rect width="1080" height="820" fill={`url(#iron-glow-${scene})`}/>
  <Dust frame={frame} n={hot?42:28} col={hot?'#ff9a36':'#d8b58b'} op={hot?.65:.38} speed={hot?1.8:.75} up={hot}/>
  {active&&<Stamp p={stampP} txt={stamp} x={540} y={scene===1?860:1040} col={hot?'#e0342c':'#ffd21f'} rot={scene%2?-9:8}/>}
  {glitchOn&&<Glitch frame={frame}/>}
  {Array.from({length:3},(_,i)=>{const k=(p*1.7+i*.33)%1;return <g key={i} opacity={1-k}><path d={`M${120+i*420} ${520+k*420} l${30+Math.sin(frame+i)*20} -65 l30 65 l-35 40 Z`} fill="#ffd21f" stroke="#ff5a2a" strokeWidth="7"/><circle cx={120+i*420} cy={520+k*420} r={10+20*k} fill="#fff4b0"/></g>;})}
 </svg>;
};

/** Çok küçük yakın plan kesmelerinde metal parıltısı lens flare çizgileri. */
export const MetalFlare:React.FC<{x:number;y:number;frame:number;strength?:number}> = ({x,y,frame,strength=1})=>{
 const k=.35+.65*Math.abs(Math.sin(frame/3));
 return <g transform={`translate(${x} ${y}) rotate(${frame*1.8})`} opacity={strength*k}>
  <path d="M-220 0 H220 M0 -180 V180 M-120 -120 L120 120 M-120 120 L120 -120" stroke="#fff4b0" strokeWidth="9" strokeLinecap="round"/>
  <path d="M-160 0 H160 M0 -130 V130" stroke="#fff" strokeWidth="22" strokeLinecap="round" opacity=".45"/>
  <circle r={34+Math.sin(frame/2)*8} fill="#fff4b0" stroke="#ffd21f" strokeWidth="8"/>
 </g>;
};


/** El yapımı bronz kalkan: göbek, kabartmalı perçin, hareketli yansıma. */
export const BronzeShield:React.FC<D & {hit?:number}> = ({x,y,s=1,frame,hit=0})=>(
 <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(frame/8)*5-hit*12})`}>
  <ellipse cy="140" rx="150" ry="32" fill={K} opacity=".3"/>
  <path d="M0 -240 Q155 -200 170 -100 L145 70 Q80 180 0 225 Q-80 180 -145 70 L-170 -100 Q-155 -200 0 -240 Z" fill="#8b5a2b" stroke={K} strokeWidth="16"/>
  <path d="M0 -205 Q130 -170 140 -90 L115 55 Q60 145 0 180 Q-60 145 -115 55 L-140 -90 Q-130 -170 0 -205 Z" fill="#c58b4a" stroke="#e7bd83" strokeWidth="10"/>
  <path d="M0 -180 V155 M-115 -70 H115" stroke="#6b3925" strokeWidth="12"/>
  <path d="M0 -180 L45 -70 L0 55 L-45 -70 Z" fill="#d5a45d" stroke={K} strokeWidth="10"/>
  <circle cy="-70" r="40" fill="#ffd21f" stroke={K} strokeWidth="12"/>
  <circle cy="-70" r="18" fill="#fff4b0"/>
  {[-90,0,90].map(a=><g key={a} transform={`rotate(${a})`}><circle cx="0" cy="-150" r="12" fill="#e7f2fa" stroke={K} strokeWidth="6"/></g>)}
  <path d={`M-100 -130 Q${Math.sin(frame/5)*30} -40 -55 45`} fill="none" stroke="#fff4b0" strokeWidth="10" opacity={.4+.4*Math.sin(frame/6)}/>
 </g>
);

/** Uçuş animasyonlu oklar; savaş beat'inde yönü ve menzili progress ile açılır. */
export const ArrowVolley:React.FC<D & {progress?:number;reverse?:boolean}> = ({x,y,s=1,frame,p=1,progress=1,reverse=false})=>{
 const k=Math.max(0,Math.min(1,progress));
 return <g transform={`translate(${x} ${y}) scale(${s})`}>
  {Array.from({length:9},(_,i)=>{
   const lane=i-4;
   const start=reverse?320:-320;
   const end=reverse?-320:320;
   const xx=start+(end-start)*k;
   const yy=lane*35+Math.sin(frame/4+i)*12;
   return <g key={i} transform={`translate(${xx} ${yy}) rotate(${reverse?180:0})`} opacity={k}>
    <path d="M-90 0 H45" stroke={K} strokeWidth="18" strokeLinecap="round"/>
    <path d="M-90 0 H45" stroke="#8b5a2b" strokeWidth="10" strokeLinecap="round"/>
    <path d="M45 0 L5 -25 L5 25 Z" fill="#aeb7bf" stroke={K} strokeWidth="8"/>
    <path d="M-70 0 L-100 -22 L-85 0 L-100 22 Z" fill="#c58b4a" stroke={K} strokeWidth="6"/>
    <path d="M-25 -5 H20" stroke="#e7f2fa" strokeWidth="5"/>
   </g>;
  })}
  {k>.85&&<g opacity={(k-.85)*6}><path d="M-80 -160 L80 160 M80 -160 L-80 160" stroke="#e0342c" strokeWidth="22" strokeLinecap="round"/></g>}
 </g>;
};

/** Ocak: sıcaklık katmanları, körük ritmi, köz ve dönen baca dumanı. */
export const BronzeForge:React.FC<D & {heat?:number}> = ({x,y,s=1,frame,heat=1})=>(
 <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse cy="170" rx="280" ry="45" fill={K} opacity=".35"/>
  <path d="M-260 120 V-80 L-170 -150 H170 L260 -80 V120 Z" fill="#4a3730" stroke={K} strokeWidth="16"/>
  <path d="M-210 100 V-50 L-145 -110 H145 L210 -50 V100 Z" fill="#8b5a2b" stroke="#d5a45d" strokeWidth="10"/>
  <rect x="-155" y="-60" width="310" height="170" rx="25" fill="#1b1112" stroke={K} strokeWidth="14"/>
  <path d="M-125 80 Q-80 -80 -25 30 T85 -25 T125 75" fill="none" stroke="#e0342c" strokeWidth="28" strokeLinecap="round"/>
  <path d="M-120 70 Q-70 -35 -25 30 T85 -25 T120 75" fill="none" stroke="#ff9a36" strokeWidth="16" strokeLinecap="round"/>
  <path d="M-90 60 Q-45 -20 0 50 T90 45" fill="none" stroke="#ffd21f" strokeWidth="8" strokeLinecap="round"/>
  <g transform={`translate(${-220+Math.sin(frame/5)*15} 0)`}><rect x="-50" y="-10" width="90" height="110" rx="14" fill="#aeb7bf" stroke={K} strokeWidth="10"/><path d="M-25 0 V80" stroke="#dce5ec" strokeWidth="10"/></g>
  {Array.from({length:20},(_,i)=>{const k=(frame*1.4+i*23)%240;return <circle key={i} cx={-100+(i*37)%200+Math.sin(frame/7+i)*20} cy={-120-k} r={5+i%5*2} fill={i%2?'#59636d':'#8d969e'} opacity={.5-k/500}/>;})}
  {Array.from({length:14},(_,i)=>{const a=i*Math.PI/7+frame/3;return <path key={i} d={`M${Math.cos(a)*130} ${Math.sin(a)*100} L${Math.cos(a)*220} ${Math.sin(a)*180}`} stroke={i%2?'#ff9a36':'#ffd21f'} strokeWidth="9" strokeLinecap="round" opacity={heat*(.3+.6*Math.sin(frame/4+i))}/>;})}
 </g>
);

/** Saray hesabı etiket: kırmızı maliyet çerçevesi, altın kabartma ve sallanan fiyat. */
export const PalacePriceTag:React.FC<D & {price?:string}> = ({x,y,s=1,frame,price='1000 ALTIN'})=>(
 <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(frame/7)*4})`}>
  <path d="M-250 -110 L-190 -160 H250 V160 H-250 Z" fill="#1b1217" stroke={K} strokeWidth="14"/>
  <path d="M-225 -90 L-175 -130 H225 V130 H-225 Z" fill="#5b2c28" stroke="#e0342c" strokeWidth="10"/>
  <path d="M-195 -95 H195 V95 H-195 Z" fill="#ffd21f" stroke={K} strokeWidth="12"/>
  <text textAnchor="middle" y="-20" fontSize="42" fontWeight="900" fill="#5b2c28">SARAY HAZİNESİ</text>
  <text textAnchor="middle" y="65" fontSize="64" fontWeight="900" fill="#e0342c" stroke={K} strokeWidth="5" paintOrder="stroke fill">{price}</text>
  <circle cx="-180" cy="-105" r="18" fill="#dce5ec" stroke={K} strokeWidth="8"/>
  <circle cx="180" cy="-105" r="18" fill="#dce5ec" stroke={K} strokeWidth="8"/>
  <path d="M-160 -145 L-120 -185 M160 -145 L120 -185" stroke="#ffd21f" strokeWidth="12" strokeLinecap="round"/>
 </g>
);

/** Parçacık yağmuru: çöken taş ve toprak parçaları, fizik hissi veren salınım. */
export const DebrisRain:React.FC<D & {amount?:number;fall?:number}> = ({x,y,s=1,frame,amount=28,fall=1})=>(
 <g transform={`translate(${x} ${y}) scale(${s})`}>
  {Array.from({length:amount},(_,i)=>{
   const k=(frame*(1.5+i%4*.4)+i*31)%560;
   const xx=-500+(i*73)%1000+Math.sin(frame/6+i)*30;
   return <g key={i} transform={`translate(${xx} ${k*fall-260}) rotate(${frame*4+i*27})`} opacity={.85-k/750}>
    <path d={i%3?'M-15 -12 L20 -20 L28 12 L-8 24 Z':'M-20 -20 L25 -5 L10 25 L-25 10 Z'} fill={i%2?'#a6947f':'#806650'} stroke={K} strokeWidth="6"/>
    <path d="M-8 -8 L10 8" stroke="#d6c1a4" strokeWidth="4"/>
   </g>;
  })}
 </g>
);

/** Mini dünya: deniz, bronz çağ kıtaları ve ışıklı son zoom noktası. */
export const TinyWorld:React.FC<D & {zoom?:number}> = ({x,y,s=1,frame,zoom=1})=>(
 <g transform={`translate(${x} ${y}) scale(${s*zoom})`}>
  <circle r="260" fill="#07121e" stroke={K} strokeWidth="20"/>
  <circle r="240" fill="#236c93" stroke="#39f0a0" strokeWidth="12"/>
  <path d="M-160 -130 L-70 -210 L40 -160 L100 -100 L40 -40 L-40 -20 L-100 60 L-190 20 Z" fill="#8b5a2b" stroke={K} strokeWidth="12"/>
  <path d="M40 30 L160 -30 L210 50 L150 150 L80 190 L20 100 Z" fill="#c58b4a" stroke={K} strokeWidth="12"/>
  <path d="M-20 -180 Q80 -70 -20 20 T80 180" fill="none" stroke="#39f0a0" strokeWidth="8" strokeDasharray="18 12" opacity=".7"/>
  <circle r={180+Math.sin(frame/7)*8} fill="none" stroke="#ffd21f" strokeWidth="8" opacity=".25"/>
  {Array.from({length:18},(_,i)=>{const a=i*Math.PI/9+frame/90;return <circle key={i} cx={Math.cos(a)*280} cy={Math.sin(a)*280} r="8" fill="#ffd21f"/>;})}
 </g>
);


/** Bronz kent kapısı ve katmanlı sur: taş işçiliği, meşaleler, hareketli sancak. */
export const BronzeTower:React.FC<D & {breach?:number}> = ({x,y,s=1,frame,breach=0})=>(
 <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse cy="170" rx="380" ry="45" fill={K} opacity=".3"/>
  <path d="M-350 150 V-170 H-240 V-80 H-150 V-250 H-40 V150 H40 V-250 H150 V-80 H240 V-170 H350 V150 Z" fill="#9a8874" stroke={K} strokeWidth="14"/>
  {[-290,-190,-90,90,190,290].map(cx=><g key={cx}><rect x={cx-22} y="-120" width="44" height="70" rx="12" fill="#282a30" stroke={K} strokeWidth="8"/><path d={`M${cx-15} -105 l30 35 M${cx+15} -105 l-30 35`} stroke="#d5a45d" strokeWidth="6"/></g>)}
  <path d="M-350 150 H350 V210 H-350 Z" fill="#806650" stroke={K} strokeWidth="12"/>
  <path d="M-120 150 V-10 Q0 -180 120 -10 V150 Z" fill="#29252a" stroke={K} strokeWidth="14"/>
  <path d="M-95 150 V-10 Q0 -140 95 -10 V150 Z" fill="#111827" stroke="#c58b4a" strokeWidth="9"/>
  <path d={`M-30 0 L-80 ${breach*130} M30 0 L80 ${breach*130}`} stroke="#e0342c" strokeWidth="16" opacity={breach}/>
  <g transform={`translate(260 -290) rotate(${Math.sin(frame/5)*12})`}><path d="M0 0 V220" stroke={K} strokeWidth="16"/><path d="M10 20 Q100 50 140 100 Q70 160 10 130 Z" fill="#e0342c" stroke={K} strokeWidth="10"/><path d="M30 50 L100 100 L30 120" fill="none" stroke="#ffd21f" strokeWidth="8"/></g>
  {Array.from({length:12},(_,i)=><path key={i} d={`M${-300+i*55} ${-210+Math.sin(frame/4+i)*8} l15 -24 l15 24`} fill="#ffd21f" stroke="#ff9a36" strokeWidth="6" opacity={.3+.5*Math.sin(frame/3+i)}/>)}
 </g>
);

/** Demir yokluğunda boş modern ufuk: gökdelen/tren silüeti hologram gibi çarpılıp çözülür. */
export const GhostInfrastructure:React.FC<D & {vanish?:number}> = ({x,y,s=1,frame,vanish=0})=>(
 <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1-vanish*.8}>
  <path d="M-500 160 H500" stroke="#9baab5" strokeWidth="12" strokeDasharray="22 18"/>
  {[-330,-210,-70,90,230,350].map((cx,i)=><g key={i} transform={`translate(${cx} 0) scale(${1-vanish*.5})`}>
   <rect x="-45" y={-90-(i%3)*90} width="90" height={250+(i%3)*90} fill="#59636d" stroke={K} strokeWidth="10" opacity=".55"/>
   {Array.from({length:4},(_,j)=><rect key={j} x="-28" y={-65-(i%3)*90+j*45} width="18" height="24" fill="#ffd21f" opacity={.35+Math.sin(frame/8+j+i)*.2}/>)}
   <path d={`M-45 ${-90-(i%3)*90} L45 ${-90-(i%3)*90}`} stroke="#9baab5" strokeWidth="8"/>
  </g>)}
  <path d="M-420 50 H420 M-420 90 H420" stroke="#aeb7bf" strokeWidth="14"/>
  {Array.from({length:12},(_,i)=><rect key={i} x={-400+i*70} y="25" width="24" height="100" fill="#795a3b" stroke={K} strokeWidth="5"/>)}
  <path d="M-480 -250 L480 250 M480 -250 L-480 250" stroke="#e0342c" strokeWidth={22+Math.sin(frame/4)*3} strokeLinecap="round" opacity={vanish}/>
  {Array.from({length:20},(_,i)=>{const k=(frame*2+i*41)%400;return <path key={i} d={`M${-450+(i*53)%900} ${-250+k} l${Math.sin(frame/4+i)*25} -35 l20 45`} stroke="#dce5ec" strokeWidth="7" opacity={vanish*.6}/>;})}
 </g>
);

/** Ahşap pulluk kullanan çiftçi tarlası: çizilen furrow, animasyonlu ekin ve karakter. */
export const WoodenField:React.FC<D & {furrow?:number}> = ({x,y,s=1,frame,furrow=1})=>(
 <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-500 0 Q-250 -80 0 0 T500 0 V240 H-500 Z" fill="#7b4a2e" stroke={K} strokeWidth="12"/>
  {Array.from({length:14},(_,i)=><path key={i} d={`M${-480+i*72} 20 q${Math.sin(frame/6+i)*20} 55 0 120 q20 45 0 80`} fill="none" stroke={i%2?'#c58b4a':'#9a6b3c'} strokeWidth="12" strokeLinecap="round"/>)}
  {Array.from({length:18},(_,i)=><g key={i} transform={`translate(${-450+i*52} ${Math.sin(frame/8+i)*8})`}><path d="M0 0 V-80" stroke="#5b7d3b" strokeWidth="12"/><path d="M0 -45 Q-45 -65 -35 -20 Q-10 -10 0 -45 M0 -60 Q45 -80 35 -35 Q10 -20 0 -60" fill="#6e9148" stroke={K} strokeWidth="5"/></g>)}
  <path d={`M-400 150 Q${furrow*120} 100 400 150`} fill="none" stroke="#3a2419" strokeWidth="22" strokeLinecap="round"/>
  <path d={`M-400 155 Q${furrow*120} 105 400 155`} fill="none" stroke="#d5a45d" strokeWidth="8" strokeLinecap="round"/>
  {Array.from({length:16},(_,i)=><circle key={i} cx={-400+i*52+Math.sin(frame/4+i)*8} cy={-40+(i*29)%200} r={4+i%3*3} fill="#ffd21f" opacity=".55"/>)}
 </g>
);

/** Maden girişinde cevher damarları: renkli mineral facet'leri ve kıvılcım. */
export const OreVein:React.FC<D & {kind?:'copper'|'tin';glow?:number}> = ({x,y,s=1,frame,kind='tin',glow=1})=>{
 const base=kind==='copper'?'#b96b43':'#8e9da9';
 const bright=kind==='copper'?'#f2b18a':'#dce5ec';
 return <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-320 120 L-270 -160 L-100 -280 L120 -240 L300 -90 L240 160 L40 260 L-180 220 Z" fill="#55453a" stroke={K} strokeWidth="18"/>
  {Array.from({length:12},(_,i)=><path key={i} d={`M${-250+(i*43)%500} ${-190+(i*31)%340} l${60+i%4*15} -${45+i%3*20} l${-20+i%2*40} ${80+i%4*12} Z`} fill={i%2?base:bright} stroke={K} strokeWidth="8" opacity={.65+.3*Math.sin(frame/6+i)}/>)}
  <path d="M-180 0 L-80 -160 L60 -110 L160 20 L60 150 L-100 120 Z" fill={base} stroke={K} strokeWidth="12"/>
  <path d="M-80 -160 L60 -110 L-20 10 L-180 0 Z" fill={bright} stroke="#6b737b" strokeWidth="8"/>
  <path d="M-20 10 L160 20 L60 150 L-100 120 Z" fill="#303943" stroke={K} strokeWidth="10"/>
  <path d="M-80 -160 L-20 10 L60 150" fill="none" stroke="#fff" strokeWidth="10" opacity={glow*(.3+.5*Math.sin(frame/5))}/>
  {Array.from({length:10},(_,i)=>{const a=i*Math.PI/5+frame/8;return <path key={i} d={`M${Math.cos(a)*130} ${Math.sin(a)*100} L${Math.cos(a)*230} ${Math.sin(a)*180}`} stroke="#ffd21f" strokeWidth="8" strokeLinecap="round" opacity={glow*(.3+.5*Math.sin(frame/4+i) )}/>;})}
 </g>;
};


/** Bronz gemi limanı: rıhtım taşları, halat gerginliği ve dalga hareketi. */
export const BronzeDock:React.FC<D> = ({x,y,s=1,frame})=>(
 <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-520 70 Q-300 25 -80 70 T360 70 T520 70 V220 H-520 Z" fill="#236c93" stroke={K} strokeWidth="12"/>
  {Array.from({length:9},(_,i)=><path key={i} d={`M${-470+i*115} ${100+Math.sin(frame/6+i)*14} q45 -24 90 0`} fill="none" stroke="#8bd4ed" strokeWidth="10" strokeLinecap="round"/>)}
  <path d="M-420 -20 H420 V80 H-420 Z" fill="#806650" stroke={K} strokeWidth="14"/>
  {Array.from({length:10},(_,i)=><rect key={i} x={-400+i*88} y="-10" width="75" height="80" fill={i%2?'#9a8874':'#a6947f'} stroke={K} strokeWidth="8"/>)}
  <path d="M-300 -20 L-220 -190 H220 L300 -20 Z" fill="#8b5a2b" stroke={K} strokeWidth="14"/>
  <path d="M0 -330 V-20 M-10 -310 L-190 -55 H-10 Z M10 -290 L190 -55 H10 Z" fill="#e7d3a2" stroke={K} strokeWidth="12"/>
  <path d="M-300 -15 Q-380 -120 -260 -180" fill="none" stroke={K} strokeWidth="20"/>
  <path d="M-300 -15 Q-380 -120 -260 -180" fill="none" stroke="#c99b61" strokeWidth="10"/>
  <g transform={`translate(280 -230) rotate(${Math.sin(frame/8)*15})`}><path d="M0 0 V200" stroke={K} strokeWidth="14"/><path d="M10 20 Q80 55 120 95 Q70 145 10 125 Z" fill="#e0342c" stroke={K} strokeWidth="9"/></g>
 </g>
);

/** Gece köyü: kandil ışığı, karanlıkta çatılar, bacadan çıkan duman ve gökyüzü. */
export const BronzeNightVillage:React.FC<D & {lamp?:number}> = ({x,y,s=1,frame,lamp=1})=>(
 <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse cy="120" rx="500" ry="90" fill="#05080e" opacity=".55"/>
  <path d="M-520 70 Q-260 -20 0 70 T520 70 V260 H-520 Z" fill="#151d2b" stroke={K} strokeWidth="12"/>
  {[-380,-200,0,210,390].map((cx,i)=><g key={i} transform={`translate(${cx} 0)`}>
   <path d="M-110 90 V-70 L0 -180 L110 -70 V90 Z" fill={i%2?'#6b3925':'#8b5a2b'} stroke={K} strokeWidth="12"/>
   <path d="M-130 -65 L0 -210 L130 -65 Z" fill="#303943" stroke={K} strokeWidth="12"/>
   <rect x="-38" y="-20" width="76" height="110" rx="12" fill="#111827" stroke={K} strokeWidth="9"/>
   <rect x="-75" y="-80" width="48" height="55" rx="8" fill="#ffd21f" stroke={K} strokeWidth="8" opacity={lamp*(.55+.35*Math.sin(frame/7+i))}/>
   <rect x="28" y="-80" width="48" height="55" rx="8" fill="#ffd21f" stroke={K} strokeWidth="8" opacity={lamp*(.55+.35*Math.sin(frame/7+i+1))}/>
   <path d="M0 -180 V-245 H40 V-180" fill="#59636d" stroke={K} strokeWidth="9"/>
   {Array.from({length:4},(_,j)=><ellipse key={j} cx={45+Math.sin(frame/6+j)*15} cy={-280-j*35} rx={25+j*4} ry={16+j*3} fill="#8d969e" opacity={.35-j*.06}/> )}
  </g>)}
  {Array.from({length:24},(_,i)=><circle key={i} cx={-480+(i*41)%960} cy={-300+(i*59)%450} r={3+i%3} fill="#ffd21f" opacity={.25+.3*Math.sin(frame/10+i)}/>)}
 </g>
);

/** Damga kartı: sahneye giren kırmızı/sarı etiket, sallanma ve iki kontur. */
export const ImpactLabel:React.FC<D & {txt:string;col?:string;scaleIn?:number}> = ({x,y,s=1,frame,txt,col='#e0342c',scaleIn=1})=>(
 <g transform={`translate(${x} ${y}) rotate(${Math.sin(frame/5)*3}) scale(${s*scaleIn})`}>
  <rect x="-300" y="-100" width="600" height="200" rx="26" fill="#fff" stroke={K} strokeWidth="22"/>
  <rect x="-275" y="-75" width="550" height="150" rx="18" fill="#fff" stroke={col} strokeWidth="14"/>
  <text textAnchor="middle" y="45" fontSize={txt.length>9?82:110} fontWeight="900" fill={col} stroke={K} strokeWidth="6" paintOrder="stroke fill">{txt}</text>
  <path d="M-245 -50 L-205 -50 M205 50 L245 50" stroke={col} strokeWidth="12" strokeLinecap="round"/>
  <circle cx="-250" cy="-75" r="12" fill="#ffd21f" stroke={K} strokeWidth="5"/>
  <circle cx="250" cy="75" r="12" fill="#ffd21f" stroke={K} strokeWidth="5"/>
 </g>
);


/** Silah deposu: raflarda bronz kılıçlar, yüzey yansıması ve ışık sweep'i. */
export const BronzeArmory:React.FC<D> = ({x,y,s=1,frame})=>(
 <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse cy="180" rx="390" ry="45" fill={K} opacity=".3"/>
  <rect x="-380" y="-250" width="760" height="430" rx="30" fill="#30251e" stroke={K} strokeWidth="16"/>
  <rect x="-345" y="-215" width="690" height="360" rx="22" fill="#6b3925" stroke="#c58b4a" strokeWidth="10"/>
  {[-180,0,180].map(cx=><g key={cx} transform={`translate(${cx} 0)`}>
   <path d="M-70 -170 H70 V-120 H-70 Z" fill="#8b5a2b" stroke={K} strokeWidth="8"/>
   <path d="M-55 -130 L0 65 L55 -130 Z" fill="#c58b4a" stroke={K} strokeWidth="10"/>
   <path d="M0 -110 L20 -20 L0 50 L-20 -20 Z" fill="#e7bd83"/>
   <path d="M-100 65 H100" stroke={K} strokeWidth="20" strokeLinecap="round"/>
   <rect x="-22" y="65" width="44" height="90" rx="10" fill="#8b5a2b" stroke={K} strokeWidth="8"/>
   <path d="M-60 -140 L60 -140" stroke="#ffd21f" strokeWidth="8" opacity={.4+.5*Math.sin(frame/6)}/>
  </g>)}
  <path d={`M${-300+((frame*5)%600)} -210 l80 0 l-80 300 l-80 0 Z`} fill="#fff4b0" opacity=".08"/>
  {Array.from({length:12},(_,i)=><circle key={i} cx={-320+i*58} cy={-235+Math.sin(frame/5+i)*8} r="5" fill="#ffd21f" opacity=".6"/> )}
 </g>
);

/** Telefon batarya gag'i: cam yüzeyi, boş pil ikonu ve mum alevinin titreşen yansıması. */
export const CandlePhoneCloseup:React.FC<D & {battery?:number}> = ({x,y,s=1,frame,battery=0})=>(
 <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(frame/9)*3})`}>
  <ellipse cy="230" rx="330" ry="45" fill={K} opacity=".35"/>
  <rect x="-270" y="-360" width="540" height="720" rx="62" fill="#171d27" stroke={K} strokeWidth="22"/>
  <rect x="-235" y="-325" width="470" height="650" rx="45" fill="#293d52" stroke="#8d969e" strokeWidth="12"/>
  <rect x="-205" y="-290" width="410" height="580" rx="30" fill="#101826" stroke="#9fd8ff" strokeWidth="8"/>
  <rect x="-70" y="-260" width="140" height="22" rx="10" fill="#59636d"/>
  <text textAnchor="middle" y="-120" fontSize="48" fontWeight="900" fill="#fff">BATARYA</text>
  <rect x="-145" y="-70" width="290" height="150" rx="20" fill="#252a32" stroke="#fff" strokeWidth="12"/>
  <rect x="145" y="-25" width="35" height="60" rx="8" fill="#fff"/>
  <rect x="-125" y="-50" width={250*Math.max(0,Math.min(1,battery))} height="110" rx="12" fill={battery<.2?'#e0342c':'#39f0a0'}/>
  <text textAnchor="middle" y="165" fontSize="66" fontWeight="900" fill="#ff5a4a">0%</text>
  <path d="M-190 -250 L-90 -250 L-200 10" fill="none" stroke="#fff" strokeWidth="14" opacity={.12+.1*Math.sin(frame/5)}/>
  <g transform={`translate(0 260) scale(${.75+.08*Math.sin(frame/4)})`}><path d="M0 -30 Q-55 -100 -5 -180 Q60 -100 0 -30" fill="#ff9a36" stroke="#e0342c" strokeWidth="10"/><path d="M0 -45 Q-25 -90 0 -140 Q30 -90 0 -45" fill="#fff1a0"/></g>
 </g>
);


/** Bronz bağlantı köprüsü: ahşap taşıyıcı, bronz bağlantı plakaları ve çatlak ilerlemesi. */
export const BronzeBridge:React.FC<D & {fracture?:number}> = ({x,y,s=1,frame,fracture=0})=>(
 <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse cy="160" rx="420" ry="35" fill={K} opacity=".25"/>
  <path d="M-420 0 Q-210 -110 0 0 T420 0" fill="none" stroke="#8b5a2b" strokeWidth="60" strokeLinecap="round"/>
  <path d="M-420 -15 Q-210 -125 0 -15 T420 -15" fill="none" stroke="#c99b61" strokeWidth="18" strokeLinecap="round"/>
  {Array.from({length:13},(_,i)=><g key={i} transform={`translate(${-390+i*65} ${Math.sin(frame/8+i)*6})`}>
   <rect x="-24" y="-45" width="48" height="100" rx="10" fill="#795a3b" stroke={K} strokeWidth="8"/>
   <rect x="-30" y="-35" width="60" height="30" rx="8" fill="#b96b43" stroke={K} strokeWidth="6"/>
   <circle cy="-20" r="9" fill="#ffd21f" stroke={K} strokeWidth="5"/>
   <path d="M-15 10 H15" stroke="#c99b61" strokeWidth="8"/>
  </g>)}
  <path d="M-380 90 H380" stroke="#6b3925" strokeWidth="18"/>
  <path d={`M-20 -100 L${fracture*65} -20 L-60 45 L${fracture*90} 130`} fill="none" stroke="#e0342c" strokeWidth={fracture*18} strokeLinecap="round"/>
  {Array.from({length:10},(_,i)=>{const k=(frame*2+i*33)%220;return <path key={i} d={`M${-300+(i*61)%600} ${-140+k} l${Math.sin(frame/4+i)*20} -25 l18 35`} fill="#c99b61" stroke={K} strokeWidth="4" opacity={.65-k/400}/>;})}
 </g>
);


/** Döküm potası: sıvı metal akışı, parlayan kalıp ve damla animasyonu. */
export const BronzeCasting:React.FC<D & {pour?:number}> = ({x,y,s=1,frame,pour=0})=>(
 <g transform={`translate(${x} ${y}) scale(${s}) rotate(${-8+pour*18})`}>
  <ellipse cy="190" rx="260" ry="45" fill={K} opacity=".3"/>
  <path d="M-200 -180 H200 L150 40 Q0 140 -150 40 Z" fill="#303943" stroke={K} strokeWidth="16"/>
  <path d="M-170 -150 H170 L130 20 Q0 90 -130 20 Z" fill="#8d969e" stroke="#cfd6dc" strokeWidth="10"/>
  <path d="M-160 -115 Q0 -160 160 -115 L130 -20 Q0 40 -130 -20 Z" fill="#ff9a36" stroke="#e0342c" strokeWidth="10"/>
  <path d="M-120 -110 Q0 -145 120 -110" fill="none" stroke="#fff1a0" strokeWidth="12" strokeLinecap="round"/>
  <path d={`M120 -20 Q${160+pour*35} 70 ${140+pour*45} 190`} fill="none" stroke="#ff9a36" strokeWidth={16+pour*18} strokeLinecap="round" opacity={pour}/>
  {Array.from({length:12},(_,i)=>{const k=(frame*2+i*27)%180;return <circle key={i} cx={140+Math.sin(frame/4+i)*25+pour*35} cy={-10+k*pour} r={4+i%4*3} fill={i%2?'#ffd21f':'#fff1a0'} opacity={pour*(.8-k/240)}/>;})}
  <path d="M-240 -190 Q-300 -120 -240 -50 M240 -190 Q300 -120 240 -50" fill="none" stroke="#b96b43" strokeWidth="26" strokeLinecap="round"/>
  <rect x="-90" y="110" width="180" height="80" rx="20" fill="#5b3928" stroke={K} strokeWidth="12"/>
  <path d="M-65 145 H65" stroke="#ffd21f" strokeWidth="12" strokeLinecap="round"/>
 </g>
);


/** Mini kalay sandığı: boş iç hacim ve kayıp stok vurgusu. */
export const EmptyTinCrate:React.FC<D & {open?:number}> = ({x,y,s=1,frame,open=1})=>(
 <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse cy="125" rx="190" ry="30" fill={K} opacity=".28"/>
  <path d="M-180 -60 H180 V120 H-180 Z" fill="#795a3b" stroke={K} strokeWidth="14"/>
  <path d="M-155 -40 H155 V95 H-155 Z" fill="#30251e" stroke="#c99b61" strokeWidth="9"/>
  {[-140,-70,0,70,140].map(cx=><path key={cx} d={`M${cx} -55 V115`} stroke="#c99b61" strokeWidth="14"/> )}
  <g transform={`translate(0 ${-100-open*80}) rotate(${-10+Math.sin(frame/8)*4})`}><path d="M-190 -25 H190 V25 H-190 Z" fill="#9a6b3c" stroke={K} strokeWidth="12"/><path d="M-150 -10 H150" stroke="#d5a45d" strokeWidth="8"/></g>
  {Array.from({length:8},(_,i)=><circle key={i} cx={-130+i*37} cy={20+Math.sin(frame/4+i)*8} r={4+i%3*3} fill="#9baab5" opacity={.25}/>)}
 </g>
);


/** SİMÜLASYON #10 badge'inde hareket eden kayıt ışığı ve dijital scan sweep. */
export const SimulationHeaderGlint:React.FC<{frame:number;x?:number;y?:number}> = ({frame,x=192,y=80})=>(
 <g transform={`translate(${x} ${y})`}>
  <circle cx="118" cy="-15" r={7+Math.sin(frame/3)*3} fill="#e0342c" stroke={K} strokeWidth="4"/>
  <circle cx="118" cy="-15" r={18+Math.sin(frame/4)*5} fill="#e0342c" opacity=".12"/>
  <path d={`M${-130+((frame*5)%260)} -28 l24 0 l-24 56 l-24 0 Z`} fill="#ffd21f" opacity=".16"/>
  <path d="M-140 24 H140" stroke="#ffd21f" strokeWidth="3" strokeDasharray="8 14" opacity=".25"/>
  <path d="M-140 -24 H140" stroke="#39f0a0" strokeWidth="2" strokeDasharray="4 16" opacity=".18"/>
  <circle cx={-120+((frame*3)%240)} cy="24" r="4" fill="#fff4b0" opacity=".7"/>
  <path d="M-12 -40 L0 -52 L12 -40 M-12 40 L0 52 L12 40" fill="none" stroke="#39f0a0" strokeWidth="4" strokeLinecap="round" opacity=".35"/>
 </g>
);


/** Kontürlü metal shine trail: kısa yatay sweep, altın renkli sparkle'lar. */
export const MetalShineTrail:React.FC<{frame:number;x:number;y:number;w?:number}> = ({frame,x,y,w=260})=>{
 const offset=((frame*7)%w)-w/2;
 return <g transform={`translate(${x} ${y})`} opacity={.3+.5*Math.abs(Math.sin(frame/4))}>
  <path d={`M${-w/2} 0 H${w/2}`} stroke="#303943" strokeWidth="18" strokeLinecap="round"/>
  <path d={`M${-w/2} 0 H${w/2}`} stroke="#dce5ec" strokeWidth="8" strokeLinecap="round"/>
  <path d={`M${offset-35} -18 L${offset} 0 L${offset+35} 18 L${offset} 0 Z`} fill="#fff4b0" stroke="#ffd21f" strokeWidth="5"/>
  <circle cx={offset} cy="0" r={10+Math.sin(frame/3)*4} fill="#fff" stroke="#ffd21f" strokeWidth="5"/>
  <path d={`M${offset-70} 0 H${offset+70}`} stroke="#fff" strokeWidth="4" strokeLinecap="round"/>
  {[-1,1].map(d=><path key={d} d={`M${offset+d*50} -25 l${d*15} -15 l${d*15} 15`} fill="none" stroke="#ffd21f" strokeWidth="5" strokeLinecap="round"/>)}
 </g>;
};


/** Köşe simülasyon kimliği: ince sarı çerçeve, pulse LED ve hareketli scan stripe. */
export const SimulationCornerBadge:React.FC<{frame:number;x?:number;y?:number}> = ({frame,x=52,y=64})=>(
 <g transform={`translate(${x} ${y}) rotate(${Math.sin(frame/15)*1.2})`}>
  <rect width="300" height="70" rx="20" fill="#07121e" stroke="#ffd21f" strokeWidth="6"/>
  <text x="150" y="46" textAnchor="middle" fontSize="34" fontWeight="900" fill="#ffd21f" fontFamily="monospace">SİMÜLASYON #10</text>
  <circle cx="275" cy="18" r={7+Math.sin(frame/3)*2} fill="#e0342c" stroke={K} strokeWidth="3"/>
  <path d={`M${-140+((frame*4)%280)} 10 l25 0 l-25 50 l-25 0 Z`} fill="#fff4b0" opacity=".15"/>
  <path d="M-135 58 H135" stroke="#39f0a0" strokeWidth="2" strokeDasharray="4 12" opacity=".25"/>
 </g>
);
