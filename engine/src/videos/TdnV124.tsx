// TDN v124 — FIRST WOMAN / 65 YEARS: Catherine Pollard (Guyana) caretaker UN
// Secretary-General 1 Jan-28 Feb 2027, first woman to lead the UN in history,
// first interim since 1961 after Security Council deadlock (11 straw polls),
// Guterres term ends 31 Dec, Pollard at UN since 1989, barred from permanent
// job. Verified 25 Dec 2026: UN media, CNN, Hindu BusinessLine.
// 720x1280 30fps native, 1833f, 61.07s.
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Globe, SpotCone } from "../style/extra";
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#0d1b3e", frame = "#ffd36a" }) => (
  <CanvasPlane p={p} s={[w, w * 0.36]} px={[1024, 369]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { let s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; while (c.measureText(l.t).width > W - 70 && s > 28) { s -= 4; c.font = `900 ${s}px Inter, Arial`; } c.fillText(l.t, W / 2, y + (l.s ?? 92) / 2); y += l.s ?? 92; }
  }} />
);
const pollard: Look = { skin: "#8a5a3a", body: "#123a8c", outfit: "suit", tie: "#ffd36a", hair: "bob", hairColor: "#14100c", shoe: "#0c0c12" };
const guterres: Look = { skin: "#e8b98d", body: "#2a2a3e", outfit: "suit", tie: "#5ab0ff", hair: "grey", shoe: "#0c0c12" };
const delegateA: Look = { skin: "#d9a06a", body: "#101828", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#111111", shoe: "#0c0c12" };
const delegateB: Look = { skin: "#f2c894", body: "#3a2a5c", outfit: "suit", tie: "#2fd46a", hair: "bob", hairColor: "#4a2a12", shoe: "#0c0c12" };
const camA = (a: number, b: number): Key[] => [{ t: a, pos: [-1.2, 5.2, 16.5], look: [0, 4.2, -6], fov: 60 }, { t: b, pos: [0.9, 4.4, 13.8], look: [0, 4.0, -6], fov: 56 }];
const camB = (a: number, b: number): Key[] => [{ t: a, pos: [1.4, 6.4, 17], look: [0, 3.8, -6], fov: 62 }, { t: b, pos: [-0.8, 4.6, 14], look: [0, 4.0, -6], fov: 57 }];
const camC = (a: number, b: number): Key[] => [{ t: a, pos: [0, 3.4, 15], look: [0, 4.6, -6], fov: 58 }, { t: b, pos: [0, 5.8, 16.8], look: [0, 4.2, -6], fov: 61 }];
/* UN hall world: blue wall, columns, flag row, horseshoe table, depth */
const Hall = ({ wall, glow, t }: { wall: string; glow: string; t: number }) => (<>
  <Floor kind="carpet" a="#1c3a6e" b="#142c54" unit={2.6} w={60} d={52} />
  <Box p={[0, 6.2, -11]} s={[28, 12.4, 0.4]} color={wall} line={0} />
  <Glow p={[0, 9, -10]} r={4.6} color={glow} o={0.3} />
  {[-9.6, -6.4, 6.4, 9.6].map((x, i) => (<group key={i}>
    <Cyl p={[x, 5.4, -10.2]} rt={0.55} rb={0.65} h={10.8} color="#dfe9f7" line={1} />
    <Box p={[x, 11.1, -10.2]} s={[1.7, 0.5, 1.7]} color="#ffd36a" line={1} />
    <Box p={[x, 0.35, -10.2]} s={[1.7, 0.7, 1.7]} color="#8fb4e0" line={1} />
  </group>))}
  {Array.from({ length: 11 }, (_, i) => {
    const x = -7.5 + i * 1.5, col = ["#e5233a", "#2456c8", "#2fd46a", "#ffd36a", "#f5f7fa", "#5ab0ff"][i % 6];
    return (<group key={i} position={[x, 0, -9.4]}>
      <Cyl p={[0, 4.6, 0]} rt={0.05} rb={0.05} h={9.2} color="#c9d4e4" line={0} />
      <Box p={[0.42, 8.55 + Math.sin(t * 2.2 + i) * 0.05, 0]} s={[0.85, 0.55, 0.06]} color={col} line={1} />
    </group>);
  })}
  <Box p={[0, 0.55, -4.2]} s={[12.5, 1.1, 2.2]} color="#5a3a1e" line={2} />
  <Box p={[0, 1.16, -4.2]} s={[12.9, 0.14, 2.5]} color="#8a5a2e" line={1} />
  {[-5.4, -3.6, -1.8, 0, 1.8, 3.6, 5.4].map((x, i) => (<group key={i}>
    <Ball p={[x, 1.45, -4.2]} r={0.16} color={i % 2 ? "#ffd36a" : "#5ab0ff"} />
    <Box p={[x, 1.28, -3.55]} s={[0.7, 0.1, 0.45]} color="#f5f7fa" line={0} />
  </group>))}
  <SpotCone p={[-5.5, 12.6, -7]} h={9} r={3.2} color="#d6ecff" o={0.10} rot={[0, 0, -0.35]} />
  <SpotCone p={[5.5, 12.6, -7]} h={9} r={3.2} color="#ffe9c9" o={0.10} rot={[0, 0, 0.35]} />
  <Plant p={[-8.2, 0, -2]} s={1.1} /><Plant p={[8.2, 0, -2]} s={1.1} />
</>);
const Delegates = ({ t }: { t: number }) => (<>
  {[0, 1].map((row) => Array.from({ length: 9 - row }, (_, i) => {
    const x = (i - (8 - row) / 2) * (2.15 + row * 0.35), z = 2.4 - row * 2.0, bob = Math.sin(t * 3.4 + i * 1.7 + row * 2.3) * 0.1;
    return (<group key={`${row}-${i}`} position={[x, bob, z]}>
      <Box p={[0, 0.5, 0]} s={[1.0, 1.0, 0.6]} color={["#101828", "#123a8c", "#3a2a5c", "#5c2a2a"][(i + row) % 4]} line={1} />
      <Ball p={[0, 1.32, 0]} r={0.4} s={[0.95, 1.05, 0.95]} color={["#8a5a3a", "#d9a06a", "#f2c894", "#c98a5a"][(i + row * 2) % 4]} />
    </group>);
  }))}
</>);
const TopBoard = ({ k, bg, frame, lines }: { k: number; bg: string; frame: string; lines: { t: string; s?: number; c?: string }[] }) => (
  <group position={[0, 11.5, -10.4]} scale={[Math.max(k, 0.01), Math.max(k, 0.01), 1]}><Board p={[0, 0, 0]} w={11.8} bg={bg} frame={frame} lines={lines} /></group>
);
/* giant UN globe hero on a stand */
const GlobeHero = ({ p, t, r = 2.6 }: { p: V3; t: number; r?: number }) => (<group position={[p[0], p[1] + Math.sin(t * 1.6) * 0.08, p[2]]}>
  <Globe p={[0, 0, 0]} r={r} rotY={t * 0.35} />
  <Cyl p={[0, -r - 0.5, 0]} rt={0.28} rb={0.9} h={1.1} color="#ffd36a" line={2} />
  <Box p={[0, -r - 1.15, 0]} s={[3.4, 0.35, 1.6]} color="#0d1b3e" line={2} />
</group>);
/* giant calendar page hero */
const Calendar = ({ p, top, big, sub, col = "#123a8c" }: { p: V3; top: string; big: string; sub: string; col?: string }) => (<group position={p}>
  <Box p={[0, 0, 0]} s={[6.6, 8.0, 0.35]} color="#f7f9fc" line={2} />
  <Box p={[0, 3.1, 0.22]} s={[6.6, 1.8, 0.1]} color={col} line={0} />
  <Sign p={[0, 3.1, 0.34]} s={[6.2, 1.5]} text={top} bg={col} fg="#ffffff" size={96} frame={col} />
  <Sign p={[0, 0.4, 0.3]} s={[6.2, 2.6]} text={big} bg="#f7f9fc" fg="#0d1b3e" size={210} frame="#f7f9fc" />
  <Sign p={[0, -2.7, 0.3]} s={[6.2, 1.3]} text={sub} bg="#f7f9fc" fg="#e5233a" size={84} frame="#f7f9fc" />
  {[-2.2, 0, 2.2].map((x, i) => <Cyl key={i} p={[x, 4.15, 0]} rt={0.22} rb={0.22} h={0.5} color="#ffd36a" line={1} />)}
</group>);
/* giant ballot box hero */
const BallotBox = ({ x, t, label, col }: { x: number; t: number; label: string; col: string }) => (<group position={[x, Math.abs(Math.sin(t * 2.4 + x)) * 0.12, -6.2]}>
  <Box p={[0, 1.5, 0]} s={[2.2, 3.0, 1.8]} color={col} line={2} />
  <Box p={[0, 3.05, 0]} s={[2.4, 0.25, 2.0]} color="#0d1b3e" line={1} />
  <Box p={[0, 3.35, 0]} s={[1.2, 0.5, 0.08]} color="#ffffff" line={1} />
  <Sign p={[0, 1.5, 0.96]} s={[2.0, 1.1]} text={label} bg={col} fg="#ffffff" size={110} frame={col} />
</group>);

const S1 = ({ t, f }: Ctx) => { const bK = seg(t, 0, 0.35, Easing.out(Easing.back(1.7))); const sK = seg(t, 3.6, 4.15, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(0, 6.2)} impacts={[[0.15, 0.11], [3.8, 0.09]]} /><Lights warm="#d6ecff" />
  <Hall wall="#0d2a5c" glow="#5ab0ff" t={t} />
  <GlobeHero p={[0, 5.6, -7.6]} t={t} r={2.5} />
  <Person p={[0, 0, -1.9]} h={5.0} look={pollard} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [0.95, 0.75] }} />
  <Person p={[-5.1, 0, -2.2]} h={4.3} look={delegateA} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [0.95, 0.6], lookX: 0.4 }} />
  <Person p={[5.1, 0, -2.2]} h={4.3} look={delegateB} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [-0.95, 0.6], lookX: -0.4 }} />
  <Delegates t={t} />
  {t < 3.6 ? <TopBoard k={bK} bg="#0d1b3e" frame="#5ab0ff" lines={[{ t: "FIRST WOMAN", s: 128, c: "#ffd36a" }, { t: "65 YEARS · LEADS THE UN", s: 72, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#2e0d18" frame="#e5233a" lines={[{ t: "ONLY 59 DAYS", s: 120, c: "#ff8a9a" }, { t: "THEN THE CLOCK RUNS OUT", s: 62, c: "#ffffff" }]} /> : null}
</>); };
const S2 = ({ t, f }: Ctx) => { const bK = seg(t, 6.4, 6.95, Easing.out(Easing.back(1.7))); const sK = seg(t, 9.9, 10.45, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(6.2, 12.6)} impacts={[[6.6, 0.08], [10.1, 0.09]]} /><Lights warm="#ffe9c9" />
  <Hall wall="#14264a" glow="#ffd36a" t={t} />
  <group position={[0, 0, -6.4]}>
    <Box p={[0, 2.2, 0]} s={[3.6, 4.4, 1.6]} color="#2a2a3e" line={2} />
    <Box p={[0, 4.9, 0]} s={[4.0, 0.7, 1.8]} color="#ffd36a" line={2} />
    <Sign p={[0, 2.4, 0.86]} s={[3.3, 1.6]} text="GUTERRES" bg="#2a2a3e" fg="#ffd36a" size={92} frame="#2a2a3e" />
    <Sign p={[0, 1.15, 0.86]} s={[3.3, 1.0]} text="10 YEARS" bg="#2a2a3e" fg="#ffffff" size={92} frame="#2a2a3e" />
  </group>
  <Person p={[-4.9, 0, -2.2]} h={4.5} look={guterres} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.3, lookX: 0.4 }} />
  <Person p={[4.9, 0, -2.2]} h={4.4} look={delegateA} f={f} pose={{ mood: "angry", arms: "point", armK: 0.95, armR: [-0.95, 0.6], lookX: -0.4 }} />
  <Delegates t={t} />
  {t < 9.9 ? <TopBoard k={bK} bg="#0d1b3e" frame="#ffd36a" lines={[{ t: "TOTAL DEADLOCK", s: 108, c: "#ffd36a" }, { t: "WHO REPLACES GUTERRES?", s: 64, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#2e0d18" frame="#e5233a" lines={[{ t: "TERM ENDS DEC 31", s: 104, c: "#ff8a9a" }, { t: "NO SUCCESSOR AGREED", s: 66, c: "#ffffff" }]} /> : null}
</>); };
const S3 = ({ t, f }: Ctx) => { const bK = seg(t, 12.8, 13.35, Easing.out(Easing.back(1.7))); const sK = seg(t, 17.4, 17.95, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camC(12.6, 20.2)} impacts={[[13.0, 0.09], [17.6, 0.1]]} /><Lights warm="#c9fff6" />
  <Hall wall="#0e2a30" glow="#25f4ee" t={t} />
  {Array.from({ length: 11 }, (_, i) => {
    const x = -6.0 + (i % 6) * 2.4, row = Math.floor(i / 6);
    return (<group key={i} position={[x, row * 3.1 + 0.4, -7.6 + row * 0.6]}>
      <Box p={[0, 1.1, 0]} s={[1.9, 2.2, 1.4]} color={i % 2 ? "#123a8c" : "#0d5c46"} line={2} />
      <Box p={[0, 2.28, 0]} s={[2.05, 0.2, 1.55]} color="#ffd36a" line={1} />
      <Sign p={[0, 1.1, 0.76]} s={[1.7, 1.0]} text={`${i + 1}`} bg={i % 2 ? "#123a8c" : "#0d5c46"} fg="#ffffff" size={130} frame={i % 2 ? "#123a8c" : "#0d5c46"} />
    </group>);
  })}
  <Person p={[-5.0, 0, -1.9]} h={4.4} look={delegateA} f={f} pose={{ mood: "angry", arms: "point", armK: 0.95, armR: [0.95, 0.6], lookX: 0.4 }} />
  <Person p={[5.0, 0, -1.9]} h={4.4} look={delegateB} f={f} pose={{ mood: "angry", arms: "point", armK: 0.95, armR: [-0.95, 0.6], lookX: -0.4 }} />
  <Delegates t={t} />
  {t < 17.4 ? <TopBoard k={bK} bg="#0b2a30" frame="#25f4ee" lines={[{ t: "11 STRAW POLLS", s: 116, c: "#8ae8ff" }, { t: "EVERY SINGLE ONE FAILED", s: 62, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#2e0d18" frame="#e5233a" lines={[{ t: "VETO BLOCKS ALL", s: 108, c: "#ff8a9a" }, { t: "5 PERMANENT MEMBERS MUST AGREE", s: 54, c: "#ffffff" }]} /> : null}
</>); };
const S4 = ({ t, f }: Ctx) => { const bK = seg(t, 20.4, 20.95, Easing.out(Easing.back(1.7))); const sK = seg(t, 24.5, 25.05, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(20.2, 25.8)} impacts={[[20.6, 0.09], [24.7, 0.1]]} /><Lights warm="#ffe9f2" />
  <Hall wall="#2e1428" glow="#ff8ac9" t={t} />
  <Calendar p={[-3.4, 4.6, -6.4]} top="LAST TIME" big="1961" sub="INTERIM LEADER" col="#5c2a4a" />
  <Calendar p={[3.4, 4.6, -6.4]} top="NOW AGAIN" big="2027" sub="65 YEARS LATER" col="#123a8c" />
  <Person p={[0, 0, -1.9]} h={4.6} look={pollard} f={f} pose={{ mood: "grin", arms: "down" }} />
  <Delegates t={t} />
  {t < 24.5 ? <TopBoard k={bK} bg="#2e0d24" frame="#ff8ac9" lines={[{ t: "NOT DONE SINCE 1961", s: 100, c: "#ff8ac9" }, { t: "THE COUNCIL'S LAST RESORT", s: 62, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0d1b3e" frame="#ffd36a" lines={[{ t: "A CARETAKER", s: 120, c: "#ffd36a" }, { t: "TEMPORARY BOSS OF THE UN", s: 62, c: "#ffffff" }]} /> : null}
</>); };
const S5 = ({ t, f }: Ctx) => { const bK = seg(t, 26.0, 26.55, Easing.out(Easing.back(1.7))); const sK = seg(t, 32.3, 32.85, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(25.8, 36.2)} impacts={[[26.2, 0.08], [32.5, 0.09]]} /><Lights warm="#d6ecff" />
  <Hall wall="#0d2a5c" glow="#5ab0ff" t={t} />
  <Calendar p={[0, 4.9, -6.8]} top="JAN 1 - FEB 28" big="2027" sub="59 DAYS IN CHARGE" col="#123a8c" />
  <Person p={[-5.0, 0, -2.0]} h={4.6} look={pollard} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [0.95, 0.7], lookX: 0.4 }} />
  <Person p={[5.0, 0, -2.0]} h={4.3} look={delegateB} f={f} pose={{ mood: "grin", arms: "down", lookX: -0.4 }} />
  <Delegates t={t} />
  {t < 32.3 ? <TopBoard k={bK} bg="#0d1b3e" frame="#5ab0ff" lines={[{ t: "JAN 1 TO FEB 28", s: 108, c: "#8ae8ff" }, { t: "THE WORLD'S TOP DIPLOMAT", s: 62, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0b2a18" frame="#2fd46a" lines={[{ t: "AT THE UN SINCE 1989", s: 92, c: "#8affc1" }, { t: "SHE KNOWS IT INSIDE OUT", s: 62, c: "#ffffff" }]} /> : null}
</>); };
const S6 = ({ t, f }: Ctx) => { const bK = seg(t, 36.4, 36.95, Easing.out(Easing.back(1.7))); const sK = seg(t, 38.3, 38.85, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camC(36.2, 44.6)} impacts={[[36.6, 0.1], [38.5, 0.1]]} /><Lights warm="#ffd9d9" />
  <Hall wall="#2e1420" glow="#e5233a" t={t} />
  <group position={[0, 0, -6.6]}>
    <Box p={[0, 2.6, 0]} s={[4.2, 5.2, 1.6]} color="#2a2a3e" line={2} />
    <Box p={[0, 5.6, 0]} s={[4.6, 0.7, 1.8]} color="#ffd36a" line={2} />
    <Sign p={[0, 3.4, 0.86]} s={[3.9, 1.4]} text="PERMANENT" bg="#2a2a3e" fg="#ffd36a" size={88} frame="#2a2a3e" />
    <Sign p={[0, 2.0, 0.86]} s={[3.9, 1.2]} text="TOP JOB" bg="#2a2a3e" fg="#ffffff" size={96} frame="#2a2a3e" />
    {[-1.6, -0.55, 0.55, 1.6].map((x, i) => <Cyl key={i} p={[x, 2.6, 1.35]} rt={0.13} rb={0.13} h={5.6} color="#e5233a" line={1} />)}
    <Box p={[0, 5.35, 1.35]} s={[4.4, 0.3, 0.3]} color="#e5233a" line={1} />
    <Ball p={[0, 0.9, 1.5]} r={0.62} color="#e5233a" />
    <Sign p={[0, 0.9, 2.18]} s={[1.05, 0.8]} text="NO" bg="#e5233a" fg="#ffffff" size={110} frame="#e5233a" />
  </group>
  <Person p={[-5.0, 0, -1.9]} h={4.6} look={pollard} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.3, lookX: 0.4 }} />
  <Person p={[5.0, 0, -1.9]} h={4.4} look={delegateA} f={f} pose={{ mood: "angry", arms: "point", armK: 0.95, armR: [-0.95, 0.6], lookX: -0.4 }} />
  <Delegates t={t} />
  {t < 38.3 ? <TopBoard k={bK} bg="#2e0d18" frame="#e5233a" lines={[{ t: "BUT HERE'S THE TWIST", s: 92, c: "#ff8a9a" }, { t: "READ THE FINE PRINT", s: 66, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#2e0d18" frame="#ffd36a" lines={[{ t: "BARRED FROM THE JOB", s: 96, c: "#ffd36a" }, { t: "SHE CAN NEVER KEEP IT", s: 66, c: "#ffffff" }]} /> : null}
</>); };
const S7 = ({ t, f }: Ctx) => { const bK = seg(t, 44.8, 45.35, Easing.out(Easing.back(1.7))); const sK = seg(t, 50.3, 50.85, Easing.out(Easing.back(1.7))); const nK = seg(t, 52.8, 53.35, Easing.out(Easing.back(1.7))); const crack = seg(t, 46.2, 47.2); return (<>
  <Cam t={t} keys={camA(44.6, 54.6)} impacts={[[45.0, 0.08], [46.4, 0.12], [53.0, 0.1]]} /><Lights warm="#ffe9c9" />
  <Hall wall="#241a3e" glow="#ffd36a" t={t} />
  <GlobeHero p={[0, 5.4, -7.8]} t={t} r={2.4} />
  {/* glass ceiling pane cracking above */}
  <group position={[0, 9.3, -6.6]} rotation={[0.5, 0, 0]}>
    <Box p={[0, 0, 0]} s={[11, 0.14, 3.6]} color="#bfe8ff" line={1} />
    {crack > 0.05 ? <>
      <Box p={[-2.4 * crack, 0.12, 0]} s={[4.6 * crack, 0.1, 0.22]} color="#ffffff" line={0} />
      <Box p={[2.2 * crack, 0.12, 0.7]} s={[4.2 * crack, 0.1, 0.22]} color="#ffffff" line={0} />
      <Box p={[0, 0.12, -0.8]} s={[0.22, 0.1, 3.0 * crack]} color="#ffffff" line={0} />
    </> : null}
  </group>
  <Person p={[0, 0, -1.9]} h={5.0} look={pollard} f={f} pose={{ mood: "grin", arms: "point", armK: 0.95, armR: [0.95, 0.9] }} />
  <Person p={[-5.1, 0, -2.2]} h={4.3} look={guterres} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [0.95, 0.6], lookX: 0.4 }} />
  <Person p={[5.1, 0, -2.2]} h={4.3} look={delegateB} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, armR: [-0.95, 0.6], lookX: -0.4 }} />
  <Delegates t={t} />
  {t < 50.3 ? <TopBoard k={bK} bg="#12081f" frame="#ffd36a" lines={[{ t: "GLASS CEILING SHATTERED", s: 84, c: "#ffd36a" }, { t: "GUTERRES' OWN WORDS", s: 62, c: "#ffffff" }]} /> : null}
  {sK > 0.02 && t < 52.8 ? <TopBoard k={sK} bg="#12081f" frame="#5ab0ff" lines={[{ t: "MADAME SECRETARY", s: 104, c: "#8ae8ff" }, { t: "GENERAL · FIRST TIME EVER", s: 62, c: "#ffffff" }]} /> : null}
  {nK > 0.02 ? <TopBoard k={nK} bg="#0d1b3e" frame="#ffd36a" lines={[{ t: "CATHERINE POLLARD", s: 104, c: "#ffd36a" }, { t: "OF GUYANA · MAKES HISTORY", s: 62, c: "#ffffff" }]} /> : null}
</>); };
const S8 = ({ t, f }: Ctx) => { const bK = seg(t, 54.8, 55.35, Easing.out(Easing.back(1.7))); const brandK = seg(t, 59.6, 60.15, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(54.6, 61.07)} impacts={[[55.0, 0.1]]} /><Lights warm="#d6ecff" />
  <Hall wall="#0d2a5c" glow="#5ab0ff" t={t} />
  <group position={[-3.4, 0, -6.2]}>
    <Box p={[0, 3.0, 0]} s={[3.6, 6.0, 0.5]} color="#0d5c46" line={2} />
    <Ball p={[1.25, 3.0, 0.4]} r={0.22} color="#ffd36a" />
    <Sign p={[0, 5.0, 0.32]} s={[3.2, 1.1]} text="A" bg="#0d5c46" fg="#ffd36a" size={130} frame="#0d5c46" />
    <Sign p={[0, 3.7, 0.32]} s={[3.2, 1.2]} text="KEEP THE JOB" bg="#0d5c46" fg="#ffffff" size={72} frame="#0d5c46" />
  </group>
  <group position={[3.4, 0, -6.2]}>
    <Box p={[0, 3.0, 0]} s={[3.6, 6.0, 0.5]} color="#5c2a2a" line={2} />
    <Ball p={[-1.25, 3.0, 0.4]} r={0.22} color="#ffd36a" />
    <Sign p={[0, 5.0, 0.32]} s={[3.2, 1.1]} text="B" bg="#5c2a2a" fg="#ffd36a" size={130} frame="#5c2a2a" />
    <Sign p={[0, 3.7, 0.32]} s={[3.2, 1.2]} text="59 DAYS ONLY" bg="#5c2a2a" fg="#ffffff" size={72} frame="#5c2a2a" />
  </group>
  <Person p={[0, 0, -1.9]} h={4.8} look={pollard} f={f} pose={{ mood: "grin", arms: "down" }} />
  <Delegates t={t} />
  {t < 59.6 ? <TopBoard k={bK} bg="#0d1b3e" frame="#ffd36a" lines={[{ t: "SHOULD SHE KEEP IT?", s: 100, c: "#ffd36a" }, { t: "A KEEP · B 59 DAYS ONLY", s: 64, c: "#ffffff" }]} /> : null}
  {brandK > 0.02 ? <group position={[0, 9.6, -9.6]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#0d1b3e" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
</>); };
const CUTS = [0, 6.2, 12.6, 20.2, 25.8, 36.2, 44.6, 54.6, 61.07];
export const TdnV124: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#081630">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0d1b3e" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#08222a" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#200d1c" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#081630" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#200d16" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#12081f" trans="whip">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#081630" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(90,176,255,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
