// FB REEL #162 - "28th Birthday. 2 Goals. Mbappé" FB 06:00 premake 22 Dec 2026 HQ-30.
// Deportivo 0-3 Real Madrid Riazor 20 Dec: Mbappé 28th birthday, pen 20', second 65' Güler assist,
// assist Bellingham 78', 17 LaLiga goals, scored vs all 25/25 LaLiga teams faced. SABC + theScore + AllFootball. 828 frames 27.6s.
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
const B = ({ k, frame, lines, y = 10.9 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={13.9} bg="#0c1424" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

// Generic toon stand-ins, no real likenesses. Madrid white, Barça blue/red for Raphinha.
const mbappe: Look = { skin: "#8a5a34", body: "#e8e4da", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#14100c", shoe: "#ffd36a" };
const guler: Look = { skin: "#f0c8a0", body: "#e8e4da", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#2a1c12", shoe: "#e0483e" };
const belli: Look = { skin: "#6a4226", body: "#e8e4da", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#14100c", shoe: "#8fd0f2" };
const raph: Look = { skin: "#a06a3c", body: "#a50044", outfit: "shirt", shirt: "#004d98", hair: "short", hairColor: "#14100c", shoe: "#ffd36a" };
const keeper: Look = { skin: "#e8b88a", body: "#1e4a8a", outfit: "shirt", shirt: "#2a6ac8", hair: "short", hairColor: "#2a1c12", shoe: "#0c0c12" };

// Birthday cake hero: three tiers, icing drips, lit candles, glow. Foreground depth prop.
const Cake = ({ x = -3.4, z = -2.8, t = 0 }: { x?: number; z?: number; t?: number }) => (<group position={[x, 0, z]}>
  <Cyl p={[0, 0.18, 0]} rt={1.9} h={0.36} color="#c9a227" line={1} />
  <Cyl p={[0, 0.95, 0]} rt={1.65} h={1.2} color="#f5f0e6" line={1} />
  <Cyl p={[0, 1.62, 0]} rt={1.68} h={0.22} color="#e0483e" line={1} />
  <Cyl p={[0, 2.25, 0]} rt={1.25} h={1.05} color="#ffe9c4" line={1} />
  <Cyl p={[0, 2.85, 0]} rt={1.28} h={0.2} color="#8fd0f2" line={1} />
  <Cyl p={[0, 3.35, 0]} rt={0.85} h={0.85} color="#f5f0e6" line={1} />
  {[-0.55, 0, 0.55].map((dx, i) => <group key={i}>
    <Cyl p={[dx, 4.15, 0]} rt={0.09} h={0.8} color={["#e0483e", "#ffd36a", "#2a6ac8"][i]} line={1} />
    <Ball p={[dx, 4.72 + Math.sin(t * 9 + i * 2) * 0.05, 0]} r={0.16} color="#ffb13c" />
  </group>)}
  {[[-1.2, 1.0], [1.1, 1.2], [-0.7, 2.3], [0.8, 2.5], [0, 3.4]].map(([dx, y], i) =>
    <Ball key={i} p={[dx, y, 1.15 - Math.abs(dx) * 0.45]} r={0.17} color={["#e0483e", "#ffd36a", "#8fd0f2", "#ff8ac2", "#37a354"][i]} />)}
  <Glow p={[0, 4.6, 0.5]} r={2.0} color="#ffe9a8" o={0.4} />
</group>);
// Gold trophy hero for the 25/25 payoff.
const Trophy = ({ x = 3.4, z = -2.6 }: { x?: number; z?: number }) => (<group position={[x, 0, z]}>
  <Box p={[0, 0.35, 0]} s={[1.7, 0.7, 1.7]} color="#14243e" line={1} />
  <Cyl p={[0, 1.15, 0]} rt={0.32} h={0.9} color="#c9a227" line={1} />
  <Cyl p={[0, 2.5, 0]} rt={1.05} h={1.9} color="#ffd36a" line={1} />
  <Cyl p={[0, 3.5, 0]} rt={1.12} h={0.22} color="#ffe9a8" line={1} />
  {[-1.25, 1.25].map((dx) => <Cyl key={dx} p={[dx, 2.7, 0]} rt={0.14} h={1.3} color="#c9a227" line={1} />)}
  <Ball p={[0, 2.6, 1.02]} r={0.3} color="#e0483e" />
  <Glow p={[0, 2.8, 0.6]} r={2.4} color="#ffe9a8" o={0.45} />
</group>);
// Night stadium: stands, crowd rows, floodlights, striped pitch, goal right.
const Stadium = () => (<>
  <Box p={[0, 3.4, -11.8]} s={[34, 6.8, 0.6]} color="#14243e" line={1} />
  {[-12, -8, -4, 0, 4, 8, 12].map((x, i) => <group key={x}>
    {[2.0, 3.4, 4.8, 6.2].map((y, j) => <Box key={y} p={[x + (j % 2 ? 0.7 : -0.7), y, -11.4]} s={[2.6, 0.55, 0.08]} color={(i + j) % 3 ? "#2a4a72" : "#8fd0f2"} line={0} />)}
  </group>)}
  {[-8.5, 8.5].map((x) => <group key={x}>
    <Cyl p={[x, 5.0, -9.8]} rt={0.09} h={10} color="#8a93a8" line={1} />
    <Glow p={[x, 10.2, -9.5]} r={2.4} color="#fff2c4" o={0.85} />
  </group>)}
  {[-12, -8, -4, 0, 4, 8, 12].map((x, i) => <Box key={x} p={[x, -0.06, -2]} s={[4, 0.12, 22]} color={i % 2 ? "#2e8a46" : "#37a354"} line={0} />)}
  <Box p={[0, 0.02, -1.2]} s={[20, 0.04, 0.22]} color="#f5f7fa" line={0} />
  <group position={[5.2, 0, -4.6]}>
    <Cyl p={[-1.9, 1.7, 0]} rt={0.09} h={3.4} color="#f5f7fa" line={1} />
    <Cyl p={[1.9, 1.7, 0]} rt={0.09} h={3.4} color="#f5f7fa" line={1} />
    <Cyl p={[0, 3.4, 0]} rt={0.09} h={3.9} color="#f5f7fa" line={1} rot={[0, 0, Math.PI / 2]} />
    {[-1.2, -0.4, 0.4, 1.2].map((x) => <Box key={x} p={[x, 1.7, -0.5]} s={[0.05, 3.3, 0.05]} color="#c8d4e2" line={0} />)}
    {[0.8, 1.7, 2.6].map((y) => <Box key={y} p={[0, y, -0.5]} s={[3.7, 0.05, 0.05]} color="#c8d4e2" line={0} />)}
  </group>
</>);
const Football = ({ p, r = 0.42 }: { p: V3; r?: number }) => (<group position={p}>
  <Ball p={[0, 0, 0]} r={r} color="#f5f7fa" />
  <Ball p={[r * 0.55, r * 0.5, r * 0.62]} r={r * 0.34} color="#1c1c22" />
  <Ball p={[-r * 0.6, -r * 0.35, r * 0.6]} r={r * 0.3} color="#1c1c22" />
</group>);

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 5.21)} impacts={[[0.05, 0.12], [1.76, 0.1], [4.45, 0.09]]} /><Lights warm="#ffe9c4" />
  <Stadium /><Cake t={t} /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[1.7, 0, -0.9]} h={5.7} look={mbappe} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.3 }} />
  <Football p={[0.1, 0.45 + Math.abs(Math.sin(t * 3.2)) * 0.45, -0.4]} r={0.5} />
  {t < 3.11 ? <B k={1} frame="#ffd36a" lines={[{ t: "28TH BIRTHDAY", s: 118, c: "#ffd36a" }, { t: "2 GOALS. MBAPPÉ", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 3.11 ? <B k={pop(t, 3.11)} frame="#e0483e" lines={[{ t: "REAL MADRID 3-0", s: 104, c: "#f5f7fa" }, { t: "AT DEPORTIVO", s: 92, c: "#8fd0f2" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => {
  const shot = seg(t, 6.36, 7.5);
  const ball: V3 = [lerp(-0.8, 5.0, shot), 0.5 + Math.sin(shot * Math.PI) * 0.9, lerp(-1.0, -4.2, shot)];
  return (<>
    <Cam t={t} keys={K(5.21, 7.93)} impacts={[[5.36, 0.1], [6.36, 0.11], [7.15, 0.09]]} /><Lights warm="#e8eef7" />
    <Stadium /><Cake x={-4.2} z={-5.2} t={t} />
    <Person p={[-1.9, 0, -0.9]} h={5.6} look={mbappe} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.5 }} />
    <Person p={[2.6, 0, -3.4]} h={5.0} look={keeper} f={f} pose={{ mood: "shock", arms: "down", lookX: -0.4 }} />
    <Football p={ball} r={0.5} />
    {t < 6.36 ? <B k={pop(t, 5.28)} frame="#ffd36a" lines={[{ t: "MBAPPÉ OPENS IT", s: 100, c: "#f5f7fa" }, { t: "FROM THE SPOT", s: 92, c: "#ffd36a" }]} /> : null}
    {t >= 6.36 ? <B k={pop(t, 6.36)} frame="#e0483e" lines={[{ t: "PENALTY 20'", s: 122, c: "#ffd36a" }, { t: "1-0", s: 110, c: "#f5f7fa" }]} /> : null}
  </>);
};
const S3 = ({ t, f }: Ctx) => {
  const pass = seg(t, 8.96, 9.9), shot = seg(t, 10.28, 11.1);
  const ball: V3 = t < 10.28 ? [lerp(-3.2, 0.4, pass), 0.5 + Math.sin(pass * Math.PI) * 0.7, -1.4]
    : [lerp(0.4, 5.0, shot), 0.6 + Math.sin(shot * Math.PI) * 1.0, lerp(-1.4, -4.2, shot)];
  return (<>
    <Cam t={t} keys={K(7.93, 11.34)} impacts={[[8.58, 0.1], [9.61, 0.1], [10.79, 0.11]]} /><Lights warm="#ffe9c4" />
    <Stadium />
    <Person p={[-3.6, 0, -1.2]} h={5.3} look={guler} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.5 }} />
    <Person p={[0.9, 0, -1.0]} h={5.7} look={mbappe} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.4 }} />
    <Football p={ball} r={0.5} />
    {t < 9.61 ? <B k={pop(t, 8.0)} frame="#8fd0f2" lines={[{ t: "ARDA GÜLER", s: 118, c: "#8fd0f2" }, { t: "PLAYS HIM IN", s: 92, c: "#f5f7fa" }]} /> : null}
    {t >= 9.61 ? <B k={pop(t, 9.61)} frame="#ffd36a" lines={[{ t: "65' — HIS SECOND", s: 104, c: "#ffd36a" }, { t: "2-0", s: 110, c: "#f5f7fa" }]} /> : null}
  </>);
};
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(11.34, 19.51)} impacts={[[12.06, 0.11], [14.7, 0.12], [17.48, 0.11]]} /><Lights warm="#e8eef7" />
  <Stadium /><Trophy /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[-1.2, 0, -0.9]} h={5.8} look={mbappe} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.2 }} />
  {/* 25 small balls in a 5x5 wall behind-left: every team faced, scored on */}
  {Array.from({ length: 25 }, (_, i) => {
    const on = t > 13.64 + i * 0.09;
    return on ? <Football key={i} p={[-4.9 + (i % 5) * 0.95, 0.55 + Math.floor(i / 5) * 1.05, -6.2]} r={0.42} /> : null;
  })}
  <Football p={[1.6, 0.45 + Math.abs(Math.sin(t * 3.2)) * 0.4, -0.5]} r={0.5} />
  {t < 14.7 ? <B k={pop(t, 11.41)} frame="#e0483e" lines={[{ t: "THE MAD PART", s: 118, c: "#ff6a4a" }, { t: "SCORED AGAINST ALL...", s: 76, c: "#f5f7fa" }]} /> : null}
  {t >= 14.7 && t < 17.48 ? <B k={pop(t, 14.7)} frame="#ffd36a" lines={[{ t: "25 LALIGA TEAMS", s: 104, c: "#ffd36a" }, { t: "HE HAS EVER FACED", s: 80, c: "#f5f7fa" }]} /> : null}
  {t >= 17.48 ? <B k={pop(t, 17.48)} frame="#ffd36a" lines={[{ t: "25 OUT OF 25", s: 132, c: "#ffd36a" }, { t: "EVERY SINGLE ONE", s: 84, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => {
  const shot = seg(t, 22.94, 23.8);
  const ball: V3 = [lerp(0.2, 5.0, shot), 0.6 + Math.sin(shot * Math.PI) * 0.9, lerp(-1.2, -4.2, shot)];
  return (<>
    <Cam t={t} keys={K(19.51, 24.12)} impacts={[[19.8, 0.1], [22.62, 0.1], [23.51, 0.11]]} /><Lights warm="#ffe9c4" />
    <Stadium /><Trophy x={-4.0} z={-4.6} />
    <Person p={[-2.2, 0, -1.0]} h={5.6} look={mbappe} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.5 }} />
    <Person p={[1.4, 0, -1.1]} h={5.7} look={belli} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
    <Football p={ball} r={0.5} />
    {t < 22.62 ? <B k={pop(t, 19.58)} frame="#ffd36a" lines={[{ t: "17 LALIGA GOALS", s: 108, c: "#ffd36a" }, { t: "THIS SEASON", s: 92, c: "#f5f7fa" }]} /> : null}
    {t >= 22.62 ? <B k={pop(t, 22.62)} frame="#e0483e" lines={[{ t: "SETS UP BELLINGHAM", s: 92, c: "#f5f7fa" }, { t: "3-0", s: 120, c: "#ffd36a" }]} /> : null}
  </>);
};
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(24.12, 27.6)} impacts={[[24.12, 0.1], [25.53, 0.1], [26.44, 0.11]]} /><Lights warm="#e8eef7" />
  <Stadium /><Cake x={-3.9} z={-4.2} t={t} /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[-2.1, 0, -1.0]} h={5.7} look={mbappe} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
  <Person p={[2.2, 0, -1.1]} h={5.6} look={raph} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.3 }} />
  <Football p={[0, 0.45 + Math.abs(Math.sin(t * 3.2)) * 0.4, -0.5]} r={0.5} />
  {t < 25.53 ? <B k={pop(t, 24.19)} frame="#ffd36a" lines={[{ t: "BEST IN THE WORLD?", s: 96, c: "#f5f7fa" }, { t: "RIGHT NOW", s: 92, c: "#ffd36a" }]} /> : null}
  {t >= 25.53 && t < 26.85 ? <B k={pop(t, 25.53)} frame="#e0483e" lines={[{ t: "MBAPPÉ", s: 128, c: "#f5f7fa" }, { t: "OR RAPHINHA?", s: 104, c: "#ff8ac2" }]} /> : null}
  {t >= 26.85 ? <group position={[0, 6.3, -5.2]} scale={[Math.min(pop(t, 26.85), 1), Math.min(pop(t, 26.85), 1), 1]}><Sign p={[0, 0, 0]} s={[8.8, 1.8]} text="THE DAILY TOON NEWS" bg="#0c1424" fg="#ffd36a" size={170} frame="#e0483e" /></group> : null}
</>);

const CUTS = [0, 5.21, 7.93, 11.34, 19.51, 24.12, 27.6];
export const FbV162: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0e1c30">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c1828" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#141020" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0c1828">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0e1c30" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#101828" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,140,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
