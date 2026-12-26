// TDN #132 — 80 MPH: SpaceX admitted capping Starlink in Ukraine
// Sources Le Monde 25 Dec, CNN 23 Dec, AP via Military.com 24 Dec 2026.
// Generic toon only: no likeness, logos, footage. Attributed claims on boards.
// 720x1280 30fps native, 1983 frames, 66.10s.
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
/* Night sky, earth horizon, ground */
const Sky: React.FC<{ t: number }> = ({ t }) => (<>
  <Stars p={[0, 11, -12]} s={[30, 12]} t={t} />
  <Ball p={[7.5, 10.5, -11]} r={1.0} color="#f5f0d8" />
  <Glow p={[7.5, 10.5, -10.5]} r={2.3} color="#ffe9c4" o={0.4} />
  <Box p={[0, -1.5, -4]} s={[32, 0.5, 15]} color="#1c2f22" line={0} />
  <Box p={[0, -1.22, -2]} s={[32, 0.08, 0.4]} color="#c8a21d" line={0} />
  {[-8, -5, 5, 8].map((x, i) => (
    <group key={i}>
      <Cyl p={[x, 0.2, -8]} rt={0.14} h={2.4} color="#3a2a18" line={1} />
      <Ball p={[x, 1.9, -8]} r={1.15} color={i % 2 ? "#1d5a34" : "#256b3c"} s={[1, 1.25, 1]} />
    </group>
  ))}
</>);
/* Satellite hero: bus, solar wings with cells, dish, blinking beacon */
const Satellite: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.1) * 0.16, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.4) * 0.14, Math.sin(t * 0.6) * 0.05]}>
    <Box p={[0, 0, 0]} s={[2.2, 2.8, 2.2]} color="#d8dee8" line={2} />
    <Box p={[0, 0.5, 1.13]} s={[1.7, 1.1, 0.08]} color="#101828" line={1} />
    <Box p={[0, -0.7, 1.13]} s={[1.7, 0.5, 0.08]} color="#c8102e" line={1} />
    {[-1, 1].map((d) => (
      <group key={d}>
        <Box p={[d * 2.1, 0, 0]} s={[2.0, 0.22, 0.22]} color="#8a94a4" line={1} />
        <Box p={[d * 4.6, 0, 0]} s={[3.2, 2.4, 0.14]} color="#16386e" line={2} rot={[0, d * 0.12, 0]} />
        {[-1, 0, 1].map((i) => <Box key={i} p={[d * 4.6 + i * 1.0, 0, 0.1]} s={[0.08, 2.3, 0.06]} color="#4aa8ff" line={0} />)}
        {[-0.7, 0.7].map((y, i) => <Box key={i} p={[d * 4.6, y, 0.1]} s={[3.1, 0.08, 0.06]} color="#4aa8ff" line={0} />)}
      </group>
    ))}
    <Cyl p={[0, -1.9, 0.3]} rt={0.95} rb={0.25} h={0.8} color="#f5f7fa" line={2} rot={[0.5, 0, 0]} />
    <Ball p={[0, 1.65, 0]} r={0.22} color={Math.floor(t * 2) % 2 ? "#ff5a4a" : "#7a1a12"} />
    <Glow p={[0, -2.2, 1]} r={1.8} color="#8ae8ff" o={0.45} />
  </group>
);
/* Quad drone hero with spinning rotors + terminal dish on top */
const Drone: React.FC<{ p: V3; s?: number; t: number; dead?: boolean }> = ({ p, s = 1, t, dead }) => (
  <group position={[p[0], p[1] + Math.sin(t * 2.2 + p[0]) * 0.13, p[2]]} scale={[s, s, s]} rotation={[0.08, Math.sin(t * 0.7 + p[0]) * 0.2, dead ? 0.22 : Math.sin(t * 1.7) * 0.06]}>
    <Box p={[0, 0, 0]} s={[1.7, 0.55, 2.3]} color={dead ? "#4a4a52" : "#23232c"} line={2} />
    <Box p={[0, 0.42, -0.2]} s={[0.95, 0.3, 1.15]} color="#f5f7fa" line={1} />
    <Ball p={[0, -0.05, 1.25]} r={0.34} color="#101828" />
    <Ball p={[0, -0.05, 1.52]} r={0.16} color={dead ? "#333" : "#ff5a4a"} />
    {[-1.25, 1.25].map((x) => [-1.05, 1.05].map((z) => (
      <group key={`${x}${z}`}>
        <Box p={[x * 0.62, 0.18, z * 0.62]} s={[1.35, 0.14, 0.14]} color="#3a3a44" line={1} rot={[0, Math.atan2(z, x) * 0.55, 0]} />
        <Cyl p={[x, 0.42, z]} rt={0.62} h={0.06} color="#9aa4b0" line={1} />
        <Box p={[x, 0.5, z]} s={[1.3, 0.05, 0.16]} color="#d8dee8" line={0} rot={[0, t * (dead ? 1.5 : 14) + x + z, 0]} />
      </group>
    )))}
    {!dead ? <Glow p={[0, 0.7, 0]} r={1.1} color="#8ae8ff" o={0.35} /> : null}
  </group>
);
/* Ground terminal dish */
const Dish: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.25, 0]} s={[1.7, 0.5, 1.7]} color="#2a3444" line={2} />
    <Cyl p={[0, 1.0, 0]} rt={0.2} h={1.1} color="#8a94a4" line={1} />
    <group position={[0, 1.85, 0]} rotation={[-0.75 + Math.sin(t * 0.8) * 0.08, Math.sin(t * 0.5) * 0.25, 0]}>
      <Cyl p={[0, 0, 0]} rt={1.55} rb={0.35} h={0.75} color="#f5f7fa" line={2} />
      <Ball p={[0, 0.55, 0]} r={0.2} color="#c8102e" />
    </group>
    <Glow p={[0, 2.6, 0.8]} r={1.3} color="#8ae8ff" o={0.35} />
  </group>
);
/* Beam dots satellite -> ground */
const Beam: React.FC<{ t: number; dead?: boolean }> = ({ t, dead }) => (<>
  {Array.from({ length: 7 }, (_, i) => {
    const k = ((t * 0.55 + i / 7) % 1);
    return <Ball key={i} p={[lerp(0, -2.6, k), lerp(4.4, 1.2, k), -5.2]} r={0.13} color={dead && k > 0.55 ? "#ff5a4a" : "#8ae8ff"} />;
  })}
</>);
/* S1 0-8.53 HOOK */
const K1: Key[] = [{ t: 0, pos: [0, 4.8, 16.5], look: [0, 4.9, -6], fov: 60 }, { t: 8.53, pos: [0, 4.4, 13.4], look: [0, 4.9, -6], fov: 56 }];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 6.1, 6.6, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [3.3, 0.1], [6.2, 0.1]]} /><Lights warm="#ffe9c4" /><Sky t={t} />
    <Satellite p={[0, 6.0, -6.2]} s={1.05} t={t} />
    <Beam t={t} />
    <Drone p={[-3.4, 2.4, -4.4]} s={1.15} t={t} />
    <Dish p={[3.6, -1.1, -4.6]} s={1.15} t={t} />
    <Person p={[-5.3, -1.15, -3.4]} h={3.7} look={opB} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Person p={[5.5, -1.15, -3.4]} h={3.7} look={opA} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [-1, 0.4], lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#0a1428" frame="#ff5a4a" lines={[{ t: "80 MPH", s: 170, c: "#ffd36a" }, { t: "MUSK · SPACEX CAP", s: 84, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="SPACEX ADMITTED IT · DEC 23" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S2 8.53-16.56 terminal speed: truck vs drone */
