// MW #140 — Palantir CEO Alex Karp "five trillionaires" warning, Yahoo Finance interview 10 Dec 2026,
// reported Benzinga 25 Dec / TheStreet 26 Dec 2026; PLTR close 24 Dec $208.16, ~$501.6B market cap.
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

/* Hero: five giant gold trillionaire towers with coin stacks */
const Towers: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.4], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.6]} color="#1a1408" line={2} />
    {[3.2, 4.6, 6.4, 5.2, 3.8].map((h, i) => (
      <group key={i} position={[-4.4 + i * 2.2, 0, i % 2 ? -0.5 : 0.3]}>
        <Box p={[0, 0.6 + h / 2, 0]} s={[1.8, h, 1.8]} color={["#8a6a14", "#c9a227", "#ffd36a", "#c9a227", "#8a6a14"][i]} line={2} />
        {[0.25, 0.5, 0.75].map((k, j) => <Box key={j} p={[j % 2 ? 0.45 : -0.45, 0.6 + h * k, 0.95]} s={[0.5, 0.7, 0.12]} color="#101828" line={0} />)}
        <Cyl p={[0, 0.95 + h, 0.3]} rt={0.62} rb={0.62} h={0.24} color="#ffd36a" line={2} rot={[Math.PI / 2, 0, t * 2 + i]} />
        <CanvasPlane p={[0, 0.95 + h, 0.5]} s={[0.8, 0.8]} px={[128, 128]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#7a4e08"; c.font = "900 92px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("$", W / 2, H / 2 + 4); }} />
      </group>
    ))}
    {[0, 1, 2].map((i) => <Cyl key={i} p={[-5.6, 0.3 + i * 0.5, 1.6]} rt={0.85 - i * 0.1} rb={0.85 - i * 0.1} h={0.44} color="#ffd36a" line={2} />)}
    {[0, 1].map((i) => <Cyl key={i} p={[5.6, 0.3 + i * 0.5, 1.6]} rt={0.85 - i * 0.1} rb={0.85 - i * 0.1} h={0.44} color="#38b6d9" line={2} />)}
  </group>
);
/* Hero: gold coin mountain + empty wallets in front */
const Mountain: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.6], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11, 0.6, 3.8]} color="#1a1408" line={2} />
    {[4.6, 3.7, 2.8, 1.9, 1.1].map((r, i) => <Cyl key={i} p={[0, 0.85 + i * 0.95, -0.4]} rt={r - 0.45} rb={r} h={0.95} color={["#8a6a14", "#c9a227", "#e8b93a", "#ffd36a", "#ffe9a8"][i]} line={2} />)}
    <Cyl p={[0, 6.1, 0.2]} rt={0.95} rb={0.95} h={0.3} color="#ffd36a" line={2} rot={[Math.PI / 2, 0, t * 2.2]} />
    <CanvasPlane p={[0, 6.1, 0.45]} s={[1.2, 1.2]} px={[160, 160]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#7a4e08"; c.font = "900 118px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("$", W / 2, H / 2 + 6); }} />
    {[-4.6, -2.3, 0, 2.3, 4.6].map((x, i) => (
      <group key={i} position={[x, Math.abs(Math.sin(t * 2 + i)) * 0.14, 2.1]}>
        <Box p={[0, 0.75, 0]} s={[1.8, 1.5, 0.65]} color={i % 2 ? "#3a4458" : "#23232e"} line={2} />
        <Box p={[0, 1.62, 0]} s={[1.5, 0.28, 0.5]} color="#e5233a" line={1} />
        <Ball p={[0.42, 0.75, 0.4]} r={0.1} color="#ffd36a" ink={0.01} />
      </group>
    ))}
  </group>
);
/* Hero: balance scale, coin pan vs people pan, beam tilting */
const Balance: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.6], s = 1 }) => {
  const tilt = Math.sin(t * 1.1) * 0.13;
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
            <Cyl p={[0, -2.35, 0]} rt={1.55} rb={0.9} h={0.5} color={i ? "#38b6d9" : "#c9a227"} line={2} />
          </group>
        ))}
        {[0, 1, 2, 3].map((i) => <Cyl key={i} p={[-4.5 + (i % 2 ? 0.55 : -0.55), -1.85 + Math.floor(i / 2) * 0.45, 0.2]} rt={0.55} rb={0.55} h={0.4} color="#ffd36a" line={1} />)}
        {[-0.7, 0, 0.7].map((dx, i) => (
          <group key={i} position={[4.5 + dx, -2.05, 0.25]}>
            <Ball p={[0, 0.62, 0]} r={0.34} color="#f2c49b" ink={0.03} />
            <Box p={[0, 0.05, 0]} s={[0.55, 0.7, 0.45]} color={["#e5233a", "#2fd46a", "#1652f0"][i]} line={1} />
          </group>
        ))}
      </group>
    </group>
  );
};
/* Hero: rising chart bars to the Dec 24 close */
const Bars: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.4], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[10.5, 0.6, 3.4]} color="#0a2233" line={2} />
    {[1.8, 3.0, 4.4, 6.8].map((h, i) => (
      <group key={i}>
        <Box p={[-3.9 + i * 2.6, 0.6 + h / 2, 0]} s={[2.1, h, 2.1]} color={["#3a4458", "#38b6d9", "#2fd46a", "#8affc1"][i]} line={2} />
        {[0.3, 0.6].map((k, j) => <Box key={j} p={[-3.9 + i * 2.6 + (j ? 0.5 : -0.5), 0.6 + h * k, 1.1]} s={[0.55, 0.75, 0.12]} color="#101828" line={0} />)}
        <Cyl p={[-3.9 + i * 2.6, 1.0 + h, 0.4]} rt={0.58} rb={0.58} h={0.24} color="#ffd36a" line={2} rot={[Math.PI / 2, 0, t * 2 + i]} />
      </group>
    ))}
    <Sign p={[3.9, 8.9, 0.6]} s={[4.6, 1.0]} text="$208.16" bg="#0a2233" fg="#8affc1" size={84} frame="#2fd46a" />
  </group>
);

