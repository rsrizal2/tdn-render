// TDN v106 — Millions of Pages: Melania tells Massie quote one (19 Dec 2026).
// Sober allegation framing: Massie speculated without evidence; Melania denies,
// calls it baseless lies, demands apology / one quoted passage. Never imply
// file contents (pages shown blank/redacted only, no victim, no comedy).
// Veto override House 415-5 Senate 98-1 (WSJ/CNN). 720x1280 30fps, 1972f.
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
const melania: Look = { skin: "#f2c894", body: "#7a1f3d", outfit: "blazer", hair: "bob", hairColor: "#5a3a1a", shoe: "#0c0c12" };
const massie: Look = { skin: "#e8b98d", body: "#1d2f6e", outfit: "suit", tie: "#2456c8", hair: "short", hairColor: "#3a2a1a", shoe: "#0c0c12" };
const trump: Look = { skin: "#e8a86a", body: "#141c3e", outfit: "suit", tie: "#e5233a", hair: "swept", hairColor: "#e8c85a", shoe: "#0c0c12" };
const host: Look = { skin: "#d9a06a", body: "#22222e", outfit: "hoodie", hair: "short", hairColor: "#23232e", shoe: "#1b1b2a" };
const camA = (a: number, b: number): Key[] => [{ t: a, pos: [-1.2, 5.2, 16.5], look: [0, 4.2, -6], fov: 60 }, { t: b, pos: [0.9, 4.4, 13.8], look: [0, 4.0, -6], fov: 56 }];
const camB = (a: number, b: number): Key[] => [{ t: a, pos: [1.4, 6.4, 17], look: [0, 3.8, -6], fov: 62 }, { t: b, pos: [-0.8, 4.6, 14], look: [0, 4.0, -6], fov: 57 }];
const camC = (a: number, b: number): Key[] => [{ t: a, pos: [0, 3.4, 15], look: [0, 4.6, -6], fov: 58 }, { t: b, pos: [0, 5.8, 16.8], look: [0, 4.2, -6], fov: 61 }];
const Hall = ({ wall, floorA, floorB, glow }: { wall: string; floorA: string; floorB: string; glow: string }) => (<>
  <Floor kind="tile" a={floorA} b={floorB} unit={2.6} w={60} d={52} />
  <Box p={[0, 6.2, -11]} s={[28, 12.4, 0.4]} color={wall} line={0} />
  <Glow p={[0, 9, -10]} r={4.6} color={glow} o={0.3} />
  {[-9, -4.5, 0, 4.5, 9].map((x, i) => <Box key={i} p={[x, 12.6, -10.9]} s={[0.28, 3.6, 0.28]} color="#8a93a8" line={1} />)}
  <Box p={[0, 14.2, -10.9]} s={[21, 0.3, 0.3]} color="#8a93a8" line={1} />
</>);
/* giant file stack hero: layered paper slabs, blank pages + redaction bars only */
const FileStack = ({ x = 0, z = -5.2, h = 7 }: { x?: number; z?: number; h?: number }) => (<group position={[x, 0, z]}>
  {Array.from({ length: 9 }, (_, i) => (
    <Box key={i} p={[Math.sin(i * 2.1) * 0.22, 0.4 + i * (h / 9), Math.cos(i * 1.7) * 0.14]} s={[5.6 - i * 0.16, h / 9 - 0.06, 3.6]} color={i % 2 ? "#e8e2d2" : "#f5f0e0"} line={1} />
  ))}
  {[0.18, 0.42, 0.66].map((k, i) => <Box key={i} p={[0, h * k, 1.86]} s={[3.6 - i * 0.7, 0.34, 0.08]} color="#14141c" line={0} />)}
  <Box p={[0, h + 0.35, 0]} s={[4.4, 0.28, 3.0]} color="#b81f2e" line={1} />
</group>);
/* capitol dome hero */
const Capitol = ({ x = 0, z = -7 }: { x?: number; z?: number }) => (<group position={[x, 0, z]}>
  <Box p={[0, 1.1, 0]} s={[13, 2.2, 3.2]} color="#d8dce6" line={2} />
  {[-5.4, -3.6, -1.8, 0, 1.8, 3.6, 5.4].map((cx, i) => <Cyl key={i} p={[cx, 3.6, 1.35]} rt={0.34} h={2.8} color="#eef1f8" line={1} />)}
  <Box p={[0, 5.25, 0]} s={[13, 0.55, 3.4]} color="#c4cad8" line={1} />
  <Cyl p={[0, 6.3, 0]} rt={2.7} h={1.7} color="#d8dce6" line={2} />
  <Ball p={[0, 7.6, 0]} r={2.75} s={[1, 0.82, 1]} color="#8ae8ff" />
  <Cyl p={[0, 10.1, 0]} rt={0.16} h={1.5} color="#ffd36a" line={1} />
  <Ball p={[0, 10.95, 0]} r={0.34} color="#ffd36a" />
</group>);
const S1 = ({ t, f }: Ctx) => { const bK = seg(t, 0, 0.35, Easing.out(Easing.back(1.7))); const sK = seg(t, 6.6, 7.15, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(0, 13.38)} impacts={[[0.15, 0.1], [6.7, 0.08]]} /><Lights warm="#ffe9c9" />
  <Hall wall="#1c2a4a" floorA="#1e2e52" floorB="#16223e" glow="#ffd36a" /><FileStack />
  <Person p={[-5.2, 0, -1.6]} h={4.9} look={melania} f={f} pose={{ mood: "angry", arms: "point", armK: 0.95, armR: [0.95, 0.5], lookX: 0.6 }} />
  <Person p={[5.2, 0, -1.6]} h={4.7} look={massie} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.3, lookX: -0.6 }} />
  {t < 6.6 ? <group position={[0, 11.5, -10.4]} scale={[Math.max(bK, 0.01), Math.max(bK, 0.01), 1]}><Board p={[0,0,0]} w={11.8} bg="#0b0b18" frame="#ffd36a" lines={[{ t: "MILLIONS OF PAGES", s: 104, c: "#ffd36a" }, { t: "MELANIA vs MASSIE: QUOTE ONE", s: 56, c: "#ffffff" }]} /></group> : null}
  {sK > 0.02 ? <group position={[0, 11.5, -10.4]} scale={[sK, sK, 1]}><Board p={[0,0,0]} w={11.8} bg="#2e0d18" frame="#e5233a" lines={[{ t: "SPECULATION — NO EVIDENCE", s: 76, c: "#ff8a9a" }, { t: "SHE DEMANDS AN APOLOGY", s: 60, c: "#ffffff" }]} /></group> : null}
