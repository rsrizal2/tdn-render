// TDN #135 — Cooper Flagg 41 pts + 15 ast at 20y5d, youngest ever (26 Dec 2026)
// Sources theScore/AP + Bleacher Report + SI. Game rebound total never used.
// Generic toon player/arena only: no likeness, team logos, copyrighted art.
// 720x1280 30fps native, 1887 frames, 62.90s.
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
const opA: Look = { skin: "#f2c894", body: "#1d4a9a", outfit: "shirt", shirt: "#1d4a9a", hair: "short", hairColor: "#2a1a12", shoe: "#f5f7fa" };
const opB: Look = { skin: "#8a5a3a", body: "#e86a17", outfit: "shirt", shirt: "#e86a17", hair: "short", hairColor: "#14141c", shoe: "#101828" };
const opC: Look = { skin: "#d9a06a", body: "#f5f7fa", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#3a1a0a", shoe: "#1d4a9a" };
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
/* Arena: court floor with painted lines, crowd tiers, light rig */
const Arena: React.FC<{ t: number }> = ({ t }) => (<>
  <Stars p={[0, 11, -12]} s={[30, 12]} t={t} />
  <Box p={[0, -1.5, -4]} s={[32, 0.5, 15]} color="#b57a3a" line={0} />
  <Box p={[0, -1.22, -2]} s={[32, 0.08, 0.35]} color="#f5f7fa" line={0} />
  <Cyl p={[0, -1.2, -5.5]} rt={2.6} h={0.09} color="#1d4a9a" line={0} />
  <Cyl p={[0, -1.15, -5.5]} rt={1.7} h={0.09} color="#c98a4a" line={0} />
  {[-9, -6, 6, 9].map((x, i) => (
    <group key={i}>
      <Box p={[x, 1.6, -9.5]} s={[2.6, 5.2, 0.8]} color={i % 2 ? "#16263f" : "#1d3355"} line={1} />
      {[0.2, 1.5, 2.8, 4.1].map((y, j) => <Box key={j} p={[x, y, -9.05]} s={[2.2, 0.55, 0.1]} color={["#ffd36a", "#8ae8ff", "#ff9a8a", "#8affc0"][(i + j) % 4]} line={0} />)}
    </group>
  ))}
  {Array.from({ length: 16 }, (_, i) => {
    const k = ((t * 0.11 + i / 16) % 1);
    return <Box key={i} p={[-6.5 + (i * 0.87) % 13 + Math.sin(t * 1.4 + i) * 0.35, 9.8 - k * 10.5, -4.5 - (i % 3)]} s={[0.3, 0.42, 0.05]} color={["#ffd36a", "#38b6ff", "#ff5a4a", "#8affc0"][i % 4]} line={0} rot={[t * 1.2 + i, t * 0.8 + i, 0.5]} />;
  })}
</>);
/* Giant basketball hero with seams */
const HoopBall: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.abs(Math.sin(t * 2.1)) * 0.55, p[2]]} scale={[s, s, s]} rotation={[0, t * 0.55, Math.sin(t * 1.1) * 0.12]}>
    <Ball p={[0, 0, 0]} r={1.55} color="#e86a17" />
    <Cyl p={[0, 0, 0]} rt={1.57} h={0.16} color="#2a1a12" line={0} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 0, 0]} rt={1.57} h={0.16} color="#2a1a12" line={0} rot={[0, 0, Math.PI / 2]} />
    <Cyl p={[0, 0.85, 0]} rt={1.32} h={0.13} color="#2a1a12" line={0} />
    <Cyl p={[0, -0.85, 0]} rt={1.32} h={0.13} color="#2a1a12" line={0} />
    <Glow p={[0, 0, 1.2]} r={2.4} color="#ff9a3a" o={0.4} />
  </group>
);
/* Hoop: backboard, rim, net strands */
const Hoop: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={p} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.4) * 0.07, 0]}>
    <Cyl p={[0, -2.2, -0.9]} rt={0.22} h={5.4} color="#2a3444" line={2} />
    <Box p={[0, 0.9, -0.55]} s={[3.6, 2.3, 0.18]} color="#eef4fa" line={2} />
    <Box p={[0, 0.62, -0.42]} s={[1.5, 1.05, 0.08]} color="#ff5a4a" line={0} />
    <Box p={[0, 0.62, -0.36]} s={[1.22, 0.78, 0.06]} color="#eef4fa" line={0} />
    <Cyl p={[0, 0.12, 0.35]} rt={0.72} h={0.13} color="#e86a17" line={1} />
    {Array.from({ length: 8 }, (_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return <Cyl key={i} p={[Math.cos(a) * 0.58, -0.55, 0.35 + Math.sin(a) * 0.58]} rt={0.035} h={1.25} color="#f5f7fa" line={0} rot={[Math.sin(a) * 0.22, 0, -Math.cos(a) * 0.22]} />;
    })}
    <Glow p={[0, 0.2, 0.9]} r={1.7} color="#ffd36a" o={0.4} />
  </group>
);
/* Trophy hero */
const Trophy: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.3) * 0.12, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.6) * 0.22, 0]}>
    <Cyl p={[0, 1.5, 0]} rt={1.25} rb={0.62} h={1.9} color="#ffd36a" line={2} />
    <Cyl p={[0, 2.5, 0]} rt={1.32} h={0.22} color="#c9a227" line={1} />
    <Ball p={[-1.45, 1.85, 0]} r={0.52} color="#c9a227" s={[0.45, 1, 0.45]} />
    <Ball p={[1.45, 1.85, 0]} r={0.52} color="#c9a227" s={[0.45, 1, 0.45]} />
    <Cyl p={[0, 0.28, 0]} rt={0.3} h={0.65} color="#c9a227" line={1} />
    <Box p={[0, -0.25, 0]} s={[1.7, 0.5, 1.1]} color="#23232c" line={2} />
    <Ball p={[0, 1.6, 0.95]} r={0.42} color="#e86a17" s={[1, 1, 0.35]} />
    <Glow p={[0, 1.6, 1.2]} r={2.1} color="#ffd36a" o={0.45} />
  </group>
);
/* S1 0-7.75 HOOK: 41 + 15 youngest ever */
const K1: Key[] = [{ t: 0, pos: [0, 4.8, 16.5], look: [0, 4.9, -6], fov: 60 }, { t: 7.75, pos: [0, 4.4, 13.2], look: [0, 4.9, -6], fov: 56 }];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 4.4, 4.9, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [4.5, 0.11]]} /><Lights warm="#ffe9c4" /><Arena t={t} />
    <HoopBall p={[0, 5.6, -6.2]} s={1.55} t={t} />
    <Hoop p={[-4.6, 4.4, -6.8]} s={1.25} t={t} />
    <Hoop p={[4.7, 4.4, -7]} s={1.15} t={t} />
    <Person p={[-4.4, -1.15, -3.4]} h={4.1} look={opA} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Person p={[4.5, -1.15, -3.4]} h={4.1} look={opB} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [-1, 0.4], lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#38b6ff" lines={[{ t: "COOPER FLAGG", s: 112, c: "#f5f7fa" }, { t: "41 PTS · 15 AST", s: 118, c: "#ffd36a" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="YOUNGEST EVER · AGE 20" bg="#0a1e3a" fg="#8ae8ff" frame="#38b6ff" /></group> : null}
  </>);
};
/* S2 7.75-18.25 comeback from 14 down, 117-109 */
const K2: Key[] = [{ t: 7.75, pos: [-1.4, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 18.25, pos: [0.8, 4.4, 14.2], look: [0, 4.9, -6], fov: 56 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 15.1, 15.6, Easing.out(Easing.back(1.8)));
  const climb = seg(t, 9.5, 15, Easing.inOut(Easing.cubic));
  return (<>
    <Cam t={t} keys={K2} impacts={[[7.9, 0.09], [11.3, 0.1], [15.2, 0.11]]} /><Lights warm="#ffe9c4" /><Arena t={t} />
    <group position={[0, 0.4, -6]}>
      {[-2.2, -1.1, 0, 1.1, 2.2].map((x, i) => (
        <Box key={i} p={[x, -0.6 + i * 0.75, 0]} s={[1.0, 0.5 + i * 0.75, 1.6]} color={i === 4 ? "#ffd36a" : "#1d4a9a"} line={2} />
      ))}
      <HoopBall p={[-2.6 + climb * 5.2, 1.6 + climb * 3.4, 0.6]} s={0.85} t={t} />
    </group>
    <Person p={[-5.4, -1.15, -3.4]} h={4.0} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Person p={[5.5, -1.15, -3.4]} h={4.0} look={opB} f={f} shadow pose={{ mood: "worry", arms: "head", lookX: -0.5, nerv: 0.35 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#140a10" frame="#ff5a4a" lines={[{ t: "DOWN 14 POINTS", s: 104, c: "#ff9a8a" }, { t: "LATE 3RD QUARTER", s: 72, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="DALLAS 117 · PHOENIX 109" bg="#0a2018" fg="#8affc0" frame="#38d97a" /></group> : null}
  </>);
};
/* S3 18.25-24.85 shooting line, zero threes */
const K3: Key[] = [{ t: 18.25, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 24.85, pos: [0, 4.3, 14], look: [0, 4.9, -6], fov: 55 }];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 23.3, 23.8, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[18.4, 0.1], [20.6, 0.09], [23.4, 0.1]]} /><Lights warm="#ffd9c4" /><Arena t={t} />
    <Hoop p={[0, 4.6, -6.4]} s={1.7} t={t} />
    <HoopBall p={[-3.4, 2.2, -4.6]} s={0.95} t={t} />
    <HoopBall p={[3.5, 1.6, -4.8]} s={0.8} t={t + 1.2} />
    <Person p={[-5.6, -1.15, -3.4]} h={4.0} look={opA} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [1, 0.4], lookX: 0.5 }} />
    <Person p={[5.7, -1.15, -3.4]} h={4.0} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#ffd36a" lines={[{ t: "13 OF 23 SHOOTING", s: 96, c: "#ffd36a" }, { t: "15 OF 16 FREE THROWS", s: 72, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="ZERO THREE-POINTERS MADE" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S4 24.85-33.44 15-2 run, missing starters */
