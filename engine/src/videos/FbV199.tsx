// FB #199 — BTS $777 Million Reported Record (31 Dec 2026 slot FB 12:00)
// 720x1280 30fps, 955 frames, 31.83s.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key, SpotCone } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const mourner: Look = { skin: "#8a5a3a", body: "#24344d", outfit: "shirt", shirt: "#24344d", hair: "short", hairColor: "#14141c", shoe: "#14141c" };
const mourner2: Look = { skin: "#6e4525", body: "#3a3f4a", outfit: "shirt", shirt: "#3a3f4a", hair: "short", hairColor: "#14141c", shoe: "#f5f7fa" };
const official: Look = { skin: "#8a5a3a", body: "#16264d", outfit: "shirt", shirt: "#16264d", hair: "short", hairColor: "#14141c", shoe: "#14141c" };
const Scene: React.FC<{ start: number; end: number; first?: boolean; trans?: Trans; bg: string; children: (c: Ctx) => React.ReactNode }> = ({ start, end, first, trans = "ghost", bg, children }) => {
  const from = Math.round(start * FPS) - (first ? 0 : LEAD), dur = Math.round(end * FPS) - from + TAIL;
  return <Sequence from={from} durationInFrames={dur} layout="none"><Inner from={from} first={first} trans={trans} bg={bg} children={children} /></Sequence>;
};
const Inner: React.FC<{ from: number; first?: boolean; trans: Trans; bg: string; children: (c: Ctx) => React.ReactNode }> = ({ from, first, trans, bg, children }) => {
  const f = useCurrentFrame(), t = (f + from) / FPS;
  const k = first ? 1 : clamp(f / (LEAD + 2)), ke = Easing.out(Easing.cubic)(k);
  const sc = !first && trans === "zoom" ? lerp(1.35, 1, ke) : 1;
  const tx = !first && trans === "whip" ? (1 - ke) * 720 : 0, blur = !first && trans === "whip" ? (1 - ke) * 14 : 0;
  return (
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.18) contrast(1.07) brightness(1.02)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
      <ThreeCanvas width={720} height={1280} camera={{ fov: 60, position: [0, 2, 8], near: 0.1, far: 200 }} gl={{ antialias: true }}>
        <color attach="background" args={[bg]} />{children({ t, f })}
      </ThreeCanvas>
      {!first && trans === "flash" ? <AbsoluteFill style={{ background: "#fff", opacity: 1 - clamp(f / 7) }} /> : null}
    </AbsoluteFill>
  );
};
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { let s = l.s ?? 92; c.font = `900 ${s}px Inter, Arial`; const tw = c.measureText(l.t).width; if (tw > W - 48) { s = Math.floor(s * (W - 48) / tw); c.font = `900 ${s}px Inter, Arial`; } c.fillStyle = l.c ?? "#f5f7fa"; c.fillText(l.t, W / 2, y + (l.s ?? 92) / 2); y += l.s ?? 92; }
  }} />
);


