// TDN #127 — "21st Christmas: LeBron vs His Own Son?"
// SHORT 10:00 WITA 26 Dec 2026 premake. YouTube + Instagram.
// Pregame-verified 26 Dec ~01:05 WITA (game tips 06:00 WITA, not yet
// played at production): record 21st Christmas game, 525 points,
// 11 wins, first vs Lakers since leaving after 8 seasons/2020 title,
// Bronny (8 games) could be first father-son opponents in
// NBA/NFL/MLB/NHL history. Luka out quad, Embiid out ankle.
// Generic stand-ins, no likeness/logos. 720x1280 30fps, 1827 frames.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const dad: Look = { skin: "#6e452a", body: "#1d4ed8", outfit: "suit", shirt: "#ffffff", hair: "short", hairColor: "#14100c", shoe: "#f5f5f5" };
const son: Look = { skin: "#8a5a3b", body: "#6d28d9", outfit: "suit", shirt: "#fbbf24", hair: "short", hairColor: "#14100c", shoe: "#fbbf24" };
const fan1: Look = { skin: "#c89878", body: "#b91c1c", outfit: "suit", shirt: "#ffffff", hair: "bob", hairColor: "#3a2410", shoe: "#222222" };
const fan2: Look = { skin: "#8a5a3b", body: "#166534", outfit: "suit", shirt: "#fef3c7", hair: "short", hairColor: "#14100c", shoe: "#222222" };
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#0b1026", frame = "#fbbf24" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#ffffff"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
// Giant basketball hero with seams, bouncing.
const BigBall = ({ t, x = 0, z = -5.2, r = 1.55 }: { t: number; x?: number; z?: number; r?: number }) => {
  const y = r + Math.abs(Math.sin(t * 2.6)) * 1.15;
  return (<group position={[x, y, z]}>
    <Ball p={[0, 0, 0]} r={r} color="#e86a17" />
    <Cyl p={[0, 0, r * 0.99]} rt={r * 0.99} rb={r * 0.99} h={0.045} color="#7c2d12" line={0} />
    <Box p={[0, 0, r * 0.92]} s={[r * 1.7, 0.09, 0.06]} color="#7c2d12" line={0} />
    <Box p={[0, 0, r * 0.92]} s={[0.09, r * 1.7, 0.06]} color="#7c2d12" line={0} />
  </group>);
};
// Hoop: backboard, rim, net strands, stanchion.
const Hoop = ({ x = 4.9, z = -7.5 }: { x?: number; z?: number }) => (<group position={[x, 0, z]}>
  <Cyl p={[0.9, 3.4, -0.8]} rt={0.22} rb={0.3} h={6.8} color="#334155" line={1} />
  <Box p={[0.35, 6.9, -0.4]} s={[1.6, 0.28, 0.28]} color="#334155" line={1} />
  <Box p={[0, 6.55, 0]} s={[2.5, 1.65, 0.12]} color="#f8fafc" line={1} />
  <Box p={[0, 6.35, 0.09]} s={[1.05, 0.85, 0.05]} color="#e86a17" line={0} />
  <Cyl p={[0, 5.78, 0.55]} rt={0.52} rb={0.52} h={0.09} color="#dc2626" line={0} />
  {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return <Cyl key={i} p={[Math.cos(a) * 0.4, 5.32, 0.55 + Math.sin(a) * 0.4]} rt={0.025} rb={0.025} h={0.85} color="#f8fafc" line={0} />; })}
