// FB #181 — 25,000,000 Barrels: Iran Threatens US AI Ashes (conditional IRGC warning, Tehran 25 Dec 2026)
// Sources Middle East Eye via WarWatch, Turkiye Today/Iran International via Nakoda, Al Jazeera liveblog 25 Dec 2026.
// Conditional threat only, attributed. Generic stand-ins, no logos/likenesses, no named facility.
// 720x1280 30fps, 951 frames, 31.70s.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const spokesman: Look = { skin: "#d9a06a", body: "#2a3a2a", outfit: "shirt", shirt: "#2a3a2a", hair: "short", hairColor: "#1a1a1a", shoe: "#0c0c12" };
const suit: Look = { skin: "#f2c894", body: "#1d4a7a", outfit: "shirt", shirt: "#1d4a7a", hair: "short", hairColor: "#2a1a12", shoe: "#0c0c12" };
const worker: Look = { skin: "#8a5a3a", body: "#e86a2a", outfit: "shirt", shirt: "#e86a2a", hair: "short", hairColor: "#14141c", shoe: "#f5f7fa" };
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
/* Gulf backdrop: sea strip, distant skyline, lamps, stars */
const Gulf: React.FC<{ t: number; wall?: string }> = ({ t, wall = "#0a1a2e" }) => (<>
  <Stars p={[0, 11, -11.5]} s={[28, 10]} t={t} />
  <Floor kind="tile" a="#24344d" b="#1a2a42" unit={2.6} w={60} d={52} />
  <Box p={[0, 0.05, -4.2]} s={[30, 0.1, 2.6]} color="#12507a" line={0} />
  {[-11, -7.4, -3.8, 3.8, 7.4, 11].map((x, i) => (
    <group key={i}>
      <Box p={[x, 3.6 + (i % 3), -11]} s={[2.6, 7.2 + (i % 3) * 2, 0.6]} color={["#1a2a3e", "#24344d", "#16263a", "#1a2a3e", "#24344d", "#16263a"][i]} line={1} />
      {[2.2, 4.4, 6.6].map((y, j) => <Box key={j} p={[x + (j % 2 ? 0.6 : -0.6), y, -10.62]} s={[0.7, 1.0, 0.14]} color={(i + j) % 3 ? "#ffd36a" : "#8ae8ff"} line={0} />)}
    </group>
  ))}
  <Box p={[0, 6.4, -12.4]} s={[32, 13, 0.4]} color={wall} line={0} />
  {[-9.5, 9.5].map((x, i) => <group key={i}><Cyl p={[x, 3.4, -7.6]} rt={0.13} rb={0.13} h={6.8} color="#3a4458" line={1} /><Glow p={[x, 7, -7.6]} r={1.7} color="#ffe9c4" o={0.5} /></group>)}
</>);
/* Oil barrel hero with ribs + drop marking */
const Barrel: React.FC<{ p: V3; s?: number; color?: string }> = ({ p, s = 1, color = "#c8102e" }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[0, 1.5, 0]} rt={1.05} rb={1.05} h={3} color={color} line={2} />
    {[0.6, 1.5, 2.4].map((y, i) => <Cyl key={i} p={[0, y, 0]} rt={1.12} rb={1.12} h={0.22} color="#7a0a1e" line={1} />)}
    <CanvasPlane p={[0, 1.55, 1.08]} s={[1.3, 1.3]} px={[160, 160]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#ffd36a"; c.beginPath(); c.moveTo(W/2, 12); c.quadraticCurveTo(W*0.85, H*0.62, W/2, H*0.9); c.quadraticCurveTo(W*0.15, H*0.62, W/2, 12); c.fill(); }} />
  </group>
);
/* AI server rack hero */
const Rack: React.FC<{ p: V3; s?: number; dim?: number }> = ({ p, s = 1, dim = 0 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 2.6, 0]} s={[2.2, 5.2, 1.1]} color="#141c2a" line={2} />
    {[0.7, 1.7, 2.7, 3.7, 4.7].map((y, i) => (
      <group key={i}>
        <Box p={[0, y, 0.58]} s={[1.8, 0.62, 0.1]} color="#1e2c42" line={1} />
        {[-0.6, -0.2, 0.2, 0.6].map((x, j) => <Box key={j} p={[x, y, 0.66]} s={[0.2, 0.2, 0.06]} color={dim > 0.5 ? "#3a4458" : (i + j) % 2 ? "#38d9a9" : "#8ae8ff"} line={0} />)}
      </group>
    ))}
  </group>
);
/* Aircraft carrier hero (generic) */
const Carrier: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.4) * 0.12, p[2]]} rotation={[0, -0.22, Math.sin(t * 1.1) * 0.015]} scale={[s, s, s]}>
    <Box p={[0, 0.7, 0]} s={[9.5, 1.4, 2.6]} color="#3a4458" line={2} />
    <Box p={[0, 1.55, 0]} s={[10.4, 0.35, 3.4]} color="#4a5870" line={2} />
    <Box p={[0, 1.76, 0]} s={[9.6, 0.08, 0.5]} color="#ffd36a" line={0} />
    <Box p={[2.9, 2.9, -0.9]} s={[1.6, 2.4, 1.4]} color="#2e3a4e" line={2} />
    <Cyl p={[2.9, 4.7, -0.9]} rt={0.09} rb={0.09} h={1.6} color="#8a9ab0" line={1} />
    {[-3.4, -1.2, 0.9].map((x, i) => (
      <group key={i} position={[x, 1.95, 0.7]} rotation={[0, 0.5, 0]}>
        <Box p={[0, 0.18, 0]} s={[1.5, 0.3, 0.42]} color="#c8d4e4" line={1} />
        <Box p={[-0.1, 0.18, 0]} s={[0.55, 0.1, 1.25]} color="#aab8cc" line={1} />
      </group>
    ))}
  </group>
);
/* S1 0-2.07 HOOK frame1 giant number + name */
const K1: Key[] = [{ t: 0, pos: [0, 4.6, 16.3], look: [0, 4.8, -6], fov: 60 }, { t: 2.07, pos: [0, 4.3, 13.8], look: [0, 4.8, -6], fov: 57 }];
const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [1.2, 0.08]]} /><Lights warm="#ffe9c4" /><Gulf t={t} />
  <Barrel p={[-2.6, 0.4, -5.6]} s={1.55} />
  <Barrel p={[2.2, 0.4, -6.2]} s={1.25} color="#1d4a7a" />
  <Barrel p={[5.4, 0.4, -5.2]} s={0.95} color="#c9a227" />
  <Rack p={[-6.2, 0.4, -6.4]} s={0.95} />
  <Person p={[6.6, 0, -4.2]} h={3.9} look={worker} f={f} pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
  <Glow p={[0, 4.6, -6.4]} r={4.8} color="#ff5a4a" o={0.3} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#2a0e14" frame="#ff5a4a" lines={[{ t: "25,000,000 BARRELS", s: 132, c: "#ffd36a" }, { t: "IRAN THREATENS US AI ASHES", s: 66, c: "#f5f7fa" }]} />
