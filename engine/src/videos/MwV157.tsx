// MW #157 Coinbase $87.5M fake deposits (2 Jan 2027) — premake 2 Jan 2027, slot MARKET WIRE 05:00 WITA. Generic stand-ins, no logos/real faces.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key, SpotCone, Stars } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const lookA: Look = { skin: "#c98a5e", body: "#2a5a7a", outfit: "shirt", shirt: "#2a5a7a", hair: "short", hairColor: "#1a1a1a", shoe: "#f5f7fa" };
const lookB: Look = { skin: "#a86a42", body: "#7a2a3a", outfit: "shirt", shirt: "#7a2a3a", hair: "short", hairColor: "#241a12", shoe: "#2a2a2a" };
const lookC: Look = { skin: "#e8b88a", body: "#2a7a4a", outfit: "shirt", shirt: "#2a7a4a", hair: "short", hairColor: "#5a3a1a", shoe: "#f5f7fa" };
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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.22) contrast(1.07) brightness(1.02)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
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
const Backdrop: React.FC<{ t: number; wall: string; floorA: string; floorB: string; accent: string }> = ({ t, wall, floorA, floorB, accent }) => (<>
  <Stars p={[0, 11, -11.5]} s={[28, 10]} t={t} />
  <Floor kind="tile" a={floorA} b={floorB} unit={2.4} w={60} d={52} />
  <Box p={[0, 0.06, -7.8]} s={[30, 0.1, 0.5]} color={accent} line={0} />
  {[-10.5, 10.5].map((x, i) => (<group key={i}>
    <Box p={[x, 4.2, -11]} s={[5.5, 8.4, 1.2]} color={wall} line={2} />
    {[1.8, 3.4, 5.0, 6.6].map((y, j) => <Box key={j} p={[x, y, -10.32]} s={[4.8, 0.85, 0.1]} color={accent} line={0} />)}
  </group>))}
  <Box p={[0, 11.6, -14.2]} s={[34, 4.2, 0.4]} color={wall} line={0} />
  {[-8, 8].map((x, i) => <group key={i}><SpotCone p={[x, 12.6, -8]} h={11} r={4.2} color="#ffd9a0" o={0.1} /><Glow p={[x, 12.5, -8]} r={1.5} color="#ffb84a" o={0.42} /></group>)}
</>);
const House: React.FC<{ p: V3; s?: number; c: string; roof?: string }> = ({ p, s = 1, c, roof = "#8a3a20" }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 1.5, 0]} s={[3.4, 3.0, 2.2]} color={c} line={2} />
    <Box p={[0, 3.35, 0]} s={[2.15, 2.15, 2.6]} color={roof} line={2} rot={[0, 0, Math.PI / 4]} />
    <Box p={[0, 1.05, 1.14]} s={[0.95, 2.1, 0.1]} color="#3a2412" line={1} />
    {[-1.05, 1.05].map((x, i) => <Box key={i} p={[x, 2.0, 1.14]} s={[0.85, 0.85, 0.1]} color="#ffe9b0" line={1} />)}
  </group>
);


