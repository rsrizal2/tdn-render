// TDN #138 — US strike on Havana military facility/naval shipyard, 28 Dec 2026
// Sources Reuters + AP/WSJ/Military.com 28 Dec 2026. Framing: drone/missile
// program = Trump says / Cuba denies; 32 bombs = Trump told Fox News.
// No claim jets entered or stayed out of Cuban airspace. Sober, no gore.
// Generic toon stand-ins only: no likeness, logos, or real insignia.
// 720x1280 30fps native, 1994 frames, 66.47s.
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
const opA: Look = { skin: "#f2c894", body: "#1d4a9a", outfit: "shirt", shirt: "#1d4a9a", hair: "short", hairColor: "#2a1a12", shoe: "#101828" };
const opB: Look = { skin: "#8a5a3a", body: "#5a6a4a", outfit: "shirt", shirt: "#5a6a4a", hair: "short", hairColor: "#14141c", shoe: "#101828" };
const opC: Look = { skin: "#d9a06a", body: "#7a2a2a", outfit: "shirt", shirt: "#7a2a2a", hair: "long", hairColor: "#3a1a0a", shoe: "#101828" };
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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.28) contrast(1.07) brightness(1.02)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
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
/* Night harbor: stars, moon, water, dock strip, distant city blocks */
const Harbor: React.FC<{ t: number }> = ({ t }) => (<>
  <Stars p={[0, 11, -12]} s={[30, 12]} t={t} />
  <Ball p={[7.5, 10.5, -11]} r={0.95} color="#f5f0d8" />
  <Glow p={[7.5, 10.5, -10.5]} r={2.2} color="#ffe9c4" o={0.35} />
  <Box p={[0, -1.6, -4]} s={[32, 0.5, 15]} color="#0a2233" line={0} />
  <Box p={[0, -1.28, -2]} s={[32, 0.1, 0.5]} color="#3a4a55" line={0} />
  {Array.from({ length: 10 }, (_, i) => (
    <Box key={i} p={[-8 + i * 1.8 + Math.sin(t * 1.3 + i * 1.7) * 0.35, -1.12, -6.5 - (i % 3) * 1.4]} s={[1.3, 0.14, 0.3]} color={i % 2 ? "#2a7ab0" : "#8ae8ff"} line={0} rot={[0, 0, Math.sin(t * 1.3 + i) * 0.1]} />
  ))}
  {[-9, -6.5, 6.8, 9.2].map((x, i) => (
    <group key={i} position={[x, -1.15, -9.5]}>
      <Box p={[0, 1.6 + (i % 2) * 0.7, 0]} s={[1.9, 3.2 + (i % 2) * 1.4, 1.4]} color="#14263a" line={1} />
      {[0.8, 1.7, 2.6].map((y, j) => <Box key={j} p={[-0.45 + (j % 2) * 0.9, y + (i % 2) * 0.5, 0.74]} s={[0.4, 0.5, 0.05]} color="#ffd36a" line={0} />)}
    </group>
  ))}
</>);
/* Generic stealth jet hero: fuselage, swept wings, canopy, tail fins, panels */
const Jet: React.FC<{ p: V3; s?: number; t: number; bank?: number }> = ({ p, s = 1, t, bank = 0 }) => (
  <group position={[p[0] + Math.sin(t * 0.9) * 0.25, p[1] + Math.sin(t * 1.6) * 0.14, p[2]]} scale={[s, s, s]} rotation={[0.06, 0.55 + Math.sin(t * 0.5) * 0.12, bank + Math.sin(t * 0.8) * 0.04]}>
    <Box p={[0, 0, 0]} s={[5.6, 0.85, 1.5]} color="#4a5a68" line={2} />
    <Cyl p={[3.15, 0, 0]} rt={0.06} rb={0.44} h={1.5} color="#5a6c7c" line={2} rot={[0, 0, -Math.PI / 2]} />
    <Ball p={[1.55, 0.5, 0]} r={0.62} color="#8ae8ff" s={[1.7, 0.62, 0.85]} />
    <Box p={[-0.7, -0.12, 1.85]} s={[2.9, 0.16, 2.6]} color="#3d4c5a" line={2} rot={[0, 0.5, 0]} />
    <Box p={[-0.7, -0.12, -1.85]} s={[2.9, 0.16, 2.6]} color="#3d4c5a" line={2} rot={[0, -0.5, 0]} />
    <Box p={[-2.55, 0.62, 0.62]} s={[1.25, 1.25, 0.14]} color="#46586a" line={2} rot={[0, 0, -0.28]} />
    <Box p={[-2.55, 0.62, -0.62]} s={[1.25, 1.25, 0.14]} color="#46586a" line={2} rot={[0, 0, -0.28]} />
    <Box p={[-2.9, 0, 0]} s={[0.35, 0.62, 1.15]} color="#232c36" line={1} />
    <Glow p={[-3.35, 0, 0]} r={0.85} color="#ffb08a" o={0.55} />
    {[-1.6, -0.4, 0.8].map((x, i) => <Box key={i} p={[x, 0.45, 0]} s={[0.08, 0.05, 1.34]} color="#8a9cae" line={0} />)}
    <Box p={[0.4, -0.46, 0.45]} s={[1.7, 0.08, 0.55]} color="#2c3844" line={1} />
    <Box p={[0.4, -0.46, -0.45]} s={[1.7, 0.08, 0.55]} color="#2c3844" line={1} />
  </group>
);
/* Naval shipyard: 4 warehouses, crane, ship hull, containers */
const Shipyard: React.FC<{ p: V3; s?: number; t: number; smoke?: boolean }> = ({ p, s = 1, t, smoke = false }) => (
  <group position={p} scale={[s, s, s]}>
    {[-4.2, -1.45, 1.3, 4.05].map((x, i) => (
      <group key={i} position={[x, 0, -0.6 - (i % 2) * 0.7]}>
        <Box p={[0, 1.35, 0]} s={[2.5, 2.7, 2.2]} color={i % 2 ? "#6a5a44" : "#7a6a50"} line={2} />
        <Cyl p={[0, 2.95, 0]} rt={0.02} rb={1.85} h={0.75} color="#4a3d2c" line={2} rot={[0, Math.PI / 4, 0]} />
        <Box p={[0, 1.0, 1.13]} s={[1.5, 1.9, 0.07]} color="#2c3844" line={1} />
        {[0.45, 0.95, 1.45].map((y, j) => <Box key={j} p={[0, y, 1.18]} s={[1.5, 0.07, 0.04]} color="#8a9cae" line={0} />)}
        {smoke && i % 2 === 0 ? Array.from({ length: 4 }, (_, j) => {
          const k = ((t * 0.16 + j / 4 + i * 0.2) % 1);
          return <Ball key={j} p={[Math.sin(t + j * 2) * 0.3 * k, 3.4 + k * 2.6, 0]} r={0.42 + k * 0.75} color="#9aa4ae" s={[1, 0.8, 0.7]} />;
        }) : null}
      </group>
    ))}
    <group position={[5.6, 0, 0.8]}>
      <Box p={[0, 2.6, 0]} s={[0.32, 5.2, 0.32]} color="#c87a2a" line={2} />
      <Box p={[-1.9, 5.05, 0]} s={[4.1, 0.3, 0.3]} color="#c87a2a" line={2} />
      <Box p={[-3.4, 3.9 + Math.sin(t * 0.9) * 0.25, 0]} s={[0.07, 2.1, 0.07]} color="#f5f0d8" line={0} />
      <Box p={[-3.4, 2.75 + Math.sin(t * 0.9) * 0.25, 0]} s={[1.15, 0.62, 0.62]} color="#14663a" line={2} />
    </group>
    <group position={[-5.9, 0.1, 1.6]} rotation={[0, 0.35, Math.sin(t * 1.1) * 0.015]}>
      <Box p={[0, 0.55, 0]} s={[3.6, 1.0, 1.25]} color="#37424e" line={2} />
      <Cyl p={[2.15, 0.55, 0]} rt={0.05} rb={0.62} h={0.85} color="#37424e" line={2} rot={[0, 0, -Math.PI / 2]} />
      <Box p={[-0.9, 1.45, 0]} s={[1.15, 0.85, 0.95]} color="#e8e2d4" line={2} />
      <Box p={[-0.9, 1.62, 0.5]} s={[0.85, 0.34, 0.05]} color="#123a5a" line={0} />
      <Cyl p={[0.55, 1.75, 0]} rt={0.17} h={1.35} color="#7a2a2a" line={1} />
    </group>
    {[[-2.6, "#1d4a9a"], [2.9, "#a81e2e"]].map(([x, c], i) => (
      <Box key={i} p={[x as number, 0.42, 2.3]} s={[1.9, 0.84, 0.95]} color={c as string} line={2} />
    ))}
  </group>
);
/* Aerial drone hero */
const Drone: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 2.1) * 0.16, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.7) * 0.2, Math.sin(t * 1.3) * 0.05]}>
    <Box p={[0, 0, 0]} s={[1.5, 0.42, 1.05]} color="#37424e" line={2} />
    <Ball p={[0.35, -0.3, 0]} r={0.3} color="#8ae8ff" s={[1, 0.85, 1]} />
    {[[-1.05, 0.8], [1.05, 0.8], [-1.05, -0.8], [1.05, -0.8]].map(([x, z], i) => (
      <group key={i} position={[x, 0.16, z]}>
        <Box p={[-x * 0.42, -0.05, -z * 0.42]} s={[0.95, 0.12, 0.16]} color="#232c36" line={1} rot={[0, Math.atan2(z, x), 0]} />
        <Cyl p={[0, 0.05, 0]} rt={0.62} h={0.05} color="#c8d2dc" line={1} rot={[0, t * 9 + i, 0]} />
        <Ball p={[0, 0.1, 0]} r={0.14} color="#c8102e" />
      </group>
    ))}
    <Glow p={[0, -0.55, 0.4]} r={0.8} color="#8ae8ff" o={0.4} />
  </group>
);
/* Underwater drone / torpedo-shaped vehicle in water band */
const SubDrone: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0] + Math.sin(t * 0.8) * 0.3, p[1] + Math.sin(t * 1.4) * 0.1, p[2]]} scale={[s, s, s]} rotation={[0, 0, Math.sin(t) * 0.03]}>
    <Cyl p={[0, 0, 0]} rt={0.52} h={3.4} color="#c8a21d" line={2} rot={[0, 0, Math.PI / 2]} />
    <Ball p={[1.72, 0, 0]} r={0.52} color="#a8841a" s={[0.75, 1, 1]} />
    <Box p={[-1.85, 0.42, 0]} s={[0.65, 0.85, 0.12]} color="#8a6c14" line={2} />
    <Box p={[-1.85, 0, 0]} s={[0.65, 0.12, 1.15]} color="#8a6c14" line={2} />
    {[0.9, 0.1, -0.7].map((x, i) => <Cyl key={i} p={[x, 0, 0]} rt={0.56} h={0.13} color="#37424e" line={1} rot={[0, 0, Math.PI / 2]} />)}
    {Array.from({ length: 6 }, (_, i) => {
      const k = ((t * 0.3 + i / 6) % 1);
      return <Ball key={i} p={[-2.2 - k * 1.3, Math.sin(i * 2.4 + t * 3) * 0.3, 0.3]} r={0.09 + k * 0.1} color="#cfeeff" />;
    })}
  </group>
);
/* Airliner hero */
const Airliner: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.2) * 0.12, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.45) * 0.1, Math.sin(t * 0.7) * 0.03]}>
    <Cyl p={[0, 0, 0]} rt={0.78} h={6.2} color="#eef2f6" line={2} rot={[0, 0, Math.PI / 2]} />
    <Ball p={[3.1, 0, 0]} r={0.78} color="#eef2f6" s={[0.85, 1, 1]} />
    <Box p={[2.65, 0.32, 0.62]} s={[0.95, 0.34, 0.3]} color="#123a5a" line={0} rot={[0, 0.35, 0]} />
    {Array.from({ length: 9 }, (_, i) => <Ball key={i} p={[-2.3 + i * 0.56, 0.28, 0.76]} r={0.13} color="#2a7ab0" s={[1, 1, 0.35]} />)}
    <Box p={[-0.5, -0.28, 2.15]} s={[2.3, 0.15, 3.1]} color="#c8d2dc" line={2} rot={[0, 0.42, 0]} />
    <Box p={[-0.5, -0.28, -2.15]} s={[2.3, 0.15, 3.1]} color="#c8d2dc" line={2} rot={[0, -0.42, 0]} />
    <Box p={[-3.0, 0.95, 0]} s={[1.15, 1.7, 0.15]} color="#1d4a9a" line={2} rot={[0, 0, -0.3]} />
    <Cyl p={[-0.15, -0.95, 1.85]} rt={0.42} h={1.15} color="#37424e" line={2} rot={[0, 0, Math.PI / 2]} />
    <Cyl p={[-0.15, -0.95, -1.85]} rt={0.42} h={1.15} color="#37424e" line={2} rot={[0, 0, Math.PI / 2]} />
    <Box p={[0.1, -0.15, 0.8]} s={[4.6, 0.3, 0.05]} color="#c8102e" line={0} />
  </group>
);
/* Embassy-style building + suitcase */
const Embassy: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 1.9, 0]} s={[4.6, 3.8, 2.2]} color="#e8ddc8" line={2} />
    <Cyl p={[0, 4.25, 0]} rt={0.02} rb={3.3} h={1.0} color="#7a2a2a" line={2} rot={[0, Math.PI / 4, 0]} />
    {[-1.7, -0.58, 0.58, 1.7].map((x, i) => <Cyl key={i} p={[x, 1.9, 1.18]} rt={0.17} h={3.4} color="#f5f0d8" line={1} />)}
    <Box p={[0, 1.15, 1.14]} s={[0.95, 2.3, 0.08]} color="#2c1c10" line={1} />
    {[-1.15, 1.15].map((x, i) => <Box key={i} p={[x, 2.75, 1.14]} s={[0.72, 0.95, 0.06]} color="#ffd36a" line={0} />)}
    <Cyl p={[2.85, 2.6, 0.4]} rt={0.06} h={5.2} color="#c8d2dc" line={1} />
    <Box p={[2.28, 4.75 + Math.sin(t * 2) * 0.05, 0.4]} s={[1.15, 0.72, 0.05]} color="#5a6a7a" line={1} rot={[0, Math.sin(t * 2.2) * 0.12, 0]} />
    <group position={[-3.15, 0.05, 1.5]} rotation={[0, 0.3, 0]}>
      <Box p={[0, 0.62, 0]} s={[1.25, 1.24, 0.5]} color="#7a4a1a" line={2} />
      <Box p={[0, 0.62, 0.27]} s={[1.25, 0.14, 0.04]} color="#ffd36a" line={0} />
      <Box p={[0, 1.42, 0]} s={[0.62, 0.1, 0.12]} color="#3a2410" line={1} />
    </group>
  </group>
);
/* Capitol-style dome (generic) */
const Dome: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 1.35, 0]} s={[6.4, 2.7, 2.4]} color="#e8e2d4" line={2} />
    {[-2.6, -1.75, -0.9, 0.9, 1.75, 2.6].map((x, i) => <Cyl key={i} p={[x, 1.35, 1.28]} rt={0.16} h={2.5} color="#f8f4e8" line={1} />)}
    <Box p={[0, 2.95, 0]} s={[3.4, 0.5, 2.5]} color="#d8d0bc" line={2} />
    <Ball p={[0, 3.35, 0]} r={1.55} color="#3d7a6a" s={[1, 0.92, 0.85]} />
    <Cyl p={[0, 5.15, 0]} rt={0.3} h={0.75} color="#2c5a4e" line={1} />
    <Ball p={[0, 5.68, 0]} r={0.2} color="#ffd36a" />
    <Glow p={[0, 5.7, 0.5]} r={0.9} color="#ffd36a" o={0.4} />
    {[-2.2, 2.2].map((x, i) => <Box key={i} p={[x, 1.9, 1.24]} s={[0.8, 1.0, 0.06]} color="#ffd36a" line={0} />)}
  </group>
);
/* Island + Florida distance markers */
const Island: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0, 0]} s={[8.6, 0.55, 2.5]} color="#14663a" line={2} rot={[0, 0, 0.03]} />
    <Box p={[0, 0.34, 0]} s={[8.2, 0.22, 2.15]} color="#1d8a4a" line={0} rot={[0, 0, 0.03]} />
    {[-3.4, -1.2, 1.4, 3.5].map((x, i) => (
      <group key={i} position={[x, 0.42, (i % 2) * 0.7 - 0.35]}>
        <Cyl p={[0, 0.75, 0]} rt={0.1} h={1.5} color="#5a3a1a" line={1} rot={[0, 0, 0.12]} />
        {[0, 1, 2, 3].map((j) => <Box key={j} p={[Math.cos(j * 1.7) * 0.55, 1.62, Math.sin(j * 1.7) * 0.3]} s={[1.25, 0.1, 0.34]} color="#1d8a4a" line={0} rot={[0, j * 1.7, 0.35]} />)}
      </group>
    ))}
    <Ball p={[-2.1, 0.75, 0.85]} r={0.3} color="#c8102e" />
    <Cyl p={[-2.1, 0.32, 0.85]} rt={0.04} rb={0.16} h={0.55} color="#c8102e" line={0} />
  </group>
);
/* S1 0-4.49 HOOK: 32 bombs on Havana, ties cut */
const K1: Key[] = [{ t: 0, pos: [0, 4.8, 16.5], look: [0, 4.9, -6], fov: 60 }, { t: 4.49, pos: [0, 4.4, 13.4], look: [0, 4.9, -6], fov: 56 }];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 2.97, 3.47, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [3.1, 0.1]]} /><Lights warm="#ffe9c4" /><Harbor t={t} />
    <Jet p={[0, 6.4, -6.4]} s={1.3} t={t} bank={-0.1} />
    <Shipyard p={[0, -1.15, -7.2]} s={0.92} t={t} smoke />
    <Person p={[-5.15, -1.15, -3.2]} h={3.6} look={opB} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Person p={[5.25, -1.15, -3.2]} h={3.6} look={opC} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [-1, 0.4], lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#140a0a" frame="#ff5a4a" lines={[{ t: "32 BOMBS ON HAVANA", s: 104, c: "#f5f7fa" }, { t: "TRUMP SAYS", s: 104, c: "#ffd36a" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="CUBA JUST CUT TIES WITH AMERICA" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S2 4.49-10.59 biggest since Bay of Pigs 1961 */
