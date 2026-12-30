// MW #150 — Micron 7 straight falls to 29 Dec 2026 close $712.35 -4.54%, -17.2% from $859.81
// 17 Dec, ~$167.2B market value erased over 7 sessions (not one day); TrendForce DRAM Q1 2027
// +3-8% vs Q4 +10-15% (still rising, slower); CXMT Pentagon-list move cited; 30 Dec early
// afternoon about -2% more intraday (not a close). 720x1280 30fps, 1022f, 34.05s.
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

/* Hero: giant DRAM memory chip, gold pins, circuit traces, red falling arrow */
const Chip: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.6], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#0a1428" line={2} />
    <group position={[0, 4.9 + Math.sin(t * 1.7) * 0.12, 0]} rotation={[0, Math.sin(t * 0.7) * 0.1, -0.03]}>
      <Box p={[0, 0, 0]} s={[7.6, 5.2, 0.55]} color="#101c33" line={3} />
      <Box p={[0, 0, 0.32]} s={[6.9, 4.5, 0.1]} color="#16294d" line={1} />
      {[-2.7, -1.8, -0.9, 0, 0.9, 1.8, 2.7].map((x, i) => (
        <group key={i}>
          <Box p={[x, 2.95, 0]} s={[0.42, 0.75, 0.3]} color="#c9a227" line={1} />
          <Box p={[x, -2.95, 0]} s={[0.42, 0.75, 0.3]} color="#c9a227" line={1} />
        </group>
      ))}
      {[-1.7, -0.85, 0, 0.85, 1.7].map((y, i) => (
        <group key={i}>
          <Box p={[-4.15, y, 0]} s={[0.75, 0.42, 0.3]} color="#c9a227" line={1} />
          <Box p={[4.15, y, 0]} s={[0.75, 0.42, 0.3]} color="#c9a227" line={1} />
        </group>
      ))}
      {[-1.55, -0.5, 0.55, 1.6].map((y, i) => <Box key={i} p={[0, y, 0.42]} s={[5.9, 0.13, 0.06]} color="#38b6d9" line={0} />)}
      {[-2.2, -1.1, 1.1, 2.2].map((x, i) => <Box key={i} p={[x, 0, 0.42]} s={[0.13, 3.7, 0.06]} color="#2a7ea6" line={0} />)}
      {[-2.2, 0, 2.2].map((x, i) => [-1.55, 0.55].map((y, j) => <Ball key={`${i}-${j}`} p={[x, y, 0.5]} r={0.17} color="#8ae8ff" ink={0.01} />))}
      <Sign p={[0, 0.75, 0.55]} s={[4.6, 1.25]} text="MICRON" bg="#f5f7fa" fg="#0a1428" size={96} frame="#38b6d9" />
      <Sign p={[0, -0.85, 0.55]} s={[3.6, 0.9]} text="DRAM" bg="#0a3a52" fg="#8ae8ff" size={84} frame="#38b6d9" />
    </group>
    <group position={[2.9, 8.6 + Math.sin(t * 2) * 0.12, 1.2]} rotation={[0, 0, -0.62]}>
      <Box p={[0, 0, 0]} s={[4.4, 0.55, 0.55]} color="#e5233a" line={2} />
      <Cyl p={[2.6, 0, 0]} rt={0.02} rb={0.95} h={1.5} color="#e5233a" line={2} rot={[0, 0, -Math.PI / 2]} />
    </group>
    {[-3.9, 3.9].map((x, i) => (
      <group key={i} position={[x, 0.6, 1.8]}>
        <Ball p={[0, 0.95, 0]} r={1.0} color="#2e8b57" s={[1, 1.12, 0.9]} ink={0.04} />
        <Cyl p={[0, 2.2, 0]} rt={0.32} rb={0.48} h={0.5} color="#c9a227" line={2} />
        <CanvasPlane p={[0, 0.95, 0.94]} s={[1.25, 1.25]} px={[160, 160]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#eafff2"; c.font = "900 118px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("$", W / 2, H / 2 + 6); }} />
      </group>
    ))}
  </group>
);
/* Hero: seven descending red session bars, $859.81 -> $712.35 */
const FallBars: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.8], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#160a12" line={2} />
    {[7.6, 6.9, 6.3, 5.7, 5.1, 4.5, 3.7].map((h, i) => (
      <group key={i}>
        <Box p={[-4.5 + i * 1.5, 0.6 + h / 2, -0.5]} s={[1.25, h, 1.6]} color={["#8a1220", "#a11222", "#c41a30", "#d61f38", "#e5233a", "#f0443a", "#ff7a6a"][i]} line={2} />
        <Sign p={[-4.5 + i * 1.5, 1.35, 0.45]} s={[1.35, 0.62]} text={`${i + 1}`} bg="#2a0f14" fg="#ff9a8a" size={72} frame="#e5233a" />
      </group>
    ))}
    <group position={[0.4, 7.6 + Math.sin(t * 2) * 0.1, 0.8]} rotation={[0, 0, -0.42]}>
      <Box p={[0, 0, 0]} s={[9.6, 0.5, 0.5]} color="#ffd36a" line={2} />
      <Cyl p={[5.45, 0, 0]} rt={0.02} rb={0.9} h={1.5} color="#ffd36a" line={2} rot={[0, 0, -Math.PI / 2]} />
    </group>
    <Sign p={[-3.6, 9.35, 0.6]} s={[4.4, 0.95]} text="$859.81 · DEC 17" bg="#101828" fg="#f5f7fa" size={62} frame="#c9a227" />
    <Sign p={[3.7, 5.6, 0.9]} s={[4.4, 0.95]} text="$712.35 · DEC 29" bg="#2a0f14" fg="#ff9a8a" size={62} frame="#e5233a" />
    <Sign p={[0, 2.0, 1.9]} s={[6.2, 0.95]} text="7 STRAIGHT FALLS" bg="#2a0f14" fg="#ffd36a" size={72} frame="#e5233a" />
  </group>
);
/* Hero: DRAM price-growth gauge slowing, still rising */
const Gauge: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.8], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#0a1a14" line={2} />
    <group position={[-3.0, 0, 0]}>
      {[3.2, 4.6, 6.2].map((h, i) => <Box key={i} p={[-1.4 + i * 1.4, 0.6 + h / 2, -0.4]} s={[1.2, h, 1.5]} color={["#1a7a45", "#22a85c", "#2fd46a"][i]} line={2} />)}
      <group position={[0, 8.0 + Math.sin(t * 2) * 0.1, 0.5]} rotation={[0, 0, 0.5]}>
        <Box p={[0, 0, 0]} s={[4.2, 0.45, 0.45]} color="#2fd46a" line={2} />
        <Cyl p={[2.45, 0, 0]} rt={0.02} rb={0.75} h={1.25} color="#2fd46a" line={2} rot={[0, 0, -Math.PI / 2]} />
      </group>
      <Sign p={[0, 9.5, 0.5]} s={[4.5, 0.95]} text="Q4: +10-15%" bg="#06351a" fg="#8affc1" size={74} frame="#2fd46a" />
    </group>
    <group position={[3.0, 0, 0]}>
      {[2.6, 3.2, 3.9].map((h, i) => <Box key={i} p={[-1.4 + i * 1.4, 0.6 + h / 2, -0.4]} s={[1.2, h, 1.5]} color={["#8a6a12", "#c9a227", "#ffd36a"][i]} line={2} />)}
      <group position={[0, 5.9 + Math.sin(t * 2 + 1) * 0.1, 0.5]} rotation={[0, 0, 0.22]}>
        <Box p={[0, 0, 0]} s={[4.2, 0.45, 0.45]} color="#ffd36a" line={2} />
        <Cyl p={[2.45, 0, 0]} rt={0.02} rb={0.75} h={1.25} color="#ffd36a" line={2} rot={[0, 0, -Math.PI / 2]} />
      </group>
      <Sign p={[0, 7.6, 0.5]} s={[4.5, 0.95]} text="Q1: +3-8%" bg="#241a03" fg="#ffd36a" size={80} frame="#c9a227" />
    </group>
    <Sign p={[0, 2.1, 1.9]} s={[7.4, 0.95]} text="STILL RISING, SLOWER" bg="#101828" fg="#f5f7fa" size={66} frame="#38b6d9" />
    <Sign p={[0, 10.35, 0.2]} s={[5.6, 0.9]} text="TRENDFORCE" bg="#0a3a52" fg="#8ae8ff" size={76} frame="#38b6d9" />
  </group>
);
/* Hero: Pentagon block + CXMT list scroll struck through, intraday tag */
const Pentagon: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.8], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#141c2e" line={2} />
    <group position={[-2.9, 0.6, -0.8]}>
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2 + Math.PI / 2;
        return <Box key={i} p={[Math.cos(a) * 2.15, 2.5, Math.sin(a) * 2.15]} s={[2.9, 5.0, 0.85]} color={i % 2 ? "#3a4a6b" : "#4a5d84"} line={2} rot={[0, -a + Math.PI / 2, 0]} />;
      })}
      <Cyl p={[0, 5.35, 0]} rt={2.9} rb={2.9} h={0.7} color="#c9a227" line={2} />
      <Sign p={[0, 2.6, 3.15]} s={[3.6, 0.9]} text="PENTAGON" bg="#101828" fg="#ffd36a" size={70} frame="#c9a227" />
    </group>
    <group position={[3.1, 5.1 + Math.sin(t * 1.6) * 0.1, 0.6]} rotation={[0, -0.12, 0.03]}>
      <Box p={[0, 0, 0]} s={[4.6, 5.6, 0.3]} color="#f2ecdd" line={3} />
      <Sign p={[0, 1.85, 0.22]} s={[4.0, 0.95]} text="CXMT" bg="#f2ecdd" fg="#a11222" size={92} frame="#a11222" />
      <Sign p={[0, 0.55, 0.22]} s={[4.0, 0.85]} text="ON THE LIST" bg="#f2ecdd" fg="#3a3a3a" size={64} frame="#8a8a8a" />
      <Sign p={[0, -0.95, 0.22]} s={[4.0, 0.9]} text="REMOVED" bg="#241a03" fg="#ffd36a" size={76} frame="#c9a227" />
      <group rotation={[0, 0, 0.5]}><Box p={[0, 0.55, 0.4]} s={[5.4, 0.42, 0.16]} color="#e5233a" line={1} /></group>
    </group>
    <Sign p={[-2.9, 8.15, 0.4]} s={[5.2, 0.95]} text="DEC 30: ABOUT -2%" bg="#2a0f14" fg="#ff9a8a" size={66} frame="#e5233a" />
    <Sign p={[0.4, 1.55, 1.9]} s={[6.6, 0.9]} text="INTRADAY, NOT A CLOSE" bg="#101828" fg="#f5f7fa" size={60} frame="#38b6d9" />
  </group>
);