</>); };
const S2 = ({ t, f }: Ctx) => { const bK = seg(t, 13.55, 14.1, Easing.out(Easing.back(1.7))); const sK = seg(t, 17.6, 18.15, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(13.38, 20.76)} impacts={[[13.65, 0.08], [17.7, 0.09]]} /><Lights warm="#c9fff6" />
  <Hall wall="#14262e" floorA="#18303a" floorB="#10222a" glow="#25f4ee" />
  {/* giant podcast mic hero */}
  <Cyl p={[0, 5.9, -5.6]} rt={1.25} h={3.4} color="#22222e" line={2} />
  <Ball p={[0, 7.7, -5.6]} r={1.25} color="#2e2e42" />
  {[6.9, 6.1, 5.3].map((y, i) => <Cyl key={i} p={[0, y, -5.6]} rt={1.32} h={0.18} color="#25f4ee" line={0} />)}
  <Cyl p={[0, 2.4, -5.6]} rt={0.22} h={3.6} color="#8a93a8" line={1} />
  <Box p={[0, 0.35, -5.6]} s={[3.6, 0.7, 2.4]} color="#14141c" line={1} />
  <Person p={[-4.9, 0, -1.8]} h={4.6} look={massie} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.45], lookX: 0.6 }} />
  <Person p={[4.9, 0, -1.8]} h={4.6} look={host} f={f} pose={{ mood: "shock", arms: "down", lookX: -0.6 }} />
  {t < 17.6 ? <group position={[0, 11.5, -10.4]} scale={[Math.max(bK,0.01), Math.max(bK,0.01), 1]}><Board p={[0,0,0]} w={11.8} bg="#0b2a30" frame="#25f4ee" lines={[{ t: "ON THEO VON'S PODCAST", s: 80, c: "#8ae8ff" }, { t: "MASSIE MADE THE CLAIM", s: 60, c: "#ffffff" }]} /></group> : null}
  {sK > 0.02 ? <group position={[0, 11.5, -10.4]} scale={[sK, sK, 1]}><Board p={[0,0,0]} w={11.8} bg="#0b2a30" frame="#ffd36a" lines={[{ t: "VETOED TO HIDE IT?", s: 92, c: "#ffd36a" }, { t: "HIS SUGGESTION — UNPROVEN", s: 56, c: "#ffffff" }]} /></group> : null}
