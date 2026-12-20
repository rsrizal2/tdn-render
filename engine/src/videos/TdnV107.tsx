
// TDN v107 — 100 ESCORTED OUT: Vance booed at AmericaFest Phoenix 19 Dec 2026.
// Coordinated heckling (CNN via reports), Fuentes told followers "boo the vice
// president", Vance "ankle biters" + on-stage challenge, nobody accepted.
// Times: at least 100 escorted out, ~20,000 attendees, 45-min speech.
// USA Today: one attendee estimated ~50 booed (different figure, not merged).
// Neutral framing. 720x1280 30fps native, 1882 frames (62.73s).
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key } from "../style/extra";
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
const vance: Look = { skin: "#e8b98d", body: "#1d2f6e", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#3a2a1a", shoe: "#0c0c12" };
const heck: Look = { skin: "#d9a06a", body: "#2456c8", outfit: "shirt", hair: "short", hairColor: "#23232e", shoe: "#1b1b2a" };
const fan: Look = { skin: "#f2c894", body: "#b81f2e", outfit: "shirt", hair: "short", hairColor: "#5a3a1a", shoe: "#0c0c12" };
const guard: Look = { skin: "#c98a5a", body: "#14141c", outfit: "suit", tie: "#ffd36a", hair: "short", hairColor: "#111111", shoe: "#0c0c12" };
const streamer: Look = { skin: "#e8b98d", body: "#111118", outfit: "shirt", hair: "short", hairColor: "#0c0c12", shoe: "#1b1b2a" };
const camA = (a: number, b: number): Key[] => [{ t: a, pos: [-1.2, 5.2, 16.5], look: [0, 4.2, -6], fov: 60 }, { t: b, pos: [0.9, 4.4, 13.8], look: [0, 4.0, -6], fov: 56 }];
const camB = (a: number, b: number): Key[] => [{ t: a, pos: [1.4, 6.4, 17], look: [0, 3.8, -6], fov: 62 }, { t: b, pos: [-0.8, 4.6, 14], look: [0, 4.0, -6], fov: 57 }];
const camC = (a: number, b: number): Key[] => [{ t: a, pos: [0, 3.4, 15], look: [0, 4.6, -6], fov: 58 }, { t: b, pos: [0, 5.8, 16.8], look: [0, 4.2, -6], fov: 61 }];
const Arena = ({ wall, floorA, floorB, glow }: { wall: string; floorA: string; floorB: string; glow: string }) => (<>
  <Floor kind="tile" a={floorA} b={floorB} unit={2.6} w={60} d={52} />
  <Box p={[0, 6.2, -11]} s={[28, 12.4, 0.4]} color={wall} line={0} />
  <Glow p={[0, 9, -10]} r={4.6} color={glow} o={0.3} />
  {[-9, -4.5, 0, 4.5, 9].map((x, i) => <Box key={i} p={[x, 12.6, -10.9]} s={[0.28, 3.6, 0.28]} color="#8a93a8" line={1} />)}
  <Box p={[0, 14.2, -10.9]} s={[21, 0.3, 0.3]} color="#8a93a8" line={1} />
  {[-7.5, 7.5].map((x, i) => (<group key={i}><Box p={[x, 7.6, -10.2]} s={[2.6, 4.6, 0.12]} color={i ? "#1d2f6e" : "#b81f2e"} line={1} /><Box p={[x, 8.9, -10.05]} s={[2.6, 0.5, 0.06]} color="#ffffff" line={0} /><Box p={[x, 6.4, -10.05]} s={[2.6, 0.5, 0.06]} color="#ffffff" line={0} /></group>))}
</>);
/* giant detailed podium hero: panels, seal, mics, steps */
const Podium = ({ x = 0, z = -4.6 }: { x?: number; z?: number }) => (<group position={[x, 0, z]}>
  <Box p={[0, 0.25, 0.9]} s={[7.6, 0.5, 3.4]} color="#2a3448" line={2} />
  <Box p={[0, 1.55, 0]} s={[3.4, 2.7, 1.5]} color="#4a3220" line={2} />
  <Box p={[0, 3.05, 0]} s={[3.9, 0.32, 1.9]} color="#6e4a2a" line={1} />
  <Box p={[0, 1.55, 0.82]} s={[2.5, 2.0, 0.1]} color="#1d2f6e" line={1} />
  <Cyl p={[0, 1.75, 0.95]} rt={0.62} h={0.12} rot={[Math.PI/2, 0, 0]} color="#ffd36a" line={1} />
  <Cyl p={[0, 1.75, 1.02]} rt={0.42} h={0.06} rot={[Math.PI/2, 0, 0]} color="#1d2f6e" line={0} />
  {[-1.1, 1.1].map((mx, i) => (<group key={i}><Cyl p={[mx, 3.7, 0.35]} rt={0.05} h={1.3} color="#22222e" line={0} /><Ball p={[mx, 4.42, 0.35]} r={0.17} color="#111118" /></group>))}
</group>);
/* crowd depth: fg/mg/bg head rows bobbing deterministically */
const Crowd = ({ t, blue = 0 }: { t: number; blue?: number }) => (<>
  {[0, 1, 2].map((row) => Array.from({ length: 9 - row }, (_, i) => {
    const x = (i - (8 - row) / 2) * (2.15 + row * 0.35), z = 1.9 - row * 2.0, bob = Math.sin(t * 3.1 + i * 1.7 + row * 2.3) * 0.09;
    const isBlue = blue > 0 && (i + row * 3) % blue === 0;
    return (<group key={`${row}-${i}`} position={[x, bob, z]}>
      <Box p={[0, 0.5, 0]} s={[1.0, 1.0, 0.6]} color={isBlue ? "#2456c8" : ["#b81f2e", "#e8e4da", "#1d2f6e", "#3a7a5a"][(i + row) % 4]} line={1} />
      <Ball p={[0, 1.32, 0]} r={0.4} s={[0.95, 1.05, 0.95 ]} color={["#e8b98d", "#d9a06a", "#f2c894", "#c98a5a"][(i + row * 2) % 4]} />
      {isBlue ? <Box p={[0, 1.68, 0]} s={[0.85, 0.2, 0.85]} color="#2456c8" line={1} /> : null}
    </group>);
  }))}
</>);
const S1 = ({ t, f }: Ctx) => { const bK = seg(t, 0, 0.35, Easing.out(Easing.back(1.7))); const sK = seg(t, 4.4, 4.95, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(0, 8.31)} impacts={[[0.15, 0.1], [4.5, 0.09]]} /><Lights warm="#ffe9c9" />
  <Arena wall="#1c2a4a" floorA="#1e2e52" floorB="#16223e" glow="#ffd36a" /><Podium />
  <Person p={[0, 1.7, -5.8]} h={4.7} look={vance} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.35] }} />
  <Crowd t={t} blue={3} />
  <group position={[0, 11.5, -10.4]} scale={[Math.max(bK, 0.01), Math.max(bK, 0.01), 1]}><Board p={[0,0,0]} w={11.8} bg="#0b0b18" frame="#ffd36a" lines={[{ t: "100 ESCORTED OUT", s: 112, c: "#ffd36a" }, { t: "VANCE BOOED AT AMERICAFEST", s: 58, c: "#ffffff" }]} /></group>
  {sK > 0.02 ? <Sign p={[0, 9.2, -10]} s={[11.2, 0.9]} text="PHOENIX — MEANT TO WELCOME HIM HOME" bg="#2e0d18" fg="#ff8a9a" size={56} frame="#e5233a" /> : null}
