import React from 'react';
import { AbsoluteFill } from 'remotion';
import { cardAt } from './timing';
import { beats, lerp } from './scene';
import { Stage } from './Stage';
import { Person } from './chars';
import { Hen, Jug, Sack, Sheep, Throne, Emote, Burst } from './para';
import { BigText, Chip, OutputCard, clamp, easeOut } from './ui';
import { PalaceKitchen, Bowl, Cross, Tag, Bubble2, SChip } from './tavuk';
import CARDS from './ciktilar.json';

const K = '#0a0a0a';
const Table: React.FC<{ y?: number }> = ({ y = 1380 }) => <g><rect x="-10" y={y} width="1100" height="40" fill="#c99a66" stroke={K} strokeWidth="7" /><rect x="-10" y={y + 40} width="1100" height="400" fill="#7a4a2b" stroke={K} strokeWidth="7" /></g>;
const Arrow: React.FC<{ x1: number; x2: number; y: number; p: number }> = ({ x1, x2, y, p }) => <g opacity={clamp(p * 3)}><path d={`M${x1} ${y} H${lerp(x1, x2, clamp(p))}`} stroke="#fff" strokeWidth="16" strokeLinecap="round" /><path d={`M${x2 - 40} ${y - 36} L${x2} ${y} L${x2 - 40} ${y + 36}`} stroke="#fff" strokeWidth="16" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={clamp((p - 0.8) * 5)} /></g>;
const mmss = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;

