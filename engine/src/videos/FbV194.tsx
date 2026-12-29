// FB #194 — Cuba Cuts Ties With America (30 Dec 2026 slot FB 06:00)
// Cuba severed ties, diplomats ordered out (no deadline announced; Fox-reported 72-96h),
// deportation flights suspended; UNSC 29 Dec Guterres condemned, no vote; Trump not finished;
// Alina Fernandez 'realize you have lost'. Generic embassy/plane/UN heroes, no likeness/logo.
// 720x1280 30fps, 940 frames, 31.33s.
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


const Backdrop: React.FC<{t:number; wall?:string}> = ({t, wall="#10233f"}) => (<>
  <Floor kind="tile" a="#1c2a3a" b="#152231" unit={2.0} w={60} d={52} />
  <Box p={[0,0.06,-7.8]} s={[30,0.1,0.5]} color="#8a97ad" line={0} />
  {[-10.5,10.5].map((x,i)=>(<group key={i}>
    <Box p={[x,4.2,-11]} s={[5.5,8.4,1.2]} color="#1c3a5a" line={2} />
    {[1.8,3.4,5.0,6.6].map((y,j)=><Box key={j} p={[x,y,-10.32]} s={[4.8,0.85,0.1]} color={["#2a6a8a","#245a78","#337a9a","#1e4a66"][(j+i)%4]} line={0} />)}
  </group>))}
  <Box p={[0,11.6,-14.2]} s={[34,4.2,0.4]} color={wall} line={0} />
  {[-8,8].map((x,i)=><group key={i}><SpotCone p={[x,12.6,-8]} h={11} r={4.2} color="#dfe9ff" o={0.1} /><Glow p={[x,12.5,-8]} r={1.5} color="#dfe9ff" o={0.42} /></group>)}
</>);
/* Hero: embassy building, columns, flag poles, broken chain foreground */
const Embassy: React.FC<{p:V3;s?:number;label?:string}> = ({p,s=1,label}) => (
 <group position={p} scale={[s,s,s]}>
  <Box p={[0,3.2,0]} s={[9.6,6.4,1.6]} color="#d8cfb8" line={2} />
  <Box p={[0,6.9,0]} s={[10.6,1.0,2.0]} color="#8a2a2a" line={2} />
  <Box p={[0,0.35,0.4]} s={[10.6,0.7,2.4]} color="#5a6a7a" line={2} />
  {[-3.6,-1.8,0,1.8,3.6].map((x,i)=><Cyl key={i} p={[x,3.4,1.0]} rt={0.32} h={5.6} color="#f2ead8" line={1} />)}
  {[-2.7,-0.9,0.9,2.7].map((x,i)=><Box key={i} p={[x,4.6,0.85]} s={[1.1,1.6,0.1]} color="#8ae8ff" line={1} />)}
  <Box p={[0,1.7,0.9]} s={[1.8,2.6,0.15]} color="#24344d" line={2} />
  {[-5.6,5.6].map((x,i)=>(<group key={i}><Cyl p={[x,4.5,0.6]} rt={0.09} h={9} color="#c9d2e4" line={1} />
    <Box p={[x+(i? -0.85:0.85),8.2,0.6]} s={[1.7,1.0,0.08]} color={i?"#2a4a9a":"#c0392b"} line={1} /></group>))}
  {label?<CanvasPlane p={[0,6.9,1.05]} s={[8.6,0.85]} px={[1024,102]} draw={(c,W,H)=>{c.textAlign="center";c.textBaseline="middle";c.fillStyle="#f5f7fa";let fs=80;c.font=`900 ${fs}px Inter, Arial`;const tw=c.measureText(label).width;if(tw>W-24){fs=Math.floor(fs*(W-24)/tw);c.font=`900 ${fs}px Inter, Arial`;}c.fillText(label,W/2,H/2+3);}} />:null}
 </group>);
/* Hero: passenger plane side view */
const Plane: React.FC<{p:V3;s?:number;rotY?:number}> = ({p,s=1,rotY=0}) => (
 <group position={p} scale={[s,s,s]} rotation={[0,rotY,0.06]}>
  <Cyl p={[0,0,0]} rt={1.15} h={9.5} color="#e8eef4" line={2} rot={[0,0,Math.PI/2]} />
  <Ball p={[4.9,0,0]} r={1.12} color="#e8eef4" />
  <Box p={[-4.9,1.2,0]} s={[1.4,2.8,0.25]} color="#c0392b" line={2} />
  <Box p={[-0.4,-0.9,0]} s={[3.2,0.22,4.6]} color="#2a6a9a" line={2} />
  {[-3,-2,-1,0,1,2,3].map((x,i)=><Ball key={i} p={[x,0.45,1.12]} r={0.28} color="#16264d" />)}
  <Box p={[0,0.95,1.05]} s={[8.6,0.35,0.08]} color="#c0392b" line={0} />
 </group>);
