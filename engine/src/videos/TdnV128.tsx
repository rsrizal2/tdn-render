// TDN #128 - Sheikh Hasina, 79, death sentence in absentia, party says try enter Mon 28 Dec via Benapole, ~10,000 personnel / 135 BGB platoons / 11 districts, sandbag wall, prison vans, clashes >=10 killed ~100 injured (Reuters + Al Jazeera 25 Dec 2026). Generic stand-ins only. 1945 frames 64.82s.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import type { Look } from "../style/puppet";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Barrier } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const anc: Look = { skin: "#8a5a3b", body: "#1d2a44", outfit: "suit", shirt: "#f5f7fa", hair: "short", hairColor: "#14100c", shoe: "#14141f" };
const guard: Look = { skin: "#6e452a", body: "#2e4a2e", outfit: "suit", shirt: "#c8d8b8", hair: "short", hairColor: "#14100c", shoe: "#14141f" };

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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.3) contrast(1.07) brightness(1.02)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
      <ThreeCanvas width={720} height={1280} camera={{ fov: 60, position: [0, 2, 8], near: 0.1, far: 200 }} gl={{ antialias: true }}>
        <color attach="background" args={[bg]} />{children({ t, f })}
      </ThreeCanvas>
      {!first && trans === "flash" ? <AbsoluteFill style={{ background: "#fff", opacity: 1 - clamp(f / 7) }} /> : null}
    </AbsoluteFill>
  );
};

const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.36]} px={[1024, 370]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);

/* sandbag wall rows */
const Sandbags = ({ x = 0, z = -6.2, rows = 4, cols = 9, s = 1 }: { x?: number; z?: number; rows?: number; cols?: number; s?: number }) => (<group position={[x, 0, z]} scale={[s, s, s]}>
  {Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, i) => (
    <Ball key={`${r}-${i}`} p={[(i - (cols - 1) / 2) * 1.02 + (r % 2) * 0.5, 0.42 + r * 0.72, (r % 2) * 0.18]} r={0.55} s={[1.05, 0.72, 0.8]} color={r % 2 ? "#b89a62" : "#c9ab72"} ink={0.035} />
  )))}
</group>);

