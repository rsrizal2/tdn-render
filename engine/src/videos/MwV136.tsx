// MW #136 — about $11B BTC+ETH options expired Deribit Christmas Day 25 Dec 2026, BTC settled $49,697.15
// Sources PlainBTC 25 Dec, TheQuietListenerNews 25 Dec, Criptos.ai/CryptoDailyWire 25-26 Dec 2026.
// 720x1280 30fps native, 1023 frames, 34.10s. Bull host, final NOT FINANCIAL ADVICE board uncovered.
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

/* Hero: giant blue vault coin with ring, spokes, coin stacks */
const Vault: React.FC<{ t: number; p?: V3; s?: number; open?: number }> = ({ t, p = [0, 0, -6], s = 1, open = 0 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.35, 0]} s={[7.6, 0.7, 3.4]} color="#12294d" line={2} />
    <Cyl p={[0, 4.1, -0.4]} rt={3.1} rb={3.1} h={1.1} color="#1652f0" line={3} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[open * 2.6, 4.1, 0.35]} rt={2.45} rb={2.45} h={0.55} color="#0b2a6b" line={3} rot={[Math.PI / 2, 0, open * 0.5]} />
    <Cyl p={[open * 2.6, 4.1, 0.72]} rt={0.85} rb={0.85} h={0.4} color="#ffd36a" line={2} rot={[Math.PI / 2, 0, t * 0.7]} />
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const a = (i / 6) * Math.PI * 2 + t * 0.25;
      return <Ball key={i} p={[open * 2.6 + Math.cos(a) * 1.55, 4.1 + Math.sin(a) * 1.55, 0.78]} r={0.24} color="#8ae8ff" ink={0.03} />;
    })}
    <CanvasPlane p={[open * 2.6, 4.1, 0.95]} s={[1.15, 1.15]} px={[160, 160]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#fff"; c.font = "900 118px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("C", W / 2, H / 2 + 6); }} />
    {[0, 1, 2].map((i) => <Cyl key={i} p={[-4.6, 0.3 + i * 0.52, 1.1]} rt={0.95 - i * 0.1} rb={0.95 - i * 0.1} h={0.46} color="#c9a227" line={2} />)}
    {[0, 1].map((i) => <Cyl key={i} p={[4.6, 0.3 + i * 0.52, 1.1]} rt={0.95 - i * 0.1} rb={0.95 - i * 0.1} h={0.46} color="#38b6d9" line={2} />)}
  </group>
);
/* Coins streaming in an arc from vault toward wallets */
const Stream: React.FC<{ t: number; n?: number }> = ({ t, n = 14 }) => (<>
  {Array.from({ length: n }, (_, i) => {
    const k = ((t * 0.55 + i / n) % 1);
    const x = lerp(-3.4, 4.6, k), y = 4.6 + Math.sin(k * Math.PI) * 2.4 - k * 2.2;
    return <Cyl key={i} p={[x, y, -4.6]} rt={0.34} rb={0.34} h={0.14} color={i % 3 ? "#ffd36a" : "#38b6d9"} line={1} rot={[Math.PI / 2, 0, t * 3 + i]} />;
  })}
</>);
/* Wallet boxes row */
const Wallets: React.FC<{ t: number; p?: V3 }> = ({ t, p = [0, 0, -5.4] }) => (
  <group position={p}>
    {[-4.8, -2.4, 0, 2.4, 4.8].map((x, i) => (
      <group key={i} position={[x, Math.abs(Math.sin(t * 2 + i)) * 0.16, 0]}>
        <Box p={[0, 0.85, 0]} s={[1.9, 1.7, 0.7]} color={i % 2 ? "#1a2a44" : "#0b2a6b"} line={2} />
        <Box p={[0.45, 0.85, 0.42]} s={[0.62, 0.5, 0.12]} color="#ffd36a" line={1} />
        <Ball p={[0.45, 0.85, 0.52]} r={0.11} color="#14141f" ink={0.01} />
      </group>
    ))}
  </group>
);
/* ETH diamond hero */
const Eth: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6], s = 1 }) => (
  <group position={p} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.9) * 0.35, 0]}>
    <Cyl p={[0, 5.2, 0]} rt={0.06} rb={1.9} h={3.4} color="#627eea" line={3} />
    <Cyl p={[0, 2.2, 0]} rt={1.9} rb={0.06} h={2.6} color="#3c4f9e" line={3} />
    <Box p={[0, 3.55, 0]} s={[3.9, 0.28, 3.9]} color="#8ae8ff" line={2} />
    {[0, 1, 2].map((i) => <Cyl key={i} p={[-3.9, 0.3 + i * 0.52, 1]} rt={0.9 - i * 0.1} rb={0.9 - i * 0.1} h={0.46} color="#ffd36a" line={2} />)}
    {[0, 1, 2, 3].map((i) => <Cyl key={i} p={[3.9, 0.3 + i * 0.52, 1]} rt={0.9 - i * 0.1} rb={0.9 - i * 0.1} h={0.46} color="#2fd46a" line={2} />)}
  </group>
);
/* Hero: giant rising chart bars + arrow coins */
const Bars: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[9.5, 0.6, 3.2]} color="#12294d" line={2} />
    {[1.6, 2.8, 4.4, 6.6].map((h, i) => (
      <group key={i}>
        <Box p={[-3.6 + i * 2.4, 0.6 + h / 2, 0]} s={[1.9, h, 1.9]} color={["#3a4458", "#c9a227", "#2fd46a", "#8affc1"][i]} line={2} />
        <Cyl p={[-3.6 + i * 2.4, 0.95 + h, 0.4]} rt={0.55} rb={0.55} h={0.22} color="#ffd36a" line={2} rot={[Math.PI / 2, 0, t * 2 + i]} />
      </group>
    ))}
    <CanvasPlane p={[3.6, 8.6, 0.6]} s={[2.6, 2.6]} px={[200, 200]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#fff"; c.font = "900 150px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("A", W / 2, H / 2 + 8); }} />
  </group>
);

