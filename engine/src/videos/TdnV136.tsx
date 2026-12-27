// TDN #136 — Zelenskyy says Ukraine struck Russia with only its own missiles, 27 Dec 2026
// Sources Reuters + CDS/AFP 27 Dec 2026. Attribution throughout: Reuters/AFP did not
// independently verify video/plant damage; Bryansk governor did not mention the plant.
// Sober, no gore. Generic toon missiles/plant only, no likeness or logos.
// 720x1280 30fps native, 2035 frames, 67.83s.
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
/* Night sky, snowy ground, distant town lights */
const Sky: React.FC<{ t: number }> = ({ t }) => (<>
  <Stars p={[0, 11, -12]} s={[30, 12]} t={t} />
  <Ball p={[7.5, 10.5, -11]} r={0.95} color="#f5f0d8" />
  <Glow p={[7.5, 10.5, -10.5]} r={2.2} color="#dfe9ff" o={0.4} />
  <Box p={[0, -1.5, -4]} s={[32, 0.5, 15]} color="#1c2a3a" line={0} />
  <Box p={[0, -1.22, -2]} s={[32, 0.08, 0.4]} color="#ffd36a" line={0} />
  {[-9, -6.5, 6.5, 9].map((x, i) => (
    <group key={i}>
      <Box p={[x, 0.1, -8.5]} s={[1.9, 2.5, 1.6]} color="#24344a" line={1} />
      <Box p={[x - 0.4, 0.5, -7.65]} s={[0.42, 0.55, 0.06]} color="#ffd36a" line={0} />
      <Box p={[x + 0.45, -0.25, -7.65]} s={[0.42, 0.55, 0.06]} color={i % 2 ? "#8ae8ff" : "#ffd36a"} line={0} />
    </group>
  ))}
  {Array.from({ length: 16 }, (_, i) => {
    const k = ((t * 0.1 + i / 16) % 1);
    return <Ball key={i} p={[-7 + (i * 0.91) % 14 + Math.sin(t + i) * 0.35, 10 - k * 11, -5 - (i % 3)]} r={0.09} color="#eaf2ff" />;
  })}
</>);
/* Generic missile hero: body, nose, fins, panel rings, label band */
const Missile: React.FC<{ p: V3; s?: number; t: number; body?: string; band?: string; tilt?: number }> = ({ p, s = 1, t, body = "#d8dee8", band = "#1d6fd1", tilt = 0.5 }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.4 + p[0]) * 0.12, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.5) * 0.1, tilt]}>
    <Cyl p={[0, 0, 0]} rt={0.55} rb={0.55} h={4.6} color={body} line={2} />
    <Cyl p={[0, 2.85, 0]} rt={0.04} rb={0.55} h={1.15} color={band} line={2} />
    <Cyl p={[0, 1.35, 0]} rt={0.58} rb={0.58} h={0.5} color={band} line={1} />
    <Cyl p={[0, -0.7, 0]} rt={0.58} rb={0.58} h={0.28} color="#2a3444" line={1} />
    <Cyl p={[0, -1.9, 0]} rt={0.58} rb={0.58} h={0.28} color="#c9a227" line={1} />
    {[0, 1, 2, 3].map((i) => (
      <Box key={i} p={[Math.cos(i * Math.PI / 2) * 0.72, -2.15, Math.sin(i * Math.PI / 2) * 0.72]} s={[0.72, 1.15, 0.12]} color={band} line={1} rot={[0, -i * Math.PI / 2, 0]} />
    ))}
    <Glow p={[0, -2.9, 0.4]} r={0.85} color="#ffb08a" o={0.45} />
  </group>
);
/* Factory hero: hall, chimneys, lit windows, connector crates */
const Plant: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 1.7, 0]} s={[6.4, 3.4, 2.6]} color="#3a4a63" line={2} />
    <Box p={[0, 3.65, 0]} s={[6.9, 0.5, 3.0]} color="#1c2a3a" line={2} />
    {[-2.2, 2.2].map((x, i) => (
      <group key={i}>
        <Cyl p={[x, 5.3, -0.4]} rt={0.42} rb={0.55} h={3.2} color="#8a3a2a" line={2} />
        <Cyl p={[x, 6.35, -0.4]} rt={0.46} h={0.35} color="#f5f0d8" line={1} />
        <Ball p={[x + Math.sin(t * 0.8 + i) * 0.3, 7.4 + (Math.floor(t) % 2) * 0.15, -0.4]} r={0.55} color="#c8d4e4" s={[1.3, 0.75, 1]} />
      </group>
    ))}
    {[-2.4, -1.2, 0, 1.2, 2.4].map((x, i) => <Box key={i} p={[x, 2.25, 1.34]} s={[0.85, 1.05, 0.07]} color={i % 2 ? "#8ae8ff" : "#ffd36a"} line={0} />)}
    <Box p={[0, 0.75, 1.34]} s={[1.5, 1.5, 0.08]} color="#101828" line={1} />
    {[-3.9, 3.9].map((x, i) => (
      <group key={i} position={[x, 0, 0.8]} rotation={[0, Math.sin(t * 0.6 + i) * 0.06, 0]}>
        <Box p={[0, 0.55, 0]} s={[1.35, 1.1, 1.1]} color="#14663a" line={2} />
        <Box p={[0, 0.55, 0.58]} s={[0.95, 0.65, 0.06]} color="#38d97a" line={0} />
      </group>
    ))}
  </group>
);
/* Circuit board hero with chips and traces */
const Chip: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.1) * 0.12, p[2]]} scale={[s, s, s]} rotation={[0.12, Math.sin(t * 0.55) * 0.16, 0]}>
    <Box p={[0, 0, 0]} s={[5.2, 3.6, 0.28]} color="#0f4a2a" line={2} />
    <Box p={[0, 0.25, 0.28]} s={[1.9, 1.9, 0.32]} color="#101828" line={2} />
    <Ball p={[0, 0.25, 0.5]} r={0.34} color="#ffd36a" s={[1, 1, 0.4]} />
    {[-1.9, 1.9].map((x, i) => <Box key={i} p={[x, 0.9, 0.26]} s={[1.15, 0.8, 0.26]} color="#23232c" line={1} />)}
    {[-1.9, 0, 1.9].map((x, i) => <Box key={i} p={[x, -1.15, 0.22]} s={[1.25, 0.55, 0.2]} color="#1d4a9a" line={1} />)}
    {[-2.2, -1.1, 1.1, 2.2].map((x, i) => <Box key={i} p={[x, -0.15, 0.18]} s={[0.14, 2.6, 0.08]} color="#c9a227" line={0} />)}
    <Glow p={[0, 0.4, 0.9]} r={1.7} color="#38d97a" o={0.4} />
  </group>
);
/* S1 0-13.9 HOOK: four types, one plant, first time alone */
const K1: Key[] = [{ t: 0, pos: [0, 4.8, 16.5], look: [0, 4.9, -6], fov: 60 }, { t: 13.9, pos: [0, 4.4, 13.6], look: [0, 4.9, -6], fov: 56 }];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 4.79, 5.29, Easing.out(Easing.back(1.8)));
  const cK = seg(t, 9.34, 9.84, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [4.9, 0.1], [9.45, 0.09]]} /><Lights warm="#ffe9c4" /><Sky t={t} />
    <Plant p={[0, -1.15, -6.6]} s={1.25} t={t} />
    <Missile p={[-4.6, 6.4, -4.6]} s={1.05} t={t} band="#1d6fd1" tilt={0.62} />
    <Missile p={[4.7, 6.7, -4.8]} s={0.95} t={t} band="#ffd36a" tilt={-0.62} />
    <Person p={[-6.1, -1.15, -3.2]} h={3.6} look={opB} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Person p={[6.2, -1.15, -3.2]} h={3.6} look={opC} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [-1, 0.4], lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#0a1428" frame="#ffd36a" lines={[{ t: "4 MISSILE TYPES", s: 118, c: "#ffd36a" }, { t: "ZELENSKYY SAYS: UKRAINE ALONE", s: 64, c: "#f5f7fa" }]} />
    {bK > 0.02 && t < 9.34 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="FIRST TIME, HE SAYS" bg="#14263a" fg="#8ae8ff" frame="#1d6fd1" /></group> : null}
    {cK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[cK, cK, 1]}><Strip text="ELEKTRODETAL PLANT · KARACHEV" bg="#2a1a0a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S2 13.9-20.69 components for Iskander/Kinzhal */
