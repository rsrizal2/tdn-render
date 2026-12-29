// MW #147 — Silver -63% / gold -31% below January records in India (MCX rupee basis, CNBC TV18 29 Dec 2026);
// US spot 29 Dec silver ~$41.4, gold ~$3,557. 720x1280 30fps, 1041f, 34.70s.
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

/* Hero: giant silver bar + smaller gold bar, red cliff arrows */
const Bars: React.FC<{ t: number; p?: V3; s?: number; arrows?: boolean }> = ({ t, p = [0, 0, -6.6], s = 1, arrows = true }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#101828" line={2} />
    <group position={[-2.2, 3.4 + Math.sin(t * 1.8) * 0.1, 0]} rotation={[0, Math.sin(t * 0.7) * 0.1, -0.06]}>
      <Box p={[0, 0, 0]} s={[4.6, 2.5, 2.2]} color="#d7dee8" line={3} />
      <Box p={[0, 1.42, 0]} s={[3.9, 0.4, 1.9]} color="#f2f6fb" line={2} />
      <Sign p={[0, 0.35, 1.14]} s={[4.1, 1.0]} text="SILVER" bg="#d7dee8" fg="#22304a" size={92} frame="#22304a" />
      <Sign p={[0, -0.75, 1.14]} s={[3.4, 0.8]} text="-63%" bg="#2a0f14" fg="#ff9a8a" size={92} frame="#e5233a" />
    </group>
    <group position={[2.9, 2.5 + Math.sin(t * 1.8 + 1) * 0.1, 0.3]} rotation={[0, -Math.sin(t * 0.7) * 0.1, 0.05]}>
      <Box p={[0, 0, 0]} s={[3.8, 2.1, 2.0]} color="#e8b93c" line={3} />
      <Box p={[0, 1.22, 0]} s={[3.2, 0.36, 1.7]} color="#ffd36a" line={2} />
      <Sign p={[0, 0.3, 1.04]} s={[3.4, 0.9]} text="GOLD" bg="#e8b93c" fg="#4a3203" size={92} frame="#4a3203" />
      <Sign p={[0, -0.65, 1.04]} s={[2.9, 0.75]} text="-31%" bg="#2a0f14" fg="#ff9a8a" size={88} frame="#e5233a" />
    </group>
    {arrows ? [[-4.6, 7.6], [4.4, 6.6]].map(([x, y], i) => (
      <group key={i} position={[x, y + Math.sin(t * 2.2 + i) * 0.15, 0.8]} rotation={[0, 0, -2.2]}>
        <Box p={[0, 0, 0]} s={[3.4, 0.5, 0.5]} color="#e5233a" line={2} />
        <Cyl p={[2.1, 0, 0]} rt={0.02} rb={0.85} h={1.4} color="#e5233a" line={2} rot={[0, 0, -Math.PI / 2]} />
      </group>
    )) : null}
    <Sign p={[0, 1.05, 2.0]} s={[6.8, 0.95]} text="BELOW JAN RECORDS · INDIA" bg="#101828" fg="#f5f7fa" size={58} frame="#c9a227" />
  </group>
);
/* Hero: MCX silver price cliff in rupees */
const Cliff: React.FC<{ t: number; gold?: boolean; p?: V3; s?: number }> = ({ t, gold, p = [0, 0, -6.8], s = 1 }) => {
  const col = gold ? "#e8b93c" : "#d7dee8", dark = gold ? "#4a3203" : "#22304a";
  const heights = gold ? [8.6, 8.0, 7.2, 6.4, 5.9] : [9.2, 7.6, 5.8, 4.2, 3.4];
  return (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#101828" line={2} />
    {heights.map((h, i) => (
      <group key={i}>
        <Box p={[-4.4 + i * 2.2, 0.6 + h / 2, -0.5]} s={[1.9, h, 1.7]} color={i === 0 ? col : i === 4 ? "#e5233a" : "#5a6b84"} line={2} />
        <Box p={[-4.4 + i * 2.2, 0.6 + h + 0.16, -0.5]} s={[1.9, 0.32, 1.7]} color={i === 0 ? "#ffd36a" : "#f2f6fb"} line={1} />
      </group>
    ))}
    <group position={[0, gold ? 7.4 : 6.6, 0.9]} rotation={[0, 0, gold ? -0.32 : -0.55]}>
      <Box p={[0, 0, 0]} s={[10.6, 0.5, 0.5]} color="#e5233a" line={2} />
      <Cyl p={[5.9, 0, 0]} rt={0.02} rb={0.9} h={1.5} color="#e5233a" line={2} rot={[0, 0, -Math.PI / 2]} />
    </group>
    <Sign p={[-4.4, 9.15, 1.4]} s={[4.2, 0.95]} text={gold ? "₹1.83 LAKH" : "₹4.04 LAKH"} bg={col} fg={dark} size={72} frame={dark} />
    <Sign p={[4.4, 1.55, 1.6]} s={[4.6, 1.05]} text={gold ? "₹1.25 LAKH" : "₹1.50 LAKH"} bg="#2a0f14" fg="#ff9a8a" size={72} frame="#e5233a" />
    <Sign p={[-1.6, 1.55, 1.6]} s={[4.2, 0.9]} text={gold ? "PER 10 GRAMS" : "PER KILO"} bg="#101828" fg="#f5f7fa" size={62} frame="#c9a227" />
  </group>
  );
};
/* Hero: twice-as-hard bars + US spot board */
const Spot: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.8], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#0d1430" line={2} />
    <group position={[-3.0, 0, 0]}>
      {[8.8, 6.2, 3.3].map((h, i) => <Box key={i} p={[-1.7 + i * 1.7, 0.6 + h / 2, -0.4]} s={[1.45, h, 1.5]} color={["#d7dee8", "#8fa3bd", "#e5233a"][i]} line={2} />)}
      <Sign p={[0, 9.15, 0.9]} s={[4.8, 1.0]} text="SILVER -63%" bg="#22304a" fg="#f2f6fb" size={72} frame="#d7dee8" />
    </group>
    <group position={[3.0, 0, 0]}>
      {[8.8, 7.4, 6.1].map((h, i) => <Box key={i} p={[-1.7 + i * 1.7, 0.6 + h / 2, -0.4]} s={[1.45, h, 1.5]} color={["#e8b93c", "#c99a2e", "#ff9a8a"][i]} line={2} />)}
      <Sign p={[0, 9.15, 0.9]} s={[4.8, 1.0]} text="GOLD -31%" bg="#4a3203" fg="#ffd36a" size={76} frame="#e8b93c" />
    </group>
    <Sign p={[0, 2.3, 2.0]} s={[8.6, 1.15]} text="US SPOT DEC 29: Ag $41.4 · Au $3,557" bg="#101828" fg="#8ae8ff" size={52} frame="#38b6d9" />
    <Sign p={[0, 1.05, 2.0]} s={[6.4, 0.9]} text="SILVER FELL 2x AS HARD" bg="#2a0f14" fg="#ff9a8a" size={62} frame="#e5233a" />
  </group>
);

