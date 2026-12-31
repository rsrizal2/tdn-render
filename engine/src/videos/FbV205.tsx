// FB #205 Argentina extreme heat feels-like 55C (1 Jan 2027 FB 22:00) SOBER, no comedy.
// 55C is FEELS-LIKE not air temperature. Deaths attributed to local health authorities.
// Generic thermometer/sun/houses/calendar/pole/tree stand-ins. 720x1280 30fps 893 frames 29.77s.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key, SpotCone } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const elder: Look = { skin: "#c98a5e", body: "#5a4a3a", outfit: "shirt", shirt: "#5a4a3a", hair: "short", hairColor: "#d8d8d8", shoe: "#2a2a2a" };
const neighbour: Look = { skin: "#a86a42", body: "#2a5a7a", outfit: "shirt", shirt: "#2a5a7a", hair: "short", hairColor: "#1a1a1a", shoe: "#f5f7fa" };
const medic: Look = { skin: "#b87a4e", body: "#e8eef2", outfit: "shirt", shirt: "#e8eef2", hair: "short", hairColor: "#241a12", shoe: "#2a2a2a" };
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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.15) contrast(1.06) brightness(1.02)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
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
const Backdrop: React.FC<{ t: number; wall?: string }> = ({ t, wall = "#3a1608" }) => (<>
  <Floor kind="tile" a="#5a3a22" b="#4a2e1a" unit={2.0} w={60} d={52} />
  <Box p={[0, 0.06, -7.8]} s={[30, 0.1, 0.5]} color="#e07830" line={0} />
  {[-10.5, 10.5].map((x, i) => (<group key={i}>
    <Box p={[x, 4.2, -11]} s={[5.5, 8.4, 1.2]} color="#6a3418" line={2} />
    {[1.8, 3.4, 5.0, 6.6].map((y, j) => <Box key={j} p={[x, y, -10.32]} s={[4.8, 0.85, 0.1]} color={["#a85a28", "#8a4520", "#c07838", "#7a3a1c"][(j + i) % 4]} line={0} />)}
  </group>))}
  <Box p={[0, 11.6, -14.2]} s={[34, 4.2, 0.4]} color={wall} line={0} />
  {[-8, 8].map((x, i) => <group key={i}><SpotCone p={[x, 12.6, -8]} h={11} r={4.2} color="#ffd9a0" o={0.1} /><Glow p={[x, 12.5, -8]} r={1.5} color="#ffb84a" o={0.42} /></group>)}
</>);
/* Hero: giant thermometer, red column rises to the 55 mark */
const Thermometer: React.FC<{ p: V3; s?: number; k: number }> = ({ p, s = 1, k }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 4.4, -0.35]} s={[2.6, 9.6, 0.5]} color="#f2ead8" line={2} />
    <Cyl p={[0, 5.2, 0]} rt={0.62} h={7.6} color="#dfe9f2" line={2} />
    <Cyl p={[0, 1.9 + 3.3 * k, 0.42]} rt={0.4} h={0.4 + 6.6 * k} color="#d92b1e" line={0} />
    <Ball p={[0, 1.55, 0.35]} r={1.05} color="#d92b1e" />
    <Ball p={[-0.35, 1.9, 1.15]} r={0.3} color="#ff8a7a" />
    {[2.6, 3.8, 5.0, 6.2, 7.4, 8.6].map((y, i) => <Box key={i} p={[1.0, y, 0.05]} s={[i % 2 ? 0.55 : 0.85, 0.12, 0.08]} color="#2a1a10" line={0} />)}
    <CanvasPlane p={[0, 9.55, 0.05]} s={[2.4, 0.85]} px={[512, 182]} draw={(c, W, H) => { c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#d92b1e"; c.font = "900 118px Inter, Arial"; c.fillText("55°", W / 2, H / 2 + 4); }} />
    <Box p={[0, 0.35, 0]} s={[3.4, 0.7, 1.8]} color="#4a2e1a" line={2} />
  </group>
);
/* Hero: blazing sun with slowly turning rays */
const Sun: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={p} scale={[s, s, s]}>
    <group rotation={[0, 0, t * 0.12]}>
      {Array.from({ length: 12 }).map((_, i) => { const a = i * Math.PI / 6; return <Box key={i} p={[Math.cos(a) * 2.5, Math.sin(a) * 2.5, -0.2]} s={[1.5, 0.42, 0.3]} color="#f59a1e" line={1} rot={[0, 0, a]} />; })}
    </group>
    <Ball p={[0, 0, 0]} r={1.85} color="#ffb81e" />
    <Ball p={[-0.55, 0.6, 1.55]} r={0.5} color="#ffd36a" />
  </group>
);
/* Small town house row */
const House: React.FC<{ p: V3; s?: number; c: string }> = ({ p, s = 1, c }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 1.5, 0]} s={[3.4, 3.0, 2.2]} color={c} line={2} />
    <Box p={[0, 3.35, 0]} s={[2.15, 2.15, 2.6]} color="#8a3a20" line={2} rot={[0, 0, Math.PI / 4]} />
    <Box p={[0, 1.05, 1.14]} s={[0.95, 2.1, 0.1]} color="#3a2412" line={1} />
    {[-1.05, 1.05].map((x, i) => <Box key={i} p={[x, 2.0, 1.14]} s={[0.85, 0.85, 0.1]} color="#ffe9b0" line={1} />)}
  </group>
);
/* Calendar card Dec 24-27 */
const CalendarCard: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 3.6, 0]} s={[7.6, 7.2, 0.5]} color="#f5f2ea" line={2} />
    <Box p={[0, 6.55, 0.1]} s={[7.6, 1.3, 0.55]} color="#b81e14" line={2} />
    <CanvasPlane p={[0, 6.55, 0.42]} s={[7.0, 1.1]} px={[1024, 160]} draw={(c, W, H) => { c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#fff"; c.font = "900 104px Inter, Arial"; c.fillText("DECEMBER", W / 2, H / 2 + 3); }} />
    {[24, 25, 26, 27].map((d, i) => (<group key={d}>
      <Box p={[-2.7 + i * 1.8, 4.3, 0.3]} s={[1.55, 1.9, 0.12]} color={d === 25 ? "#f2c94c" : "#e2d8c4"} line={2} />
      <CanvasPlane p={[-2.7 + i * 1.8, 4.3, 0.4]} s={[1.4, 1.1]} px={[256, 200]} draw={(c, W, H) => { c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#2a1a10"; c.font = "900 128px Inter, Arial"; c.fillText(String(d), W / 2, H / 2 + 4); }} />
    </group>))}
    <CanvasPlane p={[0, 1.9, 0.32]} s={[7.0, 1.3]} px={[1024, 190]} draw={(c, W, H) => { c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#b81e14"; c.font = "900 104px Inter, Arial"; c.fillText("CHRISTMAS WEEK", W / 2, H / 2 + 3); }} />
    {[-2.6, 2.6].map((x, i) => <Cyl key={i} p={[x, 7.45, 0]} rt={0.16} h={0.7} color="#8a96a8" line={1} />)}
  </group>
);
/* Power pole + water tap (cuts) */
const PoleTap: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[-2.6, 4.4, 0]} rt={0.28} h={8.8} color="#5a4028" line={2} />
    <Box p={[-2.6, 8.2, 0]} s={[3.6, 0.32, 0.32]} color="#5a4028" line={2} />
    {[-4.1, -2.6, -1.1].map((x, i) => <Ball key={i} p={[x, 8.55, 0]} r={0.22} color="#d8e2ea" />)}
    <Box p={[0.6, 7.4, 0]} s={[4.6, 0.1, 0.1]} color="#1a1a1a" line={0} rot={[0, 0, -0.32]} />
    <Cyl p={[2.9, 2.0, 0]} rt={0.34} h={4.0} color="#7a8a9a" line={2} />
    <Box p={[2.35, 3.95, 0]} s={[1.5, 0.42, 0.42]} color="#7a8a9a" line={2} />
    <Cyl p={[1.75, 3.55, 0]} rt={0.2} h={0.7} color="#5a6a7a" line={1} />
    <Ball p={[1.75, 2.95, 0]} r={0.17} color="#7ec8ff" />
    <Box p={[1.75, 0.5, 0]} s={[1.7, 1.0, 1.2]} color="#a85a28" line={2} />
  </group>
);
/* Shade tree + water bottle */
const Tree: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[0, 2.6, 0]} rt={0.42} rb={0.62} h={5.2} color="#5a3a20" line={2} />
    {[[0, 7.0, 0, 2.6], [-1.9, 6.0, 0.3, 1.8], [1.9, 6.1, -0.2, 1.9], [0.4, 8.3, 0.2, 1.7]].map((b, i) => (
      <Ball key={i} p={[b[0] + Math.sin(t * 0.8 + i) * 0.08, b[1], b[2]]} r={b[3]} color={i % 2 ? "#2a7a3a" : "#35934a"} />
    ))}
  </group>
);
const Bottle: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[0, 1.5, 0]} rt={0.85} h={3.0} color="#a8dcff" line={2} />
    <Cyl p={[0, 1.25, 0.02]} rt={0.72} h={2.3} color="#3a9ad9" line={0} />
    <Cyl p={[0, 3.25, 0]} rt={0.42} h={0.6} color="#a8dcff" line={2} />
    <Cyl p={[0, 3.72, 0]} rt={0.46} h={0.42} color="#1e6ab8" line={2} />
    <Box p={[0, 1.7, 0.8]} s={[1.15, 0.85, 0.08]} color="#f5f7fa" line={1} />
  </group>
);

