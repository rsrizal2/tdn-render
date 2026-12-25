// FB #179 — 66 Goals in One Boxing Day (26 Dec 1963 record; today 7 PL games)
// Sources The Times 25 Dec 2026, ESPN, Squawka, NBC Sports 23 Dec 2026.
// Generic stand-in players, no logos/likenesses. 720x1280 30fps, 931 frames.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane, BrickWall } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Building } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const white: Look = { skin: "#d9a06a", body: "#f5f7fa", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#3a3a44", shoe: "#0c0c12" };

const red: Look = { skin: "#8a5a3a", body: "#c8102e", outfit: "shirt", shirt: "#c8102e", hair: "short", hairColor: "#14141c", shoe: "#0c0c12" };
const blue: Look = { skin: "#f2c894", body: "#1d5a8a", outfit: "shirt", shirt: "#1d5a8a", hair: "short", hairColor: "#6a4a2a", shoe: "#0c0c12" };
const claret: Look = { skin: "#c98f5f", body: "#6a1a2e", outfit: "shirt", shirt: "#6a1a2e", hair: "short", hairColor: "#14141c", shoe: "#0c0c12" };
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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.32) contrast(1.07) brightness(1.02)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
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
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);

const Stadium: React.FC<{t:number;wall?:string}> = ({t,wall="#0e2a1a"}) => (<>
  <Stars p={[0,11,-11.5]} s={[28,10]} t={t}/>
  <Floor kind="tile" a="#1a7a38" b="#14662e" unit={2.6} w={60} d={52}/>
  <Box p={[0,0.06,-5]} s={[16,0.12,0.28]} color="#f5f7fa" line={0}/>
  <Box p={[0,6.4,-11]} s={[30,12.8,0.4]} color={wall} line={0}/>
  {[3.2,5.4,7.6,9.8].map((y,i)=><Box key={i} p={[0,y,-10.65]} s={[26,1.5,0.18]} color={i%2?"#24344d":"#2a3a5a"} line={1}/>)}
  {[-11,-7.5,-4,0,4,7.5,11].map((x,i)=><Box key={i} p={[x,4.3+(i%3)*2.2,-10.4]} s={[0.9,0.9,0.14]} color={["#ffd36a","#ff5a4a","#8ae8ff","#f5f7fa"][i%4]} line={0}/>)}
  {[-9,9].map((x,i)=><group key={i}><Cyl p={[x,7.5,-9.5]} rt={0.16} rb={0.16} h={9} color="#8a94a8" line={1}/><Box p={[x,12.2,-9.5]} s={[2.6,1.1,0.3]} color="#f5f7fa" line={2}/><Glow p={[x,12.2,-9]} r={2.6} color="#ffe9c4" o={0.5}/></group>)}
</>);
const Ball: React.FC<{p:V3;r?:number;rot?:number}> = ({p,r=1.5,rot=0}) => (
 <group position={p} rotation={[0,rot,rot*0.6]}>
  <Cyl p={[0,0,0]} rt={r} rb={r} h={r*0.9} color="#f5f7fa" line={2} rot={[Math.PI/2,0,0]}/>
  {[[0,0],[0.62,0.45],[-0.62,0.45],[0.45,-0.55],[-0.45,-0.55]].map(([x,y],i)=><Box key={i} p={[x*r,y*r,r*0.46]} s={[r*0.42,r*0.42,0.08]} color="#14141c" line={0} rot={[0,0,i*0.7]}/>)}
 </group>);
const Goal: React.FC<{p:V3;w?:number}> = ({p,w=8}) => (
 <group position={p}>
  <Cyl p={[-w/2,2,0]} rt={0.14} rb={0.14} h={4} color="#f5f7fa" line={1}/>
  <Cyl p={[w/2,2,0]} rt={0.14} rb={0.14} h={4} color="#f5f7fa" line={1}/>
  <Cyl p={[0,4,0]} rt={0.14} rb={0.14} h={w} color="#f5f7fa" line={1} rot={[0,0,Math.PI/2]}/>
  {[-0.75,-0.5,-0.25,0,0.25,0.5,0.75].map((k,i)=><Box key={i} p={[k*w,2,-0.7]} s={[0.05,4,0.05]} color="#c8d2e0" line={0}/>)}
  {[0.8,1.6,2.4,3.2].map((y,i)=><Box key={i} p={[0,y,-0.7]} s={[w,0.05,0.05]} color="#c8d2e0" line={0}/>)}
 </group>);

