import React from 'react';
import { AbsoluteFill } from 'remotion';
import { L, W } from './timing';
import { beats, GROUND, lerp } from './scene';
import { Stage } from './Stage';
import { Street, SimGrid } from './sets2';
import { Person } from './chars';
import { Hen, PhoneBig, CoinBig, Earth, Typed, Emote, Burst, Zigzag, rnd } from './para';
import { BigText, Chip, clamp, easeOut } from './ui';

const K = '#0a0a0a';
const MiniPhone: React.FC<{ x: number; y: number; frame: number; k: number; i: number }> = ({ x, y, frame, k, i }) => {
  const a = easeOut(k); if (a <= 0) return null;
  const skin = ['#f0b98a', '#d9a076', '#b9825a', '#f6cba5'][i % 4];
  const glow = 0.6 + 0.4 * Math.sin(frame / 6 + i);
  return (
    <g transform={`translate(${x} ${y}) scale(${a})`}>
      <circle cy="-92" r="34" fill={skin} stroke={K} strokeWidth="6" /><circle cx="-12" cy="-98" r="5" fill={K} /><circle cx="12" cy="-98" r="5" fill={K} />
      <path d="M-14 -78 q14 10 28 0" stroke={K} strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M-58 0 Q-58 -52 0 -56 Q58 -52 58 0 Z" fill={['#3d7be0', '#e0623d', '#3da86b', '#a23de0'][i % 4]} stroke={K} strokeWidth="6" />
      <rect x="-24" y="-64" width="48" height="76" rx="9" fill="#1d1f27" stroke={K} strokeWidth="5" /><rect x="-19" y="-58" width="38" height="64" rx="5" fill="#9fe8ff" opacity={glow} />
    </g>
  );
};

