// FB #175 — "#1 Kane: 61 Goals, World's Best for 2026"
// Guardian top 100 male footballers 2026 (24 Dec 2026): Kane 1, Yamal 2,
// Mbappe 3, Haaland 4, Messi 9, Ronaldo 60; 61 club goals 2025-26, DFB Pokal
// final hat-trick vs Stuttgart, panel 237, Bayern contract to 2029.
// Verified >=2 sources (aesportsnews, itsporttime, sports-news.co.uk, RealGM).
// Ballon d'Or not claimed. 720x1280 30fps, 983 frames (32.77s). Premake only.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane, BrickWall } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars, Building } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const kane: Look = { skin: "#f2c894", body: "#c8102e", outfit: "hoodie", hair: "short", hairColor: "#6a4a2a", shoe: "#0c0c12" };
const yamal: Look = { skin: "#c98f5f", body: "#1d3fae", outfit: "hoodie", hair: "short", hairColor: "#14141c", shoe: "#0c0c12" };
const rival: Look = { skin: "#8a5a3a", body: "#f5f7fa", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#14141c", shoe: "#0c0c12" };
const rival2: Look = { skin: "#f2c894", body: "#7ab8e8", outfit: "hoodie", hair: "short", hairColor: "#e8d27a", shoe: "#0c0c12" };
const judge: Look = { skin: "#d9a06a", body: "#1d2f4d", outfit: "suit", tie: "#c9a227", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };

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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
/* football: white disc with black patches, facing camera */
const Ball: React.FC<{ p: V3; r?: number; rot?: number }> = ({ p, r = 1.1, rot = 0 }) => (
  <group position={p} rotation={[0, 0, rot]}>
    <Cyl p={[0, 0, 0]} rt={r} rb={r} h={r * 0.55} color="#f5f7fa" line={2} rot={[Math.PI / 2, 0, 0]} />
    <Box p={[0, 0, r * 0.3]} s={[r * 0.55, r * 0.55, 0.08]} color="#14141c" line={0} rot={[0, 0, 0.6]} />
    <Box p={[-r * 0.62, r * 0.5, r * 0.3]} s={[r * 0.4, r * 0.4, 0.08]} color="#14141c" line={0} rot={[0, 0, 0.3]} />
    <Box p={[r * 0.62, r * 0.5, r * 0.3]} s={[r * 0.4, r * 0.4, 0.08]} color="#14141c" line={0} rot={[0, 0, -0.3]} />
    <Box p={[-r * 0.55, -r * 0.55, r * 0.3]} s={[r * 0.38, r * 0.38, 0.08]} color="#c8102e" line={0} rot={[0, 0, -0.5]} />
    <Box p={[r * 0.55, -r * 0.55, r * 0.3]} s={[r * 0.38, r * 0.38, 0.08]} color="#c8102e" line={0} rot={[0, 0, 0.5]} />
  </group>
);
const Trophy: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[0, 1.5, 0]} rt={1.15} rb={0.55} h={1.7} color="#c9a227" line={2} />
    <Cyl p={[0, 2.42, 0]} rt={1.2} rb={1.2} h={0.22} color="#ffd36a" line={2} />
    <Box p={[-1.35, 1.9, 0]} s={[0.28, 1.1, 0.28]} color="#c9a227" line={2} rot={[0, 0, 0.35]} />
    <Box p={[1.35, 1.9, 0]} s={[0.28, 1.1, 0.28]} color="#c9a227" line={2} rot={[0, 0, -0.35]} />
    <Box p={[0, 0.45, 0]} s={[0.45, 0.9, 0.45]} color="#a8841c" line={2} />
    <Box p={[0, 0.12, 0]} s={[1.7, 0.28, 1.1]} color="#101828" line={2} />
  </group>
);
const Stadium: React.FC<{ t: number; wall?: string }> = ({ t, wall = "#14263a" }) => (<>
  <Stars p={[0, 10.5, -11.5]} s={[28, 10]} t={t} />
  <Floor kind="tile" a="#14662e" b="#0e5224" unit={2.6} w={60} d={52} />
  <Box p={[0, 0.06, -5.5]} s={[24, 0.1, 0.35]} color="#f5f7fa" line={0} />
  <Box p={[0, 6.2, -11]} s={[30, 12.4, 0.4]} color={wall} line={0} />
  {[-11, -7.5, -4, 4, 7.5, 11].map((x, i) => <Box key={i} p={[x, 8.6 - (i % 2) * 1.6, -10.7]} s={[2.6, 1.1, 0.2]} color={i % 2 ? "#ffd36a" : "#8ae8ff"} line={0} />)}
  <Glow p={[-9, 10.8, -9]} r={3.4} color="#ffffff" o={0.5} />
  <Glow p={[9, 10.8, -9]} r={3.4} color="#ffffff" o={0.5} />
</>);