const K1: Key[] = [{ t: 0, pos: [2.0, 5.0, 14.8], look: [0, 5.4, -6], fov: 60 }, { t: 3.45, pos: [-1.2, 4.7, 12.8], look: [0, 5.4, -6], fov: 57 }];
const S1 = ({ t, f }: Ctx) => { const k = seg(t, 0.2, 2.6, Easing.out(Easing.cubic)); return (<>
  <Cam t={t} keys={K1} impacts={[[0.08, 0.06]]} /><Lights warm="#ffd9a0" /><Backdrop t={t} />
  <Sun p={[5.5, 8.0, -9.5]} s={0.78} t={t} />
  <Thermometer p={[-1.6, 0.3, -6.6]} s={1.02} k={Math.max(k, 0.35)} />
  <House p={[3.6, 0.2, -7.6]} s={0.95} c="#e8d8b8" />
  <House p={[6.4, 0.2, -9.2]} s={0.8} c="#d8c8a8" />
  <Person p={[3.4, 0, -3.8]} h={4.6} look={elder} f={f} pose={{ mood: "worry", arms: "head", lookX: -0.4 }} />
  <Glow p={[-1.6, 5.2, -7]} r={5.2} color="#ff7a3a" o={0.24} />
  <Board p={[0, 12.9, -10.6]} w={13.8} bg="#2a0d04" frame="#ff7a3a" lines={[{ t: "55°C FEELS-LIKE!", s: 124, c: "#ffb84a" }, { t: "NORTHERN ARGENTINA", s: 92, c: "#f5f7fa" }]} />
</>); };
const K2: Key[] = [{ t: 3.45, pos: [-2.2, 5.2, 14.8], look: [0, 5.4, -6], fov: 60 }, { t: 8.71, pos: [0.6, 4.8, 12.6], look: [0, 5.4, -6], fov: 57 }];
const S2 = ({ t, f }: Ctx) => { const bK = seg(t, 4.85, 5.3, Easing.out(Easing.back(1.4))); return (<>
  <Cam t={t} keys={K2} impacts={[[4.9, 0.06]]} /><Lights warm="#ffd9a0" /><Backdrop t={t} wall="#2e1206" />
  <House p={[-4.3, 0.2, -7.4]} s={1.05} c="#e8d8b8" />
  <House p={[4.3, 0.2, -7.4]} s={1.05} c="#dcc9a4" />
  <Sign p={[-4.3, 6.55, -6.6]} s={[5.6, 1.2]} text="JUJUY" bg="#2a0d04" fg="#ffb84a" size={130} frame="#ff7a3a" />
  <Sign p={[4.3, 6.55, -6.6]} s={[5.6, 1.2]} text="SALTA" bg="#2a0d04" fg="#ffb84a" size={130} frame="#ff7a3a" />
  <Sun p={[0, 8.75, -10.5]} s={0.58} t={t} />
  <Person p={[0, 0, -3.9]} h={4.8} look={medic} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [1, 0.3], lookX: 0.3 }} />
  <Glow p={[0, 4.6, -7]} r={5.2} color="#ff7a3a" o={0.2} />
  <Board p={[0, 12.9, -10.6]} w={13.8} bg="#2a0d04" frame="#d92b1e" lines={[{ t: "AT LEAST 37 DEATHS", s: 104, c: "#f5f7fa" }, { t: "LINKED TO THE HEAT*", s: 92, c: "#ffb84a" }]} />
  {bK > 0.02 ? <group position={[0, 8.15, -7.2]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 1.05]} text="*LOCAL HEALTH AUTHORITIES" bg="#1a0d04" fg="#f5f7fa" size={112} frame="#e07830" /></group> : null}
