// TDN v120 — $10 BILLION DIRE WOLF? Colossal alleged misrepresentation (NYT 18 Dec + Gizmodo 23 Dec 2026).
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

const execLook: Look = { skin: "#f2c894", body: "#101828", outfit: "suit", tie: "#ffd36a", hair: "short", hairColor: "#3a2a1a", shoe: "#f5f7fa" };
const sciLook: Look = { skin: "#d9a06a", body: "#f5f7fa", outfit: "shirt", hair: "short", hairColor: "#111111", shoe: "#0c0c12" };
const repLook: Look = { skin: "#c98a5a", body: "#e5233a", outfit: "shirt", hair: "short", hairColor: "#222222", shoe: "#0c0c12" };
const camA = (a: number, b: number): Key[] => [{ t: a, pos: [-1.2, 5.2, 16.5], look: [0, 4.2, -6], fov: 60 }, { t: b, pos: [0.9, 4.4, 13.8], look: [0, 4.0, -6], fov: 56 }];
const camB = (a: number, b: number): Key[] => [{ t: a, pos: [1.4, 6.4, 17], look: [0, 3.8, -6], fov: 62 }, { t: b, pos: [-0.8, 4.6, 14], look: [0, 4.0, -6], fov: 57 }];
const camC = (a: number, b: number): Key[] => [{ t: a, pos: [0, 3.4, 15], look: [0, 4.6, -6], fov: 58 }, { t: b, pos: [0, 5.8, 16.8], look: [0, 4.2, -6], fov: 61 }];
const Lab = ({ wall, glow, t }: { wall: string; glow: string; t: number }) => (<>
  <Floor kind="carpet" a="#2c3548" b="#222a3c" unit={2.6} w={60} d={52} />
  <Box p={[0, 6.2, -11]} s={[28, 12.4, 0.4]} color={wall} line={0} />
  <Glow p={[0, 9, -10]} r={4.6} color={glow} o={0.3} />
  <Box p={[0, 0.06, -3]} s={[13, 0.12, 10]} color="#3d4a63" line={1} />
  {[-8.6, 8.6].map((x, i) => (<group key={i}><Box p={[x, 5.2, -9.6]} s={[0.5, 10.4, 0.5]} color="#141c2e" line={1} />
    {Array.from({ length: 4 }, (_, j) => <Ball key={j} p={[x, 8.2 + j * 0.55, -9.2]} r={0.2} color={(j + Math.floor(t * 3)) % 2 ? "#ffd36a" : "#fff3c9"} />)}</group>))}
  {Array.from({ length: 12 }, (_, i) => <Ball key={i} p={[-7.7 + i * 1.4, 10.9 + Math.sin(t * 2 + i) * 0.06, -10.2]} r={0.11} color="#dfe9ff" />)}
  <SpotCone p={[-5.5, 12.6, -7]} h={9} r={3.2} color="#fff2c0" o={0.10} rot={[0, 0, -0.35]} />
  <SpotCone p={[5.5, 12.6, -7]} h={9} r={3.2} color="#ffe9c9" o={0.10} rot={[0, 0, 0.35]} />
  {[-6.8, 6.8].map((x, i) => (<group key={i} position={[x, 0, -5.5]}>
    <Box p={[0, 1.1, 0]} s={[2.2, 2.2, 1.2]} color="#1d5a8c" line={2} />
    <Cyl p={[-0.5, 3.0, 0]} rt={0.28} rb={0.42} h={1.5} color="#8ae8ff" line={1} />
    <Cyl p={[0.5, 2.8, 0]} rt={0.24} rb={0.36} h={1.1} color="#2fd46a" line={1} />
  </group>))}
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
  <group position={[-0.6, 11.9, -4.6]} scale={[Math.max(k, 0.01), Math.max(k, 0.01), 1]}><Board p={[0, 0, 0]} w={8.0} bg={bg} frame={frame} lines={lines} /></group>
);
/* Giant white dire-wolf hero: body, head, snout, ears, legs, tail, eyes */
const Wolf = ({ x = 0, y = 0, z = -5.5, sc = 1, t = 0, fur = "#f5f7fa", flip = 1 }: { x?: number; y?: number; z?: number; sc?: number; t?: number; fur?: string; flip?: number }) => (
  <group position={[x, y + Math.abs(Math.sin(t * 2.2)) * 0.12, z]} scale={[sc * flip, sc, sc]} rotation={[0, -0.38 + Math.sin(t * 0.6) * 0.08, 0]}>
    <Ball p={[0, 3.1, 0]} r={1.55} s={[1.65, 1.05, 0.95]} color={fur} />
    <Ball p={[2.3, 4.35, 0]} r={1.0} s={[1.0, 1.0, 0.92]} color={fur} />
    <Box p={[3.3, 3.95, 0]} s={[1.15, 0.66, 0.78]} color={fur} line={2} />
    <Ball p={[3.92, 4.08, 0]} r={0.26} color="#14181f" />
    {[-0.5, 0.5].map((zz, i) => <Ball key={i} p={[3.05, 4.72, zz]} r={0.19} color="#14181f" />)}
    {[-0.45, 0.45].map((zz, i) => <Cyl key={i} p={[1.85, 5.35, zz]} rt={0.02} rb={0.34} h={0.95} color={fur} line={1} rot={[zz > 0 ? 0.18 : -0.18, 0, -0.12]} />)}
    {[[-1.65, -0.62], [-1.65, 0.62], [1.45, -0.62], [1.45, 0.62]].map(([lx, lz], i) => (
      <group key={i}><Cyl p={[lx, 1.35, lz]} rt={0.34} rb={0.28} h={2.7} color={fur} line={1} />
      <Box p={[lx + 0.22, 0.16, lz]} s={[0.95, 0.32, 0.55]} color={fur} line={1} /></group>))}
    <Cyl p={[-2.85, 3.9, 0]} rt={0.16} rb={0.42} h={2.2} color={fur} line={1} rot={[0, 0, 0.95 + Math.sin(t * 3.2) * 0.14]} />
    <Cyl p={[1.72, 3.95, 0]} rt={0.95} rb={0.95} h={0.42} color="#e5233a" line={1} rot={[0, 0, 1.25]} />
  </group>);
