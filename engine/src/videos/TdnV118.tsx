// TDN v118 — 96 YEARS: CLINT EASTWOOD DIES, THE MAN WITH NO NAME.
// Clint Eastwood died peacefully of natural causes Tue 22 Dec 2026 at his Carmel ranch, age 96
// (USA Today, Reuters, CNN, family spokesperson Susie Arons). Rawhide 1959, Leone Man With No Name
// trilogy, Dirty Harry 1971 five films, 4 Academy Awards directing/producing Unforgiven (1992) +
// Million Dollar Baby (2004), mayor of Carmel elected 1986 two years, directed Juror #2 at 94,
// never won an acting Oscar. Sober tribute. Verified 24 Dec 2026. 720x1280 30fps native, 1972f.
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant, Dust } from "../style/props";
import { Cam, Key, SpotCone, Curtain } from "../style/extra";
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
const cowboy: Look = { skin: "#e8b98d", body: "#6e4a26", outfit: "leather", hair: "grey", hairColor: "#c8c8c8", hat: "#3a2a18", shoe: "#2a1c10" };
const harry: Look = { skin: "#e8b98d", body: "#2a3448", outfit: "suit", tie: "#7a1020", hair: "grey", hairColor: "#b8b8b8", badge: "#ffd36a", shoe: "#0c0c12" };
const elder: Look = { skin: "#e8b98d", body: "#1c2436", outfit: "blazer", hair: "grey", hairColor: "#d8d8d8", shoe: "#0c0c12" };
const mourner: Look = { skin: "#d9a06a", body: "#101828", outfit: "suit", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const camA = (a: number, b: number): Key[] => [{ t: a, pos: [-1.0, 4.6, 14.5], look: [0, 3.9, -6], fov: 60 }, { t: b, pos: [0.8, 4.0, 12.2], look: [0, 3.8, -6], fov: 56 }];
const camB = (a: number, b: number): Key[] => [{ t: a, pos: [1.2, 5.6, 15], look: [0, 3.7, -6], fov: 62 }, { t: b, pos: [-0.7, 4.2, 12.4], look: [0, 3.8, -6], fov: 57 }];
const camC = (a: number, b: number): Key[] => [{ t: a, pos: [0, 3.2, 13.2], look: [0, 4.3, -6], fov: 58 }, { t: b, pos: [0, 5.0, 14.8], look: [0, 4.0, -6], fov: 61 }];
const TopBoard = ({ k, bg, frame, lines }: { k: number; bg: string; frame: string; lines: { t: string; s?: number; c?: string }[] }) => (
  <group position={[0, 11.5, -10.4]} scale={[Math.max(k, 0.01), Math.max(k, 0.01), 1]}><Board p={[0, 0, 0]} w={11.8} bg={bg} frame={frame} lines={lines} /></group>
);
/* western sunset ranch world: mesas, sun, cacti, fence, dust */
const West = ({ wall, glow, t }: { wall: string; glow: string; t: number }) => (<>
  <Floor kind="carpet" a="#a86a34" b="#8a5526" unit={2.6} w={60} d={52} />
  <Box p={[0, 6.2, -11]} s={[28, 12.4, 0.4]} color={wall} line={0} />
  <Glow p={[3.8, 8.6, -10]} r={3.4} color={glow} o={0.4} />
  <Ball p={[3.8, 8.6, -10.2]} r={1.5} color="#ffb84a" />
  {[[-9.5, 3.2, 5.5], [-5.5, 2.2, 3.6], [8.8, 2.8, 4.6], [12, 3.8, 6.4]].map(([x, h, w], i) => (
    <group key={i}><Box p={[x, h / 2, -9.8]} s={[w, h, 0.8]} color={i % 2 ? "#7a3f22" : "#8a4a28"} line={1} />
    <Box p={[x, h + 0.18, -9.8]} s={[w * 0.82, 0.36, 0.85]} color="#9a5a30" line={1} /></group>))}
  {[-7.6, 7.4].map((x, i) => (<group key={i} position={[x, 0, -6.4]}>
    <Cyl p={[0, 1.7, 0]} rt={0.34} rb={0.4} h={3.4} color="#2f7a4a" line={1} />
    <Cyl p={[-0.75, 2.2, 0]} rt={0.22} rb={0.22} h={1.5} color="#2f7a4a" line={1} />
    <Cyl p={[0.75, 2.6, 0]} rt={0.22} rb={0.22} h={1.9} color="#359a58" line={1} />
    <Ball p={[0, 3.55, 0]} r={0.2} color="#ff8ac9" /></group>))}
  {Array.from({ length: 9 }, (_, i) => <Box key={i} p={[-8 + i * 2, 0.75, -3.4]} s={[0.18, 1.5, 0.18]} color="#5e3c1e" line={1} />)}
  <Box p={[0, 1.25, -3.4]} s={[16.5, 0.16, 0.12]} color="#6e4a26" line={0} />
  <Box p={[0, 0.55, -3.4]} s={[16.5, 0.16, 0.12]} color="#6e4a26" line={0} />
  <Dust t={t} n={16} area={[14, 6, 8]} />
</>);
/* giant cowboy hat hero with band + star */
const HatHero = ({ p, t, sc = 1 }: { p: V3; t: number; sc?: number }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.4) * 0.08, p[2]]} scale={[sc, sc, sc]} rotation={[0.06, Math.sin(t * 0.55) * 0.14, -0.03]}>
    <Cyl p={[0, 0, 0]} rt={3.4} rb={3.7} h={0.34} color="#4a341e" line={2} />
    <Cyl p={[0, 1.25, 0]} rt={1.5} rb={1.95} h={2.3} color="#5e4226" line={2} />
    <Cyl p={[0, 0.32, 0]} rt={2.02} rb={2.06} h={0.5} color="#2a1c10" line={1} />
    <Ball p={[0, 0.32, 2.05]} r={0.42} s={[1, 1, 0.4]} color="#ffd36a" />
    <Box p={[0, 2.5, 0]} s={[2.3, 0.32, 1.35]} color="#6e4f2e" line={1} />
    {[-1.2, -0.6, 0, 0.6, 1.2].map((x, i) => <Ball key={i} p={[x, 0.32, 1.98 - Math.abs(x) * 0.18]} r={0.11} color="#f5e6c8" />)}
  </group>);
