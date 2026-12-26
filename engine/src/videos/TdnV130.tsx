// TDN #130 — 286,000 men: Putin Christmas Day Decree No. 995 (25 Dec 2026)
// Sources Fox News/Moscow Times + AnewZ. Generic characters, no likeness/logos.
// Conscription is NOT deployment; officials' claim attributed. 720x1280 30fps, 1925 frames, 64.17s.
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
const youthA: Look = { skin: "#f2c894", body: "#1d4a7a", outfit: "shirt", shirt: "#1d4a7a", hair: "short", hairColor: "#2a1a12", shoe: "#f5f7fa" };
const youthB: Look = { skin: "#d9a06a", body: "#7a1d2e", outfit: "shirt", shirt: "#7a1d2e", hair: "short", hairColor: "#14141c", shoe: "#f5f7fa" };
const youthC: Look = { skin: "#8a5a3a", body: "#14663a", outfit: "shirt", shirt: "#14663a", hair: "short", hairColor: "#14141c", shoe: "#ffd36a" };
const officer: Look = { skin: "#f2c894", body: "#2e4a2e", outfit: "shirt", shirt: "#2e4a2e", hair: "short", hairColor: "#3a3a3a", shoe: "#14141c" };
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
/* Snowy city backdrop: generic towers, lit windows, snow ground */
const City: React.FC<{ t: number }> = ({ t }) => (<>
  <Stars p={[0, 12, -13]} s={[30, 10]} t={t} />
  <Ball p={[7.5, 11.5, -12]} r={1.1} color="#f5f0d8" />
  <Glow p={[7.5, 11.5, -11.5]} r={2.4} color="#ffe9c4" o={0.45} />
  {[-9, -5.5, 5.5, 9].map((x, i) => (
    <group key={i}>
      <Box p={[x, 3.4, -10.5]} s={[2.6, 7.5 + (i % 2) * 1.6, 2]} color={i % 2 ? "#24304d" : "#2e2438"} line={2} />
      <Cyl p={[x, 7.6 + (i % 2) * 1.6, -10.5]} rt={0.12} rb={1.15} h={2.2} color="#14663a" line={1} />
      {[-1.8, 0, 1.8].map((dy, j) => <Box key={j} p={[x + (j - 1) * 0.65, 3.4 + dy, -9.45]} s={[0.42, 0.6, 0.08]} color="#ffd36a" line={0} />)}
    </group>
  ))}
  <Box p={[0, -1.15, -1]} s={[34, 0.5, 26]} color="#e8eef8" line={1} />
  <Box p={[0, -0.88, 3.5]} s={[34, 0.12, 9]} color="#d8e4f5" line={0} />
  {[-7, -3, 3.5, 7.5].map((x, i) => <Ball key={i} p={[x, -0.75, -2.6]} r={1.15} color="#f5f7fa" s={[1.7, 0.5, 0.8]} />)}
  {Array.from({ length: 26 }, (_, i) => {
    const x = -11 + (i * 0.91) % 22, y = 12.5 - ((t * (0.55 + (i % 5) * 0.11) + i * 1.37) % 13);
    return <Ball key={i} p={[x + Math.sin(t * 1.3 + i) * 0.3, y, -5 - (i % 4)]} r={0.09} color="#ffffff" />;
  })}
</>);
/* Giant decree paper hero: panel lines, red seal, signature scribble, pen */
const Decree: React.FC<{ p: V3; s?: number; t: number; stampK?: number }> = ({ p, s = 1, t, stampK = 0 }) => (
  <group position={[p[0], p[1] + Math.sin(t * 0.9) * 0.09, p[2]]} rotation={[0, Math.sin(t * 0.55) * 0.06, 0]} scale={[s, s, s]}>
    <Box p={[0, 0, 0]} s={[5.4, 7, 0.28]} color="#f7efda" line={2} />
    <Box p={[0, 2.95, 0.17]} s={[5.4, 0.85, 0.06]} color="#7a1d2e" line={1} />
    <group position={[0, 2.95, 0.3]} scale={[0.46, 0.62, 1]}><Strip text="DECREE No. 995" bg="#7a1d2e" fg="#f7efda" frame="#7a1d2e" /></group>
    {[2.15, 1.55, 0.95, 0.35, -0.25, -0.85].map((y, i) => <Box key={i} p={[-0.25 + (i % 2) * 0.3, y, 0.17]} s={[4.3 - (i % 3) * 0.55, 0.24, 0.05]} color="#8a94a8" line={0} />)}
    <Cyl p={[1.65, -2.35, 0.22]} rt={0.78} h={0.16} color="#c8102e" line={2} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[1.65, -2.35, 0.32]} rt={0.5} h={0.08} color="#e8b13a" line={1} rot={[Math.PI / 2, 0, 0]} />
    {[-1.9, -1.45, -1.0, -0.55].map((x, i) => <Box key={i} p={[x, -2.3 + (i % 2) * 0.28, 0.18]} s={[0.62, 0.13, 0.05]} color="#1d2a4a" line={0} rot={[0, 0, i % 2 ? -0.55 : 0.55]} />)}
    <group position={[2.95, -1.85, 0.7]} rotation={[0, 0, -0.75 + Math.sin(t * 2.2) * 0.05]}>
      <Cyl p={[0, 1.1, 0]} rt={0.17} h={2.7} color="#1d2a4a" line={2} />
      <Cyl p={[0, -0.42, 0]} rt={0.02} rb={0.17} h={0.55} color="#e8b13a" line={1} />
      <Cyl p={[0, 2.2, 0]} rt={0.2} h={0.4} color="#c8102e" line={1} />
    </group>
    {stampK > 0.02 ? <Glow p={[1.65, -2.35, 0.9]} r={2.1 * stampK} color="#ff5a4a" o={0.55 * stampK} /> : null}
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
/* Bar tower hero with cap + label strip */
const Bar: React.FC<{ p: V3; h: number; color: string; label: string; t: number }> = ({ p, h, color, label, t }) => (
  <group position={p}>
    <Box p={[0, h / 2, 0]} s={[2.5, h, 2.2]} color={color} line={2} />
    <Box p={[0, h + 0.22, 0]} s={[2.85, 0.42, 2.5]} color="#e8b13a" line={2} />
    {Array.from({ length: Math.max(2, Math.floor(h / 1.15)) }, (_, i) => <Box key={i} p={[0, 0.75 + i * 1.15, 1.13]} s={[1.9, 0.16, 0.05]} color="#f5f7fa" line={0} />)}
    <group position={[0, 1.35, 1.35]} scale={[0.5, 0.5, 1]}><Strip text={label} bg="#101828" fg="#ffd36a" frame="#e8b13a" /></group>
    <Glow p={[0, h + 0.9, 0.6]} r={1.25 + Math.sin(t * 2.4 + p[0]) * 0.18} color="#ffd36a" o={0.4} />
  </group>
);
const Queue: React.FC<{ f: number; n?: number }> = ({ f, n = 5 }) => (<>
  {Array.from({ length: n }, (_, i) => (
    <Person key={i} p={[-5.6 + i * 2.8, -0.55, -3.6 - (i % 2) * 0.5]} h={3.7} look={[youthA, youthB, youthC][i % 3]} f={f}
      pose={{ mood: i % 2 ? "worry" : "shock", arms: i % 3 === 0 ? "head" : i % 3 === 1 ? "up" : "point", armK: 0.85, armR: [1, 0.35], lookX: i < 2 ? 0.4 : -0.4, nerv: i % 2 ? 0.4 : 0 }} />
  ))}
</>);