const K4: Key[] = [{ t: 24.85, pos: [1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 33.44, pos: [0, 4.4, 14.2], look: [0, 4.9, -6], fov: 56 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 30.4, 30.9, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[25, 0.1], [27.2, 0.09], [29.1, 0.1], [30.5, 0.09]]} /><Lights warm="#ffe9c4" /><Arena t={t} />
    <group position={[0, 3.4, -6]}>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <group key={i} position={[-4 + i, Math.sin(t * 2 + i * 0.7) * 0.35, 0]}>
          <Ball p={[0, 0, 0]} r={0.52} color={i % 2 ? "#38b6ff" : "#e86a17"} />
          <Cyl p={[0, 0, 0]} rt={0.53} h={0.07} color="#2a1a12" line={0} rot={[Math.PI / 2, 0, 0]} />
        </group>
      ))}
      <Glow p={[0, 0.4, 1]} r={2.6} color="#38b6ff" o={0.35} />
    </group>
    <Person p={[-5.2, -1.15, -3.4]} h={4.1} look={opA} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Person p={[5.3, -1.15, -3.4]} h={4.1} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#38d97a" lines={[{ t: "15-2 CLOSING RUN", s: 104, c: "#8affc0" }, { t: "LAST 9 SHOTS: ALL IN", s: 72, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="2 STARTERS MISSING · STILL WON" bg="#0a1e3a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S5 33.44-38.48 Booker 31, missed FTs */
