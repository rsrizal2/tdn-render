// FB #198 - 405 Missiles and Drones Before Ceasefire (31 Dec 2026 slot FB 06:00)
// Kyiv figures preliminary; sober war framing, no gore, no POW lead. Generic heroes.
// 720x1280 30fps, 882 frames, 29.4s.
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

/* Hero: missile + drones over night city */
const Missile: React.FC<{p:V3;s?:number;rotZ?:number}> = ({p,s=1,rotZ=-0.5}) => (
 <group position={p} scale={[s,s,s]} rotation={[0,0,rotZ]}>
  <Cyl p={[0,0,0]} rt={0.85} h={7.5} color="#d8dee8" line={2} rot={[0,0,Math.PI/2]} />
  <Ball p={[3.9,0,0]} r={0.82} color="#c0392b" />
  <Box p={[-3.6,0.9,0]} s={[1.6,1.8,0.22]} color="#8a97ad" line={2} />
  <Box p={[-3.6,-0.9,0]} s={[1.6,1.8,0.22]} color="#8a97ad" line={2} />
  <Box p={[0.6,0,0.82]} s={[4.6,0.42,0.08]} color="#2a6a9a" line={0} />
  <Glow p={[-4.6,0,0]} r={1.5} color="#ffb84a" o={0.55} />
 </group>);
const Drone2: React.FC<{p:V3;s?:number;t:number}> = ({p,s=1,t}) => (
 <group position={p} scale={[s,s,s]} rotation={[0,Math.sin(t*0.9)*0.18,Math.sin(t*1.3)*0.06]}>
  <Box p={[0,0,0]} s={[3.2,0.65,1.5]} color="#2a3444" line={2} />
  <Ball p={[0,-0.5,0.45]} r={0.42} color="#8ae8ff" />
  {[-2.4,2.4].map((x,i)=>(<group key={i}><Box p={[x,0.22,0]} s={[2.0,0.16,0.45]} color="#3a4a5a" line={1} />
   <Cyl p={[x*1.32,0.6,0]} rt={0.95} h={0.12} color="#8a97ad" line={1} /></group>))}
  <Glow p={[0,0,0.85]} r={1.3} color="#ff5a4a" o={0.35} />
 </group>);
const CityBlock: React.FC<{p:V3;s?:number;lit?:number}> = ({p,s=1,lit=0.25}) => (
 <group position={p} scale={[s,s,s]}>
  <Box p={[0,3.6,0]} s={[9.8,7.2,1.7]} color="#33415c" line={2} />
  <Box p={[0,7.55,0]} s={[10.5,0.7,2.1]} color="#1c2739" line={2} />
  {[-3.6,-1.8,0,1.8,3.6].map((x,i)=>[1.6,3.2,4.8,6.2].map((y,j)=>(
   <Box key={`${i}-${j}`} p={[x,y,0.9]} s={[1.15,1.05,0.1]} color={((i*4+j)%10)/10<lit?"#ffd36a":"#101a2c"} line={1} />)))}
  <Box p={[0,0.85,0.95]} s={[1.7,1.7,0.15]} color="#16264d" line={2} />
 </group>);
const Pylon: React.FC<{p:V3;s?:number}> = ({p,s=1}) => (
 <group position={p} scale={[s,s,s]}>
  {[-1.6,1.6].map((x,i)=><Box key={i} p={[x,4.2,0]} s={[0.42,8.4,0.42]} color="#5a6a7a" line={1} />)}
  {[1.6,3.4,5.2,7.0].map((y,i)=><Box key={i} p={[0,y,0]} s={[3.6,0.34,0.34]} color="#7a8a9a" line={1} />)}
  <Box p={[0,8.55,0]} s={[7.6,0.4,0.4]} color="#5a6a7a" line={2} />
  {[-3.3,-1.1,1.1,3.3].map((x,i)=><Ball key={i} p={[x,8.15,0]} r={0.3} color="#c9a227" />)}
  <Glow p={[0,8.4,0.4]} r={1.8} color="#8ae8ff" o={0.3} />
 </group>);
