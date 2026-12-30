// FB #200 - 8 Goals to 1,000: Ronaldo (31 Dec 2026 slot FB 18:00)
// Generic stand-ins, no real faces/logos. Tally reported/official, no retirement date.
// 720x1280 30fps, 819 frames, 27.3s.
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
const redKit: Look = { skin: "#8a5a3a", body: "#c0392b", outfit: "shirt", shirt: "#c0392b", hair: "short", hairColor: "#14141c", shoe: "#14141c" };
const skyKit: Look = { skin: "#6e4525", body: "#7ec8e8", outfit: "shirt", shirt: "#7ec8e8", hair: "short", hairColor: "#14141c", shoe: "#f5f7fa" };
const suit: Look = { skin: "#8a5a3a", body: "#16264d", outfit: "shirt", shirt: "#16264d", hair: "short", hairColor: "#14141c", shoe: "#14141c" };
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

const young1: Look = { skin: "#6e4525", body: "#f2f2f2", outfit: "shirt", shirt: "#f2f2f2", hair: "short", hairColor: "#14141c", shoe: "#c9a227" };
const young2: Look = { skin: "#c98a5a", body: "#7a1f3d", outfit: "shirt", shirt: "#7a1f3d", hair: "short", hairColor: "#2a1a10", shoe: "#f5f7fa" };
const young3: Look = { skin: "#e8b88a", body: "#e8c832", outfit: "shirt", shirt: "#e8c832", hair: "short", hairColor: "#3a2a18", shoe: "#14141c" };
const young4: Look = { skin: "#8a5a3a", body: "#2a6a4a", outfit: "shirt", shirt: "#2a6a4a", hair: "short", hairColor: "#14141c", shoe: "#f5f7fa" };

const Stadium: React.FC<{t:number; wall?:string}> = ({t, wall="#0d2a4a"}) => (<>
  <Floor kind="tile" a="#1e7a3a" b="#17632e" unit={2.0} w={60} d={52} />
  <Box p={[0,0.06,-4.2]} s={[26,0.1,0.35]} color="#f5f7fa" line={0} />
  <Cyl p={[0,0.08,-6.4]} rt={3.4} h={0.08} color="#f5f7fa" line={0} />
  <Cyl p={[0,0.12,-6.4]} rt={3.05} h={0.08} color="#1e7a3a" line={0} />
  {[-11,11].map((x,i)=>(<group key={i}>
    <Box p={[x,4.6,-11.5]} s={[6.5,9.2,1.4]} color="#16365e" line={2} />
    {[1.6,3.1,4.6,6.1,7.6].map((y,j)=><Box key={j} p={[x,y,-10.72]} s={[5.7,0.95,0.1]} color={["#c0392b","#e8c832","#2a6a9a","#f2f2f2","#7a4a8c"][(j+i)%5]} line={0} />)}
  </group>))}
  <Box p={[0,12.4,-14.6]} s={[36,4.6,0.4]} color={wall} line={0} />
  {[-8.5,8.5].map((x,i)=><group key={i}>
    <Box p={[x,11.4,-9.5]} s={[0.35,5.5,0.35]} color="#8a97ad" line={1} />
    <Box p={[x,14.4,-9.5]} s={[3.4,1.5,0.4]} color="#24344d" line={2} />
    {[-1.1,0,1.1].map((dx,j)=><Ball key={j} p={[x+dx,14.4,-9.22]} r={0.42} color="#fff6d8" />)}
    <SpotCone p={[x,13.6,-8.6]} h={12} r={4.6} color="#fff2c8" o={0.1} />
    <Glow p={[x,14.4,-9.1]} r={1.7} color="#fff2c8" o={0.45} />
  </group>)}
</>);

/* Hero: giant detailed match ball */
const GiantBall: React.FC<{p:V3;s?:number;t:number}> = ({p,s=1,t}) => (
 <group position={p} scale={[s,s,s]} rotation={[0,Math.sin(t*0.7)*0.35,Math.sin(t*0.5)*0.06]}>
  <Ball p={[0,0,0]} r={2.55} color="#f5f7fa" />
  <Ball p={[0,0.35,2.28]} r={0.95} color="#14141c" />
  {[-1.75,1.75].map((x,i)=><Ball key={i} p={[x,1.15,1.72]} r={0.72} color="#c0392b" />)}
  {[-1.55,1.55].map((x,i)=><Ball key={i} p={[x,-1.45,1.78]} r={0.66} color="#16264d" />)}
  <Ball p={[0,-2.15,1.25]} r={0.6} color="#c9a227" />
  <Glow p={[0,0.3,2.6]} r={3.1} color="#ffd36a" o={0.22} />
 </group>);