</group>);
// Christmas tree with baubles + star.
const Tree = ({ x, z, s = 1 }: { x: number; z: number; s?: number }) => (<group position={[x, 0, z]} scale={[s, s, s]}>
  <Cyl p={[0, 0.5, 0]} rt={0.28} rb={0.4} h={1.0} color="#5b3a1e" line={1} />
  <Cyl p={[0, 2.2, 0]} rt={0.15} rb={1.65} h={2.6} color="#166534" line={1} />
  <Cyl p={[0, 3.9, 0]} rt={0.12} rb={1.25} h={2.3} color="#15803d" line={1} />
  <Cyl p={[0, 5.4, 0]} rt={0.08} rb={0.85} h={1.9} color="#16a34a" line={1} />
  <Ball p={[0, 6.65, 0]} r={0.34} color="#fde047" />
  {Array.from({ length: 14 }, (_, i) => { const a = i * 2.4, yy = 1.5 + (i % 5) * 0.95, rr = 1.45 - (i % 5) * 0.24; return <Ball key={i} p={[Math.cos(a) * rr, yy, Math.sin(a) * rr]} r={0.14} color={["#ef4444", "#fbbf24", "#38bdf8", "#f472b6"][i % 4]} />; })}
</group>);
// Gift box hero.
const Gift = ({ t, x = 0, z = -4.6 }: { t: number; x?: number; z?: number }) => {
  const bob = Math.sin(t * 2.2) * 0.14, rot = Math.sin(t * 1.3) * 0.12;
  return (<group position={[x, 1.55 + bob, z]} rotation={[0, rot, 0]}>
    <Box p={[0, 0, 0]} s={[2.5, 2.1, 2.5]} color="#b91c1c" line={1} />
    <Box p={[0, 1.18, 0]} s={[2.75, 0.42, 2.75]} color="#991b1b" line={1} />
    <Box p={[0, 0.1, 0]} s={[0.5, 2.5, 2.56]} color="#fbbf24" line={0} />
    <Box p={[0, 0.1, 0]} s={[2.56, 2.5, 0.5]} color="#fbbf24" line={0} />
    <Ball p={[-0.45, 1.65, 0]} r={0.42} color="#fde047" /><Ball p={[0.45, 1.65, 0]} r={0.42} color="#fde047" />
  </group>);
};
// Arena crowd rows (colored heads) + light rig.
const Crowd = () => (<>
  {Array.from({ length: 3 }, (_, r) => Array.from({ length: 16 }, (_, i) => (
    <Ball key={`${r}-${i}`} p={[-8.2 + i * 1.1, 7.6 + r * 1.05, -11.5 - r * 0.8]} r={0.42} color={["#f59e0b", "#38bdf8", "#f472b6", "#a3e635", "#f8fafc", "#fb7185"][(i + r * 2) % 6]} />
  )))}
  {[-6, -3, 0, 3, 6].map((x, i) => <Ball key={i} p={[x, 11.6, -9]} r={0.32} color="#fef9c3" />)}
</>);
const Cast = ({ t, f, mode }: { t: number; f: number; mode: string }) => (<>
  <Lights warm="#ffe9c4" />
  <Floor kind="plank" a="#c98d4e" b="#b57a3a" unit={2.4} w={60} d={50} />
  <Box p={[0, 0.04, -5.4]} s={[13, 0.08, 7.5]} color="#1d4ed8" line={0} />
  <Cyl p={[0, 0.1, -5.4]} rt={1.7} rb={1.7} h={0.06} color="#f8fafc" line={0} />
  <Crowd /><Hoop /><Tree x={-6.6} z={-8.6} s={1.05} /><Tree x={7.4} z={-9.6} s={0.85} />
  {mode === "gift" ? <Gift t={t} /> : <BigBall t={t} x={mode === "face" ? 0 : -0.4} />}
  <Person p={[-2.9, 0, -4.3]} h={4.7} look={dad} f={f} pose={{ mood: "grin", arms: "point", lookX: 0.7 }} />
  <Person p={[2.9, 0, -4.3]} h={4.15} look={son} f={f} pose={{ mood: "shock", arms: "chest", lookX: -0.7 }} />
  <Person p={[-5.4, 0, -6.2]} h={3.6} look={fan1} f={f} pose={{ mood: "grin", arms: "chest", lookX: 0.5 }} />
  <Person p={[5.6, 0, -6.4]} h={3.6} look={fan2} f={f} pose={{ mood: "shock", arms: "point", lookX: -0.5 }} />
</>);
const B = ({ t, at, until, frame, lines }: { t: number; at: number; until: number; frame: string; lines: { t: string; s?: number; c?: string }[] }) => {
  const k = at <= 0 ? 1 : seg(t, at, at + 0.55, Easing.out(Easing.back(1.7)));
  return k > 0.02 && t < until ? <group position={[0, 12.8, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.6} frame={frame} lines={lines} /></group> : null;
};
const K = (a: number, b: number, x0 = 0, x1 = 0): Key[] => [{ t: a, pos: [x0, 4.8, 13.8], look: [0, 4.8, -6], fov: 60 }, { t: b, pos: [x1, 4.5, 12.2], look: [0, 4.8, -6], fov: 58 }];
const S1 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(0, 7.2)} /><Cast t={t} f={f} mode="face" />
  <B t={t} at={0} until={3.35} frame="#fbbf24" lines={[{ t: "21st CHRISTMAS", s: 112, c: "#fde047" }, { t: "LEBRON vs HIS OWN SON?", s: 72, c: "#ffffff" }]} />
  <B t={t} at={3.45} until={7.1} frame="#38bdf8" lines={[{ t: "NOBODY HAS", s: 96, c: "#ffffff" }, { t: "PLAYED MORE", s: 96, c: "#7dd3fc" }]} />
</>);
const S2 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(7.2, 16.6, -1.6, 1.4)} /><Cast t={t} f={f} mode="court" />
  <B t={t} at={7.3} until={11.1} frame="#fbbf24" lines={[{ t: "BACK IN LOS ANGELES", s: 70, c: "#ffffff" }, { t: "AS THE VISITOR", s: 88, c: "#fde047" }]} />
  <B t={t} at={11.2} until={16.5} frame="#38bdf8" lines={[{ t: "8 SEASONS A LAKER", s: 80, c: "#ffffff" }, { t: "2020 CHAMPION", s: 92, c: "#7dd3fc" }]} />
