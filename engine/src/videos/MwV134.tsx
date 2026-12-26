// MW #134 — EscrowBurn proposal would destroy 30.8B XRP (~$25B), vote NOT started, Ripple silent
// Sources CryptoSlate 25 Dec, CryptoNews 26 Dec 2026; XRP ~$0.80-0.81 late 26 Dec UTC.
// 720x1280 30fps native, 862 frames, 28.74s. Bull host, final NOT FINANCIAL ADVICE board uncovered.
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


/* Hero: giant XRP escrow vault, teal/black, X coin, flame tongues when burning */
const Vault: React.FC<{ t: number; p?: V3; s?: number; burn?: number }> = ({ t, p = [0, 0, -6], s = 1, burn = 0 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.35, 0]} s={[7.6, 0.7, 3.4]} color="#0a2e2e" line={2} />
    <Cyl p={[0, 4.1, -0.4]} rt={3.1} rb={3.1} h={1.1} color="#0e3a3a" line={3} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 4.1, 0.35]} rt={2.45} rb={2.45} h={0.55} color="#101418" line={3} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 4.1, 0.72]} rt={0.9} rb={0.9} h={0.4} color="#25d0c4" line={2} rot={[Math.PI / 2, 0, Math.sin(t * 0.9) * 0.35]} />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
      const a = (i / 8) * Math.PI * 2 + t * 0.2;
      return <Ball key={i} p={[Math.cos(a) * 1.7, 4.1 + Math.sin(a) * 1.7, 0.7]} r={0.22} color="#ffd36a" ink={0.03} />;
    })}
    <CanvasPlane p={[0, 4.1, 0.98]} s={[1.2, 1.2]} px={[160, 160]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#fff"; c.font = "900 118px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("X", W / 2, H / 2 + 6); }} />
    {burn > 0.02 ? [-2.2, -1.1, 0, 1.1, 2.2].map((x, i) => {
      const h = burn * (1.6 + Math.sin(t * 7 + i * 1.7) * 0.45);
      return <Cyl key={i} p={[x, 6.9 + h / 2, 0.2]} rt={0.04} rb={0.42} h={h} color={i % 2 ? "#ff7a1a" : "#e5233a"} line={1} />;
    }) : null}
    {[0, 1, 2].map((i) => <Cyl key={i} p={[-4.6, 0.3 + i * 0.52, 1.1]} rt={0.95 - i * 0.1} rb={0.95 - i * 0.1} h={0.46} color="#25d0c4" line={2} />)}
    {[0, 1].map((i) => <Cyl key={i} p={[4.6, 0.3 + i * 0.52, 1.1]} rt={0.95 - i * 0.1} rb={0.95 - i * 0.1} h={0.46} color="#ffd36a" line={2} />)}
  </group>
);
/* Validator towers with vote bar filling toward 80% line */
const Validators: React.FC<{ t: number }> = ({ t }) => {
  const fill = clamp((t - 10.8) / 2.2) * 0.55;
  return (<group position={[0, 0, -5.8]}>
    {[-4.8, -2.4, 0, 2.4, 4.8].map((x, i) => (
      <group key={i} position={[x, Math.abs(Math.sin(t * 2 + i)) * 0.14, 0]}>
        <Box p={[0, 1.9, 0]} s={[1.7, 3.8, 1.2]} color={i % 2 ? "#123a3a" : "#1a2a44"} line={2} />
        <Ball p={[0, 4.15, 0.3]} r={0.34} color={i < 3 ? "#2fd46a" : "#5a6a7a"} ink={0.03} />
        {[1.1, 2.0, 2.9].map((y, j) => <Box key={j} p={[0, y, 0.65]} s={[1.0, 0.42, 0.1]} color={(i + j) % 3 ? "#25d0c4" : "#ffd36a"} line={0} />)}
      </group>
    ))}
    <Box p={[0, 5.6, 0.4]} s={[11.6, 0.85, 0.3]} color="#101828" line={2} />
    <Box p={[-5.8 + (11.6 * fill) / 2, 5.6, 0.62]} s={[11.6 * fill, 0.6, 0.12]} color="#2fd46a" line={0} />
    <Box p={[-5.8 + 11.6 * 0.8, 5.6, 0.7]} s={[0.18, 1.5, 0.14]} color="#e5233a" line={0} />
  </group>);
};
/* Calendar hero JAN 1 with 1B coin stack */
const Calendar: React.FC<{ t: number }> = ({ t }) => (
  <group position={[0, 0, -6]} rotation={[0, Math.sin(t * 0.8) * 0.12, 0]}>
    <Box p={[0, 3.6, 0]} s={[5.6, 6.4, 0.5]} color="#f5f7fa" line={3} />
    <Box p={[0, 6.15, 0.3]} s={[5.6, 1.3, 0.2]} color="#e5233a" line={2} />
    <CanvasPlane p={[0, 6.15, 0.45]} s={[4.6, 1.05]} px={[512, 128]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#fff"; c.font = "900 92px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("JANUARY", W / 2, H / 2 + 4); }} />
    <CanvasPlane p={[0, 3.5, 0.32]} s={[3.4, 3.4]} px={[256, 256]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#101828"; c.font = "900 220px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("1", W / 2, H / 2 + 8); }} />
    {[-1.9, 1.9].map((x, i) => <Cyl key={i} p={[x, 7.1, 0]} rt={0.22} rb={0.22} h={0.9} color="#c9a227" line={1} />)}
    {[0, 1, 2, 3].map((i) => <Cyl key={i} p={[-4.4, 0.3 + i * 0.52, 1]} rt={0.95 - i * 0.08} rb={0.95 - i * 0.08} h={0.46} color="#25d0c4" line={2} />)}
    {[0, 1, 2].map((i) => <Cyl key={i} p={[4.4, 0.3 + i * 0.52, 1]} rt={0.95 - i * 0.08} rb={0.95 - i * 0.08} h={0.46} color="#ffd36a" line={2} />)}
  </group>
);
/* AI robot writing code on a big screen */
const Robot: React.FC<{ t: number }> = ({ t }) => (
  <group position={[0, 0, -6]}>
    <Box p={[2.4, 4.4, -0.6]} s={[6.4, 5.6, 0.4]} color="#0a1a2e" line={3} />
    {[0, 1, 2, 3, 4].map((i) => <Box key={i} p={[1.2 + (i % 3) * 0.7, 6.2 - i * 0.85, -0.32]} s={[2.6 - (i % 3) * 0.55, 0.34, 0.1]} color={["#25d0c4", "#8affc1", "#ffd36a", "#8ae8ff", "#ff9a8a"][i]} line={0} />)}
    <group position={[-3.4, Math.abs(Math.sin(t * 3)) * 0.12, 0.6]}>
      <Box p={[0, 1.7, 0]} s={[2.2, 2.6, 1.3]} color="#8a97a8" line={3} />
      <Box p={[0, 3.85, 0]} s={[1.9, 1.5, 1.3]} color="#c7d2de" line={3} />
      <Ball p={[-0.42, 4.0, 0.68]} r={0.2} color="#25d0c4" ink={0.02} />
      <Ball p={[0.42, 4.0, 0.68]} r={0.2} color="#25d0c4" ink={0.02} />
      <Box p={[0, 3.45, 0.68]} s={[0.9, 0.18, 0.08]} color="#101828" line={0} />
      <Cyl p={[0, 4.95, 0]} rt={0.07} rb={0.07} h={0.8} color="#c9a227" line={1} />
      <Ball p={[0, 5.45, 0]} r={0.22} color="#e5233a" ink={0.02} />
      <group position={[1.25, 2.7, 0]} rotation={[0, 0, -1.9 + Math.sin(t * 6) * 0.25]}><Box p={[0, -0.7, 0]} s={[0.5, 1.6, 0.5]} color="#8a97a8" line={2} /></group>
      <group position={[-1.25, 2.7, 0]} rotation={[0, 0, 0.35]}><Box p={[0, -0.7, 0]} s={[0.5, 1.6, 0.5]} color="#8a97a8" line={2} /></group>
      <Box p={[-0.55, 0.25, 0]} s={[0.7, 0.5, 0.9]} color="#5a6a7a" line={2} />
      <Box p={[0.55, 0.25, 0]} s={[0.7, 0.5, 0.9]} color="#5a6a7a" line={2} />
    </group>
  </group>
);
/* S1 0-10 HOOK frame1 giant */
const K1: Key[] = [{ t: 0, pos: [0, 4.6, 16.3], look: [0, 4.8, -6], fov: 60 }, { t: 10, pos: [-1.2, 4.3, 13.6], look: [0, 4.8, -6], fov: 57 }];
const S1 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.05, 0.1], [2.7, 0.08], [5.48, 0.08], [8.27, 0.07]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#062626" />
  <Vault t={t} p={[-1.2, 0, -6.4]} s={1.02} burn={clamp((t - 4.9) / 1.2)} />
  <Bull p={[-4.9, 0, -3.6]} t={t} pose="point" s={0.85} />
  <Glow p={[0, 5, -6.8]} r={5} color="#ff7a1a" o={0.3} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#062626" frame="#ff7a1a" lines={[{ t: "DESTROY $25 BILLION", s: 124, c: "#ffd36a" }, { t: "OF XRP?", s: 100, c: "#f5f7fa" }]} />
  {t > 5.3 ? <Sign p={[0, 9.6, -9.8]} s={[12.4, 1.1]} text="30.8B XRP · ESCROWBURN PROPOSAL" bg="#101828" fg="#8affc1" size={58} frame="#25d0c4" /> : null}
  {t > 8.4 ? <Sign p={[3.6, 1.5, -4.6]} s={[6.4, 0.95]} text="NEARLY 1/3 OF ALL XRP" bg="#2a0f14" fg="#ff9a8a" size={56} frame="#e5233a" /> : null}
</>);
/* S2 10-16.92 PAYOFF middle: >80% validators 2 weeks, vote not started, Ripple silent */
const K2: Key[] = [{ t: 10, pos: [1.4, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 16.92, pos: [0, 4.2, 14.4], look: [0, 4.8, -6], fov: 56 }];
const S2 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K2} impacts={[[10.83, 0.1], [14.04, 0.08], [15.62, 0.08]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#0a2233" />
  <Validators t={t} />
  <Bull p={[4.9, 0, -3.8]} t={t} pose="thumb" s={0.85} />
  <Glow p={[0, 5, -6.8]} r={5} color="#25d0c4" o={0.28} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0a2233" frame="#2fd46a" lines={[{ t: "NEEDS OVER 80%", s: 124, c: "#8affc1" }, { t: "VALIDATORS · 2 WEEKS", s: 80, c: "#f5f7fa" }]} />
  {t > 13.9 ? <Sign p={[0, 9.6, -9.8]} s={[12.2, 1.1]} text="FORMAL VOTING NOT STARTED" bg="#2a0f14" fg="#ff9a8a" size={62} frame="#e5233a" /> : null}
  {t > 15.8 ? <Sign p={[-3.4, 1.5, -4.6]} s={[6.2, 0.95]} text="RIPPLE: NO RESPONSE" bg="#101828" fg="#ffd36a" size={58} frame="#c9a227" /> : null}
</>);
/* S3 16.92-21.03 Jan 1 1B unlock before activation */
const K3: Key[] = [{ t: 16.92, pos: [-1.4, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 21.03, pos: [0.6, 4.2, 14.2], look: [0, 4.8, -6], fov: 56 }];
const S3 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K3} impacts={[[17.2, 0.09], [18.98, 0.1]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#241a08" />
  <Calendar t={t} />
  <Bull p={[-4.9, 0, -3.8]} t={t} pose="point" s={0.85} />
  <Glow p={[0, 5, -6.8]} r={5} color="#ffd36a" o={0.26} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#241a08" frame="#ffd36a" lines={[{ t: "1 BILLION UNLOCK", s: 122, c: "#ffd36a" }, { t: "ELIGIBLE JANUARY 1", s: 84, c: "#f5f7fa" }]} />
  {t > 19.9 ? <Sign p={[0, 9.6, -9.8]} s={[12.4, 1.1]} text="BEFORE THIS COULD ACTIVATE" bg="#101828" fg="#8ae8ff" size={60} frame="#38b6d9" /> : null}
</>);
/* S4 21.03-24.35 AI-written code, no protocol engineer review */
const K4: Key[] = [{ t: 21.03, pos: [1.2, 4.6, 17.4], look: [0, 4.8, -6], fov: 60 }, { t: 24.35, pos: [0, 4.2, 14.4], look: [0, 4.8, -6], fov: 56 }];
const S4 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[22.33, 0.09]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#160f2e" />
  <Robot t={t} />
  <Bull p={[5.0, 0, -3.8]} t={t} pose="shrug" s={0.82} />
  <Glow p={[0, 5, -6.8]} r={5} color="#627eea" o={0.28} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#160f2e" frame="#8ae8ff" lines={[{ t: "CODE WRITTEN BY AI", s: 116, c: "#8ae8ff" }, { t: "NO PROTOCOL ENGINEER REVIEW", s: 62, c: "#f5f7fa" }]} />
</>);
/* S5 24.35-28.74 question + NOT FINANCIAL ADVICE big uncovered, bull far aside */
const K5: Key[] = [{ t: 24.35, pos: [0, 4.6, 17.8], look: [0, 4.8, -6], fov: 60 }, { t: 28.74, pos: [0, 4.2, 14.6], look: [0, 4.8, -6], fov: 56 }];
const S5 = ({ t }: Ctx) => {
  const nK = seg(t, 25.75, 26.25, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[24.4, 0.09], [25.95, 0.1]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#160f08" />
    <Vault t={t} p={[3.2, 0, -7.4]} s={0.8} burn={0.3} />
    <Bull p={[-5.0, 0, -3.6]} t={t} pose="shrug" s={0.72} />
    <Board p={[0, 12.55, -10.2]} w={13.6} bg="#160f08" frame="#ffd36a" lines={[{ t: "BURN IT?", s: 132, c: "#ffd36a" }, { t: "OR RELEASE IT?", s: 96, c: "#f5f7fa" }]} />
    {nK > 0.02 ? <group position={[0.8, 8.15, -9.4]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={11.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 116, c: "#ff9a8a" }, { t: "ADVICE", s: 116, c: "#ff9a8a" }]} /></group> : null}
  </>);
};
const CUTS = [0, 10, 16.92, 21.03, 24.35, 28.74];
export const MwV134: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#06201f">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1624" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#140f08" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#0d0a1e" trans="whip">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#100c08" trans="zoom">{(c) => <S5 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,200,110,.06)" />
    <Captions />
  </AbsoluteFill>);
};
