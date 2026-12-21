// TDN v110 — $975M AVENGERS: DOOMSDAY biggest opening vs worst reviews.
// Estimates (Disney Sunday): $365M NA record over Spider-Man $360M, $610M intl,
// $975M global 2nd to Endgame $1.2B, $180M Friday, Dune 3 $78M, weekend >$460M.
// RT critics 40% lowest MCU, audience 83%. Margin ~$5M, Monday final decides.
// Reuters + TheWrap/Variety + ScreenRant verified 22 Dec 2026. 720x1280 30fps, 1957f.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Globe, Crown, Curtain, SpotCone } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#ffd36a" }) => (
  <CanvasPlane p={p} s={[w, w * 0.36]} px={[1024, 369]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { let s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; while (c.measureText(l.t).width > W - 70 && s > 28) { s -= 4; c.font = `900 ${s}px Inter, Arial`; } c.fillText(l.t, W / 2, y + (l.s ?? 92) / 2); y += l.s ?? 92; }
  }} />
);

const fan: Look = { skin: "#f2c894", body: "#b81f2e", outfit: "shirt", hair: "short", hairColor: "#5a3a1a", shoe: "#0c0c12" };
const fan2: Look = { skin: "#d9a06a", body: "#2456c8", outfit: "shirt", hair: "short", hairColor: "#23232e", shoe: "#1b1b2a" };
const critic: Look = { skin: "#e8b98d", body: "#2a2a3e", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#888888", shoe: "#0c0c12" };
const usher: Look = { skin: "#c98a5a", body: "#7a1020", outfit: "suit", tie: "#ffd36a", hair: "short", hairColor: "#111111", shoe: "#0c0c12" };
const camA = (a: number, b: number): Key[] => [{ t: a, pos: [-1.2, 5.2, 16.5], look: [0, 4.2, -6], fov: 60 }, { t: b, pos: [0.9, 4.4, 13.8], look: [0, 4.0, -6], fov: 56 }];
const camB = (a: number, b: number): Key[] => [{ t: a, pos: [1.4, 6.4, 17], look: [0, 3.8, -6], fov: 62 }, { t: b, pos: [-0.8, 4.6, 14], look: [0, 4.0, -6], fov: 57 }];
const camC = (a: number, b: number): Key[] => [{ t: a, pos: [0, 3.4, 15], look: [0, 4.6, -6], fov: 58 }, { t: b, pos: [0, 5.8, 16.8], look: [0, 4.2, -6], fov: 61 }];
/* cinema world: wall, marquee bulb rows, red carpet, side towers, glow */
const Cinema = ({ wall, glow, t }: { wall: string; glow: string; t: number }) => (<>
  <Floor kind="carpet" a="#5e0f1e" b="#470b16" unit={2.6} w={60} d={52} />
  <Box p={[0, 6.2, -11]} s={[28, 12.4, 0.4]} color={wall} line={0} />
  <Glow p={[0, 9, -10]} r={4.6} color={glow} o={0.3} />
  <Box p={[0, 0.06, -1]} s={[5.2, 0.12, 15]} color="#a3162e" line={1} />
  <Box p={[-2.85, 0.08, -1]} s={[0.28, 0.14, 15]} color="#ffd36a" line={0} />
  <Box p={[2.85, 0.08, -1]} s={[0.28, 0.14, 15]} color="#ffd36a" line={0} />
  {[-8.6, 8.6].map((x, i) => (<group key={i}><Box p={[x, 5.2, -9.6]} s={[2.4, 10.4, 1.2]} color="#241430" line={1} />
    {Array.from({ length: 7 }, (_, j) => <Ball key={j} p={[x, 1.6 + j * 1.35, -8.9]} r={0.21} color={(j + Math.floor(t * 3)) % 2 ? "#ffd36a" : "#fff3c9"} />)}</group>))}
  {Array.from({ length: 13 }, (_, i) => <Ball key={i} p={[-7.2 + i * 1.2, 13.55, -10.2]} r={0.23} color={(i + Math.floor(t * 3)) % 2 ? "#ffd36a" : "#ff8a9a"} />)}
  {[-6.4, 6.4].map((x, i) => (<group key={i}><Box p={[x, 5.6, -10.5]} s={[2.7, 6.4, 0.18]} color={i ? "#123a44" : "#3e0d2a"} line={1} /><Box p={[x, 7.6, -10.35]} s={[2.2, 1.1, 0.08]} color="#ffd36a" line={0} /><Ball p={[x, 5.5, -10.3]} r={0.85} color={i ? "#8ae8ff" : "#ff8a9a"} /><Box p={[x, 3.4, -10.35]} s={[2.2, 0.55, 0.08]} color="#f5f7fa" line={0} /></group>))}
  <SpotCone p={[-5.5, 12.6, -7]} h={9} r={3.2} color="#fff2c0" o={0.10} rot={[0, 0, -0.35]} />
  <SpotCone p={[5.5, 12.6, -7]} h={9} r={3.2} color="#ffe9c9" o={0.10} rot={[0, 0, 0.35]} />
</>);
/* giant detailed ticket booth hero */
const Booth = ({ x = 0, z = -4.8, sc = 1.35 }: { x?: number; z?: number; sc?: number }) => (<group position={[x, 0, z]} scale={[sc, sc, sc]}>
  <Box p={[0, 0.25, 0.9]} s={[7.8, 0.5, 3.6]} color="#2a1430" line={2} />
  <Box p={[0, 2.0, 0]} s={[4.4, 3.6, 1.8]} color="#7a1020" line={2} />
  <Box p={[0, 2.35, 0.96]} s={[3.2, 2.2, 0.1]} color="#bfe8ff" line={1} />
  <Box p={[0, 2.35, 1.03]} s={[0.14, 2.2, 0.06]} color="#7a1020" line={0} />
  <Box p={[0, 4.05, 0]} s={[5.2, 0.5, 2.4]} color="#ffd36a" line={1} />
  {[-1.8, -0.9, 0, 0.9, 1.8].map((bx, i) => <Ball key={i} p={[bx, 4.05, 1.25]} r={0.17} color="#fff3c9" />)}
  <Box p={[0, 1.0, 0.98]} s={[3.6, 0.55, 0.08]} color="#101828" line={1} />
  <Cyl p={[-2.6, 1.5, 0.8]} rt={0.16} h={3.0} color="#ffd36a" line={1} />
  <Cyl p={[2.6, 1.5, 0.8]} rt={0.16} h={3.0} color="#ffd36a" line={1} />
  <Ball p={[-2.6, 3.15, 0.8]} r={0.3} color="#ffd36a" /><Ball p={[2.6, 3.15, 0.8]} r={0.3} color="#ffd36a" />
</group>);
/* giant popcorn bucket fg prop */
const Popcorn = ({ p, s = 1 }: { p: V3; s?: number }) => (<group position={p} scale={[s, s, s]}>
  <Cyl p={[0, 0.9, 0]} rt={0.95} rb={0.62} h={1.8} color="#f5f7fa" line={1} />
  {[-0.55, 0, 0.55].map((x, i) => <Box key={i} p={[x, 0.9, 0.72 - Math.abs(x) * 0.35]} s={[0.34, 1.7, 0.08]} color="#e5233a" line={0} />)}
  {[[-0.5, 1.95, 0.2], [0, 2.15, 0], [0.5, 1.95, 0.2], [-0.25, 2.0, -0.35], [0.3, 2.05, -0.3]].map((q, i) => <Ball key={i} p={q as V3} r={0.34} color="#ffe9a8" />)}
</group>);
/* crowd queue depth rows */
const Crowd = ({ t }: { t: number }) => (<>
  {[0, 1, 2].map((row) => Array.from({ length: 9 - row }, (_, i) => {
    const x = (i - (8 - row) / 2) * (2.15 + row * 0.35), z = 2.1 - row * 2.0, bob = Math.sin(t * 3.4 + i * 1.7 + row * 2.3) * 0.1;
    return (<group key={`${row}-${i}`} position={[x, bob, z]}>
      <Box p={[0, 0.5, 0]} s={[1.0, 1.0, 0.6]} color={["#b81f2e", "#ffd36a", "#2456c8", "#3a7a5a"][(i + row) % 4]} line={1} />
      <Ball p={[0, 1.32, 0]} r={0.4} s={[0.95, 1.05, 0.95]} color={["#e8b98d", "#d9a06a", "#f2c894", "#c98a5a"][(i + row * 2) % 4]} />
    </group>);
  }))}
</>);
const TopBoard = ({ k, bg, frame, lines }: { k: number; bg: string; frame: string; lines: { t: string; s?: number; c?: string }[] }) => (
  <group position={[0, 11.5, -10.4]} scale={[Math.max(k, 0.01), Math.max(k, 0.01), 1]}><Board p={[0, 0, 0]} w={11.8} bg={bg} frame={frame} lines={lines} /></group>
);
const S1 = ({ t, f }: Ctx) => { const bK = seg(t, 0, 0.35, Easing.out(Easing.back(1.7))); const sK = seg(t, 5.2, 5.75, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(0, 8.0)} impacts={[[0.15, 0.1], [5.3, 0.09]]} /><Lights warm="#ffe9c9" />
  <Cinema wall="#241430" glow="#ffd36a" t={t} /><Booth />
  <Person p={[-4.7, 0, -2.6]} h={4.6} look={usher} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [0.95, 0.6], lookX: 0.4 }} /><Person p={[4.7, 0, -2.6]} h={4.6} look={fan} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [-0.95, 0.6], lookX: -0.4 }} />
  <Popcorn p={[-4.6, 0, 0.6]} s={1.15} /><Popcorn p={[4.6, 0, 0.6]} s={1.15} />
  <Crowd t={t} />
  <TopBoard k={bK} bg="#12081f" frame="#ffd36a" lines={[{ t: "$975 MILLION", s: 118, c: "#ffd36a" }, { t: "AVENGERS: DOOMSDAY", s: 72, c: "#ffffff" }]} />
  {sK > 0.02 ? <Sign p={[0, 9.15, -10]} s={[11.2, 0.95]} text="ONE OF THE BIGGEST OPENINGS EVER" bg="#2e0d18" fg="#ff8a9a" size={58} frame="#e5233a" /> : null}
