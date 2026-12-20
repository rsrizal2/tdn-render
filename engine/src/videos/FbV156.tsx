// FB REEL #156 - "Lazio 6-2 Frosinone: 42 Points, Still Unbeaten" HQ-30, 20 Dec 2026. SuperSport + SoloScore/Vava 18 Dec: Frosinone 2-6 Lazio, 42 pts/16, 13W3D0L, only unbeaten in Europe top five leagues (Vava), Rovella brace 46/55 after nearly 100 apps without Lazio goal, 30-yard second. 1011 frames 33.69s.
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Ball, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; const tw = c.measureText(l.t).width; const fs = tw > W - 56 ? Math.floor(s * (W - 56) / tw) : s; c.font = `900 ${fs}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);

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


const lazio: Look = { skin: "#c98f5f", body: "#7ec8e8", outfit: "shirt", shirt: "#9fd8f2", hair: "short", hairColor: "#1c1c22", shoe: "#f5f7fa" };
const lazio2: Look = { skin: "#e8b88a", body: "#7ec8e8", outfit: "shirt", shirt: "#9fd8f2", hair: "short", hairColor: "#3a2a1a", shoe: "#f5f7fa" };
const frosi: Look = { skin: "#b97f4e", body: "#e8c832", outfit: "shirt", shirt: "#f2d84a", hair: "short", hairColor: "#14100c", shoe: "#24304f" };

// Stadium: tiered stands, crowd dots, floodlights, goal frame. Generic toon, no logos.
const Stadium = () => (<>
  <Box p={[0, 5.2, -12.4]} s={[36, 10.4, 0.6]} color="#16233e" line={1} />
  {[2.2, 4.4, 6.6, 8.8].map((y, r) => <group key={y}>
    <Box p={[0, y, -11.9 + r * 0.12]} s={[34, 1.7, 0.35]} color={r % 2 ? "#1e3a5e" : "#274a73"} line={0} />
    {[-15,-12,-9,-6,-3,0,3,6,9,12,15].map((x, i) => <Ball key={x} p={[x + (r % 2 ? 1.2 : 0), y + 0.25, -11.55 + r * 0.12]} r={0.42} color={["#9fd8f2","#f5f7fa","#ffd36a","#e8b88a"][(i + r) % 4]} s={[1,1,0.5]} />)}
  </group>)}
  {[-12.5, 12.5].map((x) => <group key={x}>
    <Cyl p={[x, 7.5, -10.8]} rt={0.16} h={9} color="#8a93a8" line={1} />
    <Box p={[x, 12.3, -10.8]} s={[3.4, 1.5, 0.3]} color="#2a3448" line={1} />
    {[-1.1, 0, 1.1].map((dx) => <Ball key={dx} p={[x + dx, 12.3, -10.55]} r={0.42} color="#fff6d8" s={[1,1,0.4]} />)}
    <Glow p={[x, 12.3, -10.2]} r={2.6} color="#fff2c4" o={0.8} />
  </group>)}
  <group position={[0, 0, -7.6]}>
    {[-4.6, 4.6].map((x) => <Cyl key={x} p={[x, 2.1, 0]} rt={0.13} h={4.2} color="#f5f7fa" line={1} />)}
    <Cyl p={[0, 4.25, 0]} rt={0.13} h={9.5} color="#f5f7fa" line={1} rot={[0, 0, Math.PI / 2]} />
    {[-3.4,-1.7,0,1.7,3.4].map((x) => <Box key={x} p={[x, 2.1, -0.55]} s={[0.07, 4.2, 0.07]} color="#c8d4e2" line={0} />)}
    {[1.0, 2.1, 3.2].map((y) => <Box key={y} p={[0, y, -0.55]} s={[9.2, 0.07, 0.07]} color="#c8d4e2" line={0} />)}
  </group>
</>);
const Pitch = () => (<>
  <Floor kind="plank" a="#2e7a3a" b="#256b31" unit={2.2} w={58} d={48} />
  <Box p={[0, 0.03, -2.2]} s={[17, 0.05, 0.28]} color="#f5f7fa" line={0} />
  <Box p={[0, 0.03, -6.4]} s={[11, 0.05, 0.28]} color="#f5f7fa" line={0} />
  {[-8.5, 8.5].map((x) => <Box key={x} p={[x, 0.03, -4.3]} s={[0.28, 0.05, 4.4]} color="#f5f7fa" line={0} />)}
</>);
// Hero ball: big detailed sphere with pentagon patches, foreground depth layer.
const HeroBall = ({ p, r = 1.15, spin = 0 }: { p: V3; r?: number; spin?: number }) => (
  <group position={p} rotation={[spin, spin * 1.4, 0]}>
    <Ball p={[0, 0, 0]} r={r} color="#f5f7fa" />
    {[[0,0.55,0.85],[0.8,-0.3,0.55],[-0.8,-0.3,0.55],[0.45,0.75,-0.4],[-0.45,-0.85,0.3]].map((q, i) =>
      <Ball key={i} p={[q[0]*r, q[1]*r, q[2]*r]} r={r*0.34} color="#16233e" s={[1,1,0.45]} />)}
  </group>
);
const B = ({ k, frame, lines, y = 10.9 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={13.9} bg="#0c1a2e" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const K = (a: number, b: number, x0 = 0, x1 = 0): Key[] => [{ t: a, pos: [x0, 4.6, 11.8], look: [0, 4.6, -6], fov: 60 }, { t: b, pos: [x1, 4.1, 10.0], look: [0, 4.6, -6], fov: 57 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 5.99, -1.6, 0.6)} impacts={[[0.1, 0.1], [2.28, 0.1]]} /><Lights warm="#fff2c4" />
  <Pitch /><Stadium />
  <HeroBall p={[-3.6, 1.25 + Math.abs(Math.sin(t * 2.4)) * 0.55, 1.6]} r={1.25} spin={t * 1.8} />
  <Person p={[0.6, 0, -1.6]} h={5.2} look={lazio} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.2 }} />
  <Person p={[3.6, 0, -2.4]} h={4.9} look={frosi} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  {t < 2.28 ? <B k={1} frame="#7ec8e8" lines={[{ t: "LAZIO SCORED 6!", s: 92, c: "#9fd8f2" }, { t: "STILL UNBEATEN", s: 92, c: "#ffd36a" }]} /> : null}
  {t >= 2.28 ? <B k={pop(t, 2.28)} frame="#ffd36a" lines={[{ t: "ONLY UNBEATEN TEAM", s: 80, c: "#f5f7fa" }, { t: "EUROPE TOP 5 LEAGUES", s: 72, c: "#9fd8f2" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(5.99, 12.14, 1.8, -0.8)} impacts={[[6.1, 0.09], [9.48, 0.1]]} /><Lights warm="#e8f2ff" />
  <Pitch /><Stadium />
  <HeroBall p={[3.9, 1.05, 0.6]} r={1.05} spin={t * 1.2} />
  <Person p={[-1.9, 0, -1.6]} h={5.2} look={lazio} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.4 }} />
  <Person p={[1.6, 0, -1.8]} h={4.9} look={frosi} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  {t < 9.48 ? <B k={pop(t, 6.05)} frame="#7ec8e8" lines={[{ t: "FROSINONE 2-6 LAZIO", s: 80, c: "#9fd8f2" }, { t: "FRIDAY, AWAY WIN", s: 80, c: "#f5f7fa" }]} /> : null}
  {t >= 9.48 ? <B k={pop(t, 9.48)} frame="#ffd36a" lines={[{ t: "42 POINTS", s: 110, c: "#ffd36a" }, { t: "FROM 16 SERIE A GAMES", s: 68, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(12.14, 15.82, -2.0, 1.2)} impacts={[[12.25, 0.1], [14.6, 0.09]]} /><Lights warm="#fff2c4" />
  <Pitch /><Stadium />
  <HeroBall p={[0.4, 2.3, -6.9]} r={0.95} spin={t * 2.6} />
  <Person p={[-2.6, 0, -1.4]} h={5.1} look={lazio} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
  <Person p={[2.4, 0, -1.4]} h={5.0} look={lazio2} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.3 }} />
  <B k={pop(t, 12.2)} frame="#2fd46a" lines={[{ t: "DELE-BASHIRU + ISAKSEN", s: 68, c: "#f5f7fa" }, { t: "BEFORE HALF-TIME", s: 84, c: "#2fd46a" }]} />
</>);
const S4 = ({ t, f }: Ctx) => {
  const fly = seg(t, 22.11, 23.0);
  return (<>
  <Cam t={t} keys={K(15.82, 23.8, 0.8, -1.4)} impacts={[[15.95, 0.09], [20.31, 0.1], [22.85, 0.12]]} /><Lights warm="#ffe9c4" />
  <Pitch /><Stadium />
  <HeroBall p={[lerp(-3.4, 0.6, fly), lerp(1.1, 3.1, fly), lerp(1.4, -6.6, fly)]} r={1.15} spin={t * 3.0} />
  <Person p={[0.4, 0, -1.6]} h={5.3} look={lazio2} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.1 }} />
  <Person p={[3.8, 0, -2.6]} h={4.9} look={frosi} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  {t < 20.31 ? <B k={pop(t, 15.9)} frame="#e0483e" lines={[{ t: "ROVELLA: NO LAZIO GOAL", s: 68, c: "#f5f7fa" }, { t: "NEARLY 100 APPEARANCES", s: 66, c: "#ff6a4a" }]} /> : null}
  {t >= 20.31 && t < 22.11 ? <B k={pop(t, 20.31)} frame="#ffd36a" lines={[{ t: "SCORED TWICE", s: 96, c: "#ffd36a" }, { t: "IN 10 MINUTES!", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 22.11 ? <B k={pop(t, 22.11)} frame="#7ec8e8" lines={[{ t: "30-YARD", s: 110, c: "#9fd8f2" }, { t: "THUNDERBOLT!", s: 96, c: "#ffd36a" }]} /> : null}
</>); };
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(23.8, 28.08, -1.8, 1.0)} impacts={[[23.9, 0.09], [26.15, 0.1]]} /><Lights warm="#e8f2ff" />
  <Pitch /><Stadium />
  <HeroBall p={[-4.0, 1.0 + Math.abs(Math.sin(t * 2.8)) * 0.5, 1.2]} r={1.0} spin={t * 2.0} />
  <Person p={[-1.2, 0, -1.5]} h={5.1} look={lazio} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
  <Person p={[2.2, 0, -1.5]} h={5.0} look={lazio2} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: -0.2 }} />
  {t < 26.96 ? <B k={pop(t, 23.88)} frame="#2fd46a" lines={[{ t: "ZACCAGNI + FRATTESI", s: 76, c: "#f5f7fa" }, { t: "MADE IT 6!", s: 104, c: "#2fd46a" }]} /> : null}
  {t >= 26.96 ? <B k={pop(t, 26.96)} frame="#ffd36a" lines={[{ t: "TWO LATE REPLIES", s: 84, c: "#ffd36a" }, { t: "STILL 6-2 LAZIO", s: 84, c: "#9fd8f2" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(28.08, 33.69, 1.6, 0)} impacts={[[28.2, 0.1], [31.01, 0.1]]} /><Lights warm="#fff2c4" />
  <Pitch /><Stadium /><Stars p={[0, 13.5, -12]} s={[26, 7]} t={t} />
  <HeroBall p={[3.7, 1.2, 1.8]} r={1.2} spin={t * 1.5} />
  <Person p={[-0.8, 0, -1.6]} h={5.3} look={lazio} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.2 }} />
  <Person p={[2.0, 0, -2.2]} h={5.0} look={lazio2} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.2 }} />
  {t < 31.01 ? <B k={pop(t, 28.16)} frame="#ffd36a" lines={[{ t: "13 WINS, 3 DRAWS", s: 84, c: "#f5f7fa" }, { t: "ZERO DEFEATS", s: 100, c: "#ffd36a" }]} /> : null}
  {t >= 31.01 ? <B k={pop(t, 31.01)} frame="#7ec8e8" lines={[{ t: "ARE LAZIO REALLY", s: 84, c: "#9fd8f2" }, { t: "WINNING SERIE A?", s: 88, c: "#ffd36a" }]} /> : null}
  {t >= 32.55 ? <group position={[0, 6.2, -5.2]} scale={[pop(t, 32.55), pop(t, 32.55), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#0c1a2e" fg="#ffd36a" size={170} frame="#7ec8e8" /></group> : null}
</>);

const CUTS = [0, 5.99, 12.14, 15.82, 23.8, 28.08, 33.69];
export const FbV156: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0e1c33">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c1830" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0e1c33" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0c1830">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0e1c33" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0c1830" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(140,200,255,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
