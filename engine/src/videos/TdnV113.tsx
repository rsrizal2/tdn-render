// TDN v113 — 1,700+ injured: US says Russian spies ALLEGEDLY blew up Serbia factory.
// ALLEGED framing mandatory: preliminary US assessment, evidence not public,
// Serbia cause unannounced, sabotage not ruled out, Russia denial included.
// Sober tragedy framing: no gore, no fireball, no comedy, no proven claim.
// Facts as handed over (verified >=2 sources): 12 Dec blast, Prva Iskra, Baric
// near Belgrade, one of Europe's biggest TNT producers, >=16 dead, >1,700
// injured incl. 43 children, >6,000 residents affected, preliminary GRU
// assessment shared with European allies, organized-crime prosecutor probe,
// Russia: "vile insinuations" / ambassador "absolute lie".
// 9:16 720x1280 30fps native. HQ-30: hero factory/Baric, fg/mg/bg depth,
// moving camera every scene, key+rim (Lights).
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key } from "../style/extra";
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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.18) contrast(1.07) brightness(1.0)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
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
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
/* Prva Iskra / Baric at dusk: hero factory hall + chimneys, muted smoke column,
   houses of the town behind, fence + road foreground. Sober, no fireball. */
const Factory = ({ t = 0, smoke = 1 }: { t?: number; smoke?: number }) => (<>
  <Floor kind="tile" a="#3d4a42" b="#33413a" unit={4.6} w={70} d={56} />
  {/* road foreground */}
  <Box p={[0, 0.05, 4.6]} s={[34, 0.08, 3.4]} color="#232a33" line={0} />
  {[-12, -8, -4, 0, 4, 8, 12].map(x => <Box key={x} p={[x, 0.11, 4.6]} s={[1.8, 0.05, 0.28]} color="#cfd6de" line={0} />)}
  {/* hills + town houses background */}
  <Box p={[-13, 2.2, -18]} s={[22, 4.4, 2]} color="#2c3e4e" line={0} />
  <Box p={[13, 2.8, -19]} s={[24, 5.6, 2]} color="#243647" line={0} />
  {[-13.5, -10.5, 10.5, 13.5].map((x, i) => <group key={x} position={[x, 0, -11.5 - (i % 2)]}>
    <Box p={[0, 1.5, 0]} s={[2.6, 3, 2]} color={["#8a7a68", "#7a6a5e", "#8a7a68", "#6e6258"][i]} line={2} />
    <group position={[0, 3.35, 0]} rotation={[0, 0, 0.0]}><Box p={[0, 0, 0]} s={[3.1, 0.35, 2.4]} color="#4a3a34" line={2} /></group>
    {[-0.6, 0.6].map(dx => <Box key={dx} p={[dx, 1.7, 1.03]} s={[0.55, 0.75, 0.06]} color="#ffd9a0" line={0} />)}
  </group>)}
  {/* hero factory hall centre */}
  <group position={[0, 0, -6.5]}>
    <Box p={[0, 2.6, 0]} s={[13.5, 5.2, 4.6]} color="#6e7a86" line={3} />
    {/* panel seams + grime bands */}
    {[-5.4, -2.7, 0, 2.7, 5.4].map(x => <Box key={x} p={[x, 2.6, 2.34]} s={[0.14, 5.2, 0.06]} color="#4c5866" line={0} />)}
    <Box p={[0, 0.55, 2.34]} s={[13.5, 1.1, 0.06]} color="#525e6a" line={0} />
    {/* sawtooth roof */}
    {[-4.5, 0, 4.5].map(x => <group key={x} position={[x, 5.75, 0]} rotation={[0, 0, 0.32]}>
      <Box p={[0, 0, 0]} s={[4.9, 0.4, 5.0]} color="#3e4a58" line={2} /></group>)}
    {/* lit windows grid */}
    {[-5.6, -3.4, -1.2, 1.2, 3.4, 5.6].map(x => [2.2, 3.7].map(y =>
      <Box key={`${x}-${y}`} p={[x, y, 2.36]} s={[1.15, 0.95, 0.07]} color={(x + y) % 2 > 0 ? "#ffd9a0" : "#9fc2d8"} line={1} />))}
    {/* big sliding door, slightly ajar dark */}
    <Box p={[0, 1.35, 2.38]} s={[2.7, 2.7, 0.1]} color="#1c242e" line={2} />
    <Box p={[-1.05, 1.35, 2.45]} s={[0.6, 2.7, 0.08]} color="#5a6674" line={1} />
    {/* name plate */}
    <Sign p={[0, 4.85, 2.42]} s={[6.4, 0.85]} text="PRVA ISKRA — BARIC" bg="#16202c" fg="#e8eef4" size={64} frame="#8aa0b4" />
  </group>
  {/* chimneys with muted smoke */}
  {[-8.6, 8.6].map((x, i) => <group key={x} position={[x, 0, -8.5]}>
    <Cyl p={[0, 5.2, 0]} rt={0.85} rb={1.15} h={10.4} color="#7a6a62" />
    {[2.2, 5.2, 8.2].map(y => <Cyl key={y} p={[0, y, 0]} rt={1.02 - y * 0.02} h={0.5} color="#a33b32" line={1} />)}
    <Cyl p={[0, 10.55, 0]} rt={0.95} h={0.4} color="#3e3632" />
    {Array.from({ length: 6 }).map((_, j) => {
      const ph = ((t * 0.22 + j / 6 + i * 0.37) % 1);
      return <Ball key={j} p={[ph * 2.4 * smoke, 11.1 + ph * 3.6, -ph * 0.8]} r={0.55 + ph * 1.15} color="#9aa6b2" ink={0.03} />;
    })}
  </group>)}
  {/* storage tanks midground */}
  {[-6.2, 6.2].map(x => <group key={x} position={[x, 0, -2.6]}>
    <Cyl p={[0, 1.5, 0]} rt={1.35} h={3} color="#93a3b2" />
    <Cyl p={[0, 3.05, 0]} rt={1.42} h={0.28} color="#5a6674" />
    <Box p={[0, 1.5, 1.36]} s={[1.7, 0.5, 0.06]} color="#a33b32" line={0} />
  </group>)}
  {/* barrels + crates foreground */}
  {[-4.6, -3.7, 4.1].map((x, i) => <Cyl key={x} p={[x, 0.62, 1.9]} rt={0.48} h={1.24} color={["#5a6e7e", "#7e5a4a", "#5a6e7e"][i]} />)}
  <Box p={[5.1, 0.55, 1.9]} s={[1.15, 1.1, 1.15]} color="#7a6a52" line={2} />
  <Box p={[-5.6, 0.45, 2.1]} s={[1.0, 0.9, 1.0]} color="#6e6250" line={2} />
  {/* perimeter fence foreground */}
  {[-9, -6, -3, 0, 3, 6, 9].map(x => <Cyl key={x} p={[x, 0.95, 3.1]} rt={0.07} h={1.9} color="#aab6c2" />)}
  <Box p={[0, 1.82, 3.1]} s={[19, 0.07, 0.07]} color="#aab6c2" line={0} />
  <Box p={[0, 0.95, 3.1]} s={[19, 0.05, 0.05]} color="#8a96a4" line={0} />
  <Glow p={[0, 9.5, -12]} r={6} color="#ffd9a0" o={0.22} />
</>);
const resident: Look = { skin: "#e8b98d", body: "#4a5a6e", outfit: "shirt", hair: "short", hairColor: "#2c1c10", shoe: "#0c0c12" };
const resident2: Look = { skin: "#d9a06a", body: "#6e4a4a", outfit: "shirt", hair: "short", hairColor: "#14141c", shoe: "#0c0c12" };
const official: Look = { skin: "#f2c894", body: "#232a38", outfit: "shirt", hair: "short", hairColor: "#4a4a4a", shoe: "#0c0c12" };
const camMove = (a: number, b: number, x0 = -2.2, x1 = 2.2): Key[] => [
  { t: a, pos: [x0, 5.4, 16.4], look: [0, 4.6, -5], fov: 60 },
  { t: (a + b) / 2, pos: [0, 4.6, 14.4], look: [0, 4.4, -5], fov: 57 },
  { t: b, pos: [x1, 5.1, 15.6], look: [0, 4.6, -5], fov: 59 },
];
const Pair = ({ f }: { f: number }) => (<>
  <Person p={[-3.6, 0, 0.6]} h={3.9} look={resident} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4, nerv: 0.25 }} />
  <Person p={[3.6, 0, 0.6]} h={3.9} look={resident2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, nerv: 0.25 }} />
