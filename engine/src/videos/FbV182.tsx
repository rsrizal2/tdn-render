// FB #182 — 90 Miles: Trump Puts Cuba on a Clock (decision window, 24 Dec 2026)
// Sources: AFP/CNA + Xinhua + Washington Examiner 24-25 Dec 2026 (NBC interview); Fox News/AP + Caribbean Pulse (Trinidad).
// NO operation ordered; weapons claim unverified. Generic stand-ins, no logos/likenesses.
// 720x1280 30fps, 892 frames, 29.73s.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const olive: Look = { skin: "#c98a5a", body: "#4a5a2a", outfit: "shirt", shirt: "#4a5a2a", hair: "short", hairColor: "#1a1a1a", shoe: "#0c0c12" };
const suit: Look = { skin: "#f2c894", body: "#1d4a7a", outfit: "shirt", shirt: "#1d4a7a", hair: "short", hairColor: "#2a1a12", shoe: "#0c0c12" };
const worker: Look = { skin: "#8a5a3a", body: "#e86a2a", outfit: "shirt", shirt: "#e86a2a", hair: "short", hairColor: "#14141c", shoe: "#f5f7fa" };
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
/* Gulf backdrop: sea strip, distant skyline, lamps, stars */
const Gulf: React.FC<{ t: number; wall?: string }> = ({ t, wall = "#0a1a2e" }) => (<>
  <Stars p={[0, 11, -11.5]} s={[28, 10]} t={t} />
  <Floor kind="tile" a="#24344d" b="#1a2a42" unit={2.6} w={60} d={52} />
  <Box p={[0, 0.05, -4.2]} s={[30, 0.1, 2.6]} color="#12507a" line={0} />
  {[-11, -7.4, -3.8, 3.8, 7.4, 11].map((x, i) => (
    <group key={i}>
      <Box p={[x, 3.6 + (i % 3), -11]} s={[2.6, 7.2 + (i % 3) * 2, 0.6]} color={["#1a2a3e", "#24344d", "#16263a", "#1a2a3e", "#24344d", "#16263a"][i]} line={1} />
      {[2.2, 4.4, 6.6].map((y, j) => <Box key={j} p={[x + (j % 2 ? 0.6 : -0.6), y, -10.62]} s={[0.7, 1.0, 0.14]} color={(i + j) % 3 ? "#ffd36a" : "#8ae8ff"} line={0} />)}
    </group>
/* Caribbean backdrop: sea, palms silhouettes, distant coast, stars */
const Sea: React.FC<{ t: number; wall?: string }> = ({ t, wall = "#0a2438" }) => (<>
  <Stars p={[0, 11, -11.5]} s={[28, 10]} t={t} />
  <Floor kind="tile" a="#14507a" b="#0e3d5e" unit={2.6} w={60} d={52} />
  <Box p={[0, 0.08, -4.2]} s={[30, 0.12, 2.8]} color="#1a7ab8" line={0} />
  {[-11, -7.4, -3.8, 3.8, 7.4, 11].map((x, i) => (
    <group key={i}>
      <Box p={[x, 2.6 + (i % 3) * 0.7, -11]} s={[2.8, 5.2 + (i % 3) * 1.4, 0.6]} color={["#123a52", "#1a4a66", "#0f3248"][i % 3]} line={1} />
      {[1.8, 3.6, 5.2].map((y, j) => <Box key={j} p={[x + (j % 2 ? 0.6 : -0.6), y, -10.62]} s={[0.65, 0.9, 0.14]} color={(i + j) % 3 ? "#ffd36a" : "#8ae8ff"} line={0} />)}
    </group>
  ))}
  <Box p={[0, 6.4, -12.4]} s={[32, 13, 0.4]} color={wall} line={0} />
  {[-9.5, 9.5].map((x, i) => <group key={i}><Cyl p={[x, 3.2, -7.6]} rt={0.14} rb={0.2} h={6.4} color="#2a5a3a" line={1} /><Glow p={[x, 6.8, -7.6]} r={1.9} color="#3ad97a" o={0.35} /></group>)}
</>);
/* Island hero: elongated landmass with ridge, coast, marker */
const Island: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.3) * 0.08, p[2]]} rotation={[0, -0.18, 0]} scale={[s, s, s]}>
    <Box p={[0, 0.55, 0]} s={[10.5, 1.1, 2.9]} color="#2e9e5a" line={2} />
    <Box p={[-1.6, 1.25, 0]} s={[6.5, 0.55, 2.1]} color="#3ab86a" line={1} />
    <Box p={[2.8, 1.15, -0.3]} s={[3.2, 0.45, 1.7]} color="#57c97a" line={1} />
    {[-4.2, -2.2, 0.4, 3.2, 4.6].map((x, i) => <group key={i}><Cyl p={[x, 2.1, 0.6]} rt={0.09} rb={0.14} h={1.7} color="#5a3a1e" line={1} /><Glow p={[x, 3.1, 0.6]} r={0.85} color="#2e9e5a" o={0.55} /></group>)}
    <Cyl p={[-4.9, 2.2, -0.6]} rt={0.07} rb={0.07} h={3.2} color="#e8eef4" line={1} />
    <Box p={[-4.25, 3.45, -0.6]} s={[1.35, 0.75, 0.08]} color="#c8102e" line={1} />
    <Box p={[0, 0.12, 1.65]} s={[10.9, 0.24, 0.5]} color="#f2d492" line={0} />
  </group>
);
/* Decision clock hero */
const Clock: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[0, 2.7, 0]} rt={2.35} rb={2.35} h={0.55} color="#f5f7fa" line={2} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 2.7, -0.12]} rt={2.6} rb={2.6} h={0.4} color="#c8102e" line={2} rot={[Math.PI / 2, 0, 0]} />
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => <Box key={i} p={[Math.sin(i * Math.PI / 6) * 1.85, 2.7 + Math.cos(i * Math.PI / 6) * 1.85, 0.32]} s={[0.16, 0.42, 0.08]} color="#14263a" line={0} rot={[0, 0, -i * Math.PI / 6]} />)}
    <group position={[0, 2.7, 0.38]} rotation={[0, 0, -t * 0.9]}><Box p={[0, 0.85, 0]} s={[0.2, 1.8, 0.08]} color="#14263a" line={0} /></group>
    <group position={[0, 2.7, 0.42]} rotation={[0, 0, -2.1 - t * 0.12]}><Box p={[0, 0.6, 0]} s={[0.28, 1.25, 0.08]} color="#c8102e" line={0} /></group>
    <Cyl p={[0, 2.7, 0.45]} rt={0.3} rb={0.3} h={0.18} color="#ffd36a" line={1} rot={[Math.PI / 2, 0, 0]} />
    <Box p={[-1.4, 0.35, 0]} s={[0.45, 0.9, 0.7]} color="#7a0a1e" line={1} />
    <Box p={[1.4, 0.35, 0]} s={[0.45, 0.9, 0.7]} color="#7a0a1e" line={1} />
  </group>
);
/* S1 0-3.68 HOOK 90 MILES / TRUMP / CUBA */
const K1: Key[] = [{ t: 0, pos: [0, 4.6, 16.3], look: [0, 4.8, -6], fov: 60 }, { t: 3.68, pos: [0, 4.3, 13.6], look: [0, 4.8, -6], fov: 57 }];
const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [1.2, 0.09], [2.85, 0.1]]} /><Lights warm="#ffe9c4" /><Sea t={t} />
  <Island p={[-0.8, 0.5, -6.4]} s={1.0} t={t} />
  <Clock p={[5.6, 0.3, -5.4]} s={0.92} t={t} />
  <Person p={[-6.8, 0, -4.2]} h={3.9} look={suit} f={f} pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [1, 0.35], lookX: 0.5 }} />
  <Glow p={[0, 4.6, -6.4]} r={5} color="#ff5a4a" o={0.3} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#2a0e14" frame="#ff5a4a" lines={[{ t: "90 MILES: TRUMP", s: 128, c: "#ffd36a" }, { t: "PUTS CUBA ON A CLOCK", s: 72, c: "#f5f7fa" }]} />
