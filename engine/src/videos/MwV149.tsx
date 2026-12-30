// MW #149 — Crypto Fear & Greed 10/100 on 30 Dec 2026 (from 12), 48th straight day extreme fear;
// CoinGlass $229.45M liquidated/24h, 118,007 traders, longs $147.4M, largest $4.25M Binance BTCUSDT;
// BTC about $48,700 late 30 Dec UTC. Sentiment not forecast. 720x1280 30fps, 997f, 33.22s.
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
/* Wall Street set */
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

/* Hero: giant Fear & Greed gauge, needle pinned at 10, BTC coin */
const Gauge: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.6], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#1a0a14" line={2} />
    <group position={[0, 4.9 + Math.sin(t * 1.7) * 0.1, 0]}>
      <Cyl p={[0, 0, -0.3]} rt={3.6} rb={3.6} h={0.5} color="#f2ecdd" line={3} rot={[Math.PI / 2, 0, 0]} />
      <Cyl p={[0, 0, 0]} rt={3.25} rb={3.25} h={0.35} color="#2a0f14" line={2} rot={[Math.PI / 2, 0, 0]} />
      {Array.from({ length: 11 }).map((_, i) => {
        const a = Math.PI * (1 - i / 10);
        return <Box key={i} p={[Math.cos(a) * 2.75, Math.sin(a) * 2.75, 0.25]} s={[0.34, 0.85, 0.18]} color={i <= 2 ? "#e5233a" : i <= 5 ? "#ff9a3d" : i <= 7 ? "#ffd36a" : "#2fd46a"} line={1} rot={[0, 0, a - Math.PI / 2]} />;
      })}
      <group rotation={[0, 0, 2.62 + Math.sin(t * 3.1) * 0.045]}>
        <Box p={[0, 1.35, 0.45]} s={[0.3, 2.9, 0.18]} color="#ffffff" line={1} />
      </group>
      <Ball p={[0, 0, 0.55]} r={0.52} color="#e5233a" ink={0.04} />
      <Sign p={[0.55, -1.75, 0.7]} s={[4.2, 1.15]} text="10 / 100" bg="#e5233a" fg="#ffffff" size={96} frame="#ffffff" />
      <Sign p={[-2.15, 1.5, 0.65]} s={[2.2, 0.75]} text="FEAR" bg="#2a0f14" fg="#ff9a8a" size={72} frame="#e5233a" />
      <Sign p={[2.15, 1.5, 0.65]} s={[2.4, 0.75]} text="GREED" bg="#06351a" fg="#8affc1" size={72} frame="#2fd46a" />
    </group>
    <group position={[-4.3, 1.75 + Math.sin(t * 2.3) * 0.14, 1.5]} rotation={[0, Math.sin(t * 1.4) * 0.35, 0]}>
      <Cyl p={[0, 0, 0]} rt={1.25} rb={1.25} h={0.34} color="#f7931a" line={3} rot={[Math.PI / 2, 0, 0]} />
      <CanvasPlane p={[0, 0, 0.22]} s={[1.7, 1.7]} px={[200, 200]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#fff3e0"; c.font = "900 132px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("B", W / 2, H / 2 + 6); }} />
    </group>
    <Sign p={[3.9, 1.35, 1.6]} s={[3.9, 0.95]} text="48 DAYS" bg="#2a0f14" fg="#ff9a8a" size={84} frame="#e5233a" />
  </group>
);
/* Hero: liquidation cascade — red bars crashing, trader tokens falling */
const Cascade: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.8], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#160a10" line={2} />
    {[7.6, 6.4, 5.1, 3.9, 2.8, 1.9].map((h, i) => (
      <group key={i}>
        <Box p={[-4.4 + i * 1.78, 0.6 + h / 2, -0.5]} s={[1.45, h, 1.5]} color={["#8a1220", "#c41a30", "#e5233a", "#ff5a4a", "#ff7a6a", "#ffb0a0"][i]} line={2} />
        <Box p={[-4.4 + i * 1.78, 0.6 + h + 0.14, -0.5]} s={[1.5, 0.22, 1.55]} color="#ffffff" line={1} />
      </group>
    ))}
    <group position={[0.4, 8.15 + Math.sin(t * 2) * 0.1, 0.4]} rotation={[0, 0, -0.5]}>
      <Box p={[0, 0, 0]} s={[7.6, 0.55, 0.55]} color="#e5233a" line={2} />
      <Cyl p={[4.35, 0, 0]} rt={0.02} rb={0.95} h={1.6} color="#e5233a" line={2} rot={[0, 0, -Math.PI / 2]} />
    </group>
    {Array.from({ length: 9 }).map((_, i) => (
      <Ball key={i} p={[-4.6 + i * 1.12, 9.6 - ((t * 1.5 + i * 0.63) % 1) * 7.6, 1.7]} r={0.3} color={i % 3 ? "#ffd36a" : "#ffffff"} ink={0.02} />
    ))}
    <Sign p={[-2.6, 1.6, 1.9]} s={[5.2, 1.0]} text="LONGS $147M" bg="#2a0f14" fg="#ff9a8a" size={80} frame="#e5233a" />
    <Sign p={[3.4, 1.6, 1.9]} s={[4.4, 1.0]} text="118,007 TRADERS" bg="#101828" fg="#f5f7fa" size={62} frame="#c9a227" />
  </group>
);
/* Hero: giant cracked BTC coin under the $50K line */
const Coin: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.8], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#141007" line={2} />
    <group position={[0.2, 5.1 + Math.sin(t * 1.6) * 0.1, 0]} rotation={[0, Math.sin(t * 0.9) * 0.22, -0.06]}>
      <Cyl p={[0, 0, 0]} rt={3.3} rb={3.3} h={0.55} color="#f7931a" line={3} rot={[Math.PI / 2, 0, 0]} />
      <Cyl p={[0, 0, 0.16]} rt={2.85} rb={2.85} h={0.3} color="#ffb84d" line={1} rot={[Math.PI / 2, 0, 0]} />
      <CanvasPlane p={[0, 0, 0.38]} s={[3.6, 3.6]} px={[320, 320]} draw={(c, W, H) => {
        c.clearRect(0, 0, W, H); c.fillStyle = "#7a3c00"; c.font = "900 250px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("B", W / 2, H / 2 + 10);
        c.strokeStyle = "#3a1c00"; c.lineWidth = 13; c.lineJoin = "round"; c.beginPath();
        c.moveTo(70, 20); c.lineTo(140, 110); c.lineTo(105, 175); c.lineTo(190, 255); c.lineTo(165, 305); c.stroke();
      }} />
    </group>
    <group position={[0, 8.85, 0.6]}>
      <Box p={[0, 0, 0]} s={[10.6, 0.3, 0.3]} color="#ffffff" line={1} />
      <Sign p={[-3.7, 0.8, 0]} s={[4.2, 0.9]} text="$50,000 LINE" bg="#101828" fg="#f5f7fa" size={70} frame="#ffffff" />
    </group>
    <Sign p={[-3.2, 1.55, 1.9]} s={[4.8, 1.0]} text="BTC $48,700" bg="#241a03" fg="#ffd36a" size={84} frame="#f7931a" />
    <Sign p={[2.35, 1.55, 1.9]} s={[4.4, 1.0]} text="$4.25M WIPEOUT" bg="#2a0f14" fg="#ff9a8a" size={70} frame="#e5233a" />
  </group>
);

