// FB REEL #157 Arlovski robbed by 1 point HQ-30 20 Dec 2026, 836 frames 27.85s. Was: FB156 - "Lazio 6-2 Frosinone: 42 Points, Still Unbeaten" HQ-30, 20 Dec 2026. SuperSport + SoloScore/Vava 18 Dec: Frosinone 2-6 Lazio, 42 pts/16, 13W3D0L, only unbeaten in Europe top five leagues (Vava), Rovella brace 46/55 after nearly 100 apps without Lazio goal, 30-yard second. 1011 frames 33.69s.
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



const arlov: Look = { skin: "#e8b88a", body: "#c0392b", outfit: "shirt", shirt: "#e0483e", hair: "none", hairColor: "#1c1c22", shoe: "#f5f7fa" };
const demoor: Look = { skin: "#8a5a34", body: "#24304f", outfit: "shirt", shirt: "#2a3a5e", hair: "short", hairColor: "#14100c", shoe: "#ffd36a" };
const ref: Look = { skin: "#c98f5f", body: "#f5f7fa", outfit: "shirt", shirt: "#e8ecf2", hair: "short", hairColor: "#3a2a1a", shoe: "#14100c" };

// Arena: tiered stands, crowd, floodlights. Generic toon, no logos.
const Arena = () => (<>
  <Box p={[0, 5.2, -12.4]} s={[36, 10.4, 0.6]} color="#1a1226" line={1} />
  {[2.2, 4.4, 6.6, 8.8].map((y, r) => <group key={y}>
    <Box p={[0, y, -11.9 + r * 0.12]} s={[34, 1.7, 0.35]} color={r % 2 ? "#2a1e42" : "#382a56"} line={0} />
    {[-14,-9,-4,1,6,11].map((x, i) => <Ball key={x} p={[x + (r % 2 ? 1.2 : 0), y + 0.25, -11.55 + r * 0.12]} r={0.42} color={["#ffd36a","#f5f7fa","#e0483e","#e8b88a"][(i + r) % 4]} s={[1,1,0.5]} />)}
  </group>)}
  {[-12.5, 12.5].map((x) => <group key={x}>
    <Cyl p={[x, 7.5, -10.8]} rt={0.16} h={9} color="#8a93a8" line={1} />
    <Box p={[x, 12.3, -10.8]} s={[3.4, 1.5, 0.3]} color="#2a3448" line={1} />
    {[-1.1, 0, 1.1].map((dx) => <Ball key={dx} p={[x + dx, 12.3, -10.55]} r={0.42} color="#fff6d8" s={[1,1,0.4]} />)}
    <Glow p={[x, 12.3, -10.2]} r={2.6} color="#fff2c4" o={0.8} />
  </group>)}
</>);
// Boxing ring: canvas platform, corner posts, 3 rope lines each side.
const Ring = ({ sag = 0 }: { sag?: number }) => (<>
  <Floor kind="plank" a="#241a38" b="#1c142c" unit={2.2} w={58} d={48} />
  <Box p={[0, 0.35, -2.6]} s={[15.5, 0.7, 11]} color="#3a4a72" line={1} />
  <Box p={[0, 0.72, -2.6]} s={[14.6, 0.06, 10.1]} color="#8fa3c8" line={0} />
  <Ball p={[0, 0.78, -2.6]} r={1.9} color="#c0392b" s={[1, 0.04, 1]} />
  {[[-7.2,-7.4],[7.2,-7.4],[-7.2,2.2],[7.2,2.2]].map(([x,z],i) => <group key={i}>
    <Cyl p={[x, 2.6, z]} rt={0.22} h={3.8} color={i%2 ? "#24304f" : "#c0392b"} line={1} />
    <Box p={[x, 3.9, z]} s={[0.85, 1.5, 0.85]} color={i%2 ? "#2a3a5e" : "#e0483e"} line={1} />
  </group>)}
  {[1.9, 2.9, 3.9].map((y, ri) => <group key={y}>
    <Cyl p={[0, y - (ri===1 ? sag : 0), -7.4]} rt={0.09} h={14.4} color={["#e0483e","#f5f7fa","#3a6ad8"][ri]} line={0} rot={[0, 0, Math.PI/2]} />
    <Cyl p={[-7.2, y, -2.6]} rt={0.09} h={9.6} color={["#e0483e","#f5f7fa","#3a6ad8"][ri]} line={0} rot={[Math.PI/2, 0, 0]} />
    <Cyl p={[7.2, y, -2.6]} rt={0.09} h={9.6} color={["#e0483e","#f5f7fa","#3a6ad8"][ri]} line={0} rot={[Math.PI/2, 0, 0]} />
  </group>)}
</>);
// Hero belt: gold plates on strap, foreground.
const Belt = ({ p, spin = 0 }: { p: V3; spin?: number }) => (
  <group position={p} rotation={[0.25, spin, -0.15]}>
    <Box p={[0, 0, 0]} s={[4.6, 1.15, 0.28]} color="#5a1a14" line={1} />
    <Ball p={[0, 0, 0.22]} r={0.95} color="#ffd36a" s={[1.25, 1, 0.35]} />
    <Ball p={[0, 0, 0.42]} r={0.5} color="#c9a227" s={[1.25, 1, 0.35]} />
    {[-1.7, 1.7].map((x) => <Ball key={x} p={[x, 0, 0.2]} r={0.55} color="#ffd36a" s={[1, 1, 0.35]} />)}
    <Glow p={[0, 0, 0.7]} r={1.8} color="#ffd36a" o={0.55} />
  </group>
);
// Hero glove foreground.
const Glove = ({ p, c = "#e0483e", bob = 0 }: { p: V3; c?: string; bob?: number }) => (
  <group position={[p[0], p[1] + bob, p[2]]} rotation={[0, 0, -0.3]}>
    <Ball p={[0, 0, 0]} r={1.05} color={c} s={[1, 1.15, 1]} />
    <Ball p={[0.75, -0.35, 0.35]} r={0.42} color={c} />
    <Box p={[0, -1.15, 0]} s={[1.15, 0.65, 1.15]} color="#f5f7fa" line={1} />
  </group>
);
const B = ({ k, frame, lines, y = 10.35 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#160f26" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const K = (a: number, b: number, x0 = 0, x1 = 0): Key[] => [{ t: a, pos: [x0, 4.8, 11.8], look: [0, 4.4, -6], fov: 60 }, { t: b, pos: [x1, 4.3, 10.0], look: [0, 4.4, -6], fov: 57 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 4.28, -1.6, 0.6)} impacts={[[0.1, 0.12], [2.94, 0.1]]} /><Lights warm="#fff2c4" />
  <Ring /><Arena />
  <Glove p={[-3.9, 2.2, 1.8]} bob={Math.sin(t * 3) * 0.22} />
  <Person p={[0.4, 0.75, -2.2]} h={5.4} look={arlov} f={f} pose={{ mood: "nerv", arms: "point", armK: 0.9, lookX: 0.2 }} />
  <Person p={[3.8, 0.75, -3.2]} h={5.0} look={demoor} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.4 }} />
  {t < 2.94 ? <B k={1} frame="#e0483e" lines={[{ t: "47 YEARS OLD", s: 110, c: "#ffd36a" }, { t: "ANDREI ARLOVSKI", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 2.94 ? <B k={pop(t, 2.94)} frame="#ffd36a" lines={[{ t: "ROBBED BY", s: 96, c: "#f5f7fa" }, { t: "1 POINT?", s: 118, c: "#e0483e" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(4.28, 12.72, 1.8, -0.8)} impacts={[[4.4, 0.09], [8.85, 0.1]]} /><Lights warm="#e8f2ff" />
  <Ring /><Arena />
  <Belt p={[3.1, 1.7, 0.8]} spin={Math.sin(t * 1.4) * 0.35} />
  <Person p={[-2.0, 0.75, -2.2]} h={5.4} look={arlov} f={f} pose={{ mood: "nerv", arms: "down", lookX: 0.4 }} />
  <Person p={[1.5, 0.75, -2.6]} h={5.0} look={demoor} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.4 }} />
  {t < 8.85 ? <B k={pop(t, 4.35)} frame="#3a6ad8" lines={[{ t: "NASHVILLE", s: 96, c: "#9fd8f2" }, { t: "SPLIT DECISION LOSS", s: 72, c: "#f5f7fa" }]} /> : null}
  {t >= 8.85 ? <B k={pop(t, 8.85)} frame="#ffd36a" lines={[{ t: "76-74, 76-74", s: 96, c: "#ffd36a" }, { t: "74-76", s: 110, c: "#e0483e" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => {
  const lean = seg(t, 14.05, 15.2);
  return (<>
  <Cam t={t} keys={K(12.72, 18.02, -2.0, 1.2)} impacts={[[12.85, 0.1], [14.05, 0.13], [17.55, 0.1]]} /><Lights warm="#fff2c4" />
  <Ring sag={lean * 0.45} /><Arena />
  <Glove p={[lerp(-4.6, -2.2, lean), 3.4, -0.4]} bob={Math.sin(t * 4) * 0.12} />
  <Person p={[-2.7, 0.75, -2.4]} h={5.4} look={arlov} f={f} pose={{ mood: "grin", arms: "point", armK: 1, lookX: 0.4 }} />
  <group position={[lerp(1.6, 3.4, lean), 0.75, -4.6]} rotation={[lean * -0.28, 0, lean * 0.18]}>
    <Person p={[0, 0, 0]} h={5.0} look={demoor} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  </group>
  {t < 15.6 ? <B k={pop(t, 12.8)} frame="#e0483e" lines={[{ t: "ROUND 2: ROCKED!", s: 92, c: "#ffd36a" }, { t: "INTO THE ROPES", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 15.6 ? <B k={pop(t, 15.6)} frame="#ffd36a" lines={[{ t: "ROPES HELD HIM UP", s: 76, c: "#f5f7fa" }, { t: "NO KNOCKDOWN CALLED", s: 70, c: "#e0483e" }]} /> : null}
</>); };
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(18.02, 21.94, 0.8, -1.2)} impacts={[[18.15, 0.1], [19.55, 0.12]]} /><Lights warm="#ffe9c4" />
  <Ring /><Arena />
  <Person p={[-2.4, 0.75, -2.4]} h={5.4} look={arlov} f={f} pose={{ mood: "nerv", arms: "down", lookX: 0.3 }} />
  <Person p={[0.6, 0.75, -2.0]} h={5.1} look={ref} f={f} pose={{ mood: "nerv", arms: "point", armK: 1, lookX: -0.4 }} />
  <Person p={[3.6, 0.75, -3.4]} h={5.0} look={demoor} f={f} pose={{ mood: "grin", arms: "down", lookX: -0.3 }} />
  <B k={pop(t, 18.1)} frame="#e0483e" lines={[{ t: "INSTEAD: DOCKED", s: 88, c: "#f5f7fa" }, { t: "-1 POINT!", s: 118, c: "#e0483e" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(21.94, 25.9, -1.6, 0.8)} impacts={[[22.05, 0.09], [24.4, 0.1]]} /><Lights warm="#e8f2ff" />
  <Ring /><Arena />
  <Belt p={[0, 6.0, -3.6]} spin={Math.sin(t * 1.2) * 0.3} />
  <Person p={[-2.6, 0.75, -2.4]} h={5.4} look={arlov} f={f} pose={{ mood: "nerv", arms: "down", lookX: 0.3 }} />
  <Person p={[2.2, 0.75, -2.4]} h={5.1} look={demoor} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.3 }} />
  {t < 24.4 ? <B k={pop(t, 22.0)} frame="#ffd36a" lines={[{ t: "DEMOOR KEPT", s: 88, c: "#f5f7fa" }, { t: "THE MISFITS BELT", s: 80, c: "#ffd36a" }]} /> : null}
  {t >= 24.4 ? <B k={pop(t, 24.4)} frame="#3a6ad8" lines={[{ t: "THEN: VACATES IT", s: 84, c: "#9fd8f2" }, { t: "TURNS PRO", s: 96, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(25.9, 27.85, 1.4, 0)} impacts={[[26.0, 0.11]]} /><Lights warm="#fff2c4" />
  <Ring /><Arena /><Stars p={[0, 13.5, -12]} s={[26, 7]} t={t} />
  <Glove p={[-3.8, 2.1, 1.6]} bob={Math.sin(t * 3) * 0.2} />
  <Glove p={[3.8, 2.1, 1.6]} c="#3a6ad8" bob={Math.cos(t * 3) * 0.2} />
  <Person p={[-1.4, 0.75, -2.4]} h={5.4} look={arlov} f={f} pose={{ mood: "nerv", arms: "point", armK: 0.9, lookX: 0.3 }} />
  <Person p={[1.8, 0.75, -2.6]} h={5.0} look={demoor} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.3 }} />
  <B k={pop(t, 25.95)} frame="#ffd36a" lines={[{ t: "ROBBED?", s: 110, c: "#e0483e" }, { t: "OR BEATEN FAIR?", s: 84, c: "#ffd36a" }]} />
  {t >= 27.0 ? <group position={[0, 6.2, -5.2]} scale={[pop(t, 27.0), pop(t, 27.0), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#160f26" fg="#ffd36a" size={170} frame="#e0483e" /></group> : null}
</>);

const CUTS = [0, 4.28, 12.72, 18.02, 21.94, 25.9, 27.85];
export const FbV157: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1a1226">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#160f26" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1a1226" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#160f26">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1a1226" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#160f26" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,120,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
