// MW #146 — Strategy raised $300M Dec 21-27 2026, bought zero bitcoin (28 Dec 8-K): $242.6M STRC buyback + $57.4M cash; holdings 855,000 BTC avg $75,340 vs BTC ~$47,800 late Dec 29. One-week pause, no reason in filing. 720x1280 30fps, 1047f, 34.90s.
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

/* Hero: giant bitcoin coin, money sacks, red ZERO stamp */
const Coin: React.FC<{ t: number; p?: V3; s?: number; zero?: boolean }> = ({ t, p = [0, 0, -6.6], s = 1, zero = true }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#241a03" line={2} />
    <group position={[0, 4.9 + Math.sin(t * 1.8) * 0.14, 0]} rotation={[0, Math.sin(t * 0.9) * 0.22, 0]}>
      <Cyl p={[0, 0, 0]} rt={3.1} rb={3.1} h={0.7} color="#f7931a" line={3} rot={[Math.PI / 2, 0, 0]} />
      <Cyl p={[0, 0, 0.38]} rt={2.65} rb={2.65} h={0.18} color="#ffb84d" line={1} rot={[Math.PI / 2, 0, 0]} />
      <CanvasPlane p={[0, 0, 0.55]} s={[3.4, 3.4]} px={[320, 320]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#7a3c00"; c.font = "900 250px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("B", W / 2, H / 2 + 12); c.fillRect(W / 2 - 52, 18, 26, 60); c.fillRect(W / 2 + 26, 18, 26, 60); c.fillRect(W / 2 - 52, H - 78, 26, 60); c.fillRect(W / 2 + 26, H - 78, 26, 60); }} />
    </group>
    {zero ? <group position={[2.2, 1.7, 2.7]} rotation={[0, 0, -0.18]}>
      <Box p={[0, 0, 0]} s={[4.6, 1.7, 0.3]} color="#2a0f14" line={3} />
      <Sign p={[0, 0, 0.2]} s={[4.3, 1.4]} text="0 BOUGHT" bg="#2a0f14" fg="#ff9a8a" size={92} frame="#e5233a" />
    </group> : null}
    {[-3.9, 3.9].map((x, i) => (
      <group key={i} position={[x, 0.6, 1.7]}>
        <Ball p={[0, 0.95, 0]} r={1.05} color="#2e8b57" s={[1, 1.12, 0.9]} ink={0.04} />
        <Cyl p={[0, 2.25, 0]} rt={0.34} rb={0.5} h={0.5} color="#c9a227" line={2} />
        <CanvasPlane p={[0, 0.95, 0.98]} s={[1.3, 1.3]} px={[160, 160]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#eafff2"; c.font = "900 118px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("$", W / 2, H / 2 + 6); }} />
      </group>
    ))}
  </group>
);
/* Hero: $300M split — big STRC buyback bar vs cash bar, share certificates */
const Split: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.8], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#0a1a14" line={2} />
    <group position={[-2.7, 0, 0]}>
      <Box p={[0, 0.6 + 3.6, -0.4]} s={[3.4, 7.2, 1.8]} color="#2fd46a" line={3} />
      <Box p={[0, 8.15, -0.4]} s={[3.7, 0.5, 2.0]} color="#c9a227" line={2} />
      <Sign p={[0, 6.2, 0.65]} s={[3.2, 1.0]} text="$242.6M" bg="#06351a" fg="#8affc1" size={84} frame="#2fd46a" />
      <Sign p={[0, 4.9, 0.65]} s={[3.2, 0.95]} text="STRC" bg="#101828" fg="#f5f7fa" size={88} frame="#c9a227" />
      <Sign p={[0, 3.75, 0.65]} s={[3.2, 0.85]} text="BUYBACK" bg="#101828" fg="#ffd36a" size={72} frame="#c9a227" />
    </group>
    <group position={[2.9, 0, 0]}>
      <Box p={[0, 0.6 + 1.15, -0.4]} s={[3.4, 2.3, 1.8]} color="#38b6d9" line={3} />
      <Sign p={[0, 2.15, 0.65]} s={[3.2, 0.95]} text="$57.4M" bg="#0a2233" fg="#8ae8ff" size={84} frame="#38b6d9" />
      <Sign p={[0, 1.05, 0.65]} s={[3.2, 0.85]} text="CASH" bg="#101828" fg="#f5f7fa" size={80} frame="#38b6d9" />
    </group>
    {[-4.6, -3.4, 4.4].map((x, i) => (
      <group key={i} position={[x, 8.6 + Math.sin(t * 2 + i) * 0.16, 1.2]} rotation={[0, 0, (i - 1) * 0.14]}>
        <Box p={[0, 0, 0]} s={[2.2, 1.5, 0.16]} color="#f2ecdd" line={2} />
        <Sign p={[0, 0.25, 0.12]} s={[2.0, 0.7]} text="MSTR" bg="#f2ecdd" fg="#1d2a44" size={80} frame="#1d2a44" />
        <Sign p={[0, -0.45, 0.12]} s={[2.0, 0.55]} text="SHARE" bg="#f2ecdd" fg="#8a5a32" size={60} frame="#c9a227" />
      </group>
    ))}
    <Sign p={[0.1, 9.9, 0.6]} s={[6.4, 1.0]} text="DEC 21-27" bg="#241a03" fg="#ffd36a" size={84} frame="#f7931a" />
  </group>
);
/* Hero: SEC filing scroll with the zero line highlighted */
const Filing: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.8], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#141c2e" line={2} />
    <group position={[0.3, 5.2 + Math.sin(t * 1.6) * 0.1, 0]} rotation={[0, Math.sin(t * 0.8) * 0.07, 0.03]}>
      <Box p={[0, 0, 0]} s={[8.8, 7.6, 0.35]} color="#f2ecdd" line={3} />
      <Sign p={[0, 3.0, 0.24]} s={[7.4, 1.1]} text="FORM 8-K" bg="#f2ecdd" fg="#1d2a44" size={96} frame="#1d2a44" />
      <Sign p={[0, 1.85, 0.24]} s={[7.4, 0.85]} text="DECEMBER 28 FILING" bg="#f2ecdd" fg="#8a5a32" size={64} frame="#c9a227" />
      <Box p={[0, 0.55, 0.3]} s={[8.0, 1.9, 0.18]} color="#ffe27a" line={1} />
      <Sign p={[0, 0.95, 0.45]} s={[7.8, 0.8]} text="NO BITCOIN PURCHASES" bg="#ffe27a" fg="#a11222" size={66} frame="#e5233a" />
      <Sign p={[0, 0.1, 0.45]} s={[7.8, 0.8]} text="OR SALES THIS WEEK" bg="#ffe27a" fg="#a11222" size={66} frame="#e5233a" />
      <Sign p={[0, -1.55, 0.24]} s={[6.6, 0.9]} text="855,000 BTC HELD" bg="#241a03" fg="#ffd36a" size={76} frame="#f7931a" />
      <Sign p={[0, -2.75, 0.24]} s={[6.6, 0.9]} text="NO REASON GIVEN" bg="#101828" fg="#f5f7fa" size={72} frame="#38b6d9" />
    </group>
  </group>
);
/* Hero: 855K stack vs avg cost $75,340 vs BTC ~$47,800 Dec 29 */
const Stack: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p = [0, 0, -6.8], s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#101828" line={2} />
    <group position={[-3.0, 0, 0]}>
      {[0, 1, 2, 3, 4].map((i) => (
        <group key={i} position={[(i % 2 ? 0.35 : -0.35), 1.15 + i * 1.28, -0.3 + (i % 2) * 0.3]} rotation={[Math.PI / 2, 0, 0]}>
          <Cyl p={[0, 0, 0]} rt={1.55} rb={1.55} h={0.55} color={i % 2 ? "#ffb84d" : "#f7931a"} line={2} />
        </group>
      ))}
      <Sign p={[0, 8.6, 0.4]} s={[5.0, 1.05]} text="855,000 BTC" bg="#241a03" fg="#ffd36a" size={84} frame="#f7931a" />
    </group>
    <group position={[3.1, 0, 0]}>
      <Box p={[0, 0.6 + 3.4, -0.5]} s={[2.2, 6.8, 1.4]} color="#8a5a32" line={2} />
      <Sign p={[0, 7.85, 0.3]} s={[4.6, 0.95]} text="AVG $75,340" bg="#2a1a03" fg="#ffd36a" size={76} frame="#c9a227" />
      <Box p={[0, 0.6 + 2.15, 0.9]} s={[2.2, 4.3, 1.4]} color="#e5233a" line={2} />
      <Sign p={[0, 5.45, 1.7]} s={[4.8, 0.95]} text="BTC ~$47,800" bg="#2a0f14" fg="#ff9a8a" size={76} frame="#e5233a" />
      <Sign p={[0, 4.35, 1.7]} s={[4.4, 0.8]} text="LATE DEC 29" bg="#101828" fg="#f5f7fa" size={66} frame="#38b6d9" />
    </group>
  </group>
);
const K1: Key[] = [{ t: 0, pos: [0, 4.6, 16.6], look: [0, 4.8, -6], fov: 60 }, { t: 3.19, pos: [-1.2, 4.3, 13.8], look: [0, 4.8, -6], fov: 57 }];
const S1 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [1.87, 0.1]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#241a03" />
  <Coin t={t} p={[1.0, 0, -6.6]} s={1.0} />
  <Bull p={[-4.4, 0, -3.6]} t={t} pose="point" s={0.85} />
  <Glow p={[0, 5, -6.8]} r={5} color="#f7931a" o={0.32} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#241a03" frame="#f7931a" lines={[{ t: "$300M RAISED", s: 132, c: "#ffd36a" }, { t: "0 BITCOIN BOUGHT", s: 104, c: "#ff9a8a" }]} />