const K2: Key[] = [{ t: 8.53, pos: [-1.4, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 16.56, pos: [0.8, 4.4, 14.6], look: [0, 4.9, -6], fov: 56 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 14.97, 15.47, Easing.out(Easing.back(1.8)));
  const drive = seg(t, 9, 16.4);
  return (<>
    <Cam t={t} keys={K2} impacts={[[8.7, 0.09], [11.4, 0.1], [15.1, 0.1]]} /><Lights warm="#ffe9c4" /><Sky t={t} />
    <Satellite p={[3.8, 7.6, -7.5]} s={0.72} t={t} />
    <Box p={[0, -0.95, -4.8]} s={[15, 0.18, 2.6]} color="#2c2c34" line={1} />
    {[-6, -3, 0, 3, 6].map((x, i) => <Box key={i} p={[x, -0.84, -4.8]} s={[1.4, 0.05, 0.22]} color="#ffd36a" line={0} />)}
    <group position={[-5.6 + drive * 7.5, -0.85, -4.8]}>
      <Box p={[0, 0.85, 0]} s={[3.4, 1.5, 1.7]} color="#1d6ac8" line={2} />
      <Box p={[2.05, 0.6, 0]} s={[1.1, 1.0, 1.6]} color="#16386e" line={2} />
      <Box p={[2.05, 0.95, 0.82]} s={[0.9, 0.55, 0.06]} color="#8ae8ff" line={0} />
      <Box p={[-0.4, 1.85, 0]} s={[1.15, 0.28, 0.9]} color="#f5f7fa" line={1} />
      {[-1.25, 1.55].map((x, i) => <Cyl key={i} p={[x, 0.05, 0.88]} rt={0.42} h={0.24} color="#101828" line={1} rot={[Math.PI / 2, 0, 0]} />)}
      <Glow p={[-0.4, 2.4, 0.6]} r={0.9} color="#38d9a9" o={0.5} />
    </group>
    <Drone p={[3.9, 3.1, -4.6]} s={1.25} t={t} dead={t > 14.97} />
    <Person p={[-5.4, -1.15, -3.2]} h={3.6} look={opA} f={f} shadow pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [1, 0.35], lookX: 0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#0a1428" frame="#8ae8ff" lines={[{ t: "FASTER THAN 80 MPH?", s: 92, c: "#8ae8ff" }, { t: "TERMINAL LINK DROPS", s: 72, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="TRUCK ONLINE · DRONE NOT" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S3 16.56-32.29 contract: 3500 lines land+sea, unauthorized, retail minis */
const K3: Key[] = [{ t: 16.56, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 32.29, pos: [0, 4.3, 14.2], look: [0, 4.9, -6], fov: 55 }];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 24.5, 25, Easing.out(Easing.back(1.8)));
  const cK = seg(t, 29.5, 30, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[16.7, 0.1], [20, 0.09], [24.6, 0.1], [29.6, 0.1]]} /><Lights warm="#cfe8ff" /><Sky t={t} />
    <Dish p={[-3.2, -1.1, -5]} s={1.5} t={t} />
    <Dish p={[3.4, -1.1, -5.6]} s={1.15} t={t} />
    <Satellite p={[0, 7.4, -7.6]} s={0.8} t={t} />
    <Box p={[0, 1.4, -4.2]} s={[3.1, 4.2, 0.22]} color="#f5f0d8" line={2} rot={[0, Math.sin(t * 0.6) * 0.12, 0]} />
    {[2.9, 2.35, 1.8, 1.25].map((y, i) => <Box key={i} p={[0, y, -4.05]} s={[2.3 - (i % 2) * 0.5, 0.16, 0.06]} color="#3a3a44" line={0} />)}
    <Ball p={[0.95, 0.15, -4.0]} r={0.48} color="#c8102e" s={[1, 1, 0.35]} />
    <Person p={[-5.5, -1.15, -3.4]} h={3.8} look={opA} f={f} shadow pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [1, 0.4], lookX: 0.5 }} />
    <Person p={[5.5, -1.15, -3.4]} h={3.8} look={opC} f={f} shadow pose={{ mood: "worry", arms: "head", lookX: -0.5, nerv: 0.3 }} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#101828" frame="#ffd36a" lines={[{ t: "3,500 LINES", s: 118, c: "#ffd36a" }, { t: "SPACEX: LAND + SEA ONLY", s: 68, c: "#f5f7fa" }]} />
    {bK > 0.02 && t < 29.5 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="NEVER AIRCRAFT, SAYS SPACEX" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
    {cK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[cK, cK, 1]}><Strip text="RETAIL MINIS, SAYS SPACEX" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group> : null}
  </>);
};
/* S4 32.29-40.43 Ukraine: no warning */
const K4: Key[] = [{ t: 32.29, pos: [1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 40.43, pos: [0, 4.4, 14.4], look: [0, 4.9, -6], fov: 56 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 38.17, 38.67, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[32.4, 0.1], [35.5, 0.09], [38.3, 0.1]]} /><Lights warm="#ffe9c4" /><Sky t={t} />
    <Box p={[0, 3.4, -6.4]} s={[8.6, 6.4, 0.5]} color="#1d4a9a" line={2} />
    <Box p={[0, 4.95, -6.1]} s={[8.6, 3.1, 0.12]} color="#1d6ac8" line={0} />
    <Box p={[0, 1.85, -6.1]} s={[8.6, 3.1, 0.12]} color="#ffd36a" line={0} />
    <Dish p={[-4.9, -1.1, -4.8]} s={1.2} t={t} />
    <Drone p={[4.6, 2.2, -4.6]} s={1.1} t={t} />
    <Person p={[-2.6, -1.15, -3.4]} h={4.1} look={opB} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.4 }} />
    <Person p={[1.8, -1.15, -3.4]} h={4.1} look={opC} f={f} shadow pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [1, 0.4], lookX: -0.3 }} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#0a1e3a" frame="#ffd36a" lines={[{ t: "UKRAINE: NO WARNING", s: 96, c: "#ffd36a" }, { t: "\"NEVER RECEIVED\" A MISUSE NOTE", s: 60, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="LOW-SPEED PLATFORMS COVERED?" bg="#0a1e3a" fg="#8ae8ff" frame="#ffd36a" /></group> : null}
  </>);
};
/* S5 40.43-50.07 lifted / kept map split */
const K5: Key[] = [{ t: 40.43, pos: [-1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 50.07, pos: [0.4, 4.4, 14.4], look: [0, 4.9, -6], fov: 56 }];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 45.5, 46, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[40.6, 0.09], [42, 0.1], [45.6, 0.1], [48.5, 0.09]]} /><Lights warm="#ffe9c4" /><Sky t={t} />
    <Box p={[-2.9, 3.2, -6.2]} s={[5.6, 6.2, 0.45]} color="#1d6ac8" line={2} />
    <Box p={[-2.9, 4.75, -5.92]} s={[5.6, 3.0, 0.1]} color="#38d9a9" line={0} />
    <Box p={[2.9, 3.2, -6.2]} s={[5.6, 6.2, 0.45]} color="#5a1a1a" line={2} />
    <Box p={[2.9, 4.75, -5.92]} s={[5.6, 3.0, 0.1]} color="#c8102e" line={0} />
    <Drone p={[-3.1, 2.6, -4.4]} s={1.15} t={t} />
    <Drone p={[3.2, 1.5, -4.4]} s={1.15} t={t} dead />
    <Satellite p={[0, 8.2, -8]} s={0.62} t={t} />
    <Person p={[-5.5, -1.15, -3.3]} h={3.7} look={opB} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.4 }} />
    <Person p={[5.5, -1.15, -3.3]} h={3.7} look={opA} f={f} shadow pose={{ mood: "worry", arms: "head", lookX: -0.4, nerv: 0.3 }} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#0a2018" frame="#38d9a9" lines={[{ t: "CAP LIFTED", s: 118, c: "#38d9a9" }, { t: "UKRAINIAN-CONTROLLED AREAS", s: 62, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="KEPT: RUSSIAN-CONTROLLED" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S6 50.07-59.13 payoff 2,000 grounded (Zelenskyy says) */
