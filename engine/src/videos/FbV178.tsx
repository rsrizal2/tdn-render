// FB #178 — Trump: Iran "Won't Be Around Very Long"
// Christmas Eve 24 Dec 2026, Mar-a-Lago after NORAD Santa calls.
// Sources NY Post 24 Dec + AP syndication; quotes exact with attribution.
// "We control everything in Iran" framed as his claim, not verified fact.
// Generic stand-in figure, no real likeness. 720x1280 30fps, 756 frames.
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
const leader: Look = { skin: "#d9a06a", body: "#1d2f4d", outfit: "suit", tie: "#c8102e", hair: "short", hairColor: "#3a3a44", shoe: "#0c0c12" };

const aide: Look = { skin: "#8a5a3a", body: "#24344d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#14141c", shoe: "#0c0c12" };
const critic: Look = { skin: "#f2c894", body: "#5a4a7a", outfit: "shirt", shirt: "#5a4a7a", hair: "short", hairColor: "#6a4a2a", shoe: "#0c0c12" };
const troop: Look = { skin: "#c98f5f", body: "#3a5a34", outfit: "hoodie", hair: "short", hairColor: "#14141c", shoe: "#0c0c12" };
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

const Tree: React.FC<{p:V3;s?:number;t:number}> = ({p,s=1,t}) => (
 <group position={p} scale={[s,s,s]}>
  <Box p={[0,0.35,0]} s={[0.45,0.7,0.45]} color="#5a3a22" line={2}/>
  <Cyl p={[0,1.5,0]} rt={0.25} rb={1.55} h={2.0} color="#14662e" line={2}/>
  <Cyl p={[0,2.9,0]} rt={0.18} rb={1.15} h={1.8} color="#1a7a38" line={2}/>
  <Cyl p={[0,4.15,0]} rt={0.08} rb={0.75} h={1.5} color="#22a044" line={2}/>
  {[-0.9,-0.3,0.5,0.9,-0.6,0.2].map((x,i)=><Box key={i} p={[x,1.2+i*0.55,0.95-Math.abs(x)*0.35]} s={[0.22,0.22,0.22]} color={i%2?"#ffd36a":"#ff5a4a"} line={0}/>)}
  <Glow p={[0,5.05,0]} r={0.75} color="#ffd36a" o={0.65+0.2*Math.sin(t*4)}/>
 </group>);
const Podium: React.FC<{p:V3}> = ({p}) => (
 <group position={p}>
  <Box p={[0,1.05,0]} s={[2.6,2.1,1.4]} color="#2a1e38" line={2}/>
  <Box p={[0,2.22,0]} s={[3.1,0.28,1.7]} color="#c9a227" line={2}/>
  <Box p={[0,1.25,0.74]} s={[1.5,1.1,0.08]} color="#101828" line={1}/>
  <Cyl p={[-0.85,2.85,0.25]} rt={0.07} rb={0.07} h={1.25} color="#14141c" line={0} rot={[0,0,0.35]}/>
  <Cyl p={[0.85,2.85,0.25]} rt={0.07} rb={0.07} h={1.25} color="#14141c" line={0} rot={[0,0,-0.35]}/>
  <Box p={[-1.05,3.5,0.3]} s={[0.42,0.42,0.42]} color="#14141c" line={1}/>
  <Box p={[1.05,3.5,0.3]} s={[0.42,0.42,0.42]} color="#14141c" line={1}/>
 </group>);
const Globe: React.FC<{p:V3;r?:number;rot?:number}> = ({p,r=1.6,rot=0}) => (
 <group position={p} rotation={[0,0,rot]}>
  <Cyl p={[0,0,0]} rt={r} rb={r} h={r*0.42} color="#1d5a8a" line={2} rot={[Math.PI/2,0,0]}/>
  <Box p={[-r*0.35,r*0.25,r*0.24]} s={[r*0.75,r*0.5,0.08]} color="#2a9a5a" line={0} rot={[0,0,0.4]}/>
  <Box p={[r*0.42,-r*0.28,r*0.24]} s={[r*0.62,r*0.45,0.08]} color="#c9a227" line={0} rot={[0,0,-0.5]}/>
  <Box p={[0,0,r*0.25]} s={[r*2.02,0.07,0.05]} color="#8ae8ff" line={0}/>
  <Box p={[0,0,r*0.25]} s={[0.07,r*2.02,0.05]} color="#8ae8ff" line={0}/>
 </group>);
