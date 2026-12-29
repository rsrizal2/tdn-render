// TDN #143 — Harry Potter HBO premiere record, 30 Dec 2026
// Sources Reuters + EW + TheWrap + NME, 28-29 Dec 2026. Figures Nielsen+HBO internal: HBO says.
// Generic toon stand-ins only: no copyrighted footage, logos, or faces.
// 720x1280 30fps native, 2008 frames, 66.93s.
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

/* Night castle hill: stars, moon, pine silhouettes, lit windows, depth */
const Night: React.FC<{ t: number }> = ({ t }) => (<>
  <Stars p={[0, 11, -12]} s={[30, 12]} t={t} />
  <Ball p={[7.5, 10.5, -11]} r={1.15} color="#f5eed8" />
  <Glow p={[7.5, 10.5, -10.6]} r={2.2} color="#ffe9c4" o={0.4} />
  <Box p={[0, -1.75, -4]} s={[34, 0.5, 16]} color="#14263a" line={0} />
  <Box p={[0, -1.48, -4]} s={[34, 0.06, 0.4]} color="#c9a227" line={0} />
  {[-10,-7.5,7.5,10].map((x,i)=>(<group key={i}>
    <Cyl p={[x, 0.6, -9.5]} rt={0.14} h={2.6} color="#2a1a12" line={0} />
    <Ball p={[x, 2.5, -9.5]} r={1.25} color="#123a2a" s={[0.8,1.5,0.8]} />
    <Ball p={[x, 3.9, -9.5]} r={0.85} color="#1a4a34" s={[0.8,1.4,0.8]} />
  </group>))}
  {Array.from({length:28},(_,i)=>(<Ball key={i} p={[-9+(i%14)*1.4, 6.4+Math.floor(i/14)*1.1+Math.abs(Math.sin(t*2.2+i))*0.12, -11]} r={0.16} color={["#ffd36a","#8ae8ff","#f5f7fa"][i%3]} />))}
</>);
/* Generic castle hero: towers, cone roofs, lit windows, gate */
const Castle: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.1) * 0.08, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.4) * 0.1, 0]}>
    <Box p={[0, -0.4, 0]} s={[5.6, 3.6, 1.6]} color="#3a4666" line={2} />
    {[-2.2, 0, 2.2].map((x, i) => (<group key={i}>
      <Cyl p={[x, 1.15 + (i === 1 ? 0.9 : 0), 0]} rt={0.95} h={4.6 + (i === 1 ? 1.4 : 0)} color="#46537a" line={2} />
      <Ball p={[x, 3.9 + (i === 1 ? 1.7 : 0), 0]} r={1.25} color="#1d2a5a" s={[1, 1.35, 1]} />
      <Ball p={[x, 5.35 + (i === 1 ? 1.7 : 0), 0]} r={0.18} color="#ffd36a" />
    </group>))}
    {[-1.6,-0.55,0.55,1.6].map((x,i)=>(<Box key={i} p={[x, 0.55 - (i%2)*1.15, 0.85]} s={[0.42,0.62,0.08]} color="#ffd36a" line={0} />))}
    <Box p={[0, -1.75, 0.85]} s={[1.15, 1.5, 0.1]} color="#101828" line={1} />
    <Glow p={[0, 1.2, 1.4]} r={2.6} color="#ffd36a" o={0.32} />
  </group>
);
/* Wand hero with sparkle trail, generic */
const Wand: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.7) * 0.16, p[2]]} scale={[s, s, s]} rotation={[0, 0, -0.65 + Math.sin(t * 1.3) * 0.1]}>
    <Cyl p={[0, 0, 0]} rt={0.17} h={4.6} color="#4a2a14" line={1} rot={[0, 0, 0]} />
    <Cyl p={[0, -1.7, 0]} rt={0.26} h={1.1} color="#2a1a0a" line={1} />
    <Ball p={[0, 2.45, 0]} r={0.42} color="#fff6d8" />
    <Glow p={[0, 2.45, 0.5]} r={1.7} color="#ffd36a" o={0.55} />
    {Array.from({length:9},(_,i)=>(<Ball key={i} p={[Math.sin(t*2.6+i*1.4)*0.75, 2.6+i*0.34, 0.3]} r={0.13} color={i%2?"#8ae8ff":"#ffd36a"} />))}
  </group>
);
/* Streaming TV hero with play triangle + audience dots, generic, no logo */
const Tv: React.FC<{ p: V3; s?: number; t: number; bars?: number }> = ({ p, s = 1, t, bars = 4 }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.2) * 0.09, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.42) * 0.1, 0]}>
    <Box p={[0, 0, 0]} s={[6.2, 4.1, 0.35]} color="#101828" line={2} />
    <Box p={[0, 0, 0.2]} s={[5.6, 3.5, 0.08]} color="#1d2a5a" line={0} />
    <Ball p={[-0.35, 0.35, 0.42]} r={0.95} color="#ffd36a" s={[1, 1.15, 0.28]} />
    <Box p={[0.55, 0.35, 0.44]} s={[0.75, 1.35, 0.06]} color="#1d2a5a" line={0} rot={[0,0,0.0]} />
    {Array.from({length:bars},(_,i)=>(<Box key={i} p={[-2.15+i*1.05, -1.25+ (0.35+i*0.28)/2, 0.34]} s={[0.72, 0.35+i*0.28, 0.08]} color={i===bars-1?"#38d97a":"#8ae8ff"} line={0} />))}
    <Box p={[0, -2.35, 0]} s={[2.2, 0.28, 0.8]} color="#23232c" line={1} />
    <Glow p={[0, 0.2, 1.0]} r={2.5} color="#8ae8ff" o={0.32} />
  </group>
);
/* Generic dragon silhouette hero (old record), no franchise design */
const Dragon: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.5) * 0.18, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.5) * 0.14, Math.sin(t*0.8)*0.05]}>
    <Ball p={[0, 0, 0]} r={1.55} color="#3a1c2e" s={[1.55, 0.82, 0.8]} />
    <Ball p={[2.45, 0.75, 0]} r={0.72} color="#4a2438" s={[1.35, 0.8, 0.8]} />
    <Ball p={[3.15, 0.95, 0.42]} r={0.14} color="#ffd36a" />
    {[-1, 1].map((d, i) => (<group key={i} rotation={[0, 0, d * (0.55 + Math.sin(t * 2.4) * 0.16)]}>
      <Ball p={[-0.35, d * 1.75, -0.25]} r={1.55} color="#5a2a42" s={[1.45, 0.62, 0.16]} />
    </group>))}
    <Ball p={[-2.75, -0.25, 0]} r={0.85} color="#3a1c2e" s={[1.7, 0.42, 0.42]} />
    {[-1.1, 1.15].map((x, i) => (<Cyl key={i} p={[x, -1.35, 0.35]} rt={0.26} h={1.5} color="#2a1420" line={0} rot={[0,0,0.25]} />))}
    <Glow p={[2.6, 0.7, 0.8]} r={1.25} color="#ff9a4a" o={0.4} />
  </group>
);
/* Film reel hero, generic */
const Reel: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.3) * 0.1, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t*0.45)*0.12, t * 0.55]}>
    <Cyl p={[0, 0, 0]} rt={2.15} h={0.42} color="#23232c" line={2} rot={[Math.PI/2, 0, 0]} />
    <Cyl p={[0, 0, 0.24]} rt={1.85} h={0.08} color="#46537a" line={0} rot={[Math.PI/2, 0, 0]} />
    {Array.from({length:6},(_,i)=>{ const a=i/6*Math.PI*2; return <Cyl key={i} p={[Math.cos(a)*1.18, Math.sin(a)*1.18, 0.3]} rt={0.46} h={0.08} color="#101828" line={0} rot={[Math.PI/2,0,0]} />; })}
    <Ball p={[0, 0, 0.42]} r={0.34} color="#ffd36a" />
    <Glow p={[0, 0, 0.9]} r={2.0} color="#ffd36a" o={0.3} />
  </group>
);
/* Hooded figure hero, generic cloak, face in shadow */
const Hood: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.15) * 0.09, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.42) * 0.12, 0]}>
    <Ball p={[0, -0.55, 0]} r={1.9} color="#14141c" s={[1.02, 1.55, 0.82]} />
    <Ball p={[0, 2.05, 0.1]} r={1.05} color="#1c1c28" s={[0.92, 1.12, 0.9]} />
    <Ball p={[0, 1.95, 0.78]} r={0.66} color="#05050a" s={[0.82, 1.0, 0.42]} />
    <Ball p={[-0.24, 2.08, 1.02]} r={0.09} color="#ff5a4a" />
    <Ball p={[0.24, 2.08, 1.02]} r={0.09} color="#ff5a4a" />
    {[-1,1].map((d,i)=>(<Cyl key={i} p={[d*1.55, -0.35, 0.35]} rt={0.3} h={2.7} color="#14141c" line={0} rot={[0,0,d*0.42]} />))}
    <Glow p={[0, 1.6, 1.1]} r={1.6} color="#7a4a8c" o={0.38} />
  </group>
);
/* Trophy hero for payoff */
const Trophy: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.4) * 0.12, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.5) * 0.16, 0]}>
    <Cyl p={[0, 0.75, 0]} rt={1.55} h={2.1} color="#c9a227" line={2} />
    <Ball p={[0, 1.82, 0]} r={1.55} color="#ffd36a" s={[1, 0.34, 1]} />
    {[-1,1].map((d,i)=>(<Ball key={i} p={[d*1.85, 0.85, 0]} r={0.78} color="#c9a227" s={[0.42, 1.05, 0.42]} />))}
    <Cyl p={[0, -0.75, 0]} rt={0.42} h={1.05} color="#a8841c" line={1} />
    <Box p={[0, -1.5, 0]} s={[2.5, 0.5, 1.25]} color="#23232c" line={2} />
    <Ball p={[0, 0.8, 1.48]} r={0.5} color="#fff6d8" s={[1,1,0.3]} />
    <Glow p={[0, 0.8, 1.3]} r={2.3} color="#ffd36a" o={0.45} />
  </group>
);
/* S1 0-8.07 HOOK 46.8M Harry Potter biggest HBO premiere */
const K1: Key[] = [{ t: 0, pos: [0, 4.8, 16.5], look: [0, 4.9, -6], fov: 60 }, { t: 8.07, pos: [0, 4.4, 13.4], look: [0, 4.9, -6], fov: 56 }];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 5.2, 5.7, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [2.6, 0.12], [5.3, 0.1]]} /><Lights warm="#ffe9c4" /><Night t={t} />
    <Castle p={[-2.4, 2.1, -6.4]} s={1.12} t={t} />
    <Wand p={[4.3, 3.4, -5.4]} s={1.05} t={t} />
    <Person p={[5.3, -1.15, -3.8]} h={3.7} look={opA} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.4 }} />
    <Person p={[-5.4, -1.15, -3.6]} h={3.5} look={opB} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#0a0a24" frame="#ffd36a" lines={[{ t: "46.8 MILLION", s: 132, c: "#ffd36a" }, { t: "HARRY POTTER", s: 118, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="BIGGEST HBO PREMIERE EVER" bg="#1a0a2e" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S2 8.07-19.09 Christmas two episodes, beat dragon 28.8M */
