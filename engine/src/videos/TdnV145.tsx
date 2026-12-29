// TDN #145 — Lara calls out Canelo 12 years later, 30 Dec 2026
// Sources The Ring + Boxing News + ESPN; callout only, no talks/response reported.
// Generic toon stand-ins only; no real faces/logos.
// 720x1280 30fps native, 1959 frames, 65.30s.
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
const opA: Look = { skin: "#f2c894", body: "#1d2a5a", outfit: "shirt", shirt: "#1d2a5a", hair: "short", hairColor: "#14141c", shoe: "#101828" };
const opB: Look = { skin: "#d9a06a", body: "#5a1d2a", outfit: "shirt", shirt: "#5a1d2a", hair: "long", hairColor: "#3a1a0a", shoe: "#101828" };
const opC: Look = { skin: "#f2c894", body: "#7a3a12", outfit: "shirt", shirt: "#7a3a12", hair: "short", hairColor: "#b04a12", shoe: "#101828" };
const opD: Look = { skin: "#e8b88a", body: "#2a4a2a", outfit: "shirt", shirt: "#2a4a2a", hair: "short", hairColor: "#5a5a5a", shoe: "#101828" };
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

/* Arena backdrop: crowd tiers, spotlight glows, ring floor depth */
const Arena: React.FC<{ t: number; c?: string }> = ({ t, c = "#1a0e2e" }) => (<>
  <Stars p={[0, 11, -12]} s={[30, 12]} t={t} />
  <Box p={[0, -1.8, -4]} s={[34, 0.5, 16]} color="#241436" line={0} />
  <Box p={[0, -1.52, -4]} s={[34, 0.07, 0.5]} color="#7a4a8c" line={0} />
  {Array.from({length:48},(_,i)=>(<Ball key={i} p={[-12+(i%16)*1.6, 5.2+Math.floor(i/16)*1.15+Math.abs(Math.sin(t*2.2+i))*0.14, -10.5-Math.floor(i/16)*0.7]} r={0.3} color={["#c94a6e","#3a7ab8","#e8c33a","#38d97a","#f5f7fa"][i%5]} />))}
  <Glow p={[-6, 9.5, -8]} r={2.6} color="#ffe9c4" o={0.32} />
  <Glow p={[6, 9.5, -8]} r={2.6} color="#cfe8ff" o={0.32} />
  <Ball p={[0, 10.6, -11]} r={0.85} color="#ffd36a" />
</>);
/* Boxing ring hero: raised canvas, apron, posts, three rope lines */
const Ring: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1], p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.35) * 0.07, 0]}>
    <Box p={[0, -1.15, 0]} s={[8.6, 1.1, 4.6]} color="#2a3a8c" line={2} />
    <Box p={[0, -0.52, 0]} s={[8.2, 0.18, 4.2]} color="#dfe6f2" line={1} />
    <Box p={[0, -0.4, 0]} s={[3.4, 0.05, 1.8]} color="#b8c8e8" line={0} />
    {[-4.05, 4.05].map((x, i) => (<group key={i}>
      <Cyl p={[x, 0.75, 1.95]} rt={0.17} h={3.4} color={i ? "#c94a3a" : "#2a5e9e"} line={1} />
      <Ball p={[x, 2.55, 1.95]} r={0.3} color="#ffd36a" />
      <Cyl p={[x, 0.75, -1.95]} rt={0.15} h={3.4} color="#5e6e8c" line={1} />
    </group>))}
    {[0.15, 1.05, 1.95].map((y, i) => (<group key={i}>
      <Box p={[0, y, 1.95]} s={[8.1, 0.11, 0.11]} color={["#f5f7fa","#c94a3a","#2a5e9e"][i]} line={0} />
      <Box p={[0, y, -1.95]} s={[8.1, 0.11, 0.11]} color="#8a9ab8" line={0} />
      <Box p={[-4.05, y, 0]} s={[0.11, 0.11, 3.9]} color="#8a9ab8" line={0} />
      <Box p={[4.05, y, 0]} s={[0.11, 0.11, 3.9]} color="#8a9ab8" line={0} />
    </group>))}
    <Glow p={[0, 1.6, 1.6]} r={2.8} color="#ffd36a" o={0.3} />
  </group>
);
/* Championship belt hero: gold plates on a strap, gems, shine */
const Belt: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.3) * 0.09, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.5) * 0.16, Math.sin(t * 0.8) * 0.04]}>
    <Box p={[0, 0, -0.25]} s={[8.4, 1.7, 0.35]} color="#7a1d2a" line={2} />
    {[-3.1, 3.1].map((x, i) => (<group key={i}>
      <Cyl p={[x, 0, 0]} rt={0.85} h={0.3} color="#e8c33a" line={2} rot={[Math.PI/2, 0, 0]} />
      <Cyl p={[x, 0, 0.18]} rt={0.58} h={0.1} color="#c9a227" line={0} rot={[Math.PI/2, 0, 0]} />
    </group>))}
    <Cyl p={[0, 0, 0.05]} rt={1.55} h={0.4} color="#ffd36a" line={2} rot={[Math.PI/2, 0, 0]} />
    <Cyl p={[0, 0, 0.3]} rt={1.18} h={0.12} color="#e8c33a" line={0} rot={[Math.PI/2, 0, 0]} />
    <Ball p={[0, 0, 0.45]} r={0.52} color="#2a5e9e" />
    {Array.from({length:8},(_,i)=>{ const a=i/8*Math.PI*2+t*0.4; return <Ball key={i} p={[Math.sin(a)*1.32, Math.cos(a)*1.32, 0.42]} r={0.13} color="#ff5a7a" />; })}
    <Glow p={[0, 0.3, 1.0]} r={2.2} color="#ffd36a" o={0.45} />
  </group>
);
/* Gloves hero: two big detailed gloves facing off */
const Gloves: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1], p[2]]} scale={[s, s, s]}>
    {[-1, 1].map((d, i) => (<group key={i} position={[d * (2.15 + Math.sin(t * 1.6 + i * 2) * 0.16), Math.sin(t * 2 + i) * 0.12, 0]} rotation={[0, -d * 0.35, d * 0.18]}>
      <Ball p={[0, 0.55, 0]} r={1.35} color={i ? "#c94a3a" : "#2a5e9e"} s={[0.92, 1.12, 0.95]} />
      <Ball p={[-d * 0.85, -0.25, 0.55]} r={0.55} color={i ? "#a83a2e" : "#1d4a7a"} s={[0.8, 1.1, 0.8]} />
      <Box p={[0, -1.05, 0]} s={[1.65, 0.85, 1.5]} color="#f5f7fa" line={2} />
      <Box p={[0, -1.05, 0.78]} s={[1.3, 0.5, 0.06]} color="#ffd36a" line={0} />
      <Ball p={[-0.4, 1.25, 0.95]} r={0.3} color="#ffffff" />
    </group>))}
    <Glow p={[0, 0.8, 1.2]} r={2.0} color="#ffd36a" o={0.4} />
  </group>
);
/* Scorecards hero: three judge cards with tally marks */
const Cards: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1], p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.4) * 0.08, 0]}>
    {[-2.85, 0, 2.85].map((x, i) => (<group key={i} position={[x, Math.sin(t * 1.4 + i * 1.3) * 0.1, i === 1 ? 0.35 : 0]} rotation={[0, (i - 1) * -0.14, (i - 1) * 0.05]}>
      <Box p={[0, 0, 0]} s={[2.55, 3.7, 0.16]} color="#f5f7fa" line={2} />
      <Box p={[0, 1.45, 0.12]} s={[2.55, 0.7, 0.06]} color={["#2a5e9e","#c94a3a","#2a5e9e"][i]} line={0} />
      {Array.from({length:5},(_,r)=>(<Box key={r} p={[0, 0.75 - r * 0.52, 0.12]} s={[1.9 - (r % 2) * 0.5, 0.16, 0.05]} color="#8a9ab8" line={0} />))}
      <Ball p={[0, -1.35, 0.16]} r={0.42} color="#ffd36a" />
    </group>))}
    <Glow p={[0, 0.6, 1.0]} r={2.4} color="#cfe8ff" o={0.35} />
  </group>
);
/* Punch bars hero: two rising counters, blue taller */
const Bars: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1], p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.45) * 0.1, 0]}>
    <Box p={[-1.9, 0.55, 0]} s={[2.5, 4.7, 1.6]} color="#2a5e9e" line={2} />
    <Box p={[1.9, 0.2, 0]} s={[2.5, 4.0, 1.6]} color="#c94a3a" line={2} />
    {Array.from({length:6},(_,i)=>(<group key={i}>
      <Box p={[-1.9, -1.35 + i * 0.72, 0.85]} s={[2.1, 0.14, 0.06]} color="#cfe8ff" line={0} />
      <Box p={[1.9, -1.35 + i * 0.62, 0.85]} s={[2.1, 0.14, 0.06]} color="#ffd9c4" line={0} />
    </group>))}
    <Ball p={[-1.9, 3.25 + Math.abs(Math.sin(t * 2.4)) * 0.14, 0.6]} r={0.5} color="#ffd36a" />
    <Ball p={[1.9, 2.55, 0.6]} r={0.42} color="#f5f7fa" />
    <Glow p={[-1.9, 3.1, 1.1]} r={1.8} color="#ffd36a" o={0.45} />
  </group>
);
/* Silent phone hero: big handset, empty speech bubble, no answer */
const Phone: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.1) * 0.07, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.4) * 0.1, Math.sin(t * 0.7) * 0.03]}>
    <Box p={[-1.5, 0, 0]} s={[2.9, 5.4, 0.4]} color="#14141c" line={2} />
    <Box p={[-1.5, 0.25, 0.24]} s={[2.5, 4.5, 0.08]} color="#1d2a4a" line={0} />
    <Ball p={[-1.5, -2.35, 0.28]} r={0.24} color="#8a9ab8" />
    <Ball p={[2.15, 1.55, 0.3]} r={1.45} color="#f5f7fa" s={[1.25, 0.85, 0.4]} />
    <Ball p={[1.15, 0.55, 0.3]} r={0.42} color="#f5f7fa" />
    {[0, 1, 2].map((i) => (<Ball key={i} p={[1.55 + i * 0.62, 1.55 + Math.sin(t * 3 + i) * 0.07, 0.95]} r={0.17} color="#8a9ab8" />))}
    <Box p={[2.15, -1.15, 0.3]} s={[2.6, 0.34, 0.12]} color="#c94a3a" line={1} rot={[0, 0, 0.6]} />
    <Box p={[2.15, -1.15, 0.32]} s={[2.6, 0.34, 0.12]} color="#c94a3a" line={1} rot={[0, 0, -0.6]} />
    <Glow p={[0.4, 0.8, 1.1]} r={2.2} color="#8fc3e8" o={0.32} />
  </group>
);
/* Tokyo tower + calendar hero: reported March return */
const Tokyo: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1], p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.38) * 0.08, 0]}>
    {[-1, 1].map((d, i) => (<Box key={i} p={[-2.5 + d * 0.85, -0.4, 0]} s={[0.34, 5.6, 0.34]} color="#c94a3a" line={1} rot={[0, 0, d * 0.17]} />))}
    {[1.9, 0.7, -0.5, -1.7].map((y, i) => (<Box key={i} p={[-2.5, y, 0]} s={[2.3 - i * 0.28, 0.26, 0.3]} color="#f5f7fa" line={0} />))}
    <Cyl p={[-2.5, 3.15, 0]} rt={0.09} h={1.7} color="#f5f7fa" line={0} />
    <Ball p={[-2.5, 4.05, 0]} r={0.26} color="#ffd36a" />
    <group position={[2.35, 0.35 + Math.sin(t * 1.3) * 0.09, 0.2]} rotation={[0, -0.12, 0.04]}>
      <Box p={[0, 0, 0]} s={[3.3, 3.9, 0.18]} color="#f5f7fa" line={2} />
      <Box p={[0, 1.5, 0.13]} s={[3.3, 0.85, 0.06]} color="#c94a3a" line={0} />
      {Array.from({length:12},(_,i)=>(<Ball key={i} p={[-1.15 + (i % 4) * 0.77, 0.55 - Math.floor(i / 4) * 0.85, 0.16]} r={i === 6 ? 0.3 : 0.17} color={i === 6 ? "#ffd36a" : "#8a9ab8"} />))}
    </group>
    <Glow p={[-2.5, 3.6, 0.9]} r={1.7} color="#ffd36a" o={0.45} />
  </group>
);
/* Scale hero: 160 vs 168 weight plates on a beam */
const Scale: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1], p[2]]} scale={[s, s, s]}>
    <Cyl p={[0, -0.4, 0]} rt={0.32} h={4.6} color="#46537a" line={2} />
    <Ball p={[0, 2.0, 0]} r={0.55} color="#ffd36a" />
    <group rotation={[0, 0, Math.sin(t * 0.9) * 0.07]}>
      <Box p={[0, 1.95, 0]} s={[8.6, 0.3, 0.3]} color="#8a9ab8" line={1} />
      {[-3.6, 3.6].map((x, i) => (<group key={i} position={[x, 0, 0]}>
        <Box p={[0, 0.85, 0]} s={[0.12, 2.0, 0.12]} color="#8a9ab8" line={0} />
        <Cyl p={[0, -0.55, 0]} rt={1.35} h={0.55} color={i ? "#c94a3a" : "#2a5e9e"} line={2} />
        <Cyl p={[0, -1.15, 0]} rt={1.05} h={0.45} color={i ? "#a83a2e" : "#1d4a7a"} line={1} />
        {i ? <Cyl p={[0, -1.65, 0]} rt={0.78} h={0.4} color="#7a2a20" line={1} /> : null}
      </group>))}
    </group>
    <Glow p={[0, 2.1, 0.9]} r={1.9} color="#ffd36a" o={0.4} />
  </group>
);
const lookA: Look = { skin: "#8a5a3a", body: "#2a5e9e", outfit: "shirt", shirt: "#2a5e9e", hair: "short", hairColor: "#14141c", shoe: "#101828" };
const lookB: Look = { skin: "#d9a06a", body: "#c94a3a", outfit: "shirt", shirt: "#c94a3a", hair: "short", hairColor: "#7a3a12", shoe: "#101828" };
const lookC: Look = { skin: "#f2c894", body: "#3a5e4a", outfit: "shirt", shirt: "#3a5e4a", hair: "short", hairColor: "#2a2a32", shoe: "#101828" };
/* S1 0-11.29 HOOK 12 YEARS / CANELO + oldest champion at 43 */
const K1: Key[] = [{ t: 0, pos: [0, 4.8, 16.5], look: [0, 4.9, -6], fov: 60 }, { t: 11.29, pos: [0, 4.4, 13.4], look: [0, 4.9, -6], fov: 56 }];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 5.25, 5.75, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.08, 0.08], [5.35, 0.08], [8.9, 0.07]]} /><Lights warm="#ffe9c4" /><Arena t={t} />
    <Ring p={[0, 2.4, -6.3]} s={1.12} t={t} />
    <Gloves p={[0, 4.6, -4.6]} s={0.92} t={t} />
    <Person p={[-5.5, -1.15, -3.6]} h={3.6} look={lookA} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.85, armR: [1, 0.35], lookX: 0.5 }} />
    <Person p={[5.5, -1.15, -3.6]} h={3.6} look={lookB} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.85, armR: [-1, 0.35], lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#12081f" frame="#ffd36a" lines={[{ t: "12 YEARS LATER", s: 128, c: "#ffd36a" }, { t: "LARA CALLS OUT CANELO", s: 84, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="UNFINISHED BUSINESS · AGE 43" bg="#2a1f08" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S2 11.29-21.78 Australia: KO Tszyu round 10, behind on cards, 6th stoppage in 8 */