const K6: Key[] = [{ t: 50.07, pos: [0, 4.8, 17.6], look: [0, 4.9, -6], fov: 60 }, { t: 59.13, pos: [0, 4.3, 13.8], look: [0, 5, -6], fov: 55 }];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 55.5, 56, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[50.2, 0.1], [51.7, 0.12], [53.7, 0.12], [56.5, 0.09]]} /><Lights warm="#cfe8ff" /><Sky t={t} />
    {[-4.6, -2.3, 0, 2.3, 4.6].map((x, i) => (
      <group key={i} position={[x, -0.55, -5.4 - (i % 2) * 0.9]} rotation={[0, (i - 2) * 0.14, 0]}>
        <Cyl p={[0, 0.75, 0]} rt={0.16} rb={0.52} h={2.7} color={i === 2 ? "#c8a21d" : "#5a6a7a"} line={2} rot={[Math.PI / 2.25, 0, 0]} />
        <Box p={[-0.75, 0.45, -0.9]} s={[1.5, 0.12, 0.75]} color={i === 2 ? "#ffd36a" : "#3a4a5a"} line={1} rot={[0, 0, 0.18]} />
        <Box p={[0.75, 0.45, -0.9]} s={[1.5, 0.12, 0.75]} color={i === 2 ? "#ffd36a" : "#3a4a5a"} line={1} rot={[0, 0, -0.18]} />
        <Box p={[0, 0.1, 0.7]} s={[0.7, 0.35, 0.7]} color="#23232c" line={1} />
      </group>
    ))}
    <Drone p={[0, 4.6, -6.4]} s={1.35} t={t} dead />
    <Person p={[-5.4, -1.15, -3.3]} h={3.9} look={opB} f={f} shadow pose={{ mood: "shock", arms: "head", lookX: 0.5, nerv: 0.4 }} />
    <Person p={[5.4, -1.15, -3.3]} h={3.9} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#160a10" frame="#ffd36a" lines={[{ t: "2,000 GROUNDED", s: 128, c: "#ffd36a" }, { t: "ZELENSKYY SAYS · INTERCEPTORS", s: 64, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="BUILT TO CATCH FAST ATTACK DRONES" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group> : null}
  </>);
};
/* S7 59.13-66.10 who controls switch */
const K7: Key[] = [{ t: 59.13, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 66.1, pos: [0, 4.3, 14], look: [0, 4.9, -6], fov: 55 }];
const S7 = ({ t, f }: Ctx) => {
  const qK = seg(t, 61.64, 62.14, Easing.out(Easing.back(1.8)));
  const brandK = seg(t, 64.9, 65.4, Easing.out(Easing.back(1.7)));
  const lever = Math.sin(t * 1.4) * 0.35;
  return (<>
    <Cam t={t} keys={K7} impacts={[[59.3, 0.1], [60.6, 0.1], [61.8, 0.09], [64, 0.08]]} /><Lights warm="#ffe9c4" /><Sky t={t} />
    <Satellite p={[-3.9, 6.6, -6.6]} s={0.85} t={t} />
    <Box p={[1.6, 2.2, -5.6]} s={[3.4, 5.6, 1.1]} color="#23232c" line={2} />
    <Box p={[1.6, 4.35, -4.98]} s={[2.5, 1.15, 0.1]} color="#38d9a9" line={1} />
    <Box p={[1.6, 1.15, -4.98]} s={[2.5, 1.15, 0.1]} color="#c8102e" line={1} />
    <group position={[1.6, 2.75, -4.7]} rotation={[lever, 0, 0]}>
      <Cyl p={[0, 0.95, 0]} rt={0.14} h={1.9} color="#d8dee8" line={1} />
      <Ball p={[0, 1.95, 0]} r={0.42} color="#ffd36a" />
    </group>
    <Dish p={[5.1, -1.1, -4.8]} s={1.1} t={t} />
    <Person p={[-4.9, -1.15, -3.4]} h={4} look={opA} f={f} shadow pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [1, 0.4], lookX: 0.5 }} />
    <Person p={[5.6, -1.15, -3.4]} h={4} look={opB} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#0a1428" frame="#ffd36a" lines={[{ t: "WHO CONTROLS", s: 112, c: "#ffd36a" }, { t: "THE SWITCH IN A WAR?", s: 76, c: "#f5f7fa" }]} />
    {qK > 0.02 && t < 64.9 ? <group position={[0, 8.5, -3.2]} scale={[qK, qK, 1]}><Strip text="COMPANY, OR COUNTRY?" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[brandK, brandK, 1]}><Strip text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 8.53, 16.56, 32.29, 40.43, 50.07, 59.13, 66.1];
export const TdnV132: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#060a18">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#060a18" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#081020" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1428" trans="zoom">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#06140e" trans="whip">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#140a10" trans="flash">{(c) => <S6 {...c} />}</Scene>
    <Scene start={CUTS[6]} end={CUTS[7]} bg="#0a0618" trans="zoom">{(c) => <S7 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(120,180,255,.06)" />
    <Captions />
  </AbsoluteFill>);
};