/* S1 0-6.31 HOOK */
const K1: Key[] = [{ t: 0, pos: [0, 4.8, 16.5], look: [0, 4.9, -6], fov: 60 }, { t: 6.31, pos: [0, 4.4, 13.4], look: [0, 4.9, -6], fov: 57 }];
const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.08, 0.11], [1.8, 0.09], [4.3, 0.1]]} /><Lights warm="#ffe9c4" /><City t={t} />
  <Decree p={[0, 4.7, -6.2]} s={1.02} t={t} stampK={seg(t, 0.1, 0.7)} />
  <Tree p={[-6.2, 0.4, -5]} s={1.05} t={t} /><Tree p={[6.2, 0.4, -5]} s={0.9} t={t} />
  <Person p={[-4.7, -0.5, -3.8]} h={4.1} look={youthA} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.45, nerv: 0.4 }} />
  <Person p={[4.7, -0.5, -3.8]} h={4.1} look={youthB} f={f} pose={{ mood: "shock", arms: "up", lookX: -0.45 }} />
  <Glow p={[0, 4.8, -7]} r={5} color="#ff5a4a" o={0.26} />
  <Board p={[0, 12.6, -10.2]} w={13.8} bg="#160a10" frame="#ff5a4a" lines={[{ t: "286,000 MEN", s: 158, c: "#ffd36a" }, { t: "PUTIN · CHRISTMAS DAY", s: 80, c: "#f5f7fa" }]} />
