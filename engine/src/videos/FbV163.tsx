// FB REEL #163 - Trump Called Taiwan's Chips "Made in China" - Taipei Fires Back. FB 12:00 premake 22 Dec 2026 HQ-30.
// Quote Mar-a-Lago 18 Dec, Taipei MFA rebuttal 19 Dec, US policy unchanged (AFP/AP/CNA). 780 frames 26.0s.
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Ball, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Glow } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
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
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; const tw = c.measureText(l.t).width; const fs = tw > W - 56 ? Math.floor(s * (W - 56) / tw) : s; c.font = `900 ${fs}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ k, frame, lines, y = 11.0 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[Math.min(k, 1), Math.min(k, 1), 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0c1424" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const K = (a: number, b: number, x = 0): Key[] => [{ t: a, pos: [x - 0.7, 4.5, 11.8], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [x + 0.7, 4.1, 10.0], look: [0, 4.5, -6], fov: 57 }];

// Generic toon stand-ins, no real likenesses.
const prez: Look = { skin: "#f0b98a", body: "#16264e", outfit: "shirt", shirt: "#1e3266", hair: "short", hairColor: "#e8c85a", shoe: "#0c0c12" };
const official: Look = { skin: "#eec39a", body: "#23272e", outfit: "shirt", shirt: "#2e3542", hair: "short", hairColor: "#14100c", shoe: "#0c0c12" };
const aide: Look = { skin: "#c98a5e", body: "#3a2a4e", outfit: "shirt", shirt: "#4a3670", hair: "short", hairColor: "#14100c", shoe: "#0c0c12" };

// HERO: giant detailed AI chip - dark slab, gold pins, circuit traces, glowing core, etched label.
const Chip = ({ p, t, s = 1, label = "AI CHIP", glow = "#57e6ff" }: { p: V3; t: number; s?: number; label?: string; glow?: string }) => (
  <group position={p} scale={[s, s, s]} rotation={[Math.sin(t * 0.7) * 0.06, Math.sin(t * 0.55) * 0.22, 0]}>
    <Box p={[0, 0, -0.35]} s={[5.6, 5.6, 0.7]} color="#101820" line={1} />
    <Box p={[0, 0, 0.05]} s={[4.7, 4.7, 0.35]} color="#1c2a3a" line={1} />
    {[-2.4, -1.6, -0.8, 0, 0.8, 1.6, 2.4].map((d) => <group key={d}>
      <Box p={[d, 3.25, -0.3]} s={[0.42, 1.0, 0.3]} color="#e8b93a" line={0} />
      <Box p={[d, -3.25, -0.3]} s={[0.42, 1.0, 0.3]} color="#e8b93a" line={0} />
      <Box p={[3.25, d, -0.3]} s={[1.0, 0.42, 0.3]} color="#e8b93a" line={0} />
      <Box p={[-3.25, d, -0.3]} s={[1.0, 0.42, 0.3]} color="#e8b93a" line={0} />
    </group>)}
    {[-1.7, -0.85, 0.85, 1.7].map((d, i) => <group key={d}>
      <Box p={[d, 0, 0.28]} s={[0.14, 4.3, 0.08]} color={i % 2 ? "#2e8aa8" : "#57e6ff"} line={0} />
      <Box p={[0, d, 0.28]} s={[4.3, 0.14, 0.08]} color={i % 2 ? "#57e6ff" : "#2e8aa8"} line={0} />
      <Ball p={[d, d, 0.38]} r={0.16} color="#ffd36a" />
      <Ball p={[-d, d, 0.38]} r={0.13} color="#8fd0f2" />
    </group>)}
    <Box p={[0, 0, 0.42]} s={[2.1, 2.1, 0.3]} color="#0a1420" line={1} />
    <CanvasPlane p={[0, 0, 0.6]} s={[1.95, 1.95]} px={[512, 512]} draw={(c, W, H) => {
      c.fillStyle = "#0a1420"; c.fillRect(0, 0, W, H); c.strokeStyle = glow; c.lineWidth = 10; c.strokeRect(26, 26, W - 52, H - 52);
      c.fillStyle = "#f5f7fa"; c.textAlign = "center"; c.font = "900 92px Inter, Arial";
      const ls = label.split(" "); ls.forEach((l, i) => c.fillText(l, W / 2, H / 2 + (i - (ls.length - 1) / 2) * 104 + 32));
      c.fillStyle = "#ffd36a"; c.font = "900 44px Inter, Arial"; c.fillText("ADVANCED", W / 2, H - 74);
    }} />
    <Glow p={[0, 0, 0.9]} r={3.4} color={glow} o={0.32} />
  </group>
);
// Cleanroom fab: floor grid, back panels, side pillars, wafer pods fg.
const Fab = () => (<>
  <Box p={[0, 4.5, -12.2]} s={[36, 11, 0.6]} color="#0d1a2c" line={0} />
  {[-13.5, -9, -4.5, 0, 4.5, 9, 13.5].map((x, i) => <Box key={x} p={[x, 5.2, -11.8]} s={[3.6, 7.6, 0.15]} color={i % 2 ? "#16304e" : "#1d4066"} line={0} />)}
  {[-12, -8, -4, 0, 4, 8, 12].map((x, i) => <Box key={x} p={[x, -0.06, -2]} s={[4, 0.12, 22]} color={i % 2 ? "#14283e" : "#1a3450"} line={0} />)}
  {[-8.6, 8.6].map((x) => <group key={x}>
    <Box p={[x, 4.6, -7.5]} s={[1.1, 9.2, 1.1]} color="#24466e" line={1} />
    <Glow p={[x, 9.4, -7.2]} r={1.9} color="#bfe9ff" o={0.7} />
  </group>)}
  {[-5.9, 5.9].map((x) => <group key={x} position={[x, 0, -3.4]}>
    <Cyl p={[0, 0.9, 0]} rt={1.05} h={1.8} color="#d8e4ee" line={1} />
    <Cyl p={[0, 1.95, 0]} rt={0.8} h={0.3} color="#57e6ff" line={0} />
  </group>)}
</>);
// Palm Beach podium: columns, warm wall, generic flags.
const Podium = () => (<>
  <Box p={[0, 4.5, -12.2]} s={[36, 11, 0.6]} color="#2c1e14" line={0} />
  {[-11, -6.5, 6.5, 11].map((x) => <group key={x}>
    <Cyl p={[x, 4.8, -10.6]} rt={0.85} h={9.6} color="#e8dcc4" line={1} />
    <Box p={[x, 9.9, -10.6]} s={[2.2, 0.5, 2.2]} color="#c9a86a" line={1} />
  </group>)}
  {[-12, -8, -4, 0, 4, 8, 12].map((x, i) => <Box key={x} p={[x, -0.06, -2]} s={[4, 0.12, 22]} color={i % 2 ? "#4a3421" : "#5c422a"} line={0} />)}
  {[-4.6, 4.6].map((x, i) => <group key={x} position={[x, 0, -6.4]}>
    <Cyl p={[0, 4.4, 0]} rt={0.09} h={8.8} color="#c9a227" line={0} />
    <Box p={[i ? -1.15 : 1.15, 7.6, 0]} s={[2.3, 1.5, 0.08]} color={i ? "#274a8f" : "#b03a2e"} line={0} />
    <Box p={[i ? -1.15 : 1.15, 7.25, 0.06]} s={[2.3, 0.35, 0.06]} color="#f5f7fa" line={0} />
  </group>)}
  <group position={[0, 0, -2.6]}>
    <Box p={[0, 1.5, 0]} s={[2.6, 3.0, 1.2]} color="#3a2a1c" line={1} />
    <Box p={[0, 3.1, 0]} s={[3.1, 0.28, 1.5]} color="#c9a227" line={1} />
    <Ball p={[0, 2.1, 0.68]} r={0.5} color="#c9a227" />
  </group>
</>);
// Taipei skyline + tiered tower.
const Taipei = () => (<>
  <Box p={[0, 5, -13]} s={[38, 12, 0.6]} color="#0c2038" line={0} />
  {[-13, -9.5, -6.5, 6.5, 9.5, 13].map((x, i) => <group key={x}>
    <Box p={[x, 2.6 + (i % 3), -10.8]} s={[2.8, 5.2 + (i % 3) * 2, 1.6]} color={i % 2 ? "#1d3a5c" : "#274a72"} line={1} />
    {[-1.6, 0, 1.6].map((dy) => <Box key={dy} p={[x, 3.4 + dy + (i % 3), -9.9]} s={[2.0, 0.4, 0.1]} color="#ffd36a" line={0} />)}
  </group>)}
  <group position={[5.7, 0, -9.6]}>
    {[0, 1, 2, 3].map((i) => <Box key={i} p={[0, 1.6 + i * 2.5, 0]} s={[2.5 - i * 0.42, 2.5, 2.5 - i * 0.42]} color={i % 2 ? "#2e6a8f" : "#3a84ad"} line={1} />)}
    <Cyl p={[0, 11.6, 0]} rt={0.09} h={2.6} color="#f5f7fa" line={0} />
    <Glow p={[0, 12.9, 0]} r={1.1} color="#ff8a7a" o={0.8} />
  </group>
  {[-12, -8, -4, 0, 4, 8, 12].map((x, i) => <Box key={x} p={[x, -0.06, -2]} s={[4, 0.12, 22]} color={i % 2 ? "#16304e" : "#1d4066"} line={0} />)}
</>);
// Washington: white colonnade + dome silhouette.
const Washington = () => (<>
  <Box p={[0, 5, -13]} s={[38, 12, 0.6]} color="#14243e" line={0} />
  <group position={[0, 0, -10.8]}>
    <Box p={[0, 2.2, 0]} s={[17, 4.4, 1.6]} color="#e9edf2" line={1} />
    {[-7.5, -5, -2.5, 0, 2.5, 5, 7.5].map((x) => <Cyl key={x} p={[x, 2.2, 1.0]} rt={0.42} h={4.4} color="#f5f7fa" line={1} />)}
    <Box p={[0, 4.75, 0]} s={[18, 0.7, 2.0]} color="#d4dce6" line={1} />
    <Ball p={[0, 6.4, 0]} r={2.5} color="#dfe7ef" s={[1, 0.82, 0.7]} />
    <Cyl p={[0, 8.6, 0]} rt={0.16} h={1.6} color="#c9a227" line={0} />
  </group>
  {[-12, -8, -4, 0, 4, 8, 12].map((x, i) => <Box key={x} p={[x, -0.06, -2]} s={[4, 0.12, 22]} color={i % 2 ? "#1d2c46" : "#26395c"} line={0} />)}
</>);

const S1 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K(0, 3.48)} impacts={[[0.08, 0.12], [2.69, 0.1]]} /><Lights warm="#cfeaff" />
  <Fab /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Chip p={[0, 4.15 + Math.sin(t * 1.6) * 0.18, -3.4]} t={t} s={0.95} />
  <B k={1} frame="#57e6ff" lines={[{ t: "90%", s: 168, c: "#57e6ff" }, { t: "MADE IN TAIWAN", s: 84, c: "#f5f7fa" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(3.48, 5.97, -0.6)} impacts={[[4.08, 0.1], [5.3, 0.12]]} /><Lights warm="#ffe9c4" />
  <Fab />
  <Chip p={[2.9, 4.9 + Math.sin(t * 1.6) * 0.15, -4.2]} t={t} s={0.82} glow="#ff8a5a" />
  <Person p={[-2.5, 0, -1.2]} h={5.7} look={prez} f={f} pose={{ mood: "grin", arms: "point", armK: 0.95, lookX: 0.55 }} />
  {t < 4.85 ? <B k={pop(t, 3.55)} frame="#ffd36a" lines={[{ t: "SO WHY DID", s: 92, c: "#f5f7fa" }, { t: "TRUMP CALL THEM...", s: 88, c: "#ffd36a" }]} /> : null}
  {t >= 4.85 ? <B k={pop(t, 4.85)} frame="#e0483e" lines={[{ t: "\"MADE IN CHINA\"?", s: 104, c: "#ff6a4a" }, { t: "TRUMP, ON TAIWAN'S CHIPS", s: 58, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(5.97, 11.19, 0.5)} impacts={[[7.65, 0.09], [8.66, 0.1], [10.6, 0.13]]} /><Lights warm="#ffe2b8" />
  <Podium />
  <Person p={[0, 2.1, -3.6]} h={5.3} look={prez} f={f} pose={{ mood: "grin", arms: t < 10.03 ? "point" : "up", armK: 0.9, lookX: 0 }} />
  <Person p={[-4.3, 0, -2.2]} h={5.0} look={aide} f={f} pose={{ mood: t < 10.03 ? "grin" : "shock", arms: "down", lookX: 0.5 }} />
  <Person p={[4.3, 0, -2.2]} h={5.0} look={official} f={f} pose={{ mood: t < 10.03 ? "grin" : "gulp", arms: "down", lookX: -0.5 }} />
  {t < 8.07 ? <B k={pop(t, 6.04)} frame="#ffd36a" lines={[{ t: "MAR-A-LAGO", s: 104, c: "#ffd36a" }, { t: "DECEMBER 18", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 8.07 && t < 10.03 ? <B k={pop(t, 8.07)} frame="#57e6ff" lines={[{ t: "\"MADE IN TAIWAN,", s: 84, c: "#f5f7fa" }, { t: "TO BE EXACT.\"", s: 88, c: "#57e6ff" }]} /> : null}
  {t >= 10.03 ? <B k={pop(t, 10.03)} frame="#e0483e" lines={[{ t: "\"THEY'RE MADE", s: 88, c: "#f5f7fa" }, { t: "IN CHINA.\"", s: 116, c: "#ff6a4a" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(11.19, 16.52, -0.5)} impacts={[[11.59, 0.11], [13.28, 0.1], [14.62, 0.12], [15.87, 0.1]]} /><Lights warm="#d8f2ff" />
  <Taipei /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Chip p={[-2.6, 4.7 + Math.sin(t * 1.5) * 0.15, -4.4]} t={t} s={0.72} label="TAIWAN CHIP" />
  <Person p={[2.2, 0, -1.2]} h={5.7} look={official} f={f} pose={{ mood: "angry", arms: "point", armK: 0.95, lookX: -0.4 }} />
  {t < 12.88 ? <B k={pop(t, 11.26)} frame="#ffd36a" lines={[{ t: "TAIPEI FIRED BACK", s: 88, c: "#ffd36a" }, { t: "WITHIN A DAY", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 12.88 && t < 15.33 ? <B k={pop(t, 12.88)} frame="#57e6ff" lines={[{ t: "\"MADE IN TAIWAN MEANS", s: 68, c: "#f5f7fa" }, { t: "MADE IN TAIWAN\"", s: 92, c: "#57e6ff" }]} /> : null}
  {t >= 15.33 ? <B k={pop(t, 15.33)} frame="#e0483e" lines={[{ t: "TAIPEI:", s: 84, c: "#f5f7fa" }, { t: "\"FALSE CLAIM\"", s: 112, c: "#ff6a4a" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(16.52, 22.46, 0.4)} impacts={[[16.98, 0.09], [19.3, 0.11], [21.46, 0.1]]} /><Lights warm="#e8eef7" />
  <Washington />
  <Person p={[-2.4, 0, -1.4]} h={5.5} look={aide} f={f} pose={{ mood: "grin", arms: "shrug", lookX: 0.35 }} />
  <Person p={[2.5, 0, -1.6]} h={5.5} look={official} f={f} pose={{ mood: "gulp", arms: "shrug", lookX: -0.35 }} />
  <Chip p={[0, 3.4 + Math.sin(t * 1.7) * 0.14, -4.6]} t={t} s={0.62} />
  {t < 19.78 ? <B k={pop(t, 16.59)} frame="#8fd0f2" lines={[{ t: "WASHINGTON: POLICY", s: 82, c: "#f5f7fa" }, { t: "HAS NOT CHANGED", s: 96, c: "#8fd0f2" }]} /> : null}
  {t >= 19.78 ? <B k={pop(t, 19.78)} frame="#ffd36a" lines={[{ t: "WHITE HOUSE:", s: 88, c: "#f5f7fa" }, { t: "STILL NO EXPLANATION", s: 78, c: "#ffd36a" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(22.46, 26.0)} impacts={[[22.85, 0.1], [23.86, 0.11]]} /><Lights warm="#ffe9c4" />
  <Fab /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Chip p={[0, 4.2 + Math.sin(t * 1.6) * 0.16, -3.6]} t={t} s={0.85} />
  <Person p={[-3.6, 0, -1.4]} h={5.2} look={prez} f={f} pose={{ mood: "gulp", arms: "shrug", lookX: 0.4 }} />
  <Person p={[3.6, 0, -1.4]} h={5.2} look={official} f={f} pose={{ mood: "angry", arms: "point", armK: 0.9, lookX: -0.4 }} />
  {t < 25.15 ? <B k={pop(t, 22.53)} frame="#ffd36a" lines={[{ t: "SLIP OF THE TONGUE?", s: 80, c: "#ffd36a" }, { t: "OR A SIGNAL TO BEIJING?", s: 72, c: "#ff6a4a" }]} /> : null}
  {t >= 25.2 ? <group position={[0, 8.1, -4.4]} scale={[Math.min(pop(t, 25.2), 1), Math.min(pop(t, 25.2), 1), 1]}><Sign p={[0, 0, 0]} s={[8.8, 1.8]} text="THE DAILY TOON NEWS" bg="#0c1424" fg="#ffd36a" size={170} frame="#e0483e" /></group> : null}
</>);

const CUTS = [0, 3.48, 5.97, 11.19, 16.52, 22.46, 26.0];
export const FbV163: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1828">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c1a2c" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#241a10" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1c30">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#101e34" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1828" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(120,200,255,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