const K2: Key[] = [{ t: 13.9, pos: [-1.4, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 20.69, pos: [0.8, 4.4, 14.6], look: [0, 4.9, -6], fov: 56 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 16.99, 17.49, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[14.05, 0.09], [16.3, 0.1], [19.3, 0.09]]} /><Lights warm="#ffe9c4" /><Sky t={t} />
    <Chip p={[-1.8, 4.8, -5.4]} s={1.65} t={t} />
    <Missile p={[4.5, 4.9, -5.2]} s={1.15} t={t} body="#c8d4e4" band="#c8102e" tilt={-0.35} />
    <Person p={[-5.9, -1.15, -3.3]} h={3.7} look={opA} f={f} shadow pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [1, 0.4], lookX: 0.5 }} />
    <Person p={[6.1, -1.15, -3.2]} h={3.6} look={opB} f={f} shadow pose={{ mood: "worry", arms: "head", lookX: -0.5, nerv: 0.3 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#08140c" frame="#38d97a" lines={[{ t: "CRITICAL COMPONENTS", s: 92, c: "#8affc0" }, { t: "FOR ISKANDER + KINZHAL, HE SAID", s: 60, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="ELECTRONICS INSIDE THE MISSILES" bg="#0a2018" fg="#8affc0" frame="#38d97a" /></group> : null}
  </>);
};
/* S3 20.69-31.26 four named systems */
const K3: Key[] = [{ t: 20.69, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 31.26, pos: [0, 4.3, 14.2], look: [0, 4.9, -6], fov: 55 }];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 23.38, 23.88, Easing.out(Easing.back(1.8)));
  const cK = seg(t, 26.46, 26.96, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[20.85, 0.1], [23.5, 0.1], [26.6, 0.1], [30.15, 0.09]]} /><Lights warm="#ffd9c4" /><Sky t={t} />
    <Missile p={[-4.9, 4.7, -5.4]} s={1.0} t={t} band="#1d6fd1" tilt={0.28} />
    <Missile p={[-1.7, 5.3, -5.8]} s={1.12} t={t} band="#14663a" tilt={0.1} />
    <Missile p={[1.7, 5.3, -5.8]} s={1.12} t={t} band="#ffd36a" tilt={-0.1} />
    <Missile p={[4.9, 4.7, -5.4]} s={1.0} t={t} band="#c8102e" tilt={-0.28} />
    <Person p={[-6.2, -1.15, -3.2]} h={3.6} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Person p={[6.2, -1.15, -3.2]} h={3.6} look={opA} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [-1, 0.4], lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#0a1428" frame="#ffd36a" lines={[{ t: "FP-5 · NEPTUNE", s: 104, c: "#8ae8ff" }, { t: "SAPSAN · FP-7", s: 104, c: "#ffd36a" }]} />
    {bK > 0.02 && t < 26.46 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="CRUISE MISSILES FIRST" bg="#14263a" fg="#8ae8ff" frame="#1d6fd1" /></group> : null}
    {cK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[cK, cK, 1]}><Strip text="THEN BALLISTIC MISSILES" bg="#2a1a0a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S4 31.26-40.35 before: drones + Western; this time own */
