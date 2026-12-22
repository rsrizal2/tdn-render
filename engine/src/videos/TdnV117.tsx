// TDN v117 — FIRST TIME EVER: SPACEX CATCHES ENTIRE STARSHIP (Flight 16 double catch, 21-22 Dec 2026).
// USA Today + Davies Daily (AP/USA Today/SciAm/Bloomberg): Booster 23 caught ~6.5min Mon, Ship 43 caught Tue
// after 22h32m / 14 laps / 24 Starlink V3, first full recovery of orbital launch vehicle on its pad.
// 407ft stack, 33 Raptors, holy grail of rocketry; no ship/booster has flown twice yet.
// 720x1280 30fps native, 1824f.
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key, SpotCone } from "../style/extra";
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
const musk: Look = { skin: "#f2c894", body: "#101828", outfit: "shirt", hair: "short", hairColor: "#3a2a1a", shoe: "#f5f7fa" };
const engineer: Look = { skin: "#d9a06a", body: "#2456c8", outfit: "shirt", hair: "short", hairColor: "#111111", shoe: "#f5f7fa" };
const analyst: Look = { skin: "#c98a5a", body: "#7a4a8c", outfit: "suit", tie: "#ffd36a", hair: "short", hairColor: "#444444", shoe: "#0c0c12" };
const camA = (a: number, b: number): Key[] => [{ t: a, pos: [-1.2, 5.2, 16.5], look: [0, 4.2, -6], fov: 60 }, { t: b, pos: [0.9, 4.4, 13.8], look: [0, 4.0, -6], fov: 56 }];
const camB = (a: number, b: number): Key[] => [{ t: a, pos: [1.4, 6.4, 17], look: [0, 3.8, -6], fov: 62 }, { t: b, pos: [-0.8, 4.6, 14], look: [0, 4.0, -6], fov: 57 }];
const camC = (a: number, b: number): Key[] => [{ t: a, pos: [0, 3.4, 15], look: [0, 4.6, -6], fov: 58 }, { t: b, pos: [0, 5.8, 16.8], look: [0, 4.2, -6], fov: 61 }];
/* Starbase coast world: pad, sky wall, ocean strip, floodlights, stars */
const Starbase = ({ wall, glow, t }: { wall: string; glow: string; t: number }) => (<>
  <Floor kind="carpet" a="#3a3f4a" b="#2c3038" unit={2.6} w={60} d={52} />
  <Box p={[0, 6.2, -11]} s={[28, 12.4, 0.4]} color={wall} line={0} />
  <Glow p={[0, 9, -10]} r={4.6} color={glow} o={0.3} />
  <Box p={[0, 0.06, -1]} s={[11, 0.12, 15]} color="#4a505c" line={1} />
  <Box p={[0, 0.1, -9.4]} s={[24, 0.16, 2.2]} color="#1d5a8c" line={0} />
  {Array.from({ length: 16 }, (_, i) => <Ball key={i} p={[-7.5 + (i % 8) * 2.1, 10.6 + Math.floor(i / 8) * 1.7 + Math.sin(t * 2 + i) * 0.05, -10.2]} r={0.13} color="#dfe9ff" />)}
  {[-8.6, 8.6].map((x, i) => (<group key={i}><Box p={[x, 5.2, -9.6]} s={[0.5, 10.4, 0.5]} color="#141c2e" line={1} />
    {Array.from({ length: 4 }, (_, j) => <Ball key={j} p={[x, 8.2 + j * 0.55, -9.2]} r={0.2} color={(j + Math.floor(t * 3)) % 2 ? "#ffd36a" : "#fff3c9"} />)}</group>))}
  <SpotCone p={[-5.5, 12.6, -7]} h={9} r={3.2} color="#fff2c0" o={0.10} rot={[0, 0, -0.35]} />
  <SpotCone p={[5.5, 12.6, -7]} h={9} r={3.2} color="#ffe9c9" o={0.10} rot={[0, 0, 0.35]} />
</>);
const Crowd = ({ t }: { t: number }) => (<>
  {[0, 1].map((row) => Array.from({ length: 9 - row }, (_, i) => {
    const x = (i - (8 - row) / 2) * (2.15 + row * 0.35), z = 2.4 - row * 2.0, bob = Math.sin(t * 3.4 + i * 1.7 + row * 2.3) * 0.1;
    return (<group key={`${row}-${i}`} position={[x, bob, z]}>
      <Box p={[0, 0.5, 0]} s={[1.0, 1.0, 0.6]} color={["#2456c8", "#ffd36a", "#e5233a", "#f5f7fa"][(i + row) % 4]} line={1} />
      <Ball p={[0, 1.32, 0]} r={0.4} s={[0.95, 1.05, 0.95]} color={["#8a5a3a", "#d9a06a", "#f2c894", "#c98a5a"][(i + row * 2) % 4]} />
    </group>);
  }))}
</>);
const TopBoard = ({ k, bg, frame, lines }: { k: number; bg: string; frame: string; lines: { t: string; s?: number; c?: string }[] }) => (
  <group position={[0, 11.5, -10.4]} scale={[Math.max(k, 0.01), Math.max(k, 0.01), 1]}><Board p={[0, 0, 0]} w={10.3} bg={bg} frame={frame} lines={lines} /></group>
);
/* Mechazilla tower with chopstick arms; armK 0 open -> 1 closed around vehicle at x=0 */
const Tower = ({ x = 2.9, z = -6.2, armK = 0, t = 0 }: { x?: number; z?: number; armK?: number; t?: number }) => (
  <group position={[x, 0, z]}>
    <Box p={[0, 5.4, 0]} s={[1.5, 10.8, 1.5]} color="#2a3448" line={2} />
    {[1.2, 3.2, 5.2, 7.2, 9.2].map((y, i) => <Box key={i} p={[0, y, 0.82]} s={[1.7, 0.34, 0.12]} color="#ffd36a" line={0} />)}
    <Box p={[0, 10.9, 0]} s={[2.0, 0.5, 2.0]} color="#e5233a" line={1} />
    <Ball p={[0, 11.5, 0]} r={0.28 + Math.sin(t * 5) * 0.05} color="#ff3b4e" />
    {[-1, 1].map((s, i) => (
      <group key={i} position={[-0.7, 7.6, s * lerp(2.5, 1.35, armK)]} rotation={[0, 0, lerp(0.12, 0, armK)]}>
        <Box p={[-2.2, 0, 0]} s={[4.6, 0.55, 0.55]} color="#8c97a8" line={2} />
        <Box p={[-4.4, 0.35, 0]} s={[0.55, 1.3, 0.55]} color="#ffd36a" line={1} />
      </group>))}
    <Sign p={[0, 3.4, 0.86]} s={[1.45, 2.6]} text="MECHAZILLA" bg="#101828" fg="#ffd36a" size={54} frame="#101828" />
  </group>);
