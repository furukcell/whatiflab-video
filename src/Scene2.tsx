import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt } from './timing';
import { beats } from './scene';
import { Stage } from './Stage';
import { Meso, SimGrid, Silk } from './sets2';
import { Person } from './chars';
import { BigText, Chip, OutputCard } from './ui';
import { CopperOre, TinOre, BronzeMap, TradeRoute, Caravan, RuinedCity, MeteorDagger, IronKey, CrackEffect, SpeechBubble } from './demir';
import CARDS from './ciktilar.json';

const K = '#0a0a0a';

export const Scene2: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { n, p, at } = beats('s2', t, s);
  const title = (txt: string, color = '#ffd21f') => <BigText t={t} start={at(n) + 0.25} end={at(n + 1)} y={300} lines={[[{ t: txt, c: color }]]} />;
  return <AbsoluteFill>
    <Stage frame={frame} zoom={1.12 + Math.min(p * 0.012, 0.08)} cy={1450} shake={n === 6 ? Math.sin(frame * 2) * 3 : 0}>
      {n <= 3 || n === 10 ? <Meso frame={frame} /> : n <= 7 ? <Silk frame={frame} /> : <SimGrid frame={frame} tint={n >= 11 ? '#ff9a36' : '#39f0a0'} />}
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
      {n === 11 && <g><Person x={540} y={1530} s={1.7} frame={frame} act="shrug" shirt="#b5653a" hat="fez"/><IronKey x={540} y={850} s={1.4}/><CrackEffect x={540} y={850} s={0.8}/><Chip txt="ÇAresİZLİKTEN ÖĞRENDİLER" at={at(11)+0.3} t={t} x={540} y={440} size={48}/></g>}
      {n === 12 && <g><IronKey x={540} y={850} s={1.4}/><CrackEffect x={540} y={850} s={1.1}/><SpeechBubble x={540} y={1180} s={1} text="ÖĞRENMİYORLAR"/></g>}
      {n >= 13 && <g><circle cx="540" cy="850" r={260+Math.sin(frame/10)*10} fill="none" stroke="#39f0a0" strokeWidth="8" strokeDasharray="18 14"/><IronKey x={540} y={850} s={1.5}/><text x="540" y="1260" textAnchor="middle" fontSize="72" fontWeight="900" fill="#fff" stroke={K} strokeWidth="10" paintOrder="stroke fill">BRONZ ÇAĞI SÜRECEK</text><Chip txt="#10 • DEMİR YOK" at={at(13)+0.3} t={t} x={540} y={440} size={64}/></g>}
    </Stage>
    {n===1 && title('MÖ 1200 CİVARI','#fff')}{n===2 && title('BRONZ SÜPER METAL')}{n===3 && title('BAKIR + KALAY')}{n===4 && title('KALAY UZAKTAN GELİYOR')}{n===5 && title('MEDENİYET AĞA BAĞLI')}{n===6 && title('ÇÖKÜŞLER BAŞLIYOR','#ff5a4a')}{n===7 && title('TİCARET KOPTU','#ff5a4a')}{n===8 && title('DEMİR SON UMUT','#39f0a0')}{n===9 && title('GÖKTAŞI HANÇER','#aeb7bf')}{n===10 && title('ERİTMEK ZOR','#ff9a36')}{n===11 && title('ÇAresİZLİK','#ff9a36')}{n===12 && title('BU DÜNYADA ÖĞRENİLMİYOR','#ff5a4a')}{n===14 && title('BRONZ ÇAĞI SONSUZ')}
    <OutputCard t={t} at={cardAt('s2')} rows={(CARDS as any).s2}/>
  </AbsoluteFill>;
};
