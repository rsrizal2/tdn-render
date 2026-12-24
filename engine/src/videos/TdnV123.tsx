// TDN v123 — 5,112 DAYS: CURIOSITY BREAKS MARS RECORD (25 Dec 2026).
// NASA/JPL 23 Dec 2026: 5,112 sols, one more than Opportunity 5,111, Gale Crater since 2012, selfie 57 MAHLI 11 Dec + Mastcam 17 Dec, first in 5y, 1km climb 26 Aug 2026. Register 24 Dec: plutonium MMRTG. PopSci 23 Dec.
// 720x1280 30fps native, 1937f.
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


const astro: Look = { skin: "#f2c894", body: "#f5f7fa", outfit: "shirt", hair: "short", hairColor: "#3a2a1a", shoe: "#e5233a" };
const reporter: Look = { skin: "#c98a5a", body: "#2456c8", outfit: "suit", tie: "#ffd36a", hair: "short", hairColor: "#111111", shoe: "#0c0c12" };
const camA = (a: number, b: number): Key[] => [{ t: a, pos: [-1.2, 5.2, 16.5], look: [0, 4.2, -6], fov: 60 }, { t: b, pos: [0.9, 4.4, 13.8], look: [0, 4.0, -6], fov: 56 }];
const camB = (a: number, b: number): Key[] => [{ t: a, pos: [1.4, 6.4, 17], look: [0, 3.8, -6], fov: 62 }, { t: b, pos: [-0.8, 4.6, 14], look: [0, 4.0, -6], fov: 57 }];
const camC = (a: number, b: number): Key[] => [{ t: a, pos: [0, 3.4, 15], look: [0, 4.6, -6], fov: 58 }, { t: b, pos: [0, 5.8, 16.8], look: [0, 4.2, -6], fov: 61 }];
const Mars = ({ wall, glow, t }: { wall: string; glow: string; t: number }) => (<>
  <Floor kind="carpet" a="#7a3418" b="#6b2d14" unit={2.6} w={60} d={52} />
  <Box p={[0, 6.2, -11]} s={[28, 12.4, 0.4]} color={wall} line={0} />
  <Glow p={[4.5, 9.4, -10]} r={3.4} color={glow} o={0.45} />
  <Ball p={[4.5, 9.4, -9.6]} r={1.15} color="#ffd9a8" />
  {Array.from({ length: 30 }, (_, i) => <Ball key={i} p={[-9 + (i * 1.73) % 18, 3 + ((i * 2.3) % 8), -10.4]} r={0.06 + (i % 3) * 0.03} color="#ffffff" />)}
  <Ball p={[-7.5, 1.2, -8.8]} r={3.2} s={[1.6, 0.55, 0.7]} color="#7a3418" />
  <Ball p={[7.8, 1.6, -8.8]} r={3.6} s={[1.5, 0.7, 0.7]} color="#93431f" />
  <Ball p={[0, 0.7, -9.4]} r={4.2} s={[2.2, 0.4, 0.6]} color="#5e2810" />
  {Array.from({ length: 16 }, (_, i) => <Ball key={i} p={[-8 + (i * 1.31) % 16, 0.28, -1.5 - (i % 4) * 1.4]} r={0.32 + (i % 3) * 0.16} s={[1.2, 0.65, 1]} color={i % 2 ? "#a34a24" : "#7a3418"} />)}
  {Array.from({ length: 22 }, (_, i) => <Ball key={i} p={[-8 + ((i * 1.13 + t * 0.7) % 16), 1.2 + ((i * 1.7 + t * 0.5) % 6), -6 + (i % 4)]} r={0.07} color="#ffb27a" />)}
  <SpotCone p={[-5.5, 12.6, -7]} h={9} r={3.2} color="#ffe9c9" o={0.10} rot={[0, 0, -0.35]} />
  <SpotCone p={[5.5, 12.6, -7]} h={9} r={3.2} color="#ffd9a8" o={0.10} rot={[0, 0, 0.35]} />
</>);
const Rover = ({ x = 0, y = 2.6, z = -5.8, sc = 1, t = 0, label = "CURIOSITY", armK = 0.5, ghost = false }: { x?: number; y?: number; z?: number; sc?: number; t?: number; label?: string; armK?: number; ghost?: boolean }) => (
  <group position={[x + Math.sin(t * 0.7) * 0.22, y + Math.abs(Math.sin(t * 3.2)) * 0.06, z]} scale={[sc, sc, sc]} rotation={[0, Math.sin(t * 0.45) * 0.07, Math.sin(t * 1.8) * 0.012]}>
    <Box p={[0, 0, 0]} s={[5.8, 1.9, 2.7]} color={ghost ? "#8a9ab0" : "#d9a441"} line={2} />
    <Box p={[0, 0.35, 1.38]} s={[5.0, 1.15, 0.08]} color={ghost ? "#6a7a90" : "#b87a24"} line={1} />
    {[-2.1, -0.7, 0.7, 2.1].map((px, i) => <Box key={i} p={[px, 0.35, 1.45]} s={[0.09, 1.15, 0.05]} color="#7a4a10" line={0} />)}
    <Sign p={[0, -0.45, 1.42]} s={[4.4, 0.95]} text={label} bg="#101828" fg="#ffd36a" size={92} frame="#ffd36a" />
    <Box p={[-1.4, 1.25, 0]} s={[2.4, 0.6, 1.9]} color="#f5f7fa" line={2} />
    <Cyl p={[1.55, 1.75, 0]} rt={0.22} h={1.9} color="#c9d4e4" line={1} />
    <Box p={[1.55, 2.85, 0]} s={[1.9, 0.85, 0.95]} color="#f5f7fa" line={2} />
    <Ball p={[1.15, 2.9, 0.52]} r={0.27} color="#101828" /><Ball p={[1.95, 2.9, 0.52]} r={0.27} color="#101828" />
    <Ball p={[1.22, 3.0, 0.74]} r={0.09} color="#8ae8ff" /><Ball p={[2.02, 3.0, 0.74]} r={0.09} color="#8ae8ff" />
    <Box p={[-3.35, 0.75, 0]} s={[1.15, 2.3, 1.5]} color="#3a3f4a" line={2} rot={[0, 0, 0.5]} />
    {[-0.7, 0, 0.7].map((py, i) => <Box key={i} p={[-3.55, 0.75 + py, 0.8]} s={[0.95, 0.16, 0.06]} color="#ff8a2a" line={0} rot={[0, 0, 0.5]} />)}
    <Glow p={[-3.6, 0.8, 1.0]} r={0.9} color="#ff8a2a" o={0.35} />
    <group position={[2.7, -0.3, 0.9]} rotation={[0, 0, -0.5 - armK * 0.75]}>
      <Cyl p={[1.05, 0, 0]} rt={0.2} h={2.1} color="#c9d4e4" line={1} rot={[0, 0, Math.PI / 2]} />
      <Ball p={[2.15, 0, 0]} r={0.34} color="#ffd36a" />
      <Box p={[2.55, 0.25, 0]} s={[0.75, 0.55, 0.7]} color="#101828" line={1} />
      <Ball p={[2.55, 0.25, 0.4]} r={0.17} color="#8ae8ff" />
    </group>
    {[-2.3, 0, 2.3].map((wx, i) => (<group key={i}>
      <Box p={[wx * 0.82, -1.15, 0.75]} s={[0.32, 1.5, 0.32]} color="#8a94a6" line={1} rot={[0, 0, (i - 1) * 0.35]} />
      <Cyl p={[wx, -2.0, 1.05]} rt={0.85} h={0.5} color="#2a2f3a" line={2} rot={[Math.PI / 2, 0, 0]} />
      <Cyl p={[wx, -2.0, 1.34]} rt={0.4} h={0.1} color="#c9d4e4" line={1} rot={[Math.PI / 2, 0, 0]} />
      {Array.from({ length: 6 }, (_, j) => <Box key={j} p={[wx + Math.cos(j * 1.047 + t * 1.6) * 0.82, -2.0 + Math.sin(j * 1.047 + t * 1.6) * 0.82, 1.32]} s={[0.2, 0.2, 0.08]} color="#5a6474" line={0} />)}
    </group>))}
  </group>);