/* Hero: golden trophy */
const Trophy: React.FC<{p:V3;s?:number;t:number}> = ({p,s=1,t}) => (
 <group position={p} scale={[s,s,s]} rotation={[0,Math.sin(t*0.6)*0.3,0]}>
  <Cyl p={[0,1.9,0]} rt={1.85} h={3.1} color="#e8c832" line={2} />
  <Cyl p={[0,3.62,0]} rt={2.05} h={0.45} color="#c9a227" line={2} />
  {[-2.15,2.15].map((x,i)=><Cyl key={i} p={[x,2.5,0]} rt={0.72} h={0.34} color="#c9a227" line={2} rot={[0,0,Math.PI/2]} />)}
  <Cyl p={[0,-0.15,0]} rt={0.55} h={1.3} color="#c9a227" line={2} />
  <Box p={[0,-1.05,0]} s={[3.6,0.75,1.7]} color="#24344d" line={2} />
  <Ball p={[0,2.15,1.78]} r={0.78} color="#f5f7fa" />
  <Glow p={[0,2.2,1.6]} r={3.0} color="#ffd36a" o={0.3} />
 </group>);
/* Hero: goal posts + net */
const Goal: React.FC<{p:V3;s?:number}> = ({p,s=1}) => (
 <group position={p} scale={[s,s,s]}>
  {[-4.6,4.6].map((x,i)=><Cyl key={i} p={[x,2.7,0]} rt={0.22} h={5.4} color="#f5f7fa" line={2} />)}
  <Cyl p={[0,5.4,0]} rt={0.22} h={9.6} color="#f5f7fa" line={2} rot={[0,0,Math.PI/2]} />
  {[-3.45,-2.3,-1.15,0,1.15,2.3,3.45].map((x,i)=><Box key={i} p={[x,2.7,-0.55]} s={[0.07,5.3,0.07]} color="#c9d2e4" line={0} />)}
  {[1.1,2.2,3.3,4.4].map((y,i)=><Box key={i} p={[0,y,-0.55]} s={[9.1,0.07,0.07]} color="#c9d2e4" line={0} />)}
 </group>);
/* Hero: generic jersey on stand (no logo) */
const Jersey: React.FC<{p:V3;s?:number;color:string;trim:string}> = ({p,s=1,color,trim}) => (
 <group position={p} scale={[s,s,s]}>
  <Box p={[0,2.6,0]} s={[3.3,4.6,0.55]} color={color} line={2} />
  {[-2.15,2.15].map((x,i)=><Box key={i} p={[x,4.15,0]} s={[1.5,1.9,0.5]} color={color} line={2} />)}
  <Box p={[0,4.72,0.32]} s={[1.7,0.5,0.1]} color={trim} line={0} />
  <Box p={[0,2.6,0.32]} s={[0.55,4.3,0.1]} color={trim} line={0} />
  <Cyl p={[0,0.15,0]} rt={0.16} h={1.1} color="#8a97ad" line={1} />
  <Box p={[0,-0.45,0]} s={[2.6,0.35,1.2]} color="#24344d" line={2} />
 </group>);

const K1: Key[] = [{t:0,pos:[2.2,5.2,15.2],look:[0,5.6,-6],fov:60},{t:3.67,pos:[-1.4,4.8,12.6],look:[0,5.6,-6],fov:56}];
const S1 = ({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K1} impacts={[[0.08,0.07],[1.55,0.07]]} /><Lights warm="#fff2c8" /><Stadium t={t} />
 <Goal p={[0,0.1,-8.8]} s={1.12} />
 <GiantBall p={[0,3.15,-5.9]} s={1.02} t={t} />
 <Person p={[-4.1,0,-3.4]} h={4.9} look={redKit} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[1,0.35],lookX:0.4}} />
 <Person p={[4.1,0,-3.4]} h={4.9} look={skyKit} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[-1,0.35],lookX:-0.4}} />
 <Board p={[0,13.1,-10.8]} w={14.2} bg="#160d10" frame="#c0392b" lines={[{t:"8 GOALS TO 1,000",s:118,c:"#ffd36a"},{t:"RONALDO + MESSI RETIRE SOON?",s:66,c:"#f5f7fa"}]} />