</>);
/* S2 2.07-6.92 conditional: Guards say region could lose IF US strikes resume */
const K2: Key[] = [{ t: 2.07, pos: [-1.4, 4.6, 17.8], look: [0, 4.8, -6], fov: 60 }, { t: 6.92, pos: [0.5, 4.3, 15], look: [0, 4.8, -6], fov: 57 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 4.9, 5.4, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[2.2, 0.08], [4.95, 0.11], [6.3, 0.08]]} /><Lights warm="#ffe9c4" /><Gulf t={t} wall="#14263a" />
    <Box p={[-3.2, 1.5, -6]} s={[3.4, 3, 1.4]} color="#5a3a1e" line={2} />
    <Box p={[-3.2, 3.15, -6]} s={[3.8, 0.35, 1.7]} color="#7a5228" line={2} />
    <Person p={[-3.2, 3.3, -6.6]} h={4.0} look={spokesman} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [1, 0.3], lookX: 0.3 }} />
    <Barrel p={[3.4, 0.4, -5.8]} s={1.3} />
    <Barrel p={[6.0, 0.4, -6.4]} s={1.0} color="#1d4a7a" />
    <Person p={[6.8, 0, -4.0]} h={3.9} look={suit} f={f} pose={{ mood: "worry", arms: "head", lookX: -0.5, nerv: 0.4 }} />
    <Glow p={[0, 4.6, -6.4]} r={4.6} color="#ffd36a" o={0.28} />
    <Board p={[0, 12.6, -10.2]} w={13.4} bg="#14263a" frame="#ffd36a" lines={[{ t: "IRAN'S GUARDS SAY", s: 96, c: "#ffd36a" }, { t: "REGION COULD LOSE IT", s: 76, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 9.5, -9.6]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 1.15]} text="IF US STRIKES RESUME" bg="#2a0e14" fg="#ff9a8a" size={62} frame="#ff5a4a" /></group> : null}
  </>);
};
/* S3 6.92-16.36 Christmas/New Year message, spokesman, PAYOFF ashes ~15.6 */
const K3: Key[] = [{ t: 6.92, pos: [0, 4.6, 18], look: [0, 4.8, -6], fov: 60 }, { t: 16.36, pos: [0, 4.2, 14.6], look: [0, 4.8, -6], fov: 56 }];
const S3 = ({ t, f }: Ctx) => {
  const ashK = seg(t, 15.3, 16.1);
  const bK = seg(t, 13.4, 13.9, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[7.1, 0.09], [11.7, 0.1], [15.6, 0.12]]} /><Lights warm="#cfe8ff" />
    <Stars p={[0, 11, -11.5]} s={[28, 10]} t={t} />
    <Floor kind="tile" a="#14202e" b="#0e1822" unit={2.6} w={60} d={52} />
    <Box p={[0, 6.4, -11.4]} s={[30, 12.8, 0.4]} color="#0c1622" line={0} />
    <Rack p={[-4.6, 0.4, -6.6]} s={1.25} dim={ashK} />
    <Rack p={[0, 0.4, -7.2]} s={1.45} dim={ashK} />
    <Rack p={[4.6, 0.4, -6.6]} s={1.25} dim={ashK} />
    <Person p={[-6.6, 0, -4.2]} h={3.9} look={spokesman} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [1, 0.4], lookX: 0.5 }} />
    <Person p={[6.6, 0, -4.2]} h={3.9} look={suit} f={f} pose={{ mood: "shock", arms: "up", lookX: -0.5, nerv: 0.4 }} />
    {ashK > 0.02 ? [-5, -2.5, 0, 2.5, 5].map((x, i) => (
      <Box key={i} p={[x, 7.5 - ashK * (3 + (i % 3)), -5.6]} s={[0.55, 0.55, 0.55]} color="#8a8a92" line={1} rot={[ashK * 2, ashK * 3, 0]} />
    )) : null}
    <Glow p={[0, 4.8, -6.4]} r={5} color={ashK > 0.4 ? "#ff5a4a" : "#8ae8ff"} o={0.3} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#0c1622" frame="#8ae8ff" lines={[{ t: "CHRISTMAS MESSAGE", s: 100, c: "#f5f7fa" }, { t: "FROM TEHRAN", s: 80, c: "#8ae8ff" }]} />
    {bK > 0.02 ? <group position={[0, 9.5, -9.6]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[12.6, 1.15]} text="US AI INTO ASHES" bg="#2a0e14" fg="#ffd36a" size={66} frame="#ff5a4a" /></group> : null}
  </>);
};
/* S4 16.36-21.89 hundreds of billions + carriers targets */
const K4: Key[] = [{ t: 16.36, pos: [-1.2, 4.6, 17.8], look: [0, 4.8, -6], fov: 60 }, { t: 21.89, pos: [0.4, 4.3, 14.8], look: [0, 4.8, -6], fov: 56 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 20.0, 20.5, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[16.5, 0.1], [18.8, 0.09], [20.1, 0.1]]} /><Lights warm="#ffe9c4" /><Gulf t={t} wall="#101c2e" />
    <Carrier p={[0, 1.2, -6.4]} s={1.05} t={t} />
    {[0, 1, 2].map((i) => <Cyl key={i} p={[-6.2, 0.35 + i * 0.62, -5.2]} rt={1.15 - i * 0.1} rb={1.15 - i * 0.1} h={0.55} color="#c9a227" line={2} />)}
    <CanvasPlane p={[-6.2, 2.75, -5.2]} s={[1.4, 1.4]} px={[160, 160]} draw={(c, W, H) => { c.fillStyle = "#ffd36a"; c.beginPath(); c.arc(W/2, H/2, W/2 - 4, 0, 7); c.fill(); c.fillStyle = "#7a5a10"; c.font = "900 104px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("$", W/2, H/2 + 4); }} />
    <Person p={[6.6, 0, -4.1]} h={3.9} look={suit} f={f} pose={{ mood: "worry", arms: "head", lookX: -0.5, nerv: 0.5 }} />
    <Glow p={[0, 4.6, -6.4]} r={4.8} color="#ffd36a" o={0.28} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#101c2e" frame="#ffd36a" lines={[{ t: "HUNDREDS OF BILLIONS", s: 92, c: "#ffd36a" }, { t: "OF US INVESTMENTS", s: 78, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 9.5, -9.6]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 1.15]} text="CARRIERS WOULD BE TARGETS" bg="#2a0e14" fg="#ff9a8a" size={52} frame="#ff5a4a" /></group> : null}
  </>);
};
/* S5 21.89-29.22 gas 2bn m3 + output paralysed 2-3 years */
const K5: Key[] = [{ t: 21.89, pos: [1.2, 4.6, 17.8], look: [0, 4.8, -6], fov: 60 }, { t: 29.22, pos: [0, 4.3, 15.2], look: [0, 4.8, -6], fov: 57 }];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 26.7, 27.2, Easing.out(Easing.back(1.8)));
  const still = seg(t, 26.6, 27.4);
  return (<>
    <Cam t={t} keys={K5} impacts={[[22.05, 0.09], [24.4, 0.09], [26.9, 0.11]]} /><Lights warm="#ffe9c4" /><Gulf t={t} wall="#1a1408" />
    {[-4.4, 0.4].map((x, i) => (
      <group key={i} position={[x, 0.4, -6.2]}>
        <Box p={[0, 1.6, 0]} s={[0.5, 3.2, 0.5]} color="#3a4458" line={1} />
        <group position={[0, 3.3, 0]} rotation={[0, 0, Math.sin(t * 2.2 + i) * 0.28 * (1 - still) - still * 0.3]}>
          <Box p={[0.4, 0, 0]} s={[4.6, 0.42, 0.42]} color="#c8102e" line={2} />
          <Box p={[2.55, -0.55, 0]} s={[0.7, 1.3, 0.5]} color="#7a0a1e" line={1} />
        </group>
        <Cyl p={[2.55, 0.9, 0]} rt={0.3} rb={0.3} h={1.8} color="#8a9ab0" line={1} />
      </group>
    ))}
    <Cyl p={[5.2, 2.4, -6.4]} rt={1.7} rb={1.7} h={4.8} color="#e8eef4" line={2} />
    <Cyl p={[5.2, 4.95, -6.4]} rt={1.2} rb={1.7} h={0.5} color="#c9a227" line={1} />
    <Person p={[6.8, 0, -4.0]} h={3.9} look={worker} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.4 }} />
    <Glow p={[0, 4.8, -6.4]} r={4.8} color="#ff9a3a" o={0.28} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#1a1408" frame="#ff9a3a" lines={[{ t: "2 BILLION CUBIC METRES", s: 84, c: "#ffd36a" }, { t: "OF GAS CITED", s: 80, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 9.5, -9.6]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[12.6, 1.15]} text="PARALYSED 2-3 YEARS?" bg="#2a0e14" fg="#ffd36a" size={60} frame="#ff5a4a" /></group> : null}
  </>);
};
/* S6 29.22-31.70 no specific facility named + TDN */
const K6: Key[] = [{ t: 29.22, pos: [0, 4.6, 18], look: [0, 4.8, -6], fov: 60 }, { t: 31.7, pos: [0, 4.2, 14.8], look: [0, 4.8, -6], fov: 56 }];
const S6 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 30.9, 31.3, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[29.35, 0.1], [31.0, 0.08]]} /><Lights warm="#cfe8ff" /><Gulf t={t} wall="#0a1a2e" />
    <Rack p={[-3.6, 0.4, -6.2]} s={1.15} />
    <Barrel p={[3.2, 0.4, -5.8]} s={1.15} />
    <Person p={[6.4, 0, -4.2]} h={3.9} look={suit} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [1, 0.35], lookX: -0.5 }} />
    <CanvasPlane p={[0.2, 6.2, -6.0]} s={[2.2, 2.2]} px={[200, 200]} draw={(c, W, H) => { c.fillStyle = "#ffd36a"; c.font = "900 170px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("?", W/2, H/2 + 6); }} />
    <Glow p={[0, 4.6, -6.4]} r={4.8} color="#8ae8ff" o={0.3} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#0a1a2e" frame="#8ae8ff" lines={[{ t: "NO SPECIFIC FACILITY", s: 92, c: "#f5f7fa" }, { t: "WAS NAMED", s: 92, c: "#8ae8ff" }]} />
    {brandK > 0.02 ? <group position={[0, 9.5, -9.6]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 2.07, 6.92, 16.36, 21.89, 29.22, 31.7];
export const FbV181: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#160a10">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1624" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#08141c" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1420" trans="zoom">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#140f08" trans="whip">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1420" trans="zoom">{(c) => <S6 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,200,110,.06)" />
    <Captions />
  </AbsoluteFill>);
};
