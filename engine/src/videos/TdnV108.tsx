
// TDN v108 — 43 POLICE HURT: Netanyahu street fight Tel Aviv, Eisenkot 10-day gov.
// Police: 43 officers injured (13 hospital), 45 arrested Sat night 19 Dec 2026,
// Ayalon Hwy blocked, stones/pyrotechnics/bonfires; medics evacuated 34 incl 9
// officers. Eisenkot Sun: "We will not surrender to violence". Golan incitement
// accusation = allegation, disputed by supporters. Neutral, no graphic violence.
// Sources: The Times 20 Dec 2026; CNN 19-20 Dec 2026. Verified 21 Dec 2026.
// 9:16 720x1280 30fps native, 2059 frames (68.61s). HQ-30 visual: hero object,
// fg/mg/bg depth, moving camera every scene, key+rim (Lights), no board-only.
// CUTS=[0,7.21,13.51,24.55,32.64,44.77,52.08,60.03,68.61]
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
/* night Tel Aviv skyline: lit towers bg, highway mid, cones/barriers fg */
const Skyline = ({ glow }: { glow: string }) => (<>
  <Floor kind="tile" a="#232338" b="#1a1a2c" unit={2.6} w={60} d={52} />
  {[-11,-7.5,-4,0,4,7.5,11].map((x,i)=>{const h=[9,12,8,13,9.5,11,8.5][i];return <group key={x}>
    <Box p={[x,h/2,-11]} s={[3.1,h,0.6]} color={i%2?"#2c3550":"#242e48"} line={1}/>
    {[0.25,0.45,0.65,0.85].map(k=><Box key={k} p={[x,h*k,-10.65]} s={[2.2,0.28,0.06]} color="#ffd36a" line={0}/>)}
  </group>;})}
  <Glow p={[0,9,-9.5]} r={4.6} color={glow} o={0.3} />
  <Box p={[0,0.06,-3]} s={[30,0.12,5.5]} color="#33334a" line={0}/>
  {[-9,-5,-1,3,7,11].map(x=><Box key={x} p={[x,0.16,-3]} s={[2.2,0.06,0.35]} color="#f5f7fa" line={0}/>)}
</>);
const Barriers = () => (<>{[-7.5,-2.5,2.5,7.5].map(x=><group key={x} position={[x,0,1.6]}>
  <Box p={[0,1.5,0]} s={[4.4,0.28,0.18]} color="#c8d2e8" line={2}/>
  <Box p={[0,0.8,0]} s={[4.4,0.22,0.16]} color="#8a96b8" line={2}/>
  {[-2,-1,0,1,2].map(i=><Box key={i} p={[i,0.85,0]} s={[0.14,1.7,0.14]} color="#aab7dc" line={1}/>)}
</group>)}</>);
const Cones = () => (<>{[-6,6].map(x=><group key={x} position={[x,0,3.2]}>
  <Cyl p={[0,0.65,0]} rt={0.16} h={1.3} color="#ff7a2a"/><Box p={[0,0.72,0.3]} s={[0.55,0.3,0.06]} color="#ffffff" line={0}/>
  <Box p={[0,0.06,0]} s={[1.0,0.12,1.0]} color="#d95a12" line={1}/></group>)}</>);