/* S1 0-3.65 hook: #1 KANE / 61 GOALS, frame 1 readable */
const K1: Key[] = [{ t: 0, pos: [0, 4.6, 18.5], look: [0, 4.8, -6], fov: 60 }, { t: 3.65, pos: [0, 4.3, 15.8], look: [0, 4.8, -6], fov: 57 }];
const S1 = ({ t, f }: Ctx) => {
  const sK = seg(t, 1.8, 2.3, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.1, 0.09], [1.85, 0.08]]} /><Lights warm="#ffe9c4" /><Stadium t={t} />
    <Box p={[0, 0.7, -6]} s={[7.5, 1.4, 3.2]} color="#c8102e" line={2} />
    <Box p={[0, 1.5, -6]} s={[8.1, 0.28, 3.6]} color="#ffd36a" line={2} />
    <Person p={[0, 1.64, -6]} h={4.1} look={kane} f={f} pose={{ mood: "deadpan", arms: "up", lookX: 0.2 }} />
    <Trophy p={[-5.6, 0, -5]} s={1.35} /><Ball p={[5.7, 1.5, -5]} r={1.5} rot={t * 0.7} />
    <Ball p={[-7.6, 0.8, -3.4]} r={0.8} rot={-t} /><Ball p={[7.8, 0.8, -3.4]} r={0.8} rot={t} />
    <Glow p={[0, 4.4, -6]} r={4.2} color="#ffd36a" o={0.35} />
    <Board p={[0, 12.4, -10.2]} w={13} bg="#2a0f14" frame="#c8102e" lines={[{ t: "#1 KANE", s: 118, c: "#ffd36a" }, { t: "61 GOALS", s: 92, c: "#f5f7fa" }]} />
    {sK > 0.02 ? <group position={[0, 9.2, -9.6]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 0.95]} text="BEST IN THE WORLD" bg="#101828" fg="#8ae8ff" size={72} frame="#38b6d9" /></group> : null}
  </>);
};
/* S2 3.65-8.32 Guardian top 100 */
const K2: Key[] = [{ t: 3.65, pos: [-1.4, 4.6, 17.5], look: [0, 4.8, -6], fov: 60 }, { t: 8.32, pos: [0.6, 4.3, 15.4], look: [0, 4.8, -6], fov: 57 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 3.72, 4.2, Easing.out(Easing.back(1.7)));
  const rise = seg(t, 4.81, 5.8, Easing.out(Easing.cubic));
  return (<>
    <Cam t={t} keys={K2} impacts={[[4.85, 0.09]]} /><Lights warm="#ffe9c4" /><Stadium t={t} wall="#182636" />
    <Box p={[0, 3.4, -8.6]} s={[9.5, 6.8, 0.5]} color="#f5f7fa" line={2} />
    {[5.9, 4.7, 3.5, 2.3].map((y, i) => <Box key={i} p={[0, y, -8.3]} s={[8.2, 0.55, 0.15]} color={i === 0 ? "#ffd36a" : "#d8dce8"} line={0} />)}
    <Box p={[0, 1.1 + rise * 4.8, -7.9]} s={[3.2, 1.0, 0.3]} color="#c8102e" line={2} />
    <Person p={[-5.8, 0, -4.4]} h={3.8} look={judge} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.8, 0, -4.4]} h={3.8} look={kane} f={f} pose={{ mood: "deadpan", arms: "up", lookX: -0.4 }} />
    <Ball p={[0, 0.95, -4.6]} r={0.95} rot={t * 0.8} />
    {bK > 0.02 ? <group position={[0, 12.6, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} lines={[{ t: "GUARDIAN TOP 100", s: 76, c: "#ffd36a" }, { t: "KANE FIRST", s: 92, c: "#f5f7fa" }]} /></group> : null}
  </>);
};
/* S3 8.32-12.98 Yamal 2 Mbappe 3 Haaland 4 */
const K3: Key[] = [{ t: 8.32, pos: [0, 4.6, 18], look: [0, 4.8, -6], fov: 60 }, { t: 12.98, pos: [0, 4.3, 15.6], look: [0, 4.8, -6], fov: 57 }];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 8.7, 9.2, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[8.75, 0.08], [10.1, 0.07], [11.95, 0.07]]} /><Lights warm="#ffe9c4" /><Stadium t={t} wall="#1d2c49" />
    <Box p={[-5.4, 1.1, -6.2]} s={[4.4, 2.2, 3]} color="#1d3fae" line={2} />
    <Box p={[0, 0.8, -6.2]} s={[4.4, 1.6, 3]} color="#f5f7fa" line={2} />
    <Box p={[5.4, 0.55, -6.2]} s={[4.4, 1.1, 3]} color="#7ab8e8" line={2} />
    <Person p={[-5.4, 2.2, -6.2]} h={3.8} look={yamal} f={f} pose={{ mood: "worry", arms: "head", lookX: 0.5, nerv: 0.35 }} />
    <Person p={[0, 1.6, -6.2]} h={3.8} look={rival} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.3, hunch: 0.3 }} />
    <Person p={[5.4, 1.1, -6.2]} h={3.9} look={rival2} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5, hunch: 0.25 }} />
    <Ball p={[-5.4, 0.75, -3.8]} r={0.75} rot={t} /><Ball p={[5.4, 0.75, -3.8]} r={0.75} rot={-t} />
    {bK > 0.02 ? <group position={[0, 12.6, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={13} bg="#101828" lines={[{ t: "2 YAMAL  3 MBAPPE", s: 72, c: "#8ae8ff" }, { t: "4 HAALAND", s: 84, c: "#f5f7fa" }]} /></group> : null}
  </>);
};
/* S4 12.98-17.46 payoff: 61 club goals */
const K4: Key[] = [{ t: 12.98, pos: [0, 4.8, 18.2], look: [0, 4.8, -6], fov: 60 }, { t: 17.46, pos: [0, 4.4, 15.2], look: [0, 4.8, -6], fov: 56 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 13.21, 13.7, Easing.out(Easing.back(1.7)));
  const balls: V3[] = [[-6.8, 0.9, -5.2], [-4.6, 0.9, -6], [-2.3, 0.9, -5.2], [2.3, 0.9, -5.2], [4.6, 0.9, -6], [6.8, 0.9, -5.2], [-3.5, 2.5, -5.8], [3.5, 2.5, -5.8], [0, 3.1, -6.4]];
  return (<>
    <Cam t={t} keys={K4} impacts={[[13.3, 0.1], [13.85, 0.09]]} /><Lights warm="#ffdf9e" /><Stadium t={t} wall="#241708" />
    {balls.map((p, i) => <Ball key={i} p={p} r={0.92} rot={t * (i % 2 ? -0.6 : 0.6) + i} />)}
    <Person p={[0, 0, -4.2]} h={4.1} look={kane} f={f} pose={{ mood: "deadpan", arms: "up", lookX: 0.2 }} />
    <Glow p={[0, 4.2, -5.6]} r={4.6} color="#ffd36a" o={0.4} />
    {bK > 0.02 ? <group position={[0, 12.6, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={13} bg="#2a0f14" frame="#c8102e" lines={[{ t: "61 CLUB GOALS", s: 96, c: "#ffd36a" }, { t: "IN 2025-26", s: 76, c: "#f5f7fa" }]} /></group> : null}
  </>);
};
/* S5 17.46-20.78 hat-trick DFB Pokal final */
const K5: Key[] = [{ t: 17.46, pos: [-1.2, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 20.78, pos: [0.4, 4.3, 15.2], look: [0, 4.8, -6], fov: 57 }];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 17.46, 17.95, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 18.49, 19.0, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[17.55, 0.09], [18.55, 0.08]]} /><Lights warm="#ffe9c4" /><Stadium t={t} wall="#2a1218" />
    <Trophy p={[0, 0, -6.6]} s={1.9} />
    <Ball p={[-5.6, 2.2, -5]} r={1.25} rot={t} /><Ball p={[0, 4.6, -5.2]} r={1.25} rot={-t} /><Ball p={[5.6, 2.2, -5]} r={1.25} rot={t * 0.8} />
    <Person p={[-4.6, 0, -3.8]} h={3.9} look={kane} f={f} pose={{ mood: "deadpan", arms: "up", lookX: 0.5 }} />
    <Person p={[4.6, 0, -3.8]} h={3.8} look={rival} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.5, nerv: 0.45, sweat: 0.4 }} />
    <Glow p={[0, 3.6, -6]} r={4.2} color="#ffd36a" o={0.4} />
    {bK > 0.02 && t < 18.49 ? <group position={[0, 12.6, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#2a0f14" frame="#c8102e" lines={[{ t: "HAT-TRICK", s: 104, c: "#ffd36a" }, { t: "THREE GOALS", s: 72, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 10.4, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 0.95]} text="DFB POKAL FINAL" bg="#101828" fg="#ffd36a" size={76} frame="#c9a227" /></group> : null}
  </>);
};
/* S6 20.78-24.59 Messi 9, Ronaldo 60 */
const K6: Key[] = [{ t: 20.78, pos: [0, 4.8, 18], look: [0, 4.8, -6], fov: 60 }, { t: 24.59, pos: [0, 4.3, 15.4], look: [0, 4.6, -6], fov: 57 }];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 21.07, 21.55, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 22.85, 23.35, Easing.out(Easing.back(1.7)));
  const drop = seg(t, 23.53, 24.3, Easing.out(Easing.cubic));
  return (<>
    <Cam t={t} keys={K6} impacts={[[21.15, 0.08], [23.6, 0.1]]} /><Lights warm="#ffd9c4" /><Stadium t={t} wall="#182636" />
    <Box p={[-4.6, 2.6, -6.4]} s={[4.6, 5.2, 2.6]} color="#8ae8ff" line={2} />
    <Box p={[4.6, 2.6 - drop * 1.7, -6.4]} s={[4.6, 5.2 - drop * 3.4, 2.6]} color="#ffd36a" line={2} />
    <Person p={[-4.6, 5.2, -6.4]} h={3.7} look={rival2} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4, hunch: 0.3 }} />
    <Person p={[4.6, 5.2 - drop * 3.4, -6.4]} h={3.7} look={rival} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.4, nerv: 0.5, sweat: 0.5 }} />
    <Ball p={[0, 0.85, -4]} r={0.85} rot={t} />
    {bK > 0.02 && t < 22.85 ? <group position={[0, 12.6, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.2} lines={[{ t: "MESSI 9TH", s: 100, c: "#8ae8ff" }, { t: "STILL TOP 10", s: 68, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 11.2, -9.9]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.6, 1.05]} text="RONALDO 60TH!" bg="#2a0f14" fg="#ff9a8a" size={84} frame="#c0392b" /></group> : null}
  </>);
};
/* S7 24.59-30.30 panel 237 + contract 2029 */
const K7: Key[] = [{ t: 24.59, pos: [-1.2, 4.6, 17.6], look: [0, 4.8, -6], fov: 60 }, { t: 30.3, pos: [0.4, 4.3, 15.2], look: [0, 4.8, -6], fov: 57 }];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 24.62, 25.1, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 27.3, 27.8, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[24.7, 0.08], [27.4, 0.08]]} /><Lights warm="#ffe9c4" />
    <Floor kind="tile" a="#16233a" b="#121c30" unit={2.6} w={60} d={52} />
    <BrickWall p={[0, 6.2, -11]} s={[30, 12.4]} a="#3a2a4a" b="#2a1e38" />
    <Box p={[0, 1.0, -5.4]} s={[10, 0.35, 2.4]} color="#3a2a3a" line={2} />
    <Box p={[-2.2, 1.35, -5.4]} s={[3.6, 0.28, 2.0]} color="#f5f7fa" line={1} />
    <Box p={[2.4, 1.35, -5.4]} s={[3.2, 0.28, 2.0]} color="#ffd36a" line={1} rot={[0, 0.1, 0]} />
    <Person p={[0, 0, -4.2]} h={4.0} look={kane} f={f} pose={{ mood: "deadpan", arms: "hold", lookX: 0.3 }} />
    <Person p={[-6.2, 0, -4.6]} h={3.8} look={judge} f={f} pose={{ mood: "deadpan", arms: "up", lookX: 0.5 }} />
    <Person p={[6.2, 0, -4.6]} h={3.8} look={judge} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: -0.5 }} />
    <Ball p={[-7.8, 0.8, -3.4]} r={0.8} rot={t} /><Plant p={[8.6, 0, -3.6]} />
    <Glow p={[0, 2.4, -5.4]} r={3.4} color="#ffd36a" o={0.35} />
    {bK > 0.02 && t < 27.3 ? <group position={[0, 12.6, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} lines={[{ t: "237 EXPERTS", s: 96, c: "#ffd36a" }, { t: "VOTED", s: 80, c: "#f5f7fa" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 10.6, -9.8]} scale={[sK, sK, 1]}><Sign p={[0, 0, 0]} s={[12.8, 0.95]} text="BAYERN UNTIL 2029" bg="#2a0f14" fg="#ffd36a" size={72} frame="#c8102e" /></group> : null}
  </>);
};
/* S8 30.30-32.77 Team Kane or Team Yamal */
const K8: Key[] = [{ t: 30.3, pos: [0, 4.6, 17.8], look: [0, 4.8, -6], fov: 60 }, { t: 32.77, pos: [0, 4.3, 15.6], look: [0, 4.8, -6], fov: 57 }];
const S8 = ({ t, f }: Ctx) => {
  const bK = seg(t, 30.3, 30.75, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 31.67, 32.1, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} impacts={[[30.4, 0.09]]} /><Lights warm="#ffe9c4" /><Stadium t={t} />
    <Box p={[-4.8, 0.9, -6.2]} s={[5, 1.8, 3]} color="#c8102e" line={2} />
    <Box p={[4.8, 0.9, -6.2]} s={[5, 1.8, 3]} color="#1d3fae" line={2} />
    <Person p={[-4.8, 1.8, -6.2]} h={4.0} look={kane} f={f} pose={{ mood: "deadpan", arms: "up", lookX: 0.5 }} />
    <Person p={[4.8, 1.8, -6.2]} h={3.9} look={yamal} f={f} pose={{ mood: "deadpan", arms: "up", lookX: -0.5 }} />
    <Trophy p={[0, 0, -5.6]} s={1.5} /><Ball p={[0, 4.9, -5.4]} r={1.05} rot={t * 1.2} />
    <Glow p={[0, 4.4, -5.6]} r={4} color="#ffd36a" o={0.35} />
    {bK > 0.02 ? <group position={[0, 12.6, -10.2]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={13} bg="#101828" lines={[{ t: "TEAM KANE", s: 92, c: "#ff9a8a" }, { t: "OR TEAM YAMAL?", s: 80, c: "#8ae8ff" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 9.4, -8.6]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};

const CUTS = [0, 3.65, 8.32, 12.98, 17.46, 20.78, 24.59, 30.3, 32.77];
export const FbV175: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1420">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0e1622" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0e1a2e" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1d1608" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#180a10" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0e1622" trans="whip">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#14102a">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0a1420" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,200,110,.06)" />
      <Captions />
    </AbsoluteFill>
  );
};
