// TDN #133 — Black Clover final season announced 26 Dec 2026
// Sources GameRant + ScreenRant 26 Dec 2026, manga end ch.392 1 May 2026.
// Generic toon wizard/clover only: no copyrighted art, likeness, logos.
// No release date / episode count claimed (none announced).
// 720x1280 30fps native, 1998 frames, 66.60s.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, seg, lerp, clamp, V3 } from "../style/kit";
import { Glow } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const opA: Look = { skin: "#f2c894", body: "#1d4a9a", outfit: "shirt", shirt: "#1d4a9a", hair: "short", hairColor: "#2a1a12", shoe: "#101828" };
const opB: Look = { skin: "#8a5a3a", body: "#c8a21d", outfit: "shirt", shirt: "#c8a21d", hair: "short", hairColor: "#14141c", shoe: "#f5f7fa" };
const opC: Look = { skin: "#d9a06a", body: "#14663a", outfit: "shirt", shirt: "#14663a", hair: "long", hairColor: "#3a1a0a", shoe: "#101828" };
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
    for (const l of lines) { let s = l.s ?? 92; c.font = `900 ${s}px Inter, Arial`; const tw = c.measureText(l.t).width; if (tw > W - 48) { s = Math.floor(s * (W - 48) / tw); c.font = `900 ${s}px Inter, Arial`; } c.fillStyle = l.c ?? "#f5f7fa"; c.fillText(l.t, W / 2, y + (l.s ?? 92) / 2); y += l.s ?? 92; }
  }} />
);
const Strip: React.FC<{ text: string; bg: string; fg: string; frame: string }> = ({ text, bg, fg, frame }) => (
  <CanvasPlane p={[0, 0, 0]} s={[9.2, 1.1]} px={[1280, 140]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    let fs = 92; c.font = `900 ${fs}px Inter, Arial`;
    const tw = c.measureText(text).width; if (tw > W - 56) { fs = Math.floor(fs * (W - 56) / tw); c.font = `900 ${fs}px Inter, Arial`; }
    c.fillStyle = fg; c.fillText(text, W / 2, H / 2 + 2);
  }} />
);
/* Dusk sky, castle-town ground, maple trees */
const Sky: React.FC<{ t: number }> = ({ t }) => (<>
  <Stars p={[0, 11, -12]} s={[30, 12]} t={t} />
  <Ball p={[-7.5, 10.5, -11]} r={1.0} color="#f5f0d8" />
  <Glow p={[-7.5, 10.5, -10.5]} r={2.3} color="#ffe9c4" o={0.4} />
  <Box p={[0, -1.5, -4]} s={[32, 0.5, 15]} color="#24351f" line={0} />
  <Box p={[0, -1.22, -2]} s={[32, 0.08, 0.4]} color="#c8102e" line={0} />
  {[-8, -5, 5, 8].map((x, i) => (
    <group key={i}>
      <Cyl p={[x, 0.2, -8]} rt={0.14} h={2.4} color="#3a2a18" line={1} />
      <Ball p={[x, 1.9, -8]} r={1.15} color={i % 2 ? "#a81e2e" : "#c8352a"} s={[1, 1.25, 1]} />
    </group>
  ))}
  {/* falling maple leaves, deterministic */}
  {Array.from({ length: 14 }, (_, i) => {
    const k = ((t * 0.14 + i / 14) % 1);
    return <Box key={i} p={[-6 + (i * 0.97) % 12 + Math.sin(t * 1.3 + i) * 0.4, 9.5 - k * 10, -5.5 - (i % 3)]} s={[0.34, 0.34, 0.05]} color={i % 2 ? "#e0483a" : "#f07840"} line={0} rot={[t * 1.1 + i, t * 0.7 + i, 0.6]} />;
  })}
</>);
/* Giant four-leaf clover hero: heart leaves, stem, gold rim glow */
const Clover: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.2) * 0.14, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.45) * 0.16, Math.sin(t * 0.6) * 0.04]}>
    {[[-0.95, 0.95], [0.95, 0.95], [-0.95, -0.85], [0.95, -0.85]].map(([x, y], i) => (
      <group key={i}>
        <Ball p={[x, y, 0]} r={1.05} color={i % 2 ? "#14663a" : "#1d7a44"} s={[1, 1.15, 0.42]} />
        <Ball p={[x * 0.92, y + 0.28, 0.4]} r={0.42} color="#38d97a" s={[1, 1, 0.3]} />
      </group>
    ))}
    <Cyl p={[0.35, -2.5, -0.1]} rt={0.16} rb={0.22} h={2.4} color="#0f4a2a" line={1} rot={[0, 0, 0.28]} />
    <Ball p={[0, 0.05, 0.45]} r={0.34} color="#ffd36a" />
    <Glow p={[0, 0.2, 0.8]} r={2.6} color="#38d97a" o={0.4} />
  </group>
);
/* Generic wizard hero: robe, hat, staff with orb, spell book */
const Wizard: React.FC<{ p: V3; s?: number; t: number; robe?: string }> = ({ p, s = 1, t, robe = "#23232c" }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.6) * 0.07, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.5) * 0.12, 0]}>
    <Cyl p={[0, 1.15, 0]} rt={0.62} rb={1.25} h={2.3} color={robe} line={2} />
    <Box p={[0, 1.55, 0.62]} s={[0.9, 0.22, 0.1]} color="#c9a227" line={1} />
    <Ball p={[0, 2.85, 0]} r={0.62} color="#f2c894" />
    <Cyl p={[0, 3.35, 0]} rt={1.05} rb={1.05} h={0.16} color={robe} line={2} />
    <Cyl p={[0, 4.05, 0]} rt={0.08} rb={0.72} h={1.35} color={robe} line={2} rot={[0, 0, 0.14]} />
    <Ball p={[0.28, 4.78, 0]} r={0.17} color="#ffd36a" />
    <Cyl p={[1.35, 1.9, 0.25]} rt={0.09} h={3.6} color="#5a3a1a" line={1} rot={[0, 0, -0.08]} />
    <Ball p={[1.5, 3.85, 0.25]} r={0.42} color="#8ae8ff" />
    <Glow p={[1.5, 3.85, 0.7]} r={1.2} color="#8ae8ff" o={0.5} />
    <group position={[-1.25, 1.7, 0.45]} rotation={[0.2, 0.4 + Math.sin(t * 0.9) * 0.1, 0]}>
      <Box p={[0, 0, 0]} s={[1.05, 1.4, 0.24]} color="#101828" line={2} />
      <Box p={[0, 0, 0.14]} s={[0.85, 1.2, 0.05]} color="#f5f0d8" line={0} />
      <Ball p={[0, 0.18, 0.2]} r={0.2} color="#1d7a44" s={[1, 1, 0.35]} />
    </group>
  </group>
);
/* Castle town silhouette with lit windows + pagoda roofs */
const Castle: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 1.6, 0]} s={[3.4, 3.2, 2.4]} color="#e8ddc8" line={2} />
    <Box p={[0, 3.45, 0]} s={[4.3, 0.5, 3.1]} color="#2a3444" line={2} />
    <Box p={[0, 4.35, 0]} s={[2.6, 1.5, 2.0]} color="#e8ddc8" line={2} />
    <Box p={[0, 5.35, 0]} s={[3.5, 0.45, 2.7]} color="#2a3444" line={2} />
    <Cyl p={[0, 6.1, 0]} rt={0.06} h={1.1} color="#c9a227" line={1} />
    <Ball p={[0, 6.72, 0]} r={0.17} color={Math.floor(t * 2) % 2 ? "#ffd36a" : "#c9a227"} />
    {[-2.9, 2.9].map((x, i) => (
      <group key={i}>
        <Box p={[x, 1.0, 0.3]} s={[1.9, 2.0, 1.9]} color="#d8cbb0" line={2} />
        <Box p={[x, 2.2, 0.3]} s={[2.5, 0.42, 2.5]} color="#2a3444" line={2} />
      </group>
    ))}
    {[-1.1, 0, 1.1].map((x, i) => <Box key={i} p={[x, 1.9, 1.24]} s={[0.5, 0.75, 0.07]} color="#ffd36a" line={0} />)}
    {[-0.6, 0.6].map((x, i) => <Box key={i} p={[x, 4.35, 1.04]} s={[0.45, 0.65, 0.07]} color="#ffd36a" line={0} />)}
    <Box p={[0, 0.55, 1.24]} s={[0.95, 1.1, 0.08]} color="#3a2a18" line={1} />
  </group>
);
/* Manga volume stack hero */
const MangaStack: React.FC<{ p: V3; t: number }> = ({ p, t }) => (
  <group position={p}>
    {[0, 1, 2, 3, 4].map((i) => (
      <group key={i} position={[Math.sin(i * 2.1) * 0.22, i * 0.62, 0]} rotation={[0, Math.sin(t * 0.5 + i) * 0.05 + (i - 2) * 0.07, 0]}>
        <Box p={[0, 0.3, 0]} s={[2.9, 0.58, 2.1]} color={["#14663a", "#101828", "#c8102e", "#1d4a9a", "#23232c"][i]} line={2} />
        <Box p={[0.12, 0.3, 1.06]} s={[2.5, 0.4, 0.05]} color="#f5f0d8" line={0} />
        <Ball p={[-0.85, 0.3, 1.1]} r={0.17} color="#1d7a44" s={[1, 1, 0.35]} />
      </group>
    ))}
    <Glow p={[0, 3.6, 1]} r={1.7} color="#ffd36a" o={0.4} />
  </group>
);
/* S1 0-10.95 HOOK: ending announced */
const K1: Key[] = [{ t: 0, pos: [0, 4.8, 16.5], look: [0, 4.9, -6], fov: 60 }, { t: 10.95, pos: [0, 4.4, 13.4], look: [0, 4.9, -6], fov: 56 }];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 3.15, 3.65, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [3.25, 0.1], [9.35, 0.09]]} /><Lights warm="#ffe9c4" /><Sky t={t} />
    <Clover p={[0, 6.0, -6.4]} s={1.65} t={t} />
    <Wizard p={[-4.3, -1.15, -4.2]} s={1.35} t={t} />
    <Wizard p={[4.4, -1.15, -4.4]} s={1.25} t={t} robe="#14663a" />
    <Person p={[-6.1, -1.15, -3.2]} h={3.6} look={opB} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Person p={[6.2, -1.15, -3.2]} h={3.6} look={opC} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [-1, 0.4], lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#08140c" frame="#38d97a" lines={[{ t: "BLACK CLOVER", s: 128, c: "#f5f7fa" }, { t: "IS ENDING", s: 128, c: "#ffd36a" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="FINAL SEASON ANNOUNCED · DEC 26" bg="#0a2018" fg="#8affc0" frame="#38d97a" /></group> : null}
  </>);
};
/* S2 10.95-17.82 countdown after finale */
const K2: Key[] = [{ t: 10.95, pos: [-1.4, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 17.82, pos: [0.8, 4.4, 14.6], look: [0, 4.9, -6], fov: 56 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 15.25, 15.75, Easing.out(Easing.back(1.8)));
  const tick = Math.floor(t * 2) % 2;
  return (<>
    <Cam t={t} keys={K2} impacts={[[11.1, 0.09], [13.1, 0.1], [15.35, 0.1]]} /><Lights warm="#ffe9c4" /><Sky t={t} />
    <Castle p={[0, -1.15, -6.6]} s={1.3} t={t} />
    <group position={[0, 7.6, -5.2]}>
      <Cyl p={[0, 0, 0]} rt={1.55} h={0.4} color="#f5f0d8" line={2} rot={[Math.PI / 2, 0, 0]} />
      <Box p={[0, 0.45, 0.24]} s={[0.16, 1.0, 0.08]} color="#101828" line={0} rot={[0, 0, -t * 0.9]} />
      <Box p={[0.3, 0, 0.24]} s={[0.85, 0.14, 0.08]} color="#c8102e" line={0} rot={[0, 0, t * 0.35]} />
      <Ball p={[0, 0, 0.28]} r={0.18} color="#ffd36a" />
      <Glow p={[0, 0, 0.8]} r={1.6} color={tick ? "#ffd36a" : "#ff9a3a"} o={0.45} />
    </group>
    <Wizard p={[-4.6, -1.15, -4]} s={1.3} t={t} robe="#1d4a9a" />
    <Person p={[5.2, -1.15, -3.3]} h={3.8} look={opA} f={f} shadow pose={{ mood: "shock", arms: "head", lookX: -0.5, nerv: 0.35 }} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#140a10" frame="#ffd36a" lines={[{ t: "EPISODE 13 AIRED", s: 96, c: "#ffd36a" }, { t: "THEN: FINAL SEASON", s: 80, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="A COUNTDOWN FANS DIDN'T EXPECT" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S3 17.82-28.75 teaser visual + Lucius design */
const K3: Key[] = [{ t: 17.82, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 28.75, pos: [0, 4.3, 14.2], look: [0, 4.9, -6], fov: 55 }];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 25.51, 26.01, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[18, 0.1], [21.9, 0.09], [25.6, 0.1]]} /><Lights warm="#ffd9c4" /><Sky t={t} />
    <Castle p={[-2.8, -1.15, -7]} s={1.4} t={t} />
    <Wizard p={[2.2, -1.15, -4.4]} s={1.55} t={t} robe="#f5f0d8" />
    <Cyl p={[4.5, 0.6, -4.2]} rt={0.07} h={3.4} color="#8a94a4" line={1} rot={[0, 0, 0.1]} />
    <Box p={[4.32, 2.35, -4.2]} s={[0.14, 1.5, 0.5]} color="#d8dee8" line={1} rot={[0, 0, 0.1]} />
    <Wizard p={[5.9, -1.15, -5.4]} s={1.2} t={t} robe="#3a1a4a" />
    <Person p={[-5.8, -1.15, -3.3]} h={3.7} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#1a0c08" frame="#e0483a" lines={[{ t: "LAND OF THE SUN", s: 104, c: "#ffb08a" }, { t: "TEASER VISUAL · MAPLE LEAVES", s: 62, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="LUCIUS DESIGN REVEALED" bg="#160a24" fg="#d8a8ff" frame="#9a5aff" /></group> : null}
  </>);
};
/* S4 28.75-38.36 season 3, last, 170 then 13 */
const K4: Key[] = [{ t: 28.75, pos: [1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 38.36, pos: [0, 4.4, 14.4], look: [0, 4.9, -6], fov: 56 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 34.0, 34.5, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[28.9, 0.1], [32.7, 0.09], [34.1, 0.1]]} /><Lights warm="#ffe9c4" /><Sky t={t} />
    <Clover p={[-3.0, 5.6, -6.2]} s={1.4} t={t} />
    {[0, 1, 2].map((i) => (
      <group key={i} position={[0.3 + i * 1.7, 2.2 + i * 1.15, -5.6]} rotation={[0, Math.sin(t * 0.6 + i) * 0.1, 0]}>
        <Box p={[0, 0, 0]} s={[1.55, 2.1, 0.5]} color={i === 2 ? "#c9a227" : "#23232c"} line={2} />
        <Box p={[0, 0.35, 0.28]} s={[1.15, 0.85, 0.06]} color="#f5f0d8" line={0} />
        <Ball p={[0, -0.55, 0.3]} r={0.26} color={i === 2 ? "#101828" : "#38d97a"} s={[1, 1, 0.35]} />
      </group>
    ))}
    <Wizard p={[-4.8, -1.15, -4]} s={1.35} t={t} />
    <Person p={[5.6, -1.15, -3.3]} h={3.8} look={opB} f={f} shadow pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [-1, 0.4], lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#08140c" frame="#ffd36a" lines={[{ t: "SEASON 3", s: 132, c: "#ffd36a" }, { t: "AND THE LAST ONE", s: 80, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="170 EPISODES, THEN 13 MORE" bg="#0a2018" fg="#8affc0" frame="#38d97a" /></group> : null}
  </>);
};
/* S5 38.36-48.38 final phase, no date/count */
const K5: Key[] = [{ t: 38.36, pos: [-1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 48.38, pos: [0.4, 4.4, 14.4], look: [0, 4.9, -6], fov: 56 }];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 43.45, 43.95, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[38.5, 0.09], [41.3, 0.1], [43.55, 0.1], [46.5, 0.09]]} /><Lights warm="#cfe8ff" /><Sky t={t} />
    <group position={[0, 3.6, -5.8]} rotation={[0, Math.sin(t * 0.5) * 0.08, 0]}>
      <Box p={[0, 0, 0]} s={[4.6, 5.6, 0.3]} color="#f5f0d8" line={2} />
      <Box p={[0, 2.25, 0.18]} s={[4.6, 1.1, 0.08]} color="#c8102e" line={0} />
      {[-1.5, -0.5, 0.5, 1.5].map((x) => [1.2, 0.2, -0.8, -1.8].map((y, j) => (
        <Box key={`${x}${j}`} p={[x, y, 0.18]} s={[0.78, 0.78, 0.06]} color={j % 2 ? "#d8cbb0" : "#e8ddc8"} line={1} />
      )))}
      <Box p={[0, 0.2, 0.3]} s={[3.6, 0.28, 0.08]} color="#c8102e" line={0} rot={[0, 0, 0.62]} />
      <Box p={[0, 0.2, 0.3]} s={[3.6, 0.28, 0.08]} color="#c8102e" line={0} rot={[0, 0, -0.62]} />
    </group>
    <Wizard p={[-4.7, -1.15, -4]} s={1.35} t={t} robe="#14663a" />
    <Wizard p={[4.8, -1.15, -4.2]} s={1.3} t={t} robe="#3a1a4a" />
    <Person p={[-6.2, -1.15, -3.2]} h={3.6} look={opA} f={f} shadow pose={{ mood: "worry", arms: "head", lookX: 0.5, nerv: 0.35 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#160a10" frame="#ff5a4a" lines={[{ t: "NO RELEASE DATE", s: 104, c: "#ff9a8a" }, { t: "NO EPISODE COUNT EITHER", s: 68, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="THE CATCH FANS KEEP ASKING" bg="#2a0e14" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S6 48.38-58.96 manga ended ch392, ~60 left */
const K6: Key[] = [{ t: 48.38, pos: [0, 4.8, 17.6], look: [0, 4.9, -6], fov: 60 }, { t: 58.96, pos: [0, 4.3, 13.8], look: [0, 5, -6], fov: 55 }];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 56.78, 57.28, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[48.55, 0.1], [50.3, 0.1], [54.6, 0.12], [56.9, 0.1]]} /><Lights warm="#ffe9c4" /><Sky t={t} />
    <group position={[-2.6, -1.15, -5.6]} scale={[1.45,1.45,1.45]}><MangaStack p={[0, 0, 0]} t={t} /></group>
    <Clover p={[3.4, 5.8, -6.4]} s={1.35} t={t} />
    <Wizard p={[4.6, -1.15, -4]} s={1.4} t={t} />
    <Person p={[-5.7, -1.15, -3.3]} h={3.9} look={opB} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#08140c" frame="#38d97a" lines={[{ t: "CHAPTER 392", s: 124, c: "#8affc0" }, { t: "MANGA ENDED MAY 1, 2026", s: 66, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="~60 CHAPTERS STILL TO ADAPT" bg="#0a2018" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S7 58.96-66.60 one job: land the ending */
