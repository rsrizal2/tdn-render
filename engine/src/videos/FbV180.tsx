// FB #180 — €100,000 a Day: Meta Glasses Banned (Netherlands, Amsterdam court 24 Dec 2026)
// Sources AP 24 Dec, Reuters 24 Dec, CNN 24 Dec 2026. Generic glasses, no logos/likenesses.
// 720x1280 30fps, 951 frames, 31.68s.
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
const judge: Look = { skin: "#f2c894", body: "#1a1a24", outfit: "shirt", shirt: "#1a1a24", hair: "short", hairColor: "#c8c8d0", shoe: "#0c0c12" };
const suit: Look = { skin: "#d9a06a", body: "#1d4a7a", outfit: "shirt", shirt: "#1d4a7a", hair: "short", hairColor: "#2a1a12", shoe: "#0c0c12" };
const casual: Look = { skin: "#8a5a3a", body: "#e86a2a", outfit: "shirt", shirt: "#e86a2a", hair: "short", hairColor: "#14141c", shoe: "#f5f7fa" };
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

/* Generic camera-glasses hero: chunky frames, tinted lenses, corner camera + recording light. No logos. */
const Glasses: React.FC<{ p: V3; s?: number; rotY?: number; light?: number; t: number }> = ({ p, s = 1, rotY = 0, light = 1, t }) => (
  <group position={p} rotation={[0, rotY + Math.sin(t * 0.9) * 0.08, Math.sin(t * 1.3) * 0.02]} scale={[s, s, s]}>
    {[-1.85, 1.85].map((x, i) => (
      <group key={i} position={[x, 0, 0]}>
        <Box p={[0, 1.05, 0]} s={[3.3, 0.42, 0.5]} color="#14141c" line={2} />
        <Box p={[0, -1.05, 0]} s={[3.3, 0.36, 0.5]} color="#14141c" line={2} />
        <Box p={[-1.55, 0, 0]} s={[0.42, 2.4, 0.5]} color="#14141c" line={2} />
        <Box p={[1.55, 0, 0]} s={[0.42, 2.4, 0.5]} color="#14141c" line={2} />
        <CanvasPlane p={[0, 0, 0.1]} s={[2.9, 1.9]} px={[256, 168]} draw={(c, W, H) => {
          const g = c.createLinearGradient(0, 0, W, H);
          g.addColorStop(0, "#7ad8f0"); g.addColorStop(0.55, "#1d5a8a"); g.addColorStop(1, "#0e2a4a");
          c.fillStyle = g; c.fillRect(0, 0, W, H);
          c.fillStyle = "rgba(255,255,255,0.35)";
          c.beginPath(); c.moveTo(W * 0.15, H); c.lineTo(W * 0.5, 0); c.lineTo(W * 0.72, 0); c.lineTo(W * 0.37, H); c.fill();
        }} />
      </group>
    ))}
    <Box p={[0, 0.85, 0]} s={[1.1, 0.34, 0.45]} color="#14141c" line={2} />
    <Box p={[-4.3, 0.75, -1.5]} s={[0.4, 0.5, 3.4]} color="#1c1c28" line={1} rot={[0, 0.18, 0]} />
    <Box p={[4.3, 0.75, -1.5]} s={[0.4, 0.5, 3.4]} color="#1c1c28" line={1} rot={[0, -0.18, 0]} />
    <Cyl p={[-3.35, 0.95, 0.32]} rt={0.3} rb={0.3} h={0.22} color="#2a2a3a" line={2} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[-3.35, 0.95, 0.46]} rt={0.17} rb={0.17} h={0.1} color="#8ae8ff" line={0} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[3.35, 0.95, 0.4]} rt={0.13} rb={0.13} h={0.12} color="#ff3b30" line={0} rot={[Math.PI / 2, 0, 0]} />
    {light > 0.05 ? <Glow p={[3.35, 0.95, 0.8]} r={0.85 * light} color="#ff5a4a" o={0.55 * light} /> : null}
  </group>
);
const Canal: React.FC<{ t: number; wall?: string }> = ({ t, wall = "#0e2238" }) => (<>
  <Stars p={[0, 11, -11.5]} s={[28, 10]} t={t} />
  <Floor kind="tile" a="#24344d" b="#1a2a42" unit={2.6} w={60} d={52} />
  <Box p={[0, 0.05, -4.6]} s={[30, 0.1, 3.2]} color="#12507a" line={0} />
  {[-11, -7.4, -3.8, 3.8, 7.4, 11].map((x, i) => (
    <group key={i}>
      <Box p={[x, 4.4, -11]} s={[3.2, 8.8, 0.6]} color={["#6a2a2a", "#7a4a2a", "#4a2a3a", "#2a4a5a", "#6a3a1a", "#5a2a4a"][i]} line={1} />
      <Box p={[x, 9.15, -11]} s={[1.7, 0.8, 0.65]} color={["#6a2a2a", "#7a4a2a", "#4a2a3a", "#2a4a5a", "#6a3a1a", "#5a2a4a"][i]} line={1} />
      {[2.2, 4.4, 6.6].map((y, j) => <Box key={j} p={[x + (j % 2 ? 0.7 : -0.7), y, -10.62]} s={[0.85, 1.25, 0.14]} color={(i + j) % 3 ? "#ffd36a" : "#8ae8ff"} line={0} />)}
    </group>
  ))}
  <Box p={[0, 6.4, -12.4]} s={[32, 13, 0.4]} color={wall} line={0} />
  {[-9.5, 9.5].map((x, i) => <group key={i}><Cyl p={[x, 3.4, -7.6]} rt={0.13} rb={0.13} h={6.8} color="#3a4458" line={1} /><Glow p={[x, 7, -7.6]} r={1.7} color="#ffe9c4" o={0.5} /></group>)}
</>);