</>); };
const S3 = ({ t, f }: Ctx) => { const bK = seg(t, 20.95, 21.5, Easing.out(Easing.back(1.7))); const sK = seg(t, 26.0, 26.55, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camC(20.76, 30.72)} impacts={[[21.05, 0.1], [26.1, 0.09]]} /><Lights warm="#ffd9a8" />
  <Hall wall="#3e1c2a" floorA="#3a2432" floorB="#2c1a26" glow="#ff8a9a" /><FileStack x={3.4} h={6} />
  <Person p={[-4.4, 0, -1.4]} h={5.2} look={melania} f={f} pose={{ mood: "angry", arms: "point", armK: 1, armR: [1, 0.55], lookX: 0.6 }} />
  {t < 26.0 ? <group position={[0, 11.5, -10.4]} scale={[Math.max(bK,0.01), Math.max(bK,0.01), 1]}><Board p={[0,0,0]} w={11.8} bg="#2e0d18" frame="#e5233a" lines={[{ t: "\"BASELESS LIES\"", s: 108, c: "#ff8a9a" }, { t: "CORRECT THE RECORD", s: 64, c: "#ffffff" }]} /></group> : null}
  {sK > 0.02 ? <group position={[0, 11.5, -10.4]} scale={[sK, sK, 1]}><Board p={[0,0,0]} w={11.8} bg="#0b0b18" frame="#ffd36a" lines={[{ t: "QUOTE A SINGLE PASSAGE", s: 80, c: "#ffd36a" }, { t: "THAT PROVES YOUR POINT", s: 60, c: "#ffffff" }]} /></group> : null}
</>); };
const S4 = ({ t, f }: Ctx) => { const bK = seg(t, 30.9, 31.45, Easing.out(Easing.back(1.7))); const sK = seg(t, 35.5, 36.05, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(30.72, 38.87)} impacts={[[31.0, 0.08], [35.6, 0.1]]} /><Lights warm="#ffe9c9" />
  <Hall wall="#2a2a3e" floorA="#2e2e42" floorB="#222232" glow="#ffd36a" />
  {/* giant chess pawn hero */}
  <group position={[0, 0, -5.4]}>
    <Cyl p={[0, 0.5, 0]} rt={2.1} h={1.0} color="#4a3220" line={2} />
    <Cyl p={[0, 2.6, 0]} rt={1.15} h={3.4} color="#6e4a2a" line={2} />
    <Cyl p={[0, 4.6, 0]} rt={1.55} h={0.7} color="#4a3220" line={1} />
    <Ball p={[0, 6.1, 0]} r={1.45} color="#8a5f36" />
  </group>
  <Person p={[-5.0, 0, -1.6]} h={4.8} look={melania} f={f} pose={{ mood: "angry", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.6 }} />
  <Person p={[5.0, 0, -1.6]} h={4.6} look={massie} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.25, lookX: -0.6 }} />
  {t < 35.5 ? <group position={[0, 11.5, -10.4]} scale={[Math.max(bK,0.01), Math.max(bK,0.01), 1]}><Board p={[0,0,0]} w={11.8} bg="#0b0b18" frame="#ffd36a" lines={[{ t: "\"USED AS A PAWN\"", s: 100, c: "#ffd36a" }, { t: "IN HIS POLITICAL GAME", s: 60, c: "#ffffff" }]} /></group> : null}
  {sK > 0.02 ? <group position={[0, 11.5, -10.4]} scale={[sK, sK, 1]}><Board p={[0,0,0]} w={11.8} bg="#0d1b3e" frame="#8ae8ff" lines={[{ t: "TWO DAYS AFTER CONGRESS", s: 76, c: "#8ae8ff" }, { t: "CRUSHED TRUMP'S VETO", s: 72, c: "#ffffff" }]} /></group> : null}