/* S1 0-2.19 HOOK frame1 giant */
const K1: Key[] = [{t:0,pos:[0,4.6,16.3],look:[0,4.8,-6],fov:60},{t:2.19,pos:[0,4.3,13.6],look:[0,4.8,-6],fov:57}];
const S1 = ({t,f}:Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.08,0.1],[1.5,0.08]]}/><Lights warm="#ffe9c4"/><Stadium t={t}/>
  <Goal p={[0,0,-7.5]} w={10}/>
  <Ball p={[0,3.1,-5.6]} r={2.0} rot={t*1.6}/>
  <Person p={[-4.6,0,-4.4]} h={3.9} look={white} f={f} pose={{mood:"shock",arms:"up",lookX:0.5}}/>
  <Person p={[4.6,0,-4.4]} h={3.9} look={red} f={f} pose={{mood:"shock",arms:"head",lookX:-0.5,nerv:0.4}}/>
  <Glow p={[0,4.4,-6]} r={4.6} color="#ffd36a" o={0.34}/>
  <Board p={[0,12.55,-10.2]} w={13.4} bg="#0e2a1a" frame="#ffd36a" lines={[{t:"66 GOALS",s:150,c:"#ffd36a"},{t:"ONE BOXING DAY",s:92,c:"#f5f7fa"}]}/>
</>);
/* S2 2.19-9.74 record setup */
const K2: Key[] = [{t:2.19,pos:[-1.4,4.6,17.8],look:[0,4.8,-6],fov:60},{t:9.74,pos:[0.5,4.3,15.2],look:[0,4.8,-6],fov:57}];
const S2 = ({t,f}:Ctx) => {
 const bK=seg(t,6.5,7.0,Easing.out(Easing.back(1.7)));
 return (<>
  <Cam t={t} keys={K2} impacts={[[4.4,0.08],[6.6,0.1],[8.4,0.08]]}/><Lights warm="#ffe9c4"/><Stadium t={t} wall="#14263a"/>
  <Goal p={[-4.8,0,-7.6]} w={7}/>
  {[-2.5,0,2.5,5].map((x,i)=><Ball key={i} p={[x,1.15+0.35*Math.abs(Math.sin(t*2.4+i)),-5.2-i*0.5]} r={1.05} rot={t*2+i}/>)}
  <Person p={[5.8,0,-4.4]} h={3.9} look={blue} f={f} pose={{mood:"shock",arms:"up",lookX:-0.4}}/>
  <Person p={[-6.2,0,-4.2]} h={3.8} look={white} f={f} pose={{mood:"deadpan",arms:"point",armK:0.85,armR:[1,0.3],lookX:0.5}}/>
  <Glow p={[0,4.6,-6]} r={4.6} color="#8ae8ff" o={0.3}/>
  <Board p={[0,12.6,-10.2]} w={13.2} bg="#14263a" frame="#8ae8ff" lines={[{t:"26 DEC 1963",s:104,c:"#ffd36a"},{t:"10 GAMES · FIRST DIVISION",s:64,c:"#f5f7fa"}]}/>
  {bK>0.02?<group position={[0,9.5,-9.6]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[11.5,1.15]} text="RECORD 66 · 6.6 PER MATCH" bg="#0e2a1a" fg="#ffd36a" size={58} frame="#ffd36a"/></group>:null}
 </>);};
