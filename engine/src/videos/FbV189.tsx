// FB #189 — Verstappen Nearly Quit F1 (28 Dec 2026 slot FB 22:00)
// Verstappen told Autosport (end-of-year interview, 27 Dec) he seriously considered retiring early 2026; NOT retired, Red Bull to 2030.
// Generic toon figures, no likenesses/logos. 720x1280 30fps, 903 frames, 30.10s.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key, SpotCone, Globe } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const suit: Look = { skin: "#f2c894", body: "#16264d", outfit: "shirt", shirt: "#16264d", hair: "short", hairColor: "#8a5a2a", shoe: "#14141c" };
const red: Look = { skin: "#f2c894", body: "#b3122e", outfit: "shirt", shirt: "#b3122e", hair: "short", hairColor: "#14141c", shoe: "#14141c" };
const tech: Look = { skin: "#8a5a3a", body: "#0e7a4a", outfit: "shirt", shirt: "#0e7a4a", hair: "short", hairColor: "#14141c", shoe: "#f5f7fa" };
const official: Look = { skin: "#c98a5a", body: "#24344d", outfit: "shirt", shirt: "#24344d", hair: "short", hairColor: "#3a2a1a", shoe: "#14141c" };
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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.32) contrast(1.07) brightness(1.04)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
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