const Backdrop: React.FC<{t:number; wall?:string}> = ({t, wall="#1a1033"}) => (<>
  <Floor kind="tile" a="#241a3d" b="#1a1230" unit={2.0} w={60} d={52} />
  <Box p={[0,0.06,-7.8]} s={[30,0.1,0.5]} color="#8a7ab8" line={0} />
  {[-10.5,10.5].map((x,i)=>(<group key={i}>
    <Box p={[x,4.2,-11]} s={[5.5,8.4,1.2]} color="#2a1a4d" line={2} />
    {[1.8,3.4,5.0,6.6].map((y,j)=><Box key={j} p={[x,y,-10.32]} s={[4.8,0.85,0.1]} color={["#5a3a9a","#4a2f82","#6a4ab0","#3d266e"][(j+i)%4]} line={0} />)}
  </group>))}
  <Box p={[0,11.6,-14.2]} s={[34,4.2,0.4]} color={wall} line={0} />
  {[-8,0,8].map((x,i)=><group key={i}><SpotCone p={[x,12.6,-8]} h={11} r={4.2} color={["#c9a8ff","#ffe9c4","#8ae8ff"][i]} o={0.1} /><Glow p={[x,12.5,-8]} r={1.5} color={["#c9a8ff","#ffe9c4","#8ae8ff"][i]} o={0.42} /></group>)}
</>);
/* Hero: concert stage — giant LED screen, truss, speaker stacks, light bars, generic performers */
const Stage: React.FC<{p:V3;s?:number;t:number;label?:string}> = ({p,s=1,t,label}) => (
 <group position={p} scale={[s,s,s]}>
  <Box p={[0,0.5,0.6]} s={[11.5,1.0,3.4]} color="#241a3d" line={2} />
  <Box p={[0,1.05,0.6]} s={[11.5,0.14,3.4]} color="#c9a227" line={0} />
  <Box p={[0,5.1,-0.9]} s={[10.4,6.4,0.5]} color="#120a26" line={2} />
  {[3.2,4.4,5.6,6.8,8.0].map((y,i)=><Box key={i} p={[0,y,-0.6]} s={[9.8,0.55,0.08]} color={["#5a3a9a","#7a4ac9","#c9a227","#4a2f82","#8a5ae0"][i]} line={0} />)}
  {[-5.9,5.9].map((x,i)=>(<group key={i}>
    <Cyl p={[x,4.6,0]} rt={0.16} h={9.2} color="#8a97ad" line={1} />
    {[2.2,4.2,6.2,8.2].map((y,j)=><Box key={j} p={[x,y,0.5]} s={[1.5,1.7,1.1]} color="#1c2436" line={2} />)}
    {[2.2,4.2,6.2,8.2].map((y,j)=><Ball key={j} p={[x,y,1.1]} r={0.42} color="#3a4a66" />)}
  </group>))}
  <Box p={[0,9.35,-0.4]} s={[12.6,0.35,0.5]} color="#8a97ad" line={2} />
  {[-4.5,-2.25,0,2.25,4.5].map((x,i)=><group key={i}><Ball p={[x,9.0,0.1]} r={0.34} color={["#c9a8ff","#ffd36a","#8ae8ff","#ff8ac9","#c9a8ff"][i]} /><Glow p={[x,9.0,0.3]} r={1.1} color={["#c9a8ff","#ffd36a","#8ae8ff","#ff8ac9","#c9a8ff"][i]} o={0.35+0.15*Math.sin(t*3+i)} /></group>)}
  {label?<CanvasPlane p={[0,5.6,-0.5]} s={[9.4,1.5]} px={[1024,164]} draw={(c,W,H)=>{c.textAlign="center";c.textBaseline="middle";c.fillStyle="#f5f7fa";let fs=120;c.font=`900 ${fs}px Inter, Arial`;const tw=c.measureText(label).width;if(tw>W-24){fs=Math.floor(fs*(W-24)/tw);c.font=`900 ${fs}px Inter, Arial`;}c.fillText(label,W/2,H/2+4);}} />:null}
 </group>);
/* Hero: passenger plane */
const Plane: React.FC<{p:V3;s?:number;rotY?:number}> = ({p,s=1,rotY=0}) => (
 <group position={p} scale={[s,s,s]} rotation={[0,rotY,0.06]}>
  <Cyl p={[0,0,0]} rt={1.15} h={9.5} color="#e8eef4" line={2} rot={[0,0,Math.PI/2]} />
  <Ball p={[4.9,0,0]} r={1.12} color="#e8eef4" />
  <Box p={[-4.9,1.2,0]} s={[1.4,2.8,0.25]} color="#5a3a9a" line={2} />
  <Box p={[-0.4,-0.9,0]} s={[3.2,0.22,4.6]} color="#7a4ac9" line={2} />
  {[-3,-2,-1,0,1,2,3].map((x,i)=><Ball key={i} p={[x,0.45,1.12]} r={0.28} color="#16264d" />)}
  <Box p={[0,0.95,1.05]} s={[8.6,0.35,0.08]} color="#c9a227" line={0} />
 </group>);
/* Hero: two gross bars racing */
const Bars: React.FC<{p:V3;s?:number;k:number}> = ({p,s=1,k}) => (
 <group position={p} scale={[s,s,s]}>
  <Box p={[0,0.25,0]} s={[10.5,0.5,2.2]} color="#241a3d" line={2} />
  <Box p={[-2.5,0.5+3.1*k,0]} s={[3.4,6.2*k+0.01,1.8]} color="#7a4ac9" line={2} />
  <Box p={[2.5,0.5+2.85*Math.min(1,k*1.08),0]} s={[3.4,5.7*Math.min(1,k*1.08)+0.01,1.8]} color="#c9a227" line={2} />
  {[-2.5,2.5].map((x,i)=><Ball key={i} p={[x,(i?6.35:6.85),0.95]} r={0.5} color={i?"#ffd36a":"#c9a8ff"} />)}
 </group>);