</>); };
const S2 = ({ t, f }: Ctx) => { const bK = seg(t, 8.5, 9.05, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(8.31, 15.41)} impacts={[[8.6, 0.08]]} /><Lights warm="#c9d9ff" />
  <Arena wall="#243a5e" floorA="#243a5e" floorB="#1a2c48" glow="#8ae8ff" /><Podium />
  <Person p={[0, 1.7, -5.8]} h={4.7} look={vance} f={f} pose={{ mood: "deadpan", arms: "down" }} />
  <Crowd t={t} blue={4} />
  <group position={[0, 11.5, -10.4]} scale={[Math.max(bK,0.01), Math.max(bK,0.01), 1]}><Board p={[0,0,0]} w={11.8} bg="#0d1b3e" frame="#8ae8ff" lines={[{ t: "~20,000 IN THE HALL", s: 92, c: "#8ae8ff" }, { t: "45-MINUTE SPEECH — SAT DEC 19", s: 56, c: "#ffffff" }]} /></group>
</>); };
const S3 = ({ t, f }: Ctx) => { const bK = seg(t, 15.6, 16.15, Easing.out(Easing.back(1.7))); const sK = seg(t, 18.2, 18.75, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camC(15.41, 20.66)} impacts={[[15.7, 0.09], [18.3, 0.08]]} /><Lights warm="#ffd9a8" />
  <Arena wall="#3e2a2a" floorA="#3a2626" floorB="#2c1c1c" glow="#e5233a" /><Podium />
  <Person p={[-4.6, 0.9, -1.8]} h={4.4} look={heck} f={f} pose={{ mood: "angry", arms: "point", armK: 0.95, armR: [0.95, 0.7], lookX: 0.6 }} />
  <Person p={[4.6, 0.9, -1.8]} h={4.4} look={fan} f={f} pose={{ mood: "happy", arms: "point", armK: 0.95, armR: [-0.95, 0.7], lookX: -0.6 }} />
  <Crowd t={t} blue={3} />
  {t < 18.2 ? <group position={[0, 11.5, -10.4]} scale={[Math.max(bK,0.01), Math.max(bK,0.01), 1]}><Board p={[0,0,0]} w={11.8} bg="#2e0d18" frame="#e5233a" lines={[{ t: "\"NEVER VANCE\"", s: 104, c: "#ff8a9a" }, { t: "COORDINATED HECKLING", s: 60, c: "#ffffff" }]} /></group> : null}
  {sK > 0.02 ? <group position={[0, 11.5, -10.4]} scale={[sK, sK, 1]}><Board p={[0,0,0]} w={11.8} bg="#0d1b3e" frame="#ffd36a" lines={[{ t: "\"U S A!\" — SUPPORTERS", s: 84, c: "#ffd36a" }, { t: "ANSWERED BACK", s: 64, c: "#ffffff" }]} /></group> : null}
</>); };
const S4 = ({ t, f }: Ctx) => { const bK = seg(t, 20.85, 21.4, Easing.out(Easing.back(1.7))); const sK = seg(t, 25.6, 26.15, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(20.66, 29.96)} impacts={[[20.95, 0.08], [25.7, 0.09]]} /><Lights warm="#c9fff6" />
  <Arena wall="#14262e" floorA="#18303a" floorB="#10222a" glow="#25f4ee" />
  {/* giant livestream screen hero */}
  <Box p={[0, 5.6, -7.2]} s={[8.6, 6.4, 0.4]} color="#0b0b18" line={2} />
  <Box p={[0, 5.6, -6.95]} s={[7.7, 5.5, 0.1]} color="#123a44" line={0} />
  <Cyl p={[0, 1.2, -7.2]} rt={0.3} h={2.6} color="#2a3448" line={1} />
  <Person p={[0, 2.3, -6.2]} h={5.4} look={streamer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5] }} />
  <Crowd t={t} blue={2} />
  {t < 25.6 ? <group position={[0, 11.5, -10.4]} scale={[Math.max(bK,0.01), Math.max(bK,0.01), 1]}><Board p={[0,0,0]} w={11.8} bg="#0b2a30" frame="#25f4ee" lines={[{ t: "NICK FUENTES", s: 104, c: "#8ae8ff" }, { t: "FAR-RIGHT STREAMER — REPORTS SAY", s: 52, c: "#ffffff" }]} /></group> : null}
  {sK > 0.02 ? <group position={[0, 11.5, -10.4]} scale={[sK, sK, 1]}><Board p={[0,0,0]} w={11.8} bg="#0b2a30" frame="#ffd36a" lines={[{ t: "\"BOO THE VICE PRESIDENT\"", s: 72, c: "#ffd36a" }, { t: "HIS MESSAGE TO FOLLOWERS", s: 56, c: "#ffffff" }]} /></group> : null}