/* ---- heroes ---- */
const Mountain: React.FC<{ p: V3; t: number; label: string }> = ({ p, t, label }) => (<group position={p}>
  <Cyl p={[-2.6, 3.4, -1.2]} rt={0.15} rb={4.6} h={6.8} color="#5a6a7e" line={2} />
  <Cyl p={[-2.6, 5.9, -1.2]} rt={0.15} rb={1.75} h={1.9} color="#f2f6fa" line={1} />
  <Cyl p={[3.1, 2.7, -2.2]} rt={0.15} rb={3.6} h={5.4} color="#48586c" line={2} />
  <Cyl p={[3.1, 4.65, -2.2]} rt={0.15} rb={1.35} h={1.5} color="#e8f0f8" line={1} />
  <Box p={[0, 0.5, 0.6]} s={[12.5, 1.0, 4.6]} color="#eef4fa" line={2} />
  <House p={[-3.4, 0.9, 1.0]} s={0.82} c="#e8d8b8" roof="#f2f6fa" />
  <House p={[0.2, 0.75, 1.3]} s={0.7} c="#d8c8a8" roof="#f2f6fa" />
  <House p={[3.6, 0.85, 0.9]} s={0.78} c="#e2d2ae" roof="#f2f6fa" />
  {Array.from({ length: 26 }).map((_, i) => { const x = -6 + (i * 37 % 120) / 10, y = 9.5 - ((t * 1.6 + i * 0.73) % 8.5); return <Ball key={i} p={[x + Math.sin(t + i) * 0.25, y, 1.6]} r={0.11} color="#ffffff" />; })}
  <Sign p={[0, 8.35, 0.4]} s={[7.6, 1.1]} text={label} bg="#0d1c2e" fg="#bfe0ff" size={64} frame="#5a8ab8" />
</group>);
const Coin: React.FC<{ p: V3; t: number; sym: string; label: string; color?: string; down?: boolean }> = ({ p, t, sym, label, color = "#f7931a", down }) => (<group position={p}>
  <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#140f08" line={2} />
  <group position={[0, 4.9 + Math.sin(t * 1.8) * 0.16, 0]} rotation={[0, Math.sin(t * 0.9) * 0.22, 0]}>
    <Cyl p={[0, 0, 0]} rt={2.9} rb={2.9} h={0.65} color={color} line={3} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 0, 0.36]} rt={2.35} rb={2.35} h={0.14} color="#ffd36a" line={1} rot={[Math.PI / 2, 0, 0]} />
    <CanvasPlane p={[0, 0, 0.52]} s={[3.4, 3.4]} px={[384, 384]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#7a4a03"; c.font = "900 250px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(sym, W / 2, H / 2 + 8); }} />
  </group>
  {[-4.6, 4.6].map((x, i) => (<group key={i} position={[x, 0.6, 0.9]}>{[0, 0.42, 0.84].map((y, j) => <Cyl key={j} p={[0, 0.25 + y, 0]} rt={0.78} rb={0.78} h={0.36} color="#c9a227" line={2} />)}</group>))}
  <group position={[0, 8.7 + Math.sin(t * 2) * 0.1, 0.7]} rotation={[0, 0, down ? -0.34 : 0.34]}>
    <Box p={[0, 0, 0]} s={[6.8, 0.55, 0.55]} color={down ? "#e5233a" : "#2fd46a"} line={2} />
    <Cyl p={[3.95, 0, 0]} rt={0.02} rb={0.95} h={1.6} color={down ? "#e5233a" : "#2fd46a"} line={2} rot={[0, 0, -Math.PI / 2]} />
  </group>
  <Sign p={[0, 1.35, 1.15]} s={[8.6, 1.1]} text={label} bg="#101828" fg="#ffd36a" size={62} frame="#c9a227" />
</group>);
const Bars: React.FC<{ p: V3; t: number; items: [string, number, string][]; label: string }> = ({ p, t, items, label }) => (<group position={p}>
  <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 3.8]} color="#101014" line={2} />
  {items.map((it, i) => { const x = (i - (items.length - 1) / 2) * 3.7, h = it[1]; return (<group key={i} position={[x, 0, 0]}>
    <Box p={[0, 0.6 + h / 2, -0.4]} s={[2.7, h, 1.9]} color={it[2]} line={3} />
    {[0.2, 0.4, 0.6, 0.8].map((f, j) => <Box key={j} p={[0, 0.6 + h * f, 0.58]} s={[2.3, 0.12, 0.08]} color="#101014" line={0} />)}
    <Sign p={[0, 1.25 + h, 0.6]} s={[3.6, 0.9]} text={it[0]} bg="#101828" fg="#f5f7fa" size={54} frame={it[2]} />
  </group>); })}
  <Sign p={[0, 1.3, 1.15]} s={[9.2, 1.05]} text={label} bg="#101828" fg="#ffd36a" size={60} frame="#c9a227" />
