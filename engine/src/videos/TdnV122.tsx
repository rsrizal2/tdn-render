// TDN v122 — 331-0: TRUMP vs the chip export bill.
// Export Controls Modernization Act: Senate unanimous consent 20 Dec 2026, House 331-0 21 Dec;
// Trump has NOT signed/vetoed, "We'll see", reportedly warned "large-scale trade war, and worse",
// shield only Nvidia Blackwell + future elite chips, "sell them everything else" (WSJ via Reuters 23 Dec,
// Bloomberg 24 Dec). China reportedly weighing broad rare-earth export restrictions incl. possible
// outright ban if bill becomes law (Reuters 23 Dec, two people familiar; nothing decided).
// Deadline 1 Jan: inaction = law without signature; veto -> possible override. 720x1280 30fps, 1932f.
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
const trump: Look = { skin: "#e8b98d", body: "#101828", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#e8c85a", shoe: "#0c0c12" };
const lawmaker: Look = { skin: "#d9a06a", body: "#2456c8", outfit: "suit", tie: "#ffd36a", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const envoy: Look = { skin: "#f2c894", body: "#8a1020", outfit: "suit", tie: "#ffd36a", hair: "short", hairColor: "#111111", shoe: "#0c0c12" };
const camA = (a: number, b: number): Key[] => [{ t: a, pos: [-1.2, 5.2, 16.5], look: [0, 4.2, -6], fov: 60 }, { t: b, pos: [0.9, 4.4, 13.8], look: [0, 4.0, -6], fov: 56 }];
const camB = (a: number, b: number): Key[] => [{ t: a, pos: [1.4, 6.4, 17], look: [0, 3.8, -6], fov: 62 }, { t: b, pos: [-0.8, 4.6, 14], look: [0, 4.0, -6], fov: 57 }];
const camC = (a: number, b: number): Key[] => [{ t: a, pos: [0, 3.4, 15], look: [0, 4.6, -6], fov: 58 }, { t: b, pos: [0, 5.8, 16.8], look: [0, 4.2, -6], fov: 61 }];
/* capitol hall world: columns, dome glow, marble floor, depth */
const Hall = ({ wall, glow, t }: { wall: string; glow: string; t: number }) => (<>
  <Floor kind="carpet" a="#3a4258" b="#2c3348" unit={2.6} w={60} d={52} />
  <Box p={[0, 6.2, -11]} s={[28, 12.4, 0.4]} color={wall} line={0} />
  <Glow p={[0, 9, -10]} r={4.6} color={glow} o={0.3} />
  {[-9.5, -6.8, 6.8, 9.5].map((x, i) => (<group key={i}>
    <Cyl p={[x, 5.4, -8.6]} rt={0.62} rb={0.72} h={10.8} color="#e8e2d2" line={1} />
    <Box p={[x, 11.15, -8.6]} s={[1.9, 0.7, 1.9]} color="#d8cfb8" line={1} />
    <Box p={[x, 0.35, -8.6]} s={[1.9, 0.7, 1.9]} color="#d8cfb8" line={1} />
  </group>))}
  <Ball p={[0, 15.1, -11.6]} r={2.0} s={[1.4, 0.55, 0.5]} color="#cfe4f2" />
  <Cyl p={[0, 16.1, -11.6]} rt={0.16} rb={0.16} h={1.6} color="#ffd36a" line={0} />
  {Array.from({ length: 13 }, (_, i) => <Ball key={i} p={[-7.2 + i * 1.2, 12.35, -10.2]} r={0.2} color={(i + Math.floor(t * 3)) % 2 ? "#8ae8ff" : "#ffd36a"} />)}
  <SpotCone p={[-5.5, 12.6, -7]} h={9} r={3.2} color="#fff2c0" o={0.10} rot={[0, 0, -0.35]} />
  <SpotCone p={[5.5, 12.6, -7]} h={9} r={3.2} color="#ffe9c9" o={0.10} rot={[0, 0, 0.35]} />
</>);
const TopBoard = ({ k, bg, frame, lines }: { k: number; bg: string; frame: string; lines: { t: string; s?: number; c?: string }[] }) => (
  <group position={[0, 11.3, -10.4]} scale={[Math.max(k, 0.01), Math.max(k, 0.01), 1]}><Board p={[0, 0, 0]} w={11.8} bg={bg} frame={frame} lines={lines} /></group>
);
/* giant detailed AI chip hero */
const Chip = ({ x = 0, y = 4.6, z = -5.6, sc = 1, col = "#123a2a", label = "AI CHIP", t = 0 }: { x?: number; y?: number; z?: number; sc?: number; col?: string; label?: string; t?: number }) => (<group position={[x, y + Math.sin(t * 1.8) * 0.08, z]} scale={[sc, sc, sc]} rotation={[0, Math.sin(t * 0.6) * 0.12, -0.02]}>
  <Box p={[0, 0, 0]} s={[6.4, 6.4, 0.7]} color={col} line={2} />
  <Box p={[0, 0, 0.42]} s={[4.6, 4.6, 0.18]} color="#0a1f16" line={1} />
  <Box p={[0, 0, 0.56]} s={[2.9, 2.9, 0.14]} color="#1d7a4a" line={1} />
  <Sign p={[0, 0.55, 0.68]} s={[3.6, 1.2]} text={label} bg="#1d7a4a" fg="#c9ffd9" size={96} frame="#1d7a4a" />
  <Sign p={[0, -1.05, 0.68]} s={[3.2, 0.9]} text="ELITE CLASS" bg="#0a1f16" fg="#ffd36a" size={72} frame="#0a1f16" />
  {Array.from({ length: 7 }, (_, i) => <Box key={`t${i}`} p={[-2.7 + i * 0.9, 3.65, 0]} s={[0.42, 0.95, 0.3]} color="#ffd36a" line={0} />)}
  {Array.from({ length: 7 }, (_, i) => <Box key={`b${i}`} p={[-2.7 + i * 0.9, -3.65, 0]} s={[0.42, 0.95, 0.3]} color="#ffd36a" line={0} />)}
  {Array.from({ length: 7 }, (_, i) => <Box key={`l${i}`} p={[-3.65, -2.7 + i * 0.9, 0]} s={[0.95, 0.42, 0.3]} color="#ffd36a" line={0} />)}
  {Array.from({ length: 7 }, (_, i) => <Box key={`r${i}`} p={[3.65, -2.7 + i * 0.9, 0]} s={[0.95, 0.42, 0.3]} color="#ffd36a" line={0} />)}
  <Ball p={[-2.55, 2.55, 0.5]} r={0.3} color="#e5233a" />
</group>);
/* giant bill document with pen */
const Bill = ({ p, label = "EXPORT CONTROLS ACT", stamp }: { p: V3; label?: string; stamp?: string }) => (<group position={p}>
  <Box p={[0, 0, 0]} s={[6.6, 8.4, 0.3]} color="#f7efda" line={2} />
  <Sign p={[0, 3.2, 0.22]} s={[6.0, 1.15]} text={label} bg="#f7efda" fg="#101828" size={64} frame="#f7efda" />
  {[-1.9, -0.9, 0.1, 1.1].map((y, i) => <Box key={i} p={[0, y + 0.6, 0.2]} s={[5.2 - (i % 2) * 0.9, 0.18, 0.06]} color="#b8a888" line={0} />)}
  <Box p={[-1.6, -3.1, 0.2]} s={[2.8, 0.14, 0.06]} color="#101828" line={0} />
  <Sign p={[-1.6, -3.75, 0.22]} s={[2.9, 0.8]} text="SIGNATURE?" bg="#f7efda" fg="#8a1020" size={64} frame="#f7efda" />
  <Ball p={[2.15, -2.9, 0.28]} r={0.95} color="#ffd36a" />
  <Sign p={[2.15, -2.9, 1.28]} s={[1.55, 0.95]} text="331-0" bg="#ffd36a" fg="#7a4a00" size={84} frame="#ffd36a" />
  {stamp ? <group rotation={[0, 0, -0.18]}><Sign p={[0, -0.4, 0.55]} s={[5.6, 1.5]} text={stamp} bg="#2e0d18" fg="#ff8a9a" size={110} frame="#e5233a" /></group> : null}
</group>);
/* giant horseshoe magnet hero (rare earth) */
const Magnet = ({ p, t }: { p: V3; t: number }) => (<group position={[p[0], p[1] + Math.sin(t * 1.6) * 0.09, p[2]]} rotation={[0, Math.sin(t * 0.55) * 0.1, 0]}>
  <Box p={[-2.15, 0.4, 0]} s={[2.1, 6.6, 1.7]} color="#e5233a" line={2} />
  <Box p={[2.15, 0.4, 0]} s={[2.1, 6.6, 1.7]} color="#e5233a" line={2} />
  <Box p={[0, 3.15, 0]} s={[6.4, 1.7, 1.7]} color="#e5233a" line={2} />
  <Box p={[-2.15, -3.35, 0]} s={[2.1, 1.15, 1.72]} color="#f5f7fa" line={1} />
  <Box p={[2.15, -3.35, 0]} s={[2.1, 1.15, 1.72]} color="#f5f7fa" line={1} />
  <Sign p={[0, 3.15, 0.92]} s={[5.6, 1.3]} text="RARE EARTH" bg="#e5233a" fg="#ffffff" size={92} frame="#e5233a" />
  {[-2.15, 2.15].map((x, i) => <Sign key={i} p={[x, -3.35, 0.92]} s={[1.8, 0.95]} text={i ? "S" : "N"} bg="#f5f7fa" fg="#101828" size={96} frame="#f5f7fa" />)}
  {Array.from({ length: 6 }, (_, i) => <Ball key={i} p={[-2.6 + i * 1.05, -4.9 - Math.abs(Math.sin(t * 2.4 + i)) * 0.35, 0.4]} r={0.26} color="#ffd36a" />)}
</group>);

const S1 = ({ t, f }: Ctx) => { const bK = seg(t, 0, 0.35, Easing.out(Easing.back(1.7))); const sK = seg(t, 4.6, 5.15, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(0, 8.47)} impacts={[[0.15, 0.11], [4.8, 0.09]]} /><Lights warm="#ffe9c9" />
  <Hall wall="#101828" glow="#e5233a" t={t} />
  <Chip sc={0.92} t={t} label="BLACKWELL" />
  <Person p={[-5.2, 0, -2.2]} h={4.6} look={trump} f={f} pose={{ mood: "angry", arms: "point", armK: 0.95, armR: [0.95, 0.6], lookX: 0.4 }} />
  <Person p={[5.2, 0, -2.2]} h={4.3} look={lawmaker} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [-0.95, 0.6], lookX: -0.4 }} />
  {t < 4.6 ? <TopBoard k={bK} bg="#101828" frame="#e5233a" lines={[{ t: "331-0", s: 150, c: "#ffd36a" }, { t: "TRUMP vs CONGRESS", s: 72, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#2e0d18" frame="#e5233a" lines={[{ t: "TRUMP MAY VETO IT", s: 92, c: "#ff8a9a" }, { t: "CHINA READY TO STRIKE BACK?", s: 58, c: "#ffffff" }]} /> : null}
</>); };
const S2 = ({ t, f }: Ctx) => { const bK = seg(t, 8.65, 9.2, Easing.out(Easing.back(1.7))); const sK = seg(t, 13.1, 13.65, Easing.out(Easing.back(1.7))); const kK = seg(t, 15.55, 16.1, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(8.47, 17.35)} impacts={[[8.8, 0.09], [13.3, 0.1], [15.75, 0.09]]} /><Lights warm="#c9d9ff" />
  <Hall wall="#14264a" glow="#8ae8ff" t={t} />
  {[0, 1, 2].map((row) => Array.from({ length: 7 - row }, (_, i) => {
    const x = (i - (6 - row) / 2) * (2.2 + row * 0.4), z = -3.4 - row * 1.9, bob = Math.sin(t * 3.2 + i * 1.6 + row * 2.1) * 0.09;
    return (<group key={`${row}-${i}`} position={[x, bob, z]}>
      <Box p={[0, 0.85, 0]} s={[1.35, 1.7, 0.8]} color={["#2456c8", "#e5233a", "#101828"][(i + row) % 3]} line={1} />
      <Ball p={[0, 2.15, 0]} r={0.52} s={[0.95, 1.05, 0.95]} color={["#8a5a3a", "#d9a06a", "#f2c894", "#c98a5a"][(i + row * 2) % 4]} />
      <Sign p={[0, 3.15, 0.2]} s={[0.95, 0.8]} text="YES" bg="#0b2a18" fg="#8affc1" size={72} frame="#2fd46a" />
    </group>);
  }))}
  <Bill p={[0, 6.4, -8.2]} />
  {t < 13.1 ? <TopBoard k={bK} bg="#0d1b3e" frame="#8ae8ff" lines={[{ t: "SENATE: UNANIMOUS", s: 100, c: "#8ae8ff" }, { t: "NOT ONE OBJECTION", s: 60, c: "#ffffff" }]} /> : null}
  {sK > 0.02 && t < 15.55 ? <TopBoard k={sK} bg="#0d1b3e" frame="#ffd36a" lines={[{ t: "HOUSE: 331-0", s: 124, c: "#ffd36a" }, { t: "EXPORT CONTROLS MODERNIZATION ACT", s: 50, c: "#ffffff" }]} /> : null}
  {kK > 0.02 ? <TopBoard k={kK} bg="#0b2a18" frame="#2fd46a" lines={[{ t: "NOT ONE SAID NO", s: 110, c: "#8affc1" }, { t: "ZERO. NONE. NOBODY.", s: 58, c: "#ffffff" }]} /> : null}
</>); };
const S3 = ({ t, f }: Ctx) => { const bK = seg(t, 17.55, 18.1, Easing.out(Easing.back(1.7))); const sK = seg(t, 22.4, 22.95, Easing.out(Easing.back(1.7))); const gate = seg(t, 18.2, 19.6); return (<>
  <Cam t={t} keys={camC(17.35, 26.3)} impacts={[[17.8, 0.09], [22.7, 0.1]]} /><Lights warm="#ffd9a8" />
  <Hall wall="#2e2008" glow="#ffd36a" t={t} />
  <Chip x={-3.1} sc={0.78} t={t} label="AI CHIP" />
  <group position={[2.9, 0, -5.6]}>
    <Box p={[0, 3.4, 0]} s={[4.6, 6.8, 0.5]} color="#2a3448" line={2} />
    {Array.from({ length: 5 }, (_, i) => <Box key={i} p={[-1.8 + i * 0.9, 3.4, 0.34]} s={[0.34, 6.2 * Math.max(gate, 0.05), 0.2]} color="#ffd36a" line={0} />)}
    <Sign p={[0, 7.55, 0.2]} s={[4.8, 1.1]} text="CHINA: BLOCKED" bg="#2e0d18" fg="#ff8a9a" size={72} frame="#e5233a" />
    <Ball p={[0, 5.1, 0.55]} r={0.72} color="#e5233a" />
    <Sign p={[0, 5.1, 1.32]} s={[1.3, 0.95]} text="NO" bg="#e5233a" fg="#ffffff" size={96} frame="#e5233a" />
  </group>
  <Person p={[-5.3, 0, -1.8]} h={4.3} look={lawmaker} f={f} pose={{ mood: "angry", arms: "point", armK: 0.9, armR: [0.95, 0.5], lookX: 0.5 }} />
  <Person p={[5.4, 0, -1.8]} h={4.3} look={envoy} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.35, lookX: -0.5 }} />
  {t < 22.4 ? <TopBoard k={bK} bg="#2e1808" frame="#ffd36a" lines={[{ t: "BLOCK CHINA'S AI CHIPS", s: 88, c: "#ffd36a" }, { t: "AND CHIPMAKING EQUIPMENT", s: 56, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#2e1808" frame="#8ae8ff" lines={[{ t: "TRACK EVERY CHIP", s: 100, c: "#8ae8ff" }, { t: "ALLIES MUST MATCH US CURBS", s: 56, c: "#ffffff" }]} /> : null}
</>); };
const S4 = ({ t, f }: Ctx) => { const bK = seg(t, 26.5, 27.05, Easing.out(Easing.back(1.7))); const sK = seg(t, 28.2, 28.75, Easing.out(Easing.back(1.7))); const kK = seg(t, 31.0, 31.55, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(26.3, 35.23)} impacts={[[26.7, 0.09], [28.5, 0.08], [31.3, 0.11]]} /><Lights warm="#ffe9f2" />
  <Hall wall="#2e1428" glow="#ff8ac9" t={t} />
  <Bill p={[0, 5.2, -6.2]} stamp={t > 31.0 ? "NOT SIGNED" : undefined} />
  <group position={[3.9, 2.2 + Math.sin(t * 2.2) * 0.12, -3.4]} rotation={[0, 0, -0.7]}>
    <Cyl p={[0, 0, 0]} rt={0.22} rb={0.3} h={4.6} color="#101828" line={1} />
    <Cyl p={[0, -2.55, 0]} rt={0.3} rb={0.04} h={0.7} color="#ffd36a" line={0} />
    <Box p={[0, 1.9, 0]} s={[0.5, 0.5, 0.5]} color="#e5233a" line={0} />
  </group>
  <Person p={[-5.1, 0, -2.0]} h={4.7} look={trump} f={f} pose={{ mood: "angry", arms: "point", armK: 0.95, armR: [0.95, 0.6], lookX: 0.4 }} />
  {t < 28.2 ? <TopBoard k={bK} bg="#2e0d24" frame="#ff8ac9" lines={[{ t: "TRUMP HAS NOT SIGNED IT", s: 84, c: "#ff8ac9" }, { t: "THE PEN IS WAITING", s: 58, c: "#ffffff" }]} /> : null}
  {sK > 0.02 && t < 31.0 ? <TopBoard k={sK} bg="#2e0d24" frame="#ffd36a" lines={[{ t: "\"WE'LL SEE\"", s: 128, c: "#ffd36a" }, { t: "TRUMP, ASKED IF HE WILL SIGN", s: 56, c: "#ffffff" }]} /> : null}
  {kK > 0.02 ? <TopBoard k={kK} bg="#2e0d18" frame="#e5233a" lines={[{ t: "\"LARGE-SCALE TRADE WAR\"", s: 84, c: "#ff8a9a" }, { t: "REPORTEDLY TRUMP'S WARNING: \"AND WORSE\"", s: 50, c: "#ffffff" }]} /> : null}
</>); };
const S5 = ({ t, f }: Ctx) => { const bK = seg(t, 35.45, 36.0, Easing.out(Easing.back(1.7))); const sK = seg(t, 40.3, 40.85, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(35.23, 41.8)} impacts={[[35.7, 0.1], [40.5, 0.09]]} /><Lights warm="#c9fff6" />
  <Hall wall="#0e2a30" glow="#25f4ee" t={t} />
  <Chip sc={0.9} t={t} label="BLACKWELL" />
  <group position={[0, 4.7, -3.9]}>
    <Ball p={[0, 0, 0]} r={3.55} s={[1, 1, 0.16]} color="#8ae8ff" />
    <Ball p={[0, 0, 0.1]} r={3.1} s={[1, 1, 0.14]} color="#0d3a4a" />
    <Sign p={[0, -2.45, 0.62]} s={[4.6, 1.05]} text="SHIELD ONLY THIS" bg="#0d3a4a" fg="#8ae8ff" size={72} frame="#8ae8ff" />
  </group>
  <Person p={[-5.2, 0, -2.0]} h={4.6} look={trump} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [0.95, 0.6], lookX: 0.4 }} />
  <Person p={[5.2, 0, -2.0]} h={4.3} look={envoy} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.3, lookX: -0.4 }} />
  {t < 40.3 ? <TopBoard k={bK} bg="#0b2a30" frame="#25f4ee" lines={[{ t: "SHIELD ONLY BLACKWELL", s: 92, c: "#8ae8ff" }, { t: "AND FUTURE ELITE CHIPS", s: 58, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0b2a18" frame="#2fd46a" lines={[{ t: "\"SELL THEM EVERYTHING ELSE\"", s: 76, c: "#8affc1" }, { t: "TRUMP'S LINE TO CONGRESS", s: 56, c: "#ffffff" }]} /> : null}
</>); };
const S6 = ({ t, f }: Ctx) => { const bK = seg(t, 42.0, 42.55, Easing.out(Easing.back(1.7))); const sK = seg(t, 46.2, 46.75, Easing.out(Easing.back(1.7))); const kK = seg(t, 48.8, 49.35, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camC(41.8, 52.88)} impacts={[[42.3, 0.1], [46.5, 0.1], [49.1, 0.09]]} /><Lights warm="#ffd9d9" />
  <Hall wall="#2e1420" glow="#e5233a" t={t} />
  <Magnet p={[0, 5.3, -5.8]} t={t} />
  <Person p={[-5.2, 0, -2.0]} h={4.4} look={envoy} f={f} pose={{ mood: "angry", arms: "point", armK: 0.95, armR: [0.95, 0.6], lookX: 0.4 }} />
  <Person p={[5.2, 0, -2.0]} h={4.4} look={trump} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.35, lookX: -0.4 }} />
  {t < 46.2 ? <TopBoard k={bK} bg="#2e0d18" frame="#e5233a" lines={[{ t: "BEIJING WEIGHS A BAN", s: 96, c: "#ff8a9a" }, { t: "REPORTEDLY: RARE-EARTH EXPORTS", s: 56, c: "#ffffff" }]} /> : null}
  {sK > 0.02 && t < 48.8 ? <TopBoard k={sK} bg="#2e0d18" frame="#ffd36a" lines={[{ t: "POSSIBLY AN OUTRIGHT BAN", s: 82, c: "#ffd36a" }, { t: "IF THE BILL BECOMES LAW", s: 58, c: "#ffffff" }]} /> : null}
  {kK > 0.02 ? <TopBoard k={kK} bg="#2e1808" frame="#ffd36a" lines={[{ t: "PHONES · CARS · F-35 JETS", s: 88, c: "#ffd36a" }, { t: "ALL NEED RARE-EARTH MAGNETS", s: 56, c: "#ffffff" }]} /> : null}
</>); };
const S7 = ({ t, f }: Ctx) => { const bK = seg(t, 53.1, 53.65, Easing.out(Easing.back(1.7))); const sK = seg(t, 55.0, 55.55, Easing.out(Easing.back(1.7))); const kK = seg(t, 57.85, 58.4, Easing.out(Easing.back(1.7))); const hand = -((t - 52.88) / 7.71) * Math.PI * 2; return (<>
  <Cam t={t} keys={camA(52.88, 60.59)} impacts={[[53.4, 0.1], [55.3, 0.09], [58.1, 0.1]]} /><Lights warm="#ffe9c9" />
  <Hall wall="#241a3e" glow="#ffd36a" t={t} />
  <group position={[0, 5.6, -6.0]}>
    <Cyl p={[0, 0, 0]} rt={3.3} rb={3.3} h={0.45} color="#f5f7fa" line={2} />
    <Cyl p={[0, 0, 0.28]} rt={2.85} rb={2.85} h={0.16} color="#101828" line={0} />
    {Array.from({ length: 12 }, (_, i) => <Ball key={i} p={[Math.sin(i * Math.PI / 6) * 2.45, Math.cos(i * Math.PI / 6) * 2.45, 0.42]} r={0.17} color="#ffd36a" />)}
    <group rotation={[0, 0, hand]}><Box p={[0, 1.15, 0.5]} s={[0.3, 2.3, 0.14]} color="#e5233a" line={0} /></group>
    <Ball p={[0, 0, 0.55]} r={0.42} color="#ffd36a" />
    <Sign p={[0, -4.15, 0.3]} s={[5.4, 1.25]} text="DEADLINE: JAN 1" bg="#2e0d18" fg="#ff8a9a" size={84} frame="#e5233a" />
  </group>
  <Person p={[-5.2, 0, -2.0]} h={4.6} look={trump} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4, lookX: 0.4 }} />
  <Person p={[5.2, 0, -2.0]} h={4.3} look={lawmaker} f={f} pose={{ mood: "angry", arms: "point", armK: 0.9, armR: [-0.95, 0.6], lookX: -0.4 }} />
  {t < 55.0 ? <TopBoard k={bK} bg="#12081f" frame="#ffd36a" lines={[{ t: "DECIDE BY JANUARY 1", s: 96, c: "#ffd36a" }, { t: "SIGN, VETO... OR NOTHING", s: 58, c: "#ffffff" }]} /> : null}
  {sK > 0.02 && t < 57.85 ? <TopBoard k={sK} bg="#0b2a18" frame="#2fd46a" lines={[{ t: "DO NOTHING = IT'S LAW", s: 96, c: "#8affc1" }, { t: "NO SIGNATURE NEEDED", s: 58, c: "#ffffff" }]} /> : null}
  {kK > 0.02 ? <TopBoard k={kK} bg="#2e0d18" frame="#e5233a" lines={[{ t: "VETO IT? OVERRIDE LOOMS", s: 88, c: "#ff8a9a" }, { t: "A UNANIMOUS CONGRESS COULD REVERSE HIM", s: 48, c: "#ffffff" }]} /> : null}
