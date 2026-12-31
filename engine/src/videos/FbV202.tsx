// FB #202 Avengers Doomsday vs Titanic domestic (1 Jan 2027 FB 06:00)
// Generic ocean liner / armored hero / bars, no real faces/logos/poster copy. 720x1280 30fps 908 frames 30.27s. Domestic/unadjusted only.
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
const fan: Look = { skin: "#8a5a3a", body: "#24344d", outfit: "shirt", shirt: "#24344d", hair: "short", hairColor: "#14141c", shoe: "#14141c" };
const fan2: Look = { skin: "#6e4525", body: "#3a3f4a", outfit: "shirt", shirt: "#3a3f4a", hair: "short", hairColor: "#14141c", shoe: "#f5f7fa" };
const usher: Look = { skin: "#8a5a3a", body: "#16264d", outfit: "shirt", shirt: "#16264d", hair: "short", hairColor: "#14141c", shoe: "#14141c" };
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


const Backdrop: React.FC<{t:number; wall?:string}> = ({t, wall="#0a1a33"}) => (<>
  <Floor kind="tile" a="#12304d" b="#0d2438" unit={2.0} w={60} d={52} />
  <Box p={[0,0.06,-7.8]} s={[30,0.1,0.5]} color="#c9a227" line={0} />
  {[-10.5,10.5].map((x,i)=>(<group key={i}>
    <Box p={[x,4.2,-11]} s={[5.5,8.4,1.2]} color="#163a5c" line={2} />
    {[1.8,3.4,5.0,6.6].map((y,j)=><Box key={j} p={[x,y,-10.32]} s={[4.8,0.85,0.1]} color={["#7a2a5a","#5a2a7a","#8a3a2a","#3a2a6a"][(j+i)%4]} line={0} />)}
  </group>))}
  <Box p={[0,11.6,-14.2]} s={[34,4.2,0.4]} color={wall} line={0} />
  {[-8,8].map((x,i)=><group key={i}><SpotCone p={[x,12.6,-8]} h={11} r={4.2} color="#ffe9c4" o={0.1} /><Glow p={[x,12.5,-8]} r={1.5} color="#ffd36a" o={0.42} /></group>)}
</>);

/* Hero: generic ocean liner, 4 funnels, portholes, waves */
const Ship: React.FC<{p:V3;s?:number;t:number;sink?:number}> = ({p,s=1,t,sink=0}) => (
 <group position={[p[0],p[1]-sink+Math.sin(t*1.4)*0.12,p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.5)*0.06,sink*0.08]}>
  <Box p={[0,1.5,0]} s={[11.5,2.2,2.6]} color="#18222e" line={2} />
  <Box p={[5.9,1.9,0]} s={[2.2,1.8,2.4]} color="#18222e" line={2} rot={[0,0,-0.35]} />
  <Box p={[0,2.75,0]} s={[11.6,0.35,2.7]} color="#c0392b" line={1} />
  <Box p={[-0.4,3.7,0]} s={[9.6,1.7,2.3]} color="#f2ead8" line={2} />
  <Box p={[-0.4,5.0,0]} s={[8.4,1.1,2.1]} color="#e8dcc0" line={2} />
  {[-3.6,-1.2,1.2,3.6].map((x,i)=>(<group key={i}>
    <Cyl p={[x,7.0,0]} rt={0.62} h={3.2} color="#e8a33a" line={2} rot={[0,0,0.12]} />
    <Cyl p={[x-0.19,8.45,0]} rt={0.64} h={0.55} color="#18222e" line={1} rot={[0,0,0.12]} />
    <Ball p={[x-0.5,9.3+Math.sin(t*2+i)*0.15,0]} r={0.42} color="#dfe9f2" />
  </group>))}
  {[-4.8,-3.6,-2.4,-1.2,0,1.2,2.4,3.6,4.8].map((x,i)=><Ball key={i} p={[x,1.7,1.32]} r={0.22} color="#ffd36a" />)}
  {[-4,-2.8,-1.6,-0.4,0.8,2.0,3.2].map((x,i)=><Box key={i} p={[x,3.8,1.17]} s={[0.65,0.65,0.06]} color="#2a7ab8" line={0} />)}
  <Cyl p={[-5.2,6.4,0]} rt={0.09} h={4.6} color="#8a6a3a" line={1} />
  <Cyl p={[5.0,6.2,0]} rt={0.09} h={4.2} color="#8a6a3a" line={1} />
  {[-5,-2.5,0,2.5,5].map((x,i)=><Box key={i} p={[x,0.25,1.9]} s={[2.6,0.5,1.1]} color="#2a9ad8" line={1} rot={[0,0,(i%2?1:-1)*0.14]} />)}
 </group>);