const K2: Key[] = [{ t: 8.07, pos: [-1.4, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 19.09, pos: [0.8, 4.4, 14.2], look: [0, 4.9, -6], fov: 56 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 15.55, 16.05, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[8.2, 0.09], [11.5, 0.12], [15.65, 0.1]]} /><Lights warm="#cfe8ff" /><Night t={t} />
    <Tv p={[-2.7, 3.9, -6.2]} s={1.02} t={t} bars={5} />
    <Dragon p={[4.1, 3.1, -6.6]} s={0.92} t={t} />
    <Person p={[-5.4, -1.15, -3.6]} h={3.5} look={opC} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [1, 0.4], lookX: 0.5 }} />
    <Person p={[5.5, -1.15, -3.6]} h={3.5} look={opA} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#8ae8ff" lines={[{ t: "CHRISTMAS DAY", s: 112, c: "#f5f7fa" }, { t: "TWO EPISODES DROPPED", s: 72, c: "#8ae8ff" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="OLD RECORD: 28.8M (2022)" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S3 19.09-31.91 Ep2 43.1M, sign-up record, films +110% */
const K3: Key[] = [{ t: 19.09, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 31.91, pos: [0, 4.3, 14.0], look: [0, 4.9, -6], fov: 55 }];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 27.6, 28.1, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[19.25, 0.1], [23.55, 0.12], [27.7, 0.1]]} /><Lights warm="#ffe9c4" /><Night t={t} />
    <Tv p={[0, 3.9, -6.3]} s={1.18} t={t} bars={5} />
    <Reel p={[-5.0, 2.9, -5.6]} s={0.92} t={t} />
    <Reel p={[5.1, 2.9, -5.8]} s={0.82} t={t} />
    <Person p={[-5.5, -1.15, -3.5]} h={3.4} look={opB} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.4 }} />
    <Person p={[5.5, -1.15, -3.5]} h={3.4} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.4 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#0a1a10" frame="#38d97a" lines={[{ t: "EPISODE 2: 43.1M", s: 104, c: "#8affc0" }, { t: "SIGN-UP RECORD IN ONE DAY", s: 64, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="ORIGINAL FILMS +110% IN A WEEK" bg="#0a2018" fg="#8affc0" frame="#38d97a" /></group> : null}
  </>);
};
/* S4 31.91-42.96 new trio, Warwick Davis only returning */
const K4: Key[] = [{ t: 31.91, pos: [1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 42.96, pos: [0, 4.4, 14.2], look: [0, 4.9, -6], fov: 56 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 38.35, 38.85, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[32.05, 0.1], [36.8, 0.1], [38.45, 0.12]]} /><Lights warm="#ffd9c4" /><Night t={t} />
    <Castle p={[0, 2.3, -7.2]} s={1.18} t={t} />
    <Person p={[-3.3, -1.15, -3.9]} h={4.1} look={opB} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.3 }} />
    <Person p={[0, -1.15, -3.6]} h={4.35} look={opA} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0 }} />
    <Person p={[3.3, -1.15, -3.9]} h={4.1} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.3 }} />
    <Person p={[5.6, -1.15, -3.4]} h={2.9} look={opD} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [-1, 0.4], lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#140a10" frame="#ffd36a" lines={[{ t: "A BRAND-NEW TRIO", s: 96, c: "#ffd36a" }, { t: "McLAUGHLIN · STANTON · STOUT", s: 62, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="ONLY WARWICK DAVIS RETURNS" bg="#2a1a08" fg="#ffb08a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S5 42.96-47.82 hooded villain, not Cillian Murphy */