</>); };
const S8 = ({ t, f }: Ctx) => { const bK = seg(t, 60.8, 61.35, Easing.out(Easing.back(1.7))); const brandK = seg(t, 63.15, 63.7, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(60.59, 64.4)} impacts={[[61.0, 0.11]]} /><Lights warm="#ffe9c9" />
  <Hall wall="#101828" glow="#e5233a" t={t} />
  {[["TRUMP", -4.4, "#e5233a", trump], ["CONGRESS", 0, "#2456c8", lawmaker], ["CHINA", 4.4, "#8a1020", envoy]].map(([name, x, col, look], i) => (
    <group key={i} position={[x as number, 0, -5.4]}>
      <Box p={[0, 1.15, 0]} s={[3.3, 2.3, 1.7]} color="#2a2a3e" line={2} />
      <Sign p={[0, 1.15, 0.92]} s={[3.15, 1.05]} text={name as string} bg="#101828" fg={i === 1 ? "#8ae8ff" : "#ff8a9a"} size={76} frame={col as string} />
    </group>))}
  <Person p={[-4.4, 2.3, -5.4]} h={4.2} look={trump} f={f} pose={{ mood: "angry", arms: "point", armK: 0.9, armR: [0.95, 0.6], lookX: 0.4 }} />
  <Person p={[0, 2.3, -5.4]} h={4.2} look={lawmaker} f={f} pose={{ mood: "angry", arms: "point", armK: 0.9, armR: [-0.95, 0.6], lookX: -0.4 }} />
  <Person p={[4.4, 2.3, -5.4]} h={4.2} look={envoy} f={f} pose={{ mood: "angry", arms: "point", armK: 0.9, armR: [-0.95, 0.6], lookX: -0.4 }} />
  <Chip y={7.5} z={-7.6} sc={0.42} t={t} label="BLACKWELL" />
  {t < 63.15 ? <TopBoard k={bK} bg="#101828" frame="#ffd36a" lines={[{ t: "WHO BLINKS FIRST?", s: 112, c: "#ffd36a" }, { t: "TRUMP · CONGRESS · CHINA", s: 60, c: "#ffffff" }]} /> : null}
  {brandK > 0.02 ? <group position={[0, 10.7, -9.6]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#0d1b3e" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
</>); };
const CUTS = [0, 8.47, 17.35, 26.3, 35.23, 41.8, 52.88, 60.59, 64.4];
export const TdnV122: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a0f1c">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0d1b3e" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#261a08" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#200d1c" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a2026" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#200d16" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#180f30" trans="whip">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0a0f1c" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,211,106,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