</>);
const K2: Key[] = [{ t: 3.19, pos: [1.4, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 16.07, pos: [0, 4.2, 14.2], look: [0, 4.8, -6], fov: 56 }];
const S2 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K2} impacts={[[3.3, 0.09], [8.12, 0.1], [13.21, 0.08]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#0a1a14" />
  <Split t={t} p={[-0.2, 0, -6.8]} s={1.0} />
  <Bull p={[4.9, 0, -3.8]} t={t} pose="point" s={0.72} />
  <Glow p={[0, 5, -6.8]} r={5} color="#2fd46a" o={0.24} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0a1a14" frame="#2fd46a" lines={[{ t: "WHERE DID IT GO?", s: 116, c: "#8affc1" }, { t: "STRC BUYBACK + CASH", s: 80, c: "#f5f7fa" }]} />
</>);
const K3: Key[] = [{ t: 16.07, pos: [-1.4, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 19.2, pos: [0.6, 4.2, 14.2], look: [0, 4.8, -6], fov: 56 }];
const S3 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K3} impacts={[[16.2, 0.1], [18.8, 0.08]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#141c2e" />
  <Filing t={t} p={[0.6, 0, -6.8]} s={1.0} />
  <Bull p={[-4.5, 0, -3.8]} t={t} pose="shrug" s={0.82} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#141c2e" frame="#e5233a" lines={[{ t: "THE FILING SAYS ZERO", s: 104, c: "#ff9a8a" }, { t: "NO PURCHASES. NO SALES.", s: 76, c: "#f5f7fa" }]} />
</>);
const K4: Key[] = [{ t: 19.2, pos: [1.2, 4.6, 17.4], look: [0, 4.8, -6], fov: 60 }, { t: 28.77, pos: [0, 4.2, 14], look: [0, 4.8, -6], fov: 56 }];
const S4 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[19.3, 0.1], [22.24, 0.08], [25.44, 0.1]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#0d1430" />
  <Stack t={t} p={[-0.2, 0, -6.8]} s={1.0} />
  <Bull p={[4.9, 0, -3.8]} t={t} pose="point" s={0.72} />
  <Glow p={[0, 5, -6.8]} r={5} color="#f7931a" o={0.24} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#0d1430" frame="#f7931a" lines={[{ t: "855,000 BTC HELD", s: 116, c: "#ffd36a" }, { t: "AVG $75,340 · BTC ~$47,800", s: 72, c: "#ff9a8a" }]} />
</>);
const K5: Key[] = [{ t: 28.77, pos: [0, 4.6, 17.8], look: [0, 4.8, -6], fov: 60 }, { t: 34.9, pos: [0, 4.2, 14.6], look: [0, 4.8, -6], fov: 56 }];
const S5 = ({ t }: Ctx) => {
  const nK = seg(t, 32.6, 33.1, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[28.9, 0.09], [32.6, 0.1]]} /><Lights warm="#ffe9c4" /><Set t={t} wall="#241a03" />
    <Coin t={t} p={[3.4, 0, -7.6]} s={0.78} zero={false} />
    <Bull p={[-4.4, 0, -3.6]} t={t} pose="shrug" s={0.72} />
    <Board p={[0, 12.55, -10.2]} w={13.6} bg="#241a03" frame="#f7931a" lines={[{ t: "ONE PAUSED WEEK", s: 116, c: "#ffd36a" }, { t: "SMART DEFENSE OR WARNING?", s: 68, c: "#f5f7fa" }]} />
    {nK > 0.02 ? <group position={[1.4, 7.6, -9.4]} scale={[nK, nK, 1]}><Board p={[0, 0, 0]} w={11.6} bg="#2a0f14" frame="#e5233a" lines={[{ t: "NOT FINANCIAL", s: 116, c: "#ff9a8a" }, { t: "ADVICE", s: 116, c: "#ff9a8a" }]} /></group> : null}
  </>);
};
const CUTS = [0, 3.19, 16.07, 19.2, 28.77, 34.9];
export const MwV146: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1a1203">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#08140e" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#0c1220" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#08102a" trans="whip">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#1a1203" trans="zoom">{(c) => <S5 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,180,80,.06)" />
    <Captions />
  </AbsoluteFill>);
};
