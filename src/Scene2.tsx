import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt } from './timing';
import { beats } from './scene';
import { Stage } from './Stage';
import { Meso, SimGrid, Silk } from './sets2';
import { Person } from './chars';
import { BigText, Chip, OutputCard } from './ui';
import { CopperOre, TinOre, BronzeMap, TradeRoute, Caravan, RuinedCity, MeteorDagger, IronKey, IronKeyDetail, BronzeMapDetail, CrackEffect, SpeechBubble, MeteorImpact } from './demir';
import { OreMine, OreCart, AnimatedTradeRoute, AnimatedCaravan, CollapsingCity, OreVein, BronzeForge, BronzeCasting, BronzeAtmosphere, IronShockLayer, BronzeLegion, BronzeShield, ArrowVolley, BronzeTower, DebrisRain, BronzeArmory, EmptyTinCrate, MetalFlare } from './demir2';
import { Stamp, Glitch, Dust } from './fx';
import CARDS from './ciktilar.json';

const K = '#0a0a0a';

/** Maden kesiti: arka galeri, işçi katmanı, ray/vagon ve cevher parıltısı. */
const MineSequence:React.FC<{frame:number;kind:'copper'|'tin';p:number}> = ({frame,kind,p})=>(
 <g>
  <OreMine x={540} y={1150} s={1.08} frame={frame} kind={kind} workers={4}/>
  <OreCart x={lerp(-220,620,clamp(p/2))} y={1450} s={.82} frame={frame}/>
  <OreVein x={kind==='copper'?260:820} y={870} s={.65} frame={frame} kind={kind} glow={.9}/>
  <g opacity={.55}>
   <path d="M80 720 Q540 600 1000 720" fill="none" stroke="#d5a45d" strokeWidth="12" strokeDasharray="28 18"/>
   <path d="M80 745 Q540 625 1000 745" fill="none" stroke="#4b382a" strokeWidth="22"/>
  </g>
  <Dust frame={frame} n={30} col="#c9b49b" op={.45} speed={1.2}/>
 </g>
);

/** Bronz ticaret bağı: harita üstünde ilerleyen rota, yürüyen kervan ve yükler. */
const TradeSequence:React.FC<{frame:number;p:number;broken?:boolean}> = ({frame,p,broken=false})=>(
 <g>
  <BronzeMapDetail x={540} y={920} s={1.15} frame={frame}/>
  <AnimatedTradeRoute x={540} y={1120} s={1.15} frame={frame} p={clamp(p/2.4)} broken={broken}/>
  <AnimatedCaravan x={540+Math.sin(frame/18)*35} y={1480} s={.8} frame={frame}/>
  <g transform={`translate(540 1580)`} opacity={.7}>
   {[-210,-70,70,210].map((cx,i)=><g key={i} transform={`translate(${cx} ${Math.sin(frame/5+i)*8})`}><rect x="-40" y="-90" width="80" height="100" rx="12" fill={i%2?'#9baab5':'#b96b43'} stroke={K} strokeWidth="8"/><path d="M-25 -70 H25 M-25 -40 H25" stroke="#e7bd83" strokeWidth="7"/></g>)}
  </g>
  <Dust frame={frame} n={34} col="#d5a45d" op={.48} speed={1.8}/>
 </g>
);

/** Yıkım beat'i: şehir parçalanır, taşlar dökülür, toz bulutu katmanlanır. */
const CollapseSequence:React.FC<{frame:number;p:number}> = ({frame,p})=>(
 <g>
  <BronzeAtmosphere frame={frame} mode="war" p={p}/>
  <BronzeTower x={540} y={1380} s={.82} frame={frame} breach={clamp(p/2)}/>
  <CollapsingCity x={540} y={1240} s={1.0} frame={frame} collapse={clamp((p-.2)/1.6)}/>
  <DebrisRain x={540} y={900} s={1} frame={frame} amount={42} fall={1.25}/>
  <Dust frame={frame} n={54} col="#c9b49b" op={.75} speed={2.4} up/>
  <g opacity={clamp((p-.4)/.5)}>
   <path d="M-20 700 L1100 1240 M1100 700 L-20 1240" stroke="#e0342c" strokeWidth="28" strokeLinecap="round"/>
  </g>
 </g>
);

