// FB #203 Liverpool 0-2 -> 5-2 comeback at Aston Villa, PL first per Opta (1 Jan 2027 FB 12:00)
// Generic stadium/kits, no crests/logos/real faces. 720x1280 30fps 836 frames 27.87s.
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
const red: Look = { skin: "#d9a066", body: "#c8102e", outfit: "shirt", shirt: "#c8102e", hair: "short", hairColor: "#241a12", shoe: "#f5f7fa" };
const claret: Look = { skin: "#8a5a3a", body: "#670e36", outfit: "shirt", shirt: "#670e36", hair: "short", hairColor: "#14141c", shoe: "#14141c" };
const ref: Look = { skin: "#c98a5a", body: "#101828", outfit: "shirt", shirt: "#101828", hair: "short", hairColor: "#3a3a3a", shoe: "#14141c" };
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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.18) contrast(1.07) brightness(1.02)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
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
const Backdrop: React.FC<{ t: number; wall?: string }> = ({ t, wall = "#0a1a2e" }) => (<>
  <Floor kind="tile" a="#14532d" b="#0f4023" unit={2.0} w={60} d={52} />
  {[-6, -3, 0, 3, 6].map((x, i) => <Box key={i} p={[x, 0.04, -3]} s={[1.4, 0.06, 18]} color={i % 2 ? "#1a6a3a" : "#14532d"} line={0} />)}
  <Box p={[0, 0.08, -3]} s={[16, 0.08, 0.28]} color="#f5f7fa" line={0} />
  {[-11, 11].map((x, i) => (<group key={i}>
    <Box p={[x, 4.6, -11]} s={[6, 9.2, 1.2]} color="#1c2a44" line={2} />
    {[2.0, 3.8, 5.6, 7.4].map((y, j) => <Box key={j} p={[x, y, -10.32]} s={[5.3, 0.9, 0.1]} color={["#670e36", "#c8102e", "#2a5a8a", "#670e36"][(j + i) % 4]} line={0} />)}
    <Cyl p={[x * 0.82, 11.4, -9]} rt={0.14} h={4.6} color="#8a94a6" line={1} />
    <Glow p={[x * 0.82, 13.9, -9]} r={1.7} color="#fff2c4" o={0.5} />
    <SpotCone p={[x * 0.82, 13.4, -8]} h={12} r={4.6} color="#ffe9c4" o={0.09} />
  </group>))}
  <Box p={[0, 12.2, -14.6]} s={[36, 4.6, 0.4]} color={wall} line={0} />
</>);
/* Hero: giant stadium scoreboard */
const Scoreboard: React.FC<{ p: V3; s?: number; t: number; home: string; away: string; label: string }> = ({ p, s = 1, t, home, away, label }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[-3.6, 1.6, 0]} s={[0.7, 3.2, 0.7]} color="#2a3444" line={2} />
    <Box p={[3.6, 1.6, 0]} s={[0.7, 3.2, 0.7]} color="#2a3444" line={2} />
    <Box p={[0, 5.6, 0]} s={[11.4, 5.6, 0.8]} color="#0b1220" line={2} />
    <Box p={[0, 8.62, 0.2]} s={[11.8, 0.5, 1.0]} color="#c8102e" line={2} />
    {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((x, i) => <Ball key={i} p={[x, 8.62, 0.78]} r={0.2} color={Math.floor(t * 2 + i) % 2 ? "#ffd36a" : "#fff2c4"} />)}
    <CanvasPlane p={[0, 5.9, 0.46]} s={[10.6, 3.6]} px={[1024, 348]} draw={(c, W, H) => {
      c.textAlign = "center"; c.textBaseline = "middle";
      c.fillStyle = "#7ad0ff"; c.font = "900 64px Inter, Arial"; c.fillText("ASTON VILLA", W * 0.26, 52);
      c.fillStyle = "#ff5a6a"; c.fillText("LIVERPOOL", W * 0.74, 52);
      c.fillStyle = "#f5f7fa"; c.font = "900 190px Inter, Arial"; c.fillText(`${home} - ${away}`, W / 2, H / 2 + 34);
    }} />
    <CanvasPlane p={[0, 3.35, 0.46]} s={[10.6, 0.95]} px={[1024, 92]} draw={(c, W, H) => {
      c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#ffd36a"; c.font = "900 62px Inter, Arial"; c.fillText(label, W / 2, H / 2 + 2);
    }} />
  </group>
);
/* Hero: goal + giant ball */
const Goal: React.FC<{ p: V3; s?: number; t: number; ballX?: number }> = ({ p, s = 1, t, ballX = 0 }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[-4.6, 2.6, 0]} rt={0.22} h={5.2} color="#f5f7fa" line={2} />
    <Cyl p={[4.6, 2.6, 0]} rt={0.22} h={5.2} color="#f5f7fa" line={2} />
    <Box p={[0, 5.25, 0]} s={[9.6, 0.42, 0.42]} color="#f5f7fa" line={2} />
    {[-3.6, -2.4, -1.2, 0, 1.2, 2.4, 3.6].map((x, i) => <Box key={i} p={[x, 2.6, -0.9]} s={[0.07, 5.0, 0.07]} color="#c9d4e4" line={0} />)}
    {[1.2, 2.4, 3.6, 4.8].map((y, i) => <Box key={i} p={[0, y, -0.9]} s={[9.2, 0.07, 0.07]} color="#c9d4e4" line={0} />)}
    <group position={[ballX, 1.5 + Math.abs(Math.sin(t * 2.4)) * 0.7, 0.9]} rotation={[t * 1.4, t * 0.9, 0]}>
      <Ball p={[0, 0, 0]} r={1.45} color="#f5f7fa" />
      <Ball p={[0.8, 0.7, 1.05]} r={0.42} color="#101828" />
      <Ball p={[-0.9, -0.5, 1.0]} r={0.42} color="#101828" />
      <Ball p={[0.1, -1.0, 0.95]} r={0.4} color="#c8102e" />
    </group>
  </group>
);
/* Hero: giant red card + VAR screen */
const RedCard: React.FC<{ p: V3; s?: number; k: number }> = ({ p, s = 1, k }) => (
  <group position={p} scale={[s * Math.max(k, 0.01), s * Math.max(k, 0.01), s]} rotation={[0, 0, -0.08]}>
    <Box p={[0, 0, 0]} s={[4.6, 6.8, 0.35]} color="#d90429" line={2} />
    <Box p={[0, 2.7, 0.22]} s={[3.9, 0.8, 0.08]} color="#8a0219" line={0} />
    <CanvasPlane p={[0, -0.4, 0.24]} s={[4.2, 3.4]} px={[420, 340]} draw={(c, W, H) => {
      c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#ffffff"; c.font = "900 150px Inter, Arial";
      c.fillText("RED", W / 2, H / 2 - 78); c.fillText("CARD", W / 2, H / 2 + 78);
    }} />
  </group>
);
/* Hero: five rising goal bars 2-1 .. 5-2 */
const Ladder: React.FC<{ p: V3; s?: number; k: number }> = ({ p, s = 1, k }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} s={[11.6, 0.6, 2.6]} color="#2a3444" line={2} />
    {[2.2, 3.6, 5.0, 6.4, 7.8].map((h, i) => {
      const kk = clamp(k * 5 - i);
      return (<group key={i}>
        <Box p={[-4.4 + i * 2.2, 0.6 + (h * kk) / 2, 0]} s={[1.8, Math.max(h * kk, 0.05), 2.0]} color="#c8102e" line={2} />
        <Box p={[-4.4 + i * 2.2, 0.6 + h * kk + 0.28, 0]} s={[2.05, 0.5, 2.3]} color="#ffd36a" line={2} />
      </group>);
    })}
    <Box p={[5.9, 0.6 + 1.4, -0.4]} s={[1.5, 2.8, 1.8]} color="#670e36" line={2} />
  </group>
);
/* Hero: record trophy */
const Trophy: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={p} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.7) * 0.18, 0]}>
    <Cyl p={[0, 4.6, 0]} rt={2.6} h={3.6} color="#f2c94c" line={2} />
    <Cyl p={[0, 6.55, 0]} rt={2.85} h={0.45} color="#ffd36a" line={2} />
    {[-3.1, 3.1].map((x, i) => <Cyl key={i} p={[x, 5.2, 0]} rt={0.32} h={2.4} color="#c9a227" line={1} rot={[0, 0, i ? 0.5 : -0.5]} />)}
    <Cyl p={[0, 2.2, 0]} rt={0.65} h={1.6} color="#c9a227" line={2} />
    <Box p={[0, 1.15, 0]} s={[3.6, 0.7, 2.2]} color="#5a3a22" line={2} />
    <Ball p={[0, 4.8, 2.55]} r={0.85} color="#c8102e" />
  </group>
);
const K1: Key[] = [{ t: 0, pos: [2.0, 5.2, 14.8], look: [0, 5.6, -6], fov: 60 }, { t: 3.73, pos: [-1.2, 4.9, 12.6], look: [0, 5.6, -6], fov: 57 }];
const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.08, 0.07], [1.6, 0.07]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} />
  <Scoreboard p={[0, 0.2, -7.2]} s={1.02} t={t} home="2" away="5" label="FROM 2-0 DOWN!" />
  <Person p={[-4.4, 0, -3.2]} h={4.8} look={red} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0.4 }} />
  <Person p={[4.4, 0, -3.2]} h={4.8} look={claret} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [-1, 0.3], lookX: -0.4 }} />
  <Glow p={[0, 5, -7]} r={5.6} color="#ff5a6a" o={0.2} />
  <Board p={[0, 13.1, -10.8]} w={13.8} bg="#1a0508" frame="#ff5a6a" lines={[{ t: "0-2 → 5-2", s: 128, c: "#ffd36a" }, { t: "LIVERPOOL COMEBACK!", s: 88, c: "#f5f7fa" }]} />