</>);
/* S2 3.68-10.85 Christmas Eve NBC, decide in weeks */
const K2: Key[] = [{ t: 3.68, pos: [-1.4, 4.6, 17.8], look: [0, 4.8, -6], fov: 60 }, { t: 10.85, pos: [0.5, 4.3, 14.8], look: [0, 4.8, -6], fov: 56 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 6.1, 6.6, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[3.85, 0.09], [6.2, 0.11], [8.4, 0.09]]} /><Lights warm="#ffe9c4" /><Sea t={t} wall="#10283e" />
    <Clock p={[-3.4, 0.3, -6.2]} s={1.18} t={t} />
    <Island p={[3.6, 0.7, -7.0]} s={0.72} t={t} />
    <Box p={[5.9, 2.5, -5.2]} s={[1.5, 3.4, 0.35]} color="#14263a" line={2} rot={[0, -0.25, 0.12]} />
    <Box p={[5.9, 2.6, -4.98]} s={[1.15, 2.7, 0.08]} color="#8ae8ff" line={0} rot={[0, -0.25, 0.12]} />
    <Person p={[6.9, 0, -4.0]} h={3.9} look={suit} f={f} pose={{ mood: "worry", arms: "head", lookX: -0.5, nerv: 0.4 }} />
    <Glow p={[0, 4.6, -6.4]} r={4.8} color="#ffd36a" o={0.28} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#10283e" frame="#ffd36a" lines={[{ t: "CHRISTMAS EVE: NBC NEWS", s: 82, c: "#ffd36a" }, { t: "DECIDE IN WEEKS?", s: 92, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 9.5, -9.6]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[12.6, 1.15]} text="NEXT COUPLE OF WEEKS" bg="#2a0e14" fg="#ffd36a" size={62} frame="#ff5a4a" /></group> : null}
  </>);
};
/* S3 10.85-16.15 weapons claim UNVERIFIED payoff middle */
const K3: Key[] = [{ t: 10.85, pos: [0, 4.6, 18], look: [0, 4.8, -6], fov: 60 }, { t: 16.15, pos: [0, 4.2, 14.6], look: [0, 4.8, -6], fov: 56 }];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 15.25, 15.75, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[11.0, 0.09], [13.7, 0.1], [15.35, 0.12]]} /><Lights warm="#cfe8ff" /><Sea t={t} wall="#0c1e30" />
    <Box p={[0, 2.2, -6.4]} s={[5.2, 4.4, 3.2]} color="#5a4a2e" line={2} />
    <Box p={[0, 4.55, -6.4]} s={[5.6, 0.35, 3.6]} color="#7a6238" line={2} />
    <Box p={[-2.62, 2.2, -6.4]} s={[0.18, 4.4, 3.3]} color="#3e3220" line={0} />
    <Box p={[2.62, 2.2, -6.4]} s={[0.18, 4.4, 3.3]} color="#3e3220" line={0} />
    <CanvasPlane p={[0, 2.5, -4.72]} s={[3.2, 3.2]} px={[240, 240]} draw={(c, W, H) => { c.fillStyle = "#ffd36a"; c.font = "900 210px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("?", W / 2, H / 2 + 8); }} />
    <Person p={[-6.4, 0, -4.2]} h={3.9} look={suit} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [1, 0.35], lookX: 0.5 }} />
    <Person p={[6.4, 0, -4.2]} h={3.9} look={worker} f={f} pose={{ mood: "shock", arms: "up", lookX: -0.5, nerv: 0.4 }} />
    <Glow p={[0, 4.4, -6.2]} r={5} color="#8ae8ff" o={0.3} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#0c1e30" frame="#8ae8ff" lines={[{ t: "WEAPONS? HE ADMITTED", s: 88, c: "#f5f7fa" }, { t: "WASHINGTON DOESN'T KNOW", s: 74, c: "#8ae8ff" }]} />
    {bK > 0.02 ? <group position={[0, 9.5, -9.6]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[11.8, 1.15]} text="CLAIM UNVERIFIED" bg="#2a0e14" fg="#ffd36a" size={68} frame="#ff5a4a" /></group> : null}
  </>);
};
/* S4 16.15-19.97 Rubio speaking with Havana */
const K4: Key[] = [{ t: 16.15, pos: [-1.2, 4.6, 17.8], look: [0, 4.8, -6], fov: 60 }, { t: 19.97, pos: [0.4, 4.3, 14.8], look: [0, 4.8, -6], fov: 56 }];
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[16.3, 0.1], [18.1, 0.09], [19.55, 0.09]]} /><Lights warm="#ffe9c4" /><Sea t={t} wall="#122a3a" />
  <Box p={[0, 1.4, -6.4]} s={[8.6, 0.5, 2.6]} color="#5a3a1e" line={2} />
  <Box p={[-3.6, 0.6, -6.4]} s={[0.5, 1.4, 2.0]} color="#3e2812" line={1} />
  <Box p={[3.6, 0.6, -6.4]} s={[0.5, 1.4, 2.0]} color="#3e2812" line={1} />
  <Person p={[-4.9, 0, -5.2]} h={4.1} look={suit} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [1, 0.3], lookX: 0.5 }} />
  <Person p={[4.9, 0, -5.2]} h={4.1} look={olive} f={f} pose={{ mood: "worry", arms: "point", armK: 0.85, armR: [-1, 0.3], lookX: -0.5 }} />
  <CanvasPlane p={[-1.9, 5.6 + Math.sin(t * 2) * 0.15, -6.0]} s={[2.6, 1.5]} px={[260, 150]} draw={(c, W, H) => { c.fillStyle = "#f5f7fa"; c.beginPath(); c.roundRect(6, 6, W - 12, H - 42, 28); c.fill(); c.beginPath(); c.moveTo(50, H - 40); c.lineTo(30, H - 4); c.lineTo(95, H - 40); c.fill(); c.fillStyle = "#14263a"; [0.32, 0.5, 0.68].forEach((x) => { c.beginPath(); c.arc(W * x, (H - 42) / 2 + 4, 17, 0, 7); c.fill(); }); }} />
  <CanvasPlane p={[1.9, 6.6 + Math.cos(t * 2) * 0.15, -6.0]} s={[2.6, 1.5]} px={[260, 150]} draw={(c, W, H) => { c.fillStyle = "#ffd36a"; c.beginPath(); c.roundRect(6, 6, W - 12, H - 42, 28); c.fill(); c.beginPath(); c.moveTo(W - 50, H - 40); c.lineTo(W - 30, H - 4); c.lineTo(W - 95, H - 40); c.fill(); c.fillStyle = "#14263a"; [0.32, 0.5, 0.68].forEach((x) => { c.beginPath(); c.arc(W * x, (H - 42) / 2 + 4, 17, 0, 7); c.fill(); }); }} />
  <Glow p={[0, 4.4, -6.2]} r={4.8} color="#ffd36a" o={0.28} />
  <Board p={[0, 12.6, -10.2]} w={13.6} bg="#122a3a" frame="#ffd36a" lines={[{ t: "RUBIO SPEAKING", s: 104, c: "#ffd36a" }, { t: "WITH HAVANA", s: 96, c: "#f5f7fa" }]} />