const K1: Key[] = [{ t: 0, pos: [0, 4.6, 16.6], look: [0, 4.8, -6], fov: 60 }, { t: 4.96, pos: [-1.2, 4.3, 13.8], look: [0, 4.8, -6], fov: 57 }];
const S1 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [3.21, 0.09]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#101828" />
  <Bars t={t} p={[0.8, 0, -6.6]} s={1.0} />
  <Bull p={[-4.4, 0, -3.6]} t={t} pose="point" s={0.85} />
  <Glow p={[0, 5, -6.8]} r={5} color="#d7dee8" o={0.28} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#101828" frame="#e5233a" lines={[{ t: "SILVER -63%", s: 148, c: "#f2f6fb" }, { t: "GOLD -31% · INDIA RECORDS", s: 76, c: "#ffd36a" }]} />
</>);
const K2: Key[] = [{ t: 4.96, pos: [1.4, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 14.89, pos: [0, 4.2, 14.2], look: [0, 4.8, -6], fov: 56 }];
const S2 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K2} impacts={[[5.1, 0.09], [8.64, 0.1], [11.46, 0.08]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#141c2e" />
  <Cliff t={t} p={[0.7, 0, -6.8]} s={1.0} />
  <Bull p={[4.5, 0, -3.8]} t={t} pose="point" s={0.82} />
  <Glow p={[0, 5, -6.8]} r={5} color="#d7dee8" o={0.22} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#141c2e" frame="#d7dee8" lines={[{ t: "MCX SILVER · DEC 29", s: 108, c: "#f2f6fb" }, { t: "CNBC TV18 · INDIA BASIS", s: 68, c: "#8ae8ff" }]} />
</>);
const K3: Key[] = [{ t: 14.89, pos: [-1.4, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 20.82, pos: [0.6, 4.2, 14.2], look: [0, 4.8, -6], fov: 56 }];
const S3 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K3} impacts={[[15.0, 0.1], [18.89, 0.08]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#241a03" />
  <Cliff t={t} gold p={[0.6, 0, -6.8]} s={1.0} />
  <Bull p={[-4.5, 0, -3.8]} t={t} pose="down" s={0.82} />
  <Glow p={[0, 5, -6.8]} r={5} color="#e8b93c" o={0.24} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#241a03" frame="#e8b93c" lines={[{ t: "MCX GOLD -31%", s: 124, c: "#ffd36a" }, { t: "FROM JAN 29 RECORD", s: 72, c: "#f5f7fa" }]} />
</>);
const K4: Key[] = [{ t: 20.82, pos: [1.2, 4.6, 17.4], look: [0, 4.8, -6], fov: 60 }, { t: 31.30, pos: [0, 4.2, 14], look: [0, 4.8, -6], fov: 56 }];
const S4 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[20.95, 0.09], [23.38, 0.1], [28.27, 0.08]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#0d1430" />
  <Spot t={t} p={[0.7, 0, -6.8]} s={1.0} />
  <Bull p={[4.5, 0, -3.8]} t={t} pose="point" s={0.82} />
  <Glow p={[0, 5, -6.8]} r={5} color="#38b6d9" o={0.2} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0d1430" frame="#e5233a" lines={[{ t: "SILVER FELL 2x AS HARD", s: 104, c: "#ff9a8a" }, { t: "US SPOT PRICES · DEC 29", s: 68, c: "#f5f7fa" }]} />
</>);
const K5: Key[] = [{ t: 31.30, pos: [0, 4.6, 17.8], look: [0, 4.8, -6], fov: 60 }, { t: 34.70, pos: [0, 4.2, 14.6], look: [0, 4.8, -6], fov: 56 }];
const S5 = ({ t }: Ctx) => {
  const nK = seg(t, 32.35, 32.85, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[31.4, 0.09], [32.47, 0.1]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#101828" />
    <Bars t={t} p={[3.4, 0, -7.6]} s={0.78} arrows={false} />
    <Bull p={[-4.4, 0, -3.6]} t={t} pose="shrug" s={0.72} />
    <Board p={[0, 12.55, -10.2]} w={13.6} bg="#101828" frame="#d7dee8" lines={[{ t: "WHICH RECOVERS FIRST?", s: 104, c: "#f2f6fb" }, { t: "SILVER OR GOLD?", s: 80, c: "#ffd36a" }]} />
    {nK > 0.02 ? <group position={[1.4, 7.6, -9.4]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={11.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 116, c: "#ff9a8a" }, { t: "ADVICE", s: 116, c: "#ff9a8a" }]} /></group> : null}
  </>);
};
const CUTS = [0, 4.96, 14.89, 20.82, 31.30, 34.70];
export const MwV147: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a0f1a">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c1220" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#171106" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#08102a" trans="whip">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a0f1a" trans="zoom">{(c) => <S5 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(200,220,255,.06)" />
    <Captions />
  </AbsoluteFill>);
};
