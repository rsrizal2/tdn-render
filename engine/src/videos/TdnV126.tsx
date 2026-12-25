// TDN v126 — 450 KG: FINLAND SHOT DOWN A LIKELY RUSSIAN MISSILE.
// Reuters + CNN + The Times 25 Dec 2026: President Stubb said object shot down in Finnish
// airspace Wed 23 Dec was highly likely a Russian Kh-101 cruise missile carrying explosives
// (type can carry up to 450 kg); crossed eastern border ~11:18, F/A-18 Hornets tracked ~35 min,
// brought down over sparse forest near Pihtipudas ~30 km from Haapajarvi depot, nobody injured;
// first object Finland shot down in its airspace since WWII; Stubb: no grounds to call it
// deliberate, investigation continues; Peskov: could have come from anywhere; Rutte: stronger
// eastern defences; ambassador summoned. Likely framing throughout. 720x1280 30fps, 1900f.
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#0a1626", frame = "#8ae8ff" }) => (
  <CanvasPlane p={p} s={[w, w * 0.36]} px={[1024, 369]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { let s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; while (c.measureText(l.t).width > W - 70 && s > 28) { s -= 4; c.font = `900 ${s}px Inter, Arial`; } c.fillText(l.t, W / 2, y + (l.s ?? 92) / 2); y += l.s ?? 92; }
  }} />
);
const TopBoard = ({ k, bg, frame, lines }: { k: number; bg: string; frame: string; lines: { t: string; s?: number; c?: string }[] }) => (
  <group position={[0, 11.5, -10.4]} scale={[Math.max(k, 0.01), Math.max(k, 0.01), 1]}><Board p={[0, 0, 0]} w={11.8} bg={bg} frame={frame} lines={lines} /></group>
);
const stubb: Look = { skin: "#e8b98d", body: "#123a6b", outfit: "suit", tie: "#2e9be6", hair: "short", hairColor: "#6b6b6b", shoe: "#0c0c12" };
const pilot: Look = { skin: "#d9a06a", body: "#2c4a34", outfit: "shirt", hair: "short", hairColor: "#222222", shoe: "#14141c" };
const nato: Look = { skin: "#e0aa80", body: "#101828", outfit: "suit", tie: "#ffd36a", hair: "short", hairColor: "#3a2a1a", shoe: "#0c0c12" };
const camA = (a: number, b: number): Key[] => [{ t: a, pos: [-1.2, 5.2, 16.5], look: [0, 4.2, -6], fov: 60 }, { t: b, pos: [0.9, 4.4, 13.8], look: [0, 4.0, -6], fov: 56 }];
const camB = (a: number, b: number): Key[] => [{ t: a, pos: [1.4, 6.4, 17], look: [0, 3.8, -6], fov: 62 }, { t: b, pos: [-0.8, 4.6, 14], look: [0, 4.0, -6], fov: 57 }];
const camC = (a: number, b: number): Key[] => [{ t: a, pos: [0, 3.4, 15], look: [0, 4.6, -6], fov: 58 }, { t: b, pos: [0, 5.8, 16.8], look: [0, 4.2, -6], fov: 61 }];
/* snowy Finnish forest world: pines, snowfield, moon, distant ridge */
const Pine = ({ x, z, s, tint }: { x: number; z: number; s: number; tint: string }) => (
  <group position={[x, 0, z]} scale={[s, s, s]}>
    <Cyl p={[0, 0.8, 0]} rt={0.16} rb={0.24} h={1.6} color="#4a3220" line={1} />
    <Cyl p={[0, 2.2, 0]} rt={0.12} rb={1.25} h={2.4} color={tint} line={1} />
    <Cyl p={[0, 3.5, 0]} rt={0.08} rb={0.95} h={2.0} color={tint} line={1} />
    <Cyl p={[0, 4.6, 0]} rt={0.04} rb={0.62} h={1.7} color={tint} line={1} />
    <Ball p={[0, 5.45, 0]} r={0.3} s={[1, 0.55, 1]} color="#eef6ff" />
  </group>);