/* Starship upper stage hero: steel body, black heat-shield tiles, flaps, nose, engines */
const Ship = ({ x = -1.6, y = 5.2, z = -6.2, sc = 1, t = 0, flame = 0, label = "SHIP 43" }: { x?: number; y?: number; z?: number; sc?: number; t?: number; flame?: number; label?: string }) => (
  <group position={[x, y + Math.sin(t * 1.5) * 0.08, z]} scale={[sc, sc, sc]} rotation={[0, Math.sin(t * 0.5) * 0.07, 0]}>
    <Cyl p={[0, 0, 0]} rt={1.15} rb={1.15} h={6.4} color="#c9d4e4" line={2} />
    <Cyl p={[0, 4.1, 0]} rt={0.1} rb={1.15} h={1.9} color="#dfe9f5" line={2} />
    {[-2.4, -1.2, 0, 1.2, 2.4].map((yy, i) => <Cyl key={i} p={[0, yy, 0]} rt={1.19} rb={1.19} h={0.16} color="#8c97a8" line={0} />)}
    <Box p={[0, -0.4, 1.08]} s={[1.5, 4.6, 0.22]} color="#14181f" line={1} />
    {Array.from({ length: 6 }, (_, i) => <Box key={i} p={[0, -2.3 + i * 0.78, 1.22]} s={[1.34, 0.1, 0.05]} color="#3a4250" line={0} />)}
    {[-1, 1].map((s, i) => (<group key={i}>
      <Box p={[s * 1.55, 2.5, 0]} s={[1.1, 1.9, 0.18]} color="#2a3448" line={2} />
      <Box p={[s * 1.7, -2.5, 0]} s={[1.4, 2.2, 0.18]} color="#2a3448" line={2} />
    </group>))}
    <Sign p={[0, 1.9, 1.24]} s={[1.9, 0.85]} text={label} bg="#101828" fg="#ffffff" size={72} frame="#e5233a" />
    <Cyl p={[0, -3.45, 0]} rt={1.15} rb={0.8} h={0.55} color="#2a3448" line={1} />
    {flame > 0.02 ? (<>
      <Cyl p={[0, -4.6, 0]} rt={0.62} rb={0.06} h={1.9 * flame + Math.sin(t * 15) * 0.25} color="#ff8a2a" line={0} />
      <Ball p={[0, -3.9, 0]} r={0.66} color="#ffd36a" />
      <Glow p={[0, -4.8, 0.4]} r={1.9} color="#ff8a2a" o={0.38} />
    </>) : null}
  </group>);
