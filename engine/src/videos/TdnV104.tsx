// TDN v104 — "40,000 BOMBS, 15-DAY CLOCK": Dec 18 State Dept formally
// notified Congress of nearly $7B offensive weapons for Israel ($2.8B =
// 40,000 2,000-lb bombs + 20,000 bunker-penetrating warheads, $3.2B Boeing
// guided munitions, ~$1B interceptors; part of 13 sales ~$7.8B, 4 countries).
// Shaheen + Meeks held the bomb package since September; Shaheen: premature,
// blows through holds, $6B narrower count. State Dept: fully consulted.
// Congress has 15 calendar days to block, window closes before Jan 3.
// Sources: Reuters 19 Dec 2026; Washington Examiner 19 Dec 2026.
// 9:16 720x1280 30fps native, 1977 frames (65.87s). HQ-30 scale2.
// CUTS=[0,5.95,12.45,20.2,27.1,32.85,45.85,56.7,65.87]
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane, Shadow } from "../style/toon";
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
const Stamp: React.FC<{ p: V3; w: number; text: string; color?: string }> = ({ p, w, text, color = "#e5233a" }) => (
  <group position={p} rotation={[0, 0, -0.14]}>
    <CanvasPlane p={[0, 0, 0]} s={[w, w * 0.3]} px={[1024, 307]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.strokeStyle = color; c.lineWidth = 16; c.strokeRect(14, 14, W - 28, H - 28);
      c.fillStyle = color; c.textAlign = "center"; c.textBaseline = "middle";
      let fs = 118; c.font = `900 ${fs}px Inter, Arial`;
      while (c.measureText(text).width > W - 110 && fs > 30) { fs -= 6; c.font = `900 ${fs}px Inter, Arial`; }
      c.fillText(text, W / 2, H / 2 + 4);
    }} />
  </group>
);
const Backdrop: React.FC<{ wall: string; floorA: string; floorB: string; glow: string }> = ({ wall, floorA, floorB, glow }) => (<>
  <Floor kind="tile" a={floorA} b={floorB} unit={2.6} w={60} d={52} />
  <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color={wall} line={0} />
  <Glow p={[0, 8.5, -9.5]} r={4.2} color={glow} o={0.28} />
</>);
/* cinematic push-in with lateral drift (orbit feel), never static */
const cam = (a: number, b: number, dir = 1): Key[] => [
  { t: a, pos: [-1.6 * dir, 5.0, 16.2], look: [0, 4.2, -6], fov: 60 },
  { t: (a + b) / 2, pos: [0, 4.5, 14.2], look: [0, 4.2, -6], fov: 58 },
  { t: b, pos: [1.6 * dir, 4.2, 13.4], look: [0, 4.2, -6], fov: 57 },
];

const shaheen: Look = { skin: "#f2c894", body: "#7a1f3a", outfit: "blazer", hair: "bob", hairColor: "#d8d8e0", shoe: "#0c0c12" };
const meeks: Look = { skin: "#6e4525", body: "#1d2f6e", outfit: "suit", tie: "#e5233a", hair: "grey", shoe: "#0c0c12" };
const official: Look = { skin: "#e8b98d", body: "#23232e", outfit: "suit", tie: "#ffd36a", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };

/* ---- hero objects ---- */
const Bomb: React.FC<{ p: V3; s?: number; rotZ?: number; color?: string; label?: string }> = ({ p, s = 1, rotZ = -0.5, color = "#3d4a2a", label }) => (
  <group position={p} rotation={[0, 0, rotZ]} scale={[s, s, s]}>
    <Cyl p={[0, 0, 0]} rt={0.85} h={4.4} color={color} rot={[0, 0, Math.PI / 2]} />
    <Cyl p={[2.85, 0, 0]} rt={0.1} rb={0.85} h={1.5} color="#2c3620" rot={[0, 0, -Math.PI / 2]} />
    <Cyl p={[1.5, 0, 0]} rt={0.88} h={0.34} color="#ffd36a" rot={[0, 0, Math.PI / 2]} line={2} />
    <Cyl p={[-1.2, 0, 0]} rt={0.88} h={0.3} color="#e5233a" rot={[0, 0, Math.PI / 2]} line={2} />
    <Box p={[-2.55, 0.85, 0]} s={[1.1, 1.15, 0.14]} color="#2c3620" />
    <Box p={[-2.55, -0.85, 0]} s={[1.1, 1.15, 0.14]} color="#2c3620" />
    <Box p={[-2.55, 0, 0.85]} s={[1.1, 0.14, 1.15]} color="#2c3620" />
    <Box p={[-2.55, 0, -0.85]} s={[1.1, 0.14, 1.15]} color="#2c3620" />
    {[0.6, 0.1, -0.4].map((x) => <Ball key={x} p={[x, 0.55, 0.68]} r={0.11} color="#c9d1b8" ink={0.02} />)}
    {label ? <CanvasPlane p={[0.1, 0, 0.87]} s={[2.6, 0.72]} px={[640, 176]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.fillStyle = "#f5f7fa"; c.textAlign = "center"; c.textBaseline = "middle";
      c.font = "900 92px Inter, Arial"; c.fillText(label, W / 2, H / 2);
    }} /> : null}
  </group>
);
const Warhead: React.FC<{ p: V3; s?: number; rotZ?: number }> = ({ p, s = 1, rotZ = -0.9 }) => (
  <group position={p} rotation={[0, 0, rotZ]} scale={[s, s, s]}>
    <Cyl p={[0, 0, 0]} rt={0.62} h={3.4} color="#4a4f5a" rot={[0, 0, Math.PI / 2]} />
    <Cyl p={[2.45, 0, 0]} rt={0.04} rb={0.62} h={1.7} color="#f07818" rot={[0, 0, -Math.PI / 2]} />
    <Cyl p={[0.9, 0, 0]} rt={0.65} h={0.3} color="#ffd36a" rot={[0, 0, Math.PI / 2]} line={2} />
    <Box p={[-2.0, 0.62, 0]} s={[0.9, 0.95, 0.12]} color="#333842" />
    <Box p={[-2.0, -0.62, 0]} s={[0.9, 0.95, 0.12]} color="#333842" />
  </group>
);
const ClockHero: React.FC<{ p: V3; t: number; r?: number }> = ({ p, t, r = 1.9 }) => (
  <group position={p}>
    <Cyl p={[0, 0, -0.16]} rt={r + 0.22} h={0.3} color="#e5233a" rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 0, 0]} rt={r} h={0.3} color="#f5f7fa" rot={[Math.PI / 2, 0, 0]} />
    {Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * Math.PI * 2; return <Ball key={i} p={[Math.sin(a) * r * 0.82, Math.cos(a) * r * 0.82, 0.18]} r={0.09} color="#101828" ink={0.01} />; })}
    <group rotation={[0, 0, -t * 1.4]}><Box p={[0, r * 0.34, 0.2]} s={[0.14, r * 0.68, 0.06]} color="#101828" line={1} /></group>
    <group rotation={[0, 0, -t * 5.2]}><Box p={[0, r * 0.42, 0.24]} s={[0.07, r * 0.84, 0.05]} color="#e5233a" line={1} /></group>
    <Ball p={[0, 0, 0.26]} r={0.16} color="#ffd36a" ink={0.02} />
  </group>
);
const Capitol: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.4, 0]} s={[11, 0.8, 3.2]} color="#d8dbe4" />
    <Box p={[0, 1.5, 0]} s={[9.6, 1.4, 2.8]} color="#eef0f5" />
    {[-4.2, -3.1, -2.0, -1.0, 1.0, 2.0, 3.1, 4.2].map((x) => <Cyl key={x} p={[x, 3.4, 1.15]} rt={0.26} h={2.6} color="#ffffff" line={2} />)}
    <Box p={[0, 4.95, 0]} s={[10.2, 0.55, 3.0]} color="#d8dbe4" />
    <Box p={[-5.6, 2.2, 0]} s={[1.8, 3.6, 2.6]} color="#e2e5ee" />
    <Box p={[5.6, 2.2, 0]} s={[1.8, 3.6, 2.6]} color="#e2e5ee" />
    <Cyl p={[0, 5.9, 0]} rt={1.9} h={1.3} color="#eef0f5" />
    <Ball p={[0, 6.7, 0]} r={1.95} color="#9fc2ee" s={[1, 0.78, 1]} />
    <Cyl p={[0, 8.45, 0]} rt={0.09} rb={0.3} h={1.1} color="#ffd36a" line={2} />
    <Ball p={[0, 9.15, 0]} r={0.2} color="#ffd36a" ink={0.02} />
    {[-3.6, -2.4, -1.2, 0, 1.2, 2.4, 3.6].map((x) => <Box key={x} p={[x, 1.5, 1.45]} s={[0.62, 0.95, 0.08]} color="#ffd36a" line={1} />)}
  </group>
);
const Jet: React.FC<{ p: V3; s?: number; bank?: number }> = ({ p, s = 1, bank = 0 }) => (
  <group position={p} rotation={[0, 0, bank]} scale={[s, s, s]}>
    <Cyl p={[0, 0, 0]} rt={0.58} h={5.6} color="#8a96b8" rot={[0, 0, Math.PI / 2]} />
    <Cyl p={[3.6, 0, 0]} rt={0.05} rb={0.58} h={1.9} color="#6b7699" rot={[0, 0, -Math.PI / 2]} />
    <Ball p={[1.7, 0.42, 0]} r={0.52} color="#25c8ee" s={[1.7, 0.72, 0.9]} />
    <Box p={[-0.5, -0.12, 1.85]} s={[2.2, 0.14, 3.1]} color="#6b7699" rot={[0, 0.35, 0]} />
    <Box p={[-0.5, -0.12, -1.85]} s={[2.2, 0.14, 3.1]} color="#6b7699" rot={[0, -0.35, 0]} />
    <Box p={[-2.75, 0.75, 0]} s={[1.15, 1.5, 0.14]} color="#e5233a" />
    <Box p={[-2.8, 0, 1.0]} s={[1.0, 0.12, 1.7]} color="#6b7699" />
    <Box p={[-2.8, 0, -1.0]} s={[1.0, 0.12, 1.7]} color="#6b7699" />
    <Bomb p={[-0.4, -0.85, 1.7]} s={0.42} rotZ={0} color="#3d4a2a" />
    <Bomb p={[-0.4, -0.85, -1.7]} s={0.42} rotZ={0} color="#3d4a2a" />
    <Glow p={[-3.5, 0, 0]} r={0.85} color="#f07818" o={0.75} />
    <Cyl p={[-3.35, 0, 0]} rt={0.34} rb={0.08} h={1.1} color="#ffb03a" rot={[0, 0, Math.PI / 2]} line={1} />
  </group>
);
const Interceptor: React.FC<{ p: V3; s?: number; flame?: number }> = ({ p, s = 1, flame = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[0, 0, 0]} rt={0.46} h={4.6} color="#eef0f5" />
    <Cyl p={[0, 2.95, 0]} rt={0.04} rb={0.46} h={1.5} color="#e5233a" />
    <Cyl p={[0, 1.2, 0]} rt={0.49} h={0.34} color="#1d428a" line={2} />
    <Cyl p={[0, -0.9, 0]} rt={0.49} h={0.3} color="#ffd36a" line={2} />
    <Box p={[0.62, -2.1, 0]} s={[0.85, 1.15, 0.12]} color="#1d428a" />
    <Box p={[-0.62, -2.1, 0]} s={[0.85, 1.15, 0.12]} color="#1d428a" />
    <Box p={[0, -2.1, 0.62]} s={[0.12, 1.15, 0.85]} color="#1d428a" />
    {flame > 0.02 ? <><Cyl p={[0, -2.3 - 0.8 * flame, 0]} rt={0.4} rb={0.05} h={1.7 * flame} color="#ffb03a" line={1} /><Glow p={[0, -3.1, 0]} r={1.05} color="#f07818" o={0.7} /></> : null}
  </group>
);
const Crate: React.FC<{ p: V3; s?: number; label?: string }> = ({ p, s = 1, label }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0, 0]} s={[2.3, 1.7, 1.7]} color="#6b5a33" />
    <Box p={[0, 0.72, 0.87]} s={[2.34, 0.26, 0.06]} color="#4c3f22" line={1} />
    <Box p={[0, -0.72, 0.87]} s={[2.34, 0.26, 0.06]} color="#4c3f22" line={1} />
    <Box p={[-1.02, 0, 0.87]} s={[0.26, 1.74, 0.06]} color="#4c3f22" line={1} />
    <Box p={[1.02, 0, 0.87]} s={[0.26, 1.74, 0.06]} color="#4c3f22" line={1} />
    {label ? <CanvasPlane p={[0, 0, 0.9]} s={[1.8, 0.8]} px={[512, 228]} draw={(c, W, H) => {
      c.fillStyle = "#f5ecd2"; c.fillRect(0, 0, W, H); c.fillStyle = "#101828"; c.textAlign = "center"; c.textBaseline = "middle";
      c.font = "900 96px Inter, Arial"; c.fillText(label, W / 2, H / 2);
    }} /> : null}
  </group>
);
/* giant calendar: Dec 18 -> Jan 3, big countdown number (weakest-point fix) */
const CalendarHero: React.FC<{ p: V3; daysLeft: number; markDay: number }> = ({ p, daysLeft, markDay }) => (
  <CanvasPlane p={p} s={[8.4, 9.4]} px={[840, 940]} frame="#e5233a" draw={(c, W, H) => {
    c.fillStyle = "#f7f4ea"; c.fillRect(0, 0, W, H);
    c.fillStyle = "#e5233a"; c.fillRect(0, 0, W, 128);
    c.fillStyle = "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle";
    c.font = "900 74px Inter, Arial"; c.fillText("DEC 18  →  JAN 3", W / 2, 66);
    c.fillStyle = "#101828"; c.font = "900 300px Inter, Arial";
    c.fillText(String(daysLeft), W / 2, 330);
    c.fillStyle = "#e5233a"; c.font = "900 76px Inter, Arial";
    c.fillText(daysLeft === 1 ? "DAY LEFT" : "DAYS LEFT", W / 2, 545);
    const cols = 5, cw = 138, ch = 92, x0 = (W - cols * cw) / 2, y0 = 620;
    for (let i = 0; i < 15; i++) {
      const x = x0 + (i % cols) * cw, y = y0 + Math.floor(i / cols) * ch;
      const done = i < markDay;
      c.fillStyle = done ? "#e5233a" : "#ffffff"; c.fillRect(x + 6, y + 6, cw - 12, ch - 12);
      c.strokeStyle = "#101828"; c.lineWidth = 5; c.strokeRect(x + 6, y + 6, cw - 12, ch - 12);
      c.fillStyle = done ? "#ffffff" : "#101828"; c.font = "900 52px Inter, Arial";
      c.fillText(String(i + 1), x + cw / 2, y + ch / 2 + 2);
      if (done) { c.strokeStyle = "#ffffff"; c.lineWidth = 10; c.beginPath(); c.moveTo(x + 22, y + 18); c.lineTo(x + cw - 22, y + ch - 18); c.stroke(); }
    }
  }} />
);