/* S1 0-2.85 HOOK frame1 giant */
const K1: Key[] = [{ t: 0, pos: [0, 4.6, 16.3], look: [0, 4.8, -6], fov: 60 }, { t: 2.85, pos: [0, 4.3, 13.4], look: [0, 4.8, -6], fov: 57 }];
const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [1.3, 0.08]]} /><Lights warm="#ffe9c4" /><Canal t={t} />
  <Glasses p={[0, 4.5 + Math.sin(t * 2) * 0.16, -5.6]} s={1.25} t={t} />
  <Person p={[-5.6, 0, -4.2]} h={3.9} look={casual} f={f} pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
  <Person p={[5.6, 0, -4.2]} h={3.9} look={suit} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.5, nerv: 0.4 }} />
  <Glow p={[0, 4.6, -6.4]} r={4.8} color="#ff5a4a" o={0.3} />
  <Board p={[0, 12.55, -10.2]} w={13.6} bg="#2a0e14" frame="#ff5a4a" lines={[{ t: "€100,000 A DAY", s: 148, c: "#ffd36a" }, { t: "META GLASSES BANNED", s: 84, c: "#f5f7fa" }]} />
</>);
/* S2 2.85-7.62 penalty from Jan 18, capped €10m, Netherlands */
const K2: Key[] = [{ t: 2.85, pos: [-1.4, 4.6, 17.8], look: [0, 4.8, -6], fov: 60 }, { t: 7.62, pos: [0.5, 4.3, 15], look: [0, 4.8, -6], fov: 57 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 4.3, 4.8, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[3.3, 0.08], [4.4, 0.1], [6.3, 0.08]]} /><Lights warm="#ffe9c4" /><Canal t={t} wall="#14263a" />
    <Glasses p={[-3.4, 4.3 + Math.sin(t * 1.8) * 0.14, -5.8]} s={0.92} rotY={0.35} t={t} />
    {[0, 1, 2, 3].map((i) => <Cyl key={i} p={[3.6, 0.35 + i * 0.62, -5.4]} rt={1.25 - i * 0.1} rb={1.25 - i * 0.1} h={0.55} color="#c9a227" line={2} />)}
    <CanvasPlane p={[3.6, 3.35, -5.4]} s={[1.5, 1.5]} px={[160, 160]} draw={(c, W, H) => { c.fillStyle = "#ffd36a"; c.beginPath(); c.arc(W / 2, H / 2, W / 2 - 4, 0, 7); c.fill(); c.fillStyle = "#7a5a10"; c.font = "900 104px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("€", W / 2, H / 2 + 4); }} />
    <Person p={[6.2, 0, -4.2]} h={3.9} look={suit} f={f} pose={{ mood: "worry", arms: "point", armK: 0.85, armR: [1, 0.3], lookX: -0.5, nerv: 0.4 }} />
    <Glow p={[0, 4.6, -6.4]} r={4.6} color="#ffd36a" o={0.28} />
    <Board p={[0, 12.6, -10.2]} w={13.4} bg="#14263a" frame="#ffd36a" lines={[{ t: "PENALTY FROM JAN 18", s: 96, c: "#ffd36a" }, { t: "CAPPED AT €10 MILLION", s: 72, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 9.5, -9.6]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[11.5, 1.15]} text="IF META KEEPS SELLING" bg="#2a0e14" fg="#ff9a8a" size={58} frame="#ff5a4a" /></group> : null}
  </>);
};
/* S3 7.62-15.48 PAYOFF middle: Amsterdam court orders stop selling, first nationwide ban */
const K3: Key[] = [{ t: 7.62, pos: [0, 4.6, 18], look: [0, 4.8, -6], fov: 60 }, { t: 15.48, pos: [0, 4.2, 14.6], look: [0, 4.8, -6], fov: 56 }];
const S3 = ({ t, f }: Ctx) => {
  const gK = seg(t, 9.7, 10.15, Easing.out(Easing.back(1.8)));
  const bK = seg(t, 13.3, 13.8, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[7.75, 0.1], [9.8, 0.11], [11.3, 0.09], [13.4, 0.1]]} /><Lights warm="#ffe9c4" />
    <Stars p={[0, 11, -11.5]} s={[28, 10]} t={t} />
    <Floor kind="tile" a="#3a2a1a" b="#2e2114" unit={2.6} w={60} d={52} />
    <Box p={[0, 6.4, -11.4]} s={[30, 12.8, 0.4]} color="#241a10" line={0} />
    {[-8.5, -4.3, 4.3, 8.5].map((x, i) => <Cyl key={i} p={[x, 5.6, -10.6]} rt={0.55} rb={0.65} h={11.2} color="#8a7a5a" line={1} />)}
    <Box p={[0, 2.1, -8.6]} s={[13, 4.2, 1.6]} color="#5a3a1e" line={2} />
    <Box p={[0, 4.35, -8.6]} s={[13.6, 0.35, 1.9]} color="#7a5228" line={2} />
    <Person p={[0, 4.5, -9.4]} h={4.1} look={judge} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [1, 0.15], lookX: 0 }} />
    <group position={[2.6, 5.1, -8.2]} rotation={[0, 0, -0.5 - gK * 0.7]}>
      <Cyl p={[0, 0.9, 0]} rt={0.13} rb={0.13} h={1.9} color="#7a5228" line={1} />
      <Cyl p={[0, 1.95, 0]} rt={0.42} rb={0.42} h={1.15} color="#5a3a1e" line={2} rot={[0, 0, Math.PI / 2]} />
    </group>
    <Glasses p={[-3.6, 2.5 + Math.sin(t * 1.7) * 0.12, -5.4]} s={0.8} rotY={-0.3} t={t} />
    <Cyl p={[3.9, 1.5, -5.6]} rt={1.5} rb={1.5} h={0.24} color="#c8102e" line={2} rot={[Math.PI / 2, 0, 0]} />
    <Box p={[3.9, 1.5, -5.42]} s={[2.5, 0.42, 0.12]} color="#f5f7fa" line={0} rot={[0, 0, -0.7]} />
    <Glow p={[0, 5.2, -7]} r={5} color="#ffd36a" o={0.3} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#241a10" frame="#ffd36a" lines={[{ t: "COURT: STOP SELLING", s: 104, c: "#ffd36a" }, { t: "RAY-BAN · OAKLEY · META", s: 68, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 9.5, -9.6]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 1.15]} text="FIRST NATIONWIDE BAN" bg="#2a0e14" fg="#ffd36a" size={62} frame="#ff5a4a" /></group> : null}
  </>);
};
/* S4 15.48-21.6 discreet frames, weak recording light, structural privacy breaches */
const K4: Key[] = [{ t: 15.48, pos: [-1.2, 4.6, 17.8], look: [0, 4.8, -6], fov: 60 }, { t: 21.6, pos: [0.4, 4.3, 14.8], look: [0, 4.8, -6], fov: 56 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 18.9, 19.4, Easing.out(Easing.back(1.8)));
  const dim = 1 - seg(t, 17.4, 18.4) * 0.85;
  return (<>
    <Cam t={t} keys={K4} impacts={[[15.6, 0.1], [17.8, 0.09], [19, 0.1]]} /><Lights warm="#cfe8ff" /><Canal t={t} wall="#101c2e" />
    <Glasses p={[0, 5 + Math.sin(t * 1.6) * 0.15, -5.4]} s={1.3} light={dim} t={t} />
    <Person p={[-5.8, 0, -4.1]} h={3.9} look={casual} f={f} pose={{ mood: "worry", arms: "head", lookX: 0.5, nerv: 0.5 }} />
    <Person p={[5.8, 0, -4.1]} h={3.9} look={suit} f={f} pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
    <Person p={[0, 0, -3.4]} h={3.6} look={judge} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [1, 0.5], lookX: 0.2 }} />
    <Glow p={[0, 5, -6.2]} r={4.8} color="#8ae8ff" o={0.3} />
    <Board p={[0, 12.6, -10.2]} w={13.4} bg="#101c2e" frame="#8ae8ff" lines={[{ t: "RECORDING LIGHT", s: 104, c: "#f5f7fa" }, { t: "TOO WEAK TO NOTICE", s: 76, c: "#ff9a8a" }]} />
    {bK > 0.02 ? <group position={[0, 9.5, -9.6]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[12.6, 1.15]} text="STRUCTURAL PRIVACY BREACHES" bg="#2a0e14" fg="#ffd36a" size={52} frame="#ff5a4a" /></group> : null}
  </>);
};
/* S5 21.6-26.57 Dutch recordings / AI training barred without legal basis */
const K5: Key[] = [{ t: 21.6, pos: [1.2, 4.6, 17.8], look: [0, 4.8, -6], fov: 60 }, { t: 26.57, pos: [0, 4.3, 15.2], look: [0, 4.8, -6], fov: 57 }];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 24, 24.5, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[21.75, 0.09], [23, 0.09], [24.1, 0.1]]} /><Lights warm="#cfe8ff" />
    <Stars p={[0, 11, -11.5]} s={[28, 10]} t={t} />
    <Floor kind="tile" a="#14202e" b="#0e1822" unit={2.6} w={60} d={52} />
    <Box p={[0, 6.4, -11.4]} s={[30, 12.8, 0.4]} color="#0c1622" line={0} />
    {[-6.4, 0, 6.4].map((x, i) => (
      <group key={i}>
        <Box p={[x, 4.3, -9.6]} s={[3.4, 8.6, 1.2]} color="#1a2a3e" line={2} />
        {[1.6, 3.4, 5.2, 7].map((y, j) => <Box key={j} p={[x, y, -8.92]} s={[2.7, 0.32, 0.12]} color={(i + j) % 2 ? "#38d9a9" : "#8ae8ff"} line={0} />)}
      </group>
    ))}
    <Glasses p={[-3.8, 2.6 + Math.sin(t * 1.9) * 0.13, -5.2]} s={0.78} rotY={0.4} t={t} />
    <Cyl p={[3.9, 3.4, -5.6]} rt={1.7} rb={1.7} h={0.24} color="#c8102e" line={2} rot={[Math.PI / 2, 0, 0]} />
    <Box p={[3.9, 3.4, -5.42]} s={[2.9, 0.46, 0.12]} color="#f5f7fa" line={0} rot={[0, 0, -0.7]} />
    <Person p={[6.4, 0, -4.2]} h={3.9} look={suit} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.4 }} />
    <Glow p={[0, 4.8, -6.4]} r={4.8} color="#38d9a9" o={0.26} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#0c1622" frame="#38d9a9" lines={[{ t: "NO AI TRAINING", s: 116, c: "#38d9a9" }, { t: "ON DUTCH RECORDINGS", s: 72, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 9.5, -9.6]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[12.2, 1.15]} text="WITHOUT A LEGAL BASIS" bg="#2a0e14" fg="#ffd36a" size={58} frame="#ff5a4a" /></group> : null}
  </>);
};
/* S6 26.57-31.68 owning/wearing NOT banned; Meta disagrees, will appeal */
const K6: Key[] = [{ t: 26.57, pos: [0, 4.6, 18], look: [0, 4.8, -6], fov: 60 }, { t: 31.68, pos: [0, 4.2, 14.8], look: [0, 4.8, -6], fov: 56 }];
const S6 = ({ t, f }: Ctx) => {
  const aK = seg(t, 28.6, 29.1, Easing.out(Easing.back(1.8)));
  const brandK = seg(t, 30.7, 31.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[26.7, 0.1], [28.7, 0.09], [30.8, 0.08]]} /><Lights warm="#ffe9c4" /><Canal t={t} wall="#0a1a2e" />
    <Glasses p={[-3.6, 4.6 + Math.sin(t * 1.8) * 0.14, -5.6]} s={0.95} rotY={-0.25} t={t} />
    <Person p={[3.4, 0, -4.4]} h={4.1} look={casual} f={f} pose={{ mood: "deadpan", arms: "up", lookX: -0.4 }} />
    <Person p={[6.4, 0, -4.2]} h={3.9} look={suit} f={f} pose={{ mood: "worry", arms: "point", armK: 0.85, armR: [1, 0.35], lookX: -0.5, nerv: 0.4 }} />
    <Glow p={[0, 4.6, -6.4]} r={4.8} color="#ffd36a" o={0.3} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#0a1a2e" frame="#38d9a9" lines={[{ t: "WEARING THEM?", s: 104, c: "#f5f7fa" }, { t: "NOT BANNED", s: 110, c: "#38d9a9" }]} />
    {aK > 0.02 && t < 30.7 ? <group position={[0, 9.5, -9.6]} scale={[aK, aK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 1.15]} text="META DISAGREES · WILL APPEAL" bg="#14263a" fg="#8ae8ff" size={56} frame="#38b6d9" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 9.5, -9.6]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 2.85, 7.62, 15.48, 21.6, 26.57, 31.68];
export const FbV180: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#160a10">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1624" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#160f08" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1420" trans="zoom">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#08141c" trans="whip">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1420" trans="zoom">{(c) => <S6 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,200,110,.06)" />
    <Captions />
  </AbsoluteFill>);
};