const Earth = ({ x = 4.6, y = 7.6, t = 0 }: { x?: number; y?: number; t?: number }) => (
  <group position={[x, y + Math.sin(t * 1.1) * 0.18, -7.2]}>
    <Ball p={[0, 0, 0]} r={1.55} color="#1d7ac8" />
    <Ball p={[-0.55, 0.45, 1.28]} r={0.55} s={[1.25, 0.8, 0.4]} color="#0b6e4f" />
    <Ball p={[0.65, -0.4, 1.3]} r={0.45} s={[1.1, 0.85, 0.4]} color="#3fae5a" />
    <Ball p={[0.15, 0.95, 1.25]} r={0.34} s={[1.5, 0.55, 0.35]} color="#ffffff" />
    <Glow p={[0, 0, 0.6]} r={2.3} color="#8ae8ff" o={0.28} />
  </group>);
const TopBoard = ({ k, bg, frame, lines }: { k: number; bg: string; frame: string; lines: { t: string; s?: number; c?: string }[] }) => (
  <group position={[-0.3, 12.1, -4.6]} scale={[Math.max(k, 0.01), Math.max(k, 0.01), 1]}><Board p={[0, 0, 0]} w={8.7} bg={bg} frame={frame} lines={lines} /></group>
);
const S1 = ({ t, f }: Ctx) => { const bK = seg(t, 0, 0.35, Easing.out(Easing.back(1.7))); const sK = seg(t, 3.9, 4.45, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(0, 7.21)} impacts={[[0.15, 0.12], [4.1, 0.11]]} /><Lights warm="#ffe9c9" />
  <Mars wall="#2e1408" glow="#ffd9a8" t={t} />
  <Rover t={t} sc={1.28} y={3.45} armK={0.85} />
  <Person p={[-4.15, 0, -2.0]} h={4.4} look={astro} f={f} pose={{ mood: "happy", arms: "point", armK: 0.95, armR: [0.95, 0.7], lookX: 0.4 }} />
  {t < 3.9 ? <TopBoard k={bK} bg="#101828" frame="#e5233a" lines={[{ t: "5,112 DAYS", s: 128, c: "#ffd36a" }, { t: "CURIOSITY ON MARS", s: 62, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#2e0d18" frame="#8ae8ff" lines={[{ t: "RECORD BROKEN", s: 112, c: "#8ae8ff" }, { t: "NO SPACECRAFT EVER DID THIS", s: 52, c: "#ffffff" }]} /> : null}
</>); };
const S2 = ({ t, f }: Ctx) => { const bK = seg(t, 7.41, 7.96, Easing.out(Easing.back(1.7))); const sK = seg(t, 12.6, 13.15, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(7.21, 16.83)} impacts={[[7.6, 0.1], [12.8, 0.1]]} /><Lights warm="#ffd9a8" />
  <Mars wall="#381a0a" glow="#ff8a2a" t={t} />
  <Rover t={t} x={-1.7} sc={0.92} y={2.9} />
  <Rover t={t + 3} x={4.1} y={1.9} z={-7.6} sc={0.58} label="OPPORTUNITY" ghost armK={0.15} />
  <Sign p={[4.1, 5.0, -6.9]} s={[3.4, 1.1]} text="5,111 SOLS" bg="#101828" fg="#8a9ab0" size={84} frame="#8a9ab0" />
  <Person p={[4.15, 0, -2.0]} h={4.4} look={reporter} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [-0.9, 0.7], lookX: -0.4 }} />
  {t < 12.6 ? <TopBoard k={bK} bg="#101828" frame="#ffd36a" lines={[{ t: "5,112 SOLS", s: 120, c: "#ffd36a" }, { t: "DEC 23: ONE MORE THAN OPPORTUNITY", s: 48, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0d1b3e" frame="#8ae8ff" lines={[{ t: "1 SOL = 24H 39M", s: 104, c: "#8ae8ff" }, { t: "LONGER THAN AN EARTH DAY", s: 54, c: "#ffffff" }]} /> : null}
</>); };
const S3 = ({ t, f }: Ctx) => { const bK = seg(t, 17.03, 17.58, Easing.out(Easing.back(1.7))); const sK = seg(t, 22.2, 22.75, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camC(16.83, 27.44)} impacts={[[17.2, 0.1], [22.4, 0.1]]} /><Lights warm="#ffe9c9" />
  <Mars wall="#2e1408" glow="#ffd36a" t={t} />
  <Sign p={[-4.4, 7.6, -7.4]} s={[3.6, 1.5]} text="GALE CRATER" bg="#101828" fg="#ffd36a" size={72} frame="#ffd36a" />
  <Sign p={[-4.4, 5.7, -7.4]} s={[3.6, 1.3]} text="LANDED 2012" bg="#101828" fg="#ffffff" size={76} frame="#ffffff" />
  <Rover t={t} x={0.7} sc={1.0} y={3.0} armK={0.35} />
  <Glow p={[-2.9, 3.8, -4.4]} r={1.5} color="#ff8a2a" o={0.4} />
  <Person p={[-4.15, 0, -2.0]} h={4.4} look={astro} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [0.9, 0.6], lookX: 0.4 }} />
  {t < 22.2 ? <TopBoard k={bK} bg="#101828" frame="#ffd36a" lines={[{ t: "2-YEAR MISSION", s: 108, c: "#ffd36a" }, { t: "LANDED GALE CRATER, 2012", s: 54, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#2e1408" frame="#ff8a2a" lines={[{ t: "14 YEARS LATER", s: 112, c: "#ffb27a" }, { t: "PLUTONIUM-POWERED, STILL GOING", s: 50, c: "#ffffff" }]} /> : null}
</>); };
const S4 = ({ t, f }: Ctx) => { const bK = seg(t, 27.64, 28.19, Easing.out(Easing.back(1.7))); const sK = seg(t, 32.8, 33.35, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(27.44, 35.9)} impacts={[[27.8, 0.1], [33.0, 0.11]]} /><Lights warm="#ffd9a8" />
  <Mars wall="#381a0a" glow="#ffd9a8" t={t} />
  <Ball p={[0, 0.4, -8.6]} r={5.2} s={[1.9, 0.85, 0.7]} color="#7a3418" />
  <Sign p={[-4.5, 6.4, -7.6]} s={[3.5, 1.4]} text="MOUNT SHARP" bg="#101828" fg="#ffd36a" size={70} frame="#ffd36a" />
  <Box p={[3.9, 3.4, -6.8]} s={[0.28, 6.8, 0.28]} color="#ffd36a" line={1} />
  <Sign p={[3.9, 7.3, -6.8]} s={[2.9, 1.2]} text="1 KM UP" bg="#e5233a" fg="#ffffff" size={92} frame="#e5233a" />
  <Rover t={t} x={-0.7} y={4.3} sc={0.9} armK={0.9} />
  <Person p={[4.15, 0, -2.0]} h={4.4} look={reporter} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [-0.9, 0.7], lookX: -0.4 }} />
  {t < 32.8 ? <TopBoard k={bK} bg="#101828" frame="#ffd36a" lines={[{ t: "1 KM CLIMB", s: 120, c: "#ffd36a" }, { t: "AUG 2026: ANOTHER RECORD", s: 54, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#2e0d18" frame="#8ae8ff" lines={[{ t: "FIRST SELFIE", s: 116, c: "#8ae8ff" }, { t: "IN FIVE YEARS", s: 66, c: "#ffffff" }]} /> : null}
</>); };
const S5 = ({ t, f }: Ctx) => { const bK = seg(t, 36.1, 36.65, Easing.out(Easing.back(1.7))); const sK = seg(t, 43.2, 43.75, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(35.9, 47.19)} impacts={[[36.3, 0.1], [43.4, 0.1]]} /><Lights warm="#ffe9c9" />
  <Mars wall="#2e1408" glow="#8ae8ff" t={t} />
  <Rover t={t} sc={1.18} y={3.3} armK={0.65 + Math.sin(t * 1.4) * 0.3} />
  {Array.from({ length: 12 }, (_, i) => <Box key={i} p={[-5.6 + (i % 4) * 1.15, 8.6 - Math.floor(i / 4) * 1.15, -7.6]} s={[0.95, 0.95, 0.12]} color={i % 3 ? "#f7efda" : "#ffb27a"} line={1} />)}
  <Sign p={[-3.9, 5.4, -7.4]} s={[3.7, 1.2]} text="57 IMAGES" bg="#101828" fg="#8ae8ff" size={88} frame="#8ae8ff" />
  <Person p={[-4.15, 0, -2.0]} h={4.4} look={astro} f={f} pose={{ mood: "happy", arms: "point", armK: 0.95, armR: [0.95, 0.7], lookX: 0.4 }} />
  {t < 43.2 ? <TopBoard k={bK} bg="#101828" frame="#8ae8ff" lines={[{ t: "57 PHOTOS, DEC 11", s: 100, c: "#8ae8ff" }, { t: "7-FOOT ARM CAMERA: MAHLI", s: 52, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0d1b3e" frame="#ffd36a" lines={[{ t: "MASTCAM: DEC 17", s: 104, c: "#ffd36a" }, { t: "DUSTY SKY OVER VALLE GRANDE", s: 50, c: "#ffffff" }]} /> : null}
</>); };
const S6 = ({ t, f }: Ctx) => { const bK = seg(t, 47.39, 47.94, Easing.out(Easing.back(1.7))); const sK = seg(t, 53.6, 54.15, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camC(47.19, 59.07)} impacts={[[47.6, 0.1], [53.8, 0.11]]} /><Lights warm="#c9d9ff" />
  <Mars wall="#1c1008" glow="#8ae8ff" t={t} />
  <Earth t={t} />
  <Rover t={t} x={-1.1} sc={1.0} y={3.0} armK={0.25} />
  <Sign p={[4.4, 4.6, -7.2]} s={[3.5, 1.3]} text="STITCHED ON EARTH" bg="#101828" fg="#8ae8ff" size={58} frame="#8ae8ff" />
  <Person p={[4.15, 0, -2.0]} h={4.4} look={reporter} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [-0.9, 0.6], lookX: -0.4 }} />
  {t < 53.6 ? <TopBoard k={bK} bg="#0d1b3e" frame="#8ae8ff" lines={[{ t: "STITCHED ON EARTH", s: 96, c: "#8ae8ff" }, { t: "SPARING THE AGEING ARM BRAKES", s: 48, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#101828" frame="#ffd36a" lines={[{ t: "LONGEST EVER", s: 116, c: "#ffd36a" }, { t: "ON ANOTHER WORLD", s: 64, c: "#ffffff" }]} /> : null}
</>); };
const S7 = ({ t, f }: Ctx) => { const bK = seg(t, 59.27, 59.82, Easing.out(Easing.back(1.7))); const brandK = seg(t, 62.9, 63.45, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(59.07, 64.56)} impacts={[[59.5, 0.11]]} /><Lights warm="#ffe9c9" />
  <Mars wall="#2e1408" glow="#ffd36a" t={t} />
  <Rover t={t} sc={1.28} y={3.45} armK={0.9} />
  <Person p={[-4.15, 0, -2.0]} h={4.4} look={astro} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [0.95, 0.6], lookX: 0.4 }} />
  <Person p={[4.15, 0, -2.0]} h={4.4} look={reporter} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [-0.95, 0.6], lookX: -0.4 }} />
  {t < 62.9 ? <TopBoard k={bK} bg="#101828" frame="#e5233a" lines={[{ t: "HOW LONG MORE?", s: 108, c: "#8affc1" }, { t: "BEFORE MARS FINALLY WINS?", s: 54, c: "#ff8a9a" }]} /> : null}
  {brandK > 0.02 ? <group position={[-1.2, 11.9, -4.6]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[7.4, 0.85]} text="THE DAILY TOON NEWS" bg="#0d1b3e" fg="#ffd36a" size={68} frame="#7a4a8c" /></group> : null}
</>); };
const CUTS = [0, 7.21, 16.83, 27.44, 35.9, 47.19, 59.07, 64.56];
export const TdnV123: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1c0d04">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#241106" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1c0d04" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#241106" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1c0d04" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#120a06" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#1c0d04" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,150,80,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
