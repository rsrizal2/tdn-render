// TDN v116 — FIRST TIME EVER: UKRAINE'S FP-7 BALLISTIC MISSILE (Zelensky claims first 100% effective strike, 22 Dec 2026).
// Reuters + AP: Zelensky posted IR video, named no target/damage, Russia no immediate comment, not independently verified.
// Fire Point maker, claimed 250km range / 200kg warhead; OSINT resort bases occupied Kherson ~50km behind front line;
// Fire Point says Russian drone unit command post; first combat use Oct 2026; not mass production; FP-9 claimed could reach Moscow.
// 720x1280 30fps native, 1912f. No gore: distant stylized flash only.
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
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
const leader: Look = { skin: "#e8b98d", body: "#3a4a2e", outfit: "shirt", hair: "short", hairColor: "#2a2018", shoe: "#101828" };
const engineer: Look = { skin: "#d9a06a", body: "#2456c8", outfit: "shirt", hair: "short", hairColor: "#111111", shoe: "#f5f7fa" };
const analyst: Look = { skin: "#c98a5a", body: "#7a4a8c", outfit: "suit", tie: "#ffd36a", hair: "short", hairColor: "#444444", shoe: "#0c0c12" };
const camA = (a: number, b: number): Key[] => [{ t: a, pos: [-1.2, 5.2, 16.5], look: [0, 4.2, -6], fov: 60 }, { t: b, pos: [0.9, 4.4, 13.8], look: [0, 4.0, -6], fov: 56 }];
const camB = (a: number, b: number): Key[] => [{ t: a, pos: [1.4, 6.4, 17], look: [0, 3.8, -6], fov: 62 }, { t: b, pos: [-0.8, 4.6, 14], look: [0, 4.0, -6], fov: 57 }];
const camC = (a: number, b: number): Key[] => [{ t: a, pos: [0, 3.4, 15], look: [0, 4.6, -6], fov: 58 }, { t: b, pos: [0, 5.8, 16.8], look: [0, 4.2, -6], fov: 61 }];
/* night steppe world: ground, sky wall, distant treeline, floodlight towers */
const Steppe = ({ wall, glow, t }: { wall: string; glow: string; t: number }) => (<>
  <Floor kind="carpet" a="#2e3a26" b="#222c1c" unit={2.6} w={60} d={52} />
  <Box p={[0, 6.2, -11]} s={[28, 12.4, 0.4]} color={wall} line={0} />
  <Glow p={[0, 9, -10]} r={4.6} color={glow} o={0.3} />
  <Box p={[0, 0.06, -1]} s={[10.5, 0.12, 15]} color="#3d4a32" line={1} />
  {Array.from({ length: 11 }, (_, i) => <group key={i} position={[-8 + i * 1.6, 0, -9.2]}>
    <Cyl p={[0, 0.9, 0]} rt={0.12} rb={0.18} h={1.8} color="#2a2018" line={0} />
    <Ball p={[0, 2.3, 0]} r={0.85} s={[1, 1.25, 1]} color="#1e2e1a" /></group>)}
  {[-8.6, 8.6].map((x, i) => (<group key={i}><Box p={[x, 5.2, -9.6]} s={[0.5, 10.4, 0.5]} color="#141c2e" line={1} />
    {Array.from({ length: 4 }, (_, j) => <Ball key={j} p={[x, 8.2 + j * 0.55, -9.2]} r={0.2} color={(j + Math.floor(t * 3)) % 2 ? "#ffd36a" : "#fff3c9"} />)}</group>))}
  {Array.from({ length: 13 }, (_, i) => <Ball key={i} p={[-7.2 + i * 1.2, 13.55, -10.2]} r={0.16} color="#dfe9ff" />)}
  <SpotCone p={[-5.5, 12.6, -7]} h={9} r={3.2} color="#fff2c0" o={0.10} rot={[0, 0, -0.35]} />
  <SpotCone p={[5.5, 12.6, -7]} h={9} r={3.2} color="#ffe9c9" o={0.10} rot={[0, 0, 0.35]} />
</>);
const Crowd = ({ t }: { t: number }) => (<>
  {[0, 1].map((row) => Array.from({ length: 9 - row }, (_, i) => {
    const x = (i - (8 - row) / 2) * (2.15 + row * 0.35), z = 2.4 - row * 2.0, bob = Math.sin(t * 3.4 + i * 1.7 + row * 2.3) * 0.1;
    return (<group key={`${row}-${i}`} position={[x, bob, z]}>
      <Box p={[0, 0.5, 0]} s={[1.0, 1.0, 0.6]} color={["#2456c8", "#ffd36a", "#3a4a2e", "#f5f7fa"][(i + row) % 4]} line={1} />
      <Ball p={[0, 1.32, 0]} r={0.4} s={[0.95, 1.05, 0.95]} color={["#8a5a3a", "#d9a06a", "#f2c894", "#c98a5a"][(i + row * 2) % 4]} />
    </group>);
  }))}
</>);
const TopBoard = ({ k, bg, frame, lines }: { k: number; bg: string; frame: string; lines: { t: string; s?: number; c?: string }[] }) => (
  <group position={[0, 11.5, -10.4]} scale={[Math.max(k, 0.01), Math.max(k, 0.01), 1]}><Board p={[0, 0, 0]} w={10.3} bg={bg} frame={frame} lines={lines} /></group>
);
/* giant detailed ballistic missile hero, diagonal, markings + fins + flame */
const Missile = ({ x = 0, y = 4.6, z = -5.6, sc = 1, t = 0, label = "FP-7", col = "#d8dee8" }: { x?: number; y?: number; z?: number; sc?: number; t?: number; label?: string; col?: string }) => (
  <group position={[x, y + Math.sin(t * 1.6) * 0.09, z]} scale={[sc, sc, sc]} rotation={[0, Math.sin(t * 0.5) * 0.08, -0.62]}>
    <Cyl p={[0, 0, 0]} rt={0.95} rb={0.95} h={7.6} color={col} line={2} />
    <Cyl p={[0, 4.55, 0]} rt={0.08} rb={0.95} h={1.6} color="#e5233a" line={2} />
    <Cyl p={[0, 2.9, 0]} rt={0.99} rb={0.99} h={0.55} color="#2456c8" line={0} />
    <Cyl p={[0, -1.4, 0]} rt={0.99} rb={0.99} h={0.4} color="#ffd36a" line={0} />
    <Cyl p={[0, -3.55, 0]} rt={0.95} rb={0.62} h={0.7} color="#2a3448" line={1} />
    {[0, 1, 2, 3].map((i) => <Box key={i} p={[Math.cos(i * Math.PI / 2) * 1.25, -3.3, Math.sin(i * Math.PI / 2) * 1.25]} s={[0.14, 1.7, 0.9]} color="#e5233a" line={1} />)}
    <Sign p={[0, 0.9, 1.02]} s={[1.7, 2.4]} text={label} bg={col} fg="#101828" size={120} frame={col} />
    <Cyl p={[0, -4.7, 0]} rt={0.55} rb={0.05} h={1.7 + Math.sin(t * 14) * 0.25} color="#ff8a2a" line={0} />
    <Ball p={[0, -4.05, 0]} r={0.62} color="#ffd36a" />
    <Glow p={[0, -4.8, 0.4]} r={1.7} color="#ff8a2a" o={0.35} />
  </group>);