/* HQ hero: Benapole border gate arch + barrier arm + sandbags + watchtower */
const GateHero = ({ x = 1.6, z = -5.4, t = 0, s = 1, arm = 0.12, tag = "BENAPOLE" }: { x?: number; z?: number; t?: number; s?: number; arm?: number; tag?: string }) => {
  const yaw = Math.sin(t * 0.4) * 0.16;
  return (<group position={[x, 0, z]} rotation={[0, yaw, 0]} scale={[s, s, s]}>
    <Cyl p={[0, 0.03, 0.6]} rt={3.6} h={0.06} color="#000000" line={0} />
    <Glow p={[0, 4.4, -1.4]} r={4.6} color="#ffd36a" o={0.15} />
    <CanvasPlane p={[0, 3.4, -1.6]} s={[8.6, 7.2]} px={[860, 720]} draw={(c, W, H) => {
      const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#7ec8e8"); g.addColorStop(0.55, "#cfe8d8"); g.addColorStop(1, "#5a8a4a");
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.fillStyle = "#ffd23a"; c.beginPath(); c.arc(W * 0.8, H * 0.16, 52, 0, 7); c.fill();
      c.fillStyle = "rgba(255,255,255,0.85)";
      for (let j = 0; j < 5; j++) { c.beginPath(); c.ellipse(W * (0.15 + j * 0.19), H * (0.12 + (j % 2) * 0.07), 74, 24, 0, 0, 7); c.fill(); }
      c.fillStyle = "#2e6a34";
      for (let j = 0; j < 9; j++) { const tx = W * (0.05 + j * 0.115); c.fillRect(tx - 7, H * 0.72, 14, H * 0.2); c.beginPath(); c.arc(tx, H * 0.66, 46, 0, 7); c.fill(); }
      c.fillStyle = "#3a3f4a"; c.beginPath(); c.moveTo(W * 0.38, H); c.lineTo(W * 0.47, H * 0.62); c.lineTo(W * 0.53, H * 0.62); c.lineTo(W * 0.62, H); c.closePath(); c.fill();
    }} />
    {/* gate pillars + arch */}
    <Box p={[-2.9, 3.1, 0]} s={[1.0, 6.2, 1.0]} color="#e8e0cc" line={3} />
    <Box p={[2.9, 3.1, 0]} s={[1.0, 6.2, 1.0]} color="#e8e0cc" line={3} />
    <Box p={[-2.9, 6.45, 0]} s={[1.3, 0.5, 1.3]} color="#14663c" line={2} />
    <Box p={[2.9, 6.45, 0]} s={[1.3, 0.5, 1.3]} color="#14663c" line={2} />
    <Box p={[0, 6.9, 0]} s={[7.4, 1.15, 1.05]} color="#14663c" line={3} />
    <CanvasPlane p={[0, 6.9, 0.56]} s={[7.1, 1.0]} px={[1024, 144]} draw={(c, W, H) => {
      c.fillStyle = "#14663c"; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
      c.fillStyle = "#e5233a"; c.beginPath(); c.arc(90, H / 2, 44, 0, 7); c.fill();
      c.beginPath(); c.arc(W - 90, H / 2, 44, 0, 7); c.fill();
      c.fillStyle = "#ffffff"; c.font = "900 84px Inter, Arial"; c.fillText(tag, W / 2, H / 2 + 4);
    }} />
    {/* road through gate */}
    <Box p={[0, 0.06, 1.6]} s={[4.6, 0.12, 5.2]} color="#2b3350" line={2} />
    {[0.2, 1.5, 2.8].map((zz, i) => <Box key={i} p={[0, 0.14, zz]} s={[0.28, 0.05, 0.85]} color="#ffd23a" line={1} />)}
    {/* barrier arm, striped, slowly testing */}
    <group position={[-2.35, 1.55, 0.9]} rotation={[0, 0, arm + Math.sin(t * 0.9) * 0.05]}>
      {Array.from({ length: 6 }, (_, i) => <Box key={i} p={[0.55 + i * 0.82, 0, 0]} s={[0.82, 0.3, 0.16]} color={i % 2 ? "#f5f7fa" : "#e5233a"} line={2} />)}
    </group>
    <Box p={[-2.45, 0.8, 0.9]} s={[0.55, 1.6, 0.55]} color="#c9a227" line={2} />
    {/* watchtower right */}
    <group position={[4.6, 0, -1.2]}>
      {[[-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]].map(([dx, dz], i) => <Box key={i} p={[dx, 2.4, dz]} s={[0.2, 4.8, 0.2]} color="#7a4a2a" line={2} />)}
      <Box p={[0, 5.3, 0]} s={[2.2, 1.5, 2.2]} color="#3a5a3a" line={3} />
      <Box p={[0, 5.45, 1.12]} s={[1.7, 0.8, 0.06]} color="#8ae8ff" line={1} />
      <Cyl p={[0, 6.45, 0]} rt={0.05} rb={1.85} h={0.85} color="#8a3a2a" line={2} />
      <Ball p={[0, 5.5, 1.25]} r={0.16} color="#ffd23a" ink={0.02} />
    </group>
    <Sandbags x={-1.2} z={2.5} rows={3} cols={7} s={0.92} />
  </group>);
};