const K1: Key[] = [{ t: 0, pos: [0, 4.6, 16.6], look: [0, 4.8, -6], fov: 60 }, { t: 8.45, pos: [-1.2, 4.3, 13.6], look: [0, 4.8, -6], fov: 57 }];
const S1 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [2.4, 0.08], [5.3, 0.07]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#241a03" />
  <Towers t={t} p={[1.1, 0, -6.6]} s={1.02} />
  <Bull p={[-4.4, 0, -3.6]} t={t} pose="point" s={0.85} />
  <Glow p={[0, 5, -6.8]} r={5} color="#ffd36a" o={0.3} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#241a03" frame="#ffd36a" lines={[{ t: "5 TRILLIONAIRES", s: 128, c: "#ffd36a" }, { t: "YOU MAKE NO MONEY", s: 84, c: "#f5f7fa" }]} />
  {t > 4.9 ? <Sign p={[0, 9.6, -9.8]} s={[13.0, 1.1]} text="DEC 10 INTERVIEW · REPORTED DEC 25" bg="#101828" fg="#ffd36a" size={64} frame="#c9a227" /> : null}
</>);
const K2: Key[] = [{ t: 8.45, pos: [1.4, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 16.36, pos: [0, 4.2, 14.2], look: [0, 4.8, -6], fov: 56 }];
const S2 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K2} impacts={[[8.55, 0.09], [10.5, 0.1], [13.1, 0.08]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#1a1408" />
  <Mountain t={t} p={[0.7, 0, -6.8]} s={1.0} />
  <Bull p={[4.5, 0, -3.8]} t={t} pose="shrug" s={0.82} />
  <Glow p={[0, 5, -6.8]} r={5} color="#ffd36a" o={0.28} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#1a1408" frame="#e5233a" lines={[{ t: "\"NOT INTO FIVE\"", s: 112, c: "#ff9a8a" }, { t: "TRILLIONAIRES", s: 112, c: "#f5f7fa" }]} />
  {t > 12.6 ? <Sign p={[0, 9.6, -9.8]} s={[12.4, 1.05]} text="EGREGIOUSLY WEALTHY WINNERS" bg="#101828" fg="#ffd36a" size={68} frame="#c9a227" /> : null}
</>);
const K3: Key[] = [{ t: 16.36, pos: [-1.4, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 22.55, pos: [0.6, 4.2, 14.2], look: [0, 4.8, -6], fov: 56 }];
const S3 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K3} impacts={[[16.5, 0.09], [19.5, 0.08], [22.0, 0.1]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#0a2233" />
  <Balance t={t} p={[0.6, 0, -6.8]} s={1.0} />
  <Bull p={[-4.5, 0, -3.8]} t={t} pose="point" s={0.82} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0a2233" frame="#38b6d9" lines={[{ t: "SHARE THE WEALTH", s: 116, c: "#8ae8ff" }, { t: "OR AN UNHAPPY COUNTRY", s: 74, c: "#f5f7fa" }]} />
  {t > 19.2 ? <Sign p={[0, 9.6, -9.8]} s={[11.8, 1.05]} text="THEN PEOPLE ACCEPT THE RISK" bg="#101828" fg="#8affc1" size={66} frame="#2fd46a" /> : null}
</>);
const K4: Key[] = [{ t: 22.55, pos: [1.2, 4.6, 17.4], look: [0, 4.8, -6], fov: 60 }, { t: 28.65, pos: [0, 4.2, 14], look: [0, 4.8, -6], fov: 56 }];
const S4 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[22.7, 0.09], [24.7, 0.08], [27.0, 0.1]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#0d2a1a" />
  <Bars t={t} p={[0.7, 0, -6.6]} s={1.0} />
  <Bull p={[4.5, 0, -3.8]} t={t} pose="thumb" s={0.82} />
  <Glow p={[0, 5, -6.8]} r={5} color="#2fd46a" o={0.28} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0d2a1a" frame="#2fd46a" lines={[{ t: "PALANTIR $208.16", s: 118, c: "#8affc1" }, { t: "DEC 24 CLOSE · ABOUT $502B", s: 68, c: "#f5f7fa" }]} />
</>);
const K5: Key[] = [{ t: 28.65, pos: [0, 4.6, 17.8], look: [0, 4.8, -6], fov: 60 }, { t: 33.2, pos: [0, 4.2, 14.6], look: [0, 4.8, -6], fov: 56 }];
const S5 = ({ t }: Ctx) => {
  const nK = seg(t, 30.3, 30.8, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[28.8, 0.09], [30.4, 0.1]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#241a03" />
    <Towers t={t} p={[3.4, 0, -7.6]} s={0.78} />
    <Bull p={[-4.4, 0, -3.6]} t={t} pose="shrug" s={0.72} />
    <Board p={[0, 12.55, -10.2]} w={13.6} bg="#241a03" frame="#ffd36a" lines={[{ t: "SHARE IT?", s: 128, c: "#ffd36a" }, { t: "OR BACKLASH?", s: 96, c: "#f5f7fa" }]} />
    {nK > 0.02 ? <group position={[1.4, 7.6, -9.4]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={11.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 116, c: "#ff9a8a" }, { t: "ADVICE", s: 116, c: "#ff9a8a" }]} /></group> : null}
  </>);
};
const CUTS = [0, 8.45, 16.36, 22.55, 28.65, 33.2];
export const MwV140: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#140f04">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#120e06" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#08121c" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#081a10" trans="whip">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#140f04" trans="zoom">{(c) => <S5 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,200,110,.06)" />
    <Captions />
  </AbsoluteFill>);
};
