// FB #190 — Trump Calls Taiwan Part of China (29 Dec 2026 slot FB 06:00)
// Truth Social quote exact; invasion warning reportedly (Axios/WSJ); Taiwan rebuke Monday;
// no claim US policy changed (White House/State Dept no immediate comment).
// Generic toon figures, no likenesses/logos. 720x1280 30fps, 832 frames, 27.73s.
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
const suit: Look = { skin: "#f2c894", body: "#16264d", outfit: "shirt", shirt: "#16264d", hair: "short", hairColor: "#3a2a1a", shoe: "#14141c" };
const red: Look = { skin: "#f2c894", body: "#b3122e", outfit: "shirt", shirt: "#b3122e", hair: "short", hairColor: "#14141c", shoe: "#14141c" };
const tech: Look = { skin: "#8a5a3a", body: "#0e7a4a", outfit: "shirt", shirt: "#0e7a4a", hair: "short", hairColor: "#14141c", shoe: "#f5f7fa" };
const official: Look = { skin: "#c98a5a", body: "#24344d", outfit: "shirt", shirt: "#24344d", hair: "short", hairColor: "#14141c", shoe: "#14141c" };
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
/* Fab / strait set: circuit floor, server towers, floodlights, back wall */
const Fab: React.FC<{ t: number; wall?: string }> = ({ t, wall = "#0d1830" }) => (<>
  <Floor kind="tile" a="#14202e" b="#0e1824" unit={2.0} w={60} d={52} />
  {[-7.5,-5,-2.5,0,2.5,5,7.5].map((x,i)=><Box key={i} p={[x,0.07,-4.6]} s={[2.2,0.12,1.1]} color={i%2?"#35d3e8":"#ffd36a"} line={0} />)}
  <Box p={[0,0.06,-7.8]} s={[30,0.1,0.5]} color="#35d3e8" line={0} />
  {[-10.5,10.5].map((x,i)=>(<group key={i}>
    <Box p={[x,4.2,-11]} s={[5.5,8.4,1.2]} color="#12263a" line={2} />
    {[1.8,3.4,5.0,6.6].map((y,j)=><Box key={j} p={[x,y,-10.32]} s={[4.8,0.85,0.1]} color={["#35d3e8","#ffd36a","#ff8a6a","#8ae8ff"][(j+i)%4]} line={0} />)}
  </group>))}
  <Box p={[0,11.6,-14.2]} s={[34,4.2,0.4]} color={wall} line={0} />
  {[-8,8].map((x,i)=><group key={i}><SpotCone p={[x,12.6,-8]} h={11} r={4.2} color="#cfe8ff" o={0.12} /><Glow p={[x,12.5,-8]} r={1.6} color="#cfe8ff" o={0.5} /></group>)}
</>);
/* Giant AI chip hero: substrate, die, traces, gold pins, label */
const Chip: React.FC<{ p: V3; s?: number; label?: string; die?: string; rotY?: number }> = ({ p, s = 1, label, die = "#0c3a4a", rotY = 0 }) => (
  <group position={p} scale={[s,s,s]} rotation={[0, rotY, 0]}>
    <Box p={[0,0,0]} s={[7.6,7.6,0.7]} color="#0e2a1a" line={2} />
    <Box p={[0,0,0.45]} s={[4.6,4.6,0.5]} color={die} line={2} />
    <Box p={[0,0,0.78]} s={[3.2,3.2,0.2]} color="#35d3e8" line={1} />
    {[-2.9,-1.9,-0.95,0,0.95,1.9,2.9].map((v,i)=>(<group key={i}>
      <Box p={[v,4.15,0]} s={[0.42,0.9,0.35]} color="#ffd36a" line={1} />
      <Box p={[v,-4.15,0]} s={[0.42,0.9,0.35]} color="#ffd36a" line={1} />
      <Box p={[4.15,v,0]} s={[0.9,0.42,0.35]} color="#ffd36a" line={1} />
      <Box p={[-4.15,v,0]} s={[0.9,0.42,0.35]} color="#ffd36a" line={1} />
      <Box p={[v,3.15,0.42]} s={[0.16,1.1,0.08]} color="#8affc0" line={0} />
      <Box p={[v,-3.15,0.42]} s={[0.16,1.1,0.08]} color="#8affc0" line={0} />
    </group>))}
    {label?<CanvasPlane p={[0,0,0.95]} s={[3.4,0.95]} px={[680,190]} draw={(c,W,H)=>{c.textAlign="center";c.textBaseline="middle";c.fillStyle="#08141c";let fs=120;c.font=`900 ${fs}px Inter, Arial`;const tw=c.measureText(label).width;if(tw>W-20){fs=Math.floor(fs*(W-20)/tw);c.font=`900 ${fs}px Inter, Arial`;}c.fillText(label,W/2,H/2+3);}} />:null}
  </group>
);
/* Island hero (generic): stacked landmass, peak, strait water, mainland block */
const Island: React.FC<{ p: V3; s?: number; land?: string }> = ({ p, s = 1, land = "#1a7a4a" }) => (
  <group position={p} scale={[s,s,s]}>
    <Box p={[0,-2.6,0]} s={[13,0.7,4.6]} color="#0c4a6e" line={1} />
    {[-1.2,-0.4,0.4,1.2].map((x,i)=><Box key={i} p={[x*3,-2.15,1.6]} s={[2.2,0.18,0.5]} color="#8ae8ff" line={0} />)}
    <Box p={[2.6,-0.9,0]} s={[3.6,2.8,2.6]} color={land} line={2} />
    <Box p={[2.9,0.9,0]} s={[2.8,1.4,2.2]} color="#22a05e" line={2} />
    <Box p={[3.2,2.1,0]} s={[1.7,1.3,1.7]} color="#8a97ad" line={2} />
    <Ball p={[3.2,3.0,0]} r={0.55} color="#f5f7fa" />
    <Box p={[-4.6,0.4,0]} s={[4.6,5.6,2.8]} color="#7a1a1a" line={2} />
    <Box p={[-4.6,3.6,0]} s={[5.0,0.7,3.0]} color="#b3122e" line={2} />
    {[1.8,0.4,-1.0].map((y,i)=><Box key={i} p={[-4.6,y,1.46]} s={[3.6,0.55,0.1]} color="#ffd36a" line={0} />)}
    <CanvasPlane p={[-4.6,-2.2,1.5]} s={[3.8,0.95]} px={[640,160]} draw={(c,W,H)=>{c.textAlign="center";c.textBaseline="middle";c.fillStyle="#ffd36a";c.font="900 105px Inter, Arial";c.fillText("CHINA",W/2,H/2+3);}} />
    <CanvasPlane p={[2.7,-1.15,1.42]} s={[3.4,0.9]} px={[640,170]} draw={(c,W,H)=>{c.textAlign="center";c.textBaseline="middle";c.fillStyle="#f5f7fa";c.font="900 100px Inter, Arial";c.fillText("TAIWAN",W/2,H/2+3);}} />
  </group>
);
/* Law document hero: slab, lines, seal, crossed pen */
const LawDoc: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s,s,s]}>
    <Box p={[0,0,0]} s={[5.6,7.4,0.55]} color="#f5efdc" line={2} />
    <Box p={[0,3.15,0.34]} s={[4.6,0.65,0.1]} color="#16264d" line={0} />
    {[2.2,1.45,0.7,-0.05,-0.8].map((y,i)=><Box key={i} p={[0,y,0.34]} s={[4.4-(i%2)*0.9,0.34,0.08]} color="#8a97ad" line={0} />)}
    <Cyl p={[-1.7,-2.5,0.42]} rt={0.85} h={0.22} color="#c9a227" line={2} rot={[Math.PI/2,0,0]} />
    <Box p={[1.55,-2.55,0.36]} s={[2.3,0.3,0.08]} color="#24344d" line={0} />
    <group rotation={[0,0,-0.7]}><Box p={[3.6,-1.6,0.9]} s={[0.5,4.6,0.5]} color="#14141c" line={2} /><Box p={[3.6,0.95,0.9]} s={[0.62,0.7,0.62]} color="#ffd36a" line={1} /></group>
    <group rotation={[0,0,0.75]}><Box p={[0.4,-2.4,1.05]} s={[6.4,0.55,0.2]} color="#d92323" line={1} /></group>
  </group>
);
/* S1 0-5.73 HOOK TRUMP / TAIWAN PART OF CHINA, chip hero, exact quote sign */
const K1: Key[] = [{ t: 0, pos: [2.2,4.3,13.8], look: [0,6.3,-6], fov: 60 }, { t: 5.73, pos: [-2.0,4.1,11.8], look: [0,6.3,-6], fov: 57 }];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 3.05, 3.55, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.08,0.1],[1.5,0.11],[3.3,0.1]]} /><Lights warm="#ffe9c4" /><Fab t={t} />
    <Chip p={[0,5.9+Math.sin(t*2.0)*0.16,-6.2]} s={0.98} rotY={-0.24+Math.sin(t*0.7)*0.07} label="AI CHIP" />
    <Person p={[-4.5,0,-3.6]} h={4.9} look={suit} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.85, armR:[1,0.3], lookX:0.5 }} />
    <Person p={[4.5,0,-3.6]} h={4.9} look={official} f={f} pose={{ mood:"shock", arms:"up", lookX:-0.5 }} />
    <Glow p={[0,5.2,-6.6]} r={5.4} color="#35d3e8" o={0.3} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#140a08" frame="#d92323" lines={[{t:"TRUMP CALLS TAIWAN",s:96,c:"#ffd36a"},{t:"PART OF CHINA",s:118,c:"#f5f7fa"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[13.2,1.15]} text="“ALMOST ALL CHIPS ARE MADE IN CHINA (TAIWAN!)”" bg="#2a0e14" fg="#ffd36a" size={96} frame="#d92323" /></group>:null}
  </>);
};
/* S2 5.73-11.64 PAYOFF reportedly invasion inevitable, island + arrows */
const K2: Key[] = [{ t: 5.73, pos: [-2.2,4.4,13.8], look: [0,6.3,-6], fov: 60 }, { t: 11.64, pos: [0.6,4.1,11.8], look: [0,6.3,-6], fov: 57 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 10.7, 11.2, Easing.out(Easing.back(1.8)));
  const ax = -1.6 + ((t*1.4) % 2.6);
  return (<>
    <Cam t={t} keys={K2} impacts={[[5.9,0.09],[8.5,0.11],[11.0,0.12]]} /><Lights warm="#cfe8ff" /><Fab t={t} wall="#0c1626" />
    <Island p={[0,5.7,-6.4]} s={1.12} />
    {[7.6,6.2,4.8].map((y,i)=>(<group key={i} position={[ax-i*0.9,y,-4.6]}><Box p={[0,0,0]} s={[2.0,0.42,0.42]} color="#d92323" line={1} /><Box p={[1.25,0,0]} s={[0.7,0.95,0.5]} color="#ffd36a" line={1} /></group>))}
    <Person p={[-4.5,0,-3.7]} h={4.9} look={red} f={f} pose={{ mood:"worry", arms:"head", lookX:0.5, nerv:0.55 }} />
    <Person p={[4.5,0,-3.7]} h={4.9} look={tech} f={f} pose={{ mood:"shock", arms:"up", lookX:-0.5 }} />
    <Glow p={[0,5.2,-6.6]} r={5.2} color="#ff8a3a" o={0.3} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#140f08" frame="#ff8a3a" lines={[{t:"REPORTEDLY: INVASION",s:92,c:"#f5f7fa"},{t:"“INEVITABLE”",s:124,c:"#ffd36a"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.6,1.15]} text="IF CHINA'S AI CHIPS ARE BLOCKED" bg="#2a0e14" fg="#ffd36a" size={120} frame="#d92323" /></group>:null}
  </>);
};
/* S3 11.64-20.08 unsigned law, Blackwell ban, Jan 1 */
const K3: Key[] = [{ t: 11.64, pos: [2.0,4.4,13.8], look: [0,6.4,-6], fov: 60 }, { t: 20.08, pos: [-0.6,4.1,11.8], look: [0,6.4,-6], fov: 56 }];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 15.5, 16.0, Easing.out(Easing.back(1.8)));
  const cK = seg(t, 19.0, 19.45, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[12.1,0.1],[15.7,0.12],[19.3,0.11]]} /><Lights warm="#ffe9c4" /><Fab t={t} />
    <LawDoc p={[-2.4,5.9+Math.sin(t*1.8)*0.14,-6.4]} s={1.0} />
    <Chip p={[3.7,5.6,-6.0]} s={0.62} rotY={0.3} label="BLACKWELL" die="#2a0e14" />
    <Person p={[-4.6,0,-3.7]} h={4.8} look={suit} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.85, armR:[1,0.3], lookX:0.5 }} />
    <Person p={[4.6,0,-3.7]} h={4.8} look={official} f={f} pose={{ mood:"worry", arms:"head", lookX:-0.5, nerv:0.5 }} />
    <Glow p={[0,5.2,-6.6]} r={5.4} color="#ffd36a" o={0.3} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#0c1626" frame="#8ae8ff" lines={[{t:"NO SIGNATURE. NO VETO.",s:88,c:"#f5f7fa"},{t:"LAW ON JANUARY 1",s:112,c:"#ffd36a"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.8,1.15]} text="CONGRESS PASSED IT UNANIMOUSLY" bg="#140f08" fg="#ffd36a" size={118} frame="#ffd36a" /></group>:null}
    {cK>0.02?<group position={[4.1,8.9,-5.4]} scale={[cK,cK,1]}><Sign p={[0,0,0]} s={[5.6,0.95]} text="JAN 1" bg="#081c12" fg="#8affc0" size={150} frame="#35d36a" /></group>:null}
  </>);
};
/* S4 20.08-25.38 Taiwan fired back: not subordinate, never ruled */
const K4: Key[] = [{ t: 20.08, pos: [-2.0,4.4,13.8], look: [0,6.3,-6], fov: 60 }, { t: 25.38, pos: [0.4,4.1,11.8], look: [0,6.3,-6], fov: 57 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 23.4, 23.9, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[20.3,0.11],[22.6,0.1],[23.7,0.11]]} /><Lights warm="#ffe9c4" /><Fab t={t} wall="#0c2418" />
    <Island p={[0.6,5.8,-6.4]} s={1.18} land="#0e7a4a" />
    <Chip p={[5.0,9.0,-5.6]} s={0.38} rotY={-0.3} label="TAIWAN" />
    <Person p={[-4.5,0,-3.7]} h={4.9} look={tech} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.85, armR:[1,0.3], lookX:0.5 }} />
    <Person p={[4.5,0,-3.7]} h={4.9} look={official} f={f} pose={{ mood:"shock", arms:"up", lookX:-0.5 }} />
    <Glow p={[1,5.2,-6.6]} r={5.4} color="#35d36a" o={0.32} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#081c12" frame="#35d36a" lines={[{t:"TAIWAN FIRES BACK",s:104,c:"#f5f7fa"},{t:"NOT SUBORDINATE",s:112,c:"#ffd36a"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.8,1.15]} text="BEIJING HAS NEVER RULED TAIWAN" bg="#0c2418" fg="#8affc0" size={118} frame="#35d36a" /></group>:null}
  </>);
};
/* S5 25.38-27.73 Washington has not said policy changed + TDN */
const K5: Key[] = [{ t: 25.38, pos: [0,4.4,13.8], look: [0,6.4,-6], fov: 60 }, { t: 27.73, pos: [0,4.1,11.8], look: [0,6.4,-6], fov: 56 }];
const S5 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 26.9, 27.25, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[25.6,0.09],[27.1,0.08]]} /><Lights warm="#ffe9c4" /><Fab t={t} />
    <Box p={[0,2.2,-7.2]} s={[10.5,4.4,2.4]} color="#e8e2d2" line={2} />
    {[-4.2,-2.8,-1.4,0,1.4,2.8,4.2].map((x,i)=><Cyl key={i} p={[x,2.2,-5.85]} rt={0.34} h={4.2} color="#f5f7fa" line={1} />)}
    <Box p={[0,4.75,-7.2]} s={[11.2,0.7,2.8]} color="#c9d2e4" line={2} />
    <Ball p={[0,6.3,-7.2]} r={1.85} color="#35d3e8" />
    <Box p={[0,8.35,-7.2]} s={[0.35,1.1,0.35]} color="#ffd36a" line={1} />
    <Chip p={[-4.6,7.6,-5.8]} s={0.36} rotY={0.3} label="CHIPS" />
    <Island p={[4.4,6.9,-6.2]} s={0.5} />
    <Person p={[-4.5,0,-3.8]} h={4.7} look={suit} f={f} pose={{ mood:"worry", arms:"head", lookX:0.5, nerv:0.5 }} />
    <Person p={[4.5,0,-3.8]} h={4.7} look={official} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.85, armR:[-1,0.3], lookX:-0.5 }} />
    <Glow p={[0,5.4,-6.6]} r={5.2} color="#ffd36a" o={0.3} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#0c1626" frame="#ffd36a" lines={[{t:"WASHINGTON: NO WORD",s:96,c:"#f5f7fa"},{t:"POLICY CHANGED?",s:116,c:"#ffd36a"}]} />
    {brandK>0.02?<group position={[0,9.55,-7.2]} scale={[brandK,brandK,1]}><Sign p={[0,0,0]} s={[8.6,0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={120} frame="#7a4a8c" /></group>:null}
  </>);
};
const CUTS = [0, 5.73, 11.64, 20.08, 25.38, 27.73];
export const FbV190: React.FC = () => {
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
