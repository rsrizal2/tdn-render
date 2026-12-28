// TDN #139 — Avengers: Doomsday estimated $1.545B global in 12 days, 27 Dec 2026 estimates
// Sources EW/Rentrak + Boxoffice Pro + TheWrap + ScreenRant/Variety.
// Generic superhero stand-ins only: no logos, emblems, faces, likeness.
// 720x1280 30fps native, 1879 frames, 62.63s.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, seg, lerp, clamp, V3 } from "../style/kit";
import { Glow } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const opA: Look = { skin: "#f2c894", body: "#1d4a9a", outfit: "shirt", shirt: "#1d4a9a", hair: "short", hairColor: "#2a1a12", shoe: "#101828" };
const opB: Look = { skin: "#8a5a3a", body: "#c8a21d", outfit: "shirt", shirt: "#c8a21d", hair: "short", hairColor: "#14141c", shoe: "#f5f7fa" };
const opC: Look = { skin: "#d9a06a", body: "#14663a", outfit: "shirt", shirt: "#14663a", hair: "long", hairColor: "#3a1a0a", shoe: "#101828" };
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
const Strip: React.FC<{ text: string; bg: string; fg: string; frame: string }> = ({ text, bg, fg, frame }) => (
  <CanvasPlane p={[0, 0, 0]} s={[9.2, 1.1]} px={[1280, 140]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    let fs = 92; c.font = `900 ${fs}px Inter, Arial`;
    const tw = c.measureText(text).width; if (tw > W - 56) { fs = Math.floor(fs * (W - 56) / tw); c.font = `900 ${fs}px Inter, Arial`; }
    c.fillStyle = fg; c.fillText(text, W / 2, H / 2 + 2);
  }} />
);

