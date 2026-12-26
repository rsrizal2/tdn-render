// TDN #131 — About $1.2B in 7 days: Avengers: Doomsday Christmas Eve (est.)
// Sources Variety + Deadline reporting 25-26 Dec 2026, Marvel cast preview.
// Generic caped toon heroes only: no footage, logos, costumes, or likeness.
// 720x1280 30fps native, 1899 frames, 63.30s.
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
const heroA: Look = { skin: "#f2c894", body: "#c8102e", outfit: "shirt", shirt: "#c8102e", hair: "short", hairColor: "#2a1a12", shoe: "#101828" };
const heroB: Look = { skin: "#8a5a3a", body: "#1d4a9a", outfit: "shirt", shirt: "#1d4a9a", hair: "short", hairColor: "#14141c", shoe: "#f5f7fa" };
const heroC: Look = { skin: "#d9a06a", body: "#7a2a9a", outfit: "shirt", shirt: "#7a2a9a", hair: "long", hairColor: "#3a1a0a", shoe: "#101828" };
const villain: Look = { skin: "#c8c8d0", body: "#14663a", outfit: "shirt", shirt: "#14663a", hair: "bald", hairColor: "#14141c", shoe: "#101828" };
const fanA: Look = { skin: "#f2c894", body: "#e86a1d", outfit: "shirt", shirt: "#e86a1d", hair: "short", hairColor: "#2a1a12", shoe: "#101828" };
const fanB: Look = { skin: "#6a4028", body: "#1d8a7a", outfit: "shirt", shirt: "#1d8a7a", hair: "long", hairColor: "#14141c", shoe: "#f5f7fa" };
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
/* Night city backdrop: skyline, street, snow dots */
const City: React.FC<{ t: number }> = ({ t }) => (<>
  <Stars p={[0, 11, -12]} s={[30, 12]} t={t} />
  <Ball p={[7.5, 10.5, -11]} r={1.1} color="#f5f0d8" />
  <Glow p={[7.5, 10.5, -10.5]} r={2.4} color="#ffe9c4" o={0.4} />
  {[-9, -6.5, -4, 4, 6.5, 9].map((x, i) => (
    <group key={i}>
      <Box p={[x, 3.2 + (i % 3), -10]} s={[2.1, 7 + (i % 3) * 2, 1]} color={i % 2 ? "#16263f" : "#1d3050"} line={1} />
      {[-1.8, -0.4, 1, 2.4].map((dy, j) => <Box key={j} p={[x + (j % 2 ? 0.45 : -0.45), 4.6 + dy + (i % 3), -9.45]} s={[0.42, 0.55, 0.08]} color={(i + j) % 3 ? "#ffd36a" : "#2a3a55"} line={0} />)}
    </group>
  ))}
  <Box p={[0, -1.15, -4]} s={[30, 0.3, 14]} color="#24344d" line={0} />
  <Box p={[0, -0.96, -2]} s={[30, 0.06, 0.35]} color="#f5f7fa" line={0} />
  {Array.from({ length: 26 }, (_, i) => <Ball key={i} p={[-9 + (i * 0.73) % 18, 1 + ((i * 1.37 + t * 0.7) % 9), -5 - (i % 4)]} r={0.07} color="#ffffff" />)}
</>);
/* Cinema marquee hero: facade, bulb rows, doors, poster panels (blank art) */
const Cinema: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={p} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.45) * 0.05, 0]}>
    <Box p={[0, 2.6, 0]} s={[9.5, 5.6, 1.6]} color="#3a1430" line={2} />
    <Box p={[0, 5.9, 0.35]} s={[10.3, 1.5, 2.1]} color="#c8102e" line={2} />
    <Box p={[0, 5.9, 1.45]} s={[9.2, 1.05, 0.12]} color="#fff3d6" line={1} />
    {Array.from({ length: 13 }, (_, i) => <Ball key={i} p={[-4.8 + i * 0.8, 6.72, 1.35]} r={0.14} color={Math.floor(t * 3 + i) % 2 ? "#ffd36a" : "#ff9a3a"} />)}
    {Array.from({ length: 13 }, (_, i) => <Ball key={i} p={[-4.8 + i * 0.8, 5.08, 1.35]} r={0.14} color={Math.floor(t * 3 + i + 1) % 2 ? "#ffd36a" : "#ff9a3a"} />)}
    {[-3.1, 0, 3.1].map((x, i) => (
      <group key={i}>
        <Box p={[x, 1.65, 0.85]} s={[2.2, 3.3, 0.16]} color="#101828" line={2} />
        <Box p={[x, 1.65, 0.96]} s={[1.85, 2.95, 0.08]} color={["#1d6ac8", "#7a2a9a", "#14663a"][i]} line={1} />
        <Ball p={[x, 2.55, 1.05]} r={0.55} color="#ffd36a" s={[1, 1, 0.3]} />
        <Box p={[x, 1.15, 1.05]} s={[1.3, 0.28, 0.08]} color="#f5f7fa" line={0} />
        <Box p={[x, 0.72, 1.05]} s={[1.0, 0.2, 0.08]} color="#ffd36a" line={0} />
      </group>
    ))}
    <Glow p={[0, 5.9, 2]} r={4.2} color="#ffd36a" o={0.3} />
  </group>
);
/* Generic caped hero (no costume/logo/likeness) */
const Hero: React.FC<{ p: V3; h?: number; look: Look; f: number; t: number; pose: any; cape: string }> = ({ p, h = 4, look, f, t, pose, cape }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.6 + p[0]) * 0.14, p[2]]}>
    <Box p={[0, h * 0.52, -0.42]} s={[h * 0.42, h * 0.78, 0.1]} color={cape} line={1} rot={[0.12 + Math.sin(t * 2.4 + p[0]) * 0.07, 0, Math.sin(t * 1.9 + p[0]) * 0.08]} />
    <Person p={[0, 0, 0]} h={h} look={look} f={f} shadow pose={pose} />
    <Ball p={[0, h * 0.62, 0.34]} r={h * 0.09} color="#ffd36a" s={[1, 1, 0.45]} />
  </group>
);
const Tree: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[0, 0.4, 0]} rt={0.22} h={0.8} color="#5a3a1e" line={1} />
    {[1.5, 2.5, 3.4].map((y, i) => <Cyl key={i} p={[0, y, 0]} rt={0.15} rb={1.7 - i * 0.45} h={1.7} color="#14663a" line={1} />)}
    {[-0.9, 0.7, -0.4, 0.5, 0].map((x, i) => <Ball key={i} p={[x, 1.4 + i * 0.55, 0.75]} r={0.17} color={["#ff5a4a", "#ffd36a", "#8ae8ff", "#ff5a4a", "#ffd36a"][i]} />)}
    <Glow p={[0, 4.5, 0.4]} r={0.8 + Math.sin(t * 3) * 0.15} color="#ffd36a" o={0.6} />
  </group>
);
const Crown: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.3) * 0.15, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.7) * 0.25, 0]}>
    <Cyl p={[0, 0, 0]} rt={1.5} rb={1.25} h={0.85} color="#c9a227" line={2} />
    {[-1.15, -0.58, 0, 0.58, 1.15].map((x, i) => (
      <group key={i}>
        <Cyl p={[x, 0.95, 0]} rt={0.06} rb={0.3} h={1.15 + (i === 2 ? 0.45 : 0)} color="#ffd36a" line={1} />
        <Ball p={[x, 1.65 + (i === 2 ? 0.45 : 0), 0]} r={0.2} color={i % 2 ? "#ff5a4a" : "#8ae8ff"} />
      </group>
    ))}
    <Glow p={[0, 0.7, 0.8]} r={2} color="#ffd36a" o={0.35} />
  </group>
);
const Money: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={p} scale={[s, s, s]}>
    {[0, 1, 2, 3].map((i) => (
      <group key={i} position={[(i % 2 ? 1.15 : -1.15), Math.floor(i / 2) * 0.62, 0]} rotation={[0, (i % 2 ? -0.18 : 0.18), 0]}>
        <Box p={[0, 0.3, 0]} s={[2.1, 0.58, 1.05]} color="#38a86a" line={2} />
        <Box p={[0, 0.3, 0.55]} s={[0.5, 0.6, 0.06]} color="#f5f0d8" line={0} />
      </group>
    ))}
    {Array.from({ length: 9 }, (_, i) => <Cyl key={i} p={[-2.2 + (i * 0.55) % 4.4, 1.7 + ((i * 0.83 + t * 0.9) % 2.2), 0.7]} rt={0.24} h={0.09} color="#ffd36a" line={1} rot={[Math.PI / 2 + t * 2 + i, 0, 0]} />)}
  </group>
);
/* S1 0-8.55 HOOK */
const K1: Key[] = [{ t: 0, pos: [0, 4.8, 16.5], look: [0, 4.9, -6], fov: 60 }, { t: 8.55, pos: [0, 4.4, 13.4], look: [0, 4.9, -6], fov: 56 }];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 3.05, 3.55, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [3.1, 0.1], [6.3, 0.09]]} /><Lights warm="#ffe9c4" /><City t={t} />
    <Cinema p={[0, 0.2, -6.4]} s={1.02} t={t} />
    <Hero p={[-4.7, 0.2, -3.6]} h={4.3} look={heroA} f={f} t={t} cape="#7a0e1e" pose={{ mood: "shock", arms: "up", lookX: 0.4 }} />
    <Hero p={[4.7, 0.2, -3.6]} h={4.3} look={heroB} f={f} t={t} cape="#101f4a" pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [1, 0.4], lookX: -0.4 }} />
    <Tree p={[6.6, -0.9, -5]} s={0.85} t={t} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#160a10" frame="#ffd36a" lines={[{ t: "ABOUT $1.2 BILLION", s: 128, c: "#ffd36a" }, { t: "AVENGERS · 7 DAYS", s: 84, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="DOOMSDAY STAMPEDE" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S2 8.55-20.39 Variety vs Deadline */