/* Super Heavy booster hero: grid fins, 33-engine skirt */
const Booster = ({ x = -1.6, y = 4.8, z = -6.2, sc = 1, t = 0, flame = 0 }: { x?: number; y?: number; z?: number; sc?: number; t?: number; flame?: number }) => (
  <group position={[x, y + Math.sin(t * 1.4) * 0.08, z]} scale={[sc, sc, sc]} rotation={[0, Math.sin(t * 0.45) * 0.07, 0]}>
    <Cyl p={[0, 0, 0]} rt={1.25} rb={1.25} h={7.4} color="#b9c4d4" line={2} />
    {[-2.8, -1.4, 0, 1.4, 2.8].map((yy, i) => <Cyl key={i} p={[0, yy, 0]} rt={1.29} rb={1.29} h={0.16} color="#7a8698" line={0} />)}
    {[-1, 1].map((s, i) => <Box key={i} p={[s * 1.6, 3.1, 0]} s={[0.95, 1.5, 0.16]} color="#2a3448" line={2} />)}
    <Sign p={[0, 1.2, 1.3]} s={[2.1, 1.0]} text="SUPER HEAVY" bg="#101828" fg="#ffd36a" size={64} frame="#ffd36a" />
    <Sign p={[0, -0.6, 1.3]} s={[2.1, 0.85]} text="33 RAPTORS" bg="#2e0d18" fg="#ffffff" size={72} frame="#e5233a" />
    <Cyl p={[0, -3.95, 0]} rt={1.25} rb={0.95} h={0.6} color="#14181f" line={1} />
    {Array.from({ length: 7 }, (_, i) => <Ball key={i} p={[-0.84 + i * 0.28, -4.32, 0.55]} r={0.15} color="#ffd36a" />)}
    {flame > 0.02 ? (<>
      <Cyl p={[0, -5.5, 0]} rt={0.85} rb={0.08} h={2.3 * flame + Math.sin(t * 15) * 0.3} color="#ff8a2a" line={0} />
      <Ball p={[0, -4.6, 0]} r={0.85} color="#ffd36a" />
      <Glow p={[0, -5.7, 0.4]} r={2.3} color="#ff8a2a" o={0.4} />
    </>) : null}
  </group>);
/* Earth + orbiting ship + Starlink sats */
const Earth = ({ t }: { t: number }) => (<group position={[0, 3.4, -7.2]}>
  <Ball p={[0, 0, 0]} r={3.1} color="#1d5a8c" />
  {[[-1.6, 1.2], [0.9, 1.7], [1.8, -0.4], [-0.7, -1.5], [0.2, 0.3]].map(([x, y], i) => <Ball key={i} p={[x, y, 2.55]} r={0.72} s={[1.25, 0.8, 0.35]} color="#2fd46a" />)}
  {Array.from({ length: 10 }, (_, i) => { const a = t * 0.55 + i * (Math.PI * 2 / 10); return <Ball key={i} p={[Math.cos(a) * 4.15, Math.sin(a) * 2.1, 0.6]} r={0.17} color="#ffd36a" />; })}
</group>);
const Sat = ({ p, t, cam = false }: { p: V3; t: number; cam?: boolean }) => (
  <group position={[p[0], p[1] + Math.sin(t * 2 + p[0]) * 0.12, p[2]]} rotation={[0, Math.sin(t * 0.7 + p[0]) * 0.25, 0]}>
    <Box p={[0, 0, 0]} s={[1.1, 0.7, 0.5]} color="#e8ecf4" line={2} />
    {[-1, 1].map((s, i) => <Box key={i} p={[s * 1.35, 0, 0]} s={[1.7, 0.85, 0.08]} color="#2456c8" line={1} />)}
    {cam ? <Ball p={[0, -0.5, 0.3]} r={0.26} color="#e5233a" /> : null}
  </group>);