</>); };
const K3: Key[] = [{ t: 8.71, pos: [2.2, 5.2, 14.8], look: [0, 5.4, -6], fov: 60 }, { t: 16.64, pos: [-0.8, 4.8, 12.4], look: [0, 5.4, -6], fov: 56 }];
const S3 = ({ t, f }: Ctx) => { const bK = seg(t, 10.8, 11.25, Easing.out(Easing.back(1.4))); return (<>
  <Cam t={t} keys={K3} impacts={[[10.9, 0.06]]} /><Lights warm="#ffe2c0" /><Backdrop t={t} wall="#33160a" />
  <CalendarCard p={[-2.2, 0.4, -7.0]} s={1.02} />
  <House p={[4.6, 0.2, -8.2]} s={0.95} c="#e8d8b8" />
  <Person p={[3.9, 0, -3.9]} h={4.6} look={elder} f={f} pose={{ mood: "worry", arms: "head", lookX: -0.4 }} />
  <Glow p={[-2.2, 4.6, -7]} r={5.0} color="#ffb84a" o={0.2} />
  <Board p={[0, 12.9, -10.6]} w={13.8} bg="#2a0d04" frame="#d92b1e" lines={[{ t: "34 DEATHS IN JUJUY", s: 104, c: "#f5f7fa" }, { t: "ALL OVER 60 YEARS OLD", s: 88, c: "#ffb84a" }]} />
  {bK > 0.02 ? <group position={[0, 9.35, -7.2]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[11.8, 1.05]} text="DEC 24-27 · MANY ALREADY ILL" bg="#1a0d04" fg="#f5f7fa" size={110} frame="#e07830" /></group> : null}
</>); };
const K4: Key[] = [{ t: 16.64, pos: [-2.0, 5.2, 14.8], look: [0, 5.4, -6], fov: 60 }, { t: 22.19, pos: [0.8, 4.8, 12.6], look: [0, 5.4, -6], fov: 57 }];
const S4 = ({ t, f }: Ctx) => { const k = seg(t, 17.6, 19.6, Easing.out(Easing.cubic)); return (<>
  <Cam t={t} keys={K4} impacts={[[19.0, 0.06]]} /><Lights warm="#ffd9a0" /><Backdrop t={t} wall="#2e1206" />
  <Thermometer p={[-2.9, 0.3, -6.8]} s={1.05} k={Math.max(k, 0.55)} />
  <Box p={[2.9, 0.3 + 2.55 * Math.max(k, 0.3), -6.8]} s={[2.7, 5.1 * Math.max(k, 0.3), 1.9]} color="#e07830" line={2} />
  <Sign p={[2.9, 6.15, -6.4]} s={[5.4, 1.15]} text="USUAL 43°C" bg="#2a1a0a" fg="#ffd9a0" size={122} frame="#e07830" />
  <Sign p={[-2.9, 10.05, -6.4]} s={[5.8, 1.15]} text="EL TALAR 55°C" bg="#3a0a04" fg="#ffb84a" size={122} frame="#d92b1e" />
  <Sun p={[5.7, 8.7, -10]} s={0.62} t={t} />
  <Glow p={[0, 5.0, -7]} r={5.4} color="#ff7a3a" o={0.24} />
  <Board p={[0, 12.9, -10.6]} w={13.8} bg="#2a0d04" frame="#ff7a3a" lines={[{ t: "FEELS-LIKE, NOT AIR TEMP", s: 90, c: "#f5f7fa" }, { t: "55°C vs USUAL 43°C", s: 100, c: "#ffb84a" }]} />
</>); };
const K5: Key[] = [{ t: 22.19, pos: [2.0, 5.2, 14.8], look: [0, 5.5, -6], fov: 60 }, { t: 26.48, pos: [-0.8, 4.8, 12.4], look: [0, 5.5, -6], fov: 56 }];
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K5} impacts={[[22.4, 0.06], [24.8, 0.06]]} /><Lights warm="#ffd9a0" /><Backdrop t={t} wall="#38100a" />
  <PoleTap p={[1.3, 0.2, -7.6]} s={1.08} />
  <House p={[5.9, 0.2, -9.4]} s={0.85} c="#e8d8b8" />
  <House p={[-5.6, 0.2, -9.0]} s={0.85} c="#dcc9a4" />
  <Person p={[-3.8, 0, -3.9]} h={4.6} look={neighbour} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [1, 0.3], lookX: 0.4 }} />
  <Glow p={[0, 5.0, -7]} r={5.2} color="#d92b1e" o={0.2} />
  <Board p={[0, 12.9, -10.6]} w={13.8} bg="#3a0604" frame="#d92b1e" lines={[{ t: "RED ALERT DEC 23-26", s: 100, c: "#ffb0a0" }, { t: "POWER + WATER CUTS", s: 96, c: "#f5f7fa" }]} />
