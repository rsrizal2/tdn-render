// FB #204 Bruno Mars 49 weeks No.1 Hot R&B Songs (1 Jan 2027 FB 18:00)
// Generic stage/vinyl/chart-bars/radio/trophy stand-ins, no real faces/logos. 720x1280 30fps 755 frames 25.17s.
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
const singer: Look = { skin: "#a06a42", body: "#7a1a2a", outfit: "shirt", shirt: "#7a1a2a", hair: "short", hairColor: "#14141c", shoe: "#f5f7fa" };
const fan: Look = { skin: "#6e4525", body: "#1e5a8a", outfit: "shirt", shirt: "#1e5a8a", hair: "short", hairColor: "#14141c", shoe: "#f5f7fa" };
const fan2: Look = { skin: "#c98a5a", body: "#2a7a4a", outfit: "shirt", shirt: "#2a7a4a", hair: "short", hairColor: "#2a1a12", shoe: "#14141c" };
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



const Backdrop: React.FC<{t:number; wall?:string}> = ({t, wall="#160a2e"}) => (<>
  <Floor kind="tile" a="#221038" b="#180a2a" unit={2.0} w={60} d={52} />
  <Box p={[0,0.06,-7.8]} s={[30,0.1,0.5]} color="#ffd36a" line={0} />
  {[-10.5,10.5].map((x,i)=>(<group key={i}>
    <Box p={[x,4.2,-11]} s={[5.5,8.4,1.2]} color="#2a1450" line={2} />
    {[1.8,3.4,5.0,6.6].map((y,j)=><Box key={j} p={[x,y,-10.32]} s={[4.8,0.85,0.1]} color={["#7a1a4a","#4a1a7a","#8a4a1a","#1a4a7a"][(j+i)%4]} line={0} />)}
  </group>))}
  <Box p={[0,11.6,-14.2]} s={[34,4.2,0.4]} color={wall} line={0} />
  {[-8,8].map((x,i)=><group key={i}><SpotCone p={[x,12.6,-8]} h={11} r={4.2} color="#ffe9c4" o={0.1} /><Glow p={[x,12.5,-8]} r={1.5} color="#ffd36a" o={0.42} /></group>)}
  {[-6,-3,0,3,6].map((x,i)=><Ball key={i} p={[x,10.9+Math.sin(t*2+i)*0.12,-9.5]} r={0.2} color={Math.floor(t*2+i)%2?"#ffd36a":"#ff8ab0"} />)}
</>);
/* Hero: giant spinning vinyl record with grooves + gold label */
const Vinyl: React.FC<{p:V3;s?:number;t:number}> = ({p,s=1,t}) => (
 <group position={p} scale={[s,s,s]}>
  <group rotation={[0,0,t*0.9]}>
    <Cyl p={[0,0,0]} rt={3.6} h={0.32} color="#14141c" line={2} rot={[Math.PI/2,0,0]} />
    {[3.25,2.85,2.45,2.05].map((r,i)=><Cyl key={i} p={[0,0,0.17]} rt={r} h={0.04} color={i%2?"#26262e":"#1c1c24"} line={0} rot={[Math.PI/2,0,0]} />)}
    <Cyl p={[0,0,0.2]} rt={1.35} h={0.06} color="#f2c94c" line={2} rot={[Math.PI/2,0,0]} />
    {[0,1,2,3,4,5].map(i=><Ball key={i} p={[Math.cos(i*Math.PI/3)*2.65,Math.sin(i*Math.PI/3)*2.65,0.24]} r={0.14} color="#ffd36a" />)}
    <Ball p={[0,0,0.3]} r={0.3} color="#f5f7fa" />
  </group>
  <Box p={[3.9,2.6,0.5]} s={[0.35,4.6,0.35]} color="#c9a227" line={2} rot={[0,0,0.5]} />
  <Ball p={[2.75,0.55,0.5]} r={0.42} color="#e23b3b" />
 </group>);
/* Hero: speaker stacks */
const Speakers: React.FC<{p:V3;s?:number;t:number}> = ({p,s=1,t}) => (
 <group position={p} scale={[s,s,s]}>
  {[-4.9,4.9].map((x,i)=>(<group key={i}>
    <Box p={[x,2.6,0]} s={[2.6,5.2,1.6]} color="#1c1c26" line={2} />
    {[3.9,2.2,0.8].map((y,j)=><group key={j}><Cyl p={[x,y,0.85]} rt={0.85-j*0.12} h={0.14} color="#34343e" line={1} rot={[Math.PI/2,0,0]} /><Ball p={[x,y,0.95]} r={0.3-j*0.04} color={Math.floor(t*3+j)%2?"#ffd36a":"#8a96b8"} /></group>)}
  </group>))}
 </group>);
