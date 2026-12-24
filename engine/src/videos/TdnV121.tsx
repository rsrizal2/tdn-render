// TDN v121 — 121 MILLION AMERICANS vs CHRISTMAS STORM (24 Dec 2026, YouTube only).
// AAA 9 Dec: 121.46M travel Dec23-Jan3, 108.4M car, 7.94M air. USA Today 23 Dec: FlightAware 8,006 delays
// + 413 cancellations Wed 6pm ET, blizzard Midwest, tornadoes South, rain East. Weather.com 23 Dec: Texas
// tornado 1 killed Jasper County, >100k power out, Iowa interstates closed, NE flood watches 3-6in thru Christmas Eve.
// 720x1280 30fps native, 1945f.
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

const driver: Look = { skin: "#f2c894", body: "#e5233a", outfit: "shirt", hair: "short", hairColor: "#3a2a1a", shoe: "#f5f7fa" };
const traveler: Look = { skin: "#d9a06a", body: "#2456c8", outfit: "shirt", hair: "short", hairColor: "#111111", shoe: "#f5f7fa" };
const reporter: Look = { skin: "#c98a5a", body: "#0b6e4f", outfit: "suit", tie: "#ffd36a", hair: "short", hairColor: "#444444", shoe: "#0c0c12" };
const camA = (a: number, b: number): Key[] => [{ t: a, pos: [-1.2, 5.2, 16.5], look: [0, 4.2, -6], fov: 60 }, { t: b, pos: [0.9, 4.4, 13.8], look: [0, 4.0, -6], fov: 56 }];
const camB = (a: number, b: number): Key[] => [{ t: a, pos: [1.4, 6.4, 17], look: [0, 3.8, -6], fov: 62 }, { t: b, pos: [-0.8, 4.6, 14], look: [0, 4.0, -6], fov: 57 }];
const camC = (a: number, b: number): Key[] => [{ t: a, pos: [0, 3.4, 15], look: [0, 4.6, -6], fov: 58 }, { t: b, pos: [0, 5.8, 16.8], look: [0, 4.2, -6], fov: 61 }];
const World = ({ wall, glow, t, snow = 1 }: { wall: string; glow: string; t: number; snow?: number }) => (<>
  <Floor kind="carpet" a="#2e3a4a" b="#232e3d" unit={2.6} w={60} d={52} />
  <Box p={[0, 6.2, -11]} s={[28, 12.4, 0.4]} color={wall} line={0} />
  <Glow p={[0, 9, -10]} r={4.6} color={glow} o={0.3} />
  <Box p={[0, 0.06, -1]} s={[13, 0.12, 15]} color="#3d4654" line={1} />
  {[-4.4, 0, 4.4].map((x, i) => <Box key={i} p={[x, 0.16, -1]} s={[0.35, 0.06, 13]} color="#ffd36a" line={0} />)}
  {Array.from({ length: 26 }, (_, i) => <Ball key={i} p={[-8 + (i * 1.37) % 16, 2 + ((i * 2.1 + t * (1 + snow)) % 9), -9 + (i % 5)]} r={0.09 + (i % 3) * 0.04} color="#ffffff" />)}
  {[-8.8, 8.8].map((x, i) => (<group key={i}><Box p={[x, 2.6, -8.6]} s={[2.6, 5.2, 2]} color={i ? "#5a3a6e" : "#6e3a3a"} line={2} />
    <Box p={[x, 5.6, -8.6]} s={[3.1, 0.7, 2.4]} color="#f5f7fa" line={1} />
    <Box p={[x, 3.4, -7.5]} s={[0.9, 1.1, 0.1]} color="#ffd36a" line={0} /></group>))}
  <SpotCone p={[-5.5, 12.6, -7]} h={9} r={3.2} color="#fff2c0" o={0.10} rot={[0, 0, -0.35]} />
  <SpotCone p={[5.5, 12.6, -7]} h={9} r={3.2} color="#ffe9c9" o={0.10} rot={[0, 0, 0.35]} />
</>);
const Tree = ({ x = 5.6, z = -6.4, t = 0 }: { x?: number; z?: number; t?: number }) => (
  <group position={[x, 0, z]}>
    <Cyl p={[0, 0.6, 0]} rt={0.28} h={1.2} color="#5a3a22" line={1} />
    {[0, 1, 2].map((i) => <Cyl key={i} p={[0, 2 + i * 1.55, 0]} rt={0.25} rb={2.0 - i * 0.5} h={2.4} color="#0b6e4f" line={2} />)}
    {Array.from({ length: 12 }, (_, i) => <Ball key={i} p={[Math.sin(i * 2.4) * (1.6 - i * 0.09), 1.5 + i * 0.42, 1.1 - i * 0.05]} r={0.17} color={["#e5233a", "#ffd36a", "#8ae8ff"][(i + Math.floor(t * 2)) % 3]} />)}
    <Ball p={[0, 6.15, 0]} r={0.34} color="#ffd36a" /><Glow p={[0, 6.15, 0.4]} r={1.1} color="#ffd36a" o={0.4} />
  </group>);