</>);
/* 195 words, trimmed 68.70s + 0.8 tail = 69.50s, 2085 frames */
const CUTS = [0, 8.52, 15.42, 22.26, 32.2, 39.21, 49.85, 56.96, 69.5]; // sentence starts, words.json
const S1 = ({ t, f }: Ctx) => { const bK = seg(t, 0, 0.35, Easing.out(Easing.back(1.7))); const sK = seg(t, CUTS[1] - 2.6, CUTS[1] - 2.05, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camMove(CUTS[0], CUTS[1])} impacts={[[0.15, 0.08]]} /><Lights warm="#ffe0c0" />
  <Factory t={t} /><Pair f={f} />
  <group position={[0, 13.1, -9]} scale={[Math.max(bK, 0.01), Math.max(bK, 0.01), 1]}>
    <Board p={[0, 0, 0]} w={11.8} bg="#0b1220" frame="#e8b34a" lines={[{ t: "1,700+ INJURED — 16+ DEAD", s: 66, c: "#f5f7fa" }, { t: "SERBIA FACTORY BLAST", s: 72, c: "#e8b34a" }]} /></group>
  {sK > 0.02 ? <group position={[0, 10.15, -8.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.2, 0.95]} text="US: RUSSIAN SPIES ALLEGEDLY DID IT" bg="#0b1220" fg="#ffffff" size={50} frame="#e8b34a" /></group> : null}
</>); };
const S2 = ({ t, f }: Ctx) => { const bK = seg(t, CUTS[1] + 0.2, CUTS[1] + 0.75, Easing.out(Easing.back(1.7))); const sK = seg(t, CUTS[2] - 3.2, CUTS[2] - 2.65, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camMove(CUTS[1], CUTS[2], 2.2, -2.2)} impacts={[[CUTS[1] + 0.4, 0.07]]} /><Lights warm="#c9d9ff" />
  <Factory t={t} /><Pair f={f} />
  <group position={[0, 13.1, -9]} scale={[Math.max(bK, 0.01), Math.max(bK, 0.01), 1]}>
    <Board p={[0, 0, 0]} w={11.6} bg="#101c2c" frame="#8ae8ff" lines={[{ t: "PRVA ISKRA — BARIC", s: 78, c: "#ffffff" }, { t: "NEAR BELGRADE — DEC 12", s: 60, c: "#8ae8ff" }]} /></group>
  {sK > 0.02 ? <group position={[0, 10.15, -8.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.2, 0.95]} text="ONE OF EUROPE'S BIGGEST TNT MAKERS" bg="#0b1220" fg="#ffd9a0" size={48} frame="#8ae8ff" /></group> : null}
</>); };
const S3 = ({ t, f }: Ctx) => { const bK = seg(t, CUTS[2] + 0.2, CUTS[2] + 0.75, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camMove(CUTS[2], CUTS[3])} impacts={[[CUTS[2] + 0.4, 0.07]]} /><Lights warm="#ffe0c0" />
  <Factory t={t} smoke={0.6} /><Pair f={f} />
  {[["6,000+", "RESIDENTS AFFECTED"], ["43", "CHILDREN INJURED"]].map(([n, l], i) =>
    <group key={n} position={[-3.1 + i * 6.2, 8.3, -6.2]}>
      <Sign p={[0, 0, 0]} s={[4.6, 1.9]} text={n} bg="#16202c" fg="#e8b34a" size={150} frame="#e8b34a" />
      <Sign p={[0, -1.45, 0]} s={[4.6, 0.8]} text={l} bg="#0b1220" fg="#ffffff" size={54} frame="#5a6e7e" />
    </group>)}
  <group position={[0, 13.1, -9]} scale={[Math.max(bK, 0.01), Math.max(bK, 0.01), 1]}>
    <Board p={[0, 0, 0]} w={11.6} bg="#1c1410" frame="#e8b34a" lines={[{ t: "A TOWN STILL WAITING", s: 72, c: "#ffffff" }, { t: "SERBIA HAS NOT EXPLAINED IT", s: 54, c: "#ffd9a0" }]} /></group>
</>); };
const S4 = ({ t, f }: Ctx) => { const bK = seg(t, CUTS[3] + 0.2, CUTS[3] + 0.75, Easing.out(Easing.back(1.7))); const sK = seg(t, CUTS[4] - 3.0, CUTS[4] - 2.45, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camMove(CUTS[3], CUTS[4], 2.2, -2.2)} impacts={[[CUTS[3] + 0.4, 0.07]]} /><Lights warm="#c9d9ff" />
  <Factory t={t} smoke={0.5} />
  <Person p={[-3.6, 0, 0.6]} h={4.0} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.5], lookX: 0.5 }} />
  <Person p={[3.6, 0, 0.6]} h={3.9} look={resident} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, nerv: 0.2 }} />
  {/* evidence folder hero */}
  <group position={[0, 4.4, -3.6]} rotation={[0, Math.sin(t * 0.5) * 0.14, 0]}>
    <Box p={[0, 0, 0]} s={[4.6, 5.8, 0.35]} color="#c9b48a" line={3} />
    <Box p={[0, 2.2, 0.22]} s={[4.6, 0.9, 0.08]} color="#a33b32" line={0} />
    <Sign p={[0, 0.7, 0.24]} s={[4.0, 1.1]} text="PRELIMINARY" bg="#c9b48a" fg="#3a2c1c" size={92} frame="#c9b48a" />
    <Sign p={[0, -0.7, 0.24]} s={[4.0, 1.1]} text="GRU — ALLEGED" bg="#c9b48a" fg="#7a1f1a" size={84} frame="#c9b48a" />
    <Sign p={[0, -2.0, 0.24]} s={[3.6, 0.8]} text="NOT PROVEN" bg="#3a2c1c" fg="#ffd9a0" size={72} frame="#3a2c1c" />
  </group>
  <group position={[0, 13.1, -9]} scale={[Math.max(bK, 0.01), Math.max(bK, 0.01), 1]}>
    <Board p={[0, 0, 0]} w={11.6} bg="#101c2c" frame="#8ae8ff" lines={[{ t: "US: PRELIMINARY ASSESSMENT", s: 58, c: "#8ae8ff" }, { t: "POINTS TO RUSSIA'S GRU — ALLEGEDLY", s: 50, c: "#ffffff" }]} /></group>
  {sK > 0.02 ? <group position={[0, 10.15, -8.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.2, 0.95]} text="SHARED WITH EUROPEAN ALLIES" bg="#0b1220" fg="#ffffff" size={54} frame="#8ae8ff" /></group> : null}
