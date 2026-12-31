// TDN #152 — Bodhana Sivanandan, 11, silver Women's World Blitz Istanbul 30 Dec 2026
// Sources ChessBase + Chess.com, 31 Dec 2026. Generic stand-ins only: no real face/logos/footage.
// 720x1280 30fps native, 1902 frames, 63.4s.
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
const girl: Look = { skin: "#8a5a3a", body: "#c8102e", outfit: "shirt", shirt: "#c8102e", hair: "long", hairColor: "#14141c", shoe: "#f5f7fa" };
const opA: Look = { skin: "#f2c894", body: "#1d4a9a", outfit: "shirt", shirt: "#1d4a9a", hair: "long", hairColor: "#2a1a12", shoe: "#ffd36a" };
const opB: Look = { skin: "#d9a06a", body: "#0f6e3a", outfit: "shirt", shirt: "#0f6e3a", hair: "long", hairColor: "#3a1a0a", shoe: "#101828" };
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
/* Chess arena: checkered floor, pillars, banners, crowd depth, spotlights */
const Arena: React.FC<{ t: number }> = ({ t }) => (<>
  <Stars p={[0, 11, -12]} s={[30, 12]} t={t} />
  {Array.from({ length: 8 }, (_, i) => Array.from({ length: 6 }, (_, j) => (
    <Box key={`${i}-${j}`} p={[-12.25 + i * 3.5, -1.55, -11 + j * 2.6]} s={[3.45, 0.5, 2.55]} color={(i + j) % 2 ? "#20242e" : "#e8e2d2"} line={0} />
  )))}
  {[-11, -8.5, 8.5, 11].map((x, i) => (<group key={i}>
    <Box p={[x, 4.5, -10.5]} s={[1.6, 13, 1]} color={i % 2 ? "#14263a" : "#1d3350"} line={2} />
    {[0, 1, 2, 3, 4, 5].map((j) => (<Box key={j} p={[x, 9.5 - j * 2.1, -9.9]} s={[1.3, 0.28, 0.08]} color="#ffd36a" line={0} />))}
  </group>))}
  {[-6.8, 0, 6.8].map((x, i) => (<group key={i}>
    <Box p={[x, 9.8, -11]} s={[3.6, 2.6, 0.2]} color={["#8c1028", "#c9a227", "#0f4a6e"][i]} line={2} />
    {[0, 1, 2].map((j) => (<Ball key={j} p={[x - 1 + j, 9.8, -10.8]} r={0.3} color="#f5f7fa" />))}
  </group>))}
  {Array.from({ length: 22 }, (_, i) => (<Ball key={i} p={[-10 + (i % 11) * 2, 5.6 + Math.floor(i / 11) * 1.3 + Math.sin(t * 3 + i) * 0.08, -11.5]} r={0.42} color={["#ff9a8a", "#8ae8ff", "#ffd36a", "#8affc0"][i % 4]} />))}
  {[-5.8, 5.8].map((x, i) => (<group key={i}>
    <Glow p={[x, 7.4, -6]} r={1.9} color="#ffe9c4" o={0.45} />
    <Ball p={[x, 7.4, -6.2]} r={0.36} color="#fff3d8" />
  </group>))}
</>);
/* Giant chess piece hero: queen (crown balls) or king (cross), detailed collar/base */
const Piece: React.FC<{ p: V3; s?: number; t: number; color?: string; accent?: string; king?: boolean; tilt?: number }> = ({ p, s = 1, t, color = "#f5f0d8", accent = "#c8102e", king, tilt = 0 }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.5) * 0.08, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.5) * 0.22, tilt + Math.sin(t * 0.8) * 0.02]}>
    <Cyl p={[0, -2.5, 0]} rt={1.55} rb={1.8} h={0.7} color={color} line={2} />
    <Cyl p={[0, -2.0, 0]} rt={1.15} rb={1.45} h={0.5} color={accent} line={1} />
    <Cyl p={[0, -0.6, 0]} rt={0.78} rb={1.12} h= {2.4} color={color} line={2} />
    <Cyl p={[0, 0.75, 0]} rt={1.18} rb={0.85} h={0.55} color={accent} line={1} />
    <Cyl p={[0, 1.45, 0]} rt={0.92} rb={0.72} h={0.9} color={color} line={2} />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((j) => (<Ball key={j} p={[Math.cos(j * 0.785) * 0.88, 2.05, Math.sin(j * 0.785) * 0.88]} r={0.21} color={accent} />))}
    {king ? (<>
      <Box p={[0, 2.75, 0]} s={[0.34, 1.25, 0.34]} color="#ffd36a" line={1} />
      <Box p={[0, 2.9, 0]} s={[0.95, 0.32, 0.34]} color="#ffd36a" line={1} />
    </>) : (<>
      <Ball p={[0, 2.55, 0]} r={0.44} color="#ffd36a" />
      <Ball p={[0, 2.55, 0.42]} r={0.16} color="#fff3b0" />
    </>)}
    <Glow p={[0, 0.4, 1.5]} r={2.6} color="#ffe9c4" o={0.35} />
  </group>
);
/* Silver medal hero with ribbon */
const Medal: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.6) * 0.1, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.6) * 0.3, 0]}>
    <Box p={[-0.85, 2.6, -0.1]} s={[0.95, 3.4, 0.18]} color="#c8102e" line={1} rot={[0, 0, 0.32]} />
    <Box p={[0.85, 2.6, -0.1]} s={[0.95, 3.4, 0.18]} color="#1d4a9a" line={1} rot={[0, 0, -0.32]} />
    <Cyl p={[0, 0, 0]} rt={1.85} h={0.34} color="#d7dee8" line={2} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 0, 0.2]} rt={1.42} h={0.1} color="#aeb9c8" line={1} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 0, 0.28]} rt={0.95} h={0.08} color="#eef2f8" line={0} rot={[Math.PI / 2, 0, 0]} />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((j) => (<Ball key={j} p={[Math.cos(j * 0.785 + t * 1.8) * 1.62, Math.sin(j * 0.785 + t * 1.8) * 1.62, 0.3]} r={0.15} color="#ffffff" />))}
    <Glow p={[0, 0.3, 1.4]} r={2.4} color="#cfe8ff" o={0.45} />
  </group>
);
/* Chess clock hero */
const Clock: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.4) * 0.08, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.5) * 0.18, 0]}>
    <Box p={[0, 0, 0]} s={[6.4, 3.1, 1.1]} color="#3a2412" line={2} />
    <Box p={[0, 1.75, 0]} s={[6.7, 0.4, 1.3]} color="#c9a227" line={1} />
    {[-1.65, 1.65].map((x, i) => (<group key={i}>
      <Cyl p={[x, 0, 0.62]} rt={1.18} h={0.14} color="#f5f0d8" line={2} rot={[Math.PI / 2, 0, 0]} />
      <Box p={[x, 0.42, 0.74]} s={[0.13, 0.95, 0.06]} color="#14141c" line={0} rot={[0, 0, i ? -2.4 + Math.sin(t * 4) * 0.15 : 0.7]} />
      <Box p={[x + 0.3, -0.15, 0.74]} s={[0.11, 0.7, 0.06]} color="#c8102e" line={0} rot={[0, 0, i ? 1.9 : -1.2]} />
      <Ball p={[x, 0, 0.78]} r={0.14} color="#c8102e" />
      <Box p={[x, 2.15, 0]} s={[1.1, 0.42, 0.7]} color={i ? "#8a8a8a" : "#ffd36a"} line={1} />
    </group>))}
    <Glow p={[0, 0.4, 1.6]} r={2.4} color="#ffd36a" o={0.4} />
  </group>
);
/* Score bars hero */
const Bars: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1], p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.45) * 0.14, 0]}>
    <Box p={[0, -2.4, 0]} s={[7.6, 0.35, 1.4]} color="#f5f0d8" line={1} />
    {[-2.7, -0.9, 0.9, 2.7].map((x, i) => { const h = [2.2, 3.4, 4.6, 5.6][i] * (0.92 + 0.08 * Math.sin(t * 2 + i)); return (<group key={i}>
      <Box p={[x, -2.2 + h / 2, 0]} s={[1.35, h, 1.1]} color={i === 2 ? "#d7dee8" : ["#2a7ab8", "#38d97a", "#d7dee8", "#ffd36a"][i]} line={2} />
      <Ball p={[x, -2 + h + 0.55, 0.4]} r={0.3} color="#f5f7fa" />
    </group>); })}
    <Glow p={[0.9, 1.5, 1.2]} r={2.2} color="#cfe8ff" o={0.45} />
  </group>
);
const mk = (a: number, b: number, x0: number, x1: number): Key[] => [{ t: a, pos: [x0, 4.8, 17.2], look: [0, 4.9, -6], fov: 60 }, { t: b, pos: [x1, 4.3, 13.9], look: [0, 4.9, -6], fov: 55 }];
/* S1 0-7.46 HOOK */
const S1 = ({ t, f }: Ctx) => { const bK = seg(t, 3.2, 3.7, Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(0, 7.46, 0, 0)} impacts={[[0.08, 0.12], [3.25, 0.12]]} /><Lights warm="#ffe9c4" /><Arena t={t} />
  <Piece p={[-1.9, 3.6, -6.2]} s={1.1} t={t} />
  <Medal p={[3.6, 4.6, -6.4]} s={0.95} t={t} />
  <Person p={[1.2, -1.15, -3.6]} h={3.1} look={girl} f={f} shadow pose={{ mood: "happy", arms: "up", lookX: -0.3 }} />
  <Board p={[0, 12.6, -10.2]} w={13.8} bg="#160608" frame="#ffd36a" lines={[{ t: "11 YEARS OLD", s: 148, c: "#ffd36a" }, { t: "BODHANA SIVANANDAN", s: 104, c: "#ff9a8a" }]} />
  {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="SEEDED 29TH — WORLD BLITZ SILVER" bg="#2a0e14" fg="#ffd36a" frame="#ff5a4a" /></group> : null}
</>); };
/* S2 origin */
const S2 = ({ t, f }: Ctx) => { const bK = seg(t, 10.4, 10.9, Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(7.46, 13.61, -1.4, 0.8)} impacts={[[7.6, 0.09], [10.5, 0.12]]} /><Lights warm="#cfe8ff" /><Arena t={t} />
  <Piece p={[0, 3.6, -6.2]} s={1.15} t={t} color="#e8dcc0" accent="#1d4a9a" />
  <Piece p={[-4.4, 2.2, -5.4]} s={0.62} t={t + 1} color="#2a2a34" accent="#ffd36a" king />
  <Piece p={[4.4, 2.2, -5.4]} s={0.62} t={t + 2} color="#2a2a34" accent="#ff5a4a" />
  <Person p={[0, -1.15, -3.4]} h={3.0} look={girl} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [1, 0.5], lookX: 0.2 }} />
  <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#8ae8ff" lines={[{ t: "LEARNED CHESS", s: 122, c: "#f5f7fa" }, { t: "ONLY 6 YEARS AGO", s: 118, c: "#8ae8ff" }]} />
  {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="FOUND A SET DAD ALMOST THREW AWAY" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group> : null}