/* giant Oscar-style gold statue hero (generic) */
const Statue = ({ p, t, sc = 1 }: { p: V3; t: number; sc?: number }) => (
  <group position={[p[0], p[1], p[2]]} scale={[sc, sc, sc]} rotation={[0, Math.sin(t * 0.5) * 0.12, 0]}>
    <Cyl p={[0, 0.35, 0]} rt={1.5} rb={1.7} h={0.7} color="#101828" line={2} />
    <Cyl p={[0, 0.95, 0]} rt={1.05} rb={1.25} h={0.55} color="#2a3448" line={1} />
    <Cyl p={[0, 3.1, 0]} rt={0.78} rb={0.95} h={3.8} color="#e8a81e" line={2} /><Box p={[0, 4.75, 0]} s={[2.0, 0.55, 0.9]} color="#f2b83a" line={2} />
    <Ball p={[0, 5.55, 0]} r={0.68} color="#f2b83a" />
    <Box p={[0, 4.35, 0.55]} s={[0.5, 1.7, 0.22]} color="#d8940f" line={1} />
    <Box p={[0, 3.1, 0.72]} s={[0.16, 2.6, 0.1]} color="#fff3c9" line={0} />
    <Glow p={[0, 4.4, 0.8]} r={2.2} color="#ffd36a" o={0.28} />
  </group>);
