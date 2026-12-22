// TDN v112 — 7-5: Messi hat-trick + Tevez 4 goals, farewell night La Bombonera.
// Exhibition framing mandatory: "Adios Apache" goodbye match, not a competitive
// final, no official record, winning team name NOT claimed (sources differ).
// Safe facts: 7-5, Tevez 4, Messi hat-trick (opener, header from Aguero cross,
// chip third for 5-3), Tevez early goal then Maradona No.10 shirt tribute,
// Palermo 3 penalty attempts vs Buffon, Giggs chip from Evra assist.
// Sources: TNT Sports; TBS News (ESPN); USA Today 20 Dec 2026. Verified 22 Dec.
// 9:16 720x1280 30fps native, 1923 frames (64.11s). HQ-30 visual: hero stadium/
// players/jersey, fg/mg/bg depth, moving camera every scene, key+rim (Lights).
// CUTS=[0,7.03,13.59,19.77,25.18,30.49,36.75,48.96,64.11]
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
/* La Bombonera night: steep tiered stands bg, floodlights, striped pitch, goal */
const Stadium = ({ glow, confetti = false, t = 0 }: { glow: string; confetti?: boolean; t?: number }) => (<>
  <Floor kind="tile" a="#1e7a3a" b="#176331" unit={4.6} w={64} d={54} />
  {/* pitch stripes + centre circle markings */}
  {[-7.2,-2.4,2.4,7.2].map(x=><Box key={x} p={[x,0.05,-2]} s={[2.4,0.06,18]} color="#2a9a4c" line={0}/>)}
  <Box p={[0,0.07,3.4]} s={[18,0.08,0.3]} color="#ffffff" line={0}/>
  {/* steep stands: three tiers with crowd dots + blue/yellow bands */}
  {[0,1,2].map(i=><group key={i}>
    <Box p={[0,3.4+i*2.6,-13-i*1.6]} s={[30,2.5,1.2]} color={["#123a7a","#0e2f66","#123a7a"][i]} line={2}/>
    <Box p={[0,4.35+i*2.6,-12.35-i*1.6]} s={[30,0.55,0.15]} color="#ffd36a" line={0}/>
    {[-13,-10,-7,-4,-1,2,5,8,11,13.5].map((x,j)=><Ball key={j} p={[x+(j%2)*0.7,3.6+i*2.6,-12.3-i*1.6]} r={0.34} color={["#f5f7fa","#8ae8ff","#ffd36a","#ff8a9a"][(j+i)%4]}/>)}
  </group>)}
  {/* floodlight pylons */}
  {[-11,11].map(x=><group key={x} position={[x,0,-9]}>
    <Cyl p={[0,5.5,0]} rt={0.22} h={11} color="#3a4a6e"/>
    <Box p={[0,11.3,0]} s={[2.6,1.5,0.4]} color="#101828" line={2}/>
    {[-0.8,0,0.8].map(dx=><Ball key={dx} p={[dx,11.3,0.35]} r={0.34} color="#fff6d8"/>)}
  </group>)}
  <Glow p={[0,10.5,-10]} r={5.2} color={glow} o={0.3} />
  {/* goal frame midground */}
  <group position={[0,0,-7.5]}>
    {[-3.6,3.6].map(x=><Cyl key={x} p={[x,1.9,0]} rt={0.14} h={3.8} color="#ffffff"/>)}
    <group position={[0,3.8,0]} rotation={[0,0,Math.PI/2]}><Cyl p={[0,0,0]} rt={0.14} h={7.5} color="#ffffff"/></group>
    {[-2.4,-1.2,0,1.2,2.4].map(x=><Box key={x} p={[x,1.9,-0.8]} s={[0.05,3.6,0.05]} color="#c8d2e8" line={0}/>)}
    {[1,2,3].map(y=><Box key={y} p={[0,y,-0.8]} s={[7.2,0.05,0.05]} color="#c8d2e8" line={0}/>)}
  </group>
  {/* corner flags fg */}
  {[-7.5,7.5].map(x=><group key={x} position={[x,0,2.8]}>
    <Cyl p={[0,1.1,0]} rt={0.07} h={2.2} color="#ffffff"/>
    <Box p={[x<0?0.45:-0.45,1.95,0]} s={[0.9,0.55,0.06]} color="#ffd36a" line={1}/></group>)}
  {confetti ? Array.from({length:26}).map((_,i)=>{
    const x=-9+((i*37)%18), y=12-((t*1.4+i*1.7)%11), z=-4-(i%5);
    return <Box key={i} p={[x,y,z]} s={[0.32,0.2,0.05]} color={["#ffd36a","#8ae8ff","#f5f7fa","#ff8a9a"][i%4]} line={0}/>;
  }) : null}
</>);
/* giant football hero with pentagon patches */
const BigBall = ({ p, r = 1.5, spin = 0 }: { p: V3; r?: number; spin?: number }) => (
  <group position={p} rotation={[spin*0.4, spin, 0]}>
    <Ball p={[0,0,0]} r={r} color="#f5f7fa"/>
    {[[0,0.55,0.83],[0.8,-0.3,0.52],[-0.8,-0.3,0.52],[0.45,0.75,-0.5],[-0.45,-0.8,-0.4]].map((d,i)=>
      <Ball key={i} p={[d[0]*r,d[1]*r,d[2]*r]} r={r*0.34} color="#14141c"/>)}
  </group>
);
const messi: Look = { skin:"#e8b98d", body:"#8ae8ff", outfit:"shirt", hair:"short", hairColor:"#2c1c10", shoe:"#0c0c12" };
const tevez: Look = { skin:"#d9a06a", body:"#123a7a", outfit:"shirt", hair:"short", hairColor:"#14141c", shoe:"#0c0c12" };
const legend: Look = { skin:"#f2c894", body:"#e5233a", outfit:"shirt", hair:"short", hairColor:"#4a4a4a", shoe:"#0c0c12" };
const keeper: Look = { skin:"#e8b98d", body:"#ffb36a", outfit:"shirt", hair:"short", hairColor:"#23232e", shoe:"#0c0c12" };
const camMove = (a:number,b:number,x0=-2.2,x1=2.2):Key[]=>[
  {t:a,pos:[x0,5.4,16.4],look:[0,4.6,-5],fov:60},
  {t:(a+b)/2,pos:[0,4.6,14.4],look:[0,4.4,-5],fov:57},
  {t:b,pos:[x1,5.1,15.6],look:[0,4.6,-5],fov:59},
];
const Pair = ({f, mood="joy"}:{f:number; mood?:string})=>(<>
  <Person p={[-3.5,0,0.5]} h={4.15} look={messi} f={f} pose={{mood,arms:"point",armK:0.85,armR:[0.9,0.6],lookX:0.5}}/>
  <Person p={[3.5,0,0.5]} h={4.15} look={tevez} f={f} pose={{mood,arms:"point",armK:0.85,armR:[-0.9,0.6],lookX:-0.5}}/>
</>);
/* S1 0-7.03 HOOK 7-5 stadium hero, ball centre, Messi/Tevez flanking */
const S1=({t,f}:Ctx)=>{const bK=seg(t,0,0.35,Easing.out(Easing.back(1.7)));const sK=seg(t,4.6,5.15,Easing.out(Easing.back(1.7)));return(<>
  <Cam t={t} keys={camMove(0,7.03)} impacts={[[0.15,0.1],[4.8,0.09]]}/><Lights warm="#ffe9c9"/>
  <Stadium glow="#ffd36a" confetti t={t}/><BigBall p={[0,2.1,-3.2]} r={1.65} spin={t*0.7}/><Pair f={f}/>
  <group position={[0,13.1,-9]} scale={[Math.max(bK,0.01),Math.max(bK,0.01),1]}>
    <Board p={[0,0,0]} w={11.8} bg="#0b0b18" frame="#ffd36a" lines={[{t:"7-5  MESSI HAT-TRICK",s:78,c:"#8ae8ff"},{t:"TEVEZ SCORES FOUR",s:72,c:"#ffd36a"}]}/></group>
  {sK>0.02?<group position={[0,10.15,-8.6]} scale={[sK,sK,1]}><Sign p={[0,0,0]} s={[11.2,0.95]} text="FAREWELL NIGHT — LA BOMBONERA" bg="#0b0b18" fg="#ffffff" size={54} frame="#ffd36a"/></group>:null}
</>);};
/* S2 7.03-13.59 Adios Apache exhibition, legends line */
const S2=({t,f}:Ctx)=>{const bK=seg(t,7.25,7.8,Easing.out(Easing.back(1.7)));const sK=seg(t,10.6,11.15,Easing.out(Easing.back(1.7)));return(<>
  <Cam t={t} keys={camMove(7.03,13.59,2.2,-2.2)} impacts={[[7.45,0.08],[10.8,0.08]]}/><Lights warm="#c9d9ff"/>
  <Stadium glow="#8ae8ff" confetti t={t}/>
  <Person p={[-3.8,0,0.5]} h={3.9} look={legend} f={f} pose={{mood:"joy",arms:"point",armK:0.8,armR:[0.9,0.5],lookX:0.5}}/>
  <Person p={[0,0,0.2]} h={4.15} look={tevez} f={f} pose={{mood:"joy",arms:"point",armK:0.9,armR:[0.4,1],lookX:0}}/>
  <Person p={[3.8,0,0.5]} h={3.9} look={messi} f={f} pose={{mood:"joy",arms:"point",armK:0.8,armR:[-0.9,0.5],lookX:-0.5}}/>
  <BigBall p={[0,0.85,2.6]} r={0.85} spin={t*0.5}/>
  <group position={[0,13.1,-9]} scale={[Math.max(bK,0.01),Math.max(bK,0.01),1]}>
    <Board p={[0,0,0]} w={11.6} bg="#0d1b3e" frame="#8ae8ff" lines={[{t:"ADIOS APACHE",s:96,c:"#ffd36a"},{t:"TEVEZ'S GOODBYE MATCH",s:58,c:"#ffffff"}]}/></group>
  {sK>0.02?<group position={[0,10.15,-8.6]} scale={[sK,sK,1]}><Sign p={[0,0,0]} s={[11.2,0.95]} text="EXHIBITION — PACKED WITH LEGENDS" bg="#0b0b18" fg="#8ae8ff" size={52} frame="#8ae8ff"/></group>:null}
</>);};
/* S3 13.59-19.77 Messi three goals: opener, header, chip 5-3 */
const S3=({t,f}:Ctx)=>{const bK=seg(t,13.8,14.35,Easing.out(Easing.back(1.7)));
  const arc=clamp((t-16.6)/1.1);const bx=lerp(-3.4,0.6,arc),by=2.2+Math.sin(arc*Math.PI)*3.4-arc*0.6;return(<>
  <Cam t={t} keys={camMove(13.59,19.77)} impacts={[[14,0.09],[17.7,0.09]]}/><Lights warm="#ffe9c9"/>
  <Stadium glow="#8ae8ff"/>
  <Person p={[-3.5,0,0.5]} h={4.2} look={messi} f={f} pose={{mood:"joy",arms:"point",armK:0.9,armR:[0.9,0.8],lookX:0.5}}/>
  <Person p={[3.6,0,0.5]} h={4.1} look={keeper} f={f} pose={{mood:"worry",arms:"point",armK:0.85,armR:[-0.9,0.7],lookX:-0.5,nerv:0.3}}/>
  <BigBall p={[bx,by,-3.4]} r={1.15} spin={t*1.4}/>
  {["1","2","3"].map((n,i)=><group key={n} position={[-3.4+i*3.4,7.6,-6.4]}>
    <Sign p={[0,0,0]} s={[1.7,1.7]} text={n} bg={t>15+i*1.1?"#8ae8ff":"#3a4a6e"} fg="#101828" size={150} frame="#101828"/></group>)}
  <group position={[0,13.1,-9]} scale={[Math.max(bK,0.01),Math.max(bK,0.01),1]}>
    <Board p={[0,0,0]} w={11.6} bg="#082a3e" frame="#8ae8ff" lines={[{t:"MESSI: OPENER, HEADER,",s:62,c:"#8ae8ff"},{t:"THEN A CHIP — 5-3",s:70,c:"#ffffff"}]}/></group>
</>);};
/* S4 19.77-25.18 Giggs chip, Evra assist */
const S4=({t,f}:Ctx)=>{const bK=seg(t,20,20.55,Easing.out(Easing.back(1.7)));
  const arc=clamp((t-20.6)/1.6);const bx=lerp(-3.6,1.2,arc),by=1.6+Math.sin(arc*Math.PI)*4.2;return(<>
  <Cam t={t} keys={camMove(19.77,25.18,2.2,-2.2)} impacts={[[20.2,0.09]]}/><Lights warm="#ffd9d9"/>
  <Stadium glow="#e5233a"/>
  <Person p={[-3.5,0,0.5]} h={4.15} look={legend} f={f} pose={{mood:"joy",arms:"point",armK:0.9,armR:[0.9,0.7],lookX:0.5}}/>
  <Person p={[3.6,0,0.5]} h={4.1} look={keeper} f={f} pose={{mood:"worry",arms:"down",lookX:-0.5,nerv:0.3}}/>
  <BigBall p={[bx,by,-3.6]} r={1.05} spin={t*1.2}/>
  <group position={[0,13.1,-9]} scale={[Math.max(bK,0.01),Math.max(bK,0.01),1]}>
    <Board p={[0,0,0]} w={11.6} bg="#2e0d14" frame="#ff8a9a" lines={[{t:"GIGGS CHIPS IN TOO",s:74,c:"#ff8a9a"},{t:"EVRA WITH THE ASSIST",s:60,c:"#ffffff"}]}/></group>
</>);};
/* S5 25.18-30.49 Tevez early goal, Maradona No.10 shirt hero */
const S5=({t,f}:Ctx)=>{const bK=seg(t,25.4,25.95,Easing.out(Easing.back(1.7)));const jK=seg(t,26.9,27.6,Easing.out(Easing.back(1.5)));return(<>
  <Cam t={t} keys={camMove(25.18,30.49)} impacts={[[25.6,0.09],[27.2,0.1]]}/><Lights warm="#ffe9c9"/>
  <Stadium glow="#ffd36a" confetti t={t}/>
  {/* giant No.10 jersey hero centre */}
  <group position={[0,4.6,-4.2]} scale={[Math.max(jK,0.01),Math.max(jK,0.01),1]}>
    <Box p={[0,0,0]} s={[4.4,5.2,0.5]} color="#8ae8ff" line={3}/>
    {[-1.5,-0.5,0.5,1.5].map(x=><Box key={x} p={[x,0,0.3]} s={[0.55,5.2,0.08]} color="#f5f7fa" line={0}/>)}
    <group position={[-2.9,1.9,0]} rotation={[0,0,0.6]}><Box p={[0,0,0]} s={[1.9,1.5,0.5]} color="#8ae8ff" line={3}/></group>
    <group position={[2.9,1.9,0]} rotation={[0,0,-0.6]}><Box p={[0,0,0]} s={[1.9,1.5,0.5]} color="#8ae8ff" line={3}/></group>
    <Sign p={[0,0.1,0.45]} s={[3.2,3.2]} text="10" bg="#8ae8ff" fg="#0d1b3e" size={300} frame="#8ae8ff"/>
  </group>
  <Person p={[-3.7,0,0.5]} h={4.15} look={tevez} f={f} pose={{mood:"joy",arms:"point",armK:0.9,armR:[0.9,0.7],lookX:0.5}}/>
  <Person p={[3.7,0,0.5]} h={4.15} look={messi} f={f} pose={{mood:"joy",arms:"point",armK:0.85,armR:[-0.9,0.6],lookX:-0.5}}/>
  <group position={[0,13.1,-9]} scale={[Math.max(bK,0.01),Math.max(bK,0.01),1]}>
    <Board p={[0,0,0]} w={11.6} bg="#0b0b18" frame="#ffd36a" lines={[{t:"TEVEZ SCORES EARLY",s:72,c:"#ffd36a"},{t:"THEN MARADONA'S NO. 10",s:64,c:"#8ae8ff"}]}/></group>
</>);};
/* S6 30.49-36.75 Palermo penalty: three attempts vs Buffon */
const S6=({t,f}:Ctx)=>{const bK=seg(t,30.7,31.25,Easing.out(Easing.back(1.7)));
  const att=t<32.6?1:t<34.2?2:3;return(<>
  <Cam t={t} keys={camMove(30.49,36.75,2.2,-2.2)} impacts={[[30.9,0.09],[34.4,0.1]]}/><Lights warm="#c9fff6"/>
  <Stadium glow="#25f4ee"/>
  <Box p={[0,0.09,1.2]} s={[1.1,0.1,1.1]} color="#ffffff" line={0}/>
  <BigBall p={[0,0.95,1.2]} r={0.95} spin={t*0.6}/>
  <Person p={[-3.5,0,0.5]} h={4.15} look={legend} f={f} pose={{mood:att<3?"worry":"joy",arms:"point",armK:0.9,armR:[0.9,0.4],lookX:0.5}}/>
  <Person p={[2.9,0,-4.4]} h={4.5} look={keeper} f={f} pose={{mood:"deadpan",arms:"point",armK:0.9,armR:[-0.7,0.6],lookX:-0.4}}/>
  {["1","2","3"].map((n,i)=><group key={n} position={[-3.2+i*3.2,8.4,-6.4]}>
    <Sign p={[0,0,0]} s={[1.8,1.8]} text={n} bg={att>i?(i<2?"#ff8a9a":"#8affc1"):"#3a4a6e"} fg="#101828" size={150} frame="#101828"/></group>)}
  <group position={[0,13.1,-9]} scale={[Math.max(bK,0.01),Math.max(bK,0.01),1]}>
    <Board p={[0,0,0]} w={11.6} bg="#0b2a30" frame="#25f4ee" lines={[{t:"PALERMO PENALTY:",s:72,c:"#8ae8ff"},{t:"THREE TRIES VS BUFFON",s:64,c:"#ffffff"}]}/></group>
</>);};
/* S7 36.75-48.96 Tevez +3 = four; twelve goals, 7-5 scoresheet */
const S7=({t,f}:Ctx)=>{const bK=seg(t,37,37.55,Easing.out(Easing.back(1.7)));const sK=seg(t,42.95,43.5,Easing.out(Easing.back(1.7)));return(<>
  <Cam t={t} keys={camMove(36.75,48.96)} impacts={[[37.2,0.1],[43.3,0.1]]}/><Lights warm="#ffe9c9"/>
  <Stadium glow="#ffd36a" confetti t={t}/>
  <Person p={[0,0,0.2]} h={4.2} look={tevez} f={f} pose={{mood:"joy",arms:"point",armK:0.95,armR:[0.4,1],lookX:0}}/>
  <Person p={[-3.8,0,0.5]} h={3.9} look={messi} f={f} pose={{mood:"joy",arms:"point",armK:0.85,armR:[0.9,0.6],lookX:0.5}}/>
  <Person p={[3.8,0,0.5]} h={3.9} look={legend} f={f} pose={{mood:"joy",arms:"point",armK:0.85,armR:[-0.9,0.6],lookX:-0.5}}/>
  <BigBall p={[0,1.0,2.9]} r={1.0} spin={t*0.8}/>
  {["1","2","3","4"].map((n,i)=><group key={n} position={[-4.8+i*3.2,8.2,-6.4]}>
    <Sign p={[0,0,0]} s={[1.8,1.8]} text={n} bg={t>38.6+i*1.1?"#ffd36a":"#3a4a6e"} fg="#101828" size={150} frame="#101828"/></group>)}
  {t<43.35?<group position={[0,13.1,-9]} scale={[Math.max(bK,0.01),Math.max(bK,0.01),1]}>
    <Board p={[0,0,0]} w={11.6} bg="#2e2408" frame="#ffd36a" lines={[{t:"TEVEZ ADDS THREE MORE",s:68,c:"#ffd36a"},{t:"FOUR IN HIS FAREWELL",s:68,c:"#ffffff"}]}/></group>:null}
  {sK>0.02?<group position={[0,13.1,-8.7]} scale={[sK,sK,1]}>
    <Board p={[0,0,0]} w={11.6} bg="#0b0b18" frame="#ffd36a" lines={[{t:"TWELVE GOALS — 7-5",s:80,c:"#ffd36a"},{t:"HAT-TRICK + FOUR, ONE SHEET",s:52,c:"#8ae8ff"}]}/></group>:null}
</>);};
/* S8 48.96-64.11 payoff: no trophy, memory, A/B + brand */
const S8=({t,f}:Ctx)=>{const bK=seg(t,49.2,49.75,Easing.out(Easing.back(1.7)));const mK=seg(t,54.8,55.35,Easing.out(Easing.back(1.7)));
  const qK=seg(t,59.0,59.55,Easing.out(Easing.back(1.7)));const brandK=seg(t,62.7,63.25,Easing.out(Easing.back(1.7)));return(<>
  <Cam t={t} keys={camMove(48.96,64.11,2.2,-2.2)} impacts={[[49.4,0.09],[59.4,0.1]]}/><Lights warm="#ffe9c9"/>
  <Stadium glow="#ffd36a" confetti t={t}/><BigBall p={[0,1.9,-3.2]} r={1.5} spin={t*0.6}/><Pair f={f}/>
  {t<55.2?<group position={[0,13.1,-9]} scale={[Math.max(bK,0.01),Math.max(bK,0.01),1]}>
    <Board p={[0,0,0]} w={11.6} bg="#0b0b18" frame="#8ae8ff" lines={[{t:"NO TROPHY. NO RECORD.",s:70,c:"#8ae8ff"},{t:"JUST A GOAL FESTIVAL",s:70,c:"#ffd36a"}]}/></group>:null}
  {mK>0.02&&t<59.45?<group position={[0,13.1,-8.7]} scale={[mK,mK,1]}>
    <Board p={[0,0,0]} w={11.6} bg="#1c1030" frame="#c99aff" lines={[{t:"EVERY GOAL, A MEMORY",s:72,c:"#c99aff"},{t:"HANDED BACK TO THE FANS",s:58,c:"#ffffff"}]}/></group>:null}
  {qK>0.02&&t<63.1?<group position={[0,13.1,-8.7]} scale={[qK,qK,1]}>
    <Board p={[0,0,0]} w={11.6} bg="#0b0b18" frame="#ffd36a" lines={[{t:"WHO OWNED THE NIGHT?",s:70,c:"#ffffff"},{t:"MESSI 3  OR  TEVEZ 4?",s:74,c:"#ffd36a"}]}/></group>:null}
  {brandK>0.02?<group position={[0,10.4,-8.6]} scale={[brandK,brandK,1]}><Sign p={[0,0,0]} s={[10.2,1.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c"/></group>:null}
</>);};
const CUTS=[0,7.03,13.59,19.77,25.18,30.49,36.75,48.96,64.11];
export const TdnV112: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0d1b3e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#10233e" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#082a3e" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#2c1016" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0d1b3e" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#10282c" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#241c10" trans="whip">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0d1b3e" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,211,106,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