const K7: Key[] = [{ t: 58.96, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 66.6, pos: [0, 4.3, 14], look: [0, 4.9, -6], fov: 55 }];
const S7 = ({ t, f }: Ctx) => {
  const qK = seg(t, 63.72, 64.22, Easing.out(Easing.back(1.8)));
  const brandK = seg(t, 65.55, 66.05, Easing.out(Easing.back(1.7)));
  const drop = seg(t, 59.4, 63.4, Easing.inOut(Easing.cubic));
  return (<>
    <Cam t={t} keys={K7} impacts={[[59.1, 0.1], [60.75, 0.1], [63.85, 0.09]]} /><Lights warm="#ffe9c4" /><Sky t={t} />
    <group position={[0, 0.4, -5.8]}>
      <Cyl p={[0, -1.15, 0]} rt={3.1} h={0.35} color="#23232c" line={2} />
      <Cyl p={[0, -0.92, 0]} rt={2.3} h={0.14} color="#c8102e" line={0} />
      <Cyl p={[0, -0.82, 0]} rt={1.45} h={0.14} color="#f5f0d8" line={0} />
      <Cyl p={[0, -0.72, 0]} rt={0.65} h={0.14} color="#ffd36a" line={0} />
    </group>
    <group position={[0, 8.6 - drop * 6.9, -5.8]} rotation={[0, Math.sin(t * 0.8) * 0.25, 0]}>
      <Clover p={[0, 0, 0]} s={1.05} t={t} />
    </group>
    <Wizard p={[-4.7, -1.15, -4]} s={1.4} t={t} />
    <Wizard p={[4.8, -1.15, -4.2]} s={1.3} t={t} robe="#14663a" />
    <Person p={[6.2, -1.15, -3.2]} h={3.7} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#08140c" frame="#ffd36a" lines={[{ t: "ONE JOB:", s: 112, c: "#ffd36a" }, { t: "LAND THE ENDING", s: 92, c: "#f5f7fa" }]} />
    {qK > 0.02 && t < 65.55 ? <group position={[0, 8.5, -3.2]} scale={[qK, qK, 1]}><Strip text="STICK IT, OR RUSH IT?" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[brandK, brandK, 1]}><Strip text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 10.95, 17.82, 28.75, 38.36, 48.38, 58.96, 66.6];
export const TdnV133: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#06140c">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#140a10" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#1a0c08" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#06140c" trans="zoom">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#160a10" trans="whip">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#06140c" trans="flash">{(c) => <S6 {...c} />}</Scene>
    <Scene start={CUTS[6]} end={CUTS[7]} bg="#0a0618" trans="zoom">{(c) => <S7 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(120,255,180,.05)" />
    <Captions />
  </AbsoluteFill>);
};
