// FB REEL #177 - "45 Vehicles Rammed in Singapore" FB 22:00 premake 25 Dec 2026 HQ-30. SOBER.
// 23 Dec night: private bus rammed 45 vehicles, 21 non-life-threatening injuries, ~2h pursuit,
// Special Operations Command officers shot 40yo driver on Bukit Timah Expressway 21:10, died in hospital,
// no initial evidence of terrorism, acted alone, investigations continue. Reuters + AP (+CNA).
// Mental-health history: one attributed officials line only. No graphic shooting shown.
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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.12) contrast(1.07) brightness(1.0)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
      <ThreeCanvas width={720} height={1280} camera={{ fov: 60, position: [0, 2, 8], near: 0.1, far: 200 }} gl={{ antialias: true }}>
        <color attach="background" args={[bg]} />{children({ t, f })}
      </ThreeCanvas>
      {!first && trans === "flash" ? <AbsoluteFill style={{ background: "#fff", opacity: 1 - clamp(f / 7) }} /> : null}
    </AbsoluteFill>
  );
};
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#8a93a8" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; const tw = c.measureText(l.t).width; const fs = tw > W - 56 ? Math.floor(s * (W - 56) / tw) : s; c.font = `900 ${fs}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ k, frame, lines, y = 10.45 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.3} bg="#0c1424" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const officer: Look = { skin: "#d9a878", body: "#1c2a44", outfit: "shirt", shirt: "#24365a", hair: "short", hairColor: "#14100c", shoe: "#0c0c12" };
const official: Look = { skin: "#e8b88a", body: "#2a2f3a", outfit: "shirt", shirt: "#39404e", hair: "short", hairColor: "#3a3a3a", shoe: "#0c0c12" };

// Night expressway: road, lane dashes, guardrail, lamps, skyline depth.
const Road = ({ t = 0, move = 0 }: { t?: number; move?: number }) => (<group>
  <Box p={[0, -0.08, -2]} s={[40, 0.16, 28]} color="#232a36" line={0} />
  {Array.from({ length: 9 }, (_, i) => <Box key={i} p={[-12 + i * 3 - ((t * move) % 3), 0.03, -1.2]} s={[1.6, 0.05, 0.28]} color="#d8dee8" line={0} />)}
  {Array.from({ length: 9 }, (_, i) => <Box key={i} p={[-12 + i * 3 - ((t * move) % 3), 0.03, -5.4]} s={[1.6, 0.05, 0.28]} color="#c9a227" line={0} />)}
  <Box p={[0, 0.85, -7.6]} s={[34, 0.3, 0.18]} color="#8a93a8" line={1} />
  {[-12, -8, -4, 0, 4, 8, 12].map((x) => <Box key={x} p={[x, 0.4, -7.6]} s={[0.22, 0.9, 0.22]} color="#6a7386" line={1} />)}
  {[-10, -3.5, 3.5, 10].map((x) => (<group key={x}>
    <Cyl p={[x, 3.4, -8.4]} rt={0.1} h={6.8} color="#4a5468" line={1} />
    <Ball p={[x, 6.9, -8.4]} r={0.3} color="#ffe9b8" /><Glow p={[x, 6.9, -8.0]} r={1.5} color="#ffd98a" o={0.4} />
  </group>))}
  {[-13, -9.5, -6, 6.5, 10, 13.5].map((x, i) => (<group key={x}>
    <Box p={[x, 3.2 + (i % 3), -13]} s={[2.6, 6.4 + (i % 3) * 2, 1.4]} color={i % 2 ? "#182236" : "#1e2a42"} line={1} />
    {Array.from({ length: 6 }, (_, j) => <Box key={j} p={[x - 0.7 + (j % 3) * 0.7, 2 + Math.floor(j / 3) * 1.6 + (i % 2), -12.25]} s={[0.36, 0.5, 0.06]} color="#ffd98a" line={0} />)}
  </group>))}
</group>);
// Big private bus hero (side), detailed windows/panels/wheels. No logos.
const Bus = ({ x = 0, y = 0, z = -4.2, t = 0, stopped = false }: { x?: number; y?: number; z?: number; t?: number; stopped?: boolean }) => (
  <group position={[x, y + (stopped ? 0 : Math.sin(t * 9) * 0.03), z]}>
    <Box p={[0, 2.35, 0]} s={[10.6, 3.5, 2.2]} color="#dfe5ee" line={1} />
    <Box p={[0, 1.05, 0.02]} s={[10.6, 0.95, 2.24]} color="#2e5a8a" line={0} />
    <Box p={[0, 3.95, 0]} s={[10.2, 0.35, 2.0]} color="#b9c4d4" line={1} />
    {[-4.2, -2.7, -1.2, 0.3, 1.8, 3.3].map((wx) => (<group key={wx}>
      <Box p={[wx, 3.05, 1.13]} s={[1.25, 1.15, 0.06]} color="#22344e" line={1} />
      <Box p={[wx - 0.3, 3.3, 1.17]} s={[0.4, 0.55, 0.04]} color="#8fd0f2" line={0} />
    </group>))}
    <Box p={[4.75, 2.9, 1.13]} s={[0.95, 1.5, 0.06]} color="#22344e" line={1} />
    <Box p={[4.75, 1.55, 1.13]} s={[0.95, 1.15, 0.06]} color="#c7d2e0" line={1} />
    {[-3.6, 3.6].map((wx) => (<group key={wx}>
      <Cyl p={[wx, 0.62, 1.12]} rt={0.62} h={0.3} color="#14161c" line={1} rot={[Math.PI / 2, 0, 0]} />
      <Cyl p={[wx, 0.62, 1.3]} rt={0.3} h={0.1} color="#aeb8c8" line={0} rot={[Math.PI / 2, 0, 0]} />
    </group>))}
    <Ball p={[5.35, 1.35, 0.75]} r={0.22} color="#ffe9b8" /><Glow p={[5.7, 1.35, 0.9]} r={1.1} color="#ffd98a" o={0.45} />
    <Ball p={[-5.35, 1.35, 0.75]} r={0.18} color="#c23a3a" />
    <Sign p={[-1.4, 1.05, 1.18]} s={[4.6, 0.72]} text="PRIVATE BUS" bg="#2e5a8a" fg="#f5f7fa" size={120} frame="#dfe5ee" />
  </group>);