</>); };
const S5 = ({ t, f }: Ctx) => { const bK = seg(t, CUTS[4] + 0.2, CUTS[4] + 0.75, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camMove(CUTS[4], CUTS[5])} impacts={[[CUTS[4] + 0.4, 0.07]]} /><Lights warm="#d8e2f0" />
  <Factory t={t} smoke={0.4} /><Pair f={f} />
  <group position={[0, 5.2, -4.4]}>
    <Sign p={[0, 0, 0]} s={[3.4, 3.4]} text="?" bg="#16202c" fg="#e8b34a" size={340} frame="#e8b34a" />
  </group>
  <group position={[0, 13.1, -9]} scale={[Math.max(bK, 0.01), Math.max(bK, 0.01), 1]}>
    <Board p={[0, 0, 0]} w={11.6} bg="#141a24" frame="#aab6c2" lines={[{ t: "BUT PRELIMINARY MATTERS", s: 64, c: "#ffffff" }, { t: "EVIDENCE NOT MADE PUBLIC — NO PROOF SHOWN", s: 42, c: "#ffd9a0" }]} /></group>
  <group position={[0, 10.15, -8.6]}><Sign p={[0, 0, 0]} s={[11.2, 0.95]} text="SERBIA: NO CAUSE ANNOUNCED" bg="#0b1220" fg="#ffffff" size={56} frame="#aab6c2" /></group>
</>); };
const S6 = ({ t, f }: Ctx) => { const bK = seg(t, CUTS[5] + 0.2, CUTS[5] + 0.75, Easing.out(Easing.back(1.7))); const sK = seg(t, CUTS[6] - 3.4, CUTS[6] - 2.85, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camMove(CUTS[5], CUTS[6], 2.2, -2.2)} impacts={[[CUTS[5] + 0.4, 0.07]]} /><Lights warm="#ffe0c0" />
  <Factory t={t} smoke={0.4} />
  <Person p={[-3.6, 0, 0.6]} h={4.0} look={official} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.3 }} />
  <Person p={[3.6, 0, 0.6]} h={3.9} look={resident2} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, nerv: 0.2 }} />
  <group position={[0, 13.1, -9]} scale={[Math.max(bK, 0.01), Math.max(bK, 0.01), 1]}>
    <Board p={[0, 0, 0]} w={11.6} bg="#101c2c" frame="#8ae8ff" lines={[{ t: "OPEN INVESTIGATION", s: 72, c: "#ffffff" }, { t: "ORGANIZED-CRIME PROSECUTOR INVESTIGATING", s: 42, c: "#8ae8ff" }]} /></group>
  {sK > 0.02 ? <group position={[0, 10.15, -8.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.2, 0.95]} text="SABOTAGE NOT RULED OUT — NOT CONFIRMATION" bg="#0b1220" fg="#ffd9a0" size={44} frame="#e8b34a" /></group> : null}
