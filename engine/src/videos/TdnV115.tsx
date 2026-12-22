// TDN v115 — 19 YEARS: NIKE FIRES DURANT, LIFETIME DEAL DEAD.
// Nike terminated Kevin Durant effective immediately Mon 21 Dec 2026 (USA Today, theScore/AP, NBC Sports);
// lifetime deal Apr 2023, only Jordan + LeBron similar; since 2007, 19 signature shoes; Nike gave no reason;
// reportedly Futures Basketball League investment vs EYBL (ESPN via USA Today/NBC), NIL + any shoe;
// Durant shocked/saddened; Parsons boycott post 1M+ views (Fox News, GiveMeSport); Kuzma slammed Nike;
// LeBron reportedly same league, Nike reportedly in talks not firing. Verified 23 Dec 2026. 720x1280 30fps native, 1976f.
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

const player: Look = { skin: "#8a5a3a", body: "#e5233a", outfit: "shirt", hair: "short", hairColor: "#111111", shoe: "#ffd36a" };
const exec: Look = { skin: "#e8b98d", body: "#101828", outfit: "suit", tie: "#ffd36a", hair: "short", hairColor: "#444444", shoe: "#0c0c12" };
const fan: Look = { skin: "#d9a06a", body: "#2456c8", outfit: "shirt", hair: "short", hairColor: "#23232e", shoe: "#f5f7fa" };
const kid: Look = { skin: "#c98a5a", body: "#2fd46a", outfit: "shirt", hair: "short", hairColor: "#111111", shoe: "#e5233a" };
const camA = (a: number, b: number): Key[] => [{ t: a, pos: [-1.2, 5.2, 16.5], look: [0, 4.2, -6], fov: 60 }, { t: b, pos: [0.9, 4.4, 13.8], look: [0, 4.0, -6], fov: 56 }];
const camB = (a: number, b: number): Key[] => [{ t: a, pos: [1.4, 6.4, 17], look: [0, 3.8, -6], fov: 62 }, { t: b, pos: [-0.8, 4.6, 14], look: [0, 4.0, -6], fov: 57 }];
const camC = (a: number, b: number): Key[] => [{ t: a, pos: [0, 3.4, 15], look: [0, 4.6, -6], fov: 58 }, { t: b, pos: [0, 5.8, 16.8], look: [0, 4.2, -6], fov: 61 }];
/* arena world: court, jumbotron wall, floodlights, crowd depth */
const Arena = ({ wall, glow, t }: { wall: string; glow: string; t: number }) => (<>
  <Floor kind="carpet" a="#8a5a2e" b="#6e451f" unit={2.6} w={60} d={52} />
  <Box p={[0, 6.2, -11]} s={[28, 12.4, 0.4]} color={wall} line={0} />
  <Glow p={[0, 9, -10]} r={4.6} color={glow} o={0.3} />
  <Box p={[0, 0.06, -1]} s={[9.5, 0.12, 15]} color="#b87a3e" line={1} />
  <Box p={[-4.75, 0.1, -1]} s={[0.22, 0.14, 15]} color="#f5f7fa" line={0} />
  <Box p={[4.75, 0.1, -1]} s={[0.22, 0.14, 15]} color="#f5f7fa" line={0} />
  <Cyl p={[0, 0.12, -1]} rt={1.9} rb={1.9} h={0.06} color="#9a6530" line={1} />
  {[-8.6, 8.6].map((x, i) => (<group key={i}><Box p={[x, 5.2, -9.6]} s={[2.4, 10.4, 1.2]} color="#141c2e" line={1} />
    {Array.from({ length: 7 }, (_, j) => <Ball key={j} p={[x, 1.6 + j * 1.35, -8.9]} r={0.21} color={(j + Math.floor(t * 3)) % 2 ? "#ffd36a" : "#fff3c9"} />)}</group>))}
  {Array.from({ length: 13 }, (_, i) => <Ball key={i} p={[-7.2 + i * 1.2, 13.55, -10.2]} r={0.23} color={(i + Math.floor(t * 3)) % 2 ? "#8ae8ff" : "#ffd36a"} />)}
  <SpotCone p={[-5.5, 12.6, -7]} h={9} r={3.2} color="#fff2c0" o={0.10} rot={[0, 0, -0.35]} />
  <SpotCone p={[5.5, 12.6, -7]} h={9} r={3.2} color="#ffe9c9" o={0.10} rot={[0, 0, 0.35]} />
</>);
const Crowd = ({ t }: { t: number }) => (<>
  {[0, 1].map((row) => Array.from({ length: 9 - row }, (_, i) => {
    const x = (i - (8 - row) / 2) * (2.15 + row * 0.35), z = 2.4 - row * 2.0, bob = Math.sin(t * 3.4 + i * 1.7 + row * 2.3) * 0.1;
    return (<group key={`${row}-${i}`} position={[x, bob, z]}>
      <Box p={[0, 0.5, 0]} s={[1.0, 1.0, 0.6]} color={["#e5233a", "#ffd36a", "#2456c8", "#f5f7fa"][(i + row) % 4]} line={1} />
      <Ball p={[0, 1.32, 0]} r={0.4} s={[0.95, 1.05, 0.95]} color={["#8a5a3a", "#d9a06a", "#f2c894", "#c98a5a"][(i + row * 2) % 4]} />
    </group>);
  }))}
</>);
const TopBoard = ({ k, bg, frame, lines }: { k: number; bg: string; frame: string; lines: { t: string; s?: number; c?: string }[] }) => (
  <group position={[0, 11.5, -10.4]} scale={[Math.max(k, 0.01), Math.max(k, 0.01), 1]}><Board p={[0, 0, 0]} w={11.8} bg={bg} frame={frame} lines={lines} /></group>
);
/* giant detailed basketball shoe hero (generic, no brand marks) */
const Shoe = ({ x = 0, y = 0, z = -5.2, sc = 1, col = "#e5233a", t = 0 }: { x?: number; y?: number; z?: number; sc?: number; col?: string; t?: number }) => (<group position={[x, y + Math.sin(t * 1.8) * 0.07, z]} scale={[sc, sc, sc]} rotation={[0, Math.sin(t * 0.6) * 0.1, -0.04]}>
  <Box p={[0, 0.45, 0]} s={[7.6, 0.9, 2.6]} color="#f5f7fa" line={2} />
  <Box p={[0, 0.98, 0]} s={[7.6, 0.28, 2.65]} color="#101828" line={0} />
  <Box p={[-1.5, 2.0, 0]} s={[4.4, 1.9, 2.3]} color={col} line={2} />
  <Ball p={[2.35, 1.55, 0]} r={1.35} s={[1.45, 0.78, 0.88]} color={col} />
  <Box p={[-3.15, 3.15, 0]} s={[1.15, 2.6, 2.2]} color={col} line={2} />
  <Box p={[-2.2, 3.55, 0]} s={[1.9, 1.0, 2.25]} color="#101828" line={1} />
  {[-1.9, -1.1, -0.3, 0.5, 1.3].map((lx, i) => <Box key={i} p={[lx, 3.05 - i * 0.22, 1.18]} s={[0.62, 0.16, 0.08]} color="#f5f7fa" line={0} />)}
  <Box p={[0.4, 2.0, 1.18]} s={[4.6, 0.55, 0.08]} color="#ffd36a" line={0} />
  <Ball p={[-3.15, 4.65, 0]} r={0.34} color="#ffd36a" />
</group>);
/* giant contract scroll, optionally torn */
const Contract = ({ p, tear = 0, title = "LIFETIME DEAL" }: { p: V3; tear?: number; title?: string }) => (<group position={p}>
  <group position={[-tear * 1.1, tear * 0.35, 0]} rotation={[0, 0, tear * 0.16]}>
    <Box p={[-1.65, 0, 0]} s={[3.3, 7.2, 0.3]} color="#f7efda" line={2} />
    <Sign p={[-1.65, 2.6, 0.22]} s={[3.0, 1.1]} text="LIFE-" bg="#f7efda" fg="#101828" size={96} frame="#f7efda" />
    <Sign p={[-1.65, 0.6, 0.22]} s={[3.0, 1.0]} text="KD" bg="#f7efda" fg="#e5233a" size={150} frame="#f7efda" />
    <Box p={[-1.65, -1.6, 0.2]} s={[2.6, 0.16, 0.06]} color="#b8a888" line={0} />
    <Box p={[-1.65, -2.4, 0.2]} s={[2.6, 0.16, 0.06]} color="#b8a888" line={0} />
  </group>
  <group position={[tear * 1.1, -tear * 0.3, 0]} rotation={[0, 0, -tear * 0.14]}>
    <Box p={[1.65, 0, 0]} s={[3.3, 7.2, 0.3]} color="#efe2c4" line={2} />
    <Sign p={[1.65, 2.6, 0.22]} s={[3.0, 1.1]} text="TIME" bg="#efe2c4" fg="#101828" size={96} frame="#efe2c4" />
    <Ball p={[1.65, 0.6, 0.24]} r={0.85} color="#ffd36a" />
    <Sign p={[1.65, 0.6, 1.15]} s={[1.5, 0.95]} text="$" bg="#ffd36a" fg="#7a4a00" size={130} frame="#ffd36a" />
    <Sign p={[1.65, -2.2, 0.22]} s={[3.0, 0.95]} text={title} bg="#efe2c4" fg="#7a1020" size={62} frame="#efe2c4" />
  </group>
</group>);
/* giant basketball hero */
const BallHero = ({ p, t, label }: { p: V3; t: number; label?: string }) => (<group position={[p[0], p[1] + Math.abs(Math.sin(t * 2.6)) * 0.35, p[2]]} rotation={[0, t * 0.5, 0]}>
  <Ball p={[0, 0, 0]} r={2.3} color="#e06a1e" />
  <Box p={[0, 0, 2.28]} s={[4.6, 0.18, 0.06]} color="#101828" line={0} />
  <Box p={[0, 0, 2.28]} s={[0.18, 4.6, 0.06]} color="#101828" line={0} />
  {label ? <Sign p={[0, 0, 2.42]} s={[3.6, 1.25]} text={label} bg="#e06a1e" fg="#ffffff" size={110} frame="#e06a1e" /> : null}
</group>);
const Hoop = ({ x = 0, z = -7.6 }: { x?: number; z?: number }) => (<group position={[x, 0, z]}>
  <Box p={[0, 4.4, 0]} s={[0.55, 8.8, 0.55]} color="#2a3448" line={1} />
  <Box p={[0, 8.5, 0.55]} s={[3.6, 2.3, 0.18]} color="#bfe8ff" line={2} />
  <Box p={[0, 8.15, 0.68]} s={[1.5, 1.15, 0.06]} color="#e5233a" line={0} />
  <Cyl p={[0, 7.55, 1.25]} rt={0.78} rb={0.78} h={0.16} color="#e06a1e" line={1} />
  <Cyl p={[0, 6.95, 1.25]} rt={0.72} rb={0.42} h={1.05} color="#f5f7fa" line={0} />
</group>);

