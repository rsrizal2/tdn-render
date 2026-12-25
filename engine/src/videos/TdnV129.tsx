// TDN #129 — 6H 20M Christmas Eve ISS spacewalk, stuck ammonia pump (24 Dec 2026)
// Sources NASA 24 Dec, Spaceflight Now 24 Dec, AFP/Phys.org, The Times. Generic astronauts, no logos/likeness. NASA: urgent/contingency, NOT emergency.
// 720x1280 30fps native, 2026 frames, 67.53s.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Glow } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const suitA: Look = { skin: "#f2c894", body: "#f5f7fa", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#2a1a12", shoe: "#c8102e" };
const suitB: Look = { skin: "#d9a06a", body: "#e8eef8", outfit: "shirt", shirt: "#e8eef8", hair: "short", hairColor: "#14141c", shoe: "#1d4a7a" };
const crew: Look = { skin: "#8a5a3a", body: "#1d6a8a", outfit: "shirt", shirt: "#1d6a8a", hair: "short", hairColor: "#14141c", shoe: "#f5f7fa" };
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
  <CanvasPlane p={[0, 0, 0]} s={[12.6, 1.35]} px={[1280, 140]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    let fs = 92; c.font = `900 ${fs}px Inter, Arial`;
    const tw = c.measureText(text).width; if (tw > W - 56) { fs = Math.floor(fs * (W - 56) / tw); c.font = `900 ${fs}px Inter, Arial`; }
    c.fillStyle = fg; c.fillText(text, W / 2, H / 2 + 2);
  }} />
);
/* Space backdrop: stars, Earth limb low, truss backbone */
const Space: React.FC<{ t: number; dark?: number }> = ({ t, dark = 0 }) => (<>
  <Stars p={[0, 11, -12]} s={[30, 12]} t={t} />
  <Ball p={[0, -13.5, -13]} r={11} color="#1d6ac8" />
  <Ball p={[-4, -6.2, -12.4]} r={2.6} color="#38d9a9" s={[1.6, 0.55, 0.4]} />
  <Ball p={[5, -6.8, -12.4]} r={2.2} color="#f5f7fa" s={[1.8, 0.45, 0.4]} />
  <Glow p={[0, -4.5, -11]} r={9} color="#4aa8ff" o={0.35 - dark * 0.15} />
  <Box p={[0, 1.2, -9.5]} s={[26, 0.45, 0.45]} color="#8a96b8" line={1} />
  {[-10, -6, -2, 2, 6, 10].map((x, i) => <Box key={i} p={[x, 1.2, -9.5]} s={[0.35, 1.6, 0.35]} color="#6a7698" line={1} rot={[0, 0, i % 2 ? 0.6 : -0.6]} />)}
</>);
/* ISS hero: modules + solar wings */
const ISS: React.FC<{ p: V3; s?: number; t: number; darkMods?: number }> = ({ p, s = 1, t, darkMods = 0 }) => (
  <group position={[p[0], p[1] + Math.sin(t * 0.8) * 0.12, p[2]]} rotation={[0, Math.sin(t * 0.5) * 0.06, 0]} scale={[s, s, s]}>
    <Cyl p={[0, 0, 0]} rt={1.15} h={7.5} color="#e8eef8" line={2} rot={[0, 0, Math.PI / 2]} />
    <Cyl p={[-2.2, 0, 0.4]} rt={0.95} h={3.4} color="#c8d4e8" line={2} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[2.4, 0.9, 0]} rt={0.8} h={3} color="#d8e2f2" line={2} />
    {[-3, -1, 1, 3].map((x, i) => <Box key={i} p={[x, 0.55, 1.05]} s={[0.7, 0.5, 0.15]} color={i < darkMods ? "#2a3448" : "#ffd36a"} line={1} />)}
    {[-1, 1].map((side, i) => (
      <group key={i}>
        <Box p={[side * 5.2, 1.8, -0.4]} s={[4.6, 0.18, 0.3]} color="#8a96b8" line={1} />
        {[-1.6, 0, 1.6].map((dx, j) => (
          <group key={j}>
            <Box p={[side * 5.2 + dx, 3.4, -0.4]} s={[1.45, 3, 0.14]} color="#1d3a8a" line={2} />
            <Box p={[side * 5.2 + dx, 3.4, -0.3]} s={[1.45, 0.14, 0.06]} color="#8ae8ff" line={0} />
            <Box p={[side * 5.2 + dx, 0.2, -0.4]} s={[1.45, 3, 0.14]} color="#162e6e" line={2} />
          </group>
        ))}
      </group>
    ))}
    <Cyl p={[0, -1.7, 0]} rt={0.5} h={1.6} color="#f5f7fa" line={2} />
  </group>
);
/* 780-lb ammonia pump module hero: panelled box, pipes, connectors, clamp */
const Pump: React.FC<{ p: V3; s?: number; t: number; linesOff?: number; elecOff?: number; clampGlow?: number }> = ({ p, s = 1, t, linesOff = 0, elecOff = 0, clampGlow = 0 }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.1) * 0.1, p[2]]} rotation={[0, Math.sin(t * 0.6) * 0.07, 0]} scale={[s, s, s]}>
    <Box p={[0, 0, 0]} s={[4.6, 3.6, 2.2]} color="#d8dee8" line={2} />
    <Box p={[0, 1.1, 1.12]} s={[4.2, 1.1, 0.1]} color="#b8c4d8" line={1} />
    <Box p={[-1.2, -0.7, 1.12]} s={[1.9, 1.7, 0.1]} color="#8a96b8" line={1} />
    <Cyl p={[1.25, -0.7, 1.2]} rt={0.72} h={0.25} color="#2a3448" line={2} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[1.25, -0.7, 1.36]} rt={0.4} h={0.12} color="#ff5a4a" line={0} rot={[Math.PI / 2, 0, 0]} />
    {[-1.8, -0.6, 0.6, 1.8].map((x, i) => (
      <group key={i}>
        <Cyl p={[x, 2.3, 0]} rt={i === 3 ? 0.2 : 0.42} h={i < linesOff ? 0.5 : 1.7} color={i < linesOff ? "#38d9a9" : "#4aa8ff"} line={2} />
        <Cyl p={[x, i < linesOff ? 2.65 : 3.25, 0]} rt={i === 3 ? 0.34 : 0.58} h={0.4} color="#c9a227" line={2} />
      </group>
    ))}
    {[-1.6, -0.8, 0, 0.8, 1.6].map((x, i) => (
      <Box key={i} p={[x, -2.05, 0.5]} s={[0.45, i < elecOff ? 0.35 : 0.9, 0.45]} color={i < elecOff ? "#38d9a9" : "#ffd36a"} line={1} />
    ))}
    <Box p={[1.8, 2.75, 0.55]} s={[0.85, 0.5, 0.5]} color="#c8102e" line={2} rot={[0, 0, 0.3]} />
    {clampGlow > 0.05 ? <Glow p={[1.8, 2.75, 1]} r={1.5 * clampGlow} color="#ff5a4a" o={0.6 * clampGlow} /> : null}
    {[-2.5, 2.5].map((x, i) => <Box key={i} p={[x, -1.4, 0]} s={[0.35, 1.4, 1.4]} color="#6a7698" line={1} />)}
  </group>
);
const Astro: React.FC<{ p: V3; h?: number; look: Look; f: number; t: number; pose: any; stripe?: string }> = ({ p, h = 4, look, f, t, pose, stripe = "#c8102e" }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.4 + p[0]) * 0.18, p[2]]} rotation={[0, 0, Math.sin(t * 0.9 + p[0]) * 0.06]}>
    <Box p={[0, h * 0.62, -0.55]} s={[h * 0.42, h * 0.55, 0.5]} color="#e8eef8" line={2} />
    <Box p={[0, h * 0.78, -0.85]} s={[h * 0.3, 0.22, 0.12]} color={stripe} line={1} />
    <Person p={[0, 0, 0]} h={h} look={look} f={f} shadow={false} pose={pose} />
    <Ball p={[0, h * 0.86, -0.08]} r={h * 0.19} color="#bfe8ff" />
    <Ball p={[0, h * 0.86, 0.18]} r={h * 0.125} color="#1d3a5a" s={[1, 0.85, 0.55]} />
    <Glow p={[h * 0.22, h * 0.92, 0.4]} r={0.55} color="#ffe9c4" o={0.55} />
  </group>
);
const Tree: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[0, 0.4, 0]} rt={0.22} h={0.8} color="#5a3a1e" line={1} />
    {[1.5, 2.5, 3.4].map((y, i) => <Cyl key={i} p={[0, y, 0]} rt={0.15} rb={1.7 - i * 0.45} h={1.7} color="#14663a" line={1} />)}
    {[-0.9, 0.7, -0.4, 0.5, 0].map((x, i) => <Ball key={i} p={[x, 1.4 + i * 0.55, 0.75]} r={0.17} color={["#ff5a4a", "#ffd36a", "#8ae8ff", "#ff5a4a", "#ffd36a"][i]} />)}
    <Glow p={[0, 4.5, 0.4]} r={0.8 + Math.sin(t * 3) * 0.15} color="#ffd36a" o={0.6} />
  </group>
);