const K1: Key[] = [{ t: 0, pos: [0, 4.6, 16.6], look: [0, 4.8, -6], fov: 60 }, { t: 3.24, pos: [-1.2, 4.3, 13.8], look: [0, 4.8, -6], fov: 57 }];
const S1 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [1.89, 0.09]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#0a1428" />
  <Chip t={t} p={[1.0, 0, -6.6]} s={1.0} />
  <Bull p={[-4.4, 0, -3.6]} t={t} pose="down" s={0.85} headTilt={0.1} />
  <Glow p={[0, 5, -6.8]} r={5} color="#e5233a" o={0.28} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#160a12" frame="#e5233a" lines={[{ t: "$167 BILLION GONE", s: 124, c: "#ff9a8a" }, { t: "MICRON · 7 SESSIONS", s: 92, c: "#f5f7fa" }]} />
</>);
const K2: Key[] = [{ t: 3.24, pos: [1.4, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 14.05, pos: [0, 4.2, 14.2], look: [0, 4.8, -6], fov: 56 }];
const S2 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K2} impacts={[[3.35, 0.09], [6.61, 0.1], [9.29, 0.08]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#160a12" />
  <FallBars t={t} p={[0.7, 0, -6.8]} s={1.0} />
  <Bull p={[4.5, 0, -3.8]} t={t} pose="down" s={0.82} headTilt={0.12} />
  <Glow p={[0, 5, -6.8]} r={5} color="#e5233a" o={0.22} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#160a12" frame="#e5233a" lines={[{ t: "-17.2% IN 7 FALLS", s: 118, c: "#ff9a8a" }, { t: "$712.35 CLOSE · DEC 29", s: 76, c: "#f5f7fa" }]} />
</>);
const K3: Key[] = [{ t: 14.05, pos: [-1.4, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 22.66, pos: [0.6, 4.2, 14.2], look: [0, 4.8, -6], fov: 56 }];
const S3 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K3} impacts={[[14.15, 0.1], [16.89, 0.08], [20.76, 0.08]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#0a1a14" />
  <Gauge t={t} p={[0.6, 0, -6.8]} s={1.0} />
  <Bull p={[-4.5, 0, -3.8]} t={t} pose="point" s={0.82} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0a1a14" frame="#ffd36a" lines={[{ t: "DRAM: +3-8% NEXT", s: 116, c: "#ffd36a" }, { t: "DOWN FROM +10-15%", s: 82, c: "#f5f7fa" }]} />
</>);
const K4: Key[] = [{ t: 22.66, pos: [1.2, 4.6, 17.4], look: [0, 4.8, -6], fov: 60 }, { t: 30.14, pos: [0, 4.2, 14], look: [0, 4.8, -6], fov: 56 }];
const S4 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[22.75, 0.09], [23.86, 0.1], [26.01, 0.1]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#141c2e" />
  <Pentagon t={t} p={[0.7, 0, -6.8]} s={1.0} />
  <Bull p={[4.5, 0, -3.8]} t={t} pose="point" s={0.82} />
  <Glow p={[0, 5, -6.8]} r={5} color="#c9a227" o={0.2} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#141c2e" frame="#c9a227" lines={[{ t: "CXMT OFF THE LIST", s: 112, c: "#ffd36a" }, { t: "MICRON SLIDE EXTENDS", s: 80, c: "#f5f7fa" }]} />
</>);
const K5: Key[] = [{ t: 30.14, pos: [0, 4.6, 17.8], look: [0, 4.8, -6], fov: 60 }, { t: 34.05, pos: [0, 4.2, 14.6], look: [0, 4.8, -6], fov: 56 }];
const S5 = ({ t }: Ctx) => {
  const nK = seg(t, 31.55, 32.05, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[30.25, 0.09], [31.78, 0.1]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#0a1428" />
    <Chip t={t} p={[3.4, 0, -7.6]} s={0.78} />
    <Bull p={[-4.4, 0, -3.6]} t={t} pose="shrug" s={0.72} />
    <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0a1428" frame="#38b6d9" lines={[{ t: "TOP OR DIP?", s: 124, c: "#8ae8ff" }, { t: "7 FALLS · $167B GONE", s: 80, c: "#f5f7fa" }]} />
    {nK > 0.02 ? <group position={[1.4, 7.6, -9.4]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={11.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 116, c: "#ff9a8a" }, { t: "ADVICE", s: 116, c: "#ff9a8a" }]} /></group> : null}
  </>);
};
const CUTS = [0, 3.24, 14.05, 22.66, 30.14, 34.05];
export const MwV150: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#12060c">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#12060c" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#08140e" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#0c1220" trans="whip">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#081020" trans="zoom">{(c) => <S5 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,120,120,.05)" />
    <Captions />
  </AbsoluteFill>);
};