const K5: Key[] = [{ t: 33.44, pos: [-1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 38.48, pos: [0.4, 4.4, 14.2], look: [0, 4.9, -6], fov: 56 }];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 36, 36.5, Easing.out(Easing.back(1.8)));
  const tick = Math.floor(t * 2) % 2;
  return (<>
    <Cam t={t} keys={K5} impacts={[[33.6, 0.09], [36.1, 0.1]]} /><Lights warm="#ffd9c4" /><Arena t={t} />
    <Hoop p={[2.6, 4.4, -6.6]} s={1.45} t={t} />
    <group position={[-2.8, 6.4, -5.6]}>
      <Cyl p={[0, 0, 0]} rt={1.5} h={0.4} color="#f5f0d8" line={2} rot={[Math.PI / 2, 0, 0]} />
      <Box p={[0, 0.45, 0.24]} s={[0.16, 1.0, 0.08]} color="#101828" line={0} rot={[0, 0, -t * 1.4]} />
      <Ball p={[0, 0, 0.28]} r={0.18} color="#ff5a4a" />
      <Glow p={[0, 0, 0.8]} r={1.6} color={tick ? "#ff5a4a" : "#ffd36a"} o={0.45} />
    </group>
    <Person p={[-4.8, -1.15, -3.4]} h={4.1} look={opB} f={f} shadow pose={{ mood: "worry", arms: "head", lookX: 0.5, nerv: 0.4 }} />
    <Person p={[5.8, -1.15, -3.4]} h={4.0} look={opA} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#1a0c08" frame="#e86a17" lines={[{ t: "BOOKER: 31 POINTS", s: 100, c: "#ffb08a" }, { t: "FOR PHOENIX", s: 72, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="MISSED 2 FREE THROWS · 0:74 LEFT" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S6 38.48-52.55 PAYOFF: Trae Young 158 days older, 56 vs 40 min */
const K6: Key[] = [{ t: 38.48, pos: [0, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 52.55, pos: [0, 4.3, 13.8], look: [0, 5, -6], fov: 55 }];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 49.7, 50.2, Easing.out(Easing.back(1.8)));
  const midK = seg(t, 43.7, 44.2, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[38.65, 0.1], [43.8, 0.11], [47, 0.1], [49.8, 0.11]]} /><Lights warm="#ffe9c4" /><Arena t={t} />
    <Trophy p={[0, 2.2, -6]} s={1.65} t={t} />
    <group position={[-4.2, 5.6, -5.8]}>
      <Cyl p={[0, 0, 0]} rt={1.35} h={0.38} color="#f5f0d8" line={2} rot={[Math.PI / 2, 0, 0]} />
      <Box p={[0, 0.4, 0.24]} s={[0.15, 0.9, 0.08]} color="#101828" line={0} rot={[0, 0, -t * 0.7]} />
      <Ball p={[0, 0, 0.28]} r={0.16} color="#ffd36a" />
    </group>
    <group position={[4.2, 5.6, -5.8]}>
      <Cyl p={[0, 0, 0]} rt={1.35} h={0.38} color="#d8dee8" line={2} rot={[Math.PI / 2, 0, 0]} />
      <Box p={[0, 0.4, 0.24]} s={[0.15, 0.9, 0.08]} color="#101828" line={0} rot={[0, 0, -t * 1.8]} />
      <Ball p={[0, 0, 0.28]} r={0.16} color="#ff5a4a" />
    </group>
    <Person p={[-5.8, -1.15, -3.4]} h={4.0} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Person p={[5.9, -1.15, -3.4]} h={4.0} look={opA} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [-1, 0.4], lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#ffd36a" lines={[{ t: "158 DAYS YOUNGER", s: 108, c: "#ffd36a" }, { t: "THAN TRAE YOUNG'S RECORD", s: 66, c: "#f5f7fa" }]} />
    {midK > 0.02 && t < 49.7 ? <group position={[0, 8.5, -3.2]} scale={[midK, midK, 1]}><Strip text="TRAE: 56 MIN · 4 OVERTIMES" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="FLAGG: 40 MIN · REGULATION" bg="#0a2018" fg="#8affc0" frame="#38d97a" /></group> : null}
  </>);
};
/* S7 52.55-58.29 December averages */
const K7: Key[] = [{ t: 52.55, pos: [-1, 4.8, 17.6], look: [0, 4.9, -6], fov: 60 }, { t: 58.29, pos: [0.4, 4.4, 14.2], look: [0, 4.9, -6], fov: 56 }];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 55.6, 56.1, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[52.7, 0.1], [55.7, 0.1]]} /><Lights warm="#cfe8ff" /><Arena t={t} />
    <group position={[0, 3.6, -6]} rotation={[0, Math.sin(t * 0.5) * 0.08, 0]}>
      <Box p={[0, 0, 0]} s={[4.8, 5.8, 0.3]} color="#f5f0d8" line={2} />
      <Box p={[0, 2.35, 0.18]} s={[4.8, 1.1, 0.08]} color="#1d4a9a" line={0} />
      {[-1.6, -0.53, 0.53, 1.6].map((x) => [1.25, 0.25, -0.75, -1.75].map((y, j) => (
        <Box key={`${x}${j}`} p={[x, y, 0.18]} s={[0.82, 0.82, 0.06]} color={(j + Math.round(x * 2)) % 3 === 0 ? "#ffd36a" : "#e8ddc8"} line={1} />
      )))}
    </group>
    <HoopBall p={[4.3, 2.4, -4.8]} s={0.95} t={t} />
    <Person p={[-5.4, -1.15, -3.4]} h={4.1} look={opA} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Person p={[5.9, -1.15, -3.4]} h={4.0} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#38b6ff" lines={[{ t: "DECEMBER: 33.7 PPG", s: 100, c: "#8ae8ff" }, { t: "11.0 ASSISTS PER GAME", s: 70, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="PLUS 7.9 REBOUNDS A NIGHT" bg="#0a1e3a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S8 58.29-62.90 superstar or hot month */