/* S1 0-4.37 HOOK */
const K1: Key[] = [{ t: 0, pos: [0, 4.8, 16.5], look: [0, 4.9, -6], fov: 60 }, { t: 4.37, pos: [0, 4.4, 13.6], look: [0, 4.9, -6], fov: 57 }];
const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [1.5, 0.09], [2.3, 0.09]]} /><Lights warm="#ffe9c4" /><Space t={t} />
  <ISS p={[0, 4.6, -6.4]} s={1.05} t={t} />
  <Astro p={[-4.6, 0.6, -4]} h={4.3} look={suitA} f={f} t={t} pose={{ mood: "shock", arms: "up", lookX: 0.4 }} />
  <Astro p={[4.6, 0.6, -4]} h={4.3} look={suitB} f={f} t={t} stripe="#1d4a7a" pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [1, 0.4], lookX: -0.4 }} />
  <Tree p={[6.3, 6.8, -7]} s={0.75} t={t} />
  <Glow p={[0, 4.8, -7]} r={5} color="#4aa8ff" o={0.3} />
  <Board p={[0, 12.6, -10.2]} w={13.8} bg="#0a1428" frame="#ff5a4a" lines={[{ t: "6H 20M", s: 165, c: "#ffd36a" }, { t: "CHRISTMAS EVE · ISS", s: 82, c: "#f5f7fa" }]} />
