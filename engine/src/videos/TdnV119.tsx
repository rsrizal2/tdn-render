// TDN v119 — 16.1 BILLION MILES: VOYAGER 1 PHONED HOME.
// NASA/JPL 22 Dec 2026: science data back, first reached Deep Space Network 19 Dec after command 17 Dec;
// stopped science+engineering 14 Nov (carrier only), engineering back 8 Dec, 1981 documentation (45y) guided fix;
// just over 1 light-day (~16.1B mi), full memory readouts 2 of 3 computers, clock fix early 2027;
// launched 1977, ~38,000 mph, interstellar since 2012. Corroborated MyNewsLA + Voyager Files. 720x1280 30fps native, 1856f.
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Globe, Crown, Curtain, SpotCone } from "../style/extra";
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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.32) contrast(1.07) brightness(1.02)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
      <ThreeCanvas width={720} height={1280} camera={{ fov: 60, position: [0, 2, 8], near: 0.1, far: 200 }} gl={{ antialias: true }}>
        <color attach="background" args={[bg]} />{children({ t, f })}
      </ThreeCanvas>
      {!first && trans === "flash" ? <AbsoluteFill style={{ background: "#fff", opacity: 1 - clamp(f / 7) }} /> : null}
    </AbsoluteFill>
  );
};
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#ffd36a" }) => (
  <CanvasPlane p={p} s={[w, w * 0.36]} px={[1024, 369]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { let s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; while (c.measureText(l.t).width > W - 70 && s > 28) { s -= 4; c.font = `900 ${s}px Inter, Arial`; } c.fillText(l.t, W / 2, y + (l.s ?? 92) / 2); y += l.s ?? 92; }
  }} />
);