/* giant passport booklet with REVOKED stamp */
const PassportHero = ({ x = 1.8, z = -5.2, t = 0, s = 1 }: { x?: number; z?: number; t?: number; s?: number }) => (
  <group position={[x, 3.9 + Math.sin(t * 1.3) * 0.1, z]} rotation={[0.04, Math.sin(t * 0.5) * 0.28, -0.06]} scale={[s, s, s]}>
    <Cyl p={[0, -3.85, 0.4]} rt={2.6} h={0.06} color="#000000" line={0} />
    <Glow p={[0, 0, -1.2]} r={4.2} color="#e5233a" o={0.14} />
    <Box p={[0, 0, 0]} s={[4.3, 6.1, 0.5]} color="#14663c" line={4} />
    <Box p={[-1.95, 0, 0.28]} s={[0.35, 6.1, 0.06]} color="#0d4a2a" line={1} />
    <CanvasPlane p={[0.15, 0, 0.3]} s={[3.9, 5.7]} px={[640, 936]} draw={(c, W, H) => {
      c.fillStyle = "#14663c"; c.fillRect(0, 0, W, H);
      c.strokeStyle = "#c9a227"; c.lineWidth = 10; c.strokeRect(36, 36, W - 72, H - 72);
      c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#ffd36a";
      c.font = "900 74px Inter, Arial"; c.fillText("PASSPORT", W / 2, 150);
      c.beginPath(); c.arc(W / 2, 380, 118, 0, 7); c.fillStyle = "#e5233a"; c.fill();
      c.strokeStyle = "#ffd36a"; c.lineWidth = 8; c.beginPath(); c.arc(W / 2, 380, 142, 0, 7); c.stroke();
      c.fillStyle = "#ffd36a"; c.font = "900 58px Inter, Arial"; c.fillText("NO TRAVEL", W / 2, 610);
      c.fillText("PERMIT", W / 2, 685);
      c.save(); c.translate(W / 2, 800); c.rotate(-0.22);
      c.strokeStyle = "#ff5a4c"; c.lineWidth = 12; c.strokeRect(-250, -62, 500, 124);
      c.fillStyle = "#ff5a4c"; c.font = "900 92px Inter, Arial"; c.fillText("REVOKED", 0, 6); c.restore();
    }} />
  </group>);

/* prison van hero */
const VanHero = ({ x = 1.7, z = -5.0, t = 0, s = 1, label = "PRISON VAN" }: { x?: number; z?: number; t?: number; s?: number; label?: string }) => (
  <group position={[x, Math.abs(Math.sin(t * 7)) * 0.03, z]} rotation={[0, Math.sin(t * 0.4) * 0.14, 0]} scale={[s, s, s]}>
    <Cyl p={[0, 0.03, 0.4]} rt={3.4} h={0.06} color="#000000" line={0} />
    <Glow p={[0, 2.6, -1.2]} r={4.4} color="#8ae8ff" o={0.13} />
    <Box p={[-0.6, 2.15, 0]} s={[5.6, 2.9, 2.3]} color="#3a4a6a" line={3} />
    <Box p={[2.95, 1.55, 0]} s={[1.7, 1.7, 2.2]} color="#2b3a56" line={3} />
    <Box p={[3.55, 1.95, 0]} s={[0.55, 0.85, 1.9]} color="#8ae8ff" line={2} />
    <CanvasPlane p={[-0.6, 2.5, 1.17]} s={[5.2, 1.7]} px={[1024, 336]} draw={(c, W, H) => {
      c.fillStyle = "#3a4a6a"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#101828"; for (let i = 0; i < 5; i++) c.fillRect(60 + i * 185, 42, 130, 105);
      c.strokeStyle = "#c9d8ee"; c.lineWidth = 7;
      for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { c.beginPath(); c.moveTo(82 + i * 185 + j * 34, 42); c.lineTo(82 + i * 185 + j * 34, 147); c.stroke(); }
      c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#ffffff";
      c.font = "900 92px Inter, Arial"; c.fillText(label, W / 2, 258);
    }} />
    {[-2.5, 2.6].map((dx, i) => (<group key={i} position={[dx, 0.72, 1.05]} rotation={[0, 0, -t * 2.2]}>
      <Cyl p={[0, 0, 0]} rt={0.72} h={0.42} color="#14141f" line={2} rot={[Math.PI / 2, 0, 0]} />
      <Cyl p={[0, 0, 0.24]} rt={0.34} h={0.08} color="#c9d8ee" line={1} rot={[Math.PI / 2, 0, 0]} />
    </group>))}
    <Ball p={[3.85, 1.15, 0.75]} r={0.2} color="#ffd23a" ink={0.02} />
    <Ball p={[3.85, 1.15, -0.75]} r={0.2} color="#ffd23a" ink={0.02} />
    <Box p={[-0.6, 3.85, 0]} s={[2.4, 0.28, 0.7]} color="#e5233a" line={2} />
  </group>);

