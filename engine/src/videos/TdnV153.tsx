// TDN #153 — Chinese cars banned in US until at least 2042 (signed 30 Dec 2026)
// Sources Reuters + CNN + USA TODAY, 31 Dec 2026. Generic car/buildings only: no logos/faces/footage.
// 720x1280 30fps native, 2124 frames, 70.8s.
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

/* City gate set: road, skyline, lamps, barrier posts — fg/mg/bg depth */
const Set: React.FC<{ t: number }> = ({ t }) => (<>
  <Stars p={[0, 11, -14]} s={[32, 12]} t={t} />
  <Box p={[0, -1.55, -4]} s={[38, 0.5, 18]} color="#232a36" line={0} />
  {[-2.2, 2.2].map((x, i) => (<Box key={i} p={[x, -1.28, -4]} s={[0.3, 0.06, 15]} color="#ffd36a" line={0} />))}
  {[-7, -3.5, 0, 3.5, 7].map((x, i) => (<Box key={i} p={[x, -1.27, -1 + (i % 2) * -4]} s={[0.9, 0.05, 0.35]} color="#f5f7fa" line={0} />))}
  {[-11, -7.5, -4, 4, 7.5, 11].map((x, i) => (<group key={i}>
    <Box p={[x, 2.6 + (i % 3), -12]} s={[2.9, 9 + (i % 3) * 2.4, 1.2]} color={i % 2 ? "#16263e" : "#1d3350"} line={1} />
    {[0, 1, 2, 3, 4, 5].map((j) => (<Box key={j} p={[x - 0.7 + (j % 2) * 1.4, 0.4 + Math.floor(j / 2) * 2.1 + (i % 3), -11.3]} s={[0.62, 0.85, 0.08]} color={(j + i) % 3 ? "#ffd36a" : "#8ae8ff"} line={0} />))}
  </group>))}
  {[-6.4, 6.4].map((x, i) => (<group key={i}>
    <Box p={[x, 2.4, -6.5]} s={[0.28, 7.6, 0.28]} color="#39465a" line={1} />
    <Ball p={[x, 6.45, -6.5]} r={0.42} color="#fff3d8" />
    <Glow p={[x, 6.45, -6.1]} r={1.7} color="#ffe9c4" o={0.42} />
  </group>))}
</>);
/* Hero generic EV: detailed panels, wheels, lights, sensor pod, grille */
const Car: React.FC<{ p: V3; s?: number; t: number; color?: string; flip?: boolean }> = ({ p, s = 1, t, color = "#c8102e", flip }) => (
  <group position={[p[0], p[1] + Math.sin(t * 2.1) * 0.045, p[2]]} scale={[(flip ? -1 : 1) * s, s, s]} rotation={[0, Math.sin(t * 0.5) * 0.07, 0]}>
    <Box p={[0, 0.95, 0]} s={[7.4, 1.35, 2.5]} color={color} line={2} />
    <Box p={[2.9, 0.62, 0]} s={[2.2, 0.75, 2.3]} color={color} line={1} />
    <Box p={[-0.35, 2.15, 0]} s={[3.9, 1.25, 2.25]} color="#16263e" line={2} />
    <Box p={[-0.35, 2.82, 0]} s={[4.1, 0.22, 2.35]} color={color} line={1} />
    {[-1.45, -0.35, 0.75].map((x, i) => (<Box key={i} p={[x, 2.18, 1.16]} s={[0.92, 0.95, 0.07]} color="#8ae8ff" line={0} />))}
    <Box p={[3.95, 1.02, 0]} s={[0.35, 0.85, 2.1]} color="#101828" line={1} />
    {[0, 1, 2].map((j) => (<Box key={j} p={[4.14, 0.78 + j * 0.27, 0]} s={[0.06, 0.13, 1.85]} color="#c9d4e2" line={0} />))}
    {[-0.78, 0.78].map((z, i) => (<group key={i}>
      <Ball p={[4.05, 1.42, z]} r={0.34} color="#fff3b0" />
      <Glow p={[4.35, 1.42, z]} r={0.95} color="#ffe9a0" o={0.5} />
      <Ball p={[-3.78, 1.3, z]} r={0.24} color="#ff5a4a" />
    </group>))}
    {[-1.9, 0.1, 1.9].map((x, i) => (<Box key={i} p={[x, 1.05, 1.27]} s={[0.1, 1.15, 0.06]} color="#7a0a1e" line={0} />))}
    {[-0.9, 1.0].map((x, i) => (<Box key={i} p={[x, 1.52, 1.3]} s={[0.75, 0.14, 0.08]} color="#f5f7fa" line={0} />))}
    <Box p={[1.85, 2.35, 1.35]} s={[0.55, 0.4, 0.18]} color="#101828" line={1} />
    <Cyl p={[-0.35, 3.18, 0]} rt={0.52} h={0.42} color="#101828" line={2} />
    <Ball p={[-0.35, 3.48, 0]} r={0.3} color="#8ae8ff" />
    {[-2.45, 2.45].map((x, i) => (<group key={i} position={[x, 0.18, 1.05]}>
      <Cyl p={[0, 0, 0]} rt={0.92} h={0.55} color="#14141c" line={2} rot={[Math.PI / 2, 0, 0]} />
      <Cyl p={[0, 0, 0.3]} rt={0.5} h={0.1} color="#c9d4e2" line={1} rot={[Math.PI / 2, 0, 0]} />
      {[0, 1, 2, 3, 4].map((j) => (<Ball key={j} p={[Math.cos(j * 1.257 + t * 1.4) * 0.34, Math.sin(j * 1.257 + t * 1.4) * 0.34, 0.38]} r={0.11} color="#39465a" />))}
    </group>))}
    <Glow p={[0, 1.6, 1.9]} r={3.0} color="#ff8a7a" o={0.32} />
  </group>
);
/* Striped barrier arm + posts */
const Barrier: React.FC<{ t: number }> = ({ t }) => (<>
  {[-5.6, 5.6].map((x, i) => (<group key={i}>
    <Box p={[x, 0.6, -3.1]} s={[0.85, 3.6, 0.85]} color="#39465a" line={2} />
    <Ball p={[x, 2.65, -3.1]} r={0.34} color={Math.sin(t * 5 + i * 3) > 0 ? "#ff5a4a" : "#7a1a12"} />
  </group>))}
  <group position={[0, 1.95 + Math.sin(t * 1.8) * 0.05, -3.1]}>
    {[-4.8, -3.2, -1.6, 0, 1.6, 3.2, 4.8].map((x, i) => (<Box key={i} p={[x, 0, 0]} s={[1.6, 0.52, 0.3]} color={i % 2 ? "#f5f7fa" : "#c8102e"} line={1} />))}
  </group>
</>);
/* Generic capitol dome */
const Dome: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={p} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.45) * 0.1, 0]}>
    <Box p={[0, 0.4, 0]} s={[8.6, 2.6, 2.2]} color="#e8e2d2" line={2} />
    {[-3.4, -2.05, -0.7, 0.7, 2.05, 3.4].map((x, i) => (<Cyl key={i} p={[x, 0.45, 1.15]} rt={0.3} h={2.5} color="#f5f0d8" line={1} />))}
    <Box p={[0, 1.95, 0]} s={[9.2, 0.55, 2.5]} color="#c9bfa4" line={1} />
    <Cyl p={[0, 3.1, 0]} rt={1.85} rb={2.35} h={1.9} color="#2a6a8c" line={2} />
    <Ball p={[0, 4.35, 0]} r={1.15} color="#2a6a8c" />
    <Box p={[0, 5.6, 0]} s={[0.16, 1.5, 0.16]} color="#c9a227" line={1} />
    <Ball p={[0, 6.45, 0]} r={0.34} color="#ffd36a" />
    <Glow p={[0, 3.2, 1.8]} r={2.6} color="#cfe8ff" o={0.4} />
  </group>
);
/* Giant signed document + pen */
const Doc: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.5) * 0.09, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.5) * 0.16, -0.05]}>
    <Box p={[0, 0, 0]} s={[4.4, 5.6, 0.28]} color="#f5f0d8" line={2} />
    {[1.9, 1.25, 0.6, -0.05].map((y, i) => (<Box key={i} p={[-0.25, y, 0.18]} s={[3.3 - (i % 2) * 0.7, 0.3, 0.07]} color="#39465a" line={0} />))}
    <Cyl p={[1.15, -1.55, 0.24]} rt={0.72} h={0.12} color="#c8102e" line={1} rot={[Math.PI / 2, 0, 0]} />
    <Ball p={[1.15, -1.55, 0.36]} r={0.3} color="#ffd36a" />
    <group position={[2.9, -0.7, 0.7]} rotation={[0, 0, -0.8 + Math.sin(t * 3) * 0.08]}>
      <Cyl p={[0, 0, 0]} rt={0.3} h={3.6} color="#101828" line={2} />
      <Cyl p={[0, -2.05, 0]} rt={0.05} rb={0.3} h={0.7} color="#ffd36a" line={1} />
    </group>
    <Glow p={[0, 0.4, 1.2]} r={2.4} color="#ffe9c4" o={0.42} />
  </group>
);
/* Brick tariff wall */
const Wall: React.FC<{ t: number }> = ({ t }) => (<>
  {[0, 1, 2, 3, 4].map((r) => (<group key={r}>
    {[-4.4, -2.2, 0, 2.2, 4.4].map((x, i) => (<Box key={i} p={[x + (r % 2) * 0.55, -0.55 + r * 1.02, -3.4]} s={[2.05, 0.92, 0.75]} color={(r + i) % 2 ? "#8c4a2a" : "#a85a34"} line={1} />))}
  </group>))}
  <Ball p={[0, 4.9 + Math.sin(t * 2.4) * 0.12, -3.2]} r={0.5} color="#ffd36a" />
</>);
/* Sensor rings around car */
const Rings: React.FC<{ t: number }> = ({ t }) => (<>
  {[0, 1, 2].map((i) => { const k = ((t * 0.55 + i / 3) % 1); return (
    <group key={i} position={[0, 3.6, -5.4]} scale={[1 + k * 2.6, 0.55 + k * 1.1, 1]}>
      <Cyl p={[0, 0, 0]} rt={1.6} h={0.07} color="#8ae8ff" line={0} rot={[Math.PI / 2, 0, 0]} />
    </group>); })}
  {[-3.6, 3.6].map((x, i) => (<group key={i}>
    <Ball p={[x, 5.6 + Math.sin(t * 2 + i * 3) * 0.25, -4.6]} r={0.55} color="#f5f7fa" />
    <Ball p={[x, 5.6 + Math.sin(t * 2 + i * 3) * 0.25, -4.0]} r={0.27} color="#101828" />
  </group>))}
</>);
const mk = (a: number, b: number, x0: number, x1: number): Key[] => [{ t: a, pos: [x0, 4.8, 17.2], look: [0, 4.9, -6], fov: 60 }, { t: b, pos: [x1, 4.3, 13.9], look: [0, 4.9, -6], fov: 55 }];
/* S1 0-6.68 HOOK */
const S1 = ({ t, f }: Ctx) => { const bK = seg(t, 3.2, 3.7, Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(0, 6.68, 0, 0)} impacts={[[0.08, 0.12], [3.25, 0.12]]} /><Lights warm="#ffe9c4" /><Set t={t} />
  <Car p={[0, 0.1, -6.2]} s={1.08} t={t} />
  <Barrier t={t} />
  <Person p={[-5.4, -1.15, -3.6]} h={3.9} look={opA} f={f} shadow pose={{ mood: "shock", arms: "head", lookX: 0.5 }} />
  <Board p={[0, 12.6, -10.2]} w={13.8} bg="#160608" frame="#ffd36a" lines={[{ t: "CHINESE CARS BANNED", s: 118, c: "#f5f7fa" }, { t: "UNTIL 2042", s: 158, c: "#ffd36a" }]} />
  {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="CAN BE EXTENDED INDEFINITELY" bg="#2a0e14" fg="#ffd36a" frame="#ff5a4a" /></group> : null}
</>); };
/* S2 signed */
const S2 = ({ t, f }: Ctx) => { const bK = seg(t, 10.4, 10.9, Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(6.68, 13.23, -1.4, 0.8)} impacts={[[6.85, 0.09], [10.5, 0.12]]} /><Lights warm="#cfe8ff" /><Set t={t} />
  <Dome p={[-2.7, 0.6, -7.2]} s={0.92} t={t} />
  <Doc p={[3.3, 2.9, -5.6]} s={0.95} t={t} />
  <Person p={[0.2, -1.15, -3.5]} h={3.9} look={opB} f={f} shadow pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [1, 0.4], lookX: 0.5 }} />
  <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#ffd36a" lines={[{ t: "CONNECTED VEHICLE", s: 108, c: "#f5f7fa" }, { t: "SECURITY ACT", s: 132, c: "#ffd36a" }]} />
  {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="SIGNED DEC 30 · NEAR UNANIMOUS" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group> : null}
