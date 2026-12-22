import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { FPS, SCENES } from './timing';
import { Subtitles, Vignette, slide, FONT, clamp, easeOut } from './ui';
import { Glitch } from './fx';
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
type TransitionKind = 'slide' | 'zoom' | 'wipe' | 'glitch';

/** Her sahne kendi geçiş dilini alır: kaydırma, lens yaklaşması, sarı silme ve cızırtı. */
const transitionKind = (index:number):TransitionKind => (['slide','zoom','wipe','glitch'] as TransitionKind[])[index%4];

/** Geçiş anında sahnenin dış kabuğu. İç SVG sahne animasyonları kendi Stage'inde sürer. */
const transitionStyle = (kind:TransitionKind, progress:number, direction:'in'|'out'):React.CSSProperties => {
 const p=clamp(progress);
 const sign=direction==='in'?1:-1;
 const eased=easeOut(p);
 if(kind==='slide') return {
  position:'absolute',inset:0,
  transform:`translateX(${(direction==='in'?1-p:p-1)*100*sign}%)`,
  opacity:direction==='in'?eased:1-eased*.35,
 };
 if(kind==='zoom') return {
  position:'absolute',inset:0,
  transform:`scale(${direction==='in'?.72+.28*eased:1+.18*eased})`,
  opacity:direction==='in'?eased:1-eased,
  filter:`blur(${direction==='in'?(1-p)*18:p*8}px)`,
 };
 if(kind==='wipe') return {
  position:'absolute',inset:0,
  clipPath:direction==='in'? `inset(0 ${(1-p)*100}% 0 0)`:`inset(0 0 0 ${p*100}%)`,
  background:'linear-gradient(90deg,#ffd21f 0%,#ff9a36 48%,#ffd21f 100%)',
  transform:direction==='in'?'translateZ(0)':'scale(1)',
 };
 return {
  position:'absolute',inset:0,
  transform:`translate(${Math.sin(p*72)*18}px,${Math.cos(p*61)*8}px) scale(${direction==='in'?.92+.08*eased:1})`,
  opacity:direction==='in'?eased:1-eased,
  filter:`contrast(${1+Math.sin(p*45)*.8}) hue-rotate(${p*110}deg)`,
 };
};

/** Geçişin yalnız kısa pencerede çalışması, altyazı ve OutputCard'ı kesmeden korur. */
const SceneShell:React.FC<{kind:TransitionKind;progress:number;direction:'in'|'out';children:React.ReactNode}> = ({kind,progress,direction,children}) => (
 <div style={transitionStyle(kind,progress,direction)}>{children}</div>
);

export const Main: React.FC = () => {
 const frame=useCurrentFrame();
 const t=frame/FPS;
 return (
  <AbsoluteFill style={{background:'#000',fontFamily:FONT,overflow:'hidden'}}>
   {SCENES.map((sc:any,k)=>{
    if(t<sc.start-.18||t>sc.end+.18)return null;
    const C=REG[sc.id]||(()=> <Todo id={sc.id}/>);
    const kind=transitionKind(k);
    const window=.18;
    const entering=k>0&&t<sc.start+window;
    const leaving=k<SCENES.length-1&&t>sc.end-window;
    const progress=entering?clamp((t-(sc.start-window))/window):leaving?clamp((t-(sc.end-window))/window):1;
    if(entering)return <SceneShell key={sc.id} kind={kind} progress={progress} direction="in"><C t={t} frame={frame} s={sc.start} e={sc.end}/></SceneShell>;
    if(leaving)return <SceneShell key={sc.id} kind={kind} progress={progress} direction="out"><C t={t} frame={frame} s={sc.start} e={sc.end}/></SceneShell>;
    return <div key={sc.id} style={{position:'absolute',inset:0}}><C t={t} frame={frame} s={sc.start} e={sc.end}/></div>;
   })}
   <Vignette/>
   <Subtitles t={t}/>
   {/* Glitch vuruşları: simülasyon başlangıcı ve bronz tarih geçişleri. */}
   {((t>SCENES[0].start&&t<SCENES[0].start+.08)||(t>SCENES[1].start&&t<SCENES[1].start+.08))&&
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,pointerEvents:'none'}}><Glitch frame={frame}/></svg>}
  </AbsoluteFill>
 );
};