/* giant police shield hero with procedural panel + star marking */
const Shield = ({ p, s = 1 }: { p: V3; s?: number }) => (<group position={p} scale={[s,s,s]}>
  <Box p={[0,2.6,0]} s={[4.6,5.2,0.35]} color="#1d3a8c" line={3}/>
  <Box p={[0,2.6,0.22]} s={[3.9,4.5,0.08]} color="#2a55c4" line={2}/>
  <Box p={[0,4.35,0.3]} s={[3.9,0.7,0.06]} color="#ffd36a" line={0}/>
  <Ball p={[0,2.9,0.42]} r={0.85} color="#f5f7fa"/>
  <Sign p={[0,2.9,0.55]} s={[1.4,1.0]} text="★" bg="#f5f7fa" fg="#1d3a8c" size={170} frame="#f5f7fa"/>
  {[1.55,1.05].map(y=><Box key={y} p={[0,y,0.3]} s={[3.2,0.3,0.06]} color="#8ae8ff" line={0}/>)}
</group>);
const neta: Look = { skin:"#e8b98d", body:"#23232e", outfit:"suit", tie:"#2a55c4", hair:"short", hairColor:"#c9c9c9", shoe:"#0c0c12" };
const eisen: Look = { skin:"#f2c894", body:"#1d2f6e", outfit:"suit", tie:"#ffd36a", hair:"short", hairColor:"#e8e0d0", shoe:"#0c0c12" };
const cop: Look = { skin:"#d9a06a", body:"#1d3a8c", outfit:"shirt", hair:"short", hairColor:"#23232e", shoe:"#0c0c12" };
const crowdA: Look = { skin:"#e8b98d", body:"#8c2a2a", outfit:"shirt", hair:"short", hairColor:"#2c2c38", shoe:"#1b1b2a" };
const crowdB: Look = { skin:"#f2c894", body:"#24503a", outfit:"shirt", hair:"short", hairColor:"#5a3a1a", shoe:"#1b1b2a" };
const medic: Look = { skin:"#d9a06a", body:"#f5f7fa", outfit:"shirt", hair:"short", hairColor:"#23232e", shoe:"#1b1b2a" };
const camMove = (a:number,b:number,x0=-2.2,x1=2.2):Key[]=>[
  {t:a,pos:[x0,5.2,16.2],look:[0,4.1,-5],fov:60},
  {t:(a+b)/2,pos:[0,4.4,14.2],look:[0,4.0,-5],fov:57},
  {t:b,pos:[x1,4.9,15.4],look:[0,4.1,-5],fov:59},
];
const Crowd = ({f}:{f:number})=>(<>
  <Person p={[-5.4,0,-1.2]} h={3.9} look={crowdA} f={f} pose={{mood:"worry",arms:"point",armK:0.9,armR:[0.9,0.6],lookX:0.5}}/>
  <Person p={[5.4,0,-1.2]} h={3.9} look={crowdB} f={f} pose={{mood:"worry",arms:"point",armK:0.9,armR:[-0.9,0.6],lookX:-0.5}}/>
  <Person p={[-8.2,0,-3.4]} h={3.7} look={crowdB} f={f} pose={{mood:"deadpan",arms:"down"}}/>
  <Person p={[8.2,0,-3.4]} h={3.7} look={crowdA} f={f} pose={{mood:"deadpan",arms:"down"}}/>
</>);
/* S1 0-7.21 HOOK shield hero */
const S1=({t,f}:Ctx)=>{const bK=seg(t,0,0.35,Easing.out(Easing.back(1.7)));const sK=seg(t,2.6,3.15,Easing.out(Easing.back(1.7)));return(<>
  <Cam t={t} keys={camMove(0,7.21)} impacts={[[0.15,0.1],[2.7,0.09]]}/><Lights warm="#ffe9c9"/>
  <Skyline glow="#e5233a"/><Shield p={[0,0,-4.6]} s={1.15}/>
  <Person p={[-4.6,0,-1.6]} h={3.95} look={cop} f={f} pose={{mood:"worry",arms:"down",lookX:0.5,nerv:0.3}}/>
  <Person p={[4.6,0,-1.6]} h={3.95} look={neta} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[-0.9,0.5],lookX:-0.5}}/>
  <Barriers/><Cones/>
  <group position={[0,13.6,-11]} scale={[Math.max(bK,0.01),Math.max(bK,0.01),1]}>
    <Board p={[0,0,0]} w={13.6} bg="#0b0b18" frame="#e5233a" lines={[{t:"43 POLICE HURT",s:118,c:"#ff8a9a"},{t:"45 ARRESTED — NETANYAHU",s:66,c:"#ffffff"}]}/></group>
  {sK>0.02?<group position={[0,10.1,-10.2]} scale={[sK,sK,1]}><Sign p={[0,0,0]} s={[12.2,0.95]} text="FIGHT MOVES TO TEL AVIV STREETS" bg="#0b0b18" fg="#ffd36a" size={58} frame="#ffd36a"/></group>:null}
