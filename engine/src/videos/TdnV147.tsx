// TDN #147 — NHTSA Tesla door-handle probe expanded 28 Dec 2026
// Sources Reuters + WSJ + Electrek + InsideEVs, 29 Dec 2026.
// Investigation NOT a US recall; trapped = alleged in complaints.
// Generic toon stand-ins only: no logos, likeness, or footage.
// 720x1280 30fps native, 1950 frames, 65s.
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
const opA: Look = { skin: "#8a5a3a", body: "#1d4a9a", outfit: "shirt", shirt: "#1d4a9a", hair: "short", hairColor: "#14141c", shoe: "#ffd36a" };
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


/* Parking deck at night: road, skyline depth, lamps, cones */
const Deck: React.FC<{ t: number }> = ({ t }) => (<>
  <Stars p={[0, 11, -12]} s={[30, 12]} t={t} />
  <Box p={[0, -1.55, -4]} s={[36, 0.5, 17]} color="#1c2f4a" line={0} />
  {[-9,-4.5,0,4.5,9].map((x,i)=>(<Box key={i} p={[x,-1.28,-4]} s={[0.28,0.06,14]} color="#ffd36a" line={0} />))}
  {[-11,-7.5,-4,4,7.5,11].map((x,i)=>(<group key={i}>
    <Box p={[x,2.2+(i%3),-11.5]} s={[2.8,7+(i%3)*2,1.2]} color={i%2?"#14263a":"#1c3550"} line={2} />
    {Array.from({length:6},(_,j)=>(<Box key={j} p={[x-0.7+(j%2)*1.4,4.6-Math.floor(j/2)*1.5,-10.85]} s={[0.8,0.7,0.06]} color={(j+i)%3?"#2a4a6e":"#ffd36a"} line={0} />))}
  </group>))}
  {[-6.5,6.5].map((x,i)=>(<group key={i}>
    <Box p={[x,2.6,-7.5]} s={[0.22,7.6,0.22]} color="#3a4a5e" line={1} />
    <Glow p={[x,6.6,-7.2]} r={1.7} color="#ffe9c4" o={0.5} />
    <Ball p={[x,6.6,-7.4]} r={0.36} color="#fff3d8" />
  </group>))}
  {[-5.8,-3.4,3.6,6.0].map((x,i)=>(<group key={i} position={[x,-1.05,-2.6-(i%2)*1.4]}>
    <Cyl p={[0,0.45,0]} rt={0.09} rb={0.42} h={0.95} color="#ff7a2a" line={1} />
    <Box p={[0,0.45,0.34]} s={[0.55,0.2,0.06]} color="#f5f7fa" line={0} />
  </group>))}
</>);
/* Detailed generic electric car hero: panels, glass, wheels, flush handle, lights */
const Car: React.FC<{ p: V3; s?: number; t: number; color?: string; alarm?: boolean; dead?: boolean }> = ({ p, s=1, t, color="#c8102e", alarm, dead }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.7)*0.05,p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.5)*0.16,0]}>
    <Box p={[0,0,0]} s={[8.6,1.9,2.5]} color={color} line={2} />
    <Box p={[-0.3,1.45,0]} s={[4.8,1.55,2.3]} color="#101c2c" line={2} />
    <Box p={[-0.3,1.5,1.18]} s={[4.3,1.25,0.08]} color={dead?"#24344a":"#8ae8ff"} line={1} />
    <Box p={[-1.45,1.5,1.24]} s={[0.14,1.25,0.05]} color="#101c2c" line={0} />
    <Box p={[0.95,1.5,1.24]} s={[0.14,1.25,0.05]} color="#101c2c" line={0} />
    <Box p={[3.55,0.55,1.28]} s={[1.15,0.42,0.08]} color={dead?"#5a6a7a":"#fff3b0"} line={1} />
    <Box p={[-3.85,0.55,1.28]} s={[0.85,0.42,0.08]} color="#ff5a4a" line={1} />
    <Box p={[0,0.82,1.29]} s={[8.0,0.14,0.05]} color="#f5f7fa" line={0} />
    <Box p={[-0.25,0.05,1.3]} s={[2.5,1.65,0.06]} color={color} line={2} />
    <Box p={[0.55,0.55,1.38]} s={[1.05,0.2,0.1]} color={alarm?"#ffd36a":"#2a2a34"} line={1} />
    <Box p={[2.15,0.05,1.3]} s={[1.9,1.65,0.06]} color={color} line={2} />
    <Box p={[2.65,0.55,1.38]} s={[0.95,0.2,0.1]} color={alarm?"#ffd36a":"#2a2a34"} line={1} />
    {[-2.85,2.85].map((x,i)=>(<group key={i}>
      <Cyl p={[x,-1.05,1.05]} rt={1.02} h={0.55} color="#14141c" line={2} rot={[Math.PI/2,0,0]} />
      <Cyl p={[x,-1.05,1.38]} rt={0.55} h={0.12} color="#c9d4e2" line={1} rot={[Math.PI/2,0,0]} />
      {[0,1,2,3,4].map((j)=>(<Box key={j} p={[x+Math.cos(j*1.256+t*0.7)*0.34,-1.05+Math.sin(j*1.256+t*0.7)*0.34,1.46]} s={[0.16,0.16,0.06]} color="#5a6a7a" line={0} />))}
    </group>))}
    <Glow p={[0,0.6,1.9]} r={2.6} color={alarm?"#ff7a5a":dead?"#5a7aa8":"#ffb0a0"} o={0.38} />
  </group>
);
/* Giant 12V battery hero with terminals + charge bars */
const Battery: React.FC<{ p: V3; s?: number; t: number; level: number }> = ({ p, s=1, t, level }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.5)*0.1,p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.55)*0.22,0]}>
    <Box p={[0,0,0]} s={[5.4,3.6,2.2]} color="#1c2f4a" line={2} />
    <Box p={[0,2.05,0]} s={[5.0,0.55,1.9]} color="#101828" line={1} />
    <Cyl p={[-1.9,2.65,0]} rt={0.42} h={0.7} color="#c8102e" line={1} />
    <Cyl p={[1.9,2.65,0]} rt={0.42} h={0.7} color="#2a2a34" line={1} />
    <Box p={[0,0.75,1.14]} s={[3.6,1.15,0.08]} color="#f5f0d8" line={1} />
    {Array.from({length:5},(_,i)=>(<Box key={i} p={[-1.55+i*0.78,-0.85,1.16]} s={[0.58,0.85,0.08]} color={i<level?"#38d97a":"#3a4a5e"} line={0} />))}
    <Glow p={[0,0.3,1.6]} r={2.2} color={level>2?"#38d97a":"#ff5a4a"} o={0.4} />
  </group>
);
/* Flush handle close-up hero: door panel, recessed bar, lock ring */
const Handle: React.FC<{ p: V3; s?: number; t: number; locked?: boolean }> = ({ p, s=1, t, locked }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.6)*0.09,p[2]]} scale={[s,s,s]} rotation={[Math.sin(t*0.45)*0.08,Math.sin(t*0.6)*0.28,0]}>
    <Box p={[0,0,0]} s={[6.4,4.4,0.55]} color="#c8102e" line={2} />
    <Box p={[0,1.55,0.32]} s={[6.0,0.18,0.08]} color="#f5f7fa" line={0} />
    <Box p={[0,-1.55,0.32]} s={[6.0,0.18,0.08]} color="#7a0a1e" line={0} />
    <Box p={[0,0.35,0.36]} s={[4.4,0.85,0.18]} color="#101828" line={2} />
    <Box p={[0,0.35,0.52]} s={[3.9,0.42,0.16]} color={locked?"#5a6a7a":"#ffd36a"} line={1} />
    <Cyl p={[2.45,-0.95,0.45]} rt={0.62} h={0.22} color={locked?"#ff5a4a":"#38d97a"} line={1} rot={[Math.PI/2,0,0]} />
    <Box p={[2.45,-0.95,0.6]} s={[0.2,0.65,0.08]} color="#101828" line={0} />
    <Glow p={[0,0.2,1.2]} r={2.2} color={locked?"#ff7a5a":"#ffd36a"} o={0.42} />
  </group>
);
/* Probe document hero with magnifier ring */
const Probe: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s=1, t }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.4)*0.1,p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.5)*0.18,Math.sin(t*0.5)*0.03]}>
    <Box p={[0,0,0]} s={[4.2,5.6,0.3]} color="#f5f0d8" line={2} />
    <Box p={[0,2.25,0.2]} s={[4.2,1.05,0.08]} color="#14263a" line={0} />
    {[1.25,0.6,-0.05,-0.7,-1.35].map((y,i)=>(<Box key={i} p={[-0.2,y,0.2]} s={[3.3-(i%3)*0.5,0.34,0.06]} color="#8a94a4" line={0} />))}
    <Cyl p={[1.15,-1.55,0.55]} rt={0.95} h={0.18} color="#8ae8ff" line={2} rot={[Math.PI/2,0,0]} />
    <Box p={[2.05,-2.5,0.55]} s={[0.32,1.5,0.22]} color="#c8102e" line={1} rot={[0,0,-0.7]} />
    <Glow p={[0,0.4,1.0]} r={2.1} color="#8ae8ff" o={0.35} />
  </group>
);
const mk = (a:number,b:number,x0:number,x1:number):Key[] => [{t:a,pos:[x0,4.8,17.2],look:[0,4.9,-6],fov:60},{t:b,pos:[x1,4.3,13.9],look:[0,4.9,-6],fov:55}];
/* S1 0-6.42 HOOK */
const S1 = ({ t, f }: Ctx) => { const bK=seg(t,3.3,3.8,Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(0,6.42,0,0)} impacts={[[0.08,0.12],[3.35,0.12]]} /><Lights warm="#ffe9c4" /><Deck t={t} />
  <Car p={[0,3.3,-6.2]} s={1.02} t={t} alarm />
  <Person p={[5.3,-1.15,-3.6]} h={4.1} look={opA} f={f} shadow pose={{mood:"shock",arms:"head",lookX:-0.5,nerv:0.35}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#160608" frame="#ff5a4a" lines={[{t:"3.7 MILLION",s:138,c:"#ffd36a"},{t:"TESLA",s:150,c:"#ff9a8a"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="29 ALLEGE TRAPPED INSIDE" bg="#2a0e14" fg="#ffd36a" frame="#ff5a4a" /></group>:null}
</>);};
/* S2 6.42-12.26 upgrade */
const S2 = ({ t, f }: Ctx) => { const bK=seg(t,10.9,11.4,Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(6.42,12.26,-1.4,0.8)} impacts={[[6.55,0.09],[11.0,0.12]]} /><Lights warm="#cfe8ff" /><Deck t={t} />
  <Probe p={[0,3.9,-6.2]} s={1.2} t={t} />
  <Person p={[-5.2,-1.15,-3.8]} h={4.1} look={opB} f={f} shadow pose={{mood:"shock",arms:"point",armK:0.9,armR:[1,0.4],lookX:0.5}} />
  <Person p={[5.2,-1.15,-3.6]} h={3.8} look={opC} f={f} shadow pose={{mood:"worry",arms:"head",lookX:-0.5}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#081426" frame="#ffd36a" lines={[{t:"DEC 28",s:128,c:"#f5f7fa"},{t:"PROBE UPGRADED",s:104,c:"#ffd36a"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="ENGINEERING ANALYSIS" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group>:null}
</>);};
/* S3 12.26-16.24 started small */
const S3 = ({ t, f }: Ctx) => { const bK=seg(t,14.6,15.1,Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(12.26,16.24,1.2,-0.4)} impacts={[[12.4,0.1],[14.7,0.1]]} /><Lights warm="#ffe9c4" /><Deck t={t} />
  <Car p={[0,3.3,-6.4]} s={0.82} t={t} color="#2a7ab8" />
  <Person p={[5.2,-1.15,-3.6]} h={3.9} look={opA} f={f} shadow pose={{mood:"worry",arms:"point",armK:0.9,armR:[-1,0.4],lookX:-0.5}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#081426" frame="#8ae8ff" lines={[{t:"174,290",s:142,c:"#8ae8ff"},{t:"MODEL Y ONLY",s:108,c:"#f5f7fa"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="IT STARTED WITH ONE MODEL" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group>:null}
</>);};
/* S4 16.24-24.55 expansion */
const S4 = ({ t, f }: Ctx) => { const bK=seg(t,21.8,22.3,Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(16.24,24.55,-1.2,0.6)} impacts={[[16.4,0.1],[19.5,0.1],[21.9,0.12]]} /><Lights warm="#ffd9c4" /><Deck t={t} />
  <Car p={[-2.9,4.6,-6.6]} s={0.72} t={t} color="#c8102e" alarm />
  <Car p={[3.0,2.4,-6.2]} s={0.72} t={t+2} color="#3a3a44" alarm />
  <Person p={[0,-1.15,-3.4]} h={3.7} look={opC} f={f} shadow pose={{mood:"shock",arms:"up",nerv:0.3}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#160608" frame="#ff5a4a" lines={[{t:"3,702,444",s:132,c:"#ffd36a"},{t:"ALL FIVE MODELS",s:100,c:"#ff9a8a"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="S · X · 3 · Y · CYBERTRUCK" bg="#2a0e14" fg="#ffd36a" frame="#ff5a4a" /></group>:null}
</>);};
/* S5 24.55-32.23 complaints */
const S5 = ({ t, f }: Ctx) => { const bK=seg(t,29.9,30.4,Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(24.55,32.23,1.0,-0.6)} impacts={[[24.7,0.1],[28.0,0.12],[30.0,0.1]]} /><Lights warm="#cfe8ff" /><Deck t={t} />
  <Handle p={[0,4.0,-6.0]} s={1.15} t={t} locked />
  <Person p={[-5.2,-1.15,-3.8]} h={4.0} look={opB} f={f} shadow pose={{mood:"shock",arms:"point",armK:0.9,armR:[1,0.4],lookX:0.5,nerv:0.3}} />
  <Person p={[5.2,-1.15,-3.6]} h={3.9} look={opA} f={f} shadow pose={{mood:"shock",arms:"head",lookX:-0.5}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#081426" frame="#ffd36a" lines={[{t:"34 COMPLAINTS",s:112,c:"#f5f7fa"},{t:"HANDLES DEAD",s:118,c:"#ffd36a"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="29 ALLEGE TRAPPED · 1 INJURY" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group>:null}
</>);};
/* S6 32.23-37.59 no crashes/fires/deaths */
const S6 = ({ t, f }: Ctx) => { const bK=seg(t,35.6,36.1,Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(32.23,37.59,0,0.8)} impacts={[[32.4,0.09],[35.7,0.1]]} /><Lights warm="#ffe9c4" /><Deck t={t} />
  <Probe p={[0,3.9,-6.2]} s={1.1} t={t} />
  <Person p={[-5.2,-1.15,-3.8]} h={4.0} look={opC} f={f} shadow pose={{mood:"worry",arms:"point",armK:0.9,armR:[1,0.4],lookX:0.5}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#0a1a10" frame="#38d97a" lines={[{t:"NO CRASHES",s:116,c:"#8affc0"},{t:"NO FIRES · NO DEATHS",s:84,c:"#f5f7fa"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="ON THE AGENCY LIST" bg="#0a2018" fg="#8affc0" frame="#38d97a" /></group>:null}
</>);};
/* S7 37.59-48.82 battery + no override */
const S7 = ({ t, f }: Ctx) => { const bK=seg(t,43.9,44.4,Easing.out(Easing.back(1.8))); const lvl=t<41.6?4:t<44?2:0; return (<>
  <Cam t={t} keys={mk(37.59,48.82,-1.2,0.6)} impacts={[[37.75,0.1],[41.4,0.12],[44.0,0.12]]} /><Lights warm="#ffd9c4" /><Deck t={t} />
  <Battery p={[-2.9,4.0,-6.2]} s={0.95} t={t} level={lvl} />
  <Handle p={[3.1,4.0,-6.2]} s={0.82} t={t} locked={t>=41.6} />
  <Person p={[0,-1.15,-3.4]} h={3.8} look={opA} f={f} shadow pose={{mood:"shock",arms:"up",nerv:0.35}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#160608" frame="#ff5a4a" lines={[{t:"12V BATTERY DIES",s:104,c:"#ffd36a"},{t:"HANDLE DIES TOO",s:108,c:"#ff9a8a"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="NO EXTERIOR MECHANICAL OVERRIDE" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group>:null}
</>);};
/* S8 48.82-55.1 not a recall yet */
const S8 = ({ t, f }: Ctx) => { const bK=seg(t,52.6,53.1,Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(48.82,55.1,1.2,-0.4)} impacts={[[49.0,0.1],[51.0,0.12],[52.7,0.1]]} /><Lights warm="#cfe8ff" /><Deck t={t} />
  <Car p={[0,3.3,-6.4]} s={0.95} t={t} color="#2a7ab8" />
  <Person p={[-5.2,-1.15,-3.8]} h={4.0} look={opB} f={f} shadow pose={{mood:"worry",arms:"point",armK:0.9,armR:[1,0.4],lookX:0.5}} />
  <Person p={[5.2,-1.15,-3.6]} h={3.9} look={opC} f={f} shadow pose={{mood:"shock",arms:"head",lookX:-0.5}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#081426" frame="#ffd36a" lines={[{t:"NOT A RECALL",s:124,c:"#f5f7fa"},{t:"YET",s:140,c:"#ffd36a"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="THIS STAGE CAN LEAD TO ONE" bg="#2a1a08" fg="#ffd36a" frame="#ffd36a" /></group>:null}
</>);};
/* S9 55.1-65 payoff + A/B */
const S9 = ({ t, f }: Ctx) => { const qK=seg(t,61.5,62.0,Easing.out(Easing.back(1.8))); const brandK=seg(t,63.9,64.3,Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={mk(55.1,65,0,0)} impacts={[[55.3,0.1],[61.6,0.12]]} /><Lights warm="#ffe9c4" /><Deck t={t} />
  <Car p={[0,3.3,-6.2]} s={1.02} t={t} alarm dead={t>=62} />
  <Person p={[5.3,-1.15,-3.6]} h={4.0} look={opA} f={f} shadow pose={{mood:"shock",arms:"head",lookX:-0.5,nerv:0.35}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#160608" frame="#ff5a4a" lines={[{t:"A PHYSICAL",s:122,c:"#f5f7fa"},{t:"WAY OUT?",s:136,c:"#ffd36a"}]} />
  {qK>0.02&&t<63.9?<group position={[0,8.5,-3.2]} scale={[qK,qK,1]}><Strip text="GENIUS DESIGN, OR A TRAP?" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group>:null}
  {brandK>0.02?<group position={[0,8.5,-3.2]} scale={[brandK,brandK,1]}><Strip text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" frame="#7a4a8c" /></group>:null}
</>);};
const CUTS = [0, 6.42, 12.26, 16.24, 24.55, 32.23, 37.59, 48.82, 55.1, 65];
export const TdnV147: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#160608">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#081426" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#0a1830" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#160608" trans="zoom">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#081426" trans="whip">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1a10" trans="flash">{(c) => <S6 {...c} />}</Scene>
    <Scene start={CUTS[6]} end={CUTS[7]} bg="#160608" trans="zoom">{(c) => <S7 {...c} />}</Scene>
    <Scene start={CUTS[7]} end={CUTS[8]} bg="#081426" trans="whip">{(c) => <S8 {...c} />}</Scene>
    <Scene start={CUTS[8]} end={CUTS[9]} bg="#160608" trans="zoom">{(c) => <S9 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,150,120,.05)" />
    <Captions />
  </AbsoluteFill>);
};