/* Hero: trophy */
const Trophy: React.FC<{p:V3;s?:number;t:number}> = ({p,s=1,t}) => (
 <group position={p} scale={[s,s,s]} rotation={[0,Math.sin(t*0.9)*0.18,0]}>
  <Cyl p={[0,5.4,0]} rt={2.3} h={3.2} color="#e8b93a" line={2} />
  <Cyl p={[0,7.15,0]} rt={2.5} h={0.45} color="#ffd36a" line={2} />
  {[-2.9,2.9].map((x,i)=><Ball key={i} p={[x,5.7,0]} r={0.85} color="#c9a227" />)}
  <Cyl p={[0,3.1,0]} rt={0.55} h={1.8} color="#c9a227" line={2} />
  <Box p={[0,1.9,0]} s={[3.6,0.7,2.2]} color="#241a3d" line={2} />
  <Box p={[0,1.15,0]} s={[4.6,0.85,2.8]} color="#3a2a5d" line={2} />
  <Ball p={[0,5.5,2.25]} r={0.75} color="#fff3c9" />
  <Glow p={[0,5.6,1]} r={3.6} color="#ffd36a" o={0.28} />
 </group>);
/* Hero: ticket stack + crowd dots */
const Tickets: React.FC<{p:V3;s?:number;t:number}> = ({p,s=1,t}) => (
 <group position={p} scale={[s,s,s]}>
  {[0,1,2,3,4].map(i=><group key={i} position={[Math.sin(i*2.1)*0.5,i*0.95,0]} rotation={[0,0,(i-2)*0.05]}>
    <Box p={[0,0.6,0]} s={[8.6,0.85,2.4]} color={["#f5f0ff","#e6dcff","#ffd36a","#d8c9ff","#f5f7fa"][i]} line={2} />
    {[-3,-1.5,0,1.5,3].map((x,j)=><Ball key={j} p={[x,0.6,1.25]} r={0.22} color="#5a3a9a" />)}
  </group>)}
  {[-4,-2,0,2,4].map((x,i)=><Ball key={i} p={[x,5.6+0.25*Math.sin(t*4+i*1.3),0.6]} r={0.42} color={["#c9a8ff","#ffd36a","#8ae8ff","#ff8ac9","#a8ffc9"][i]} />)}
 </group>);