</group>);
const Phone: React.FC<{ p: V3; t: number; label: string; slash?: boolean }> = ({ p, t, label, slash }) => (<group position={p}>
  <group position={[0, 4.6 + Math.sin(t * 1.6) * 0.12, 0]} rotation={[0, Math.sin(t * 0.7) * 0.14, 0]}>
    <Box p={[0, 0, 0]} s={[4.4, 8.8, 0.5]} color="#14141f" line={3} />
    <Box p={[0, 0, 0.3]} s={[3.9, 8.1, 0.12]} color="#1d3a5f" line={1} />
    {["#e5233a", "#2fd46a", "#38b6d9", "#ffd36a", "#b86ad9", "#ff8a3a"].map((c, i) => <Box key={i} p={[-1.25 + (i % 3) * 1.25, 2.9 - Math.floor(i / 3) * 1.5, 0.42]} s={[1.0, 1.0, 0.1]} color={c} line={1} />)}
    <Box p={[0, -0.4, 0.42]} s={[3.2, 1.7, 0.1]} color="#f5f7fa" line={1} />
    <CanvasPlane p={[0, -0.4, 0.52]} s={[3.1, 1.6]} px={[512, 264]} draw={(c, W, H) => { c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#b81e14"; c.font = "900 92px Inter, Arial"; c.fillText("UNDER 15", W / 2, H / 2 - 52); c.fillStyle = "#14141f"; c.font = "900 84px Inter, Arial"; c.fillText("NO ACCOUNT", W / 2, H / 2 + 52); }} />
    <Box p={[0, -2.6, 0.42]} s={[2.6, 0.55, 0.1]} color="#38b6d9" line={1} />
    <Ball p={[0, -3.85, 0.42]} r={0.28} color="#f5f7fa" />
    {slash ? <Box p={[0, 0, 0.75]} s={[0.55, 10.6, 0.3]} color="#e5233a" line={2} rot={[0, 0, 0.62]} /> : null}
  </group>
  <Sign p={[0, 9.85, 0.4]} s={[8.2, 1.1]} text={label} bg="#101828" fg="#bfe0ff" size={62} frame="#38b6d9" />
</group>);
const Doc: React.FC<{ p: V3; t: number; label: string; stamp: string }> = ({ p, t, label, stamp }) => (<group position={p}>
  <group position={[0, 4.7 + Math.sin(t * 1.4) * 0.1, 0]} rotation={[0, Math.sin(t * 0.6) * 0.12, 0]}>
    <Box p={[0, 0, 0]} s={[6.4, 8.6, 0.4]} color="#f5f2ea" line={3} />
    <Box p={[0, 3.55, 0.24]} s={[6.4, 1.25, 0.1]} color="#1d2a44" line={1} />
    <CanvasPlane p={[0, 3.55, 0.36]} s={[6.1, 1.1]} px={[768, 140]} draw={(c, W, H) => { c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#ffd36a"; c.font = "900 76px Inter, Arial"; c.fillText(label, W / 2, H / 2 + 3); }} />
    {[2.2, 1.35, 0.5, -0.35, -1.2].map((y, i) => <Box key={i} p={[0, y, 0.26]} s={[5.2 - (i % 2) * 0.9, 0.34, 0.08]} color="#8a96a8" line={0} />)}
    <group position={[1.55, -2.75, 0.4]} rotation={[0, 0, -0.22]}>
      <Cyl p={[0, 0, 0]} rt={1.35} rb={1.35} h={0.16} color="#b81e14" line={2} rot={[Math.PI / 2, 0, 0]} />
      <CanvasPlane p={[0, 0, 0.14]} s={[2.5, 2.5]} px={[320, 320]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#fff"; c.font = "900 92px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(stamp, W / 2, H / 2 + 4); }} />
    </group>
    <Box p={[-2.1, -2.9, 0.26]} s={[2.2, 0.3, 0.08]} color="#1d2a44" line={0} rot={[0, 0, 0.16]} />
  </group>
</group>);
const Hoop: React.FC<{ p: V3; t: number; label: string; ballColor?: string }> = ({ p, t, label, ballColor = "#e07830" }) => { const ph = (t % 2.4) / 2.4, by = 8.6 - ph * ph * 3.4, bx = -3.4 + ph * 3.4; return (<group position={p}>
  <Box p={[0, 0.25, 0]} s={[12.5, 0.5, 5.4]} color="#8a5a2e" line={2} />
  {[-4, 0, 4].map((x, i) => <Box key={i} p={[x, 0.53, 0]} s={[0.14, 0.06, 5.0]} color="#f5f7fa" line={0} />)}
  <Cyl p={[3.4, 4.4, -0.6]} rt={0.3} h={8.8} color="#2a2a3a" line={2} />
  <Box p={[1.9, 8.55, -0.6]} s={[3.4, 0.4, 0.4]} color="#2a2a3a" line={2} />
  <Box p={[0.35, 7.9, -0.6]} s={[3.6, 2.5, 0.28]} color="#f5f7fa" line={3} />
  <Box p={[0.35, 7.55, -0.4]} s={[1.7, 1.25, 0.1]} color="#e5233a" line={1} />
  {Array.from({ length: 10 }).map((_, i) => { const a = i * Math.PI / 5; return <Ball key={i} p={[0.35 + Math.cos(a) * 0.85, 6.85, 0.35 + Math.sin(a) * 0.85]} r={0.13} color="#e5233a" />; })}
  {[0, 1, 2].map((i) => <Cyl key={i} p={[0.35, 6.35 - i * 0.34, 0.35]} rt={0.78 - i * 0.14} rb={0.78 - i * 0.14} h={0.07} color="#dfe9f2" line={0} />)}
  <Ball p={[bx, by, 0.35]} r={0.78} color={ballColor} />
  <Box p={[bx, by, 0.35]} s={[1.62, 0.12, 1.62]} color="#2a1a10" line={0} rot={[0, t * 2, 0]} />
  <Sign p={[-2.6, 9.9, 0.2]} s={[7.8, 1.1]} text={label} bg="#101828" fg="#ffd36a" size={62} frame="#e07830" />
</group>); };
const Bus: React.FC<{ p: V3; t: number; label: string; color?: string }> = ({ p, t, label, color = "#2a5a7a" }) => (<group position={p}>
  <Box p={[0, 0.18, 1.6]} s={[13, 0.36, 3.4]} color="#2a2a3a" line={1} />
  {[0, 1, 2, 3, 4, 5].map((i) => <Box key={i} p={[-5.4 + i * 2.15, 0.4, 1.6]} s={[1.15, 0.1, 0.4]} color="#ffd36a" line={0} />)}
  <group position={[Math.sin(t * 0.55) * 0.55, Math.abs(Math.sin(t * 5)) * 0.05, 0]}>
    <Box p={[0, 3.1, 0]} s={[10.6, 4.3, 3.0]} color={color} line={3} />
    <Box p={[0, 4.55, 1.53]} s={[10.0, 1.35, 0.1]} color="#bfe0ff" line={1} />
    {[-4, -2, 0, 2, 4].map((x, i) => <Box key={i} p={[x, 4.55, 1.6]} s={[0.24, 1.35, 0.08]} color="#14141f" line={0} />)}
    <Box p={[0, 2.15, 1.53]} s={[10.0, 0.7, 0.1]} color="#ffd36a" line={1} />
    <CanvasPlane p={[0, 2.15, 1.66]} s={[9.6, 0.68]} px={[1024, 74]} draw={(c, W, H) => { c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#14141f"; c.font = "900 54px Inter, Arial"; c.fillText(label, W / 2, H / 2 + 2); }} />
    {[-3.7, 3.7].map((x, i) => <group key={i}><Cyl p={[x, 0.95, 1.45]} rt={0.95} rb={0.95} h={0.5} color="#14141f" line={2} rot={[Math.PI / 2, 0, 0]} /><Ball p={[x, 0.95, 1.75]} r={0.36} color="#d8e2ea" /></group>)}
    <Ball p={[-5.0, 2.9, 1.55]} r={0.3} color="#ffe9b0" /><Ball p={[5.0, 2.9, 1.55]} r={0.3} color="#ffe9b0" />
  </group>
</group>);
const Cinema: React.FC<{ p: V3; t: number; label: string }> = ({ p, t, label }) => (<group position={p}>
  <Box p={[0, 5.6, -1.6]} s={[11.6, 6.8, 0.5]} color="#14141f" line={3} />
  <Box p={[0, 5.6, -1.28]} s={[10.8, 6.0, 0.12]} color="#3a1a4a" line={1} />
  <group position={[0, 6.5 + Math.sin(t * 1.5) * 0.12, -1.05]}>
    <Box p={[0, -0.55, 0]} s={[3.6, 0.85, 0.4]} color="#ffd36a" line={2} />
    {[-1.35, 0, 1.35].map((x, i) => <Cyl key={i} p={[x, 0.35, 0]} rt={0.08} rb={0.62} h={1.5} color="#ffd36a" line={2} />)}
    {[-1.35, 0, 1.35].map((x, i) => <Ball key={i} p={[x, 1.25, 0]} r={0.3} color="#e5233a" />)}
  </group>
  <CanvasPlane p={[0, 3.6, -1.05]} s={[9.6, 1.5]} px={[1024, 160]} draw={(c, W, H) => { c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#ffd36a"; c.font = "900 118px Inter, Arial"; c.fillText(label, W / 2, H / 2 + 4); }} />
  {[-4.6, -2.3, 0, 2.3, 4.6].map((x, i) => (<group key={i} position={[x, 0, 1.7]}>
    <Box p={[0, 0.85, 0]} s={[1.9, 1.7, 1.4]} color="#8a1626" line={2} />
    <Box p={[0, 1.95, -0.55]} s={[1.9, 1.5, 0.5]} color="#a81e30" line={2} />
  </group>))}
  {[-5.9, 5.9].map((x, i) => <group key={i}><Cyl p={[x, 4.6, -1.2]} rt={0.34} h={9.2} color="#7a1626" line={2} /><Ball p={[x, 9.45, -1.2]} r={0.5} color="#ffd36a" /></group>)}
</group>);
const Car: React.FC<{ p: V3; t: number; label: string; color?: string }> = ({ p, t, label, color = "#b81e14" }) => (<group position={p}>
  <Box p={[0, 0.18, 1.4]} s={[13, 0.36, 3.6]} color="#2a2a3a" line={1} />
  {[0, 1, 2, 3, 4, 5].map((i) => <Box key={i} p={[-5.4 + i * 2.15, 0.4, 1.4]} s={[1.15, 0.1, 0.4]} color="#f5f7fa" line={0} />)}
  <group position={[Math.sin(t * 0.6) * 0.4, Math.abs(Math.sin(t * 6)) * 0.04, 0]}>
    <Box p={[0, 1.85, 0]} s={[9.6, 1.9, 3.1]} color={color} line={3} />
    <Box p={[-0.4, 3.35, 0]} s={[5.4, 1.7, 2.9]} color={color} line={3} />
    <Box p={[-0.4, 3.45, 1.48]} s={[4.7, 1.25, 0.1]} color="#bfe0ff" line={1} />
    <Box p={[-0.4, 3.45, 1.56]} s={[0.28, 1.25, 0.08]} color="#14141f" line={0} />
    <Box p={[4.55, 2.15, 0]} s={[0.7, 0.85, 2.7]} color="#2a2a3a" line={2} />
    <Ball p={[4.95, 2.3, 0.95]} r={0.34} color="#ffe9b0" /><Ball p={[4.95, 2.3, -0.95]} r={0.34} color="#ffe9b0" />
    <Box p={[0, 1.35, 1.58]} s={[9.0, 0.4, 0.08]} color="#ffd36a" line={0} />
    {[-3.3, 3.3].map((x, i) => <group key={i}><Cyl p={[x, 0.95, 1.45]} rt={0.98} rb={0.98} h={0.55} color="#14141f" line={2} rot={[Math.PI / 2, 0, 0]} /><Ball p={[x, 0.95, 1.78]} r={0.4} color="#d8e2ea" /></group>)}
  </group>
  <Sign p={[0, 6.3, 0.4]} s={[8.4, 1.15]} text={label} bg="#101828" fg="#ffd36a" size={64} frame="#e5233a" />
</group>);
const Copper: React.FC<{ p: V3; t: number; label: string }> = ({ p, t, label }) => (<group position={p}>
  <Box p={[0, 0.3, 0]} s={[11.5, 0.6, 4.2]} color="#1a0f08" line={2} />
  {[0, 1, 2, 3].map((r) => <group key={r}>{[-1, 0, 1].map((c) => (
    <Box key={c} p={[c * 3.1 + (r % 2 ? 0.5 : -0.5), 1.25 + r * 1.32, (r % 2 ? -0.5 : 0.3)]} s={[2.85, 1.2, 1.9]} color={["#c96a2e", "#e07830", "#a8551e", "#d97a3a"][(r + c + 4) % 4]} line={3} />
  ))}</group>)}
  <group position={[0, 7.6 + Math.sin(t * 1.7) * 0.14, 0.6]} rotation={[0, Math.sin(t * 0.8) * 0.2, 0]}>
    <Cyl p={[0, 0, 0]} rt={1.7} rb={1.7} h={0.5} color="#e07830" line={3} rot={[Math.PI / 2, 0, 0]} />
    <CanvasPlane p={[0, 0, 0.42]} s={[2.9, 2.9]} px={[320, 320]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#fff2e2"; c.font = "900 150px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("Cu", W / 2, H / 2 + 6); }} />
  </group>
  <Sign p={[0, 1.35, 2.0]} s={[9.0, 1.1]} text={label} bg="#101828" fg="#ffb84a" size={62} frame="#e07830" />
</group>);
const Stadium: React.FC<{ p: V3; t: number; label: string }> = ({ p, t, label }) => { const ph = (t % 2.8) / 2.8, bx = -4.6 + ph * 9.2, by = 1.1 + Math.sin(ph * Math.PI) * 4.6; return (<group position={p}>
  <Box p={[0, 0.25, 0.6]} s={[13, 0.5, 6.2]} color="#1e6a34" line={2} />
  {[-5, -2.5, 0, 2.5, 5].map((x, i) => <Box key={i} p={[x, 0.53, 0.6]} s={[0.18, 0.06, 5.6]} color="#f5f7fa" line={0} />)}
  <group position={[4.9, 0, -0.9]}>
    <Cyl p={[0, 2.2, 0]} rt={0.2} h={4.4} color="#ffd36a" line={2} />
    <Cyl p={[0, 4.4, 0]} rt={0.2} h={3.6} color="#ffd36a" line={2} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 6.1, 1.7]} rt={0.2} h={3.6} color="#ffd36a" line={2} />
    <Cyl p={[0, 6.1, -1.7]} rt={0.2} h={3.6} color="#ffd36a" line={2} />
  </group>
  {[-5.6, -3.4, -1.2, 1.0, 3.2].map((x, i) => <group key={i}><Box p={[x, 6.9 + (i % 2) * 0.7, -2.9]} s={[2.0, 1.5, 0.5]} color={["#e07830", "#2a2a3a", "#e07830", "#2a2a3a", "#e07830"][i]} line={2} /></group>)}
  <Ball p={[bx, by, 1.3]} r={0.72} color="#8a4a22" s={[1.45, 0.9, 0.9]} />
  <Box p={[bx, by, 1.95]} s={[0.7, 0.14, 0.1]} color="#f5f7fa" line={0} rot={[0, 0, ph * 6]} />
  <Sign p={[-2.4, 9.7, 0.2]} s={[8.2, 1.1]} text={label} bg="#101828" fg="#ffd36a" size={62} frame="#e07830" />
</group>); };
const Exchange: React.FC<{ p: V3; t: number; label: string }> = ({ p, t, label }) => (<group position={p}>
  <Box p={[0, 0.35, 0]} s={[12.6, 0.7, 4.4]} color="#2a2a3a" line={2} />
  {[-5.2, -3.1, -1.05, 1.05, 3.1, 5.2].map((x, i) => <group key={i}><Cyl p={[x, 4.3, 0]} rt={0.52} rb={0.6} h={7.2} color="#e9e4d8" line={2} /><Box p={[x, 8.05, 0]} s={[1.45, 0.5, 1.45]} color="#c9a227" line={2} /></group>)}
  <Box p={[0, 8.75, 0]} s={[13.2, 0.95, 2.6]} color="#1d2a44" line={3} />
  <Cyl p={[0, 9.85, 0]} rt={0.1} rb={3.4} h={1.5} color="#1d2a44" line={2} />
  <CanvasPlane p={[0, 8.75, 1.36]} s={[11.5, 0.85]} px={[1024, 76]} draw={(c, W, H) => { c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#ffd36a"; c.font = "900 56px Inter, Arial"; c.fillText(label, W / 2, H / 2 + 2); }} />
  <group position={[0, 3.6 + Math.sin(t * 1.8) * 0.14, 1.5]}>
    <Cyl p={[0, 0, 0]} rt={1.55} rb={1.55} h={0.45} color="#c9a227" line={3} rot={[Math.PI / 2, 0, 0]} />
    <CanvasPlane p={[0, 0, 0.36]} s={[2.6, 2.6]} px={[320, 320]} draw={(c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = "#5a3f03"; c.font = "900 190px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("$", W / 2, H / 2 + 6); }} />
  </group>
</group>);

type BullPose = "point" | "down" | "shrug" | "thumb";
const Bull: React.FC<{ p: V3; t: number; pose?: BullPose; flip?: boolean; headTilt?: number; s?: number }> = ({ p, t, pose = "point", flip, headTilt = 0, s = 0.82 }) => {
  const bob = Math.sin(t * 2.1) * 0.045;
  const armRz: Record<BullPose, [number, number]> = {
    point: [-1.5, 0.14], down: [0.14, 0.14], shrug: [-2.25, 2.25], thumb: [-0.55, 0.14],
  };
  const [rzR, rzL] = armRz[pose];
  return (
    <group position={[p[0], p[1] + bob, p[2]]} scale={[s * (flip ? -1 : 1), s, s]}>
      <Box p={[-0.42, 0.12, 0.08]} s={[0.52, 0.24, 0.98]} color="#14141f" line={2} />
      <Box p={[0.42, 0.12, 0.08]} s={[0.52, 0.24, 0.98]} color="#14141f" line={2} />
      <Box p={[-0.42, 0.82, 0]} s={[0.54, 1.25, 0.62]} color="#23232e" line={2} />
      <Box p={[0.42, 0.82, 0]} s={[0.54, 1.25, 0.62]} color="#23232e" line={2} />
      <Box p={[0, 2.15, 0]} s={[1.95, 1.75, 1.02]} color="#1d2a44" line={3} />
      <Box p={[0, 2.18, 0.53]} s={[0.82, 1.5, 0.06]} color="#f5f7fa" line={1} />
      <Box p={[0, 2.2, 0.6]} s={[0.27, 1.15, 0.05]} color="#c9a227" line={1} />
      <CanvasPlane p={[0.63, 2.52, 0.56]} s={[0.54, 0.54]} px={[128, 128]} draw={(c, W, H) => {
        c.clearRect(0, 0, W, H); c.fillStyle = "#c9a227"; c.beginPath(); c.arc(W / 2, H / 2, 58, 0, 7); c.fill();
        c.fillStyle = "#14141f"; c.font = "900 52px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("SF", W / 2, H / 2 + 3);
      }} />
      <group position={[1.08, 2.78, 0]} rotation={[0, 0, rzR]}>
        <Box p={[0, -0.58, 0]} s={[0.44, 1.3, 0.52]} color="#1d2a44" line={2} />
        <Ball p={[0, -1.32, 0]} r={0.22} color="#8a5a32" ink={0.03} />
        {pose === "thumb" ? <Box p={[0.05, -1.62, 0.05]} s={[0.16, 0.42, 0.16]} color="#8a5a32" line={1} /> : null}
      </group>
      <group position={[-1.08, 2.78, 0]} rotation={[0, 0, rzL]}>
        <Box p={[0, -0.58, 0]} s={[0.44, 1.3, 0.52]} color="#1d2a44" line={2} />
        <Ball p={[0, -1.32, 0]} r={0.22} color="#8a5a32" ink={0.03} />
      </group>
      <Cyl p={[0, 3.12, 0]} rt={0.3} h={0.34} color="#7a4e2a" line={1} />
      <group position={[0, 3.92, 0]} rotation={[0, 0, headTilt]}>
        <Ball p={[0, 0, 0]} r={0.92} color="#8a5a32" s={[1.12, 0.98, 0.95]} ink={0.05} />
        <Cyl p={[-1.02, 0.44, -0.05]} rt={0.09} rb={0.17} h={0.95} color="#e9e4d8" line={2} rot={[0, 0, 0.85]} />
        <Cyl p={[1.02, 0.44, -0.05]} rt={0.09} rb={0.17} h={0.95} color="#e9e4d8" line={2} rot={[0, 0, -0.85]} />
        <Ball p={[-1.08, -0.02, 0]} r={0.3} color="#7a4e2a" s={[1, 0.55, 0.8]} ink={0.03} />
        <Ball p={[1.08, -0.02, 0]} r={0.3} color="#7a4e2a" s={[1, 0.55, 0.8]} ink={0.03} />
        <Ball p={[0, -0.34, 0.6]} r={0.5} color="#d9b98c" s={[1.25, 0.72, 0.8]} ink={0.04} />
        <Ball p={[-0.22, -0.3, 1.0]} r={0.07} color="#3a2415" ink={0.01} />
        <Ball p={[0.22, -0.3, 1.0]} r={0.07} color="#3a2415" ink={0.01} />
        <Box p={[-0.42, 0.14, 0.8]} s={[0.74, 0.42, 0.1]} color="#0b0d1a" line={2} />
        <Box p={[0.42, 0.14, 0.8]} s={[0.74, 0.42, 0.1]} color="#0b0d1a" line={2} />
        <Box p={[0, 0.14, 0.8]} s={[0.22, 0.09, 0.1]} color="#0b0d1a" line={1} />
      </group>
    </group>
  );
};



/* Hero: Dow bars breaking the 50,000 line, detailed panels/markings */
const DowBars: React.FC<{ t: number; p?: V3; s?: number; deep?: boolean }> = ({ t, p=[0,0,-6.8], s=1, deep }) => (
  <group position={p} scale={[s,s,s]}>
    <Box p={[0,0.3,0]} s={[11.5,0.6,3.8]} color="#14080c" line={2} />
    {(deep?[8.6,6.4,4.6]:[8.6,7.0,5.9]).map((h,i)=>(

const K1: Key[] = [{ t: 0.00, pos: [2.0, 5.1, 14.8], look: [0, 5.4, -6], fov: 60 }, { t: 3.55, pos: [-0.9, 4.7, 12.5], look: [0, 5.4, -6], fov: 56 }];
const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.12, 0.06]]} /><Lights warm="#ffd9a0" />
  <Backdrop t={t} wall="#0a1a14" floorA="#1c2a22" floorB="#14201a" accent="#2fd46a" />
  <Coin p={[0,0.2,-7.0]} t={t} sym="$" label="COINBASE CHRISTMAS DAY" color="#38b6d9" down />
  <Bull p={[4.5,0,-3.7]} t={t} pose="point" s={0.85} />
  <Glow p={[0,5.0,-7]} r={5.3} color="#2fd46a" o={0.22} />
  <Board p={[0,12.9,-10.6]} w={13.8} bg="#0a1a14" frame="#c9a227" lines={[{,t,:,",$,8,7,.,5, ,M,I,L,L,I,O,N, ,G,O,N,E,",,,s,:,1,1,8,,,c,:,",#,f,f,d,3,6,a,",},{t:"COINBASE, CHRISTMAS DAY",s:92,c:"#f5f7fa"}]} />
  
</>);
const K2: Key[] = [{ t: 3.55, pos: [-2.0, 5.1, 14.8], look: [0, 5.4, -6], fov: 60 }, { t: 7.86, pos: [0.9, 4.7, 12.5], look: [0, 5.4, -6], fov: 56 }];
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K2} impacts={[[3.67, 0.06]]} /><Lights warm="#ffd9a0" />
  <Backdrop t={t} wall="#0a1a14" floorA="#1c2a22" floorB="#14201a" accent="#2fd46a" />
  <Bars p={[0,0.2,-7.0]} t={t} items={[["298 FAKE DEPOSITS",6.8,"#e5233a"],["54 ACCOUNTS",4.6,"#b33a2a"]]} label="34-MINUTE ATTACK WINDOW" />
  <Bull p={[-4.5,0,-3.7]} t={t} pose="down" s={0.85} />
  <Glow p={[0,5.0,-7]} r={5.3} color="#2fd46a" o={0.22} />
  <Board p={[0,12.9,-10.6]} w={13.8} bg="#0a1a14" frame="#c9a227" lines={[{,t,:,",2,9,8, ,F,A,K,E, ,D,E,P,O,S,I,T,S,",,,s,:,1,1,8,,,c,:,",#,f,f,d,3,6,a,",},{t:"54 ACCOUNTS",s:92,c:"#f5f7fa"}]} />
  
</>);
const K3: Key[] = [{ t: 7.86, pos: [2.0, 5.1, 14.8], look: [0, 5.4, -6], fov: 60 }, { t: 11.54, pos: [-0.9, 4.7, 12.5], look: [0, 5.4, -6], fov: 56 }];
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K3} impacts={[[7.98, 0.06]]} /><Lights warm="#ffd9a0" />
  <Backdrop t={t} wall="#0a1a14" floorA="#1c2a22" floorB="#14201a" accent="#2fd46a" />
  <Doc p={[0,0.2,-7.0]} t={t} label="DEPOSIT CHECK" stamp="MISS" />
  <Bull p={[4.5,0,-3.7]} t={t} pose="shrug" s={0.85} />
  <Glow p={[0,5.0,-7]} r={5.3} color="#2fd46a" o={0.22} />
  <Board p={[0,12.9,-10.6]} w={13.8} bg="#0a1a14" frame="#c9a227" lines={[{,t,:,",A,D,D,R,E,S,S, ,C,H,E,C,K,E,D,",,,s,:,1,1,8,,,c,:,",#,f,f,d,3,6,a,",},{t:"OWNERSHIP MISSED",s:92,c:"#f5f7fa"}]} />
  
</>);
const K4: Key[] = [{ t: 11.54, pos: [-2.0, 5.1, 14.8], look: [0, 5.4, -6], fov: 60 }, { t: 15.56, pos: [0.9, 4.7, 12.5], look: [0, 5.4, -6], fov: 56 }];
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[11.66, 0.06]]} /><Lights warm="#ffd9a0" />
  <Backdrop t={t} wall="#0a1a14" floorA="#1c2a22" floorB="#14201a" accent="#2fd46a" />
  <Bars p={[0,0.2,-7.0]} t={t} items={[["ALERT 8 MIN",3.4,"#ffd36a"],["PAUSED 31 MIN",5.6,"#e07830"]]} label="RESPONSE TIMELINE" />
  <Bull p={[-4.5,0,-3.7]} t={t} pose="point" s={0.85} />
  <Glow p={[0,5.0,-7]} r={5.3} color="#2fd46a" o={0.22} />
  <Board p={[0,12.9,-10.6]} w={13.8} bg="#0a1a14" frame="#c9a227" lines={[{,t,:,",A,L,E,R,T, ,I,N, ,8, ,M,I,N,U,T,E,S,",,,s,:,1,1,8,,,c,:,",#,f,f,d,3,6,a,",},{t:"PAUSED AT 31",s:92,c:"#f5f7fa"}]} />
  
</>);
const K5: Key[] = [{ t: 15.56, pos: [2.0, 5.1, 14.8], look: [0, 5.4, -6], fov: 60 }, { t: 19.50, pos: [-0.9, 4.7, 12.5], look: [0, 5.4, -6], fov: 56 }];
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K5} impacts={[[15.68, 0.06]]} /><Lights warm="#ffd9a0" />
  <Backdrop t={t} wall="#0a1a14" floorA="#1c2a22" floorB="#14201a" accent="#2fd46a" />
  <Bars p={[0,0.2,-7.0]} t={t} items={[["42 BLOCKED",5.2,"#2fd46a"],["$11M REVERSED",3.8,"#38b6d9"]]} label="STOPPED BEFORE ESCAPE" />
  <Bull p={[4.5,0,-3.7]} t={t} pose="down" s={0.85} />
  <Glow p={[0,5.0,-7]} r={5.3} color="#2fd46a" o={0.22} />
  <Board p={[0,12.9,-10.6]} w={13.8} bg="#0a1a14" frame="#c9a227" lines={[{,t,:,",4,2, ,D,E,P,O,S,I,T,S, ,B,L,O,C,K,E,D,",,,s,:,1,1,8,,,c,:,",#,f,f,d,3,6,a,",},{t:"$11M REVERSED",s:92,c:"#f5f7fa"}]} />
  
</>);
const K6: Key[] = [{ t: 19.50, pos: [-2.0, 5.1, 14.8], look: [0, 5.4, -6], fov: 60 }, { t: 28.23, pos: [0.9, 4.7, 12.5], look: [0, 5.4, -6], fov: 56 }];
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K6} impacts={[[19.62, 0.06]]} /><Lights warm="#ffd9a0" />
  <Backdrop t={t} wall="#0a1a14" floorA="#1c2a22" floorB="#14201a" accent="#2fd46a" />
  <Coin p={[0,0.2,-7.0]} t={t} sym="$" label="CUSTOMER FUNDS SAFE" color="#38b6d9" />
  <Bull p={[-4.6,0,-3.4]} t={t} pose="shrug" s={0.72} />
  <Glow p={[0,5.0,-7]} r={5.3} color="#2fd46a" o={0.22} />
  <Board p={[0,12.9,-10.6]} w={13.8} bg="#0a1a14" frame="#c9a227" lines={[{,t,:,",C,U,S,T,O,M,E,R,S, ,N,O,T, ,T,O,U,C,H,E,D,",,,s,:,1,1,8,,,c,:,",#,f,f,d,3,6,a,",},{t:"COMPANY MONEY PAID",s:92,c:"#f5f7fa"}]} />
  {(() => { const nK = seg(t, 19.90, 20.35, Easing.out(Easing.back(1.4))); return nK > 0.02 ? <group position={[0.6,7.4,-6.0]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={10.8} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:116,c:"#ff9a8a"},{t:"ADVICE",s:116,c:"#ff9a8a"}]} /></group> : null; })()}
</>);
const CUTS = [0.00,3.55,7.86,11.54,15.56,19.50,28.23];
export const MwV157: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1a14">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1a14" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#0a1a14" trans="ghost">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1a14" trans="whip">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1a14" trans="zoom">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1a14" trans="ghost">{(c) => <S6 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,180,100,.05)" />
    <Captions />
  </AbsoluteFill>);
};