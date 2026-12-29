// MW #145 — Moderna wins Covid patent appeal 29 Dec 2026: Federal Circuit government-contractor
// immunity vs Arbutus/Genevant, avoids extra $1.3B (already paid $950M July); MRNA about +6%
// intraday 29 Dec, Arbutus about -17% late morning. Patents NOT invalidated. 720x1280 30fps, 945f, 31.49s.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { let s = l.s ?? 92; c.font = `900 ${s}px Inter, Arial`; const tw = c.measureText(l.t).width; if (tw > W - 48) { s = Math.floor(s * (W - 48) / tw); c.font = `900 ${s}px Inter, Arial`; } c.fillStyle = l.c ?? "#f5f7fa"; c.fillText(l.t, W / 2, y + (l.s ?? 92) / 2); y += l.s ?? 92; }
  }} />
);
/* Wall Street set: exchange columns, skyline, ticker wall, floor */
const Set: React.FC<{ t: number; wall?: string }> = ({ t, wall = "#0a1a14" }) => (<>
  <Stars p={[0, 11, -11.5]} s={[28, 10]} t={t} />
  <Floor kind="tile" a="#1c2a22" b="#14201a" unit={2.6} w={60} d={52} />
  <Box p={[0, 6.4, -12.4]} s={[32, 13, 0.4]} color={wall} line={0} />
  {[-11, -7.4, -3.8, 3.8, 7.4, 11].map((x, i) => (
    <group key={i}>
      <Box p={[x, 4.4, -11]} s={[3.2, 8.8, 0.6]} color={["#14352a", "#1a2a44", "#14352a", "#1a2a44", "#14352a", "#1a2a44"][i]} line={1} />
      {[2.2, 4.4, 6.6].map((y, j) => <Box key={j} p={[x + (j % 2 ? 0.7 : -0.7), y, -10.62]} s={[0.85, 1.25, 0.14]} color={(i + j) % 3 ? "#2fd46a" : "#ffd36a"} line={0} />)}
    </group>
  ))}
  {[-8.6, 8.6].map((x, i) => <group key={i}><Cyl p={[x, 3.6, -6.8]} rt={0.42} rb={0.5} h={7.2} color="#e9e4d8" line={2} /><Box p={[x, 7.45, -6.8]} s={[1.5, 0.5, 1.5]} color="#c9a227" line={2} /><Box p={[x, 0.25, -6.8]} s={[1.5, 0.5, 1.5]} color="#c9a227" line={2} /></group>)}
</>);
/* Hero: rising green chart bars with arrow + coin stacks */
type BullPose = "point" | "down" | "shrug" | "thumb";
const Bull: React.FC<{ p: V3; t: number; pose?: BullPose; flip?: boolean; headTilt?: number; s?: number }> = ({ p, t, pose = "point", flip, headTilt = 0, s = 0.82 }) => {
  const bob = Math.sin(t * 2.1) * 0.045;
  const armRz: Record<BullPose, [number, number]> = {
    point: [-1.5, 0.14], down: [0.14, 0.14], shrug: [-2.25, 2.25], thumb: [-0.55, 0.14],
  };
  const [rzR, rzL] = armRz[pose];
  return (
    <group position={[p[0], p[1] + bob, p[2]]} scale={[s * (flip ? -1 : 1), s, s]}>
      <Box p={[-0.42, 0.12, 0.08]} s={[0.52, 0.24, 0.98]} color="#14141f" line={2} />
      <Box p={[0.42, 0.12, 0.08]} s={[0.52, 0.24, 0.98]} color="#14141f" line={2} />
      <Box p={[-0.42, 0.82, 0]} s={[0.54, 1.25, 0.62]} color="#23232e" line={2} />
      <Box p={[0.42, 0.82, 0]} s={[0.54, 1.25, 0.62]} color="#23232e" line={2} />
      <Box p={[0, 2.15, 0]} s={[1.95, 1.75, 1.02]} color="#1d2a44" line={3} />
      <Box p={[0, 2.18, 0.53]} s={[0.82, 1.5, 0.06]} color="#f5f7fa" line={1} />
      <Box p={[0, 2.2, 0.6]} s={[0.27, 1.15, 0.05]} color="#c9a227" line={1} />
      <CanvasPlane p={[0.63, 2.52, 0.56]} s={[0.54, 0.54]} px={[128, 128]} draw={(c, W, H) => {
        c.clearRect(0, 0, W, H); c.fillStyle = "#c9a227"; c.beginPath(); c.arc(W / 2, H / 2, 58, 0, 7); c.fill();
        c.fillStyle = "#14141f"; c.font = "900 52px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("SF", W / 2, H / 2 + 3);
      }} />
      <group position={[1.08, 2.78, 0]} rotation={[0, 0, rzR]}>
        <Box p={[0, -0.58, 0]} s={[0.44, 1.3, 0.52]} color="#1d2a44" line={2} />
        <Ball p={[0, -1.32, 0]} r={0.22} color="#8a5a32" ink={0.03} />
        {pose === "thumb" ? <Box p={[0.05, -1.62, 0.05]} s={[0.16, 0.42, 0.16]} color="#8a5a32" line={1} /> : null}
      </group>
      <group position={[-1.08, 2.78, 0]} rotation={[0, 0, rzL]}>
        <Box p={[0, -0.58, 0]} s={[0.44, 1.3, 0.52]} color="#1d2a44" line={2} />
        <Ball p={[0, -1.32, 0]} r={0.22} color="#8a5a32" ink={0.03} />
      </group>
      <Cyl p={[0, 3.12, 0]} rt={0.3} h={0.34} color="#7a4e2a" line={1} />
      <group position={[0, 3.92, 0]} rotation={[0, 0, headTilt]}>
        <Ball p={[0, 0, 0]} r={0.92} color="#8a5a32" s={[1.12, 0.98, 0.95]} ink={0.05} />
        <Cyl p={[-1.02, 0.44, -0.05]} rt={0.09} rb={0.17} h={0.95} color="#e9e4d8" line={2} rot={[0, 0, 0.85]} />
        <Cyl p={[1.02, 0.44, -0.05]} rt={0.09} rb={0.17} h={0.95} color="#e9e4d8" line={2} rot={[0, 0, -0.85]} />
        <Ball p={[-1.08, -0.02, 0]} r={0.3} color="#7a4e2a" s={[1, 0.55, 0.8]} ink={0.03} />
        <Ball p={[1.08, -0.02, 0]} r={0.3} color="#7a4e2a" s={[1, 0.55, 0.8]} ink={0.03} />
        <Ball p={[0, -0.34, 0.6]} r={0.5} color="#d9b98c" s={[1.25, 0.72, 0.8]} ink={0.04} />
        <Ball p={[-0.22, -0.3, 1.0]} r={0.07} color="#3a2415" ink={0.01} />
        <Ball p={[0.22, -0.3, 1.0]} r={0.07} color="#3a2415" ink={0.01} />
        <Box p={[-0.42, 0.14, 0.8]} s={[0.74, 0.42, 0.1]} color="#0b0d1a" line={2} />
        <Box p={[0.42, 0.14, 0.8]} s={[0.74, 0.42, 0.1]} color="#0b0d1a" line={2} />
        <Box p={[0, 0.14, 0.8]} s={[0.22, 0.09, 0.1]} color="#0b0d1a" line={1} />
      </group>
    </group>
  );
};

