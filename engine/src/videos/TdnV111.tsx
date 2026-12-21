// TDN v111 — 200+ DRONES: Putin's Crimea (Kerch) Bridge hit 2nd time in 3 days.
// Claims framing mandatory: Russia says 200+ drones/rockets, trains halted
// (Aksenov); Ukraine says 20+ strikes arch/pillar/joint/tracks, all halted;
// Russia separately says 488 drones down overnight. AP could not independently
// verify either side. Numbers never merged. No gore, no comedy.
// Sources: The Times 20-21 Dec 2026; AP via Nagaland Post 20 Dec 2026;
// OilPrice 21 Dec 2026. Verified 22 Dec 2026.
// 9:16 720x1280 30fps native, 2035 frames (67.82s). HQ-30 visual: hero bridge,
// fg/mg/bg depth, moving camera every scene, key+rim (Lights), no board-only.
// CUTS=[0,7.36,18.09,26.32,39.45,44.17,52.46,57.32,67.82]
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#ffd36a" }) => (
  <CanvasPlane p={p} s={[w, w * 0.36]} px={[1024, 369]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
/* night strait: sea floor, far shore towers bg, wave stripes, buoys fg */
const Strait = ({ glow }: { glow: string }) => (<>
  <Floor kind="tile" a="#0e2a4a" b="#0a2038" unit={2.6} w={64} d={54} />
  {[-12,-8,-4,0,4,8,12].map((x,i)=>{const h=[5,7,4.5,8,6,7.5,5][i];return <group key={x}>
    <Box p={[x,h/2,-14]} s={[3.2,h,0.6]} color={i%2?"#22304e":"#1a2742"} line={1}/>
    {[0.3,0.55,0.8].map(k=><Box key={k} p={[x,h*k,-13.65]} s={[2.3,0.26,0.06]} color="#ffd36a" line={0}/>)}
  </group>;})}
  <Glow p={[0,9.5,-10]} r={4.8} color={glow} o={0.3} />
  {[-9,-4,1,6,11].map((x,i)=><Box key={x} p={[x,0.1,-1.5-i*0.9]} s={[3.4,0.1,0.4]} color="#2a6ea8" line={0}/>)}
  {[-7.5,7.5].map(x=><group key={x} position={[x,0,2.6]}>
    <Cyl p={[0,0.7,0]} rt={0.55} h={1.4} color="#e5233a"/><Ball p={[0,1.65,0]} r={0.3} color="#ffd36a"/></group>)}
</>);
/* hero Kerch bridge: twin decks, arch, pillars, rail tracks, train, markings */
const Bridge = ({ p, s = 1, trainX = 0, roadDown = false }: { p: V3; s?: number; trainX?: number; roadDown?: boolean }) => (<group position={p} scale={[s,s,s]}>
  {[-6.5,-3.2,3.2,6.5].map(x=><Box key={x} p={[x,2.2,0]} s={[1.1,4.4,1.6]} color="#8a96b8" line={2}/>)}
  <Box p={[0,2.6,0]} s={[2.0,5.2,2.0]} color="#aab7dc" line={2}/>
  {/* arch: angled steel segments */}
  {[-4.8,-3.6,-2.4,-1.2,0,1.2,2.4,3.6,4.8].map((x,i)=>{const y=4.6+2.6*(1-Math.pow(x/5.6,2));const r=-x*0.14;return(
    <group key={x} position={[x,y,-0.7]} rotation={[0,0,r]}><Box p={[0,0,0]} s={[1.5,0.42,0.42]} color="#e8eef8" line={2}/></group>);})}
  {[-4,-2,0,2,4].map(x=><Box key={x} p={[x,5.6+1.1*(1-Math.pow(x/5.6,2)),-0.7]} s={[0.14,1.9,0.14]} color="#ffd36a" line={0}/>)}
  {/* rail deck + tracks + sleepers */}
  <Box p={[0,4.55,0.55]} s={[16.5,0.5,1.7]} color="#3a4a6e" line={2}/>
  {[-0.45,0.45].map(z=><Box key={z} p={[0,4.88,0.55+z]} s={[16.5,0.12,0.14]} color="#c8d2e8" line={0}/>)}
  {[-7,-5,-3,-1,1,3,5,7].map(x=><Box key={x} p={[x,4.84,0.55]} s={[0.5,0.08,1.5]} color="#5a3a1a" line={0}/>)}
  {/* road deck (optionally broken) */}
  {roadDown ? <>
    <group position={[-5.4,4.1,-1.5]} rotation={[0,0,0.1]}><Box p={[0,0,0]} s={[5.6,0.45,1.5]} color="#2c3550" line={2}/></group>
    <group position={[5.6,3.4,-1.5]} rotation={[0,0,-0.32]}><Box p={[0,0,0]} s={[4.8,0.45,1.5]} color="#2c3550" line={2}/></group>
  </> : <Box p={[0,4.35,-1.5]} s={[16.5,0.45,1.5]} color="#2c3550" line={2}/>}
  {/* train on rail deck */}
  <group position={[trainX,5.55,0.55]}>
    <Box p={[0,0,0]} s={[4.6,1.35,1.25]} color="#c22a2a" line={3}/>
    <Box p={[0,0.82,0]} s={[4.7,0.3,1.3]} color="#8c1d1d" line={2}/>
    {[-1.7,-0.6,0.6,1.7].map(x=><Box key={x} p={[x,0.15,0.66]} s={[0.8,0.55,0.06]} color="#ffe9a8" line={0}/>)}
    {[-1.6,1.6].map(x=><Cyl key={x} p={[x,-0.85,0.5]} rt={0.42} h={0.3} color="#14141c"/>)}
  </group>
  <Sign p={[0,1.5,1.15]} s={[6.4,0.9]} text="KERCH BRIDGE" bg="#101828" fg="#ffd36a" size={105} frame="#ffd36a"/>
</group>);
/* small drone silhouettes, deterministic drift, no impact gore */
const Drones = ({ t, n = 7 }: { t: number; n?: number }) => (<>
  {Array.from({length:n}).map((_,i)=>{const x=-8+i*2.6+Math.sin(t*0.9+i*1.7)*0.7;const y=9.6+((i*37)%3)*0.9+Math.sin(t*1.6+i)*0.25;return(
    <group key={i} position={[x,y,-6.5-(i%3)]}>
      <Ball p={[0,0,0]} r={0.34} color="#23232e"/>
      <Box p={[0,0.32,0]} s={[1.5,0.09,0.22]} color="#3a3a4a" line={0}/>
      <Box p={[0,0.32,0]} s={[0.22,0.09,1.5]} color="#3a3a4a" line={0}/>
      <Ball p={[0,-0.28,0.2]} r={0.13} color="#e5233a"/>
    </group>);})}
</>);
const official: Look = { skin:"#e8b98d", body:"#1d2f6e", outfit:"suit", tie:"#e5233a", hair:"short", hairColor:"#4a4a4a", shoe:"#0c0c12" };
const officer: Look = { skin:"#f2c894", body:"#3a5a2a", outfit:"shirt", hair:"short", hairColor:"#23232e", shoe:"#0c0c12" };
const reporter: Look = { skin:"#d9a06a", body:"#6e2a5a", outfit:"shirt", hair:"short", hairColor:"#2c2c38", shoe:"#1b1b2a" };
const camMove = (a:number,b:number,x0=-2.2,x1=2.2):Key[]=>[
  {t:a,pos:[x0,5.4,16.4],look:[0,4.6,-5],fov:60},
  {t:(a+b)/2,pos:[0,4.6,14.4],look:[0,4.4,-5],fov:57},
  {t:b,pos:[x1,5.1,15.6],look:[0,4.6,-5],fov:59},
];
const Pair = ({f}:{f:number})=>(<>
  <Person p={[-5.6,0,-0.6]} h={3.9} look={official} f={f} pose={{mood:"worry",arms:"point",armK:0.85,armR:[0.9,0.6],lookX:0.5}}/>
  <Person p={[5.6,0,-0.6]} h={3.9} look={officer} f={f} pose={{mood:"worry",arms:"point",armK:0.85,armR:[-0.9,0.6],lookX:-0.5}}/>
</>);
/* S1 0-7.36 HOOK bridge hero + drones */
const S1=({t,f}:Ctx)=>{const bK=seg(t,0,0.35,Easing.out(Easing.back(1.7)));const sK=seg(t,4.4,4.95,Easing.out(Easing.back(1.7)));return(<>
  <Cam t={t} keys={camMove(0,7.36)} impacts={[[0.15,0.1],[4.6,0.09]]}/><Lights warm="#ffe9c9"/>
  <Strait glow="#e5233a"/><Bridge p={[0,0,-4.8]} s={1.02} trainX={-1.5}/><Drones t={t}/><Pair f={f}/>
  <group position={[0,13.1,-9]} scale={[Math.max(bK,0.01),Math.max(bK,0.01),1]}>
    <Board p={[0,0,0]} w={11.8} bg="#0b0b18" frame="#e5233a" lines={[{t:"200+ DRONES + ROCKETS",s:76,c:"#ff8a9a"},{t:"RUSSIA SAYS: PUTIN'S CRIMEA BRIDGE",s:44,c:"#ffffff"}]}/></group>
  {sK>0.02?<group position={[0,10.15,-8.6]} scale={[sK,sK,1]}><Sign p={[0,0,0]} s={[10.6,0.95]} text="2ND TIME IN 3 DAYS" bg="#0b0b18" fg="#ffd36a" size={86} frame="#ffd36a"/></group>:null}
</>);};
/* S2 7.36-18.09 Russia says: trains halted, 19km only link */
const S2=({t,f}:Ctx)=>{const bK=seg(t,7.55,8.1,Easing.out(Easing.back(1.7)));const sK=seg(t,13.2,13.75,Easing.out(Easing.back(1.7)));return(<>
  <Cam t={t} keys={camMove(7.36,18.09,2.2,-2.2)} impacts={[[7.7,0.08],[13.4,0.08]]}/><Lights warm="#c9d9ff"/>
  <Strait glow="#8ae8ff"/><Bridge p={[0,0,-4.8]} s={1.02} trainX={0}/><Pair f={f}/>
  <group position={[0,13.1,-9]} scale={[Math.max(bK,0.01),Math.max(bK,0.01),1]}>
    <Board p={[0,0,0]} w={11.6} bg="#0d1b3e" frame="#8ae8ff" lines={[{t:"RUSSIA SAYS: TRAINS HALTED",s:60,c:"#8ae8ff"},{t:"19-KM KERCH BRIDGE",s:66,c:"#ffffff"}]}/></group>
  {sK>0.02?<group position={[0,10.15,-8.6]} scale={[sK,sK,1]}><Sign p={[0,0,0]} s={[11.2,0.95]} text="ONLY DIRECT LINK TO CRIMEA" bg="#0b0b18" fg="#ffd36a" size={62} frame="#ffd36a"/></group>:null}
</>);};
/* S3 18.09-26.32 Ukraine says 20+ strikes */
const S3=({t,f}:Ctx)=>{const bK=seg(t,18.3,18.85,Easing.out(Easing.back(1.7)));return(<>
  <Cam t={t} keys={camMove(18.09,26.32)} impacts={[[18.5,0.09]]}/><Lights warm="#ffe9c9"/>
  <Strait glow="#ffd36a"/><Bridge p={[0,0,-4.8]} s={1.08} trainX={2.5}/><Drones t={t} n={5}/><Pair f={f}/>
  {[-4.5,0,4.5].map((x,i)=><group key={x} position={[x,8.6,-6]}><Sign p={[0,0,0]} s={[1.5,1.5]} text={["ARCH","PILLAR","JOINT"][i]} bg="#ffd36a" fg="#101828" size={72} frame="#101828"/></group>)}
  <group position={[0,13.1,-9]} scale={[Math.max(bK,0.01),Math.max(bK,0.01),1]}>
    <Board p={[0,0,0]} w={11.6} bg="#2e2408" frame="#ffd36a" lines={[{t:"UKRAINE SAYS: 20+ STRIKES",s:62,c:"#ffd36a"},{t:"ARCH • PILLAR • JOINT • TRACKS",s:48,c:"#ffffff"}]}/></group>
</>);};
/* S4 26.32-39.45 all halted claim, then separate 488 claim */
const S4=({t,f}:Ctx)=>{const bK=seg(t,26.5,27.05,Easing.out(Easing.back(1.7)));const sK=seg(t,30.5,31.05,Easing.out(Easing.back(1.7)));return(<>
  <Cam t={t} keys={camMove(26.32,39.45,2.2,-2.2)} impacts={[[26.7,0.09],[30.7,0.08]]}/><Lights warm="#ffd9d9"/>
  <Strait glow="#e5233a"/><Bridge p={[0,0,-4.8]} s={1.02} trainX={0}/>
  <Person p={[-5.6,0,-0.6]} h={3.9} look={officer} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:0.5}}/>
  <Person p={[5.6,0,-0.6]} h={3.9} look={official} f={f} pose={{mood:"worry",arms:"down",lookX:-0.5,nerv:0.3}}/>
  {t<30.5?<group position={[0,13.1,-9]} scale={[Math.max(bK,0.01),Math.max(bK,0.01),1]}>
    <Board p={[0,0,0]} w={11.6} bg="#2e2408" frame="#ffd36a" lines={[{t:"UKRAINE SAYS: ALL HALTED",s:64,c:"#ffd36a"},{t:"ALL TRANSPORT LINKS CUT",s:56,c:"#ffffff"}]}/></group>:null}
  {sK>0.02?<group position={[0,13.1,-9]} scale={[sK,sK,1]}>
    <Board p={[0,0,0]} w={11.6} bg="#0d1b3e" frame="#8ae8ff" lines={[{t:"RUSSIA SAYS: 488 DOWN",s:72,c:"#8ae8ff"},{t:"SEPARATE CLAIM — OVERNIGHT",s:50,c:"#ffffff"}]}/></group>:null}
</>);};
/* S5 39.45-44.17 AP cannot verify: giant question hero */
const S5=({t,f}:Ctx)=>{const bK=seg(t,39.65,40.2,Easing.out(Easing.back(1.7)));return(<>
  <Cam t={t} keys={camMove(39.45,44.17)} impacts={[[39.8,0.08]]}/><Lights warm="#c9fff6"/>
  <Strait glow="#25f4ee"/><Bridge p={[0,0,-5.6]} s={0.92} trainX={-2}/>
  <group position={[0,6.4,-3.6]}><Sign p={[0,0,0]} s={[3.4,4.2]} text="?" bg="#101828" fg="#25f4ee" size={330} frame="#25f4ee"/></group>
  <Person p={[-5.2,0,-0.6]} h={3.95} look={reporter} f={f} pose={{mood:"deadpan",arms:"point",armK:0.85,armR:[0.9,0.5],lookX:0.5}}/>
  <Person p={[5.2,0,-0.6]} h={3.95} look={reporter} f={f} pose={{mood:"deadpan",arms:"down",lookX:-0.5}}/>
  <group position={[0,13.1,-9]} scale={[Math.max(bK,0.01),Math.max(bK,0.01),1]}>
    <Board p={[0,0,0]} w={11.6} bg="#0b2a30" frame="#25f4ee" lines={[{t:"AP: NOT INDEPENDENTLY",s:66,c:"#8ae8ff"},{t:"VERIFIED — EITHER SIDE",s:62,c:"#ffffff"}]}/></group>
</>);};
/* S6 44.17-52.46 payoff build: road down, rail last link */
const S6=({t,f}:Ctx)=>{const bK=seg(t,44.4,44.95,Easing.out(Easing.back(1.7)));return(<>
  <Cam t={t} keys={camMove(44.17,52.46,2.2,-2.2)} impacts={[[44.6,0.1]]}/><Lights warm="#ffb36a"/>
  <Strait glow="#ffb36a"/><Bridge p={[0,0,-4.8]} s={1.05} trainX={0} roadDown/><Pair f={f}/>
  <group position={[0,13.1,-9]} scale={[Math.max(bK,0.01),Math.max(bK,0.01),1]}>
    <Board p={[0,0,0]} w={11.6} bg="#2e1808" frame="#ffb36a" lines={[{t:"ROAD SPAN ALREADY DOWN",s:66,c:"#ffb36a"},{t:"RAIL = LAST DIRECT LINK",s:62,c:"#ffffff"}]}/></group>
</>);};
/* S7 52.46-57.32 ceasefire calendar hero */
const S7=({t,f}:Ctx)=>{const bK=seg(t,52.65,53.2,Easing.out(Easing.back(1.7)));return(<>
  <Cam t={t} keys={camMove(52.46,57.32)} impacts={[[52.8,0.08]]}/><Lights warm="#c9d9ff"/>
  <Strait glow="#8ae8ff"/><Bridge p={[0,0,-6.2]} s={0.88} trainX={1.5} roadDown/>
  <group position={[0,0,-3.4]}><Box p={[0,3.2,0]} s={[5.8,6.4,0.4]} color="#f5f7fa" line={3}/>
    <Box p={[0,5.75,0.26]} s={[5.8,1.2,0.1]} color="#2a55c4" line={0}/>
    <Sign p={[0,3.1,0.35]} s={[5.0,2.4]} text="DEC 24" bg="#ffffff" fg="#101828" size={150} frame="#ffffff"/>
    {[-1.8,0,1.8].map(x=><Box key={x} p={[x,1.1,0.26]} s={[1.3,0.9,0.06]} color="#d8e2f2" line={1}/>)}</group>
  <Pair f={f}/>
  <group position={[0,13.1,-9]} scale={[Math.max(bK,0.01),Math.max(bK,0.01),1]}>
    <Board p={[0,0,0]} w={11.6} bg="#0d1b3e" frame="#8ae8ff" lines={[{t:"CEASEFIRES START DEC 24",s:62,c:"#8ae8ff"},{t:"HOLIDAY TRUCE DAYS AWAY",s:58,c:"#ffffff"}]}/></group>
</>);};
/* S8 57.32-67.82 payoff + A/B + brand */
const S8=({t,f}:Ctx)=>{const bK=seg(t,57.55,58.1,Easing.out(Easing.back(1.7)));const qK=seg(t,63.1,63.65,Easing.out(Easing.back(1.7)));const brandK=seg(t,66.4,66.95,Easing.out(Easing.back(1.7)));return(<>
  <Cam t={t} keys={camMove(57.32,67.82,2.2,-2.2)} impacts={[[57.7,0.1],[63.3,0.09]]}/><Lights warm="#ffe9c9"/>
  <Strait glow="#ffd36a"/><Bridge p={[0,0,-4.8]} s={1.05} trainX={0} roadDown/><Pair f={f}/>
  {t<63.1?<group position={[0,13.1,-9]} scale={[Math.max(bK,0.01),Math.max(bK,0.01),1]}>
    <Board p={[0,0,0]} w={11.6} bg="#0b0b18" frame="#ffd36a" lines={[{t:"CAN RUSSIA STILL SUPPLY",s:64,c:"#ffd36a"},{t:"CRIMEA AT ALL?",s:78,c:"#ffffff"}]}/></group>:null}
  {qK>0.02&&t<66.4?<group position={[0,13.1,-9]} scale={[qK,qK,1]}>
    <Board p={[0,0,0]} w={11.6} bg="#0b0b18" frame="#e5233a" lines={[{t:"BRIDGE FINISHED,",s:80,c:"#ff8a9a"},{t:"OR TRAINS BACK IN DAYS?",s:62,c:"#8affc1"}]}/></group>:null}
  {brandK>0.02?<group position={[0,10.4,-8.6]} scale={[brandK,brandK,1]}><Sign p={[0,0,0]} s={[8.6,0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c"/></group>:null}
</>);};
const CUTS=[0,7.36,18.09,26.32,39.45,44.17,52.46,57.32,67.82];
export const TdnV111: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#101c30">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#12233e" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#241c10" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#2c1414" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#10282c" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#2c1c10" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#12233e" trans="whip">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#101c30" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,211,106,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