const K1: Key[] = [{ t: 0, pos: [0, 4.6, 16.6], look: [0, 4.8, -6], fov: 60 }, { t: 2.87, pos: [-1.2, 4.3, 13.8], look: [0, 4.8, -6], fov: 57 }];
const S1 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [2.1, 0.09]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#1a0a14" />
  <Gauge t={t} p={[1.0, 0, -6.6]} s={1.0} />
  <Bull p={[-4.4, 0, -3.6]} t={t} pose="point" s={0.85} />
  <Glow p={[0, 5, -6.8]} r={5} color="#e5233a" o={0.3} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "10 OUT OF 100", s: 132, c: "#ff9a8a" }, { t: "CRYPTO FEAR: EXTREME", s: 92, c: "#f5f7fa" }]} />
</>);
const K2: Key[] = [{ t: 2.87, pos: [1.4, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 8.79, pos: [0, 4.2, 14.2], look: [0, 4.8, -6], fov: 56 }];
const S2 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K2} impacts={[[3.0, 0.09], [5.06, 0.1], [6.6, 0.08]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#160a10" />
  <Gauge t={t} p={[0.7, 0, -6.8]} s={1.0} />
  <Bull p={[4.5, 0, -3.8]} t={t} pose="point" s={0.82} />
  <Glow p={[0, 5, -6.8]} r={5} color="#e5233a" o={0.26} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#160a10" frame="#e5233a" lines={[{ t: "12 -> 10 · DEC 30", s: 118, c: "#ff9a8a" }, { t: "48TH DAY IN EXTREME FEAR", s: 72, c: "#f5f7fa" }]} />
</>);
const K3: Key[] = [{ t: 8.79, pos: [-1.4, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 17.93, pos: [0.6, 4.2, 14.2], look: [0, 4.8, -6], fov: 56 }];
const S3 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K3} impacts={[[8.9, 0.1], [11.35, 0.1], [15.4, 0.08]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#160a10" />
  <Cascade t={t} p={[0.6, 0, -6.8]} s={1.0} />
  <Bull p={[-3.9, 0, -3.8]} t={t} pose="down" s={0.82} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "$229M LIQUIDATED", s: 118, c: "#ff9a8a" }, { t: "24H · COINGLASS", s: 80, c: "#f5f7fa" }]} />