/* S3 9.74-17.75 PAYOFF scorelines */
const K3: Key[] = [{t:9.74,pos:[0,4.6,18],look:[0,4.8,-6],fov:60},{t:17.75,pos:[0,4.2,14.8],look:[0,4.8,-6],fov:56}];
const SCORES:[number,string,string][]=[[9.74,"FULHAM 10-1 IPSWICH","#ffd36a"],[11.59,"WEST HAM 2-8 BLACKBURN","#8ae8ff"],[13.65,"BURNLEY 6-1 MAN UNITED","#ff9a8a"],[16.03,"LIVERPOOL 6-1 STOKE","#ff5a4a"]];
const S3 = ({t,f}:Ctx) => {
 const cur=SCORES.filter(s=>t>=s[0]).slice(-1)[0] ?? SCORES[0];
 const bK=seg(t,cur[0],cur[0]+0.45,Easing.out(Easing.back(1.8)));
 return (<>
  <Cam t={t} keys={K3} impacts={[[9.85,0.11],[11.7,0.09],[13.75,0.09],[16.15,0.1]]}/><Lights warm="#ffe9c4"/><Stadium t={t}/>
  <Goal p={[0,0,-7.8]} w={11}/>
  <Ball p={[Math.sin(t*1.8)*3.4,2.6+Math.abs(Math.sin(t*3))*1.2,-5.8]} r={1.55} rot={t*2.4}/>
  <Person p={[-5.4,0,-4.3]} h={3.9} look={white} f={f} pose={{mood:"shock",arms:"up",lookX:0.5}}/>
  <Person p={[5.4,0,-4.3]} h={3.9} look={red} f={f} pose={{mood:"shock",arms:"head",lookX:-0.5,nerv:0.5,sweat:0.4}}/>
  <Person p={[0,0,-3.6]} h={3.7} look={claret} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[1,0.35],lookX:0.2}}/>
  <Glow p={[0,4.6,-6]} r={4.8} color="#ffd36a" o={0.32}/>
  <group position={[0,12.55,-10.2]} scale={[Math.max(bK,0.001),Math.max(bK,0.001),1]}><Board p={[0,0,0]} w={13.6} bg="#0e2a1a" frame="#ffd36a" lines={[{t:cur[1],s:cur[1].length>20?66:84,c:cur[2]},{t:"BOXING DAY 1963",s:56,c:"#f5f7fa"}]}/></group>
 </>);};
/* S4 17.75-21.72 hat-tricks Leggat */
const K4: Key[] = [{t:17.75,pos:[-1.2,4.6,17.8],look:[0,4.8,-6],fov:60},{t:21.72,pos:[0.4,4.3,15.2],look:[0,4.8,-6],fov:56}];
const S4 = ({t,f}:Ctx) => {
 const bK=seg(t,19.6,20.1,Easing.out(Easing.back(1.8)));
 return (<>
  <Cam t={t} keys={K4} impacts={[[17.85,0.1],[19.7,0.09],[20.8,0.08]]}/><Lights warm="#ffe9c4"/><Stadium t={t} wall="#241708"/>
  <Goal p={[4.6,0,-7.6]} w={7.5}/>
  {[-4.5,-1.5,1.5].map((x,i)=><Ball key={i} p={[x,1.5+0.5*Math.abs(Math.sin(t*3+i*1.3)),-5.4]} r={1.25} rot={t*2.2+i}/>)}
  <Person p={[-5.8,0,-4.3]} h={4.0} look={white} f={f} pose={{mood:"shock",arms:"up",lookX:0.5}}/>
  <Person p={[6.2,0,-4.4]} h={3.8} look={blue} f={f} pose={{mood:"worry",arms:"head",lookX:-0.5,nerv:0.4}}/>
  <Glow p={[0,4.6,-6]} r={4.6} color="#ff9a3a" o={0.32}/>
  <Board p={[0,12.6,-10.2]} w={13.2} bg="#241708" frame="#ffd36a" lines={[{t:"SIX HAT-TRICKS",s:104,c:"#ffd36a"},{t:"ONE DAY",s:76,c:"#f5f7fa"}]}/>
  {bK>0.02?<group position={[0,9.5,-9.6]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12,1.15]} text="LEGGAT: 3 IN ~3 MINUTES" bg="#101828" fg="#8ae8ff" size={60} frame="#38b6d9"/></group>:null}
 </>);};
/* S5 21.72-24.43 reverse fixture */
const K5: Key[] = [{t:21.72,pos:[1.2,4.6,17.8],look:[0,4.8,-6],fov:60},{t:24.43,pos:[0,4.3,15.4],look:[0,4.8,-6],fov:57}];
const S5 = ({t,f}:Ctx) => {
 const bK=seg(t,22.4,22.9,Easing.out(Easing.back(1.8)));
 return (<>
  <Cam t={t} keys={K5} impacts={[[21.85,0.09],[22.55,0.1]]}/><Lights warm="#ffe9c4"/><Stadium t={t} wall="#1d1030"/>
  <Goal p={[-4.6,0,-7.6]} w={7.5}/>
  <Ball p={[2.8,2.4+Math.abs(Math.sin(t*3.2))*1.1,-5.6]} r={1.5} rot={t*2.6}/>
  <Person p={[5.6,0,-4.3]} h={3.9} look={blue} f={f} pose={{mood:"shock",arms:"up",lookX:-0.5}}/>
  <Person p={[-6,0,-4.4]} h={3.8} look={white} f={f} pose={{mood:"worry",arms:"head",lookX:0.5,nerv:0.4}}/>
  <Glow p={[0,4.6,-6]} r={4.6} color="#c89aff" o={0.3}/>
  <Board p={[0,12.6,-10.2]} w={13.2} bg="#1d1030" frame="#c89aff" lines={[{t:"TWO DAYS LATER",s:88,c:"#f5f7fa"},{t:"REVENGE",s:104,c:"#ffd36a"}]}/>
  {bK>0.02?<group position={[0,9.5,-9.6]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[11.5,1.15]} text="IPSWICH 4-2 FULHAM" bg="#101828" fg="#8ae8ff" size={64} frame="#38b6d9"/></group>:null}
 </>);};
