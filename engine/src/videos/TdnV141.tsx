// TDN #141 — Stephen Curry hyperextended right knee, 27 Dec 2026
// Sources Reuters/Field Level Media + AP via TSN + NY Post, 28 Dec 2026.
// MRI result not yet reported at production; no serious-injury claim.
// Generic toon stand-ins only: no team logos, likeness, or broadcast footage.
// 720x1280 30fps native, 1852 frames, 61.73s.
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
const opA: Look = { skin: "#8a5a3a", body: "#1d4a9a", outfit: "shirt", shirt: "#1d4a9a", hair: "short", hairColor: "#14141c", shoe: "#ffd36a" };
const opB: Look = { skin: "#f2c894", body: "#c8102e", outfit: "shirt", shirt: "#c8102e", hair: "short", hairColor: "#2a1a12", shoe: "#f5f7fa" };
const opC: Look = { skin: "#d9a06a", body: "#f5f7fa", outfit: "shirt", shirt: "#f5f7fa", hair: "long", hairColor: "#3a1a0a", shoe: "#101828" };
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
/* Arena: court floor with painted lines, crowd dots, floodlights, depth */
const Arena: React.FC<{ t: number }> = ({ t }) => (<>
  <Stars p={[0, 11, -12]} s={[30, 12]} t={t} />
  <Box p={[0, -1.55, -4]} s={[34, 0.5, 16]} color="#8a5a2a" line={0} />
  <Box p={[0, -1.28, -4]} s={[34, 0.06, 0.35]} color="#f5f0d8" line={0} />
  <Cyl p={[0, -1.27, -5.5]} rt={2.6} h={0.06} color="#1d4a9a" line={0} />
  <Cyl p={[0, -1.24, -5.5]} rt={2.25} h={0.06} color="#a06a34" line={0} />
  {[-9, -6, -3, 3, 6, 9].map((x, i) => (
    <Box key={i} p={[x, -1.28, -2.2 - (i % 2)]} s={[0.3, 0.06, 5]} color="#f5f0d8" line={0} />
  ))}
  {Array.from({ length: 36 }, (_, i) => (
    <Ball key={i} p={[-10 + (i % 12) * 1.8, 7.6 + Math.floor(i / 12) * 1.15 + Math.abs(Math.sin(t * 2.4 + i)) * 0.14, -11]} r={0.3} color={["#ffd36a", "#8ae8ff", "#ff9a8a", "#f5f7fa"][i % 4]} />
  ))}
  {[-7, 7].map((x, i) => (<group key={i}>
    <Glow p={[x, 10.8, -9]} r={2.0} color="#ffe9c4" o={0.45} />
    <Ball p={[x, 10.8, -9.4]} r={0.42} color="#fff6d8" />
  </group>))}
</>);
/* Giant basketball hero with seams, generic */
const BBall: React.FC<{ p: V3; s?: number; t: number; spin?: number }> = ({ p, s = 1, t, spin = 0.6 }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.6) * 0.14, p[2]]} scale={[s, s, s]} rotation={[Math.sin(t * 0.5) * 0.12, t * spin, Math.sin(t * 0.7) * 0.08]}>
    <Ball p={[0, 0, 0]} r={1.9} color="#d96a1e" />
    <Cyl p={[0, 0, 0]} rt={1.93} h={0.1} color="#3a1c08" line={0} />
    <Cyl p={[0, 0, 0]} rt={1.93} h={0.1} color="#3a1c08" line={0} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 0, 0]} rt={1.93} h={0.1} color="#3a1c08" line={0} rot={[0, 0, Math.PI / 2]} />
    <Ball p={[-0.7, 0.9, 1.55]} r={0.42} color="#ffb08a" s={[1, 0.6, 0.3]} />
    <Glow p={[0, 0.2, 1.2]} r={2.2} color="#ff9a4a" o={0.35} />
  </group>
);
/* Hoop + backboard hero, generic */
const Hoop: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={p} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.45) * 0.1, 0]}>
    <Box p={[0, 2.6, -0.6]} s={[4.6, 3.0, 0.24]} color="#eaf4ff" line={2} />
    <Box p={[0, 2.6, -0.45]} s={[1.9, 1.35, 0.08]} color="#c8102e" line={0} />
    <Box p={[0, 2.6, -0.4]} s={[1.55, 1.0, 0.08]} color="#eaf4ff" line={0} />
    <Cyl p={[0, 1.05, 0.35]} rt={0.95} h={0.16} color="#d96a1e" line={1} />
    {Array.from({ length: 8 }, (_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return <Box key={i} p={[Math.cos(a) * 0.78, 0.35, 0.35 + Math.sin(a) * 0.78]} s={[0.07, 1.35, 0.07]} color="#f5f7fa" line={0} rot={[Math.sin(a) * 0.18, 0, -Math.cos(a) * 0.18]} />;
    })}
    <Box p={[0, -1.4, -0.9]} s={[0.55, 3.4, 0.55]} color="#23232c" line={2} />
    <Glow p={[0, 1.2, 0.9]} r={1.7} color="#8ae8ff" o={0.35} />
  </group>
);
/* MRI ring hero, generic scanner */
const Mri: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.2) * 0.1, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.4) * 0.12, 0]}>
    <Cyl p={[0, 0, 0]} rt={3.0} h={1.5} color="#eaf4ff" line={2} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 0, 0.78]} rt={2.15} h={0.1} color="#123a5a" line={0} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 0, 0.84]} rt={1.55} h={0.08} color="#061426" line={0} rot={[Math.PI / 2, 0, 0]} />
    {Array.from({ length: 10 }, (_, i) => {
      const a = (i / 10) * Math.PI * 2 + t * 0.8;
      return <Ball key={i} p={[Math.cos(a) * 2.55, Math.sin(a) * 2.55, 0.85]} r={0.2} color={i % 2 ? "#8ae8ff" : "#ffd36a"} />;
    })}
    <Box p={[0, -1.75, 1.6]} s={[1.5, 0.35, 4.6]} color="#c8d8e8" line={1} />
    <Box p={[0, -2.6, 0]} s={[4.4, 0.5, 2.2]} color="#8aa4ba" line={1} />
    <Glow p={[0, 0, 1.3]} r={2.3} color="#8ae8ff" o={0.4} />
  </group>
);
/* Calendar hero with crossed days */
const Calendar: React.FC<{ p: V3; s?: number; t: number; marks: number }> = ({ p, s = 1, t, marks }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.3) * 0.1, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.45) * 0.12, Math.sin(t * 0.6) * 0.02]}>
    <Box p={[0, 0, 0]} s={[4.4, 5.0, 0.3]} color="#f5f0d8" line={2} />
    <Box p={[0, 1.95, 0.18]} s={[4.4, 1.1, 0.08]} color="#c8102e" line={0} />
    {Array.from({ length: 20 }, (_, i) => {
      const x = -1.65 + (i % 5) * 0.82, y = 0.95 - Math.floor(i / 5) * 0.95;
      return (<group key={i}>
        <Box p={[x, y, 0.18]} s={[0.66, 0.72, 0.06]} color={i < marks ? "#f2c9c9" : "#dfeaf4"} line={0} />
        {i < marks ? <Box p={[x, y, 0.24]} s={[0.85, 0.13, 0.05]} color="#c8102e" line={0} rot={[0, 0, 0.7]} /> : null}
        {i < marks ? <Box p={[x, y, 0.24]} s={[0.85, 0.13, 0.05]} color="#c8102e" line={0} rot={[0, 0, -0.7]} /> : null}
      </group>);
    })}
    <Glow p={[0, 0.2, 0.9]} r={2.0} color="#ffd36a" o={0.35} />
  </group>
);
/* S1 0-6.13 HOOK: knee hyperextended, 2:40 left */
const K1: Key[] = [{ t: 0, pos: [0, 4.8, 16.5], look: [0, 4.9, -6], fov: 60 }, { t: 6.13, pos: [0, 4.4, 13.6], look: [0, 4.9, -6], fov: 56 }];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 3.47, 3.97, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [2.05, 0.12], [3.55, 0.1]]} /><Lights warm="#ffe9c4" /><Arena t={t} />
    <BBall p={[0, 3.9, -6.2]} s={1.3} t={t} />
    <Hoop p={[-5.2, 3.4, -6.6]} s={1.05} t={t} />
    <Person p={[4.6, -1.15, -4.2]} h={4.6} look={opA} f={f} shadow pose={{ mood: "shock", arms: "head", lookX: -0.4, nerv: 0.35 }} />
    <Person p={[-5.0, -1.15, -3.6]} h={3.6} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#ffd36a" lines={[{ t: "CURRY'S KNEE", s: 124, c: "#f5f7fa" }, { t: "HYPEREXTENDED", s: 104, c: "#ff9a8a" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="2:40 LEFT · SEASON HELD ITS BREATH" bg="#2a0e14" fg="#ffd36a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S2 6.13-17.48 rebound, landed awkwardly, limped off */
