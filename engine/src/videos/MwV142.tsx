// MW #142 — Mt. Gox-linked wallets moved 34,358 BTC (~$1.66B) 28 Dec 2026 from 04:27 UTC,
// first move since 2 Jun 2026; Arkham labels, fresh unlabeled addresses, moved not sold.
// 720x1280 30fps native, 1047 frames, 34.90s. Bull host, final NOT FINANCIAL ADVICE board uncovered.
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

/* Hero: giant BTC coin + vault door + coin stacks (fg/mg/bg depth) */
const Coin: React.FC<{ p: V3; r?: number; t: number; spin?: number }> = ({ p, r = 1, t, spin = 2 }) => (<>
  <Cyl p={p} rt={r} rb={r} h={r * 0.28} color="#f7931a" line={2} rot={[Math.PI / 2, 0, t * spin]} />
  <Cyl p={[p[0], p[1], p[2] + r * 0.16]} rt={r * 0.78} rb={r * 0.78} h={0.06} color="#ffd36a" line={1} rot={[Math.PI / 2, 0, 0]} />
  <CanvasPlane p={[p[0], p[1], p[2] + r * 0.24]} s={[r * 1.1, r * 1.1]} px={[160, 160]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#7a3c08"; c.font = "900 118px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("B", W / 2, H / 2 + 6); }} />
</>);
const Vault: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.6], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#1a1206" line={2} />
    <Box p={[0, 4.1, -0.9]} s={[7.6, 7.6, 1.1]} color="#2a3448" line={3} />
    <Cyl p={[0, 4.1, -0.2]} rt={3.15} rb={3.15} h={0.55} color="#3a4458" line={3} rot={[Math.PI / 2, 0, t * 0.35]} />
    <Cyl p={[0, 4.1, 0.15]} rt={2.45} rb={2.45} h={0.3} color="#232c3e" line={2} rot={[Math.PI / 2, 0, 0]} />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = i * Math.PI / 4 + t * 0.35; return <Ball key={i} p={[Math.cos(a) * 2.85, 4.1 + Math.sin(a) * 2.85, 0.25]} r={0.24} color="#c9a227" ink={0.03} />; })}
    <Coin p={[0, 4.1, 0.55]} r={1.55} t={t} spin={1.4} />
    {[-5.2, 5.2].map((x, k) => [0, 1, 2, 3].map((i) => <Cyl key={`${k}-${i}`} p={[x, 0.85 + i * 0.52, 1.2]} rt={0.92 - i * 0.08} rb={0.92 - i * 0.08} h={0.46} color={i % 2 ? "#f7931a" : "#ffd36a"} line={2} />))}
    <Sign p={[0, 8.55, 0.2]} s={[6.4, 1.0]} text="MT. GOX VAULT" bg="#101828" fg="#ffd36a" size={72} frame="#f7931a" />
  </group>
);
/* Hero: two batch stacks leaving, 24,052 then 10,306 */
const Batches: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.6], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#0a1a24" line={2} />
    {[{ x: -2.9, n: 7, label: "24,052 BTC" }, { x: 2.9, n: 4, label: "10,306 BTC" }].map((b, k) => (
      <group key={k} position={[b.x, Math.abs(Math.sin(t * 1.8 + k * 1.7)) * 0.18, 0]}>
        {Array.from({ length: b.n }).map((_, i) => <Cyl key={i} p={[0, 0.9 + i * 0.62, 0]} rt={1.75 - i * 0.07} rb={1.75 - i * 0.07} h={0.55} color={i % 2 ? "#f7931a" : "#ffd36a"} line={2} />)}
        <Coin p={[0, 1.35 + b.n * 0.62, 0.5]} r={0.95} t={t} spin={2 + k} />
        <Sign p={[0, 8.35, 0.4]} s={[5.2, 1.05]} text={b.label} bg="#101828" fg={k ? "#8ae8ff" : "#ffd36a"} size={80} frame={k ? "#38b6d9" : "#f7931a"} />
      </group>
    ))}
    <Box p={[0, 3.4, 1.6]} s={[1.7, 0.55, 0.4]} color="#2fd46a" line={2} rot={[0, 0, Math.sin(t * 3) * 0.12]} />
  </group>
);
/* Hero: fresh unlabeled wallets with question marks */
const Wallets: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.6], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#140f24" line={2} />
    {[-4.4, -1.5, 1.5, 4.4].map((x, i) => (
      <group key={i} position={[x, Math.abs(Math.sin(t * 2 + i * 1.3)) * 0.22, i % 2 ? -0.5 : 0.5]}>
        <Box p={[0, 2.0, 0]} s={[2.55, 3.1, 0.95]} color={["#2a1a4a", "#123a4a", "#3a2a10", "#1a2a44"][i]} line={3} />
        <Box p={[0, 3.75, 0]} s={[2.2, 0.42, 0.8]} color="#f7931a" line={2} />
        <Box p={[0.55, 2.0, 0.55]} s={[1.25, 0.85, 0.12]} color="#101828" line={1} />
        <Ball p={[0.55, 2.0, 0.68]} r={0.16} color="#ffd36a" ink={0.02} />
        <Coin p={[-0.55, 2.55, 0.62]} r={0.52} t={t} spin={2.4} />
        <CanvasPlane p={[0, 5.15, 0.4]} s={[1.15, 1.15]} px={[128, 128]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#ff9a8a"; c.font = "900 104px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("?", W / 2, H / 2 + 4); }} />
      </group>
    ))}
    <Sign p={[0, 7.35, 0.2]} s={[9.6, 1.05]} text="FRESH · UNLABELED" bg="#101828" fg="#c9b8ff" size={74} frame="#7a5af8" />
  </group>
);