</>); };
const S5 = ({ t, f }: Ctx) => { const bK = seg(t, 30.15, 30.7, Easing.out(Easing.back(1.7))); const sK = seg(t, 33.4, 33.95, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(29.96, 35.21)} impacts={[[30.25, 0.1], [33.5, 0.09]]} /><Lights warm="#ffe9c9" />
  <Arena wall="#2a2a3e" floorA="#2e2e42" floorB="#222232" glow="#ffd36a" /><Podium />
  <Person p={[0, 1.7, -5.8]} h={4.8} look={vance} f={f} pose={{ mood: "angry", arms: "point", armK: 1, armR: [1, 0.55] }} />
  <Crowd t={t} blue={3} />
  {t < 33.4 ? <group position={[0, 11.5, -10.4]} scale={[Math.max(bK,0.01), Math.max(bK,0.01), 1]}><Board p={[0,0,0]} w={11.8} bg="#0b0b18" frame="#ffd36a" lines={[{ t: "\"ANKLE BITERS\"", s: 110, c: "#ffd36a" }, { t: "VANCE FIRES BACK", s: 64, c: "#ffffff" }]} /></group> : null}
  {sK > 0.02 ? <group position={[0, 11.5, -10.4]} scale={[sK, sK, 1]}><Board p={[0,0,0]} w={11.8} bg="#0b0b18" frame="#e5233a" lines={[{ t: "COME ON STAGE", s: 104, c: "#ffffff" }, { t: "SPEAK FOR YOURSELF", s: 72, c: "#ff8a9a" }]} /></group> : null}
</>); };
const S6 = ({ t, f }: Ctx) => { const bK = seg(t, 35.4, 35.95, Easing.out(Easing.back(1.7))); const sK = seg(t, 40.9, 41.45, Easing.out(Easing.back(1.7))); const walk = clamp((t - 35.4) / 7); return (<>
  <Cam t={t} keys={camC(35.21, 43.77)} impacts={[[35.5, 0.08], [41.0, 0.1]]} /><Lights warm="#ffd9a8" />
  <Arena wall="#3a2c18" floorA="#42321c" floorB="#322612" glow="#ffb36a" /><Podium x={-4.8} />
  <Person p={[-4.8, 1.7, -5.8]} h={4.5} look={vance} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.6 }} />
  <Person p={[lerp(1.5, 6.4, walk), 0, -1.8]} h={4.0} look={heck} f={f} pose={{ mood: "angry", arms: "down", walk: walk * 14, speed: 1.1, flip: true }} />
  <Person p={[lerp(2.6, 7.4, walk), 0, -2.6]} h={4.15} look={guard} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.2], walk: walk * 14, speed: 1.1, flip: true }} />
  <Crowd t={t} blue={3} />
  {t < 40.9 ? <group position={[0, 11.5, -10.4]} scale={[Math.max(bK,0.01), Math.max(bK,0.01), 1]}><Board p={[0,0,0]} w={11.8} bg="#2e1808" frame="#ffb36a" lines={[{ t: "SECURITY MOVES IN", s: 88, c: "#ffb36a" }, { t: "BLUE AMERICA FIRST CAPS", s: 60, c: "#ffffff" }]} /></group> : null}
  {sK > 0.02 ? <group position={[0, 11.5, -10.4]} scale={[sK, sK, 1]}><Board p={[0,0,0]} w={11.8} bg="#2e1808" frame="#ffd36a" lines={[{ t: "AT LEAST 100 ESCORTED OUT", s: 76, c: "#ffd36a" }, { t: "THE TIMES REPORTED", s: 60, c: "#ffffff" }]} /></group> : null}