</>);
/* S2 6.31-16.68 decree details, queue */
const K2: Key[] = [{ t: 6.31, pos: [-1.4, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 16.68, pos: [0.6, 4.4, 14.6], look: [0, 4.9, -6], fov: 56 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 11.6, 12.1, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[6.4, 0.09], [11.7, 0.1], [14.6, 0.08]]} /><Lights warm="#ffe9c4" /><City t={t} />
    <Decree p={[2.9, 5.1, -6.4]} s={0.92} t={t} />
    <Queue f={f} n={4} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#101828" frame="#e8b13a" lines={[{ t: "DECREE No. 995", s: 118, c: "#ffd36a" }, { t: "AGES 18-30 · THROUGH 2027", s: 72, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="NOT IN THE RESERVE" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group> : null}
  </>);
};
/* S3 16.68-23.69 +25,000 bars */
const K3: Key[] = [{ t: 16.68, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 23.69, pos: [0, 4.3, 14.4], look: [0, 4.9, -6], fov: 56 }];
const S3 = ({ t, f }: Ctx) => {
  const grow = seg(t, 17.2, 19.4, Easing.out(Easing.cubic));
  const bK = seg(t, 20.8, 21.3, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[16.8, 0.1], [18.6, 0.11], [20.9, 0.1]]} /><Lights warm="#cfe8ff" /><City t={t} />
    <Bar p={[-3.1, -0.7, -6.2]} h={5.2} color="#1d4a7a" label="2026 · 261,000" t={t} />
    <Bar p={[3.1, -0.7, -6.2]} h={3.4 + 2.35 * grow} color="#c8102e" label="2027 · 286,000" t={t} />
    <Queue f={f} n={5} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#160a10" frame="#ff5a4a" lines={[{ t: "+25,000 MORE", s: 126, c: "#ff9a8a" }, { t: "ALMOST +10% IN ONE YEAR", s: 72, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.7, -3.2]} scale={[bK, bK, 1]}><Strip text="261,000 → 286,000" bg="#2a0e14" fg="#ffd36a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S4 23.69-28.77 only 2025 bigger */
const K4: Key[] = [{ t: 23.69, pos: [1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 28.77, pos: [0, 4.4, 14.6], look: [0, 4.9, -6], fov: 56 }];
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[23.8, 0.1], [26.2, 0.11]]} /><Lights warm="#ffe9c4" /><City t={t} />
  <Bar p={[-3.4, -0.7, -6.4]} h={5.75} color="#c8102e" label="2027 · 286,000" t={t} />
  <Bar p={[3.4, -0.7, -6.4]} h={6.35} color="#7a1d8c" label="2025 · 295,000" t={t} />
  <Person p={[-0.2, -0.5, -3.7]} h={4} look={youthC} f={f} pose={{ mood: "shock", arms: "up", lookX: 0.3 }} />
  <Person p={[-5.4, -0.5, -3.9]} h={3.8} look={youthA} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [1, 0.5], lookX: 0.5, nerv: 0.3 }} />
  <Person p={[5.4, -0.5, -3.9]} h={3.8} look={youthB} f={f} pose={{ mood: "worry", arms: "head", lookX: -0.5, nerv: 0.4 }} />
  <Board p={[0, 12.6, -10.2]} w={13.6} bg="#140a20" frame="#c88aff" lines={[{ t: "ONLY 2025 WAS BIGGER", s: 100, c: "#f5f7fa" }, { t: "295,000 THAT YEAR", s: 82, c: "#ffd36a" }]} />