const K4: Key[] = [{ t: 31.26, pos: [1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 40.35, pos: [0, 4.4, 14.4], look: [0, 4.9, -6], fov: 56 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 37.6, 38.1, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[31.4, 0.1], [34.35, 0.09], [37.7, 0.1]]} /><Lights warm="#cfe8ff" /><Sky t={t} />
    <group position={[-3.4, 5.6 + Math.sin(t * 1.8) * 0.18, -5.6]} rotation={[0, Math.sin(t * 0.7) * 0.2, 0]}>
      <Box p={[0, 0, 0]} s={[1.7, 0.55, 2.6]} color="#2a3444" line={2} />
      <Box p={[0, 0.1, -0.4]} s={[4.6, 0.16, 0.85]} color="#3a4a63" line={1} />
      <Cyl p={[0, 0.05, 1.55]} rt={0.3} h={0.7} color="#8a94a4" line={1} rot={[Math.PI / 2, 0, 0]} />
      <Ball p={[0, -0.45, 0.5]} r={0.34} color="#101828" />
      <Glow p={[0, 0, 1]} r={1.0} color="#8ae8ff" o={0.4} />
    </group>
    <Missile p={[3.6, 5.0, -5.6]} s={1.25} t={t} band="#ffd36a" tilt={-0.3} />
    <Person p={[-5.9, -1.15, -3.3]} h={3.7} look={opB} f={f} shadow pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [1, 0.4], lookX: 0.5 }} />
    <Person p={[6.1, -1.15, -3.2]} h={3.6} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#101828" frame="#8ae8ff" lines={[{ t: "BEFORE: DRONES + WESTERN", s: 78, c: "#8ae8ff" }, { t: "THIS TIME: ALL UKRAINE'S OWN?", s: 72, c: "#ffd36a" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="EVERY MISSILE ITS OWN, HE SAID" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S5 40.35-47.53 caution: not independently verified */
