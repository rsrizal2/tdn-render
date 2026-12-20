// TDN v109 — "65 YEARS, 4 VOTES SHORT — Senate Blocks Defense Bill":
// Early Sun 20 Dec 2026 Senate voted 56-42, 4 short of 60, to block advancing
// the annual defense policy bill (NDAA), putting the 65-year passage streak at
// risk (66th annual bill). AP: est. $1T authorised for Pentagon; Reuters:
// $1.15T overall measure — different scopes, attributed, never merged.
// Democrats sought limits on further offensive action vs Iran (war since Feb);
// Republicans refused; House version also stalled; Democrats take Congress
// 3 Jan; unclear if another attempt. Streak NOT definitively dead.
// Sources: Reuters 20 Dec 2026; AP via KXL 20 Dec 2026. Verified 21 Dec 2026.
// 9:16 720x1280 30fps native, 1808 frames (60.24s). HQ-30 grid. Premake only.
// CUTS=[0,4.14,11.02,18.87,24.56,30.26,36.33,42.29,48.53,55.73,60.24]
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
const dem: Look = { skin: "#f2c894", body: "#1d4e9e", outfit: "suit", tie: "#8ae8ff", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const rep: Look = { skin: "#d9a06a", body: "#6e1d2f", outfit: "suit", tie: "#ffd36a", hair: "short", hairColor: "#23232e", shoe: "#1b1b2a" };
const host: Look = { skin: "#e8b98d", body: "#1c4e54", outfit: "suit", tie: "#25f4ee", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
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
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const Stamp: React.FC<{ p: V3; w: number; text: string; color?: string }> = ({ p, w, text, color = "#e5233a" }) => (
  <group position={p} rotation={[0, 0, -0.14]}>
    <CanvasPlane p={[0, 0, 0]} s={[w, w * 0.3]} px={[1024, 307]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.strokeStyle = color; c.lineWidth = 16; c.strokeRect(14, 14, W - 28, H - 28);
      c.fillStyle = color; c.textAlign = "center"; c.textBaseline = "middle";
      let fs = 118; c.font = `900 ${fs}px Inter, Arial`;
      while (c.measureText(text).width > W - 110 && fs > 30) { fs -= 6; c.font = `900 ${fs}px Inter, Arial`; }
      c.fillText(text, W / 2, H / 2 + 4);
    }} />
  </group>
);
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#ffd36a" }) => (
  <CanvasPlane p={p} s={[w, w * 0.36]} px={[1024, 369]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const Stamp: React.FC<{ p: V3; w: number; text: string; color?: string }> = ({ p, w, text, color = "#e5233a" }) => (
  <group position={p} rotation={[0, 0, -0.14]}>
    <CanvasPlane p={[0, 0, 0]} s={[w, w * 0.3]} px={[1024, 307]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.strokeStyle = color; c.lineWidth = 16; c.strokeRect(14, 14, W - 28, H - 28);
      c.fillStyle = color; c.textAlign = "center"; c.textBaseline = "middle";
      let fs = 118; c.font = `900 ${fs}px Inter, Arial`;
      while (c.measureText(text).width > W - 110 && fs > 30) { fs -= 6; c.font = `900 ${fs}px Inter, Arial`; }
      c.fillText(text, W / 2, H / 2 + 4);
    }} />
  </group>
);

/* giant Capitol: dome + columns + steps, hero object with panel detail */
const Capitol: React.FC<{ p: V3; t: number; cracked?: boolean }> = ({ p, t, cracked }) => {
  const sway = Math.sin(t * 0.9) * 0.02;
  return (
    <group position={p} rotation={[0, sway, cracked ? 0.035 : 0]}>
      <Box p={[0, 0.35, 0]} s={[8.6, 0.7, 3.4]} color="#d8d2c4" line={2} />
      <Box p={[0, 0.95, 0]} s={[7.6, 0.55, 3.0]} color="#e8e2d4" line={2} />
      {[-3.2, -2.15, -1.1, 0, 1.1, 2.15, 3.2].map((x, i) => (
        <Cyl key={i} p={[x, 3.0, 0.9]} rt={0.34} h={3.6} color="#f2ecdc" line={1} />
      ))}
      <Box p={[0, 5.0, 0]} s={[8.2, 0.6, 3.2]} color="#e8e2d4" line={2} />
      <Cyl p={[0, 5.9, 0]} rt={1.9} h={1.2} color="#cfc8b4" line={2} />
      <Ball p={[0, 7.1, 0]} r={1.85} color="#3a7a8c" ink={0.03} />
      <Cyl p={[0, 8.9, 0]} rt={0.14} h={1.1} color="#ffd36a" line={1} />
      <Ball p={[0, 9.6, 0]} r={0.34} color="#ffd36a" ink={0.02} />
      {[-2.6, 2.6].map((x, i) => <Box key={i} p={[x, 2.6, -0.6]} s={[1.7, 3.4, 1.8]} color="#ddd6c6" line={1} />)}
      {cracked ? <group rotation={[0, 0, 0.6]}><Box p={[0.4, 6.4, 1.75]} s={[0.22, 3.6, 0.08]} color="#e5233a" line={1} /></group> : null}
      <Box p={[-4.6, 6.8, -1.4]} s={[0.14, 3.4, 0.14]} color="#8a8474" line={1} />
      <Box p={[-3.9, 8.1, -1.4]} s={[1.5, 0.85, 0.06]} color="#b22234" line={1} />
      <Box p={[-3.9, 7.85, -1.35]} s={[1.5, 0.3, 0.06]} color="#f5f7fa" line={0} />
    </group>
  );
};
const Backdrop: React.FC<{ wall: string; floorA: string; floorB: string; glow: string }> = ({ wall, floorA, floorB, glow }) => (<>
  <Floor kind="tile" a={floorA} b={floorB} unit={2.6} w={60} d={52} />
  <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color={wall} line={0} />
  <Glow p={[0, 8.5, -9.5]} r={4.2} color={glow} o={0.28} />
</>);
/* cinematic lateral dolly + push-in, never static */
const cam = (a: number, b: number, dir = 1): Key[] => [
  { t: a, pos: [-2.2 * dir, 4.8, 16.2], look: [0, 4.1, -6], fov: 60 },
  { t: (a + b) / 2, pos: [0, 4.4, 14.6], look: [0, 4.0, -6], fov: 58 },
  { t: b, pos: [2.2 * dir, 4.2, 13.4], look: [0, 3.9, -6], fov: 56 },
];
const B = ({ t: tt, at, until, lines, bg, frame }: { t: number; at: number; until?: number; lines: { t: string; s?: number; c?: string }[]; bg: string; frame: string }) => {
  const k = seg(tt, at, at + 0.5, Easing.out(Easing.back(1.7)));
  if (k <= 0.02 || (until !== undefined && tt >= until)) return null;
  return <group position={[0, 13.5, -11]} scale={[Math.max(k, 0.01), Math.max(k, 0.01), 1]}><Board p={[0, 0, 0]} w={13.0} bg={bg} frame={frame} lines={lines} /></group>;
};
/* S1 0-4.14 HOOK */
const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(0, 4.14)} impacts={[[0.15, 0.1]]} />
  <Lights warm="#ffe9c9" />
  <Backdrop wall="#1c2c52" floorA="#24365e" floorB="#1a2a4a" glow="#ffd36a" />
  <Capitol p={[0, 0, -5.2]} t={t} />
  <Person p={[-5.0, 0, -2.2]} h={3.85} look={dem} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
  <Person p={[5.0, 0, -2.2]} h={3.85} look={rep} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.35 }} />
  <B t={t} at={0} bg="#0b1020" frame="#e5233a" lines={[{ t: "65 YEARS", s: 118, c: "#ffd36a" }, { t: "4 VOTES SHORT", s: 92, c: "#ffffff" }]} />
