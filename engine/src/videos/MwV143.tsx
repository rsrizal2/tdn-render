// MW #143 — Rare-earth stocks surge premarket 28 Dec 2026 (CRML +12.9%, USAR +8.5%, MP +4.2%, MarketWatch),
// Reuters: China weighing rare-earth export restrictions; IEA 2024 China 91% refined, 94% permanent magnets.
// 720x1280 30fps native, 996 frames, 33.20s. Bull host, final NOT FINANCIAL ADVICE board uncovered.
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

/* Hero: giant horseshoe magnet pulling ore crystals + metal shards */
const Magnet: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.4], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#101828" line={2} />
    <group position={[0, 4.6 + Math.sin(t * 1.6) * 0.18, 0]} rotation={[0, Math.sin(t * 0.7) * 0.14, 0]}>
      <Box p={[-1.9, 0.6, 0]} s={[1.9, 5.6, 1.9]} color="#e5233a" line={2} />
      <Box p={[1.9, 0.6, 0]} s={[1.9, 5.6, 1.9]} color="#e5233a" line={2} />
      <Box p={[0, 3.35, 0]} s={[5.7, 1.9, 1.9]} color="#c2182e" line={2} />
      <Box p={[-1.9, -2.55, 0]} s={[1.9, 0.9, 1.9]} color="#f5f7fa" line={2} />
      <Box p={[1.9, -2.55, 0]} s={[1.9, 0.9, 1.9]} color="#f5f7fa" line={2} />
      {[-1.9, 1.9].map((x, i) => [1.8, 0.4, -1.0].map((y, j) => <Box key={`${i}-${j}`} p={[x, y, 1.0]} s={[1.1, 0.55, 0.12]} color="#7a0d1d" line={0} />))}
      <CanvasPlane p={[-1.9, -2.55, 1.02]} s={[1.2, 0.7]} px={[128, 80]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#101828"; c.font = "900 64px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("N", W / 2, H / 2 + 2); }} />
      <CanvasPlane p={[1.9, -2.55, 1.02]} s={[1.2, 0.7]} px={[128, 80]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#101828"; c.font = "900 64px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("S", W / 2, H / 2 + 2); }} />
    </group>
    {[-4.6, -3.2, -0.9, 0.9, 3.2, 4.6].map((x, i) => (
      <group key={i} position={[x, 1.15 + Math.abs(Math.sin(t * 2.4 + i * 1.3)) * 0.55, 1.7]}>
        <Box p={[0, 0, 0]} s={[0.85, 0.85, 0.85]} color={["#ffd36a", "#38b6d9", "#8affc1", "#ffd36a", "#c9a227", "#38b6d9"][i]} line={2} rot={[t * 1.2 + i, t * 0.9, 0.4]} />
      </group>
    ))}
    {[-5.2, 5.2].map((x, i) => <Cyl key={i} p={[x, 1.1, 0.8]} rt={0.75} rb={0.95} h={1.6} color="#3a4458" line={2} />)}
  </group>
);
/* Hero: three rising stock bars with ticker coins */
const Bars: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.4], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11, 0.6, 3.6]} color="#0a2233" line={2} />
    {[{ h: 6.8, c: "#2fd46a", lab: "+12.9%" }, { h: 4.9, c: "#38b6d9", lab: "+8.5%" }, { h: 3.2, c: "#ffd36a", lab: "+4.2%" }].map((b, i) => (
      <group key={i}>
        <Box p={[-3.6 + i * 3.6, 0.6 + b.h / 2, 0]} s={[2.5, b.h, 2.2]} color={b.c} line={2} />
        {[0.3, 0.55, 0.8].map((k, j) => <Box key={j} p={[-3.6 + i * 3.6 + (j % 2 ? 0.6 : -0.6), 0.6 + b.h * k, 1.16]} s={[0.6, 0.8, 0.12]} color="#101828" line={0} />)}
        <Cyl p={[-3.6 + i * 3.6, 1.15 + b.h, 0.4]} rt={0.62} rb={0.62} h={0.26} color="#ffd36a" line={2} rot={[Math.PI / 2, 0, t * 2.2 + i]} />
        <Sign p={[-3.6 + i * 3.6, 2.25 + b.h, 0.6]} s={[3.1, 0.95]} text={b.lab} bg="#0a2233" fg="#8affc1" size={80} frame="#2fd46a" />
      </group>
    ))}
  </group>
);
/* Hero: giant AI chip facing a closing export gate */
const ChipGate: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.6], s = 1 }) => {
  const gate = 0.55 + Math.sin(t * 1.3) * 0.3;
  return (
    <group position={p} scale={[s, s, s]}>
      <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#101828" line={2} />
      <group position={[-3.1, 3.9 + Math.sin(t * 1.8) * 0.15, 0]} rotation={[0, Math.sin(t * 0.8) * 0.18, 0]}>
        <Box p={[0, 0, 0]} s={[4.4, 4.4, 0.7]} color="#12294d" line={3} />
        <Box p={[0, 0, 0.42]} s={[2.5, 2.5, 0.16]} color="#38b6d9" line={2} />
        <CanvasPlane p={[0, 0, 0.56]} s={[2.2, 1.1]} px={[256, 128]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#08121c"; c.font = "900 88px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("AI", W / 2, H / 2 + 4); }} />
        {[-1.6, -0.8, 0, 0.8, 1.6].map((d, i) => (<group key={i}>
          <Box p={[d, 2.65, 0]} s={[0.32, 1.0, 0.32]} color="#c9a227" line={1} />
          <Box p={[d, -2.65, 0]} s={[0.32, 1.0, 0.32]} color="#c9a227" line={1} />
          <Box p={[-2.65, d, 0]} s={[1.0, 0.32, 0.32]} color="#c9a227" line={1} />
          <Box p={[2.65, d, 0]} s={[1.0, 0.32, 0.32]} color="#c9a227" line={1} />
        </group>))}
      </group>
      <group position={[3.6, 0, 0.6]}>
        <Cyl p={[-1.7, 3.4, 0]} rt={0.42} rb={0.52} h={6.8} color="#e9e4d8" line={2} />
        <Cyl p={[1.7, 3.4, 0]} rt={0.42} rb={0.52} h={6.8} color="#e9e4d8" line={2} />
        <Box p={[0, 7.0, 0]} s={[4.6, 0.6, 1.1]} color="#c9a227" line={2} />
        <group position={[-1.7, 0, 0]} rotation={[0, -gate, 0]}>
          {[1.4, 2.7, 4.0, 5.3].map((y, j) => <Box key={j} p={[1.7, y, 0]} s={[3.4, 0.42, 0.18]} color="#e5233a" line={1} />)}
          {[0.7, 1.7, 2.7].map((x, j) => <Box key={`v${j}`} p={[x, 3.35, 0]} s={[0.36, 4.6, 0.18]} color="#a31627" line={1} />)}
        </group>
      </group>
    </group>
  );
};
/* Hero: 91 / 94 share columns, China column towering */
const Share: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.4], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11, 0.6, 3.6]} color="#1a1408" line={2} />
    <Box p={[-2.7, 0.6 + 3.55, 0]} s={[3.4, 7.1, 2.4]} color="#e5233a" line={2} />
    <Box p={[0.35, 0.6 + 0.35, 0]} s={[1.1, 0.7, 2.4]} color="#3a4458" line={2} />
    <Box p={[3.1, 0.6 + 3.7, 0]} s={[3.0, 7.4, 2.4]} color="#c2182e" line={2} />
    <Box p={[5.15, 0.6 + 0.25, 0]} s={[0.9, 0.5, 2.4]} color="#3a4458" line={2} />
    {[-2.7, 3.1].map((x, i) => [1.8, 3.6, 5.4].map((y, j) => <Box key={`${i}-${j}`} p={[x + (j % 2 ? 0.8 : -0.8), y, 1.26]} s={[0.7, 0.9, 0.12]} color="#ffd36a" line={0} />))}
    <Sign p={[-2.7, 8.9, 0.6]} s={[3.6, 1.1]} text="91%" bg="#2a0f14" fg="#ffd36a" size={96} frame="#e5233a" />
    <Sign p={[3.1, 9.2, 0.6]} s={[3.6, 1.1]} text="94%" bg="#2a0f14" fg="#ffd36a" size={96} frame="#e5233a" />
    <Cyl p={[-2.7, 7.95, 0.5]} rt={0.5} rb={0.5} h={0.24} color="#ffd36a" line={2} rot={[Math.PI / 2, 0, t * 2]} />
    <Cyl p={[3.1, 8.25, 0.5]} rt={0.5} rb={0.5} h={0.24} color="#ffd36a" line={2} rot={[Math.PI / 2, 0, t * 2 + 1]} />
  </group>
);