/* Cinema night: stars, marquee bulbs, floor */
const Sky: React.FC<{ t: number }> = ({ t }) => (<>
  <Stars p={[0, 11, -12]} s={[30, 12]} t={t} />
  <Ball p={[7.5, 10.5, -11]} r={0.9} color="#f5f0d8" />
  <Glow p={[7.5, 10.5, -10.5]} r={2.1} color="#ffe9c4" o={0.4} />
  <Box p={[0, -1.5, -4]} s={[32, 0.5, 15]} color="#14102a" line={0} />
  <Box p={[0, -1.22, -2]} s={[32, 0.08, 0.4]} color="#ffd36a" line={0} />
  {Array.from({ length: 14 }, (_, i) => (
    <Ball key={i} p={[-8.5 + i * 1.3, 9.6 + Math.sin(t * 2 + i) * 0.08, -9.5]} r={0.14} color={i % 2 ? "#ffd36a" : "#ff5a4a"} />
  ))}
  {Array.from({ length: 18 }, (_, i) => {
    const k = ((t * 0.12 + i / 18) % 1);
    return <Ball key={i} p={[-7 + (i * 0.83) % 14, 10 - k * 11, -5 - (i % 3)]} r={0.08} color="#ffe9c4" />;
  })}
</>);
/* Generic caped hero stand-in: cape, suit panels, mask band, NO emblem/logo/face likeness */
const Hero: React.FC<{ p: V3; s?: number; t: number; suit?: string; cape?: string }> = ({ p, s = 1, t, suit = "#1d4a9a", cape = "#c8102e" }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.6) * 0.16, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.5) * 0.16, Math.sin(t * 0.7) * 0.03]}>
    <Box p={[0, 0.4, -0.55]} s={[2.6, 4.6, 0.18]} color={cape} line={2} rot={[0.12, 0, Math.sin(t * 1.8) * 0.05]} />
    <Box p={[-0.95, 0.2, -0.42]} s={[0.7, 4.0, 0.14]} color={cape} line={1} rot={[0.1, 0, 0.16 + Math.sin(t * 2.1) * 0.05]} />
    <Box p={[0.95, 0.2, -0.42]} s={[0.7, 4.0, 0.14]} color={cape} line={1} rot={[0.1, 0, -0.16 - Math.sin(t * 2.1) * 0.05]} />
    <Box p={[0, 0.9, 0]} s={[1.7, 2.5, 0.85]} color={suit} line={2} />
    <Box p={[0, 1.55, 0.46]} s={[1.25, 0.85, 0.1]} color="#ffd36a" line={1} />
    <Box p={[0, 0.75, 0.46]} s={[1.45, 0.28, 0.1]} color="#101828" line={0} />
    <Box p={[0, -0.15, 0.46]} s={[1.5, 0.32, 0.1]} color="#ffd36a" line={1} />
    <Ball p={[0, 2.75, 0]} r={0.72} color="#f2c894" s={[0.92, 1.05, 0.92]} />
    <Box p={[0, 2.92, 0.55]} s={[1.15, 0.34, 0.22]} color="#101828" line={1} />
    <Box p={[-0.28, 2.92, 0.68]} s={[0.3, 0.13, 0.05]} color="#8ae8ff" line={0} />
    <Box p={[0.28, 2.92, 0.68]} s={[0.3, 0.13, 0.05]} color="#8ae8ff" line={0} />
    <Box p={[-1.25, 1.35, 0.1]} s={[0.62, 1.9, 0.62]} color={suit} line={2} rot={[0, 0, 0.75 + Math.sin(t * 1.7) * 0.08]} />
    <Box p={[1.25, 1.35, 0.1]} s={[0.62, 1.9, 0.62]} color={suit} line={2} rot={[0, 0, -0.75 - Math.sin(t * 1.7) * 0.08]} />
    <Ball p={[-1.95, 2.15, 0.2]} r={0.36} color="#f2c894" />
    <Ball p={[1.95, 2.15, 0.2]} r={0.36} color="#f2c894" />
    <Box p={[-0.48, -1.55, 0]} s={[0.68, 2.0, 0.68]} color={suit} line={2} rot={[0, 0, 0.1]} />
    <Box p={[0.48, -1.55, 0]} s={[0.68, 2.0, 0.68]} color={suit} line={2} rot={[0, 0, -0.1]} />
    <Box p={[-0.62, -2.65, 0.18]} s={[0.8, 0.34, 1.05]} color="#101828" line={1} />
    <Box p={[0.62, -2.65, 0.18]} s={[0.8, 0.34, 1.05]} color="#101828" line={1} />
    <Glow p={[0, 1.2, 1.1]} r={2.2} color="#8ae8ff" o={0.35} />
  </group>
);
/* Coin tower / money stack hero */
const Coins: React.FC<{ p: V3; s?: number; t: number; h?: number }> = ({ p, s = 1, t, h = 7 }) => (
  <group position={p} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.45) * 0.14, 0]}>
    {Array.from({ length: h }, (_, i) => (
      <Cyl key={i} p={[Math.sin(i * 1.7) * 0.16, i * 0.42, 0]} rt={1.25 - i * 0.045} h={0.36} color={i % 2 ? "#ffd36a" : "#e8a81d"} line={1} />
    ))}
    <Ball p={[0, h * 0.42 + 0.55 + Math.abs(Math.sin(t * 2.2)) * 0.25, 0.4]} r={0.62} color="#ffd36a" s={[1, 1, 0.4]} />
    <Glow p={[0, h * 0.25, 1]} r={1.8} color="#ffd36a" o={0.4} />
  </group>
);
/* Globe hero */
const Globe: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.2) * 0.14, p[2]]} scale={[s, s, s]} rotation={[0.18, t * 0.35, 0.1]}>
    <Ball p={[0, 0, 0]} r={2.3} color="#1d6ab0" />
    <Ball p={[-0.9, 0.8, 1.85]} r={0.85} color="#38d97a" s={[1.2, 0.8, 0.4]} />
    <Ball p={[1.0, -0.5, 1.9]} r={0.7} color="#38d97a" s={[0.9, 1.1, 0.4]} />
    <Ball p={[0.2, 1.5, 1.75]} r={0.5} color="#f5f0d8" s={[1.3, 0.6, 0.4]} />
    <Cyl p={[0, 0, 0]} rt={2.55} h={0.09} color="#ffd36a" line={0} rot={[Math.PI / 2.4, 0.4, 0]} />
    <Glow p={[0, 0, 1.4]} r={2.0} color="#8ae8ff" o={0.35} />
  </group>
);
/* Cinema screen hero */
const Screen: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={p} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.4) * 0.07, 0]}>
    <Box p={[0, 0, 0]} s={[6.4, 4.4, 0.4]} color="#101828" line={2} />
    <Box p={[0, 0, 0.24]} s={[5.9, 3.9, 0.1]} color="#f5f0d8" line={0} />
    <Box p={[0, 0.5, 0.32]} s={[5.9, 2.2, 0.06]} color="#2a4a8c" line={0} />
    <Ball p={[-1.5, 0.9, 0.4]} r={0.75} color="#ffd36a" s={[1, 1, 0.3]} />
    {Array.from({ length: 7 }, (_, i) => <Box key={i} p={[-2.4 + i * 0.8, -1.25, 0.36]} s={[0.55, 0.85, 0.08]} color="#7a1020" line={1} />)}
    {Array.from({ length: 12 }, (_, i) => <Ball key={i} p={[-3.0 + i * 0.55, 2.42, 0.3]} r={0.13} color={i % 2 ? "#ffd36a" : "#ff5a4a"} />)}
    <Glow p={[0, 0.4, 1]} r={2.4} color="#ffe9c4" o={0.35} />
  </group>
);
/* Trophy hero */
const Trophy: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.5) * 0.13, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.55) * 0.18, 0]}>
    <Cyl p={[0, 1.5, 0]} rt={1.55} rb={0.85} h={2.1} color="#ffd36a" line={2} />
    <Cyl p={[0, 2.62, 0]} rt={1.62} h={0.24} color="#e8a81d" line={1} />
    <Box p={[-1.75, 1.75, 0]} s={[0.32, 1.25, 0.32]} color="#e8a81d" line={1} rot={[0, 0, 0.35]} />
    <Box p={[1.75, 1.75, 0]} s={[0.32, 1.25, 0.32]} color="#e8a81d" line={1} rot={[0, 0, -0.35]} />
    <Cyl p={[0, 0.15, 0]} rt={0.42} h={0.85} color="#c88a1d" line={1} />
    <Box p={[0, -0.5, 0]} s={[2.3, 0.55, 1.5]} color="#101828" line={2} />
    <Ball p={[0, 1.65, 1.15]} r={0.52} color="#f5f7fa" s={[1, 1, 0.35]} />
    <Glow p={[0, 1.7, 1]} r={1.9} color="#ffd36a" o={0.45} />
  </group>
);
const Crowd: React.FC<{ f: number }> = ({ f }) => (<>
  <Person p={[-6.1, -1.15, -3.2]} h={3.6} look={opB} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
  <Person p={[6.2, -1.15, -3.2]} h={3.6} look={opC} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [-1, 0.4], lookX: -0.5 }} />