/* drone */
const Drone = ({ t, x = 3.4, y = 8.6, z = -6.5 }: { t: number; x?: number; y?: number; z?: number }) => (
  <group position={[x + Math.sin(t * 0.8) * 1.3, y + Math.sin(t * 2.2) * 0.22, z]} rotation={[0.12, Math.sin(t * 0.8) * 0.5, 0.1]}>
    <Box p={[0, 0, 0]} s={[1.15, 0.34, 1.15]} color="#23232e" line={2} />
    {[[-0.85, -0.85], [0.85, -0.85], [-0.85, 0.85], [0.85, 0.85]].map(([dx, dz], i) => (<group key={i}>
      <Box p={[dx * 0.62, 0.08, dz * 0.62]} s={[0.85, 0.12, 0.16]} color="#3a3a4a" line={1} rot={[0, Math.atan2(dz, dx), 0]} />
      <Cyl p={[dx, 0.24, dz]} rt={0.52} h={0.05} color="#8ae8ff" line={1} />
    </group>))}
    <Ball p={[0, -0.32, 0.25]} r={0.24} color="#101828" ink={0.03} />
    <Ball p={[0, -0.36, 0.45]} r={0.1} color="#e5233a" ink={0.01} />
  </group>);

const Shell = ({ sign, signFg = "#ffd36a", floorA, floorB, wall }: { sign: string; signFg?: string; floorA: string; floorB: string; wall: string }) => (<>
  <Floor kind="tile" a={floorA} b={floorB} unit={2.4} w={60} d={56} />
  <Box p={[0, 6.4, -12.5]} s={[30, 12.8, 0.4]} color={wall} line={0} />
  <Sign p={[0, 15.8, -11]} s={[14.5, 1.2]} text={sign} bg="#101828" fg={signFg} size={118} frame="#c9a227" />
  <Glow p={[0, 11, -11]} r={7} color="#ffd36a" o={0.1} />
</>);

/* S1 hook 0-12.56 */
const K1: Key[] = [{ t: 0, pos: [0, 4.6, 18.4], look: [0, 4.5, -6], fov: 60 }, { t: 6, pos: [-2.6, 5.2, 16.4], look: [0.4, 4.4, -6], fov: 58 }, { t: 12.56, pos: [1.4, 4.5, 15.4], look: [0, 4.3, -6], fov: 57 }];
const S1 = ({ t, f }: Ctx) => { const bK = seg(t, 9.12, 9.57, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={K1} impacts={[[0.15, 0.1], [2.6, 0.08], [9.25, 0.09]]} /><Lights warm="#ffe9c4" />
  <Shell sign="THE DAILY TOON NEWS" floorA="#2e4a34" floorB="#223a28" wall="#2a4432" />
  {t < 9.12 ? <Board p={[0, 11.9, -10.6]} w={14.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "DEATH SENTENCE", s: 104, c: "#ff5a4c" }, { t: "HASINA RETURNS?", s: 92, c: "#ffffff" }, { t: "10,000 TROOPS WAIT", s: 84, c: "#ffd36a" }]} /> : null}
  {bK > 0.02 ? <group position={[0, 11.9, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={14.4} bg="#101828" frame="#ffd36a" lines={[{ t: "MONDAY DEC 28", s: 100, c: "#ffd36a" }, { t: "PARTY SAYS: BENAPOLE GATE", s: 66, c: "#ffffff" }]} /></group> : null}
  <GateHero x={1.7} t={t} s={1.12} />
  <Person p={[-5.1, 0, -1.7]} h={5.4} look={anc} f={f} pose={{ mood: "shock", arms: "point", lookX: 0.7 }} />
  <Person p={[-3.1, 0, -2.6]} h={4.6} look={guard} f={f} pose={{ mood: "flat", arms: "chest", lookX: 0.4 }} />
  <Barrier p={[5.9, 0, -2.4]} w={3.0} rotY={-0.35} /><Plant p={[6.7, 0, -4.8]} />
</>); };