</>); };
const S7 = ({ t, f }: Ctx) => { const bK = seg(t, CUTS[6] + 0.2, CUTS[6] + 0.75, Easing.out(Easing.back(1.7))); const sK = seg(t, CUTS[7] - 2.8, CUTS[7] - 2.25, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camMove(CUTS[6], CUTS[7])} impacts={[[CUTS[6] + 0.4, 0.07]]} /><Lights warm="#ffd9d9" />
  <Factory t={t} smoke={0.35} />
  <Person p={[-3.6, 0, 0.6]} h={4.0} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.6], lookX: 0.5 }} />
  <Person p={[3.6, 0, 0.6]} h={3.9} look={resident} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4, nerv: 0.2 }} />
  <group position={[0, 13.1, -9]} scale={[Math.max(bK, 0.01), Math.max(bK, 0.01), 1]}>
    <Board p={[0, 0, 0]} w={11.6} bg="#2c1418" frame="#ff8a9a" lines={[{ t: "RUSSIA DENIES IT FIERCELY", s: 64, c: "#ffffff" }, { t: "\"VILE INSINUATIONS\"", s: 72, c: "#ff8a9a" }]} /></group>
  {sK > 0.02 ? <group position={[0, 10.15, -8.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.2, 0.95]} text={'AMBASSADOR: "ABSOLUTE LIE"'} bg="#0b1220" fg="#ffffff" size={56} frame="#ff8a9a" /></group> : null}
