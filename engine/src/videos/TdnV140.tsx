// TDN #140 — Finland shot down Russian Kh-101 cruise missile, confirmed 27 Dec 2026
// Sources Reuters 28 Dec + CNN 25 Dec 2026. "Finland says/confirmed" framing;
// Russian intent unknown, no deliberate-attack claim. Generic jet/missile, no logos.
// 720x1280 30fps native, 1872 frames, 62.4s.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, seg, lerp, clamp, V3 } from "../style/kit";
import { Glow } from "../style/props";
import { Cam, Key } from "../style/extra";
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#0a1830", frame = "#8ae8ff" }) => (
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
const Pine: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[0, 0.5, 0]} rt={0.16} h={1.0} color="#4a2f18" line={1} />
    <Cyl p={[0, 1.7, 0]} rt={0.08} rb={1.15} h={2.0} color="#14532e" line={2} />
    <Cyl p={[0, 2.9, 0]} rt={0.06} rb={0.85} h={1.7} color="#1a6b3c" line={2} />
    <Cyl p={[0, 3.95, 0]} rt={0.04} rb={0.55} h={1.4} color="#14532e" line={2} />
    <Ball p={[0, 4.55, 0]} r={0.3} color="#ffffff" s={[1, 0.55, 1]} />
  </group>
);
/* Snowy central-Finland world: drifts, pine forest depth, falling snow, low sun */
const Snow: React.FC<{ t: number }> = ({ t }) => (<>
  <Ball p={[-8, 10.8, -12]} r={1.15} color="#ffe9c4" />
  <Glow p={[-8, 10.8, -11.4]} r={2.6} color="#ffd9a0" o={0.45} />
  <Box p={[0, -1.6, -4]} s={[34, 0.6, 16]} color="#eef4fb" line={0} />
  <Box p={[0, -1.28, -9.5]} s={[34, 0.5, 3]} color="#dbe8f5" line={0} />
  {[-9.5, -7.2, -4.8, 5.2, 7.6, 9.8].map((x, i) => <Pine key={i} p={[x, -1.3, -8.6 - (i % 2) * 1.2]} s={1.15 + (i % 3) * 0.22} />)}
  {[-8.6, 8.8].map((x, i) => <Pine key={`f${i}`} p={[x, -1.3, -3.4]} s={1.5} />)}
  {Array.from({ length: 7 }, (_, i) => (
    <Ball key={`d${i}`} p={[-7.5 + i * 2.5, -1.32, -2.6 - (i % 3) * 1.5]} r={0.85} color="#ffffff" s={[1.6, 0.32, 1]} />
  ))}
  {Array.from({ length: 22 }, (_, i) => {
    const k = ((t * 0.07 + i / 22) % 1);
    return <Ball key={`s${i}`} p={[-7.5 + (i * 0.71) % 15 + Math.sin(t * 1.2 + i) * 0.35, 10.5 - k * 12, -4.5 - (i % 4)]} r={0.085} color="#ffffff" />;
  })}
</>);
/* Generic fighter jet hero, no logos/markings of any real unit */
const Jet: React.FC<{ p: V3; s?: number; t: number; tilt?: number }> = ({ p, s = 1, t, tilt = 0 }) => (
  <group position={[p[0] + Math.sin(t * 0.9) * 0.18, p[1] + Math.sin(t * 1.7) * 0.1, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.45) * 0.1, tilt + Math.sin(t * 0.8) * 0.025]}>
    <Cyl p={[0, 0, 0]} rt={0.58} rb={0.72} h={6.4} color="#7d8ea3" line={2} rot={[0, 0, Math.PI / 2]} />
    <Cyl p={[3.85, 0, 0]} rt={0.04} rb={0.58} h={1.5} color="#5d6f85" line={2} rot={[0, 0, -Math.PI / 2]} />
    <Ball p={[1.55, 0.52, 0]} r={0.62} color="#123a5a" s={[2.1, 0.72, 0.9]} />
    <Ball p={[1.75, 0.68, 0.18]} r={0.4} color="#8ae8ff" s={[1.7, 0.5, 0.6]} />
    {[-1.9, -0.4, 1.0].map((x, i) => <Cyl key={i} p={[x, 0, 0]} rt={0.66 - i * 0.03} h={0.14} color="#46566b" line={0} rot={[0, 0, Math.PI / 2]} />)}
    <Box p={[-0.7, -0.12, 1.85]} s={[2.5, 0.16, 3.1]} color="#64788f" line={2} rot={[0, 0.42, 0]} />
    <Box p={[-0.7, -0.12, -1.85]} s={[2.5, 0.16, 3.1]} color="#55697f" line={2} rot={[0, -0.42, 0]} />
    <Box p={[-2.85, 0.95, 0.42]} s={[1.5, 1.7, 0.16]} color="#64788f" line={2} rot={[0, 0, 0.35]} />
    <Box p={[-2.85, 0.95, -0.42]} s={[1.5, 1.7, 0.16]} color="#55697f" line={2} rot={[0, 0, 0.35]} />
    <Box p={[-2.95, -0.15, 1.35]} s={[1.5, 0.14, 2.0]} color="#64788f" line={2} rot={[0, 0.3, 0]} />
    <Box p={[-2.95, -0.15, -1.35]} s={[1.5, 0.14, 2.0]} color="#55697f" line={2} rot={[0, -0.3, 0]} />
    <Box p={[0.45, -0.62, 0.72]} s={[2.0, 0.62, 0.7]} color="#46566b" line={2} />
    <Box p={[0.45, -0.62, -0.72]} s={[2.0, 0.62, 0.7]} color="#3c4c60" line={2} />
    <Cyl p={[-3.35, 0, 0.34]} rt={0.34} h={0.5} color="#2a3442" line={1} rot={[0, 0, Math.PI / 2]} />
    <Cyl p={[-3.35, 0, -0.34]} rt={0.34} h={0.5} color="#2a3442" line={1} rot={[0, 0, Math.PI / 2]} />
    <Glow p={[-3.85, 0, 0]} r={0.95} color="#ffb35c" o={0.55} />
    <Box p={[2.6, 0.18, 0.56]} s={[1.3, 0.14, 0.06]} color="#d8e4f0" line={0} />
    <Box p={[-1.2, 0.3, 0.62]} s={[0.9, 0.3, 0.06]} color="#1d4a9a" line={0} />
  </group>
);
/* Generic cruise-missile hero */
const Missile: React.FC<{ p: V3; s?: number; t: number; tilt?: number; glow?: boolean }> = ({ p, s = 1, t, tilt = 0, glow = true }) => (
  <group position={p} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.5) * 0.08, tilt]}>
    <Cyl p={[0, 0, 0]} rt={0.52} h={5.6} color="#9aa5ad" line={2} rot={[0, 0, Math.PI / 2]} />
    <Ball p={[2.85, 0, 0]} r={0.52} color="#7d8891" s={[1.5, 1, 1]} />
    {[-2.0, -0.6, 0.9, 2.1].map((x, i) => <Cyl key={i} p={[x, 0, 0]} rt={0.55} h={0.16} color={i === 2 ? "#c8102e" : "#5d686f"} line={0} rot={[0, 0, Math.PI / 2]} />)}
    <Box p={[-0.2, 0, 1.05]} s={[1.7, 0.12, 1.7]} color="#7d8891" line={2} rot={[0, 0.35, 0]} />
    <Box p={[-0.2, 0, -1.05]} s={[1.7, 0.12, 1.7]} color="#6b767f" line={2} rot={[0, -0.35, 0]} />
    <Box p={[-2.75, 0.78, 0]} s={[1.0, 1.25, 0.13]} color="#7d8891" line={2} rot={[0, 0, 0.3]} />
    <Box p={[-2.75, -0.78, 0]} s={[1.0, 1.25, 0.13]} color="#6b767f" line={2} rot={[0, 0, -0.3]} />
    <Box p={[-2.75, 0, 0.78]} s={[1.0, 0.13, 1.25]} color="#7d8891" line={2} />
    <Box p={[-2.75, 0, -0.78]} s={[1.0, 0.13, 1.25]} color="#6b767f" line={2} />
    <Box p={[1.45, 0.34, 0.42]} s={[1.1, 0.2, 0.06]} color="#2a3442" line={0} />
    {glow ? <Glow p={[-3.25, 0, 0]} r={0.8} color="#ffb35c" o={0.5} /> : null}
  </group>
);
const Radar: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 1.1, 0]} s={[1.7, 2.2, 1.7]} color="#46566b" line={2} />
    <Cyl p={[0, 2.9, 0]} rt={0.32} h={1.5} color="#5d6f85" line={1} />
    <group position={[0, 4.15, 0]} rotation={[0, Math.sin(t * 0.9) * 0.65, -0.5]}>
      <Cyl p={[0, 0, 0]} rt={1.85} rb={0.35} h={0.85} color="#d8e4f0" line={2} rot={[Math.PI / 2.6, 0, 0]} />
      <Ball p={[0, 0.55, 0.75]} r={0.2} color="#c8102e" />
    </group>
    {Array.from({ length: 3 }, (_, i) => (
      <Box key={i} p={[0, 4.15, 0.9]} s={[0.09, 2.6 + i * 1.1, 0.05]} color="#38d97a" line={0} rot={[0, 0, t * 1.4 + i * 0.5]} />
    ))}
    <Glow p={[0, 4.4, 0.9]} r={1.5} color="#38d97a" o={0.3} />
  </group>
);
const Depot: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 1.7, 0]} s={[5.4, 3.4, 3.2]} color="#8a7a5c" line={2} />
    <Box p={[0, 3.75, 0]} s={[6.0, 0.75, 3.8]} color="#5d4c33" line={2} />
    <Box p={[0, 4.25, 0]} s={[6.0, 0.3, 3.8]} color="#ffffff" line={0} />
    <Box p={[-1.3, 1.15, 1.64]} s={[1.7, 2.3, 0.1]} color="#3a2f1e" line={1} />
    <Box p={[1.45, 2.35, 1.64]} s={[1.15, 0.95, 0.1]} color="#ffd36a" line={0} />
    {[[3.6, 0.65], [3.6, 1.95], [4.95, 0.65]].map(([x, y], i) => (
      <group key={i} position={[x, y, 0.9]}>
        <Box p={[0, 0, 0]} s={[1.25, 1.25, 1.25]} color="#6b7a4a" line={2} />
        <Box p={[0, 0, 0.65]} s={[1.29, 0.2, 0.04]} color="#46522e" line={0} />
        <Box p={[0, 0, 0.65]} s={[0.2, 1.29, 0.04]} color="#46522e" line={0} />
      </group>
    ))}
    <Glow p={[1.45, 2.35, 2.0]} r={1.0} color="#ffd36a" o={0.35 + Math.sin(t * 2) * 0.06} />
  </group>
);
const Circuit: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.4) * 0.12, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.5) * 0.16, Math.sin(t * 0.6) * 0.04]}>
    <Box p={[0, 0, 0]} s={[4.6, 3.1, 0.22]} color="#14532e" line={2} />
    <Box p={[-1.15, 0.55, 0.17]} s={[1.5, 1.1, 0.14]} color="#14141c" line={1} />
    <Box p={[1.25, -0.65, 0.17]} s={[1.15, 0.85, 0.14]} color="#23232c" line={1} />
    <Cyl p={[1.55, 0.95, 0.22]} rt={0.42} h={0.3} color="#c8a21d" line={1} rot={[Math.PI / 2, 0, 0]} />
    {Array.from({ length: 6 }, (_, i) => <Box key={i} p={[-1.95 + i * 0.78, -1.28, 0.16]} s={[0.42, 0.16, 0.06]} color="#ffd36a" line={0} />)}
    {Array.from({ length: 5 }, (_, i) => <Box key={`tr${i}`} p={[-0.4 + (i % 2) * 0.9, 1.15 - i * 0.42, 0.14]} s={[2.3 - (i % 3) * 0.5, 0.09, 0.04]} color="#38d97a" line={0} />)}
    <Glow p={[0, 0.2, 0.8]} r={1.9} color="#38d97a" o={0.3} />
  </group>
);
const ScaleHero: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => {
  const tilt = Math.sin(t * 0.9) * 0.07;
  return (
    <group position={p} scale={[s, s, s]}>
      <Box p={[0, 0.3, 0]} s={[2.6, 0.6, 1.5]} color="#3a2f1e" line={2} />
      <Cyl p={[0, 2.5, 0]} rt={0.24} h={4.0} color="#8a6a2a" line={1} />
      <Ball p={[0, 4.75, 0]} r={0.42} color="#ffd36a" />
      <group position={[0, 4.45, 0]} rotation={[0, 0, tilt]}>
        <Box p={[0, 0, 0]} s={[6.6, 0.24, 0.24]} color="#c8a21d" line={1} />
        {[-3.05, 3.05].map((x, i) => (
          <group key={i} position={[x, 0, 0]}>
            <Box p={[-0.75, -0.85, 0]} s={[0.07, 1.7, 0.07]} color="#5d4c33" line={0} rot={[0, 0, 0.42]} />
            <Box p={[0.75, -0.85, 0]} s={[0.07, 1.7, 0.07]} color="#5d4c33" line={0} rot={[0, 0, -0.42]} />
            <Cyl p={[0, -1.78, 0]} rt={1.25} rb={0.8} h={0.34} color="#8a6a2a" line={2} />
          </group>
        ))}
        <Cyl p={[-3.05, -1.15, 0]} rt={0.52} rb={0.72} h={0.95} color="#2a3442" line={2} />
        <Ball p={[-3.05, -0.55, 0]} r={0.3} color="#46566b" />
        <Missile p={[3.05, -1.25, 0]} s={0.52} t={t} glow={false} />
      </group>
    </group>
  );
};
const Border: React.FC<{ t: number }> = ({ t }) => (<>
  {Array.from({ length: 7 }, (_, i) => {
    const x = -7.2 + i * 2.4, z = -7.6 + Math.abs(i - 3) * 0.55;
    return (
      <group key={i} position={[x, -1.3, z]}>
        <Box p={[0, 1.55, 0]} s={[0.34, 3.1, 0.34]} color="#f5f7fa" line={2} />
        <Box p={[0, 2.55, 0.19]} s={[0.38, 0.62, 0.05]} color="#1d4a9a" line={0} />
        <Box p={[0, 1.55, 0.19]} s={[0.38, 0.5, 0.05]} color="#c8102e" line={0} />
        <Ball p={[0, 3.3, 0]} r={0.24} color={Math.sin(t * 2.4 + i) > 0 ? "#ffd36a" : "#8a6a2a"} />
      </group>
    );
  })}
  {[0.9, 1.75, 2.6].map((y, i) => <Box key={i} p={[0, y - 1.3 + 1.3, -6.4]} s={[15.5, 0.055, 0.055]} color="#9ab8d8" line={0} />)}
</>);
/* S1 0-8.84 HOOK: first reported downing in a European NATO country */
const K1: Key[] = [{ t: 0, pos: [0, 4.8, 16.5], look: [0, 4.9, -6], fov: 60 }, { t: 8.84, pos: [-1.2, 4.4, 13.4], look: [0, 4.9, -6], fov: 56 }];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 4.2, 4.7, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [4.3, 0.1]]} /><Lights warm="#ffe9c4" /><Snow t={t} />
    <Jet p={[-0.6, 5.6, -6.2]} s={1.18} t={t} tilt={0.04} />
    <Missile p={[1.1, 1.9, -5.6]} s={1.0} t={t} tilt={-0.14} />
    <Person p={[-5.15, -1.15, -3.2]} h={3.6} look={opB} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Person p={[5.25, -1.15, -3.2]} h={3.6} look={opC} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [-1, 0.4], lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} lines={[{ t: "FIRST REPORTED", s: 112, c: "#ffd36a" }, { t: "FINLAND SHOT IT DOWN", s: 92, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="RUSSIAN CRUISE MISSILE · NATO EUROPE" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S2 8.84-16.07 Dec 23 crossing, tracked about 35 minutes */
const K2: Key[] = [{ t: 8.84, pos: [1.4, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 16.07, pos: [-0.6, 4.4, 14.2], look: [0, 4.9, -6], fov: 56 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 14.55, 15.05, Easing.out(Easing.back(1.8)));
  const mx = lerp(-5.2, 3.4, clamp((t - 8.84) / 7.2));
  return (<>
    <Cam t={t} keys={K2} impacts={[[8.95, 0.09], [14.65, 0.1]]} /><Lights warm="#cfe8ff" /><Snow t={t} />
    <Radar p={[-4.3, -1.3, -5.8]} s={1.25} t={t} />
    <Missile p={[mx, 5.9, -6.4]} s={0.95} t={t} tilt={-0.03} />
    {Array.from({ length: 6 }, (_, i) => <Ball key={i} p={[mx - 3.6 - i * 0.85, 5.9 + Math.sin(t * 2 + i) * 0.12, -6.6]} r={0.16 + i * 0.045} color="#ffffff" s={[1.5, 0.7, 0.7]} />)}
    <Jet p={[4.9, 2.6, -6.8]} s={0.78} t={t} tilt={0.1} />
    <Person p={[5.25, -1.15, -3.2]} h={3.6} look={opA} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [-1, 0.5], lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} lines={[{ t: "DEC 23: IT CROSSED IN", s: 92, c: "#f5f7fa" }, { t: "35 MINUTES TRACKED", s: 104, c: "#ffd36a" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="FINLAND SAYS ITS JETS TRACKED IT" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group> : null}
  </>);
};
/* S3 16.07-22.45 Hornet brings it down over central Finland */
const K3: Key[] = [{ t: 16.07, pos: [-1.2, 4.8, 17.6], look: [0, 4.9, -6], fov: 60 }, { t: 22.45, pos: [0.6, 4.3, 13.8], look: [0, 4.9, -6], fov: 55 }];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 19.7, 20.2, Easing.out(Easing.back(1.8)));
  const drop = clamp((t - 17.6) / 4.4);
  return (<>
    <Cam t={t} keys={K3} impacts={[[16.2, 0.1], [19.8, 0.09]]} /><Lights warm="#ffe9c4" /><Snow t={t} />
    <Jet p={[-0.8, 6.0, -6.4]} s={1.3} t={t} tilt={-0.05} />
    <Missile p={[lerp(-1.5, 2.6, drop), lerp(3.4, 0.15, drop * drop), -5.7]} s={0.98} t={t} tilt={lerp(-0.08, -0.62, drop)} glow={drop < 0.55} />
    <Ball p={[2.6, -0.95, -5.6]} r={0.9} color="#ffffff" s={[2.0, 0.42, 1.1]} />
    <Person p={[-5.15, -1.15, -3.2]} h={3.6} look={opC} f={f} shadow pose={{ mood: "shock", arms: "head", lookX: 0.5, nerv: 0.3 }} />
    <Person p={[5.25, -1.15, -3.2]} h={3.6} look={opB} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} lines={[{ t: "F/A-18 HORNET", s: 124, c: "#ffd36a" }, { t: "CENTRAL FINLAND", s: 96, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="AS LITTLE DANGER AS POSSIBLE" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group> : null}
  </>);
};
/* S4 22.45-28.5 heading toward Haapajarvi ammunition depot */
const K4: Key[] = [{ t: 22.45, pos: [1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 28.5, pos: [0, 4.4, 14.2], look: [0, 4.9, -6], fov: 56 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 26.9, 27.4, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[22.6, 0.1], [27.0, 0.1]]} /><Lights warm="#ffd9c4" /><Snow t={t} />
    <Depot p={[2.9, -1.3, -6.6]} s={1.22} t={t} />
    <Missile p={[-3.6, 5.7, -6.0]} s={0.92} t={t} tilt={-0.16} />
    {Array.from({ length: 6 }, (_, i) => {
      const k = i / 5;
      return <Box key={i} p={[lerp(-0.6, 2.3, k), lerp(5.25, 3.3, k) + Math.sin(t * 3 + i * 1.2) * 0.07, -6.1]} s={[0.42, 0.13, 0.08]} color="#ff5a4a" line={0} rot={[0, 0, -0.62]} />;
    })}
    <Person p={[-5.15, -1.15, -3.2]} h={3.6} look={opA} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [1, 0.4], lookX: 0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} lines={[{ t: "HEADING TOWARD", s: 100, c: "#f5f7fa" }, { t: "HAAPAJARVI DEPOT", s: 100, c: "#ff9a8a" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="ONE REASON FINLAND FIRED" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S5 28.5-37.1 Dec 27 confirmed Kh-101, components recovered */
const K5: Key[] = [{ t: 28.5, pos: [-1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 37.1, pos: [0.5, 4.3, 13.9], look: [0, 4.9, -6], fov: 55 }];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 34.3, 34.8, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[28.65, 0.09], [30.8, 0.1], [34.4, 0.1]]} /><Lights warm="#cfe8ff" /><Snow t={t} />
    <Missile p={[-1.7, 0.35, -5.5]} s={1.12} t={t} tilt={-0.34} glow={false} />
    <Ball p={[-1.4, -1.05, -5.4]} r={1.0} color="#ffffff" s={[2.6, 0.4, 1.2]} />
    <Circuit p={[3.1, 4.7, -6.0]} s={1.3} t={t} />
    <Person p={[-5.15, -1.15, -3.2]} h={3.7} look={opB} f={f} shadow pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [1, -0.2], lookX: 0.5 }} />
    <Person p={[5.25, -1.15, -3.2]} h={3.7} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} lines={[{ t: "DEC 27: CONFIRMED", s: 100, c: "#f5f7fa" }, { t: "RUSSIAN KH-101", s: 116, c: "#ffd36a" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="ELECTRONIC COMPONENTS RECOVERED" bg="#0a2018" fg="#8affc0" frame="#38d97a" /></group> : null}
  </>);
};
/* S6 37.1-45.8 up to 450 kg; Stubb: no grounds to assume deliberate */
const K6: Key[] = [{ t: 37.1, pos: [0, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 45.8, pos: [0, 4.3, 13.9], look: [0, 5, -6], fov: 55 }];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 42.3, 42.8, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[37.25, 0.1], [42.4, 0.1]]} /><Lights warm="#ffe9c4" /><Snow t={t} />
    <ScaleHero p={[-1.5, -1.3, -6.2]} s={1.42} t={t} />
    <group position={[4.9, -1.3, -5.6]}>
      <Box p={[0, 1.25, 0]} s={[1.9, 2.5, 1.3]} color="#3a2f1e" line={2} />
      <Box p={[0, 2.62, 0]} s={[2.2, 0.26, 1.55]} color="#5d4c33" line={1} />
      <Ball p={[0.45, 3.05, 0.55]} r={0.13} color="#14141c" />
    </group>
    <Person p={[4.9, 0.35, -6.1]} h={3.9} look={opA} f={f} shadow pose={{ mood: "deadpan", arms: "point", armK: 0.75, armR: [-1, 0.2], lookX: -0.4 }} />
    <Person p={[-5.15, -1.15, -3.2]} h={3.6} look={opC} f={f} shadow pose={{ mood: "shock", arms: "head", lookX: 0.5, nerv: 0.3 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} lines={[{ t: "UP TO 450 KG", s: 128, c: "#ffd36a" }, { t: "OF EXPLOSIVES", s: 96, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="STUBB: NO GROUNDS TO ASSUME DELIBERATE" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group> : null}
  </>);
};
/* S7 45.8-53.46 Russia silent; 1,340 km border; NATO since 2023 */
const K7: Key[] = [{ t: 45.8, pos: [1.4, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 53.46, pos: [-0.8, 4.4, 14.4], look: [0, 4.9, -6], fov: 56 }];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 46.15, 46.65, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[45.95, 0.1], [50.6, 0.1]]} /><Lights warm="#cfe8ff" /><Snow t={t} />
    <Border t={t} />
    <Jet p={[0.4, 6.1, -7.2]} s={0.95} t={t} tilt={0.05} />
    <Person p={[-5.15, -1.15, -3.2]} h={3.6} look={opB} f={f} shadow pose={{ mood: "deadpan", arms: "up", lookX: 0.5 }} />
    <Person p={[5.25, -1.15, -3.2]} h={3.6} look={opA} f={f} shadow pose={{ mood: "worry", arms: "head", lookX: -0.5, nerv: 0.3 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} lines={[{ t: "1,340 KM BORDER", s: 112, c: "#ffd36a" }, { t: "NATO SINCE 2023", s: 104, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="RUSSIA: NO PUBLIC COMMENT" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S8 53.46-62.4 payoff: lost weapon, or a warning? + A/B + brand */
const K8: Key[] = [{ t: 53.46, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 62.4, pos: [0, 4.3, 13.8], look: [0, 4.9, -6], fov: 55 }];
const S8 = ({ t, f }: Ctx) => {
  const qK = seg(t, 57.7, 58.2, Easing.out(Easing.back(1.8)));
  const brandK = seg(t, 61.35, 61.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} impacts={[[53.6, 0.1], [57.85, 0.1]]} /><Lights warm="#ffe9c4" /><Snow t={t} />
    <Missile p={[-0.9, 0.6, -5.6]} s={1.2} t={t} tilt={-0.3} glow={false} />
    <Ball p={[-0.6, -1.05, -5.5]} r={1.0} color="#ffffff" s={[2.8, 0.4, 1.2]} />
    <Jet p={[1.6, 6.2, -7.0]} s={0.92} t={t} tilt={0.08} />
    <CanvasPlane p={[4.9, 4.4 + Math.sin(t * 1.6) * 0.16, -5.4]} s={[2.2, 2.9]} px={[300, 400]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
      c.font = `900 330px Inter, Arial`; c.lineWidth = 26; c.strokeStyle = "#101828";
      c.strokeText("?", W / 2, H / 2); c.fillStyle = "#ffd36a"; c.fillText("?", W / 2, H / 2);
    }} />
    <Person p={[-5.15, -1.15, -3.2]} h={3.7} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Person p={[5.25, -1.15, -3.2]} h={3.7} look={opB} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [-1, 0.4], lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} lines={[{ t: "LOST WEAPON", s: 124, c: "#ffd36a" }, { t: "OR A WARNING?", s: 116, c: "#f5f7fa" }]} />
    {qK > 0.02 && t < 61.35 ? <group position={[0, 8.5, -3.2]} scale={[qK, qK, 1]}><Strip text="A) LOST WEAPON   B) A WARNING" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[brandK, brandK, 1]}><Strip text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 8.84, 16.07, 22.45, 28.5, 37.1, 45.8, 53.46, 62.4];
export const TdnV140: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#274b73">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#1d3d63" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#274b73" trans="whip">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#33455e" trans="zoom">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#1d3d63" trans="flash">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#274b73" trans="zoom">{(c) => <S6 {...c} />}</Scene>
    <Scene start={CUTS[6]} end={CUTS[7]} bg="#1d3d63" trans="whip">{(c) => <S7 {...c} />}</Scene>
    <Scene start={CUTS[7]} end={CUTS[8]} bg="#274b73" trans="zoom">{(c) => <S8 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(120,200,255,.05)" />
    <Captions />
  </AbsoluteFill>);
};
