// MW #144 — Bitcoin first back-to-back losing years: -6.3% 2025, about -44% 2026 as of 28 Dec 2026
// near $48,600 (Finnhub YTD -44.52% 28 Dec 17:04 UTC; CoinCodex/SmashBlockchain 28 Dec), needs ~80%
// rally by 31 Dec to $87,500. On track, not final until 31 Dec. 720x1280 30fps, 828 frames, 27.61s.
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

/* Hero: giant cracked Bitcoin coin between two red year pillars */
const Coin: React.FC<{ t: number; p?: V3; s?: number; crack?: boolean }> = ({ t, p = [0, 0, -6.6], s = 1, crack = true }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#1a0f08" line={2} />
    {[-4.3, 4.3].map((x, i) => (
      <group key={i} position={[x, 0, -0.4]}>
        <Box p={[0, 3.1, 0]} s={[2.0, 5.0, 2.0]} color={i ? "#a11222" : "#e5233a"} line={2} />
        {[1.6, 3.1, 4.6].map((y, j) => <Box key={j} p={[j % 2 ? 0.45 : -0.45, y, 1.05]} s={[0.55, 0.8, 0.12]} color="#2a0f14" line={0} />)}
        <Sign p={[0, 6.15, 0.4]} s={[2.5, 0.85]} text={i ? "2026" : "2025"} bg="#2a0f14" fg="#ff9a8a" size={80} frame="#e5233a" />
      </group>
    ))}
    <group position={[0, 4.6 + Math.sin(t * 1.8) * 0.16, 0.4]} rotation={[0, Math.sin(t * 0.9) * 0.22, crack ? -0.07 : 0]}>
      <Cyl p={[0, 0, 0]} rt={2.55} rb={2.55} h={0.55} color="#f7931a" line={3} rot={[Math.PI / 2, 0, 0]} />
      <Cyl p={[0, 0, 0.3]} rt={2.15} rb={2.15} h={0.14} color="#ffb04a" line={2} rot={[Math.PI / 2, 0, 0]} />
      <CanvasPlane p={[0, 0, 0.46]} s={[3.4, 3.4]} px={[320, 320]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#7a3c08"; c.font = "900 250px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("B", W / 2, H / 2 + 12); c.strokeStyle = "#7a3c08"; c.lineWidth = 16; c.beginPath(); c.moveTo(W/2-42, 18); c.lineTo(W/2-42, H-18); c.moveTo(W/2+30, 18); c.lineTo(W/2+30, H-18); c.stroke(); }} />
      {crack ? <CanvasPlane p={[0.55, 0.3, 0.52]} s={[3.6, 3.6]} px={[320, 320]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.strokeStyle = "#1a0f08"; c.lineWidth = 13; c.lineJoin = "round"; c.beginPath(); c.moveTo(150, 6); c.lineTo(185, 80); c.lineTo(140, 140); c.lineTo(200, 215); c.lineTo(165, 314); c.stroke(); }} /> : null}
    </group>
    {[0, 1, 2].map((i) => <Cyl key={i} p={[-2.2 + i * 2.2, 0.82, 1.9]} rt={0.72} rb={0.72} h={0.42} color="#8a5a32" line={2} rot={[0.4, 0, i * 0.7]} />)}
  </group>
);
/* Hero: falling red bars 2025 shallow, 2026 cliff */
const FallBars: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.6], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11, 0.6, 3.8]} color="#140a10" line={2} />
    {[6.9, 6.45, 5.2, 3.4, 1.9].map((h, i) => (
      <group key={i}>
        <Box p={[-4.4 + i * 2.2, 0.6 + h / 2, 0]} s={[1.9, h, 1.9]} color={["#ffd36a", "#f7931a", "#e5622a", "#e5233a", "#a11222"][i]} line={2} />
        {[0.3, 0.65].map((k, j) => <Box key={j} p={[-4.4 + i * 2.2 + (j ? 0.45 : -0.45), 0.6 + h * k, 1.0]} s={[0.5, 0.7, 0.12]} color="#1a0f08" line={0} />)}
      </group>
    ))}
    <group position={[0, 7.9 + Math.sin(t * 2) * 0.1, 0.6]} rotation={[0, 0, -0.42]}>
      <Box p={[0, 0, 0]} s={[9.6, 0.5, 0.5]} color="#e5233a" line={2} />
      <Cyl p={[5.15, 0, 0]} rt={0.02} rb={0.85} h={1.5} color="#e5233a" line={2} rot={[0, 0, -Math.PI / 2]} />
    </group>
    <Sign p={[-3.3, 8.75, 0.6]} s={[4.4, 0.95]} text="-6.3% · 2025" bg="#241a03" fg="#ffd36a" size={72} frame="#c9a227" />
    <Sign p={[3.4, 4.35, 0.8]} s={[4.6, 0.95]} text="-44% · 2026" bg="#2a0f14" fg="#ff9a8a" size={76} frame="#e5233a" />
  </group>
);
/* Hero: three earlier red years bouncing green */
const Bounce: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.6], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#0a1a14" line={2} />
    {["2014", "2018", "2022"].map((yr, i) => {
      const jump = Math.abs(Math.sin(t * 2.2 + i * 1.1)) * 0.55;
      return (
        <group key={yr} position={[-3.8 + i * 3.8, 0, 0]}>
          <Box p={[-0.85, 1.85, -0.4]} s={[1.45, 2.5, 1.6]} color="#e5233a" line={2} />
          <Box p={[0.85, 0.6 + (3.6 + jump) / 2, -0.4]} s={[1.45, 3.6 + jump, 1.6]} color="#2fd46a" line={2} />
          <Cyl p={[0.85, 4.75 + jump, -0.2]} rt={0.02} rb={0.62} h={1.1} color="#8affc1" line={2} />
          <Sign p={[0, 6.05, 0.3]} s={[2.6, 0.85]} text={yr} bg="#101828" fg="#f5f7fa" size={82} frame="#38b6d9" />
          <Cyl p={[0, 0.95, 1.5]} rt={0.62} rb={0.62} h={0.34} color="#f7931a" line={2} rot={[Math.PI / 2, 0, t * 2 + i]} />
        </group>
      );
    })}
  </group>
);
/* Hero: near-vertical rally ramp to the $87,500 ledge */
const Ramp: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.8], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#101828" line={2} />
    <group position={[-0.4, 3.4, -0.5]} rotation={[0, 0, 0.72]}>
      <Box p={[0, 0, 0]} s={[10.5, 0.55, 2.6]} color="#1652f0" line={2} />
      {[-4, -2, 0, 2, 4].map((x, i) => <Box key={i} p={[x, 0.36, 0]} s={[0.5, 0.22, 2.7]} color="#8ae8ff" line={0} />)}
    </group>
    <Box p={[4.55, 6.9, -0.5]} s={[2.6, 1.0, 2.8]} color="#c9a227" line={2} />
    <Sign p={[4.55, 8.25, 0.2]} s={[4.3, 0.95]} text="$87,500" bg="#241a03" fg="#ffd36a" size={82} frame="#c9a227" />
    <group position={[-4.2 + (Math.sin(t * 1.4) * 0.5 + 0.5) * 1.6, 1.35 + (Math.sin(t * 1.4) * 0.5 + 0.5) * 1.35, 1.2]}>
      <Cyl p={[0, 0, 0]} rt={1.05} rb={1.05} h={0.4} color="#f7931a" line={3} rot={[Math.PI / 2, 0, t * 2.4]} />
      <CanvasPlane p={[0, 0, 0.28]} s={[1.5, 1.5]} px={[160, 160]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#7a3c08"; c.font = "900 118px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("B", W / 2, H / 2 + 6); }} />
    </group>
    <Sign p={[-3.5, 6.4, 0.4]} s={[4.2, 1.05]} text="+80% NEEDED" bg="#2a0f14" fg="#ff9a8a" size={72} frame="#e5233a" />
  </group>
);