const Car = ({ x = -1.4, y = 1.55, z = -5.6, sc = 1, t = 0, col = "#e5233a", label = "121M" }: { x?: number; y?: number; z?: number; sc?: number; t?: number; col?: string; label?: string }) => (
  <group position={[x + Math.sin(t * 1.1) * 0.25, y + Math.abs(Math.sin(t * 5)) * 0.05, z]} scale={[sc, sc, sc]} rotation={[0, Math.sin(t * 0.5) * 0.06, 0]}>
    <Box p={[0, 0, 0]} s={[5.6, 1.5, 2.3]} color={col} line={2} />
    <Box p={[-0.3, 1.05, 0]} s={[3.1, 1.25, 2.05]} color="#8ae8ff" line={2} />
    <Box p={[-0.3, 1.72, 0]} s={[3.3, 0.28, 2.2]} color="#f5f7fa" line={1} />
    <Box p={[2.85, -0.15, 0]} s={[0.35, 0.9, 2.0]} color="#ffd36a" line={1} />
    <Sign p={[0.4, 0.05, 1.18]} s={[2.5, 1.0]} text={label} bg="#101828" fg="#ffd36a" size={80} frame="#ffd36a" />
    {[-1.9, 1.9].map((wx, i) => (<group key={i}><Cyl p={[wx, -0.95, 1.05]} rt={0.72} h={0.4} color="#14181f" line={2} rot={[Math.PI / 2, 0, 0]} />
      <Cyl p={[wx, -0.95, 1.28]} rt={0.34} h={0.1} color="#c9d4e4" line={1} rot={[Math.PI / 2, 0, 0]} /></group>))}
    <Box p={[-0.3, 2.15, 0]} s={[1.7, 0.55, 1.2]} color="#2456c8" line={1} />
    <Box p={[-0.3, 2.15, 0.62]} s={[1.74, 0.18, 0.06]} color="#ffd36a" line={0} />
  </group>);
const Plane = ({ x = 0, y = 6.4, z = -6.2, sc = 1, t = 0, label = "7.94M FLYING" }: { x?: number; y?: number; z?: number; sc?: number; t?: number; label?: string }) => (
  <group position={[x + Math.sin(t * 0.8) * 0.5, y + Math.sin(t * 1.6) * 0.22, z]} scale={[sc, sc, sc]} rotation={[0, 0, Math.sin(t * 0.9) * 0.05]}>
    <Cyl p={[0, 0, 0]} rt={0.95} h={7.4} color="#f5f7fa" line={2} rot={[0, 0, Math.PI / 2]} />
    <Cyl p={[4.15, 0, 0]} rt={0.12} rb={0.95} h={1.5} color="#dfe9f5" line={2} rot={[0, 0, -Math.PI / 2]} />
    <Box p={[-0.2, -0.55, 0]} s={[1.7, 0.22, 6.4]} color="#2456c8" line={2} />
    <Box p={[-3.6, 0.95, 0]} s={[1.1, 1.9, 0.22]} color="#e5233a" line={2} />
    {Array.from({ length: 7 }, (_, i) => <Ball key={i} p={[-2.7 + i * 0.85, 0.32, 0.92]} r={0.19} color="#101828" />)}
    <Sign p={[0.3, -0.28, 0.98]} s={[4.2, 1.15]} text={label} bg="#101828" fg="#8ae8ff" size={96} frame="#8ae8ff" />
    {[-2.1, 2.1].map((wz, i) => <Cyl key={i} p={[-0.2, -1.05, wz]} rt={0.42} h={1.15} color="#2a3448" line={1} rot={[0, 0, Math.PI / 2]} />)}
  </group>);
