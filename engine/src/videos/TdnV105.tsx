// TDN v105 — "$410 BILLION JAPAN": Dec 18 2026 cabinet approved record
// ¥66.3T (~$410B) five-year defense plan from Apr 2027, +54% vs ¥43T 2022,
// biggest buildup since WWII; China formal protest / remilitarization claim.
// Plan, NOT money already spent. Sources: Reuters 18 Dec 2026 (via SRN);
// Al Jazeera/DW/The Hindu 18 Dec 2026 (via Vocemundi).
// 9:16 720x1280 30fps native, 1987 frames (66.21s). HQ-30 scale2.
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


const takaichi: Look = { skin: "#f2c894", body: "#1d2f6e", outfit: "blazer", hair: "bob", hairColor: "#2c2c38", shoe: "#0c0c12" };
const official: Look = { skin: "#e8b98d", body: "#23232e", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const worker: Look = { skin: "#e8b98d", body: "#f07818", outfit: "suit", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };

/* ---- hero objects ---- */
const Missile: React.FC<{ p: V3; s?: number; rotZ?: number; label?: string }> = ({ p, s = 1, rotZ = -0.5, label }) => (
  <group position={p} rotation={[0, 0, rotZ]} scale={[s, s, s]}>
    <Cyl p={[0, 0, 0]} rt={0.8} h={4.6} color="#eef0f5" rot={[0, 0, Math.PI / 2]} />
    <Cyl p={[3.05, 0, 0]} rt={0.05} rb={0.8} h={1.6} color="#e5233a" rot={[0, 0, -Math.PI / 2]} />
    <Cyl p={[1.4, 0, 0]} rt={0.84} h={0.36} color="#e5233a" rot={[0, 0, Math.PI / 2]} line={2} />
    <Cyl p={[-1.3, 0, 0]} rt={0.84} h={0.32} color="#1d428a" rot={[0, 0, Math.PI / 2]} line={2} />
    <Box p={[-2.6, 0.85, 0]} s={[1.1, 1.2, 0.14]} color="#1d428a" />
    <Box p={[-2.6, -0.85, 0]} s={[1.1, 1.2, 0.14]} color="#1d428a" />
    <Box p={[-2.6, 0, 0.85]} s={[1.1, 0.14, 1.2]} color="#1d428a" />
    {[0.7, 0.15, -0.4].map((x) => <Ball key={x} p={[x, 0.52, 0.66]} r={0.11} color="#8a96b8" ink={0.02} />)}
    <Glow p={[-3.6, 0, 0]} r={0.95} color="#f07818" o={0.8} />
    <Cyl p={[-3.35, 0, 0]} rt={0.42} rb={0.06} h={1.3} color="#ffb03a" rot={[0, 0, Math.PI / 2]} line={1} />
    {label ? <CanvasPlane p={[0.1, 0, 0.83]} s={[2.7, 0.75]} px={[640, 176]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.fillStyle = "#101828"; c.textAlign = "center"; c.textBaseline = "middle";
      c.font = "900 92px Inter, Arial"; c.fillText(label, W / 2, H / 2);
    }} /> : null}
  </group>
);
const Warship: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0, 0]} s={[10.5, 1.5, 2.6]} color="#4a5568" />
    <Cyl p={[5.9, 0, 0]} rt={0.08} rb={1.28} h={2.0} color="#3d4759" rot={[0, 0, -Math.PI / 2]} />
    <Box p={[-1.2, 1.35, 0]} s={[4.6, 1.3, 2.2]} color="#5d6b82" />
    <Box p={[-1.2, 2.55, 0]} s={[3.0, 1.15, 1.9]} color="#6b7a94" />
    {[-2.2, -1.2, -0.2].map((x) => <Box key={x} p={[x, 2.62, 0.98]} s={[0.72, 0.55, 0.08]} color="#8ae8ff" line={1} />)}
    <Cyl p={[-3.6, 3.6, 0]} rt={0.14} h={3.4} color="#2c3648" line={2} />
    <Box p={[-3.6, 5.15, 0]} s={[1.7, 0.16, 0.16]} color="#2c3648" />
    <Ball p={[-3.6, 5.55, 0]} r={0.24} color="#e5233a" ink={0.02} />
    <Box p={[2.9, 1.15, 0]} s={[2.2, 0.85, 1.9]} color="#5d6b82" />
    <Cyl p={[4.3, 1.75, 0]} rt={0.17} h={2.6} color="#2c3648" rot={[0, 0, Math.PI / 2 - 0.35]} line={2} />
    {[-4.4, -3.2, -2.0, 0.6, 1.8, 3.0].map((x) => <Ball key={x} p={[x, 0.15, 1.33]} r={0.2} color="#ffd36a" ink={0.02} />)}
    <CanvasPlane p={[-0.4, -0.05, 1.34]} s={[4.6, 0.95]} px={[720, 150]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.fillStyle = "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle";
      c.font = "900 92px Inter, Arial"; c.fillText("JAPAN", W / 2, H / 2);
    }} />
    {[-5, -2.5, 0, 2.5, 5].map((x, i) => <Ball key={x} p={[x, -1.05, 1.15]} r={0.62} color="#bfe9ff" s={[1.7, 0.5, 1]} ink={0.03} />)}
  </group>
);
const YenCoin: React.FC<{ p: V3; r?: number; label?: string }> = ({ p, r = 1.7, label = "¥" }) => (
  <group position={p}>
    <Cyl p={[0, 0, -0.14]} rt={r + 0.16} h={0.28} color="#c98a12" rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 0, 0]} rt={r} h={0.3} color="#ffd36a" rot={[Math.PI / 2, 0, 0]} />
    <CanvasPlane p={[0, 0, 0.18]} s={[r * 1.5, r * 1.5]} px={[384, 384]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.fillStyle = "#7a5205"; c.textAlign = "center"; c.textBaseline = "middle";
      c.font = `900 ${label.length > 1 ? 150 : 250}px Inter, Arial`; c.fillText(label, W / 2, H / 2 + 6);
    }} />
  </group>
);
const Drone: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0, 0]} s={[1.5, 0.42, 1.1]} color="#2c3648" />
    <Ball p={[0.45, -0.32, 0]} r={0.3} color="#25c8ee" ink={0.02} />
    <Ball p={[0, 0.34, 0]} r={0.22} color="#e5233a" ink={0.02} />
    {[[-1.15, 0.8], [1.15, 0.8], [-1.15, -0.8], [1.15, -0.8]].map(([x, z], i) => (
      <group key={i}>
        <Box p={[x * 0.55, 0.12, z * 0.55]} s={[1.15, 0.12, 0.18]} color="#4a5568" rot={[0, Math.atan2(z, x), 0]} />
        <group position={[x, 0.34, z]} rotation={[0, t * 22 + i, 0]}>
          <Box p={[0, 0, 0]} s={[1.5, 0.06, 0.22]} color="#c9d4e2" line={1} />
          <Box p={[0, 0, 0]} s={[0.22, 0.06, 1.5]} color="#8a96b8" line={1} />
        </group>
        <Cyl p={[x, 0.18, z]} rt={0.17} h={0.3} color="#101828" line={1} />
      </group>
    ))}
  </group>
);
const Submarine: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[0, 0, 0]} rt={1.35} h={8.6} color="#2e3a4a" rot={[0, 0, Math.PI / 2]} />
    <Ball p={[4.3, 0, 0]} r={1.35} color="#2e3a4a" s={[0.85, 1, 1]} />
    <Cyl p={[-4.9, 0, 0]} rt={0.25} rb={1.3} h={1.7} color="#232e3d" rot={[0, 0, Math.PI / 2]} />
    <Box p={[1.5, 1.75, 0]} s={[2.3, 1.15, 1.35]} color="#3d4c61" />
    <Box p={[1.5, 2.55, 0]} s={[1.7, 0.5, 1.1]} color="#4a5b73" />
    <Cyl p={[1.9, 3.35, 0]} rt={0.13} h={1.4} color="#101828" line={1} />
    <Box p={[2.35, 3.95, 0]} s={[0.95, 0.2, 0.2]} color="#101828" />
    {[3.1, 2.1, 1.1, 0.1, -0.9, -1.9].map((x) => <Cyl key={x} p={[x, 1.28, 0.55]} rt={0.34} h={0.5} color="#e5233a" line={2} />)}
    {[-0.5, 0.7, 1.9, 3.1].map((x) => <Ball key={x} p={[x, 0.25, 1.32]} r={0.24} color="#8ae8ff" ink={0.02} />)}
    <Box p={[-5.9, 0.95, 0]} s={[0.16, 2.1, 0.85]} color="#232e3d" />
    <Box p={[-5.9, 0, 0]} s={[0.16, 0.8, 2.3]} color="#232e3d" />
    <CanvasPlane p={[-0.6, -0.55, 1.38]} s={[4.8, 0.9]} px={[720, 136]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.fillStyle = "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle";
      c.font = "900 84px Inter, Arial"; c.fillText("MISSILE SUB", W / 2, H / 2);
    }} />
  </group>
);
const Factory: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 1.6, 0]} s={[9.6, 3.2, 3.0]} color="#5d6b82" />
    <Box p={[-3.4, 4.15, 0]} s={[2.6, 1.9, 2.8]} color="#4a5568" rot={[0, 0, 0.0]} />
    <Box p={[0.4, 4.15, 0]} s={[2.6, 1.9, 2.8]} color="#55647c" />
    <Box p={[4.0, 4.15, 0]} s={[2.2, 1.9, 2.8]} color="#4a5568" />
    <Cyl p={[-4.3, 5.6, -0.6]} rt={0.55} h={4.4} color="#8a4a3a" />
    <Cyl p={[-4.3, 7.95, -0.6]} rt={0.72} h={0.5} color="#e5233a" line={2} />
    {[0, 1, 2].map((i) => <Ball key={i} p={[-4.3 + Math.sin(t * 1.4 + i * 2) * 0.35, 8.7 + i * 0.95 + ((t * 0.7 + i * 0.33) % 1) * 0.5, -0.6]} r={0.55 + i * 0.22} color="#e8eef7" s={[1.35, 0.75, 1]} ink={0.03} />)}
    {[-3.6, -1.8, 0, 1.8, 3.6].map((x) => <Box key={x} p={[x, 2.0, 1.54]} s={[1.25, 1.15, 0.08]} color="#ffd36a" line={1} />)}
    <Box p={[0, 0.62, 1.54]} s={[3.4, 1.24, 0.1]} color="#232e3d" line={1} />
    <Sign p={[0.6, 5.55, 1.2]} s={[5.6, 0.95]} text="FACTORY" bg="#101828" fg="#ffd36a" size={112} frame="#ffd36a" />
  </group>
);
const Crate: React.FC<{ p: V3; s?: number; label?: string }> = ({ p, s = 1, label }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0, 0]} s={[2.3, 1.7, 1.7]} color="#6b5a33" />
    <Box p={[0, 0.72, 0.87]} s={[2.34, 0.26, 0.06]} color="#4c3f22" line={1} />
    <Box p={[0, -0.72, 0.87]} s={[2.34, 0.26, 0.06]} color="#4c3f22" line={1} />
    {label ? <CanvasPlane p={[0, 0, 0.9]} s={[1.9, 0.85]} px={[512, 228]} draw={(c, W, H) => {
      c.fillStyle = "#f5ecd2"; c.fillRect(0, 0, W, H); c.fillStyle = "#101828"; c.textAlign = "center"; c.textBaseline = "middle";
      c.font = "900 88px Inter, Arial"; c.fillText(label, W / 2, H / 2);
    }} /> : null}
  </group>
);