</>); };
/* S3 day one champions */
const S3 = ({ t, f }: Ctx) => { const bK = seg(t, 18.2, 18.7, Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(13.61, 22.2, 1.2, -0.4)} impacts={[[13.8, 0.1], [18.3, 0.12]]} /><Lights warm="#ffe9c4" /><Arena t={t} />
  <Piece p={[-4.3, 2.6, -6.0]} s={0.95} t={t} color="#2a2a34" accent="#ffd36a" king tilt={0.5} />
  <Piece p={[0, 3.4, -6.4]} s={1.05} t={t + 1} color="#3a3a46" accent="#8ae8ff" king tilt={-0.35} />
  <Piece p={[4.3, 2.6, -6.0]} s={0.95} t={t + 2} color="#24242e" accent="#ff5a4a" tilt={0.55} />
  <Person p={[0, -1.15, -3.4]} h={3.1} look={girl} f={f} shadow pose={{ mood: "happy", arms: "up" }} />
  <Board p={[0, 12.6, -10.2]} w={13.8} bg="#160608" frame="#ff5a4a" lines={[{ t: "3 WORLD CHAMPIONS", s: 116, c: "#ffd36a" }, { t: "BEATEN ON DAY ONE", s: 112, c: "#ff9a8a" }]} />
  {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="INCL. THE DEFENDING BLITZ CHAMPION" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
</>); };
/* S4 swiss score */
const S4 = ({ t, f }: Ctx) => { const bK = seg(t, 25.8, 26.3, Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(22.2, 29.19, -1.2, 0.6)} impacts={[[22.4, 0.1], [25.9, 0.12]]} /><Lights warm="#ffd9c4" /><Arena t={t} />
  <Bars p={[0, 3.6, -6.2]} s={1.05} t={t} />
  <Person p={[-5.2, -1.15, -3.8]} h={3.1} look={girl} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [1, 0.4], lookX: 0.5 }} />
  <Person p={[5.2, -1.15, -3.6]} h={4.0} look={opA} f={f} shadow pose={{ mood: "shock", arms: "head", lookX: -0.5 }} />
  <Board p={[0, 12.6, -10.2]} w={13.8} bg="#0a1a10" frame="#38d97a" lines={[{ t: "11.5 / 15 POINTS", s: 126, c: "#8affc0" }, { t: "FINISHED 2ND", s: 128, c: "#ffd36a" }]} />
  {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="HALF A POINT BEHIND ZHU JINER" bg="#0a2018" fg="#8affc0" frame="#38d97a" /></group> : null}