</>); };
/* S3 scope */
const S3 = ({ t, f }: Ctx) => { const bK = seg(t, 17.4, 17.9, Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(13.23, 21.51, 1.2, -0.4)} impacts={[[13.4, 0.1], [17.5, 0.12]]} /><Lights warm="#ffe9c4" /><Set t={t} />
  <Car p={[0, 0.1, -6.4]} s={1.0} t={t} color="#2a6a8c" />
  <Barrier t={t} />
  {[-4.9, -1.65, 1.65, 4.9].map((x, i) => (<group key={i}>
    <Box p={[x, 5.4, -8.6]} s={[0.16, 5.4, 0.16]} color="#c9d4e2" line={1} />
    <Box p={[x + 0.75, 7.45 + Math.sin(t * 3 + i) * 0.09, -8.6]} s={[1.5, 0.95, 0.1]} color={["#c8102e", "#2a4a8c", "#128a48", "#101828"][i]} line={1} />
  </group>))}
  <Person p={[5.3, -1.15, -3.6]} h={3.9} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
  <Board p={[0, 12.6, -10.2]} w={13.8} bg="#160608" frame="#ff5a4a" lines={[{ t: "IMPORT · MAKE · SELL", s: 112, c: "#f5f7fa" }, { t: "ALL PROHIBITED", s: 126, c: "#ff9a8a" }]} />
  {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="CHINA · RUSSIA · IRAN · NORTH KOREA" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
</>); };
/* S4 eyes and ears */
const S4 = ({ t, f }: Ctx) => { const bK = seg(t, 26.0, 26.5, Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(21.51, 30.62, -1.2, 0.6)} impacts={[[21.7, 0.1], [26.1, 0.12]]} /><Lights warm="#ffd9c4" /><Set t={t} />
  <Car p={[0, 0.1, -6.2]} s={1.1} t={t} />
  <Rings t={t} />
  <Person p={[-5.3, -1.15, -3.6]} h={3.9} look={opA} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [1, 0.4], lookX: 0.5 }} />
  <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#8ae8ff" lines={[{ t: "DIGITAL EYES", s: 130, c: "#f5f7fa" }, { t: "AND EARS ON WHEELS", s: 104, c: "#8ae8ff" }]} />
  {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="CAMERAS · MICS · SENSORS · JOBS" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group> : null}