const K2: Key[] = [{ t: 6.13, pos: [-1.4, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 17.48, pos: [0.8, 4.4, 14.4], look: [0, 4.9, -6], fov: 56 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 14.51, 15.01, Easing.out(Easing.back(1.8)));
  const jump = Math.abs(Math.sin(clamp((t - 9.7) / 4.5) * Math.PI)) * 2.2;
  return (<>
    <Cam t={t} keys={K2} impacts={[[6.25, 0.09], [11.6, 0.12], [14.6, 0.1]]} /><Lights warm="#cfe8ff" /><Arena t={t} />
    <Hoop p={[3.6, 4.2, -6.6]} s={1.25} t={t} />
    <BBall p={[-1.2, 5.6 + jump * 0.4, -5.6]} s={0.95} t={t} spin={1.2} />
    <group position={[-2.6, jump, 0]}>
      <Person p={[0, -1.15, -4.4]} h={4.8} look={opA} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.4 }} />
    </group>
    <Person p={[5.2, -1.15, -3.6]} h={3.8} look={opB} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [-1, 0.4], lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#8ae8ff" lines={[{ t: "101 - 100 DOWN", s: 118, c: "#ffd36a" }, { t: "ONE REBOUND, ONE BAD LANDING", s: 64, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="LIMPED OFF · CROWD WENT SILENT" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group> : null}
  </>);
};
/* S3 17.48-29.56 twist: missed 4 seconds, returned, 105-104 */
const K3: Key[] = [{ t: 17.48, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 29.56, pos: [0, 4.3, 14.2], look: [0, 4.9, -6], fov: 55 }];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 27.44, 27.94, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[17.6, 0.1], [20.35, 0.12], [23.1, 0.1], [27.55, 0.12]]} /><Lights warm="#ffe9c4" /><Arena t={t} />
    <BBall p={[0, 3.8, -6.2]} s={1.25} t={t} />
    <Person p={[-4.8, -1.15, -4.0]} h={4.6} look={opA} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.4 }} />
    <Person p={[5.2, -1.15, -3.6]} h={4.0} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
    <Person p={[5.3, -1.15, -3.4]} h={3.6} look={opB} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [-1, 0.4], lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#0a1a10" frame="#38d97a" lines={[{ t: "MISSED ONLY", s: 92, c: "#f5f7fa" }, { t: "4 SECONDS", s: 140, c: "#8affc0" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="BACK IN · ESCAPED 105-104" bg="#0a2018" fg="#8affc0" frame="#38d97a" /></group> : null}
  </>);
};
/* S4 29.56-36.57 23 points, not an all clear */
const K4: Key[] = [{ t: 29.56, pos: [1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 36.57, pos: [0, 4.4, 14.4], look: [0, 4.9, -6], fov: 56 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 35.78, 36.28, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[29.7, 0.1], [32.8, 0.1], [35.85, 0.12]]} /><Lights warm="#ffd9c4" /><Arena t={t} />
    <Hoop p={[-3.8, 3.8, -6.4]} s={1.3} t={t} />
    <BBall p={[3.4, 5.8 + Math.sin(t * 2.2) * 0.5, -5.6]} s={0.9} t={t} spin={1.4} />
    <Person p={[4.9, -1.15, -4.0]} h={4.6} look={opA} f={f} shadow pose={{ mood: "worry", arms: "head", lookX: -0.4, nerv: 0.3 }} />
    <Person p={[-5.0, -1.15, -3.6]} h={3.6} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#140a10" frame="#ffd36a" lines={[{ t: "23 PTS · 8 REB · 5 THREES", s: 82, c: "#ffd36a" }, { t: "ON A HYPEREXTENDED KNEE", s: 68, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="NOT AN ALL CLEAR" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S5 36.57-41.64 Kerr: MRI, ruled out of Phoenix trip */
const K5: Key[] = [{ t: 36.57, pos: [-1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 41.64, pos: [0.4, 4.4, 14.4], look: [0, 4.9, -6], fov: 56 }];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 40.3, 40.8, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[36.7, 0.09], [38.75, 0.12], [40.4, 0.1]]} /><Lights warm="#cfe8ff" /><Arena t={t} />
    <Mri p={[0, 4.0, -6.4]} s={1.25} t={t} />
    <Person p={[-5.0, -1.15, -3.6]} h={3.9} look={opB} f={f} shadow pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [1, 0.4], lookX: 0.5, nerv: 0.3 }} />
    <Person p={[5.1, -1.15, -3.6]} h={3.9} look={opC} f={f} shadow pose={{ mood: "shock", arms: "head", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#8ae8ff" lines={[{ t: "KERR: MRI NEXT", s: 112, c: "#f5f7fa" }, { t: "NO PHOENIX TRIP", s: 104, c: "#ffd36a" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="RULED OUT MONDAY IN PHOENIX" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group> : null}
  </>);
};
/* S6 41.64-47.60 age 38, 14 missed, elbow inflammation */
const K6: Key[] = [{ t: 41.64, pos: [0, 4.8, 17.6], look: [0, 4.9, -6], fov: 60 }, { t: 47.6, pos: [0, 4.3, 13.8], look: [0, 5, -6], fov: 55 }];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 46.49, 46.99, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[41.8, 0.1], [43.55, 0.12], [46.55, 0.1]]} /><Lights warm="#ffe9c4" /><Arena t={t} />
    <Calendar p={[-2.6, 4.0, -6.2]} s={1.25} t={t} marks={14} />
    <BBall p={[4.2, 3.2, -5.8]} s={0.85} t={t} />
    <Person p={[5.6, -1.15, -3.8]} h={4.2} look={opA} f={f} shadow pose={{ mood: "worry", arms: "head", lookX: -0.4, nerv: 0.35 }} />
    <Person p={[-5.0, -1.15, -3.6]} h={3.6} look={opC} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [1, 0.4], lookX: 0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#1a0c08" frame="#ffd36a" lines={[{ t: "AGE 38", s: 124, c: "#ffd36a" }, { t: "14 MISSED GAMES ALREADY", s: 76, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="PLUS A SORE SHOOTING ELBOW" bg="#2a1a08" fg="#ffb08a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S7 47.60-52.59 15th player to 27,000 points */
