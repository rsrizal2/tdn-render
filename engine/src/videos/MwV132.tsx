// MW #132 — $5.6 TRILLION in 8 sessions (estimated, through shortened 24 Dec 2026 close)
// Sources MarketSpeaker 24 Dec, WSJ/AP 24 Dec, Trefis 25 Dec 2026. Markets closed until 28 Dec.
// 720x1280 30fps native, 986 frames, 32.86s. Bull host, final NOT FINANCIAL ADVICE board uncovered.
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
const Chart: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    {[1.6, 2.4, 2.1, 3.4, 4.6, 6.2].map((h, i) => {
      const g = clamp((t - i * 0.35) / 1.2);
      return <Box key={i} p={[-5 + i * 2, (h * g) / 2, 0]} s={[1.55, Math.max(0.1, h * g), 1.55]} color={i === 5 ? "#2fd46a" : "#1d7a44"} line={2} />;
    })}
    <group position={[3.6, 6.9 + Math.sin(t * 2.2) * 0.18, 0]} rotation={[0, 0, -0.7]}>
      <Cyl p={[0, 0, 0]} rt={0.05} rb={0.55} h={1.7} color="#ffd36a" line={2} />
    </group>
    {[0, 1, 2].map((i) => <Cyl key={i} p={[-6.4, 0.3 + i * 0.55, 1.2]} rt={1.05 - i * 0.12} rb={1.05 - i * 0.12} h={0.5} color="#c9a227" line={2} />)}
    <CanvasPlane p={[6.4, 1.1, 1.2]} s={[1.7, 1.7]} px={[160, 160]} draw={(c, W, H) => { c.fillStyle = "#ffd36a"; c.beginPath(); c.arc(W / 2, H / 2, W / 2 - 4, 0, 7); c.fill(); c.fillStyle = "#7a5a10"; c.font = "900 104px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("$", W / 2, H / 2 + 4); }} />
  </group>
);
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

/* S1 0-8.6 HOOK frame1 giant */
const K1: Key[] = [{ t: 0, pos: [0, 4.6, 16.3], look: [0, 4.8, -6], fov: 60 }, { t: 8.6, pos: [-1.2, 4.3, 13.6], look: [0, 4.8, -6], fov: 57 }];
const S1 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [2.0, 0.08], [5.9, 0.08]]} /><Lights warm="#ffe9c4" /><Set t={t} />
  <Chart t={t} p={[0.6, 0, -6.2]} s={1.05} />
  <Bull p={[-5.4, 0, -3.8]} t={t} pose="point" s={0.85} />
  <Glow p={[0, 5, -6.8]} r={5} color="#2fd46a" o={0.3} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "$5.6 TRILLION", s: 150, c: "#ffd36a" }, { t: "WALL STREET · 8 SESSIONS", s: 80, c: "#f5f7fa" }]} />
  {t > 6.7 ? <Sign p={[0, 9.6, -9.8]} s={[11.5, 1.1]} text="ESTIMATED · DEC 24 CLOSE" bg="#101828" fg="#8ae8ff" size={62} frame="#38b6d9" /> : null}
