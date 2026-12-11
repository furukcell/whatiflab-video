import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { FPS, SCENES } from './timing';
import { Subtitles, Vignette, slide, FONT } from './ui';
import { Scene1 } from './Scene1';
import { Scene2 } from './Scene2';
import { Scene3 } from './Scene3';
import { Scene4 } from './Scene4';
import { Scene5 } from './Scene5';
import { Scene6 } from './Scene6';
import { Scene7 } from './Scene7';
import { Scene8 } from './Scene8';
const Todo: React.FC<{ id: string }> = ({ id }) => <AbsoluteFill style={{ background: '#101826', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: FONT, fontSize: 60 }}>{id} (yapılacak)</AbsoluteFill>;
const REG: Record<string, React.FC<any>> = { s1: Scene1, s2: Scene2, s3: Scene3, s4: Scene4, s5: Scene5, s6: Scene6, s7: Scene7, s8: Scene8 };

export const Main: React.FC = () => {
  const frame = useCurrentFrame(); const t = frame / FPS;
  return (
    <AbsoluteFill style={{ background: '#000', fontFamily: FONT }}>
      {SCENES.map((sc: any, k: number) => {
        if (t < sc.start - 0.15 || t > sc.end + 0.15) return null;
        const inn = k > 0 ? slide(t, sc.start, 'in', 'x') : null, out = k < SCENES.length - 1 ? slide(t, sc.end, 'out', 'x') : null;
        const st = inn && inn.visible && t < sc.start + 0.13 ? inn.style : out && out.visible && t > sc.end - 0.13 ? out.style : ({ position: 'absolute', inset: 0 } as React.CSSProperties);
        const C = REG[sc.id] || (() => <Todo id={sc.id} />);
        return <div key={sc.id} style={st}><C t={t} frame={frame} s={sc.start} e={sc.end} /></div>;
      })}
      <Vignette />
      <Subtitles t={t} />
    </AbsoluteFill>
  );
};