const Forest = ({ wall, glow, t }: { wall: string; glow: string; t: number }) => (<>
  <Floor kind="plain" a="#dfeaf5" b="#c9dcee" unit={2.6} w={60} d={52} />
  <Box p={[0, 6.2, -11.5]} s={[30, 12.4, 0.4]} color={wall} line={0} />
  <Glow p={[0, 9, -10]} r={4.8} color={glow} o={0.28} />
  <Ball p={[7.6, 10.2, -10.8]} r={0.85} color="#f5f0dc" />
  {[-9, -6.5, -3.5, 0.5, 3.8, 6.2, 9.2].map((x, i) => <Ball key={i} p={[x, 9.4 + (i % 3) * 0.9, -10.9]} r={0.09 + (i % 2) * 0.05} color="#ffffff" />)}
  <Box p={[-8.5, 1.1, -9.6]} s={[11, 2.2, 1.2]} color="#33506e" line={0} rot={[0, 0, 0.16]} />
  <Box p={[8.5, 1.0, -9.6]} s={[11, 2.0, 1.2]} color="#2a4460" line={0} rot={[0, 0, -0.14]} />
  {[[-8.8, -7.6, 1.25], [-6.4, -8.4, 1.5], [6.6, -8.2, 1.45], [8.9, -7.4, 1.2], [-4.6, -9, 1.1], [4.8, -9, 1.05]].map(([x, z, s], i) => (
    <Pine key={i} x={x} z={z} s={s} tint={i % 2 ? "#1d4a34" : "#256040"} />))}
  {[[-7.4, -2.2, 0.95], [7.5, -2.4, 1.0], [-5.9, 0.6, 0.7], [6.1, 0.8, 0.72]].map(([x, z, s], i) => (
    <Pine key={`f${i}`} x={x} z={z} s={s} tint={i % 2 ? "#2a6b48" : "#1d4a34"} />))}
  {[-6, -2.5, 1.5, 5.5].map((x, i) => <Ball key={`d${i}`} p={[x, 0.18, 2.8 + (i % 2)]} r={1.1} s={[1.6, 0.32, 0.9]} color="#eef6ff" />)}
  <SpotCone p={[-5.5, 12.6, -7]} h={9} r={3.2} color="#cfe8ff" o={0.08} rot={[0, 0, -0.35]} />
  <SpotCone p={[5.5, 12.6, -7]} h={9} r={3.2} color="#ffe9c9" o={0.08} rot={[0, 0, 0.35]} />
  {Array.from({ length: 14 }, (_, i) => <Ball key={`s${i}`} p={[-8 + ((i * 37) % 17), 8.5 - ((t * 1.4 + i * 1.7) % 8), -3 - (i % 4)]} r={0.07} color="#ffffff" />)}
</>);
/* Kh-101 cruise missile hero: long body, nose, mid wings, tail fins, exhaust flame */
const Missile = ({ x = 0, y = 5.2, z = -5.6, sc = 1, t = 0, fly = 0, tilt = 0 }: { x?: number; y?: number; z?: number; sc?: number; t?: number; fly?: number; tilt?: number }) => (
  <group position={[x + fly, y + Math.sin(t * 2.2) * 0.14, z]} scale={[sc, sc, sc]} rotation={[0, Math.sin(t * 0.5) * 0.04, tilt]}>
    <Cyl p={[0, 0, 0]} rt={0.62} rb={0.62} h={8.6} color="#9aa4ae" line={2} rot={[0, 0, Math.PI / 2]} />
    <Cyl p={[4.95, 0, 0]} rt={0.06} rb={0.62} h={1.5} color="#7c8794" line={2} rot={[0, 0, -Math.PI / 2]} />
    <Cyl p={[3.4, 0, 0]} rt={0.66} rb={0.66} h={0.5} color="#e5233a" line={1} rot={[0, 0, Math.PI / 2]} />
    <Cyl p={[-1.6, 0, 0]} rt={0.66} rb={0.66} h={0.35} color="#2a3448" line={1} rot={[0, 0, Math.PI / 2]} />
    <Box p={[0.4, -0.15, 0]} s={[2.6, 0.14, 4.6]} color="#6e7a88" line={2} rot={[0, 0.06, 0]} />
    <Box p={[-3.9, 0.75, 0]} s={[1.5, 1.7, 0.14]} color="#6e7a88" line={2} rot={[0, 0, 0.35]} />
    <Box p={[-3.9, -0.75, 0]} s={[1.5, 1.7, 0.14]} color="#5d6875" line={2} rot={[0, 0, -0.35]} />
    <Box p={[-3.9, 0, 0]} s={[1.5, 0.14, 2.6]} color="#6e7a88" line={2} />
    <Ball p={[-4.75, 0, 0]} r={0.52 + Math.sin(t * 17) * 0.1} s={[1.7, 0.75, 0.75]} color="#ff9a3c" />
    <Ball p={[-5.5, 0, 0]} r={0.34 + Math.sin(t * 23) * 0.08} s={[1.9, 0.6, 0.6]} color="#ffd36a" />
    <Glow p={[-5.2, 0, 0.4]} r={1.5} color="#ff9a3c" o={0.4} />
    <Sign p={[0.9, 0.05, 0.66]} s={[3.6, 0.8]} text="Kh-101" bg="#9aa4ae" fg="#141c28" size={110} frame="#9aa4ae" />
    <Sign p={[-2.9, 0.05, 0.66]} s={[1.7, 0.62]} text="450 KG" bg="#e5233a" fg="#ffffff" size={92} frame="#e5233a" />
  </group>);