const K2: Key[] = [{ t: 11.29, pos: [-1.4, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 21.78, pos: [0.8, 4.4, 14.2], look: [0, 4.9, -6], fov: 56 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 19.4, 19.9, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[11.4, 0.08], [15.25, 0.1], [19.5, 0.08]]} /><Lights warm="#ffe9c4" /><Arena t={t} />
    <Ring p={[0, 1.9, -6.6]} s={1.05} t={t} />
    <Belt p={[0, 5.6, -5.2]} s={1.02} t={t} />
    <Person p={[-5.5, -1.15, -3.6]} h={3.6} look={lookA} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.4 }} />
    <Person p={[5.5, -1.15, -3.6]} h={3.6} look={lookC} f={f} shadow pose={{ mood: "shock", arms: "head", lookX: -0.4, nerv: 0.3 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#0a1626" frame="#ffd36a" lines={[{ t: "ROUND 10 KO IN AUSTRALIA", s: 84, c: "#ffd36a" }, { t: "LARA STOPPED TIM TSZYU", s: 80, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="6TH STOPPAGE IN 8 FIGHTS" bg="#14263a" fg="#8affc0" frame="#38d97a" /></group> : null}
  </>);
};
/* S3 21.78-28.45 pitch: many felt I won, July 12 2014 Las Vegas */
const K3: Key[] = [{ t: 21.78, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 28.45, pos: [0, 4.3, 14.0], look: [0, 4.9, -6], fov: 55 }];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 25.8, 26.3, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[21.9, 0.08], [25.9, 0.08]]} /><Lights warm="#ffd9c4" /><Arena t={t} />
    <Gloves p={[0, 3.9, -6.0]} s={1.25} t={t} />
    <Person p={[-5.5, -1.15, -3.5]} h={3.5} look={lookA} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.85, armR: [1, 0.35], lookX: 0.5 }} />
    <Person p={[5.5, -1.15, -3.5]} h={3.5} look={lookB} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.85, armR: [-1, 0.35], lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#1a0e14" frame="#ff9a8a" lines={[{ t: "\"MANY FELT I WON\"", s: 104, c: "#ff9a8a" }, { t: "LARA'S PITCH TO CANELO", s: 64, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="JULY 12, 2014 · LAS VEGAS" bg="#2a0e14" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S4 28.45-40.51 disputed split decision + 107-97 CompuBox */