</>);
const K2: Key[] = [{ t: 3.73, pos: [-2.2, 5.2, 14.8], look: [0, 5.4, -6], fov: 60 }, { t: 7.7, pos: [0.6, 4.8, 12.6], look: [0, 5.4, -6], fov: 57 }];
const S2 = ({ t, f }: Ctx) => { const bK = seg(t, 6.2, 6.65, Easing.out(Easing.back(1.6))); return (<>
  <Cam t={t} keys={K2} impacts={[[4.2, 0.06], [6.3, 0.07]]} /><Lights warm="#dfe9ff" /><Backdrop t={t} wall="#160a24" />
  <Goal p={[0, 0.3, -7.4]} s={1.05} t={t} ballX={-2.4} />
  <Person p={[-4.2, 0, -3.4]} h={4.8} look={claret} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0.4 }} />
  <Person p={[4.2, 0, -3.4]} h={4.8} look={red} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [-1, 0.3], lookX: -0.4 }} />
  <Glow p={[0, 4.4, -7]} r={5.2} color="#7ad0ff" o={0.18} />
  <Board p={[0, 13.1, -10.8]} w={13.8} bg="#160a24" frame="#7ad0ff" lines={[{ t: "VILLA 2-0 UP", s: 112, c: "#7ad0ff" }, { t: "TORRES 21' · McGINN PEN 26'", s: 78, c: "#f5f7fa" }]} />
  {bK > 0.02 ? <group position={[0, 10.7, -7.2]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[11.4, 1.1]} text="26 MINUTES: CRUISING" bg="#160a24" fg="#ffd36a" size={126} frame="#ffd36a" /></group> : null}
