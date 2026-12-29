// TDN #142 — Gemini 4 code stolen over Christmas, disclosed 29 Dec 2026
// Sources 9to5Google + The Hacker News + Engadget, 29 Dec 2026.
// Code copies only: NO weights claim, NO attacker identity claim.
// Generic toon stand-ins only: no logos, likeness, or footage.
// 720x1280 30fps native, 1896 frames, 63.2s.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, seg, lerp, clamp, V3 } from "../style/kit";
import { Glow } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const opA: Look = { skin: "#8a5a3a", body: "#1d4a9a", outfit: "shirt", shirt: "#1d4a9a", hair: "short", hairColor: "#14141c", shoe: "#ffd36a" };
const opB: Look = { skin: "#f2c894", body: "#c8102e", outfit: "shirt", shirt: "#c8102e", hair: "short", hairColor: "#2a1a12", shoe: "#f5f7fa" };
const opC: Look = { skin: "#d9a06a", body: "#f5f7fa", outfit: "shirt", shirt: "#f5f7fa", hair: "long", hairColor: "#3a1a0a", shoe: "#101828" };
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
    for (const l of lines) { let s = l.s ?? 92; c.font = `900 ${s}px Inter, Arial`; const tw = c.measureText(l.t).width; if (tw > W - 48) { s = Math.floor(s * (W - 48) / tw); c.font = `900 ${s}px Inter, Arial`; } c.fillStyle = l.c ?? "#f5f7fa"; c.fillText(l.t, W / 2, y + (l.s ?? 92) / 2); y += l.s ?? 92; }
  }} />
);
const Strip: React.FC<{ text: string; bg: string; fg: string; frame: string }> = ({ text, bg, fg, frame }) => (
  <CanvasPlane p={[0, 0, 0]} s={[9.2, 1.1]} px={[1280, 140]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    let fs = 92; c.font = `900 ${fs}px Inter, Arial`;
    const tw = c.measureText(text).width; if (tw > W - 56) { fs = Math.floor(fs * (W - 56) / tw); c.font = `900 ${fs}px Inter, Arial`; }
    c.fillStyle = fg; c.fillText(text, W / 2, H / 2 + 2);
  }} />
);