/* Hero: giant orange BTC coin with ring + stacks */
const Btc: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.35, 0]} s={[7.6, 0.7, 3.4]} color="#2a1608" line={2} />
    <Cyl p={[0, 4.1, -0.4]} rt={3.1} rb={3.1} h={1.1} color="#f7931a" line={3} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 4.1, 0.35]} rt={2.5} rb={2.5} h={0.55} color="#c96a08" line={3} rot={[Math.PI / 2, 0, t * 0.4]} />
    {[0,1,2,3,4,5,6,7].map((i) => { const a = (i/8)*Math.PI*2 + t*0.3; return <Ball key={i} p={[Math.cos(a)*2.75, 4.1+Math.sin(a)*2.75, 0.75]} r={0.2} color="#ffd36a" ink={0.03} />; })}
    <CanvasPlane p={[0, 4.1, 0.95]} s={[2.2, 2.2]} px={[200, 200]} draw={(c, W, H) => { c.clearRect(0,0,W,H); c.fillStyle = "#fff"; c.font = "900 150px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("B", W/2, H/2+8); }} />
    {[0,1,2].map((i) => <Cyl key={i} p={[-4.6, 0.3+i*0.52, 1.1]} rt={0.95-i*0.1} rb={0.95-i*0.1} h={0.46} color="#ffd36a" line={2} />)}
    {[0,1].map((i) => <Cyl key={i} p={[4.6, 0.3+i*0.52, 1.1]} rt={0.95-i*0.1} rb={0.95-i*0.1} h={0.46} color="#627eea" line={2} />)}
  </group>
);

const K1: Key[] = [{ t: 0, pos: [0, 4.6, 16.3], look: [0, 4.8, -6], fov: 60 }, { t: 8.1, pos: [-1.2, 4.3, 13.4], look: [0, 4.8, -6], fov: 57 }];
const S1 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [2.0, 0.08], [7.4, 0.09]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#241203" />
  <Btc t={t} p={[1.3, 0, -6.4]} s={1.02} />
  <Bull p={[-4.7, 0, -3.6]} t={t} pose="point" s={0.85} />
  <Glow p={[0, 5, -6.8]} r={5} color="#f7931a" o={0.3} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#241203" frame="#f7931a" lines={[{ t: "$11 BILLION", s: 140, c: "#ffd36a" }, { t: "BITCOIN BETS DIED", s: 88, c: "#f5f7fa" }]} />
  {t > 5.6 ? <Sign p={[0, 9.6, -9.8]} s={[12.6, 1.1]} text="CHRISTMAS DAY · DERIBIT EXPIRY" bg="#101828" fg="#ffd36a" size={70} frame="#c9a227" /> : null}
</>);
const K2: Key[] = [{ t: 8.1, pos: [1.4, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 14.7, pos: [0, 4.2, 14.2], look: [0, 4.8, -6], fov: 56 }];
const S2 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K2} impacts={[[8.2, 0.09], [12.9, 0.1]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#0a2233" />
  <Box p={[-3.4, 2.4, -6.2]} s={[2.6, 4.8, 2.6]} color="#f7931a" line={2} />
  <Box p={[3.4, 3.6, -6.2]} s={[2.6, 7.2, 2.6]} color="#3a4458" line={2} />
  <Sign p={[-3.4, 5.5, -5]} s={[5.6, 0.95]} text="SETTLED $49,697" bg="#241203" fg="#ffd36a" size={60} frame="#f7931a" />
  <Sign p={[3.4, 7.9, -5]} s={[5.6, 0.95]} text="MAX PAIN $60,000" bg="#101828" fg="#f5f7fa" size={60} frame="#3a4458" />
  <Bull p={[5.2, 0, -3.8]} t={t} pose="down" s={0.82} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0a2233" frame="#e5233a" lines={[{ t: "$10,000+ BELOW", s: 116, c: "#ff9a8a" }, { t: "THE MAX PAIN LEVEL", s: 72, c: "#f5f7fa" }]} />
</>);
const K3: Key[] = [{ t: 14.7, pos: [-1.4, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 19.5, pos: [0.6, 4.2, 14.2], look: [0, 4.8, -6], fov: 56 }];
const S3 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K3} impacts={[[14.8, 0.09], [18.7, 0.11]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#1a0f14" />
  {["$50K","$60K","$80K","$100K","$120K"].map((x, i) => (
    <group key={i} position={[-4.8 + i * 2.4, 0, -6.4]}>
      <Box p={[0, 1.1 + i * 0.85, 0]} s={[2.0, 2.2 + i * 1.7, 2.0]} color={i % 2 ? "#3a4458" : "#5a2430"} line={2} />
      <Sign p={[0, 2.7 + i * 1.7, 1.2]} s={[2.3, 0.8]} text={x} bg="#101828" fg="#ff9a8a" size={64} frame="#e5233a" />
    </group>
  ))}
  <Bull p={[-5.2, 0, -3.8]} t={t} pose="shrug" s={0.82} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#1a0f14" frame="#e5233a" lines={[{ t: "PAID ZERO", s: 150, c: "#ff9a8a" }, { t: "EVERY BET ABOVE $50K-$120K", s: 62, c: "#f5f7fa" }]} />
</>);
const K4: Key[] = [{ t: 19.5, pos: [1.2, 4.6, 17.4], look: [0, 4.8, -6], fov: 60 }, { t: 25.7, pos: [0, 4.2, 14], look: [0, 4.8, -6], fov: 56 }];
const S4 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[19.6, 0.09], [23.5, 0.1]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#0d1230" />
  <Eth t={t} p={[0.8, 0, -6.6]} s={1.0} />
  <Bull p={[5.0, 0, -3.8]} t={t} pose="down" s={0.82} />
  <Glow p={[0, 5, -6.8]} r={5} color="#627eea" o={0.3} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0d1230" frame="#627eea" lines={[{ t: "ETH $1,572", s: 128, c: "#8ae8ff" }, { t: "MAX PAIN ~$1,750", s: 80, c: "#f5f7fa" }]} />
  {t > 22.4 ? <Sign p={[0, 9.6, -9.8]} s={[11.4, 1.0]} text="FAR BELOW MAX PAIN" bg="#101828" fg="#ff9a8a" size={74} frame="#e5233a" /> : null}
</>);
const K5: Key[] = [{ t: 25.7, pos: [-1.2, 4.6, 17.4], look: [0, 4.8, -6], fov: 60 }, { t: 29.8, pos: [0, 4.2, 14], look: [0, 4.8, -6], fov: 56 }];
const S5 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K5} impacts={[[25.8, 0.09], [28.3, 0.1]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#160f08" />
  <Vault t={t} p={[0.8, 0, -6.6]} s={1.0} open={clamp((t - 28.2) / 1.2)} />
  <Bull p={[5.0, 0, -3.8]} t={t} pose="shrug" s={0.82} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#160f08" frame="#e8a13a" lines={[{ t: "39-44% GONE", s: 126, c: "#ffd36a" }, { t: "OPEN INTEREST · ONE MORNING", s: 62, c: "#f5f7fa" }]} />
</>);
const K6: Key[] = [{ t: 29.8, pos: [0, 4.6, 17.8], look: [0, 4.8, -6], fov: 60 }, { t: 34.1, pos: [0, 4.2, 14.6], look: [0, 4.8, -6], fov: 56 }];
const S6 = ({ t }: Ctx) => {
  const nK = seg(t, 31.1, 31.6, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[29.9, 0.09], [31.2, 0.1]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#160f08" />
    <Btc t={t} p={[3.2, 0, -7.4]} s={0.78} />
    <Bull p={[-5.0, 0, -3.6]} t={t} pose="shrug" s={0.72} />
    <Board p={[0, 12.55, -10.2]} w={13.6} bg="#160f08" frame="#ffd36a" lines={[{ t: "RESET?", s: 128, c: "#ffd36a" }, { t: "OR WRECKAGE?", s: 96, c: "#f5f7fa" }]} />
    {nK > 0.02 ? <group position={[1.4, 7.6, -9.4]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={11.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 116, c: "#ff9a8a" }, { t: "ADVICE", s: 116, c: "#ff9a8a" }]} /></group> : null}
  </>);
};
const CUTS = [0, 8.1, 14.7, 19.5, 25.7, 29.8, 34.1];
export const MwV136: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#140c04">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#08121c" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#120a0e" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a0d24" trans="whip">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#100c08" trans="zoom">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#100c08" trans="zoom">{(c) => <S6 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,200,110,.06)" />
    <Captions />
  </AbsoluteFill>);
};
