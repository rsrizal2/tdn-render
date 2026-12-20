// FB REEL #154 - "2 Goals Haaland, 1 Howler Donnarumma: City 2-1 Hull" FB 06:00 premake 20 Dec 2026.
// NBC Sports + The Times + The Sun 19 Dec: Haaland 14th league goal header 42', 15th slid home 77',
// Donnarumma dallied edge of box 86', Ansah robbed him empty net 2-1, City 31 vs Arsenal 34 still to play. 899 frames 29.93s.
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

// Generic toon stand-ins, no real likenesses.
const haaland: Look = { skin: "#f0c8a0", body: "#6ab4e0", outfit: "shirt", shirt: "#8fd0f2", hair: "swept", hairColor: "#e8d88a", shoe: "#f5f7fa" };
const donna: Look = { skin: "#e8b88a", body: "#1e4a3a", outfit: "shirt", shirt: "#2e7a5a", hair: "short", hairColor: "#2a1c12", shoe: "#0c0c12" };
const ansah: Look = { skin: "#8a5a34", body: "#c8861e", outfit: "shirt", shirt: "#f0a828", hair: "short", hairColor: "#14100c", shoe: "#0c0c12" };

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
  {/* pitch stripes */}
  {[-12, -8, -4, 0, 4, 8, 12].map((x, i) => <Box key={x} p={[x, -0.06, -2]} s={[4, 0.12, 22]} color={i % 2 ? "#2e8a46" : "#37a354"} line={0} />)}
  <Box p={[0, 0.02, -1.2]} s={[20, 0.04, 0.22]} color="#f5f7fa" line={0} />
  {/* goal frame right */}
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
  <Cam t={t} keys={K(0, 4.88)} impacts={[[0.1, 0.1], [1.47, 0.1], [3.26, 0.09]]} /><Lights warm="#ffe9c4" />
  <Stadium />
  <Person p={[-2.1, 0, -0.9]} h={5.3} look={haaland} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
  <Person p={[1.9, 0, -1.2]} h={5.4} look={donna} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.4 }} />
  <Football p={[0, 0.45 + Math.abs(Math.sin(t * 3.2)) * 0.5, -0.6]} />
  {t < 3.01 ? <B k={1} frame="#8fd0f2" lines={[{ t: "2 GOALS HAALAND", s: 104, c: "#8fd0f2" }, { t: "1 HOWLER DONNARUMMA", s: 88, c: "#ff6a4a" }]} /> : null}
  {t >= 3.01 ? <B k={pop(t, 3.01)} frame="#e0483e" lines={[{ t: "CITY NEARLY THREW IT AWAY", s: 72, c: "#f5f7fa" }, { t: "CITY 2-1 HULL", s: 100, c: "#ffd36a" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => {
  const head = seg(t, 5.17, 6.48), slide = seg(t, 7.95, 9.26);
  const ball: V3 = t < 7.7
    ? [lerp(-0.6, 5.0, head), lerp(4.4, 2.4, head) + Math.sin(head * Math.PI) * 0.7, -2.2]
    : [lerp(-0.4, 5.0, slide), 0.45, -2.0];
  return (<>
    <Cam t={t} keys={K(4.88, 12.0)} impacts={[[5.69, 0.09], [8.7, 0.1], [10.35, 0.09]]} /><Lights warm="#e8eef7" />
    <Stadium />
    <Person p={[-1.9, 0, -0.9]} h={5.3} look={haaland} f={f} pose={{ mood: "grin", arms: t < 7.7 ? "up" : "point", armK: 0.9, lookX: 0.5 }} />
    <Person p={[2.6, 0, -3.4]} h={5.0} look={ansah} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4 }} />
    <Football p={ball} />
    {t < 7.7 ? <B k={pop(t, 4.95)} frame="#8fd0f2" lines={[{ t: "14TH LEAGUE GOAL", s: 92, c: "#8fd0f2" }, { t: "42' HEADER", s: 100, c: "#f5f7fa" }]} /> : null}
    {t >= 7.7 && t < 10.07 ? <B k={pop(t, 7.7)} frame="#ffd36a" lines={[{ t: "NUMBER 15", s: 116, c: "#ffd36a" }, { t: "77' SLID HOME", s: 96, c: "#f5f7fa" }]} /> : null}
    {t >= 10.07 ? <B k={pop(t, 10.07)} frame="#2fd46a" lines={[{ t: "2-0", s: 140, c: "#2fd46a" }, { t: "IT LOOKED FINISHED", s: 80, c: "#f5f7fa" }]} /> : null}
  </>);
};
const S3 = ({ t, f }: Ctx) => {
  const chase = seg(t, 12.66, 16.6), rob = seg(t, 16.6, 18.43);
  const ansahX = lerp(-4.6, 0.4, chase);
  const ball: V3 = t < 16.6
    ? [1.55 + Math.sin(t * 2.1) * 0.22, 0.45, -1.5]
    : [lerp(1.55, 5.1, rob), 0.45 + Math.sin(rob * Math.PI) * 0.35, lerp(-1.5, -4.2, rob)];
  return (<>
    <Cam t={t} keys={K(12.0, 18.9)} impacts={[[12.66, 0.1], [16.6, 0.11], [18.06, 0.1]]} /><Lights warm="#ffe9c4" />
    <Stadium />
    <Person p={[1.9, 0, -1.6]} h={5.4} look={donna} f={f} pose={{ mood: t < 16.6 ? "deadpan" : "shock", arms: t < 16.6 ? "down" : "up", lookX: -0.5 }} />
    <Person p={[ansahX, 0, -1.1]} h={5.0} look={ansah} f={f} pose={{ mood: t < 16.6 ? "angry" : "grin", arms: t < 16.6 ? "point" : "up", armK: 0.9, lookX: 0.5 }} />
    <Football p={ball} />
    {t < 15.9 ? <B k={pop(t, 12.1)} frame="#e0483e" lines={[{ t: "86' THE HOWLER", s: 104, c: "#ff6a4a" }, { t: "EDGE OF HIS BOX", s: 88, c: "#f5f7fa" }]} /> : null}
    {t >= 15.9 && t < 17.83 ? <B k={pop(t, 15.9)} frame="#f0a828" lines={[{ t: "ANSAH ROBBED HIM", s: 96, c: "#ffd36a" }, { t: "DONNARUMMA DALLIED", s: 80, c: "#f5f7fa" }]} /> : null}
    {t >= 17.83 ? <B k={pop(t, 17.83)} frame="#e0483e" lines={[{ t: "EMPTY NET", s: 120, c: "#ff6a4a" }, { t: "2-1", s: 120, c: "#f5f7fa" }]} /> : null}
  </>);
};
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(18.9, 26.04)} impacts={[[19.98, 0.09], [21.51, 0.1], [23.09, 0.09]]} /><Lights warm="#e8eef7" />
  <Stadium /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[-2.0, 0, -0.9]} h={5.3} look={haaland} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
  <Person p={[1.9, 0, -1.2]} h={5.4} look={donna} f={f} pose={{ mood: "gulp", arms: "shrug", lookX: -0.3 }} />
  <Football p={[0, 0.45, -0.6]} />
  {t < 21.09 ? <B k={pop(t, 18.98)} frame="#8fd0f2" lines={[{ t: "CITY CLUNG ON", s: 104, c: "#f5f7fa" }, { t: "2-1 OVER HULL", s: 96, c: "#8fd0f2" }]} /> : null}
  {t >= 21.09 && t < 24.64 ? <B k={pop(t, 21.09)} frame="#ffd36a" lines={[{ t: "3 POINTS BEHIND ARSENAL", s: 68, c: "#f5f7fa" }, { t: "CITY 31 - ARSENAL 34", s: 80, c: "#ffd36a" }]} /> : null}
  {t >= 24.64 ? <B k={pop(t, 24.64)} frame="#e0483e" lines={[{ t: "ARSENAL", s: 116, c: "#ff6a4a" }, { t: "STILL TO PLAY", s: 100, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(26.04, 29.93)} impacts={[[26.15, 0.09], [27.59, 0.1]]} /><Lights warm="#ffe9c4" />
  <Stadium /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[-2.1, 0, -0.9]} h={5.3} look={haaland} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
  <Person p={[2.0, 0, -1.2]} h={5.4} look={donna} f={f} pose={{ mood: "worry", arms: "shrug", lookX: -0.4 }} />
  <Football p={[0, 0.45 + Math.abs(Math.sin(t * 3.2)) * 0.4, -0.6]} />
  {t < 27.59 ? <B k={pop(t, 26.1)} frame="#8fd0f2" lines={[{ t: "HAALAND CARRYING CITY?", s: 76, c: "#8fd0f2" }, { t: "15 LEAGUE GOALS", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 27.59 ? <B k={pop(t, 27.59)} frame="#e0483e" lines={[{ t: "OR DONNARUMMA", s: 96, c: "#ff6a4a" }, { t: "COSTING THEM THE TITLE?", s: 72, c: "#f5f7fa" }]} /> : null}
  {t >= 29.05 ? <group position={[0, 6.3, -5.2]} scale={[pop(t, 29.05), pop(t, 29.05), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#0c1424" fg="#ffd36a" size={170} frame="#8fd0f2" /></group> : null}
</>);

const CUTS = [0, 4.88, 12.0, 18.9, 26.04, 29.93];
export const FbV154: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0e1c30">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c1828" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#141020" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0c1828">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0e1c30" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(140,200,255,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