// Small stopped cars foreground (undamaged silhouettes, sober).
const Cars = ({ t = 0 }: { t?: number }) => (<group>
  {[[-4.6, "#7a889e", 0.15], [-1.4, "#5a6a84", -0.1], [2.2, "#8a94a6", 0.08], [5.2, "#4e5e78", -0.14]].map(([x, c, r]: any, i) => (
    <group key={i} position={[x, 0, -0.6 - (i % 2) * 0.9]} rotation={[0, r, 0]}>
      <Box p={[0, 0.62, 0]} s={[2.5, 0.72, 1.25]} color={c} line={1} />
      <Box p={[-0.15, 1.18, 0]} s={[1.45, 0.55, 1.1]} color="#22344e" line={1} />
      {[-0.85, 0.85].map((dx) => <Cyl key={dx} p={[dx, 0.32, 0.64]} rt={0.32} h={0.18} color="#14161c" line={0} rot={[Math.PI / 2, 0, 0]} />)}
      <Ball p={[1.28, 0.66, 0.4]} r={0.13} color="#ffe9b8" />
    </group>))}
</group>);
// Police car with steady (not flashing-strobe) light bar.
const PoliceCar = ({ x = -3.4, z = -1.4 }: { x?: number; z?: number }) => (<group position={[x, 0, z]}>
  <Box p={[0, 0.72, 0]} s={[3.6, 0.85, 1.5]} color="#eef1f6" line={1} />
  <Box p={[0, 0.45, 0.02]} s={[3.6, 0.4, 1.52]} color="#1c2a44" line={0} />
  <Box p={[-0.2, 1.38, 0]} s={[1.9, 0.62, 1.35]} color="#22344e" line={1} />
  <Box p={[-0.2, 1.82, 0]} s={[1.5, 0.24, 0.6]} color="#1c2a44" line={1} />
  <Ball p={[-0.62, 1.96, 0]} r={0.2} color="#3a7bd5" /><Glow p={[-0.62, 2.0, 0.5]} r={1.2} color="#6aa8f2" o={0.5} />
  <Ball p={[0.22, 1.96, 0]} r={0.2} color="#d54545" /><Glow p={[0.22, 2.0, 0.5]} r={1.2} color="#ff8a7a" o={0.45} />
  {[-1.25, 1.25].map((dx) => <Cyl key={dx} p={[dx, 0.38, 0.76]} rt={0.38} h={0.2} color="#14161c" line={0} rot={[Math.PI / 2, 0, 0]} />)}
  <Sign p={[0, 0.78, 0.79]} s={[2.2, 0.5]} text="POLICE" bg="#eef1f6" fg="#1c2a44" size={130} frame="#1c2a44" />
</group>);
// Hospital hero.
const Hospital = () => (<group position={[0, 0, -7.4]}>
  <Box p={[0, -0.06, 4]} s={[36, 0.12, 20]} color="#2a3242" line={0} />
  <Box p={[0, 3.6, 0]} s={[10.5, 7.2, 1.4]} color="#d8dee8" line={1} />
  <Box p={[0, 7.45, 0]} s={[11, 0.5, 1.7]} color="#8a3a3a" line={1} />
  <Box p={[0, 6.15, 0.76]} s={[0.85, 2.3, 0.1]} color="#c23a3a" line={0} />
  <Box p={[0, 6.15, 0.78]} s={[2.3, 0.85, 0.1]} color="#c23a3a" line={0} />
  {[-4, -2.4, 2.4, 4].map((x) => [2.2, 3.9].map((y) => <Box key={x + "-" + y} p={[x, y, 0.74]} s={[1.15, 1.25, 0.08]} color="#ffe9b8" line={1} />))}
  <Box p={[0, 1.35, 0.76]} s={[2.4, 2.7, 0.12]} color="#5a6a84" line={1} />
  <Sign p={[0, 4.95, 0.8]} s={[5.6, 0.85]} text="HOSPITAL" bg="#d8dee8" fg="#24365a" size={140} frame="#8a3a3a" />
  {[-6.6, 6.6].map((x) => (<group key={x}><Cyl p={[x, 1.1, 1.6]} rt={0.18} h={2.2} color="#4a3a2a" line={1} /><Ball p={[x, 3.0, 1.6]} r={1.25} color="#2e5a44" /></group>))}
</group>);
// Clock hero for 21:10.
const Clock = ({ t = 0 }: { t?: number }) => (<group position={[3.1, 4.1, -5.2]}>
  <Cyl p={[0, 0, 0]} rt={1.85} h={0.4} color="#eef1f6" line={1} rot={[Math.PI / 2, 0, 0]} />
  <Cyl p={[0, 0, 0.22]} rt={1.6} h={0.08} color="#16202f" line={0} rot={[Math.PI / 2, 0, 0]} />
  <Box p={[0.28, 0.42, 0.3]} s={[0.16, 1.05, 0.08]} color="#f5f7fa" line={0} rot={[0, 0, -0.55]} />
  <Box p={[-0.5, -0.18, 0.3]} s={[0.14, 1.35, 0.08]} color="#ffd36a" line={0} rot={[0, 0, 1.05]} />
  <Ball p={[0, 0, 0.34]} r={0.2} color="#c23a3a" />
  <Sign p={[0, -2.5, 0.3]} s={[3.6, 1.0]} text="9:10 PM" bg="#101828" fg="#ffd36a" size={170} frame="#8a93a8" />
  <Glow p={[0, 0, 0.8]} r={2.2} color="#bcd2f2" o={0.35} />
</group>);

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 3.37)} impacts={[[0.05, 0.1], [2.02, 0.1]]} /><Lights warm="#cfd9ea" />
  <Stars p={[0, 7, -14]} s={[36, 18]} t={t} top="#0a1220" bottom="#1c2a44" /><Road t={t} /><Bus t={t} stopped /><Cars t={t} />
  {t < 2.02 ? <B k={1} frame="#c23a3a" lines={[{ t: "45 VEHICLES RAMMED", s: 104, c: "#ffd36a" }, { t: "IN SINGAPORE", s: 112, c: "#f5f7fa" }]} /> : null}
  {t >= 2.02 ? <B k={pop(t, 2.02)} frame="#8fd0f2" lines={[{ t: "21 PEOPLE INJURED", s: 104, c: "#f5f7fa" }, { t: "ONE NIGHT. ONE BUS.", s: 88, c: "#8fd0f2" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(3.37, 9.6)} impacts={[[3.37, 0.09], [6.09, 0.09], [8.51, 0.1]]} /><Lights warm="#cfd9ea" />
  <Stars p={[0, 7, -14]} s={[36, 18]} t={t} top="#0a1220" bottom="#1c2a44" /><Road t={t} move={2.2} />
  <Bus x={1.1} t={t} /><PoliceCar x={-4.3} z={-1.2} />
  {t < 6.09 ? <B k={pop(t, 3.44)} frame="#8a93a8" lines={[{ t: "POLICE SAY: PRIVATE BUS", s: 84, c: "#f5f7fa" }, { t: "DRIVEN DANGEROUSLY", s: 96, c: "#ffd36a" }]} /> : null}
  {t >= 6.09 && t < 7.5 ? <B k={pop(t, 6.09)} frame="#8fd0f2" lines={[{ t: "ACROSS EXPRESSWAYS", s: 96, c: "#f5f7fa" }, { t: "WEDNESDAY EVENING", s: 92, c: "#8fd0f2" }]} /> : null}
  {t >= 7.5 ? <B k={pop(t, 7.5)} frame="#c23a3a" lines={[{ t: "REPEATED WARNINGS", s: 100, c: "#f5f7fa" }, { t: "TO STOP — IGNORED", s: 96, c: "#ff9a8a" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(9.6, 17.97)} impacts={[[9.6, 0.09], [11.55, 0.1], [15.21, 0.09]]} /><Lights warm="#cfd9ea" />
  <Stars p={[0, 7, -14]} s={[36, 18]} t={t} top="#0a1220" bottom="#1c2a44" /><Road t={t} />
  <Bus x={-1.3} z={-4.6} stopped /><PoliceCar x={3.9} z={-1.3} />
  <Person p={[-4.5, 0, -1.1]} h={5.4} look={officer} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.35 }} />
  {t >= 11.55 ? <Person p={[1.6, 0, -1.15]} h={5.4} look={officer} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.3 }} /> : null}
  {t >= 15.21 ? <Clock t={t} /> : null}
  {t < 11.55 ? <B k={pop(t, 9.67)} frame="#8fd0f2" lines={[{ t: "PURSUIT: ABOUT", s: 104, c: "#f5f7fa" }, { t: "TWO HOURS", s: 128, c: "#8fd0f2" }]} /> : null}
  {t >= 11.55 && t < 15.21 ? <B k={pop(t, 11.55)} frame="#8a93a8" lines={[{ t: "SPECIAL OPERATIONS", s: 92, c: "#f5f7fa" }, { t: "COMMAND OFFICERS", s: 92, c: "#ffd36a" }]} /> : null}
  {t >= 15.21 ? <B k={pop(t, 15.21)} frame="#8a93a8" lines={[{ t: "BUKIT TIMAH EXPRESSWAY", s: 80, c: "#f5f7fa" }, { t: "DRIVER, 40, SHOT", s: 100, c: "#ffd36a" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(17.97, 21.77)} impacts={[[17.97, 0.09], [19.4, 0.09]]} /><Lights warm="#e6ecf5" />
  <Stars p={[0, 7, -14]} s={[36, 18]} t={t} top="#0d1626" bottom="#24365a" /><Hospital />
  {[-2.6, -0.9, 0.9, 2.6].map((x, i) => (<group key={x} position={[x, 0, -2.2]}>
    <Cyl p={[0, 0.45, 0]} rt={0.22} h={0.9} color="#f0e6d2" line={1} />
    <Ball p={[0, 1.08 + Math.sin(t * 3 + i) * 0.04, 0]} r={0.16} color="#ffd36a" />
    <Glow p={[0, 1.15, 0.4]} r={0.9} color="#ffd98a" o={0.45} />
  </group>))}
  {t < 19.4 ? <B k={pop(t, 18.04)} frame="#8a93a8" lines={[{ t: "HE LATER DIED", s: 112, c: "#f5f7fa" }, { t: "IN HOSPITAL", s: 112, c: "#bcd2f2" }]} /> : null}
  {t >= 19.4 ? <B k={pop(t, 19.4)} frame="#7ae0a8" lines={[{ t: "21 INJURED:", s: 112, c: "#f5f7fa" }, { t: "NOT LIFE-THREATENING", s: 84, c: "#7ae0a8" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(21.77, 24.8)} impacts={[[21.77, 0.09]]} /><Lights warm="#e6ecf5" />
  <Box p={[0, -0.06, -2]} s={[36, 0.12, 24]} color="#2a3242" line={0} />
  <Box p={[0, 4.2, -9.6]} s={[18, 8.6, 0.8]} color="#1c2739" line={1} />
  {[-6, -3, 3, 6].map((x) => <Box key={x} p={[x, 4.2, -9.15]} s={[0.3, 8.6, 0.1]} color="#39465e" line={0} />)}
  <Sign p={[0, 7.6, -9.1]} s={[8.6, 1.15]} text="OFFICIALS" bg="#101828" fg="#bcd2f2" size={150} frame="#8a93a8" />
  <Box p={[0, 1.35, -3.4]} s={[3.4, 2.7, 1.1]} color="#39465e" line={1} />
  <Box p={[0, 2.85, -3.4]} s={[3.9, 0.3, 1.4]} color="#4a5a76" line={1} />
  <Person p={[0, 0, -4.6]} h={5.6} look={official} f={f} pose={{ mood: "deadpan", arms: "down" }} />
  {[-3.4, 3.4].map((x) => (<group key={x} position={[x, 3.1 + Math.sin(t * 1.6 + x) * 0.1, -4.4]} rotation={[0, x > 0 ? -0.3 : 0.3, 0]}>
    <Box p={[0, 0, 0]} s={[2.0, 2.7, 0.14]} color="#eef1f6" line={1} />
    {[-0.85, -0.42, 0, 0.42, 0.85].map((y, i) => <Box key={y} p={[0, y, 0.1]} s={[1.55 - i * 0.1, 0.13, 0.05]} color="#8a93a8" line={0} />)}
  </group>))}
  <B k={pop(t, 21.84)} frame="#8a93a8" lines={[{ t: "OFFICIALS SAID HE WAS", s: 84, c: "#f5f7fa" }, { t: "BELIEVED TO HAVE A HISTORY", s: 72, c: "#bcd2f2" }, { t: "OF MENTAL ILLNESS", s: 92, c: "#f5f7fa" }]} />
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(24.8, 30.37)} impacts={[[24.8, 0.09], [27.22, 0.09], [28.51, 0.09]]} /><Lights warm="#cfd9ea" />
  <Stars p={[0, 7, -14]} s={[36, 18]} t={t} top="#0a1220" bottom="#1c2a44" /><Road t={t} />
  <Bus x={-0.6} z={-4.8} stopped /><PoliceCar x={4.1} z={-1.3} />
  <Person p={[-4.6, 0, -1.1]} h={5.4} look={officer} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.35 }} />
  {t < 27.22 ? <B k={pop(t, 24.87)} frame="#7ae0a8" lines={[{ t: "POLICE: NO INITIAL", s: 96, c: "#f5f7fa" }, { t: "EVIDENCE OF TERRORISM", s: 84, c: "#7ae0a8" }]} /> : null}
  {t >= 27.22 && t < 28.51 ? <B k={pop(t, 27.22)} frame="#8a93a8" lines={[{ t: "HE ACTED ALONE", s: 112, c: "#f5f7fa" }, { t: "POLICE SAY", s: 96, c: "#bcd2f2" }]} /> : null}
  {t >= 28.51 && t < 29.8 ? <B k={pop(t, 28.51)} frame="#ffd36a" lines={[{ t: "INVESTIGATIONS", s: 112, c: "#ffd36a" }, { t: "CONTINUE", s: 128, c: "#f5f7fa" }]} /> : null}
  {t >= 29.8 ? <group position={[0, 6.3, -5.2]}><Sign p={[0, 0, 0]} s={[8.8, 1.8]} text="THE DAILY TOON NEWS" bg="#0c1424" fg="#ffd36a" size={170} frame="#8a93a8" /></group> : null}
</>);

const CUTS = [0, 3.37, 9.6, 17.97, 21.77, 24.8, 30.37];
export const FbV177: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0d1626">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0d1626" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0d1626">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#101a2c">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#101a2c">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0d1626" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(160,190,230,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