/* Hero: big clock */
const Clock: React.FC<{p:V3;s?:number}> = ({p,s=1}) => (
 <group position={p} scale={[s,s,s]}>
  <Cyl p={[0,0,0]} rt={3.4} h={0.6} color="#16264d" line={2} rot={[Math.PI/2,0,0]} />
  <Cyl p={[0,0,0.35]} rt={3.0} h={0.2} color="#f2ead8" line={1} rot={[Math.PI/2,0,0]} />
  <Box p={[0,1.0,0.55]} s={[0.28,2.2,0.1]} color="#16264d" line={0} />
  <Box p={[0.9,0,0.55]} s={[1.9,0.28,0.1]} color="#c0392b" line={0} />
  <Ball p={[0,0,0.6]} r={0.32} color="#c9a227" />
 </group>);
/* Hero: UN-style council table + globe */
const Council: React.FC<{p:V3;s?:number}> = ({p,s=1}) => (
 <group position={p} scale={[s,s,s]}>
  <Ball p={[0,4.6,0]} r={2.5} color="#2a7ab8" />
  {[0,1,2,3].map(i=><Box key={i} p={[0,4.6,2.42]} s={[4.6-i*0.7,0.14,0.06]} color="#8ae8ff" line={0} />)}
  <Box p={[0,1.2,0.8]} s={[9.8,0.5,2.2]} color="#5a3a22" line={2} />
  {[-4,-2,0,2,4].map((x,i)=>(<group key={i}><Box p={[x,0.55,0.8]} s={[0.5,1.1,1.6]} color="#3a2a1a" line={1} />
   <Box p={[x,1.85,1.55]} s={[1.3,0.75,0.1]} color={["#c0392b","#2a6a9a","#c9a227","#2a8a5a","#7a4a8c"][i]} line={1} /></group>))}
 </group>);
/* Hero: drone silhouette (claimed threat, generic) */
const Drone: React.FC<{p:V3;s?:number;t:number}> = ({p,s=1,t}) => (
 <group position={p} scale={[s,s,s]} rotation={[0,Math.sin(t*0.8)*0.15,0]}>
  <Box p={[0,0,0]} s={[3.4,0.7,1.6]} color="#2a3444" line={2} />
  <Ball p={[0,-0.55,0.5]} r={0.45} color="#8ae8ff" />
  {[-2.6,2.6].map((x,i)=>(<group key={i}><Box p={[x,0.25,0]} s={[2.2,0.18,0.5]} color="#3a4a5a" line={1} />
   <Cyl p={[x*1.35,0.65,0]} rt={1.05} h={0.12} color="#8a97ad" line={1} /></group>))}
  <Glow p={[0,0,0.9]} r={1.6} color="#ff5a4a" o={0.35} />
 </group>);

