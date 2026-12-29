// TDN #144 — 1,400 POWs set to go home, 30 Dec 2026
// Sources Reuters + AP 29 Dec 2026; exchange announced/set, not yet completed at production.
// Generic toon stand-ins only; sober human tone, no comedy, no graphic war imagery.
// 720x1280 30fps native, 1941 frames, 64.70s.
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
const opA: Look = { skin: "#f2c894", body: "#1d2a5a", outfit: "shirt", shirt: "#1d2a5a", hair: "short", hairColor: "#14141c", shoe: "#101828" };
const opB: Look = { skin: "#d9a06a", body: "#5a1d2a", outfit: "shirt", shirt: "#5a1d2a", hair: "long", hairColor: "#3a1a0a", shoe: "#101828" };
const opC: Look = { skin: "#f2c894", body: "#7a3a12", outfit: "shirt", shirt: "#7a3a12", hair: "short", hairColor: "#b04a12", shoe: "#101828" };
const opD: Look = { skin: "#e8b88a", body: "#2a4a2a", outfit: "shirt", shirt: "#2a4a2a", hair: "short", hairColor: "#5a5a5a", shoe: "#101828" };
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


/* Snowy dawn border landscape: depth, pines, distant hills, falling snow dots */
const Snow: React.FC<{ t: number }> = ({ t }) => (<>
  <Stars p={[0, 11, -12]} s={[30, 12]} t={t} />
  <Ball p={[-7.5, 10.2, -11]} r={1.0} color="#f5eed8" />
  <Glow p={[-7.5, 10.2, -10.6]} r={2.0} color="#ffe9c4" o={0.35} />
  <Box p={[0, -1.8, -4]} s={[34, 0.5, 16]} color="#dfe9f2" line={0} />
  <Box p={[0, -1.52, -4]} s={[34, 0.07, 0.5]} color="#8fb6d9" line={0} />
  {[-11,-8,8,11].map((x,i)=>(<group key={i}>
    <Cyl p={[x, 0.4, -9.5]} rt={0.14} h={2.4} color="#2a1a12" line={0} />
    <Ball p={[x, 2.3, -9.5]} r={1.2} color="#1d3a4a" s={[0.8,1.5,0.8]} />
    <Ball p={[x, 3.7, -9.5]} r={0.8} color="#274b5e" s={[0.8,1.4,0.8]} />
  </group>))}
  {Array.from({length:36},(_,i)=>(<Ball key={i} p={[-10+(i%18)*1.15, 8.5-((t*0.55+i*0.37)%9), -8-(i%3)]} r={0.09} color="#ffffff" />))}
</>);
/* Border crossing gate hero: arch, barrier arms, two queues of small figures */
const Gate: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1], p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.35) * 0.07, 0]}>
    {[-3.1, 3.1].map((x, i) => (<group key={i}>
      <Box p={[x, 0.6, 0]} s={[0.85, 5.6, 0.9]} color="#46537a" line={2} />
      <Box p={[x, 3.55, 0.5]} s={[0.6, 0.6, 0.1]} color="#ffd36a" line={0} />
    </group>))}
    <Box p={[0, 3.65, 0]} s={[7.6, 0.95, 0.9]} color="#2a3a5e" line={2} />
    <Box p={[0, 3.65, 0.5]} s={[6.8, 0.55, 0.08]} color="#f5f7fa" line={0} />
    {[-1, 1].map((d, i) => (<group key={i} rotation={[0, 0, d * (0.32 + Math.sin(t * 0.9) * 0.06)]}>
      <Box p={[d * 1.55, -0.55, 0.75]} s={[3.1, 0.34, 0.18]} color={i ? "#c94a3a" : "#f5f7fa"} line={1} />
    </group>))}
    {Array.from({length:10},(_,i)=>(<group key={i}>
      <Ball p={[-2.5+(i%5)*0.55, -1.35+Math.abs(Math.sin(t*2+i))*0.05, 1.15]} r={0.21} color="#f2c894" />
      <Box p={[-2.5+(i%5)*0.55, -1.85, 1.15]} s={[0.36,0.62,0.3]} color="#2a4a6e" line={0} />
      <Ball p={[0.55+(i%5)*0.55, -1.35+Math.abs(Math.cos(t*2+i))*0.05, 1.15]} r={0.21} color="#d9a06a" />
      <Box p={[0.55+(i%5)*0.55, -1.85, 1.15]} s={[0.36,0.62,0.3]} color="#5e3a2a" line={0} />
    </group>))}
    <Glow p={[0, 2.2, 1.2]} r={2.6} color="#ffd36a" o={0.3} />
  </group>
);
/* Negotiation table hero: long table, two banner panels, papers, chairs */
const Table: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.1) * 0.07, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.4) * 0.1, 0]}>
    <Box p={[0, -0.5, 0]} s={[7.4, 0.42, 2.4]} color="#4a3220" line={2} />
    {[-3.2, 3.2].map((x, i) => (<Box key={i} p={[x, -1.55, 0]} s={[0.5, 1.8, 2.0]} color="#33241a" line={1} />))}
    {[-2.2, 0, 2.2].map((x, i) => (<Box key={i} p={[x, -0.22, 0.35]} s={[1.25, 0.07, 0.9]} color="#f5f7fa" line={1} rot={[0, (i-1)*0.18, 0]} />))}
    <Box p={[-2.7, 1.7, -0.9]} s={[1.7, 3.0, 0.14]} color="#2a5e9e" line={2} />
    <Box p={[-2.7, 0.95, -0.8]} s={[1.7, 1.45, 0.14]} color="#e8c33a" line={0} />
    <Box p={[2.7, 1.7, -0.9]} s={[1.7, 3.0, 0.14]} color="#f5f7fa" line={2} />
    <Box p={[2.7, 1.7, -0.8]} s={[1.7, 0.95, 0.14]} color="#2a5e9e" line={0} />
    <Box p={[2.7, 0.75, -0.8]} s={[1.7, 0.95, 0.14]} color="#c94a3a" line={0} />
    <Ball p={[0, 1.15, 0.4]} r={0.62} color="#ffd36a" />
    <Glow p={[0, 1.0, 1.0]} r={2.0} color="#ffd36a" o={0.4} />
  </group>
);
/* Counter blocks hero: stacked tally blocks forming a rising total */
const Blocks: React.FC<{ p: V3; s?: number; t: number; n?: number }> = ({ p, s = 1, t, n = 5 }) => (
  <group position={[p[0], p[1], p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.45) * 0.1, 0]}>
    {Array.from({length:n},(_,i)=>(<group key={i}>
      <Box p={[-3.2+i*1.6, -1.55+(0.7+i*0.62)/2, 0]} s={[1.3, 0.7+i*0.62, 1.3]} color={["#2a5e9e","#3a7ab8","#5e9ed6","#8fc3e8","#ffd36a"][i%5]} line={2} />
      <Ball p={[-3.2+i*1.6, -0.65+i*0.62, 0.75]} r={0.24} color="#f5f7fa" />
    </group>))}
    <Glow p={[3.2, 1.6, 0.9]} r={1.7} color="#ffd36a" o={0.42} />
  </group>
);
/* Bus convoy hero: detailed coach, windows, wheels, headlights in snow */
const Bus: React.FC<{ p: V3; s?: number; t: number; c?: string }> = ({ p, s = 1, t, c = "#e8eef4" }) => (
  <group position={[p[0] + Math.sin(t * 0.8) * 0.22, p[1] + Math.abs(Math.sin(t * 5)) * 0.04, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.4) * 0.08, 0]}>
    <Box p={[0, 0.35, 0]} s={[7.2, 2.9, 2.1]} color={c} line={2} />
    <Box p={[0, 1.15, 1.08]} s={[6.6, 1.05, 0.08]} color="#1d2a3e" line={0} />
    {Array.from({length:7},(_,i)=>(<Box key={i} p={[-2.85+i*0.95, 1.15, 1.14]} s={[0.72,0.85,0.05]} color={i%2?"#8fc3e8":"#cfe8ff"} line={0} />))}
    <Box p={[0, -0.35, 1.08]} s={[6.8, 0.42, 0.08]} color="#2a5e9e" line={0} />
    {[-2.5, 2.5].map((x, i) => (<group key={i}>
      <Cyl p={[x, -1.35, 0.95]} rt={0.62} h={0.4} color="#14141c" line={1} rot={[Math.PI/2, 0, 0]} />
      <Cyl p={[x, -1.35, 1.18]} rt={0.28} h={0.08} color="#b8c4d4" line={0} rot={[Math.PI/2, 0, 0]} />
    </group>))}
    <Ball p={[3.45, -0.15, 0.75]} r={0.24} color="#fff6d8" />
    <Glow p={[3.7, -0.15, 1.1]} r={1.15} color="#ffd36a" o={0.5} />
  </group>
);
/* Houses at dawn hero: lit windows, snow roofs, chimney smoke */
const Houses: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1], p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.38) * 0.08, 0]}>
    {[-3.4, 0, 3.4].map((x, i) => (<group key={i}>
      <Box p={[x, -0.75, 0]} s={[2.7, 2.5, 2.0]} color={["#7a4a3a","#5e6e8c","#8c6a4a"][i]} line={2} />
      <Ball p={[x, 0.85, 0]} r={1.75} color="#e8eef4" s={[1.05, 0.55, 0.85]} />
      <Box p={[x-0.6, -0.75, 1.04]} s={[0.62,0.78,0.07]} color="#ffd36a" line={0} />
      <Box p={[x+0.62, -1.15, 1.04]} s={[0.68,1.55,0.07]} color="#2a1a12" line={1} />
      <Cyl p={[x+0.85, 1.15, -0.3]} rt={0.2} h={1.0} color="#4a3a32" line={1} />
      <Ball p={[x+0.95+Math.sin(t+i)*0.12, 2.0+((t*0.4+i*0.3)%0.9), -0.3]} r={0.34} color="#f5f7fa" />
    </group>))}
    <Glow p={[0, 0.2, 1.4]} r={2.6} color="#ffd36a" o={0.34} />
  </group>
);
/* Clock hero for 00:01 ceasefire */
const Clock: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.2) * 0.08, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.42) * 0.1, 0]}>
    <Cyl p={[0, 0, 0]} rt={2.35} h={0.5} color="#2a3a5e" line={2} rot={[Math.PI/2, 0, 0]} />
    <Cyl p={[0, 0, 0.28]} rt={2.05} h={0.1} color="#f5f7fa" line={0} rot={[Math.PI/2, 0, 0]} />
    {Array.from({length:12},(_,i)=>{ const a=i/12*Math.PI*2; return <Ball key={i} p={[Math.sin(a)*1.72, Math.cos(a)*1.72, 0.38]} r={i===0?0.2:0.11} color="#2a3a5e" />; })}
    <Box p={[0, 0.72, 0.42]} s={[0.2, 1.55, 0.08]} color="#14141c" line={0} />
    <Box p={[0.18, 0.55, 0.44]} s={[0.13, 1.25, 0.08]} color="#c94a3a" line={0} rot={[0,0,-0.1]} />
    <Ball p={[0, 0, 0.5]} r={0.26} color="#ffd36a" />
    <Glow p={[0, 0.4, 1.0]} r={2.1} color="#8fc3e8" o={0.36} />
  </group>
);
/* Radar + distant missile silhouettes hero: warning, sober, no explosion */
const Radar: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1], p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.4) * 0.08, 0]}>
    <Cyl p={[-2.6, -0.9, 0]} rt={0.42} h={2.6} color="#3a4a5e" line={2} />
    <Ball p={[-2.6, 0.85, 0]} r={1.55} color="#5e7a96" s={[1.15, 0.72, 0.35]} />
    <group rotation={[0, 0, t * 0.7]}><Box p={[-2.6, 0.85, 0.55]} s={[0.14, 2.5, 0.08]} color="#8affc0" line={0} /></group>
    {Array.from({length:5},(_,i)=>(<group key={i} position={[0.6+i*1.05, 1.9-Math.abs(Math.sin(t*0.9+i))*0.35, -0.6]} rotation={[0,0,-0.5]}>
      <Cyl p={[0, 0, 0]} rt={0.2} h={1.7} color="#6e7a8c" line={1} />
      <Ball p={[0, 1.0, 0]} r={0.22} color="#c94a3a" s={[1,1.5,1]} />
    </group>))}
    <Glow p={[-2.6, 0.9, 0.9]} r={1.7} color="#8affc0" o={0.32} />
  </group>
);
/* Sunrise reunion hero: sun, open gate silhouettes, families */
const Sunrise: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1], p[2]]} scale={[s, s, s]}>
    <Ball p={[0, 1.5, -1.6]} r={2.15} color="#ffb35e" />
    <Glow p={[0, 1.5, -0.6]} r={3.4} color="#ffd36a" o={0.5} />
    {[-3.4, 3.4].map((x, i) => (<Box key={i} p={[x, 0.1, 0]} s={[0.7, 4.6, 0.8]} color="#46537a" line={2} />))}
    <Box p={[0, 2.65, 0]} s={[7.5, 0.7, 0.8]} color="#2a3a5e" line={2} />
  </group>
);
const lookA: Look = { skin: "#f2c894", body: "#2a4a6e", outfit: "shirt", shirt: "#2a4a6e", hair: "short", hairColor: "#2a2a32", shoe: "#101828" };
const lookB: Look = { skin: "#d9a06a", body: "#6e3a2a", outfit: "shirt", shirt: "#6e3a2a", hair: "long", hairColor: "#1a120a", shoe: "#101828" };
const lookC: Look = { skin: "#e8b88a", body: "#3a5e4a", outfit: "shirt", shirt: "#3a5e4a", hair: "short", hairColor: "#5a5a5a", shoe: "#101828" };
/* S1 0-9.04 HOOK 1,400 POWs set to go home */
const K1: Key[] = [{ t: 0, pos: [0, 4.8, 16.5], look: [0, 4.9, -6], fov: 60 }, { t: 9.04, pos: [0, 4.4, 13.4], look: [0, 4.9, -6], fov: 56 }];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 4.6, 5.1, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.08, 0.08], [4.7, 0.08]]} /><Lights warm="#ffe9c4" /><Snow t={t} />
    <Gate p={[0, 2.2, -6.3]} s={1.15} t={t} />
    <Person p={[-5.5, -1.15, -3.6]} h={3.6} look={lookA} f={f} shadow pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [1, 0.3], lookX: 0.5 }} />
    <Person p={[5.5, -1.15, -3.6]} h={3.6} look={lookB} f={f} shadow pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [-1, 0.3], lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#0a1626" frame="#ffd36a" lines={[{ t: "1,400 POWs", s: 140, c: "#ffd36a" }, { t: "SET TO GO HOME", s: 96, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="700 FROM EACH SIDE · BELARUS" bg="#14263a" fg="#cfe8ff" frame="#8fc3e8" /></group> : null}
  </>);
};
/* S2 9.04-15.54 Trump calls it largest, Abu Dhabi deal */
const K2: Key[] = [{ t: 9.04, pos: [-1.4, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 15.54, pos: [0.8, 4.4, 14.2], look: [0, 4.9, -6], fov: 56 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 12.4, 12.9, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[9.15, 0.08], [12.5, 0.08]]} /><Lights warm="#ffe9c4" /><Snow t={t} />
    <Table p={[0, 3.6, -6.3]} s={1.12} t={t} />
    <Person p={[-5.5, -1.15, -3.6]} h={3.5} look={lookC} f={f} shadow pose={{ mood: "worry", arms: "point", armK: 0.85, armR: [1, 0.35], lookX: 0.5 }} />
    <Person p={[5.5, -1.15, -3.6]} h={3.5} look={lookA} f={f} shadow pose={{ mood: "worry", arms: "point", armK: 0.85, armR: [-1, 0.35], lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#101a2e" frame="#ffd36a" lines={[{ t: "\"LARGEST EXCHANGE\"", s: 88, c: "#ffd36a" }, { t: "TRUMP'S WORDS FOR THIS DEAL", s: 58, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="NEGOTIATED IN ABU DHABI" bg="#2a1f08" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S3 15.54-22.05 final stage 3,404 total */
const K3: Key[] = [{ t: 15.54, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 22.05, pos: [0, 4.3, 14.0], look: [0, 4.9, -6], fov: 55 }];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 19.2, 19.7, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[15.65, 0.08], [19.3, 0.08]]} /><Lights warm="#cfe8ff" /><Snow t={t} />
    <Blocks p={[0, 3.3, -6.3]} s={1.18} t={t} n={5} />
    <Person p={[-5.5, -1.15, -3.5]} h={3.5} look={lookB} f={f} shadow pose={{ mood: "worry", arms: "up", lookX: 0.4 }} />
    <Person p={[5.5, -1.15, -3.5]} h={3.5} look={lookC} f={f} shadow pose={{ mood: "worry", arms: "up", lookX: -0.4 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#8fc3e8" lines={[{ t: "FINAL STAGE: 3,404", s: 104, c: "#cfe8ff" }, { t: "PEOPLE COVERED BY THE DEAL", s: 58, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="1,702 FROM EACH SIDE" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S4 22.05-28.56 mid-December 500 + 502 each */
const K4: Key[] = [{ t: 22.05, pos: [1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 28.56, pos: [0, 4.4, 14.2], look: [0, 4.9, -6], fov: 56 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 25.6, 26.1, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[22.15, 0.08], [25.7, 0.08]]} /><Lights warm="#ffd9c4" /><Snow t={t} />
    <Bus p={[-1.6, 3.4, -6.6]} s={0.98} t={t} />
    <Bus p={[3.4, 1.4, -5.2]} s={0.72} t={t} c="#d6e2ee" />
    <Person p={[-5.6, -1.15, -3.5]} h={3.5} look={lookA} f={f} shadow pose={{ mood: "worry", arms: "point", armK: 0.85, armR: [1, 0.35], lookX: 0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#140f1a" frame="#ffd36a" lines={[{ t: "MID-DECEMBER", s: 104, c: "#f5f7fa" }, { t: "FIRST EXCHANGES ALREADY DONE", s: 56, c: "#ffd36a" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="500 EACH, THEN 502 EACH" bg="#14263a" fg="#8affc0" frame="#38d97a" /></group> : null}
  </>);
};
/* S5 28.56-40.96 home for New Year + ceasefire 00:01 */
const K5: Key[] = [{ t: 28.56, pos: [-1.2, 4.8, 17.6], look: [0, 4.9, -6], fov: 60 }, { t: 40.96, pos: [0.4, 4.4, 13.9], look: [0, 4.9, -6], fov: 55 }];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 35.8, 36.3, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[28.65, 0.08], [32.7, 0.08], [35.9, 0.08]]} /><Lights warm="#ffe9c4" /><Snow t={t} />
    <Houses p={[-2.4, 2.9, -6.6]} s={1.02} t={t} />
    <Clock p={[4.5, 4.1, -5.9]} s={0.92} t={t} />
    <Person p={[-5.5, -1.15, -3.6]} h={3.6} look={lookB} f={f} shadow pose={{ mood: "worry", arms: "up", lookX: 0.4 }} />
    <Person p={[5.6, -1.15, -3.6]} h={3.6} look={lookC} f={f} shadow pose={{ mood: "worry", arms: "point", armK: 0.85, armR: [-1, 0.4], lookX: -0.4 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#0a1a10" frame="#38d97a" lines={[{ t: "HOME FOR NEW YEAR", s: 92, c: "#8affc0" }, { t: "CEASEFIRE SET: DEC 31, 00:01 MOSCOW", s: 52, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="FIGHTING TO PAUSE 48 HOURS" bg="#0a2018" fg="#8affc0" frame="#38d97a" /></group> : null}
  </>);
};
/* S6 40.96-52.72 Zelenskyy warning, not independently verified */
const K6: Key[] = [{ t: 40.96, pos: [0, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 52.72, pos: [0, 4.3, 13.9], look: [0, 5, -6], fov: 55 }];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 50.15, 50.65, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[41.05, 0.08], [46.5, 0.08], [50.25, 0.08]]} /><Lights warm="#c9d8ff" /><Snow t={t} />
    <Radar p={[0, 3.5, -6.3]} s={1.18} t={t} />
    <Person p={[-5.5, -1.15, -3.6]} h={3.6} look={lookA} f={f} shadow pose={{ mood: "worry", arms: "head", lookX: 0.5, nerv: 0.3 }} />
    <Person p={[5.5, -1.15, -3.6]} h={3.6} look={lookB} f={f} shadow pose={{ mood: "worry", arms: "head", lookX: -0.5, nerv: 0.3 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#1a0e14" frame="#ff9a8a" lines={[{ t: "KYIV WARNS: ~70 MISSILES", s: 80, c: "#ff9a8a" }, { t: "ZELENSKYY CITES INTELLIGENCE", s: 56, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="NOT INDEPENDENTLY VERIFIED" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S7 52.72-64.70 payoff 3,404 families + will silence hold */
const K7: Key[] = [{ t: 52.72, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 64.7, pos: [0, 4.3, 13.8], look: [0, 4.9, -6], fov: 55 }];
const S7 = ({ t, f }: Ctx) => {
  const qK = seg(t, 62.45, 62.95, Easing.out(Easing.back(1.8)));
  const brandK = seg(t, 63.9, 64.3, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[52.85, 0.08], [55.7, 0.09], [62.55, 0.07]]} /><Lights warm="#ffe9c4" /><Snow t={t} />
    <Sunrise p={[0, 2.6, -6.6]} s={1.12} t={t} />
    <Person p={[-2.2, -1.15, -3.7]} h={3.9} look={lookA} f={f} shadow pose={{ mood: "worry", arms: "up", lookX: 0.3 }} />
    <Person p={[0, -1.15, -3.5]} h={4.1} look={lookB} f={f} shadow pose={{ mood: "worry", arms: "up", lookX: 0 }} />
    <Person p={[2.2, -1.15, -3.7]} h={3.9} look={lookC} f={f} shadow pose={{ mood: "worry", arms: "up", lookX: -0.3 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#0a1626" frame="#ffd36a" lines={[{ t: "3,404 FAMILIES", s: 118, c: "#ffd36a" }, { t: "COULD GET SOMEONE BACK", s: 72, c: "#f5f7fa" }]} />
    {qK > 0.02 && t < 63.9 ? <group position={[0, 8.5, -3.2]} scale={[qK, qK, 1]}><Strip text="WILL THE SILENCE HOLD?" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[brandK, brandK, 1]}><Strip text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 9.04, 15.54, 22.05, 28.56, 40.96, 52.72, 64.7];
export const TdnV144: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1626">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#101a2e" trans="ghost">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#081426" trans="ghost">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#140f1a" trans="ghost">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1a10" trans="ghost">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#1a0e14" trans="ghost">{(c) => <S6 {...c} />}</Scene>
    <Scene start={CUTS[6]} end={CUTS[7]} bg="#0a1626" trans="ghost">{(c) => <S7 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,190,90,.05)" />
    <Captions />
  </AbsoluteFill>);
};