const Room: React.FC<{t:number;wall?:string;floorA?:string}> = ({t,wall="#182636",floorA="#2a2038"}) => (<>
  <Stars p={[0,10.5,-11.5]} s={[28,10]} t={t}/>
  <Floor kind="tile" a={floorA} b="#1a1428" unit={2.6} w={60} d={52}/>
  <Box p={[0,6.2,-11]} s={[30,12.4,0.4]} color={wall} line={0}/>
  {[-10,-5,5,10].map((x,i)=><Box key={i} p={[x,7.8,-10.7]} s={[3.2,5.2,0.18]} color={i%2?"#0e2a44":"#12365a"} line={1}/>)}
  {[-10,-5,5,10].map((x,i)=><Box key={i} p={[x,10.65,-10.6]} s={[3.4,0.28,0.2]} color="#c9a227" line={0}/>)}
  <Glow p={[-8,10.6,-9]} r={3} color="#ffe9c4" o={0.45}/>
  <Glow p={[8,10.6,-9]} r={3} color="#8ae8ff" o={0.35}/>
</>);

/* S1 0-2.92 HOOK frame1 giant */
const K1: Key[] = [{t:0,pos:[0,4.6,16.3],look:[0,4.8,-6],fov:60},{t:2.92,pos:[0,4.3,13.4],look:[0,4.8,-6],fov:57}];
const S1 = ({t,f}:Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.08,0.1],[1.7,0.08]]}/><Lights warm="#ffe9c4"/><Room t={t} wall="#2a0f14"/>
  <Tree p={[-6.8,0,-6]} s={1.25} t={t}/><Tree p={[6.8,0,-6]} s={1.25} t={t}/>
  <Globe p={[5.4,3.4,-7.5]} r={1.7} rot={t*0.25}/>
  <Podium p={[0,0,-5.2]}/>
  <Person p={[0,1.35,-6.1]} h={4.9} look={leader} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[1,0.35],lookX:0.25}}/>
  <Person p={[-4.4,0,-4.2]} h={3.7} look={aide} f={f} pose={{mood:"worry",arms:"down",lookX:0.5}}/>
  <Glow p={[0,4.6,-6]} r={4.4} color="#ff5a4a" o={0.32}/>
  <Board p={[0,12.55,-10.2]} w={13.4} bg="#2a0f14" frame="#c8102e" lines={[{t:"TRUMP: IRAN",s:104,c:"#ffd36a"},{t:"\"WON'T BE AROUND",s:76,c:"#f5f7fa"},{t:"VERY LONG\"",s:88,c:"#ff9a8a"}]}/>