const K5: Key[] = [{ t: 40.35, pos: [-1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 47.53, pos: [0.4, 4.4, 14.4], look: [0, 4.9, -6], fov: 56 }];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 45.34, 45.84, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[40.5, 0.09], [41.3, 0.1], [45.45, 0.1]]} /><Lights warm="#cfe8ff" /><Sky t={t} />
    <group position={[0, 4.9, -5.2]} scale={[1.25,1.25,1.25]} rotation={[0, Math.sin(t * 0.5) * 0.08, 0]}>
      <Box p={[0, 0, 0]} s={[5.6, 3.9, 0.3]} color="#101828" line={2} />
      <Box p={[0, 0, 0.2]} s={[5.0, 3.3, 0.08]} color="#1c2a3a" line={0} />
      <Cyl p={[-0.7, 0.35, 0.35]} rt={1.05} h={0.18} color="#8ae8ff" line={1} rot={[Math.PI / 2, 0, 0]} />
      <Box p={[0.55, -0.75, 0.35]} s={[1.7, 0.34, 0.14]} color="#8ae8ff" line={1} rot={[0, 0, -0.7]} />
      <Box p={[0, 0.35, 0.42]} s={[2.7, 0.26, 0.08]} color="#ff5a4a" line={0} rot={[0, 0, 0.62]} />
      <Box p={[0, 0.35, 0.42]} s={[2.7, 0.26, 0.08]} color="#ff5a4a" line={0} rot={[0, 0, -0.62]} />
    </group>
    <Person p={[-5.2, -1.15, -3.6]} h={3.9} look={opA} f={f} shadow pose={{ mood: "worry", arms: "head", lookX: 0.5, nerv: 0.35 }} />
    <Person p={[5.4, -1.15, -3.6]} h={3.9} look={opB} f={f} shadow pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [-1, 0.4], lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#160a10" frame="#ff5a4a" lines={[{ t: "THE CAUTION", s: 118, c: "#ff9a8a" }, { t: "NOT INDEPENDENTLY VERIFIED", s: 70, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="REUTERS + AFP COULD NOT VERIFY" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S6 47.53-55.44 governor: Karachev hit, plant not mentioned */
