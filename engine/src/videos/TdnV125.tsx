// TDN v125 — NO STEERING WHEEL: TESLA CYBERCAB $29,990 FIRST PRIVATE CUSTOMER.
// Reuters + TechCrunch 23 Dec 2026: first Cybercab to external/private customer Matt Holm, Austin;
// gold two-seater, no steering wheel/pedals, drove itself to his home; select buyers $29,990 + $299/mo;
// restricted to approved robotaxi areas (Austin, Dallas, Miami); NHTSA Sept probe into certification
// without wheel/brake pedal/mirrors, est. 1,000 vehicles, not a finding of violation. 720x1280 30fps, 1828f.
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
const TopBoard = ({ k, bg, frame, lines }: { k: number; bg: string; frame: string; lines: { t: string; s?: number; c?: string }[] }) => (
  <group position={[0, 11.5, -10.4]} scale={[Math.max(k, 0.01), Math.max(k, 0.01), 1]}><Board p={[0, 0, 0]} w={11.8} bg={bg} frame={frame} lines={lines} /></group>
);
const holm: Look = { skin: "#e8b98d", body: "#2456c8", outfit: "shirt", hair: "short", hairColor: "#3a2a1a", shoe: "#f5f7fa" };
const reg: Look = { skin: "#d9a06a", body: "#101828", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#222222", shoe: "#0c0c12" };
const fan: Look = { skin: "#c98a5a", body: "#2fd46a", outfit: "shirt", hair: "short", hairColor: "#111111", shoe: "#ffd36a" };
const camA = (a: number, b: number): Key[] => [{ t: a, pos: [-1.2, 5.2, 16.5], look: [0, 4.2, -6], fov: 60 }, { t: b, pos: [0.9, 4.4, 13.8], look: [0, 4.0, -6], fov: 56 }];
const camB = (a: number, b: number): Key[] => [{ t: a, pos: [1.4, 6.4, 17], look: [0, 3.8, -6], fov: 62 }, { t: b, pos: [-0.8, 4.6, 14], look: [0, 4.0, -6], fov: 57 }];
const camC = (a: number, b: number): Key[] => [{ t: a, pos: [0, 3.4, 15], look: [0, 4.6, -6], fov: 58 }, { t: b, pos: [0, 5.8, 16.8], look: [0, 4.2, -6], fov: 61 }];
/* Austin residential street world: houses, road, lamps, trees, skyline depth */
const Street = ({ wall, glow, t }: { wall: string; glow: string; t: number }) => (<>
  <Floor kind="plain" a="#2c5e34" b="#254f2c" unit={2.6} w={60} d={52} />
  <Box p={[0, 6.2, -11.5]} s={[30, 12.4, 0.4]} color={wall} line={0} />
  <Glow p={[0, 9, -10]} r={4.8} color={glow} o={0.3} />
  <Box p={[0, 0.07, -3.4]} s={[26, 0.14, 6.4]} color="#2a2f3a" line={1} />
  {Array.from({ length: 7 }, (_, i) => <Box key={i} p={[-9 + i * 3, 0.16, -3.4]} s={[1.5, 0.05, 0.28]} color="#ffd36a" line={0} />)}
  <Box p={[0, 0.1, 0.1]} s={[26, 0.2, 0.7]} color="#b8bcc4" line={0} />
  {[[-8.4, "#f2e3c9", "#8a3a2e"], [8.4, "#d9e8f5", "#2e4a6b"]].map(([x, body, roof], i) => (
    <group key={i} position={[x as number, 0, -9.2]}>
      <Box p={[0, 2.2, 0]} s={[5.6, 4.4, 1.6]} color={body as string} line={2} />
      <Box p={[0, 5.1, 0]} s={[6.4, 1.5, 2.0]} color={roof as string} line={2} rot={[0, 0, i ? 0.1 : -0.1]} />
      <Box p={[-1.4, 2.9, 0.86]} s={[1.2, 1.3, 0.08]} color="#8ae8ff" line={1} />
      <Box p={[1.4, 2.9, 0.86]} s={[1.2, 1.3, 0.08]} color="#ffe9a8" line={1} />
      <Box p={[0, 1.15, 0.86]} s={[1.15, 2.3, 0.08]} color="#5a3a22" line={1} />
    </group>))}
  {[-6.2, 6.2].map((x, i) => (<group key={i} position={[x, 0, -6.4]}>
    <Box p={[0, 3.1, 0]} s={[0.22, 6.2, 0.22]} color="#2a3448" line={1} />
    <Ball p={[0, 6.4, 0]} r={0.42} color={(i + Math.floor(t * 2)) % 2 ? "#ffd36a" : "#fff3c9"} />
  </group>))}
  <Plant p={[-6.8, 0, -1.2]} s={1.15} /><Plant p={[6.8, 0, -1.2]} s={1.0} />
  <Box p={[0, 0.09, 2.6]} s={[26, 0.18, 2.2]} color="#9aa0a8" line={1} />
  <Box p={[3.4, 0.08, 4.6]} s={[6.4, 0.16, 3.4]} color="#6b7078" line={1} />
  {Array.from({ length: 11 }, (_, i) => <Box key={i} p={[-10 + i * 2, 0.75, 3.9]} s={[0.28, 1.5, 0.18]} color="#f2e3c9" line={1} />)}
  <Box p={[0, 1.05, 3.9]} s={[21, 0.2, 0.14]} color="#e8d5b0" line={0} />
  {[-8.6, -5.4, -2.2, 1.0, 6.8, 9.4].map((x, i) => <Ball key={i} p={[x, 0.55, 3.1]} r={0.85} s={[1.25, 0.72, 0.8]} color={i % 2 ? "#2c8a4a" : "#35a85a"} />)}
  <group position={[-6.4, 0, 2.2]}><Box p={[0, 0.8, 0]} s={[0.18, 1.6, 0.18]} color="#5a3a22" line={1} /><Box p={[0, 1.85, 0]} s={[1.25, 0.7, 0.7]} color="#2456c8" line={2} /><Box p={[0.68, 2.15, 0]} s={[0.14, 0.55, 0.14]} color="#e5233a" line={0} /></group>
  <SpotCone p={[-5.5, 12.6, -7]} h={9} r={3.2} color="#fff2c0" o={0.09} rot={[0, 0, -0.35]} />
  <SpotCone p={[5.5, 12.6, -7]} h={9} r={3.2} color="#ffe9c9" o={0.09} rot={[0, 0, 0.35]} />
</>);
/* gold Cybercab hero: sleek two-seat coupe, glass canopy, light bar, NO mirrors/wheel/pedals */
const Cybercab = ({ x = 0, y = 0, z = -4.6, sc = 1, t = 0, drive = 0 }: { x?: number; y?: number; z?: number; sc?: number; t?: number; drive?: number }) => (
  <group position={[x + drive, y + Math.abs(Math.sin(t * 7)) * 0.035, z]} scale={[sc, sc, sc]} rotation={[0, Math.sin(t * 0.5) * 0.045, 0]}>
    <Box p={[0, 0.32, 0]} s={[8.6, 0.3, 3.1]} color="#14100a" line={0} />
    <Ball p={[0, 1.55, 0]} r={1.9} s={[2.35, 0.72, 0.88]} color="#d9a441" />
    <Box p={[0, 1.25, 1.52]} s={[8.0, 1.15, 0.14]} color="#c9973a" line={2} />
    <Ball p={[-0.35, 2.75, 0]} r={1.55} s={[1.75, 0.78, 0.82]} color="#16222e" />
    <Ball p={[-0.35, 2.95, 0.72]} r={1.3} s={[1.55, 0.62, 0.5]} color="#2e5a74" />
    <Box p={[3.95, 1.75, 0]} s={[0.55, 0.42, 2.7]} color="#fff3c9" line={1} />
    <Box p={[-4.05, 1.8, 0]} s={[0.45, 0.4, 2.6]} color="#e5233a" line={1} />
    <Box p={[0.9, 2.05, 1.62]} s={[0.1, 1.5, 0.06]} color="#8a6420" line={0} />
    <Box p={[-1.9, 2.05, 1.62]} s={[0.1, 1.5, 0.06]} color="#8a6420" line={0} />
    <Box p={[0, 1.0, 1.62]} s={[7.6, 0.16, 0.06]} color="#8a6420" line={0} />
    {[-2.2, -0.7, 0.8, 2.3].map((sx, i) => <Ball key={i} p={[sx, 2.45, 1.58]} r={0.13} color="#8ae8ff" />)}
    {[-2.85, 2.85].map((wx, i) => (<group key={i} position={[wx, 0.95, 1.35]}>
      <Cyl p={[0, 0, 0]} rt={0.95} rb={0.95} h={0.5} color="#14141c" line={2} rot={[Math.PI / 2, 0, 0]} />
      <Cyl p={[0, 0, 0.27]} rt={0.52} rb={0.52} h={0.08} color="#e8c97a" line={1} rot={[Math.PI / 2, 0, 0]} />
      <Box p={[0, 0, 0.33]} s={[0.85, 0.16, 0.05]} color="#8a6420" line={0} rot={[0, 0, t * 3 + i]} />
    </group>))}
    <Sign p={[0, 1.35, 1.72]} s={[3.4, 0.72]} text="CYBERCAB" bg="#c9973a" fg="#14100a" size={92} frame="#c9973a" />
  </group>);
const Cross = ({ p, s = 1 }: { p: V3; s?: number }) => (<group position={p} scale={[s, s, 1]}>
  <Box p={[0, 0, 0]} s={[2.2, 0.34, 0.1]} color="#e5233a" line={1} rot={[0, 0, 0.72]} />
  <Box p={[0, 0, 0]} s={[2.2, 0.34, 0.1]} color="#e5233a" line={1} rot={[0, 0, -0.72]} />
</group>);
const S1 = ({ t, f }: Ctx) => { const bK = seg(t, 0, 0.35, Easing.out(Easing.back(1.7))); const sK = seg(t, 2.6, 3.15, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(0, 5.84)} impacts={[[0.15, 0.11], [2.8, 0.09]]} /><Lights warm="#ffe9c9" />
  <Street wall="#173a5e" glow="#ffd36a" t={t} />
  <Cybercab sc={1.02} t={t} y={0.15} />
  <group position={[-3.9, 5.6, -5.4]}><Cyl p={[0, 0, 0]} rt={0.95} rb={0.95} h={0.18} color="#2a3448" line={2} rot={[Math.PI / 2, 0, 0]} /><Cross p={[0, 0, 0.25]} /></group>
  <group position={[3.9, 5.6, -5.4]}><Box p={[0, 0, 0]} s={[1.3, 0.35, 0.3]} color="#2a3448" line={2} rot={[0, 0, -0.4]} /><Cross p={[0, 0, 0.25]} /></group>
  <Person p={[5.3, 0, -1.6]} h={4.3} look={holm} f={f} pose={{ mood: "happy", arms: "point", armK: 0.95, armR: [-0.95, 0.6], lookX: -0.4 }} />
  {t < 2.6 ? <TopBoard k={bK} bg="#101828" frame="#e5233a" lines={[{ t: "NO STEERING WHEEL", s: 104, c: "#ff8a9a" }, { t: "NO PEDALS. NO DRIVER.", s: 66, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#101828" frame="#ffd36a" lines={[{ t: "TESLA SOLD THIS CAR", s: 96, c: "#ffd36a" }, { t: "FIRST PRIVATE CUSTOMER EVER", s: 58, c: "#ffffff" }]} /> : null}
</>); };
const S2 = ({ t, f }: Ctx) => { const bK = seg(t, 6.0, 6.55, Easing.out(Easing.back(1.7))); const sK = seg(t, 11.3, 11.85, Easing.out(Easing.back(1.7))); const drive = lerp(-2.6, 0.4, seg(t, 6.2, 10.8)); return (<>
  <Cam t={t} keys={camB(5.84, 17.2)} impacts={[[6.4, 0.08], [11.6, 0.1]]} /><Lights warm="#c9e8ff" />
  <Street wall="#1d4a6b" glow="#8ae8ff" t={t} />
  <Cybercab sc={0.95} t={t} y={0.15} drive={drive} />
  <Person p={[5.2, 0, -1.4]} h={4.5} look={holm} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [-0.9, 0.7], lookX: -0.5 }} />
  <Sign p={[-4.6, 6.9, -7.6]} s={[4.4, 1.15]} text="AUSTIN, TEXAS" bg="#0d2a3e" fg="#8ae8ff" size={84} frame="#8ae8ff" />
  <Sign p={[-4.6, 5.55, -7.6]} s={[4.4, 1.0]} text="DECEMBER 23" bg="#0d2a3e" fg="#ffffff" size={88} frame="#8ae8ff" />
  {t < 11.3 ? <TopBoard k={bK} bg="#0d2a3e" frame="#8ae8ff" lines={[{ t: "IT DROVE ITSELF HOME", s: 96, c: "#8ae8ff" }, { t: "TO MATT HOLM'S AUSTIN HOUSE", s: 56, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0d2a3e" frame="#ffd36a" lines={[{ t: "\"FIRST EXTERNAL CUSTOMER\"", s: 76, c: "#ffd36a" }, { t: "ELON MUSK, ON THE DELIVERY", s: 56, c: "#ffffff" }]} /> : null}
</>); };
const S3 = ({ t, f }: Ctx) => { const bK = seg(t, 17.35, 17.9, Easing.out(Easing.back(1.7))); const sK = seg(t, 20.9, 21.45, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camC(17.2, 24.3)} impacts={[[17.7, 0.09], [21.2, 0.09]]} /><Lights warm="#ffd9a8" />
  <Street wall="#2e2008" glow="#ffd36a" t={t} />
  <Cybercab sc={0.82} t={t} y={0.15} x={-1.6} />
  <Cybercab sc={0.62} t={t + 2} y={0.15} x={3.6} z={-7.2} />
  <Person p={[-4.9, 0, -1.6]} h={4.2} look={fan} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [0.9, 0.6], lookX: 0.4 }} />
  {t < 20.9 ? <TopBoard k={bK} bg="#2e1808" frame="#ffd36a" lines={[{ t: "TWO SEATS. ELECTRIC.", s: 96, c: "#ffd36a" }, { t: "UNVEILED IN 2024", s: 62, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#2e1808" frame="#ffd36a" lines={[{ t: "UNTIL NOW: TESLA'S FLEET ONLY", s: 72, c: "#ffd36a" }, { t: "ITS OWN RIDE-HAILING ROBOTAXIS", s: 54, c: "#ffffff" }]} /> : null}
</>); };
const S4 = ({ t, f }: Ctx) => { const bK = seg(t, 24.45, 25.0, Easing.out(Easing.back(1.7))); const sK = seg(t, 28.9, 29.45, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(24.3, 33.9)} impacts={[[24.8, 0.09], [29.2, 0.1]]} /><Lights warm="#c9fff6" />
  <Street wall="#0e2a30" glow="#25f4ee" t={t} />
  <group position={[0, 5.3, -7.4]}>
    <Box p={[0, 0, 0]} s={[11.6, 6.4, 0.35]} color="#0b2a30" line={2} />
    {[["AUSTIN", -3.7, "#2fd46a"], ["DALLAS", 0, "#ffd36a"], ["MIAMI", 3.7, "#8ae8ff"]].map(([name, x, col], i) => (
      <group key={i} position={[x as number, 0.4, 0.3]}>
        <Cyl p={[0, 0.9, 0]} rt={1.25} rb={1.25} h={0.14} color={col as string} line={2} rot={[Math.PI / 2, 0, 0]} />
        <Ball p={[0, 0.9, 0.16]} r={0.34} color="#101828" />
        <Sign p={[0, -1.55, 0.1]} s={[3.2, 0.95]} text={name as string} bg="#0b2a30" fg={col as string} size={92} frame={col as string} />
      </group>))}
  </group>
  <Cybercab sc={0.78} t={t} y={0.1} z={-3.2} />
  {t < 28.9 ? <TopBoard k={bK} bg="#0b2a30" frame="#25f4ee" lines={[{ t: "BUT THERE'S A CATCH", s: 100, c: "#8ae8ff" }, { t: "YOU CANNOT DRIVE AROUND IT", s: 58, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0b2a30" frame="#2fd46a" lines={[{ t: "ONLY IN APPROVED ZONES", s: 88, c: "#8affc1" }, { t: "TESLA ROBOTAXI AREAS ONLY", s: 58, c: "#ffffff" }]} /> : null}
</>); };
const S5 = ({ t, f }: Ctx) => { const bK = seg(t, 34.05, 34.6, Easing.out(Easing.back(1.7))); const sK = seg(t, 38.6, 39.15, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(33.9, 43.6)} impacts={[[34.4, 0.09], [38.9, 0.1]]} /><Lights warm="#ffd9d9" />
  <Street wall="#2e1420" glow="#e5233a" t={t} />
  <Cybercab sc={0.88} t={t} y={0.15} x={-1.2} />
  <Person p={[5.1, 0, -1.8]} h={4.7} look={reg} f={f} pose={{ mood: "angry", arms: "point", armK: 0.95, armR: [-0.95, 0.6], lookX: -0.4 }} />
  <Sign p={[4.1, 7.3, -7.6]} s={[4.2, 1.15]} text="NHTSA" bg="#2e0d18" fg="#ff8a9a" size={110} frame="#e5233a" />
  <Sign p={[4.1, 5.95, -7.6]} s={[4.2, 1.0]} text="SEPT PROBE" bg="#2e0d18" fg="#ffffff" size={72} frame="#e5233a" />
  {t < 38.6 ? <TopBoard k={bK} bg="#2e0d18" frame="#e5233a" lines={[{ t: "A FEDERAL QUESTION", s: 100, c: "#ff8a9a" }, { t: "HANGS OVER EVERY MILE", s: 62, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#2e0d18" frame="#e5233a" lines={[{ t: "HOW WAS IT CERTIFIED?", s: 92, c: "#ffffff" }, { t: "NO WHEEL · NO BRAKE PEDAL · NO MIRRORS", s: 50, c: "#ff8a9a" }]} /> : null}
</>); };
const S6 = ({ t, f }: Ctx) => { const bK = seg(t, 43.75, 44.3, Easing.out(Easing.back(1.7))); const sK = seg(t, 46.4, 46.95, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camC(43.6, 49.0)} impacts={[[44.1, 0.09], [46.7, 0.09]]} /><Lights warm="#c9d9ff" />
  <Street wall="#0d1b3e" glow="#8ae8ff" t={t} />
  {Array.from({ length: 6 }, (_, i) => <Cybercab key={i} sc={0.34} t={t + i} y={0.1 + Math.floor(i / 3) * 2.6} x={-4.4 + (i % 3) * 4.4} z={-7.6} />)}
  <Person p={[0, 0, -1.7]} h={4.6} look={reg} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.25 }} />
  {t < 46.4 ? <TopBoard k={bK} bg="#0d1b3e" frame="#8ae8ff" lines={[{ t: "~1,000 VEHICLES", s: 116, c: "#8ae8ff" }, { t: "COVERED BY THE PROBE", s: 62, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0d1b3e" frame="#2fd46a" lines={[{ t: "NOT A VIOLATION FINDING", s: 84, c: "#8affc1" }, { t: "REGULATORS STRESS: NO VERDICT YET", s: 54, c: "#ffffff" }]} /> : null}
</>); };
const S7 = ({ t, f }: Ctx) => { const bK = seg(t, 49.15, 49.7, Easing.out(Easing.back(1.7))); const sK = seg(t, 52.0, 52.55, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(49.0, 57.8)} impacts={[[49.5, 0.09], [52.3, 0.11]]} /><Lights warm="#ffe9c9" />
  <Street wall="#173a5e" glow="#ffd36a" t={t} />
  <Cybercab sc={1.0} t={t} y={0.15} />
  <Person p={[-5.2, 0, -1.6]} h={4.4} look={holm} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [0.9, 0.6], lookX: 0.4 }} />
  {t < 52.0 ? <TopBoard k={bK} bg="#101828" frame="#ffd36a" lines={[{ t: "THE FUTURE PARKED ITSELF", s: 84, c: "#ffd36a" }, { t: "IN A PRIVATE DRIVEWAY", s: 62, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#101828" frame="#ffd36a" lines={[{ t: "$29,990", s: 150, c: "#ffd36a" }, { t: "+ $299 EVERY MONTH FOR AUTONOMY", s: 56, c: "#ffffff" }]} /> : null}
</>); };
const S8 = ({ t, f }: Ctx) => { const bK = seg(t, 57.95, 58.5, Easing.out(Easing.back(1.7))); const brandK = seg(t, 59.45, 59.95, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(57.8, 60.94)} impacts={[[58.3, 0.1]]} /><Lights warm="#ffe9c9" />
  <Street wall="#101828" glow="#ffd36a" t={t} />
  <Cybercab sc={0.92} t={t} y={0.15} />
  <Person p={[-5.1, 0, -1.8]} h={4.4} look={fan} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [0.95, 0.6], lookX: 0.4 }} />
  <Person p={[5.1, 0, -1.8]} h={4.4} look={reg} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [-0.95, 0.6], lookX: -0.4 }} />
  {t < 59.45 ? <TopBoard k={bK} bg="#101828" frame="#ffd36a" lines={[{ t: "WOULD YOU BUY IT?", s: 104, c: "#ffd36a" }, { t: "A CAR YOU CAN NEVER DRIVE", s: 60, c: "#ffffff" }]} /> : null}
  {brandK > 0.02 ? <group position={[0, 9.6, -9.6]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#0d1b3e" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
</>); };
const CUTS = [0, 5.84, 17.2, 24.3, 33.9, 43.6, 49.0, 57.8, 60.94];
export const TdnV125: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0d2438">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#12314a" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#261a08" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a2026" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#200d16" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a142e" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0d2438" trans="whip">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0a0f1c" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,211,106,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