/* Hero: giant vaccine vial with shield + money sacks */
const Vial: React.FC<{ t: number; p?: V3; s?: number; shield?: boolean }> = ({ t, p = [0, 0, -6.6], s = 1, shield = true }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#0a2233" line={2} />
    <group position={[0, Math.sin(t * 1.8) * 0.12, 0.2]}>
      <Cyl p={[0, 3.6, 0]} rt={1.9} rb={2.15} h={5.6} color="#38b6d9" line={3} />
      <Cyl p={[0, 2.9, 0.06]} rt={1.78} rb={1.95} h={4.0} color="#0e7ea6" line={0} />
      {[0, 1, 2, 3, 4, 5].map((i) => <Ball key={i} p={[-1.1 + (i % 3) * 1.1, 1.6 + ((t * 0.7 + i * 0.37) % 1) * 3.4, 1.55]} r={0.17} color="#bdf3ff" ink={0.01} />)}
      <Cyl p={[0, 6.75, 0]} rt={1.05} rb={1.35} h={0.9} color="#c9d6e2" line={2} />
      <Cyl p={[0, 7.45, 0]} rt={1.25} rb={1.25} h={0.55} color="#e5233a" line={2} />
      <Sign p={[0, 3.9, 2.05]} s={[3.3, 1.5]} text="COVID" bg="#f5f7fa" fg="#0a3a52" size={92} frame="#0a3a52" />
      <Sign p={[0, 2.55, 2.1]} s={[3.3, 0.8]} text="VACCINE" bg="#0a3a52" fg="#8ae8ff" size={72} frame="#38b6d9" />
    </group>
    {shield ? <group position={[3.1, 5.6 + Math.sin(t * 2.2) * 0.14, 1.2]} rotation={[0, -0.25, 0]}>
      <Box p={[0, 0.5, 0]} s={[2.3, 2.2, 0.35]} color="#2fd46a" line={3} />
      <Cyl p={[0, -1.05, 0]} rt={0.02} rb={1.15} h={1.1} color="#2fd46a" line={2} rot={[Math.PI, 0, 0]} />
      <CanvasPlane p={[0, 0.25, 0.24]} s={[1.7, 1.7]} px={[200, 200]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.strokeStyle = "#06351a"; c.lineWidth = 30; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(35, 105); c.lineTo(82, 152); c.lineTo(168, 48); c.stroke(); }} />
    </group> : null}
    {[-3.6, 3.6].map((x, i) => (
      <group key={i} position={[x, 0.6, 1.7]}>
        <Ball p={[0, 0.95, 0]} r={1.05} color="#2e8b57" s={[1, 1.12, 0.9]} ink={0.04} />
        <Cyl p={[0, 2.25, 0]} rt={0.34} rb={0.5} h={0.5} color="#c9a227" line={2} />
        <CanvasPlane p={[0, 0.95, 0.98]} s={[1.3, 1.3]} px={[160, 160]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#eafff2"; c.font = "900 118px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("$", W / 2, H / 2 + 6); }} />
      </group>
    ))}
  </group>
);
/* Hero: courthouse with columns, gavel, rows of small vials (500M government doses) */
const Court: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.8], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#141c2e" line={2} />
    <Box p={[0, 8.55, -1.2]} s={[10.6, 0.75, 2.2]} color="#e9e4d8" line={2} />
    <group position={[0, 9.75, -1.2]} rotation={[0, 0, 0]}><Cyl p={[0, 0, 0]} rt={0.02} rb={5.6} h={1.7} color="#c9a227" line={2} rot={[0, 0, 0]} /></group>
    <Box p={[0, 1.05, -1.2]} s={[10.6, 0.6, 2.6]} color="#e9e4d8" line={2} />
    {[-4.4, -2.2, 0, 2.2, 4.4].map((x, i) => (
      <group key={i}>
        <Cyl p={[x, 4.75, -1.2]} rt={0.55} rb={0.62} h={6.7} color="#f2ecdd" line={2} />
        <Box p={[x, 8.25, -1.2]} s={[1.5, 0.42, 1.5]} color="#c9a227" line={1} />
      </group>
    ))}
    <group position={[3.4, 6.4 + Math.sin(t * 2.4) * 0.18, 1.4]} rotation={[0, 0, -0.7 + Math.sin(t * 2.4) * 0.16]}>
      <Box p={[0, 0, 0]} s={[2.5, 0.95, 0.95]} color="#8a5a32" line={2} />
      <Box p={[-1.05, 0, 0]} s={[0.42, 1.25, 1.25]} color="#c9a227" line={2} />
      <Box p={[1.05, 0, 0]} s={[0.42, 1.25, 1.25]} color="#c9a227" line={2} />
      <Cyl p={[0.4, -1.7, 0]} rt={0.2} rb={0.24} h={2.6} color="#6b4423" line={2} rot={[0, 0, 0.5]} />
    </group>
    {[-4.2, -2.8, -1.4, 0, 1.4].map((x, i) => (
      <group key={i} position={[x, 0.6, 1.9]}>
        <Cyl p={[0, 0.85, 0]} rt={0.52} rb={0.58} h={1.7} color="#38b6d9" line={2} />
        <Cyl p={[0, 1.9, 0]} rt={0.36} rb={0.36} h={0.4} color="#e5233a" line={1} />
      </group>
    ))}
    <Sign p={[-2.1, 3.6, 1.6]} s={[5.6, 1.0]} text="500M DOSES" bg="#0a2233" fg="#8ae8ff" size={80} frame="#38b6d9" />
  </group>
);
/* Hero: crossed-out $1.3B bill over $950M paid sack */
const Bill: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.8], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#0a1a14" line={2} />
    <group position={[0.4, 5.4 + Math.sin(t * 1.6) * 0.1, 0]} rotation={[0, Math.sin(t * 0.8) * 0.08, -0.04]}>
      <Box p={[0, 0, 0]} s={[8.6, 5.4, 0.35]} color="#f2ecdd" line={3} />
      <Sign p={[0, 1.55, 0.24]} s={[7.6, 1.35]} text="$1.3 BILLION" bg="#f2ecdd" fg="#a11222" size={104} frame="#a11222" />
      <Sign p={[0, 0.1, 0.24]} s={[6.4, 0.95]} text="EXTRA PAYMENT" bg="#f2ecdd" fg="#3a3a3a" size={76} frame="#8a8a8a" />
      <Sign p={[0, -1.35, 0.24]} s={[5.2, 0.95]} text="CANCELLED" bg="#2a0f14" fg="#ff9a8a" size={84} frame="#e5233a" />
      <group rotation={[0, 0, 0.62]}><Box p={[0, 0, 0.42]} s={[10.4, 0.55, 0.2]} color="#e5233a" line={1} /></group>
      <group rotation={[0, 0, -0.62]}><Box p={[0, 0, 0.42]} s={[10.4, 0.55, 0.2]} color="#e5233a" line={1} /></group>
    </group>
    <group position={[-3.9, 0.6, 1.9]}>
      <Ball p={[0, 1.0, 0]} r={1.15} color="#2e8b57" s={[1, 1.12, 0.9]} ink={0.04} />
      <Cyl p={[0, 2.4, 0]} rt={0.36} rb={0.52} h={0.5} color="#c9a227" line={2} />
      <Sign p={[0, 1.0, 1.08]} s={[2.0, 0.85]} text="$950M" bg="#06351a" fg="#8affc1" size={84} frame="#2fd46a" />
    </group>
    <Sign p={[3.6, 1.55, 1.9]} s={[3.6, 0.95]} text="PAID IN JULY" bg="#101828" fg="#f5f7fa" size={68} frame="#c9a227" />
  </group>
);
/* Hero: MRNA green arrow up vs ABUS red arrow down, patent scroll intact */
const Stocks: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.8], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#101828" line={2} />
    <group position={[-3.1, 0, 0]}>
      {[2.2, 3.4, 4.8, 6.6].map((h, i) => <Box key={i} p={[-1.65 + i * 1.1, 0.6 + h / 2, -0.4]} s={[0.95, h, 1.4]} color={["#1a7a45", "#22a85c", "#2fd46a", "#8affc1"][i]} line={2} />)}
      <group position={[0.2, 8.15 + Math.sin(t * 2) * 0.1, 0.4]} rotation={[0, 0, 0.55]}>
        <Box p={[0, 0, 0]} s={[4.6, 0.48, 0.48]} color="#2fd46a" line={2} />
        <Cyl p={[2.65, 0, 0]} rt={0.02} rb={0.8} h={1.35} color="#2fd46a" line={2} rot={[0, 0, -Math.PI / 2]} />
      </group>
      <Sign p={[0, 9.55, 0.4]} s={[4.4, 1.0]} text="MRNA +6%" bg="#06351a" fg="#8affc1" size={84} frame="#2fd46a" />
    </group>
    <group position={[3.1, 0, 0]}>
      {[6.4, 5.0, 3.6, 2.2].map((h, i) => <Box key={i} p={[-1.65 + i * 1.1, 0.6 + h / 2, -0.4]} s={[0.95, h, 1.4]} color={["#8a1220", "#c41a30", "#e5233a", "#ff7a6a"][i]} line={2} />)}
      <group position={[0.2, 6.1 + Math.sin(t * 2 + 1) * 0.1, 0.4]} rotation={[0, 0, -0.55]}>
        <Box p={[0, 0, 0]} s={[4.6, 0.48, 0.48]} color="#e5233a" line={2} />
        <Cyl p={[2.65, 0, 0]} rt={0.02} rb={0.8} h={1.35} color="#e5233a" line={2} rot={[0, 0, -Math.PI / 2]} />
      </group>
      <Sign p={[0, 8.6, 0.4]} s={[4.6, 1.0]} text="ARBUTUS -17%" bg="#2a0f14" fg="#ff9a8a" size={76} frame="#e5233a" />
    </group>
    <group position={[0, 2.15, 2.0]} rotation={[0, 0, Math.sin(t * 1.7) * 0.05]}>
      <Box p={[0, 0, 0]} s={[3.4, 2.5, 0.22]} color="#f2ecdd" line={2} />
      <Sign p={[0, 0.55, 0.16]} s={[3.0, 0.8]} text="PATENT" bg="#f2ecdd" fg="#3a3a3a" size={80} frame="#8a8a8a" />
      <Sign p={[0, -0.55, 0.16]} s={[3.0, 0.8]} text="STILL VALID" bg="#241a03" fg="#ffd36a" size={64} frame="#c9a227" />
    </group>
  </group>
);