const K6: Key[] = [{ t: 47.53, pos: [0, 4.8, 17.6], look: [0, 4.9, -6], fov: 60 }, { t: 55.44, pos: [0, 4.3, 13.8], look: [0, 5, -6], fov: 55 }];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 53.81, 54.31, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[47.65, 0.1], [49.25, 0.1], [53.9, 0.1]]} /><Lights warm="#ffe9c4" /><Sky t={t} />
    <Plant p={[-2.7, -1.15, -6.8]} s={1.05} t={t} />
    <group position={[3.4, 3.4, -5.6]} rotation={[0, Math.sin(t * 0.55) * 0.1, 0]}>
      <Box p={[0, 0, 0]} s={[3.4, 4.4, 0.28]} color="#f5f0d8" line={2} />
      <Box p={[0, 1.75, 0.18]} s={[3.4, 0.85, 0.08]} color="#1d4a9a" line={0} />
      {[-0.9, -0.1, 0.7].map((y, i) => <Box key={i} p={[0, y, 0.18]} s={[2.6 - i * 0.4, 0.3, 0.06]} color="#8a94a4" line={0} />)}
      <Ball p={[0.9, -1.55, 0.24]} r={0.42} color="#ff5a4a" s={[1, 1, 0.4]} />
    </group>
    <Person p={[-6.0, -1.15, -3.3]} h={3.7} look={opC} f={f} shadow pose={{ mood: "worry", arms: "head", lookX: 0.5, nerv: 0.3 }} />
    <Person p={[6.1, -1.15, -3.2]} h={3.6} look={opA} f={f} shadow pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [-1, 0.4], lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#101828" frame="#ffd36a" lines={[{ t: "GOVERNOR: KARACHEV HIT", s: 86, c: "#ffd36a" }, { t: "3 WOUNDED · HOMES DAMAGED", s: 68, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="HE DID NOT SAY THE PLANT WAS HIT" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S7 55.44-67.83 payoff: 2026 goal if true, proof question */
const K7: Key[] = [{ t: 55.44, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 67.83, pos: [0, 4.3, 14], look: [0, 4.9, -6], fov: 55 }];
const S7 = ({ t, f }: Ctx) => {
  const qK = seg(t, 64.71, 65.21, Easing.out(Easing.back(1.8)));
  const brandK = seg(t, 66.9, 67.4, Easing.out(Easing.back(1.7)));
  const rise = seg(t, 58.43, 63.8, Easing.inOut(Easing.cubic));
  return (<>
    <Cam t={t} keys={K7} impacts={[[55.6, 0.1], [58.55, 0.1], [61.15, 0.1], [64.85, 0.09]]} /><Lights warm="#ffe9c4" /><Sky t={t} />
    <group position={[0, -0.6, -5.8]}>
      <Cyl p={[0, -0.55, 0]} rt={3.0} h={0.35} color="#23232c" line={2} />
      <Cyl p={[0, -0.32, 0]} rt={2.2} h={0.14} color="#1d6fd1" line={0} />
      <Cyl p={[0, -0.22, 0]} rt={1.35} h={0.14} color="#ffd36a" line={0} />
    </group>
    <Missile p={[0, 2.0 + rise * 2.4, -5.8]} s={1.35} t={t} band="#ffd36a" tilt={0.06} />
    <Person p={[-5.4, -1.15, -3.5]} h={3.9} look={opB} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Person p={[5.5, -1.15, -3.5]} h={3.9} look={opC} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [-1, 0.4], lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#0a1428" frame="#ffd36a" lines={[{ t: "IF TRUE: 2026 GOAL MET", s: 92, c: "#ffd36a" }, { t: "OWN BALLISTIC MISSILES IN USE", s: 64, c: "#f5f7fa" }]} />
    {qK > 0.02 && t < 66.9 ? <group position={[0, 8.5, -3.2]} scale={[qK, qK, 1]}><Strip text="TURNING POINT, OR STILL UNPROVEN?" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[brandK, brandK, 1]}><Strip text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 13.9, 20.69, 31.26, 40.35, 47.53, 55.44, 67.83];
export const TdnV136: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1428">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#08140c" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#0a1428" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#101828" trans="zoom">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#160a10" trans="whip">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#101828" trans="flash">{(c) => <S6 {...c} />}</Scene>
    <Scene start={CUTS[6]} end={CUTS[7]} bg="#0a1428" trans="zoom">{(c) => <S7 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(120,180,255,.05)" />
    <Captions />
  </AbsoluteFill>);
};