</>);
/* S2 2.92-6.69 NORAD Santa calls */
const K2: Key[] = [{t:2.92,pos:[-1.4,4.6,15.6],look:[0,4.8,-6],fov:60},{t:6.69,pos:[0.5,4.3,13.2],look:[0,4.8,-6],fov:57}];
const S2 = ({t,f}:Ctx) => {
 const bK=seg(t,2.95,3.45,Easing.out(Easing.back(1.7)));
 const sleighX=-8+((t-2.92)/3.77)*16;
 return (<>
  <Cam t={t} keys={K2} impacts={[[3.3,0.08],[5.35,0.07]]}/><Lights warm="#ffe9c4"/><Room t={t} wall="#0e2a3a"/>
  <Tree p={[0,0,-7.6]} s={1.55} t={t}/>
  <Box p={[sleighX,9.3,-9.2]} s={[3.4,0.55,0.8]} color="#c8102e" line={2}/>
  <Box p={[sleighX+1.9,9.75,-9.2]} s={[1.2,0.5,0.7]} color="#8a5a3a" line={1}/>
  <Box p={[sleighX-2.4,9.65,-9.2]} s={[1.5,0.75,0.7]} color="#f5f7fa" line={1}/>
  {[-7,-3.5,3.5,7].map((x,i)=><Box key={i} p={[x,0.55,-4.6]} s={[1.15,1.1,1.15]} color={i%2?"#c8102e":"#14662e"} line={2} rot={[0,i*0.3,0]}/>)}
  <Podium p={[-4.7,0,-5]}/>
  <Person p={[-4.7,1.35,-5.9]} h={4.7} look={leader} f={f} pose={{mood:"deadpan",arms:"hold",lookX:0.5}}/>
  <Person p={[4.9,0,-4.4]} h={3.8} look={aide} f={f} pose={{mood:"deadpan",arms:"up",lookX:-0.4}}/>
  <Glow p={[0,5,-7]} r={4.6} color="#ffd36a" o={0.38}/>
  {bK>0.02?<group position={[0,12.6,-10.2]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={13} lines={[{t:"NORAD SANTA CALLS",s:76,c:"#8ae8ff"},{t:"CHRISTMAS EVE",s:88,c:"#ffd36a"}]}/></group>:null}
 </>);};
/* S3 6.69-9.44 quote behave */
const K3: Key[] = [{t:6.69,pos:[0,4.6,18],look:[0,4.8,-6],fov:60},{t:9.44,pos:[0,4.3,13.0],look:[0,4.8,-6],fov:56}];
const S3 = ({t,f}:Ctx) => {
 const bK=seg(t,6.72,7.2,Easing.out(Easing.back(1.7)));
 return (<>
  <Cam t={t} keys={K3} impacts={[[7.15,0.09],[8.6,0.08]]}/><Lights warm="#ffdfc4"/><Room t={t} wall="#241708"/>
  <Globe p={[0,4.9,-8.2]} r={2.5} rot={t*0.3}/>
  <Podium p={[0,0,-5]}/>
  <Person p={[0,1.35,-5.9]} h={4.9} look={leader} f={f} pose={{mood:"deadpan",arms:"point",armK:0.95,armR:[1,0.2],lookX:0.2}}/>
  <Person p={[-5.6,0,-4.3]} h={3.7} look={aide} f={f} pose={{mood:"shock",arms:"head",lookX:0.5,nerv:0.4}}/>
  <Person p={[5.6,0,-4.3]} h={3.7} look={critic} f={f} pose={{mood:"worry",arms:"down",lookX:-0.5}}/>
  <Glow p={[0,5,-7]} r={4.8} color="#ff9a3a" o={0.36}/>
  {bK>0.02?<group position={[0,12.6,-10.2]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={13.2} bg="#2a0f14" frame="#c8102e" lines={[{t:"\"IF THEY DON'T BEHAVE\"",s:64,c:"#ffd36a"},{t:"\"NOT AROUND TOO LONG\"",s:70,c:"#f5f7fa"}]}/></group>:null}
 </>);};
/* S4 9.44-13.83 PAYOFF fools */
const K4: Key[] = [{t:9.44,pos:[-1.2,4.6,15.6],look:[0,4.8,-6],fov:60},{t:13.83,pos:[0.4,4.3,13.0],look:[0,4.8,-6],fov:56}];
const S4 = ({t,f}:Ctx) => {
 const bK=seg(t,11.95,12.45,Easing.out(Easing.back(1.8)));
 return (<>
  <Cam t={t} keys={K4} impacts={[[12.05,0.11],[12.82,0.09]]}/><Lights warm="#ffe9c4"/><Room t={t} wall="#1d1030"/>
  <Box p={[0,3.2,-8.4]} s={[11,6.4,0.5]} color="#f5f7fa" line={2}/>
  {[5.2,4.0,2.8,1.6].map((y,i)=><Box key={i} p={[0,y,-8.1]} s={[9.4,0.55,0.15]} color={i===1?"#ff9a8a":"#d8dce8"} line={0}/>)}
  <Podium p={[-4.8,0,-5]}/>
  <Person p={[-4.8,1.35,-5.9]} h={4.8} look={leader} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[1,0.3],lookX:0.6}}/>
  <Person p={[3.6,0,-4.3]} h={3.8} look={critic} f={f} pose={{mood:"shock",arms:"head",lookX:-0.5,nerv:0.5,sweat:0.4}}/>
  <Person p={[6.4,0,-4.6]} h={3.7} look={aide} f={f} pose={{mood:"worry",arms:"down",lookX:-0.5}}/>
  <Glow p={[0,5,-7]} r={4.4} color="#c8102e" o={0.3}/>
  {bK>0.02?<group position={[0,12.6,-10.2]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={13.2} bg="#2a0f14" frame="#c8102e" lines={[{t:"\"FOOLS\"",s:118,c:"#ffd36a"},{t:"\"STUPID PEOPLE\"",s:80,c:"#ff9a8a"}]}/></group>:null}
 </>);};
/* S5 13.83-16.39 nuclear */
const K5: Key[] = [{t:13.83,pos:[0,4.8,18],look:[0,4.8,-6],fov:60},{t:16.39,pos:[0,4.3,13.0],look:[0,4.8,-6],fov:56}];
const S5 = ({t,f}:Ctx) => {
 const bK=seg(t,13.86,14.35,Easing.out(Easing.back(1.7)));
 return (<>
  <Cam t={t} keys={K5} impacts={[[14.55,0.09],[15.6,0.08]]}/><Lights warm="#d8ecff"/><Room t={t} wall="#0e1e30"/>
  <Globe p={[0,5.1,-8.4]} r={2.3} rot={-t*0.25}/>
  <Box p={[0,5.1,-7.7]} s={[5.6,0.55,0.25]} color="#c8102e" line={1} rot={[0,0,-0.7]}/>
  <Podium p={[0,0,-5]}/>
  <Person p={[0,1.35,-5.9]} h={4.9} look={leader} f={f} pose={{mood:"deadpan",arms:"up",lookX:0.2}}/>
  <Person p={[-5.8,0,-4.3]} h={3.7} look={aide} f={f} pose={{mood:"deadpan",arms:"down",lookX:0.5}}/>
  <Person p={[5.8,0,-4.3]} h={3.7} look={critic} f={f} pose={{mood:"worry",arms:"down",lookX:-0.5}}/>
  <Glow p={[0,5.2,-7.5]} r={4.6} color="#8ae8ff" o={0.36}/>
  {bK>0.02?<group position={[0,12.6,-10.2]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={13.2} lines={[{t:"\"IRAN CANNOT HAVE",s:72,c:"#8ae8ff"},{t:"A NUCLEAR WEAPON\"",s:76,c:"#ffd36a"}]}/></group>:null}
 </>);};
/* S6 16.39-20.89 control claim unverified */
const K6: Key[] = [{t:16.39,pos:[1.2,4.6,15.6],look:[0,4.8,-6],fov:60},{t:20.89,pos:[-0.4,4.3,13.2],look:[0,4.8,-6],fov:57}];
const S6 = ({t,f}:Ctx) => {
 const bK=seg(t,17.4,17.9,Easing.out(Easing.back(1.7)));
 const sK=seg(t,19.5,20.0,Easing.out(Easing.back(1.8)));
 return (<>
  <Cam t={t} keys={K6} impacts={[[17.5,0.09],[19.6,0.1]]}/><Lights warm="#ffe9c4"/><Room t={t} wall="#182636"/>
  <Globe p={[4.9,4.6,-7.8]} r={2.1} rot={t*0.35}/>
  <Box p={[-4.9,2.8,-8]} s={[5.2,5.6,0.45]} color="#12365a" line={2}/>
  {[4.4,3.4,2.4].map((y,i)=><Box key={i} p={[-4.9,y,-7.7]} s={[4.2,0.5,0.14]} color={i===0?"#ffd36a":"#8ae8ff"} line={0}/>)}
  <Podium p={[-1.8,0,-5]}/>
  <Person p={[-1.8,1.35,-5.9]} h={4.8} look={leader} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[1,0.3],lookX:0.5}}/>
  <Person p={[5.9,0,-4.3]} h={3.7} look={critic} f={f} pose={{mood:"worry",arms:"head",lookX:-0.5,nerv:0.35}}/>
  {bK>0.02&&t<19.5?<group position={[0,12.6,-10.2]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={13.2} lines={[{t:"HE CLAIMED:",s:64,c:"#8ae8ff"},{t:"\"WE CONTROL EVERYTHING\"",s:64,c:"#ffd36a"}]}/></group>:null}
  {sK>0.02?<group position={[0,12.2,-10.1]} scale={[sK,sK,1]}><Sign p={[0,0,0]} s={[12.8,1.15]} text="NOT INDEPENDENTLY VERIFIED" bg="#2a0f14" fg="#ff9a8a" size={62} frame="#c8102e"/></group>:null}
 </>);};
/* S7 20.89-25.18 troops + no new strike */
const K7: Key[] = [{t:20.89,pos:[0,4.6,18],look:[0,4.8,-6],fov:60},{t:25.18,pos:[0,4.3,13.4],look:[0,4.8,-6],fov:57}];
const S7 = ({t,f}:Ctx) => {
 const bK=seg(t,21.72,22.2,Easing.out(Easing.back(1.7)));
 const sK=seg(t,23.2,23.7,Easing.out(Easing.back(1.7)));
 const brandK=seg(t,24.35,24.8,Easing.out(Easing.back(1.7)));
 return (<>
  <Cam t={t} keys={K7} impacts={[[21.8,0.1],[23.3,0.08]]}/><Lights warm="#ffe9c4"/><Room t={t} wall="#14263a"/>
  <Tree p={[-7,0,-6.4]} s={1.15} t={t}/><Tree p={[7,0,-6.4]} s={1.15} t={t}/>
  <Box p={[0,4.6,-8.8]} s={[9.6,5.6,0.45]} color="#101828" line={2}/>
  <Box p={[0,4.6,-8.5]} s={[8.7,4.8,0.14]} color="#1d3a5a" line={0}/>
  <Person p={[-2.7,1.9,-8.2]} h={3.4} look={troop} f={f} pose={{mood:"deadpan",arms:"up",lookX:0.3}}/>
  <Person p={[0,1.9,-8.2]} h={3.5} look={troop} f={f} pose={{mood:"deadpan",arms:"down",lookX:0}}/>
  <Person p={[2.7,1.9,-8.2]} h={3.4} look={aide} f={f} pose={{mood:"deadpan",arms:"up",lookX:-0.3}}/>
  <Podium p={[0,0,-4.6]}/>
  <Person p={[0,1.35,-5.5]} h={4.7} look={leader} f={f} pose={{mood:"deadpan",arms:"point",armK:0.85,armR:[1,0.3],lookX:0.2}}/>
  {bK>0.02&&t<23.2?<group position={[0,12.6,-10.2]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={13} bg="#14263a" frame="#c9a227" lines={[{t:"TO TROOPS:",s:62,c:"#8ae8ff"},{t:"\"WE DON'T FIGHT TO TIE\"",s:66,c:"#ffd36a"}]}/></group>:null}
  {sK>0.02?<group position={[0,11.4,-10]} scale={[sK,sK,1]}><Sign p={[0,0,0]} s={[12.6,1.05]} text="NO NEW STRIKE ANNOUNCED" bg="#101828" fg="#f5f7fa" size={78} frame="#38b6d9"/></group>:null}
  {brandK>0.02?<group position={[0,9.55,-9.4]} scale={[brandK,brandK,1]}><Sign p={[0,0,0]} s={[8.6,0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c"/></group>:null}
 </>);};
const CUTS=[0,2.92,6.69,9.44,13.83,16.39,20.89,25.18];
export const FbV178: React.FC = () => {
 const f=useCurrentFrame(), t=f/FPS;
 return (<AbsoluteFill style={{background:"#000"}}>
  <Audio src={staticFile("mix.wav")}/>
  <Scene first start={CUTS[0]} end={CUTS[1]} bg="#180a10">{(c)=><S1 {...c}/>}</Scene>
  <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1a24" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
  <Scene start={CUTS[2]} end={CUTS[3]} bg="#1d1608" trans="flash">{(c)=><S3 {...c}/>}</Scene>
  <Scene start={CUTS[3]} end={CUTS[4]} bg="#140a24" trans="zoom">{(c)=><S4 {...c}/>}</Scene>
  <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1624" trans="whip">{(c)=><S5 {...c}/>}</Scene>
  <Scene start={CUTS[5]} end={CUTS[6]} bg="#0e1622" trans="zoom">{(c)=><S6 {...c}/>}</Scene>
  <Scene start={CUTS[6]} end={CUTS[7]} bg="#0a1420" trans="zoom">{(c)=><S7 {...c}/>}</Scene>
  <Grade t={t} shaft={false} tint="rgba(255,200,110,.06)"/>
  <Captions/>
 </AbsoluteFill>);
};