const K1: Key[] = [{ t: 0, pos: [0, 4.6, 16.6], look: [0, 4.8, -6], fov: 60 }, { t: 6.53, pos: [-1.2, 4.3, 13.6], look: [0, 4.8, -6], fov: 57 }];
const S1 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [3.56, 0.08]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#2a0f14" />
  <Magnet t={t} p={[1.1, 0, -6.6]} s={1.02} />
  <Bull p={[-4.4, 0, -3.6]} t={t} pose="point" s={0.85} />
  <Glow p={[0, 5, -6.8]} r={5} color="#e5233a" o={0.3} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "CHINA 91%", s: 140, c: "#ffd36a" }, { t: "OF RARE-EARTH MAGNETS", s: 72, c: "#f5f7fa" }]} />
  {t > 3.4 ? <Sign p={[0, 9.6, -9.8]} s={[12.6, 1.1]} text="TRADERS BET ON A SQUEEZE" bg="#101828" fg="#ffd36a" size={68} frame="#c9a227" /> : null}
</>);
const K2: Key[] = [{ t: 6.53, pos: [1.4, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 15.29, pos: [0, 4.2, 14.2], look: [0, 4.8, -6], fov: 56 }];
const S2 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K2} impacts={[[6.63, 0.09], [9.31, 0.1], [12.04, 0.08]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#0d2a1a" />
  <Bars t={t} p={[0.7, 0, -6.8]} s={1.0} />
  <Bull p={[4.5, 0, -3.8]} t={t} pose="thumb" s={0.82} />
  <Glow p={[0, 5, -6.8]} r={5} color="#2fd46a" o={0.28} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0d2a1a" frame="#2fd46a" lines={[{ t: "RARE-EARTH STOCKS SURGE", s: 84, c: "#8affc1" }, { t: "DEC 28 PREMARKET", s: 80, c: "#f5f7fa" }]} />
  {t > 12.6 ? <Sign p={[0, 9.6, -9.8]} s={[13.0, 1.05]} text="CRML · USA RARE EARTH · MP" bg="#101828" fg="#ffd36a" size={64} frame="#c9a227" /> : null}
</>);
const K3: Key[] = [{ t: 15.29, pos: [-1.4, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 20.01, pos: [0.6, 4.2, 14.2], look: [0, 4.8, -6], fov: 56 }];
const S3 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K3} impacts={[[15.43, 0.09], [17.09, 0.1], [19.3, 0.08]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#0a2233" />
  <ChipGate t={t} p={[0.6, 0, -6.8]} s={1.0} />
  <Bull p={[-4.5, 0, -3.8]} t={t} pose="point" s={0.82} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0a2233" frame="#38b6d9" lines={[{ t: "CHINA WEIGHING", s: 118, c: "#8ae8ff" }, { t: "EXPORT RESTRICTIONS?", s: 84, c: "#f5f7fa" }]} />
  {t > 17.4 ? <Sign p={[0, 9.6, -9.8]} s={[12.2, 1.05]} text="REUTERS · AFTER CHIP CURBS" bg="#101828" fg="#ffd36a" size={66} frame="#c9a227" /> : null}
</>);
const K4: Key[] = [{ t: 20.01, pos: [1.2, 4.6, 17.4], look: [0, 4.8, -6], fov: 60 }, { t: 27.33, pos: [0, 4.2, 14], look: [0, 4.8, -6], fov: 56 }];
const S4 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[20.15, 0.09], [23.36, 0.08], [25.8, 0.1]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#241a03" />
  <Share t={t} p={[0.7, 0, -6.6]} s={1.0} />
  <Bull p={[4.5, 0, -3.8]} t={t} pose="point" s={0.82} />
  <Glow p={[0, 5, -6.8]} r={5} color="#ffd36a" o={0.28} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#241a03" frame="#ffd36a" lines={[{ t: "91% REFINED · 94% MAGNETS", s: 78, c: "#ffd36a" }, { t: "IEA · 2024", s: 84, c: "#f5f7fa" }]} />
</>);
const K5: Key[] = [{ t: 27.33, pos: [0, 4.6, 17.8], look: [0, 4.8, -6], fov: 60 }, { t: 33.2, pos: [0, 4.2, 14.6], look: [0, 4.8, -6], fov: 56 }];
const S5 = ({ t }: Ctx) => {
  const nK = seg(t, 30.45, 30.95, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[27.47, 0.09], [30.62, 0.1]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#2a0f14" />
    <Magnet t={t} p={[3.4, 0, -7.6]} s={0.78} />
    <Bull p={[-4.4, 0, -3.6]} t={t} pose="shrug" s={0.72} />
    <Board p={[0, 12.55, -10.2]} w={13.6} bg="#2a0f14" frame="#ffd36a" lines={[{ t: "NO NEW BAN ANNOUNCED", s: 84, c: "#ffd36a" }, { t: "SCARCITY BET OR TRAP?", s: 84, c: "#f5f7fa" }]} />
    {nK > 0.02 ? <group position={[1.4, 7.6, -9.4]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={11.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 116, c: "#ff9a8a" }, { t: "ADVICE", s: 116, c: "#ff9a8a" }]} /></group> : null}
  </>);
};
const CUTS = [0, 6.53, 15.29, 20.01, 27.33, 33.2];
export const MwV143: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#160608">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#081a10" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#08121c" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#140f04" trans="whip">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#160608" trans="zoom">{(c) => <S5 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,200,110,.06)" />
    <Captions />
  </AbsoluteFill>);
};