const MineShaft: React.FC<{p:V3;s?:number;lift?:number}> = ({p,s=1,lift=0}) => (
 <group position={p} scale={[s,s,s]}>
  <Box p={[0,0.35,0]} s={[10.4,0.7,2.6]} color="#4a3a2a" line={2} />
  {[-3.4,3.4].map((x,i)=><Box key={i} p={[x,4.6,0]} s={[0.6,8.6,0.6]} color="#6a4a2a" line={2} />)}
  <Box p={[0,8.9,0]} s={[8.2,0.7,0.9]} color="#5a3a22" line={2} />
  <Cyl p={[0,9.6,0]} rt={1.15} h={0.55} color="#8a97ad" line={2} rot={[Math.PI/2,0,0]} />
  <Box p={[0,6.4+lift*1.6,0.3]} s={[3.4,3.6,1.6]} color="#24344d" line={2} />
  {[-1.05,0,1.05].map((x,i)=><Box key={i} p={[x,6.4+lift*1.6,1.15]} s={[0.16,3.4,0.08]} color="#c9d2e4" line={0} />)}
  <Glow p={[0,6.4+lift*1.6,1.2]} r={1.7} color="#ffd36a" o={0.4} />
 </group>);
const Clock2: React.FC<{p:V3;s?:number}> = ({p,s=1}) => (
 <group position={p} scale={[s,s,s]}>
  <Cyl p={[0,0,0]} rt={3.4} h={0.6} color="#16264d" line={2} rot={[Math.PI/2,0,0]} />
  <Cyl p={[0,0,0.35]} rt={3.0} h={0.2} color="#f2ead8" line={1} rot={[Math.PI/2,0,0]} />
  <Box p={[0.12,1.05,0.55]} s={[0.28,2.3,0.1]} color="#16264d" line={0} />
  <Box p={[0.75,-0.35,0.55]} s={[1.7,0.28,0.1]} color="#c0392b" line={0} />
  <Ball p={[0,0,0.6]} r={0.32} color="#c9a227" />
 </group>);