</>);};
/* S2 7.21-13.51 rally vs 10-day gov, giant calendar hero */
const S2=({t,f}:Ctx)=>{const bK=seg(t,7.4,7.95,Easing.out(Easing.back(1.7)));return(<>
  <Cam t={t} keys={camMove(7.21,13.51,2.2,-2.2)} impacts={[[7.5,0.08]]}/><Lights warm="#c9d9ff"/>
  <Skyline glow="#8ae8ff"/>
  <group position={[0,0,-5.2]}><Box p={[0,3.4,0]} s={[6.4,6.8,0.4]} color="#f5f7fa" line={3}/>
    <Box p={[0,6.1,0.26]} s={[6.4,1.3,0.1]} color="#e5233a" line={0}/>
    <Sign p={[0,3.2,0.35]} s={[5.6,2.4]} text="10 DAYS" bg="#ffffff" fg="#101828" size={150} frame="#ffffff"/>
    {[ -2.4,-1.2,0,1.2,2.4].map(x=><Box key={x} p={[x,1.15,0.26]} s={[0.85,0.85,0.06]} color="#d8e2f2" line={1}/>)}</group>
  <Crowd f={f}/><Barriers/>
  <group position={[0,13.6,-11]} scale={[Math.max(bK,0.01),Math.max(bK,0.01),1]}>
    <Board p={[0,0,0]} w={13.4} bg="#0d1b3e" frame="#8ae8ff" lines={[{t:"THOUSANDS RALLY",s:92,c:"#8ae8ff"},{t:"VS EISENKOT — 10-DAY GOVERNMENT",s:52,c:"#ffffff"}]}/></group>
</>);};
/* S3 13.51-24.55 highway blocked, water-cannon truck hero */
const S3=({t,f}:Ctx)=>{const bK=seg(t,13.7,14.25,Easing.out(Easing.back(1.7)));const sK=seg(t,20.9,21.45,Easing.out(Easing.back(1.7)));
  const spray=clamp((t-20.9)/1.2);return(<>
  <Cam t={t} keys={camMove(13.51,24.55)} impacts={[[13.8,0.09],[21.0,0.09]]}/><Lights warm="#ffd9a8"/>
  <Skyline glow="#ffb36a"/>
  <group position={[0,0,-5.4]}><Box p={[0,2.5,0]} s={[9.6,3.4,2.6]} color="#2a55c4" line={3}/>
    <Box p={[3.9,3.6,0.4]} s={[2.6,1.9,2.4]} color="#1d3a8c" line={2}/>
    <Box p={[3.9,4.15,1.65]} s={[2.0,0.9,0.08]} color="#8ae8ff" line={1}/>
    <Cyl p={[-1.6,4.9,0]} rt={0.85} h={4.6} color="#c8d2e8"/>
    <group position={[1.8,5.4,0.6]} rotation={[0,0,-0.7]}><Cyl p={[0,0,0]} rt={0.32} h={2.6} color="#ffd36a"/></group>
    {[-3.4,0,3.4].map(x=><group key={x}><Cyl p={[x,0.95,1.35]} rt={0.95} h={0.5} color="#14141c"/><Ball p={[x,0.95,1.65]} r={0.42} color="#8a96b8"/></group>)}
    <Sign p={[-1.4,2.6,1.38]} s={[5.2,1.0]} text="POLICE" bg="#ffffff" fg="#1d3a8c" size={110} frame="#ffffff"/>
    {spray>0.02?<group position={[4.6,6.2,0.8]} rotation={[0,0,0.85]} scale={[spray,spray,1]}>
      <Cyl p={[0,2.6,0]} rt={0.55} h={5.4} color="#8ae8ff"/></group>:null}</group>
  <Crowd f={f}/><Barriers/><Cones/>
  {t<20.9?<group position={[0,13.6,-11]} scale={[Math.max(bK,0.01),Math.max(bK,0.01),1]}>
    <Board p={[0,0,0]} w={13.4} bg="#2e1808" frame="#ffb36a" lines={[{t:"AYALON HIGHWAY BLOCKED",s:74,c:"#ffb36a"},{t:"STONES • PYROTECHNICS • BONFIRES",s:50,c:"#ffffff"}]}/></group>:null}
  {sK>0.02?<group position={[0,13.6,-11]} scale={[sK,sK,1]}>
    <Board p={[0,0,0]} w={13.2} bg="#0d2a3e" frame="#8ae8ff" lines={[{t:"WATER CANNON + TEAR GAS",s:72,c:"#8ae8ff"},{t:"CROWDS PUSHED BACK",s:60,c:"#ffffff"}]}/></group>:null}
</>);};
/* S4 24.55-32.64 ambulance hero, tallies attributed */
const S4=({t,f}:Ctx)=>{const bK=seg(t,24.75,25.3,Easing.out(Easing.back(1.7)));const sK=seg(t,28.5,29.05,Easing.out(Easing.back(1.7)));return(<>
  <Cam t={t} keys={camMove(24.55,32.64,2.2,-2.2)} impacts={[[24.9,0.08],[28.7,0.08]]}/><Lights warm="#c9fff6"/>
  <Skyline glow="#25f4ee"/>
  <group position={[0,0,-5.4]}><Box p={[-0.9,2.9,0]} s={[7.6,3.9,2.7]} color="#f5f7fa" line={3}/>
    <Box p={[3.9,2.25,0.2]} s={[2.2,2.6,2.5]} color="#e8eef8" line={2}/>
    <Box p={[3.9,3.15,1.5]} s={[1.7,0.95,0.08]} color="#8ae8ff" line={1}/>
    <Box p={[-0.9,2.15,1.4]} s={[7.6,0.65,0.06]} color="#e5233a" line={0}/>
    <Sign p={[-0.9,3.95,1.42]} s={[2.2,1.5]} text="✚" bg="#ffffff" fg="#e5233a" size={190} frame="#ffffff"/>
    {[-3.2,0.4,3.7].map(x=><group key={x}><Cyl p={[x,0.9,1.4]} rt={0.9} h={0.5} color="#14141c"/><Ball p={[x,0.9,1.7]} r={0.4} color="#8a96b8"/></group>)}
    <Ball p={[-3.6,5.25,0.9]} r={0.34} color="#e5233a"/><Ball p={[1.8,5.25,0.9]} r={0.34} color="#2a55c4"/></group>
  <Person p={[-5.6,0,-1.4]} h={3.9} look={medic} f={f} pose={{mood:"worry",arms:"point",armK:0.8,armR:[0.9,0.4],lookX:0.5}}/>
  <Person p={[5.6,0,-1.4]} h={3.9} look={cop} f={f} pose={{mood:"worry",arms:"down",lookX:-0.5,nerv:0.3}}/>
  <Barriers/>
  {t<28.5?<group position={[0,13.6,-11]} scale={[Math.max(bK,0.01),Math.max(bK,0.01),1]}>
    <Board p={[0,0,0]} w={13.4} bg="#0b2a30" frame="#25f4ee" lines={[{t:"MEDICS: 34 EVACUATED",s:80,c:"#8ae8ff"},{t:"INCLUDING 9 OFFICERS",s:60,c:"#ffffff"}]}/></group>:null}
  {sK>0.02?<group position={[0,13.6,-11]} scale={[sK,sK,1]}>
    <Board p={[0,0,0]} w={13.4} bg="#2e0d18" frame="#e5233a" lines={[{t:"POLICE: 43 OFFICERS HURT",s:74,c:"#ff8a9a"},{t:"13 TAKEN TO HOSPITAL",s:62,c:"#ffffff"}]}/></group>:null}
</>);};
/* S5 32.64-44.77 parliament hero, Dec 10, video call */
const S5=({t,f}:Ctx)=>{const bK=seg(t,32.85,33.4,Easing.out(Easing.back(1.7)));const sK=seg(t,40.0,40.55,Easing.out(Easing.back(1.7)));return(<>
  <Cam t={t} keys={camMove(32.64,44.77)} impacts={[[33.0,0.09],[40.2,0.09]]}/><Lights warm="#ffe9c9"/>
  <Skyline glow="#ffd36a"/>
  <group position={[0,0,-6]}><Box p={[0,2.2,0]} s={[12.5,4.4,1.2]} color="#c9b896" line={3}/>
    <Box p={[0,4.85,0]} s={[13.4,0.9,1.6]} color="#8a6e42" line={2}/>
    {[-5,-3,-1,1,3,5].map(x=><Box key={x} p={[x,2.2,0.75]} s={[0.85,4.4,0.5]} color="#e8dcc0" line={2}/>)}
    <Box p={[0,0.35,0.9]} s={[13.8,0.7,2.4]} color="#a88c5c" line={2}/>
    <Sign p={[0,6.15,0.4]} s={[7.6,1.0]} text="KNESSET" bg="#101828" fg="#ffd36a" size={105} frame="#ffd36a"/></group>
  <Person p={[-5.2,0,-1.8]} h={3.95} look={neta} f={f} pose={{mood:"deadpan",arms:"down",lookX:0.5}}/>
  <Person p={[5.2,0,-1.8]} h={3.95} look={eisen} f={f} pose={{mood:"deadpan",arms:"point",armK:0.8,armR:[-0.9,0.4],lookX:-0.5}}/>
  <Barriers/>
  {t<40?<group position={[0,13.6,-11]} scale={[Math.max(bK,0.01),Math.max(bK,0.01),1]}>
    <Board p={[0,0,0]} w={13.4} bg="#2e2408" frame="#ffd36a" lines={[{t:"DEC 10: NETANYAHU OUT",s:80,c:"#ffd36a"},{t:"EISENKOT COALITION TAKES OFFICE",s:52,c:"#ffffff"}]}/></group>:null}
  {sK>0.02?<group position={[0,13.6,-11]} scale={[sK,sK,1]}>
    <Board p={[0,0,0]} w={13.4} bg="#0b0b18" frame="#e5233a" lines={[{t:"BY VIDEO: KEEP PROTESTING",s:72,c:"#ff8a9a"},{t:"UNTIL THIS GOVERNMENT FALLS",s:56,c:"#ffffff"}]}/></group>:null}
</>);};
/* S6 44.77-52.08 accusation, giant megaphone hero */
const S6=({t,f}:Ctx)=>{const bK=seg(t,45.0,45.55,Easing.out(Easing.back(1.7)));return(<>
  <Cam t={t} keys={camMove(44.77,52.08,2.2,-2.2)} impacts={[[45.1,0.09]]}/><Lights warm="#ffd9d9"/>
  <Skyline glow="#e5233a"/>
  <group position={[0,4.4,-5.2]} rotation={[0,0,-0.35]}>
    <Cyl p={[0,0,0]} rt={2.5} h={5.2} color="#e5233a"/>
    <Cyl p={[0,2.75,0]} rt={2.75} h={0.5} color="#ffd36a"/>
    <Cyl p={[0,-3.1,0]} rt={0.55} h={1.6} color="#8a96b8"/>
    <Sign p={[0,0.4,2.35]} s={[3.4,1.1]} text="ACCUSED" bg="#ffffff" fg="#e5233a" size={105} frame="#ffffff"/></group>
  <Person p={[-5.4,0,-1.6]} h={3.95} look={cop} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:0.5}}/>
  <Person p={[5.4,0,-1.6]} h={3.95} look={neta} f={f} pose={{mood:"worry",arms:"down",lookX:-0.5,nerv:0.25}}/>
  <Barriers/><Cones/>
  <group position={[0,13.6,-11]} scale={[Math.max(bK,0.01),Math.max(bK,0.01),1]}>
    <Board p={[0,0,0]} w={13.6} bg="#2e0d18" frame="#e5233a" lines={[{t:"GOLAN ACCUSES NETANYAHU",s:70,c:"#ff8a9a"},{t:"INCITING VIOLENCE — SUPPORTERS DISPUTE IT",s:44,c:"#ffffff"}]}/></group>