/* S2 fled/tribunal/denies 12.56-23.18 */
const K2: Key[] = [{ t: 12.56, pos: [2.2, 4.8, 17.8], look: [-0.3, 4.3, -6], fov: 60 }, { t: 18, pos: [-2.4, 4.0, 15.6], look: [0.3, 4.2, -6], fov: 57 }, { t: 23.18, pos: [1.2, 4.6, 15.6], look: [0, 4.3, -6], fov: 57 }];
const S2 = ({ t, f }: Ctx) => { const aK = seg(t, 12.56, 13.01, Easing.out(Easing.back(1.7))); const bK = seg(t, 18.23, 18.68, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={K2} impacts={[[12.7, 0.09], [18.4, 0.1]]} /><Lights warm="#d8e9ff" />
  <Shell sign="EXILE SINCE AUGUST 2024" signFg="#8ae8ff" floorA="#26384e" floorB="#1c2c40" wall="#24384e" />
  {aK > 0.02 && t < 18.23 ? <group position={[0, 11.9, -10.6]} scale={[aK, aK, 1]}><Board p={[0, 0, 0]} w={14.4} bg="#0f1e2a" frame="#38b6d9" lines={[{ t: "15 YEARS IN POWER", s: 88, c: "#8ae8ff" }, { t: "ENDED BY AN UPRISING", s: 76, c: "#ffffff" }]} /></group> : null}
  {bK > 0.02 ? <group position={[0, 11.9, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={14.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "SHE DENIES ORDERING IT", s: 76, c: "#ff9a8a" }, { t: "\"POLITICALLY MOTIVATED\"", s: 70, c: "#ffffff" }]} /></group> : null}
  <GateHero x={-1.8} t={t} s={1.08} arm={0.55} tag="TRIBUNAL" />
  <Person p={[5.1, 0, -1.7]} h={5.4} look={anc} f={f} pose={{ mood: "flat", arms: "point", lookX: -0.7 }} />
  <Drone t={t} x={-5.6} y={6.7} /><Plant p={[-6.7, 0, -4.8]} />
</>); };

/* S3 passport/extradite 23.18-36.96 */
const K3: Key[] = [{ t: 23.18, pos: [-2.2, 4.7, 17.8], look: [0.3, 4.3, -6], fov: 60 }, { t: 30, pos: [2.5, 5.3, 15.8], look: [-0.3, 4.4, -6], fov: 57 }, { t: 36.96, pos: [1.2, 4.6, 15.6], look: [0, 4.3, -6], fov: 57 }];
const S3 = ({ t, f }: Ctx) => { const aK = seg(t, 23.18, 23.63, Easing.out(Easing.back(1.7))); const bK = seg(t, 32.56, 33.01, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={K3} impacts={[[23.35, 0.09], [26.7, 0.1], [33.8, 0.09]]} /><Lights warm="#ffe9c4" />
  <Shell sign="NO PASSPORT, NO PERMIT" floorA="#40321c" floorB="#2e2412" wall="#382c18" />
  {aK > 0.02 && t < 32.56 ? <group position={[0, 11.9, -10.6]} scale={[aK, aK, 1]}><Board p={[0, 0, 0]} w={14.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "PASSPORT REVOKED", s: 96, c: "#ff5a4c" }, { t: "REPLACEMENT REJECTED", s: 76, c: "#ffffff" }]} /></group> : null}
  {bK > 0.02 ? <group position={[0, 11.9, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={14.4} bg="#101828" frame="#ffd36a" lines={[{ t: "EXTRADITE HER", s: 100, c: "#ffd36a" }, { t: "AS A CONVICT, DHAKA SAYS", s: 66, c: "#ffffff" }]} /></group> : null}
  <PassportHero x={1.9} t={t} s={1.22} />
  <Person p={[-5.1, 0, -1.7]} h={5.4} look={anc} f={f} pose={{ mood: "shock", arms: "point", lookX: 0.7 }} />
  <Sandbags x={-2.2} z={-2.2} rows={3} cols={6} s={0.85} /><Plant p={[6.7, 0, -4.8]} />
</>); };