/* Hero: generic armored figure with cape + round shield (no logo) */
const HeroFig: React.FC<{p:V3;s?:number;t:number}> = ({p,s=1,t}) => (
 <group position={[p[0],p[1]+Math.sin(t*1.8)*0.18,p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.6)*0.12,0]}>
  <Box p={[0,3.2,-0.55]} s={[3.4,6.4,0.35]} color="#5a2a8a" line={2} rot={[0.12,0,0]} />
  <Box p={[0,4.6,0]} s={[2.7,3.4,1.5]} color="#2a3a6a" line={2} />
  <Box p={[0,5.5,0.78]} s={[2.2,1.1,0.08]} color="#c9a227" line={0} />
  <Ball p={[0,7.0,0]} r={1.05} color="#3a4a7a" />
  <Box p={[0,7.15,0.95]} s={[1.5,0.42,0.1]} color="#101828" line={0} />
  <Box p={[-0.45,7.15,1.02]} s={[0.32,0.16,0.05]} color="#7ae8ff" line={0} />
  <Box p={[0.45,7.15,1.02]} s={[0.32,0.16,0.05]} color="#7ae8ff" line={0} />
  {[-1.75,1.75].map((x,i)=><Box key={i} p={[x,4.7,0]} s={[0.95,3.2,1.0]} color="#2a3a6a" line={2} rot={[0,0,x>0?-0.35:0.35]} />)}
  {[-0.75,0.75].map((x,i)=><Box key={i} p={[x,1.5,0]} s={[1.05,3.0,1.1]} color="#1c2a4d" line={2} />)}
  <Cyl p={[2.5,4.4,0.9]} rt={1.55} h={0.28} color="#8a2a3a" line={2} rot={[Math.PI/2,0,0]} />
  <Cyl p={[2.5,4.4,1.06]} rt={1.05} h={0.1} color="#f2ead8" line={1} rot={[Math.PI/2,0,0]} />
  <Ball p={[2.5,4.4,1.15]} r={0.42} color="#c9a227" />
 </group>);
/* Hero: two giant box-office bars */
const Bars: React.FC<{p:V3;s?:number;k:number}> = ({p,s=1,k}) => (
 <group position={p} scale={[s,s,s]}>
  <Box p={[0,0.3,0]} s={[10.5,0.6,2.6]} color="#2a3444" line={2} />
  <Box p={[-2.6,0.6+3.8*k/2,0]} s={[3.4,7.6*k,2.0]} color="#5a3a9a" line={2} />
  <Box p={[2.6,0.6+3.55*k/2,0]} s={[3.4,7.1*k,2.0]} color="#b8862a" line={2} />
  {[-2.6,2.6].map((x,i)=><Box key={i} p={[x,0.6+(i?7.1:7.6)*k+0.25,0]} s={[3.7,0.5,2.3]} color="#ffd36a" line={2} />)}
  {[1.8,3.2,4.6,6.0].map((y,i)=><Box key={i} p={[-2.6,y,1.03]} s={[3.0,0.18,0.06]} color="#38225e" line={0} />)}
  {[1.8,3.2,4.6,5.8].map((y,i)=><Box key={i} p={[2.6,y,1.03]} s={[3.0,0.18,0.06]} color="#7a5510" line={0} />)}
 </group>);