/* S1 0-5.95 HOOK giant bomb + clock, 40,000 / 20,000 / 15 days */
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0, 0.35, Easing.out(Easing.back(1.7)));
  const wK = seg(t, 1.17, 1.65, Easing.out(Easing.back(1.7)));
  const bob = Math.sin(t * 2.1) * 0.22;
  return (<>
    <Cam t={t} keys={cam(0, 5.95)} impacts={[[0.1, 0.12], [3.7, 0.1]]} />
    <Lights warm="#ffe9c9" />
    <Backdrop wall="#2a0d14" floorA="#4a3038" floorB="#3a242c" glow="#e5233a" />
    {[-5.4, -2.7, 2.7, 5.4].map((x, i) => <Bomb key={x} p={[x, 1.15, -7.6]} s={0.62} rotZ={-0.12 + (i % 2) * 0.1} color="#333f24" />)}
    <Shadow p={[0, 0.02, -4.6]} r={3.4} />
    <Bomb p={[-0.7, 5.6 + bob, -4.6]} s={1.18} rotZ={-0.52 + Math.sin(t * 1.3) * 0.05} label="2,000 LB" />
    {wK > 0.02 ? <group position={[4.1, 8.2, -5.2]} scale={[wK, wK, 1]}><Warhead p={[0, 0, 0]} s={0.85} rotZ={-0.95} /></group> : null}
    <ClockHero p={[-4.9, 8.7, -6.2]} t={t} r={1.35} />
    <Person p={[-4.2, 0, -1.7]} h={3.9} look={official} f={f} pose={{ mood: "shock", arms: "head", armK: 0.85, lookX: 0.5 }} />
    <Person p={[4.2, 0, -1.7]} h={3.9} look={meeks} f={f} pose={{ mood: "worry", arms: "up", armK: 0.8, lookX: -0.5 }} />
    <group position={[0, 13.7, -11]} scale={[Math.max(bK, 0.01), Math.max(bK, 0.01), 1]}>
      <Board p={[0, 0, 0]} w={13.6} bg="#1a050a" frame="#e5233a" lines={[{ t: "40,000 BOMBS", s: 128, c: "#ffd36a" }, { t: "15-DAY CLOCK", s: 92, c: "#ffffff" }]} />
    </group>
    {t >= 1.17 && t < 3.62 ? <Stamp p={[0, 10.05, -9.4]} w={10.2} text="20,000 WARHEADS" color="#ffb03a" /> : null}
    {t >= 3.62 ? <Stamp p={[0, 10.05, -9.4]} w={10.8} text="CONGRESS: 15 DAYS" /> : null}
  </>);
};
/* S2 5.95-12.45 Dec 18 notified, nearly $7B for Israel */
const S2 = ({ t, f }: Ctx) => {
  const dK = seg(t, 6.1, 7.4, Easing.out(Easing.cubic));
  const bK = seg(t, 9.2, 9.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(5.95, 12.45, -1)} impacts={[[8.3, 0.1], [9.6, 0.1]]} />
    <Lights warm="#c9d9ff" />
    <Backdrop wall="#101c3a" floorA="#2c3a5c" floorB="#22304e" glow="#ffd36a" />
    <Capitol p={[0, 0.1, -7.4]} s={0.92} />
    <group position={[lerp(-7.5, 3.4, dK), lerp(9.5, 7.6, dK) + Math.sin(t * 3) * 0.15, -4.4]} rotation={[0, -0.25, lerp(0.5, -0.12, dK)]}>
      <CanvasPlane p={[0, 0, 0]} s={[3.1, 4.1]} px={[512, 676]} frame="#101828" draw={(c, W, H) => {
        c.fillStyle = "#f7f4ea"; c.fillRect(0, 0, W, H);
        c.fillStyle = "#101828"; c.textAlign = "center"; c.font = "900 64px Inter, Arial";
        c.fillText("FORMAL", W / 2, 96); c.fillText("NOTICE", W / 2, 172);
        c.fillStyle = "#8a96b8"; for (let i = 0; i < 5; i++) c.fillRect(70, 250 + i * 52, W - 140, 22);
        c.strokeStyle = "#e5233a"; c.lineWidth = 12; c.strokeRect(46, H - 190, W - 92, 130);
        c.fillStyle = "#e5233a"; c.font = "900 72px Inter, Arial"; c.fillText("DEC 18", W / 2, H - 112);
      }} />
    </group>
    <Person p={[-4.3, 0, -1.7]} h={4.0} look={official} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [-0.9, 0.55], lookX: 0.5 }} />
    <Person p={[4.3, 0, -1.9]} h={3.9} look={shaheen} f={f} pose={{ mood: "worry", arms: "chest", armK: 0.8, lookX: -0.5 }} />
    {t < 9.2 ? <Board p={[0, 13.6, -11]} w={13.0} bg="#0b1430" frame="#25f4ee" lines={[{ t: "DECEMBER 18", s: 96, c: "#8ae8ff" }, { t: "CONGRESS NOTIFIED", s: 72, c: "#ffffff" }]} /> : null}
    {bK > 0.02 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={13.4} bg="#0b1430" frame="#ffd36a" lines={[{ t: "NEARLY $7 BILLION", s: 92, c: "#ffd36a" }, { t: "OFFENSIVE WEAPONS FOR ISRAEL", s: 54, c: "#ffffff" }]} /></group> : null}
  </>);
};
/* S3 12.45-20.2 biggest package $2.8B, bombs + warheads punch bunkers */
const S3 = ({ t, f }: Ctx) => {
  const sK = seg(t, 16.6, 17.15, Easing.out(Easing.back(1.7)));
  const crack = seg(t, 19.1, 19.7, Easing.out(Easing.cubic));
  return (<>
    <Cam t={t} keys={cam(12.45, 20.2)} impacts={[[13.9, 0.1], [16.7, 0.09], [19.3, 0.13]]} />
    <Lights warm="#ffe9c9" />
    <Backdrop wall="#1e2a12" floorA="#3d4a2a" floorB="#303c20" glow="#ffb03a" />
    <Bomb p={[-3.4, 1.25, -5.6]} s={0.95} rotZ={0.04} label="40,000" />
    <Bomb p={[-3.2, 2.95, -5.9]} s={0.9} rotZ={-0.05} color="#46543a" />
    <Bomb p={[-3.5, 4.55, -6.2]} s={0.85} rotZ={0.06} />
    <Warhead p={[-3.1, 6.15, -6.4]} s={0.8} rotZ={0.02} />
    {/* bunker wall, cracks open at "punch through bunkers" */}
    <group position={[4.1, 0, -6.0]}>
      <Box p={[-1.15 - crack * 0.35, 2.6, 0]} s={[2.2, 5.2, 1.1]} color="#5a5f6b" rot={[0, 0, crack * 0.06]} />
      <Box p={[1.15 + crack * 0.35, 2.6, 0]} s={[2.2, 5.2, 1.1]} color="#4c515c" rot={[0, 0, -crack * 0.06]} />
      <Box p={[0, 5.55 + crack * 0.3, 0]} s={[4.7, 0.9, 1.15]} color="#676d7a" rot={[0, 0, crack * 0.04]} />
      <Sign p={[0, 4.35, 0.62]} s={[3.3, 0.85]} text="BUNKER" bg="#101828" fg="#ffb03a" size={110} frame="#ffb03a" />
      {crack > 0.05 ? <Glow p={[0, 2.4, 0.9]} r={1.7} color="#ffb03a" o={0.55 * crack} /> : null}
    </group>
    {t >= 18.1 ? <Warhead p={[lerp(0.6, 3.3, seg(t, 18.2, 19.35, Easing.in(Easing.cubic))), lerp(7.6, 3.1, seg(t, 18.2, 19.35, Easing.in(Easing.cubic))), -4.9]} s={0.95} rotZ={-0.72} /> : null}
    <Person p={[0.2, 0, -2.1]} h={3.8} look={official} f={f} pose={{ mood: t < 19.1 ? "grin" : "shock", arms: t < 19.1 ? "up" : "head", armK: 0.9 }} />
    {t < 16.6 ? <Board p={[0, 13.6, -11]} w={13.2} bg="#141f0a" frame="#ffd36a" lines={[{ t: "BIGGEST PACKAGE", s: 80, c: "#ffffff" }, { t: "$2.8 BILLION", s: 104, c: "#ffd36a" }]} /> : null}
    {sK > 0.02 && t < 18.35 ? <group position={[0, 12.9, -10.4]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.2} text="2,000-POUND BOMBS" color="#ffb03a" /></group> : null}
    {t >= 18.35 ? <Board p={[0, 13.6, -11]} w={13.2} bg="#141f0a" frame="#f07818" lines={[{ t: "WARHEADS BUILT TO", s: 72, c: "#ffffff" }, { t: "PUNCH THROUGH BUNKERS", s: 66, c: "#ffb03a" }]} /> : null}
  </>);
};
/* S4 20.2-27.1 Boeing $3.2B jets + ~$1B interceptors */
const S4 = ({ t, f }: Ctx) => {
  const fly = seg(t, 20.2, 27.1, Easing.inOut(Easing.cubic));
  const launch = seg(t, 25.0, 27.0, Easing.in(Easing.cubic));
  const bK = seg(t, 24.75, 25.3, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(20.2, 27.1, -1)} impacts={[[21.0, 0.09], [25.1, 0.11]]} />
    <Lights warm="#d6ecff" />
    <Backdrop wall="#0d2f4a" floorA="#24506e" floorB="#1a405a" glow="#25c8ee" />
    {[-5.5, -2.5, 0.5, 3.5, 6].map((x, i) => <Ball key={x} p={[x + Math.sin(t * 0.7 + i) * 0.3, 9.6 + (i % 2) * 1.1, -8.6]} r={0.85} color="#e8f2fb" s={[1.7, 0.62, 1]} ink={0.03} />)}
    <Jet p={[lerp(-3.4, 2.6, fly), 6.4 + Math.sin(t * 2.4) * 0.35, -5.2]} s={1.12} bank={Math.sin(t * 1.8) * 0.07} />
    <Box p={[4.9, 0.55, -5.4]} s={[2.0, 1.1, 2.0]} color="#333842" />
    <Interceptor p={[4.9, lerp(3.6, 9.8, launch), -5.4]} s={0.92} flame={t > 25.0 ? 1 : 0.25} />
    {launch > 0.05 ? [0, 1, 2, 3].map((i) => <Ball key={i} p={[4.9 + Math.sin(i * 2.2) * 0.4, lerp(3.6, 9.8, launch) - 3.4 - i * 1.05, -5.6]} r={0.55 + i * 0.16} color="#c9d4e2" ink={0.03} />) : null}
    <Person p={[-4.2, 0, -1.7]} h={4.0} look={official} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [-0.85, 0.7], lookX: 0.5 }} />
    {t < 24.75 ? <Board p={[0, 13.6, -11]} w={13.2} bg="#081c2e" frame="#25c8ee" lines={[{ t: "BOEING GUIDED MUNITIONS", s: 62, c: "#8ae8ff" }, { t: "$3.2 BILLION", s: 104, c: "#ffd36a" }]} /> : null}
    {bK > 0.02 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={13.2} bg="#081c2e" frame="#e5233a" lines={[{ t: "INTERCEPTOR MISSILES", s: 68, c: "#ffffff" }, { t: "ABOUT $1 BILLION", s: 88, c: "#ffd36a" }]} /></group> : null}
  </>);
};
/* S5 27.1-32.85 part of 13 sales, ~$7.8B, 4 countries */
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 29.3, 29.85, Easing.out(Easing.back(1.7)));
  const pop = (at: number) => Math.max(seg(t, at, at + 0.4, Easing.out(Easing.back(1.8))), 0.01);
  return (<>
    <Cam t={t} keys={cam(27.1, 32.85)} impacts={[[27.7, 0.09], [29.5, 0.1]]} />
    <Lights warm="#ffe9c9" />
    <Backdrop wall="#2a1a4a" floorA="#453063" floorB="#38264e" glow="#b18cff" />
    <group position={[-3.6, 1.0, -5.8]} scale={[pop(27.3), pop(27.3), 1]}><Crate p={[0, 0, 0]} s={1.15} label="ISRAEL" /></group>
    <group position={[0.1, 1.0, -6.1]} scale={[pop(27.7), pop(27.7), 1]}><Crate p={[0, 0, 0]} s={1.15} label="UAE" /></group>
    <group position={[3.8, 1.0, -5.8]} scale={[pop(28.1), pop(28.1), 1]}><Crate p={[0, 0, 0]} s={1.15} label="GEORGIA" /></group>
    <group position={[-1.8, 3.05, -6.0]} scale={[pop(28.5), pop(28.5), 1]}><Crate p={[0, 0, 0]} s={1.1} label="EL SALV." /></group>
    <group position={[2.0, 3.05, -6.3]} scale={[pop(28.9), pop(28.9), 1]}><Crate p={[0, 0, 0]} s={1.1} label="+ MORE" /></group>
    <Bomb p={[0.1, 5.6 + Math.sin(t * 2) * 0.18, -5.6]} s={0.92} rotZ={-0.4} label="13 SALES" />
    <Person p={[-4.3, 0, -1.7]} h={4.0} look={official} f={f} pose={{ mood: "grin", arms: "up", armK: 0.9, lookX: 0.5 }} />
    <Person p={[4.3, 0, -1.7]} h={3.9} look={shaheen} f={f} pose={{ mood: "shock", arms: "head", armK: 0.85, lookX: -0.5 }} />
    {t < 29.3 ? <Board p={[0, 13.6, -11]} w={13.0} bg="#1a0d2e" frame="#b18cff" lines={[{ t: "PART OF", s: 72, c: "#d8c9ff" }, { t: "13 PROPOSED SALES", s: 84, c: "#ffffff" }]} /> : null}
    {bK > 0.02 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={13.4} bg="#1a0d2e" frame="#ffd36a" lines={[{ t: "NEARLY $7.8 BILLION", s: 86, c: "#ffd36a" }, { t: "ACROSS 4 COUNTRIES", s: 72, c: "#ffffff" }]} /></group> : null}
  </>);
};
/* S6 32.85-45.85 Shaheen + Meeks hold since September, premature, $6B */
const S6 = ({ t, f }: Ctx) => {
  const hK = seg(t, 38.55, 39.15, Easing.out(Easing.back(1.7)));
  const pK = seg(t, 40.2, 40.75, Easing.out(Easing.back(1.7)));
  const shake = t > 41.9 && t < 42.6 ? Math.sin(t * 46) * 0.09 : 0;
  return (<>
    <Cam t={t} keys={cam(32.85, 45.85, -1)} impacts={[[34.4, 0.08], [38.7, 0.12], [40.3, 0.1], [43.5, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Backdrop wall="#3a1020" floorA="#5c2c3a" floorB="#4a222e" glow="#e5233a" />
    <Capitol p={[0, 0.1, -8.6]} s={0.72} />
    <group position={[shake, 0, 0]}>
      <Bomb p={[0, 7.3 + Math.sin(t * 1.7) * 0.14, -5.0]} s={1.05} rotZ={-0.3} label="$2.8B" />
      {/* chain across the bomb */}
      {Array.from({ length: 9 }).map((_, i) => <Ball key={i} p={[-3.6 + i * 0.9, 7.95 - Math.sin((i / 8) * Math.PI) * 0.55, -4.05]} r={0.21} color="#c9d1e2" ink={0.03} />)}
      <Box p={[0, 6.75, -3.95]} s={[0.95, 1.15, 0.34]} color="#ffd36a" />
      <Cyl p={[0, 7.55, -3.95]} rt={0.34} h={0.18} color="#8a96b8" rot={[Math.PI / 2, 0, 0]} line={2} />
    </group>
    <Person p={[-4.1, 0, -1.8]} h={4.1} look={shaheen} f={f} pose={{ mood: "angry", arms: "point", armK: 0.95, armR: [-0.9, 0.62], lookX: 0.5 }} />
    <Person p={[4.1, 0, -1.8]} h={4.1} look={meeks} f={f} pose={{ mood: "angry", arms: "chest", armK: 0.9, lookX: -0.5 }} />
    <Sign p={[-4.1, 5.0, -2.4]} s={[3.3, 0.8]} text="SHAHEEN" bg="#101828" fg="#ffffff" size={104} frame="#e5233a" />
    <Sign p={[4.1, 5.0, -2.4]} s={[3.3, 0.8]} text="MEEKS" bg="#101828" fg="#ffffff" size={104} frame="#e5233a" />
    {t < 38.55 ? <Board p={[0, 13.6, -11]} w={13.4} bg="#2e0d18" frame="#e5233a" lines={[{ t: "TWO TOP DEMOCRATS", s: 76, c: "#ffffff" }, { t: "HELD THE BOMB PACKAGE", s: 68, c: "#ff8a9a" }]} /> : null}
    {hK > 0.02 && t < 40.2 ? <group position={[0, 12.7, -10.2]} scale={[hK, hK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="HOLD SINCE SEPTEMBER" /></group> : null}
    {pK > 0.02 && t < 43.4 ? <group position={[0, 13.6, -11]} scale={[pK, pK, 1]}><Board p={[0, 0, 0]} w={13.2} bg="#2e0d18" frame="#ffb03a" lines={[{ t: "\"PREMATURE\"", s: 104, c: "#ffb03a" }, { t: "BLOWS THROUGH THEIR HOLDS", s: 56, c: "#ffffff" }]} /></group> : null}
    {t >= 43.4 ? <Board p={[0, 13.6, -11]} w={13.2} bg="#2e0d18" frame="#25f4ee" lines={[{ t: "SHAHEEN TOTAL: $6 BILLION", s: 68, c: "#8ae8ff" }, { t: "A NARROWER COUNT", s: 76, c: "#ffffff" }]} /> : null}
  </>);
};
/* S7 45.85-56.7 fully consulted? the catch: 15 calendar days, recess */
const S7 = ({ t, f }: Ctx) => {
  const elapsed = clamp((t - 48.7) / 7.6);
  const daysLeft = Math.max(1, 15 - Math.floor(elapsed * 14.99));
  const markDay = 15 - daysLeft;
  const walk = seg(t, 54.7, 56.7, Easing.inOut(Easing.cubic));
  return (<>
    <Cam t={t} keys={cam(45.85, 56.7)} impacts={[[47.1, 0.09], [48.8, 0.12], [51.2, 0.1]]} />
    <Lights warm="#c9d9ff" />
    <Backdrop wall="#14265c" floorA="#2c3a5c" floorB="#22304e" glow="#ffd36a" />
    <CalendarHero p={[0, 6.1, -6.4]} daysLeft={daysLeft} markDay={markDay} />
    <ClockHero p={[-5.7, 8.9, -6.8]} t={t} r={1.1} />
    <Person p={[lerp(-4.7, -7.6, walk), 0, -2.3]} h={3.8} look={official} f={f} pose={{ mood: "grin", arms: "shrug", armK: 0.85, lookX: 0.4, speed: walk > 0.02 && walk < 0.98 ? 0.8 : 0, walk: t * 3.4 }} />
    <Person p={[lerp(4.7, 7.6, walk), 0, -2.3]} h={3.7} look={meeks} f={f} pose={{ mood: "worry", arms: "shrug", armK: 0.85, lookX: -0.4, flip: true, speed: walk > 0.02 && walk < 0.98 ? 0.8 : 0, walk: t * 3.4 }} />
    <Box p={[lerp(-3.7, -6.6, walk), 0.55, -2.0]} s={[1.05, 1.1, 0.42]} color="#7a4a2a" />
    <Box p={[lerp(3.7, 6.6, walk), 0.55, -2.0]} s={[1.05, 1.1, 0.42]} color="#1d428a" />
    {t < 48.65 ? <Board p={[0, 13.9, -11]} w={13.2} bg="#0b1430" frame="#25f4ee" lines={[{ t: "STATE DEPT: \"FULLY", s: 76, c: "#8ae8ff" }, { t: "CONSULTED CONGRESS\"", s: 76, c: "#ffffff" }]} /> : null}
    {t >= 48.65 && t < 54.65 ? <Board p={[0, 13.9, -11]} w={13.4} bg="#1a050a" frame="#e5233a" lines={[{ t: "THE CATCH: 15 CALENDAR DAYS", s: 62, c: "#ffd36a" }, { t: "TO PASS A LAW BLOCKING IT", s: 62, c: "#ffffff" }]} /> : null}
    {t >= 54.65 ? <Stamp p={[0, 13.2, -10.4]} w={11.8} text="LAWMAKERS HEAD HOME: RECESS" color="#ffb03a" /> : null}
  </>);
};
/* S8 56.7-65.87 closes before Jan 3, A/B question, brand */
const S8 = ({ t, f }: Ctx) => {
  const qK = seg(t, 60.55, 61.1, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 64.55, 65.1, Easing.out(Easing.back(1.7)));
  const gate = seg(t, 57.2, 60.4, Easing.inOut(Easing.cubic));
  return (<>
    <Cam t={t} keys={cam(56.7, 65.87, -1)} impacts={[[57.3, 0.11], [60.7, 0.1]]} />
    <Lights warm="#ffe9c9" />
    <Backdrop wall="#2a0d14" floorA="#4a3038" floorB="#3a242c" glow="#ffd36a" />
    <CalendarHero p={[-3.1, 5.9, -6.8]} daysLeft={1} markDay={14} />
    {/* closing gate in front of JAN 3 */}
    <Box p={[3.6, 8.6, -6.6]} s={[4.6, 0.6, 0.5]} color="#333842" />
    <Box p={[1.6, 4.6, -6.6]} s={[0.55, 8.6, 0.5]} color="#333842" />
    <Box p={[5.6, 4.6, -6.6]} s={[0.55, 8.6, 0.5]} color="#333842" />
    {[2.5, 3.3, 4.1, 4.9].map((x) => <Box key={x} p={[x, lerp(10.6, 4.6, gate), -6.55]} s={[0.34, 7.8, 0.34]} color="#8a96b8" />)}
    <Sign p={[3.6, 9.65, -6.4]} s={[4.4, 0.95]} text="JAN 3" bg="#101828" fg="#ffd36a" size={120} frame="#ffd36a" />
    <Bomb p={[3.5, 2.9 + Math.sin(t * 2.2) * 0.14, -5.2]} s={0.78} rotZ={-0.35} label="$7B" />
    <Person p={[-4.2, 0, -1.7]} h={4.0} look={shaheen} f={f} pose={{ mood: "shock", arms: "head", armK: 0.85, lookX: 0.5 }} />
    <Person p={[4.2, 0, -1.7]} h={4.0} look={official} f={f} pose={{ mood: "grin", arms: "shrug", armK: 0.85, lookX: -0.5 }} />
    {t < 60.55 ? <Board p={[0, 13.9, -11]} w={13.4} bg="#1a050a" frame="#e5233a" lines={[{ t: "WINDOW CLOSES", s: 92, c: "#ffffff" }, { t: "BEFORE JANUARY 3", s: 92, c: "#ffd36a" }]} /> : null}
    {qK > 0.02 && t < 64.55 ? <group position={[0, 13.9, -11]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={13.6} bg="#0b1430" frame="#ffd36a" lines={[{ t: "A: NORMAL CONSULTATION?", s: 66, c: "#8affc1" }, { t: "B: 15-DAY RACE PAST CONGRESS?", s: 58, c: "#ffd36a" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 13.7, -10.6]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 5.95, 12.45, 20.2, 27.1, 32.85, 45.85, 56.7, 65.87];
export const TdnV104: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#2a0d14">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101c3a" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1e2a12" trans="whip">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0d2f4a" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#2a1a4a" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#3a1020" trans="whip">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#14265c" trans="flash">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#2a0d14" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,58,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
