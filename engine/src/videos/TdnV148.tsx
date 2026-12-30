// TDN #148 — LeBron fastest triple-double at 41y364d, 29 Dec 2026 US
// Sources AP + Reuters + NBC Sports. Philadelphia per reports; generic
// stand-in player only: no real face, no team logos, no footage.
// 720x1280 30fps native, 1866 frames, 62.2s.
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
const hero: Look = { skin: "#6a3f24", body: "#1d4a9a", outfit: "shirt", shirt: "#1d4a9a", hair: "short", hairColor: "#101014", shoe: "#ffd36a" };
const opB: Look = { skin: "#f2c894", body: "#c8102e", outfit: "shirt", shirt: "#c8102e", hair: "short", hairColor: "#2a1a12", shoe: "#f5f7fa" };
const opC: Look = { skin: "#d9a06a", body: "#f5f7fa", outfit: "shirt", shirt: "#f5f7fa", hair: "long", hairColor: "#3a1a0a", shoe: "#101828" };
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
/* Arena: polished court, crowd tiers, light rigs, banners (generic) */
const Arena: React.FC<{ t: number }> = ({ t }) => (<>
  <Stars p={[0, 11, -12]} s={[30, 12]} t={t} />
  <Box p={[0, -1.55, -4]} s={[34, 0.5, 16]} color="#b8722e" line={0} />
  {[-6,-3,0,3,6].map((x,i)=>(<Box key={i} p={[x,-1.28,-4]} s={[0.18,0.06,13]} color="#8a4f1c" line={0} />))}
  <Cyl p={[0,-1.26,-4.5]} rt={2.6} h={0.06} color="#1d4a9a" line={0} />
  <Cyl p={[0,-1.22,-4.5]} rt={2.25} h={0.06} color="#d98a3a" line={0} />
  {[-8.5,8.5].map((x,i)=>(<group key={i}>
    <Box p={[x,3.2,-9.5]} s={[3.2,8.4,1.2]} color="#14263a" line={2} />
    {Array.from({length:28},(_,j)=>(<Ball key={j} p={[x-1.1+(j%4)*0.72,6.4-Math.floor(j/4)*0.95+Math.abs(Math.sin(t*3+j))*0.1,-8.8]} r={0.24} color={["#ffd36a","#8ae8ff","#ff9a8a","#f5f7fa"][j%4]} />))}
  </group>))}
  {[-5,5].map((x,i)=>(<group key={i}>
    <Glow p={[x,10.6,-8]} r={1.9} color="#fff2c4" o={0.5} />
    <Ball p={[x,10.6,-8.4]} r={0.4} color="#fff8e0" />
  </group>))}
  {Array.from({length:20},(_,i)=>(<Ball key={i} p={[-9+(i%10)*2,8.8+Math.floor(i/10)*1.2+Math.abs(Math.sin(t*2.4+i))*0.14,-11]} r={0.2} color={["#ffd36a","#8ae8ff","#ff9a8a"][i%3]} />))}
</>);
/* Giant basketball hero with seams */
const HoopBall: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s=1, t }) => (
  <group position={[p[0],p[1]+Math.abs(Math.sin(t*2.2))*0.55,p[2]]} scale={[s,s,s]} rotation={[0,t*0.7,Math.sin(t*1.4)*0.12]}>
    <Ball p={[0,0,0]} r={2.05} color="#e06a1e" />
    <Cyl p={[0,0,0]} rt={2.08} h={0.16} color="#3a1c08" line={0} rot={[Math.PI/2,0,0]} />
    <Cyl p={[0,0,0]} rt={2.08} h={0.16} color="#3a1c08" line={0} rot={[0,0,Math.PI/2]} />
    <Box p={[0,0,2.02]} s={[4.1,0.16,0.1]} color="#3a1c08" line={0} />
    <Glow p={[0,0.4,1.6]} r={2.3} color="#ff9a3a" o={0.42} />
  </group>
);
/* Backboard + rim + net hero */
const Hoop: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s=1, t }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.3)*0.1,p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.5)*0.16,0]}>
    <Box p={[0,1.1,0]} s={[5.4,3.4,0.28]} color="#eaf4ff" line={2} />
    <Box p={[0,0.75,0.2]} s={[2.0,1.5,0.1]} color="#c8102e" line={1} />
    <Box p={[0,0.75,0.28]} s={[1.6,1.15,0.08]} color="#eaf4ff" line={0} />
    <Cyl p={[0,-0.15,0.95]} rt={0.85} h={0.16} color="#e06a1e" line={1} />
    {Array.from({length:8},(_,i)=>{const a=i/8*Math.PI*2;return <Box key={i} p={[Math.cos(a)*0.62,-0.85,0.95+Math.sin(a)*0.62]} s={[0.09,1.35,0.09]} color="#f5f7fa" line={0} rot={[Math.sin(a)*0.28,0,Math.cos(a)*0.28]} />;})}
    <Box p={[0,3.6,-0.5]} s={[0.55,2.2,0.55]} color="#2a3a4a" line={1} />
    <Glow p={[0,0.6,1.2]} r={2.2} color="#8ae8ff" o={0.38} />
  </group>
);
/* Birthday cake hero (generic) */
const Cake: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s=1, t }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.5)*0.1,p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.6)*0.3,0]}>
    <Cyl p={[0,-1.5,0]} rt={2.5} h={1.5} color="#7a3a8c" line={2} />
    <Cyl p={[0,-0.15,0]} rt={1.95} h={1.3} color="#c85a9a" line={2} />
    <Cyl p={[0,1.05,0]} rt={1.45} h={1.15} color="#f2d8e8" line={2} />
    {[-0.8,0,0.8].map((x,i)=>(<group key={i}>
      <Cyl p={[x,2.05,0]} rt={0.14} h={0.95} color="#ffd36a" line={1} />
      <Ball p={[x,2.72+Math.sin(t*6+i)*0.05,0]} r={0.24} color="#ff9a3a" />
      <Glow p={[x,2.75,0.5]} r={0.7} color="#ffd36a" o={0.55} />
    </group>))}
  </group>
);
/* Trophy / record pillar hero */
const Trophy: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s=1, t }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.4)*0.12,p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.7)*0.35,0]}>
    <Cyl p={[0,1.5,0]} rt={1.85} rb={1.05} h={2.4} color="#e8b81e" line={2} />
    <Cyl p={[0,-0.15,0]} rt={0.42} h={1.15} color="#c99812" line={1} />
    <Box p={[0,-1.15,0]} s={[2.5,0.85,1.6]} color="#14263a" line={2} />
    <Ball p={[0,2.95,0]} r={0.5} color="#ffd36a" />
    {[-2.15,2.15].map((x,i)=>(<Cyl key={i} p={[x,1.7,0]} rt={0.62} h={0.28} color="#c99812" line={1} rot={[0,0,Math.PI/2]} />))}
    <Glow p={[0,1.2,1.4]} r={2.3} color="#ffd36a" o={0.45} />
  </group>
);
/* Game clock hero */
const Clock: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s=1, t }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.5)*0.1,p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.5)*0.2,0]}>
    <Cyl p={[0,0,0]} rt={2.45} h={0.55} color="#14263a" line={2} rot={[Math.PI/2,0,0]} />
    <Cyl p={[0,0,0.32]} rt={2.1} h={0.12} color="#f5f0d8" line={1} rot={[Math.PI/2,0,0]} />
    {Array.from({length:12},(_,i)=>{const a=i/12*Math.PI*2;return <Ball key={i} p={[Math.sin(a)*1.78,Math.cos(a)*1.78,0.45]} r={0.15} color="#14263a" />;})}
    <Box p={[0,0.75,0.5]} s={[0.2,1.6,0.1]} color="#c8102e" line={0} rot={[0,0,-t*1.2]} />
    <Box p={[0.55,0,0.52]} s={[1.25,0.24,0.1]} color="#14263a" line={0} rot={[0,0,0.5]} />
    <Ball p={[0,0,0.58]} r={0.3} color="#e8b81e" />
    <Glow p={[0,0,1.2]} r={2.1} color="#ffd36a" o={0.4} />
  </group>
);
const S = (a:number,b:number,c:string,d:string) => ({a,b,c,d});
/* S1 0-6.15 HOOK 22:30 + LEBRON */
const K1: Key[] = [{ t: 0, pos: [0, 4.8, 16.5], look: [0, 4.9, -6], fov: 60 }, { t: 6.15, pos: [0, 4.4, 13.6], look: [0, 4.9, -6], fov: 56 }];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 2.44, 2.94, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [2.5, 0.12]]} /><Lights warm="#ffe9c4" /><Arena t={t} />
    <HoopBall p={[-2.9, 3.4, -6.0]} s={1.05} t={t} />
    <Hoop p={[3.3, 4.6, -6.6]} s={0.92} t={t} />
    <Person p={[0.2, -1.15, -3.6]} h={4.6} look={hero} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.2 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#ffd36a" lines={[{ t: "22:30", s: 150, c: "#ffd36a" }, { t: "LEBRON", s: 128, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="FASTEST TRIPLE-DOUBLE EVER" bg="#2a1408" fg="#ffd36a" frame="#e06a1e" /></group> : null}
  </>);
};
/* S2 6.15-12.02 age 41y364, birthday eve */
const K2: Key[] = [{ t: 6.15, pos: [-1.4, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 12.02, pos: [0.8, 4.4, 14.4], look: [0, 4.9, -6], fov: 56 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 10.35, 10.85, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[6.25, 0.09], [11.45, 0.12]]} /><Lights warm="#ffd9e8" /><Arena t={t} />
    <Cake p={[0, 3.8, -6.0]} s={1.15} t={t} />
    <Person p={[-5.2, -1.15, -3.8]} h={4.4} look={hero} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [1, 0.4], lookX: 0.5 }} />
    <Person p={[5.2, -1.15, -3.6]} h={3.8} look={opC} f={f} shadow pose={{ mood: "shock", arms: "head", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#14081f" frame="#c85a9a" lines={[{ t: "41 YEARS 364 DAYS", s: 88, c: "#ffd36a" }, { t: "NIGHT BEFORE 42", s: 96, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="HIS LAST NIGHT AS A 41-YEAR-OLD" bg="#2a0e24" fg="#ffb8d8" frame="#c85a9a" /></group> : null}
  </>);
};
/* S3 12.02-16.35 score 128-85 */
const K3: Key[] = [{ t: 12.02, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 16.35, pos: [0, 4.3, 14.2], look: [0, 4.9, -6], fov: 55 }];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 14.5, 15.0, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[12.15, 0.1], [13.1, 0.1]]} /><Lights warm="#cfe8ff" /><Arena t={t} />
    <Hoop p={[0, 4.4, -6.4]} s={1.15} t={t} />
    <HoopBall p={[-4.6, 2.6, -5.0]} s={0.72} t={t} />
    <Person p={[5.0, -1.15, -3.6]} h={4.2} look={hero} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.4 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#8ae8ff" lines={[{ t: "PHILADELPHIA 128", s: 96, c: "#8ae8ff" }, { t: "SACRAMENTO 85", s: 96, c: "#ff9a8a" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="43-POINT ROUT · TUESDAY NIGHT" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group> : null}
  </>);
};
/* S4 16.35-21.64 stat line 16/10/11 in 23 */
const K4: Key[] = [{ t: 16.35, pos: [1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 21.64, pos: [0, 4.4, 14.4], look: [0, 4.9, -6], fov: 56 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 20.5, 21.0, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[16.5, 0.1], [17.6, 0.1], [19.2, 0.1]]} /><Lights warm="#ffe9c4" /><Arena t={t} />
    <HoopBall p={[-3.4, 3.8, -6.0]} s={0.85} t={t} />
    <HoopBall p={[0, 4.6, -6.4]} s={0.95} t={t + 1.3} />
    <HoopBall p={[3.4, 3.8, -6.0]} s={0.85} t={t + 2.6} />
    <Person p={[0, -1.15, -3.4]} h={4.3} look={hero} f={f} shadow pose={{ mood: "shock", arms: "up" }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#ffd36a" lines={[{ t: "16 PTS · 10 REB", s: 96, c: "#ffd36a" }, { t: "11 AST", s: 118, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="IN JUST 23 MINUTES" bg="#2a1408" fg="#ffd36a" frame="#e06a1e" /></group> : null}
  </>);
};
/* S5 21.64-27.68 tenth rebound clinch 22:30 */
const K5: Key[] = [{ t: 21.64, pos: [-1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 27.68, pos: [0.4, 4.4, 14.4], look: [0, 4.9, -6], fov: 56 }];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 25.4, 25.9, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[21.8, 0.09], [22.6, 0.12], [24.6, 0.1]]} /><Lights warm="#ffe9c4" /><Arena t={t} />
    <Clock p={[-3.2, 4.2, -6.2]} s={1.05} t={t} />
    <HoopBall p={[3.4, 4.4, -6.0]} s={0.9} t={t} />
    <Person p={[0.4, -1.15, -3.5]} h={4.5} look={hero} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.4 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#140a08" frame="#e06a1e" lines={[{ t: "10TH REBOUND", s: 104, c: "#f5f7fa" }, { t: "AT 22:30 PLAYED", s: 100, c: "#ffd36a" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="FASTER THAN EVER IN 24 SEASONS" bg="#2a1408" fg="#ffd36a" frame="#e06a1e" /></group> : null}
  </>);
};
/* S6 27.68-36.91 127th + seventh since 40 */
const K6: Key[] = [{ t: 27.68, pos: [0, 4.8, 17.6], look: [0, 4.9, -6], fov: 60 }, { t: 36.91, pos: [0, 4.3, 13.8], look: [0, 5, -6], fov: 55 }];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 33.3, 33.8, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[27.85, 0.1], [29.95, 0.12], [33.4, 0.1]]} /><Lights warm="#ffe9c4" /><Arena t={t} />
    <Trophy p={[0, 3.9, -6.2]} s={1.2} t={t} />
    <Person p={[-5.2, -1.15, -3.8]} h={4.4} look={hero} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.4 }} />
    <Person p={[5.2, -1.15, -3.6]} h={3.9} look={opB} f={f} shadow pose={{ mood: "shock", arms: "head", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#ffd36a" lines={[{ t: "127TH CAREER", s: 108, c: "#ffd36a" }, { t: "TRIPLE-DOUBLE", s: 104, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="RECORD 7TH SINCE TURNING 40" bg="#2a1a08" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S7 36.91-42.45 broke own oldest record */
const K7: Key[] = [{ t: 36.91, pos: [1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 42.45, pos: [0, 4.4, 14.2], look: [0, 4.9, -6], fov: 56 }];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 40.8, 41.3, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[37.05, 0.1], [38.4, 0.12]]} /><Lights warm="#cfe8ff" /><Arena t={t} />
    <Trophy p={[-3.1, 3.9, -6.2]} s={1.0} t={t} />
    <Clock p={[3.4, 4.3, -6.2]} s={0.92} t={t} />
    <Person p={[0, -1.15, -3.4]} h={4.4} look={hero} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [-1, 0.4], nerv: 0.2 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#8ae8ff" lines={[{ t: "OLDEST PLAYER EVER", s: 88, c: "#f5f7fa" }, { t: "BROKE HIS OWN RECORD", s: 80, c: "#8ae8ff" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="A MARK HE HAD SET FOUR TIMES" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group> : null}
  </>);
};
/* S8 42.45-51.22 Sacramento debut 2003, five oldest */
const K8: Key[] = [{ t: 42.45, pos: [-1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 51.22, pos: [0.4, 4.4, 14.0], look: [0, 4.9, -6], fov: 55 }];
const S8 = ({ t, f }: Ctx) => {
  const bK = seg(t, 48.5, 49.0, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K8} impacts={[[42.6, 0.1], [44.6, 0.1], [48.6, 0.12]]} /><Lights warm="#ffe9c4" /><Arena t={t} />
    <Hoop p={[0, 4.5, -6.6]} s={1.05} t={t} />
    <HoopBall p={[-4.4, 2.8, -5.0]} s={0.7} t={t} />
    <Person p={[-1.6, -1.15, -3.6]} h={3.5} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.4 }} />
    <Person p={[3.2, -1.15, -3.5]} h={4.6} look={hero} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.3 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#ffd36a" lines={[{ t: "DEBUTED HERE 2003", s: 92, c: "#f5f7fa" }, { t: "AT JUST 18 YEARS OLD", s: 84, c: "#ffd36a" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="NOW OWNS THE 5 OLDEST EVER" bg="#2a1408" fg="#ffd36a" frame="#e06a1e" /></group> : null}
  </>);
};
/* S9 51.22-62.2 payoff + A/B */
const K9: Key[] = [{ t: 51.22, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 62.2, pos: [0, 4.3, 13.8], look: [0, 4.9, -6], fov: 55 }];
const S9 = ({ t, f }: Ctx) => {
  const qK = seg(t, 56.2, 56.7, Easing.out(Easing.back(1.8)));
  const brandK = seg(t, 60.6, 61.0, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K9} impacts={[[51.4, 0.1], [55.45, 0.12], [56.3, 0.09]]} /><Lights warm="#ffe9c4" /><Arena t={t} />
    <Cake p={[-4.4, 3.2, -5.6]} s={0.85} t={t} />
    <Trophy p={[3.0, 4.0, -6.0]} s={1.05} t={t} />
    <Person p={[0, -1.15, -3.4]} h={4.6} look={hero} f={f} shadow pose={{ mood: "shock", arms: "up" }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#ffd36a" lines={[{ t: "DID NOT SLOW DOWN", s: 92, c: "#f5f7fa" }, { t: "HE GOT FASTER", s: 112, c: "#ffd36a" }]} />
    {qK > 0.02 && t < 60.6 ? <group position={[0, 8.5, -3.2]} scale={[qK, qK, 1]}><Strip text="KING STILL REIGNING, OR FATHER TIME NEXT?" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[brandK, brandK, 1]}><Strip text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 6.15, 12.02, 16.35, 21.64, 27.68, 36.91, 42.45, 51.22, 62.2];
export const TdnV148: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#081426">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#14081f" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#081a2e" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#140a08" trans="zoom">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#140a08" trans="whip">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#081426" trans="flash">{(c) => <S6 {...c} />}</Scene>
    <Scene start={CUTS[6]} end={CUTS[7]} bg="#081a2e" trans="zoom">{(c) => <S7 {...c} />}</Scene>
    <Scene start={CUTS[7]} end={CUTS[8]} bg="#081426" trans="whip">{(c) => <S8 {...c} />}</Scene>
    <Scene start={CUTS[8]} end={CUTS[9]} bg="#061426" trans="zoom">{(c) => <S9 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,190,120,.05)" />
    <Captions />
  </AbsoluteFill>);
};
