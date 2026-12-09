import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L } from './timing';
import { Globe } from './Globe';
import { Bedroom, CityDay, Egypt, GelinSalon, Highlands, Office } from './sets';
import { Cup, Person, Tray, Zzz } from './chars';
import { BigText, Chip, OutputCard, clamp, ease, easeOut } from './ui';
import CARDS from './ciktilar.json';

const K = '#0a0a0a';
type S = { t: number; frame: number; s: number; e: number };
const pick = (sc: string, count: number, t: number, s: number) => {
  const at = (n: number) => L(`${sc}_${String(n).padStart(2, '0')}`).start - 0.1;
  let n = 1;
  for (let i = 2; i <= count; i++) if (t >= at(i)) n = i;
  return { at, n, p: Math.max(0, t - (n === 1 ? s : at(n))) };
};
const Stage: React.FC<{ p: number; children: React.ReactNode }> = ({ p, children }) => (
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0, transform: `scale(${1 + Math.min(p * 0.025, 0.12)})`, transformOrigin: '50% 65%' }}>{children}</svg>
);
const Bubble = ({ x, y, lines, p, w = 760, crossed }: { x: number; y: number; lines: string[]; p: number; w?: number; crossed?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${easeOut(p / 0.3)})`}>
    <rect x={-w / 2} y="-110" width={w} height={70 + lines.length * 80} rx="50" fill="#fff" stroke={K} strokeWidth="10" />
    <path d="M-40 -40 l-30 90 l90 -70 Z" fill="#fff" stroke={K} strokeWidth="10" strokeLinejoin="round" />
    <text textAnchor="middle" fontSize="60" fontWeight="900" fill={K}>{lines.map((l, i) => <tspan key={i} x="0" y={i * 80 - 20}>{l}</tspan>)}</text>
    {crossed && <path d={`M${-w / 2 + 30} -80 L${w / 2 - 30} ${lines.length * 80 - 30}`} stroke="#e0342c" strokeWidth="26" strokeLinecap="round" />}
  </g>
);
const Stamp = ({ p, txt, y = 900 }: { p: number; txt: string; y?: number }) => (
  <g transform={`translate(540 ${y}) rotate(-10) scale(${2 - easeOut(p / 0.25)})`} opacity={clamp(p / 0.15)}>
    <rect x="-420" y="-110" width="840" height="220" rx="30" fill="#fff" stroke="#e0342c" strokeWidth="24" />
    <text y="52" textAnchor="middle" fontSize="110" fontWeight="900" fill="#e0342c">{txt}</text>
  </g>
);
const Ghost = ({ x, y, s = 1.4, frame }: { x: number; y: number; s?: number; frame: number }) => (
  <g opacity={0.3 + 0.2 * Math.sin(frame / 5)}><Cup x={x} y={y} s={s} frame={frame} steam={false} /></g>
);

// ---------------- SAHNE 7: KIZ İSTEME ----------------
const GX = 230, FX = 450, MX = 650, BX = 860, PY = 1575;
export const Scene7: React.FC<S> = ({ t, frame, s }) => {
  const { at, n, p } = pick('s7', 22, t, s);
  const cast = (o: { g?: string; f?: string; m?: string; b?: string; bx?: number } = {}) => (
    <g>
      <Person x={GX} y={PY} s={1.1} frame={frame} act={(o.g || 'idle') as any} shirt="#2a2a33" tie />
      <Person x={FX} y={PY} s={1.1} frame={frame + 11} act={(o.f || 'idle') as any} shirt="#7a4a4a" mustache flip />
      <Person x={MX} y={PY} s={1.1} frame={frame + 23} act={(o.m || 'idle') as any} shirt="#8a5a8f" hair flip />
      <Person x={o.bx ?? BX} y={PY} s={1.1} frame={frame + 31} act={(o.b || 'idle') as any} shirt="#c8587a" hair flip />
    </g>
  );
  const glassNear = (x: number, y: number, s2: number, tilt: number) => (
    <g transform={`translate(${x + 40 * s2} ${y - 272 * s2}) rotate(${tilt}) scale(${s2})`}>
      <path d="M-26 -40 L-20 40 H20 L26 -40 Z" fill="#bfe8f5" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    </g>
  );
  return (
    <AbsoluteFill style={{ background: '#05070f' }}>
      {n === 1 && <Globe lon={25 + p * 3} lat={39} scale={420 + ease(p / 2.5) * 700} cy={880} frame={frame} pin={{ lon: 35, lat: 39 }} />}
      {n >= 2 && (
        <Stage p={p}>
          <GelinSalon frame={frame} />
          {n === 2 && cast()}
          {n === 3 && cast({ g: 'wave', f: 'wave', m: 'wave', b: 'wave' })}
          {n === 4 && cast()}
          {n === 5 && <g>{cast()}<g transform={`translate(540 1000) scale(${1.2 + easeOut(p / 0.4) * 1.4})`}><Cup x={0} y={0} frame={frame} /></g></g>}
          {n === 6 && <g>{cast({ b: 'tray', bx: 700, g: 'sip' })}<g transform="translate(790 1370)"><Cup x={0} y={0} s={0.4} frame={frame} /></g></g>}
          {n === 7 && <g><rect width="1080" height="1920" fill="#14102c" opacity="0.7" /><g transform="translate(540 1050) scale(2.4)"><Cup x={0} y={0} frame={frame} salt /></g></g>}
          {n === 8 && (
            <g>{cast({ g: 'idle' })}
              <rect x="140" y="560" width="800" height="50" rx="25" fill="#33363f" stroke={K} strokeWidth="8" />
              <rect x="140" y="560" width={800 * clamp(p / 3)} height="50" rx="25" fill="#ffd21f" stroke={K} strokeWidth="8" />
              <text x="540" y="520" textAnchor="middle" fontSize="60" fontWeight="900" fill="#fff" stroke={K} strokeWidth="6">DAMADIN SABRI</text>
            </g>
          )}
          {n === 9 && <g>{cast()}<Ghost x={540} y={1000} s={2} frame={frame} />{p > 0.7 && <Stamp p={p - 0.7} txt="KAHVE YOK" y={760} />}</g>}
          {n === 10 && <g>{cast()}{[GX, FX, MX, BX].map((x, i) => <text key={x} x={x} y={1130 - Math.abs(Math.sin(frame / 9 + i * 2)) * 20} textAnchor="middle" fontSize="150" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="7">?</text>)}</g>}
          {n === 11 && (
            <g>{cast({ f: 'angry' })}
              <g transform="translate(540 1000) scale(2)"><Tray x={0} y={0} glass salt frame={frame} /></g>
              {p > 1.5 && <path d="M300 680 L780 1060 M780 680 L300 1060" stroke="#e0342c" strokeWidth="30" strokeLinecap="round" />}
            </g>
          )}
          {n === 12 && cast({ b: 'tray', bx: Math.max(780, 1400 - p * 280) })}
          {n === 13 && <g><rect width="1080" height="1920" fill="#14102c" opacity="0.6" /><g transform="translate(540 1050) scale(3)"><Tray x={0} y={0} glass salt frame={frame} /></g></g>}
          {n === 14 && <g>{cast({ g: 'idle', b: 'idle' })}{glassNear(GX, PY, 1.1, -25 - Math.sin(frame / 6) * 10)}</g>}
          {(n === 15 || n === 16) && <Person x={540} y={1800} s={2.1} frame={frame} act="idle" shirt="#7a4a4a" mustache />}
          {n === 16 && <Bubble x={540} y={640} lines={['Evladım, nasıl?']} p={p} />}
          {n === 17 && <Person x={540} y={1800 - Math.abs(Math.sin(p * 7)) * 30 * (p < 1 ? 1 : 0)} s={2.1} frame={frame} act="idle" shirt="#2a2a33" tie />}
          {n === 18 && <g><Person x={540} y={1800} s={2.1} frame={frame} act="idle" shirt="#2a2a33" tie /><Bubble x={540} y={640} lines={['Su gibi.']} p={p} w={520} /></g>}
          {n === 19 && <g>{cast()}<Stamp p={p - 0.2} txt="SABIR TESTİ: YOK" y={760} /></g>}
          {n === 20 && (
            <g>{cast({ g: 'wave', b: 'idle' })}
              {Array.from({ length: 24 }, (_, i) => <rect key={i} x={(i * 97) % 1060} y={((i * 211 + frame * (6 + (i % 4))) % 1500) + 100} width="22" height="22" fill={['#ffd21f', '#e0342c', '#3d7be0', '#49a86a'][i % 4]} stroke={K} strokeWidth="3" transform={`rotate(${frame * 5 + i * 20})`} />)}
            </g>
          )}
          {(n === 21 || n === 22) && (
            <g>
              <rect width="1080" height="1920" fill="#2a2030" opacity="0.45" />
              <Person x={540} y={1800} s={2.1} frame={frame} act="angry" shirt="#c8587a" hair />
              {n === 22 && (
                <g transform="translate(540 760)">
                  <rect x="-400" y="-120" width="800" height="240" rx="40" fill="#fff" stroke={K} strokeWidth="10" strokeDasharray="30 20" strokeDashoffset={-frame} />
                  <text textAnchor="middle" y="30" fontSize="74" fontWeight="900" fill={K}>İNTİKAM FIRSATI</text>
                  {p > 1 && <Stamp p={p - 1} txt="KAYIP" y={0} />}
                </g>
              )}
            </g>
          )}
        </Stage>
      )}
      {n === 1 && <Chip txt="TÜRKİYE" at={s + 0.3} t={t} x={540} y={330} size={62} />}
      <BigText t={t} start={at(3)} end={at(4)} y={380} lines={[[{ t: 'KIZ ' }, { t: 'İSTEME', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(5)} end={at(6)} y={360} lines={[[{ t: 'KAHVE!', c: '#ffd21f' }]]} base={230} />
      <BigText t={t} start={at(7) + 0.2} end={at(8)} y={360} lines={[[{ t: 'TUZLU ' }, { t: 'KAHVE', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(13) + 0.2} end={at(14)} y={330} lines={[[{ t: 'TUZLU ' }, { t: 'SU', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(20) + 0.4} end={at(21)} y={330} lines={[[{ t: 'EN KOLAY' }], [{ t: 'DAMAT ADAYI', c: '#ffd21f' }]]} base={120} />
      <OutputCard t={t} at={at(22) + 3.6} rows={(CARDS as any).s7} y={200} />
    </AbsoluteFill>
  );
};

// ---------------- SAHNE 8: FİNAL ----------------
export const Scene8: React.FC<S> = ({ t, frame, s }) => {
  const { at, n, p } = pick('s8', 18, t, s);
  const slow = Math.floor(frame / 2);
  return (
    <AbsoluteFill style={{ background: '#05070f' }}>
      {(n <= 2 || n >= 15) && <Globe lon={30 + (t - s) * 5} lat={25} scale={n >= 15 ? 380 : 700 - Math.min(t - s, 6) * 55} cy={900} frame={frame} />}
      {n >= 3 && n <= 14 && (
        <Stage p={p}>
          {n === 3 && <g><Highlands frame={frame} /><Person x={540} y={1650} s={1.3} frame={slow} act="sow" hat="turban" shirt="#b5653a" /></g>}
          {n === 4 && <CityDay frame={frame} />}
          {n === 5 && <g><Egypt frame={frame} /><path d={`M300 ${900 + Math.sin(frame / 8) * 15} l60 -120 l90 100 l90 -140 l90 140 l90 -100 l60 120 Z`} fill="#ffd21f" stroke={K} strokeWidth="10" strokeLinejoin="round" /></g>}
          {n === 6 && <g><CityDay frame={frame} /><g transform={`translate(540 ${1100 - p * 250})`}><path d="M-60 150 V-60 Q0 -220 60 -60 V150 Z" fill="#fff" stroke={K} strokeWidth="9" /><circle cy="-40" r="28" fill="#5cc8f0" stroke={K} strokeWidth="8" /></g></g>}
          {n === 7 && <g><CityDay frame={frame} />{[0, 1, 2].map((i) => <g key={i}><Person x={((i * 420 + frame * 1.2) % 1350) - 130} y={1700} s={1.05} frame={slow + i * 7} act="walk" shirt={['#e0524a', '#3d7be0', '#49a86a'][i]} /><Zzz x={((i * 420 + frame * 1.2) % 1350) - 100} y={1330} frame={frame + i * 20} s={0.8} /></g>)}</g>}
          {n === 8 && <g><Office frame={frame} /><Person x={540} y={1470} s={1.5} frame={frame} act="idle" shirt="#3d7be0" /></g>}
          {n === 9 && <g><Office frame={frame} /><Person x={540} y={1470} s={1.5} frame={frame} act="idle" shirt="#3d7be0" /><Bubble x={540} y={640} lines={['Kahve olmadan', 'ben kendime', 'gelemem.']} p={p} w={800} /><Ghost x={820} y={1400} frame={frame} s={0.9} /></g>}
          {n === 10 && <rect width="1080" height="1920" fill="#0b0d1c" />}
          {n === 11 && <g><Bedroom frame={frame} time="08.45" day /><Zzz x={440} y={1140} frame={frame} s={1.2} /></g>}
          {n === 12 && <g><Bedroom frame={frame} time="21.00" /><Zzz x={440} y={1140} frame={frame} s={1.2} /></g>}
          {n === 13 && <g><rect width="1080" height="1920" fill="#14102c" /><g transform={`translate(540 ${1000 + Math.sin(frame / 10) * 14})`}><path d="M-150 120 L-90 -40 H90 L150 120 Z" fill="#3a3f4a" stroke={K} strokeWidth="12" /><circle cy="-120" r="100" fill="none" stroke="#3a3f4a" strokeWidth="40" /><text y="85" textAnchor="middle" fontSize="80" fontWeight="900" fill="#fff">BEDEL</text></g></g>}
          {n === 14 && <g><CityDay frame={frame} />{[0, 1, 2, 3, 4, 5].map((i) => <Zzz key={i} x={80 + i * 180} y={900 + (i % 2) * 120} frame={frame + i * 11} s={0.9} />)}</g>}
        </Stage>
      )}
      <BigText t={t} start={s + 0.3} end={at(3)} y={420} lines={[[{ t: 'SİMÜLASYON' }], [{ t: 'TAMAMLANDI', c: '#ffd21f' }]]} />
      {n >= 3 && n <= 6 && <Chip txt={`✓ ${['TARIM', 'ŞEHİRLER', 'İMPARATORLUKLAR', 'TEKNOLOJİ'][n - 3]}`} at={at(n)} t={t} x={540} y={330} size={62} />}
      <BigText t={t} start={at(7) + 0.4} end={at(8)} y={330} lines={[[{ t: 'BİRAZ DAHA' }], [{ t: 'UYKULU', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(11) + 0.8} end={at(12)} y={500} lines={[[{ t: '08.45', c: '#ff4438' }]]} base={250} />
      <BigText t={t} start={at(14)} end={at(15)} y={330} lines={[[{ t: 'SABAHLAR' }], [{ t: 'KİMSENİN DEĞİL', c: '#ffd21f' }]]} />
      <BigText t={t} start={at(15)} end={at(18)} y={420} lines={[[{ t: 'WHAT IF ' }, { t: 'LAB', c: '#ffd21f' }]]} base={190} />
      <BigText t={t} start={at(18) + 0.2} y={480} lines={[[{ t: 'SIRADA NEYİ' }], [{ t: 'DEĞİŞTİRELİM?', c: '#ffd21f' }]]} />
    </AbsoluteFill>
  );
};