const S1 = ({ t, f }: Ctx) => { const bK = seg(t, 0, 0.35, Easing.out(Easing.back(1.7))); const sK = seg(t, 2.8, 3.35, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(0, 5.23)} impacts={[[0.15, 0.11], [3.1, 0.1]]} /><Lights warm="#ffe9c9" />
  <Starbase wall="#0d1b3e" glow="#ff8a2a" t={t} />
  <Tower armK={seg(t, 1.2, 2.6)} t={t} />
  <Ship t={t} flame={0.55} />
  <Person p={[-5.1, 0, -2.2]} h={4.5} look={musk} f={f} pose={{ mood: "happy", arms: "point", armK: 0.95, armR: [0.95, 0.7], lookX: 0.4 }} />
  <Crowd t={t} />
  {t < 2.8 ? <TopBoard k={bK} bg="#101828" frame="#e5233a" lines={[{ t: "FIRST TIME EVER", s: 122, c: "#ffd36a" }, { t: "SPACEX CATCHES ENTIRE STARSHIP", s: 56, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#2e0d18" frame="#ffd36a" lines={[{ t: "BOTH HALVES. ONE TOWER.", s: 92, c: "#ffd36a" }, { t: "FLIGHT 16 DOUBLE CATCH", s: 60, c: "#ffffff" }]} /> : null}
</>); };
const S2 = ({ t, f }: Ctx) => { const bK = seg(t, 5.45, 6.0, Easing.out(Easing.back(1.7))); const sK = seg(t, 10.6, 11.15, Easing.out(Easing.back(1.7))); const rise = seg(t, 6.2, 12.4); return (<>
  <Cam t={t} keys={camB(5.23, 12.71)} impacts={[[6.4, 0.12], [11.0, 0.09]]} /><Lights warm="#ffd9a8" />
  <Starbase wall="#241a3e" glow="#ff8a2a" t={t} />
  <Tower armK={0} t={t} />
  <group position={[0, lerp(-1.2, 3.4, rise), 0]}>
    <Booster t={t} y={3.6} flame={1} />
    <Ship t={t} y={10.6} sc={0.92} />
  </group>
  <Person p={[5.0, 0, -2.0]} h={4.4} look={engineer} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [-0.9, 0.7], lookX: -0.4 }} />
  <Crowd t={t} />
  {t < 10.6 ? <TopBoard k={bK} bg="#0d1b3e" frame="#8ae8ff" lines={[{ t: "407 FEET TALL", s: 118, c: "#8ae8ff" }, { t: "MONDAY: FLIGHT 16 LIFTOFF, STARBASE", s: 52, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0d1b3e" frame="#ff8a2a" lines={[{ t: "33 RAPTOR ENGINES", s: 104, c: "#ffd36a" }, { t: "WORLD'S LARGEST ROCKET", s: 60, c: "#ffffff" }]} /> : null}
</>); };
const S3 = ({ t, f }: Ctx) => { const bK = seg(t, 12.95, 13.5, Easing.out(Easing.back(1.7))); const sK = seg(t, 19.4, 19.95, Easing.out(Easing.back(1.7))); const drop = seg(t, 13.2, 18.6); return (<>
  <Cam t={t} keys={camC(12.71, 21.76)} impacts={[[14.0, 0.09], [19.7, 0.12]]} /><Lights warm="#c9d9ff" />
  <Starbase wall="#101828" glow="#8ae8ff" t={t} />
  <Tower armK={seg(t, 18.2, 19.8)} t={t} />
  <Booster t={t} y={lerp(9.6, 4.8, Easing.out(Easing.cubic)(drop))} flame={drop < 0.92 ? 0.9 : 0.25} />
  <Person p={[-5.0, 0, -2.0]} h={4.4} look={engineer} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [0.9, 0.6], lookX: 0.4 }} />
  <Crowd t={t} />
  {t < 19.4 ? <TopBoard k={bK} bg="#0d1b3e" frame="#8ae8ff" lines={[{ t: "UNDER 7 MINUTES LATER", s: 96, c: "#8ae8ff" }, { t: "THE BOOSTER COMES SCREAMING BACK", s: 54, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0b2a18" frame="#2fd46a" lines={[{ t: "CATCH ONE: BOOSTER", s: 104, c: "#8affc1" }, { t: "GRABBED BY CHOPSTICK ARMS", s: 58, c: "#ffffff" }]} /> : null}
</>); };
const S4 = ({ t, f }: Ctx) => { const bK = seg(t, 22.0, 22.55, Easing.out(Easing.back(1.7))); const sK = seg(t, 27.8, 28.35, Easing.out(Easing.back(1.7))); const dK = seg(t, 31.2, 31.75, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(21.76, 34.67)} impacts={[[22.6, 0.09], [28.4, 0.09], [31.8, 0.1]]} /><Lights warm="#c9fff6" />
  <Starbase wall="#06101f" glow="#2456c8" t={t} />
  <Earth t={t} />
  <Ship t={t} x={3.9} y={7.6} z={-5.2} sc={0.52} />
  <Sat p={[-4.6, 8.2, -5.0]} t={t} cam />
  <Sat p={[-3.4, 6.4, -4.6]} t={t + 1} />
  <Sat p={[4.8, 5.2, -4.8]} t={t + 2} cam />
  <Person p={[5.0, 0, -2.0]} h={4.4} look={analyst} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [-0.9, 0.6], lookX: -0.4 }} />
  <Crowd t={t} />
  {t < 27.8 ? <TopBoard k={bK} bg="#06101f" frame="#ffd36a" lines={[{ t: "THE REAL GAMBLE: ORBIT", s: 92, c: "#ffd36a" }, { t: "SHIP 43 CIRCLES EARTH", s: 60, c: "#ffffff" }]} /> : null}
  {sK > 0.02 && t < 31.2 ? <TopBoard k={sK} bg="#06101f" frame="#8ae8ff" lines={[{ t: "22 HOURS, 14 LAPS", s: 108, c: "#8ae8ff" }, { t: "24 STARLINK SATELLITES RELEASED", s: 56, c: "#ffffff" }]} /> : null}
  {dK > 0.02 ? <TopBoard k={dK} bg="#06101f" frame="#e5233a" lines={[{ t: "3 CAMERA SATELLITES", s: 100, c: "#ff8a9a" }, { t: "INSPECTING THE HEAT SHIELD", s: 58, c: "#ffffff" }]} /> : null}
</>); };
const S5 = ({ t, f }: Ctx) => { const bK = seg(t, 34.9, 35.45, Easing.out(Easing.back(1.7))); const sK = seg(t, 39.6, 40.15, Easing.out(Easing.back(1.7))); const drop = seg(t, 35.2, 41.6); return (<>
  <Cam t={t} keys={camB(34.67, 42.08)} impacts={[[35.8, 0.1], [40.2, 0.1]]} /><Lights warm="#ffd9d9" />
  <Starbase wall="#2e0d18" glow="#ff8a2a" t={t} />
  <Tower armK={seg(t, 40.4, 42.0)} t={t} />
  <Ship t={t} y={lerp(10.2, 5.2, Easing.out(Easing.cubic)(drop))} flame={drop > 0.45 ? 1 : 0.2} />
  <Glow p={[-1.6, lerp(8.5, 3.6, drop), -5.6]} r={2.6} color="#ff5a2a" o={0.32} />
  <Person p={[-5.0, 0, -2.0]} h={4.4} look={engineer} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.6], lookX: 0.4 }} />
  <Crowd t={t} />
  {t < 39.6 ? <TopBoard k={bK} bg="#2e0d18" frame="#ff8a2a" lines={[{ t: "TUESDAY: IT PLUNGES BACK", s: 92, c: "#ffd36a" }, { t: "THROUGH THE ATMOSPHERE", s: 60, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#2e0d18" frame="#ffd36a" lines={[{ t: "FLIPS UPRIGHT, HOVERS", s: 96, c: "#ffd36a" }, { t: "BESIDE THE SAME TOWER", s: 60, c: "#ffffff" }]} /> : null}
</>); };
const S6 = ({ t, f }: Ctx) => { const bK = seg(t, 42.3, 42.85, Easing.out(Easing.back(1.7))); const sK = seg(t, 45.8, 46.35, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camC(42.08, 49.81)} impacts={[[42.5, 0.13], [46.2, 0.1]]} /><Lights warm="#ffe9c9" />
  <Starbase wall="#0b2a18" glow="#ffd36a" t={t} />
  <Tower armK={1} t={t} />
  <Ship t={t} flame={0.3} />
  <Booster t={t} x={-4.9} y={3.9} z={-7.4} sc={0.72} />
  <Person p={[-5.1, 0, -2.2]} h={4.5} look={musk} f={f} pose={{ mood: "happy", arms: "point", armK: 0.95, armR: [0.95, 0.7], lookX: 0.4 }} />
  <Crowd t={t} />
  {t < 45.8 ? <TopBoard k={bK} bg="#0b2a18" frame="#2fd46a" lines={[{ t: "CAUGHT!", s: 140, c: "#8affc1" }, { t: "THE ARMS CLOSED ON SHIP 43", s: 58, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#101828" frame="#ffd36a" lines={[{ t: "\"HOLY GRAIL OF ROCKETRY\"", s: 84, c: "#ffd36a" }, { t: "FIRST FULL RECOVERY ON THE PAD", s: 56, c: "#ffffff" }]} /> : null}
</>); };
const S7 = ({ t, f }: Ctx) => { const bK = seg(t, 50.05, 50.6, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(49.81, 54.42)} impacts={[[50.7, 0.09], [53.6, 0.08]]} /><Lights warm="#c9d9ff" />
  <Starbase wall="#101828" glow="#8ae8ff" t={t} />
  <Tower armK={1} t={t} />
  <Ship t={t} />
  <Box p={[-4.7, 3.2, -6.2]} s={[3.2, 6.4, 0.5]} color="#f7efda" line={2} />
  <Sign p={[-4.7, 5.3, -5.88]} s={[2.9, 1.3]} text="FLOWN TWICE?" bg="#f7efda" fg="#b8452e" size={70} frame="#f7efda" />
  <Sign p={[-4.7, 3.5, -5.88]} s={[2.9, 1.5]} text="NOT YET" bg="#f7efda" fg="#101828" size={96} frame="#f7efda" />
  <Sign p={[-4.7, 1.6, -5.88]} s={[2.9, 1.2]} text="SPACEX: NO WORD" bg="#f7efda" fg="#101828" size={58} frame="#f7efda" />
  <Person p={[5.0, 0, -2.0]} h={4.4} look={analyst} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.3, lookX: -0.4 }} />
  <Crowd t={t} />
  <TopBoard k={bK} bg="#101828" frame="#8ae8ff" lines={[{ t: "CAUGHT IS NOT REUSED", s: 98, c: "#8ae8ff" }, { t: "NO SHIP OR BOOSTER HAS FLOWN TWICE", s: 52, c: "#ffffff" }]} />
</>); };
const S8 = ({ t, f }: Ctx) => { const bK = seg(t, 54.65, 55.2, Easing.out(Easing.back(1.7))); const brandK = seg(t, 58.6, 59.15, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(54.42, 60.81)} impacts={[[55.3, 0.1], [58.9, 0.09]]} /><Lights warm="#ffe9c9" />
  <Starbase wall="#0d1b3e" glow="#ffd36a" t={t} />
  <Tower armK={1} t={t} />
  <Ship t={t} flame={0.35} />
  <Person p={[-5.0, 0, -2.2]} h={4.5} look={musk} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [0.95, 0.6], lookX: 0.4 }} />
  <Person p={[5.0, 0, -2.2]} h={4.5} look={analyst} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [-0.95, 0.6], lookX: -0.4 }} />
  <Crowd t={t} />
  {t < 58.6 ? <TopBoard k={bK} bg="#101828" frame="#ffd36a" lines={[{ t: "ROCKETS BECAME AIRPLANES?", s: 88, c: "#8ae8ff" }, { t: "OR HISTORY'S PRICIEST PARTY TRICK?", s: 56, c: "#ff8a9a" }]} /> : null}
  {brandK > 0.02 ? <group position={[-1.4, 10.3, -9.6]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[7.4, 0.85]} text="THE DAILY TOON NEWS" bg="#0d1b3e" fg="#ffd36a" size={68} frame="#7a4a8c" /></group> : null}
</>); };
const CUTS = [0, 5.23, 12.71, 21.76, 34.67, 42.08, 49.81, 54.42, 60.81];
export const TdnV117: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a142e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#180f30" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0a0f1c" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#040a18" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1c060d" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#071a10" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0a0f1c" trans="whip">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0a142e" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,211,106,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