const K2: Key[] = [{ t: 8.55, pos: [-1.4, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 20.39, pos: [0.8, 4.4, 14.6], look: [0, 4.9, -6], fov: 56 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 15.54, 16.04, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[8.7, 0.09], [12.2, 0.09], [15.6, 0.1], [18.6, 0.08]]} /><Lights warm="#ffe9c4" /><City t={t} />
    <Cinema p={[-3.4, 0.4, -7]} s={0.88} t={t} />
    <Money p={[4.3, 0.2, -5.2]} s={1.05} t={t} />
    <Hero p={[-5.2, 0.1, -3.6]} h={4.1} look={heroC} f={f} t={t} cape="#3a1450" pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [1, 0.35], lookX: 0.5 }} />
    <Hero p={[0.6, 0, -3.4]} h={4.1} look={heroA} f={f} t={t} cape="#7a0e1e" pose={{ mood: "shock", arms: "up", lookX: 0.3 }} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#0a1428" frame="#8ae8ff" lines={[{ t: "EST. $24.2M CHRISTMAS EVE", s: 88, c: "#8ae8ff" }, { t: "4,020 THEATERS · VARIETY", s: 70, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="DEADLINE: EST. $24.7M" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S3 20.39-27.43 second biggest, crown held */
const K3: Key[] = [{ t: 20.39, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 27.43, pos: [0, 4.3, 14.4], look: [0, 4.9, -6], fov: 55 }];
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K3} impacts={[[20.5, 0.1], [23.5, 0.09], [25, 0.1]]} /><Lights warm="#cfe8ff" /><City t={t} />
  <Crown p={[0, 5.6, -6.2]} s={1.55} t={t} />
  <Cinema p={[-4.6, -0.4, -7.4]} s={0.72} t={t} />
  <Hero p={[-4.8, 0.1, -3.6]} h={4.2} look={heroB} f={f} t={t} cape="#101f4a" pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
  <Hero p={[4.8, 0.1, -3.6]} h={4.2} look={heroA} f={f} t={t} cape="#7a0e1e" pose={{ mood: "worry", arms: "head", lookX: -0.5, nerv: 0.3 }} />
  <Board p={[0, 12.6, -10.2]} w={13.6} bg="#160a10" frame="#ffd36a" lines={[{ t: "2ND-BIGGEST CHRISTMAS EVE", s: 82, c: "#ffd36a" }, { t: "BEHIND FORCE AWAKENS (2015)", s: 66, c: "#f5f7fa" }]} />
