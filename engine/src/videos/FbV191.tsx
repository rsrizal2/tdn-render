// FB #191 — Chiefs Silence the 49ers (29 Dec 2026 slot FB 12:00)
// Chiefs beat 49ers 20-9 on 27 Dec 2026; NFL's highest-scoring offense held without a TD.
// Generic toon figures, no likenesses/team logos. 720x1280 30fps, 885 frames, 29.50s.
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
const red: Look = { skin: "#8a5a3a", body: "#c8102e", outfit: "shirt", shirt: "#c8102e", hair: "short", hairColor: "#14141c", shoe: "#f5f7fa" };
const gold: Look = { skin: "#f2c894", body: "#aa0000", outfit: "shirt", shirt: "#aa0000", hair: "short", hairColor: "#8a5a2a", shoe: "#14141c" };
const navy: Look = { skin: "#c98a5a", body: "#16264d", outfit: "shirt", shirt: "#16264d", hair: "short", hairColor: "#14141c", shoe: "#14141c" };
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
/* Stadium: green field, yard lines, stands, floodlights */
const Stadium: React.FC<{ t: number; wall?: string }> = ({ t, wall = "#0d1830" }) => (<>
  <Floor kind="tile" a="#14532d" b="#0f4223" unit={2.0} w={60} d={52} />
  {[-6,-3,0,3,6].map((z,i)=><Box key={i} p={[0,0.06,-4+z*0.9]} s={[26,0.08,0.28]} color="#f5f7fa" line={0} />)}
  <Box p={[0,0.07,-7.6]} s={[30,0.1,0.6]} color="#ffd36a" line={0} />
  {[-10.5,10.5].map((x,i)=>(<group key={i}>
    <Box p={[x,4.2,-11]} s={[5.5,8.4,1.2]} color="#1c2c4a" line={2} />
    {[1.8,3.4,5.0,6.6].map((y,j)=><Box key={j} p={[x,y,-10.32]} s={[4.8,0.85,0.1]} color={["#c8102e","#ffd36a","#f5f7fa","#aa0000"][(j+i)%4]} line={0} />)}
  </group>))}
  <Box p={[0,11.6,-14.2]} s={[34,4.2,0.4]} color={wall} line={0} />
  {[-8,8].map((x,i)=><group key={i}><SpotCone p={[x,12.6,-8]} h={11} r={4.2} color="#fff2c0" o={0.12} /><Glow p={[x,12.5,-8]} r={1.6} color="#ffe9c4" o={0.5} /></group>)}
</>);
/* Giant American football hero: prolate ball, white stripes, laces */
const Football: React.FC<{ p: V3; s?: number; rotY?: number; rotZ?: number }> = ({ p, s = 1, rotY = 0, rotZ = 0 }) => (
  <group position={p} scale={[s,s,s]} rotation={[0, rotY, rotZ]}>
    <group scale={[1.9,1.05,1.05]}><Ball p={[0,0,0]} r={1.55} color="#7a3b16" /></group>
    {[-1.85,1.85].map((x,i)=><group key={i} scale={[1,1,1]}><Cyl p={[x,0,0]} rt={1.28} h={0.34} color="#f5f7fa" line={1} rot={[0,0,Math.PI/2]} /></group>)}
    <Box p={[0,1.52,0]} s={[1.7,0.14,0.3]} color="#f5f7fa" line={1} />
    {[-0.6,-0.3,0,0.3,0.6].map((x,i)=><Box key={i} p={[x,1.58,0]} s={[0.13,0.12,0.55]} color="#f5f7fa" line={0} />)}
  </group>
);
/* Goalpost hero */
const Goalpost: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s,s,s]}>
    <Cyl p={[0,2.2,0]} rt={0.22} h={4.4} color="#ffd36a" line={2} />
    <Cyl p={[0,4.4,0]} rt={0.2} h={6.4} color="#ffd36a" line={2} rot={[0,0,Math.PI/2]} />
    {[-3.1,3.1].map((x,i)=><Cyl key={i} p={[x,6.6,0]} rt={0.2} h={4.4} color="#ffd36a" line={2} />)}
    <Box p={[0,0.25,0]} s={[1.6,0.5,1.6]} color="#16264d" line={2} />
  </group>
);
/* Brick wall hero with X marks */
const BrickWall: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s,s,s]}>
    {[0,1,2,3,4].map((r)=>[-4.4,-2.2,0,2.2,4.4].map((x,i)=>
      <Box key={`${r}-${i}`} p={[x+(r%2?1.1:0),0.75+r*1.42,0]} s={[2.05,1.3,0.9]} color={r%2?"#8a2a1a":"#a83a20"} line={2} />))}
    <Box p={[0,7.55,0]} s={[11.6,0.5,1.1]} color="#5a1a0e" line={2} />
  </group>
);
/* Trophy hero */
const Trophy: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s,s,s]}>
    <Cyl p={[0,2.6,0]} rt={1.35} h={2.2} color="#c9a227" line={2} />
    <Cyl p={[0,3.85,0]} rt={1.5} h={0.35} color="#ffd36a" line={2} />
    {[-1.65,1.65].map((x,i)=><Cyl key={i} p={[x,2.9,0]} rt={0.42} h={0.3} color="#c9a227" line={1} rot={[Math.PI/2,0,0]} />)}
    <Cyl p={[0,1.15,0]} rt={0.42} h={0.9} color="#c9a227" line={2} />
    <Box p={[0,0.45,0]} s={[2.2,0.9,1.4]} color="#16264d" line={2} />
  </group>
);
/* S1 0-4.4 HOOK ZERO TOUCHDOWNS, football + goalpost */
const K1: Key[] = [{ t: 0, pos: [2.2,5.2,14.6], look: [0,5.6,-6], fov: 60 }, { t: 4.4, pos: [-1.4,4.8,12.6], look: [0,5.6,-6], fov: 57 }];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 2.9, 3.35, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.08,0.11],[3.05,0.11]]} /><Lights warm="#ffe9c4" /><Stadium t={t} />
    <Goalpost p={[0,0.6,-9.2]} s={1.05} />
    <Football p={[0,4.3+Math.sin(t*2.4)*0.22,-6.0]} s={1.15} rotY={-0.35+Math.sin(t*0.8)*0.1} rotZ={0.35} />
    <Person p={[-5.2,0,-3.6]} h={4.9} look={gold} f={f} pose={{ mood:"shock", arms:"head", lookX:0.5, nerv:0.55 }} />
    <Person p={[5.2,0,-3.6]} h={4.9} look={red} f={f} pose={{ mood:"joy", arms:"up", lookX:-0.5 }} />
    <Glow p={[0,4.6,-6.4]} r={5.4} color="#ffd36a" o={0.3} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#140a08" frame="#c8102e" lines={[{t:"ZERO TOUCHDOWNS",s:112,c:"#ffd36a"},{t:"49ERS SHUT OUT",s:112,c:"#f5f7fa"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[13.2,1.15]} text="NFL'S HIGHEST-SCORING OFFENSE" bg="#2a0e14" fg="#ffd36a" size={118} frame="#c8102e" /></group>:null}
  </>);
};
/* S2 4.4-9.63 CHIEFS 20-9, streak snapped */
const K2: Key[] = [{ t: 4.4, pos: [-2.2,5.4,14.6], look: [0,5.6,-6], fov: 60 }, { t: 9.63, pos: [0.6,4.9,12.4], look: [0,5.6,-6], fov: 57 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 7.6, 8.05, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[4.7,0.1],[5.74,0.11],[8.0,0.1]]} /><Lights warm="#cfe8ff" /><Stadium t={t} wall="#0c1626" />
    <Football p={[-2.9,4.5+Math.sin(t*2.2)*0.18,-6.2]} s={0.95} rotY={0.4} rotZ={-0.3} />
    <Football p={[2.9,3.4,-6.6]} s={0.62} rotY={-0.5} rotZ={0.5} />
    <Person p={[-5.1,0,-3.7]} h={4.9} look={red} f={f} pose={{ mood:"joy", arms:"up", lookX:0.5 }} />
    <Person p={[5.1,0,-3.7]} h={4.9} look={gold} f={f} pose={{ mood:"worry", arms:"head", lookX:-0.5, nerv:0.5 }} />
    <Glow p={[0,4.6,-6.4]} r={5.2} color="#8ae8ff" o={0.28} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#0c1626" frame="#8ae8ff" lines={[{t:"CHIEFS 20 - 9 49ERS",s:104,c:"#ffd36a"},{t:"SUNDAY IN KANSAS CITY",s:80,c:"#f5f7fa"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.8,1.15]} text="7-GAME WIN STREAK SNAPPED" bg="#140f08" fg="#ffd36a" size={122} frame="#ffd36a" /></group>:null}
  </>);
};
/* S3 9.63-13.07 MAHOMES 196 yards 2 TD */
const K3: Key[] = [{ t: 9.63, pos: [2.0,5.4,14.6], look: [0,5.8,-6], fov: 60 }, { t: 13.07, pos: [-0.6,4.9,12.4], look: [0,5.8,-6], fov: 56 }];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 12.2, 12.6, Easing.out(Easing.back(1.8)));
  const arc = clamp((t-10.3)/2.2);
  return (<>
    <Cam t={t} keys={K3} impacts={[[9.8,0.1],[11.15,0.11],[12.5,0.1]]} /><Lights warm="#ffe9c4" /><Stadium t={t} />
    <Goalpost p={[3.4,0.6,-9.4]} s={0.95} />
    <Football p={[-3.6+arc*7.0,4.2+Math.sin(arc*Math.PI)*2.6,-6.2]} s={0.9} rotY={t*1.6} rotZ={0.6} />
    <Person p={[-5.0,0,-3.6]} h={5.1} look={red} f={f} pose={{ mood:"joy", arms:"point", armK:0.9, armR:[1,0.7], lookX:0.5 }} />
    <Person p={[5.2,0,-3.7]} h={4.9} look={navy} f={f} pose={{ mood:"shock", arms:"up", lookX:-0.5 }} />
    <Glow p={[0,5.0,-6.4]} r={5.4} color="#ff8a3a" o={0.3} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#140a08" frame="#c8102e" lines={[{t:"MAHOMES 196 YARDS",s:108,c:"#ffd36a"},{t:"2 TOUCHDOWN PASSES",s:92,c:"#f5f7fa"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[11.8,1.15]} text="23 OF 35, TWO SCORES" bg="#2a0e14" fg="#ffd36a" size={130} frame="#c8102e" /></group>:null}
  </>);
};
/* S4 13.07-18.59 PAYOFF middle: SHANAHAN 0-6 wall */
const K4: Key[] = [{ t: 13.07, pos: [-2.0,5.3,14.6], look: [0,5.6,-6], fov: 60 }, { t: 18.59, pos: [0.4,4.9,12.4], look: [0,5.6,-6], fov: 57 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 17.6, 18.05, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[13.77,0.12],[15.24,0.11],[18.0,0.1]]} /><Lights warm="#ffe9c4" /><Stadium t={t} wall="#1a0c08" />
    <BrickWall p={[0,0.4,-7.4]} s={1.02} />
    <Trophy p={[-4.3,0,-4.6]} s={0.95} /><Trophy p={[4.3,0,-4.6]} s={0.95} />
    <Person p={[-5.3,0,-3.4]} h={4.8} look={gold} f={f} pose={{ mood:"worry", arms:"head", lookX:0.5, nerv:0.55 }} />
    <Person p={[5.3,0,-3.4]} h={4.8} look={red} f={f} pose={{ mood:"joy", arms:"up", lookX:-0.5 }} />
    <Glow p={[0,4.8,-6.6]} r={5.4} color="#ff8a3a" o={0.3} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#140a08" frame="#ff8a3a" lines={[{t:"SHANAHAN 0 - 6",s:128,c:"#ffd36a"},{t:"AGAINST KANSAS CITY",s:92,c:"#f5f7fa"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.6,1.15]} text="INCLUDING TWO SUPER BOWLS" bg="#2a0e14" fg="#ffd36a" size={124} frame="#ff8a3a" /></group>:null}
  </>);
};
/* S5 18.59-23.12 PURDY 2 picks, 0 TD first time */
const K5: Key[] = [{ t: 18.59, pos: [2.0,5.4,14.6], look: [0,5.7,-6], fov: 60 }, { t: 23.12, pos: [-0.4,4.9,12.4], look: [0,5.7,-6], fov: 56 }];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 21.7, 22.15, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[18.8,0.1],[19.82,0.11],[22.0,0.1]]} /><Lights warm="#cfe8ff" /><Stadium t={t} wall="#0c1626" />
    <Football p={[0,4.4+Math.sin(t*2.6)*0.2,-6.2]} s={1.05} rotY={0.5} rotZ={-0.45} />
    <Person p={[-5.1,0,-3.7]} h={5.0} look={gold} f={f} pose={{ mood:"shock", arms:"head", lookX:0.5, nerv:0.5 }} />
    <Person p={[5.1,0,-3.7]} h={4.9} look={red} f={f} pose={{ mood:"joy", arms:"point", armK:0.85, armR:[-1,0.5], lookX:-0.5 }} />
    <Glow p={[0,4.8,-6.4]} r={5.2} color="#8ae8ff" o={0.28} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#0c1626" frame="#8ae8ff" lines={[{t:"PURDY: 2 PICKS",s:118,c:"#ffd36a"},{t:"0 TOUCHDOWN PASSES",s:96,c:"#f5f7fa"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[13.0,1.15]} text="FIRST TIME ALL SEASON" bg="#140f08" fg="#ffd36a" size={128} frame="#8ae8ff" /></group>:null}
  </>);
};
/* S6 23.12-27.03 STILL 13-2, missing Evans + Samuel */
const K6: Key[] = [{ t: 23.12, pos: [-2.0,5.3,14.6], look: [0,5.6,-6], fov: 60 }, { t: 27.03, pos: [0.4,4.9,12.4], look: [0,5.6,-6], fov: 57 }];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 25.4, 25.85, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[23.4,0.09],[24.12,0.1],[25.7,0.1]]} /><Lights warm="#ffe9c4" /><Stadium t={t} wall="#0c2418" />
    <Box p={[-2.7,3.3,-6.8]} s={[3.6,6.6,1.0]} color="#aa0000" line={2} />
    <Box p={[2.7,3.3,-6.8]} s={[3.6,6.6,1.0]} color="#7a1a1a" line={2} />
    <Box p={[-2.7,5.6,-6.24]} s={[2.6,1.1,0.12]} color="#ffd36a" line={1} />
    <Box p={[2.7,5.6,-6.24]} s={[2.6,1.1,0.12]} color="#ffd36a" line={1} />
    <Football p={[0,2.2+Math.sin(t*2.2)*0.16,-5.6]} s={0.8} rotY={-0.4} rotZ={0.3} />
    <Person p={[-5.3,0,-3.6]} h={4.8} look={gold} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.8, armR:[1,0.3], lookX:0.5 }} />
    <Person p={[5.3,0,-3.6]} h={4.8} look={navy} f={f} pose={{ mood:"worry", arms:"up", lookX:-0.5 }} />
    <Glow p={[0,4.6,-6.4]} r={5.2} color="#35d36a" o={0.28} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#081c12" frame="#35d36a" lines={[{t:"STILL 13 - 2",s:128,c:"#ffd36a"},{t:"NFC BEST, NOT DONE",s:92,c:"#f5f7fa"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[13.2,1.15]} text="NO EVANS, NO SAMUEL" bg="#0c2418" fg="#8affc0" size={132} frame="#35d36a" /></group>:null}
  </>);
};
/* S7 27.03-29.50 MAHOMES OWNS THIS MATCHUP + TDN */
const K7: Key[] = [{ t: 27.03, pos: [0,5.4,14.6], look: [0,5.7,-6], fov: 60 }, { t: 29.5, pos: [0,4.9,12.4], look: [0,5.7,-6], fov: 56 }];
const S7 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 28.5, 28.9, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[27.42,0.1],[28.04,0.11]]} /><Lights warm="#ffe9c4" /><Stadium t={t} />
    <Trophy p={[0,0.6,-6.8]} s={1.5} />
    <Football p={[-3.6,4.6+Math.sin(t*2.4)*0.18,-6.0]} s={0.8} rotY={0.4} rotZ={0.4} />
    <Football p={[3.6,4.6+Math.cos(t*2.4)*0.18,-6.0]} s={0.8} rotY={-0.4} rotZ={-0.4} />
    <Person p={[-5.3,0,-3.7]} h={4.9} look={red} f={f} pose={{ mood:"joy", arms:"up", lookX:0.5 }} />
    <Person p={[5.3,0,-3.7]} h={4.9} look={gold} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.8, armR:[-1,0.3], lookX:-0.5 }} />
    <Glow p={[0,5.0,-6.4]} r={5.4} color="#ffd36a" o={0.32} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#140a08" frame="#ffd36a" lines={[{t:"MAHOMES OWNS",s:124,c:"#ffd36a"},{t:"THIS MATCHUP: 6 - 0",s:100,c:"#f5f7fa"}]} />
    {brandK>0.02?<group position={[0,9.55,-7.2]} scale={[brandK,brandK,1]}><Sign p={[0,0,0]} s={[8.6,0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={120} frame="#7a4a8c" /></group>:null}
  </>);
};
const CUTS = [0, 4.4, 9.63, 13.07, 18.59, 23.12, 27.03, 29.5];
export const FbV191: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#160c10">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c1626" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#140a08" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#1a0c08" trans="whip">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#0c1626" trans="zoom">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#081c12" trans="flash">{(c) => <S6 {...c} />}</Scene>
    <Scene start={CUTS[6]} end={CUTS[7]} bg="#160c10" trans="zoom">{(c) => <S7 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,150,80,.05)" />
    <Captions />
  </AbsoluteFill>);
};