</>);
const K2: Key[] = [{t:3.67,pos:[-2.4,5.4,15.0],look:[0,5.6,-6],fov:60},{t:9.61,pos:[0.8,4.9,12.4],look:[0,5.6,-6],fov:56}];
const S2 = ({t,f}:Ctx)=>{ const bK=seg(t,7.9,8.35,Easing.out(Easing.back(1.6))); return (<>
 <Cam t={t} keys={K2} impacts={[[4.0,0.06],[6.8,0.07],[8.1,0.06]]} /><Lights warm="#fff2c8" /><Stadium t={t} wall="#2a1a3d" />
 <Trophy p={[0,2.35,-6.6]} s={1.18} t={t} />
 <Person p={[-4.1,0,-3.4]} h={4.9} look={suit} f={f} pose={{mood:"deadpan",arms:"point",armK:0.85,armR:[1,0.3],lookX:0.4}} />
 <Person p={[4.1,0,-3.4]} h={4.9} look={redKit} f={f} pose={{mood:"deadpan",arms:"point",armK:0.85,armR:[-1,0.3],lookX:-0.4}} />
 <Board p={[0,13.1,-10.8]} w={14.2} bg="#12081f" frame="#c9a227" lines={[{t:"992 CAREER GOALS",s:104,c:"#f5f7fa"},{t:"REPORTED · DUBAI, DEC 28",s:68,c:"#ffd36a"}]} />
 {bK>0.02?<group position={[0,9.75,-7.0]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[11.8,1.15]} text="EIGHT SHORT OF HISTORY" bg="#160d10" fg="#ffd36a" size={118} frame="#c0392b" /></group>:null}
</>);};
const K3: Key[] = [{t:9.61,pos:[2.4,5.4,15.0],look:[0,5.6,-6],fov:60},{t:13.82,pos:[-0.8,4.9,12.4],look:[0,5.6,-6],fov:56}];
const S3 = ({t,f}:Ctx)=>{ const bK=seg(t,12.3,12.75,Easing.out(Easing.back(1.6))); return (<>
 <Cam t={t} keys={K3} impacts={[[9.9,0.06],[11.7,0.07],[12.5,0.06]]} /><Lights warm="#fff2c8" /><Stadium t={t} wall="#0e2a22" />
 <Goal p={[0,0.1,-8.6]} s={1.05} />
 <GiantBall p={[-1.7,2.9,-5.7]} s={0.82} t={t} />
 <Trophy p={[3.3,1.75,-6.3]} s={0.82} t={t} />
 <Person p={[-4.3,0,-3.3]} h={4.8} look={redKit} f={f} pose={{mood:"worry",arms:"head",lookX:0.4,nerv:0.3}} />
 <Board p={[0,13.1,-10.8]} w={14.2} bg="#0d2018" frame="#2a8a5a" lines={[{t:"STOP AT 1,000?",s:110,c:"#f5f7fa"},{t:"WIFE SAYS YES · HE HAS NOT DECIDED",s:60,c:"#ffd36a"}]} />
 {bK>0.02?<group position={[0,9.75,-7.0]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[11.8,1.15]} text="NO RETIREMENT DATE GIVEN" bg="#160d10" fg="#f5f7fa" size={112} frame="#c0392b" /></group>:null}
</>);};
const K4: Key[] = [{t:13.82,pos:[-2.4,5.4,15.2],look:[0,5.6,-6],fov:60},{t:18.11,pos:[0.8,4.9,12.6],look:[0,5.6,-6],fov:56}];
const S4 = ({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K4} impacts={[[14.2,0.06],[15.7,0.06],[17.5,0.07]]} /><Lights warm="#fff2c8" /><Stadium t={t} wall="#1a1030" />
 {[-4.95,-1.65,1.65,4.95].map((x,i)=><Box key={i} p={[x,0.55,-5.6]} s={[2.7,1.1,2.2]} color="#24344d" line={2} />)}
 <Person p={[-4.95,1.1,-5.6]} h={4.7} look={young1} f={f} pose={{mood:"deadpan",arms:"point",armK:0.8,armR:[0.4,0.6],lookX:0.2}} />
 <Person p={[-1.65,1.1,-5.6]} h={4.7} look={young2} f={f} pose={{mood:"deadpan",arms:"point",armK:0.8,armR:[-0.4,0.6],lookX:-0.2}} />
 <Person p={[1.65,1.1,-5.6]} h={4.7} look={young3} f={f} pose={{mood:"deadpan",arms:"point",armK:0.8,armR:[0.4,0.6],lookX:0.2}} />
 <Person p={[4.95,1.1,-5.6]} h={4.7} look={young4} f={f} pose={{mood:"deadpan",arms:"point",armK:0.8,armR:[-0.4,0.6],lookX:-0.2}} />
 <GiantBall p={[0,8.35,-7.4]} s={0.62} t={t} />
 <Board p={[0,13.1,-10.8]} w={14.2} bg="#12081f" frame="#7a4a8c" lines={[{t:"THE FUTURE, HE SAYS",s:96,c:"#f5f7fa"},{t:"MBAPPE · YAMAL · GULER · FELIX",s:68,c:"#ffd36a"}]} />
</>);
const K5: Key[] = [{t:18.11,pos:[2.2,5.4,15.0],look:[0,5.6,-6],fov:60},{t:20.47,pos:[-0.6,4.9,12.6],look:[0,5.6,-6],fov:56}];
const S5 = ({t,f}:Ctx)=>(<>
 <Cam t={t} keys={K5} impacts={[[18.4,0.07],[19.8,0.06]]} /><Lights warm="#dfe9ff" /><Stadium t={t} wall="#10233f" />
 <Jersey p={[-3.1,0.7,-6.2]} s={1.12} color="#c0392b" trim="#2a6a4a" />
 <Jersey p={[3.1,0.7,-6.2]} s={1.12} color="#7ec8e8" trim="#f5f7fa" />
 <GiantBall p={[0,2.5,-5.4]} s={0.66} t={t} />
 <Board p={[0,13.1,-10.8]} w={14.2} bg="#0c1c30" frame="#8ae8ff" lines={[{t:"BOTH RETIRED INTERNATIONALLY",s:78,c:"#f5f7fa"},{t:"IN 2026 · ERA ENDING",s:84,c:"#ffd36a"}]} />
</>);
const K6: Key[] = [{t:20.47,pos:[-2.2,5.4,15.0],look:[0,5.6,-6],fov:60},{t:27.3,pos:[0,4.8,12.4],look:[0,5.6,-6],fov:56}];
const S6 = ({t,f}:Ctx)=>{ const bK=seg(t,24.6,25.05,Easing.out(Easing.back(1.6))); const brandK=seg(t,26.3,26.7,Easing.out(Easing.back(1.6))); return (<>
 <Cam t={t} keys={K6} impacts={[[20.8,0.06],[22.6,0.07],[24.8,0.06]]} /><Lights warm="#fff2c8" /><Stadium t={t} wall="#160d10" />
 <Jersey p={[-3.4,0.7,-6.4]} s={1.05} color="#c0392b" trim="#2a6a4a" />
 <Jersey p={[3.4,0.7,-6.4]} s={1.05} color="#e88ab8" trim="#14141c" />
 <Trophy p={[0,1.9,-6.0]} s={0.95} t={t} />
 <Person p={[-4.4,0,-3.3]} h={4.8} look={redKit} f={f} pose={{mood:"deadpan",arms:"point",armK:0.85,armR:[1,0.3],lookX:0.4}} />
 <Person p={[4.4,0,-3.3]} h={4.8} look={skyKit} f={f} pose={{mood:"deadpan",arms:"point",armK:0.85,armR:[-1,0.3],lookX:-0.4}} />
 <Board p={[0,13.1,-10.8]} w={14.2} bg="#160d10" frame="#c0392b" lines={[{t:"146 GOALS · 234 CAPS",s:100,c:"#f5f7fa"},{t:"PORTUGAL RECORDS, RONALDO",s:70,c:"#ffd36a"}]} />
 {bK>0.02?<group position={[0,9.75,-7.0]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.4,1.15]} text="MESSI: MIAMI THROUGH 2028" bg="#2a0d1c" fg="#ffd8ec" size={112} frame="#e88ab8" /></group>:null}
 {brandK>0.02?<group position={[0,8.35,-6.2]} scale={[brandK,brandK,1]}><Sign p={[0,0,0]} s={[8.6,0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={120} frame="#7a4a8c" /></group>:null}
</>);};
const CUTS=[0,3.67,9.61,13.82,18.11,20.47,27.3];
export const FbV200: React.FC = () => {
 const f=useCurrentFrame(), t=f/FPS;
 return (<AbsoluteFill style={{background:"#000"}}>
  <Audio src={staticFile("mix.wav")} />
  <Scene first start={CUTS[0]} end={CUTS[1]} bg="#160d10">{(c)=><S1 {...c}/>}</Scene>
  <Scene start={CUTS[1]} end={CUTS[2]} bg="#12081f" trans="ghost">{(c)=><S2 {...c}/>}</Scene>
  <Scene start={CUTS[2]} end={CUTS[3]} bg="#0d2018" trans="zoom">{(c)=><S3 {...c}/>}</Scene>
  <Scene start={CUTS[3]} end={CUTS[4]} bg="#1a1030" trans="ghost">{(c)=><S4 {...c}/>}</Scene>
  <Scene start={CUTS[4]} end={CUTS[5]} bg="#0c1c30" trans="zoom">{(c)=><S5 {...c}/>}</Scene>
  <Scene start={CUTS[5]} end={CUTS[6]} bg="#160d10" trans="ghost">{(c)=><S6 {...c}/>}</Scene>
  <Grade t={t} shaft={false} tint="rgba(120,140,200,.05)" />
  <Captions />
 </AbsoluteFill>);
};