const engA: Look = { skin: "#8a5a3a", body: "#2456c8", outfit: "shirt", hair: "short", hairColor: "#111111", shoe: "#f5f7fa" };
const engB: Look = { skin: "#e8b98d", body: "#e5233a", outfit: "shirt", hair: "short", hairColor: "#444444", shoe: "#101828" };
const engC: Look = { skin: "#d9a06a", body: "#2fd46a", outfit: "shirt", hair: "short", hairColor: "#23232e", shoe: "#ffd36a" };
const camA = (a: number, b: number): Key[] => [{ t: a, pos: [-1.2, 5.2, 16.5], look: [0, 4.2, -6], fov: 60 }, { t: b, pos: [0.9, 4.4, 13.8], look: [0, 4.0, -6], fov: 56 }];
const camB = (a: number, b: number): Key[] => [{ t: a, pos: [1.4, 6.4, 17], look: [0, 3.8, -6], fov: 62 }, { t: b, pos: [-0.8, 4.6, 14], look: [0, 4.0, -6], fov: 57 }];
const camC = (a: number, b: number): Key[] => [{ t: a, pos: [0, 3.4, 15], look: [0, 4.6, -6], fov: 58 }, { t: b, pos: [0, 5.8, 16.8], look: [0, 4.2, -6], fov: 61 }];
/* deep space world: starfield depth, nebula glow, distant planets, dark floor */
const Space = ({ wall, glow, t }: { wall: string; glow: string; t: number }) => (<>
  <Floor kind="carpet" a="#0a0f24" b="#070b1a" unit={2.6} w={60} d={52} />
  <Box p={[0, 6.2, -11]} s={[28, 12.4, 0.4]} color={wall} line={0} />
  <Glow p={[-4, 9, -10]} r={4.6} color={glow} o={0.30} />
  <Glow p={[5, 3, -10]} r={3.4} color="#7a4a8c" o={0.22} />
  {Array.from({ length: 42 }, (_, i) => {
    const x = -10 + ((i * 37) % 20), y = 0.6 + ((i * 53) % 120) / 10, z = -10.75;
    const tw = 0.10 + 0.08 * Math.abs(Math.sin(t * 2.2 + i * 1.7));
    return <Ball key={i} p={[x, y, z]} r={tw} color={i % 5 === 0 ? "#ffd36a" : "#dfeaff"} />;
  })}
  <Ball p={[-8.2, 10.6, -9.8]} r={0.85} color="#8a5a8c" />
  <Ball p={[8.4, 8.8, -9.8]} r={0.6} color="#2456c8" />
  <SpotCone p={[-5.5, 12.6, -7]} h={9} r={3.2} color="#cfe4ff" o={0.08} rot={[0, 0, -0.35]} />
  <SpotCone p={[5.5, 12.6, -7]} h={9} r={3.2} color="#ffe9c9" o={0.08} rot={[0, 0, 0.35]} />
</>);
/* ground station world for Earth-side scenes */
const Station = ({ wall, glow, t }: { wall: string; glow: string; t: number }) => (<>
  <Floor kind="carpet" a="#1c2a44" b="#141f33" unit={2.6} w={60} d={52} />
  <Box p={[0, 6.2, -11]} s={[28, 12.4, 0.4]} color={wall} line={0} />
  <Glow p={[0, 9.4, -10]} r={4.4} color={glow} o={0.26} />
  {Array.from({ length: 26 }, (_, i) => <Ball key={i} p={[-10 + ((i * 41) % 20), 7 + ((i * 29) % 55) / 10, -10.4]} r={0.09 + 0.05 * Math.abs(Math.sin(t * 2 + i))} color="#dfeaff" />)}
  <Box p={[0, 0.25, -4.5]} s={[16, 0.5, 7]} color="#2a3a58" line={1} />
  {[-7.6, 7.6].map((x, i) => (<group key={i}><Box p={[x, 3.4, -9.6]} s={[1.7, 6.8, 1.0]} color="#101828" line={1} />
    {Array.from({ length: 5 }, (_, j) => <Ball key={j} p={[x, 1.4 + j * 1.25, -9.0]} r={0.19} color={(j + Math.floor(t * 3)) % 2 ? "#8ae8ff" : "#ffd36a"} />)}</group>))}
</>);
const TopBoard = ({ k, bg, frame, lines }: { k: number; bg: string; frame: string; lines: { t: string; s?: number; c?: string }[] }) => (
  <group position={[0, 11.5, -10.4]} scale={[Math.max(k, 0.01), Math.max(k, 0.01), 1]}><Board p={[0, 0, 0]} w={11.8} bg={bg} frame={frame} lines={lines} /></group>
);
/* Voyager hero: big dish, gold bus, RTG boom, magnetometer boom, science platform */
const Voyager = ({ x = 0, y = 4.6, z = -5.6, sc = 1, t = 0, dim = false }: { x?: number; y?: number; z?: number; sc?: number; t?: number; dim?: boolean }) => (
  <group position={[x, y + Math.sin(t * 1.4) * 0.12, z]} scale={[sc, sc, sc]} rotation={[0, Math.sin(t * 0.5) * 0.10, -0.05]}>
    <group position={[0, 0.55, 0]} rotation={[1.15, 0, 0]}><Cyl p={[0, 0, 0]} rt={2.75} rb={0.45} h={1.0} color={dim ? "#8a94a8" : "#f5f7fa"} line={2} /></group>
    <Ball p={[0, 0.55, 0.42]} r={2.05} s={[1, 1, 0.16]} color={dim ? "#6a768c" : "#c9d4e8"} />
    <Ball p={[0, 0.55, 0.55]} r={1.25} s={[1, 1, 0.16]} color={dim ? "#8a94a8" : "#e8eef8"} />
    {[0, 1, 2, 3, 4, 5].map((i) => <Box key={i} p={[Math.cos(i * Math.PI / 3) * 1.55, 0.55 + Math.sin(i * Math.PI / 3) * 1.55, 0.62]} s={[0.09, 1.9, 0.05]} color="#8a94a8" line={0} />)}
    <Cyl p={[0, 0.7, 0.85]} rt={0.30} rb={0.30} h={0.7} color="#101828" line={1} />
    {[0, 1, 2].map((i) => <Box key={i} p={[Math.cos(i * 2.1) * 1.15, 0.55 + Math.sin(i * 2.1) * 1.15, 0.7]} s={[0.10, 2.3, 0.10]} color="#2a3448" line={0} />)}
    <Box p={[0, -2.35, 0.1]} s={[2.5, 1.5, 1.7]} color={dim ? "#8a6a2e" : "#d9a441"} line={2} />
    {[-0.8, 0, 0.8].map((px, i) => <Box key={i} p={[px, -2.35, 0.98]} s={[0.68, 1.25, 0.06]} color={i === 1 ? "#b87f24" : "#e8bc5a"} line={1} />)}
    <group position={[-2.9, -2.3, -0.4]} rotation={[0, 0, 0.65]}>
      <Box p={[0, 0, 0]} s={[0.16, 3.6, 0.16]} color="#2a3448" line={0} />
      {[-1.5, -0.5, 0.5].map((py, i) => <Cyl key={i} p={[0, py - 0.6, 0]} rt={0.34} rb={0.34} h={0.85} color="#3a3a4a" line={1} />)}
    </group>
    <group position={[3.1, -1.1, -0.5]} rotation={[0, 0, -1.05]}>
      <Box p={[0, 0, 0]} s={[0.11, 4.6, 0.11]} color="#8a94a8" line={0} />
      <Ball p={[0, 2.4, 0]} r={0.22} color="#8ae8ff" />
    </group>
    <Box p={[1.9, -2.5, -0.3]} s={[1.5, 0.8, 0.9]} color="#101828" line={1} />
    <Ball p={[1.9, -2.5, 0.22]} r={0.26} color="#8ae8ff" />
    <Ball p={[0, 2.95, 0.3]} r={0.17} color={Math.sin(t * 5) > 0 ? "#ff5a5a" : "#7a1020"} />
  </group>
);
/* Earth hero with continents */
const Earth = ({ p, r = 1.7, t = 0 }: { p: V3; r?: number; t?: number }) => (
  <group position={p} rotation={[0, t * 0.35, 0.12]}>
    <Ball p={[0, 0, 0]} r={r} color="#1d6fd1" />
    <Ball p={[-r * 0.45, r * 0.35, r * 0.82]} r={r * 0.38} s={[1, 0.8, 0.45]} color="#2fd46a" />
    <Ball p={[r * 0.5, -r * 0.3, r * 0.8]} r={r * 0.32} s={[0.9, 1.1, 0.45]} color="#2fae5a" />
    <Ball p={[r * 0.1, r * 0.75, r * 0.7]} r={r * 0.24} s={[1.3, 0.6, 0.4]} color="#f5f7fa" />
    <Ball p={[-r * 0.2, -r * 0.65, r * 0.72]} r={r * 0.2} s={[1.4, 0.55, 0.4]} color="#eaf6ff" />
  </group>
);
/* Deep Space Network dish */
const Dsn = ({ x = 0, z = -6.2, sc = 1, t = 0 }: { x?: number; z?: number; sc?: number; t?: number }) => (
  <group position={[x, 0, z]} scale={[sc, sc, sc]}>
    <Box p={[0, 1.5, 0]} s={[1.6, 3.0, 1.6]} color="#2a3448" line={2} />
    <Box p={[0, 0.35, 0]} s={[3.4, 0.7, 2.6]} color="#101828" line={1} />
    <group position={[0, 4.6, 0]} rotation={[0.85 + Math.sin(t * 0.7) * 0.06, 0, 0]}>
      <Cyl p={[0, 0, 0]} rt={3.1} rb={0.5} h={1.1} color="#f5f7fa" line={2} />
    </group>
    <Cyl p={[0, 5.15, 0.85]} rt={0.22} rb={0.22} h={0.8} color="#101828" line={1} />
    <Ball p={[0, 5.6, 0.95]} r={0.20} color={Math.sin(t * 5) > 0 ? "#2fd46a" : "#0b5a2a"} />
  </group>
);
/* moving signal packets along a straight path */
const Beam = ({ a, b, t, col = "#8ae8ff", n = 6, speed = 0.55 }: { a: V3; b: V3; t: number; col?: string; n?: number; speed?: number }) => (<>
  {Array.from({ length: n }, (_, i) => {
    const k = ((t * speed + i / n) % 1 + 1) % 1;
    return <Ball key={i} p={[lerp(a[0], b[0], k), lerp(a[1], b[1], k) + Math.sin(k * 12 + t * 4) * 0.14, lerp(a[2], b[2], k)]} r={0.14 + 0.10 * Math.sin(k * Math.PI)} color={col} />;
  })}
</>);
const S1 = ({ t, f }: Ctx) => { const bK = seg(t, 0, 0.35, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(0, 10.97)} impacts={[[0.15, 0.11], [3.4, 0.08], [7.4, 0.09]]} /><Lights warm="#cfe4ff" />
  <Space wall="#060a1e" glow="#2456c8" t={t} />
  <Voyager t={t} sc={1.12} y={4.9} />
  <Earth p={[-5.6, 1.9, -4.2]} r={1.25} t={t} />
  <Beam a={[-0.6, 5.4, -4.6]} b={[-5.0, 2.5, -4.2]} t={t} col="#ffd36a" />
  <TopBoard k={bK} bg="#060a1e" frame="#ffd36a" lines={[{ t: "16.1 BILLION MILES", s: 104, c: "#ffd36a" }, { t: "VOYAGER 1 PHONED HOME", s: 66, c: "#ffffff" }]} />
</>); };
const S2 = ({ t, f }: Ctx) => { const bK = seg(t, 11.15, 11.7, Easing.out(Easing.back(1.7))); const sK = seg(t, 14.9, 15.45, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(10.97, 16.79)} impacts={[[11.2, 0.09], [15.1, 0.08]]} /><Lights warm="#9ab4d8" />
  <Space wall="#0a0a18" glow="#3a3a5c" t={t} />
  <Voyager t={t} sc={1.05} y={4.7} dim />
  <Beam a={[-0.6, 5.2, -4.6]} b={[-6.2, 2.2, -4.2]} t={t} col="#5a6a8a" n={3} speed={0.3} />
  {t < 14.9 ? <TopBoard k={bK} bg="#0a0a18" frame="#e5233a" lines={[{ t: "NOV 14: IT WENT SILENT", s: 84, c: "#ff8a9a" }, { t: "SCIENCE + ENGINEERING STOPPED", s: 54, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0a0a18" frame="#8a94a8" lines={[{ t: "EMPTY SIGNAL ONLY", s: 96, c: "#c9d4e8" }, { t: "A CARRIER WITH NO DATA", s: 58, c: "#ffffff" }]} /> : null}
</>); };
const S3 = ({ t, f }: Ctx) => { const bK = seg(t, 17.0, 17.55, Easing.out(Easing.back(1.7))); const sK = seg(t, 20.7, 21.25, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camC(16.79, 24.07)} impacts={[[17.2, 0.09], [20.9, 0.1]]} /><Lights warm="#cfe4ff" />
  <Space wall="#060a24" glow="#7a4a8c" t={t} />
  <Earth p={[-5.4, 3.2, -5.0]} r={1.6} t={t} />
  <Voyager x={4.6} y={5.6} z={-6.4} sc={0.72} t={t} />
  <Beam a={[-3.9, 3.6, -5.0]} b={[3.6, 5.9, -6.2]} t={t} col="#8ae8ff" n={7} speed={0.4} />
  <Beam a={[3.6, 5.2, -6.2]} b={[-3.9, 2.9, -5.0]} t={t + 0.5} col="#ffd36a" n={7} speed={0.4} />
  <group position={[0, 1.55, -4.6]}><Cyl p={[0, 0, 0]} rt={1.05} rb={1.05} h={0.22} color="#f7efda" line={2} />
    <Box p={[0, 0.35, 0.14]} s={[0.12, 0.75, 0.06]} color="#101828" line={0} />
    <Box p={[0.3, 0, 0.14]} s={[0.65, 0.12, 0.06]} color="#e5233a" line={0} /></group>
  {t < 20.7 ? <TopBoard k={bK} bg="#060a24" frame="#8ae8ff" lines={[{ t: "1 LIGHT-DAY AWAY", s: 104, c: "#8ae8ff" }, { t: "FIRST OBJECT EVER THAT FAR", s: 56, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#060a24" frame="#ffd36a" lines={[{ t: "24 HOURS EACH WAY", s: 96, c: "#ffd36a" }, { t: "EVERY ANSWER TAKES 2 DAYS", s: 56, c: "#ffffff" }]} /> : null}
</>); };
const S4 = ({ t, f }: Ctx) => { const bK = seg(t, 24.3, 24.85, Easing.out(Easing.back(1.7))); const sK = seg(t, 28.2, 28.75, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(24.07, 31.69)} impacts={[[24.5, 0.09], [28.4, 0.1]]} /><Lights warm="#ffe9c9" />
  <Station wall="#14264a" glow="#ffd36a" t={t} />
  <group position={[0, 5.0, -6.2]} rotation={[0, Math.sin(t * 0.6) * 0.05, -0.03]}>
    <Box p={[0, 0, 0]} s={[6.4, 7.6, 0.4]} color="#f7efda" line={2} />
    <Sign p={[0, 2.7, 0.26]} s={[5.8, 1.3]} text="1981" bg="#f7efda" fg="#e5233a" size={150} frame="#f7efda" />
    <Sign p={[0, 1.15, 0.26]} s={[5.8, 1.05]} text="VOYAGER MANUAL" bg="#f7efda" fg="#101828" size={72} frame="#f7efda" />
    {[-0.3, -1.2, -2.1].map((py, i) => <Box key={i} p={[0, py, 0.24]} s={[4.9 - i * 0.7, 0.20, 0.06]} color="#b8a888" line={0} />)}
    <Ball p={[2.45, -2.95, 0.3]} r={0.55} color="#ffd36a" />
  </group>
  <Person p={[-3.65, 0, -2.0]} h={4.4} look={engA} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [0.9, 0.7], lookX: 0.4 }} />
  <Person p={[3.65, 0, -2.0]} h={4.4} look={engB} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [-0.9, 0.7], lookX: -0.4 }} />
  {t < 28.2 ? <TopBoard k={bK} bg="#0d1b3e" frame="#2fd46a" lines={[{ t: "DEC 8: HEALTH REPORTS BACK", s: 72, c: "#8affc1" }, { t: "ENGINEERING DATA RESTORED", s: 54, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#2e1808" frame="#ffd36a" lines={[{ t: "SAVED BY 1981 RECORDS", s: 84, c: "#ffd36a" }, { t: "A 45-YEAR-OLD FAILURE, REMEMBERED", s: 52, c: "#ffffff" }]} /> : null}
</>); };
const S5 = ({ t, f }: Ctx) => { const bK = seg(t, 31.9, 32.45, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(31.69, 35.26)} impacts={[[32.1, 0.1]]} /><Lights warm="#cfe4ff" />
  <Station wall="#0d1b3e" glow="#8ae8ff" t={t} />
  <Dsn x={-2.6} sc={1.05} t={t} />
  <Beam a={[-2.6, 6.2, -5.6]} b={[4.8, 10.2, -8.5]} t={t} col="#8ae8ff" n={6} speed={0.8} />
  <Person p={[4.1, 0, -2.2]} h={4.5} look={engC} f={f} pose={{ mood: "happy", arms: "point", armK: 0.95, armR: [-0.9, 0.8], lookX: -0.4 }} />
  <TopBoard k={bK} bg="#0d1b3e" frame="#8ae8ff" lines={[{ t: "DEC 17: NASA SENT IT", s: 92, c: "#8ae8ff" }, { t: "\"SCIENCE INSTRUMENTS: ON\"", s: 58, c: "#ffffff" }]} />
</>); };
const S6 = ({ t, f }: Ctx) => { const bK = seg(t, 35.5, 36.05, Easing.out(Easing.back(1.7))); const sK = seg(t, 39.2, 39.75, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camC(35.26, 42.66)} impacts={[[35.7, 0.11], [39.4, 0.09]]} /><Lights warm="#d9ffe9" />
  <Station wall="#0b2a18" glow="#2fd46a" t={t} />
  <Dsn x={4.35} sc={0.85} t={t} />
  <Beam a={[-5.2, 10.4, -8.5]} b={[4.35, 5.6, -5.8]} t={t} col="#ffd36a" n={7} speed={0.75} />
  {[-3.9, -1.45, 1.0].map((x, i) => (
    <group key={i} position={[x, 0, -3.4]}>
      <Box p={[0, 1.55, 0]} s={[2.3, 3.1, 1.5]} color={i < 2 ? "#14264a" : "#2a2a3e"} line={2} />
      {Array.from({ length: 4 }, (_, j) => <Ball key={j} p={[-0.7 + (j % 2) * 1.4, 0.9 + Math.floor(j / 2) * 1.1, 0.8]} r={0.17} color={i < 2 && (j + Math.floor(t * 4)) % 2 ? "#2fd46a" : "#3a4a68"} />)}
      <Sign p={[0, 2.75, 0.8]} s={[2.1, 0.72]} text={i < 2 ? "MEMORY OK" : "PENDING"} bg="#101828" fg={i < 2 ? "#8affc1" : "#ffd36a"} size={64} frame={i < 2 ? "#2fd46a" : "#ffd36a"} />
    </group>))}
  <Person p={[-4.7, 0, -1.6]} h={4.3} look={engA} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [0.9, 0.8], lookX: 0.4 }} />
  {t < 39.2 ? <TopBoard k={bK} bg="#0b2a18" frame="#2fd46a" lines={[{ t: "DEC 19: SCIENCE IS BACK", s: 86, c: "#8affc1" }, { t: "REAL MEASUREMENTS, AT LAST", s: 56, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0b2a18" frame="#ffd36a" lines={[{ t: "2 OF 3 COMPUTERS READ OUT", s: 74, c: "#ffd36a" }, { t: "FULL MEMORY, SENT HOME", s: 56, c: "#ffffff" }]} /> : null}
</>); };
const S7 = ({ t, f }: Ctx) => { const bK = seg(t, 42.9, 43.45, Easing.out(Easing.back(1.7))); const sK = seg(t, 48.7, 49.25, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(42.66, 51.12)} impacts={[[43.1, 0.1], [47.2, 0.09], [49.0, 0.09]]} /><Lights warm="#ffe9c9" />
  <Space wall="#12081f" glow="#ff8a3a" t={t} />
  <Voyager t={t} sc={1.08} y={4.8} />
  {Array.from({ length: 9 }, (_, i) => {
    const k = ((t * 0.9 + i / 9) % 1 + 1) % 1;
    return <Box key={i} p={[lerp(7.5, -7.5, k), 1.2 + (i % 4) * 2.2, -4.4 - (i % 3)]} s={[1.5, 0.10, 0.10]} color="#8ae8ff" line={0} />;
  })}
  <Earth p={[-6.0, 1.6, -4.6]} r={0.85} t={t} />
  {t < 48.7 ? <TopBoard k={bK} bg="#1c0d08" frame="#ff8a3a" lines={[{ t: "LAUNCHED 1977 · 38,000 MPH", s: 76, c: "#ffb37a" }, { t: "STILL RACING OUTWARD", s: 60, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#12081f" frame="#7a4a8c" lines={[{ t: "INTERSTELLAR SINCE 2012", s: 84, c: "#d9a8ff" }, { t: "ALONE BETWEEN THE STARS", s: 58, c: "#ffffff" }]} /> : null}
</>); };
const S8 = ({ t, f }: Ctx) => { const bK = seg(t, 51.35, 51.9, Easing.out(Easing.back(1.7))); const sK = seg(t, 54.6, 55.15, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(51.12, 56.41)} impacts={[[51.6, 0.09], [54.9, 0.09]]} /><Lights warm="#ffd9d9" />
  <Space wall="#1c0d18" glow="#e5233a" t={t} />
  <group position={[-2.9, 5.2, -6.0]} rotation={[0, 0, Math.sin(t * 2.4) * 0.07]}>
    <Ball p={[0, 0, 0]} r={2.5} s={[1, 1, 0.18]} color="#f7efda" /><Ball p={[0, 0, 0.28]} r={2.15} s={[1, 1, 0.14]} color="#fff8e6" />
    {Array.from({ length: 12 }, (_, i) => <Ball key={i} p={[Math.cos(i * Math.PI / 6) * 2.05, Math.sin(i * Math.PI / 6) * 2.05, 0.58]} r={0.13} color="#101828" />)}
    <Box p={[0, 0.75, 0.62]} s={[0.16, 1.6, 0.07]} color="#101828" line={0} />
    <group rotation={[0, 0, -2.2 + Math.sin(t * 3.2) * 0.35]}><Box p={[0, 0.95, 0.64]} s={[0.13, 2.0, 0.07]} color="#e5233a" line={0} /></group>
    <Ball p={[0, 0, 0.66]} r={0.24} color="#e5233a" />
  </group>
  <Voyager x={3.6} y={4.9} z={-6.6} sc={0.78} t={t} />
  <Person p={[0, 0, -2.0]} h={4.4} look={engB} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [-0.85, 0.75], lookX: -0.4, nerv: 0.3 }} />
  {t < 54.6 ? <TopBoard k={bK} bg="#2e0d18" frame="#e5233a" lines={[{ t: "ONE CLOCK OUT OF SYNC?", s: 84, c: "#ff8a9a" }, { t: "ENGINEERS EXPECT A MISMATCH", s: 54, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0d1b3e" frame="#ffd36a" lines={[{ t: "FIX: EARLY 2027", s: 104, c: "#ffd36a" }, { t: "FIRST WEEKS OF THE NEW YEAR", s: 54, c: "#ffffff" }]} /> : null}
</>); };
const S9 = ({ t, f }: Ctx) => { const bK = seg(t, 56.65, 57.2, Easing.out(Easing.back(1.7))); const brandK = seg(t, 60.55, 61.0, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(56.41, 61.86)} impacts={[[56.9, 0.1]]} /><Lights warm="#cfe4ff" />
  <Space wall="#060a1e" glow="#2456c8" t={t} />
  <Voyager t={t} sc={1.05} y={4.9} />
  <Earth p={[-5.6, 1.8, -4.2]} r={1.15} t={t} />
  <Beam a={[-0.6, 5.4, -4.6]} b={[-5.0, 2.4, -4.2]} t={t} col="#ffd36a" />
  <Person p={[-3.65, 0, -1.9]} h={4.4} look={engA} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [0.9, 0.8], lookX: 0.4 }} />
  <Person p={[3.65, 0, -1.9]} h={4.4} look={engB} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [-0.9, 0.8], lookX: -0.4 }} />
  {t < 60.55 ? <TopBoard k={bK} bg="#060a1e" frame="#ffd36a" lines={[{ t: "GREATEST MACHINE EVER?", s: 88, c: "#ffd36a" }, { t: "OR REFUSING TO LET GO?", s: 64, c: "#8ae8ff" }]} /> : null}
  {brandK > 0.02 ? <group position={[0, 9.6, -9.6]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#0d1b3e" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
</>); };
const CUTS = [0, 10.97, 16.79, 24.07, 31.69, 35.26, 42.66, 51.12, 56.41, 61.86];
export const TdnV119: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#04061a">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#070714" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#04061f" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0d1b3e" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a142e" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#071f12" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0f0618" trans="whip">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#180a14" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#04061a" trans="flash">{(c) => <S9 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(138,232,255,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
