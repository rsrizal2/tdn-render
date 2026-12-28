// MW #141 — Coinbase Christmas Day deposit-bug theft, estimated $86M not confirmed by Coinbase;
// corporate cash, customer funds stated unaffected; COIN premarket 28 Dec $97.61 -4.04%.
// 720x1280 30fps native, 1002 frames, 33.40s. Bull host, final NOT FINANCIAL ADVICE board uncovered.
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

/* Hero: giant cracked vault door, coins spilling out */
const Vault: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.6], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#0a1626" line={2} />
    <Box p={[0, 4.1, -0.6]} s={[7.6, 7.6, 1.4]} color="#1652f0" line={3} />
    <Cyl p={[0, 4.1, 0.3]} rt={3.0} rb={3.0} h={0.7} color="#38b6d9" line={3} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 4.1, 0.75]} rt={2.35} rb={2.35} h={0.5} color="#0a2233" line={2} rot={[Math.PI / 2, 0, 0]} />
    <group position={[0, 4.1, 1.1]} rotation={[0, 0, t * 0.7]}>
      {[0, 1, 2, 3].map((i) => <Box key={i} p={[0, 0, 0]} s={[0.42, 3.4, 0.3]} color="#ffd36a" line={1} rot={[0, 0, i * Math.PI / 4]} />)}
      <Ball p={[0, 0, 0.2]} r={0.55} color="#e5233a" ink={0.04} />
    </group>
    <CanvasPlane p={[0, 4.1, 1.45]} s={[1.1, 1.1]} px={[160, 160]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#f5f7fa"; c.font = "900 118px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("C", W / 2, H / 2 + 6); }} />
    {[-4.9, -3.4, 3.4, 4.9].map((x, i) => (
      <group key={i} position={[x, Math.abs(Math.sin(t * 2.4 + i * 1.3)) * 0.35, 1.7]}>
        <Cyl p={[0, 0.7, 0]} rt={0.72} rb={0.72} h={0.26} color={i % 2 ? "#ffd36a" : "#8ae8ff"} line={2} rot={[Math.PI / 2, 0, t * 2 + i]} />
        <CanvasPlane p={[0, 0.7, 0.2]} s={[0.85, 0.85]} px={[128, 128]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#0a2233"; c.font = "900 92px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("$", W / 2, H / 2 + 4); }} />
      </group>
    ))}
    {[-5.6, 5.6].map((x, i) => <group key={i}><Cyl p={[x, 1.4, 0.8]} rt={0.28} rb={0.55} h={2.8} color="#1d7a3a" line={2} /><Ball p={[x, 3.1, 0.8]} r={0.42} color="#ffd36a" ink={0.03} /></group>)}
  </group>
);
/* Hero: 43 wallet boxes grid with coin stacks */
const Wallets: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.6], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#0a1626" line={2} />
    {[0, 1, 2].map((row) => [-4.4, -2.2, 0, 2.2, 4.4].map((x, i) => (
      <group key={`${row}-${i}`} position={[x, 1.1 + row * 2.0 + Math.sin(t * 2 + i + row) * 0.08, row % 2 ? -0.4 : 0.4]}>
        <Box p={[0, 0, 0]} s={[1.85, 1.45, 0.7]} color={["#1652f0", "#38b6d9", "#23232e", "#1652f0", "#c9a227"][(i + row) % 5]} line={2} />
        <Box p={[0, 0.45, 0.4]} s={[1.5, 0.3, 0.12]} color="#f5f7fa" line={0} />
        <Ball p={[0.55, -0.25, 0.42]} r={0.16} color="#ffd36a" ink={0.02} />
      </group>
    )))}
    <Sign p={[0, 7.6, 0.6]} s={[6.4, 1.15]} text="43 WALLETS" bg="#0a2233" fg="#8ae8ff" size={88} frame="#38b6d9" />
  </group>
);
/* Hero: balance scale, $86M estimate vs $61.7M Q3 income */
const Scale: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.6], s = 1 }) => {
  const tilt = -0.14 + Math.sin(t * 1.1) * 0.05;
  return (
    <group position={p} scale={[s, s, s]}>
      <Box p={[0, 0.35, 0]} s={[8.6, 0.7, 3.4]} color="#12294d" line={2} />
      <Cyl p={[0, 3.6, 0]} rt={0.34} rb={0.55} h={6.2} color="#c9a227" line={2} />
      <Ball p={[0, 6.95, 0]} r={0.55} color="#ffd36a" ink={0.04} />
      <group position={[0, 6.7, 0]} rotation={[0, 0, tilt]}>
        <Box p={[0, 0, 0]} s={[9.6, 0.34, 0.5]} color="#e9e4d8" line={2} />
        {[-4.5, 4.5].map((x, i) => (
          <group key={i} position={[x, 0, 0]}>
            <Cyl p={[-0.8, -1.15, 0]} rt={0.07} rb={0.07} h={2.4} color="#e9e4d8" line={1} rot={[0, 0, 0.34]} />
            <Cyl p={[0.8, -1.15, 0]} rt={0.07} rb={0.07} h={2.4} color="#e9e4d8" line={1} rot={[0, 0, -0.34]} />
            <Cyl p={[0, -2.35, 0]} rt={1.55} rb={0.9} h={0.5} color={i ? "#38b6d9" : "#e5233a"} line={2} />
          </group>
        ))}
        {[0, 1, 2, 3, 4, 5].map((i) => <Cyl key={i} p={[-4.5 + (i % 2 ? 0.55 : -0.55), -1.85 + Math.floor(i / 2) * 0.45, 0.2]} rt={0.55} rb={0.55} h={0.4} color="#ffd36a" line={1} />)}
        {[0, 1, 2].map((i) => <Cyl key={i} p={[4.5 + (i % 2 ? 0.5 : -0.5), -1.85 + Math.floor(i / 2) * 0.45, 0.2]} rt={0.55} rb={0.55} h={0.4} color="#8ae8ff" line={1} />)}
      </group>
      <Sign p={[-4.5, 1.6, 1.2]} s={[4.2, 0.95]} text="EST. $86M" bg="#2a0f14" fg="#ff9a8a" size={80} frame="#e5233a" />
      <Sign p={[4.5, 2.6, 1.2]} s={[4.6, 0.95]} text="Q3 $61.7M" bg="#0a2233" fg="#8ae8ff" size={76} frame="#38b6d9" />
    </group>
  );
};
/* Hero: falling red chart bars to premarket price */
const FallBars: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.4], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[10.5, 0.6, 3.4]} color="#0a2233" line={2} />
    {[6.8, 5.4, 4.2, 3.1].map((h, i) => (
      <group key={i}>
        <Box p={[-3.9 + i * 2.6, 0.6 + h / 2, 0]} s={[2.1, h, 2.1]} color={["#2fd46a", "#c9a227", "#e5233a", "#8a1020"][i]} line={2} />
        {[0.3, 0.6].map((k, j) => <Box key={j} p={[-3.9 + i * 2.6 + (j ? 0.5 : -0.5), 0.6 + h * k, 1.1]} s={[0.55, 0.75, 0.12]} color="#101828" line={0} />)}
      </group>
    ))}
    <Box p={[0.4, 6.6, 1.2]} s={[8.6, 0.34, 0.34]} color="#ff9a8a" line={1} rot={[0, 0, -0.42]} />
    <Sign p={[3.9, 5.6, 0.6]} s={[4.6, 1.0]} text="$97.61" bg="#2a0f14" fg="#ff9a8a" size={84} frame="#e5233a" />
  </group>
);