/** Dünya tarihi sahnesinin ilave planları: kalay, göktaşı ve demir işleme. */
const HistoricalBeatLayers:React.FC<{n:number;frame:number;p:number}> = ({n,frame,p})=>(
 <g>
  {n===1&&<g>
   <BronzeAtmosphere frame={frame} mode="sunset" p={p}/>
   <BronzeNightVillage x={540} y={1510} s={.75} frame={frame} lamp={.6}/>
   <BronzeTower x={540} y={1320} s={.62} frame={frame}/>
   <Chip txt="DOĞU AKDENİZ • MÖ 1200" at={0} t={0} x={540} y={500} size={46} col="#fff"/>
  </g>}
  {n===2&&<g>
   <BronzeArmory x={540} y={1300} s={.82} frame={frame}/>
   <BronzeShield x={230} y={1050} s={.72} frame={frame}/>
   <BronzeLegion x={820} y={1450} s={.62} frame={frame} count={4}/>
  </g>}
  {n===3&&<g>
   <MineSequence frame={frame} kind="copper" p={p}/>
   <MineSequence frame={frame} kind="tin" p={p}/>
   <g transform="translate(540 650)"><path d="M-340 0 H340" stroke="#ffd21f" strokeWidth="12" strokeDasharray="22 18"/><circle cx={-340+clamp(p/2)*680} r="28" fill="#fff4b0" stroke={K} strokeWidth="8"/></g>
  </g>}
  {n===4&&<g>
   <MineSequence frame={frame} kind="tin" p={p}/>
   <OreCart x={lerp(-350,680,clamp(p/2))} y={1600} s={.95} frame={frame}/>
   <Miner x={240} y={1570} s={.58} frame={frame} shirt="#b96b43"/>
   <Miner x={830} y={1570} s={.58} frame={frame} shirt="#9baab5"/>
  </g>}
  {n===5&&<TradeSequence frame={frame} p={p}/>}
  {n===6&&<CollapseSequence frame={frame} p={p}/>}
  {n===7&&<g>
   <TradeSequence frame={frame} p={p} broken/>
   <Stamp p={p} txt="ÇÖKTÜ!" x={540} y={1000} col="#e0342c" rot={-10}/>
   <Glitch frame={frame}/>
   <DebrisRain x={540} y={960} s={.9} frame={frame} amount={30} fall={1.6}/>
  </g>}
  {n===8&&<g>
   <BronzeArmory x={540} y={1250} s={.7} frame={frame}/>
   <IronKeyDetail x={540} y={900} s={.78} frame={frame}/>
   <MetalFlare x={540} y={900} frame={frame} strength={.9}/>
   <BronzeCasting x={540} y={1500} s={.65} frame={frame} pour={clamp(p/2)}/>
  </g>}
  {n===9&&<g>
   <MeteorImpact x={540} y={950} s={.85} frame={frame}/>
   <DebrisRain x={540} y={1080} s={.8} frame={frame} amount={38} fall={1.3}/>
   <g transform={`translate(540 1400) rotate(${Math.sin(frame/6)*5})`}><MeteorDagger x={0} y={0} s={1.1}/></g>
   <MetalFlare x={540} y={1220} frame={frame}/>
  </g>}
  {n===10&&<g>
   <OreVein x={250} y={1040} s={.8} frame={frame} kind="copper" glow={.8}/>
   <OreVein x={820} y={1040} s={.8} frame={frame} kind="tin" glow={.8}/>
   <BronzeForge x={540} y={1460} s={.8} frame={frame} heat={1}/>
   <BronzeCasting x={540} y={1100} s={.65} frame={frame} pour={clamp(p/2)}/>
  </g>}
  {n===11&&<g>
   <BronzeForge x={540} y={1450} s={.78} frame={frame} heat={1}/>
   <IronKeyDetail x={540} y={900} s={.7} frame={frame}/>
   <Stamp p={p} txt="ZAMLANDI!" x={540} y={700} col="#e0342c" rot={7}/>
   <Dust frame={frame} n={38} col="#ff9a36" op={.55} speed={1.5} up/>
  </g>}
  {n===12&&<g>
   <BronzeAtmosphere frame={frame} mode="night" p={p}/>
   <EmptyTinCrate x={540} y={1320} s={1.05} frame={frame} open={1}/>
   <BronzeArmory x={540} y={1480} s={.65} frame={frame}/>
   <g opacity={clamp(p/1.2)}><path d="M-40 720 L1120 1320 M1120 720 L-40 1320" stroke="#e0342c" strokeWidth="28" strokeLinecap="round"/></g>
   <Glitch frame={frame}/>
  </g>}
 </g>
);