</>);
/* S5 28.77-38.88 not mobilisation, officials claim */
const K5: Key[] = [{ t: 28.77, pos: [-1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 38.88, pos: [0.4, 4.4, 14.6], look: [0, 4.9, -6], fov: 56 }];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 34.0, 34.5, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[28.9, 0.1], [34.1, 0.11], [37.4, 0.08]]} /><Lights warm="#cfe8ff" /><City t={t} />
    <Decree p={[-3.2, 4.9, -6.6]} s={0.82} t={t} />
    <group position={[3.4, 3.4, -6]}>
      <Box p={[-1.9, 0, 0]} s={[0.55, 7.6, 0.55]} color="#5a6a8a" line={2} />
      <Box p={[1.9, 0, 0]} s={[0.55, 7.6, 0.55]} color="#5a6a8a" line={2} />
      <Box p={[0, 3.9, 0]} s={[4.4, 0.6, 0.6]} color="#e8b13a" line={2} />
      {[-1.2, -0.4, 0.4, 1.2].map((x, i) => <Box key={i} p={[x, 0.4, 0]} s={[0.22, 6.6, 0.22]} color="#8a96b8" line={1} />)}
      <Box p={[0, -0.6, 0.35]} s={[3.6, 0.35, 0.2]} color="#c8102e" line={1} rot={[0, 0, 0.5]} />
      <Box p={[0, -0.6, 0.35]} s={[3.6, 0.35, 0.2]} color="#c8102e" line={1} rot={[0, 0, -0.5]} />
    </group>
    <Person p={[3.4, -0.5, -4]} h={4.1} look={officer} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [1, 0.3], lookX: -0.4 }} />
    <Person p={[-5.2, -0.5, -3.8]} h={4} look={youthA} f={f} pose={{ mood: "worry", arms: "up", lookX: 0.5, nerv: 0.3 }} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#0a2018" frame="#38d9a9" lines={[{ t: "NOT A MOBILISATION", s: 104, c: "#38d9a9" }, { t: "DECREE NAMES NO DESTINATION", s: 68, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="OFFICIALS: NOT SENT TO FIGHT" bg="#101828" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S6 38.88-51.65 year-round machinery */
const K6: Key[] = [{ t: 38.88, pos: [0, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 51.65, pos: [1.4, 4.5, 14.2], look: [0.4, 5, -6], fov: 55 }];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 46.7, 47.2, Easing.out(Easing.back(1.8)));
  const spin = (t - 38.88) * 0.22;
  return (<>
    <Cam t={t} keys={K6} impacts={[[39, 0.09], [43.8, 0.09], [46.8, 0.1], [50.1, 0.08]]} /><Lights warm="#ffe9c4" /><City t={t} />
    <group position={[0, 5.1, -6.4]} rotation={[0, 0, spin]}>
      <Cyl p={[0, 0, 0]} rt={3.15} h={0.35} color="#14263a" line={2} rot={[Math.PI / 2, 0, 0]} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = i * Math.PI / 6;
        return <Box key={i} p={[Math.cos(a) * 2.55, Math.sin(a) * 2.55, 0.28]} s={[0.95, 0.95, 0.18]} color={i % 3 === 0 ? "#c8102e" : i % 3 === 1 ? "#e8b13a" : "#38d9a9"} line={1} rot={[0, 0, a]} />;
      })}
      <Cyl p={[0, 0, 0.35]} rt={0.85} h={0.3} color="#f7efda" line={2} rot={[Math.PI / 2, 0, 0]} />
    </group>
    <Glow p={[0, 5.1, -5.6]} r={3.4} color="#8ae8ff" o={0.3} />
    <Queue f={f} n={5} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#101828" frame="#8ae8ff" lines={[{ t: "ALL-YEAR MACHINERY", s: 108, c: "#8ae8ff" }, { t: "SUMMONS IN ANY MONTH", s: 76, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.7, -3.2]} scale={[bK, bK, 1]}><Strip text="DEPART: APR-JUL · OCT-DEC" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S7 51.65-60.1 payoff */