/* giant retro TV hero */
const TvHero = ({ p, t, label }: { p: V3; t: number; label: string }) => (
  <group position={[p[0], p[1], p[2]]} rotation={[0, Math.sin(t * 0.5) * 0.07, 0]}>
    <Box p={[0, 0, 0]} s={[7.6, 5.6, 1.1]} color="#5e3c1e" line={2} />
    <Box p={[0, 0.25, 0.6]} s={[6.2, 4.3, 0.14]} color="#1c2a3e" line={1} />
    <Sign p={[0, 1.15, 0.72]} s={[5.8, 1.35]} text={label} bg="#1c2a3e" fg="#ffd36a" size={104} frame="#1c2a3e" />
    <Sign p={[0, -0.55, 0.72]} s={[5.8, 1.1]} text="ROWDY YATES" bg="#1c2a3e" fg="#ffffff" size={80} frame="#1c2a3e" />
    <Cyl p={[3.35, 1.3, 0.62]} rt={0.3} rb={0.3} h={0.22} color="#ffd36a" line={1} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[3.35, 0.3, 0.62]} rt={0.3} rb={0.3} h={0.22} color="#c8c8c8" line={1} rot={[Math.PI / 2, 0, 0]} />
    <Box p={[-1.6, 4.3, 0]} s={[0.1, 3.4, 0.1]} color="#c8c8c8" line={0} />
    <Box p={[1.6, 4.3, 0]} s={[0.1, 3.4, 0.1]} color="#c8c8c8" line={0} />
    <Ball p={[-1.6, 6.05, 0]} r={0.16} color="#ffd36a" /><Ball p={[1.6, 6.05, 0]} r={0.16} color="#ffd36a" />
    <Box p={[-2.6, -3.3, 0]} s={[0.35, 1.1, 0.8]} color="#3a2a18" line={1} />
    <Box p={[2.6, -3.3, 0]} s={[0.35, 1.1, 0.8]} color="#3a2a18" line={1} />
  </group>);
/* giant police badge hero */
const BadgeHero = ({ p, t }: { p: V3; t: number }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.5) * 0.07, p[2]]} rotation={[0, Math.sin(t * 0.55) * 0.13, 0]}>
    <Ball p={[0, 0, 0]} r={2.7} s={[1, 1.12, 0.34]} color="#e8a81e" />
    <Ball p={[0, 0, 0.55]} r={2.05} s={[1, 1.12, 0.3]} color="#f2b83a" />
    <Sign p={[0, 0.85, 1.38]} s={[3.7, 1.0]} text="INSPECTOR" bg="#f2b83a" fg="#5e3c00" size={78} frame="#f2b83a" />
    <Sign p={[0, -0.35, 1.42]} s={[3.9, 1.25]} text="CALLAHAN" bg="#f2b83a" fg="#101828" size={92} frame="#f2b83a" />
    <Sign p={[0, -1.55, 1.34]} s={[3.2, 0.85]} text="SFPD" bg="#f2b83a" fg="#5e3c00" size={84} frame="#f2b83a" />
    <Glow p={[0, 0, 1.2]} r={2.6} color="#ffd36a" o={0.25} />
  </group>);
/* film poster card */
const Poster = ({ x, title, sub, col, t, i }: { x: number; title: string; sub: string; col: string; t: number; i: number }) => (
  <group position={[x, 5.1 + Math.sin(t * 1.3 + i * 2) * 0.09, -6.2]} rotation={[0, (i - 1) * -0.14, (i - 1) * 0.02]}>
    <Box p={[0, 0, 0]} s={[3.6, 6.4, 0.3]} color="#f7efda" line={2} />
    <Box p={[0, 1.15, 0.18]} s={[3.15, 3.5, 0.08]} color={col} line={0} />
    <Ball p={[0.7, 2.2, 0.26]} r={0.62} color="#ffb84a" />
    <Box p={[-0.5, 0.1, 0.26]} s={[2.2, 1.1, 0.06]} color="#3a2a18" line={0} />
    <Sign p={[0, -1.55, 0.24]} s={[3.35, 1.15]} text={title} bg="#f7efda" fg="#101828" size={62} frame="#f7efda" />
    <Sign p={[0, -2.55, 0.24]} s={[3.35, 0.8]} text={sub} bg="#f7efda" fg="#7a4a00" size={64} frame="#f7efda" />
  </group>);