</>);
/* S2 4.37-12.56 exit, pump target */
const K2: Key[] = [{ t: 4.37, pos: [-1.4, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 12.56, pos: [0.6, 4.4, 14.8], look: [0, 4.9, -6], fov: 56 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 8.6, 9.1, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[4.5, 0.09], [8.7, 0.1], [11, 0.08]]} /><Lights warm="#ffe9c4" /><Space t={t} />
    <ISS p={[-3.8, 5.4, -7.6]} s={0.82} t={t} />
    <Pump p={[3.6, 4.2, -5.8]} s={0.95} t={t} />
    <Astro p={[-4.9, 0.4, -4]} h={4.1} look={suitA} f={f} t={t} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [1, 0.35], lookX: 0.5 }} />
    <Astro p={[0.4, 0.2, -3.8]} h={4.1} look={suitB} f={f} t={t} stripe="#1d4a7a" pose={{ mood: "worry", arms: "up", lookX: 0.3, nerv: 0.3 }} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#0a1428" frame="#8ae8ff" lines={[{ t: "MENON + KUTRYK", s: 108, c: "#f5f7fa" }, { t: "OUT AT 7:22 AM EST", s: 78, c: "#ffd36a" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="FAILED AMMONIA PUMP" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S3 12.56-22.05 Loop B down, 3/19 dark */
