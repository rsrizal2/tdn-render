// FB #192 — Serbia Students Win 84.75% (29 Dec 2026 slot FB 18:00)
// Preliminary: Saicic 84.75% ~98.5% stations, turnout 33.2%, SNS boycott, final pending.
// Generic toon figures, no likenesses/logos. 720x1280 30fps, 1038 frames, 34.60s.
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
const student: Look = { skin: "#f2c894", body: "#b3122e", outfit: "shirt", shirt: "#b3122e", hair: "short", hairColor: "#14141c", shoe: "#f5f7fa" };
const student2: Look = { skin: "#8a5a3a", body: "#123a7a", outfit: "shirt", shirt: "#123a7a", hair: "short", hairColor: "#14141c", shoe: "#f5f7fa" };
const prof: Look = { skin: "#e8b88a", body: "#24344d", outfit: "shirt", shirt: "#24344d", hair: "short", hairColor: "#c9d2e4", shoe: "#14141c" };
const official: Look = { skin: "#c98a5a", body: "#3a3f4a", outfit: "shirt", shirt: "#3a3f4a", hair: "short", hairColor: "#3a2a1a", shoe: "#14141c" };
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
/* Plaza: stone floor, parliament tiers, floodlights, tricolour stripes (generic) */
const Plaza: React.FC<{ t: number; wall?: string }> = ({ t, wall = "#0d1830" }) => (<>
  <Floor kind="tile" a="#232a3d" b="#1a2130" unit={2.0} w={60} d={52} />
  <Box p={[0,0.07,-4.6]} s={[26,0.12,0.9]} color="#b3122e" line={0} />
  <Box p={[0,0.07,-5.6]} s={[26,0.12,0.9]} color="#123a7a" line={0} />
  <Box p={[0,0.07,-6.6]} s={[26,0.12,0.9]} color="#f5f7fa" line={0} />
  {[-10.5,10.5].map((x,i)=>(<group key={i}>
    <Box p={[x,4.2,-11]} s={[5.5,8.4,1.2]} color="#1c2c4a" line={2} />
    {[1.8,3.4,5.0,6.6].map((y,j)=><Box key={j} p={[x,y,-10.32]} s={[4.8,0.85,0.1]} color={["#ffd36a","#8ae8ff","#ff8a6a","#c9d8f5"][(j+i)%4]} line={0} />)}
  </group>))}
  <Box p={[0,11.6,-14.2]} s={[34,4.2,0.4]} color={wall} line={0} />
  {[-8,8].map((x,i)=><group key={i}><SpotCone p={[x,12.6,-8]} h={11} r={4.2} color="#fff2c0" o={0.12} /><Glow p={[x,12.5,-8]} r={1.6} color="#ffe9c4" o={0.5} /></group>)}
</>);
/* Giant ballot box hero: slot, paper ballots, seal, percentage bar */
const BallotBox: React.FC<{ p: V3; s?: number; pct?: number; label?: string }> = ({ p, s = 1, pct = 0.8475, label }) => (
  <group position={p} scale={[s,s,s]}>
    <Box p={[0,0,0]} s={[6.4,4.6,3.2]} color="#123a7a" line={2} />
    <Box p={[0,2.45,0]} s={[6.8,0.5,3.6]} color="#0d2a5c" line={2} />
    <Box p={[0,2.72,0]} s={[3.4,0.18,0.5]} color="#05070f" line={1} />
    <Box p={[-0.7,3.6,0]} s={[2.2,1.9,0.12]} color="#f5f7fa" line={2} />
    <Box p={[-0.7,3.95,0.1]} s={[1.7,0.28,0.06]} color="#b3122e" line={0} />
    <Box p={[-0.7,3.5,0.1]} s={[1.7,0.22,0.06]} color="#123a7a" line={0} />
    <Box p={[1.5,3.3,0.3]} s={[1.8,1.5,0.12]} color="#e8ecf5" line={2} />
    <Box p={[-2.7,-1.4,1.66]} s={[0.9,0.9,0.08]} color="#c9a227" line={1} />
    <Cyl p={[2.7,-1.4,1.7]} rt={0.45} h={0.1} color="#b3122e" line={1} rot={[Math.PI/2,0,0]} />
    <Box p={[0,-0.55,1.66]} s={[5.6,0.75,0.08]} color="#0a1428" line={1} />
    <Box p={[-2.8+5.6*pct/2,-0.55,1.72]} s={[5.6*pct,0.6,0.06]} color="#35d36a" line={0} />
    {label?<CanvasPlane p={[0,1.15,1.66]} s={[5.4,1.15]} px={[900,192]} draw={(c,W,H)=>{c.textAlign="center";c.textBaseline="middle";c.fillStyle="#ffd36a";let fs=150;c.font=`900 ${fs}px Inter, Arial`;const tw=c.measureText(label).width;if(tw>W-20){fs=Math.floor(fs*(W-20)/tw);c.font=`900 ${fs}px Inter, Arial`;}c.fillText(label,W/2,H/2+4);}} />:null}
  </group>
);
/* Parliament hero: columns, dome, steps */
const Parliament: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s,s,s]}>
    <Box p={[0,-2.2,0]} s={[11,0.7,3.4]} color="#8a97ad" line={2} />
    <Box p={[0,-1.7,0]} s={[10,0.5,3.0]} color="#aab6c9" line={2} />
    {[-4.2,-2.8,-1.4,0,1.4,2.8,4.2].map((x,i)=><Cyl key={i} p={[x,0.6,1.1]} rt={0.34} h={4.2} color="#e8ecf5" line={1} />)}
    <Box p={[0,0.4,-0.6]} s={[9.6,4.4,1.6]} color="#c9d2e4" line={2} />
    {[-3.5,-1.75,0,1.75,3.5].map((x,i)=><Box key={i} p={[x,0.7,0.26]} s={[1.0,2.2,0.08]} color="#ffd36a" line={0} />)}
    <Box p={[0,2.95,0]} s={[10.4,0.7,3.2]} color="#8a97ad" line={2} />
    <Ball p={[0,4.15,-0.3]} r={1.85} color="#2a7a5c" />
    <Cyl p={[0,5.9,-0.3]} rt={0.14} h={1.6} color="#c9a227" line={1} />
    <Box p={[0.75,6.35,-0.3]} s={[1.5,0.75,0.08]} color="#b3122e" line={1} />
  </group>
);
/* S1 0-11.11 HOOK 84.75% STUDENTS WIN, ballot hero */
const K1: Key[] = [{ t: 0, pos: [2.2,5.2,14.6], look: [0,5.6,-6], fov: 60 }, { t: 11.11, pos: [-2.0,4.8,12.2], look: [0,5.6,-6], fov: 56 }];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 7.4, 7.9, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.08,0.1],[3.5,0.1],[7.6,0.1]]} /><Lights warm="#ffe9c4" /><Plaza t={t} />
    <BallotBox p={[0,4.6+Math.sin(t*2.0)*0.12,-6.2]} s={1.12} label="84.75%" />
    <Person p={[-5.2,0,-3.6]} h={4.9} look={student} f={f} pose={{ mood:"joy", arms:"up", lookX:0.5 }} />
    <Person p={[5.2,0,-3.6]} h={4.9} look={prof} f={f} pose={{ mood:"joy", arms:"up", lookX:-0.5 }} />
    <Glow p={[0,4.6,-6.6]} r={5.4} color="#ffd36a" o={0.3} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#140a08" frame="#d92323" lines={[{t:"84.75%",s:140,c:"#ffd36a"},{t:"STUDENTS WIN SERBIA",s:82,c:"#f5f7fa"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.6,1.15]} text="PROFESSOR SAICIC, 65 — FIRST ROUND" bg="#0c1626" fg="#ffd36a" size={118} frame="#8ae8ff" /></group>:null}
  </>);
};
/* S2 11.11-18.17 PAYOFF middle: toppled Vucic Oct, now presidency */
const K2: Key[] = [{ t: 11.11, pos: [-2.2,5.4,14.6], look: [0,5.6,-6], fov: 60 }, { t: 18.17, pos: [0.8,4.9,12.2], look: [0,5.6,-6], fov: 56 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 16.7, 17.2, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[11.3,0.1],[15.0,0.11],[17.0,0.1]]} /><Lights warm="#cfe8ff" /><Plaza t={t} wall="#0c1626" />
    <Parliament p={[0,4.9,-7.2]} s={1.0} />
    <Person p={[-5.1,0,-3.7]} h={4.9} look={student} f={f} pose={{ mood:"joy", arms:"up", lookX:0.5 }} />
    <Person p={[-1.8,0,-3.4]} h={5.0} look={student2} f={f} pose={{ mood:"joy", arms:"up", lookX:0.3 }} />
    <Person p={[1.8,0,-3.4]} h={5.0} look={prof} f={f} pose={{ mood:"joy", arms:"point", armK:0.85, armR:[-1,0.3], lookX:-0.3 }} />
    <Person p={[5.1,0,-3.7]} h={4.9} look={official} f={f} pose={{ mood:"shock", arms:"head", lookX:-0.5 }} />
    <Glow p={[0,5.0,-6.6]} r={5.2} color="#8ae8ff" o={0.28} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#0c1626" frame="#8ae8ff" lines={[{t:"STUDENTS TOPPLED",s:92,c:"#f5f7fa"},{t:"STRONGMAN VUCIC",s:104,c:"#ffd36a"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.4,1.15]} text="OCTOBER PARLIAMENT — NOW PRESIDENCY" bg="#081c12" fg="#8affc0" size={112} frame="#35d36a" /></group>:null}
  </>);
};
/* S3 18.17-25.76 turnout 33.2 vs 69, SNS boycott: empty chairs */
const K3: Key[] = [{ t: 18.17, pos: [2.0,5.4,14.6], look: [0,5.6,-6], fov: 60 }, { t: 25.76, pos: [-0.8,4.9,12.2], look: [0,5.6,-6], fov: 56 }];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 24.0, 24.5, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[18.4,0.1],[21.6,0.11],[24.2,0.1]]} /><Lights warm="#ffe9c4" /><Plaza t={t} wall="#1c1408" />
    <BallotBox p={[0,4.6+Math.sin(t*2.0)*0.1,-6.2]} s={1.05} pct={0.332} label="33.2%" />
    {[-5.6,-3.9,3.9,5.6].map((x,i)=>(<group key={i}>
      <Box p={[x,1.15,-3.8]} s={[1.15,0.18,1.1]} color="#3a3f4a" line={1} />
      <Box p={[x,2.15,-4.3]} s={[1.15,1.9,0.16]} color="#2a2f3a" line={1} />
      <Box p={[x-0.45,0.55,-3.45]} s={[0.16,1.1,0.16]} color="#14141c" line={0} />
      <Box p={[x+0.45,0.55,-3.45]} s={[0.16,1.1,0.16]} color="#14141c" line={0} />
    </group>))}
    <Person p={[0,0,-3.5]} h={4.9} look={student2} f={f} pose={{ mood:"worry", arms:"point", armK:0.85, armR:[1,0.3], lookX:0.4, nerv:0.5 }} />
    <Glow p={[0,4.6,-6.6]} r={5.2} color="#ff8a3a" o={0.28} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#140f08" frame="#ff8a3a" lines={[{t:"ONLY 33.2% VOTED",s:104,c:"#ffd36a"},{t:"DOWN FROM ~69% IN OCTOBER",s:70,c:"#f5f7fa"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[11.8,1.15]} text="VUCIC'S SNS BOYCOTTED" bg="#2a0e14" fg="#ffd36a" size={130} frame="#d92323" /></group>:null}
  </>);
};
/* S4 25.76-29.94 Baric sober: distant plant, candles, no blast graphic */
const K4: Key[] = [{ t: 25.76, pos: [-1.6,5.2,14.6], look: [0,5.4,-6], fov: 58 }, { t: 29.94, pos: [0.4,4.9,12.6], look: [0,5.4,-6], fov: 55 }];
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[28.9,0.06]]} /><Lights warm="#cfe8ff" /><Plaza t={t} wall="#10141f" />
  <Box p={[-2.6,3.4,-8.2]} s={[6.4,5.2,2.6]} color="#2a3040" line={2} />
  <Cyl p={[2.6,5.2,-8.2]} rt={0.85} h={8.6} color="#3a4256" line={2} />
  <Cyl p={[4.1,4.4,-8.2]} rt={0.6} h={7.0} color="#2f3648" line={2} />
  {[-4.6,-3.2,-1.8].map((x,i)=><Box key={i} p={[x,3.9,-6.84]} s={[0.95,1.3,0.08]} color="#5a6a86" line={0} />)}
  {[-3.4,-1.7,0,1.7,3.4].map((x,i)=>(<group key={i}>
    <Cyl p={[x,0.75,-3.9]} rt={0.3} h={1.5} color="#e8ecf5" line={1} />
    <Glow p={[x,1.75,-3.9]} r={0.55+Math.sin(t*6+i)*0.06} color="#ffb84a" o={0.65} />
  </group>))}
  <Person p={[-5.3,0,-3.8]} h={4.8} look={student} f={f} pose={{ mood:"deadpan", arms:"down", lookX:0.4 }} />
  <Person p={[5.3,0,-3.8]} h={4.8} look={prof} f={f} pose={{ mood:"deadpan", arms:"down", lookX:-0.4 }} />
  <Board p={[0,12.9,-10.6]} w={13.8} bg="#10141f" frame="#8a97ad" lines={[{t:"BARIC, 12 DECEMBER",s:96,c:"#f5f7fa"},{t:"20 KILLED — CAMPAIGN PAUSED",s:68,c:"#ffd36a"}]} />