</>); };
/* S5 not from zero */
const S5 = ({ t, f }: Ctx) => { const bK = seg(t, 40.5, 41.0, Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(30.62, 43.03, 1.0, -0.6)} impacts={[[30.8, 0.1], [36.0, 0.1], [40.6, 0.12]]} /><Lights warm="#ffe9c4" /><Set t={t} />
  <Car p={[0, 0.35, -7.4]} s={0.95} t={t} />
  <Wall t={t} />
  <Person p={[-5.4, -1.15, -3.2]} h={3.9} look={opB} f={f} shadow pose={{ mood: "shock", arms: "head", lookX: 0.5 }} />
  <Person p={[5.4, -1.15, -3.2]} h={3.9} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
  <Board p={[0, 12.6, -10.2]} w={13.8} bg="#160608" frame="#ffd36a" lines={[{ t: "100% TARIFF", s: 148, c: "#ffd36a" }, { t: "ALREADY SINCE 2024", s: 104, c: "#f5f7fa" }]} />
  {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="BYD CARS NOT SOLD IN US TODAY" bg="#2a0e14" fg="#ffd36a" frame="#ffd36a" /></group> : null}
</>); };
/* S6 price gap */
const S6 = ({ t, f }: Ctx) => { const bK = seg(t, 48.4, 48.9, Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(43.03, 54.11, -1.2, 0.6)} impacts={[[43.2, 0.1], [48.5, 0.12]]} /><Lights warm="#cfe8ff" /><Set t={t} />
  <Car p={[-3.1, -0.15, -5.6]} s={0.62} t={t} />
  <Car p={[3.2, 0.55, -6.6]} s={0.92} t={t + 2} color="#5a6a7a" flip />
  <Person p={[0, -1.15, -3.4]} h={3.8} look={opA} f={f} shadow pose={{ mood: "shock", arms: "up", nerv: 0.25 }} />
  <Board p={[0, 12.6, -10.2]} w={13.8} bg="#0a1a10" frame="#38d97a" lines={[{ t: "$20K-$25K vs $52,144", s: 112, c: "#8affc0" }, { t: "THE PRICE GAP", s: 126, c: "#ffd36a" }]} />
  {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="AVG US NEW CAR · NOV 2026" bg="#0a2018" fg="#8affc0" frame="#38d97a" /></group> : null}
</>); };
/* S7 fine + Beijing */
const S7 = ({ t, f }: Ctx) => { const bK = seg(t, 60.9, 61.4, Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(54.11, 64.62, 1.2, -0.4)} impacts={[[54.3, 0.1], [58.0, 0.1], [61.0, 0.12]]} /><Lights warm="#ffd9c4" /><Set t={t} />
  <Car p={[-1.4, 0.1, -6.4]} s={0.98} t={t} />
  <Doc p={[4.1, 3.4, -5.4]} s={0.8} t={t + 1} />
  <Person p={[5.2, -1.15, -3.6]} h={3.9} look={opB} f={f} shadow pose={{ mood: "shock", arms: "head", lookX: -0.5 }} />
  <Board p={[0, 12.6, -10.2]} w={13.8} bg="#160608" frame="#ff5a4a" lines={[{ t: "$1.5 MILLION", s: 140, c: "#ffd36a" }, { t: "MINIMUM FINE PER CAR", s: 100, c: "#ff9a8a" }]} />
  {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="BEIJING: WEAPONIZING TRADE" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
</>); };
/* S8 payoff */
const S8 = ({ t, f }: Ctx) => { const qK = seg(t, 67.7, 68.2, Easing.out(Easing.back(1.8))); const brandK = seg(t, 69.9, 70.3, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={mk(64.62, 70.8, 0, 0)} impacts={[[64.8, 0.1], [67.8, 0.12]]} /><Lights warm="#ffe9c4" /><Set t={t} />
  <Car p={[0, 0.1, -6.2]} s={1.08} t={t} />
  <Barrier t={t} />
  <Person p={[-5.4, -1.15, -3.6]} h={3.9} look={opC} f={f} shadow pose={{ mood: "happy", arms: "up", lookX: 0.5 }} />
  <Person p={[5.4, -1.15, -3.6]} h={3.9} look={opA} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
  <Board p={[0, 12.6, -10.2]} w={13.8} bg="#160608" frame="#ffd36a" lines={[{ t: "CHEAPEST CARS", s: 126, c: "#f5f7fa" }, { t: "LOCKED OUT A GENERATION", s: 92, c: "#ffd36a" }]} />
  {qK > 0.02 && t < 69.9 ? <group position={[0, 8.5, -3.2]} scale={[qK, qK, 1]}><Strip text="A) SECURITY FIRST  B) CHEAPER CARS" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  {brandK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[brandK, brandK, 1]}><Strip text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" frame="#7a4a8c" /></group> : null}
</>); };
const CUTS = [0, 6.68, 13.23, 21.51, 30.62, 43.03, 54.11, 64.62, 70.8];
export const TdnV153: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#160608">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#081426" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#160608" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#081426" trans="zoom">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#160608" trans="whip">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1a10" trans="flash">{(c) => <S6 {...c} />}</Scene>
    <Scene start={CUTS[6]} end={CUTS[7]} bg="#160608" trans="zoom">{(c) => <S7 {...c} />}</Scene>
    <Scene start={CUTS[7]} end={CUTS[8]} bg="#160608" trans="zoom">{(c) => <S8 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,180,120,.05)" />
    <Captions />
  </AbsoluteFill>);
};