const K7: Key[] = [{ t: 51.65, pos: [-1.4, 4.8, 17.6], look: [0, 4.9, -6], fov: 60 }, { t: 60.1, pos: [0, 4.4, 14], look: [0, 4.9, -6], fov: 55 }];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 55.9, 56.4, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[51.8, 0.1], [55.2, 0.1], [56, 0.12], [59.4, 0.09]]} /><Lights warm="#ffe9c4" /><City t={t} />
    <Decree p={[0, 4.8, -6.2]} s={1.05} t={t} stampK={seg(t, 55.9, 56.6)} />
    <Tree p={[-6.3, 0.4, -5]} s={1.15} t={t} /><Tree p={[6.3, 0.4, -5]} s={1} t={t} />
    <Queue f={f} n={5} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#160a10" frame="#ff5a4a" lines={[{ t: "TRUCE EXPIRED", s: 122, c: "#ff9a8a" }, { t: "DECREE SIGNED CHRISTMAS DAY", s: 70, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.7, -3.2]} scale={[bK, bK, 1]}><Strip text="2ND BIGGEST OF THE DECADE" bg="#2a0e14" fg="#ffd36a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S8 60.1-64.17 question + brand */
const K8: Key[] = [{ t: 60.1, pos: [0, 4.8, 17.6], look: [0, 4.9, -6], fov: 60 }, { t: 64.17, pos: [0, 4.3, 14], look: [0, 4.9, -6], fov: 55 }];
const S8 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 63.15, 63.6, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} impacts={[[60.2, 0.1], [61.4, 0.09], [63.2, 0.09]]} /><Lights warm="#ffe9c4" /><City t={t} />
    <Decree p={[3.1, 5.2, -6.8]} s={0.88} t={t} />
    <Tree p={[-5.8, 0.6, -5.4]} s={1.25} t={t} />
    <Person p={[-1.6, -0.5, -3.7]} h={4.4} look={youthA} f={f} pose={{ mood: "shock", arms: "head", lookX: 0.45, nerv: 0.45 }} />
    <Person p={[4.9, -0.5, -3.9]} h={4} look={youthB} f={f} pose={{ mood: "worry", arms: "up", lookX: -0.4, nerv: 0.3 }} />
    <Board p={[0, 12.6, -10.2]} w={13.6} bg="#101828" frame="#ffd36a" lines={[{ t: "IF YOU WERE 18...", s: 116, c: "#ffd36a" }, { t: "WOULD IT CHANGE YOUR PLANS?", s: 72, c: "#f5f7fa" }]} />
    {brandK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[brandK, brandK, 1]}><Strip text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 6.31, 16.68, 23.69, 28.77, 38.88, 51.65, 60.1, 64.17];
export const TdnV130: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1024">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1024" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#0d0a1c" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1024" trans="zoom">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#081420" trans="whip">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1024" trans="zoom">{(c) => <S6 {...c} />}</Scene>
    <Scene start={CUTS[6]} end={CUTS[7]} bg="#140a14" trans="flash">{(c) => <S7 {...c} />}</Scene>
    <Scene start={CUTS[7]} end={CUTS[8]} bg="#0a1024" trans="zoom">{(c) => <S8 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,180,120,.06)" />
    <Captions />
  </AbsoluteFill>);
};