</>); };
const S5 = ({ t, f }: Ctx) => { const bK = seg(t, 39.05, 39.6, Easing.out(Easing.back(1.7))); const sK = seg(t, 42.35, 42.9, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(38.87, 44.37)} impacts={[[39.15, 0.1], [42.45, 0.1]]} /><Lights warm="#c9d9ff" />
  <Hall wall="#1c2a4a" floorA="#1e2e52" floorB="#16223e" glow="#8ae8ff" /><Capitol />
  {t < 42.35 ? <group position={[0, 12.6, -10.4]} scale={[Math.max(bK,0.01), Math.max(bK,0.01), 1]}><Board p={[0,0,0]} w={11.8} bg="#0d1b3e" frame="#8ae8ff" lines={[{ t: "HOUSE 415 — 5", s: 112, c: "#8ae8ff" }, { t: "VETO OVERRIDDEN THURSDAY", s: 56, c: "#ffffff" }]} /></group> : null}
  {sK > 0.02 ? <group position={[0, 12.6, -10.4]} scale={[sK, sK, 1]}><Board p={[0,0,0]} w={11.8} bg="#0d1b3e" frame="#ffd36a" lines={[{ t: "SENATE 98 — 1", s: 112, c: "#ffd36a" }, { t: "ALMOST UNANIMOUS", s: 64, c: "#ffffff" }]} /></group> : null}
</>); };
const S6 = ({ t, f }: Ctx) => { const bK = seg(t, 44.55, 45.1, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camC(44.37, 52.27)} impacts={[[44.65, 0.08]]} /><Lights warm="#ffe9c9" />
  <Hall wall="#243a3a" floorA="#243a3a" floorB="#1a2c2c" glow="#25f4ee" />
  {/* courthouse columns hero */}
  {[-6, -3, 0, 3, 6].map((cx, i) => (<group key={i}><Cyl p={[cx, 4.2, -7]} rt={0.85} h={8.4} color="#e8e2d2" line={2} /><Box p={[cx, 8.65, -7]} s={[2.0, 0.5, 2.0]} color="#c4b896" line={1} /></group>))}
  <Box p={[0, 9.4, -7]} s={[15.5, 1.0, 3.0]} color="#d8cfae" line={2} />
  <Box p={[0, 0.35, -5.4]} s={[15.5, 0.7, 5.4]} color="#2a3448" line={1} />
  <Person p={[-4.6, 0.7, -2.2]} h={4.4} look={massie} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.5], lookX: 0.5 }} />
  <group position={[0, 12.2, -10.4]} scale={[Math.max(bK,0.01), Math.max(bK,0.01), 1]}><Board p={[0,0,0]} w={11.8} bg="#0b2a30" frame="#25f4ee" lines={[{ t: "THEY CAN NOW SUE DOJ", s: 84, c: "#8ae8ff" }, { t: "OVER WITHHELD RECORDS — ALLEGEDLY", s: 50, c: "#ffffff" }]} /></group>