</>); };
const S7 = ({ t, f }: Ctx) => { const bK = seg(t, 43.95, 44.5, Easing.out(Easing.back(1.7))); const sK = seg(t, 47.2, 47.75, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(43.77, 49.75)} impacts={[[44.05, 0.08], [47.3, 0.08]]} /><Lights warm="#c9d9ff" />
  <Arena wall="#1c2a4a" floorA="#1e2e52" floorB="#16223e" glow="#8ae8ff" />
  {/* two giant tally counters, kept separate */}
  <Box p={[-3.6, 4.4, -6.4]} s={[5.6, 6.8, 0.5]} color="#0d1b3e" line={2} />
  <Box p={[3.6, 4.4, -6.4]} s={[5.6, 6.8, 0.5]} color="#2e1808" line={2} />
  <Sign p={[-3.6, 6.2, -6.05]} s={[5.0, 1.7]} text="100+ OUT" bg="#0d1b3e" fg="#8ae8ff" size={120} frame="#8ae8ff" />
  <Sign p={[3.6, 6.2, -6.05]} s={[5.0, 1.7]} text="~50 BOOED" bg="#2e1808" fg="#ffb36a" size={120} frame="#ffb36a" />
  <Person p={[0, 0, -2.0]} h={4.0} look={fan} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.25 }} />
  <Crowd t={t} blue={5} />
  {t < 47.2 ? <group position={[0, 11.5, -10.4]} scale={[Math.max(bK,0.01), Math.max(bK,0.01), 1]}><Board p={[0,0,0]} w={11.8} bg="#0b0b18" frame="#8ae8ff" lines={[{ t: "ONE ATTENDEE: ~50 BOOED", s: 76, c: "#8ae8ff" }, { t: "A SEPARATE ESTIMATE", s: 60, c: "#ffffff" }]} /></group> : null}
  {sK > 0.02 ? <Sign p={[0, 11.4, -10.4]} s={[11.6, 1.0]} text="DIFFERENT FIGURES — DO NOT MERGE" bg="#0b0b18" fg="#ffd36a" size={64} frame="#ffd36a" /> : null}