</>);
/* S2 4.14-11.02 vote 56-42, 60 needed: tally bars */
const S2 = ({ t, f }: Ctx) => {
  const g = seg(t, 4.6, 7.5, Easing.out(Easing.cubic));
  return (<>
    <Cam t={t} keys={cam(4.14, 11.02, -1)} impacts={[[4.3, 0.09]]} />
    <Lights warm="#c9d9ff" />
    <Backdrop wall="#24365e" floorA="#2c4470" floorB="#22365c" glow="#8ae8ff" />
    <Capitol p={[0, 0, -6.4]} t={t} />
    <Box p={[-2.6, 1.4 + 2.2 * g, -3.2]} s={[2.2, 0.6 + 4.4 * g, 0.8]} color="#2fd46a" line={2} />
    <Box p={[2.6, 1.4 + 1.65 * g, -3.2]} s={[2.2, 0.6 + 3.3 * g, 0.8]} color="#e5233a" line={2} />
    <Box p={[0, 6.6, -3.2]} s={[8.4, 0.28, 0.3]} color="#ffd36a" line={1} />
    <Person p={[-5.2, 0, -1.8]} h={3.85} look={dem} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.2, 0, -1.8]} h={3.85} look={rep} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.3 }} />
    <B t={t} at={4.3} until={8.2} bg="#0b1020" frame="#ffd36a" lines={[{ t: "SENATE 56 - 42", s: 104, c: "#ffffff" }, { t: "DEFENSE BILL BLOCKED", s: 62, c: "#ff8aa5" }]} />
    <B t={t} at={8.2} bg="#2e0d18" frame="#e5233a" lines={[{ t: "60 NEEDED", s: 104, c: "#ffd36a" }, { t: "ONLY 56 SAID YES", s: 66, c: "#ffffff" }]} />
  </>);
};
/* S3 11.02-18.87 money scopes attributed */
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(11.02, 18.87)} impacts={[[11.2, 0.08], [15.6, 0.08]]} />
  <Lights warm="#ffe9c9" />
  <Backdrop wall="#3a3418" floorA="#443c1e" floorB="#362f16" glow="#ffd36a" />
  {[0, 1, 2, 3, 4, 5, 6].map((i) => <Cyl key={i} p={[-3.2, 0.3 + i * 0.55, -5.0]} rt={1.6} h={0.5} color="#ffd36a" line={1} />)}
  {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Cyl key={i} p={[3.2, 0.3 + i * 0.55, -5.0]} rt={1.6} h={0.5} color="#c9a227" line={1} />)}
  <Person p={[-5.4, 0, -2.2]} h={3.8} look={host} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
  <Person p={[5.4, 0, -2.2]} h={3.85} look={rep} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.3 }} />
  <B t={t} at={11.2} until={15.5} bg="#101828" frame="#ffd36a" lines={[{ t: "AP: $1 TRILLION", s: 88, c: "#ffd36a" }, { t: "FOR THE PENTAGON", s: 62, c: "#ffffff" }]} />
  <B t={t} at={15.6} bg="#101828" frame="#8ae8ff" lines={[{ t: "REUTERS: $1.15T", s: 88, c: "#8ae8ff" }, { t: "OVERALL MEASURE", s: 62, c: "#ffffff" }]} />