const K8: Key[] = [{ t: 58.29, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 62.9, pos: [0, 4.3, 14], look: [0, 4.9, -6], fov: 55 }];
const S8 = ({ t, f }: Ctx) => {
  const qK = seg(t, 60.2, 60.7, Easing.out(Easing.back(1.8)));
  const brandK = seg(t, 61.95, 62.4, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} impacts={[[58.45, 0.1], [60.3, 0.1]]} /><Lights warm="#ffe9c4" /><Arena t={t} />
    <Trophy p={[-3.1, 1.9, -6]} s={1.5} t={t} />
    <HoopBall p={[3.2, 4.6, -6]} s={1.35} t={t} />
    <Person p={[-5.9, -1.15, -3.4]} h={4.1} look={opA} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Person p={[6, -1.15, -3.4]} h={4.1} look={opB} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#ffd36a" lines={[{ t: "SUPERSTAR ALREADY?", s: 100, c: "#ffd36a" }, { t: "OR JUST A HOT MONTH?", s: 76, c: "#f5f7fa" }]} />
    {qK > 0.02 && t < 61.95 ? <group position={[0, 8.5, -3.2]} scale={[qK, qK, 1]}><Strip text="SUPERSTAR, OR HOT MONTH?" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[brandK, brandK, 1]}><Strip text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 7.75, 18.25, 24.85, 33.44, 38.48, 52.55, 58.29, 62.9];
export const TdnV135: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#061226">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#140a10" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#1a0c08" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#061226" trans="zoom">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#160a10" trans="whip">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#061226" trans="flash">{(c) => <S6 {...c} />}</Scene>
    <Scene start={CUTS[6]} end={CUTS[7]} bg="#0a1428" trans="zoom">{(c) => <S7 {...c} />}</Scene>
    <Scene start={CUTS[7]} end={CUTS[8]} bg="#0a0618" trans="zoom">{(c) => <S8 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(90,180,255,.05)" />
    <Captions />
  </AbsoluteFill>);
};