</>);
/* S5 19.97-23.3 air raid drills, combat ready */
const K5: Key[] = [{ t: 19.97, pos: [1.2, 4.6, 17.8], look: [0, 4.8, -6], fov: 60 }, { t: 23.3, pos: [0, 4.3, 15.0], look: [0, 4.8, -6], fov: 57 }];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 22.25, 22.7, Easing.out(Easing.back(1.8)));
  const pulse = 0.5 + 0.5 * Math.sin(t * 7);
  return (<>
    <Cam t={t} keys={K5} impacts={[[20.1, 0.09], [21.25, 0.1], [22.35, 0.11]]} /><Lights warm="#ffe9c4" /><Sea t={t} wall="#1a1408" />
    <Cyl p={[0, 3.1, -6.6]} rt={0.32} rb={0.5} h={6.2} color="#3a4458" line={2} />
    <Cyl p={[0, 6.7, -6.6]} rt={1.05} rb={0.55} h={1.3} color="#c8102e" line={2} />
    <Glow p={[0, 6.9, -6.2]} r={2.2 + pulse * 1.6} color="#ff5a4a" o={0.3 + pulse * 0.25} />
    <Island p={[-1.2, 0.4, -7.4]} s={0.85} t={t} />
    <Person p={[-5.8, 0, -4.4]} h={3.9} look={olive} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [1, 0.5], lookX: 0.4 }} />
    <Person p={[5.8, 0, -4.4]} h={3.9} look={worker} f={f} pose={{ mood: "worry", arms: "head", lookX: -0.4, nerv: 0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#1a1408" frame="#ff9a3a" lines={[{ t: "CUBA: AIR RAID DRILLS", s: 86, c: "#ffd36a" }, { t: "SIRENS ON THE ISLAND", s: 78, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 9.5, -9.6]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 1.15]} text="\"COMBAT READY\" — HAVANA" bg="#2a0e14" fg="#ffd36a" size={58} frame="#ff5a4a" /></group> : null}
  </>);
};
/* S6 23.3-27.56 Trinidad downgraded ties 50+ years */
const K6: Key[] = [{ t: 23.3, pos: [-1.2, 4.6, 17.8], look: [0, 4.8, -6], fov: 60 }, { t: 27.56, pos: [0.4, 4.3, 14.8], look: [0, 4.8, -6], fov: 56 }];
const S6 = ({ t, f }: Ctx) => {
  const drop = seg(t, 24.9, 25.7);
  return (<>
    <Cam t={t} keys={K6} impacts={[[23.45, 0.09], [25.0, 0.11], [26.7, 0.09]]} /><Lights warm="#cfe8ff" /><Sea t={t} wall="#0e2233" />
    <Box p={[0, 2.4, -7.2]} s={[7.6, 4.8, 1.2]} color="#e8eef4" line={2} />
    <Box p={[0, 5.05, -7.2]} s={[8.4, 0.5, 1.6]} color="#c8102e" line={2} />
    {[-2.6, 0, 2.6].map((x, i) => <Box key={i} p={[x, 2.7, -6.52]} s={[1.3, 2.6, 0.12]} color="#14263a" line={0} />)}
    <Cyl p={[-5.4, 3.4, -5.8]} rt={0.09} rb={0.09} h={6.8} color="#e8eef4" line={1} />
    <group position={[-5.4, 6.1 - drop * 3.4, -5.8]}><Box p={[0.95, 0, 0]} s={[1.9, 1.05, 0.08]} color="#c8102e" line={1} /><Box p={[0.95, 0, 0.06]} s={[1.9, 0.32, 0.04]} color="#f5f7fa" line={0} /></group>
    <Cyl p={[5.4, 3.4, -5.8]} rt={0.09} rb={0.09} h={6.8} color="#e8eef4" line={1} />
    <Box p={[6.35, 6.1, -5.8]} s={[1.9, 1.05, 0.08]} color="#14263a" line={1} />
    <Person p={[6.7, 0, -4.1]} h={3.9} look={suit} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <Glow p={[0, 4.4, -6.2]} r={4.8} color="#8ae8ff" o={0.28} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#0e2233" frame="#8ae8ff" lines={[{ t: "TRINIDAD DOWNGRADED TIES", s: 76, c: "#ffd36a" }, { t: "AFTER 50+ YEARS", s: 96, c: "#f5f7fa" }]} />
  </>);
};
/* S7 27.56-29.73 no operation ordered + TDN */
const K7: Key[] = [{ t: 27.56, pos: [0, 4.6, 18], look: [0, 4.8, -6], fov: 60 }, { t: 29.73, pos: [0, 4.2, 14.8], look: [0, 4.8, -6], fov: 56 }];
const S7 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 28.9, 29.3, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[27.7, 0.1], [29.0, 0.08]]} /><Lights warm="#ffe9c4" /><Sea t={t} wall="#0a2438" />
    <Island p={[-1.4, 0.6, -6.6]} s={0.92} t={t} />
    <Clock p={[5.4, 0.3, -5.4]} s={0.9} t={t} />
    <Person p={[-6.6, 0, -4.2]} h={3.9} look={suit} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [1, 0.35], lookX: 0.5 }} />
    <Glow p={[0, 4.6, -6.4]} r={4.8} color="#3ad97a" o={0.28} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#0a2438" frame="#3ad97a" lines={[{ t: "NO OPERATION", s: 112, c: "#f5f7fa" }, { t: "HAS BEEN ORDERED", s: 96, c: "#3ad97a" }]} />
    {brandK > 0.02 ? <group position={[0, 9.5, -9.6]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 3.68, 10.85, 16.15, 19.97, 23.3, 27.56, 29.73];
export const FbV182: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#160a10">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1c2c" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#081824" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1e2c" trans="zoom">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#140f08" trans="whip">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1a28" trans="zoom">{(c) => <S6 {...c} />}</Scene>
    <Scene start={CUTS[6]} end={CUTS[7]} bg="#0a1c2c" trans="zoom">{(c) => <S7 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,200,110,.06)" />
    <Captions />
  </AbsoluteFill>);
};