const K1: Key[] = [{ t: 0, pos: [0, 4.6, 16.6], look: [0, 4.8, -6], fov: 60 }, { t: 3.19, pos: [-1.2, 4.3, 13.8], look: [0, 4.8, -6], fov: 57 }];
const S1 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [2.2, 0.09]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#241003" />
  <Coin t={t} p={[1.0, 0, -6.6]} s={1.02} />
  <Bull p={[-4.4, 0, -3.6]} t={t} pose="point" s={0.85} />
  <Glow p={[0, 5, -6.8]} r={5} color="#f7931a" o={0.3} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#241003" frame="#f7931a" lines={[{ t: "BITCOIN: NEVER", s: 124, c: "#ffb04a" }, { t: "TWO LOSING YEARS", s: 92, c: "#f5f7fa" }]} />
</>);
const K2: Key[] = [{ t: 3.19, pos: [1.4, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 11.57, pos: [0, 4.2, 14.2], look: [0, 4.8, -6], fov: 56 }];
const S2 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K2} impacts={[[3.3, 0.09], [6.3, 0.1], [9.7, 0.08]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#1a0a10" />
  <FallBars t={t} p={[0.7, 0, -6.8]} s={1.0} />
  <Bull p={[4.5, 0, -3.8]} t={t} pose="down" s={0.82} headTilt={0.12} />
  <Glow p={[0, 5, -6.8]} r={5} color="#e5233a" o={0.26} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#1a0a10" frame="#e5233a" lines={[{ t: "DOWN 44% IN 2026", s: 112, c: "#ff9a8a" }, { t: "NEAR $48,600 · DEC 28", s: 72, c: "#f5f7fa" }]} />
</>);
const K3: Key[] = [{ t: 11.57, pos: [-1.4, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 16.85, pos: [0.6, 4.2, 14.2], look: [0, 4.8, -6], fov: 56 }];
const S3 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K3} impacts={[[11.7, 0.09], [13.3, 0.08], [16.3, 0.1]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#0a2233" />
  <Bounce t={t} p={[0.6, 0, -6.8]} s={1.0} />
  <Bull p={[-4.5, 0, -3.8]} t={t} pose="point" s={0.82} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0a2233" frame="#2fd46a" lines={[{ t: "EVERY RED YEAR", s: 116, c: "#8affc1" }, { t: "BOUNCED BACK GREEN", s: 80, c: "#f5f7fa" }]} />
</>);
const K4: Key[] = [{ t: 16.85, pos: [1.2, 4.6, 17.4], look: [0, 4.8, -6], fov: 60 }, { t: 23.21, pos: [0, 4.2, 14], look: [0, 4.8, -6], fov: 56 }];
const S4 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[17.0, 0.09], [18.5, 0.1], [21.7, 0.08]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#0d1430" />
  <Ramp t={t} p={[0.7, 0, -6.8]} s={1.0} />
  <Bull p={[4.5, 0, -3.8]} t={t} pose="shrug" s={0.82} />
  <Glow p={[0, 5, -6.8]} r={5} color="#1652f0" o={0.26} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0d1430" frame="#38b6d9" lines={[{ t: "+80% BY DEC 31", s: 124, c: "#8ae8ff" }, { t: "JUST TO BREAK EVEN", s: 84, c: "#f5f7fa" }]} />
</>);
const K5: Key[] = [{ t: 23.21, pos: [0, 4.6, 17.8], look: [0, 4.8, -6], fov: 60 }, { t: 27.61, pos: [0, 4.2, 14.6], look: [0, 4.8, -6], fov: 56 }];
const S5 = ({ t }: Ctx) => {
  const nK = seg(t, 24.7, 25.2, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[23.35, 0.09], [24.85, 0.1]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#241003" />
    <Coin t={t} p={[3.4, 0, -7.6]} s={0.78} />
    <Bull p={[-4.4, 0, -3.6]} t={t} pose="shrug" s={0.72} />
    <Board p={[0, 12.55, -10.2]} w={13.6} bg="#241003" frame="#f7931a" lines={[{ t: "FIRST TIME EVER?", s: 116, c: "#ffb04a" }, { t: "BACK-TO-BACK LOSSES", s: 80, c: "#f5f7fa" }]} />
    {nK > 0.02 ? <group position={[1.4, 7.6, -9.4]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={11.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 116, c: "#ff9a8a" }, { t: "ADVICE", s: 116, c: "#ff9a8a" }]} /></group> : null}
  </>);
};
const CUTS = [0, 3.19, 11.57, 16.85, 23.21, 27.61];
export const MwV144: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#160c04">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#140810" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#08121c" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#08102a" trans="whip">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#160c04" trans="zoom">{(c) => <S5 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,200,110,.06)" />
    <Captions />
  </AbsoluteFill>);
};