</>); };
const S7 = ({ t, f }: Ctx) => { const bK = seg(t, 52.45, 53.0, Easing.out(Easing.back(1.7))); const sK = seg(t, 55.85, 56.4, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(52.27, 58.18)} impacts={[[52.55, 0.08], [55.95, 0.08]]} /><Lights warm="#ffd9a8" />
  <Hall wall="#3a2c18" floorA="#42321c" floorB="#322612" glow="#ffb36a" /><FileStack x={4.2} h={5.4} />
  {/* constitution scroll hero */}
  <group position={[-3.6, 0, -4.6]}>
    <Box p={[0, 3.6, 0]} s={[4.6, 6.4, 0.3]} color="#f0e6cc" line={2} />
    <Cyl p={[0, 6.95, 0]} rt={0.42} h={4.9} rot={[0, 0, Math.PI/2]} color="#c4a35a" line={1} />
    <Cyl p={[0, 0.35, 0]} rt={0.42} h={4.9} rot={[0, 0, Math.PI/2]} color="#c4a35a" line={1} />
    {[5.4, 4.5, 3.6, 2.7].map((y, i) => <Box key={i} p={[0, y, 0.2]} s={[3.4 - i * 0.4, 0.3, 0.06]} color="#6e5a36" line={0} />)}
  </group>
  <Person p={[0.6, 0, -1.6]} h={4.8} look={trump} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [-0.9, 0.5], lookX: -0.5 }} />
  {t < 55.85 ? <group position={[0, 11.5, -10.4]} scale={[Math.max(bK,0.01), Math.max(bK,0.01), 1]}><Board p={[0,0,0]} w={11.8} bg="#2e1808" frame="#ffb36a" lines={[{ t: "\"PROTECT THE CONSTITUTION\"", s: 68, c: "#ffb36a" }, { t: "TRUMP ON HIS VETO", s: 60, c: "#ffffff" }]} /></group> : null}
  {sK > 0.02 ? <group position={[0, 11.5, -10.4]} scale={[sK, sK, 1]}><Board p={[0,0,0]} w={11.8} bg="#2e1808" frame="#ffd36a" lines={[{ t: "DOJ: MILLIONS RELEASED", s: 84, c: "#ffd36a" }, { t: "ALREADY, IT SAYS", s: 60, c: "#ffffff" }]} /></group> : null}
</>); };
const S8 = ({ t, f }: Ctx) => { const bK = seg(t, 58.35, 58.9, Easing.out(Easing.back(1.7))); const sK = seg(t, 61.55, 62.1, Easing.out(Easing.back(1.7))); const brandK = seg(t, 64.6, 65.15, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camC(58.18, 65.73)} impacts={[[58.45, 0.1], [61.65, 0.09]]} /><Lights warm="#ffe9c9" />
  <Hall wall="#1c2a4a" floorA="#1e2e52" floorB="#16223e" glow="#ffd36a" />
  {/* single glowing page hero — the one passage */}
  <group position={[0, 0, -5.2]}>
    <Glow p={[0, 4.4, 0.6]} r={3.4} color="#ffd36a" o={0.45} />
    <Box p={[0, 4.0, 0]} s={[4.2, 6.2, 0.24]} color="#fff8e6" line={2} />
    {[6.2, 5.3, 4.4, 3.5, 2.6].map((y, i) => <Box key={i} p={[0, y, 0.16]} s={[3.2 - (i % 2) * 0.7, 0.32, 0.06]} color={i === 2 ? "#e5233a" : "#8a93a8"} line={0} />)}
  </group>
  <Person p={[-5.0, 0, -1.6]} h={4.9} look={melania} f={f} pose={{ mood: "angry", arms: "point", armK: 0.95, armR: [0.95, 0.5], lookX: 0.6 }} />
  <Person p={[5.0, 0, -1.6]} h={4.7} look={massie} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.35, lookX: -0.6 }} />
  {t < 61.55 ? <group position={[0, 11.5, -10.4]} scale={[Math.max(bK,0.01), Math.max(bK,0.01), 1]}><Board p={[0,0,0]} w={11.8} bg="#0b0b18" frame="#ffd36a" lines={[{ t: "PRODUCE ONE PASSAGE", s: 92, c: "#ffd36a" }, { t: "MASSIE'S PUBLIC TEST", s: 60, c: "#ffffff" }]} /></group> : null}
  {sK > 0.02 && t < 64.6 ? <group position={[0, 11.5, -10.4]} scale={[sK, sK, 1]}><Board p={[0,0,0]} w={11.8} bg="#0b0b18" frame="#e5233a" lines={[{ t: "APOLOGIZE — OR", s: 84, c: "#8affc1" }, { t: "HER DENIAL STANDS?", s: 88, c: "#ff8a9a" }]} /></group> : null}
  {brandK > 0.02 ? <group position={[0, 9.6, -9.6]} scale={[brandK, brandK, 1]}><Sign p={[0,0,0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
</>); };
const CUTS = [0, 13.38, 20.76, 30.72, 38.87, 44.37, 52.27, 58.18, 65.73];
export const TdnV106: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#16223e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#10222a" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#2c1a26" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#222232" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#16223e" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#1a2c2c" trans="whip">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#322612" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#16223e" trans="flash">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,211,106,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