</>);
/* S1 0-8.39 HOOK $1.545B in 12 days, still not number one */
const K1: Key[] = [{ t: 0, pos: [0, 4.8, 16.5], look: [0, 4.9, -6], fov: 60 }, { t: 8.39, pos: [0, 4.4, 13.4], look: [0, 4.9, -6], fov: 56 }];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 6.6, 7.1, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [3.7, 0.1], [6.7, 0.1]]} /><Lights warm="#ffe9c4" /><Sky t={t} />
    <Hero p={[0, 3.9, -6.2]} s={1.35} t={t} />
    <Coins p={[-4.8, -1.0, -5.4]} s={1.05} t={t} h={9} />
    <Coins p={[4.8, -1.0, -5.6]} s={0.9} t={t} h={7} />
    <Crowd f={f} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#0a0618" frame="#ffd36a" lines={[{ t: "$1.545 BILLION", s: 126, c: "#ffd36a" }, { t: "AVENGERS: DOOMSDAY · 12 DAYS", s: 68, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="ESTIMATED — AND STILL NOT No.1?" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S2 8.39-18.06 Christmas weekend $118M + $144.6M estimates */
const K2: Key[] = [{ t: 8.39, pos: [-1.4, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 18.06, pos: [0.8, 4.4, 14.2], look: [0, 4.9, -6], fov: 56 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 14.9, 15.4, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[8.5, 0.09], [12.5, 0.1], [15.0, 0.1]]} /><Lights warm="#ffd9c4" /><Sky t={t} />
    <Screen p={[-2.6, 4.6, -6.6]} s={1.15} t={t} />
    <Globe p={[4.3, 4.4, -6.0]} s={1.05} t={t} />
    <Coins p={[0.4, -1.0, -4.8]} s={0.85} t={t} h={6} />
    <Crowd f={f} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#8ae8ff" lines={[{ t: "CHRISTMAS WEEKEND", s: 88, c: "#f5f7fa" }, { t: "$118M NORTH AMERICA", s: 92, c: "#ffd36a" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="+ $144.6M INTERNATIONAL (EST.)" bg="#0a2018" fg="#8affc0" frame="#38d97a" /></group> : null}
  </>);
};
/* S3 18.06-23.95 steep 68% drop from record $365M opening */
const K3: Key[] = [{ t: 18.06, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 23.95, pos: [0, 4.3, 14.2], look: [0, 4.9, -6], fov: 55 }];
const S3 = ({ t, f }: Ctx) => {
  const drop = seg(t, 19.2, 22.6);
  const bK = seg(t, 21.6, 22.1, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[18.2, 0.1], [20.0, 0.1], [22.4, 0.1]]} /><Lights warm="#cfe8ff" /><Sky t={t} />
    <Coins p={[-3.8, -1.0, -6.0]} s={1.15} t={t} h={11} />
    <group position={[2.6, 7.6 - drop * 3.6, -5.8]} rotation={[0, 0, -0.65]}>
      <Box p={[0, 0, 0]} s={[4.6, 0.55, 0.4]} color="#ff5a4a" line={2} />
      <Box p={[2.55, 0, 0]} s={[1.15, 1.15, 0.42]} color="#c8102e" line={2} rot={[0, 0, Math.PI / 4]} />
    </group>
    <Hero p={[4.9, 2.4, -6.4]} s={0.95} t={t} suit="#3a2a6a" cape="#101828" />
    <Crowd f={f} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#1a0608" frame="#ff5a4a" lines={[{ t: "DOWN 68%", s: 138, c: "#ff9a8a" }, { t: "FROM A RECORD OPENING", s: 72, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="RECORD OPENING: $365 MILLION" bg="#2a0e14" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S4 23.95-34.2 stayed No.1, $637M domestic, second biggest 2026 */