/* S4 sandbag wall / platoons 36.96-46.03 */
const K4: Key[] = [{ t: 36.96, pos: [2.0, 4.7, 17.8], look: [-0.3, 4.4, -6], fov: 60 }, { t: 41.5, pos: [-2.0, 4.2, 15.8], look: [0.3, 4.4, -6], fov: 57 }, { t: 46.03, pos: [0.8, 4.6, 15.6], look: [0, 4.3, -6], fov: 57 }];
const S4 = ({ t, f }: Ctx) => { const aK = seg(t, 36.96, 37.41, Easing.out(Easing.back(1.7))); const bK = seg(t, 39.66, 40.11, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={K4} impacts={[[37.15, 0.1], [42.4, 0.09]]} /><Lights warm="#e8ffd8" />
  <Shell sign="A WALL OF SANDBAGS" signFg="#a6e34d" floorA="#2a4432" floorB="#1e3424" wall="#14241a" />
  {aK > 0.02 && t < 39.66 ? <group position={[0, 11.9, -10.6]} scale={[aK, aK, 1]}><Board p={[0, 0, 0]} w={14.4} bg="#0c2a10" frame="#76b900" lines={[{ t: "BORDER = SANDBAG WALL", s: 82, c: "#a6e34d" }, { t: "BENAPOLE CROSSING", s: 80, c: "#ffffff" }]} /></group> : null}
  {bK > 0.02 ? <group position={[0, 11.9, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={14.4} bg="#101828" frame="#8ae8ff" lines={[{ t: "135 PLATOONS", s: 108, c: "#8ae8ff" }, { t: "ACROSS 11 DISTRICTS", s: 80, c: "#ffffff" }]} /></group> : null}
  <GateHero x={-1.7} t={t} s={1.1} arm={0.05} />
  <Drone t={t} x={5.4} y={6.9} />
  <Person p={[5.2, 0, -1.8]} h={5.2} look={guard} f={f} pose={{ mood: "flat", arms: "chest", lookX: -0.5 }} />
  <Person p={[3.4, 0, -2.8]} h={4.6} look={guard} f={f} pose={{ mood: "flat", arms: "point", lookX: -0.6 }} />
</>); };

/* S5 prison vans + clashes (sober) 46.03-55.54 */
const K5: Key[] = [{ t: 46.03, pos: [-2.0, 4.7, 17.8], look: [0.3, 4.3, -6], fov: 60 }, { t: 50.8, pos: [2.2, 4.4, 15.8], look: [-0.3, 4.3, -6], fov: 57 }, { t: 55.54, pos: [0.8, 4.6, 15.6], look: [0, 4.3, -6], fov: 57 }];
const S5 = ({ t, f }: Ctx) => { const aK = seg(t, 46.03, 46.48, Easing.out(Easing.back(1.7))); const bK = seg(t, 50.8, 51.25, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={K5} impacts={[[47.65, 0.09], [51.25, 0.08]]} /><Lights warm="#d8e9ff" />
  <Shell sign="DHAKA AIRPORT ON ALERT" signFg="#8ae8ff" floorA="#26384e" floorB="#1c2c40" wall="#24384e" />
  {aK > 0.02 && t < 50.8 ? <group position={[0, 11.9, -10.6]} scale={[aK, aK, 1]}><Board p={[0, 0, 0]} w={14.4} bg="#0f1e2a" frame="#38b6d9" lines={[{ t: "4 PRISON VANS", s: 108, c: "#8ae8ff" }, { t: "UP TO 300 DETAINEES", s: 80, c: "#ffffff" }]} /></group> : null}
  {bK > 0.02 ? <group position={[0, 11.9, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={14.4} bg="#181c26" frame="#8a96b8" lines={[{ t: "CLASHES LAST WEEK", s: 84, c: "#c9d8ee" }, { t: "AT LEAST 10 KILLED, ~100 HURT", s: 62, c: "#ffffff" }]} /></group> : null}
  <VanHero x={1.5} t={t} s={1.12} />
  <Person p={[-5.1, 0, -1.7]} h={5.4} look={anc} f={f} pose={{ mood: "flat", arms: "point", lookX: 0.7 }} />
  <Barrier p={[-5.9, 0, -2.2]} w={2.8} rotY={0.35} /><Plant p={[6.7, 0, -4.8]} />
</>); };

/* S6 dates shifted + payoff question 55.54-64.82 */
const K6: Key[] = [{ t: 55.54, pos: [2.0, 4.8, 17.8], look: [-0.3, 4.4, -6], fov: 60 }, { t: 60.5, pos: [-1.6, 4.3, 15.8], look: [0.3, 4.4, -6], fov: 57 }, { t: 64.82, pos: [0, 4.4, 15.2], look: [0, 4.4, -6], fov: 57 }];
const S6 = ({ t, f }: Ctx) => { const aK = seg(t, 55.54, 55.99, Easing.out(Easing.back(1.7))); const bK = seg(t, 59.58, 60.03, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={K6} impacts={[[55.7, 0.09], [60.55, 0.1]]} /><Lights warm="#ffe9c4" />
  <Shell sign="IF SHE REACHES THAT GATE" floorA="#2e4a34" floorB="#223a28" wall="#2a4432" />
  {aK > 0.02 && t < 59.58 ? <group position={[0, 11.9, -10.6]} scale={[aK, aK, 1]}><Board p={[0, 0, 0]} w={14.4} bg="#101828" frame="#ffd36a" lines={[{ t: "DATES ALREADY SHIFTED", s: 82, c: "#ffd36a" }, { t: "DEC 25-27  ->  MONDAY 28", s: 76, c: "#ffffff" }]} /></group> : null}
  {bK > 0.02 ? <group position={[0, 11.9, -10.6]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={14.4} bg="#2a0f14" frame="#e5233a" lines={[{ t: "ARREST HER?", s: 108, c: "#ff5a4c" }, { t: "OR A CRISIS AT THE GATE?", s: 72, c: "#ffffff" }]} /></group> : null}
  <GateHero x={1.7} t={t} s={1.12} arm={0.3} />
  <Person p={[-5.1, 0, -1.7]} h={5.4} look={anc} f={f} pose={{ mood: "shock", arms: "point", lookX: 0.7 }} />
  <Drone t={t} x={-5.6} y={6.7} /><Barrier p={[5.9, 0, -2.4]} w={3.0} rotY={-0.35} />
</>); };

const CUTS = [0, 12.56, 23.18, 36.96, 46.03, 55.54, 64.82];
export const TdnV128: React.FC = () => { const f = useCurrentFrame(), t = f / FPS; return (
  <AbsoluteFill style={{ background: "#000" }}><Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1e3424">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#1c2c40" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#2e2412" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#1e3424" trans="whip">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#1c2c40" trans="zoom">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#1e3424" trans="flash">{(c) => <S6 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint={t < 23.18 ? "rgba(255,90,76,.05)" : t < 46.03 ? "rgba(255,211,106,.05)" : "rgba(80,180,255,.05)"} />
    <Captions /></AbsoluteFill>); };