/* S1 0-6.51 HOOK $410B, biggest since WWII, China protesting */
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0, 0.35, Easing.out(Easing.back(1.7)));
  const bob = Math.sin(t * 2.0) * 0.18;
  return (<>
    <Cam t={t} keys={cam(0, 6.51)} impacts={[[0.1, 0.12], [4.7, 0.1]]} />
    <Lights warm="#ffe9c9" />
    <Backdrop wall="#2a0d14" floorA="#1d3a5c" floorB="#17304e" glow="#e5233a" />
    <Warship p={[0, 2.3 + bob * 0.4, -7.2]} s={1.02} />
    <Shadow p={[0, 0.02, -5.2]} r={3.6} />
    <Missile p={[-0.6, 7.6 + bob, -4.8]} s={1.12} rotZ={-0.42 + Math.sin(t * 1.3) * 0.04} label="$410B" />
    <YenCoin p={[-5.2, 9.6, -6.4]} r={1.35} />
    <YenCoin p={[5.3, 10.3, -6.8]} r={1.1} />
    <Person p={[-4.2, 0, -1.7]} h={3.9} look={takaichi} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [-0.9, 0.55], lookX: 0.5 }} />
    <Person p={[4.2, 0, -1.7]} h={3.9} look={official} f={f} pose={{ mood: "shock", arms: "head", armK: 0.85, lookX: -0.5 }} />
    <group position={[0, 13.7, -11]} scale={[Math.max(bK, 0.01), Math.max(bK, 0.01), 1]}>
      <Board p={[0, 0, 0]} w={13.8} bg="#1a050a" frame="#e5233a" lines={[{ t: "$410 BILLION JAPAN", s: 112, c: "#ffd36a" }, { t: "BIGGEST BUILDUP SINCE WWII", s: 64, c: "#ffffff" }]} />
    </group>
    {t >= 4.45 ? <Stamp p={[0, 10.6, -8.6]} w={11.2} text="CHINA IS PROTESTING" /> : null}
  </>);
};
/* S2 6.51-15.71 Dec 18 cabinet, record ¥66.3T over five years */
const S2 = ({ t, f }: Ctx) => {
  const dK = seg(t, 6.7, 8.0, Easing.out(Easing.cubic));
  const bK = seg(t, 11.4, 12.0, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(6.51, 15.71, -1)} impacts={[[8.2, 0.1], [11.6, 0.1]]} />
    <Lights warm="#c9d9ff" />
    <Backdrop wall="#101c3a" floorA="#2c3a5c" floorB="#22304e" glow="#ffd36a" />
    <group position={[0, 0.1, -7.6]}>
      <Box p={[0, 0.4, 0]} s={[11.5, 0.8, 3.2]} color="#d8dbe4" />
      <Box p={[0, 1.9, 0]} s={[10, 2.2, 2.9]} color="#eef0f5" />
      {[-4.4, -3.3, -2.2, -1.1, 1.1, 2.2, 3.3, 4.4].map((x) => <Cyl key={x} p={[x, 2.0, 1.5]} rt={0.24} h={2.4} color="#ffffff" line={2} />)}
      <Box p={[0, 3.35, 0]} s={[10.8, 0.6, 3.1]} color="#2c3648" />
      <Box p={[0, 4.35, 0]} s={[4.2, 1.5, 2.4]} color="#eef0f5" />
      <Cyl p={[0, 5.7, 0]} rt={0.16} h={1.9} color="#2c3648" line={2} />
      <Ball p={[0, 6.85, 0]} r={0.72} color="#ffffff" ink={0.03} />
      <Ball p={[0, 6.85, 0.62]} r={0.34} color="#e5233a" ink={0.02} />
      {[-3.8, -2.5, -1.2, 1.2, 2.5, 3.8].map((x) => <Box key={x} p={[x, 1.9, 1.48]} s={[0.7, 1.05, 0.08]} color="#ffd36a" line={1} />)}
    </group>
    <group position={[lerp(-7.5, 3.6, dK), lerp(10.2, 8.1, dK) + Math.sin(t * 3) * 0.14, -4.4]} rotation={[0, -0.25, lerp(0.5, -0.12, dK)]}>
      <CanvasPlane p={[0, 0, 0]} s={[3.3, 4.3]} px={[512, 676]} frame="#101828" draw={(c, W, H) => {
        c.fillStyle = "#f7f4ea"; c.fillRect(0, 0, W, H);
        c.fillStyle = "#101828"; c.textAlign = "center"; c.font = "900 62px Inter, Arial";
        c.fillText("DEFENSE", W / 2, 92); c.fillText("PLAN", W / 2, 166);
        c.fillStyle = "#8a96b8"; for (let i = 0; i < 4; i++) c.fillRect(70, 240 + i * 52, W - 140, 22);
        c.strokeStyle = "#e5233a"; c.lineWidth = 12; c.strokeRect(46, H - 200, W - 92, 140);
        c.fillStyle = "#e5233a"; c.font = "900 78px Inter, Arial"; c.fillText("DEC 18", W / 2, H - 122);
      }} />
    </group>
    <YenCoin p={[-4.6, 8.6 + Math.sin(t * 2.2) * 0.2, -5.4]} r={1.55} label="66.3" />
    <Person p={[-4.3, 0, -1.7]} h={4.0} look={takaichi} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [-0.9, 0.6], lookX: 0.5 }} />
    <Sign p={[-4.3, 5.0, -2.4]} s={[3.6, 0.8]} text="TAKAICHI" bg="#101828" fg="#ffffff" size={96} frame="#e5233a" />
    {t < 11.4 ? <Board p={[0, 13.6, -11]} w={13.2} bg="#0b1430" frame="#25f4ee" lines={[{ t: "DECEMBER 18", s: 96, c: "#8ae8ff" }, { t: "CABINET APPROVED", s: 78, c: "#ffffff" }]} /> : null}
    {bK > 0.02 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={13.8} bg="#0b1430" frame="#ffd36a" lines={[{ t: "RECORD ¥66.3 TRILLION", s: 88, c: "#ffd36a" }, { t: "ABOUT $410B OVER 5 YEARS", s: 64, c: "#ffffff" }]} /></group> : null}
  </>);
};
/* S3 15.71-27.66 +54% vs ¥43T 2022; China greatest strategic challenge */
const S3 = ({ t, f }: Ctx) => {
  const grow = seg(t, 16.2, 19.6, Easing.out(Easing.cubic));
  const bK = seg(t, 21.0, 21.6, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(15.71, 27.66)} impacts={[[16.4, 0.1], [21.2, 0.1]]} />
    <Lights warm="#ffe9c9" />
    <Backdrop wall="#1e2a12" floorA="#3d4a2a" floorB="#303c20" glow="#ffb03a" />
    {/* bar chart: 2022 ¥43T vs new ¥66.3T */}
    <Box p={[0, 0.35, -6.4]} s={[11.6, 0.7, 2.4]} color="#232e3d" />
    <Box p={[-3.2, 0.7 + 2.15, -6.4]} s={[3.1, 4.3, 1.9]} color="#5d6b82" />
    <Box p={[3.0, 0.7 + (6.65 * grow) / 2, -6.4]} s={[3.4, Math.max(6.65 * grow, 0.1), 2.1]} color="#e5233a" />
    <Sign p={[-3.2, 5.85, -5.2]} s={[3.6, 0.95]} text="2022: ¥43T" bg="#101828" fg="#ffffff" size={100} frame="#8a96b8" />
    <Sign p={[3.0, 0.7 + 6.65 * grow + 0.95, -5.2]} s={[4.4, 1.05]} text="NEW: ¥66.3T" bg="#101828" fg="#ffd36a" size={104} frame="#ffd36a" />
    <YenCoin p={[3.0, 9.9 + Math.sin(t * 2.4) * 0.18, -5.6]} r={1.25} />
    <Missile p={[-4.6, 8.9 + Math.sin(t * 1.8) * 0.2, -5.8]} s={0.78} rotZ={-0.25} />
    <Person p={[-4.4, 0, -1.7]} h={3.9} look={takaichi} f={f} pose={{ mood: "grin", arms: "up", armK: 0.9, lookX: 0.5 }} />
    <Person p={[4.4, 0, -1.7]} h={3.9} look={official} f={f} pose={{ mood: "worry", arms: "chest", armK: 0.8, lookX: -0.5 }} />
    {t < 21.0 ? <Board p={[0, 13.6, -11]} w={13.4} bg="#141f0a" frame="#ffd36a" lines={[{ t: "54% MORE THAN", s: 96, c: "#ffd36a" }, { t: "THE 2022 PLAN", s: 84, c: "#ffffff" }]} /> : null}
    {bK > 0.02 && t < 24.6 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={13.8} bg="#141f0a" frame="#e5233a" lines={[{ t: "TOKYO: CHINA IS THE", s: 72, c: "#ffffff" }, { t: "GREATEST STRATEGIC CHALLENGE", s: 56, c: "#ff8a9a" }]} /></group> : null}
    {t >= 24.6 ? <Stamp p={[0, 12.8, -10.4]} w={12.4} text="REWRITE A YEAR EARLY" color="#ffb03a" /> : null}
  </>);
};
/* S4 27.66-39.43 not just weapons: factories, stockpiles, drones */
const S4 = ({ t, f }: Ctx) => {
  const fly = seg(t, 33.5, 39.43, Easing.inOut(Easing.cubic));
  return (<>
    <Cam t={t} keys={cam(27.66, 39.43, -1)} impacts={[[28.0, 0.1], [34.9, 0.09]]} />
    <Lights warm="#d6ecff" />
    <Backdrop wall="#0d2f4a" floorA="#24506e" floorB="#1a405a" glow="#25c8ee" />
    <Factory p={[0, 0.1, -7.6]} s={1.0} t={t} />
    <Crate p={[-4.5, 0.95, -4.6]} s={1.12} label="AMMO" />
    <Crate p={[-4.3, 2.85, -4.9]} s={1.05} label="STOCKPILE" />
    <Crate p={[4.6, 0.95, -4.6]} s={1.12} label="DRONES" />
    <Drone p={[lerp(-3.8, 3.6, fly), 7.6 + Math.sin(t * 3.1) * 0.32, -4.6]} s={1.25} t={t} />
    <Drone p={[lerp(4.4, -3.2, fly), 9.6 + Math.cos(t * 2.6) * 0.3, -5.6]} s={0.95} t={t + 2} />
    <Drone p={[Math.sin(t * 0.9) * 2.6, 11.3, -6.4]} s={0.8} t={t + 4} />
    <Person p={[-4.3, 0, -1.6]} h={3.9} look={worker} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [-0.85, 0.7], lookX: 0.5 }} />
    <Person p={[4.3, 0, -1.6]} h={3.9} look={official} f={f} pose={{ mood: "shock", arms: "up", armK: 0.85, lookX: -0.5 }} />
    {t < 31.5 ? <Board p={[0, 13.7, -11]} w={13.2} bg="#081c2e" frame="#25c8ee" lines={[{ t: "NOT JUST BUYING WEAPONS", s: 72, c: "#ffffff" }, { t: "FACTORIES SWITCH TO WAR", s: 68, c: "#8ae8ff" }]} /> : null}
    {t >= 31.5 && t < 35.8 ? <Board p={[0, 13.7, -11]} w={13.4} bg="#081c2e" frame="#ffd36a" lines={[{ t: "MUNITIONS STOCKPILED", s: 76, c: "#ffd36a" }, { t: "DRONES MASS-PRODUCED", s: 76, c: "#ffffff" }]} /> : null}
    {t >= 35.8 ? <Stamp p={[0, 12.9, -10.4]} w={12.8} text="LESSON FROM UKRAINE WAR" color="#ffb03a" /> : null}
  </>);
};
/* S5 39.43-46.92 missile subs, nuclear reactor decision by 2028 */
const S5 = ({ t, f }: Ctx) => {
  const swim = seg(t, 39.43, 46.92, Easing.inOut(Easing.cubic));
  const bK = seg(t, 42.4, 43.0, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(39.43, 46.92)} impacts={[[40.8, 0.1], [42.6, 0.1]]} />
    <Lights warm="#c9e9ff" />
    <Backdrop wall="#06283d" floorA="#0d425e" floorB="#0a354d" glow="#25c8ee" />
    {[-5.5, -2.5, 0.5, 3.5, 6].map((x, i) => <Ball key={x} p={[x + Math.sin(t * 0.8 + i) * 0.3, 10.6 + (i % 2) * 1.0, -8.8]} r={0.8} color="#bfe9ff" s={[1.7, 0.55, 1]} ink={0.03} />)}
    {[0, 1, 2, 3, 4, 5].map((i) => <Ball key={i} p={[-5.6 + i * 2.1 + Math.sin(t * 2 + i * 1.7) * 0.25, 2.2 + ((t * 0.85 + i * 0.37) % 3.4), -4.2 - (i % 3)]} r={0.2 + (i % 3) * 0.09} color="#dff6ff" ink={0.02} />)}
    <Submarine p={[lerp(-1.6, 1.2, swim), 5.4 + Math.sin(t * 1.6) * 0.28, -6.0]} s={1.05} />
    <Missile p={[3.4, lerp(6.4, 10.4, seg(t, 43.6, 46.4, Easing.in(Easing.cubic))), -5.2]} s={0.72} rotZ={Math.PI / 2 - 0.12} />
    <Person p={[-4.3, 0, -1.7]} h={3.9} look={takaichi} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [-0.9, 0.6], lookX: 0.5 }} />
    <Person p={[4.3, 0, -1.7]} h={3.9} look={official} f={f} pose={{ mood: "worry", arms: "chest", armK: 0.8, lookX: -0.5 }} />
    {t < 42.4 ? <Board p={[0, 13.7, -11]} w={13.4} bg="#041c2c" frame="#25c8ee" lines={[{ t: "DECIDE BY 2028:", s: 88, c: "#8ae8ff" }, { t: "NUCLEAR REACTORS IN SUBS?", s: 68, c: "#ffffff" }]} /> : null}
    {bK > 0.02 ? <group position={[0, 13.7, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={13.6} bg="#041c2c" frame="#8affc1" lines={[{ t: "BUT TOKYO KEEPS ITS PLEDGE:", s: 60, c: "#ffffff" }, { t: "NO NUCLEAR WEAPONS", s: 84, c: "#8affc1" }]} /></group> : null}
  </>);
};
/* S6 46.92-54.07 China: breaks defense-only, formal protest, remilitarization */
const S6 = ({ t, f }: Ctx) => {
  const pK = seg(t, 49.9, 50.5, Easing.out(Easing.back(1.7)));
  const shake = t > 51.6 && t < 52.3 ? Math.sin(t * 46) * 0.09 : 0;
  return (<>
    <Cam t={t} keys={cam(46.92, 54.07, -1)} impacts={[[47.4, 0.1], [50.1, 0.12], [52.0, 0.1]]} />
    <Lights warm="#ffd9a8" />
    <Backdrop wall="#3a1020" floorA="#5c2c3a" floorB="#4a222e" glow="#e5233a" />
    <group position={[shake, 0, 0]}>
      <Warship p={[0, 3.1 + Math.sin(t * 1.9) * 0.16, -7.4]} s={0.94} />
      <Missile p={[0, 8.3 + Math.sin(t * 1.7) * 0.16, -5.2]} s={1.0} rotZ={-0.3} label="¥66.3T" />
    </group>
    <group position={[lerp(7.6, 3.7, seg(t, 49.6, 50.6, Easing.out(Easing.cubic))), 8.0, -4.2]} rotation={[0, 0.2, -0.14]}>
      <CanvasPlane p={[0, 0, 0]} s={[3.2, 4.2]} px={[512, 676]} frame="#101828" draw={(c, W, H) => {
        c.fillStyle = "#f7f4ea"; c.fillRect(0, 0, W, H);
        c.fillStyle = "#101828"; c.textAlign = "center"; c.font = "900 70px Inter, Arial";
        c.fillText("FORMAL", W / 2, 110); c.fillText("PROTEST", W / 2, 196);
        c.fillStyle = "#8a96b8"; for (let i = 0; i < 4; i++) c.fillRect(70, 280 + i * 52, W - 140, 22);
        c.strokeStyle = "#e5233a"; c.lineWidth = 12; c.strokeRect(46, H - 190, W - 92, 130);
        c.fillStyle = "#e5233a"; c.font = "900 68px Inter, Arial"; c.fillText("CHINA", W / 2, H - 112);
      }} />
    </group>
    <Person p={[-4.2, 0, -1.7]} h={4.0} look={official} f={f} pose={{ mood: "angry", arms: "point", armK: 0.95, armR: [-0.9, 0.62], lookX: 0.5 }} />
    <Sign p={[-4.2, 5.0, -2.4]} s={[3.4, 0.8]} text="CHINA" bg="#101828" fg="#ffffff" size={104} frame="#e5233a" />
    <Person p={[4.2, 0, -1.7]} h={4.0} look={takaichi} f={f} pose={{ mood: "worry", arms: "chest", armK: 0.85, lookX: -0.5 }} />
    {t < 49.9 ? <Board p={[0, 13.7, -11]} w={13.8} bg="#2e0d18" frame="#e5233a" lines={[{ t: "CHINA: THIS BREAKS JAPAN'S", s: 64, c: "#ffffff" }, { t: "DEFENSE-ONLY POLICY", s: 80, c: "#ff8a9a" }]} /> : null}
    {pK > 0.02 && t < 52.4 ? <group position={[0, 12.9, -10.4]} scale={[pK, pK, 1]}><Stamp p={[0, 0, 0]} w={12.2} text="FORMAL PROTEST LODGED" /></group> : null}
    {t >= 52.4 ? <Board p={[0, 13.7, -11]} w={13.8} bg="#2e0d18" frame="#ffb03a" lines={[{ t: "BEIJING WARNS THE WORLD:", s: 64, c: "#ffffff" }, { t: "THWART REMILITARIZATION", s: 72, c: "#ffb03a" }]} /> : null}
  </>);
};
/* S7 54.07-62.75 the catch: a plan, not spent; starts Apr 2027, 1.9% GDP */
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 57.9, 58.5, Easing.out(Easing.back(1.7)));
  const rise = seg(t, 58.2, 62.2, Easing.out(Easing.cubic));
  return (<>
    <Cam t={t} keys={cam(54.07, 62.75)} impacts={[[54.8, 0.12], [58.1, 0.1]]} />
    <Lights warm="#c9d9ff" />
    <Backdrop wall="#14265c" floorA="#2c3a5c" floorB="#22304e" glow="#ffd36a" />
    {/* giant plan document with APR 2027 gate */}
    <group position={[-2.9, 6.0, -6.6]} rotation={[0, 0.14, -0.03]}>
      <CanvasPlane p={[0, 0, 0]} s={[5.6, 7.4]} px={[640, 846]} frame="#ffd36a" draw={(c, W, H) => {
        c.fillStyle = "#f7f4ea"; c.fillRect(0, 0, W, H);
        c.fillStyle = "#14265c"; c.fillRect(0, 0, W, 118);
        c.fillStyle = "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle";
        c.font = "900 72px Inter, Arial"; c.fillText("THE PLAN", W / 2, 62);
        c.fillStyle = "#101828"; c.font = "900 118px Inter, Arial"; c.fillText("¥66.3T", W / 2, 255);
        c.fillStyle = "#8a96b8"; for (let i = 0; i < 4; i++) c.fillRect(80, 380 + i * 62, W - 160, 26);
        c.strokeStyle = "#e5233a"; c.lineWidth = 13; c.strokeRect(60, H - 230, W - 120, 160);
        c.fillStyle = "#e5233a"; c.font = "900 84px Inter, Arial"; c.fillText("APRIL 2027", W / 2, H - 148);
      }} />
    </group>
    {/* coin stacks rising to 1.9% */}
    {[0, 1, 2, 3].map((i) => <YenCoin key={i} p={[3.6, 1.6 + i * 1.55 * rise, -5.6]} r={1.32} />)}
    <Sign p={[3.6, 8.6, -5.2]} s={[4.6, 1.0]} text="1.9% OF GDP / YEAR" bg="#101828" fg="#ffd36a" size={88} frame="#ffd36a" />
    <Person p={[-4.3, 0, -1.7]} h={3.9} look={takaichi} f={f} pose={{ mood: "grin", arms: "shrug", armK: 0.85, lookX: 0.4 }} />
    <Person p={[4.3, 0, -1.7]} h={3.9} look={official} f={f} pose={{ mood: "shock", arms: "head", armK: 0.85, lookX: -0.5 }} />
    {t < 57.9 ? <Board p={[0, 13.8, -11]} w={13.8} bg="#0b1430" frame="#e5233a" lines={[{ t: "THE CATCH: IT IS A PLAN,", s: 72, c: "#ffffff" }, { t: "NOT MONEY ALREADY SPENT", s: 72, c: "#ffd36a" }]} /> : null}
    {bK > 0.02 ? <group position={[0, 13.8, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={13.8} bg="#0b1430" frame="#ffd36a" lines={[{ t: "STARTS APRIL 2027", s: 92, c: "#ffd36a" }, { t: "AVERAGE 1.9% OF GDP A YEAR", s: 60, c: "#ffffff" }]} /></group> : null}
  </>);
};
/* S8 62.75-66.21 A/B question, brand */
const S8 = ({ t, f }: Ctx) => {
  const qK = seg(t, 62.8, 63.3, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 65.15, 65.65, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(62.75, 66.21, -1)} impacts={[[63.0, 0.11]]} />
    <Lights warm="#ffe9c9" />
    <Backdrop wall="#2a0d14" floorA="#1d3a5c" floorB="#17304e" glow="#ffd36a" />
    <Warship p={[-1.8, 3.0 + Math.sin(t * 1.9) * 0.15, -7.4]} s={0.88} />
    <Missile p={[2.8, 8.2 + Math.sin(t * 1.8) * 0.18, -5.4]} s={0.92} rotZ={-0.35} label="$410B" />
    <YenCoin p={[-5.0, 9.8, -6.4]} r={1.3} />
    <Person p={[-4.2, 0, -1.7]} h={4.0} look={takaichi} f={f} pose={{ mood: "grin", arms: "up", armK: 0.9, lookX: 0.5 }} />
    <Person p={[4.2, 0, -1.7]} h={4.0} look={official} f={f} pose={{ mood: "angry", arms: "point", armK: 0.9, armR: [-0.9, 0.6], lookX: -0.5 }} />
    {qK > 0.02 && t < 65.15 ? <group position={[0, 13.8, -11]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={13.8} bg="#0b1430" frame="#ffd36a" lines={[{ t: "A: DEFENSE?", s: 92, c: "#8affc1" }, { t: "B: REMILITARIZATION?", s: 80, c: "#ffb03a" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 13.7, -10.6]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[11.4, 1.25]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 6.51, 15.71, 27.66, 39.43, 46.92, 54.07, 62.75, 66.21];
export const TdnV105: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#2a0d14">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101c3a" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1e2a12" trans="whip">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0d2f4a" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#06283d" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#3a1020" trans="whip">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#14265c" trans="flash">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#2a0d14" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,58,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
