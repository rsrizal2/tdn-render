// FB REEL #159 - 81' No Penalty, 83' Liverpool Winner (FB 12:00, premake 21 Dec 2026) HQ-30.
// Gakpo 37'/83', Maddison 55', Udogie/Barcola penalty waved away ~81', VAR silent, De Zerbi clear penalty. 840 frames 28.0s.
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
const gakpo: Look = { skin: "#f0c8a0", body: "#c8102e", outfit: "shirt", shirt: "#e02040", hair: "swept", hairColor: "#e8d88a", shoe: "#f5f7fa" };
const udogie: Look = { skin: "#e8b88a", body: "#f5f7fa", outfit: "shirt", shirt: "#ffffff", hair: "short", hairColor: "#2a1c12", shoe: "#0c0c12" };
const dezerbi: Look = { skin: "#8a5a34", body: "#1a1a2e", outfit: "shirt", shirt: "#23233d", hair: "short", hairColor: "#14100c", shoe: "#0c0c12" };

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
  {[-9,-3,3,9].map((x,i)=><Box key={x} p={[x,0.85,-8.6]} s={[5.6,1.5,0.15]} color={i%2?"#c8102e":"#0c2a5e"} line={1} />)}
  <Box p={[0,0.03,-3.4]} s={[13,0.04,0.2]} color="#f5f7fa" line={0} />
  <Box p={[-6.5,0.03,-1.2]} s={[0.2,0.04,4.6]} color="#f5f7fa" line={0} />
  <Box p={[6.5,0.03,-1.2]} s={[0.2,0.04,4.6]} color="#f5f7fa" line={0} />
  <Ball p={[0,0.08,-2.6]} r={0.14} color="#f5f7fa" />
  {[-7.5,7.5].map((x)=><group key={x}><Cyl p={[x,0.9,1.8]} rt={0.05} h={1.8} color="#ffd36a" line={1} /><Box p={[x+0.35,1.55,1.8]} s={[0.7,0.45,0.05]} color="#e0483e" line={1} /></group>)}