const K1: Key[] = [{t:0,pos:[2.0,5.0,14.8],look:[0,5.4,-6],fov:60},{t:4.01,pos:[-1.2,4.7,12.8],look:[0,5.4,-6],fov:57}];
const S1 = ({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K1} impacts={[[0.08,0.07],[1.6,0.07]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} />
 <Embassy p={[0,0.4,-6.6]} s={1.02} label="HAVANA" />
 <Glow p={[0,4.2,-7]} r={5.2} color="#ffb84a" o={0.22} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#160d10" frame="#c0392b" lines={[{t:"CUBA CUTS TIES",s:118,c:"#f5f7fa"},{t:"11 YEARS OVER · DIPLOMATS OUT",s:66,c:"#ffd36a"}]} />
</>);
const K2: Key[] = [{t:4.01,pos:[-2.2,5.2,14.8],look:[0,5.4,-6],fov:60},{t:9.76,pos:[0.6,4.8,12.6],look:[0,5.4,-6],fov:57}];
const S2 = ({t,f}:Ctx)=>{ const bK=seg(t,8.4,8.85,Easing.out(Easing.back(1.6))); const bob=Math.sin(t*1.4)*0.15; return (<>
 <Cam t={t} keys={K2} impacts={[[4.4,0.06],[6.4,0.07],[8.6,0.06]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} wall="#0c1c30" />
 <Plane p={[0,4.9+bob,-6.4]} s={1.05} rotY={-0.12} />
 <Person p={[-4.6,0,-3.6]} h={4.8} look={official} f={f} pose={{mood:"deadpan",arms:"point",armK:0.8,armR:[1,0.25],lookX:0.4}} />
 <Person p={[4.6,0,-3.6]} h={4.8} look={mourner} f={f} pose={{mood:"worry",arms:"head",lookX:-0.4,nerv:0.35}} />
 <Glow p={[0,4.6,-6.8]} r={5} color="#8ae8ff" o={0.2} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#0c1c30" frame="#8ae8ff" lines={[{t:"DEPORTATION FLIGHTS",s:92,c:"#f5f7fa"},{t:"SUSPENDED BY HAVANA",s:84,c:"#ffd36a"}]} />
 {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.4,1.15]} text="NO DEADLINE ANNOUNCED" bg="#160d10" fg="#f5f7fa" size={128} frame="#c0392b" /></group>:null}
</>);};
const K3: Key[] = [{t:9.76,pos:[2.2,5.2,14.8],look:[0,5.4,-6],fov:60},{t:14.26,pos:[-0.8,4.8,12.4],look:[0,5.4,-6],fov:56}];
const S3 = ({t,f}:Ctx)=>{ const bK=seg(t,13.2,13.65,Easing.out(Easing.back(1.6))); return (<>
 <Cam t={t} keys={K3} impacts={[[10.1,0.06],[11.4,0.07],[13.4,0.06]]} /><Lights warm="#dfe9ff" /><Backdrop t={t} />
 <Clock p={[0,4.9,-6.6]} s={1.15} />
 <Person p={[-4.6,0,-3.6]} h={4.8} look={official} f={f} pose={{mood:"deadpan",arms:"point",armK:0.8,armR:[1,0.25],lookX:0.4}} />
 <Person p={[4.6,0,-3.6]} h={4.8} look={mourner2} f={f} pose={{mood:"worry",arms:"point",armK:0.8,armR:[-1,0.25],lookX:-0.4}} />
 <Glow p={[0,4.8,-7]} r={5.2} color="#ffd36a" o={0.22} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#120f08" frame="#ffd36a" lines={[{t:"FOX REPORTED: 72-96 HOURS",s:80,c:"#f5f7fa"},{t:"UNCONFIRMED DEADLINE",s:84,c:"#ffd36a"}]} />
 {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.6,1.15]} text="UN EMERGENCY SESSION" bg="#0c1c30" fg="#8ae8ff" size={128} frame="#8ae8ff" /></group>:null}
</>);};
const K4: Key[] = [{t:14.26,pos:[-2.0,5.2,14.8],look:[0,5.4,-6],fov:60},{t:19.26,pos:[0.8,4.8,12.6],look:[0,5.4,-6],fov:57}];
const S4 = ({t,f}:Ctx)=>{ const bK=seg(t,17.8,18.25,Easing.out(Easing.back(1.6))); return (<>
 <Cam t={t} keys={K4} impacts={[[14.6,0.07],[16.1,0.07],[18.0,0.06]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} wall="#0e2038" />
 <Council p={[0,0.4,-6.6]} s={1.05} />
 <Glow p={[0,4.6,-7]} r={5.2} color="#8ae8ff" o={0.24} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#0c1c30" frame="#8ae8ff" lines={[{t:"GUTERRES: VIOLATION OF",s:88,c:"#f5f7fa"},{t:"INTERNATIONAL LAW",s:96,c:"#ffd36a"}]} />
 {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.8,1.15]} text="RUSSIA + CHINA BACK CUBA" bg="#120f08" fg="#ffd36a" size={124} frame="#ffd36a" /></group>:null}
</>);};
const K5: Key[] = [{t:19.26,pos:[2.0,5.2,14.8],look:[0,5.5,-6],fov:60},{t:24.22,pos:[-0.8,4.8,12.4],look:[0,5.5,-6],fov:56}];
const S5 = ({t,f}:Ctx)=>{ const bK=seg(t,22.4,22.85,Easing.out(Easing.back(1.6))); const bob=Math.sin(t*2)*0.18; return (<>
 <Cam t={t} keys={K5} impacts={[[19.6,0.06],[21.4,0.07],[22.7,0.07]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} />
 <Drone p={[0,5.2+bob,-6.4]} s={1.25} t={t} />
 <Person p={[-4.6,0,-3.6]} h={4.8} look={official} f={f} pose={{mood:"deadpan",arms:"point",armK:0.8,armR:[1,0.25],lookX:0.4}} />
 <Person p={[4.6,0,-3.6]} h={4.8} look={mourner} f={f} pose={{mood:"worry",arms:"head",lookX:-0.4,nerv:0.4}} />
 <Glow p={[0,5,-6.8]} r={5.2} color="#ff8a6a" o={0.22} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#160d10" frame="#ff8a6a" lines={[{t:"BRITAIN: CANNOT SUPPORT",s:86,c:"#f5f7fa"},{t:"US: DRONE THREAT CLAIM",s:88,c:"#ffd36a"}]} />
 {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.4,1.15]} text="90 MILES FROM FLORIDA" bg="#120f08" fg="#ffd36a" size={128} frame="#ffd36a" /></group>:null}
</>);};
const K6: Key[] = [{t:24.22,pos:[-2.0,5.2,14.8],look:[0,5.4,-6],fov:60},{t:27.83,pos:[0.8,4.8,12.6],look:[0,5.4,-6],fov:57}];
const S6 = ({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K6} impacts={[[24.5,0.07],[26.8,0.07]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} wall="#141021" />
 <Embassy p={[0,0.4,-7.4]} s={0.95} label="MAR-A-LAGO WARNING" />
 <Person p={[-4.6,0,-3.6]} h={4.9} look={official} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[1,0.3],lookX:0.4}} />
 <Glow p={[0,4.4,-7]} r={5.2} color="#ffd36a" o={0.24} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#120f08" frame="#ffd36a" lines={[{t:"TRUMP: WE'RE NOT FINISHED",s:82,c:"#f5f7fa"},{t:"IF NO RIGHT ANSWERS",s:88,c:"#ffd36a"}]} />