const K1: Key[] = [{ t: 0, pos: [0, 4.6, 16.6], look: [0, 4.8, -6], fov: 60 }, { t: 10.15, pos: [-1.2, 4.3, 13.4], look: [0, 4.8, -6], fov: 57 }];
const S1 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [2.5, 0.08], [5.5, 0.07], [8.6, 0.08]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#241503" />
  <Vault t={t} p={[1.1, 0, -6.6]} s={1.02} />
  <Bull p={[-4.4, 0, -3.6]} t={t} pose="point" s={0.85} />
  <Glow p={[0, 5, -6.8]} r={5} color="#f7931a" o={0.32} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#241503" frame="#f7931a" lines={[{ t: "34,358 BITCOIN", s: 128, c: "#ffd36a" }, { t: "MOVED · ABOUT $1.66B", s: 76, c: "#f5f7fa" }]} />
  {t > 5.4 ? <Sign p={[0, 9.6, -9.8]} s={[13.0, 1.1]} text="ARKHAM LABELS: MT. GOX · COLLAPSED 2014" bg="#101828" fg="#ffd36a" size={58} frame="#c9a227" /> : null}
</>);
const K2: Key[] = [{ t: 10.15, pos: [1.4, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 18.45, pos: [0, 4.2, 14.2], look: [0, 4.8, -6], fov: 56 }];
const S2 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K2} impacts={[[10.25, 0.09], [15.5, 0.1], [16.5, 0.08]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#0a1a24" />
  <Batches t={t} p={[0.7, 0, -6.8]} s={1.0} />
  <Bull p={[4.5, 0, -3.8]} t={t} pose="point" s={0.82} />
  <Glow p={[0, 5, -6.8]} r={5} color="#38b6d9" o={0.26} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0a1a24" frame="#38b6d9" lines={[{ t: "04:27 UTC · DEC 28", s: 112, c: "#8ae8ff" }, { t: "TWO BATCHES LEFT", s: 84, c: "#f5f7fa" }]} />
</>);
const K3: Key[] = [{ t: 18.45, pos: [-1.4, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 26.0, pos: [0.6, 4.2, 14.2], look: [0, 4.8, -6], fov: 56 }];
const S3 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K3} impacts={[[18.6, 0.09], [21.4, 0.1], [24.2, 0.08]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#140f24" />
  <Wallets t={t} p={[0.6, 0, -6.8]} s={1.0} />
  <Bull p={[-4.5, 0, -3.8]} t={t} pose="shrug" s={0.82} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#140f24" frame="#7a5af8" lines={[{ t: t < 21.32 ? "FIRST MOVE SINCE JUN 2" : "MOVED, NOT SOLD", s: 104, c: "#c9b8ff" }, { t: t < 21.32 ? "MT. GOX WALLETS WAKE" : "NO NAME ON THE RECEIVERS", s: 68, c: "#f5f7fa" }]} />
</>);
const K4: Key[] = [{ t: 26.0, pos: [1.2, 4.6, 17.4], look: [0, 4.8, -6], fov: 60 }, { t: 30.29, pos: [0, 4.2, 14], look: [0, 4.8, -6], fov: 56 }];
const S4 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[26.1, 0.09], [27.0, 0.08], [28.4, 0.09]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#0d2a1a" />
  <Vault t={t} p={[0.7, 0, -6.8]} s={0.96} />
  <Bull p={[4.5, 0, -3.8]} t={t} pose="shrug" s={0.82} />
  <Glow p={[0, 5, -6.8]} r={5} color="#2fd46a" o={0.26} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0d2a1a" frame="#2fd46a" lines={[{ t: "NO EXCHANGE SALE SIGN", s: 92, c: "#8affc1" }, { t: "TRUSTEE: NO PURPOSE STATED", s: 64, c: "#f5f7fa" }]} />
</>);
const K5: Key[] = [{ t: 30.29, pos: [0, 4.6, 17.8], look: [0, 4.8, -6], fov: 60 }, { t: 34.9, pos: [0, 4.2, 14.6], look: [0, 4.8, -6], fov: 56 }];
const S5 = ({ t }: Ctx) => {
  const nK = seg(t, 32.7, 33.2, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[30.4, 0.09], [32.9, 0.1]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#241503" />
    <Wallets t={t} p={[3.4, 0, -7.6]} s={0.72} />
    <Bull p={[-4.4, 0, -3.6]} t={t} pose="shrug" s={0.72} />
    <Board p={[0, 12.55, -10.2]} w={13.6} bg="#241503" frame="#f7931a" lines={[{ t: "REPAYMENT?", s: 120, c: "#ffd36a" }, { t: "RESHUFFLE, OR ELSE?", s: 80, c: "#f5f7fa" }]} />
    {nK > 0.02 ? <group position={[1.4, 7.6, -9.4]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={11.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 116, c: "#ff9a8a" }, { t: "ADVICE", s: 116, c: "#ff9a8a" }]} /></group> : null}
  </>);
};
const CUTS = [0, 10.15, 18.45, 26.0, 30.29, 34.9];
export const MwV142: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#140c04">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#08121c" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#0e0a1c" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#081a10" trans="whip">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#140c04" trans="zoom">{(c) => <S5 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,200,110,.06)" />
    <Captions />
  </AbsoluteFill>);
};