</>);
/* S4 18.87-24.56 what is inside: pay, jets, ships */
const S4 = ({ t, f }: Ctx) => {
  const bob = Math.sin(t * 1.6) * 0.18;
  return (<>
    <Cam t={t} keys={cam(18.87, 24.56, -1)} impacts={[[19.0, 0.08]]} />
    <Lights warm="#c9fff6" />
    <Backdrop wall="#1c4e54" floorA="#1e484e" floorB="#183c42" glow="#25f4ee" />
    {/* hero jet */}
    <group position={[-2.8, 5.6 + bob, -5.4]} rotation={[0, 0.5, 0.12]}>
      <Box p={[0, 0, 0]} s={[4.6, 0.85, 1.0]} color="#9fb6c9" line={2} />
      <Box p={[2.7, 0.1, 0]} s={[1.4, 0.5, 0.7]} color="#7a94ab" line={1} />
      <Box p={[-0.4, 0, 0]} s={[1.6, 0.18, 3.6]} color="#5a7a94" line={1} />
      <Box p={[-2.2, 0.7, 0]} s={[0.9, 1.1, 0.18]} color="#3a5a74" line={1} />
      <Ball p={[1.2, 0.55, 0]} r={0.5} color="#8ae8ff" ink={0.02} />
    </group>
    {/* hero ship */}
    <group position={[3.1, 0, -5.6]}>
      <Box p={[0, 1.0, 0]} s={[5.4, 1.5, 1.7]} color="#5a6e82" line={2} />
      <Box p={[-0.6, 2.3, 0]} s={[2.2, 1.2, 1.3]} color="#8499ad" line={1} />
      <Cyl p={[0.9, 3.6, 0]} rt={0.16} h={2.2} color="#3a4a5c" line={1} />
      <Box p={[2.9, 1.2, 0]} s={[1.2, 1.0, 1.2]} color="#6e8499" line={1} />
    </group>
    <Person p={[0, 0, -1.9]} h={3.85} look={host} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.4 }} />
    <Plant p={[-8.6, 0, -3.4]} /><Plant p={[8.6, 0, -3.4]} />
    <B t={t} at={19.0} bg="#0b1c20" frame="#25f4ee" lines={[{ t: "TROOP PAY + JETS", s: 76, c: "#8ae8ff" }, { t: "SHIPS + POLICY", s: 76, c: "#ffffff" }]} />
  </>);
};
/* S5 24.56-30.26 streak chain, 66th faltered */
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(24.56, 30.26)} impacts={[[27.9, 0.09]]} />
  <Lights warm="#d8c9ff" />
  <Backdrop wall="#2e2852" floorA="#342e5e" floorB="#28224a" glow="#b18cff" />
  <Capitol p={[0, 0, -6.2]} t={t} cracked={t > 27.9} />
  {Array.from({ length: 13 }).map((_, i) => (
    <Ball key={i} p={[-6 + i, 8.6 + Math.sin(i * 1.1 + t * 2) * 0.14, -4.6]} r={0.36} color={i === 12 ? "#e5233a" : "#ffd36a"} ink={0.02} />
  ))}
  <Person p={[-5.2, 0, -2.0]} h={3.85} look={dem} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, nerv: 0.3 }} />
  <Person p={[5.2, 0, -2.0]} h={3.85} look={rep} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: -0.5, nerv: 0.3 }} />
  <B t={t} at={24.7} until={27.8} bg="#1a1030" frame="#b18cff" lines={[{ t: "EVERY YEAR", s: 92, c: "#d8c9ff" }, { t: "FOR 65 YEARS", s: 76, c: "#ffffff" }]} />
  <B t={t} at={27.9} bg="#2e0d18" frame="#e5233a" lines={[{ t: "THE 66TH BILL", s: 88, c: "#ff8aa5" }, { t: "JUST FALTERED", s: 80, c: "#ffffff" }]} />