const K1: Key[] = [{t:0,pos:[2.0,5.0,14.8],look:[0,5.4,-6],fov:60},{t:4.66,pos:[-1.2,4.7,12.8],look:[0,5.4,-6],fov:57}];
const S1 = ({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K1} impacts={[[0.08,0.07],[1.7,0.07]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} />
 <CityBlock p={[0,0.2,-8.6]} s={0.95} lit={0.35} />
 <Missile p={[-0.6,6.4,-6.2]} s={1.05} />
 <Drone2 p={[3.4,8.6,-6.6]} s={0.8} t={t} /><Drone2 p={[-3.8,9.2,-7]} s={0.65} t={t+1} />
 <Glow p={[0,5.4,-7]} r={5.2} color="#ffb84a" o={0.2} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#160d10" frame="#c0392b" lines={[{t:"405 MISSILES + DRONES",s:104,c:"#f5f7fa"},{t:"HOURS BEFORE CEASEFIRE · KYIV",s:62,c:"#ffd36a"}]} />
</>);
const K2: Key[] = [{t:4.66,pos:[-2.2,5.2,14.8],look:[0,5.4,-6],fov:60},{t:11.6,pos:[0.6,4.8,12.6],look:[0,5.4,-6],fov:57}];
const S2 = ({t,f}:Ctx)=>{ const bK=seg(t,9.4,9.85,Easing.out(Easing.back(1.6))); return (<>
 <Cam t={t} keys={K2} impacts={[[5.0,0.06],[7.7,0.07],[9.6,0.06]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} wall="#0c1c30" />
 <Pylon p={[0,0.3,-7.2]} s={1.02} />
 <Drone2 p={[3.6,7.6,-6.4]} s={0.85} t={t} /><Missile p={[-3.2,8.8,-6.8]} s={0.7} />
 <Person p={[-3.9,0,-3.6]} h={4.8} look={official} f={f} pose={{mood:"worry",arms:"point",armK:0.8,armR:[1,0.25],lookX:0.4,nerv:0.3}} />
 <Person p={[3.9,0,-3.6]} h={4.8} look={mourner} f={f} pose={{mood:"worry",arms:"head",lookX:-0.4,nerv:0.35}} />
 <Glow p={[0,4.8,-7]} r={5} color="#8ae8ff" o={0.2} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#0c1c30" frame="#8ae8ff" lines={[{t:"55 MISSILES · 350 DRONES",s:88,c:"#f5f7fa"},{t:"KYIV FIGURES, PRELIMINARY",s:68,c:"#ffd36a"}]} />
 {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.6,1.15]} text="ENERGY · HEATING · WATER" bg="#160d10" fg="#f5f7fa" size={118} frame="#c0392b" /></group>:null}
</>);};
const K3: Key[] = [{t:11.6,pos:[2.2,5.2,14.8],look:[0,5.4,-6],fov:60},{t:14.63,pos:[-0.8,4.8,12.4],look:[0,5.4,-6],fov:56}];
const S3 = ({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K3} impacts={[[11.9,0.06],[13.3,0.07]]} /><Lights warm="#dfe9ff" /><Backdrop t={t} />
 <CityBlock p={[0,0.2,-7.6]} s={1.08} lit={0.08} />
 <Person p={[-3.9,0,-3.6]} h={4.8} look={mourner} f={f} pose={{mood:"worry",arms:"head",lookX:0.4,nerv:0.4}} />
 <Person p={[3.9,0,-3.6]} h={4.8} look={mourner2} f={f} pose={{mood:"worry",arms:"point",armK:0.8,armR:[-1,0.25],lookX:-0.4}} />
 <Glow p={[0,4.4,-7]} r={5.2} color="#ffd36a" o={0.14} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#120f08" frame="#ffd36a" lines={[{t:"420,000+ FAMILIES",s:108,c:"#f5f7fa"},{t:"LEFT WITHOUT POWER",s:80,c:"#ffd36a"}]} />
</>);
const K4: Key[] = [{t:14.63,pos:[-2.0,5.2,14.8],look:[0,5.4,-6],fov:60},{t:19.94,pos:[0.8,4.8,12.6],look:[0,5.4,-6],fov:57}];
const S4 = ({t,f}:Ctx)=>{ const lift=seg(t,18.0,19.6,Easing.out(Easing.cubic)); const bK=seg(t,18.2,18.65,Easing.out(Easing.back(1.6))); return (<>
 <Cam t={t} keys={K4} impacts={[[15.0,0.07],[16.7,0.07],[18.4,0.06]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} wall="#0e2038" />
 <MineShaft p={[0,0.2,-7.0]} s={1.0} lift={lift} />
 <Person p={[-3.9,0,-3.6]} h={4.8} look={official} f={f} pose={{mood:"deadpan",arms:"point",armK:0.8,armR:[1,0.25],lookX:0.4}} />
 <Person p={[3.9,0,-3.6]} h={4.8} look={mourner} f={f} pose={{mood:"worry",arms:"head",lookX:-0.4,nerv:0.3}} />
 <Glow p={[0,4.8,-7]} r={5.2} color="#ffd36a" o={0.22} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#0c1c30" frame="#8ae8ff" lines={[{t:"223 MINERS TRAPPED",s:96,c:"#f5f7fa"},{t:"KRYVYI RIH BLACKOUT",s:76,c:"#ffd36a"}]} />
 {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.4,1.15]} text="ALL BROUGHT TO SURFACE" bg="#0d2018" fg="#b8ffd8" size={118} frame="#2a8a5a" /></group>:null}
</>);};
const K5: Key[] = [{t:19.94,pos:[2.0,5.2,14.8],look:[0,5.5,-6],fov:60},{t:23.83,pos:[-0.8,4.8,12.4],look:[0,5.5,-6],fov:56}];
const S5 = ({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K5} impacts={[[20.3,0.06],[21.8,0.07]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} />
 <Clock2 p={[0,4.9,-6.6]} s={1.18} />
 <Person p={[-3.9,0,-3.6]} h={4.8} look={official} f={f} pose={{mood:"deadpan",arms:"point",armK:0.8,armR:[1,0.25],lookX:0.4}} />
 <Person p={[3.9,0,-3.6]} h={4.8} look={mourner2} f={f} pose={{mood:"worry",arms:"point",armK:0.8,armR:[-1,0.25],lookX:-0.4}} />
 <Glow p={[0,4.8,-7]} r={5.2} color="#8ae8ff" o={0.22} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#120f08" frame="#ffd36a" lines={[{t:"48-HOUR TRUCE DUE 23:01",s:88,c:"#f5f7fa"},{t:"KYIV TIME · DEC 30",s:80,c:"#ffd36a"}]} />
</>);
const K6: Key[] = [{t:23.83,pos:[-2.0,5.2,14.8],look:[0,5.4,-6],fov:60},{t:26.96,pos:[0.8,4.8,12.6],look:[0,5.4,-6],fov:57}];
const S6 = ({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K6} impacts={[[24.2,0.07],[25.7,0.07]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} wall="#141021" />
 <CityBlock p={[0,0.2,-8.4]} s={0.92} lit={0.3} />
 <Person p={[-3.4,0,-3.6]} h={5.0} look={official} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[1,0.3],lookX:0.4}} />
 <Person p={[3.4,0,-3.6]} h={5.0} look={mourner2} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[-1,0.3],lookX:-0.4}} />
 <Glow p={[0,4.4,-7]} r={5.2} color="#ffd36a" o={0.24} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#120f08" frame="#ffd36a" lines={[{t:"TRUMP: PUTIN WANTS",s:96,c:"#f5f7fa"},{t:"TO END THE WAR",s:96,c:"#ffd36a"}]} />