const S1 = ({ t, f }: Ctx) => { const bK = seg(t, 0, 0.35, Easing.out(Easing.back(1.7))); const sK = seg(t, 6.4, 6.95, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(0, 10.02)} impacts={[[0.15, 0.08]]} /><Lights warm="#ffb84a" />
  <West wall="#3a2030" glow="#ff9a3a" t={t} />
  <HatHero p={[0, 4.3, -5.6]} t={t} sc={1.25} />
  <Person p={[-3.7, 0, -2.0]} h={5.3} look={cowboy} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.3 }} />
  <Person p={[3.7, 0, -2.0]} h={4.9} look={mourner} f={f} pose={{ mood: "worry", arms: "chest", lookX: -0.3 }} />
  {t < 6.4 ? <TopBoard k={bK} bg="#1c1020" frame="#ffd36a" lines={[{ t: "96 YEARS", s: 132, c: "#ffd36a" }, { t: "CLINT EASTWOOD DIES", s: 80, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#1c1020" frame="#ff9a3a" lines={[{ t: "NATURAL CAUSES · TUESDAY", s: 74, c: "#ffb84a" }, { t: "AT HIS CARMEL RANCH", s: 68, c: "#ffffff" }]} /> : null}
</>); };
const S2 = ({ t, f }: Ctx) => { const bK = seg(t, 10.2, 10.75, Easing.out(Easing.back(1.7))); const sK = seg(t, 15.9, 16.45, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(10.02, 20.24)} impacts={[[10.4, 0.07], [16.2, 0.08]]} /><Lights warm="#ffe9c9" />
  <West wall="#2e2438" glow="#ffd36a" t={t} />
  <TvHero p={[0, 4.6, -6.0]} t={t} label="RAWHIDE" />
  <Person p={[-3.9, 0, -2.0]} h={5.2} look={cowboy} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.65], lookX: 0.4 }} />
  <Plant p={[5.6, 0, -3.2]} s={1.3} />
  {t < 15.9 ? <TopBoard k={bK} bg="#140f24" frame="#ffd36a" lines={[{ t: "THE SQUINT. THE SILENCE.", s: 78, c: "#ffd36a" }, { t: "SEVEN DECADES A TOUGH GUY", s: 60, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#140f24" frame="#8ae8ff" lines={[{ t: "1959: RAWHIDE", s: 108, c: "#8ae8ff" }, { t: "COWHAND ROWDY YATES", s: 64, c: "#ffffff" }]} /> : null}
</>); };
const S3 = ({ t, f }: Ctx) => { const bK = seg(t, 20.45, 21.0, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camC(20.24, 25.66)} impacts={[[20.7, 0.08]]} /><Lights warm="#ffb84a" />
  <West wall="#38200f" glow="#ff9a3a" t={t} />
  <Poster x={-4.1} title="A FISTFUL" sub="OF DOLLARS" col="#c85a2a" t={t} i={0} />
  <Poster x={0} title="FOR A FEW" sub="DOLLARS MORE" col="#8a4a8c" t={t} i={1} />
  <Poster x={4.1} title="THE GOOD, THE BAD" sub="AND THE UGLY" col="#2a6a8c" t={t} i={2} />
  <Person p={[0, 0, -2.4]} h={5.0} look={cowboy} f={f} pose={{ mood: "deadpan", arms: "down" }} />
  <TopBoard k={bK} bg="#241105" frame="#ff9a3a" lines={[{ t: "THE MAN WITH NO NAME", s: 84, c: "#ffb84a" }, { t: "LEONE'S TRILOGY MADE HIM A STAR", s: 54, c: "#ffffff" }]} />
</>); };
const S4 = ({ t, f }: Ctx) => { const bK = seg(t, 25.85, 26.4, Easing.out(Easing.back(1.7))); const sK = seg(t, 33.15, 33.7, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(25.66, 36.28)} impacts={[[26.1, 0.08], [33.5, 0.09]]} /><Lights warm="#c9d9ff" />
  <Floor kind="tile" a="#2a3448" b="#222c40" unit={2.4} w={60} d={52} />
  <Box p={[0, 6.2, -11]} s={[28, 12.4, 0.4]} color="#101a2e" line={0} />
  {Array.from({ length: 6 }, (_, i) => <Box key={i} p={[-10 + i * 4, 4.6, -10.4]} s={[3.1, 9.2, 0.5]} color={i % 2 ? "#1c2a44" : "#24365a"} line={1} />)}
  {Array.from({ length: 18 }, (_, i) => <Ball key={i} p={[-9.5 + (i % 6) * 3.8, 2.6 + Math.floor(i / 6) * 2.4, -10.05]} r={0.17} color={(i + Math.floor(t * 2)) % 3 ? "#ffd36a" : "#8ae8ff"} />)}
  <Glow p={[0, 8.4, -9.8]} r={3.6} color="#8ae8ff" o={0.28} />
  <BadgeHero p={[0, 4.9, -6.0]} t={t} />
  <Person p={[-3.8, 0, -2.0]} h={5.3} look={harry} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.95, 0.6], lookX: 0.4 }} />
  <Person p={[3.8, 0, -2.0]} h={4.9} look={mourner} f={f} pose={{ mood: "shock", arms: "up", lookX: -0.4 }} />
  {t < 33.15 ? <TopBoard k={bK} bg="#0a1424" frame="#ffd36a" lines={[{ t: "1971: DIRTY HARRY", s: 104, c: "#ffd36a" }, { t: "HORSE TRADED FOR A BADGE · 5 FILMS", s: 52, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0a1424" frame="#8ae8ff" lines={[{ t: "\"DO I FEEL LUCKY?\"", s: 88, c: "#8ae8ff" }, { t: "\"GO AHEAD, MAKE MY DAY\"", s: 72, c: "#ffffff" }]} /> : null}
</>); };
const S5 = ({ t, f }: Ctx) => { const bK = seg(t, 36.5, 37.05, Easing.out(Easing.back(1.7))); const sK = seg(t, 41.0, 41.55, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(36.28, 46.84)} impacts={[[36.8, 0.08], [41.3, 0.09]]} /><Lights warm="#ffe9c9" />
  <Floor kind="carpet" a="#5e1020" b="#4a0c18" unit={2.6} w={60} d={52} />
  <Box p={[0, 6.2, -11]} s={[28, 12.4, 0.4]} color="#200812" line={0} />
  <Curtain p={[-7.6, 5.6, -9.6]} s={[5.6, 11.2]} color="#8a1428" />
  <Curtain p={[7.6, 5.6, -9.6]} s={[5.6, 11.2]} color="#8a1428" />
  <SpotCone p={[-4.6, 12.4, -7]} h={9.5} r={3.1} color="#fff2c0" o={0.12} rot={[0, 0, -0.32]} />
  <SpotCone p={[4.6, 12.4, -7]} h={9.5} r={3.1} color="#ffe9c9" o={0.12} rot={[0, 0, 0.32]} />
  <Statue p={[0, 0.4, -5.8]} t={t} sc={1.12} />
  <Person p={[-3.8, 0, -2.0]} h={5.2} look={elder} f={f} pose={{ mood: "smile", arms: "point", armK: 0.85, armR: [0.9, 0.65], lookX: 0.4 }} />
  <Person p={[3.8, 0, -2.0]} h={4.9} look={mourner} f={f} pose={{ mood: "smile", arms: "up", lookX: -0.4 }} />
  {t < 41.0 ? <TopBoard k={bK} bg="#200812" frame="#ffd36a" lines={[{ t: "THE TWIST: DIRECTOR", s: 96, c: "#ffd36a" }, { t: "BEHIND THE CAMERA, A MASTER", s: 58, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#200812" frame="#ffd36a" lines={[{ t: "4 ACADEMY AWARDS", s: 100, c: "#ffd36a" }, { t: "UNFORGIVEN · MILLION $ BABY", s: 56, c: "#ffffff" }]} /> : null}
</>); };
const S6 = ({ t, f }: Ctx) => { const bK = seg(t, 47.05, 47.6, Easing.out(Easing.back(1.7))); const sK = seg(t, 52.7, 53.25, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camC(46.84, 55.59)} impacts={[[47.3, 0.08], [53.0, 0.09]]} /><Lights warm="#c9fff6" />
  <Floor kind="marble" a="#c8d2e0" b="#aebacd" unit={2.6} w={60} d={52} />
  <Box p={[0, 6.2, -11]} s={[28, 12.4, 0.4]} color="#16283e" line={0} />
  <Glow p={[0, 9, -10]} r={4.2} color="#8ae8ff" o={0.26} />
  {/* town hall hero */}
  <group position={[-3.1, 0, -6.2]} scale={[0.92, 0.92, 1]}>
    <Box p={[0, 2.6, 0]} s={[6.2, 5.2, 1.4]} color="#e8e2d2" line={2} />
    <Box p={[0, 5.75, 0]} s={[6.9, 1.1, 1.6]} color="#8a4a28" line={2} />
    <Cyl p={[0, 7.3, 0]} rt={0.16} rb={0.16} h={2.2} color="#c8c8c8" line={0} />
    <Box p={[0.85, 7.95, 0]} s={[1.7, 0.95, 0.08]} color="#2456c8" line={1} />
    {[-2.2, -0.75, 0.75, 2.2].map((x, i) => <Cyl key={i} p={[x, 2.7, 0.85]} rt={0.34} rb={0.38} h={4.6} color="#f7f2e6" line={1} />)}
    <Sign p={[0, 4.55, 0.78]} s={[5.2, 0.95]} text="CARMEL" bg="#16283e" fg="#ffd36a" size={92} frame="#ffd36a" />
    <Box p={[0, 1.25, 0.78]} s={[1.5, 2.5, 0.12]} color="#5e3c1e" line={1} />
  </group>
  {/* giant clapperboard */}
  <group position={[3.4, 4.3, -6.0]} rotation={[0, -0.1, 0.02]}>
    <Box p={[0, 0, 0]} s={[5.6, 4.4, 0.35]} color="#101828" line={2} />
    <Box p={[0, 2.55, 0]} s={[5.6, 0.85, 0.4]} color="#f5f7fa" line={2} />
    {[-2.1, -0.7, 0.7, 2.1].map((x, i) => <Box key={i} p={[x, 2.55, 0.22]} s={[0.85, 0.85, 0.06]} color="#101828" line={0} />)}
    <Sign p={[0, 1.05, 0.24]} s={[5.1, 1.15]} text="JUROR #2" bg="#101828" fg="#ffd36a" size={96} frame="#101828" />
    <Sign p={[0, -0.55, 0.24]} s={[5.1, 1.05]} text="DIRECTED AT 94" bg="#101828" fg="#ffffff" size={72} frame="#101828" />
    <Sign p={[0, -1.7, 0.24]} s={[5.1, 0.8]} text="2024" bg="#101828" fg="#8ae8ff" size={76} frame="#101828" />
  </group>
  <Person p={[0, 0, -2.2]} h={5.2} look={elder} f={f} pose={{ mood: "smile", arms: "down" }} />
  {t < 52.7 ? <TopBoard k={bK} bg="#0d1b2e" frame="#8ae8ff" lines={[{ t: "MAYOR OF CARMEL", s: 100, c: "#8ae8ff" }, { t: "ELECTED 1986 · TWO YEARS", s: 62, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0d1b2e" frame="#ffd36a" lines={[{ t: "NEVER SLOWED DOWN", s: 96, c: "#ffd36a" }, { t: "DIRECTING AT NINETY FOUR", s: 62, c: "#ffffff" }]} /> : null}
</>); };
const S7 = ({ t, f }: Ctx) => { const bK = seg(t, 55.8, 56.35, Easing.out(Easing.back(1.7))); const sK = seg(t, 60.2, 60.75, Easing.out(Easing.back(1.7))); const brandK = seg(t, 64.1, 64.65, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(55.59, 65.74)} impacts={[[56.1, 0.08], [60.5, 0.08]]} /><Lights warm="#ffb84a" />
  <West wall="#2c1830" glow="#ff9a3a" t={t} />
  <Statue p={[0, 0.3, -6.4]} t={t} sc={0.92} />
  <Person p={[-3.8, 0, -2.0]} h={5.3} look={harry} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.35 }} />
  <Person p={[3.8, 0, -2.0]} h={5.3} look={cowboy} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.35 }} />
  {t < 60.2 ? <TopBoard k={bK} bg="#1c1020" frame="#ffd36a" lines={[{ t: "0 ACTING OSCARS", s: 112, c: "#ffd36a" }, { t: "THE TOUGH GUY NEVER WON ONE", s: 58, c: "#ffffff" }]} /> : null}
  {sK > 0.02 && t < 64.1 ? <TopBoard k={sK} bg="#1c1020" frame="#ff9a3a" lines={[{ t: "A: DIRTY HARRY", s: 96, c: "#8ae8ff" }, { t: "B: MAN WITH NO NAME", s: 84, c: "#ffb84a" }]} /> : null}
  {brandK > 0.02 ? <group position={[0, 9.6, -9.6]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#0d1b3e" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
</>); };
const CUTS = [0, 10.02, 20.24, 25.66, 36.28, 46.84, 55.59, 65.74];
export const TdnV118: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1c1020">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#140f24" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#241105" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1424" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#200812" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0d1b2e" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#1c1020" trans="ghost">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,90,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