const K4: Key[] = [{ t: 23.95, pos: [1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 34.2, pos: [0, 4.4, 14.2], look: [0, 4.9, -6], fov: 56 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 29.8, 30.3, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[24.1, 0.1], [27.0, 0.09], [29.9, 0.1]]} /><Lights warm="#ffe9c4" /><Sky t={t} />
    <Trophy p={[0, 2.2, -6.2]} s={1.55} t={t} />
    <Hero p={[-4.7, 3.2, -6.0]} s={1.0} t={t} />
    <Screen p={[4.9, 4.6, -7.0]} s={0.8} t={t} />
    <Crowd f={f} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#ffd36a" lines={[{ t: "STILL No.1", s: 138, c: "#ffd36a" }, { t: "AHEAD OF EVERY HOLIDAY RELEASE", s: 60, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="$637M DOMESTIC · No.2 OF 2026 (EST.)" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group> : null}
  </>);
};
/* S5 34.2-43.4 twist: Spider-Man $968M at home */
const K5: Key[] = [{ t: 34.2, pos: [-1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 43.4, pos: [0.4, 4.4, 14.2], look: [0, 4.9, -6], fov: 56 }];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 39.6, 40.1, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[34.35, 0.1], [37.2, 0.1], [39.7, 0.1]]} /><Lights warm="#ffd9c4" /><Sky t={t} />
    <Hero p={[2.8, 3.9, -6.2]} s={1.3} t={t} suit="#a81e2e" cape="#1d4a9a" />
    <Coins p={[-3.9, -1.0, -5.6]} s={1.15} t={t} h={12} />
    {Array.from({ length: 6 }, (_, i) => (
      <Box key={i} p={[-5.5 + i * 0.55, 8.6 - i * 0.32, -7.5]} s={[0.07, 3.4, 0.05]} color="#f5f7fa" line={0} rot={[0, 0, 0.7 - i * 0.22]} />
    ))}
    <Crowd f={f} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#1a0608" frame="#ff5a4a" lines={[{ t: "THE TWIST: $968M", s: 112, c: "#ff9a8a" }, { t: "SPIDER-MAN: BRAND NEW DAY", s: 66, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="NEVER REACHED AT HOME BEFORE" bg="#2a0e14" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S6 43.4-53.36 record opening, $1.5B, chasing stablemate */