/* F/A-18 Hornet, simplified twin-tail jet */
const Hornet = ({ x = 0, y = 6.8, z = -6.4, sc = 0.62, t = 0, fly = 0 }: { x?: number; y?: number; z?: number; sc?: number; t?: number; fly?: number }) => (
  <group position={[x + fly, y + Math.sin(t * 2.8 + x) * 0.16, z]} scale={[sc, sc, sc]} rotation={[0, 0, Math.sin(t * 1.6 + x) * 0.05]}>
    <Cyl p={[0, 0, 0]} rt={0.55} rb={0.72} h={7.6} color="#5d6e80" line={2} rot={[0, 0, Math.PI / 2]} />
    <Cyl p={[4.5, 0, 0]} rt={0.05} rb={0.55} h={1.7} color="#48586a" line={2} rot={[0, 0, -Math.PI / 2]} />
    <Ball p={[1.9, 0.62, 0]} r={0.85} s={[1.7, 0.62, 0.8]} color="#16222e" />
    <Box p={[-0.5, -0.25, 0]} s={[2.9, 0.16, 6.4]} color="#48586a" line={2} rot={[0, 0.28, 0]} />
    <Box p={[-3.3, 0.95, 0.75]} s={[1.6, 2.0, 0.15]} color="#3e4e60" line={2} rot={[0.3, 0, 0.3]} />
    <Box p={[-3.3, 0.95, -0.75]} s={[1.6, 2.0, 0.15]} color="#3e4e60" line={2} rot={[-0.3, 0, 0.3]} />
    <Box p={[-3.4, -0.3, 0]} s={[1.7, 0.14, 4.0]} color="#48586a" line={2} />
    <Ball p={[-4.15, 0.28, 0.5]} r={0.3} s={[1.8, 0.7, 0.7]} color="#8ae8ff" />
    <Ball p={[-4.15, 0.28, -0.5]} r={0.3} s={[1.8, 0.7, 0.7]} color="#8ae8ff" />
    <Sign p={[0.4, 0.1, 0.74]} s={[2.6, 0.66]} text="F/A-18" bg="#5d6e80" fg="#ffffff" size={96} frame="#5d6e80" />
  </group>);