</>);
const K4: Key[] = [{ t: 17.93, pos: [1.2, 4.6, 17.4], look: [0, 4.8, -6], fov: 60 }, { t: 27.64, pos: [0, 4.2, 14], look: [0, 4.8, -6], fov: 56 }];
const S4 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[18.05, 0.09], [20.94, 0.1], [24.32, 0.08]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#141007" />
  <Coin t={t} p={[0.7, 0, -6.8]} s={1.0} />
  <Bull p={[4.5, 0, -3.8]} t={t} pose="point" s={0.82} />
  <Glow p={[0, 5, -6.8]} r={5} color="#f7931a" o={0.24} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#141007" frame="#f7931a" lines={[{ t: "BTC $48,700 · DEC 30 UTC", s: 96, c: "#ffd36a" }, { t: "STILL UNDER $50,000", s: 80, c: "#f5f7fa" }]} />
</>);
const K5: Key[] = [{ t: 27.64, pos: [0, 4.6, 17.8], look: [0, 4.8, -6], fov: 60 }, { t: 33.22, pos: [0, 4.2, 14.6], look: [0, 4.8, -6], fov: 56 }];
const S5 = ({ t }: Ctx) => {
  const nK = seg(t, 30.3, 30.8, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[27.8, 0.09], [29.11, 0.09], [30.45, 0.1]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#1a0a14" />
    <Gauge t={t} p={[4.1, -0.4, -7.8]} s={0.66} />
    <Bull p={[-4.4, 0, -3.6]} t={t} pose="shrug" s={0.72} />
    <Board p={[0, 12.55, -10.2]} w={13.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "PANIC, OR THE BOTTOM?", s: 104, c: "#ff9a8a" }, { t: "SENTIMENT, NOT A FORECAST", s: 68, c: "#f5f7fa" }]} />
    {nK > 0.02 ? <group position={[1.4, 7.6, -9.4]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={11.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 116, c: "#ff9a8a" }, { t: "ADVICE", s: 116, c: "#ff9a8a" }]} /></group> : null}
  </>);
};
const CUTS = [0, 2.87, 8.79, 17.93, 27.64, 33.22];
export const MwV149: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#160a10">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#120810" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#160a10" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#141007" trans="whip">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#160a10" trans="zoom">{(c) => <S5 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,120,120,.06)" />
    <Captions />
  </AbsoluteFill>);
};