</>); };
const K3: Key[] = [{ t: 7.7, pos: [2.2, 5.2, 14.8], look: [0, 5.4, -6], fov: 60 }, { t: 12.5, pos: [-0.8, 4.8, 12.4], look: [0, 5.4, -6], fov: 56 }];
const S3 = ({ t, f }: Ctx) => { const k = seg(t, 8.6, 9.15, Easing.out(Easing.back(1.5))); const bK = seg(t, 11.3, 11.75, Easing.out(Easing.back(1.6))); return (<>
  <Cam t={t} keys={K3} impacts={[[8.8, 0.08], [11.5, 0.06]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} wall="#20060c" />
  <RedCard p={[0, 5.3, -7.0]} s={1.05} k={k} />
  <Person p={[-4.3, 0, -3.4]} h={4.9} look={ref} f={f} pose={{ mood: "deadpan", arms: "up", lookX: 0.4 }} />
  <Person p={[4.3, 0, -3.4]} h={4.8} look={claret} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [-1, 0.3], lookX: -0.4 }} />
  <Glow p={[0, 5, -7]} r={5.2} color="#ff2a3c" o={0.24} />
  <Board p={[0, 13.1, -10.8]} w={13.8} bg="#20060c" frame="#ff2a3c" lines={[{ t: "MINGS SENT OFF 40'", s: 100, c: "#ff5a6a" }, { t: "VAR REVIEW · VILLA 10 MEN", s: 80, c: "#f5f7fa" }]} />
  {bK > 0.02 ? <group position={[0, 10.7, -7.2]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[11.4, 1.1]} text="10 vs 11 FROM HERE" bg="#20060c" fg="#ffd36a" size={126} frame="#ffd36a" /></group> : null}
</>); };
const K4: Key[] = [{ t: 12.5, pos: [-2.0, 5.2, 14.8], look: [0, 5.4, -6], fov: 60 }, { t: 15.03, pos: [0.8, 4.8, 12.4], look: [0, 5.4, -6], fov: 56 }];
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[12.7, 0.07], [14.0, 0.06]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} />
  <Scoreboard p={[0, 0.2, -7.2]} s={1.02} t={t} home="2" away="1" label="NYONI 45+8' — GAME ON" />
  <Person p={[-4.4, 0, -3.2]} h={4.8} look={red} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0.4 }} />
  <Person p={[4.4, 0, -3.2]} h={4.8} look={claret} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [-1, 0.3], lookX: -0.4 }} />
  <Glow p={[0, 5, -7]} r={5.4} color="#ffd36a" o={0.22} />
  <Board p={[0, 13.1, -10.8]} w={13.8} bg="#1a0508" frame="#ffd36a" lines={[{ t: "2-1 BEFORE HALF-TIME", s: 96, c: "#ffd36a" }, { t: "NYONI PULLS ONE BACK", s: 84, c: "#f5f7fa" }]} />
