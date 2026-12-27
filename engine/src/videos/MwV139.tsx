// MW #139 — The Information estimates OpenAI compute payments >=$90B 2027, $120-160B 2028 (23 Dec 2026 est., not official OpenAI figures)
// Sources Dealroom/The Information 23-24 Dec, TradingView/investingLive 23 Dec, Finnhub/Ainvest Oracle close 24 Dec $120.04 -52% from 52w high.
// 720x1280 30fps native, 1021 frames, 34.03s. Bull host, final NOT FINANCIAL ADVICE board uncovered.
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

/* Hero: giant AI data-center rack with glowing chips, fans, coin stacks */
const Rack: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.35, 0]} s={[8.2, 0.7, 3.6]} color="#0d1b2e" line={2} />
    <Box p={[0, 4.3, -0.5]} s={[5.6, 7.4, 2.2]} color="#12294d" line={3} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <group key={i}>
        <Box p={[0, 1.55 + i * 1.12, 0.68]} s={[4.9, 0.82, 0.16]} color={i % 2 ? "#1a2a44" : "#0b2a6b"} line={1} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((j) => (
          <Ball key={j} p={[-2.05 + j * 0.59, 1.55 + i * 1.12, 0.82]} r={0.11} color={(i + j + Math.floor(t * 3)) % 3 ? "#2fd46a" : "#ffd36a"} ink={0.01} />
        ))}
      </group>
    ))}
    <Cyl p={[0, 8.55, -0.3]} rt={1.15} rb={1.15} h={0.5} color="#38b6d9" line={3} rot={[Math.PI / 2, 0, t * 2.4]} />
    <CanvasPlane p={[0, 8.55, 0.05]} s={[1.5, 1.5]} px={[180, 180]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#fff"; c.font = "900 96px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("AI", W / 2, H / 2 + 5); }} />
    {[0, 1, 2].map((i) => <Cyl key={i} p={[-4.7, 0.3 + i * 0.52, 1.1]} rt={0.95 - i * 0.1} rb={0.95 - i * 0.1} h={0.46} color="#ffd36a" line={2} />)}
    {[0, 1].map((i) => <Cyl key={i} p={[4.7, 0.3 + i * 0.52, 1.1]} rt={0.95 - i * 0.1} rb={0.95 - i * 0.1} h={0.46} color="#c9a227" line={2} />)}
  </group>
);
/* Hero: two giant comparison bars, bill vs revenue */
const Compare: React.FC<{ t: number }> = ({ t }) => (<>
  <Box p={[0, 0.3, -6.2]} s={[10, 0.6, 3.4]} color="#12294d" line={2} />
  <Box p={[-3.2, 0.6 + 3.1, -6.2]} s={[3.1, 6.2, 2.6]} color="#e5233a" line={3} />
  <Box p={[3.2, 0.6 + 3.6, -6.2]} s={[3.1, 7.2, 2.6]} color="#2fd46a" line={3} />
  {[0, 1, 2, 3].map((i) => <Box key={i} p={[-3.2, 1.6 + i * 1.35, -4.82]} s={[2.5, 0.18, 0.1]} color="#ffd36a" line={0} />)}
  {[0, 1, 2, 3, 4].map((i) => <Box key={i} p={[3.2, 1.6 + i * 1.35, -4.82]} s={[2.5, 0.18, 0.1]} color="#eafff1" line={0} />)}
  <Sign p={[-3.2, 7.7, -5]} s={[6.0, 1.3]} text="BILL $90B+" bg="#2a0f14" fg="#ff9a8a" size={150} frame="#e5233a" />
  <Sign p={[3.2, 8.7, -5]} s={[6.4, 1.3]} text="REVENUE $105B" bg="#0a2417" fg="#8affc1" size={140} frame="#2fd46a" />
</>);
/* Hero: red server tower / contract monolith with coin stream */
const Tower: React.FC<{ t: number }> = ({ t }) => (<>
  <Box p={[0.8, 0.35, -6.4]} s={[8.4, 0.7, 3.6]} color="#2a0f14" line={2} />
  <Box p={[0.8, 4.6, -6.6]} s={[4.6, 8.2, 2.4]} color="#8f1220" line={3} />
  {[0, 1, 2, 3, 4, 5, 6].map((i) => (
    <group key={i}>
      <Box p={[0.8, 1.4 + i * 1.08, -5.32]} s={[3.9, 0.72, 0.14]} color={i % 2 ? "#5a0d18" : "#b01a2c"} line={1} />
      {[0, 1, 2, 3, 4, 5].map((j) => <Ball key={j} p={[-0.75 + j * 0.62, 1.4 + i * 1.08, -5.2]} r={0.1} color={(i + j + Math.floor(t * 3)) % 3 ? "#ffd36a" : "#8ae8ff"} ink={0.01} />)}
    </group>
  ))}
  <CanvasPlane p={[0.8, 9.35, -5.2]} s={[3.4, 1.1]} px={[420, 140]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#fff"; c.font = "900 92px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("$300B", W / 2, H / 2 + 4); }} />
  {Array.from({ length: 12 }, (_, i) => {
    const k = ((t * 0.5 + i / 12) % 1);
    return <Cyl key={i} p={[lerp(-4.6, 0.2, k), 6.8 - k * 3.4 + Math.sin(k * Math.PI) * 1.6, -4.8]} rt={0.32} rb={0.32} h={0.14} color="#ffd36a" line={1} rot={[Math.PI / 2, 0, t * 3 + i]} />;
  })}
</>);
/* Hero: falling chart bars from high to close */
const Fall: React.FC<{ t: number }> = ({ t }) => (<>
  <Box p={[0, 0.3, -6.2]} s={[10.4, 0.6, 3.4]} color="#12294d" line={2} />
  {[7.6, 6.4, 5.2, 4.0, 3.0].map((h, i) => (
    <group key={i}>
      <Box p={[-4.4 + i * 2.2, 0.6 + h / 2, -6.2]} s={[1.8, h, 2.2]} color={i === 4 ? "#e5233a" : "#3a4458"} line={2} />
      <Ball p={[-4.4 + i * 2.2, 1.0 + h, -5]} r={0.2} color={i === 4 ? "#ffd36a" : "#8ae8ff"} ink={0.02} />
    </group>
  ))}
  <Sign p={[-4.4, 9.3, -5]} s={[5.8, 1.25]} text="52-WEEK HIGH" bg="#101828" fg="#8ae8ff" size={135} frame="#38b6d9" />
  <Sign p={[4.4, 4.9, -5]} s={[6.2, 1.25]} text="CLOSE $120.04" bg="#2a0f14" fg="#ffd36a" size={135} frame="#e5233a" />
</>);

const K1: Key[] = [{ t: 0, pos: [0, 4.6, 16.3], look: [0, 4.8, -6], fov: 60 }, { t: 10.2, pos: [-1.2, 4.3, 13.2], look: [0, 4.8, -6], fov: 57 }];
const S1 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [3.8, 0.08], [6.6, 0.09]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#0a1a2e" />
  <Rack t={t} p={[1.2, 0, -6.4]} s={1.0} />
  <Bull p={[-4.3, 0, -3.6]} t={t} pose="point" s={0.85} />
  <Glow p={[0, 5, -6.8]} r={5} color="#38b6d9" o={0.3} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0a1a2e" frame="#38b6d9" lines={[{ t: "$90 BILLION", s: 128, c: "#ffd36a" }, { t: "OPENAI COMPUTE BILL", s: 72, c: "#f5f7fa" }]} />
  {t > 1.5 && t <= 6.5 ? <Sign p={[0, 9.85, -9.2]} s={[13.4, 1.45]} text="THE INFORMATION ESTIMATES" bg="#101828" fg="#8ae8ff" size={175} frame="#38b6d9" /> : null}
  {t > 6.5 ? <Sign p={[0, 9.85, -9.2]} s={[13.4, 1.45]} text="2028: $120B-$160B ESTIMATED" bg="#2a0f14" fg="#ff9a8a" size={165} frame="#e5233a" /> : null}
</>);
const K2: Key[] = [{ t: 10.2, pos: [1.4, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 16.6, pos: [0, 4.2, 14.2], look: [0, 4.8, -6], fov: 56 }];
const S2 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K2} impacts={[[10.3, 0.09], [11.8, 0.11]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#140f08" />
  <Compare t={t} />
  <Bull p={[4.6, 0, -3.8]} t={t} pose="shrug" s={0.78} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#140f08" frame="#e5233a" lines={[{ t: "86% OF REVENUE", s: 112, c: "#ff9a8a" }, { t: "ONE BILL · 2027 PLAN", s: 68, c: "#f5f7fa" }]} />
</>);
const K3: Key[] = [{ t: 16.6, pos: [-1.4, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 22.7, pos: [0.6, 4.2, 14.2], look: [0, 4.8, -6], fov: 56 }];
const S3 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K3} impacts={[[16.8, 0.1], [19.4, 0.09], [21.0, 0.08]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#1a0f14" />
  <Tower t={t} />
  <Bull p={[-4.5, 0, -3.8]} t={t} pose="point" s={0.8} />
  <Glow p={[0.8, 5, -6.8]} r={5} color="#e5233a" o={0.28} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#1a0f14" frame="#e5233a" lines={[{ t: "ORACLE $300B", s: 118, c: "#ffd36a" }, { t: "PAYMENTS START JUNE 2027", s: 60, c: "#f5f7fa" }]} />
  {t > 20.6 ? <Sign p={[0, 9.85, -9.2]} s={[12.2, 1.45]} text="~$25B IN YEAR ONE" bg="#101828" fg="#ffd36a" size={200} frame="#c9a227" /> : null}
</>);
const K4: Key[] = [{ t: 22.7, pos: [1.2, 4.6, 17.4], look: [0, 4.8, -6], fov: 60 }, { t: 29.1, pos: [0, 4.2, 14], look: [0, 4.8, -6], fov: 56 }];
const S4 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[22.8, 0.09], [26.4, 0.11]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#0d1230" />
  <Fall t={t} />
  <Bull p={[-4.6, 0, -3.8]} t={t} pose="down" s={0.78} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0d1230" frame="#e5233a" lines={[{ t: "ORACLE -52%", s: 128, c: "#ff9a8a" }, { t: "FROM 52-WEEK HIGH", s: 70, c: "#f5f7fa" }]} />
  {t > 23.2 ? <Sign p={[0, 9.85, -9.2]} s={[12.8, 1.45]} text="DEC 24 CLOSE $120.04" bg="#101828" fg="#ffd36a" size={185} frame="#c9a227" /> : null}
</>);
const K5: Key[] = [{ t: 29.1, pos: [0, 4.6, 17.8], look: [0, 4.8, -6], fov: 60 }, { t: 34.03, pos: [0, 4.2, 14.6], look: [0, 4.8, -6], fov: 56 }];
const S5 = ({ t }: Ctx) => {
  const nK = seg(t, 31.0, 31.5, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[29.3, 0.09], [31.2, 0.1]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#100c08" />
    <Rack t={t} p={[4.7, 0, -7.8]} s={0.64} />
    <Bull p={[-4.5, 0, -3.6]} t={t} pose="shrug" s={0.72} />
    <Board p={[0, 12.55, -10.2]} w={13.6} bg="#100c08" frame="#ffd36a" lines={[{ t: "GROWTH ENGINE?", s: 104, c: "#8affc1" }, { t: "OR CASH TRAP?", s: 96, c: "#ff9a8a" }]} />
    {nK > 0.02 ? <group position={[1.4, 7.6, -9.4]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={11.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 116, c: "#ff9a8a" }, { t: "ADVICE", s: 116, c: "#ff9a8a" }]} /></group> : null}
  </>);
};
const CUTS = [0, 10.2, 16.6, 22.7, 29.1, 34.03];
export const MwV139: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#06121f">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#120c04" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#120a0e" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a0d24" trans="whip">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#100c08" trans="zoom">{(c) => <S5 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,200,110,.06)" />
    <Captions />
  </AbsoluteFill>);
};