const K7: Key[] = [{ t: 47.6, pos: [1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 52.59, pos: [0, 4.4, 14.2], look: [0, 4.9, -6], fov: 56 }];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 51.73, 52.23, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[47.75, 0.1], [50.45, 0.1], [51.8, 0.12]]} /><Lights warm="#ffe9c4" /><Arena t={t} />
    <BBall p={[0, 3.9, -6.2]} s={1.35} t={t} spin={0.35} />
    <Hoop p={[5.4, 3.6, -6.8]} s={0.95} t={t} />
    <Person p={[-5.6, -1.15, -3.8]} h={4.2} look={opA} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.4 }} />
    <Person p={[5.1, -1.15, -3.6]} h={3.6} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#ffd36a" lines={[{ t: "27,000 POINTS", s: 128, c: "#ffd36a" }, { t: "15TH PLAYER EVER", s: 88, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="JUST REACHED IT DAYS AGO" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group> : null}
  </>);
};
/* S8 52.59-61.73 payoff: saved the night, MRI decides season + A/B */
const K8: Key[] = [{ t: 52.59, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 61.73, pos: [0, 4.3, 13.8], look: [0, 4.9, -6], fov: 55 }];
const S8 = ({ t, f }: Ctx) => {
  const qK = seg(t, 57.81, 58.31, Easing.out(Easing.back(1.8)));
  const brandK = seg(t, 60.9, 61.3, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} impacts={[[52.75, 0.1], [55.4, 0.12], [57.9, 0.09]]} /><Lights warm="#ffe9c4" /><Arena t={t} />
    <Mri p={[-3.4, 3.9, -6.4]} s={1.05} t={t} />
    <BBall p={[3.8, 3.7, -5.9]} s={1.0} t={t} />
    <Person p={[-5.0, -1.15, -3.6]} h={3.7} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Person p={[5.1, -1.15, -3.6]} h={3.7} look={opB} f={f} shadow pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [-1, 0.4], lookX: -0.5, nerv: 0.3 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#ffd36a" lines={[{ t: "SAVED THE NIGHT", s: 104, c: "#8affc0" }, { t: "MRI DECIDES THE SEASON", s: 76, c: "#ffd36a" }]} />
    {qK > 0.02 && t < 60.9 ? <group position={[0, 8.5, -3.2]} scale={[qK, qK, 1]}><Strip text="REST HIM, OR TRUST THE KNEE?" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[brandK, brandK, 1]}><Strip text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 6.13, 17.48, 29.56, 36.57, 41.64, 47.6, 52.59, 61.73];
export const TdnV141: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#081426">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1830" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#0a1a10" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#140a10" trans="zoom">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#081426" trans="whip">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#1a0c08" trans="flash">{(c) => <S6 {...c} />}</Scene>
    <Scene start={CUTS[6]} end={CUTS[7]} bg="#081426" trans="zoom">{(c) => <S7 {...c} />}</Scene>
    <Scene start={CUTS[7]} end={CUTS[8]} bg="#061426" trans="zoom">{(c) => <S8 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,190,90,.05)" />
    <Captions />
  </AbsoluteFill>);
};