</>);
const K7: Key[] = [{t:26.96,pos:[0,5.2,14.8],look:[0,5.4,-6],fov:60},{t:29.4,pos:[0,4.8,12.4],look:[0,5.4,-6],fov:56}];
const S7 = ({t,f}:Ctx)=>{ const brandK=seg(t,28.5,28.9,Easing.out(Easing.back(1.6))); return (<>
 <Cam t={t} keys={K7} impacts={[[27.3,0.06],[28.6,0.07]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} wall="#0d1424" />
 <CityBlock p={[0,0.2,-8.0]} s={0.95} lit={0.12} />
 <Person p={[-3.9,0,-3.6]} h={4.9} look={mourner2} f={f} pose={{mood:"worry",arms:"point",armK:0.9,armR:[1,0.3],lookX:0.4,nerv:0.3}} />
 <Person p={[3.9,0,-3.6]} h={4.8} look={mourner} f={f} pose={{mood:"worry",arms:"head",lookX:-0.4,nerv:0.35}} />
 <Glow p={[0,3.8,-6]} r={5.2} color="#ffb84a" o={0.2} />
 <Board p={[0,12.9,-10.6]} w={13.8} bg="#160d10" frame="#c0392b" lines={[{t:"ZELENSKY: PUTIN WANTS",s:88,c:"#f5f7fa"},{t:"NO RELIEF AT ALL",s:96,c:"#ffd36a"}]} />
 {brandK>0.02?<group position={[0,8.6,-6.4]} scale={[brandK,brandK,1]}><Sign p={[0,0,0]} s={[8.6,0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={120} frame="#7a4a8c" /></group>:null}
</>);};
const CUTS=[0,4.66,11.6,14.63,19.94,23.83,26.96,29.4];
export const FbV198: React.FC = () => {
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