/* Paddock / circuit: asphalt, kerbs, grandstand tiers, floodlights */
const Paddock: React.FC<{ t: number; wall?: string }> = ({ t, wall = "#0d1830" }) => (<>
  <Floor kind="tile" a="#1a2130" b="#141a28" unit={2.0} w={60} d={52} />
  {[-7.5,-5,-2.5,0,2.5,5,7.5].map((x,i)=><Box key={i} p={[x,0.07,-4.6]} s={[2.2,0.12,1.1]} color={i%2?"#f5f7fa":"#d92323"} line={0} />)}
  <Box p={[0,0.06,-7.8]} s={[30,0.1,0.5]} color="#ffd36a" line={0} />
  {[-10.5,10.5].map((x,i)=>(<group key={i}>
    <Box p={[x,4.2,-11]} s={[5.5,8.4,1.2]} color="#1c2c4a" line={2} />
    {[1.8,3.4,5.0,6.6].map((y,j)=><Box key={j} p={[x,y,-10.32]} s={[4.8,0.85,0.1]} color={["#8ae8ff","#ffd36a","#ff8a6a","#c9d8f5"][(j+i)%4]} line={0} />)}
  </group>))}
  <Box p={[0,11.6,-14.2]} s={[34,4.2,0.4]} color={wall} line={0} />
  {[-8,8].map((x,i)=><group key={i}><SpotCone p={[x,12.6,-8]} h={11} r={4.2} color="#fff2c0" o={0.12} /><Glow p={[x,12.5,-8]} r={1.6} color="#ffe9c4" o={0.5} /></group>)}
</>);
/* Generic F1-style race car hero (no team livery/logo/likeness): nose, wings, halo, wheels, driver helmet */
const RaceCar: React.FC<{ p: V3; s?: number; body?: string; accent?: string; rotY?: number; label?: string }> = ({ p, s = 1, body = "#16264d", accent = "#d92323", rotY = 0, label }) => (
  <group position={p} scale={[s,s,s]} rotation={[0, rotY, 0]}>
    <Box p={[0,0.95,0]} s={[7.6,0.85,2.5]} color={body} line={2} />
    <Box p={[0,1.55,-0.1]} s={[4.4,0.75,1.9]} color={body} line={2} />
    <Box p={[4.9,0.72,0]} s={[2.6,0.42,0.85]} color={accent} line={2} />
    <Box p={[6.05,0.38,0]} s={[0.5,0.28,3.6]} color="#10131e" line={2} />
    <Box p={[6.05,0.72,0]} s={[0.34,0.2,3.2]} color={accent} line={1} />
    <Box p={[-4.15,2.35,0]} s={[0.4,1.5,3.1]} color="#10131e" line={2} />
    <Box p={[-4.15,3.0,0]} s={[0.3,0.34,3.3]} color={accent} line={1} />
    <Box p={[-3.8,1.55,0]} s={[0.9,0.9,0.5]} color={body} line={2} />
    {[-1.65,1.65].map((z,i)=>(<group key={i}>
      <Box p={[1.9,1.0,z*0.72]} s={[3.4,0.55,0.85]} color={accent} line={1} />
      <Box p={[-2.2,1.35,z*0.62]} s={[2.6,0.5,0.7]} color="#ffd36a" line={1} />
    </group>))}
    {[[-2.9,-1.75],[2.9,-1.75],[-2.9,1.75],[2.9,1.75]].map((w,i)=>(
      <group key={i}>
        <Cyl p={[w[0],0.95,w[1]]} rt={0.98} h={0.85} color="#0b0d14" line={2} rot={[Math.PI/2,0,0]} />
        <Cyl p={[w[0],0.95,w[1]+(w[1]>0?0.44:-0.44)]} rt={0.5} h={0.06} color="#c9d2e4" line={1} rot={[Math.PI/2,0,0]} />
        <Cyl p={[w[0],0.95,w[1]+(w[1]>0?0.48:-0.48)]} rt={0.2} h={0.06} color={accent} line={1} rot={[Math.PI/2,0,0]} />
      </group>))}
    <Ball p={[-0.35,2.25,0]} r={0.62} color="#ffd36a" />
    <Box p={[0.22,2.3,0]} s={[0.3,0.34,0.95]} color="#10131e" line={1} />
    <Box p={[-0.35,2.95,0]} s={[1.9,0.22,0.3]} color="#10131e" line={2} />
    {[-0.85,0.85].map((z,i)=><Box key={i} p={[-0.35,2.6,z]} s={[1.7,0.18,0.2]} color="#10131e" line={1} />)}
    <Box p={[1.35,2.35,0]} s={[0.22,0.75,0.28]} color="#10131e" line={1} />
    {label?<CanvasPlane p={[0.4,1.62,1.02]} s={[3.2,0.72]} px={[640,144]} draw={(c,W,H)=>{c.textAlign="center";c.textBaseline="middle";c.fillStyle="#f5f7fa";let fs=110;c.font=`900 ${fs}px Inter, Arial`;const tw=c.measureText(label).width;if(tw>W-20){fs=Math.floor(fs*(W-20)/tw);c.font=`900 ${fs}px Inter, Arial`;}c.fillText(label,W/2,H/2+3);}} />:null}
  </group>
);
/* Engine formula hero: combustion block vs battery, 50-50 bar */
const EngineHero: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s,s,s]}>
    <Box p={[-2.5,0,0]} s={[4.2,3.6,2.2]} color="#5a2a12" line={2} />
    {[-3.9,-3.0,-2.1,-1.2].map((x,i)=><Cyl key={i} p={[x,2.15,0]} rt={0.34} h={0.9} color="#c9d2e4" line={1} />)}
    <Box p={[-2.5,-0.5,1.16]} s={[3.4,1.5,0.1]} color="#ff8a3a" line={1} />
    <Box p={[2.5,0,0]} s={[4.2,3.6,2.2]} color="#0c3a4a" line={2} />
    {[-1.3,-0.45,0.45,1.3].map((dx,i)=><Box key={i} p={[2.5+dx,0.35,1.16]} s={[0.62,2.5,0.1]} color="#35d3e8" line={1} />)}
    <Box p={[2.5,2.15,0]} s={[1.5,0.7,1.2]} color="#35d3e8" line={2} />
    <Box p={[0,2.9,0]} s={[0.5,1.4,0.5]} color="#ffd36a" line={2} />
  </group>
);
/* S1 0-8.12 HOOK VERSTAPPEN NEARLY QUIT F1, car hero */
const K1: Key[] = [{ t: 0, pos: [2.2,4.6,16.8], look: [0,4.6,-6], fov: 60 }, { t: 8.12, pos: [-2.0,4.2,13.6], look: [0,4.6,-6], fov: 57 }];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 5.2, 5.7, Easing.out(Easing.back(1.8)));
  const bob = Math.sin(t * 7) * 0.05;
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.08,0.1],[1.5,0.11],[5.5,0.1]]} /><Lights warm="#ffe9c4" /><Paddock t={t} />
    <RaceCar p={[0,1.15+bob,-6.0]} s={1.12} rotY={-0.32+Math.sin(t*0.7)*0.06} label="MAX" />
    <Person p={[-5.2,0,-3.6]} h={4.9} look={suit} f={f} pose={{ mood:"worry", arms:"head", lookX:0.5, nerv:0.55 }} />
    <Person p={[5.2,0,-3.6]} h={4.9} look={official} f={f} pose={{ mood:"shock", arms:"up", lookX:-0.5 }} />
    <Glow p={[0,4.4,-6.4]} r={5.4} color="#ff8a3a" o={0.3} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#140a08" frame="#d92323" lines={[{t:"VERSTAPPEN",s:128,c:"#ffd36a"},{t:"NEARLY QUIT F1",s:104,c:"#f5f7fa"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.8,1.15]} text="4-TIME CHAMPION: SERIOUSLY THOUGHT ABOUT IT" bg="#2a0e14" fg="#ffd36a" size={112} frame="#d92323" /></group>:null}
  </>);
};
/* S2 8.12-15.25 told Kelly / Jos / Raymond, hold contract talks */
const K2: Key[] = [{ t: 8.12, pos: [-2.2,4.8,17.4], look: [0,4.8,-6], fov: 60 }, { t: 15.25, pos: [0.6,4.3,14.2], look: [0,4.8,-6], fov: 57 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 13.7, 14.2, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[8.6,0.09],[11.9,0.11],[14.0,0.1]]} /><Lights warm="#cfe8ff" /><Paddock t={t} wall="#0c1626" />
    <RaceCar p={[0,0.9,-7.6]} s={0.86} rotY={0.28} label="MAX" />
    <Person p={[-4.9,0,-3.8]} h={5.0} look={tech} f={f} pose={{ mood:"shock", arms:"head", lookX:0.5 }} />
    <Person p={[-1.7,0,-3.4]} h={5.1} look={official} f={f} pose={{ mood:"worry", arms:"point", armK:0.85, armR:[1,0.3], lookX:0.4, nerv:0.5 }} />
    <Person p={[1.7,0,-3.4]} h={5.0} look={suit} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.85, armR:[-1,0.3], lookX:-0.4 }} />
    <Person p={[4.9,0,-3.8]} h={4.9} look={red} f={f} pose={{ mood:"shock", arms:"up", lookX:-0.5 }} />
    <Glow p={[0,4.6,-6.4]} r={5} color="#8ae8ff" o={0.28} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#0c1626" frame="#8ae8ff" lines={[{t:"THIS MIGHT BE",s:104,c:"#f5f7fa"},{t:"MY FINAL YEAR",s:118,c:"#ffd36a"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.4,1.15]} text="HOLD THE CONTRACT TALKS" bg="#140f08" fg="#ffd36a" size={135} frame="#ffd36a" /></group>:null}
  </>);
};
/* S3 15.25-21.59 PAYOFF middle: 50-50 formula, unbearable */
const K3: Key[] = [{ t: 15.25, pos: [2.0,4.8,17.6], look: [0,5.0,-6], fov: 60 }, { t: 21.59, pos: [-0.6,4.3,14.2], look: [0,5.0,-6], fov: 56 }];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 20.5, 21.0, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[15.4,0.1],[17.7,0.12],[20.9,0.11]]} /><Lights warm="#ffe9c4" /><Paddock t={t} />
    <EngineHero p={[0,3.6+Math.sin(t*2.2)*0.16,-6.2]} s={1.18} />
    <Box p={[-3.35,1.05,-4.7]} s={[6.4,0.85,0.35]} color="#ff8a3a" line={2} />
    <Box p={[3.35,1.05,-4.7]} s={[6.4,0.85,0.35]} color="#35d3e8" line={2} />
    <Person p={[-5.1,0,-3.7]} h={4.9} look={suit} f={f} pose={{ mood:"worry", arms:"head", lookX:0.5, nerv:0.55 }} />
    <Person p={[5.1,0,-3.7]} h={4.9} look={tech} f={f} pose={{ mood:"shock", arms:"up", lookX:-0.5 }} />
    <Glow p={[0,5.0,-6.4]} r={5.4} color="#ffd36a" o={0.3} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#140f08" frame="#ff8a3a" lines={[{t:"50-50 ENGINE",s:128,c:"#ffd36a"},{t:"COMBUSTION vs ELECTRIC",s:74,c:"#f5f7fa"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[11.6,1.15]} text="HE CALLED IT: UNBEARABLE" bg="#2a0e14" fg="#ffd36a" size={135} frame="#d92323" /></group>:null}
  </>);
};
/* S4 21.59-25.03 did NOT retire, extended through 2030 */
const K4: Key[] = [{ t: 21.59, pos: [-2.0,4.7,17.2], look: [0,4.7,-6], fov: 60 }, { t: 25.03, pos: [0.4,4.3,14.0], look: [0,4.7,-6], fov: 57 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 24.2, 24.65, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[22.4,0.11],[23.4,0.09],[24.6,0.1]]} /><Lights warm="#ffe9c4" /><Paddock t={t} wall="#0c2418" />
    <RaceCar p={[0,1.1+Math.sin(t*7)*0.05,-6.0]} s={1.08} body="#123a2a" accent="#35d36a" rotY={0.3} label="2030" />
    <Person p={[-5.1,0,-3.7]} h={4.9} look={suit} f={f} pose={{ mood:"joy", arms:"up", lookX:0.5 }} />
    <Person p={[5.1,0,-3.7]} h={4.9} look={official} f={f} pose={{ mood:"joy", arms:"up", lookX:-0.5 }} />
    <Glow p={[0,4.5,-6.4]} r={5.4} color="#35d36a" o={0.32} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#081c12" frame="#35d36a" lines={[{t:"HE DID NOT RETIRE",s:100,c:"#f5f7fa"},{t:"RED BULL TO 2030",s:112,c:"#ffd36a"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.0,1.15]} text="CONTRACT EXTENDED, NOT OVER" bg="#0c2418" fg="#8affc0" size={132} frame="#35d36a" /></group>:null}
  </>);
};
/* S5 25.03-30.10 runner-up 341 behind Antonelli 442 + TDN */
const K5: Key[] = [{ t: 25.03, pos: [0,4.8,17.8], look: [0,4.9,-6], fov: 60 }, { t: 30.10, pos: [0,4.3,14.2], look: [0,4.9,-6], fov: 56 }];
const S5 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 28.9, 29.3, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[25.6,0.09],[26.7,0.1],[29.1,0.08]]} /><Lights warm="#ffe9c4" /><Paddock t={t} />
    <Box p={[3.4,2.6,-6.6]} s={[3.6,5.2,2.6]} color="#c9a227" line={2} />
    <Box p={[-3.4,1.9,-6.6]} s={[3.6,3.8,2.6]} color="#8a97ad" line={2} />
    <RaceCar p={[3.4,5.35,-6.6]} s={0.52} body="#1c3a5e" accent="#8ae8ff" rotY={-0.25} label="442" />
    <RaceCar p={[-3.4,3.95,-6.6]} s={0.52} rotY={0.25} label="341" />
    <Person p={[-5.4,0,-3.8]} h={4.6} look={suit} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.85, armR:[1,0.3], lookX:0.5 }} />
    <Person p={[5.4,0,-3.8]} h={4.6} look={tech} f={f} pose={{ mood:"joy", arms:"up", lookX:-0.5 }} />
    <Glow p={[0,5.2,-6.4]} r={5.2} color="#ffd36a" o={0.3} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#0c1626" frame="#ffd36a" lines={[{t:"341 vs 442",s:132,c:"#ffd36a"},{t:"RUNNER-UP TO ANTONELLI",s:78,c:"#f5f7fa"}]} />
    {brandK>0.02?<group position={[0,9.55,-7.2]} scale={[brandK,brandK,1]}><Sign p={[0,0,0]} s={[8.6,0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={120} frame="#7a4a8c" /></group>:null}
  </>);
};
const CUTS = [0, 8.12, 15.25, 21.59, 25.03, 30.10];
export const FbV189: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#160c10">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c1626" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#140f08" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#081c12" trans="whip">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#0c1626" trans="zoom">{(c) => <S5 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,150,80,.05)" />
    <Captions />
  </AbsoluteFill>);
};
