// FB REEL #161 - "20th. Bottom at Christmas: Man United Last" FB 22:00 premake 21 Dec 2026 HQ-30.
// SWAP from Josh Allen (84) after FT verified: Arsenal 3-2 Man United (Tzolis 7, Hincapie 32, Fernandes pen 45+4,
// Havertz 49, Fernandes 53), United bottom at Christmas. Times + NBC + USA Today + Sportradar final. 803 frames 26.77s.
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

// Generic toon stand-ins, no real likenesses. Arsenal red, United away blue.
const gunner: Look = { skin: "#e8b88a", body: "#c0392b", outfit: "shirt", shirt: "#e0483e", hair: "short", hairColor: "#2a1c12", shoe: "#f5f7fa" };
const fern: Look = { skin: "#f0c8a0", body: "#1e3a8a", outfit: "shirt", shirt: "#2a4ac8", hair: "short", hairColor: "#14100c", shoe: "#ffd36a" };
const keeper: Look = { skin: "#8a5a34", body: "#14243e", outfit: "shirt", shirt: "#1e4a3a", hair: "short", hairColor: "#14100c", shoe: "#0c0c12" };

// Night stadium: stands, crowd rows, floodlights, striped pitch, goal right.
// Christmas tree hero prop left foreground for depth.
const Tree = ({ x = -5.6, z = -3.2 }: { x?: number; z?: number }) => (<group position={[x, 0, z]}>
  <Cyl p={[0, 0.5, 0]} rt={0.28} h={1.0} color="#6a4226" line={1} />
  {[1.7, 2.9, 4.0].map((y, i) => <Cyl key={y} p={[0, y, 0]} rt={1.55 - i * 0.42} h={1.9} color={i % 2 ? "#1e7a46" : "#259a56"} line={1} />)}
  <Ball p={[0, 5.15, 0]} r={0.34} color="#ffd36a" />
  {[[-0.8, 1.9], [0.7, 2.5], [-0.5, 3.3], [0.45, 3.9], [0, 2.9]].map(([dx, y], i) =>
    <Ball key={i} p={[dx, y, 0.95 - Math.abs(dx) * 0.3]} r={0.17} color={["#e0483e", "#ffd36a", "#8fd0f2", "#ff8ac2", "#f5f7fa"][i]} />)}
  <Glow p={[0, 3.2, 0.6]} r={2.2} color="#ffe9a8" o={0.35} />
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
  <Cam t={t} keys={K(0, 4.75)} impacts={[[0.1, 0.12], [1.33, 0.1], [3.44, 0.09]]} /><Lights warm="#ffe9c4" />
  <Stadium /><Tree /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[1.6, 0, -0.9]} h={5.6} look={fern} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.3 }} />
  <Person p={[-2.2, 0, -1.6]} h={5.2} look={gunner} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.4 }} />
  <Football p={[0.2, 0.45 + Math.abs(Math.sin(t * 3.2)) * 0.4, -0.5]} />
  {t < 1.96 ? <B k={1} frame="#e0483e" lines={[{ t: "20TH", s: 150, c: "#ff6a4a" }, { t: "BOTTOM AT CHRISTMAS", s: 76, c: "#f5f7fa" }]} /> : null}
  {t >= 1.96 ? <B k={pop(t, 1.96)} frame="#ffd36a" lines={[{ t: "MAN UNITED", s: 110, c: "#ffd36a" }, { t: "OFFICIALLY LAST", s: 92, c: "#ff6a4a" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => {
  const g1 = seg(t, 7.31, 8.4), g2 = seg(t, 8.7, 9.8), g3 = seg(t, 10.19, 11.2);
  const ball: V3 = t < 8.7 ? [lerp(-1.8, 5.0, g1), lerp(1.2, 2.6, g1) + Math.sin(g1 * Math.PI) * 0.8, -2.4]
    : t < 10.19 ? [lerp(-1.8, 5.0, g2), lerp(3.4, 2.2, g2), -2.6]
    : [lerp(-1.8, 5.0, g3), 0.6 + Math.sin(g3 * Math.PI) * 0.5, -2.2];
  return (<>
    <Cam t={t} keys={K(4.75, 11.48)} impacts={[[5.41, 0.1], [7.91, 0.1], [9.49, 0.1], [10.68, 0.1]]} /><Lights warm="#e8eef7" />
    <Stadium /><Tree x={5.9} z={-5.5} />
    <Person p={[-2.0, 0, -1.0]} h={5.5} look={gunner} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.5 }} />
    <Person p={[2.4, 0, -1.4]} h={5.4} look={fern} f={f} pose={{ mood: "shock", arms: "down", lookX: 0.4 }} />
    <Football p={ball} r={0.5} />
    {t < 7.31 ? <B k={pop(t, 4.82)} frame="#e0483e" lines={[{ t: "ARSENAL 3-2 UNITED", s: 88, c: "#f5f7fa" }, { t: "FIVE-GOAL THRILLER", s: 84, c: "#ffd36a" }]} /> : null}
    {t >= 7.31 && t < 8.7 ? <B k={pop(t, 7.31)} frame="#ffd36a" lines={[{ t: "TZOLIS 7'", s: 120, c: "#ffd36a" }, { t: "1-0", s: 110, c: "#f5f7fa" }]} /> : null}
    {t >= 8.7 && t < 10.19 ? <B k={pop(t, 8.7)} frame="#ffd36a" lines={[{ t: "HINCAPIE 32'", s: 104, c: "#ffd36a" }, { t: "2-0", s: 110, c: "#f5f7fa" }]} /> : null}
    {t >= 10.19 ? <B k={pop(t, 10.19)} frame="#e0483e" lines={[{ t: "HAVERTZ 49'", s: 108, c: "#ff6a4a" }, { t: "3-1", s: 110, c: "#f5f7fa" }]} /> : null}
  </>);
};
const S3 = ({ t, f }: Ctx) => {
  const shot = seg(t, 12.18, 13.6);
  const ball: V3 = [lerp(-0.6, 5.0, shot), 0.5 + Math.sin(shot * Math.PI) * 1.1, lerp(-1.2, -4.0, shot)];
  return (<>
    <Cam t={t} keys={K(11.48, 16.2)} impacts={[[12.18, 0.1], [13.57, 0.09], [15.63, 0.11]]} /><Lights warm="#ffe9c4" />
    <Stadium /><Tree />
    <Person p={[-1.9, 0, -1.0]} h={5.6} look={fern} f={f} pose={{ mood: t < 15.36 ? "angry" : "gulp", arms: t < 15.36 ? "point" : "shrug", armK: 0.9, lookX: 0.5 }} />
    <Person p={[2.5, 0, -3.2]} h={5.0} look={keeper} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4 }} />
    <Football p={ball} r={0.5} />
    {t < 13.57 ? <B k={pop(t, 11.55)} frame="#8fd0f2" lines={[{ t: "FERNANDES x2", s: 116, c: "#8fd0f2" }, { t: "DRAGGED UNITED BACK", s: 72, c: "#f5f7fa" }]} /> : null}
    {t >= 13.57 ? <B k={pop(t, 13.57)} frame="#e0483e" lines={[{ t: "3-2", s: 140, c: "#ffd36a" }, { t: "STILL NOT ENOUGH", s: 84, c: "#ff6a4a" }]} /> : null}
  </>);
};
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(16.2, 20.99)} impacts={[[16.37, 0.11], [18.48, 0.1], [19.76, 0.09]]} /><Lights warm="#e8eef7" />
  <Stadium /><Tree x={5.9} z={-5.5} /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[0.2, 0, -0.9]} h={5.7} look={fern} f={f} pose={{ mood: "gulp", arms: "shrug", lookX: 0 }} />
  <Football p={[-2.6, 0.45, -0.6]} />
  {t < 18.48 ? <B k={pop(t, 16.27)} frame="#ffd36a" lines={[{ t: "ONLY 4 TEAMS", s: 118, c: "#ffd36a" }, { t: "IN PREMIER LEAGUE HISTORY", s: 62, c: "#f5f7fa" }]} /> : null}
  {t >= 18.48 ? <B k={pop(t, 18.48)} frame="#e0483e" lines={[{ t: "BOTTOM AT CHRISTMAS", s: 76, c: "#ff6a4a" }, { t: "AND SURVIVED", s: 104, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(20.99, 26.77)} impacts={[[21.47, 0.1], [24.16, 0.1], [25.81, 0.11]]} /><Lights warm="#ffe9c4" />
  <Stadium /><Tree /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[-2.1, 0, -1.0]} h={5.4} look={gunner} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
  <Person p={[2.0, 0, -1.1]} h={5.5} look={fern} f={f} pose={{ mood: "gulp", arms: "shrug", lookX: -0.3 }} />
  <Football p={[0, 0.45 + Math.abs(Math.sin(t * 3.2)) * 0.4, -0.6]} />
  {t < 22.94 ? <B k={pop(t, 21.06)} frame="#e0483e" lines={[{ t: "ARSENAL TOP", s: 108, c: "#f5f7fa" }, { t: "6 POINTS CLEAR", s: 96, c: "#ffd36a" }]} /> : null}
  {t >= 22.94 && t < 25.85 ? <B k={pop(t, 22.94)} frame="#ffd36a" lines={[{ t: "ROCK BOTTOM?", s: 104, c: "#ffd36a" }, { t: "OR GOING DOWN?", s: 96, c: "#ff6a4a" }]} /> : null}
  {t >= 25.9 ? <group position={[0, 6.3, -5.2]} scale={[Math.min(pop(t, 25.9), 1), Math.min(pop(t, 25.9), 1), 1]}><Sign p={[0, 0, 0]} s={[8.8, 1.8]} text="THE DAILY TOON NEWS" bg="#0c1424" fg="#ffd36a" size={170} frame="#e0483e" /></group> : null}
</>);

const CUTS = [0, 4.75, 11.48, 16.2, 20.99, 26.77];
export const FbV161: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0e1c30">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c1828" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#141020" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0c1828">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0e1c30" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,140,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