const K3: Key[] = [{ t: 12.56, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 22.05, pos: [0, 4.3, 14.6], look: [0, 4.9, -6], fov: 56 }];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 18.4, 18.9, Easing.out(Easing.back(1.8)));
  const dark = Math.floor(seg(t, 16, 20) * 3.99);
  return (<>
    <Cam t={t} keys={K3} impacts={[[12.7, 0.1], [15.5, 0.09], [18.5, 0.1], [20.5, 0.08]]} /><Lights warm="#cfe8ff" /><Space t={t} dark={0.6} />
    <ISS p={[0, 4.7, -6.4]} s={1.08} t={t} darkMods={dark} />
    <Pump p={[4.9, 1.2, -5.2]} s={0.62} t={t} clampGlow={0.7} />
    <Astro p={[-5, 0.4, -4]} h={4} look={suitA} f={f} t={t} pose={{ mood: "worry", arms: "head", lookX: 0.4, nerv: 0.5 }} />
    <Glow p={[0, 4.8, -7]} r={4.6} color="#ff5a4a" o={0.26} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#160a10" frame="#ff5a4a" lines={[{ t: "LOOP B SHUT DOWN", s: 104, c: "#ff9a8a" }, { t: "DEC 21 · ONE LOOP LEFT", s: 74, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="3 OF 19 MODULES POWERED DOWN" bg="#101828" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S4 22.05-29.99 crew safe, 780lb */
const K4: Key[] = [{ t: 22.05, pos: [1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 29.99, pos: [0, 4.4, 14.8], look: [0, 4.9, -6], fov: 56 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 26.2, 26.7, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[22.2, 0.09], [26.3, 0.11], [28.5, 0.08]]} /><Lights warm="#ffe9c4" /><Space t={t} />
    <Pump p={[0, 4.5, -6]} s={1.28} t={t} />
    {[-6, -3.6, 3.6, 6].map((x, i) => <Person key={i} p={[x, 0.9, -4.4]} h={3.5} look={crew} f={f} shadow={false} pose={{ mood: "deadpan", arms: i % 2 ? "up" : "point", armK: 0.8, armR: [1, 0.3], lookX: x < 0 ? 0.4 : -0.4 }} />)}
    <Astro p={[-5.2, 5.6, -4.6]} h={3.6} look={suitA} f={f} t={t} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [1, 0.2], lookX: 0.5 }} />
    <Astro p={[5.2, 5.6, -4.6]} h={3.6} look={suitB} f={f} t={t} stripe="#1d4a7a" pose={{ mood: "deadpan", arms: "up", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#0a2018" frame="#38d9a9" lines={[{ t: "ALL 7 CREW SAFE", s: 108, c: "#38d9a9" }, { t: "BACKUP MUST COME BACK", s: 72, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="780-POUND PUMP" bg="#2a0e14" fg="#ffd36a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S5 29.99-38.06 disconnect plan, 287th */
const K5: Key[] = [{ t: 29.99, pos: [-1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 38.06, pos: [0.4, 4.4, 14.8], look: [0, 4.9, -6], fov: 56 }];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 34.8, 35.3, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[30.1, 0.09], [32.5, 0.08], [34.9, 0.11], [37, 0.08]]} /><Lights warm="#cfe8ff" /><Space t={t} />
    <Pump p={[0, 4.4, -6]} s={1.22} t={t} />
    <Astro p={[-4.8, 0.8, -4]} h={4.2} look={suitA} f={f} t={t} pose={{ mood: "deadpan", arms: "point", armK: 0.95, armR: [1, 0.6], lookX: 0.5 }} />
    <Astro p={[4.8, 0.8, -4]} h={4.2} look={suitB} f={f} t={t} stripe="#1d4a7a" pose={{ mood: "worry", arms: "point", armK: 0.95, armR: [1, 0.6], lookX: -0.5, nerv: 0.3 }} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#0a1428" frame="#8ae8ff" lines={[{ t: "4 AMMONIA LINES", s: 104, c: "#8ae8ff" }, { t: "5 ELECTRICAL CONNECTORS", s: 68, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="287TH SPACEWALK EVER" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S6 38.06-44.79 progress then clamp */
const K6: Key[] = [{ t: 38.06, pos: [0, 4.8, 17.6], look: [0, 4.9, -6], fov: 60 }, { t: 44.79, pos: [1.6, 4.6, 13.8], look: [0.8, 5.2, -6], fov: 55 }];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 42.8, 43.3, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[38.2, 0.09], [40.5, 0.08], [42.9, 0.12]]} /><Lights warm="#ffe9c4" /><Space t={t} />
    <Pump p={[0, 4.4, -6]} s={1.25} t={t} linesOff={2} elecOff={3} clampGlow={seg(t, 42.6, 43.4)} />
    <Astro p={[-4.8, 0.8, -4]} h={4.2} look={suitA} f={f} t={t} pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Astro p={[4.8, 0.8, -4]} h={4.2} look={suitB} f={f} t={t} stripe="#1d4a7a" pose={{ mood: "worry", arms: "head", lookX: -0.5, nerv: 0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#0a2018" frame="#38d9a9" lines={[{ t: "2 OF 4 LINES OFF", s: 104, c: "#38d9a9" }, { t: "3 OF 5 CONNECTORS OFF", s: 70, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="THEN: ONE STUCK CLAMP" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S7 44.79-54.28 wrench/crowbar fail, payoff */
const K7: Key[] = [{ t: 44.79, pos: [-1.4, 4.8, 17.4], look: [0, 4.9, -6], fov: 60 }, { t: 54.28, pos: [0, 4.4, 14.4], look: [0, 4.9, -6], fov: 56 }];
const S7 = ({ t, f }: Ctx) => {
  const swing = Math.sin((t - 44.79) * 5.2) * 0.55;
  const bK = seg(t, 49.7, 50.2, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[45.5, 0.1], [47, 0.1], [48.6, 0.12], [50, 0.1], [52.5, 0.08]]} /><Lights warm="#ffe9c4" /><Space t={t} />
    <Pump p={[0, 4.4, -6]} s={1.25} t={t} linesOff={2} elecOff={3} clampGlow={1} />
    <group position={[3.4, 7.6, -4.6]} rotation={[0, 0, -0.7 + swing]}>
      <Cyl p={[0, 0.9, 0]} rt={0.14} h={2.1} color="#8a96b8" line={2} />
      <Cyl p={[0, 2.05, 0]} rt={0.42} h={0.35} color="#c9a227" line={2} rot={[Math.PI / 2, 0, 0]} />
    </group>
    <group position={[-3.6, 7.4, -4.6]} rotation={[0, 0, 0.8 - swing]}>
      <Cyl p={[0, 0.9, 0]} rt={0.13} h={2.3} color="#c8102e" line={2} />
      <Box p={[0.35, 2.05, 0]} s={[0.85, 0.24, 0.24]} color="#c8102e" line={1} rot={[0, 0, -0.6]} />
    </group>
    <Astro p={[-4.9, 0.6, -4]} h={4.2} look={suitA} f={f} t={t} pose={{ mood: "shock", arms: "up", lookX: 0.5, nerv: 0.4 }} />
    <Astro p={[4.9, 0.6, -4]} h={4.2} look={suitB} f={f} t={t} stripe="#1d4a7a" pose={{ mood: "shock", arms: "point", armK: 0.95, armR: [1, 0.7], lookX: -0.5, nerv: 0.4 }} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#160a10" frame="#ff5a4a" lines={[{ t: "WRENCH. CROWBAR.", s: 104, c: "#ffd36a" }, { t: "CLAMP WOULD NOT MOVE", s: 74, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="DEAD PUMP STILL ATTACHED" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S8 54.28-58.53 next try */
const K8: Key[] = [{ t: 54.28, pos: [1.2, 4.8, 17.6], look: [0, 4.9, -6], fov: 60 }, { t: 58.53, pos: [0, 4.4, 14.8], look: [0, 4.9, -6], fov: 56 }];
const S8 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K8} impacts={[[54.4, 0.1], [56.5, 0.08]]} /><Lights warm="#cfe8ff" /><Space t={t} />
  <ISS p={[0, 4.7, -6.6]} s={1.02} t={t} darkMods={3} />
  <Astro p={[-4.7, 0.6, -4]} h={4.1} look={suitA} f={f} t={t} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [1, 0.5], lookX: 0.4 }} />
  <Astro p={[4.7, 0.6, -4]} h={4.1} look={suitB} f={f} t={t} stripe="#1d4a7a" pose={{ mood: "deadpan", arms: "up", lookX: -0.4 }} />
  <Board p={[0, 12.6, -10.2]} w={13.6} bg="#0a1428" frame="#ffd36a" lines={[{ t: "NEXT TRY: DEC 27", s: 112, c: "#ffd36a" }, { t: "NO EARLIER THAN SUNDAY", s: 70, c: "#f5f7fa" }]} />