</>);
const K6: Key[] = [{ t: 26.48, pos: [0, 5.2, 14.8], look: [0, 5.4, -6], fov: 60 }, { t: 29.77, pos: [0, 4.8, 12.4], look: [0, 5.4, -6], fov: 56 }];
const S6 = ({ t, f }: Ctx) => { const brandK = seg(t, 28.6, 29.0, Easing.out(Easing.back(1.4))); return (<>
  <Cam t={t} keys={K6} impacts={[[27.2, 0.05]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} wall="#1c2a1a" />
  <Tree p={[-2.6, 0.2, -7.4]} s={1.05} t={t} />
  <Bottle p={[3.3, 0.2, -6.4]} s={1.15} />
  <Person p={[-3.6, 0, -3.8]} h={4.5} look={elder} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.7, armR: [1, 0.2], lookX: 0.4 }} />
  <Person p={[0.6, 0, -3.8]} h={4.8} look={neighbour} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [-1, 0.3], lookX: -0.4 }} />
  <Glow p={[-1, 4.6, -7]} r={5.2} color="#7ae8a0" o={0.18} />
  <Board p={[0, 12.9, -10.6]} w={13.8} bg="#0d2416" frame="#35934a" lines={[{ t: "HYDRATE · FIND SHADE", s: 96, c: "#b0f2c0" }, { t: "CHECK OLDER NEIGHBOURS", s: 88, c: "#f5f7fa" }]} />
  {brandK > 0.02 ? <group position={[0, 9.6, -6.6]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={120} frame="#7a4a8c" /></group> : null}
</>); };
const CUTS = [0, 3.45, 8.71, 16.64, 22.19, 26.48, 29.77];
export const FbV205: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#3a1608">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#2e1206" trans="ghost">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#33160a" trans="zoom">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#2e1206" trans="ghost">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#38100a" trans="zoom">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#1c2a1a" trans="ghost">{(c) => <S6 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,180,100,.05)" />
    <Captions />
  </AbsoluteFill>);
};