</>);
/* S4 27.43-35.64 totals + globe */
const K4: Key[] = [{ t: 27.43, pos: [1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 35.64, pos: [0, 4.4, 14.4], look: [0, 4.9, -6], fov: 56 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 33.0, 33.5, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[27.6, 0.09], [30.5, 0.1], [33.1, 0.1]]} /><Lights warm="#ffe9c4" /><City t={t} />
    <group position={[0, 5.1 + Math.sin(t * 0.9) * 0.14, -6.4]} rotation={[0, Math.sin(t * 0.5) * 0.35, 0]}>
      <Ball p={[0, 0, 0]} r={2.9} color="#1d6ac8" />
      <Ball p={[-1.2, 0.8, 2.45]} r={1.05} color="#38d9a9" s={[1.5, 0.8, 0.4]} />
      <Ball p={[1.35, -0.75, 2.4]} r={0.9} color="#38a86a" s={[1.25, 1.05, 0.4]} />
      <Ball p={[0.25, 1.85, 2.3]} r={0.62} color="#f5f7fa" s={[1.7, 0.5, 0.4]} />
    </group>
    <Glow p={[0, 5.1, -5.4]} r={4.4} color="#4aa8ff" o={0.3} />
    <Money p={[-4.5, 0, -4.6]} s={0.92} t={t} /><Money p={[4.5, 0, -4.6]} s={0.92} t={t} />
    <Hero p={[-5.1, 0.2, -3.2]} h={3.9} look={heroC} f={f} t={t} cape="#3a1450" pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [1, 0.3], lookX: 0.5 }} />
    <Hero p={[5.1, 0.2, -3.2]} h={3.9} look={heroB} f={f} t={t} cape="#101f4a" pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#0a2018" frame="#38d9a9" lines={[{ t: "ABOUT $519M DOMESTIC", s: 96, c: "#38d9a9" }, { t: "ESTIMATED · 7 DAYS", s: 70, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="ROUGHLY $1.2B WORLDWIDE" bg="#0a2018" fg="#7af0c0" frame="#38d9a9" /></group> : null}
  </>);
};
/* S5 35.64-43.85 $500M in 7 days tie */
const K5: Key[] = [{ t: 35.64, pos: [-1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 43.85, pos: [0.4, 4.4, 14.4], look: [0, 4.9, -6], fov: 56 }];
const S5 = ({ t, f }: Ctx) => {
  const race = seg(t, 36, 43.5);
  return (<>
    <Cam t={t} keys={K5} impacts={[[35.8, 0.09], [38.1, 0.1], [40.5, 0.08], [42.4, 0.09]]} /><Lights warm="#ffe9c4" /><City t={t} />
    <Box p={[0, 0.55, -5.6]} s={[13, 0.28, 3.4]} color="#8a3a2a" line={1} />
    {[-5.4, -3.6, -1.8, 0, 1.8, 3.6, 5.4].map((x, i) => <Box key={i} p={[x, 0.72, -5.6]} s={[0.16, 0.06, 3.2]} color="#f5f7fa" line={0} />)}
    <Box p={[5.9, 1.9, -5.6]} s={[0.22, 2.9, 0.22]} color="#f5f7fa" line={1} />
    <Box p={[5.35, 3.15, -5.6]} s={[1.25, 0.62, 0.1]} color="#101828" line={1} />
    <Hero p={[-5.4 + race * 10.6, 0.75, -4.7]} h={4} look={heroA} f={f} t={t} cape="#7a0e1e" pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [1, 0.25], lookX: 0.55 }} />
    <Hero p={[-5.4 + race * 10.6, 0.75, -6.7]} h={4} look={heroB} f={f} t={t} cape="#101f4a" pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [1, 0.25], lookX: 0.55 }} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#0a1428" frame="#ffd36a" lines={[{ t: "$500M IN 7 DAYS", s: 118, c: "#ffd36a" }, { t: "TIES BRAND NEW DAY PACE", s: 70, c: "#f5f7fa" }]} />
  </>);
};
/* S6 43.85-49.39 Downey back as Doom (generic masked villain) */
const K6: Key[] = [{ t: 43.85, pos: [0, 4.8, 17.6], look: [0, 4.9, -6], fov: 60 }, { t: 49.39, pos: [0, 4.3, 13.8], look: [0, 5, -6], fov: 55 }];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 48.2, 48.7, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[44, 0.09], [45.2, 0.1], [48.4, 0.12]]} /><Lights warm="#cfe8ff" /><City t={t} />
    <Cinema p={[0, -0.2, -7.6]} s={0.95} t={t} />
    <group position={[0, 0.7 + Math.sin(t * 1.2) * 0.12, -4.2]}>
      <Box p={[0, 2.2, -0.5]} s={[2.5, 4.4, 0.14]} color="#0d3d24" line={1} rot={[0.1, 0, Math.sin(t * 1.8) * 0.05]} />
      <Person p={[0, 0, 0]} h={5} look={villain} f={f} shadow pose={{ mood: "deadpan", arms: "up", lookX: 0 }} />
      <Ball p={[0, 3.58, 0.22]} r={0.62} color="#9aa4b0" s={[0.92, 1.12, 0.62]} />
      <Box p={[-0.24, 4.08, 0.62]} s={[0.3, 0.1, 0.06]} color="#101828" line={0} />
      <Box p={[0.24, 3.68, 0.62]} s={[0.3, 0.1, 0.06]} color="#101828" line={0} />
      <Glow p={[0, 3.6, 0.9]} r={1.5} color="#38d9a9" o={0.4} />
    </group>
    <Hero p={[-4.9, 0.1, -3.6]} h={4} look={heroA} f={f} t={t} cape="#7a0e1e" pose={{ mood: "shock", arms: "head", lookX: 0.5, nerv: 0.35 }} />
    <Hero p={[4.9, 0.1, -3.6]} h={4} look={heroC} f={f} t={t} cape="#3a1450" pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#0a2018" frame="#38d9a9" lines={[{ t: "DOWNEY IS BACK", s: 116, c: "#f5f7fa" }, { t: "NOT AS THE HERO", s: 76, c: "#7af0c0" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="AS DOCTOR DOOM" bg="#0a2018" fg="#7af0c0" frame="#38d9a9" /></group> : null}
  </>);
};
/* S7 49.39-54.17 Christmas Eve crowds */
const K7: Key[] = [{ t: 49.39, pos: [-1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 54.17, pos: [0.4, 4.4, 14.6], look: [0, 4.9, -6], fov: 56 }];
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K7} impacts={[[49.6, 0.09], [52.1, 0.1]]} /><Lights warm="#ffe9c4" /><City t={t} />
  <Cinema p={[0, 0.3, -6.8]} s={1} t={t} />
  <Tree p={[-6.4, -0.9, -4.6]} s={1.05} t={t} /><Tree p={[6.4, -0.9, -4.6]} s={1.05} t={t} />
  {[-4.4, -2.7, -1, 0.8, 2.6, 4.4].map((x, i) => (
    <Person key={i} p={[x, -0.55 + Math.abs(Math.sin(t * 3 + i)) * 0.14, -3.5 - (i % 2) * 0.7]} h={3.4} look={i % 2 ? fanB : fanA} f={f} shadow pose={{ mood: "shock", arms: i % 3 ? "up" : "point", armK: 0.85, armR: [1, 0.35], lookX: x < 0 ? 0.35 : -0.35 }} />
  ))}
  <Board p={[0, 12.6, -10.2]} w={13.6} bg="#160a10" frame="#ff5a4a" lines={[{ t: "CHRISTMAS EVE CROWDS", s: 92, c: "#ff9a8a" }, { t: "FAMILIES STILL SHOWED UP", s: 68, c: "#f5f7fa" }]} />