const K5: Key[] = [{ t: 42.96, pos: [-1.2, 4.8, 17.6], look: [0, 4.9, -6], fov: 60 }, { t: 47.82, pos: [0.4, 4.4, 14.0], look: [0, 4.9, -6], fov: 55 }];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 46.05, 46.55, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[43.1, 0.1], [46.15, 0.12]]} /><Lights warm="#c9b8ff" /><Night t={t} />
    <Hood p={[0, 3.4, -6.2]} s={1.28} t={t} />
    <Wand p={[-4.6, 3.0, -5.4]} s={0.85} t={t} />
    <Person p={[-5.4, -1.15, -3.6]} h={3.6} look={opA} f={f} shadow pose={{ mood: "worry", arms: "head", lookX: 0.5, nerv: 0.35 }} />
    <Person p={[5.4, -1.15, -3.6]} h={3.6} look={opB} f={f} shadow pose={{ mood: "worry", arms: "head", lookX: -0.5, nerv: 0.3 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#12081f" frame="#7a4a8c" lines={[{ t: "WHO IS THE VILLAIN?", s: 92, c: "#f5f7fa" }, { t: "EVERYONE IS GUESSING", s: 68, c: "#c9b8ff" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="NOT CILLIAN MURPHY" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S6 47.82-57.14 Dark Figure Ashley Bagley, adult casting not started */
const K6: Key[] = [{ t: 47.82, pos: [0, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 57.14, pos: [0, 4.3, 13.9], look: [0, 5, -6], fov: 55 }];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 53.2, 53.7, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[47.95, 0.1], [50.6, 0.12], [53.3, 0.1]]} /><Lights warm="#cfe8ff" /><Night t={t} />
    <Hood p={[-3.0, 3.3, -6.3]} s={1.12} t={t} />
    <Castle p={[3.9, 2.0, -7.0]} s={0.92} t={t} />
    <Person p={[-5.5, -1.15, -3.6]} h={3.5} look={opC} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [1, 0.4], lookX: 0.5 }} />
    <Person p={[5.5, -1.15, -3.6]} h={3.5} look={opA} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#8ae8ff" lines={[{ t: "\"DARK FIGURE\"", s: 104, c: "#f5f7fa" }, { t: "ASHLEY BAGLEY", s: 96, c: "#ffd36a" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="ADULT CASTING NOT STARTED" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group> : null}
  </>);
};
/* S7 57.14-66.93 payoff 62.5% + A/B */
const K7: Key[] = [{ t: 57.14, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 66.93, pos: [0, 4.3, 13.8], look: [0, 4.9, -6], fov: 55 }];
const S7 = ({ t, f }: Ctx) => {
  const qK = seg(t, 63.95, 64.45, Easing.out(Easing.back(1.8)));
  const brandK = seg(t, 66.05, 66.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[57.3, 0.1], [59.65, 0.12], [64.05, 0.09]]} /><Lights warm="#ffe9c4" /><Night t={t} />
    <Trophy p={[0, 3.9, -6.2]} s={1.3} t={t} />
    <Castle p={[-5.2, 1.7, -7.4]} s={0.8} t={t} />
    <Wand p={[5.0, 3.2, -5.5]} s={0.9} t={t} />
    <Person p={[-5.4, -1.15, -3.6]} h={3.6} look={opA} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Person p={[5.4, -1.15, -3.6]} h={3.6} look={opB} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#0a0a24" frame="#ffd36a" lines={[{ t: "RECORD SMASHED", s: 104, c: "#8affc0" }, { t: "BY 62.5%", s: 128, c: "#ffd36a" }]} />
    {qK > 0.02 && t < 66.05 ? <group position={[0, 8.5, -3.2]} scale={[qK, qK, 1]}><Strip text="NEW MAGIC, OR NOSTALGIA?" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[brandK, brandK, 1]}><Strip text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 8.07, 19.09, 31.91, 42.96, 47.82, 57.14, 66.93];
export const TdnV143: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a0a24">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#081426" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#0a1a10" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#140a10" trans="zoom">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#12081f" trans="whip">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#081426" trans="flash">{(c) => <S6 {...c} />}</Scene>
    <Scene start={CUTS[6]} end={CUTS[7]} bg="#0a0a24" trans="zoom">{(c) => <S7 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,190,90,.05)" />
    <Captions />
  </AbsoluteFill>);
};
