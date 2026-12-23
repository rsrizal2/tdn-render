// FB REEL #168 - "Iran Says It Hit a U.S. Patriot in Kuwait - 4th Attack, No Confirmation" FB 18:00 23 Dec 2026 HQ-30.
// IRGC claimed surface-to-surface missiles struck Patriot site at Ali Al Salem, retaliation for alleged
// US airspace violation/failed Jask attack (Tehran framing); Kuwait: defences confronted missiles/drones,
// explosions = interceptions; 4th attack since mid-Nov; CENTCOM no response early Tue; hit/damage NOT confirmed.
// Madhyamam/Reuters + Sudan Times 22 Dec. 984 frames 32.8s. Sober war-news, claim framing only, no gore/comedy.
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Ball, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Glow } from "../style/props";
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
const B = ({ k, frame, lines, y = 10.55 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0c1424" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const officer: Look = { skin: "#c98a5a", body: "#3a3f2e", outfit: "shirt", shirt: "#4a5038", hair: "short", hairColor: "#1c140e", shoe: "#141410" };
const spokesman: Look = { skin: "#e0aa7a", body: "#23262e", outfit: "shirt", shirt: "#2e3442", hair: "short", hairColor: "#2a1c12", shoe: "#0c0c12" };

// Desert airbase: dunes, hangars, control tower, runway strip, fence lights.
const Base = ({ night = false }: { night?: boolean }) => (<>
  <Box p={[0, -0.06, -2]} s={[36, 0.12, 24]} color={night ? "#4a3d2c" : "#c2a06e"} line={0} />
  {[-12, -8, -4, 0, 4, 8, 12].map((x, i) => <Box key={x} p={[x, 0.01, -1]} s={[3.7, 0.04, 17]} color={i % 2 ? (night ? "#54452f" : "#cdb07c") : (night ? "#403423" : "#b3905c")} line={0} />)}
  <Box p={[0, 0.04, -0.6]} s={[30, 0.05, 2.2]} color="#3c4048" line={0} />
  {[-12, -8, -4, 0, 4, 8, 12].map((x) => <Box key={x} p={[x, 0.08, -0.6]} s={[1.8, 0.04, 0.22]} color="#f0e6c8" line={0} />)}
  <Ball p={[-11, 0.4, -11]} r={4.6} color={night ? "#5a4a33" : "#d9ba84"} />
  <Ball p={[11.5, 0.2, -11.4]} r={5.2} color={night ? "#52422d" : "#cfae74"} />
  {[-7.5, 6.8].map((x) => (<group key={x}>
    <Box p={[x, 1.7, -10.4]} s={[5.6, 3.4, 0.6]} color={night ? "#5c5648" : "#8f8a7a"} line={1} />
    <Cyl p={[x, 3.55, -10.4]} rt={2.8} h={0.5} color={night ? "#6a6352" : "#a39c88"} line={1} />
    <Box p={[x, 1.45, -10.05]} s={[3.4, 2.5, 0.12]} color="#2c3138" line={1} />
  </group>))}
  <Cyl p={[0.2, 3.4, -11]} rt={0.55} h={6.8} color={night ? "#6a6352" : "#a39c88"} line={1} />
  <Box p={[0.2, 7.25, -11]} s={[2.3, 1.15, 1.6]} color="#20303e" line={1} />
  <Glow p={[0.2, 8.15, -10.6]} r={1.0} color="#ff5a4a" o={0.75} />
  {[-6, -3, 3, 6].map((x) => <Glow key={x} p={[x, 0.45, -5.4]} r={0.85} color="#ffd36a" o={night ? 0.8 : 0.35} />)}
</>);

// Hero Patriot launcher: truck, angled 4-tube canister pack, radar dish, markings. Generic stand-in.
const Patriot = ({ x = 0, z = -4.2, s = 1, t = 0 }: { x?: number; z?: number; s?: number; t?: number }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Box p={[0, 1.05, 0]} s={[7.4, 0.75, 2.5]} color="#4d5638" line={1} />
    <Box p={[-2.9, 1.95, 0]} s={[1.9, 1.5, 2.35]} color="#5c6644" line={1} />
    <Box p={[-3.35, 2.2, 1.19]} s={[1.15, 0.8, 0.08]} color="#1e2e3c" line={0} />
    {[-2.5, -0.4, 1.9, 3.1].map((dx) => (<group key={dx}>
      <Cyl p={[dx, 0.52, 1.28]} rt={0.52} h={0.34} color="#181a16" line={1} rot={[Math.PI / 2, 0, 0]} />
      <Cyl p={[dx, 0.52, 1.47]} rt={0.22} h={0.06} color="#8a8f7a" line={0} rot={[Math.PI / 2, 0, 0]} />
    </group>))}
    <group position={[1.45, 1.45, 0]} rotation={[0, -0.42, 0.62]}>
      {[[-0.78, 0.78], [0.78, 0.78], [-0.78, -0.78], [0.78, -0.78]].map(([dy, dz], i) => (
        <group key={i}>
          <Box p={[2.35, dy, dz]} s={[4.9, 1.42, 1.42]} color={i % 2 ? "#66704c" : "#59633f"} line={1} />
          <Box p={[4.83, dy, dz]} s={[0.1, 1.2, 1.2]} color="#2e3324" line={1} />
          <Box p={[3.4, dy + 0.45, dz + 0.73]} s={[1.5, 0.34, 0.05]} color="#e8e2cc" line={0} />
        </group>
      ))}
      <Box p={[0.1, 0, 0]} s={[0.55, 3.3, 3.3]} color="#454e33" line={1} />
    </group>
    <Cyl p={[0.4, 1.7, -1.7]} rt={0.14} h={1.6} color="#3c4430" line={1} />
    <group position={[0.4, 2.95, -1.9]} rotation={[0.5 + Math.sin(t * 0.7) * 0.08, 0.3, 0]}>
      <Cyl p={[0, 0, 0]} rt={1.05} h={0.22} color="#77805c" line={1} rot={[Math.PI / 2, 0, 0]} />
      <Ball p={[0, 0, 0.3]} r={0.2} color="#2e3324" />
    </group>
    <Sign p={[-0.9, 1.08, 1.32]} s={[3.1, 0.72]} text="PATRIOT" bg="#333b28" fg="#f5f0dc" size={150} frame="#e8e2cc" />
    <Glow p={[3.9, 4.9, 0.8]} r={1.5} color="#ffe9a8" o={0.28} />
  </group>
);

// Missile in flight with trail (claim/interception arcs).
const Missile = ({ t, a, from, to, color = "#e8e2cc" }: { t: number; a: number; from: V3; to: V3; color?: string }) => {
  const k = clamp((t - a) / 1.5); if (k <= 0 || k >= 1) return null;
  const x = lerp(from[0], to[0], k), y = lerp(from[1], to[1], k) + Math.sin(k * Math.PI) * 3.2, z = lerp(from[2], to[2], k);
  const ang = Math.atan2(to[1] - from[1] + Math.cos(k * Math.PI) * 3.2 * Math.PI * 0.4, to[0] - from[0]);
  return (<group position={[x, y, z]} rotation={[0, 0, ang]}>
    <Cyl p={[0, 0, 0]} rt={0.2} h={1.9} color={color} line={1} rot={[0, 0, Math.PI / 2]} />
    <Ball p={[1.05, 0, 0]} r={0.21} color="#a83232" />
    <Glow p={[-1.25, 0, 0]} r={1.15} color="#ffb13c" o={0.85} />
    {[-1.7, -2.3, -2.9].map((dx, i) => <Ball key={dx} p={[dx, -0.12 * i, 0]} r={0.3 - i * 0.06} color="#cfd6de" />)}
  </group>);
};
const Burst = ({ t, a, p }: { t: number; a: number; p: V3 }) => {
  const k = clamp((t - a) / 0.9); if (k <= 0) return null;
  return (<group position={p}>
    <Ball p={[0, 0, 0]} r={0.35 + k * 1.15} color="#ffb13c" />
    <Glow p={[0, 0, 0.4]} r={1.2 + k * 2.6} color="#ffd36a" o={0.9 - k * 0.55} />
    {[0, 1, 2, 3, 4, 5].map((i) => <Ball key={i} p={[Math.cos(i * 1.05) * k * 1.9, Math.sin(i * 1.05) * k * 1.9, 0]} r={0.16} color="#ff8a4a" />)}
  </group>);
};

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 5.53)} impacts={[[0.05, 0.13], [2.7, 0.11], [4.4, 0.1]]} /><Lights warm="#ffe0b8" />
  <Base /><Patriot x={0.7} s={0.84} t={t} />
  <Person p={[-2.55, 0, -0.9]} h={5.5} look={officer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, lookX: 0.45 }} />
  {t < 2.7 ? <B k={1} frame="#e0483e" lines={[{ t: "4TH ATTACK", s: 148, c: "#ffd36a" }, { t: "IRAN vs U.S. PATRIOT", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 2.7 ? <B k={pop(t, 2.7)} frame="#ffd36a" lines={[{ t: "IRAN SAYS IT", s: 104, c: "#f5f7fa" }, { t: "TARGETED THE PATRIOT", s: 80, c: "#ff6a4a" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(5.53, 10.55)} impacts={[[6.67, 0.1], [7.42, 0.12], [9.11, 0.1]]} /><Lights warm="#e8eef7" />
  <Base night /><Patriot x={1.2} z={-4.6} s={0.92} t={t} />
  <Missile t={t} a={6.9} from={[-9.5, 7.0, -7]} to={[2.6, 3.8, -4.8]} />
  <Missile t={t} a={7.7} from={[-10.5, 8.2, -8]} to={[3.4, 4.4, -5.2]} color="#d8dee8" />
  <Person p={[-2.6, 0, -1.0]} h={5.5} look={spokesman} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, lookX: 0.45 }} />
  {t < 8.8 ? <B k={pop(t, 5.6)} frame="#e0483e" lines={[{ t: "IRGC CLAIM:", s: 104, c: "#ff6a4a" }, { t: "MISSILES STRUCK THE SITE", s: 72, c: "#f5f7fa" }]} /> : null}
  {t >= 8.8 ? <B k={pop(t, 8.8)} frame="#8fd0f2" lines={[{ t: "ALI AL SALEM AIR BASE", s: 78, c: "#f5f7fa" }, { t: "KUWAIT", s: 104, c: "#8fd0f2" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(10.55, 16.11)} impacts={[[10.55, 0.11], [12.67, 0.1], [14.87, 0.11]]} /><Lights warm="#ffe0b8" />
  <Base />
  <Box p={[0, 3.6, -9.6]} s={[13.5, 6.4, 0.35]} color="#16303e" line={1} />
  <Box p={[-3.4, 4.3, -9.35]} s={[5.6, 4.6, 0.1]} color="#c9a86a" line={0} />
  <Box p={[3.6, 3.1, -9.35]} s={[6.2, 2.4, 0.1]} color="#2a6a8a" line={0} />
  <Sign p={[-3.4, 6.15, -9.25]} s={[4.4, 0.95]} text="IRAN" bg="#16303e" fg="#ffd36a" size={150} frame="#c9a227" />
  <Sign p={[3.6, 2.15, -9.25]} s={[4.6, 0.95]} text="JASK COAST" bg="#16303e" fg="#8fd0f2" size={120} frame="#2a6a8a" />
  <group position={[lerp(-7.5, 5.5, clamp((t - 12.4) / 2.6)), 7.6 + Math.sin(t * 1.6) * 0.18, -7.6]}>
    <Box p={[0, 0, 0]} s={[3.0, 0.42, 0.7]} color="#3c4654" line={1} />
    <Box p={[-0.2, 0.12, 0]} s={[1.1, 0.12, 2.3]} color="#2e3642" line={1} />
    <Ball p={[1.55, 0, 0]} r={0.26} color="#59636f" />
    <Glow p={[-1.8, 0, 0]} r={0.9} color="#ffb13c" o={0.7} />
  </group>
  <Person p={[-2.6, 0, -0.9]} h={5.5} look={spokesman} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, lookX: 0.4 }} />
  {t < 13.59 ? <B k={pop(t, 10.62)} frame="#ffd36a" lines={[{ t: "TEHRAN: RETALIATION", s: 84, c: "#ffd36a" }, { t: "FOR AIRSPACE VIOLATION", s: 72, c: "#f5f7fa" }]} /> : null}
  {t >= 13.59 ? <B k={pop(t, 13.59)} frame="#e0483e" lines={[{ t: "AND A FAILED ATTACK", s: 84, c: "#f5f7fa" }, { t: "NEAR JASK, IT SAYS", s: 88, c: "#ff6a4a" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(16.11, 22.42)} impacts={[[16.11, 0.12], [18.4, 0.11], [20.7, 0.12]]} /><Lights warm="#e8eef7" />
  <Base night /><Patriot x={-1.6} z={-4.8} s={0.9} t={t} />
  <Missile t={t} a={17.6} from={[-10, 7.6, -8]} to={[-1.5, 6.2, -6.5]} />
  <Missile t={t} a={18.3} from={[2.5, 3.0, -5.5]} to={[-1.2, 6.0, -6.4]} color="#ffe9a8" />
  <Burst t={t} a={19.55} p={[-1.35, 6.1, -6.4]} />
  <Missile t={t} a={19.9} from={[10, 8.4, -8]} to={[3.6, 6.8, -6.8]} color="#d8dee8" />
  <Missile t={t} a={20.5} from={[1.8, 2.8, -5.2]} to={[3.7, 6.6, -6.7]} color="#ffe9a8" />
  <Burst t={t} a={21.75} p={[3.65, 6.7, -6.7]} />
  <Cyl p={[4.6, 1.9, -3.4]} rt={0.16} h={3.8} color="#5c5648" line={1} />
  <Ball p={[4.6, 4.15, -3.4]} r={0.55} color="#c9a227" />
  <Glow p={[4.6, 4.15, -3.0]} r={1.5 + Math.abs(Math.sin(t * 5)) * 1.2} color="#ffd36a" o={0.75} />
  <Person p={[3.1, 0, -0.9]} h={5.5} look={officer} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, lookX: -0.4 }} />
  {t < 19.51 ? <B k={pop(t, 16.18)} frame="#8fd0f2" lines={[{ t: "KUWAIT: DEFENSES", s: 92, c: "#f5f7fa" }, { t: "CONFRONTED MISSILES + DRONES", s: 62, c: "#8fd0f2" }]} /> : null}
  {t >= 19.51 ? <B k={pop(t, 19.51)} frame="#ffd36a" lines={[{ t: "SIRENS SOUNDED", s: 96, c: "#ffd36a" }, { t: "EXPLOSIONS = INTERCEPTIONS", s: 64, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(22.42, 28.86)} impacts={[[22.42, 0.12], [24.78, 0.1], [26.66, 0.11]]} /><Lights warm="#ffe0b8" />
  <Base /><Patriot x={0.5} s={0.84} t={t} />
  <group position={[3.1, 6.4, -5.6]} rotation={[0, 0, 0.1]}>
    <Sign p={[0, 0, 0]} s={[3.4, 3.4]} text="?" bg="#0c1424" fg="#ffd36a" size={520} frame="#e0483e" />
  </group>
  <Person p={[-2.6, 0, -0.9]} h={5.5} look={spokesman} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4 }} />
  {t < 25.83 ? <B k={pop(t, 22.49)} frame="#e0483e" lines={[{ t: "BUT HERE IS THE GAP", s: 88, c: "#ff6a4a" }, { t: "NO CONFIRMATION", s: 116, c: "#ffd36a" }]} /> : null}
  {t >= 25.83 ? <B k={pop(t, 25.83)} frame="#ffd36a" lines={[{ t: "PATRIOT HIT? DAMAGE?", s: 84, c: "#f5f7fa" }, { t: "NEITHER SIDE CONFIRMS", s: 78, c: "#ffd36a" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(28.86, 32.8)} impacts={[[28.86, 0.12], [30.51, 0.1]]} /><Lights warm="#e8eef7" />
  <Base night /><Patriot x={0} z={-5.4} s={0.85} t={t} />
  <Person p={[-2.7, 0, -0.9]} h={5.5} look={spokesman} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.35 }} />
  <Person p={[2.7, 0, -0.9]} h={5.5} look={officer} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.35 }} />
  {t < 31.35 ? <B k={pop(t, 28.93)} frame="#e0483e" lines={[{ t: "BROKE THROUGH?", s: 104, c: "#ffd36a" }, { t: "OR A HIT THAT NEVER LANDED?", s: 62, c: "#f5f7fa" }]} /> : null}
  {t >= 31.35 ? <group position={[0, 6.3, -5.2]}><Sign p={[0, 0, 0]} s={[8.8, 1.8]} text="THE DAILY TOON NEWS" bg="#0c1424" fg="#ffd36a" size={170} frame="#e0483e" /></group> : null}
</>);

const CUTS = [0, 5.53, 10.55, 16.11, 22.42, 28.86, 32.8];
export const FbV168: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#241a10">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#10141e" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#241a10" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#10141e" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#241a10">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#101828" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,140,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