</>);
const K7: Key[] = [{t:27.83,pos:[0,5.2,14.8],look:[0,5.4,-6],fov:60},{t:31.33,pos:[0,4.8,12.4],look:[0,5.4,-6],fov:56}];
const S7 = ({t,f}:Ctx)=>{ const brandK=seg(t,30.5,30.9,Easing.out(Easing.back(1.6))); return (<>
 <Cam t={t} keys={K7} impacts={[[28.1,0.06],[29.7,0.07]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} wall="#0d1424" />
 <Embassy p={[0,0.4,-8.2]} s={0.88} label="HAVANA" />
 <Person p={[-4.4,0,-3.6]} h={4.9} look={mourner2} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[1,0.3],lookX:0.4}} />
 <Person p={[4.6,0,-3.6]} h={4.8} look={mourner} f={f} pose={{mood:"worry",arms:"head",lookX:-0.4,nerv:0.35}} />
 <Glow p={[0,3.8,-6]} r={5.2} color="#ffb84a" o={0.26} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#160d10" frame="#c0392b" lines={[{t:"CASTRO'S DAUGHTER ALINA:",s:80,c:"#f5f7fa"},{t:"REALIZE YOU HAVE LOST",s:92,c:"#ffd36a"}]} />
 {brandK>0.02?<group position={[0,8.6,-6.4]} scale={[brandK,brandK,1]}><Sign p={[0,0,0]} s={[8.6,0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={120} frame="#7a4a8c" /></group>:null}
</>);};
const CUTS=[0,4.01,9.76,14.26,19.26,24.22,27.83,31.33];
export const FbV194: React.FC = () => {
 const f=useCurrentFrame(), t=f/FPS;
 return (<AbsoluteFill style={{background:"#000"}}>
  <Audio src={staticFile("mix.wav")} />
  <Scene first start={CUTS[0]} end={CUTS[1]} bg="#160d10">{(c)=><S1 {...c}/>}</Scene>
  <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c1c30" trans="ghost">{(c)=><S2 {...c}/>}</Scene>
  <Scene start={CUTS[2]} end={CUTS[3]} bg="#10233f" trans="zoom">{(c)=><S3 {...c}/>}</Scene>
  <Scene start={CUTS[3]} end={CUTS[4]} bg="#0e2038" trans="ghost">{(c)=><S4 {...c}/>}</Scene>
  <Scene start={CUTS[4]} end={CUTS[5]} bg="#10233f" trans="zoom">{(c)=><S5 {...c}/>}</Scene>
  <Scene start={CUTS[5]} end={CUTS[6]} bg="#141021" trans="ghost">{(c)=><S6 {...c}/>}</Scene>
  <Scene start={CUTS[6]} end={CUTS[7]} bg="#0d1424" trans="ghost">{(c)=><S7 {...c}/>}</Scene>
  <Grade t={t} shaft={false} tint="rgba(120,140,200,.05)" />
  <Captions />
 </AbsoluteFill>);
};