/* Hero: two chart bars 49 vs 48 */
const ChartBars: React.FC<{p:V3;s?:number;k:number}> = ({p,s=1,k}) => (
 <group position={p} scale={[s,s,s]}>
  <Box p={[0,0.3,0]} s={[10.5,0.6,2.6]} color="#2a3444" line={2} />
  <Box p={[-2.6,0.6+3.92*k/2,0]} s={[3.4,7.84*k,2.0]} color="#e8a81a" line={2} />
  <Box p={[2.6,0.6+3.84*k/2,0]} s={[3.4,7.68*k,2.0]} color="#3a4a8a" line={2} />
  <Box p={[-2.6,0.6+7.84*k+0.28,0]} s={[3.8,0.55,2.3]} color="#ffd36a" line={2} />
  <Box p={[2.6,0.6+7.68*k+0.28,0]} s={[3.8,0.55,2.3]} color="#8ab0ff" line={2} />
  {[1.8,3.4,5.0,6.6].map((y,i)=><Box key={i} p={[-2.6,y,1.03]} s={[3.0,0.18,0.06]} color="#8a5a0a" line={0} />)}
  {[1.8,3.4,5.0,6.6].map((y,i)=><Box key={i} p={[2.6,y,1.03]} s={[3.0,0.18,0.06]} color="#1e2a5a" line={0} />)}
 </group>);
/* Hero: giant radio with dial + antenna */
const Radio: React.FC<{p:V3;s?:number;t:number}> = ({p,s=1,t}) => (
 <group position={p} scale={[s,s,s]} rotation={[0,Math.sin(t*0.8)*0.06,0]}>
  <Box p={[0,2.4,0]} s={[9.2,4.8,2.0]} color="#8a2a3a" line={2} />
  <Box p={[0,4.95,0]} s={[9.6,0.4,2.3]} color="#5a1622" line={2} />
  <Cyl p={[-2.5,2.3,1.05]} rt={1.7} h={0.18} color="#2a2a34" line={2} rot={[Math.PI/2,0,0]} />
  <Cyl p={[-2.5,2.3,1.16]} rt={1.15} h={0.1} color="#484854" line={1} rot={[Math.PI/2,0,0]} />
  <Ball p={[-2.5,2.3,1.28]} r={0.42} color="#ffd36a" />
  <CanvasPlane p={[2.2,3.4,1.06]} s={[4.6,1.5]} px={[640,210]} draw={(c,W,H)=>{c.fillStyle="#ffe9b8";c.fillRect(0,0,W,H);c.textAlign="center";c.textBaseline="middle";c.fillStyle="#5a1622";c.font="900 96px Inter, Arial";c.fillText("31.9M",W/2,H/2+3);}} />
  {[0,1,2].map(i=><Ball key={i} p={[1.0+i*1.25,1.35,1.12]} r={0.34} color={["#ffd36a","#f5f7fa","#7ae8b0"][i]} />)}
  <Box p={[3.6,7.6,-0.4]} s={[0.16,5.6,0.16]} color="#c9d2e8" line={1} rot={[0,0,-0.45]} />
  <Ball p={[4.85,10.25,-0.4]} r={0.3} color="#e23b3b" />
  {[-3.4,3.4].map((x,i)=><Box key={i} p={[x,-0.15,0]} s={[1.2,0.5,1.6]} color="#3a0e16" line={1} />)}
 </group>);
/* Hero: gold trophy + crown */
const Trophy: React.FC<{p:V3;s?:number;t:number}> = ({p,s=1,t}) => (
 <group position={p} scale={[s,s,s]} rotation={[0,Math.sin(t*0.7)*0.18,0]}>
  <Cyl p={[0,4.6,0]} rt={2.6} h={3.6} color="#f2c94c" line={2} />
  <Cyl p={[0,6.55,0]} rt={2.85} h={0.45} color="#ffd36a" line={2} />
  {[-3.1,3.1].map((x,i)=><Cyl key={i} p={[x,5.2,0]} rt={0.32} h={2.4} color="#c9a227" line={1} rot={[0,0,i?0.5:-0.5]} />)}
  <Cyl p={[0,2.2,0]} rt={0.65} h={1.6} color="#c9a227" line={2} />
  <Box p={[0,1.15,0]} s={[3.6,0.7,2.2]} color="#5a3a22" line={2} />
  <CanvasPlane p={[0,4.7,2.62]} s={[3.4,1.5]} px={[512,226]} draw={(c,W,H)=>{c.textAlign="center";c.textBaseline="middle";c.fillStyle="#5a3a0a";c.font="900 150px Inter, Arial";c.fillText("49",W/2,H/2+4);}} />
  {[-1.4,0,1.4].map((x,i)=><Box key={i} p={[x,7.6,0]} s={[0.7,1.5-i%2*0.5,0.7]} color="#ffd36a" line={2} rot={[0,0,x*0.18]} />)}
  <Box p={[0,6.95,0]} s={[3.6,0.6,1.4]} color="#f2c94c" line={2} />
 </group>);