/* Server hall: floor grid, rack rows depth, hanging lights */
const Hall: React.FC<{ t: number }> = ({ t }) => (<>
  <Stars p={[0, 11, -12]} s={[30, 12]} t={t} />
  <Box p={[0, -1.55, -4]} s={[34, 0.5, 16]} color="#234a72" line={0} />
  {[-8,-4,0,4,8].map((x,i)=>(<Box key={i} p={[x,-1.28,-4]} s={[0.22,0.06,13]} color="#2a7ab8" line={0} />))}
  {[-7.5,7.5].map((x,i)=>(<group key={i}>
    <Box p={[x,2.6,-9]} s={[2.6,7.6,1.2]} color="#1c2f4a" line={2} />
    {Array.from({length:8},(_,j)=>(<Box key={j} p={[x,5.6-j*0.85,-8.35]} s={[2.1,0.55,0.08]} color={j%3?"#24405e":"#38d97a"} line={0} />))}
  </group>))}
  {[-5,5].map((x,i)=>(<group key={i}>
    <Glow p={[x,10.6,-8]} r={1.9} color="#bfe8ff" o={0.45} />
    <Ball p={[x,10.6,-8.4]} r={0.4} color="#eaf6ff" />
  </group>))}
  {Array.from({length:24},(_,i)=>(<Ball key={i} p={[-9+(i%8)*2.6,8.6+Math.floor(i/8)*1.1+Math.abs(Math.sin(t*2+i))*0.12,-11]} r={0.22} color={["#8ae8ff","#ffd36a","#ff9a8a","#8affc0"][i%4]} />))}
</>);
/* Giant server rack hero with blinking panels + cable */
const Rack: React.FC<{ p: V3; s?: number; t: number; alarm?: boolean }> = ({ p, s=1, t, alarm }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.4)*0.08,p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.45)*0.14,0]}>
    <Box p={[0,0,0]} s={[4.4,6.4,1.6]} color="#1c2f4a" line={2} />
    {Array.from({length:6},(_,j)=>(<group key={j}>
      <Box p={[0,2.55-j*1.02,0.85]} s={[3.9,0.82,0.1]} color={j%2?"#24405e":"#2c4a6e"} line={1} />
      {Array.from({length:5},(_,i)=>(<Ball key={i} p={[-1.5+i*0.75,2.55-j*1.02,0.95]} r={0.13} color={(Math.floor(t*2)+i+j)%3===0?(alarm?"#ff5a4a":"#38d97a"):"#8ae8ff"} />))}
    </group>))}
    <Box p={[2.6,-1.2,0.4]} s={[0.28,4.2,0.28]} color={alarm?"#ff5a4a":"#ffd36a"} line={0} rot={[0,0,0.25]} />
    <Glow p={[0,0.4,1.4]} r={2.4} color={alarm?"#ff7a5a":"#5ab8ff"} o={0.4} />
  </group>
);
/* Giant employee keycard hero */
const KeyCard: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s=1, t }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.6)*0.14,p[2]]} scale={[s,s,s]} rotation={[Math.sin(t*0.5)*0.1,Math.sin(t*0.7)*0.35,Math.sin(t*0.6)*0.06]}>
    <Box p={[0,0,0]} s={[5.2,3.4,0.28]} color="#f5f0d8" line={2} />
    <Box p={[0,1.25,0.18]} s={[5.2,0.85,0.08]} color="#c8102e" line={0} />
    <Ball p={[-1.7,0.15,0.22]} r={0.62} color="#8a5a3a" />
    <Box p={[-1.7,-0.85,0.22]} s={[1.15,0.75,0.08]} color="#1d4a9a" line={0} />
    {[0.35,-0.15,-0.65].map((y,i)=>(<Box key={i} p={[0.9,y,0.2]} s={[2.4-i*0.4,0.3,0.06]} color="#5a6a7a" line={0} />))}
    <Cyl p={[1.9,-1.05,0.24]} rt={0.42} h={0.1} color="#ffd36a" line={1} rot={[Math.PI/2,0,0]} />
    <Glow p={[0,0,1.0]} r={2.2} color="#ffd36a" o={0.35} />
  </group>
);
/* AI chip core hero, generic, labelled by colour only */
const Chip: React.FC<{ p: V3; s?: number; t: number; color: string; glow: string }> = ({ p, s=1, t, color, glow }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.5)*0.12,p[2]]} scale={[s,s,s]} rotation={[Math.sin(t*0.4)*0.12,Math.sin(t*0.8)*0.45,0]}>
    <Box p={[0,0,0]} s={[3.6,3.6,0.7]} color="#101828" line={2} />
    <Box p={[0,0,0.42]} s={[2.2,2.2,0.25]} color={color} line={1} />
    <Ball p={[0,0,0.75]} r={0.55} color="#f5f7fa" />
    {Array.from({length:16},(_,i)=>{const side=Math.floor(i/4),k=(i%4-1.5)*0.85;const pos:V3=side===0?[k,2.15,0]:side===1?[k,-2.15,0]:side===2?[-2.15,k,0]:[2.15,k,0];return <Box key={i} p={pos} s={side<2?[0.34,0.8,0.3]:[0.8,0.34,0.3]} color="#c9a227" line={0} />;})}
    <Glow p={[0,0,1.2]} r={2.1} color={glow} o={0.45} />
  </group>
);
/* Giant filing document hero */
const Doc: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s=1, t }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.3)*0.1,p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.45)*0.16,Math.sin(t*0.5)*0.03]}>
    <Box p={[0,0,0]} s={[4.2,5.6,0.3]} color="#f5f0d8" line={2} />
    <Box p={[0,2.25,0.2]} s={[4.2,1.05,0.08]} color="#14263a" line={0} />
    {[1.25,0.6,-0.05,-0.7,-1.35].map((y,i)=>(<Box key={i} p={[-0.2,y,0.2]} s={[3.3-(i%3)*0.5,0.34,0.06]} color="#8a94a4" line={0} />))}
    <Cyl p={[1.25,-2.05,0.26]} rt={0.62} h={0.12} color="#c8102e" line={1} rot={[Math.PI/2,0,0]} />
    <Glow p={[0,0.4,1.0]} r={2.1} color="#ffd36a" o={0.32} />
  </group>
);
/* Shield hero */
const Shield: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s=1, t }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.5)*0.12,p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.5)*0.2,0]}>
    <Box p={[0,0.7,0]} s={[3.8,3.2,0.55]} color="#1d7a4a" line={2} />
    <Box p={[0,-1.7,0]} s={[2.5,2.2,0.55]} color="#1d7a4a" line={2} rot={[0,0,Math.PI/4]} />
    <Box p={[-0.55,-0.15,0.4]} s={[1.5,0.42,0.12]} color="#f5f7fa" line={0} rot={[0,0,-0.7]} />
    <Box p={[0.55,0.25,0.4]} s={[2.2,0.42,0.12]} color="#f5f7fa" line={0} rot={[0,0,0.65]} />
    <Glow p={[0,0,1.2]} r={2.3} color="#38d97a" o={0.42} />
  </group>
);
/* Christmas tree hero */
const Tree: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s=1, t }) => (
  <group position={p} scale={[s,s,s]} rotation={[0,t*0.35,0]}>
    <Cyl p={[0,-2.4,0]} rt={0.42} h={1.3} color="#5a3a1a" line={1} />
    {[[-1.2,2.5],[-0.1,1.95],[1.0,1.4],[2.0,0.85]].map(([y,r],i)=>(<Cyl key={i} p={[0,y,0]} rt={0.25} rb={r} h={1.7} color={i%2?"#14663a":"#1d8a4e"} line={1} />))}
    {Array.from({length:14},(_,i)=>{const a=i*2.4,y=-1.6+(i%7)*0.55,r=2.2-(y+1.6)*0.32;return <Ball key={i} p={[Math.cos(a)*r,y,Math.sin(a)*r]} r={0.2} color={["#ff5a4a","#ffd36a","#8ae8ff"][i%3]} />;})}
    <Ball p={[0,3.15,0]} r={0.38} color="#ffd36a" />
    <Glow p={[0,0.6,1.2]} r={2.2} color="#38d97a" o={0.35} />
  </group>
);
/* S1 0-4.9 HOOK */
const K1: Key[] = [{ t: 0, pos: [0, 4.8, 16.5], look: [0, 4.9, -6], fov: 60 }, { t: 4.9, pos: [0, 4.4, 13.6], look: [0, 4.9, -6], fov: 56 }];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 2.2, 2.7, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [2.25, 0.12]]} /><Lights warm="#ffe9c4" /><Hall t={t} />
    <Rack p={[0, 3.6, -6.4]} s={1.15} t={t} alarm />
    <Tree p={[-5.4, 1.6, -5.2]} s={1.0} t={t} />
    <Person p={[5.0, -1.15, -3.8]} h={4.4} look={opA} f={f} shadow pose={{ mood: "shock", arms: "head", lookX: -0.4, nerv: 0.35 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#ff5a4a" lines={[{ t: "2 MODELS", s: 140, c: "#ffd36a" }, { t: "CODE STOLEN", s: 118, c: "#ff9a8a" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="GEMINI 4 · OVER CHRISTMAS" bg="#2a0e14" fg="#ffd36a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S2 4.9-11.13 credential, Dec 24-25 */
const K2: Key[] = [{ t: 4.9, pos: [-1.4, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 11.13, pos: [0.8, 4.4, 14.4], look: [0, 4.9, -6], fov: 56 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 9.6, 10.1, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[5.0, 0.09], [8.55, 0.12]]} /><Lights warm="#cfe8ff" /><Hall t={t} />
    <KeyCard p={[0, 4.0, -6.0]} s={1.25} t={t} />
    <Person p={[-5.2, -1.15, -3.8]} h={4.2} look={opB} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [1, 0.4], lookX: 0.5 }} />
    <Person p={[5.2, -1.15, -3.6]} h={3.8} look={opC} f={f} shadow pose={{ mood: "shock", arms: "head", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#ffd36a" lines={[{ t: "ONE EMPLOYEE", s: 104, c: "#f5f7fa" }, { t: "CREDENTIAL FLAW", s: 96, c: "#ffd36a" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="DEC 24 + 25 · CHRISTMAS EVE + DAY" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group> : null}
  </>);
};
/* S3 11.13-16.97 testing environment */
const K3: Key[] = [{ t: 11.13, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 16.97, pos: [0, 4.3, 14.2], look: [0, 4.9, -6], fov: 55 }];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 15.2, 15.7, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[11.25, 0.1], [14.05, 0.1]]} /><Lights warm="#ffe9c4" /><Hall t={t} />
    <Rack p={[-2.8, 3.6, -6.4]} s={1.05} t={t} />
    <Rack p={[3.2, 3.4, -6.8]} s={0.9} t={t} alarm />
    <Person p={[5.4, -1.15, -3.6]} h={3.9} look={opA} f={f} shadow pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [-1, 0.4], lookX: -0.5, nerv: 0.3 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#0a1a10" frame="#8ae8ff" lines={[{ t: "NOT YOUR PHONE", s: 104, c: "#f5f7fa" }, { t: "A TESTING CLOUD", s: 104, c: "#8ae8ff" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="STANDALONE CLOUD TESTING ENVIRONMENT" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group> : null}
  </>);
};
/* S4 16.97-24.45 Hydrogen + Carbon copies */
const K4: Key[] = [{ t: 16.97, pos: [1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 24.45, pos: [0, 4.4, 14.4], look: [0, 4.9, -6], fov: 56 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 22.6, 23.1, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[17.1, 0.1], [20.7, 0.12], [22.35, 0.12]]} /><Lights warm="#ffd9c4" /><Hall t={t} />
    <Chip p={[-3.1, 4.0, -6.0]} s={1.05} t={t} color="#2a7ab8" glow="#5ab8ff" />
    <Chip p={[3.1, 4.0, -6.0]} s={1.05} t={t} color="#3a3a44" glow="#ffd36a" />
    <Person p={[0, -1.15, -3.4]} h={3.7} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", nerv: 0.3 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#140a10" frame="#ffd36a" lines={[{ t: "HYDROGEN", s: 118, c: "#8ae8ff" }, { t: "+ CARBON COPIES", s: 100, c: "#ffd36a" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="COPIES OF CODE OBTAINED" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S5 24.45-34.07 8-K material */
const K5: Key[] = [{ t: 24.45, pos: [-1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 34.07, pos: [0.4, 4.4, 14.4], look: [0, 4.9, -6], fov: 56 }];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 31.4, 31.9, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[24.6, 0.09], [28.95, 0.12], [31.45, 0.1]]} /><Lights warm="#cfe8ff" /><Hall t={t} />
    <Doc p={[0, 3.9, -6.2]} s={1.2} t={t} />
    <Person p={[-5.2, -1.15, -3.8]} h={4.0} look={opB} f={f} shadow pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [1, 0.4], lookX: 0.5, nerv: 0.3 }} />
    <Person p={[5.2, -1.15, -3.6]} h={3.9} look={opA} f={f} shadow pose={{ mood: "shock", arms: "head", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#ffd36a" lines={[{ t: "FORM 8-K", s: 132, c: "#f5f7fa" }, { t: "ITEM 1.05", s: 116, c: "#ffd36a" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="MATERIAL = INVESTORS TOLD" bg="#2a1a08" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S6 34.07-44.08 blocked, no signs */
const K6: Key[] = [{ t: 34.07, pos: [0, 4.8, 17.6], look: [0, 4.9, -6], fov: 60 }, { t: 44.08, pos: [0, 4.3, 13.8], look: [0, 5, -6], fov: 55 }];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 41.6, 42.1, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[34.2, 0.1], [35.5, 0.12], [39.05, 0.1]]} /><Lights warm="#ffe9c4" /><Hall t={t} />
    <Shield p={[0, 3.9, -6.0]} s={1.2} t={t} />
    <Person p={[-5.2, -1.15, -3.8]} h={4.1} look={opA} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.4 }} />
    <Person p={[5.2, -1.15, -3.6]} h={3.9} look={opC} f={f} shadow pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [-1, 0.4], lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#0a1a10" frame="#38d97a" lines={[{ t: "ACCESS BLOCKED", s: 104, c: "#8affc0" }, { t: "NO TAMPERING SIGNS", s: 84, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="NO CUSTOMER / USER / TRAINING DATA" bg="#0a2018" fg="#8affc0" frame="#38d97a" /></group> : null}
  </>);
};
/* S7 44.08-54.52 unreleased untouched, law enforcement */
const K7: Key[] = [{ t: 44.08, pos: [1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 54.52, pos: [0, 4.4, 14.2], look: [0, 4.9, -6], fov: 56 }];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 52.5, 53.0, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[44.25, 0.1], [48.25, 0.1], [52.45, 0.12]]} /><Lights warm="#ffe9c4" /><Hall t={t} />
    <Chip p={[-3.0, 4.1, -6.2]} s={0.95} t={t} color="#7a4a8c" glow="#c89aff" />
    <Shield p={[3.4, 3.8, -6.2]} s={0.95} t={t} />
    <Person p={[0, -1.15, -3.4]} h={3.8} look={opB} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [1, 0.4], nerv: 0.3 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#c89aff" lines={[{ t: "UNRELEASED MODELS", s: 92, c: "#f5f7fa" }, { t: "NO INDICATION REACHED", s: 76, c: "#c89aff" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="LAW ENFORCEMENT IDENTIFYING ATTACKER" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group> : null}
  </>);
};
/* S8 54.52-63.2 payoff + A/B */
const K8: Key[] = [{ t: 54.52, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 63.2, pos: [0, 4.3, 13.8], look: [0, 4.9, -6], fov: 55 }];
const S8 = ({ t, f }: Ctx) => {
  const qK = seg(t, 60.3, 60.8, Easing.out(Easing.back(1.8)));
  const brandK = seg(t, 62.3, 62.7, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} impacts={[[54.7, 0.1], [59.85, 0.12], [60.4, 0.09]]} /><Lights warm="#ffe9c4" /><Hall t={t} />
    <Tree p={[-4.6, 1.7, -5.4]} s={1.05} t={t} />
    <Chip p={[2.6, 4.2, -6.0]} s={1.1} t={t} color="#2a7ab8" glow="#ff7a5a" />
    <Person p={[5.4, -1.15, -3.6]} h={3.9} look={opA} f={f} shadow pose={{ mood: "shock", arms: "head", lookX: -0.5, nerv: 0.35 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#ff5a4a" lines={[{ t: "YOUR DATA SAFE", s: 100, c: "#8affc0" }, { t: "CODE COPIES OUT", s: 104, c: "#ff9a8a" }]} />
    {qK > 0.02 && t < 62.3 ? <group position={[0, 8.5, -3.2]} scale={[qK, qK, 1]}><Strip text="CONTAINED THEFT, OR BIGGER LEAK?" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[brandK, brandK, 1]}><Strip text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 4.9, 11.13, 16.97, 24.45, 34.07, 44.08, 54.52, 63.2];
export const TdnV142: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#081426">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1830" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#0a1a10" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#140a10" trans="zoom">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#081426" trans="whip">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1a10" trans="flash">{(c) => <S6 {...c} />}</Scene>
    <Scene start={CUTS[6]} end={CUTS[7]} bg="#081426" trans="zoom">{(c) => <S7 {...c} />}</Scene>
    <Scene start={CUTS[7]} end={CUTS[8]} bg="#061426" trans="zoom">{(c) => <S8 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(120,190,255,.05)" />
    <Captions />
  </AbsoluteFill>);
};