</>); };
/* S5 semifinal */
const S5 = ({ t, f }: Ctx) => { const bK = seg(t, 31.8, 32.3, Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(29.19, 34.42, 1.0, -0.6)} impacts={[[29.4, 0.1], [31.9, 0.12]]} /><Lights warm="#cfe8ff" /><Arena t={t} />
  <Piece p={[-2.6, 3.6, -6.2]} s={1.1} t={t} />
  <Piece p={[3.2, 2.9, -6.4]} s={0.95} t={t + 1} color="#2a2a34" accent="#8ae8ff" tilt={0.45} />
  <Person p={[-5.0, -1.15, -3.8]} h={3.1} look={girl} f={f} shadow pose={{ mood: "happy", arms: "up" }} />
  <Person p={[5.4, -1.15, -3.6]} h={3.7} look={opB} f={f} shadow pose={{ mood: "shock", arms: "head", lookX: -0.5 }} />
  <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#ffd36a" lines={[{ t: "SEMIFINAL", s: 128, c: "#f5f7fa" }, { t: "2.5 — 0.5", s: 150, c: "#ffd36a" }]} />
  {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="BEAT 16-YEAR-OLD LU MIAOYI" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
</>); };
/* S6 final games 1-2 */
const S6 = ({ t, f }: Ctx) => { const bK = seg(t, 35.8, 36.3, Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(34.42, 37.54, -0.8, 0.4)} impacts={[[34.6, 0.1], [35.9, 0.1]]} /><Lights warm="#ffe9c4" /><Arena t={t} />
  <Clock p={[0, 4.2, -6.2]} s={1.15} t={t} />
  <Person p={[-4.8, -1.15, -3.8]} h={3.1} look={girl} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [1, 0.4], lookX: 0.5 }} />
  <Person p={[4.8, -1.15, -3.6]} h={4.0} look={opA} f={f} shadow pose={{ mood: "happy", arms: "up", lookX: -0.5 }} />
  <Board p={[0, 12.6, -10.2]} w={13.8} bg="#160608" frame="#ffd36a" lines={[{ t: "THE FINAL", s: 136, c: "#f5f7fa" }, { t: "DRAW, THEN ZHU", s: 120, c: "#ffd36a" }]} />
  {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="GAME 3 WOULD EXPLODE" bg="#2a1a08" fg="#ffd36a" frame="#ffd36a" /></group> : null}