</>); };
const S2 = ({ t, f }: Ctx) => { const bK = seg(t, 8.2, 8.75, Easing.out(Easing.back(1.7))); const sK = seg(t, 11.2, 11.75, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(8.0, 14.11)} impacts={[[8.3, 0.08], [11.3, 0.08]]} /><Lights warm="#c9d9ff" />
  <Cinema wall="#14264a" glow="#8ae8ff" t={t} />
  {/* giant ticket stub hero */}
  <group position={[0, 4.6, -5.2]} scale={[1.18, 1.25, 1]} rotation={[0, Math.sin(t * 0.7) * 0.06, -0.03]}>
    <Box p={[0, 0, 0]} s={[9.6, 4.4, 0.35]} color="#ffd36a" line={2} />
    <Box p={[2.9, 0, 0.22]} s={[0.14, 4.0, 0.08]} color="#7a1020" line={0} />
    <Sign p={[-1.2, 0.7, 0.24]} s={[6.4, 1.5]} text="$365M" bg="#ffd36a" fg="#7a1020" size={150} frame="#ffd36a" />
    <Sign p={[-1.2, -1.15, 0.24]} s={[6.4, 0.95]} text="NORTH AMERICA" bg="#ffd36a" fg="#101828" size={76} frame="#ffd36a" />
    <Sign p={[4.05, 0, 0.24]} s={[1.7, 2.6]} text="ADMIT ONE" bg="#ffd36a" fg="#7a1020" size={64} frame="#ffd36a" />
  </group>
  <Person p={[-4.4, 0, -2.0]} h={4.2} look={fan} f={f} pose={{ mood: "happy", arms: "point", armK: 0.95, armR: [0.9, 0.7], lookX: 0.5 }} />
  <Person p={[4.4, 0, -2.0]} h={4.2} look={fan2} f={f} pose={{ mood: "happy", arms: "point", armK: 0.95, armR: [-0.9, 0.7], lookX: -0.5 }} />
  <Crowd t={t} />
  {t < 11.2 ? <TopBoard k={bK} bg="#0d1b3e" frame="#8ae8ff" lines={[{ t: "$365M NORTH AMERICA", s: 92, c: "#8ae8ff" }, { t: "DISNEY ESTIMATE", s: 60, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0d1b3e" frame="#ffd36a" lines={[{ t: "4,020 THEATERS", s: 104, c: "#ffd36a" }, { t: "ONE OPENING WEEKEND", s: 60, c: "#ffffff" }]} /> : null}
</>); };
const S3 = ({ t, f }: Ctx) => { const bK = seg(t, 14.3, 14.85, Easing.out(Easing.back(1.7))); const grow = seg(t, 15.2, 18.6); return (<>
  <Cam t={t} keys={camC(14.11, 20.6)} impacts={[[14.4, 0.09], [18.7, 0.1]]} /><Lights warm="#ffd9a8" />
  <Cinema wall="#2a1a3e" glow="#e5233a" t={t} />
  {/* record bars hero: Doomsday edges past Spider-Man */}
  <Box p={[0, 0.35, -6.4]} s={[11, 0.7, 1.6]} color="#101828" line={2} />
  <Box p={[-3.2, 0.7 + 3.2 * grow, -6.4]} s={[3.6, 6.4 * Math.max(grow, 0.02), 1.2]} color="#2456c8" line={2} />
  <Box p={[3.2, 0.7 + 3.29 * grow, -6.4]} s={[3.6, 6.58 * Math.max(grow, 0.02), 1.2]} color="#e5233a" line={2} />
  <Sign p={[-3.2, 7.9, -6.2]} s={[3.8, 1.0]} text="$360M" bg="#0d1b3e" fg="#8ae8ff" size={110} frame="#8ae8ff" />
  <Sign p={[3.2, 8.15, -6.2]} s={[3.8, 1.0]} text="$365M" bg="#2e0d18" fg="#ffd36a" size={110} frame="#ffd36a" />
  <Sign p={[-3.2, 1.6, -5.7]} s={[3.2, 0.8]} text="SPIDER-MAN" bg="#2456c8" fg="#ffffff" size={64} frame="#2456c8" />
  <Sign p={[3.2, 1.6, -5.7]} s={[3.2, 0.8]} text="DOOMSDAY" bg="#e5233a" fg="#ffffff" size={64} frame="#e5233a" />
  <Crown p={[3.2, 8.95 + Math.sin(t * 2.2) * 0.1, -6.2]} s={1.3} rot={[0, Math.sin(t * 0.9) * 0.25, 0]} />
  <Crowd t={t} />
  <TopBoard k={bK} bg="#12081f" frame="#e5233a" lines={[{ t: "ALL-TIME RECORD?", s: 96, c: "#ffffff" }, { t: "SET ONLY MONTHS AGO", s: 58, c: "#ff8a9a" }]} />
</>); };
const S4 = ({ t, f }: Ctx) => { const bK = seg(t, 20.8, 21.35, Easing.out(Easing.back(1.7))); const sK = seg(t, 25.4, 25.95, Easing.out(Easing.back(1.7))); const eK = seg(t, 28.6, 29.15, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(20.6, 31.41)} impacts={[[20.9, 0.08], [25.5, 0.1]]} /><Lights warm="#c9fff6" />
  <Cinema wall="#0e2a30" glow="#25f4ee" t={t} />
  <Globe p={[0, 5.0, -6.2]} r={3.9} rotY={t * 0.35} />
  <Cyl p={[0, 0.9, -6.4]} rt={0.35} h={1.8} color="#2a3448" line={1} />
  <Box p={[0, 0.25, -6.4]} s={[4.6, 0.5, 2.2]} color="#101828" line={2} />
  <Popcorn p={[-4.8, 0, -0.4]} /><Popcorn p={[4.8, 0, -0.4]} />
  <Crowd t={t} />
  {t < 25.4 ? <TopBoard k={bK} bg="#0b2a30" frame="#25f4ee" lines={[{ t: "+$610M OVERSEAS", s: 96, c: "#8ae8ff" }, { t: "THE WORLD SHOWED UP", s: 58, c: "#ffffff" }]} /> : null}
  {sK > 0.02 && t < 28.6 ? <TopBoard k={sK} bg="#0b2a30" frame="#ffd36a" lines={[{ t: "$975M GLOBAL", s: 112, c: "#ffd36a" }, { t: "SECOND-BIGGEST EVER", s: 60, c: "#ffffff" }]} /> : null}
  {eK > 0.02 ? <TopBoard k={eK} bg="#0b2a30" frame="#8ae8ff" lines={[{ t: "ONLY ENDGAME ABOVE", s: 84, c: "#ffffff" }, { t: "$1.2 BILLION WORLDWIDE", s: 60, c: "#8ae8ff" }]} /> : null}
</>); };
const S5 = ({ t, f }: Ctx) => { const bK = seg(t, 31.6, 32.15, Easing.out(Easing.back(1.7))); const sK = seg(t, 36.4, 36.95, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(31.41, 41.98)} impacts={[[31.7, 0.09], [36.5, 0.1]]} /><Lights warm="#ffe9c9" />
  <Cinema wall="#33240e" glow="#ffb36a" t={t} />
  {/* twin marquee heroes */}
  <group position={[-3.7, 0, -5.6]} scale={[1.08, 1.22, 1]}><Box p={[0, 3.4, 0]} s={[5.6, 6.8, 0.7]} color="#7a1020" line={2} />
    <Sign p={[0, 5.3, 0.42]} s={[4.9, 1.5]} text="$180M" bg="#2e0d18" fg="#ffd36a" size={140} frame="#ffd36a" />
    <Sign p={[0, 3.5, 0.42]} s={[4.9, 1.1]} text="FRIDAY RECORD" bg="#2e0d18" fg="#ffffff" size={66} frame="#e5233a" />
    <Sign p={[0, 1.7, 0.42]} s={[4.9, 1.1]} text="DOOMSDAY" bg="#e5233a" fg="#ffffff" size={80} frame="#e5233a" /></group>
  <group position={[3.7, 0, -5.6]} scale={[1.08, 1.22, 1]}><Box p={[0, 3.4, 0]} s={[5.6, 6.8, 0.7]} color="#8a5a1a" line={2} />
    <Sign p={[0, 5.3, 0.42]} s={[4.9, 1.5]} text="$78M" bg="#2e1808" fg="#ffb36a" size={140} frame="#ffb36a" />
    <Sign p={[0, 3.5, 0.42]} s={[4.9, 1.1]} text="DUNE PART THREE" bg="#2e1808" fg="#ffffff" size={60} frame="#ffb36a" />
    <Sign p={[0, 1.7, 0.42]} s={[4.9, 1.1]} text="SAME WEEKEND" bg="#8a5a1a" fg="#ffffff" size={66} frame="#8a5a1a" /></group>
  <Crowd t={t} />
  {t < 36.4 ? <TopBoard k={bK} bg="#2e1808" frame="#ffb36a" lines={[{ t: "$180M IN ONE DAY", s: 100, c: "#ffd36a" }, { t: "FRIDAY ALONE — A RECORD", s: 56, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#2e1808" frame="#ffd36a" lines={[{ t: "BIGGEST WEEKEND EVER", s: 88, c: "#ffffff" }, { t: "OVER $460M DOMESTIC", s: 64, c: "#ffd36a" }]} /> : null}
</>); };
const S6 = ({ t, f }: Ctx) => { const bK = seg(t, 42.2, 42.75, Easing.out(Easing.back(1.7))); const sK = seg(t, 47.4, 47.95, Easing.out(Easing.back(1.7))); const aK = seg(t, 49.3, 49.85, Easing.out(Easing.back(1.7))); const drop = seg(t, 44.0, 45.2, Easing.in(Easing.cubic)); return (<>
  <Cam t={t} keys={camC(41.98, 51.46)} impacts={[[42.3, 0.08], [45.3, 0.11], [49.4, 0.08]]} /><Lights warm="#ffd9d9" />
  <Cinema wall="#2e1420" glow="#e5233a" t={t} />
  {/* giant review meter hero: critics 40 vs audience 83 */}
  <Box p={[-3.4, 4.1, -6.2]} s={[5.4, 8.2, 0.6]} color="#1c1c28" line={2} />
  <Ball p={[-3.4, lerp(8.6, 5.9, drop), -5.8]} r={1.35} s={[1, 0.92, 0.8]} color="#e5233a" />
  <Cyl p={[-3.4, lerp(9.85, 7.15, drop), -5.8]} rt={0.16} h={0.55} color="#3a7a2e" line={1} />
  <Sign p={[-3.4, 3.6, -5.75]} s={[4.6, 1.6]} text="40%" bg="#1c1c28" fg="#ff8a9a" size={160} frame="#e5233a" />
  <Sign p={[-3.4, 1.7, -5.75]} s={[4.6, 1.0]} text="CRITICS" bg="#1c1c28" fg="#ffffff" size={80} frame="#e5233a" />
  <Box p={[3.4, 4.1, -6.2]} s={[5.4, 8.2, 0.6]} color="#123a24" line={2} />
  <Sign p={[3.4, 5.2, -5.75]} s={[4.6, 1.9]} text="83%" bg="#123a24" fg="#8affc1" size={170} frame="#2fd46a" />
  <Sign p={[3.4, 2.9, -5.75]} s={[4.6, 1.0]} text="AUDIENCES" bg="#123a24" fg="#ffffff" size={72} frame="#2fd46a" />
  <Sign p={[3.4, 1.55, -5.75]} s={[4.6, 0.85]} text="KINDER" bg="#123a24" fg="#8affc1" size={72} frame="#2fd46a" />
  <Person p={[0, 0, -2.2]} h={4.1} look={critic} f={f} pose={{ mood: "angry", arms: "point", armK: 0.9, armR: [-0.9, 0.6], lookX: -0.5 }} />
  <Crowd t={t} />
  {t < 47.4 ? <TopBoard k={bK} bg="#2e0d18" frame="#e5233a" lines={[{ t: "BUT HERE'S THE CATCH", s: 84, c: "#ffffff" }, { t: "CRITICS HATED IT", s: 72, c: "#ff8a9a" }]} /> : null}
  {sK > 0.02 && t < 49.3 ? <TopBoard k={sK} bg="#2e0d18" frame="#e5233a" lines={[{ t: "LOWEST MARVEL SCORE", s: 84, c: "#ff8a9a" }, { t: "EVER — ROTTEN TOMATOES", s: 58, c: "#ffffff" }]} /> : null}
  {aK > 0.02 ? <Sign p={[0, 11.4, -10.4]} s={[11.6, 1.0]} text="FANS STILL SHOWED UP" bg="#0b2a18" fg="#8affc1" size={72} frame="#2fd46a" /> : null}
</>); };
const S7 = ({ t, f }: Ctx) => { const bK = seg(t, 51.7, 52.25, Easing.out(Easing.back(1.7))); const sK = seg(t, 55.2, 55.75, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(51.46, 58.51)} impacts={[[51.8, 0.09], [55.3, 0.1]]} /><Lights warm="#ffe9c9" />
  <Cinema wall="#241a3e" glow="#ffd36a" t={t} />
  {/* crown on pedestal hero, margin ruler */}
  <Box p={[0, 1.1, -6.2]} s={[5.4, 2.2, 2.4]} color="#2a2a3e" line={2} />
  <Box p={[0, 2.45, -6.2]} s={[6.2, 0.5, 3.0]} color="#ffd36a" line={1} />
  <Crown p={[0, 5.2 + Math.sin(t * 2.0) * 0.14, -6.2]} s={3.4} rot={[0, Math.sin(t * 0.8) * 0.3, 0]} />
  <SpotCone p={[0, 9.6, -6.2]} h={5.4} r={2.8} color="#fff2c0" o={0.14} />
  <Sign p={[0, 1.15, -4.9]} s={[4.8, 1.1]} text="THE CROWN" bg="#2a2a3e" fg="#ffd36a" size={84} frame="#ffd36a" />
  <Person p={[-4.5, 0, -2.0]} h={4.2} look={fan} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.3, lookX: 0.5 }} />
  <Person p={[4.5, 0, -2.0]} h={4.2} look={fan2} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.3, lookX: -0.5 }} />
  <Crowd t={t} />
  {t < 55.2 ? <TopBoard k={bK} bg="#12081f" frame="#ffd36a" lines={[{ t: "MARGIN: ~$5 MILLION", s: 92, c: "#ffd36a" }, { t: "THAT'S ALL THAT SEPARATES THEM", s: 52, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#12081f" frame="#e5233a" lines={[{ t: "MONDAY DECIDES", s: 104, c: "#ffffff" }, { t: "FINAL NUMBERS = THE CROWN", s: 56, c: "#ff8a9a" }]} /> : null}
</>); };
const S8 = ({ t, f }: Ctx) => { const bK = seg(t, 58.7, 59.25, Easing.out(Easing.back(1.7))); const qK = seg(t, 61.0, 61.55, Easing.out(Easing.back(1.7))); const brandK = seg(t, 63.9, 64.45, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camC(58.51, 65.22)} impacts={[[58.8, 0.1], [61.1, 0.09]]} /><Lights warm="#ffe9c9" />
  <Cinema wall="#241430" glow="#ffd36a" t={t} /><Booth />
  <Curtain p={[-6.9, 5.6, -8.6]} s={[2.6, 11]} color="#8a1024" />
  <Curtain p={[6.9, 5.6, -8.6]} s={[2.6, 11]} color="#8a1024" />
  <Person p={[-4.7, 0, -2.6]} h={4.6} look={usher} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.4 }} /><Person p={[4.7, 0, -2.6]} h={4.6} look={fan2} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.25, lookX: -0.4 }} />
  <Popcorn p={[-4.6, 0, 0.6]} s={1.15} /><Popcorn p={[4.6, 0, 0.6]} s={1.15} />
  <Crowd t={t} />
  {t < 61.0 ? <TopBoard k={bK} bg="#12081f" frame="#ffd36a" lines={[{ t: "BIGGEST OPENING EVER", s: 88, c: "#ffd36a" }, { t: "WORST REVIEWS EVER", s: 80, c: "#ff8a9a" }]} /> : null}
  {qK > 0.02 && t < 63.9 ? <TopBoard k={qK} bg="#12081f" frame="#8ae8ff" lines={[{ t: "MARVEL'S COMEBACK — OR", s: 76, c: "#8ae8ff" }, { t: "FANS PAY FOR ANYTHING?", s: 80, c: "#ffffff" }]} /> : null}
  {brandK > 0.02 ? <group position={[0, 9.6, -9.6]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
</>); };
const CUTS = [0, 8.0, 14.11, 20.6, 31.41, 41.98, 51.46, 58.51, 65.22];
export const TdnV110: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1a0d24">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0d1b3e" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1c1030" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a2026" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#261a08" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#200d16" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#180f30" trans="whip">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#1a0d24" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,211,106,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