/* Hero: money stack tower */
const MoneyTower: React.FC<{p:V3;s?:number;levels:number}> = ({p,s=1,levels}) => (
 <group position={p} scale={[s,s,s]}>
  {Array.from({length:levels}).map((_,i)=>(<group key={i}>
    <Box p={[(i%2?0.18:-0.18),0.45+i*0.92,0]} s={[4.6,0.85,2.6]} color={i%2?"#2a9a5a":"#1e7a48"} line={2} />
    <Box p={[(i%2?0.18:-0.18),0.45+i*0.92,1.33]} s={[1.1,0.85,0.06]} color="#ffd36a" line={0} />
  </group>))}
 </group>);

const K1: Key[] = [{t:0,pos:[2.0,5.2,15.2],look:[0,5.4,-6],fov:60},{t:5.99,pos:[-1.4,4.8,13.0],look:[0,5.4,-6],fov:57}];
const S1 = ({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K1} impacts={[[0.08,0.07],[3.8,0.07]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} />
 <Ship p={[-1.6,0.2,-7.2]} s={0.92} t={t} sink={Math.max(0,(t-3.6))*0.35} />
 <HeroFig p={[4.3,0.6,-5.2]} s={0.78} t={t} />
 <Person p={[-4.6,0,-3.2]} h={4.6} look={fan} f={f} pose={{mood:"laugh",arms:"up",lookX:0.4}} />
 <Glow p={[0,4.4,-7]} r={5.4} color="#7ab8ff" o={0.22} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#0a1428" frame="#ffd36a" lines={[{t:"$681 MILLION!",s:128,c:"#ffd36a"},{t:"AVENGERS vs TITANIC",s:92,c:"#f5f7fa"}]} />
</>);
const K2: Key[] = [{t:5.99,pos:[-2.2,5.2,14.8],look:[0,5.4,-6],fov:60},{t:12.84,pos:[0.6,4.8,12.6],look:[0,5.4,-6],fov:57}];
const S2 = ({t,f}:Ctx)=>{ const k=seg(t,6.6,9.4,Easing.out(Easing.cubic)); const bK=seg(t,10.2,10.65,Easing.out(Easing.back(1.6))); return (<>
 <Cam t={t} keys={K2} impacts={[[6.2,0.06],[9.4,0.07],[10.4,0.06]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} wall="#0d1c38" />
 <Bars p={[0,0.4,-6.8]} s={1.0} k={Math.max(k,0.06)} />
 <Sign p={[-2.6,9.6,-6.2]} s={[5.4,1.15]} text="DOOMSDAY $681.4M" bg="#241040" fg="#c9b0ff" size={118} frame="#7a4a9a" />
 <Sign p={[2.6,9.6,-6.2]} s={[5.4,1.15]} text="TITANIC $674.4M" bg="#2e2008" fg="#ffd36a" size={118} frame="#c9a227" />
 <Glow p={[0,4.6,-7]} r={5.2} color="#c9b0ff" o={0.18} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#0a1428" frame="#7a4a9a" lines={[{t:"12 DAYS vs A LIFETIME",s:88,c:"#f5f7fa"},{t:"DOMESTIC · UNADJUSTED",s:84,c:"#ffd36a"}]} />
 {bK>0.02?<group position={[0,11.15,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[11.6,1.1]} text="TITANIC PASSED!" bg="#0a1428" fg="#ffd36a" size={126} frame="#ffd36a" /></group>:null}
</>);};
const K3: Key[] = [{t:12.84,pos:[2.2,5.2,14.8],look:[0,5.4,-6],fov:60},{t:18.16,pos:[-0.8,4.8,12.4],look:[0,5.4,-6],fov:56}];
const S3 = ({t,f}:Ctx)=>{ const drop=seg(t,14.8,16.2,Easing.out(Easing.cubic)); return (<>
 <Cam t={t} keys={K3} impacts={[[13.1,0.07],[15.2,0.07]]} /><Lights warm="#dfe9ff" /><Backdrop t={t} />
 <Box p={[0,5.4,-8.2]} s={[11.5,9.6,0.6]} color="#101e33" line={2} />
 <Sign p={[0,8.9,-7.7]} s={[9.5,1.2]} text="#9  DOOMSDAY  $681M" bg="#241040" fg="#c9b0ff" size={118} frame="#7a4a9a" />
 <Sign p={[0,7.35,-7.7]} s={[9.5,1.2]} text="#10  INFINITY WAR  $679M" bg="#16264d" fg="#a8c8ff" size={112} frame="#3a5a9a" />
 <Box p={[0,6.45,-7.6]} s={[10.6,0.22,0.2]} color="#e84a4a" line={0} />
 <group position={[0,-drop*1.5,0]}><Sign p={[0,5.55,-7.7]} s={[9.5,1.2]} text="#11  TITANIC  $674M" bg="#2e2008" fg="#ffd36a" size={118} frame="#c9a227" /></group>
 <Ship p={[0,-0.6-drop*0.7,-6.4]} s={0.62} t={t} sink={drop*0.8} />
 <Glow p={[0,5,-7]} r={5.2} color="#7ab8ff" o={0.2} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#0a1428" frame="#e84a4a" lines={[{t:"OUT OF THE TOP 10!",s:104,c:"#ffd36a"},{t:"FIRST TIME IN ~29 YEARS",s:86,c:"#f5f7fa"}]} />
</>);};
const K4: Key[] = [{t:18.16,pos:[-2.0,5.2,14.8],look:[0,5.4,-6],fov:60},{t:20.9,pos:[0.8,4.8,12.6],look:[0,5.4,-6],fov:57}];
const S4 = ({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K4} impacts={[[18.4,0.07],[19.8,0.06]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} wall="#140f30" />
 <Box p={[0,1.1,-6.8]} s={[4.6,2.2,3.2]} color="#5a3a9a" line={2} />
 <Box p={[-4.4,0.8,-6.8]} s={[3.8,1.6,3.0]} color="#2a3a6a" line={2} />
 <Box p={[4.4,0.6,-6.8]} s={[3.8,1.2,3.0]} color="#8a6a2a" line={2} />
 <HeroFig p={[0,2.2,-6.6]} s={0.95} t={t} />
 <Sign p={[0,2.6,-4.9]} s={[3.6,1.0]} text="#9" bg="#241040" fg="#ffd36a" size={140} frame="#ffd36a" />
 <Sign p={[-4.4,2.2,-5.1]} s={[4.2,0.95]} text="#10 INFINITY WAR" bg="#16264d" fg="#a8c8ff" size={104} frame="#3a5a9a" />
 <Sign p={[4.4,1.8,-5.1]} s={[4.2,0.95]} text="#11 TITANIC" bg="#2e2008" fg="#ffd36a" size={110} frame="#c9a227" />
 <Glow p={[0,5.2,-7]} r={5.4} color="#c9b0ff" o={0.24} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#140f30" frame="#ffd36a" lines={[{t:"DOOMSDAY IS No.9",s:112,c:"#ffd36a"},{t:"DOMESTIC ALL-TIME",s:92,c:"#f5f7fa"}]} />
</>);
const K5: Key[] = [{t:20.9,pos:[2.0,5.2,14.8],look:[0,5.5,-6],fov:60},{t:26.94,pos:[-0.8,4.8,12.4],look:[0,5.5,-6],fov:56}];
const S5 = ({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K5} impacts={[[21.2,0.07],[24.6,0.06]]} /><Lights warm="#dfe9ff" /><Backdrop t={t} wall="#0a2038" />
 <MoneyTower p={[-2.9,0.3,-6.6]} s={1.18} levels={9} />
 <MoneyTower p={[2.9,0.3,-6.6]} s={1.18} levels={6} />
 <Ship p={[-2.9,8.6,-7.4]} s={0.42} t={t} />
 <HeroFig p={[2.9,6.2,-7.0]} s={0.55} t={t} />
 <Sign p={[-2.9,10.6,-6.2]} s={[5.6,1.15]} text="TITANIC $2.2B+" bg="#2e2008" fg="#ffd36a" size={118} frame="#c9a227" />
 <Sign p={[2.9,9.9,-6.2]} s={[5.6,1.15]} text="DOOMSDAY $1.64B" bg="#241040" fg="#c9b0ff" size={118} frame="#7a4a9a" />
 <Glow p={[0,4.6,-7]} r={5.2} color="#ffd36a" o={0.2} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#0a2038" frame="#ffd36a" lines={[{t:"BUT WORLDWIDE?",s:104,c:"#f5f7fa"},{t:"TITANIC STILL RULES",s:96,c:"#ffd36a"}]} />
</>);
const K6: Key[] = [{t:26.94,pos:[0,5.2,14.8],look:[0,5.4,-6],fov:60},{t:30.27,pos:[0,4.8,12.4],look:[0,5.4,-6],fov:56}];
const S6 = ({t,f}:Ctx)=>{ const brandK=seg(t,28.9,29.3,Easing.out(Easing.back(1.6))); return (<>
 <Cam t={t} keys={K6} impacts={[[27.2,0.06],[29.1,0.07]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} />
 <HeroFig p={[-3.6,0.4,-6.2]} s={0.92} t={t} />
 <Ship p={[3.4,0.2,-7.6]} s={0.72} t={t} />
 {[-3.6,3.4].map((x,i)=>(<group key={i}>
   <Box p={[x,9.3,-6.6]} s={[3.2,0.55,1.2]} color="#f2c94c" line={2} />
   {[-1.1,0,1.1].map((dx,j)=><Box key={j} p={[x+dx,10.15,-6.6]} s={[0.62,1.25-(j%2)*0.4,0.62]} color="#ffd36a" line={2} rot={[0,0,dx*0.16]} />)}
 </group>))}
 <Sign p={[-3.6,7.9,-5.6]} s={[5.2,1.05]} text="DOMESTIC: AVENGERS" bg="#241040" fg="#c9b0ff" size={104} frame="#7a4a9a" />
 <Sign p={[3.4,7.9,-5.6]} s={[5.2,1.05]} text="GLOBAL: TITANIC" bg="#2e2008" fg="#ffd36a" size={110} frame="#c9a227" />
 <Glow p={[0,4.2,-6]} r={5.2} color="#ffb84a" o={0.24} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#0a1428" frame="#ffd36a" lines={[{t:"DOMESTIC: AVENGERS",s:96,c:"#ffd36a"},{t:"GLOBAL: TITANIC",s:100,c:"#f5f7fa"}]} />
 {brandK>0.02?<group position={[0,11.0,-6.4]} scale={[brandK,brandK,1]}><Sign p={[0,0,0]} s={[8.6,0.95]} text="THE DAILY TOON NEWS" bg="#0a1428" fg="#ffd36a" size={120} frame="#7a4a8c" /></group>:null}
</>);};
const CUTS=[0,5.99,12.84,18.16,20.9,26.94,30.27];
export const FbV202: React.FC = () => {
 const f=useCurrentFrame(), t=f/FPS;
 return (<AbsoluteFill style={{background:"#000"}}>
  <Audio src={staticFile("mix.wav")} />
  <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1a33">{(c)=><S1 {...c}/>}</Scene>
  <Scene start={CUTS[1]} end={CUTS[2]} bg="#0d1c38" trans="ghost">{(c)=><S2 {...c}/>}</Scene>
  <Scene start={CUTS[2]} end={CUTS[3]} bg="#0a1a33" trans="zoom">{(c)=><S3 {...c}/>}</Scene>
  <Scene start={CUTS[3]} end={CUTS[4]} bg="#140f30" trans="ghost">{(c)=><S4 {...c}/>}</Scene>
  <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a2038" trans="zoom">{(c)=><S5 {...c}/>}</Scene>
  <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1a33" trans="ghost">{(c)=><S6 {...c}/>}</Scene>
  <Grade t={t} shaft={false} tint="rgba(255,210,120,.05)" />
  <Captions />
 </AbsoluteFill>);
};