const S1 = ({ t, f }: Ctx) => { const bK = seg(t, 0, 0.35, Easing.out(Easing.back(1.7))); const sK = seg(t, 2.5, 3.05, Easing.out(Easing.back(1.7))); const qK = seg(t, 5.05, 5.6, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(0, 7.42)} impacts={[[0.15, 0.11], [3.4, 0.09]]} /><Lights warm="#cfe8ff" />
  <Forest wall="#0d2438" glow="#8ae8ff" t={t} />
  <Missile sc={1.02} t={t} fly={lerp(-1.6, 0.9, seg(t, 0, 7.42))} />
  <Hornet x={-4.6} y={8.3} z={-7.6} sc={0.5} t={t} fly={lerp(-1, 1.2, seg(t, 0, 7.42))} />
  {t < 2.5 ? <TopBoard k={bK} bg="#2e0d18" frame="#e5233a" lines={[{ t: "450 KG", s: 150, c: "#ff8a9a" }, { t: "OF EXPLOSIVES", s: 72, c: "#ffffff" }]} /> : null}
  {t >= 2.5 && t < 5.05 ? <TopBoard k={sK} bg="#0a1626" frame="#8ae8ff" lines={[{ t: "FINLAND SHOT IT DOWN", s: 88, c: "#8ae8ff" }, { t: "A LIKELY RUSSIAN MISSILE", s: 62, c: "#ffffff" }]} /> : null}
  {qK > 0.02 && t >= 5.05 ? <TopBoard k={qK} bg="#0a1626" frame="#ffd36a" lines={[{ t: "WHY WAS IT THERE?", s: 104, c: "#ffd36a" }, { t: "THE UNANSWERED QUESTION", s: 58, c: "#ffffff" }]} /> : null}
</>); };
const S2 = ({ t, f }: Ctx) => { const bK = seg(t, 7.6, 8.15, Easing.out(Easing.back(1.7))); const sK = seg(t, 11.8, 12.35, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(7.42, 15.57)} impacts={[[7.9, 0.08], [12.1, 0.1]]} /><Lights warm="#ffe9c9" />
  <Forest wall="#12314a" glow="#ffd36a" t={t} />
  <Missile sc={0.8} t={t} y={7.4} z={-7.8} fly={lerp(-2.2, 1.6, seg(t, 7.42, 15.57))} />
  <Box p={[-3.4, 1.15, -2.2]} s={[2.2, 2.3, 1.1]} color="#123a6b" line={2} />
  <Sign p={[-3.4, 1.5, -1.6]} s={[1.9, 0.85]} text="FINLAND" bg="#123a6b" fg="#ffffff" size={80} frame="#2e9be6" />
  <Person p={[-3.4, 2.3, -2.4]} h={4.4} look={stubb} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.95, 0.55], lookX: 0.45 }} />
  <Sign p={[4.3, 6.6, -7.8]} s={[4.6, 1.15]} text="DECEMBER 25" bg="#0a1626" fg="#8ae8ff" size={84} frame="#8ae8ff" />
  {t < 11.8 ? <TopBoard k={bK} bg="#0a1626" frame="#8ae8ff" lines={[{ t: "PRESIDENT STUBB SAID IT", s: 80, c: "#8ae8ff" }, { t: "ALEXANDER STUBB, DECEMBER 25", s: 54, c: "#ffffff" }]} /> : null}
  {sK > 0.02 && t >= 11.8 ? <TopBoard k={sK} bg="#2e0d18" frame="#e5233a" lines={[{ t: "\"HIGHLY LIKELY\" Kh-101", s: 88, c: "#ff8a9a" }, { t: "A RUSSIAN CRUISE MISSILE", s: 60, c: "#ffffff" }]} /> : null}