const K1: Key[] = [{ t: 0, pos: [0, 4.6, 16.6], look: [0, 4.8, -6], fov: 60 }, { t: 3.48, pos: [-1.2, 4.3, 13.8], look: [0, 4.8, -6], fov: 57 }];
const S1 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [1.94, 0.09]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#0a2233" />
  <Vial t={t} p={[1.0, 0, -6.6]} s={1.0} />
  <Bull p={[-4.4, 0, -3.6]} t={t} pose="point" s={0.85} />
  <Glow p={[0, 5, -6.8]} r={5} color="#38b6d9" o={0.3} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0a2233" frame="#38b6d9" lines={[{ t: "$1.3 BILLION", s: 132, c: "#8ae8ff" }, { t: "MODERNA WINS APPEAL", s: 96, c: "#f5f7fa" }]} />
</>);
const K2: Key[] = [{ t: 3.48, pos: [1.4, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 13.17, pos: [0, 4.2, 14.2], look: [0, 4.8, -6], fov: 56 }];
const S2 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K2} impacts={[[3.6, 0.09], [5.47, 0.1], [10.1, 0.08]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#141c2e" />
  <Court t={t} p={[0.7, 0, -6.8]} s={1.0} />
  <Bull p={[4.5, 0, -3.8]} t={t} pose="point" s={0.82} />
  <Glow p={[0, 5, -6.8]} r={5} color="#c9a227" o={0.24} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#141c2e" frame="#c9a227" lines={[{ t: "COURT: IMMUNE", s: 124, c: "#ffd36a" }, { t: "GOVERNMENT-CONTRACT DOSES", s: 66, c: "#f5f7fa" }]} />
</>);
const K3: Key[] = [{ t: 13.17, pos: [-1.4, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 20.04, pos: [0.6, 4.2, 14.2], look: [0, 4.8, -6], fov: 56 }];
const S3 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K3} impacts={[[13.3, 0.1], [16.5, 0.08], [18.68, 0.08]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#0a1a14" />
  <Bill t={t} p={[0.6, 0, -6.8]} s={1.0} />
  <Bull p={[-4.5, 0, -3.8]} t={t} pose="thumb" s={0.82} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0a1a14" frame="#2fd46a" lines={[{ t: "EXTRA $1.3B: GONE", s: 116, c: "#8affc1" }, { t: "$950M ALREADY PAID", s: 80, c: "#f5f7fa" }]} />
</>);
const K4: Key[] = [{ t: 20.04, pos: [1.2, 4.6, 17.4], look: [0, 4.8, -6], fov: 60 }, { t: 28.02, pos: [0, 4.2, 14], look: [0, 4.8, -6], fov: 56 }];
const S4 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[20.15, 0.09], [22.14, 0.1], [25.71, 0.1]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#0d1430" />
  <Stocks t={t} p={[0.7, 0, -6.8]} s={1.0} />
  <Bull p={[4.5, 0, -3.8]} t={t} pose="point" s={0.82} />
  <Glow p={[0, 5, -6.8]} r={5} color="#2fd46a" o={0.22} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0d1430" frame="#38b6d9" lines={[{ t: "MRNA +6% · DEC 29", s: 112, c: "#8affc1" }, { t: "PATENTS NOT THROWN OUT", s: 72, c: "#f5f7fa" }]} />
</>);
const K5: Key[] = [{ t: 28.02, pos: [0, 4.6, 17.8], look: [0, 4.8, -6], fov: 60 }, { t: 31.49, pos: [0, 4.2, 14.6], look: [0, 4.8, -6], fov: 56 }];
const S5 = ({ t }: Ctx) => {
  const nK = seg(t, 28.85, 29.35, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[28.15, 0.09], [28.85, 0.1]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#0a2233" />
    <Vial t={t} p={[3.4, 0, -7.6]} s={0.78} />
    <Bull p={[-4.4, 0, -3.6]} t={t} pose="shrug" s={0.72} />
    <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0a2233" frame="#38b6d9" lines={[{ t: "WHO SHOULD PAY?", s: 116, c: "#8ae8ff" }, { t: "MODERNA OR THE GOVERNMENT?", s: 68, c: "#f5f7fa" }]} />
    {nK > 0.02 ? <group position={[1.4, 7.6, -9.4]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={11.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 116, c: "#ff9a8a" }, { t: "ADVICE", s: 116, c: "#ff9a8a" }]} /></group> : null}
  </>);
};
const CUTS = [0, 3.48, 13.17, 20.04, 28.02, 31.49];
export const MwV145: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#081a26">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c1220" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#08140e" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#08102a" trans="whip">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#081a26" trans="zoom">{(c) => <S5 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(120,220,255,.06)" />
    <Captions />
  </AbsoluteFill>);
};