</>);};
/* S7 52.08-60.03 Eisenkot podium hero + quote payoff */
const S7=({t,f}:Ctx)=>{const bK=seg(t,54.3,54.85,Easing.out(Easing.back(1.7)));return(<>
  <Cam t={t} keys={camMove(52.08,60.03)} impacts={[[54.5,0.1]]}/><Lights warm="#c9d9ff"/>
  <Skyline glow="#2a55c4"/>
  <group position={[0,0,-4.8]}><Box p={[0,1.9,0]} s={[4.6,3.8,1.6]} color="#1d2f6e" line={3}/>
    <Box p={[0,3.95,0]} s={[5.4,0.35,2.0]} color="#ffd36a" line={2}/>
    <Sign p={[0,2.1,0.85]} s={[3.6,1.3]} text="★" bg="#1d2f6e" fg="#ffd36a" size={190} frame="#1d2f6e"/>
    {[-1.6,0,1.6].map(x=><group key={x}><Cyl p={[x,4.75,0.5]} rt={0.09} h={1.3} color="#14141c"/><Ball p={[x,5.5,0.5]} r={0.3} color="#23232e"/></group>)}</group>
  <Person p={[0,3.1,-5.6]} h={4.1} look={eisen} f={f} pose={{mood:"deadpan",arms:"point",armK:0.85,armR:[0.9,0.35]}}/>
  <Person p={[-5.6,0,-1.8]} h={3.85} look={cop} f={f} pose={{mood:"deadpan",arms:"down",lookX:0.5}}/>
  <Person p={[5.6,0,-1.8]} h={3.85} look={cop} f={f} pose={{mood:"deadpan",arms:"down",lookX:-0.5}}/>
  <Barriers/>
  {t<54.3?<Sign p={[0,13.5,-11]} s={[12.4,0.95]} text="SUNDAY: EISENKOT ANSWERS" bg="#0b0b18" fg="#8ae8ff" size={62} frame="#25f4ee"/>:null}
  {bK>0.02?<group position={[0,13.6,-11]} scale={[bK,bK,1]}>
    <Board p={[0,0,0]} w={13.6} bg="#0d1b3e" frame="#ffd36a" lines={[{t:"“WE WILL NOT SURRENDER",s:76,c:"#ffd36a"},{t:"TO VIOLENCE” — EISENKOT",s:72,c:"#ffffff"}]}/></group>:null}
</>);};
/* S8 60.03-68.61 payoff split street + A/B + brand */
const S8=({t,f}:Ctx)=>{const bK=seg(t,60.25,60.8,Easing.out(Easing.back(1.7)));const qK=seg(t,63.3,63.85,Easing.out(Easing.back(1.7)));const brandK=seg(t,67.2,67.75,Easing.out(Easing.back(1.7)));return(<>
  <Cam t={t} keys={camMove(60.03,68.61,2.2,-2.2)} impacts={[[60.4,0.1],[63.5,0.09]]}/><Lights warm="#ffe9c9"/>
  <Skyline glow="#ffd36a"/><Shield p={[-4.4,0,-5]} s={0.92}/>
  <group position={[4.4,0,-5]}><Box p={[0,3.3,0]} s={[5.6,6.6,0.4]} color="#f5f7fa" line={3}/>
    <Box p={[0,5.9,0.26]} s={[5.6,1.2,0.1]} color="#e5233a" line={0}/>
    <Sign p={[0,3.1,0.35]} s={[4.8,2.2]} text="DAY 10" bg="#ffffff" fg="#101828" size={145} frame="#ffffff"/></group>
  <Person p={[-4.8,0,-1.6]} h={3.95} look={neta} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[0.9,0.5],lookX:0.5}}/>
  <Person p={[4.8,0,-1.6]} h={3.95} look={eisen} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[-0.9,0.5],lookX:-0.5}}/>
  <Barriers/><Cones/>
  {t<63.3?<group position={[0,13.6,-11]} scale={[Math.max(bK,0.01),Math.max(bK,0.01),1]}>
    <Board p={[0,0,0]} w={13.6} bg="#0b0b18" frame="#ffd36a" lines={[{t:"NOT JUST AN ELECTION LOSS",s:70,c:"#ffd36a"},{t:"WHO REALLY GOVERNS ISRAEL?",s:66,c:"#ffffff"}]}/></group>:null}
  {qK>0.02&&t<67.2?<group position={[0,13.6,-11]} scale={[qK,qK,1]}>
    <Board p={[0,0,0]} w={13.6} bg="#0b0b18" frame="#e5233a" lines={[{t:"CALL SUPPORTERS HOME,",s:74,c:"#8affc1"},{t:"OR PROTEST UNTIL HE FALLS?",s:66,c:"#ffd36a"}]}/></group>:null}
  {brandK>0.02?<group position={[0,10.6,-9.4]} scale={[brandK,brandK,1]}><Sign p={[0,0,0]} s={[8.6,0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c"/></group>:null}
</>);};
const CUTS=[0,7.21,13.51,24.55,32.64,44.77,52.08,60.03,68.61];
export const TdnV108: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1a1a2c">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#16223e" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#2c1c1c" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1a2c2c" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#341c12" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#2c1414" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#16223e" trans="whip">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#1a1a2c" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,211,106,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