/* S6 24.43-31.03 today */
const K6: Key[] = [{t:24.43,pos:[0,4.6,18],look:[0,4.8,-6],fov:60},{t:31.03,pos:[0,4.2,14.8],look:[0,4.8,-6],fov:56}];
const S6 = ({t,f}:Ctx) => {
 const sK=seg(t,27.3,27.8,Easing.out(Easing.back(1.8)));
 const brandK=seg(t,29.9,30.35,Easing.out(Easing.back(1.7)));
 return (<>
  <Cam t={t} keys={K6} impacts={[[24.55,0.1],[27.45,0.09],[29.95,0.08]]}/><Lights warm="#ffe9c4"/><Stadium t={t} wall="#0a1a2e"/>
  <Goal p={[0,0,-7.8]} w={11}/>
  {[-5.4,-3.6,-1.8,0,1.8,3.6,5.4].map((x,i)=><Ball key={i} p={[x,1.05+0.3*Math.abs(Math.sin(t*2.6+i)),-5.6]} r={0.85} rot={t*2+i}/>)}
  <Person p={[-6.4,0,-4.2]} h={3.8} look={blue} f={f} pose={{mood:"deadpan",arms:"point",armK:0.85,armR:[1,0.3],lookX:0.5}}/>
  <Person p={[6.4,0,-4.2]} h={3.8} look={red} f={f} pose={{mood:"worry",arms:"down",lookX:-0.5}}/>
  <Glow p={[0,4.6,-6]} r={4.8} color="#8ae8ff" o={0.32}/>
  <Board p={[0,12.6,-10.2]} w={13.4} bg="#0a1a2e" frame="#8ae8ff" lines={[{t:"TODAY: 7 GAMES",s:108,c:"#ffd36a"},{t:"CHASE HISTORY?",s:84,c:"#f5f7fa"}]}/>
  {sK>0.02&&t<29.9?<group position={[0,9.5,-9.6]} scale={[sK,sK,1]}><Sign p={[0,0,0]} s={[12.6,1.15]} text="CITY CAN CUT ARSENAL LEAD 6 TO 3" bg="#101828" fg="#ffd36a" size={50} frame="#ffd36a"/></group>:null}
  {brandK>0.02?<group position={[0,9.5,-9.6]} scale={[brandK,brandK,1]}><Sign p={[0,0,0]} s={[8.6,0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c"/></group>:null}
 </>);};
const CUTS=[0,2.19,9.74,17.75,21.72,24.43,31.03];
export const FbV179: React.FC = () => {
 const f=useCurrentFrame(), t=f/FPS;
 return (<AbsoluteFill style={{background:"#000"}}>
  <Audio src={staticFile("mix.wav")}/>
  <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1a10">{(c)=><S1 {...c}/>}</Scene>
  <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1624" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
  <Scene start={CUTS[2]} end={CUTS[3]} bg="#0a1a10" trans="flash">{(c)=><S3 {...c}/>}</Scene>
  <Scene start={CUTS[3]} end={CUTS[4]} bg="#1d1608" trans="zoom">{(c)=><S4 {...c}/>}</Scene>
  <Scene start={CUTS[4]} end={CUTS[5]} bg="#140a24" trans="whip">{(c)=><S5 {...c}/>}</Scene>
  <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1420" trans="zoom">{(c)=><S6 {...c}/>}</Scene>
  <Grade t={t} shaft={false} tint="rgba(255,200,110,.06)"/>
  <Captions/>
 </AbsoluteFill>);
};