</>); };
/* S7 controversial draw */
const S7 = ({ t, f }: Ctx) => { const bK = seg(t, 42.5, 43.0, Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(37.54, 47.12, 1.2, -0.4)} impacts={[[37.8, 0.1], [40.5, 0.1], [42.6, 0.12]]} /><Lights warm="#ffd9c4" /><Arena t={t} />
  {[-3.4, 0, 3.4].map((x, i) => (<group key={i} position={[x, 4.6 + Math.sin(t * 2.4 + i * 2.1) * 0.35, -6.2]}>
    <Cyl p={[0, 0, 0]} rt={1.35} h={0.3} color={["#ff5a4a", "#ffd36a", "#8ae8ff"][i]} line={2} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 0, 0.2]} rt={0.85} h={0.1} color="#14141c" line={1} rot={[Math.PI / 2, 0, 0]} />
    <Ball p={[0, 0, 0.35]} r={0.3} color="#f5f7fa" />
  </group>))}
  <Piece p={[0, 1.6, -6.6]} s={0.85} t={t} />
  <Person p={[-5.2, -1.15, -3.8]} h={3.1} look={girl} f={f} shadow pose={{ mood: "shock", arms: "head" }} />
  <Person p={[5.2, -1.15, -3.6]} h={4.0} look={opB} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [-1, 0.4], lookX: -0.5 }} />
  <Board p={[0, 12.6, -10.2]} w={13.8} bg="#160608" frame="#ff5a4a" lines={[{ t: "CONTROVERSIAL", s: 124, c: "#ff9a8a" }, { t: "DRAW CLAIM", s: 140, c: "#ffd36a" }]} />
  {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="STRONGER POSITION — PROCEDURE QUESTIONED" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
</>); };
/* S8 game four */
const S8 = ({ t, f }: Ctx) => { const bK = seg(t, 50.6, 51.1, Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(47.12, 53.42, -1.2, 0.6)} impacts={[[47.3, 0.1], [50.7, 0.12]]} /><Lights warm="#cfe8ff" /><Arena t={t} />
  <Piece p={[-2.4, 3.2, -6.2]} s={1.1} t={t} color="#24242e" accent="#c8102e" tilt={0.38} />
  <Piece p={[3.4, 3.8, -6.4]} s={1.05} t={t + 1} color="#f5f0d8" accent="#c9a227" king />
  <Person p={[-5.0, -1.15, -3.8]} h={3.1} look={girl} f={f} shadow pose={{ mood: "shock", arms: "head", nerv: 0.3 }} />
  <Person p={[5.4, -1.15, -3.6]} h={4.0} look={opA} f={f} shadow pose={{ mood: "happy", arms: "up", lookX: -0.5 }} />
  <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#8ae8ff" lines={[{ t: "MUST WIN", s: 140, c: "#f5f7fa" }, { t: "WITH BLACK", s: 136, c: "#8ae8ff" }]} />
  {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="ZHU CLOSES THE MATCH 3–1" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
</>); };
/* S9 payoff */
const S9 = ({ t, f }: Ctx) => { const qK = seg(t, 59.4, 59.9, Easing.out(Easing.back(1.8))); const brandK = seg(t, 62.5, 62.9, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={mk(53.42, 63.4, 0, 0)} impacts={[[53.6, 0.1], [59.5, 0.12]]} /><Lights warm="#ffe9c4" /><Arena t={t} />
  <Medal p={[-2.0, 4.0, -6.2]} s={1.25} t={t} />
  <Piece p={[3.8, 3.0, -6.4]} s={0.9} t={t} />
  <Person p={[1.4, -1.15, -3.6]} h={3.2} look={girl} f={f} shadow pose={{ mood: "happy", arms: "up", lookX: -0.3 }} />
  <Board p={[0, 12.6, -10.2]} w={13.8} bg="#160608" frame="#ffd36a" lines={[{ t: "SILVER BEFORE 12", s: 124, c: "#ffd36a" }, { t: "FIRST WORLD BLITZ", s: 110, c: "#ff9a8a" }]} />
  {qK > 0.02 && t < 62.5 ? <group position={[0, 8.5, -3.2]} scale={[qK, qK, 1]}><Strip text="FUTURE CHAMPION, OR ROBBED BY THE CLAIM?" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  {brandK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[brandK, brandK, 1]}><Strip text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" frame="#7a4a8c" /></group> : null}
</>); };
const CUTS = [0, 7.46, 13.61, 22.2, 29.19, 34.42, 37.54, 47.12, 53.42, 63.4];
export const TdnV152: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#160608">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#081426" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#160608" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1a10" trans="zoom">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#081426" trans="whip">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#160608" trans="zoom">{(c) => <S6 {...c} />}</Scene>
    <Scene start={CUTS[6]} end={CUTS[7]} bg="#160608" trans="flash">{(c) => <S7 {...c} />}</Scene>
    <Scene start={CUTS[7]} end={CUTS[8]} bg="#081426" trans="zoom">{(c) => <S8 {...c} />}</Scene>
    <Scene start={CUTS[8]} end={CUTS[9]} bg="#160608" trans="zoom">{(c) => <S9 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,180,120,.05)" />
    <Captions />
  </AbsoluteFill>);
};