</>);
/* S6 30.26-36.33 why: Iran limits */
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(30.26, 36.33, -1)} impacts={[[30.4, 0.09]]} />
  <Lights warm="#ffd9a8" />
  <Backdrop wall="#5a3418" floorA="#4a2c14" floorB="#3c2410" glow="#ff9a3a" />
  <Ball p={[0, 5.4, -6.0]} r={3.1} color="#c97a3a" ink={0.03} />
  <Ball p={[-1.1, 6.2, -3.4]} r={0.85} color="#8a4a1e" ink={0.02} />
  <Ball p={[1.3, 4.6, -3.6]} r={0.65} color="#e0a05a" ink={0.02} />
  <group rotation={[0, 0, 0.7]}><Box p={[0, 5.4, -2.6]} s={[0.5, 8.6, 0.12]} color="#e5233a" line={1} /></group>
  <Person p={[-5.2, 0, -2.0]} h={3.85} look={dem} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
  <Person p={[5.2, 0, -2.0]} h={3.85} look={rep} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.35 }} />
  <B t={t} at={30.4} bg="#2e1808" frame="#ff9a3a" lines={[{ t: "WHY? IRAN LIMITS", s: 84, c: "#ffb36a" }, { t: "DEMS DEMANDED THEM", s: 60, c: "#ffffff" }]} />
</>);
/* S7 36.33-42.29 republicans no, house stalled */
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={cam(36.33, 42.29)} impacts={[[36.5, 0.08], [39.6, 0.08]]} />
  <Lights warm="#c9d9ff" />
  <Backdrop wall="#3a1c2c" floorA="#421e30" floorB="#341826" glow="#fe2c55" />
  <Capitol p={[0, 0, -6.4]} t={t} cracked />
  <Person p={[-4.6, 0, -2.0]} h={3.85} look={dem} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, nerv: 0.3 }} />
  <Person p={[4.6, 0, -2.0]} h={3.85} look={rep} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: -0.5 }} />
  <B t={t} at={36.5} until={39.5} bg="#2e0d18" frame="#fe2c55" lines={[{ t: "REPUBLICANS: NO", s: 84, c: "#ff8aa5" }, { t: "LIMITS REJECTED", s: 66, c: "#ffffff" }]} />
  <B t={t} at={39.6} bg="#101828" frame="#ffd36a" lines={[{ t: "HOUSE VERSION", s: 80, c: "#ffd36a" }, { t: "STALLED TOO", s: 80, c: "#ffffff" }]} />
