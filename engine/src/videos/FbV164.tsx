// FB REEL #164 - 15 Hours: Eisenkot Meets Trump (FB 18:00, premake 22 Dec 2026) HQ-30.
// Preview only: first face-to-face meeting Mar-a-Lago 22 Dec, ~15h on ground, agenda Iran/Gaza/Lebanon/Syria/Saudi. 901 frames 30.03s.
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Ball, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, Clock, seg, lerp, clamp, V3 } from "../style/kit";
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
const B = ({ k, frame, lines, y = 10.9 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={13.9} bg="#0c1424" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const K = (a: number, b: number, x0 = -1.2, x1 = 1.0): Key[] => [{ t: a, pos: [x0, 4.6, 11.8], look: [0, 4.6, -6], fov: 60 }, { t: b, pos: [x1, 4.1, 10.0], look: [0, 4.5, -6], fov: 57 }];

// Generic toon stand-ins, no real likenesses.
const eisenkot: Look = { skin: "#e8b98d", body: "#1c2a44", outfit: "suit", shirt: "#ffffff", tie: "#2456a8", hair: "grey", hairColor: "#b8bcc4", shoe: "#101018" };
const trump: Look = { skin: "#f0c8a0", body: "#141c2e", outfit: "suit", shirt: "#ffffff", tie: "#c8102e", hair: "swept", hairColor: "#e8d88a", shoe: "#101018" };

// Hero government jet: detailed fuselage, stripe, windows, wing, engines, tail, gear.
const Jet = ({ p, rotY = 0, lift = 0 }: { p: V3; rotY?: number; lift?: number }) => (
  <group position={[p[0], p[1] + lift, p[2]]} rotation={[0, rotY, lift * 0.03]}>
    <Cyl p={[0, 2.6, 0]} rt={1.05} h={11.5} color="#eef2f8" rot={[0, 0, Math.PI / 2]} />
    <Ball p={[5.9, 2.6, 0]} r={1.05} color="#eef2f8" s={[1.5, 1, 1]} />
    <Ball p={[-5.9, 2.75, 0]} r={0.95} color="#dfe7f2" s={[1.3, 0.92, 0.92]} />
    <Box p={[0, 2.25, 1.02]} s={[11.2, 0.34, 0.06]} color="#2456a8" line={0} />
    <Box p={[0, 3.05, 1.03]} s={[10.6, 0.1, 0.05]} color="#c9a227" line={0} />
    {[-4.6, -3.7, -2.8, -1.9, -1.0, -0.1, 0.8, 1.7, 2.6, 3.5, 4.4].map((x) => <Box key={x} p={[x, 2.85, 1.04]} s={[0.42, 0.34, 0.05]} color="#16283e" line={0} />)}
    <Box p={[5.15, 3.05, 0.72]} s={[0.9, 0.4, 0.06]} color="#16283e" line={0} rot={[0, 0.5, 0]} />
    <Box p={[-0.4, 1.85, 1.9]} s={[3.4, 0.16, 3.6]} color="#c8d4e6" rot={[0.1, 0.35, 0]} />
    <Box p={[-0.4, 1.95, -1.9]} s={[3.4, 0.16, 3.6]} color="#aebfd8" rot={[-0.1, -0.35, 0]} />
    <Cyl p={[0.6, 1.35, 2.6]} rt={0.52} h={1.7} color="#2a3a52" rot={[0, 0, Math.PI / 2]} />
    <Cyl p={[1.5, 1.35, 2.6]} rt={0.4} h={0.12} color="#0c1424" rot={[0, 0, Math.PI / 2]} />
    <Box p={[-5.6, 4.3, 0]} s={[1.9, 2.2, 0.16]} color="#2456a8" rot={[0, 0, 0.28]} />
    <Box p={[-5.75, 4.35, 0.1]} s={[1.1, 0.5, 0.05]} color="#f5f7fa" line={0} rot={[0, 0, 0.28]} />
    <Box p={[-5.5, 3.2, 0]} s={[1.6, 0.14, 3.0]} color="#c8d4e6" />
    {[3.8, -0.6].map((x) => <group key={x}>
      <Cyl p={[x, 0.75, 0.7]} rt={0.09} h={1.5} color="#5a6a82" />
      <Cyl p={[x, 0.32, 0.7]} rt={0.34} h={0.24} color="#14181f" rot={[Math.PI / 2, 0, 0]} />
    </group>)}
    <Glow p={[6.9, 2.6, 0.9]} r={0.9} color="#ffe9a8" o={0.7} />
  </group>
);

// Florida resort backdrop: villa, columns, roof, palms, flags, lawn/runway.
const Resort = ({ runway = false }: { runway?: boolean }) => (<>
  <Box p={[0, 3.2, -11.6]} s={[30, 6.4, 0.6]} color="#3a2a4a" line={1} />
  <Box p={[0, 4.6, -10.9]} s={[17, 5.4, 0.7]} color="#e8dcc4" line={1} />
  <Box p={[0, 7.7, -10.8]} s={[18.4, 0.9, 1.1]} color="#a8482e" line={1} />
  <Box p={[0, 8.5, -10.8]} s={[7, 1.1, 0.9]} color="#c05a38" line={1} />
  {[-7, -4.2, -1.4, 1.4, 4.2, 7].map((x) => <Cyl key={x} p={[x, 4.4, -10.3]} rt={0.32} h={5.2} color="#f5eedd" line={1} />)}
  {[-5.6, -2.8, 0, 2.8, 5.6].map((x) => <Box key={x} p={[x, 4.9, -10.45]} s={[1.5, 2.6, 0.08]} color="#ffd98a" line={0} />)}
  {[-10.5, 10.5, -13, 13].map((x, i) => <group key={x}>
    <Cyl p={[x, 2.8, -9.2]} rt={0.16} h={5.6} color="#7a5a34" rot={[0, 0, x > 0 ? -0.12 : 0.12]} />
    {[0, 1, 2, 3, 4].map((j) => <Box key={j} p={[x + Math.cos(j * 1.26) * 1.3, 5.9 + (j % 2) * 0.3, -9.2]} s={[2.6, 0.16, 0.5]} color={j % 2 ? "#2e8a46" : "#37a354"} rot={[0, j * 1.26, (j % 2 ? -0.35 : 0.3)]} line={0} />)}
    <Glow p={[x, 6.4, -8.8]} r={1.1} color="#ffe9a8" o={0.35} />
    {void i}
  </group>)}
  {[-8.6, 8.6].map((x, i) => <group key={x}>
    <Cyl p={[x, 3.4, -8.4]} rt={0.07} h={6.8} color="#c8d4e2" line={1} />
    <Box p={[x + 0.85, 6.2, -8.4]} s={[1.7, 0.95, 0.06]} color={i ? "#c8102e" : "#2456a8"} line={1} />
    <Box p={[x + 0.85, 6.2, -8.35]} s={[1.7, 0.3, 0.04]} color="#f5f7fa" line={0} />
  </group>)}
  <Box p={[0, -0.08, -2]} s={[34, 0.16, 22]} color={runway ? "#2c3242" : "#2e6a3e"} line={0} />
  {runway ? [-10, -6, -2, 2, 6, 10].map((x) => <Box key={x} p={[x, 0.02, -1.6]} s={[2.2, 0.04, 0.3]} color="#ffd36a" line={0} />) : null}
  {[-9, -3, 3, 9].map((x) => <Glow key={x} p={[x, 0.35, 2.2]} r={0.55} color="#ffd98a" o={0.55} />)}
</>);

// Long meeting table hero: wood top, papers, mics, name plates, chairs, agenda cards.
const Table = ({ t }: { t: number }) => {
  const cards: [number, string, string][] = [[12.3, "IRAN", "NUCLEAR FIRST"], [15.35, "GAZA", "20-POINT PLAN"], [16.8, "LEBANON · SYRIA", "SAUDI DEAL?"]];
  return (<>
    <Box p={[0, 1.55, -2.4]} s={[11.5, 0.35, 2.6]} color="#6a4226" />
    <Box p={[0, 1.76, -2.4]} s={[11.1, 0.08, 2.3]} color="#8a5a32" line={0} />
    {[-5.2, 5.2].map((x) => <Box key={x} p={[x, 0.7, -2.4]} s={[0.5, 1.4, 2.2]} color="#4a2e18" />)}
    {[-4.4, -2.2, 0, 2.2, 4.4].map((x, i) => <group key={x}>
      <Box p={[x, 1.84, -1.85]} s={[1.15, 0.04, 0.8]} color="#f5f7fa" line={0} rot={[0, (i % 2 ? 0.18 : -0.14), 0]} />
      <Cyl p={[x + 0.55, 2.15, -2.7]} rt={0.045} h={0.75} color="#14181f" rot={[0, 0, -0.4]} />
      <Ball p={[x + 0.7, 2.5, -2.7]} r={0.11} color="#2a3a52" />
      <Box p={[x, 1.05, -4.15]} s={[1.3, 2.1, 0.22]} color="#3a2a4a" />
    </group>)}
    <Sign p={[-3.4, 2.05, -1.35]} s={[2.6, 0.55]} text="EISENKOT" bg="#0c2a5e" fg="#f5f7fa" size={120} frame="#c9a227" />
    <Sign p={[3.4, 2.05, -1.35]} s={[2.6, 0.55]} text="TRUMP" bg="#5e0c14" fg="#f5f7fa" size={120} frame="#c9a227" />
    {cards.map(([at, a, b], i) => t >= at ? (
      <group key={a} position={[-3.6 + i * 3.6, 4.15 + Math.sin(t * 2.2 + i) * 0.12, -3.6]} scale={[pop(t, at), pop(t, at), 1]}>
        <Board p={[0, 0, 0]} w={3.5} bg={i === 0 ? "#3a0c14" : "#0c1c3a"} frame="#ffd36a" lines={[{ t: a, s: 96, c: "#ffd36a" }, { t: b, s: 72, c: "#f5f7fa" }]} />
      </group>
    ) : null)}
  </>);
};

const S1 = ({ t, f }: Ctx) => {
  const walk = seg(t, 0, 10.4);
  return (<>
    <Cam t={t} keys={K(0, 10.52, -1.6, 1.4)} impacts={[[0.1, 0.11], [3.91, 0.1], [6.37, 0.1]]} /><Lights warm="#ffe9c4" />
    <Resort runway />
    <Jet p={[-0.6, 0, -5.2]} rotY={0.06} />
    <Clock p={[5.6, 6.6, -7.5]} r={1.15} t={t} speed={3} />
    <Person p={[lerp(-3.6, 0.4, walk), 0, -0.7]} h={5.2} look={eisenkot} f={f} pose={{ mood: "deadpan", arms: "down", walk: t * 5.2, speed: 0.75, lookX: 0.35 }} />
    <Person p={[3.1, 0, -1.1]} h={5.4} look={trump} f={f} pose={{ mood: "grin", arms: "point", armK: 0.85, lookX: -0.4 }} />
    {t < 3.91 ? <B k={1} frame="#ffd36a" lines={[{ t: "15 HOURS", s: 150, c: "#ffd36a" }, { t: "EISENKOT × TRUMP", s: 92, c: "#f5f7fa" }]} /> : null}
    {t >= 3.91 && t < 6.37 ? <B k={pop(t, 3.91)} frame="#8fd0f2" lines={[{ t: "EISENKOT", s: 128, c: "#f5f7fa" }, { t: "12 DAYS IN OFFICE", s: 84, c: "#8fd0f2" }]} /> : null}
    {t >= 6.37 ? <B k={pop(t, 6.37)} frame="#c8102e" lines={[{ t: "MAR-A-LAGO", s: 118, c: "#ffd36a" }, { t: "FIRST MEETING · THEN HOME", s: 72, c: "#f5f7fa" }]} /> : null}
  </>);
};
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(10.52, 19.54, 1.4, -1.2)} impacts={[[12.3, 0.11], [15.35, 0.1], [16.8, 0.1]]} /><Lights warm="#fff2d8" />
  <Resort />
  <Table t={t} />
  <Person p={[-3.4, 0, -4.9]} h={5.6} look={eisenkot} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, lookX: 0.45 }} />
  <Person p={[3.4, 0, -4.9]} h={5.8} look={trump} f={f} pose={{ mood: t < 15.35 ? "grin" : "deadpan", arms: "shrug", lookX: -0.45 }} />
  {t < 12.3 ? <B k={pop(t, 10.6)} frame="#ffd36a" lines={[{ t: "THE AGENDA", s: 118, c: "#ffd36a" }, { t: "IS ENORMOUS", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 12.3 && t < 15.35 ? <B k={pop(t, 12.3)} frame="#e0483e" lines={[{ t: "IRAN NUCLEAR", s: 108, c: "#ff6a4a" }, { t: "PROGRAM FIRST", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 15.35 ? <B k={pop(t, 15.35)} frame="#8fd0f2" lines={[{ t: "GAZA 20-POINT PLAN", s: 84, c: "#f5f7fa" }, { t: "STALLED · LEBANON · SYRIA", s: 68, c: "#8fd0f2" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(19.54, 23.68, -1.0, 1.0)} impacts={[[20.49, 0.1], [22.99, 0.1]]} /><Lights warm="#ffe9c4" />
  <Resort />
  {[-2.9, 2.9].map((x, i) => <group key={x}>
    <Box p={[x, 1.15, -1.6]} s={[1.7, 2.3, 1.1]} color={i ? "#5e0c14" : "#0c2a5e"} />
    <Box p={[x, 2.38, -1.6]} s={[1.95, 0.18, 1.3]} color="#c9a227" />
    <Cyl p={[x + 0.4, 2.85, -1.9]} rt={0.045} h={0.85} color="#14181f" rot={[0, 0, -0.35]} />
    <Ball p={[x + 0.55, 3.25, -1.9]} r={0.12} color="#2a3a52" />
  </group>)}
  <Person p={[-2.9, 0, -2.9]} h={5.7} look={eisenkot} f={f} pose={{ mood: "deadpan", arms: "chest", lookX: 0.4 }} />
  <Person p={[2.9, 0, -2.9]} h={5.9} look={trump} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: -0.4 }} />
  <Clock p={[0, 7.6, -8.2]} r={1.0} t={t} speed={4} />
  {t < 22.06 ? <B k={pop(t, 19.62)} frame="#8fd0f2" lines={[{ t: "\"VERY SHORT", s: 104, c: "#f5f7fa" }, { t: "AND FOCUSED\"", s: 104, c: "#8fd0f2" }]} /> : null}
  {t >= 22.06 ? <B k={pop(t, 22.06)} frame="#ffd36a" lines={[{ t: "TRUMP CALLS HIM", s: 84, c: "#f5f7fa" }, { t: "\"THE GENERAL\"", s: 112, c: "#ffd36a" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => {
  const lift = seg(t, 25.4, 30.0) * 3.4;
  const meet = seg(t, 23.8, 25.6);
  return (<>
    <Cam t={t} keys={K(23.68, 30.03, 1.2, -0.6)} impacts={[[24.53, 0.11], [28.81, 0.1]]} /><Lights warm="#ffe9c4" />
    <Resort runway /><Stars p={[0, 13, -12]} s={[26, 7]} t={t} />
    <Jet p={[-0.8, 0, -6.4]} rotY={0.05} lift={lift} />
    <Person p={[lerp(-3.4, -1.15, meet), 0, -0.8]} h={5.3} look={eisenkot} f={f} pose={{ mood: "smile", arms: "point", armK: 0.95, lookX: 0.5 }} />
    <Person p={[lerp(3.4, 1.15, meet), 0, -0.8]} h={5.5} look={trump} f={f} pose={{ mood: "grin", arms: "point", armK: 0.95, lookX: -0.5, flip: true }} />
    <Glow p={[0, 3.1, -0.4]} r={1.15} color="#ffe9a8" o={0.5} />
    {t < 27.65 ? <B k={pop(t, 23.76)} frame="#ffd36a" lines={[{ t: "15 HOURS TO RESET", s: 88, c: "#ffd36a" }, { t: "YEARS OF STRAIN?", s: 96, c: "#f5f7fa" }]} /> : null}
    {t >= 27.65 ? <B k={pop(t, 27.65)} frame="#e0483e" lines={[{ t: "RESET", s: 132, c: "#f5f7fa" }, { t: "OR JUST A HANDSHAKE?", s: 80, c: "#ff6a4a" }]} /> : null}
    {t >= 29.15 ? <group position={[0, 6.4, -5.4]} scale={[pop(t, 29.15), pop(t, 29.15), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#0c1424" fg="#ffd36a" size={170} frame="#2456a8" /></group> : null}
  </>);
};

const CUTS = [0, 10.52, 19.54, 23.68, 30.03];
export const FbV164: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#141c33">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#1c1430" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#101c2e" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#141c33" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(140,170,255,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