</>); };
const S8 = ({ t, f }: Ctx) => { const bK = seg(t, 49.95, 50.5, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(49.75, 54.12)} impacts={[[50.05, 0.09]]} /><Lights warm="#ffe9c9" />
  <Arena wall="#243a3a" floorA="#243a3a" floorB="#1a2c2c" glow="#25f4ee" /><Podium />
  <Person p={[0, 1.7, -5.8]} h={4.7} look={vance} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [-0.9, 0.35] }} />
  {/* empty second mic stand: nobody came */}
  <Cyl p={[4.6, 1.6, -3.4]} rt={0.07} h={3.2} color="#22222e" line={1} />
  <Ball p={[4.6, 3.35, -3.4]} r={0.22} color="#111118" />
  <Crowd t={t} blue={6} />
  <group position={[0, 11.5, -10.4]} scale={[Math.max(bK,0.01), Math.max(bK,0.01), 1]}><Board p={[0,0,0]} w={11.8} bg="#0b2a30" frame="#25f4ee" lines={[{ t: "NOBODY TOOK THE STAGE", s: 84, c: "#8ae8ff" }, { t: "VANCE FINISHED THE SPEECH", s: 58, c: "#ffffff" }]} /></group>
</>); };
const S9 = ({ t, f }: Ctx) => { const bK = seg(t, 57.15, 57.7, Easing.out(Easing.back(1.7))); const brandK = seg(t, 61.3, 61.85, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camC(54.12, 62.73)} impacts={[[57.25, 0.1]]} /><Lights warm="#ffe9c9" />
  <Arena wall="#2a2a3e" floorA="#2e2e42" floorB="#222232" glow="#ffd36a" /><Podium />
  <Person p={[0, 1.7, -5.8]} h={4.7} look={vance} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.2 }} />
  <Crowd t={t} blue={4} />
  {t < 57.15 ? <Sign p={[0, 11.4, -10.4]} s={[11.6, 1.0]} text="BIGGER THAN ONE NOISY HALL" bg="#0b0b18" fg="#8ae8ff" size={72} frame="#25f4ee" /> : null}
  {bK > 0.02 && t < 61.3 ? <group position={[0, 11.5, -10.4]} scale={[bK, bK, 1]}><Board p={[0,0,0]} w={11.8} bg="#0b0b18" frame="#e5233a" lines={[{ t: "SMALL PROTEST — OR", s: 76, c: "#8affc1" }, { t: "WARNING FOR 2028?", s: 92, c: "#ffd36a" }]} /></group> : null}
  {brandK > 0.02 ? <group position={[0, 9.6, -9.6]} scale={[brandK, brandK, 1]}><Sign p={[0,0,0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
</>); };
const CUTS = [0, 8.31, 15.41, 20.66, 29.96, 35.21, 43.77, 49.75, 54.12, 62.73];
export const TdnV107: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#16223e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#1a2c48" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#2c1c1c" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#10222a" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#222232" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#322612" trans="whip">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#16223e" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#1a2c2c" trans="flash">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#222232" trans="whip">{(c) => <S9 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,211,106,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