const performer=(c:string):Look=>({skin:"#e8b48a",body:c,outfit:"shirt",shirt:c,hair:"short",hairColor:"#14141c",shoe:"#f5f7fa"});
const K1: Key[] = [{t:0,pos:[2.0,5.0,14.8],look:[0,5.4,-6],fov:60},{t:6.46,pos:[-1.4,4.6,12.4],look:[0,5.4,-6],fov:56}];
const S1 = ({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K1} impacts={[[0.08,0.07],[2.2,0.07],[4.8,0.06]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} />
 <Stage p={[0,0.2,-6.8]} s={0.98} t={t} label="BTS" />
 {[-3.6,-1.8,0,1.8,3.6].map((x,i)=><Person key={i} p={[x,1.15,-4.9]} h={3.4} look={performer(["#7a4ac9","#c9a227","#2a7ab8","#c94a7a","#2a8a5a"][i])} f={f+i*7} pose={{mood:"deadpan",arms:"point",armK:0.8,armR:[i%2? -1:1,0.55],lookX:0}} />)}
 <Glow p={[0,4.6,-7]} r={5.4} color="#c9a8ff" o={0.24} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#160d2e" frame="#c9a227" lines={[{t:"$777 MILLION",s:128,c:"#ffd36a"},{t:"BTS · BIGGEST REPORTED YEAR",s:64,c:"#f5f7fa"}]} />
</>);
const K2: Key[] = [{t:6.46,pos:[-2.2,5.2,14.8],look:[0,5.4,-6],fov:60},{t:9.4,pos:[0.6,4.8,12.6],look:[0,5.4,-6],fov:57}];
const S2 = ({t,f}:Ctx)=>{ const bob=Math.sin(t*1.6)*0.16; return (<>
 <Cam t={t} keys={K2} impacts={[[6.7,0.06],[8.2,0.06]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} wall="#0c1c30" />
 <Plane p={[0,5.0+bob,-6.4]} s={0.95} rotY={-0.12} />
 <Person p={[-3.9,0,-3.6]} h={4.8} look={performer("#5a3a9a")} f={f} pose={{mood:"deadpan",arms:"point",armK:0.8,armR:[1,0.4],lookX:0.4}} />
 <Person p={[3.9,0,-3.6]} h={4.8} look={performer("#c9a227")} f={f} pose={{mood:"deadpan",arms:"point",armK:0.8,armR:[-1,0.4],lookX:-0.4}} />
 <Glow p={[0,4.8,-6.8]} r={5} color="#8ae8ff" o={0.2} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#0c1c30" frame="#8ae8ff" lines={[{t:"HOME TO SOUTH KOREA",s:84,c:"#f5f7fa"},{t:"INCHEON · DEC 30 · AFTER JAKARTA",s:62,c:"#ffd36a"}]} />
</>);};
const K3: Key[] = [{t:9.4,pos:[2.2,5.2,14.8],look:[0,5.4,-6],fov:60},{t:13.45,pos:[-0.8,4.8,12.4],look:[0,5.4,-6],fov:56}];
const S3 = ({t,f}:Ctx)=>{ const k=seg(t,9.7,12.6,Easing.out(Easing.cubic)); return (<>
 <Cam t={t} keys={K3} impacts={[[9.7,0.06],[11.2,0.06],[12.9,0.07]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} />
 <Bars p={[0,0.4,-6.6]} s={1.05} k={k} />
 <Glow p={[0,4.4,-7]} r={5.2} color="#c9a8ff" o={0.22} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#160d2e" frame="#c9a8ff" lines={[{t:"48 SHOWS · $586.3 MILLION",s:82,c:"#f5f7fa"},{t:"BILLBOARD TRACKING WINDOW",s:66,c:"#ffd36a"}]} />
</>);};
const K4: Key[] = [{t:13.45,pos:[-2.0,5.2,14.8],look:[0,5.4,-6],fov:60},{t:17.32,pos:[0.8,4.8,12.6],look:[0,5.4,-6],fov:57}];
const S4 = ({t,f}:Ctx)=>{ const bK=seg(t,15.6,16.05,Easing.out(Easing.back(1.6))); return (<>
 <Cam t={t} keys={K4} impacts={[[13.7,0.07],[15.8,0.07]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} wall="#241436" />
 <Bars p={[0,0.4,-6.6]} s={1.08} k={1} />
 <Person p={[-4.1,0,-3.6]} h={4.8} look={performer("#7a4ac9")} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[1,0.5],lookX:0.4}} />
 <Glow p={[0,4.6,-7]} r={5.2} color="#ffd36a" o={0.24} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#160d2e" frame="#ffd36a" lines={[{t:"BEATS BEYONCE'S $570.5M",s:86,c:"#f5f7fa"},{t:"REPORTED MARK · 2023",s:72,c:"#ffd36a"}]} />
 {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.4,1.15]} text="PAYOFF: REPORTED RECORD" bg="#120f08" fg="#ffd36a" size={118} frame="#ffd36a" /></group>:null}
</>);};
const K5: Key[] = [{t:17.32,pos:[2.0,5.2,14.8],look:[0,5.5,-6],fov:60},{t:21.94,pos:[-0.8,4.8,12.4],look:[0,5.5,-6],fov:56}];
const S5 = ({t,f}:Ctx)=>{ const bK=seg(t,20.1,20.55,Easing.out(Easing.back(1.6))); return (<>
 <Cam t={t} keys={K5} impacts={[[17.6,0.07],[19.4,0.06],[20.3,0.06]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} />
 <Trophy p={[0,0.3,-6.6]} s={1.05} t={t} />
 {[-3.9,3.9].map((x,i)=><Person key={i} p={[x,0,-3.6]} h={4.8} look={performer(i?"#c9a227":"#5a3a9a")} f={f} pose={{mood:"deadpan",arms:"point",armK:0.85,armR:[i?-1:1,0.5],lookX:i?-0.4:0.4}} />)}
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#160d2e" frame="#ffd36a" lines={[{t:"FIRST KOREAN ACT ON TOP",s:84,c:"#f5f7fa"},{t:"BILLBOARD + POLLSTAR",s:88,c:"#ffd36a"}]} />
 {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.6,1.15]} text="YEAR-END TOUR CHARTS" bg="#0c1c30" fg="#8ae8ff" size={128} frame="#8ae8ff" /></group>:null}
</>);};
const K6: Key[] = [{t:21.94,pos:[-2.0,5.2,14.8],look:[0,5.4,-6],fov:60},{t:27.4,pos:[0.8,4.8,12.6],look:[0,5.4,-6],fov:57}];
const S6 = ({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K6} impacts={[[22.3,0.07],[24.6,0.06],[26.6,0.06]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} wall="#1a1033" />
 <Tickets p={[0,0.6,-6.6]} s={1.05} t={t} />
 <Glow p={[0,3.6,-7]} r={5.2} color="#c9a8ff" o={0.24} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#160d2e" frame="#c9a8ff" lines={[{t:"$777.4M BY LATE NOVEMBER",s:82,c:"#ffd36a"},{t:"NEARLY 4M TICKETS · 65 SHOWS",s:66,c:"#f5f7fa"}]} />
</>);
const K7: Key[] = [{t:27.4,pos:[0,5.2,14.8],look:[0,5.4,-6],fov:60},{t:32.1,pos:[0,4.8,12.4],look:[0,5.4,-6],fov:56}];
const S7 = ({t,f}:Ctx)=>{ const brandK=seg(t,31.0,31.4,Easing.out(Easing.back(1.6))); const bob=Math.sin(t*1.8)*0.14; return (<>
 <Cam t={t} keys={K7} impacts={[[27.7,0.06],[29.8,0.06],[31.2,0.06]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} wall="#0d1424" />
 <Stage p={[0,0.2,-7.6]} s={0.9} t={t} label="REPORTED" />
 <Plane p={[0,10.55+bob,-5.2]} s={0.5} rotY={-0.15} />
 <Glow p={[0,4.2,-6]} r={5.2} color="#ffd36a" o={0.24} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#120f08" frame="#ffd36a" lines={[{t:"ERAS FIGURES NEVER SUBMITTED",s:72,c:"#f5f7fa"},{t:"SO: THE REPORTED RECORD",s:84,c:"#ffd36a"}]} />
 {brandK>0.02?<group position={[0,8.35,-6.4]} scale={[brandK,brandK,1]}><Sign p={[0,0,0]} s={[8.6,0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={120} frame="#7a4a8c" /></group>:null}
</>);};
const CUTS=[0,6.46,9.4,13.45,17.32,21.94,27.4,32.1];
export const FbV199: React.FC = () => {
 const f=useCurrentFrame(), t=f/FPS;
 return (<AbsoluteFill style={{background:"#000"}}>
  <Audio src={staticFile("mix.wav")} />
  <Scene first start={CUTS[0]} end={CUTS[1]} bg="#160d2e">{(c)=><S1 {...c}/>}</Scene>
  <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c1c30" trans="ghost">{(c)=><S2 {...c}/>}</Scene>
  <Scene start={CUTS[2]} end={CUTS[3]} bg="#160d2e" trans="zoom">{(c)=><S3 {...c}/>}</Scene>
  <Scene start={CUTS[3]} end={CUTS[4]} bg="#241436" trans="ghost">{(c)=><S4 {...c}/>}</Scene>
  <Scene start={CUTS[4]} end={CUTS[5]} bg="#160d2e" trans="zoom">{(c)=><S5 {...c}/>}</Scene>
  <Scene start={CUTS[5]} end={CUTS[6]} bg="#1a1033" trans="ghost">{(c)=><S6 {...c}/>}</Scene>
  <Scene start={CUTS[6]} end={CUTS[7]} bg="#0d1424" trans="ghost">{(c)=><S7 {...c}/>}</Scene>
  <Grade t={t} shaft={false} tint="rgba(160,120,220,.05)" />
  <Captions />
 </AbsoluteFill>);
};