const K1: Key[] = [{ t: 0, pos: [0, 4.6, 16.6], look: [0, 4.8, -6], fov: 60 }, { t: 9.35, pos: [-1.2, 4.3, 13.6], look: [0, 4.8, -6], fov: 57 }];
const S1 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [2.4, 0.08], [4.8, 0.07]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#0a1626" />
  <Vault t={t} p={[1.1, 0, -6.6]} s={1.02} />
  <Bull p={[-4.4, 0, -3.6]} t={t} pose="point" s={0.85} />
  <Glow p={[0, 5, -6.8]} r={5} color="#38b6d9" o={0.3} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0a1626" frame="#e5233a" lines={[{ t: "EST. $86 MILLION", s: 124, c: "#ff9a8a" }, { t: "STOLEN FROM COINBASE", s: 80, c: "#f5f7fa" }]} />
  {t > 3.6 ? <Sign p={[0, 9.6, -9.8]} s={[13.0, 1.1]} text="CHRISTMAS DAY · DEPOSIT BUG" bg="#101828" fg="#ffd36a" size={66} frame="#c9a227" /> : null}
  {t > 6.8 ? <Sign p={[0, 8.2, -9.8]} s={[12.4, 1.05]} text="CORPORATE CASH · CUSTOMERS SAFE*" bg="#0d2a1a" fg="#8affc1" size={60} frame="#2fd46a" /> : null}