</>);
/* S9 58.53-67.53 2013 repeat + question */
const K9: Key[] = [{ t: 58.53, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 67.53, pos: [0, 4.3, 14.2], look: [0, 4.9, -6], fov: 55 }];
const S9 = ({ t, f }: Ctx) => {
  const qK = seg(t, 64.5, 65, Easing.out(Easing.back(1.8)));
  const brandK = seg(t, 66.4, 66.9, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K9} impacts={[[58.7, 0.1], [60.5, 0.09], [63.2, 0.1], [64.6, 0.09]]} /><Lights warm="#ffe9c4" /><Space t={t} />
    <ISS p={[-2.6, 5, -7]} s={0.9} t={t} darkMods={3} />
    <Tree p={[5.4, 1.6, -5.6]} s={1.25} t={t} />
    <Pump p={[4.6, 6.6, -6.2]} s={0.55} t={t} linesOff={2} elecOff={3} clampGlow={0.8} />
    <Astro p={[-4.9, 0.5, -4]} h={4.2} look={suitA} f={f} t={t} pose={{ mood: "shock", arms: "head", lookX: 0.4, nerv: 0.4 }} />
    <Astro p={[0.2, 0.3, -3.8]} h={4.2} look={suitB} f={f} t={t} stripe="#1d4a7a" pose={{ mood: "shock", arms: "up", lookX: 0.3 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#160a10" frame="#ff5a4a" lines={[{ t: "SAME FAILURE: 2013", s: 104, c: "#ff9a8a" }, { t: "CHRISTMAS WEEK AGAIN", s: 76, c: "#f5f7fa" }]} />
    {qK > 0.02 && t < 66.4 ? <group position={[0, 8.5, -3.2]} scale={[qK, qK, 1]}><Strip text="CHRISTMAS OUTSIDE THE ISS?" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[brandK, brandK, 1]}><Strip text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 4.37, 12.56, 22.05, 29.99, 38.06, 44.79, 54.28, 58.53, 67.53];
export const TdnV129: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#050a18">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#050a18" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#0a0614" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#05121a" trans="zoom">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#050a18" trans="whip">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#050a18" trans="zoom">{(c) => <S6 {...c} />}</Scene>
    <Scene start={CUTS[6]} end={CUTS[7]} bg="#0a0614" trans="flash">{(c) => <S7 {...c} />}</Scene>
    <Scene start={CUTS[7]} end={CUTS[8]} bg="#050a18" trans="zoom">{(c) => <S8 {...c} />}</Scene>
    <Scene start={CUTS[8]} end={CUTS[9]} bg="#050a18" trans="zoom">{(c) => <S9 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(120,180,255,.06)" />
    <Captions />
  </AbsoluteFill>);
};