const Helix = ({ x = 0, y = 4.6, z = -6, t = 0, n = 12, colA = "#8ae8ff", colB = "#ffd36a" }: { x?: number; y?: number; z?: number; t?: number; n?: number; colA?: string; colB?: string }) => (
  <group position={[x, y, z]} rotation={[0, t * 0.7, 0]}>
    {Array.from({ length: n }, (_, i) => { const a = i * 0.62, yy = (i - (n - 1) / 2) * 0.52; return (<group key={i}>
      <Ball p={[Math.cos(a) * 1.15, yy, Math.sin(a) * 1.15]} r={0.3} color={colA} />
      <Ball p={[-Math.cos(a) * 1.15, yy, -Math.sin(a) * 1.15]} r={0.3} color={colB} />
      <Box p={[0, yy, 0]} s={[2.3, 0.13, 0.13]} color="#f5f7fa" line={0} rot={[0, -a, 0]} />
    </group>); })}
  </group>);
const Doc = ({ x, y = 4.6, z = -5.6, title, lines, t = 0 }: { x: number; y?: number; z?: number; title: string; lines: string[]; t?: number }) => (
  <group position={[x, y + Math.sin(t * 1.8 + x) * 0.1, z]} rotation={[0, x > 0 ? -0.16 : 0.16, 0]}>
    <Box p={[0, 0, 0]} s={[3.6, 5.2, 0.22]} color="#f7efda" line={2} />
    <Sign p={[0, 1.95, 0.16]} s={[3.2, 0.85]} text={title} bg="#101828" fg="#ffd36a" size={62} frame="#101828" />
    {lines.map((l, i) => <Sign key={i} p={[0, 0.95 - i * 0.95, 0.16]} s={[3.2, 0.8]} text={l} bg="#f7efda" fg="#101828" size={58} frame="#f7efda" />)}
  </group>);