</>); };
const S3 = ({ t, f }: Ctx) => { const bK = seg(t, 15.75, 16.3, Easing.out(Easing.back(1.7))); const sK = seg(t, 19.7, 20.25, Easing.out(Easing.back(1.7))); const cross = lerp(-5.2, 3.4, seg(t, 15.57, 23.47)); return (<>
  <Cam t={t} keys={camC(15.57, 23.47)} impacts={[[16.2, 0.09], [20.1, 0.09]]} /><Lights warm="#cfe8ff" />
  <Forest wall="#0d2438" glow="#8ae8ff" t={t} />
  <Box p={[0, 4.6, -9.4]} s={[0.22, 9.2, 0.22]} color="#ffd36a" line={0} />
  <Sign p={[-3.6, 8.6, -9.2]} s={[4.4, 1.05]} text="RUSSIA" bg="#2e0d18" fg="#ff8a9a" size={92} frame="#e5233a" />
  <Sign p={[3.6, 8.6, -9.2]} s={[4.4, 1.05]} text="FINLAND" bg="#0a2a4a" fg="#8ae8ff" size={92} frame="#2e9be6" />
  <Missile sc={0.72} t={t} y={5.6} z={-6.2} fly={cross} />
  <Hornet x={-3.4} y={7.9} z={-7.4} sc={0.52} t={t} fly={cross * 0.85} />
  <Hornet x={-5.6} y={6.9} z={-8.2} sc={0.44} t={t + 2} fly={cross * 0.85} />
  <Sign p={[-4.4, 2.6, -4.6]} s={[3.8, 1.0]} text="11:18 · DEC 23" bg="#0a1626" fg="#ffd36a" size={80} frame="#ffd36a" />
  {t < 19.7 ? <TopBoard k={bK} bg="#0a1626" frame="#ffd36a" lines={[{ t: "IT CROSSED THE BORDER", s: 84, c: "#ffd36a" }, { t: "FINLAND'S EASTERN BORDER, 11:18", s: 54, c: "#ffffff" }]} /> : null}
  {sK > 0.02 && t >= 19.7 ? <TopBoard k={sK} bg="#0a1626" frame="#8ae8ff" lines={[{ t: "TRACKED 35 MINUTES", s: 96, c: "#8ae8ff" }, { t: "BY FINNISH F/A-18 HORNETS", s: 58, c: "#ffffff" }]} /> : null}
</>); };
const S4 = ({ t, f }: Ctx) => { const bK = seg(t, 23.65, 24.2, Easing.out(Easing.back(1.7))); const sK = seg(t, 27.1, 27.65, Easing.out(Easing.back(1.7))); const nK = seg(t, 30.2, 30.75, Easing.out(Easing.back(1.7))); const drop = seg(t, 23.47, 26.4); return (<>
  <Cam t={t} keys={camA(23.47, 31.13)} impacts={[[24.0, 0.09], [26.5, 0.13]]} /><Lights warm="#ffd9a8" />
  <Forest wall="#1a2e1e" glow="#ffd36a" t={t} />
  <Missile sc={0.78} t={t} y={lerp(6.4, 1.15, drop)} z={-5.8} fly={lerp(-2.6, 0.6, drop)} tilt={lerp(0, -0.42, drop)} />
  {drop > 0.92 ? <><Ball p={[0.8, 0.9, -5.2]} r={1.15} s={[1.5, 0.8, 0.9]} color="#ff9a3c" /><Glow p={[0.8, 1.4, -4.6]} r={2.6} color="#ff9a3c" o={0.45} /></> : null}
  <Hornet x={3.8} y={8.4} z={-7.8} sc={0.5} t={t} fly={lerp(-2, 1.4, seg(t, 23.47, 31.13))} />
  <group position={[5.6, 0, -6.8]}>
    <Box p={[0, 1.3, 0]} s={[3.6, 2.6, 1.6]} color="#4a3a28" line={2} />
    <Box p={[0, 3.0, 0]} s={[4.1, 0.9, 1.9]} color="#6b2a2a" line={2} />
    <Sign p={[0, 1.45, 0.86]} s={[3.2, 0.95]} text="DEPOT" bg="#2e1a0d" fg="#ffd36a" size={96} frame="#ffd36a" />
  </group>
  <Person p={[-4.9, 0, -1.8]} h={4.3} look={pilot} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.95, 0.6], lookX: 0.45 }} />
  {t < 27.1 ? <TopBoard k={bK} bg="#14260f" frame="#8affc1" lines={[{ t: "DOWN OVER EMPTY FOREST", s: 82, c: "#8affc1" }, { t: "NEAR PIHTIPUDAS, SPARSELY POPULATED", s: 50, c: "#ffffff" }]} /> : null}
  {t >= 27.1 && t < 30.2 ? <TopBoard k={sK} bg="#2e1a0d" frame="#ffd36a" lines={[{ t: "30 KM FROM THE DEPOT", s: 92, c: "#ffd36a" }, { t: "HAAPAJARVI AMMUNITION DEPOT", s: 56, c: "#ffffff" }]} /> : null}
  {nK > 0.02 && t >= 30.2 ? <TopBoard k={nK} bg="#14260f" frame="#2fd46a" lines={[{ t: "NOBODY WAS INJURED", s: 96, c: "#8affc1" }, { t: "NO INJURIES REPORTED", s: 62, c: "#ffffff" }]} /> : null}