export const Scene2: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { n, p, at } = beats('s2', t, s);
  const title = (txt: string, color = '#ffd21f') => <BigText t={t} start={at(n) + 0.25} end={at(n + 1)} y={300} lines={[[{ t: txt, c: color }]]} />;
  return <AbsoluteFill>
    <Stage frame={frame} zoom={n===1?1.12-Math.min(p*.035,.08):1.04+Math.min(p*.012,.12)} cy={1100} shake={n===6||n===7?Math.sin(frame*3.4)*14:n===9&&p<.3?Math.sin(frame*4)*10:0}>
      {n<=2?<Meso frame={frame}/>:n<=7?<Silk frame={frame}/>:<SimGrid frame={frame} tint={n>=11?'#ff9a36':'#39f0a0'}/>}
      {n === 1 && <g><RuinedCity x={540} y={1050} s={1.5}/><Chip txt="MÖ 1200" at={at(1)+0.3} t={t} x={540} y={440} size={76}/></g>}
      {n === 2 && <g><BronzeMap x={540} y={850} s={1.6}/><text x="540" y="1200" textAnchor="middle" fontSize="90" fontWeight="900" fill="#f3c27b" stroke={K} strokeWidth="10" paintOrder="stroke fill">BRONZ ÇAĞI</text></g>}
      {n === 3 && <g><CopperOre x={300} y={900} s={1.3}/><TinOre x={780} y={900} s={1.3}/><Chip txt="BAKIR + KALAY" at={at(3)+0.3} t={t} x={540} y={440} size={64}/></g>}
      {n === 4 && <g><CopperOre x={260} y={900} s={1}/><TinOre x={820} y={900} s={0.9}/><TradeRoute x={540} y={1050} s={1.2}/><Caravan x={540} y={1390} s={1.2} frame={frame}/></g>}
      {n === 5 && <g><BronzeMap x={540} y={850} s={1.4}/><TradeRoute x={540} y={1050} s={1.35}/><Caravan x={540} y={1390} s={1.2} frame={frame}/><Chip txt="MEDENİYET TİCARETE BAĞLI" at={at(5)+0.3} t={t} x={540} y={440} size={48}/></g>}
      {n === 6 && <g><RuinedCity x={540} y={1050} s={1.7}/><CrackEffect x={540} y={850} s={1.4}/><Chip txt="UYGARLIKLAR ÇÖKÜYOR" at={at(6)+0.3} t={t} x={540} y={440} size={54}/></g>}
      {n === 7 && <g><TradeRoute x={540} y={930} s={1.3}/><path d="M430 820 L650 1040 M650 820 L430 1040" stroke="#e0342c" strokeWidth="30" strokeLinecap="round"/><Caravan x={540} y={1390} s={1.1} frame={frame}/><Chip txt="TİCARET AĞI KOPTU" at={at(7)+0.3} t={t} x={540} y={440} size={60}/></g>}
      {n === 8 && <g><TinOre x={260} y={900} s={0.9}/><CopperOre x={820} y={900} s={0.9}/><IronKey x={540} y={950} s={1.6}/><Chip txt="SON SEÇENEK: DEMİR" at={at(8)+0.3} t={t} x={540} y={440} size={60}/></g>}
      {n === 9 && <g><MeteorDagger x={540} y={880} s={1.7}/><Chip txt="GÖKTAŞI DEMİRİ" at={at(9)+0.3} t={t} x={540} y={440} size={62}/><text x="540" y="1250" textAnchor="middle" fontSize="48" fontWeight="900" fill="#fff" stroke={K} strokeWidth="9" paintOrder="stroke fill">TUTANKAMON'UN HANÇERİ</text></g>}
      {n === 10 && <g><CopperOre x={240} y={950} s={1}/><TinOre x={540} y={950} s={1}/><IronKey x={840} y={950} s={1.2}/><Person x={540} y={1530} s={1.6} frame={frame} act="think" shirt="#6b4f35" hat="hood"/><Chip txt="CEVHER BOL • İŞLEMEK ZOR" at={at(10)+0.3} t={t} x={540} y={440} size={48}/></g>}
      {n === 11 && <g><Person x={540} y={1530} s={1.7} frame={frame} act="shrug" shirt="#b5653a" hat="fez"/><IronKeyDetail x={540} y={850} s={.8} frame={frame}/><CrackEffect x={540} y={850} s={0.8}/><Chip txt="ÇAresİZLİKTEN ÖĞRENDİLER" at={at(11)+0.3} t={t} x={540} y={440} size={48}/></g>}
      {n === 12 && <g><IronKeyDetail x={540} y={850} s={.9} frame={frame}/><CrackEffect x={540} y={850} s={1.1}/><SpeechBubble x={540} y={1180} s={1} text="ÖĞRENMİYORLAR"/></g>}
undefined
      <HistoricalBeatLayers n={n} frame={frame} p={p}/>\n    </Stage>\n    {n===6&&<IronShockLayer frame={frame} t={t} p={p} scene={2} stamp="ÇÖKTÜ!" hot/>}\n    {n===7&&<IronShockLayer frame={frame} t={t} p={p} scene={2} stamp="YOK!" hot/>}\n    {n===11&&<IronShockLayer frame={frame} t={t} p={p} scene={2} stamp="ZAMLANDI!" hot/>}\n    {n===12&&<IronShockLayer frame={frame} t={t} p={p} scene={2} stamp="BAŞLAMADI!" hot/>}
    {n===1 && title('MÖ 1200 CİVARI','#fff')}{n===2 && title('BRONZ SÜPER METAL')}{n===3 && title('BAKIR + KALAY')}{n===4 && title('KALAY UZAKTAN GELİYOR')}{n===5 && title('MEDENİYET AĞA BAĞLI')}{n===6 && title('ÇÖKÜŞLER BAŞLIYOR','#ff5a4a')}{n===7 && title('TİCARET KOPTU','#ff5a4a')}{n===8 && title('DEMİR SON UMUT','#39f0a0')}{n===9 && title('GÖKTAŞI HANÇER','#aeb7bf')}{n===10 && title('ERİTMEK ZOR','#ff9a36')}{n===11 && title('ÇARESİZLİK','#ff9a36')}{n===12 && title('BU DÜNYADA ÖĞRENİLMİYOR','#ff5a4a')}{n===12 && title('DEMİR YOK: BRONZ ÇAĞI SÜRECEK','#ff5a4a')}
    <OutputCard t={t} at={cardAt('s2')} rows={(CARDS as any).s2}/>
  </AbsoluteFill>;
};