/* launcher truck */
const Launcher = ({ x = 0, z = -5.4 }: { x?: number; z?: number }) => (<group position={[x, 0, z]}>
  <Box p={[0, 1.15, 0]} s={[8.6, 1.5, 2.4]} color="#3a4a2e" line={2} />
  <Box p={[3.6, 2.15, 0]} s={[2.0, 1.5, 2.2]} color="#2e3a26" line={2} />
  <Box p={[3.65, 2.45, 1.12]} s={[1.5, 0.8, 0.06]} color="#8ae8ff" line={0} />
  {[-3.2, -1.2, 1.4, 3.4].map((wx, i) => <Cyl key={i} p={[wx, 0.55, 1.25]} rt={0.55} rb={0.55} h={0.3} color="#101828" line={1} />)}
  <Box p={[-1.6, 2.5, 0]} s={[4.6, 0.5, 1.4]} color="#2a3448" line={1} />
</group>);
/* phone with IR strike video */
const PhoneIR = ({ t }: { t: number }) => (<group position={[0, 5.2, -6.0]} rotation={[0, Math.sin(t * 0.6) * 0.06, -0.02]}>
  <Box p={[0, 0, 0]} s={[7.0, 9.4, 0.4]} color="#101828" line={2} />
  <Box p={[0, 3.7, 0.26]} s={[6.2, 1.1, 0.08]} color="#1d9bf0" line={0} />
  <Sign p={[0, 3.7, 0.34]} s={[5.9, 1.0]} text="ZELENSKY POSTS VIDEO" bg="#1d9bf0" fg="#ffffff" size={62} frame="#1d9bf0" />
  <Box p={[0, 0.7, 0.26]} s={[6.2, 4.6, 0.08]} color="#0a0f0a" line={0} />
  {Array.from({ length: 5 }, (_, i) => <Box key={i} p={[-2.4 + i * 1.2, -0.9, 0.34]} s={[1.0, 1.1 + (i % 3) * 0.5, 0.06]} color="#2e4a2e" line={0} />)}
  <Ball p={[0.8, 1.2, 0.4]} r={0.85 + Math.sin(t * 6) * 0.1} color="#ffffff" />
  <Glow p={[0.8, 1.2, 0.5]} r={1.9} color="#c9ffd9" o={0.4} />
  <Sign p={[0, -2.35, 0.3]} s={[6.2, 1.15]} text="INFRARED STRIKE VIDEO" bg="#101828" fg="#8affc1" size={64} frame="#101828" />
  <Sign p={[0, -3.7, 0.3]} s={[6.2, 1.15]} text={'"100% EFFECTIVE"'} bg="#2e0d18" fg="#ffd36a" size={84} frame="#e5233a" />
</group>);
/* resort buildings + drone */
const Resort = ({ x = 0, z = -6.2 }: { x?: number; z?: number }) => (<group position={[x, 0, z]}>
  {[-3.4, 0, 3.4].map((bx, i) => (<group key={i} position={[bx, 0, 0]}>
    <Box p={[0, 2.2, 0]} s={[3.0, 4.4, 1.8]} color={["#e8dcc4", "#d9e2ee", "#e8dcc4"][i]} line={2} />
    <Box p={[0, 4.75, 0]} s={[3.4, 0.7, 2.1]} color="#b8452e" line={1} />
    {[0, 1, 2].map((r) => [-0.85, 0, 0.85].map((cx, j) => <Box key={`${r}-${j}`} p={[cx, 1.2 + r * 1.3, 0.94]} s={[0.55, 0.75, 0.06]} color="#ffd36a" line={0} />))}
  </group>))}
  <Sign p={[0, 6.05, 1.15]} s={[8.2, 0.95]} text="RESORT BASES - KHERSON" bg="#101828" fg="#ffd36a" size={66} frame="#ffd36a" />
</group>);
const Drone = ({ p, t }: { p: V3; t: number }) => (<group position={[p[0], p[1] + Math.sin(t * 2.4) * 0.14, p[2]]} rotation={[0, Math.sin(t * 0.8) * 0.3, 0]}>
  <Box p={[0, 0, 0]} s={[1.7, 0.45, 1.1]} color="#2a3448" line={2} />
  <Ball p={[0, -0.35, 0.3]} r={0.3} color="#e5233a" />
  {[[-1.3, -0.8], [1.3, -0.8], [-1.3, 0.8], [1.3, 0.8]].map(([dx, dz], i) => (<group key={i}>
    <Box p={[dx * 0.55, 0.1, dz * 0.55]} s={[1.1, 0.14, 0.14]} color="#101828" line={0} />
    <Cyl p={[dx, 0.32, dz]} rt={0.62} rb={0.62} h={0.07} color="#8ae8ff" line={0} /></group>))}
</group>);
/* factory */
const Factory = ({ t }: { t: number }) => (<group position={[0, 0, -6.4]}>
  <Box p={[0, 2.6, 0]} s={[11.5, 5.2, 2.0]} color="#2a3448" line={2} />
  <Box p={[0, 5.55, 0]} s={[12.1, 0.7, 2.3]} color="#1c2436" line={1} />
  {[-4.4, 4.4].map((cx, i) => (<group key={i}><Cyl p={[cx, 7.6, 0]} rt={0.55} rb={0.7} h={3.6} color="#4a5468" line={1} />
    <Ball p={[cx, 9.8 + Math.sin(t * 2 + i * 2) * 0.15, 0]} r={0.75} color="#c9d4e4" /></group>))}
  {[-3.6, -1.2, 1.2, 3.6].map((wx, i) => <Box key={i} p={[wx, 3.4, 1.04]} s={[1.7, 1.5, 0.06]} color="#ffd36a" line={0} />)}
  <Sign p={[0, 1.15, 1.1]} s={[8.0, 1.15]} text="FIRE POINT - MADE IN UKRAINE" bg="#0d1b3e" fg="#ffd36a" size={70} frame="#ffd36a" />
</group>);
/* distant capital towers */
const Capital = ({ x = 3.6, z = -7.0 }: { x?: number; z?: number }) => (<group position={[x, 0, z]}>
  <Box p={[0, 2.8, 0]} s={[2.6, 5.6, 1.8]} color="#8c2e2e" line={2} />
  <Cyl p={[0, 6.6, 0]} rt={0.06} rb={1.15} h={2.2} color="#2e7a4a" line={1} />
  <Ball p={[0, 7.95, 0]} r={0.32} color="#ffd36a" />
  <Sign p={[0, 1.0, 0.96]} s={[2.5, 0.95]} text="MOSCOW" bg="#2e0d18" fg="#ffffff" size={72} frame="#e5233a" />
</group>);