</>);
/* S5 29.94-34.60 final pending + question */
const K5: Key[] = [{ t: 29.94, pos: [0,5.4,14.6], look: [0,5.7,-6], fov: 60 }, { t: 34.60, pos: [0,4.9,12.2], look: [0,5.7,-6], fov: 56 }];
const S5 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 33.2, 33.6, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[30.1,0.09],[32.1,0.1],[33.4,0.08]]} /><Lights warm="#ffe9c4" /><Plaza t={t} />
    <BallotBox p={[-3.1,4.4+Math.sin(t*2.0)*0.1,-6.4]} s={0.82} label="84.75%" />
    <Parliament p={[3.4,4.2,-7.6]} s={0.72} />
    <Person p={[-5.3,0,-3.7]} h={4.9} look={student} f={f} pose={{ mood:"joy", arms:"up", lookX:0.5 }} />
    <Person p={[5.3,0,-3.7]} h={4.9} look={official} f={f} pose={{ mood:"worry", arms:"head", lookX:-0.5, nerv:0.5 }} />
    <Glow p={[0,4.8,-6.6]} r={5.2} color="#ffd36a" o={0.3} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#0c1626" frame="#ffd36a" lines={[{t:"FINAL RESULTS PENDING",s:84,c:"#f5f7fa"},{t:"REVOLUTION OR DIVIDED?",s:88,c:"#ffd36a"}]} />
    {brandK>0.02?<group position={[0,9.55,-7.2]} scale={[brandK,brandK,1]}><Sign p={[0,0,0]} s={[8.6,0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={120} frame="#7a4a8c" /></group>:null}
  </>);
};
const CUTS = [0, 11.11, 18.17, 25.76, 29.94, 34.60];
export const FbV192: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#160c10">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c1626" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#140f08" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#10141f" trans="ghost">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#0c1626" trans="zoom">{(c) => <S5 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,150,80,.05)" />
    <Captions />
  </AbsoluteFill>);
};