</>); };
const S5 = ({ t, f }: Ctx) => { const bK = seg(t, 31.3, 31.85, Easing.out(Easing.back(1.7))); const sK = seg(t, 34.4, 34.95, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(31.13, 36.72)} impacts={[[31.7, 0.1], [34.8, 0.09]]} /><Lights warm="#cfe8ff" />
  <Forest wall="#0d2438" glow="#8ae8ff" t={t} />
  <Hornet x={0} y={6.6} z={-6.2} sc={0.85} t={t} fly={lerp(-2.4, 2.0, seg(t, 31.13, 36.72))} />
  <Sign p={[-4.5, 3.1, -5.2]} s={[4.2, 1.05]} text="SINCE WWII" bg="#0a1626" fg="#ffd36a" size={88} frame="#ffd36a" />
  <Person p={[4.9, 0, -1.8]} h={4.4} look={pilot} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [-0.95, 0.65], lookX: -0.45 }} />
  {t < 34.4 ? <TopBoard k={bK} bg="#0a1626" frame="#8ae8ff" lines={[{ t: "FIRST SINCE WWII", s: 112, c: "#8ae8ff" }, { t: "FIRST OBJECT SHOT DOWN AT HOME", s: 54, c: "#ffffff" }]} /> : null}
  {sK > 0.02 && t >= 34.4 ? <TopBoard k={sK} bg="#0a1626" frame="#ffd36a" lines={[{ t: "IN FINLAND'S OWN AIRSPACE", s: 80, c: "#ffd36a" }, { t: "OFFICIALS CONFIRM THE FIRST", s: 56, c: "#ffffff" }]} /> : null}
</>); };
const S6 = ({ t, f }: Ctx) => { const bK = seg(t, 36.9, 37.45, Easing.out(Easing.back(1.7))); const sK = seg(t, 40.0, 40.55, Easing.out(Easing.back(1.7))); const pK = seg(t, 43.3, 43.85, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camC(36.72, 47.22)} impacts={[[37.3, 0.08], [40.4, 0.09], [43.7, 0.08]]} /><Lights warm="#ffe9c9" />
  <Forest wall="#261a08" glow="#ffd36a" t={t} />
  <Box p={[-3.6, 1.15, -2.4]} s={[2.2, 2.3, 1.1]} color="#123a6b" line={2} />
  <Sign p={[-3.6, 1.5, -1.8]} s={[1.9, 0.85]} text="FINLAND" bg="#123a6b" fg="#ffffff" size={80} frame="#2e9be6" />
  <Person p={[-3.6, 2.3, -2.6]} h={4.4} look={stubb} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.2 }} />
  <Box p={[3.8, 1.15, -2.6]} s={[2.2, 2.3, 1.1]} color="#4a1420" line={2} />
  <Sign p={[3.8, 1.5, -2.0]} s={[1.9, 0.85]} text="KREMLIN" bg="#4a1420" fg="#ff8a9a" size={80} frame="#e5233a" />
  <Person p={[3.8, 2.3, -2.8]} h={4.4} look={nato} f={f} pose={{ mood: "angry", arms: "point", armK: 0.85, armR: [-0.9, 0.5], lookX: -0.4 }} />
  <Missile sc={0.55} t={t} y={7.8} z={-8.4} fly={lerp(-3, 3, seg(t, 36.72, 47.22))} />
  {t < 40.0 ? <TopBoard k={bK} bg="#261a08" frame="#ffd36a" lines={[{ t: "BUT STUBB WAS CAREFUL", s: 88, c: "#ffd36a" }, { t: "NO RUSH TO CALL IT DELIBERATE", s: 56, c: "#ffffff" }]} /> : null}
  {t >= 40.0 && t < 43.3 ? <TopBoard k={sK} bg="#261a08" frame="#8affc1" lines={[{ t: "\"NO GROUNDS\" — FOR NOW", s: 84, c: "#8affc1" }, { t: "INVESTIGATION CONTINUES", s: 60, c: "#ffffff" }]} /> : null}
  {pK > 0.02 && t >= 43.3 ? <TopBoard k={pK} bg="#2e0d18" frame="#e5233a" lines={[{ t: "\"FROM ANYWHERE\"", s: 104, c: "#ff8a9a" }, { t: "KREMLIN SPOKESMAN PESKOV", s: 58, c: "#ffffff" }]} /> : null}