const K2: Key[] = [{ t: 4.49, pos: [-1.4, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 10.59, pos: [0.8, 4.4, 14.2], look: [0, 4.9, -6], fov: 56 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 8.82, 9.32, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[4.65, 0.09], [7.0, 0.1], [9.0, 0.1]]} /><Lights warm="#cfe8ff" /><Harbor t={t} />
    <Island p={[0, 1.6, -6.6]} s={1.25} t={t} />
    <Jet p={[3.9, 7.0, -6.2]} s={0.82} t={t} bank={0.14} />
    <Jet p={[-4.3, 7.6, -7.0]} s={0.62} t={t} bank={-0.12} />
    <Person p={[5.15, -1.15, -3.3]} h={3.8} look={opA} f={f} shadow pose={{ mood: "shock", arms: "head", lookX: -0.5, nerv: 0.35 }} />
    <Person p={[-5.1, -1.15, -3.3]} h={3.6} look={opB} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#8ae8ff" lines={[{ t: "BIGGEST U.S. STRIKE ON CUBA", s: 76, c: "#f5f7fa" }, { t: "SINCE 1961", s: 124, c: "#ffd36a" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="SINCE THE BAY OF PIGS" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group> : null}
  </>);
};
/* S3 10.59-19.84 2am Eastern Dec 28, F-35s, shipyard, SOUTHCOM */
const K3: Key[] = [{ t: 10.59, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 19.84, pos: [0, 4.3, 14.0], look: [0, 4.9, -6], fov: 55 }];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 18.06, 18.56, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[10.75, 0.1], [13.3, 0.1], [18.2, 0.1]]} /><Lights warm="#ffe9c4" /><Harbor t={t} />
    <Jet p={[-1.2, 6.7, -6.2]} s={1.22} t={t} bank={-0.08} />
    <Jet p={[4.6, 8.3, -7.4]} s={0.7} t={t} bank={0.1} />
    <Shipyard p={[0, -1.15, -7.0]} s={1.0} t={t} smoke />
    <Person p={[-5.15, -1.15, -3.2]} h={3.6} look={opC} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [1, 0.4], lookX: 0.5 }} />
    <Person p={[5.25, -1.15, -3.2]} h={3.6} look={opB} f={f} shadow pose={{ mood: "worry", arms: "head", lookX: -0.5, nerv: 0.3 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#0a1220" frame="#ffd36a" lines={[{ t: "DEC 28 · 2 A.M. EASTERN", s: 84, c: "#ffd36a" }, { t: "F-35S HIT HAVANA PORT", s: 88, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="SOUTHERN COMMAND LED IT" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group> : null}
  </>);
};
/* S4 19.84-32.54 4 warehouses, drones, 32 all hit, no fire back, no troops */
const K4: Key[] = [{ t: 19.84, pos: [1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 32.54, pos: [0, 4.4, 13.8], look: [0, 4.9, -6], fov: 55 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 26.13, 26.63, Easing.out(Easing.back(1.8)));
  const cK = seg(t, 30.07, 30.57, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[20.0, 0.1], [23.2, 0.1], [26.3, 0.1], [30.2, 0.09]]} /><Lights warm="#ffd9c4" /><Harbor t={t} />
    <Shipyard p={[0, -0.4, -7.4]} s={0.95} t={t} smoke />
    <Drone p={[-3.6, 5.6, -5.6]} s={1.25} t={t} />
    <Drone p={[3.9, 6.4, -6.2]} s={0.9} t={t} />
    <Box p={[0, 0.45, -4.6]} s={[11.5, 1.5, 0.25]} color="#0e3a5a" line={0} />
    <SubDrone p={[0.6, 0.5, -4.2]} s={1.05} t={t} />
    <Person p={[-5.15, -1.15, -3.2]} h={3.6} look={opB} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Person p={[5.25, -1.15, -3.2]} h={3.6} look={opA} f={f} shadow pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [-1, 0.4], lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#140f08" frame="#ffd36a" lines={[{ t: "4 WAREHOUSES TARGETED", s: 84, c: "#ffd36a" }, { t: "AERIAL + UNDERWATER DRONES", s: 68, c: "#f5f7fa" }]} />
    {bK > 0.02 && t < 30.07 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="TRUMP: 32 BOMBS, ALL HIT" bg="#2a1a08" fg="#ffd36a" frame="#ffd36a" /></group> : null}
    {cK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[cK, cK, 1]}><Strip text="NO FIRE BACK · NO GROUND TROOPS" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group> : null}
  </>);
};
/* S5 32.54-45.65 Trump says program / Cuba denies / 1 injured, small fire out */
const K5: Key[] = [{ t: 32.54, pos: [-1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 45.65, pos: [0.4, 4.4, 14.0], look: [0, 4.9, -6], fov: 55 }];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 36.08, 36.58, Easing.out(Easing.back(1.8)));
  const cK = seg(t, 42.39, 42.89, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[32.7, 0.1], [36.25, 0.1], [42.55, 0.1]]} /><Lights warm="#cfe8ff" /><Harbor t={t} />
    <Drone p={[-3.4, 5.4, -5.8]} s={1.35} t={t} />
    <group position={[3.8, 2.2, -6.2]} rotation={[0, -0.2, 0]}>
      <Cyl p={[0, 0.4, 0]} rt={0.42} h={4.6} color="#5a6a4a" line={2} rot={[0, 0, 0.5]} />
      <Cyl p={[1.18, 2.35, 0]} rt={0.02} rb={0.42} h={0.95} color="#c8102e" line={2} rot={[0, 0, 0.5]} />
      <Box p={[-1.15, -1.55, 0]} s={[0.95, 1.15, 0.12]} color="#46543c" line={2} rot={[0, 0, 0.5]} />
      <Box p={[0.15, -0.5, 0.45]} s={[0.14, 2.6, 0.06]} color="#e8ddc8" line={0} rot={[0, 0, 0.5]} />
    </group>
    <Shipyard p={[0, -1.15, -8.0]} s={0.78} t={t} smoke />
    <Person p={[-5.1, -1.15, -3.3]} h={3.8} look={opA} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [1, 0.4], lookX: 0.5 }} />
    <Person p={[5.2, -1.15, -3.3]} h={3.8} look={opC} f={f} shadow pose={{ mood: "worry", arms: "head", lookX: -0.5, nerv: 0.3 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#140a0a" frame="#ff5a4a" lines={[{ t: "TRUMP SAYS: DRONE + MISSILE", s: 72, c: "#ffd36a" }, { t: "CUBA DENIES IT", s: 112, c: "#f5f7fa" }]} />
    {bK > 0.02 && t < 42.39 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="NO OFFENSIVE WEAPONS, CUBA SAYS" bg="#0a2018" fg="#8affc0" frame="#38d97a" /></group> : null}
    {cK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[cK, cK, 1]}><Strip text="1 INJURED · SMALL FIRE PUT OUT" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group> : null}
  </>);
};
/* S6 45.65-56.10 FAA ban, 24 flights cancelled, ties severed, diplomats out */
const K6: Key[] = [{ t: 45.65, pos: [0, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 56.1, pos: [0, 4.3, 13.8], look: [0, 5, -6], fov: 55 }];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 50.39, 50.89, Easing.out(Easing.back(1.8)));
  const cK = seg(t, 52.57, 53.07, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[45.8, 0.1], [50.55, 0.1], [52.75, 0.1]]} /><Lights warm="#ffe9c4" /><Harbor t={t} />
    <Airliner p={[-1.6, 6.3, -6.4]} s={1.12} t={t} />
    <Embassy p={[3.9, -1.15, -6.6]} s={0.95} t={t} />
    <Island p={[-4.4, 0.9, -6.8]} s={0.62} t={t} />
    <Person p={[-5.15, -1.15, -3.2]} h={3.6} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Person p={[5.25, -1.15, -3.2]} h={3.6} look={opB} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [-1, 0.4], lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#8ae8ff" lines={[{ t: "FAA BARS U.S. FLIGHTS", s: 88, c: "#f5f7fa" }, { t: "FROM CUBAN AIRSPACE", s: 84, c: "#ffd36a" }]} />
    {bK > 0.02 && t < 52.57 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="AMERICAN CANCELS 24 CUBA FLIGHTS" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
    {cK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[cK, cK, 1]}><Strip text="DIPLOMATS ORDERED OUT" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S7 56.10-61.72 China/Russia/Mexico condemn, Congress authorization asked */
const K7: Key[] = [{ t: 56.1, pos: [1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 61.72, pos: [0, 4.4, 14.2], look: [0, 4.9, -6], fov: 56 }];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 59.37, 59.87, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[56.25, 0.1], [59.55, 0.1]]} /><Lights warm="#cfe8ff" /><Harbor t={t} />
    <Dome p={[0, -1.15, -6.8]} s={1.25} t={t} />
    {[-5.6, -3.9, 4.1, 5.8].map((x, i) => (
      <group key={i} position={[x, 5.9 + Math.sin(t * 1.5 + i) * 0.14, -6.0]}>
        <Cyl p={[0, -0.9, 0]} rt={0.05} h={2.6} color="#c8d2dc" line={1} />
        <Box p={[0.62, 0.28, 0]} s={[1.25, 0.78, 0.05]} color={["#c8102e", "#1d4a9a", "#14663a", "#e8ddc8"][i]} line={1} rot={[0, Math.sin(t * 2 + i) * 0.15, 0]} />
      </group>
    ))}
    <Person p={[-5.15, -1.15, -3.2]} h={3.6} look={opA} f={f} shadow pose={{ mood: "worry", arms: "head", lookX: 0.5, nerv: 0.3 }} />
    <Person p={[5.25, -1.15, -3.2]} h={3.6} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#0a1220" frame="#ffd36a" lines={[{ t: "CHINA · RUSSIA · MEXICO", s: 84, c: "#ffd36a" }, { t: "CONDEMN THE STRIKE", s: 88, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="WHERE DID CONGRESS AUTHORIZE IT?" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group> : null}
  </>);
};
/* S8 61.72-66.47 payoff: threat stopped or crisis 90 miles from Florida + A/B */
const K8: Key[] = [{ t: 61.72, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 66.47, pos: [0, 4.3, 13.8], look: [0, 4.9, -6], fov: 55 }];
const S8 = ({ t, f }: Ctx) => {
  const qK = seg(t, 62.61, 63.11, Easing.out(Easing.back(1.8)));
  const brandK = seg(t, 65.35, 65.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} impacts={[[61.9, 0.1], [64.25, 0.09]]} /><Lights warm="#ffe9c4" /><Harbor t={t} />
    <Island p={[-2.6, 1.5, -6.6]} s={0.95} t={t} />
    <group position={[4.6, 1.2, -6.6]}>
      <Box p={[0, 0.4, 0]} s={[1.15, 3.6, 1.7]} color="#c87a2a" line={2} rot={[0, 0, -0.16]} />
      <Box p={[0.3, 2.5, 0]} s={[0.95, 0.8, 1.5]} color="#d98a34" line={2} rot={[0, 0, -0.16]} />
      {[-0.9, 0.1, 1.1].map((y, i) => <Box key={i} p={[0.62 - y * 0.14, y + 0.6, 0.88]} s={[0.42, 0.5, 0.05]} color="#ffd36a" line={0} />)}
    </group>
    <Jet p={[0.4, 7.1, -6.6]} s={0.95} t={t} bank={0.08} />
    {Array.from({ length: 7 }, (_, i) => (
      <Ball key={i} p={[-3.4 + i * 1.15, 4.35 + Math.sin(i * 0.9) * 0.22, -5.4]} r={0.13} color="#ffd36a" />
    ))}
    <Person p={[-5.15, -1.15, -3.2]} h={3.7} look={opB} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Person p={[5.25, -1.15, -3.2]} h={3.7} look={opA} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [-1, 0.4], lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#140a0a" frame="#ff5a4a" lines={[{ t: "90 MILES FROM FLORIDA", s: 88, c: "#ffd36a" }, { t: "THREAT STOPPED, OR CRISIS?", s: 76, c: "#f5f7fa" }]} />
    {qK > 0.02 && t < 65.35 ? <group position={[0, 8.5, -3.2]} scale={[qK, qK, 1]}><Strip text="A) THREAT STOPPED  B) CRISIS STARTED" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[brandK, brandK, 1]}><Strip text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 4.49, 10.59, 19.84, 32.54, 45.65, 56.1, 61.72, 66.47];
export const TdnV138: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a0d18">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#081426" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#0a1220" trans="whip">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#140f08" trans="zoom">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#140a0a" trans="flash">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#081426" trans="whip">{(c) => <S6 {...c} />}</Scene>
    <Scene start={CUTS[6]} end={CUTS[7]} bg="#0a1220" trans="zoom">{(c) => <S7 {...c} />}</Scene>
    <Scene start={CUTS[7]} end={CUTS[8]} bg="#0a0d18" trans="zoom">{(c) => <S8 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,170,120,.05)" />
    <Captions />
  </AbsoluteFill>);
};