const S1 = ({ t, f }: Ctx) => { const bK = seg(t, 0, 0.35, Easing.out(Easing.back(1.7))); const sK = seg(t, 4.6, 5.15, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(0, 7.02)} impacts={[[0.15, 0.11], [3.2, 0.09], [6.5, 0.1]]} /><Lights warm="#ffe9c9" />
  <Steppe wall="#0d1b3e" glow="#e5233a" t={t} />
  <Launcher z={-5.2} />
  <Missile t={t} y={5.4} sc={0.92} />
  <Person p={[-5.1, 0, -2.2]} h={4.5} look={leader} f={f} pose={{ mood: "happy", arms: "point", armK: 0.95, armR: [0.95, 0.7], lookX: 0.4 }} />
  <Crowd t={t} />
  {t < 4.6 ? <TopBoard k={bK} bg="#101828" frame="#e5233a" lines={[{ t: "FIRST TIME EVER", s: 122, c: "#ffd36a" }, { t: "UKRAINE'S OWN BALLISTIC MISSILE", s: 60, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#2e0d18" frame="#ffd36a" lines={[{ t: "\"100% EFFECTIVE\"", s: 108, c: "#ffd36a" }, { t: "ZELENSKY'S CLAIM", s: 62, c: "#ffffff" }]} /> : null}
</>); };
const S2 = ({ t, f }: Ctx) => { const bK = seg(t, 7.2, 7.75, Easing.out(Easing.back(1.7))); const sK = seg(t, 13.2, 13.75, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(7.02, 16.24)} impacts={[[7.6, 0.08], [10.6, 0.09], [15.6, 0.11]]} /><Lights warm="#c9d9ff" />
  <Steppe wall="#101828" glow="#8ae8ff" t={t} />
  <PhoneIR t={t} />
  <Person p={[-5.0, 0, -2.0]} h={4.4} look={leader} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [0.9, 0.6], lookX: 0.4 }} />
  <Person p={[5.0, 0, -2.0]} h={4.4} look={analyst} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.3, lookX: -0.4 }} />
  <Crowd t={t} />
  {t < 13.2 ? <TopBoard k={bK} bg="#0d1b3e" frame="#8ae8ff" lines={[{ t: "TUESDAY: THE VIDEO DROPS", s: 82, c: "#8ae8ff" }, { t: "FP-7 VS A RUSSIAN TARGET", s: 60, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0d1b3e" frame="#2fd46a" lines={[{ t: "\"SUCCESSFULLY.\"", s: 112, c: "#8affc1" }, { t: "ONE WORD FROM ZELENSKY", s: 58, c: "#ffffff" }]} /> : null}
</>); };
const S3 = ({ t, f }: Ctx) => { const bK = seg(t, 16.45, 17.0, Easing.out(Easing.back(1.7))); const sK = seg(t, 19.9, 20.45, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camC(16.24, 22.83)} impacts={[[16.8, 0.09], [20.3, 0.1]]} /><Lights warm="#ffd9a8" />
  <Steppe wall="#241a3e" glow="#ffd36a" t={t} />
  {[["NO TARGET NAMED", -3.7, "#e5233a"], ["NO DAMAGE FIGURES", 0, "#ffd36a"], ["RUSSIA: NO COMMENT", 3.7, "#8ae8ff"]].map(([label, x, col], i) => (
    <group key={i} position={[x as number, 0, -5.8]}>
      <Box p={[0, 2.4, 0]} s={[3.3, 4.8, 1.6]} color="#1c2436" line={2} />
      <Ball p={[0, 5.6, 0]} r={0.95} color={col as string} />
      <Sign p={[0, 5.6, 1.0]} s={[1.4, 1.4]} text="?" bg={col as string} fg="#101828" size={170} frame={col as string} />
      <Sign p={[0, 1.6, 0.86]} s={[3.1, 1.7]} text={label as string} bg="#101828" fg="#ffffff" size={58} frame={col as string} />
    </group>))}
  <Person p={[0, 0, -1.9]} h={4.6} look={analyst} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.35 }} />
  <Crowd t={t} />
  {t < 19.9 ? <TopBoard k={bK} bg="#12081f" frame="#ffd36a" lines={[{ t: "BUT WHAT DID IT HIT?", s: 96, c: "#ffd36a" }, { t: "ZELENSKY DIDN'T SAY", s: 60, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#12081f" frame="#e5233a" lines={[{ t: "NOT VERIFIED YET", s: 108, c: "#ff8a9a" }, { t: "NO INDEPENDENT CONFIRMATION", s: 54, c: "#ffffff" }]} /> : null}
</>); };
const S4 = ({ t, f }: Ctx) => { const bK = seg(t, 23.05, 23.6, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(22.83, 29.05)} impacts={[[23.4, 0.09], [27.6, 0.08]]} /><Lights warm="#ffe9c9" />
  <Steppe wall="#0e2a30" glow="#25f4ee" t={t} />
  <Factory t={t} />
  <Missile t={t} x={-3.9} y={4.9} z={-4.2} sc={0.55} />
  <Person p={[4.8, 0, -2.0]} h={4.4} look={engineer} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [-0.9, 0.6], lookX: -0.4 }} />
  <Crowd t={t} />
  <TopBoard k={bK} bg="#0b2a30" frame="#25f4ee" lines={[{ t: "BUILT BY FIRE POINT", s: 94, c: "#8ae8ff" }, { t: "PRIVATE FIRM, BORN OF THE INVASION", s: 52, c: "#ffffff" }]} />
</>); };
const S5 = ({ t, f }: Ctx) => { const bK = seg(t, 29.25, 29.8, Easing.out(Easing.back(1.7))); const sK = seg(t, 32.3, 32.85, Easing.out(Easing.back(1.7))); const arc = seg(t, 29.6, 33.6); return (<>
  <Cam t={t} keys={camB(29.05, 34.31)} impacts={[[29.7, 0.09], [33.8, 0.1]]} /><Lights warm="#ffe9f2" />
  <Steppe wall="#0d1b3e" glow="#ffd36a" t={t} />
  <Launcher x={-3.8} z={-6.0} />
  <Missile t={t} x={lerp(-3.4, 3.6, arc)} y={lerp(3.4, 7.6, Math.sin(arc * Math.PI * 0.72))} z={-5.8} sc={0.62} />
  {Array.from({ length: 8 }, (_, i) => { const k = i / 7; return k < arc ? <Ball key={i} p={[lerp(-3.4, 3.6, k), lerp(3.4, 7.6, Math.sin(k * Math.PI * 0.72)) - 0.7, -6.1]} r={0.17} color="#ffd36a" /> : null; })}
  <Box p={[4.3, 1.1, -6.0]} s={[2.6, 2.2, 1.6]} color="#2a3448" line={2} />
  <Sign p={[4.3, 1.1, -5.12]} s={[2.4, 1.1]} text="TARGET" bg="#2e0d18" fg="#ff8a9a" size={72} frame="#e5233a" />
  <Crowd t={t} />
  {t < 32.3 ? <TopBoard k={bK} bg="#0d1b3e" frame="#ffd36a" lines={[{ t: "250 KILOMETERS", s: 112, c: "#ffd36a" }, { t: "CLAIMED RANGE", s: 62, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0d1b3e" frame="#e5233a" lines={[{ t: "200 KG WARHEAD", s: 112, c: "#ff8a9a" }, { t: "FIRE POINT'S NUMBERS", s: 58, c: "#ffffff" }]} /> : null}
</>); };
const S6 = ({ t, f }: Ctx) => { const bK = seg(t, 34.55, 35.1, Easing.out(Easing.back(1.7))); const sK = seg(t, 39.2, 39.75, Easing.out(Easing.back(1.7))); const dK = seg(t, 42.3, 42.85, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camC(34.31, 44.88)} impacts={[[35.0, 0.09], [39.6, 0.09], [42.7, 0.1]]} /><Lights warm="#c9fff6" />
  <Steppe wall="#0e2a1e" glow="#2fd46a" t={t} />
  <Resort />
  <Drone p={[2.8, 7.4, -4.6]} t={t} />
  <Drone p={[-3.2, 8.3, -5.4]} t={t + 2} />
  <Person p={[-5.0, 0, -2.0]} h={4.4} look={analyst} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.6], lookX: 0.4 }} />
  <Crowd t={t} />
  {t < 39.2 ? <TopBoard k={bK} bg="#0b2a18" frame="#2fd46a" lines={[{ t: "TRACKERS POINT TO KHERSON", s: 80, c: "#8affc1" }, { t: "RESORT BASES, OCCUPIED SOUTH", s: 56, c: "#ffffff" }]} /> : null}
  {sK > 0.02 && t < 42.3 ? <TopBoard k={sK} bg="#0b2a18" frame="#ffd36a" lines={[{ t: "50 KM BEHIND THE FRONT", s: 92, c: "#ffd36a" }, { t: "OPEN-SOURCE GEOLOCATION", s: 56, c: "#ffffff" }]} /> : null}
  {dK > 0.02 ? <TopBoard k={dK} bg="#0b2a18" frame="#e5233a" lines={[{ t: "DRONE UNIT COMMAND POST", s: 82, c: "#ff8a9a" }, { t: "FIRE POINT SAYS THAT WAS THE TARGET", s: 50, c: "#ffffff" }]} /> : null}
</>); };
const S7 = ({ t, f }: Ctx) => { const bK = seg(t, 45.1, 45.65, Easing.out(Easing.back(1.7))); const sK = seg(t, 48.3, 48.85, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(44.88, 50.55)} impacts={[[45.5, 0.09], [48.7, 0.09]]} /><Lights warm="#ffd9d9" />
  <Steppe wall="#2e2008" glow="#ffd36a" t={t} />
  <Launcher z={-5.4} />
  <Missile t={t} y={5.2} sc={0.8} col="#b9c4d4" />
  <Box p={[-4.6, 3.2, -6.2]} s={[3.2, 6.4, 0.5]} color="#f7efda" line={2} />
  <Sign p={[-4.6, 5.3, -5.88]} s={[2.9, 1.3]} text="OCTOBER" bg="#f7efda" fg="#b8452e" size={84} frame="#f7efda" />
  <Sign p={[-4.6, 3.4, -5.88]} s={[2.9, 1.5]} text="FIRST USED" bg="#f7efda" fg="#101828" size={76} frame="#f7efda" />
  <Sign p={[-4.6, 1.5, -5.88]} s={[2.9, 1.2]} text="IN COMBAT" bg="#f7efda" fg="#101828" size={72} frame="#f7efda" />
  <Crowd t={t} />
  {t < 48.3 ? <TopBoard k={bK} bg="#2e1808" frame="#ffd36a" lines={[{ t: "FIRST FIRED IN OCTOBER", s: 90, c: "#ffd36a" }, { t: "NO TARGET NAMED THEN EITHER", s: 56, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#2e1808" frame="#2fd46a" lines={[{ t: "NEVER \"FULLY SUCCESSFUL\"", s: 86, c: "#8affc1" }, { t: "UNTIL THIS WEEK'S CLAIM", s: 58, c: "#ffffff" }]} /> : null}
</>); };
const S8 = ({ t, f }: Ctx) => { const bK = seg(t, 50.8, 51.35, Easing.out(Easing.back(1.7))); const sK = seg(t, 54.6, 55.15, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(50.55, 58.66)} impacts={[[51.2, 0.09], [55.4, 0.1], [58.0, 0.1]]} /><Lights warm="#c9d9ff" />
  <Steppe wall="#0d1b3e" glow="#8ae8ff" t={t} />
  <Missile t={t} x={-1.6} y={5.6} sc={1.0} label="FP-9" col="#e8ecf4" />
  <Capital />
  <Person p={[-5.0, 0, -2.0]} h={4.4} look={engineer} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [0.9, 0.7], lookX: 0.4 }} />
  <Crowd t={t} />
  {t < 54.6 ? <TopBoard k={bK} bg="#0d1b3e" frame="#8ae8ff" lines={[{ t: "ONE HIT IS NOT MASS PRODUCTION", s: 82, c: "#8ae8ff" }, { t: "EXPERTS URGE CAUTION", s: 58, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#2e0d18" frame="#e5233a" lines={[{ t: "NEXT: THE FP-9", s: 112, c: "#ff8a9a" }, { t: "CLAIMED TO REACH MOSCOW", s: 60, c: "#ffffff" }]} /> : null}
</>); };
const S9 = ({ t, f }: Ctx) => { const bK = seg(t, 58.9, 59.45, Easing.out(Easing.back(1.7))); const brandK = seg(t, 62.5, 63.05, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(58.66, 63.73)} impacts={[[59.3, 0.1]]} /><Lights warm="#ffe9c9" />
  <Steppe wall="#101828" glow="#e5233a" t={t} />
  <Launcher z={-5.2} />
  <Missile t={t} y={5.4} sc={0.9} />
  <Person p={[-5.0, 0, -2.2]} h={4.5} look={leader} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [0.95, 0.6], lookX: 0.4 }} />
  <Person p={[5.0, 0, -2.2]} h={4.5} look={analyst} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [-0.95, 0.6], lookX: -0.4 }} />
  <Crowd t={t} />
  {t < 62.5 ? <TopBoard k={bK} bg="#101828" frame="#ffd36a" lines={[{ t: "TURNING POINT?", s: 108, c: "#8ae8ff" }, { t: "OR ONE CLAIM AWAITING PROOF?", s: 60, c: "#ff8a9a" }]} /> : null}
  {brandK > 0.02 ? <group position={[0, 9.6, -9.6]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[7.4, 0.85]} text="THE DAILY TOON NEWS" bg="#0d1b3e" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
</>); };
const CUTS = [0, 7.02, 16.24, 22.83, 29.05, 34.31, 44.88, 50.55, 58.66, 63.73];
export const TdnV116: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a142e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a0f1c" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#180f30" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a2026" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a142e" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a2016" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#261a08" trans="whip">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0a142e" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#0a0f1c" trans="flash">{(c) => <S9 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,211,106,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