export const Scene4: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { n, p, at, dur } = beats('s4', t, s);
  const zoom = 1.06 + Math.min(p * 0.008, 0.04);
  const eatK = clamp(p / dur(7));
  return (
    <AbsoluteFill>
      <Stage frame={frame} zoom={zoom} cy={1300}>
        <PalaceKitchen frame={frame} />

        {/* 1: saray mutfağı */}
        {n === 1 && (
          <g>
            <Person x={540} y={1560} s={1.8} frame={frame} act="tray" shirt="#f4f1ea" hat="fez" mustache />
            <SChip txt="OSMANLI SARAY MUTFAĞI" at={at(1) + 0.3} t={t} x={540} y={600} size={50} col="#ffd21f" />
          </g>
        )}

        {/* 2: tavuk göğsü tatlısı */}
        {n === 2 && (
          <g>
            <Table />
            <Hen x={230} y={1380} s={1.4} frame={frame} pose="idle" />
            <Arrow x1={380} x2={560} y={1270} p={clamp((p - 0.8) / 0.6)} />
            <Bowl x={760} y={1370} s={1.4} frame={frame} c="#f0d9a0" />
            <SChip txt="TAVUK GÖĞSÜ TATLISI" at={at(2) + 0.5} t={t} x={540} y={640} size={52} col="#ffd21f" />
          </g>
        )}

        {/* 3: lif lif, süt, şeker */}
        {n === 3 && (
          <g>
            <Table />
            <Bowl x={540} y={1370} s={1.9} frame={frame} c="#f0d9a0" />
            {Array.from({ length: 9 }, (_, i) => { const k = clamp((p - 0.3 - i * 0.18) / 0.6); return <path key={i} d={`M${420 + i * 30} ${1290} q${20 + (i % 3) * 8} ${-60 - k * 60} ${(i - 4) * 14} ${-110 - k * 90}`} stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round" opacity={k} />; })}
            <Jug x={170} y={1380} s={0.8} c="#f4f1ea" /><Sack x={920} y={1380} s={1.0} c="#fff" top="#cfd5dc" />
            <SChip txt="SÜT" at={at(3) + 2.2} t={t} x={170} y={1000} size={48} col="#fff" /><SChip txt="ŞEKER" at={at(3) + 3.0} t={t} x={920} y={1020} size={48} col="#fff" />
            <SChip txt="LİF LİF" at={at(3) + 0.4} t={t} x={540} y={640} size={74} col="#ffd21f" />
          </g>
        )}

        {/* 4: kazandibi, rivayet */}
        {n === 4 && (
          <g>
            <Table />
            <Bowl x={260} y={1370} s={1.2} frame={frame} c="#f0d9a0" steam={false} />
            <Arrow x1={400} x2={660} y={1290} p={clamp((p - 1.2) / 0.6)} />
            <Bowl x={800} y={1370} s={1.2} frame={frame} c="#8a4a24" steam={false} />
            <Tag x={260} y={1100} txt="TAVUK GÖĞSÜ" s={40} /><Tag x={800} y={1100} txt="KAZANDİBİ" s={44} c="#ffd21f" />
            <SChip txt="RİVAYET" at={at(4) + 0.4} t={t} x={540} y={640} size={66} col="#ff5a4a" />
            <g opacity={clamp((p - 2.8) / 0.4)}><Tag x={800} y={1000} txt="TAVUKSUZ HÂLİ" s={46} c="#39f0a0" /></g>
          </g>
        )}

        {/* 5: padişah sürprizli tatlı istiyor */}
        {n === 5 && (
          <g>
            <Throne x={700} y={1480} s={1.5} />
            <Person x={700} y={1540} s={1.7} frame={frame} act="idle" shirt="#6b2f9a" hat="crown" mustache />
            <Person x={190} y={1580} s={1.5} frame={frame} act="idle" shirt="#f4f1ea" hat="fez" mustache />
            <Bubble2 x={560} y={760} txt="SÜRPRİZLİ BİR TATLI!" p={p - 0.2} w={820} fs={50} tail={140} />
            <Emote x={190} y={1020} t0={at(5) + 2.4} t={t} kind="!?" s={1.3} dur={2.5} />
          </g>
        )}

        {/* 6: koyun göğsü */}
        {n === 6 && (
          <g>
            <Table />
            <Person x={220} y={1560} s={1.6} frame={frame} act="think" shirt="#f4f1ea" hat="fez" mustache />
            <Sheep x={720} y={1400} s={1.5} frame={frame} walk={false} flip />
            <Bowl x={500} y={1370} s={1.1} frame={frame} c="#d9a066" />
            <SChip txt="KOYUN GÖĞSÜ" at={at(6) + 1.4} t={t} x={540} y={640} size={56} col="#ffd21f" />
            <Emote x={220} y={1010} t0={at(6) + 0.6} t={t} kind="?" s={1.3} dur={3} />
          </g>
        )}

        {/* 7: üç dakika çiğniyor */}
        {n === 7 && (
          <g>
            <Throne x={540} y={1480} s={1.5} />
            <Person x={540} y={1540} s={1.9} frame={frame} act="sip" shirt="#6b2f9a" hat="crown" mustache />
            <Tag x={540} y={700} txt={mmss(180 * eatK)} s={170} c="#ffd21f" />
            <Emote x={800} y={1000} t0={at(7) + 1.2} t={t} kind="…" s={1.3} dur={3} />
          </g>
        )}

        {/* 8: bu tatlı değil, çalışma */}
        {n === 8 && (
          <g>
            <Table />
            <Throne x={540} y={1480} s={1.4} />
            <Person x={540} y={1540} s={1.8} frame={frame} act="angry" shirt="#6b2f9a" hat="crown" mustache />
            <Bubble2 x={540} y={760} txt="BU TATLI DEĞİL, ÇALIŞMA." p={p - 0.1} w={900} fs={46} tail={0} />
          </g>
        )}

        {/* 9: kazandibi doğmuyor */}
        {n === 9 && (
          <g>
            <Table />
            <g opacity={0.35}><Bowl x={540} y={1370} s={1.7} frame={frame} c="#8a4a24" steam={false} /></g>
            <Cross x={540} y={1250} r={190} p={clamp((p - 0.6) / 0.4)} />
            <Tag x={540} y={700} txt="KAZANDİBİ" s={104} c="#ffd21f" /><Tag x={540} y={820} txt="DOĞMADI" s={104} c="#ff5a4a" />
          </g>
        )}

        {/* 10: sütlaç ve eksiklik */}
        {n === 10 && (
          <g>
            <Table />
            <Bowl x={330} y={1370} s={1.5} frame={frame} c="#fffdf0" />
            <circle cx="800" cy="1290" r="140" fill="none" stroke="#fff" strokeWidth="9" strokeDasharray="24 16" strokeDashoffset={-frame * 1.2} />
            <Tag x={800} y={1330} txt="?" s={200} c="#ffd21f" />
            <Person x={540} y={1560} s={1.4} frame={frame} act="idle" shirt="#6b2f9a" hat="crown" mustache />
            <Emote x={540} y={1060} t0={at(10) + 1.6} t={t} kind="💧" s={1.2} dur={4} />
            <Tag x={540} y={680} txt="SADECE SÜTLAÇ" s={80} />
          </g>
        )}
      </Stage>
      {n === 4 && <BigText t={t} start={at(4) + 3.4} y={380} lines={[[{ t: 'AİLESİNDE ' }, { t: 'TAVUK', c: '#ffd21f' }, { t: ' VAR' }]]} />}
      <OutputCard t={t} at={cardAt('s4')} rows={(CARDS as any).s4} />
    </AbsoluteFill>
  );
};