const K1: Key[] = [{t:0,pos:[2.0,5.0,14.8],look:[0,5.4,-6],fov:60},{t:4.07,pos:[-1.2,4.7,12.8],look:[0,5.4,-6],fov:57}];
const S1 = ({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K1} impacts={[[0.08,0.07],[1.7,0.07],[3.6,0.07]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} />
 <Speakers p={[0,0.3,-7.6]} s={1.0} t={t} />
 <Vinyl p={[0,5.6,-6.9]} s={1.02} t={t} />
 <Person p={[-3.6,0,-3.4]} h={4.8} look={singer} f={f} pose={{mood:"laugh",arms:"up",lookX:0.4}} />
 <Person p={[3.7,0,-3.4]} h={4.8} look={fan} f={f} pose={{mood:"laugh",arms:"point",armK:0.9,armR:[-1,0.3],lookX:-0.4}} />
 <Glow p={[0,5.2,-7]} r={5.4} color="#ffb84a" o={0.24} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#160a2e" frame="#ffd36a" lines={[{t:"49 WEEKS AT NO.1!",s:118,c:"#ffd36a"},{t:"BRUNO MARS",s:104,c:"#f5f7fa"}]} />
</>);
const K2: Key[] = [{t:4.07,pos:[-2.2,5.2,14.8],look:[0,5.4,-6],fov:60},{t:10.31,pos:[0.6,4.8,12.6],look:[0,5.4,-6],fov:57}];
const S2 = ({t,f}:Ctx)=>{ const bK=seg(t,8.2,8.65,Easing.out(Easing.back(1.6))); return (<>
 <Cam t={t} keys={K2} impacts={[[4.5,0.06],[7.1,0.07],[8.5,0.06]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} wall="#1e0a24" />
 <Vinyl p={[-2.7,5.4,-7.0]} s={0.92} t={t} />
 <Box p={[3.1,3.4,-7.2]} s={[4.4,6.8,0.5]} color="#101828" line={2} />
 {[5.9,4.9,3.9,2.9,1.9].map((y,i)=><Box key={i} p={[3.1,y,-6.9]} s={[3.8,0.72,0.12]} color={i===0?"#f2c94c":"#2a3a5a"} line={1} />)}
 <Sign p={[3.1,6.85,-6.9]} s={[4.6,0.95]} text="NO.1" bg="#5a3a0a" fg="#ffd36a" size={130} frame="#ffd36a" />
 <Person p={[0.2,0,-3.6]} h={4.7} look={singer} f={f} pose={{mood:"laugh",arms:"up",lookX:-0.3}} />
 <Glow p={[0,4.8,-7]} r={5.2} color="#ff8ab0" o={0.2} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#1a0a1e" frame="#ff8ab0" lines={[{t:"HOT R&B SONGS",s:112,c:"#ffd36a"},{t:"\"I JUST MIGHT\"",s:92,c:"#f5f7fa"}]} />
 {bK>0.02?<group position={[0,10.9,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.2,1.1]} text="NOT THE HOT 100" bg="#160a2e" fg="#ff8ab0" size={126} frame="#ff8ab0" /></group>:null}
</>);};
const K3: Key[] = [{t:10.31,pos:[2.2,5.2,14.8],look:[0,5.4,-6],fov:60},{t:15.04,pos:[-0.8,4.8,12.4],look:[0,5.4,-6],fov:56}];
const S3 = ({t,f}:Ctx)=>{ const k=seg(t,10.7,13.0,Easing.out(Easing.cubic)); return (<>
 <Cam t={t} keys={K3} impacts={[[10.6,0.07],[13.0,0.07]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} wall="#0e1428" />
 <ChartBars p={[0,0.4,-6.8]} s={0.98} k={Math.max(k,0.06)} />
 <Sign p={[-2.55,10.15,-6.2]} s={[5.4,1.15]} text="BRUNO 49" bg="#4a3208" fg="#ffd36a" size={132} frame="#f2c94c" />
 <Sign p={[2.55,10.15,-6.2]} s={[5.4,1.15]} text="WEEKND 48" bg="#141e42" fg="#a8c4ff" size={132} frame="#3a4a8a" />
 <Glow p={[0,4.8,-7]} r={5.2} color="#ffd36a" o={0.2} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#0e1428" frame="#ffd36a" lines={[{t:"PASSES BLINDING LIGHTS",s:88,c:"#f5f7fa"},{t:"48 WEEKS · 2020-21",s:92,c:"#a8c4ff"}]} />
</>);};
const K4: Key[] = [{t:15.04,pos:[-2.0,5.2,14.8],look:[0,5.4,-6],fov:60},{t:22.53,pos:[0.8,4.8,12.6],look:[0,5.4,-6],fov:57}];
const S4 = ({t,f}:Ctx)=>{ const bK=seg(t,18.5,18.95,Easing.out(Easing.back(1.6))); return (<>
 <Cam t={t} keys={K4} impacts={[[16.3,0.07],[18.7,0.07],[20.8,0.06]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} wall="#200a18" />
 <Radio p={[0,0.7,-6.9]} s={1.0} t={t} />
 <Person p={[-4.3,0,-3.5]} h={4.7} look={fan2} f={f} pose={{mood:"laugh",arms:"up",lookX:0.4}} />
 <Person p={[4.3,0,-3.5]} h={4.7} look={fan} f={f} pose={{mood:"laugh",arms:"up",lookX:-0.4}} />
 <Glow p={[0,4.4,-7]} r={5.4} color="#ff8ab0" o={0.22} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#200a18" frame="#ff8ab0" lines={[{t:"CHART DATED JAN 2",s:100,c:"#f5f7fa"},{t:"3.4M STREAMS / WEEK",s:92,c:"#ffd36a"}]} />
 {bK>0.02?<group position={[0,10.9,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.4,1.1]} text="31.9M RADIO IMPRESSIONS" bg="#200a18" fg="#ffd36a" size={118} frame="#ffd36a" /></group>:null}
</>);};
const K5: Key[] = [{t:22.53,pos:[0,5.2,14.8],look:[0,5.4,-6],fov:60},{t:25.17,pos:[0,4.8,12.4],look:[0,5.4,-6],fov:56}];
const S5 = ({t,f}:Ctx)=>{ const brandK=seg(t,23.9,24.3,Easing.out(Easing.back(1.6))); return (<>
 <Cam t={t} keys={K5} impacts={[[22.6,0.07],[24.2,0.06]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} />
 <Trophy p={[0,0.5,-6.8]} s={1.05} t={t} />
 <Vinyl p={[-4.9,7.6,-8.2]} s={0.55} t={t} />
 <Vinyl p={[4.9,7.6,-8.2]} s={0.55} t={t} />
 <Person p={[-3.9,0,-3.6]} h={4.9} look={singer} f={f} pose={{mood:"laugh",arms:"up",lookX:0.4}} />
 <Person p={[3.9,0,-3.6]} h={4.8} look={fan2} f={f} pose={{mood:"laugh",arms:"point",armK:0.9,armR:[-1,0.3],lookX:-0.4}} />
 <Glow p={[0,4.8,-7]} r={5.4} color="#ffd36a" o={0.28} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#160a2e" frame="#ffd36a" lines={[{t:"49 OF FIRST 50 WEEKS",s:94,c:"#ffd36a"},{t:"AT NUMBER ONE",s:100,c:"#f5f7fa"}]} />
 {brandK>0.02?<group position={[0,9.9,-6.4]} scale={[brandK,brandK,1]}><Sign p={[0,0,0]} s={[8.6,0.95]} text="THE DAILY TOON NEWS" bg="#160a2e" fg="#ffd36a" size={120} frame="#7a4a8c" /></group>:null}
</>);};
const CUTS=[0,4.07,10.31,15.04,22.53,25.17];
export const FbV204: React.FC = () => {
 const f=useCurrentFrame(), t=f/FPS;
 return (<AbsoluteFill style={{background:"#000"}}>
  <Audio src={staticFile("mix.wav")} />
  <Scene first start={CUTS[0]} end={CUTS[1]} bg="#160a2e">{(c)=><S1 {...c}/>}</Scene>
  <Scene start={CUTS[1]} end={CUTS[2]} bg="#1a0a1e" trans="ghost">{(c)=><S2 {...c}/>}</Scene>
  <Scene start={CUTS[2]} end={CUTS[3]} bg="#0e1428" trans="zoom">{(c)=><S3 {...c}/>}</Scene>
  <Scene start={CUTS[3]} end={CUTS[4]} bg="#200a18" trans="ghost">{(c)=><S4 {...c}/>}</Scene>
  <Scene start={CUTS[4]} end={CUTS[5]} bg="#160a2e" trans="zoom">{(c)=><S5 {...c}/>}</Scene>
  <Grade t={t} shaft={false} tint="rgba(255,210,120,.05)" />
  <Captions />
 </AbsoluteFill>);
};