</>);
const Football = ({ p, r = 0.42 }: { p: V3; r?: number }) => (<group position={p}>
  <Ball p={[0, 0, 0]} r={r} color="#f5f7fa" />
  <Ball p={[r * 0.55, r * 0.5, r * 0.62]} r={r * 0.34} color="#1c1c22" />
  <Ball p={[-r * 0.6, -r * 0.35, r * 0.6]} r={r * 0.3} color="#1c1c22" />
</group>);

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 4.62)} impacts={[[0.1, 0.11], [1.51, 0.11], [3.23, 0.09]]} /><Lights warm="#ffe9c4" />
  <Stadium />
  <Person p={[-2.1, 0, -0.9]} h={5.3} look={gakpo} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
  <Person p={[1.9, 0, -1.2]} h={5.4} look={udogie} f={f} pose={{ mood: "angry", arms: "up", lookX: -0.4 }} />
  <Football p={[0, 0.45 + Math.abs(Math.sin(t * 3.2)) * 0.5, -0.6]} r={0.55} />
  {t < 1.51 ? <B k={1} frame="#e0483e" lines={[{ t: "81' NO PENALTY", s: 118, c: "#ff6a4a" }, { t: "SPURS DENIED", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 1.51 && t < 3.23 ? <B k={pop(t, 1.51)} frame="#c8102e" lines={[{ t: "83' LIVERPOOL WINNER", s: 88, c: "#ffd36a" }, { t: "GAKPO AGAIN", s: 100, c: "#f5f7fa" }]} /> : null}
  {t >= 3.23 ? <B k={pop(t, 3.23)} frame="#f5f7fa" lines={[{ t: "TOTTENHAM", s: 116, c: "#f5f7fa" }, { t: "ARE FURIOUS", s: 104, c: "#ff6a4a" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => {
  const a = seg(t, 5.6, 6.9), b = seg(t, 7.9, 9.0);
  const ball: V3 = t < 7.26 ? [lerp(-0.6, 5.0, a), 0.45 + Math.sin(a * Math.PI) * 0.8, -2.2] : [lerp(5.0, -4.6, b), 0.45 + Math.sin(b * Math.PI) * 1.1, -2.0];
  return (<>
    <Cam t={t} keys={K(4.62, 9.03)} impacts={[[6.27, 0.1], [8.34, 0.1]]} /><Lights warm="#e8eef7" />
    <Stadium />
    <Person p={[-1.9, 0, -0.9]} h={5.3} look={gakpo} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.5 }} />
    <Person p={[2.2, 0, -1.2]} h={5.2} look={udogie} f={f} pose={{ mood: t < 7.26 ? "worry" : "grin", arms: t < 7.26 ? "down" : "up", lookX: -0.4 }} />
    <Football p={ball} r={0.5} />
    {t < 7.26 ? <B k={pop(t, 4.7)} frame="#c8102e" lines={[{ t: "GAKPO 37'", s: 120, c: "#ff6a4a" }, { t: "LIVERPOOL AHEAD", s: 84, c: "#f5f7fa" }]} /> : null}
    {t >= 7.26 ? <B k={pop(t, 7.26)} frame="#f5f7fa" lines={[{ t: "MADDISON 55'", s: 104, c: "#f5f7fa" }, { t: "LEVELLED 1-1", s: 96, c: "#ffd36a" }]} /> : null}
  </>);
};
const S3 = ({ t, f }: Ctx) => {
  const fall = seg(t, 10.16, 11.6), slide = seg(t, 10.16, 12.4);
  const ux = lerp(-4.4, 0.2, slide);
  return (<>
    <Cam t={t} keys={K(9.03, 15.99)} impacts={[[11.18, 0.11], [13.7, 0.1], [14.69, 0.09]]} /><Lights warm="#ffe9c4" />
    <Stadium />
    <Person p={[ux, -fall * 1.1, -1.1]} h={5.4} look={udogie} f={f} pose={{ mood: "shock", arms: "up", lookX: 0.4 }} />
    <Person p={[2.4, 0, -1.4]} h={5.3} look={gakpo} f={f} pose={{ mood: "deadpan", arms: "shrug", lookX: -0.5 }} />
    <Football p={[lerp(-3.4, 3.8, slide), 0.45, -0.7]} r={0.5} />
    {t < 12.68 ? <B k={pop(t, 9.1)} frame="#e0483e" lines={[{ t: "UDOGIE DOWN", s: 112, c: "#f5f7fa" }, { t: "UNDER BARCOLA", s: 92, c: "#ff6a4a" }]} /> : null}
    {t >= 12.68 && t < 14.69 ? <B k={pop(t, 12.68)} frame="#ffd36a" lines={[{ t: "KAVANAGH WAVED IT AWAY", s: 68, c: "#f5f7fa" }, { t: "NO PENALTY", s: 112, c: "#ff6a4a" }]} /> : null}
    {t >= 14.69 ? <B k={pop(t, 14.69)} frame="#8fd0f2" lines={[{ t: "VAR", s: 140, c: "#8fd0f2" }, { t: "STAYED SILENT", s: 96, c: "#f5f7fa" }]} /> : null}
  </>);
};
const S4 = ({ t, f }: Ctx) => {
  const cross = seg(t, 16.9, 18.6);
  const ball: V3 = [lerp(-4.6, 4.9, cross), lerp(1.2, 2.6, cross) + Math.sin(cross * Math.PI) * 0.9, -2.6];
  return (<>
    <Cam t={t} keys={K(15.99, 19.82)} impacts={[[18.6, 0.12], [19.02, 0.1]]} /><Lights warm="#ffe9c4" />
    <Stadium /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
    <Person p={[2.6, 0, -1.6]} h={5.3} look={gakpo} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.3 }} />
    <Person p={[-2.4, 0, -1.0]} h={5.2} look={udogie} f={f} pose={{ mood: "shock", arms: "down", lookX: 0.5 }} />
    <Football p={ball} r={0.55} />
    {t < 18.33 ? <B k={pop(t, 16.05)} frame="#ffd36a" lines={[{ t: "TWO MINUTES LATER", s: 80, c: "#f5f7fa" }, { t: "BARCOLA CROSSED", s: 92, c: "#ffd36a" }]} /> : null}
    {t >= 18.33 ? <B k={pop(t, 18.33)} frame="#c8102e" lines={[{ t: "GAKPO HEADED THE WINNER", s: 68, c: "#f5f7fa" }, { t: "LIVERPOOL 2-1 SPURS", s: 84, c: "#ff6a4a" }]} /> : null}
  </>);
};
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(19.82, 28.0)} impacts={[[21.01, 0.1], [24.57, 0.09], [25.23, 0.1]]} /><Lights warm="#e8eef7" />
  <Stadium /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[-2.0, 0, -0.9]} h={5.3} look={dezerbi} f={f} pose={{ mood: "angry", arms: "point", armK: 0.95, lookX: 0.4 }} />
  <Person p={[2.0, 0, -1.2]} h={5.3} look={gakpo} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.3 }} />
  <Football p={[0, 0.45 + Math.abs(Math.sin(t * 3.2)) * 0.4, -0.6]} r={0.5} />
  {t < 22.82 ? <B k={pop(t, 19.9)} frame="#e0483e" lines={[{ t: "DE ZERBI: CLEAR,", s: 88, c: "#f5f7fa" }, { t: "VERY CLEAR PENALTY", s: 84, c: "#ff6a4a" }]} /> : null}
  {t >= 22.82 && t < 25.23 ? <B k={pop(t, 22.82)} frame="#ffd36a" lines={[{ t: "SPURS WAIT FOR", s: 92, c: "#f5f7fa" }, { t: "ANOTHER EXCUSE", s: 96, c: "#ffd36a" }]} /> : null}
  {t >= 25.23 ? <B k={pop(t, 25.23)} frame="#f5f7fa" lines={[{ t: "CLEAR PENALTY ROBBED?", s: 76, c: "#ff6a4a" }, { t: "OR FAIR PLAY ON?", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 27.2 ? <group position={[0, 6.3, -5.2]} scale={[pop(t, 27.2), pop(t, 27.2), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#0c1424" fg="#ffd36a" size={170} frame="#c8102e" /></group> : null}
</>);

const CUTS = [0, 4.62, 9.03, 15.99, 19.82, 28.0];
export const FbV159: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1c0a12">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c1828" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#141020" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1c0a12" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0c1828">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,160,140,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