</>);
const K5: Key[] = [{ t: 15.03, pos: [2.0, 5.2, 14.8], look: [0, 5.4, -6], fov: 60 }, { t: 20.55, pos: [-0.8, 4.8, 12.4], look: [0, 5.4, -6], fov: 56 }];
const S5 = ({ t, f }: Ctx) => { const k = seg(t, 15.4, 19.9, Easing.out(Easing.cubic)); const bK = seg(t, 17.2, 17.65, Easing.out(Easing.back(1.6))); return (<>
  <Cam t={t} keys={K5} impacts={[[15.9, 0.07], [17.3, 0.07], [19.2, 0.06]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} wall="#12081f" />
  <Ladder p={[-0.7, 0.3, -7.0]} s={0.98} k={k} />
  <Person p={[-4.6, 0, -3.2]} h={4.8} look={red} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0.4 }} />
  <Glow p={[0, 4.6, -7]} r={5.4} color="#ff5a6a" o={0.22} />
  <Board p={[0, 13.1, -10.8]} w={13.8} bg="#12081f" frame="#ff5a6a" lines={[{ t: "MAC ALLISTER · CHIESA", s: 92, c: "#f5f7fa" }, { t: "KOUMAS · WIRTZ — 5-2!", s: 96, c: "#ffd36a" }]} />
  {bK > 0.02 ? <group position={[0, 10.7, -7.2]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 1.1]} text="CHIESA: FIRST TOUCH, GOAL!" bg="#1a0508" fg="#ffd36a" size={122} frame="#ffd36a" /></group> : null}
</>); };
const K6: Key[] = [{ t: 20.55, pos: [0, 5.2, 14.8], look: [0, 5.4, -6], fov: 60 }, { t: 27.87, pos: [0, 4.8, 12.4], look: [0, 5.4, -6], fov: 56 }];
const S6 = ({ t, f }: Ctx) => { const brandK = seg(t, 26.3, 26.7, Easing.out(Easing.back(1.6))); const bK = seg(t, 24.9, 25.35, Easing.out(Easing.back(1.6))); return (<>
  <Cam t={t} keys={K6} impacts={[[21.0, 0.06], [25.2, 0.07], [26.6, 0.06]]} /><Lights warm="#ffe9c4" /><Backdrop t={t} wall="#0e2018" />
  <Trophy p={[0, 0.4, -7.4]} s={1.08} t={t} />
  <Person p={[-4.1, 0, -3.4]} h={4.9} look={red} f={f} pose={{ mood: "laugh", arms: "up", lookX: 0.4 }} />
  <Person p={[4.1, 0, -3.4]} h={4.8} look={claret} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [-1, 0.3], lookX: -0.4 }} />
  <Glow p={[0, 4.8, -7]} r={5.6} color="#ffd36a" o={0.26} />
  <Board p={[0, 13.1, -10.8]} w={13.8} bg="#0d1a12" frame="#ffd36a" lines={[{ t: "FIRST EVER IN THE PL*", s: 96, c: "#ffd36a" }, { t: "AWAY WIN BY 3 FROM 2 DOWN", s: 80, c: "#f5f7fa" }]} />
  {bK > 0.02 ? <group position={[0, 10.7, -7.2]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 1.1]} text="13-GAME UNBEATEN RUN ENDED" bg="#0d1a12" fg="#7ae8b0" size={120} frame="#1e9a5a" /></group> : null}
  {brandK > 0.02 ? <group position={[0, 8.7, -6.4]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={120} frame="#7a4a8c" /></group> : null}
</>); };
const CUTS = [0, 3.73, 7.7, 12.5, 15.03, 20.55, 27.87];
export const FbV203: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1a2e">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#160a24" trans="ghost">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#20060c" trans="zoom">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1a2e" trans="ghost">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#12081f" trans="whip">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#0e2018" trans="ghost">{(c) => <S6 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,210,120,.05)" />
    <Captions />
  </AbsoluteFill>);
};