const Tornado = ({ x = 0, z = -6.2, t = 0 }: { x?: number; z?: number; t?: number }) => (
  <group position={[x + Math.sin(t * 1.3) * 0.4, 0, z]}>
    {Array.from({ length: 9 }, (_, i) => <Cyl key={i} p={[Math.sin(t * 4 + i * 1.2) * (0.25 + i * 0.13), 0.7 + i * 0.95, 0]} rt={0.55 + i * 0.34} rb={0.4 + i * 0.3} h={1.05} color={i % 2 ? "#5a6a7e" : "#7a8a9e"} line={1} />)}
    <Ball p={[0, 9.4, 0]} r={2.6} s={[1.7, 0.62, 0.8]} color="#3d4654" />
    <Ball p={[-2.4, 9.0, 0]} r={1.7} s={[1.4, 0.6, 0.8]} color="#4a586a" />
    <Ball p={[2.4, 9.0, 0]} r={1.7} s={[1.4, 0.6, 0.8]} color="#4a586a" />
  </group>);
const Crowd = ({ t }: { t: number }) => (<>
  {[0, 1].map((row) => Array.from({ length: 9 - row }, (_, i) => {
    const x = (i - (8 - row) / 2) * (2.15 + row * 0.35), z = 2.4 - row * 2.0, bob = Math.sin(t * 3.4 + i * 1.7 + row * 2.3) * 0.1;
    return (<group key={`${row}-${i}`} position={[x, bob, z]}>
      <Box p={[0, 0.5, 0]} s={[1.0, 1.0, 0.6]} color={["#2456c8", "#ffd36a", "#e5233a", "#0b6e4f"][(i + row) % 4]} line={1} />
      <Ball p={[0, 1.32, 0]} r={0.4} s={[0.95, 1.05, 0.95]} color={["#8a5a3a", "#d9a06a", "#f2c894", "#c98a5a"][(i + row * 2) % 4]} />
      <Cyl p={[0, 1.72, 0]} rt={0.42} rb={0.48} h={0.28} color="#e5233a" line={1} />
    </group>);
  }))}
</>);
const TopBoard = ({ k, bg, frame, lines }: { k: number; bg: string; frame: string; lines: { t: string; s?: number; c?: string }[] }) => (
  <group position={[-0.6, 11.9, -4.6]} scale={[Math.max(k, 0.01), Math.max(k, 0.01), 1]}><Board p={[0, 0, 0]} w={8.0} bg={bg} frame={frame} lines={lines} /></group>
);
const S1 = ({ t, f }: Ctx) => { const bK = seg(t, 0, 0.35, Easing.out(Easing.back(1.7))); const sK = seg(t, 3.0, 3.55, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(0, 5.78)} impacts={[[0.15, 0.11], [3.2, 0.1]]} /><Lights warm="#ffe9c9" />
  <World wall="#0d2a3e" glow="#ffd36a" t={t} /><Tree t={t} />
  <Car t={t} label="121 MILLION" />
  <Plane t={t} y={7.6} sc={0.72} label="CHRISTMAS" />
  <Person p={[-4.7, 0, -2.2]} h={4.5} look={driver} f={f} pose={{ mood: "worry", arms: "point", armK: 0.95, armR: [0.95, 0.7], lookX: 0.4 }} />
  <Crowd t={t} />
  {t < 3.0 ? <TopBoard k={bK} bg="#101828" frame="#e5233a" lines={[{ t: "121 MILLION", s: 128, c: "#ffd36a" }, { t: "AMERICANS TRAVELING", s: 60, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#2e0d18" frame="#8ae8ff" lines={[{ t: "STORM CRASHES", s: 112, c: "#8ae8ff" }, { t: "THE CHRISTMAS PARTY", s: 60, c: "#ffffff" }]} /> : null}
</>); };
const S2 = ({ t, f }: Ctx) => { const bK = seg(t, 6.0, 6.55, Easing.out(Easing.back(1.7))); const sK = seg(t, 11.2, 11.75, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(5.78, 15.55)} impacts={[[6.2, 0.1], [11.4, 0.09]]} /><Lights warm="#ffd9a8" />
  <World wall="#123a2a" glow="#ffd36a" t={t} /><Tree x={-6.2} t={t} />
  <Box p={[0.6, 4.6, -6.4]} s={[7.6, 6.8, 0.5]} color="#f7efda" line={2} />
  <Sign p={[0.6, 7.0, -6.08]} s={[6.8, 1.5]} text="121.46 MILLION" bg="#f7efda" fg="#b8452e" size={88} frame="#f7efda" />
  <Sign p={[0.6, 5.1, -6.08]} s={[6.8, 1.4]} text="DEC 23 - JAN 3" bg="#f7efda" fg="#101828" size={84} frame="#f7efda" />
  <Sign p={[0.6, 3.3, -6.08]} s={[6.8, 1.4]} text="50+ MILES FROM HOME" bg="#f7efda" fg="#0b6e4f" size={66} frame="#f7efda" />
  <Sign p={[0.6, 1.7, -6.08]} s={[6.8, 1.2]} text="NEAR LAST YEAR'S RECORD" bg="#101828" fg="#ffd36a" size={58} frame="#ffd36a" />
  <Person p={[4.7, 0, -2.0]} h={4.4} look={reporter} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [-0.9, 0.7], lookX: -0.4 }} />
  <Crowd t={t} />
  {t < 11.2 ? <TopBoard k={bK} bg="#0b2a18" frame="#ffd36a" lines={[{ t: "AAA FORECAST", s: 116, c: "#ffd36a" }, { t: "121.46 MILLION PEOPLE", s: 58, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0b2a18" frame="#e5233a" lines={[{ t: "ALMOST A RECORD", s: 104, c: "#8affc1" }, { t: "121.52M LAST YEAR", s: 60, c: "#ffffff" }]} /> : null}
</>); };
const S3 = ({ t, f }: Ctx) => { const bK = seg(t, 15.75, 16.3, Easing.out(Easing.back(1.7))); const sK = seg(t, 18.9, 19.45, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camC(15.55, 21.75)} impacts={[[16.0, 0.09], [19.1, 0.09]]} /><Lights warm="#c9d9ff" />
  <World wall="#0d1b3e" glow="#8ae8ff" t={t} />
  <Car t={t} x={-1.8} y={1.7} label="108.4M DRIVING" />
  <Car t={t + 2} x={3.4} y={1.35} z={-7.6} sc={0.68} col="#2456c8" label="ROAD TRIP" />
  <Plane t={t} y={7.4} sc={0.8} />
  <Person p={[4.7, 0, -2.0]} h={4.4} look={traveler} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [-0.9, 0.6], lookX: -0.4 }} />
  <Crowd t={t} />
  {t < 18.9 ? <TopBoard k={bK} bg="#0d1b3e" frame="#ffd36a" lines={[{ t: "108.4M DRIVING", s: 112, c: "#ffd36a" }, { t: "MOST HIT THE ROAD", s: 60, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0d1b3e" frame="#8ae8ff" lines={[{ t: "7.94M FLYING", s: 116, c: "#8ae8ff" }, { t: "AIRPORTS PACKED TOO", s: 60, c: "#ffffff" }]} /> : null}
</>); };
const S4 = ({ t, f }: Ctx) => { const bK = seg(t, 21.95, 22.5, Easing.out(Easing.back(1.7))); const sK = seg(t, 26.4, 26.95, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(21.75, 30.95)} impacts={[[22.2, 0.12], [26.6, 0.1]]} /><Lights warm="#c9fff6" />
  <World wall="#16283e" glow="#8ae8ff" t={t} snow={3} />
  <Car t={t} x={-1.6} y={1.7} col="#2456c8" label="IOWA" />
  <Box p={[0, 0.55, -4.2]} s={[14, 1.1, 1.6]} color="#ffffff" line={1} />
  <Box p={[3.8, 4.4, -6.2]} s={[3.6, 3.4, 0.4]} color="#e5233a" line={2} />
  <Sign p={[3.8, 5.2, -5.95]} s={[3.2, 1.2]} text="INTERSTATE" bg="#e5233a" fg="#ffffff" size={64} frame="#e5233a" />
  <Sign p={[3.8, 3.7, -5.95]} s={[3.2, 1.4]} text="CLOSED" bg="#101828" fg="#ffd36a" size={92} frame="#ffd36a" />
  <Person p={[-4.7, 0, -2.0]} h={4.4} look={driver} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.6], lookX: 0.4, nerv: 0.4 }} />
  <Crowd t={t} />
  {t < 26.4 ? <TopBoard k={bK} bg="#101828" frame="#8ae8ff" lines={[{ t: "BLIZZARD: IOWA", s: 112, c: "#8ae8ff" }, { t: "BUSIEST DAY TURNED BRUTAL", s: 52, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#101828" frame="#e5233a" lines={[{ t: "TRAVEL NEARLY", s: 104, c: "#ffffff" }, { t: "IMPOSSIBLE", s: 84, c: "#ff8a9a" }]} /> : null}
</>); };
const S5 = ({ t, f }: Ctx) => { const bK = seg(t, 31.15, 31.7, Easing.out(Easing.back(1.7))); const sK = seg(t, 34.8, 35.35, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(30.95, 37.56)} impacts={[[31.4, 0.1], [35.0, 0.09]]} /><Lights warm="#d9d9d9" />
  <World wall="#2a2f3a" glow="#7a8a9e" t={t} snow={0.4} />
  <Tornado t={t} x={-1.8} />
  <Box p={[4.2, 2.2, -6.6]} s={[3.4, 4.4, 2]} color="#4a3a2a" line={2} />
  <Box p={[4.2, 4.7, -6.6]} s={[3.9, 0.6, 2.4]} color="#2a3448" line={1} />
  <Sign p={[4.2, 3.2, -5.55]} s={[3.0, 1.2]} text="TEXAS" bg="#101828" fg="#ffd36a" size={84} frame="#ffd36a" />
  <Sign p={[4.2, 1.6, -5.55]} s={[3.0, 1.2]} text="JASPER COUNTY" bg="#101828" fg="#ffffff" size={56} frame="#101828" />
  <Person p={[4.7, 0, -2.0]} h={4.4} look={reporter} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.3, lookX: -0.4 }} />
  <Crowd t={t} />
  {t < 34.8 ? <TopBoard k={bK} bg="#1c1f26" frame="#ffd36a" lines={[{ t: "TORNADO: TEXAS", s: 104, c: "#ffd36a" }, { t: "ONE PERSON KILLED", s: 62, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#1c1f26" frame="#8ae8ff" lines={[{ t: "100,000+ HOMES", s: 104, c: "#8ae8ff" }, { t: "WITHOUT POWER", s: 66, c: "#ffffff" }]} /> : null}
</>); };
const S6 = ({ t, f }: Ctx) => { const bK = seg(t, 37.76, 38.31, Easing.out(Easing.back(1.7))); const sK = seg(t, 41.6, 42.15, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camC(37.56, 45.04)} impacts={[[38.0, 0.1], [41.8, 0.11]]} /><Lights warm="#ffd9d9" />
  <World wall="#241a3e" glow="#ff8a2a" t={t} />
  <Plane t={t} y={7.8} sc={0.85} label="DELAYED" />
  <Box p={[0, 3.4, -6.6]} s={[8.2, 4.6, 0.5]} color="#101828" line={2} />
  <Sign p={[0, 4.9, -6.3]} s={[7.6, 1.5]} text="8,006 DELAYED" bg="#101828" fg="#ffd36a" size={110} frame="#101828" />
  <Sign p={[0, 3.2, -6.3]} s={[7.6, 1.5]} text="413 CANCELLED" bg="#101828" fg="#ff8a9a" size={110} frame="#101828" />
  <Sign p={[0, 1.7, -6.3]} s={[7.4, 1.1]} text="WEDNESDAY EVENING, FLIGHTAWARE" bg="#101828" fg="#8ae8ff" size={52} frame="#101828" />
  <Person p={[-4.7, 0, -2.0]} h={4.4} look={traveler} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.6], lookX: 0.4, nerv: 0.4 }} />
  <Crowd t={t} />
  {t < 41.6 ? <TopBoard k={bK} bg="#101828" frame="#ffd36a" lines={[{ t: "8,006 FLIGHTS DELAYED", s: 88, c: "#ffd36a" }, { t: "ACROSS AMERICA", s: 62, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#2e0d18" frame="#e5233a" lines={[{ t: "413 CANCELLED", s: 112, c: "#ff8a9a" }, { t: "CHRISTMAS PLANS GROUNDED", s: 54, c: "#ffffff" }]} /> : null}
</>); };
const S7 = ({ t, f }: Ctx) => { const bK = seg(t, 45.24, 45.79, Easing.out(Easing.back(1.7))); const sK = seg(t, 50.2, 50.75, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(45.04, 54.71)} impacts={[[45.5, 0.1], [50.4, 0.1]]} /><Lights warm="#c9d9ff" />
  <World wall="#0d2a4e" glow="#2456c8" t={t} snow={2.2} />
  {[-4.6, -1.6, 1.6, 4.6].map((x, i) => (<group key={i}><Box p={[x, 3.2 + (i % 2), -7]} s={[2.4, 6.4 + (i % 2) * 2, 2]} color={["#2a3448", "#3a4a6e", "#2456c8", "#2a3448"][i]} line={2} />
    {Array.from({ length: 6 }, (_, j) => <Box key={j} p={[x - 0.6 + (j % 2) * 1.2, 1.6 + Math.floor(j / 2) * 1.7, -5.95]} s={[0.7, 0.9, 0.08]} color="#ffd36a" line={0} />)}</group>))}
  <Box p={[0, 0.75, -3.6]} s={[15, 1.5, 3.2]} color="#1d7ac8" line={1} />
  <Car t={t} x={-1.2} y={2.15} z={-4.4} sc={0.85} col="#0b6e4f" label="FLOOD WATCH" />
  <Person p={[4.7, 0, -2.0]} h={4.4} look={reporter} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [-0.9, 0.6], lookX: -0.4 }} />
  <Crowd t={t} />
  {t < 50.2 ? <TopBoard k={bK} bg="#0d1b3e" frame="#8ae8ff" lines={[{ t: "NOW: FLOODS EAST", s: 104, c: "#8ae8ff" }, { t: "VIRGINIA TO MAINE", s: 62, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0d1b3e" frame="#ffd36a" lines={[{ t: "3-6 INCHES OF RAIN", s: 96, c: "#ffd36a" }, { t: "NYC, PHILLY, BOSTON", s: 62, c: "#ffffff" }]} /> : null}
</>); };
const S8 = ({ t, f }: Ctx) => { const bK = seg(t, 54.91, 55.46, Easing.out(Easing.back(1.7))); const sK = seg(t, 60.4, 60.95, Easing.out(Easing.back(1.7))); const brandK = seg(t, 62.8, 63.35, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(54.71, 64.83)} impacts={[[55.2, 0.11], [60.7, 0.1]]} /><Lights warm="#ffe9c9" />
  <World wall="#0d2a3e" glow="#ffd36a" t={t} snow={1.6} /><Tree t={t} />
  <Car t={t} x={-2.2} y={1.7} label="121 MILLION" />
  <Tornado t={t} x={4.6} z={-7.4} />
  <Plane t={t} y={8.2} sc={0.62} label="CHRISTMAS EVE" />
  <Person p={[-4.7, 0, -2.2]} h={4.5} look={driver} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [0.95, 0.6], lookX: 0.4 }} />
  <Person p={[4.7, 0, -2.2]} h={4.5} look={traveler} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [-0.95, 0.6], lookX: -0.4 }} />
  <Crowd t={t} />
  {t < 60.4 ? <TopBoard k={bK} bg="#101828" frame="#ffd36a" lines={[{ t: "CHASING CHRISTMAS", s: 100, c: "#ffd36a" }, { t: "STORM CHASING THEM", s: 62, c: "#8ae8ff" }]} /> : null}
  {sK > 0.02 && t < 62.8 ? <TopBoard k={sK} bg="#101828" frame="#e5233a" lines={[{ t: "BRAVE IT HOME?", s: 112, c: "#8affc1" }, { t: "OR STAY PUT?", s: 72, c: "#ff8a9a" }]} /> : null}
  {brandK > 0.02 ? <group position={[-1.2, 11.9, -4.6]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[7.4, 0.85]} text="THE DAILY TOON NEWS" bg="#0d1b3e" fg="#ffd36a" size={68} frame="#7a4a8c" /></group> : null}
</>); };
const CUTS = [0, 5.78, 15.55, 21.75, 30.95, 37.56, 45.04, 54.71, 64.83];
export const TdnV121: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#081a2e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a2418" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0a142e" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#101c2e" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1c1f26" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#180f30" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0a1c3e" trans="whip">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#081a2e" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,211,106,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