</>); };
const S7 = ({ t, f }: Ctx) => { const bK = seg(t, 47.4, 47.95, Easing.out(Easing.back(1.7))); const sK = seg(t, 51.9, 52.45, Easing.out(Easing.back(1.7))); const aK = seg(t, 54.3, 54.85, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(47.22, 57.7)} impacts={[[47.8, 0.09], [52.3, 0.1], [54.7, 0.09]]} /><Lights warm="#c9d9ff" />
  <Forest wall="#0d1b3e" glow="#8ae8ff" t={t} />
  <group position={[0, 5.6, -8.2]}>
    <Cyl p={[0, 0, 0]} rt={2.1} rb={2.1} h={0.25} color="#123a6b" line={2} rot={[Math.PI / 2, 0, 0]} />
    <Box p={[0, 0, 0.2]} s={[3.6, 0.28, 0.1]} color="#8ae8ff" line={0} />
    <Box p={[0, 0, 0.2]} s={[0.28, 3.6, 0.1]} color="#8ae8ff" line={0} />
    <Ball p={[0, 0, 0.3]} r={0.42} color="#ffd36a" />
  </group>
  <Hornet x={-4.2} y={7.6} z={-7.2} sc={0.5} t={t} fly={lerp(-1.4, 1.6, seg(t, 47.22, 57.7))} />
  <Hornet x={4.4} y={8.2} z={-7.8} sc={0.46} t={t + 2} fly={lerp(1.2, -1.4, seg(t, 47.22, 57.7))} />
  <Person p={[-4.9, 0, -1.8]} h={4.5} look={nato} f={f} pose={{ mood: "angry", arms: "point", armK: 0.95, armR: [0.95, 0.6], lookX: 0.45 }} />
  <Person p={[4.9, 0, -1.8]} h={4.4} look={stubb} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [-0.95, 0.6], lookX: -0.45 }} />
  {t < 51.9 ? <TopBoard k={bK} bg="#0d1b3e" frame="#8ae8ff" lines={[{ t: "NATO: \"DANGEROUS INCIDENT\"", s: 76, c: "#8ae8ff" }, { t: "MARK RUTTE ON RUSSIA'S WAR", s: 56, c: "#ffffff" }]} /> : null}
  {t >= 51.9 && t < 54.3 ? <TopBoard k={sK} bg="#0d1b3e" frame="#ffd36a" lines={[{ t: "STRONGER EASTERN DEFENCES", s: 78, c: "#ffd36a" }, { t: "RUTTE PROMISED MORE", s: 60, c: "#ffffff" }]} /> : null}
  {aK > 0.02 && t >= 54.3 ? <TopBoard k={aK} bg="#0a1626" frame="#8ae8ff" lines={[{ t: "AMBASSADOR SUMMONED", s: 92, c: "#8ae8ff" }, { t: "FINLAND DEMANDED AN EXPLANATION", s: 52, c: "#ffffff" }]} /> : null}
</>); };
const S8 = ({ t, f }: Ctx) => { const bK = seg(t, 57.85, 58.4, Easing.out(Easing.back(1.7))); const brandK = seg(t, 61.6, 62.1, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(57.7, 63.33)} impacts={[[58.2, 0.1]]} /><Lights warm="#cfe8ff" />
  <Forest wall="#0a1626" glow="#ffd36a" t={t} />
  <Missile sc={0.85} t={t} y={5.4} fly={lerp(-2.2, 1.2, seg(t, 57.7, 63.33))} />
  <Person p={[-5.1, 0, -1.8]} h={4.4} look={pilot} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.95, 0.6], lookX: 0.4 }} />
  <Person p={[5.1, 0, -1.8]} h={4.4} look={stubb} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [-0.95, 0.6], lookX: -0.4 }} />
  {t < 61.6 ? <TopBoard k={bK} bg="#0a1626" frame="#ffd36a" lines={[{ t: "STRAY? WARNING? UNPROVEN?", s: 80, c: "#ffd36a" }, { t: "FINLAND STILL CANNOT PROVE IT", s: 56, c: "#ffffff" }]} /> : null}
  {brandK > 0.02 ? <group position={[0, 9.6, -9.6]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#0d1b3e" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
</>); };
const CUTS = [0, 7.42, 15.57, 23.47, 31.13, 36.72, 47.22, 57.7, 63.33];
export const TdnV126: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1c2e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0e2a44" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0a1c2e" trans="whip">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#12240f" trans="flash">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1c2e" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#1c1206" trans="whip">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0a142e" trans="flash">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#081222" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(138,232,255,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