</>);
/* S8 42.29-48.53 clock, Jan 3 */
const S8 = ({ t, f }: Ctx) => {
  const ang = (t - 42.29) * 0.9;
  return (<>
    <Cam t={t} keys={cam(42.29, 48.53, -1)} impacts={[[42.5, 0.08]]} />
    <Lights warm="#ffe9c9" />
    <Backdrop wall="#24365e" floorA="#2c4470" floorB="#22365c" glow="#ffd36a" />
    <Cyl p={[0, 5.6, -5.6]} rt={3.0} h={0.5} color="#f5f0d8" line={2} />
    <group position={[0, 5.6, -5.2]} rotation={[0, 0, -ang]}><Box p={[0, 1.15, 0]} s={[0.26, 2.3, 0.1]} color="#101828" line={1} /></group>
    <group position={[0, 5.6, -5.15]} rotation={[0, 0, -ang * 0.35 + 1.2]}><Box p={[0, 0.8, 0]} s={[0.34, 1.6, 0.1]} color="#e5233a" line={1} /></group>
    <Ball p={[0, 5.6, -5.05]} r={0.36} color="#101828" ink={0.02} />
    <Person p={[-5.2, 0, -2.0]} h={3.85} look={host} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [0.9, 0.4], lookX: 0.5, nerv: 0.3 }} />
    <Person p={[5.2, 0, -2.0]} h={3.85} look={rep} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.35 }} />
    <B t={t} at={42.5} until={45.8} bg="#0b1020" frame="#ffd36a" lines={[{ t: "JANUARY 3", s: 100, c: "#ffd36a" }, { t: "DEMS TAKE CONGRESS", s: 60, c: "#ffffff" }]} />
    <B t={t} at={45.9} bg="#101828" frame="#8ae8ff" lines={[{ t: "TRY AGAIN?", s: 92, c: "#8ae8ff" }, { t: "STILL UNCLEAR", s: 72, c: "#ffffff" }]} />
  </>);
};
/* S9 48.53-55.73 payoff: not dead yet */
const S9 = ({ t, f }: Ctx) => {
  const sK = seg(t, 51.1, 51.65, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(48.53, 55.73)} impacts={[[48.7, 0.09], [51.2, 0.09]]} />
    <Lights warm="#d8ffd8" />
    <Backdrop wall="#1c3a2c" floorA="#1e4232" floorB="#183428" glow="#2fd46a" />
    <Capitol p={[0, 0, -5.4]} t={t} cracked={t > 51.2} />
    <Person p={[-5.2, 0, -2.0]} h={3.85} look={dem} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[5.2, 0, -2.0]} h={3.85} look={rep} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.35 }} />
    <B t={t} at={48.7} until={51.0} bg="#0d2f1a" frame="#2fd46a" lines={[{ t: "NOT DEAD YET", s: 100, c: "#8affc1" }, { t: "THE STREAK LIVES", s: 64, c: "#ffffff" }]} />
    {sK > 0.02 ? <group position={[0, 12.6, -10.6]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="OR 65 YEARS ENDS" /></group> : null}
  </>);
};
/* S10 55.73-60.24 A/B question + brand */
const S10 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 58.9, 59.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(55.73, 60.24, -1)} impacts={[[55.9, 0.09]]} />
    <Lights warm="#ffe9c9" />
    <Backdrop wall="#1c2c52" floorA="#24365e" floorB="#1a2a4a" glow="#ffd36a" />
    <Capitol p={[0, 0, -6.0]} t={t} />
    <Person p={[-4.8, 0, -2.0]} h={3.85} look={dem} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: 0.5 }} />
    <Person p={[4.8, 0, -2.0]} h={3.85} look={rep} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [0.9, 0.4], lookX: -0.5 }} />
    <B t={t} at={55.9} until={58.8} bg="#0b1020" frame="#ffd36a" lines={[{ t: "PASS THE BILL FIRST,", s: 64, c: "#8affc1" }, { t: "OR LIMIT THE WAR?", s: 72, c: "#ffd36a" }]} />
    {brandK > 0.02 ? <group position={[0, 11.4, -9.8]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 4.14, 11.02, 18.87, 24.56, 30.26, 36.33, 42.29, 48.53, 55.73, 60.24];
export const TdnV109: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1a2a4a">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#22365c" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#362f16" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#183c42" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#28224a" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#3c2410" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#341826" trans="whip">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#22365c" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#183428" trans="flash">{(c) => <S9 {...c} />}</Scene>
      <Scene start={CUTS[9]} end={CUTS[10]} bg="#1a2a4a" trans="zoom">{(c) => <S10 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,211,106,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