const K4: Key[] = [{ t: 28.45, pos: [1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 40.51, pos: [0, 4.4, 14.2], look: [0, 4.9, -6], fov: 56 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 35.65, 36.15, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[28.55, 0.08], [30.85, 0.07], [35.75, 0.08]]} /><Lights warm="#cfe8ff" /><Arena t={t} />
    <Cards p={[-2.6, 3.9, -6.4]} s={1.02} t={t} />
    <Bars p={[3.9, 3.1, -5.6]} s={0.82} t={t} />
    <Person p={[-5.6, -1.15, -3.5]} h={3.5} look={lookC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.4 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#8fc3e8" lines={[{ t: "115-113 · 117-111 · 113-115", s: 92, c: "#cfe8ff" }, { t: "DISPUTED SPLIT DECISION", s: 72, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="LARA OUTLANDED HIM 107-97" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S5 40.51-47.38 catch: only a callout, no talks, no answer */
const K5: Key[] = [{ t: 40.51, pos: [-1.2, 4.8, 17.6], look: [0, 4.9, -6], fov: 60 }, { t: 47.38, pos: [0.4, 4.4, 13.9], look: [0, 4.9, -6], fov: 55 }];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 43.3, 43.8, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[40.6, 0.08], [43.4, 0.09]]} /><Lights warm="#c9d8ff" /><Arena t={t} />
    <Phone p={[0, 3.9, -6.2]} s={1.12} t={t} />
    <Person p={[-5.5, -1.15, -3.6]} h={3.6} look={lookA} f={f} shadow pose={{ mood: "worry", arms: "head", lookX: 0.5, nerv: 0.3 }} />
    <Person p={[5.5, -1.15, -3.6]} h={3.6} look={lookB} f={f} shadow pose={{ mood: "worry", arms: "point", armK: 0.85, armR: [-1, 0.4], lookX: -0.4 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#140f1a" frame="#ff5a4a" lines={[{ t: "ONLY A CALLOUT", s: 124, c: "#ff9a8a" }, { t: "NO REMATCH AGREED", s: 84, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="NO TALKS REPORTED · NO ANSWER" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S6 47.38-58.65 Charlo front-runner Tokyo March, Mbilli Oct 31 */
const K6: Key[] = [{ t: 47.38, pos: [0, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 58.65, pos: [0, 4.3, 13.9], look: [0, 5, -6], fov: 55 }];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 52.8, 53.3, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[47.5, 0.08], [52.9, 0.08], [57.4, 0.07]]} /><Lights warm="#ffe9c4" /><Arena t={t} />
    <Tokyo p={[0, 3.7, -6.3]} s={1.12} t={t} />
    <Person p={[-5.5, -1.15, -3.6]} h={3.6} look={lookC} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.85, armR: [1, 0.35], lookX: 0.5 }} />
    <Person p={[5.5, -1.15, -3.6]} h={3.6} look={lookB} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.4 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#0a1a10" frame="#38d97a" lines={[{ t: "CHARLO LEADS THE RACE", s: 88, c: "#8affc0" }, { t: "REPORTED TOKYO RETURN: MARCH", s: 60, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="CANELO BEAT MBILLI OCT 31" bg="#0a2018" fg="#8affc0" frame="#38d97a" /></group> : null}
  </>);
};
/* S7 58.65-65.30 payoff: 160 to 168, should Canelo settle it */
const K7: Key[] = [{ t: 58.65, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 65.3, pos: [0, 4.3, 13.8], look: [0, 4.9, -6], fov: 55 }];
const S7 = ({ t, f }: Ctx) => {
  const qK = seg(t, 61.85, 62.35, Easing.out(Easing.back(1.8)));
  const brandK = seg(t, 64.55, 64.9, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[58.75, 0.08], [61.95, 0.09]]} /><Lights warm="#ffe9c4" /><Arena t={t} />
    <Scale p={[0, 3.6, -6.4]} s={1.12} t={t} />
    <Person p={[-2.2, -1.15, -3.7]} h={3.9} look={lookA} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.3 }} />
    <Person p={[2.2, -1.15, -3.7]} h={3.9} look={lookB} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.3 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#12081f" frame="#ffd36a" lines={[{ t: "160 TO 168", s: 140, c: "#ffd36a" }, { t: "LARA WOULD MOVE UP", s: 80, c: "#f5f7fa" }]} />
    {qK > 0.02 && t < 64.55 ? <group position={[0, 8.5, -3.2]} scale={[qK, qK, 1]}><Strip text="SHOULD CANELO SETTLE IT?" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[brandK, brandK, 1]}><Strip text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 11.29, 21.78, 28.45, 40.51, 47.38, 58.65, 65.3];
export const TdnV145: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#12081f">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1626" trans="ghost">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#1a0e14" trans="ghost">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#081426" trans="ghost">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#140f1a" trans="ghost">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1a10" trans="ghost">{(c) => <S6 {...c} />}</Scene>
    <Scene start={CUTS[6]} end={CUTS[7]} bg="#12081f" trans="ghost">{(c) => <S7 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,190,90,.05)" />
    <Captions />
  </AbsoluteFill>);
};