export const Scene1: React.FC<{ t: number; frame: number; s: number; e: number }> = ({ t, frame, s }) => {
  const { n, p, at } = beats('s1', t, s);
  const sim = n >= 10;
  const zoom = n === 6 ? 1 + Math.min(p * 0.12, 0.28) : n === 2 ? 1.12 - Math.min(p * 0.05, 0.12) : 1 + Math.min(p * 0.012, 0.05);
  const shake = n === 4 ? 6 : n === 6 ? 3 : 0;
  const pop = (k: number) => easeOut(k);
  const cy = 1450;
  return (
    <AbsoluteFill>
      <Stage frame={frame} zoom={zoom} cx={540} cy={n === 6 ? 1000 : 1100} shake={shake}>
        {!sim ? <Street frame={frame} /> : <SimGrid frame={frame} />}
        <rect width="1080" height="1920" fill="#ffb34a" opacity={n === 1 ? 0.18 : 0} />

        {/* 1: Ayın biri, sabah dokuz */}
        {n === 1 && (
          <g>
            <g transform={`translate(540 760) rotate(${Math.sin(frame / 2) * 5 * (p > 0.4 && p < 2 ? 1 : 0)})`}>
              <circle r="260" fill="#fff" stroke={K} strokeWidth="14" />
              {Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -230 V-205" stroke={K} strokeWidth={i % 3 ? 7 : 13} strokeLinecap="round" />)}
              <path d={`M0 0 L0 -170`} stroke={K} strokeWidth="14" strokeLinecap="round" transform={`rotate(${lerp(-40, 0, p / 1.2)})`} />
              <path d={`M0 0 L0 -120`} stroke="#e0342c" strokeWidth="18" strokeLinecap="round" transform={`rotate(${270 + lerp(0, 0, p)})`} />
              <circle r="18" fill={K} />
              {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 190} -210) rotate(${d * (30 + Math.sin(frame / 2) * 8)})`}><circle r="62" fill="#ffd21f" stroke={K} strokeWidth="10" /><rect x="-12" y="-96" width="24" height="40" fill="#ffd21f" stroke={K} strokeWidth="8" /></g>)}
            </g>
            <g transform="translate(300 1190)"><rect width="480" height="170" rx="26" fill="#fff" stroke={K} strokeWidth="10" /><rect width="480" height="62" rx="26" fill="#e0342c" stroke={K} strokeWidth="10" /><text x="240" y="46" textAnchor="middle" fontSize="44" fontWeight="900" fill="#fff">AYIN</text><text x="240" y="148" textAnchor="middle" fontSize="108" fontWeight="900" fill={K}>1</text></g>
          </g>
        )}

        {/* 2: Milyarlarca insan */}
        {n === 2 && (
          <g>
            {Array.from({ length: 24 }, (_, i) => <MiniPhone key={i} x={120 + (i % 4) * 280 + ((Math.floor(i / 4) % 2) * 60)} y={520 + Math.floor(i / 4) * 175 + (i % 2) * 20} frame={frame + i} k={(p - i * 0.06) / 0.35} i={i} />)}
          </g>
        )}

        {/* 3-4: tek telefon, bildirim */}
        {(n === 3 || n === 4 || n === 5) && (
          <g>
            <Person x={540} y={1540} s={1.9} frame={frame} act="hold" shirt="#3d7be0" hair mustache={false} />
            {n === 3 && <Emote x={760} y={900} t0={s} t={t} kind="?" s={0} />}
          </g>
        )}
        {(n === 3 || n === 4) && (
          <PhoneBig x={540} y={820 - (n === 4 ? Math.min(p, 0.3) * 0 : 0)} s={0.92} rot={n === 4 ? Math.sin(frame * 1.4) * 1.5 : 0} glow={n === 3 ? '#39f0a0' : '#e0342c'}>
            <text y="-300" textAnchor="middle" fontSize="130" fontWeight="900" fill="#fff" fontFamily="Inter,'DejaVu Sans',sans-serif">09:00</text>
            <g transform={`translate(0 ${lerp(-420, -140, pop(p / 0.5))})`} opacity={n === 3 ? 1 : 0}>
              <rect x="-176" y="-62" width="352" height="124" rx="26" fill="#f4fff8" stroke="#39f0a0" strokeWidth="8" />
              <text x="-142" y="-12" fontSize="30" fontWeight="900" fill="#1f7a4d" fontFamily="Inter,'DejaVu Sans',sans-serif">BANKA • şimdi</text>
              <text x="-142" y="34" fontSize="38" fontWeight="900" fill="#0a0a0a" fontFamily="Inter,'DejaVu Sans',sans-serif">Maaşınız yatmıştır ✓</text>
            </g>
            {n === 4 && <g>
              <circle r="90" cy="40" fill="none" stroke="#e0342c" strokeWidth="18" strokeDasharray="60 40" transform={`rotate(${frame * 9} 0 40)`} />
              <text y="70" textAnchor="middle" fontSize="150" fontWeight="900" fill="#e0342c">✕</text>
              <text y="210" textAnchor="middle" fontSize="40" fontWeight="900" fill="#9fb4c8" fontFamily="Inter,'DejaVu Sans',sans-serif">bekleniyor...</text>
            </g>}
          </PhoneBig>
        )}
        {n === 4 && <Emote x={760} y={1000} t0={at(4) + 0.5} t={t} kind="💧" />}

        {/* 5: yok yok yok */}
        {n === 5 && (
          <g>
            {[
              { k: 'maaş', x: 270, y: 560, d: <g><rect x="-110" y="-60" width="220" height="120" rx="12" fill="#6fd08a" stroke={K} strokeWidth="8" /><circle r="38" fill="#e8ffe8" stroke={K} strokeWidth="6" /><text y="16" textAnchor="middle" fontSize="48" fontWeight="900" fill={K}>₺</text></g>, l: 'MAAŞ' },
              { k: 'banka', x: 810, y: 560, d: <g><path d="M-120 -40 L0 -110 L120 -40 Z" fill="#c9bfa0" stroke={K} strokeWidth="8" strokeLinejoin="round" />{[-80, -27, 27, 80].map((cx) => <rect key={cx} x={cx - 14} y="-34" width="28" height="86" fill="#f3ecd8" stroke={K} strokeWidth="6" />)}<rect x="-130" y="52" width="260" height="22" fill="#c9bfa0" stroke={K} strokeWidth="7" /></g>, l: 'BANKA' },
              { k: 'kredi', x: 270, y: 1010, d: <g><rect x="-120" y="-76" width="240" height="152" rx="20" fill="#3d7be0" stroke={K} strokeWidth="8" /><rect x="-120" y="-34" width="240" height="34" fill="#1d1f27" /><rect x="-88" y="26" width="60" height="38" rx="6" fill="#ffd21f" stroke={K} strokeWidth="5" /></g>, l: 'KREDİ KARTI' },
              { k: 'ay', x: 810, y: 1010, d: <g><rect x="-110" y="-100" width="220" height="200" rx="22" fill="#fff" stroke={K} strokeWidth="8" /><rect x="-110" y="-100" width="220" height="56" rx="22" fill="#e0342c" stroke={K} strokeWidth="8" /><text y="64" textAnchor="middle" fontSize="110" fontWeight="900" fill={K}>30</text></g>, l: 'AY SONU' },
            ].map((it, i) => {
              const k = clamp((t - W('s1_05', it.k) + 0.15) / 0.35); if (k <= 0) return null;
              const x = clamp((t - W('s1_05', it.k) - 0.6) / 0.2);
              return <g key={i} transform={`translate(${it.x} ${it.y}) scale(${0.5 + 0.5 * easeOut(k)})`} opacity={easeOut(k)}>
                <circle r="190" fill="#fff" opacity="0.93" stroke={K} strokeWidth="10" /><g transform="scale(0.9)">{it.d}</g>
                <text y="260" textAnchor="middle" fontSize="48" fontWeight="900" fill="#fff" stroke={K} strokeWidth="10" paintOrder="stroke fill" fontFamily="Inter,'DejaVu Sans',sans-serif">{it.l}</text>
                {x > 0 && <path d={`M-160 -160 L${-160 + 320 * x} ${-160 + 320 * x} M160 -160 L${160 - 320 * clamp(x * 1.4 - 0.4)} ${-160 + 320 * clamp(x * 1.4 - 0.4)}`} stroke="#e0342c" strokeWidth="34" strokeLinecap="round" />}
              </g>;
            })}
          </g>
        )}

        {/* 6: iyi bir şey mi? */}
        {n === 6 && (
          <g>
            <Person x={540} y={1540} s={2.1} frame={frame} act="think" shirt="#3d7be0" hair />
            <Emote x={760} y={900} t0={at(6) + 0.6} t={t} kind="?" s={2.2} dur={3} />
            <Emote x={330} y={960} t0={at(6) + 1.1} t={t} kind="?" s={1.5} dur={3} />
            <Emote x={820} y={1210} t0={at(6) + 1.6} t={t} kind="!?" s={1.4} dur={3} />
          </g>
        )}

        {/* 7: tavuk sözü */}
        {n === 7 && (
          <g>
            <Person x={300} y={1530} s={1.7} frame={frame} act="idle" shirt="#3d7be0" hair />
            <Hen x={Math.min(780, lerp(1250, 780, p / 1.2))} y={1500} s={2.5} frame={frame} pose={p < 1.2 ? 'walk' : 'idle'} crown />
            <g transform="translate(540 720)" opacity={easeOut((p - 1.6) / 0.4)}>
              <rect x="-330" y="-110" width="660" height="220" rx="30" fill="#fff" stroke={K} strokeWidth="10" /><text y="-10" textAnchor="middle" fontSize="70" fontWeight="900" fill="#e0342c" fontFamily="Inter,'DejaVu Sans',sans-serif">BORÇ DURUMU</text>
              <text y="72" textAnchor="middle" fontSize="76" fontWeight="900" fill={K} fontFamily="Inter,'DejaVu Sans',sans-serif">1 TAVUK 🐔</text>
            </g>
            <Burst x={780} y={1150} t0={at(7) + 1.2} t={t} />
          </g>
        )}

        {/* 8: para hiç icat edilmeseydi */}
        {n === 8 && (() => { const g = clamp((p - 1.3) / 0.8); return (
          <g>
            <rect width="1080" height="1920" fill="#0a0f1c" opacity={0.55 + 0.25 * g} />
            <CoinBig x={540} y={820} r={250} spin={frame / 6} glitch={g} />
            {g > 0 && Array.from({ length: 12 }, (_, i) => <rect key={i} x={140 + rnd(i + Math.floor(frame / 2)) * 800} y={540 + rnd(i + 20 + Math.floor(frame / 2)) * 560} width={80 + rnd(i) * 220} height="14" fill={i % 2 ? '#39f0ff' : '#ff3d9a'} opacity={g * 0.8} />)}
            {g >= 1 && <Burst x={540} y={820} t0={at(8) + 2.1} t={t} c="#39f0ff" r={340} />}
          </g>
        ); })()}

        {/* 9: dünya nasıl işlerdi */}
        {n === 9 && (
          <g>
            <rect width="1080" height="1920" fill="#0a0f1c" opacity="0.8" />
            <Earth x={540} y={800} r={240 + Math.sin(frame / 12) * 8} frame={frame} />
            <Emote x={800} y={520} t0={at(9) + 0.4} t={t} kind="?" s={2} dur={3} />
          </g>
        )}

        {/* 10-11: simülasyon başlıyor */}
        {sim && (
          <g>
            <g transform="translate(90 560)"><rect width="900" height="620" rx="30" fill="#04101c" stroke="#39f0a0" strokeWidth="6" opacity="0.92" />
              <Typed x={40} y={90} t={t} at={at(10) + 0.1} cps={n === 10 ? 22 : 80} size={38} lines={['> SİMÜLASYON BAŞLATILIYOR...', '> evren.yükle()  [TAMAM]', '> para = null', '> insanlar = 8.000.000.000', '> tavuk = çok']} />
              <rect x="40" y="440" width="820" height="34" rx="17" fill="none" stroke="#39f0a0" strokeWidth="5" />
              <rect x="46" y="446" width={808 * clamp((t - at(10) - 0.2) / (n === 10 ? 3.4 : 0.6))} height="22" rx="11" fill="#39f0a0" />
              <text x="450" y="540" textAnchor="middle" fontSize="44" fontWeight="900" fill="#39f0a0" fontFamily="'DejaVu Sans Mono',monospace">{Math.round(100 * clamp((t - at(10) - 0.2) / (n === 10 ? 3.4 : 0.6)))}%</text>
            </g>
          </g>
        )}
        {n === 11 && (
          <g>
            <rect width="1080" height="1920" fill="#050a18" opacity={clamp(p / 0.3) * 0.7} />
            <g transform="translate(540 1000)">
              <circle r="300" fill="none" stroke="#39f0a0" strokeWidth="5" strokeDasharray="14 18" transform={`rotate(${frame * 3})`} /><circle r="220" fill="none" stroke="#39f0ff" strokeWidth="4" strokeDasharray="8 14" transform={`rotate(${-frame * 5})`} />
              <text textAnchor="middle" y="40" fontSize="120" fontWeight="900" fill="#ffd21f" stroke={K} strokeWidth="9" paintOrder="stroke fill" fontFamily="'DejaVu Sans Mono',monospace">{(() => { const k = clamp(p / 2.4); const yr = Math.round(lerp(2026, -3000, k * k)); return yr < 0 ? `M.Ö. ${-yr}` : String(yr); })()}</text>
            </g>
          </g>
        )}
      </Stage>
      {n === 1 && <BigText t={t} start={at(1) + 0.9} end={at(2)} y={330} lines={[[{ t: 'SABAH ' }, { t: '09:00', c: '#ffd21f' }]]} />}
      {n === 3 && <BigText t={t} start={at(3) + 0.9} end={at(4)} y={330} lines={[[{ t: 'MAAŞ ' }, { t: 'GÜNÜ', c: '#ffd21f' }]]} />}
      {n === 4 && <BigText t={t} start={at(4) + 0.2} end={at(5)} y={330} lines={[[{ t: 'GELMİYOR', c: '#ff5a4a' }]]} />}
      {n === 6 && <BigText t={t} start={at(6) + 0.2} end={at(7)} y={330} lines={[[{ t: 'İYİ BİR ' }, { t: 'ŞEY MİYDİ?', c: '#ffd21f' }]]} />}
      {n === 8 && <BigText t={t} start={at(8) + 1.4} end={at(9)} y={330} lines={[[{ t: 'PARA ' }, { t: 'YOK', c: '#ffd21f' }]]} />}
      {n === 10 && <BigText t={t} start={at(10) + 0.1} end={at(11)} y={330} lines={[[{ t: 'SİMÜLASYON' }], [{ t: 'BAŞLIYOR', c: '#39f0a0' }]]} />}
      {n === 11 && <Chip txt="MEZOPOTAMYA" at={at(11) + 1.6} t={t} x={540} y={420} size={64} />}
    </AbsoluteFill>
  );
};