</>);
/* S2 8.6-16.3 PAYOFF middle S&P */
const K2: Key[] = [{ t: 8.6, pos: [1.4, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 16.3, pos: [0, 4.2, 14.4], look: [0, 4.8, -6], fov: 56 }];
const S2 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K2} impacts={[[8.8, 0.09], [12.5, 0.1], [14.2, 0.08]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#0a2233" />
  <Chart t={t - 8} p={[0, 0, -6.4]} s={1.15} />
  <Bull p={[5.4, 0, -3.8]} t={t} pose="thumb" s={0.85} />
  <Glow p={[0, 5, -6.8]} r={5} color="#ffd36a" o={0.28} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0a2233" frame="#ffd36a" lines={[{ t: "S&P 500 +0.71%", s: 128, c: "#8affc1" }, { t: "7,430.93 · DEC 24", s: 88, c: "#f5f7fa" }]} />
  {t > 13.9 ? <Sign p={[0, 9.6, -9.8]} s={[12, 1.1]} text="+6.4% SINCE DEC 14" bg="#0d2f1a" fg="#ffd36a" size={72} frame="#2fd46a" /> : null}
</>);
/* S3 16.3-22.8 Dow 50k second + breadth */
const K3: Key[] = [{ t: 16.3, pos: [-1.4, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 22.8, pos: [0.6, 4.2, 14.2], look: [0, 4.8, -6], fov: 56 }];
const S3 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K3} impacts={[[16.5, 0.09], [19.7, 0.1]]} /><Lights warm="#ffe9c4" /><Set t={t} />
  <Chart t={t - 15} p={[-2.6, 0, -6.6]} s={0.95} />
  {[0, 1, 2, 3].map((i) => <Cyl key={i} p={[4.4, 0.35 + i * 0.62, -5.6]} rt={1.3 - i * 0.1} rb={1.3 - i * 0.1} h={0.55} color="#c9a227" line={2} />)}
  <Bull p={[-5.6, 0, -3.8]} t={t} pose="point" s={0.85} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "DOW ABOVE 50,000", s: 118, c: "#ffd36a" }, { t: "SECOND STRAIGHT CLOSE", s: 78, c: "#f5f7fa" }]} />
  {t > 19.5 ? <Sign p={[0, 9.6, -9.8]} s={[12.4, 1.15]} text="444 UP · ONLY 59 DOWN" bg="#101828" fg="#8affc1" size={70} frame="#2fd46a" /> : null}
</>);
/* S4 22.8-28.1 thin volume catch */
const K4: Key[] = [{ t: 22.8, pos: [1.2, 4.6, 17.4], look: [0, 4.8, -6], fov: 60 }, { t: 28.1, pos: [0, 4.2, 14], look: [0, 4.8, -6], fov: 56 }];
const S4 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[22.9, 0.09], [25.7, 0.08]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#241a08" />
  <Box p={[-3.2, 1.7, -6.2]} s={[2.2, 3.4, 2.2]} color="#e8a13a" line={2} />
  <Box p={[3.2, 3.1, -6.2]} s={[2.2, 6.2, 2.2]} color="#3a4458" line={2} />
  <Sign p={[-3.2, 4.1, -5]} s={[4.6, 0.95]} text="10.42B" bg="#2a1a08" fg="#ffd36a" size={84} frame="#e8a13a" />
  <Sign p={[3.2, 6.9, -5]} s={[4.6, 0.95]} text="18.6B AVG" bg="#101828" fg="#8ae8ff" size={72} frame="#38b6d9" />
  <Bull p={[5.8, 0, -3.8]} t={t} pose="shrug" s={0.82} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#241a08" frame="#e8a13a" lines={[{ t: "BUT VOLUME WAS THIN", s: 104, c: "#ffd36a" }, { t: "HOLIDAY SESSION · DEC 24", s: 76, c: "#f5f7fa" }]} />
</>);
/* S5 28.1-32.86 question + NOT FINANCIAL ADVICE big uncovered, bull far aside */
const K5: Key[] = [{ t: 28.1, pos: [0, 4.6, 17.8], look: [0, 4.8, -6], fov: 60 }, { t: 32.86, pos: [0, 4.2, 14.6], look: [0, 4.8, -6], fov: 56 }];
const S5 = ({ t }: Ctx) => {
  const nK = seg(t, 30.2, 30.7, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[28.3, 0.09], [30.3, 0.1]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#160f08" />
    <Chart t={t - 27} p={[2.2, 0, -6.8]} s={0.9} />
    <Bull p={[-6.2, 0, -3.6]} t={t} pose="shrug" s={0.72} />
    <Board p={[0, 12.55, -10.2]} w={13.6} bg="#160f08" frame="#ffd36a" lines={[{ t: "SANTA RALLY?", s: 122, c: "#ffd36a" }, { t: "OR THIN-AIR RALLY?", s: 88, c: "#f5f7fa" }]} />
    {nK > 0.02 ? <group position={[1.4, 7.6, -9.4]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={11.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 116, c: "#ff9a8a" }, { t: "ADVICE", s: 116, c: "#ff9a8a" }]} /></group> : null}
  </>);
};
const CUTS = [0, 8.6, 16.3, 22.8, 28.1, 32.86];
export const MwV132: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#08140e">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1624" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#08140e" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#140f08" trans="whip">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#100c08" trans="zoom">{(c) => <S5 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,200,110,.06)" />
    <Captions />
  </AbsoluteFill>);
};