</>);
/* S8 54.17-63.30 payoff + A/B */
const K8: Key[] = [{ t: 54.17, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 63.3, pos: [0, 4.3, 14], look: [0, 4.9, -6], fov: 55 }];
const S8 = ({ t, f }: Ctx) => {
  const qK = seg(t, 58.74, 59.24, Easing.out(Easing.back(1.8)));
  const brandK = seg(t, 62.2, 62.7, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} impacts={[[54.3, 0.1], [55.6, 0.1], [58.8, 0.09], [61, 0.08]]} /><Lights warm="#ffe9c4" /><City t={t} />
    <Crown p={[-3.1, 5.3, -6.2]} s={1.25} t={t} />
    <Cinema p={[3.9, -0.3, -7.2]} s={0.78} t={t} />
    <Money p={[0.4, 0, -5]} s={1} t={t} />
    <Hero p={[-4.9, 0.1, -3.6]} h={4.2} look={heroA} f={f} t={t} cape="#7a0e1e" pose={{ mood: "shock", arms: "up", lookX: 0.45 }} />
    <Hero p={[4.9, 0.1, -3.6]} h={4.2} look={heroB} f={f} t={t} cape="#101f4a" pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [1, 0.3], lookX: -0.45 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#160a10" frame="#ffd36a" lines={[{ t: "ONE RECORD SURVIVED", s: 96, c: "#ffd36a" }, { t: "ALMOST EVERYTHING ELSE FALLS", s: 62, c: "#f5f7fa" }]} />
    {qK > 0.02 && t < 62.2 ? <group position={[0, 8.5, -3.2]} scale={[qK, qK, 1]}><Strip text="NEW KING, OR STAR WARS KEEPS IT?" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[brandK, brandK, 1]}><Strip text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 8.55, 20.39, 27.43, 35.64, 43.85, 49.39, 54.17, 63.3];
export const TdnV131: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a0618">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a0618" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#060a18" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#06121a" trans="zoom">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a0618" trans="whip">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#06140e" trans="flash">{(c) => <S6 {...c} />}</Scene>
    <Scene start={CUTS[6]} end={CUTS[7]} bg="#140a10" trans="zoom">{(c) => <S7 {...c} />}</Scene>
    <Scene start={CUTS[7]} end={CUTS[8]} bg="#0a0618" trans="zoom">{(c) => <S8 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,180,120,.06)" />
    <Captions />
  </AbsoluteFill>);
};
