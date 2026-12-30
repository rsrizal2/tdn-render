// FB #201 Funke Akindele The Four beats Avengers weekend Nigeria (31 Dec 2026 FB 22:00)
// Generic cinema/bars/ticket/trophy, no real faces/logos/poster copy. 720x1280 30fps 938 frames 31.27s.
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


const Backdrop: React.FC<{t:number; wall?:string}> = ({t, wall="#10233f"}) => (<>
  <Floor kind="tile" a="#1c2a3a" b="#152231" unit={2.0} w={60} d={52} />
  <Box p={[0,0.06,-7.8]} s={[30,0.1,0.5]} color="#8a97ad" line={0} />
  {[-10.5,10.5].map((x,i)=>(<group key={i}>
    <Box p={[x,4.2,-11]} s={[5.5,8.4,1.2]} color="#1c3a5a" line={2} />
    {[1.8,3.4,5.0,6.6].map((y,j)=><Box key={j} p={[x,y,-10.32]} s={[4.8,0.85,0.1]} color={["#2a6a8a","#245a78","#337a9a","#1e4a66"][(j+i)%4]} line={0} />)}
  </group>))}

const Backdrop: React.FC<{t:number; wall?:string}> = ({t, wall="#1a0f2e"}) => (<>
  <Floor kind="tile" a="#241436" b="#1a0f28" unit={2.0} w={60} d={52} />
  <Box p={[0,0.06,-7.8]} s={[30,0.1,0.5]} color="#c9a227" line={0} />
  {[-10.5,10.5].map((x,i)=>(<group key={i}>
    <Box p={[x,4.2,-11]} s={[5.5,8.4,1.2]} color="#2e1a4a" line={2} />
    {[1.8,3.4,5.0,6.6].map((y,j)=><Box key={j} p={[x,y,-10.32]} s={[4.8,0.85,0.1]} color={["#7a2a5a","#5a2a7a","#8a3a2a","#3a2a6a"][(j+i)%4]} line={0} />)}
  </group>))}
  <Box p={[0,11.6,-14.2]} s={[34,4.2,0.4]} color={wall} line={0} />
  {[-8,8].map((x,i)=><group key={i}><SpotCone p={[x,12.6,-8]} h={11} r={4.2} color="#ffe9c4" o={0.1} /><Glow p={[x,12.5,-8]} r={1.5} color="#ffd36a" o={0.42} /></group>)}
</>);
/* Hero: cinema marquee building, bulbs, red carpet, generic posters (no faces/logos) */
const Cinema: React.FC<{p:V3;s?:number;t:number}> = ({p,s=1,t}) => (
 <group position={p} scale={[s,s,s]}>
  <Box p={[0,3.4,0]} s={[11,6.8,1.8]} color="#3a1a4a" line={2} />
  <Box p={[0,7.3,0.4]} s={[12,1.6,2.6]} color="#8a1a2a" line={2} />
  {[-5,-4,-3,-2,-1,0,1,2,3,4,5].map((x,i)=><Ball key={i} p={[x,8.25,1.55]} r={0.22} color={Math.floor(t*2+i)%2?"#ffd36a":"#fff2c4"} />)}
  {[-5,-4,-3,-2,-1,0,1,2,3,4,5].map((x,i)=><Ball key={i} p={[x,6.4,1.55]} r={0.22} color={Math.floor(t*2+i)%2?"#fff2c4":"#ffd36a"} />)}
  <CanvasPlane p={[0,7.3,1.75]} s={[10.5,1.3]} px={[1024,128]} draw={(c,W,H)=>{c.textAlign="center";c.textBaseline="middle";c.fillStyle="#fff2c4";c.font="900 84px Inter, Arial";c.fillText("C I N E M A",W/2,H/2+3);}} />
  {[-3.4,0,3.4].map((x,i)=>(<group key={i}>
    <Box p={[x,3.6,0.95]} s={[2.6,4.4,0.15]} color={["#c0392b","#2a7ab8","#c9a227"][i]} line={2} />
    <Ball p={[x,4.7,1.05]} r={0.75} color="#f2ead8" />
    <Box p={[x,2.6,1.05]} s={[1.9,0.35,0.06]} color="#101828" line={0} />
    <Box p={[x,2.1,1.05]} s={[1.5,0.28,0.06]} color="#f5f7fa" line={0} />
  </group>))}
  <Box p={[0,0.15,2.6]} s={[3.2,0.12,4.6]} color="#c0392b" line={1} />
  {[-2.2,2.2].map((x,i)=>(<group key={i}><Cyl p={[x,0.9,4.2]} rt={0.09} h={1.8} color="#c9a227" line={1} /><Ball p={[x,1.85,4.2]} r={0.28} color="#ffd36a" /></group>))}
 </group>);
/* Hero: two giant box-office bars */
const Bars: React.FC<{p:V3;s?:number;k:number}> = ({p,s=1,k}) => (
 <group position={p} scale={[s,s,s]}>
  <Box p={[0,0.3,0]} s={[10.5,0.6,2.6]} color="#2a3444" line={2} />
  <Box p={[-2.6,0.6+3.65*k/2,0]} s={[3.4,7.3*k,2.0]} color="#1e9a5a" line={2} />
  <Box p={[2.6,0.6+3.5*k/2,0]} s={[3.4,7.0*k,2.0]} color="#5a3a9a" line={2} />
  {[-2.6,2.6].map((x,i)=><Box key={i} p={[x,0.6+(i?7.0:7.3)*k+0.25,0]} s={[3.7,0.5,2.3]} color="#ffd36a" line={2} />)}
  {[1.6,3.0,4.4,5.8].map((y,i)=><Box key={i} p={[-2.6,y,1.03]} s={[3.0,0.18,0.06]} color="#0d5a34" line={0} />)}
  {[1.6,3.0,4.4,5.8].map((y,i)=><Box key={i} p={[2.6,y,1.03]} s={[3.0,0.18,0.06]} color="#38225e" line={0} />)}
 </group>);
/* Hero: giant ticket + seat rows */
const Ticket: React.FC<{p:V3;s?:number;rotZ?:number}> = ({p,s=1,rotZ=0}) => (
 <group position={p} scale={[s,s,s]} rotation={[0,0,rotZ]}>
  <Box p={[0,0,0]} s={[9.6,4.2,0.5]} color="#f2c94c" line={2} />
  <Box p={[-3.1,0,0.3]} s={[0.18,3.6,0.1]} color="#8a6a1a" line={0} />
  <Ball p={[-3.1,2.1,0.3]} r={0.45} color="#1a0f2e" /><Ball p={[-3.1,-2.1,0.3]} r={0.45} color="#1a0f2e" />
  <CanvasPlane p={[0.7,0.7,0.32]} s={[7.6,1.4]} px={[1024,190]} draw={(c,W,H)=>{c.textAlign="center";c.textBaseline="middle";c.fillStyle="#101828";c.font="900 130px Inter, Arial";c.fillText("51,167",W/2,H/2+4);}} />
  <CanvasPlane p={[0.7,-1.1,0.32]} s={[7.6,1.0]} px={[1024,135]} draw={(c,W,H)=>{c.textAlign="center";c.textBaseline="middle";c.fillStyle="#5a3a1a";c.font="900 92px Inter, Arial";c.fillText("TICKETS SOLD",W/2,H/2+3);}} />
  {[-4.2,-3.5,-2.8].map((x,i)=><Box key={i} p={[x-0.3,0,0.32]} s={[0.35,2.6,0.08]} color="#101828" line={0} />)}
 </group>);
/* Hero: trophy cup + crown */
const Trophy: React.FC<{p:V3;s?:number;t:number}> = ({p,s=1,t}) => (
 <group position={p} scale={[s,s,s]} rotation={[0,Math.sin(t*0.7)*0.18,0]}>
  <Cyl p={[0,4.6,0]} rt={2.6} h={3.6} color="#f2c94c" line={2} />
  <Cyl p={[0,6.55,0]} rt={2.85} h={0.45} color="#ffd36a" line={2} />
  {[-3.1,3.1].map((x,i)=><Cyl key={i} p={[x,5.2,0]} rt={0.32} h={2.4} color="#c9a227" line={1} rot={[0,0,i?0.5:-0.5]} />)}
  <Cyl p={[0,2.2,0]} rt={0.65} h={1.6} color="#c9a227" line={2} />
  <Box p={[0,1.15,0]} s={[3.6,0.7,2.2]} color="#5a3a22" line={2} />
  <Ball p={[0,4.8,2.55]} r={0.85} color="#1e9a5a" />
  {[-1.4,0,1.4].map((x,i)=><Box key={i} p={[x,7.6,0]} s={[0.7,1.5-i%2*0.5,0.7]} color="#ffd36a" line={2} rot={[0,0,x*0.18]} />)}
  <Box p={[0,6.95,0]} s={[3.6,0.6,1.4]} color="#f2c94c" line={2} />
 </group>);
/* Hero: money stack tower */
const MoneyTower: React.FC<{p:V3;s?:number;levels:number}> = ({p,s=1,levels}) => (
 <group position={p} scale={[s,s,s]}>
  {Array.from({length:levels}).map((_,i)=>(<group key={i}>
    <Box p={[(i%2?0.18:-0.18),0.45+i*0.92,0]} s={[4.6,0.85,2.6]} color={i%2?"#2a9a5a":"#1e7a48"} line={2} />
    <Box p={[(i%2?0.18:-0.18),0.45+i*0.92,1.33]} s={[1.1,0.85,0.06]} color="#ffd36a" line={0} />
  </group>))}
 </group>);

const K1: Key[] = [{t:0,pos:[2.0,5.0,14.8],look:[0,5.4,-6],fov:60},{t:4.46,pos:[-1.2,4.7,12.8],look:[0,5.4,-6],fov:57}];
const S1 = ({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K1} impacts={[[0.08,0.07],[1.9,0.07]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} />
 <Cinema p={[0,0.4,-6.8]} s={1.0} t={t} />
 <Person p={[-4.1,0,-3.4]} h={4.8} look={fan} f={f} pose={{mood:"laugh",arms:"up",lookX:0.4}} />
 <Person p={[4.1,0,-3.4]} h={4.8} look={fan2} f={f} pose={{mood:"laugh",arms:"point",armK:0.9,armR:[-1,0.3],lookX:-0.4}} />
 <Glow p={[0,4.2,-7]} r={5.4} color="#ffb84a" o={0.22} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#12081f" frame="#ffd36a" lines={[{t:"₦1.23 BILLION!",s:124,c:"#ffd36a"},{t:"FUNKE vs AVENGERS",s:96,c:"#f5f7fa"}]} />
</>);
const K2: Key[] = [{t:4.46,pos:[-2.2,5.2,14.8],look:[0,5.4,-6],fov:60},{t:12.46,pos:[0.6,4.8,12.6],look:[0,5.4,-6],fov:57}];
const S2 = ({t,f}:Ctx)=>{ const k=seg(t,5.2,8.2,Easing.out(Easing.cubic)); const bK=seg(t,9.9,10.35,Easing.out(Easing.back(1.6))); return (<>
 <Cam t={t} keys={K2} impacts={[[4.8,0.06],[7.6,0.07],[10.1,0.06]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} wall="#140a24" />
 <Bars p={[0,0.4,-6.8]} s={1.0} k={Math.max(k,0.06)} />
 <Sign p={[-2.6,9.3,-6.2]} s={[5.2,1.15]} text="THE FOUR ₦365M" bg="#0d3a24" fg="#7ae8b0" size={118} frame="#1e9a5a" />
 <Sign p={[2.6,9.3,-6.2]} s={[5.2,1.15]} text="DOOMSDAY ₦350M" bg="#241040" fg="#c9b0ff" size={118} frame="#7a4a9a" />
 <Glow p={[0,4.6,-7]} r={5.2} color="#7ae8b0" o={0.18} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#0d1a12" frame="#1e9a5a" lines={[{t:"CHRISTMAS WEEKEND",s:96,c:"#f5f7fa"},{t:"25-27 DEC · NIGERIA",s:84,c:"#ffd36a"}]} />
 {bK>0.02?<group position={[0,10.9,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[11.6,1.1]} text="LOCAL FILM TAKES NO.1" bg="#12081f" fg="#ffd36a" size={126} frame="#ffd36a" /></group>:null}
</>);};
const K3: Key[] = [{t:12.46,pos:[2.2,5.2,14.8],look:[0,5.4,-6],fov:60},{t:16.9,pos:[-0.8,4.8,12.4],look:[0,5.4,-6],fov:56}];
const S3 = ({t,f}:Ctx)=>{ const bob=Math.sin(t*1.8)*0.18; return (<>
 <Cam t={t} keys={K3} impacts={[[12.7,0.07],[15.0,0.07]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} />
 <Ticket p={[0,5.1+bob,-6.6]} s={1.05} rotZ={Math.sin(t*0.9)*0.04} />
 {[-4.2,-1.4,1.4,4.2].map((x,i)=><Box key={i} p={[x,1.15,-4.6]} s={[2.3,1.5,1.4]} color="#8a1a2a" line={2} />)}
 {[-4.2,-1.4,1.4,4.2].map((x,i)=><Person key={i} p={[x,1.7,-4.4]} h={3.6} look={i%2?fan2:fan} f={f} pose={{mood:"laugh",arms:"up",lookX:i<2?0.3:-0.3}} />)}
 <Glow p={[0,5,-7]} r={5.2} color="#ffd36a" o={0.22} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#1a1208" frame="#f2c94c" lines={[{t:"51,167 TICKETS",s:112,c:"#ffd36a"},{t:"10,000+ MORE SOLD",s:92,c:"#f5f7fa"}]} />
</>);};
const K4: Key[] = [{t:16.9,pos:[-2.0,5.2,14.8],look:[0,5.4,-6],fov:60},{t:24.79,pos:[0.8,4.8,12.6],look:[0,5.4,-6],fov:57}];
const S4 = ({t,f}:Ctx)=>{ const bK=seg(t,22.6,23.05,Easing.out(Easing.back(1.6))); return (<>
 <Cam t={t} keys={K4} impacts={[[17.2,0.07],[19.6,0.07],[22.8,0.06]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} wall="#0e2018" />
 <Trophy p={[0,0.5,-6.8]} s={1.05} t={t} />
 <MoneyTower p={[-4.6,0.3,-5.6]} s={0.85} levels={6} />
 <MoneyTower p={[4.6,0.3,-5.6]} s={0.85} levels={6} />
 <Glow p={[0,4.8,-7]} r={5.4} color="#ffd36a" o={0.26} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#0d1a12" frame="#ffd36a" lines={[{t:"₦1 BILLION IN 18 DAYS",s:94,c:"#ffd36a"},{t:"FASTEST NOLLYWOOD FILM*",s:84,c:"#f5f7fa"}]} />
 {bK>0.02?<group position={[0,10.9,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.4,1.1]} text="4TH STRAIGHT ₦1B HIT" bg="#0d3a24" fg="#7ae8b0" size={126} frame="#1e9a5a" /></group>:null}
</>);};
const K5: Key[] = [{t:24.79,pos:[2.0,5.2,14.8],look:[0,5.5,-6],fov:60},{t:28.22,pos:[-0.8,4.8,12.4],look:[0,5.5,-6],fov:56}];
const S5 = ({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K5} impacts={[[25.1,0.07],[27.0,0.06]]} /><Lights warm="#dfe9ff" /><Backdrop t={t} wall="#160f30" />
 <MoneyTower p={[2.7,0.3,-6.6]} s={1.15} levels={8} />
 <MoneyTower p={[-2.7,0.3,-6.6]} s={1.15} levels={6} />
 <Sign p={[2.7,9.6,-6.2]} s={[5.4,1.15]} text="DOOMSDAY ₦1.66B" bg="#241040" fg="#c9b0ff" size={118} frame="#7a4a9a" />
 <Sign p={[-2.7,8.1,-6.2]} s={[5.4,1.15]} text="THE FOUR ₦1.23B" bg="#0d3a24" fg="#7ae8b0" size={118} frame="#1e9a5a" />
 <Glow p={[0,4.6,-7]} r={5.2} color="#c9b0ff" o={0.2} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#160f30" frame="#c9b0ff" lines={[{t:"BUT TOTAL? DOOMSDAY",s:94,c:"#f5f7fa"},{t:"STILL LEADS OVERALL",s:92,c:"#ffd36a"}]} />
</>);
const K6: Key[] = [{t:28.22,pos:[0,5.2,14.8],look:[0,5.4,-6],fov:60},{t:31.27,pos:[0,4.8,12.4],look:[0,5.4,-6],fov:56}];
const S6 = ({t,f}:Ctx)=>{ const brandK=seg(t,30.2,30.6,Easing.out(Easing.back(1.6))); return (<>
 <Cam t={t} keys={K6} impacts={[[28.5,0.06],[30.6,0.07]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} />
 <Cinema p={[0,0.4,-8.4]} s={0.88} t={t} />
 <Person p={[-3.9,0,-3.6]} h={4.9} look={fan} f={f} pose={{mood:"laugh",arms:"up",lookX:0.4}} />
 <Person p={[3.9,0,-3.6]} h={4.8} look={usher} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[-1,0.3],lookX:-0.4}} />
 <Glow p={[0,3.8,-6]} r={5.2} color="#ffb84a" o={0.26} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#12081f" frame="#ffd36a" lines={[{t:"WEEKEND: FUNKE",s:100,c:"#ffd36a"},{t:"TOTAL: AVENGERS",s:100,c:"#f5f7fa"}]} />
 {brandK>0.02?<group position={[0,8.6,-6.4]} scale={[brandK,brandK,1]}><Sign p={[0,0,0]} s={[8.6,0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={120} frame="#7a4a8c" /></group>:null}
</>);};
const CUTS=[0,4.46,12.46,16.9,24.79,28.22,31.27];
export const FbV201: React.FC = () => {
 const f=useCurrentFrame(), t=f/FPS;
 return (<AbsoluteFill style={{background:"#000"}}>
  <Audio src={staticFile("mix.wav")} />
  <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1a0f2e">{(c)=><S1 {...c}/>}</Scene>
  <Scene start={CUTS[1]} end={CUTS[2]} bg="#140a24" trans="ghost">{(c)=><S2 {...c}/>}</Scene>
  <Scene start={CUTS[2]} end={CUTS[3]} bg="#1a0f2e" trans="zoom">{(c)=><S3 {...c}/>}</Scene>
  <Scene start={CUTS[3]} end={CUTS[4]} bg="#0e2018" trans="ghost">{(c)=><S4 {...c}/>}</Scene>
  <Scene start={CUTS[4]} end={CUTS[5]} bg="#160f30" trans="zoom">{(c)=><S5 {...c}/>}</Scene>
  <Scene start={CUTS[5]} end={CUTS[6]} bg="#1a0f2e" trans="ghost">{(c)=><S6 {...c}/>}</Scene>
  <Grade t={t} shaft={false} tint="rgba(255,210,120,.05)" />
  <Captions />
 </AbsoluteFill>);
};