const S1 = ({ t, f }: Ctx) => { const bK = seg(t, 0, 0.35, Easing.out(Easing.back(1.7))); const sK = seg(t, 4.2, 4.75, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(0, 7.09)} impacts={[[0.15, 0.11], [4.4, 0.1]]} /><Lights warm="#ffe9c9" />
  <Lab wall="#0d1b3e" glow="#ffd36a" t={t} />
  <Wolf t={t} sc={1.18} />
  <Helix x={-5.6} y={5.2} t={t} n={10} />
  <Person p={[5.2, 0, -2.2]} h={4.5} look={execLook} f={f} pose={{ mood: "happy", arms: "point", armK: 0.95, armR: [-0.95, 0.7], lookX: -0.4 }} />
  <Crowd t={t} />
  {t < 4.2 ? <TopBoard k={bK} bg="#101828" frame="#e5233a" lines={[{ t: "$10 BILLION WOLF?", s: 116, c: "#ffd36a" }, { t: "COLOSSAL DIRE WOLF CLAIM", s: 54, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#2e0d18" frame="#ffd36a" lines={[{ t: "BACK FROM EXTINCTION?", s: 92, c: "#ffd36a" }, { t: "THAT WAS THE CLAIM", s: 58, c: "#ffffff" }]} /> : null}
</>); };
const S2 = ({ t, f }: Ctx) => { const bK = seg(t, 7.3, 7.85, Easing.out(Easing.back(1.7))); const sK = seg(t, 12.7, 13.25, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(7.09, 20.68)} impacts={[[7.5, 0.1], [13.0, 0.1], [18.4, 0.09]]} /><Lights warm="#ffd9a8" />
  <Lab wall="#123524" glow="#2fd46a" t={t} />
  <Wolf x={-3.4} z={-5.8} sc={0.82} t={t} />
  <Wolf x={0.4} z={-6.4} sc={0.95} t={t + 1} />
  <Wolf x={4.0} z={-5.8} sc={0.72} t={t + 2} flip={-1} />
  <Helix x={6.1} y={7.6} z={-7} t={t} n={9} />
  <Person p={[-5.4, 0, -2.0]} h={4.4} look={sciLook} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [0.9, 0.6], lookX: 0.4 }} />
  <Crowd t={t} />
  {t < 12.7 ? <TopBoard k={bK} bg="#0b2a18" frame="#2fd46a" lines={[{ t: "THREE WHITE WOLVES", s: 100, c: "#8affc1" }, { t: "ROMULUS - REMUS - KHALEESI", s: 52, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0b2a18" frame="#ffd36a" lines={[{ t: "20 GENE EDITS CLAIMED", s: 92, c: "#ffd36a" }, { t: "15 FROM ANCIENT DIRE WOLF DNA", s: 50, c: "#ffffff" }]} /> : null}
</>); };
const S3 = ({ t, f }: Ctx) => { const bK = seg(t, 20.9, 21.45, Easing.out(Easing.back(1.7))); const sK = seg(t, 29.6, 30.15, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camC(20.68, 37.15)} impacts={[[21.1, 0.11], [29.9, 0.12], [35.2, 0.1]]} /><Lights warm="#c9d9ff" />
  <Lab wall="#2e0d18" glow="#e5233a" t={t} />
  <Wolf x={-2.6} sc={0.95} t={t} />
  <Doc x={4.3} title="PATENT FILE" lines={["5 EDITS?", "DOG GENETICS?", "ALLEGED"]} t={t} />
  <Helix x={-6.0} y={7.8} z={-7} t={t} n={8} colA="#ff8a9a" colB="#f5f7fa" />
  <Person p={[5.4, 0, -2.0]} h={4.4} look={repLook} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [-0.9, 0.6], lookX: -0.4 }} />
  <Crowd t={t} />
  {t < 29.6 ? <TopBoard k={bK} bg="#2e0d18" frame="#e5233a" lines={[{ t: "NYT ALLEGES: DIFFERENT STORY", s: 76, c: "#ff8a9a" }, { t: "PATENTS + DOCUMENTS + SOURCES", s: 50, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#2e0d18" frame="#ffd36a" lines={[{ t: "ONLY 5 EDITS, REPORTEDLY", s: 92, c: "#ffd36a" }, { t: "NONE ANCIENT, TIMES SAYS", s: 56, c: "#ffffff" }]} /> : null}
</>); };
const S4 = ({ t, f }: Ctx) => { const bK = seg(t, 37.35, 37.9, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(37.15, 45.08)} impacts={[[37.6, 0.1], [42.0, 0.09]]} /><Lights warm="#ffe9c9" />
  <Lab wall="#241a3e" glow="#8ae8ff" t={t} />
  <Wolf x={-1.2} sc={1.02} t={t} fur="#e8ecf4" />
  <Doc x={4.6} title="LAUNCH DAY" lines={["NOT DISCLOSED?", "TIMES REPORTS", "ALLEGED"]} t={t} />
  <Person p={[-5.4, 0, -2.0]} h={4.4} look={sciLook} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.35, lookX: 0.4 }} />
  <Crowd t={t} />
  <TopBoard k={bK} bg="#101828" frame="#8ae8ff" lines={[{ t: "THIRD WOLF: WHAT WAS HIDDEN?", s: 76, c: "#8ae8ff" }, { t: "REPORTEDLY NOT DISCLOSED", s: 56, c: "#ffffff" }]} />
</>); };
const S5 = ({ t, f }: Ctx) => { const bK = seg(t, 45.3, 45.85, Easing.out(Easing.back(1.7))); const sK = seg(t, 50.0, 50.55, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(45.08, 51.99)} impacts={[[45.6, 0.1], [50.3, 0.12]]} /><Lights warm="#ffd9d9" />
  <Lab wall="#101828" glow="#ffd36a" t={t} />
  <Wolf x={2.8} sc={0.88} t={t} flip={-1} />
  <Doc x={-4.2} title="GIZMODO" lines={["FORMER", "RESEARCHER", "DEC 23"]} t={t} />
  <Person p={[-5.2, 0, -2.2]} h={4.5} look={repLook} f={f} pose={{ mood: "happy", arms: "point", armK: 0.95, armR: [0.95, 0.7], lookX: 0.4 }} />
  <Crowd t={t} />
  {t < 50.0 ? <TopBoard k={bK} bg="#101828" frame="#ffd36a" lines={[{ t: "EX-RESEARCHER SPEAKS", s: 100, c: "#ffd36a" }, { t: "CORROBORATES THE TIMES", s: 56, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#2e0d18" frame="#e5233a" lines={[{ t: "\"100% CORRECT\"", s: 118, c: "#ff8a9a" }, { t: "FORMER RESEARCHER TO GIZMODO", s: 50, c: "#ffffff" }]} /> : null}
</>); };
const S6 = ({ t, f }: Ctx) => { const bK = seg(t, 52.2, 52.75, Easing.out(Easing.back(1.7))); const sK = seg(t, 56.7, 57.25, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camC(51.99, 60.99)} impacts={[[52.5, 0.11], [57.0, 0.1]]} /><Lights warm="#c9fff6" />
  <Lab wall="#0d2b3e" glow="#2fd46a" t={t} />
  <Wolf x={-2.4} sc={0.95} t={t} />
  <Doc x={4.3} title="COLOSSAL" lines={["DENIES IT", "9 TO 28 EDITS", "PATENTS PARTIAL"]} t={t} />
  <Person p={[5.3, 0, -2.2]} h={4.5} look={execLook} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [-0.9, 0.6], lookX: -0.4 }} />
  <Crowd t={t} />
  {t < 56.7 ? <TopBoard k={bK} bg="#0b2a18" frame="#2fd46a" lines={[{ t: "COLOSSAL DENIES MISLEADING", s: 84, c: "#8affc1" }, { t: "\"FIVE-EDIT CLAIM IS WRONG\"", s: 56, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0b2a18" frame="#ffd36a" lines={[{ t: "9 TO 28 EDITS, IT SAYS", s: 100, c: "#ffd36a" }, { t: "PATENTS DO NOT LIST EVERY EDIT", s: 50, c: "#ffffff" }]} /> : null}
</>); };
const S7 = ({ t, f }: Ctx) => { const bK = seg(t, 61.2, 61.75, Easing.out(Easing.back(1.7))); const brandK = seg(t, 65.6, 66.15, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(60.99, 68.37)} impacts={[[61.5, 0.11], [64.2, 0.1], [66.0, 0.09]]} /><Lights warm="#ffe9c9" />
  <Lab wall="#0d1b3e" glow="#ffd36a" t={t} />
  <Wolf t={t} sc={1.12} />
  <Helix x={-5.8} y={5.4} t={t} n={10} />
  <Person p={[-5.2, 0, -2.2]} h={4.5} look={sciLook} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [0.95, 0.6], lookX: 0.4 }} />
  <Person p={[5.2, 0, -2.2]} h={4.5} look={repLook} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [-0.95, 0.6], lookX: -0.4 }} />
  <Crowd t={t} />
  {t < 65.6 ? <TopBoard k={bK} bg="#101828" frame="#e5233a" lines={[{ t: "DE-EXTINCTION OR COSTUME?", s: 84, c: "#ffd36a" }, { t: "A BREAKTHROUGH  B OVERSOLD?", s: 54, c: "#ffffff" }]} /> : null}
  {brandK > 0.02 ? <group position={[-1.2, 11.9, -4.6]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[7.4, 0.85]} text="THE DAILY TOON NEWS" bg="#0d1b3e" fg="#ffd36a" size={68} frame="#7a4a8c" /></group> : null}
</>); };
const CUTS = [0, 7.09, 20.68, 37.15, 45.08, 51.99, 60.99, 68.37];
export const TdnV120: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a142e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#071a10" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1c060d" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#180f30" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a0f1c" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#061a24" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0a142e" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,211,106,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