</>);
const K2: Key[] = [{ t: 9.35, pos: [1.4, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 16.49, pos: [0, 4.2, 14.2], look: [0, 4.8, -6], fov: 56 }];
const S2 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K2} impacts={[[9.45, 0.09], [10.8, 0.1], [13.2, 0.08]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#0a1626" />
  <Wallets t={t} p={[0.7, 0, -6.8]} s={1.0} />
  <Bull p={[4.5, 0, -3.8]} t={t} pose="shrug" s={0.82} />
  <Glow p={[0, 5, -6.8]} r={5} color="#38b6d9" o={0.28} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0a1626" frame="#38b6d9" lines={[{ t: "$81.4M USDC", s: 118, c: "#8ae8ff" }, { t: "+ $5M WRAPPED BITCOIN", s: 76, c: "#f5f7fa" }]} />
</>);
const K3: Key[] = [{ t: 16.49, pos: [-1.4, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 24.11, pos: [0.6, 4.2, 14.2], look: [0, 4.8, -6], fov: 56 }];
const S3 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K3} impacts={[[16.6, 0.09], [20.4, 0.08], [22.1, 0.1]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#0a2233" />
  <Scale t={t} p={[0.6, 0, -6.8]} s={1.0} />
  <Bull p={[-4.5, 0, -3.8]} t={t} pose="point" s={0.82} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0a2233" frame="#e5233a" lines={[{ t: "MORE THAN Q3 INCOME", s: 104, c: "#ff9a8a" }, { t: "\"SMALL AMOUNT\" — COINBASE", s: 68, c: "#f5f7fa" }]} />
  {t > 21.4 ? <Sign p={[0, 9.6, -9.8]} s={[12.6, 1.05]} text="BUG PATCHED · TOTAL NOT CONFIRMED" bg="#101828" fg="#ffd36a" size={60} frame="#c9a227" /> : null}
</>);
const K4: Key[] = [{ t: 24.11, pos: [1.2, 4.6, 17.4], look: [0, 4.8, -6], fov: 60 }, { t: 29.32, pos: [0, 4.2, 14], look: [0, 4.8, -6], fov: 56 }];
const S4 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[24.2, 0.09], [26.9, 0.08]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#2a0f14" />
  <FallBars t={t} p={[0.7, 0, -6.6]} s={1.0} />
  <Bull p={[4.5, 0, -3.8]} t={t} pose="down" s={0.82} />
  <Glow p={[0, 5, -6.8]} r={5} color="#e5233a" o={0.28} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "COIN -4% PREMARKET", s: 104, c: "#ff9a8a" }, { t: "DEC 28 · $97.61 · BTC SLID TOO", s: 66, c: "#f5f7fa" }]} />
</>);
const K5: Key[] = [{ t: 29.32, pos: [0, 4.6, 17.8], look: [0, 4.8, -6], fov: 60 }, { t: 33.4, pos: [0, 4.2, 14.6], look: [0, 4.8, -6], fov: 56 }];
const S5 = ({ t }: Ctx) => {
  const nK = seg(t, 30.6, 31.1, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[29.4, 0.09], [30.7, 0.1]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#0a1626" />
    <Vault t={t} p={[3.4, 0, -7.6]} s={0.78} />
    <Bull p={[-4.4, 0, -3.6]} t={t} pose="shrug" s={0.72} />
    <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0a1626" frame="#ffd36a" lines={[{ t: "SMALL?", s: 128, c: "#ffd36a" }, { t: "OR HUGE?", s: 104, c: "#f5f7fa" }]} />
    {nK > 0.02 ? <group position={[1.4, 7.6, -9.4]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={11.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 116, c: "#ff9a8a" }, { t: "ADVICE", s: 116, c: "#ff9a8a" }]} /></group> : null}
  </>);
};
const CUTS = [0, 9.35, 16.49, 24.11, 29.32, 33.4];
export const MwV141: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#060d18">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#060d18" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#08121c" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#18060a" trans="whip">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#060d18" trans="zoom">{(c) => <S5 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(110,180,255,.06)" />
    <Captions />
  </AbsoluteFill>);
};