</>);
const S3 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(16.6, 27.6, 1.4, -1.2)} /><Cast t={t} f={f} mode="court" />
  <B t={t} at={16.7} until={20.6} frame="#f472b6" lines={[{ t: "41, DAYS FROM 42", s: 92, c: "#ffffff" }, { t: "CHRISTMAS IS HIS", s: 84, c: "#f9a8d4" }]} />
  <B t={t} at={20.7} until={22.15} frame="#fbbf24" lines={[{ t: "525 POINTS", s: 128, c: "#fde047" }, { t: "ALL-TIME RECORD", s: 72, c: "#ffffff" }]} />
  <B t={t} at={22.25} until={27.5} frame="#4ade80" lines={[{ t: "11 CHRISTMAS WINS", s: 82, c: "#ffffff" }, { t: "KOBE: 16 GAMES", s: 84, c: "#86efac" }]} />
</>);
const S4 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(27.6, 33.9, -1.2, 1.6)} /><Cast t={t} f={f} mode="face" />
  <B t={t} at={27.7} until={29.8} frame="#a78bfa" lines={[{ t: "THE OTHER BENCH", s: 88, c: "#ffffff" }, { t: "HOLDS HISTORY", s: 88, c: "#c4b5fd" }]} />
  <B t={t} at={29.9} until={33.8} frame="#fbbf24" lines={[{ t: "BRONNY: STILL A LAKER", s: 66, c: "#ffffff" }, { t: "JUST 8 GAMES THIS SEASON", s: 56, c: "#fde047" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(33.9, 44.7, 1.6, -1.4)} /><Cast t={t} f={f} mode="face" />
  <B t={t} at={34.0} until={39.5} frame="#ef4444" lines={[{ t: "FIRST FATHER vs SON", s: 76, c: "#ffffff" }, { t: "OPPONENTS EVER?", s: 92, c: "#fca5a5" }]} />
  <B t={t} at={39.6} until={42.9} frame="#38bdf8" lines={[{ t: "NBA - NFL - MLB - NHL", s: 66, c: "#7dd3fc" }, { t: "NEVER HAPPENED", s: 92, c: "#ffffff" }]} />
  <B t={t} at={43.0} until={44.6} frame="#4ade80" lines={[{ t: "TEAMMATES IN 2024", s: 80, c: "#ffffff" }, { t: "NOW RIVALS?", s: 92, c: "#86efac" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(44.7, 48.0)} /><Cast t={t} f={f} mode="gift" />
  <B t={t} at={44.8} until={47.9} frame="#fbbf24" lines={[{ t: "DAD JOKES HE'LL SNATCH", s: 62, c: "#ffffff" }, { t: "BRONNY'S GIFT BACK", s: 80, c: "#fde047" }]} />
</>);
const S7 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(48.0, 52.4, -1.4, 1.2)} /><Cast t={t} f={f} mode="court" />
  <B t={t} at={48.1} until={50.15} frame="#ef4444" lines={[{ t: "LUKA OUT", s: 118, c: "#fca5a5" }, { t: "BRUISED QUAD", s: 84, c: "#ffffff" }]} />
  <B t={t} at={50.25} until={52.3} frame="#38bdf8" lines={[{ t: "EMBIID OUT", s: 112, c: "#7dd3fc" }, { t: "ANKLE INJURY", s: 84, c: "#ffffff" }]} />
</>);
const S8 = ({ t, f }: Ctx) => (<><Cam t={t} keys={K(52.4, 57.3, 1.2, 0)} /><Cast t={t} f={f} mode="face" />
  <B t={t} at={52.5} until={54.55} frame="#fbbf24" lines={[{ t: "ONE QUESTION", s: 104, c: "#ffffff" }, { t: "CHRISTMAS DAY", s: 92, c: "#fde047" }]} />
  <B t={t} at={54.65} until={57.2} frame="#ef4444" lines={[{ t: "DOES THE SON FACE", s: 80, c: "#ffffff" }, { t: "THE KING?", s: 128, c: "#fca5a5" }]} />
</>);
const S9 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 57.45, 58.0, Easing.out(Easing.back(1.7)));
  return (<><Cam t={t} keys={K(57.3, 60.9)} /><Cast t={t} f={f} mode="face" />
    <B t={t} at={57.35} until={60.85} frame="#fbbf24" lines={[{ t: "FATHER OR SON?", s: 104, c: "#fde047" }, { t: "VOTE A OR B BELOW", s: 72, c: "#ffffff" }]} />
    {brandK > 0.02 ? <group position={[0, 8.0, -6.5]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#0b1026" fg="#fde047" size={130} frame="#fbbf24" /></group> : null}
  </>);
};
const CUTS = [0, 7.2, 16.6, 27.6, 33.9, 44.7, 48.0, 52.4, 57.3, 60.9];
export const TdnV127: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#101736">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0d1430">{(c) => <S2 {...c} />}</Scene>
      <Scene trans="zoom" start={CUTS[2]} end={CUTS[3]} bg="#131a3d">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1a1033">{(c) => <S4 {...c} />}</Scene>
      <Scene trans="whip" start={CUTS[4]} end={CUTS[5]} bg="#101736">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#2a0f1a">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0d1b2e">{(c) => <S7 {...c} />}</Scene>
      <Scene trans="zoom" start={CUTS[7]} end={CUTS[8]} bg="#131a3d">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#0b1026">{(c) => <S9 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,200,120,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