</>); };
const S8 = ({ t, f }: Ctx) => {
  const bK = seg(t, CUTS[7] + 0.2, CUTS[7] + 0.75, Easing.out(Easing.back(1.7)));
  const mid = CUTS[7] + (CUTS[8] - CUTS[7]) * 0.45;
  const mK = seg(t, mid, mid + 0.55, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, CUTS[8] - 1.4, CUTS[8] - 0.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={camMove(CUTS[7], CUTS[8], 2.2, -2.2)} impacts={[[CUTS[7] + 0.4, 0.07]]} /><Lights warm="#ffe0c0" />
    <Factory t={t} smoke={0.3} /><Pair f={f} />
    {t < mid + 0.3 ? <group position={[0, 13.1, -9]} scale={[Math.max(bK, 0.01), Math.max(bK, 0.01), 1]}>
      <Board p={[0, 0, 0]} w={11.6} bg="#0b1220" frame="#e8b34a" lines={[{ t: "A QUESTION, NOT A VERDICT", s: 66, c: "#ffffff" }, { t: "IF THE ALLEGED GRU LINK IS PROVEN...", s: 50, c: "#e8b34a" }]} /></group> : null}
    {mK > 0.02 ? <group position={[0, 13.1, -8.7]} scale={[mK, mK, 1]}>
      <Board p={[0, 0, 0]} w={11.6} bg="#141a24" frame="#aab6c2" lines={[{ t: "UNTIL THEN: NO PUBLIC ANSWER", s: 60, c: "#ffffff" }, { t: "BARIC WAITS — ALLEGED, NOT PROVEN", s: 50, c: "#ffd9a0" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 10.4, -8.6]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[10.2, 1.1]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};
export const TdnV113: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1a2636">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#16222f" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#241c16" trans="ghost">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#141e2c" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1a2029" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#16222f" trans="ghost">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#26161a" trans="whip">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#1a2636" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,211,106,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