const K6: Key[] = [{ t: 43.4, pos: [0, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 53.36, pos: [0, 4.3, 13.9], look: [0, 5, -6], fov: 55 }];
const S6 = ({ t, f }: Ctx) => {
  const chase = seg(t, 43.6, 52.8);
  const bK = seg(t, 49.8, 50.3, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[43.55, 0.1], [46.4, 0.1], [49.9, 0.1]]} /><Lights warm="#ffe9c4" /><Sky t={t} />
    <Hero p={[-3.4 + chase * 1.7, 3.7, -6.0]} s={1.2} t={t} />
    <Hero p={[3.9, 4.1, -6.6]} s={1.2} t={t} suit="#a81e2e" cape="#1d4a9a" />
    <Globe p={[0.2, 7.9, -8.2]} s={0.72} t={t} />
    <Crowd f={f} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#0a0618" frame="#ffd36a" lines={[{ t: "BIGGEST HOME OPENING EVER", s: 72, c: "#f5f7fa" }, { t: "STILL CHASING ITS STABLEMATE", s: 68, c: "#ffd36a" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="$1.5 BILLION IN UNDER TWO WEEKS" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group> : null}
  </>);
};
/* S7 53.36-62.63 payoff: $331M gap, record breaker or runner up */
const K7: Key[] = [{ t: 53.36, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 62.63, pos: [0, 4.3, 13.8], look: [0, 4.9, -6], fov: 55 }];
const S7 = ({ t, f }: Ctx) => {
  const qK = seg(t, 59.6, 60.1, Easing.out(Easing.back(1.8)));
  const brandK = seg(t, 61.55, 62.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[53.5, 0.1], [56.6, 0.1], [59.7, 0.09]]} /><Lights warm="#ffe9c4" /><Sky t={t} />
    <Coins p={[-3.9, -1.0, -5.8]} s={1.05} t={t} h={8} />
    <Coins p={[3.9, -1.0, -5.8]} s={1.2} t={t} h={12} />
    <Trophy p={[0, 2.6, -6.6]} s={1.35} t={t} />
    <Crowd f={f} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#ffd36a" lines={[{ t: "A $331M GAP", s: 126, c: "#ffd36a" }, { t: "CAN THE HOLIDAYS CLOSE IT?", s: 70, c: "#f5f7fa" }]} />
    {qK > 0.02 && t < 61.55 ? <group position={[0, 8.5, -3.2]} scale={[qK, qK, 1]}><Strip text="RECORD BREAKER, OR RUNNER-UP?" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[brandK, brandK, 1]}><Strip text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 8.39, 18.06, 23.95, 34.2, 43.4, 53.36, 62.63];
export const TdnV139: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a0618">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#081426" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#1a0608" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#081426" trans="zoom">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#1a0608" trans="whip">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a0618" trans="flash">{(c) => <S6 {...c} />}</Scene>
    <Scene start={CUTS[6]} end={CUTS[7]} bg="#081426" trans="zoom">{(c) => <S7 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,210,110,.05)" />
    <Captions />
  </AbsoluteFill>);
};