const S1 = ({ t, f }: Ctx) => { const bK = seg(t, 0, 0.35, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(0, 6.0)} impacts={[[0.15, 0.11]]} /><Lights warm="#ffe9c9" />
  <Arena wall="#101828" glow="#e5233a" t={t} />
  <Shoe sc={1.05} t={t} y={0.4} />
  <Person p={[-5.1, 0, -2.2]} h={4.6} look={player} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.3, lookX: 0.4 }} />
  <Person p={[5.1, 0, -2.2]} h={4.3} look={exec} f={f} pose={{ mood: "angry", arms: "point", armK: 0.95, armR: [-0.95, 0.6], lookX: -0.4 }} />
  <Crowd t={t} />
  <TopBoard k={bK} bg="#101828" frame="#e5233a" lines={[{ t: "19 YEARS", s: 128, c: "#ffd36a" }, { t: "NIKE FIRES DURANT", s: 76, c: "#ffffff" }]} />
</>); };
const S2 = ({ t, f }: Ctx) => { const bK = seg(t, 6.2, 6.75, Easing.out(Easing.back(1.7))); const tear = seg(t, 8.2, 9.6); const sK = seg(t, 9.8, 10.35, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(6.0, 12.06)} impacts={[[6.4, 0.08], [8.6, 0.11], [10.0, 0.09]]} /><Lights warm="#c9d9ff" />
  <Arena wall="#14264a" glow="#8ae8ff" t={t} />
  <Contract p={[0, 4.9, -6.0]} tear={tear} title="TERMINATED" />
  <Person p={[-4.9, 0, -2.2]} h={4.5} look={player} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.35, lookX: 0.4 }} />
  <Crowd t={t} />
  {t < 9.8 ? <TopBoard k={bK} bg="#0d1b3e" frame="#8ae8ff" lines={[{ t: "EFFECTIVE IMMEDIATELY", s: 78, c: "#8ae8ff" }, { t: "NIKE'S EXACT PHRASE", s: 58, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#2e0d18" frame="#e5233a" lines={[{ t: "SINCE 2007", s: 116, c: "#ff8a9a" }, { t: "BEFORE ONE NBA GAME", s: 60, c: "#ffffff" }]} /> : null}
</>); };
const S3 = ({ t, f }: Ctx) => { const bK = seg(t, 12.25, 12.8, Easing.out(Easing.back(1.7))); const sK = seg(t, 15.6, 16.15, Easing.out(Easing.back(1.7))); const rise = seg(t, 12.4, 14.2); return (<>
  <Cam t={t} keys={camC(12.06, 18.17)} impacts={[[12.5, 0.09], [15.9, 0.1]]} /><Lights warm="#ffd9a8" />
  <Arena wall="#2e2008" glow="#ffd36a" t={t} />
  {[["JORDAN", -4.3, "#e5233a"], ["DURANT", 0, "#ffd36a"], ["LEBRON", 4.3, "#2456c8"]].map(([name, x, col], i) => (
    <group key={i} position={[x as number, 0, -5.8]}>
      <Box p={[0, (1.5 + (i === 1 ? 0.7 : 0)) * rise, 0]} s={[3.1, (3.0 + (i === 1 ? 1.4 : 0)) * Math.max(rise, 0.03), 1.8]} color="#2a2a3e" line={2} />
      <Ball p={[0, 3.6 + (i === 1 ? 1.4 : 0), 0]} r={1.15} color={col as string} />
      <Sign p={[0, 1.15, 0.96]} s={[2.9, 1.0]} text={name as string} bg="#101828" fg={i === 1 ? "#ffd36a" : "#ffffff"} size={82} frame={col as string} />
    </group>))}
  <Crowd t={t} />
  {t < 15.6 ? <TopBoard k={bK} bg="#2e1808" frame="#ffd36a" lines={[{ t: "LIFETIME DEAL 2023", s: 92, c: "#ffd36a" }, { t: "THE MOST EXCLUSIVE CLUB", s: 56, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#2e1808" frame="#ffd36a" lines={[{ t: "ONLY 3 EVER", s: 116, c: "#ffd36a" }, { t: "JORDAN · LEBRON · DURANT", s: 58, c: "#ffffff" }]} /> : null}
</>); };
const S4 = ({ t, f }: Ctx) => { const bK = seg(t, 18.35, 18.9, Easing.out(Easing.back(1.7))); const sK = seg(t, 23.9, 24.45, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(18.17, 29.06)} impacts={[[18.6, 0.09], [21.7, 0.09], [24.3, 0.1]]} /><Lights warm="#c9fff6" />
  <Arena wall="#0e2a30" glow="#25f4ee" t={t} />
  {Array.from({ length: 10 }, (_, i) => <Shoe key={i} x={-5.4 + (i % 5) * 2.7} y={1.1 + Math.floor(i / 5) * 3.1} z={-7.4} sc={0.34} col={["#e5233a", "#2456c8", "#ffd36a", "#2fd46a", "#8a5a8c"][i % 5]} t={t + i} />)}
  <Box p={[0, 0.7, -4.6]} s={[11.5, 1.4, 1.6]} color="#101828" line={2} />
  <Sign p={[0, 0.7, -3.72]} s={[10.5, 1.05]} text="19 SIGNATURE SHOES" bg="#101828" fg="#ffd36a" size={84} frame="#ffd36a" />
  <Crowd t={t} />
  {t < 23.9 ? <TopBoard k={bK} bg="#0b2a30" frame="#25f4ee" lines={[{ t: "NIKE GAVE NO REASON", s: 88, c: "#8ae8ff" }, { t: "NOT ONE PUBLIC WORD WHY", s: 56, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0b2a30" frame="#ffd36a" lines={[{ t: "REPORTEDLY: FUTURES LEAGUE", s: 72, c: "#ffd36a" }, { t: "A NEW UNDER-18 CIRCUIT · APRIL 2027", s: 50, c: "#ffffff" }]} /> : null}
</>); };
const S5 = ({ t, f }: Ctx) => { const bK = seg(t, 29.25, 29.8, Easing.out(Easing.back(1.7))); const sK = seg(t, 33.2, 33.75, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(29.06, 36.53)} impacts={[[29.5, 0.09], [33.5, 0.1]]} /><Lights warm="#ffe9f2" />
  <Arena wall="#2e1428" glow="#ff8ac9" t={t} />
  <group position={[-3.5, 0, -5.8]}><Hoop x={0} z={0} />
    <Sign p={[0, 2.2, 0.9]} s={[4.6, 1.15]} text="NIKE EYBL" bg="#101828" fg="#ffffff" size={84} frame="#e5233a" /></group>
  <group position={[3.5, 0, -5.8]}><Hoop x={0} z={0} />
    <Sign p={[0, 2.2, 0.9]} s={[4.6, 1.15]} text="FUTURES" bg="#0b2a18" fg="#8affc1" size={92} frame="#2fd46a" /></group>
  <BallHero p={[0, 3.4, -3.6]} t={t} label="NIL $" />
  <Person p={[-4.6, 0, -1.6]} h={3.4} look={kid} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [0.9, 0.6], lookX: 0.5 }} />
  <Person p={[4.6, 0, -1.6]} h={3.4} look={fan} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [-0.9, 0.6], lookX: -0.5 }} />
  <Crowd t={t} />
  {t < 33.2 ? <TopBoard k={bK} bg="#2e0d24" frame="#ff8ac9" lines={[{ t: "REPORTEDLY RIVAL LEAGUE", s: 80, c: "#ff8ac9" }, { t: "VS NIKE'S EYBL EMPIRE", s: 60, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0b2a18" frame="#2fd46a" lines={[{ t: "KIDS EARN NIL MONEY", s: 92, c: "#8affc1" }, { t: "AND WEAR ANY SHOE", s: 62, c: "#ffffff" }]} /> : null}
</>); };
const S6 = ({ t, f }: Ctx) => { const bK = seg(t, 36.7, 37.25, Easing.out(Easing.back(1.7))); const sK = seg(t, 39.6, 40.15, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camC(36.53, 42.18)} impacts={[[36.9, 0.08], [39.9, 0.09]]} /><Lights warm="#ffd9d9" />
  <Arena wall="#2e1420" glow="#e5233a" t={t} />
  <Shoe sc={0.92} t={t} y={0.3} col="#2a3448" />
  <Person p={[0, 0, -1.9]} h={5.0} look={player} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.4 }} />
  <Crowd t={t} />
  {t < 39.6 ? <TopBoard k={bK} bg="#2e0d18" frame="#e5233a" lines={[{ t: "\"SHOCKED AND SADDENED\"", s: 76, c: "#ff8a9a" }, { t: "DURANT BREAKS HIS SILENCE", s: 56, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#2e0d18" frame="#e5233a" lines={[{ t: "\"I GREW UP ON NIKE\"", s: 88, c: "#ffffff" }, { t: "20 YEARS ENDING LIKE THIS: HEARTBREAKING", s: 48, c: "#ff8a9a" }]} /> : null}
</>); };
const S7 = ({ t, f }: Ctx) => { const bK = seg(t, 42.4, 42.95, Easing.out(Easing.back(1.7))); const sK = seg(t, 48.2, 48.75, Easing.out(Easing.back(1.7))); const kK = seg(t, 50.5, 51.05, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(42.18, 52.4)} impacts={[[42.7, 0.1], [48.5, 0.1], [50.8, 0.08]]} /><Lights warm="#ffe9c9" />
  <Arena wall="#241a3e" glow="#ffd36a" t={t} />
  {/* giant phone post hero */}
  <group position={[0, 5.4, -6.0]} rotation={[0, Math.sin(t * 0.6) * 0.06, -0.02]}>
    <Box p={[0, 0, 0]} s={[7.4, 9.2, 0.4]} color="#101828" line={2} />
    <Box p={[0, 3.55, 0.26]} s={[6.6, 1.15, 0.08]} color="#1d9bf0" line={0} />
    <Sign p={[0, 3.55, 0.34]} s={[6.3, 1.05]} text="MICAH PARSONS" bg="#1d9bf0" fg="#ffffff" size={80} frame="#1d9bf0" />
    <Sign p={[0, 1.55, 0.3]} s={[6.5, 1.5]} text="MY KIDS WILL NEVER" bg="#101828" fg="#ffffff" size={72} frame="#101828" />
    <Sign p={[0, 0.15, 0.3]} s={[6.5, 1.5]} text="WEAR NIKE AGAIN" bg="#101828" fg="#ff8a9a" size={84} frame="#101828" />
    <Sign p={[0, -1.9, 0.3]} s={[6.5, 1.15]} text="FOR WHAT THEY DID TO MY GOAT" bg="#101828" fg="#ffd36a" size={52} frame="#101828" />
    <Sign p={[0, -3.45, 0.3]} s={[6.0, 1.05]} text="1,000,000+ VIEWS" bg="#2e0d18" fg="#ff8a9a" size={84} frame="#e5233a" />
  </group>
  <Person p={[-5.0, 0, -2.0]} h={4.4} look={fan} f={f} pose={{ mood: "angry", arms: "point", armK: 0.95, armR: [0.95, 0.6], lookX: 0.4 }} />
  <Person p={[5.0, 0, -2.0]} h={4.4} look={kid} f={f} pose={{ mood: "angry", arms: "point", armK: 0.95, armR: [-0.95, 0.6], lookX: -0.4 }} />
  <Crowd t={t} />
  {t < 48.2 ? <TopBoard k={bK} bg="#12081f" frame="#1d9bf0" lines={[{ t: "THE BACKLASH EXPLODED", s: 84, c: "#8ae8ff" }, { t: "NFL STAR MICAH PARSONS", s: 60, c: "#ffffff" }]} /> : null}
  {sK > 0.02 && t < 50.5 ? <TopBoard k={sK} bg="#12081f" frame="#e5233a" lines={[{ t: "1 MILLION+ VIEWS", s: 104, c: "#ff8a9a" }, { t: "ONE POST. TOTAL BOYCOTT.", s: 58, c: "#ffffff" }]} /> : null}
  {kK > 0.02 ? <TopBoard k={kK} bg="#12081f" frame="#ffd36a" lines={[{ t: "KUZMA SLAMMED NIKE TOO", s: 80, c: "#ffd36a" }, { t: "THE PLAYERS ARE PICKING SIDES", s: 54, c: "#ffffff" }]} /> : null}
</>); };
const S8 = ({ t, f }: Ctx) => { const bK = seg(t, 52.6, 53.15, Easing.out(Easing.back(1.7))); const sK = seg(t, 56.6, 57.15, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(52.4, 59.9)} impacts={[[53.0, 0.1], [56.9, 0.1]]} /><Lights warm="#c9d9ff" />
  <Arena wall="#0d1b3e" glow="#8ae8ff" t={t} />
  <group position={[-3.4, 0, -5.8]}>
    <Box p={[0, 1.6, 0]} s={[3.4, 3.2, 1.8]} color="#2a2a3e" line={2} />
    <Ball p={[0, 4.3, 0]} r={1.25} color="#e5233a" />
    <Sign p={[0, 1.5, 0.96]} s={[3.2, 1.05]} text="DURANT: FIRED" bg="#2e0d18" fg="#ff8a9a" size={66} frame="#e5233a" />
  </group>
  <group position={[3.4, 0, -5.8]}>
    <Box p={[0, 1.6, 0]} s={[3.4, 3.2, 1.8]} color="#2a2a3e" line={2} />
    <Ball p={[0, 4.3, 0]} r={1.25} color="#2456c8" />
    <Sign p={[0, 1.5, 0.96]} s={[3.2, 1.05]} text="LEBRON: TALKS" bg="#0d1b3e" fg="#8ae8ff" size={66} frame="#8ae8ff" />
  </group>
  <BallHero p={[0, 6.6, -6.4]} t={t} label="SAME LEAGUE" />
  <Crowd t={t} />
  {t < 56.6 ? <TopBoard k={bK} bg="#0d1b3e" frame="#8ae8ff" lines={[{ t: "BUT HERE'S THE TWIST", s: 92, c: "#8ae8ff" }, { t: "LEBRON REPORTEDLY INVESTED TOO", s: 56, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0d1b3e" frame="#ffd36a" lines={[{ t: "NIKE TALKS TO LEBRON", s: 92, c: "#ffd36a" }, { t: "REPORTEDLY — NOT FIRING HIM", s: 58, c: "#ffffff" }]} /> : null}
</>); };
const S9 = ({ t, f }: Ctx) => { const bK = seg(t, 60.1, 60.65, Easing.out(Easing.back(1.7))); const brandK = seg(t, 64.2, 64.75, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(59.9, 65.87)} impacts={[[60.4, 0.1]]} /><Lights warm="#ffe9c9" />
  <Arena wall="#101828" glow="#e5233a" t={t} />
  <Shoe sc={0.95} t={t} y={0.35} />
  <Person p={[-5.0, 0, -2.2]} h={4.5} look={exec} f={f} pose={{ mood: "angry", arms: "point", armK: 0.9, armR: [0.95, 0.6], lookX: 0.4 }} />
  <Person p={[5.0, 0, -2.2]} h={4.5} look={player} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [-0.95, 0.6], lookX: -0.4 }} />
  <Crowd t={t} />
  {t < 64.2 ? <TopBoard k={bK} bg="#101828" frame="#ffd36a" lines={[{ t: "CONTRACT ENFORCEMENT?", s: 84, c: "#8ae8ff" }, { t: "OR PUNISHED FOR PAYING KIDS?", s: 62, c: "#ff8a9a" }]} /> : null}
  {brandK > 0.02 ? <group position={[0, 9.6, -9.6]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#0d1b3e" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
</>); };
const CUTS = [0, 6.0, 12.06, 18.17, 29.06, 36.53, 42.18, 52.4, 59.9, 65.87];
export const TdnV115: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a0f1c">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0d1b3e" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#261a08" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a2026" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#200d1c" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#200d16" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#180f30" trans="whip">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0a142e" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#0a0f1c" trans="flash">{(c) => <S9 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,211,106,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
