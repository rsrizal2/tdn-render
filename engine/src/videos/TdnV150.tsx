// TDN #150 — 4 F-35 Havana strike 28 Dec 2026; Reuters 31 Dec: US intel has not determined Cuba missile program.
// Generic stand-ins only: no real faces, logos, or footage. Claims attributed; denial included.
// 720x1280 30fps native, 2172 frames, 72.4s.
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



/* Christmas stage: curtain, floor boards, trees, string lights, snow depth */
const Stage: React.FC<{ t: number }> = ({ t }) => (<>
  <Stars p={[0, 11, -12]} s={[30, 12]} t={t} />
  <Box p={[0, -1.55, -4]} s={[36, 0.5, 17]} color="#3a1a12" line={0} />
  {[-9,-4.5,0,4.5,9].map((x,i)=>(<Box key={i} p={[x,-1.28,-4]} s={[0.28,0.06,14]} color="#c98a4a" line={0} />))}

/* Havana night port: skyline depth, sea, cranes, foreground waves */
const Port: React.FC<{ t: number }> = ({ t }) => (<>
  <Stars p={[0, 11, -12]} s={[30, 12]} t={t} />
  <Ball p={[7.5,10.2,-11]} r={0.85} color="#f5f0d8" />
  <Box p={[0,-1.55,-4]} s={[36,0.5,17]} color="#0a2438" line={0} />
  {Array.from({length:9},(_,i)=>(<Box key={i} p={[-10+i*2.6,-1.22+Math.sin(t*2.2+i)*0.07,-1.5-(i%3)*1.4]} s={[1.9,0.14,0.5]} color={i%2?"#2a9ad8":"#8ae8ff"} line={0} />))}
  {[-9.5,-7,-4.5,4.5,7,9.5].map((x,i)=>(<group key={i}>
    <Box p={[x,1.6+(i%3)*0.9,-10.8]} s={[2.1,6.5+(i%3)*1.8,1]} color={i%2?"#14263a":"#1a3048"} line={2} />
    {[0,1,2,3].map((j)=>(<Box key={j} p={[x-0.45+(j%2)*0.9,0.6+j*1.35,-10.2]} s={[0.42,0.55,0.08]} color={(i+j)%3?"#ffd36a":"#2a4a6a"} line={0} />))}
  </group>))}
  {[-6.4,6.4].map((x,i)=>(<group key={i} position={[x,-1.2,-7.5]}>
    <Box p={[0,3.2,0]} s={[0.42,6.4,0.42]} color="#c98a2a" line={1} />
    <Box p={[i?-1.7:1.7,6.2,0]} s={[3.8,0.4,0.4]} color="#e8a83a" line={1} />
    <Box p={[i?-3.1:3.1,4.6,0]} s={[0.1,3,0.1]} color="#f5f7fa" line={0} />
    <Box p={[i?-3.1:3.1,3,0]} s={[1.1,0.8,0.9]} color="#8c4a1a" line={1} />
    <Ball p={[0,6.7,0.4]} r={0.24} color="#ff5a4a" />
  </group>))}
  {[-5.8,5.8].map((x,i)=>(<group key={i}><Glow p={[x,6.8,-6]} r={1.8} color="#cfe8ff" o={0.4} /><Ball p={[x,6.8,-6.2]} r={0.32} color="#eaf6ff" /></group>))}
</>);
/* F-35 hero: faceted fuselage, canopy, swept wings, twin tails, panel lines, afterburner */
const Jet: React.FC<{ p: V3; s?: number; t: number; flip?: boolean }> = ({ p, s=1, t, flip }) => (
  <group position={[p[0]+Math.sin(t*0.9)*0.35,p[1]+Math.sin(t*1.7)*0.16,p[2]]} scale={[s*(flip?-1:1),s,s]} rotation={[0,Math.sin(t*0.5)*0.16,Math.sin(t*1.1)*0.05]}>
    <Box p={[0,0,0]} s={[5.6,1.15,1.5]} color="#5a6a7a" line={2} />
    <Cyl p={[3.6,0,0]} rt={0.12} rb={0.58} h={2.2} color="#7a8a9a" line={1} rot={[0,0,-Math.PI/2]} />
    <Ball p={[1.9,0.62,0]} r={0.62} color="#8ae8ff" s={[1.7,0.75,0.95]} />
    <Box p={[-0.7,-0.15,1.85]} s={[2.9,0.22,2.6]} color="#46566a" line={2} rot={[0,0.5,0]} />
    <Box p={[-0.7,-0.15,-1.85]} s={[2.9,0.22,2.6]} color="#3a4a5e" line={2} rot={[0,-0.5,0]} />
    <Box p={[-2.9,0.85,0.55]} s={[1.15,1.5,0.2]} color="#46566a" line={2} rot={[0.25,0,0.35]} />
    <Box p={[-2.9,0.85,-0.55]} s={[1.15,1.5,0.2]} color="#3a4a5e" line={2} rot={[-0.25,0,0.35]} />
    <Box p={[-2.7,-0.2,1.15]} s={[1.5,0.18,1.3]} color="#5a6a7a" line={1} rot={[0,0.45,0]} />
    <Box p={[-2.7,-0.2,-1.15]} s={[1.5,0.18,1.3]} color="#5a6a7a" line={1} rot={[0,-0.45,0]} />
    {[-1.6,-0.4,0.8].map((x,i)=>(<Box key={i} p={[x,0.62,0]} s={[0.14,0.1,1.35]} color="#2a3644" line={0} />))}
    <Box p={[0.4,-0.68,0]} s={[2.6,0.3,0.9]} color="#2a3644" line={1} />
    <Ball p={[-3.35,0,0]} r={0.55} color="#ff9a2a" s={[1.5+0.35*Math.sin(t*9),0.8,0.8]} />
    <Glow p={[-3.8,0,0.8]} r={1.6} color="#ff9a2a" o={0.55} />
    <Ball p={[2.9,0.25,0.78]} r={0.17} color="#ff5a4a" /><Ball p={[2.9,0.25,-0.78]} r={0.17} color="#38d97a" />
  </group>
);
/* Warehouse + ship hero */
const Shipyard: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s=1, t }) => (
  <group position={p} scale={[s,s,s]} rotation={[0,Math.sin(t*0.45)*0.12,0]}>
    {[-2.9,0,2.9].map((x,i)=>(<group key={i}>
      <Box p={[x,0.9,0]} s={[2.7,3.4,2]} color={i===1?"#8c5a2a":"#6a7a8a"} line={2} />
      <Box p={[x,2.85,0]} s={[3,0.55,2.3]} color="#3a2a1a" line={1} rot={[0,0,i===1?0.1:0]} />
      {[0,1,2].map((j)=>(<Box key={j} p={[x,0.1+j*0.95,1.05]} s={[2.2,0.16,0.08]} color="#2a3644" line={0} />))}
    </group>))}
    <Box p={[0,-1.5,1.7]} s={[8.6,1,1.5]} color="#24384c" line={2} />
    <Box p={[3.4,-0.7,1.7]} s={[1.4,1.1,1.2]} color="#f5f0d8" line={1} />
    <Glow p={[0,1.2,1.6]} r={2.4} color="#ffb36a" o={0.4} />
  </group>
);
/* Drone + torpedo photo-evidence hero */
const Drone: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s=1, t }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.8)*0.14,p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.6)*0.3,Math.sin(t*1.3)*0.06]}>
    <Box p={[0,0,0]} s={[3.6,0.55,0.8]} color="#7a6a4a" line={2} />
    <Box p={[-0.2,0.12,0]} s={[1.1,0.2,4.6]} color="#9a8a5e" line={2} />
    <Box p={[-1.95,0.45,0]} s={[0.7,0.9,0.18]} color="#5e5238" line={1} />
    <Cyl p={[2.05,0,0]} rt={0.1} rb={0.34} h={0.9} color="#c9b98a" line={1} rot={[0,0,-Math.PI/2]} />
    {[0,1,2].map((j)=>(<Box key={j} p={[-0.9+j*0.9,0.34,0]} s={[0.16,0.14,0.85]} color="#3a3222" line={0} />))}
    <Glow p={[0,0.4,1]} r={1.7} color="#ffe9c4" o={0.35} />
  </group>
);
const Torpedo: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s=1, t }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.5+1)*0.12,p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.5)*0.2,0]}>
    <Cyl p={[0,0,0]} rt={0.72} h={4.6} color="#4a7a8c" line={2} rot={[0,0,Math.PI/2]} />
    <Ball p={[2.35,0,0]} r={0.72} color="#6a9ab0" s={[1.15,1,1]} />
    <Box p={[-2.55,0.65,0]} s={[0.9,1.15,0.16]} color="#2a4a5a" line={1} />
    <Box p={[-2.55,0,0.65]} s={[0.9,0.16,1.15]} color="#2a4a5a" line={1} />
    {[-1.2,0,1.2].map((x,i)=>(<Cyl key={i} p={[x,0,0]} rt={0.76} h={0.18} color="#ffd36a" line={0} rot={[0,0,Math.PI/2]} />))}
    <Glow p={[0.5,0.5,1]} r={1.9} color="#8ae8ff" o={0.35} />
  </group>
);
/* Satellite hero */
const Satellite: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s=1, t }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.4)*0.15,p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.55)*0.35,0.12]}>
    <Box p={[0,0,0]} s={[1.7,2.3,1.4]} color="#c9d4e2" line={2} />
    <Box p={[-2.5,0,0]} s={[3.2,1.7,0.16]} color="#1d4a9a" line={2} />
    <Box p={[2.5,0,0]} s={[3.2,1.7,0.16]} color="#1d4a9a" line={2} />
    {[-3.4,-2.5,-1.6,1.6,2.5,3.4].map((x,i)=>(<Box key={i} p={[x,0,0.12]} s={[0.14,1.55,0.06]} color="#8ae8ff" line={0} />))}
    <Cyl p={[0,-1.75,0]} rt={0.95} rb={0.3} h={0.9} color="#f5f0d8" line={1} />
    <Ball p={[0,1.45,0.4]} r={0.34} color="#ff5a4a" />
    <Glow p={[0,-1.6,1]} r={1.8} color="#8ae8ff" o={0.45} />
  </group>
);
/* Embassy / building hero with flag pole (generic) */
const Embassy: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s=1, t }) => (
  <group position={p} scale={[s,s,s]} rotation={[0,Math.sin(t*0.4)*0.1,0]}>
    <Box p={[0,1.4,0]} s={[5.6,5.6,2]} color="#e8dcc0" line={2} />
    <Box p={[0,4.5,0]} s={[6.3,0.7,2.5]} color="#8c4a2a" line={1} />
    {[-1.9,-0.65,0.65,1.9].map((x,i)=>(<Cyl key={i} p={[x,1.1,1.25]} rt={0.34} h={4.6} color="#f5f0d8" line={1} />))}
    {[-1.3,0,1.3].map((x,i)=>(<Box key={i} p={[x,2.9,1.05]} s={[0.8,1.1,0.08]} color="#2a4a6a" line={0} />))}
    <Box p={[0,-0.9,1.1]} s={[1.5,2.2,0.1]} color="#3a2a1a" line={1} />
    <Box p={[3.6,3.4,0.6]} s={[0.14,7,0.14]} color="#c9d4e2" line={1} />
    <Box p={[4.55,6.35,0.6]} s={[1.9,1.05,0.08]} color="#1d4a9a" line={1} rot={[0,Math.sin(t*2.4)*0.18,0]} />
    <Glow p={[0,2,1.8]} r={2.4} color="#ffe9c4" o={0.38} />
  </group>
);
/* Intel folder hero */
const Folder: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s=1, t }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.5)*0.12,p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.5)*0.28,Math.sin(t*0.7)*0.04]}>
    <Box p={[0,0,0]} s={[5,3.7,0.45]} color="#c9a24a" line={2} />
    <Box p={[-1.5,2.05,0]} s={[2.1,0.55,0.5]} color="#a8823a" line={1} />
    <Box p={[0,0.35,0.3]} s={[4.2,2.5,0.1]} color="#f5f0d8" line={1} />
    {[0.95,0.35,-0.25].map((y,i)=>(<Box key={i} p={[0,y,0.42]} s={[3.4-i*0.6,0.3,0.06]} color="#5a6a7a" line={0} />))}
    <Cyl p={[1.55,-1.05,0.45]} rt={0.62} h={0.12} color="#c8102e" line={1} rot={[Math.PI/2,0,0]} />
    <Glow p={[0,0.6,1.2]} r={2.2} color="#ffd36a" o={0.4} />
  </group>
);
const mk = (a:number,b:number,x0:number,x1:number):Key[] => [{t:a,pos:[x0,4.8,17.2],look:[0,4.9,-6],fov:60},{t:b,pos:[x1,4.3,13.9],look:[0,4.9,-6],fov:55}];
/* S1 0-12.43 HOOK */
const S1 = ({ t, f }: Ctx) => { const bK=seg(t,7.3,7.8,Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(0,12.43,0,0)} impacts={[[0.08,0.14],[7.4,0.12]]} /><Lights warm="#ffd9c4" /><Port t={t} />
  <Jet p={[0,4.1,-6.2]} s={1.18} t={t} />
  <Jet p={[-4.6,7.6,-8.6]} s={0.55} t={t+2} /><Jet p={[4.8,8.1,-9]} s={0.5} t={t+4} flip />
  <Person p={[-5.2,-1.15,-3.6]} h={3.9} look={opA} f={f} shadow pose={{mood:"shock",arms:"point",armK:0.9,armR:[1,0.5],lookX:0.5}} />
  <Person p={[5.2,-1.15,-3.6]} h={3.9} look={opB} f={f} shadow pose={{mood:"shock",arms:"head",lookX:-0.5}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#160608" frame="#ff5a4a" lines={[{t:"4 F-35s HIT HAVANA",s:118,c:"#ffd36a"},{t:"SECRET MISSILES?",s:118,c:"#ff9a8a"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="TRUMP: COMPLETELY INTOLERABLE" bg="#2a0e14" fg="#ffd36a" frame="#ff5a4a" /></group>:null}
</>);};
/* S2 claim + shipyard */
const S2 = ({ t, f }: Ctx) => { const bK=seg(t,18.3,18.8,Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(12.43,21.37,-1.4,0.8)} impacts={[[12.6,0.1],[18.4,0.13]]} /><Lights warm="#ffe9c4" /><Port t={t} />
  <Shipyard p={[0,3.4,-6.4]} s={1.12} t={t} />
  <Drone p={[-3.4,8,-6]} s={0.72} t={t} /><Torpedo p={[3.6,8.1,-6.2]} s={0.72} t={t+1} />
  <Person p={[5.2,-1.15,-3.6]} h={3.9} look={opB} f={f} shadow pose={{mood:"shock",arms:"up",lookX:-0.5}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#081426" frame="#ffd36a" lines={[{t:"DRONES + MISSILES",s:112,c:"#f5f7fa"},{t:"TRUMP'S CLAIM",s:118,c:"#ffd36a"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="NAVAL SHIPYARD + PORT WAREHOUSES HIT" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group>:null}
</>);};
/* S3 denial */
const S3 = ({ t, f }: Ctx) => { const bK=seg(t,27.7,28.2,Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(21.37,32.36,1.2,-0.6)} impacts={[[21.5,0.1],[27.8,0.12]]} /><Lights warm="#cfe8ff" /><Port t={t} />
  <Embassy p={[-1.4,2.2,-6.6]} s={1.05} t={t} />
  <Person p={[4.7,-1.15,-3.8]} h={4.5} look={opC} f={f} shadow pose={{mood:"angry",arms:"point",armK:0.9,armR:[-1,0.4],lookX:-0.5}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#0a1a10" frame="#38d97a" lines={[{t:"CUBA DENIES IT ALL",s:112,c:"#8affc0"},{t:"RIDICULOUS + FALSE",s:112,c:"#f5f7fa"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="DIAZ-CANEL: NO OFFENSIVE WEAPONS" bg="#0a2018" fg="#8affc0" frame="#38d97a" /></group>:null}
</>);};
/* S4 evidence problem */
const S4 = ({ t, f }: Ctx) => { const bK=seg(t,38.5,39.0,Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(32.36,40.77,-1.2,0.6)} impacts={[[32.5,0.11],[38.6,0.14]]} /><Lights warm="#ffd9c4" /><Port t={t} />
  <Drone p={[-2.8,5.2,-6.2]} s={1.05} t={t} /><Torpedo p={[2.9,3.2,-6.2]} s={1.0} t={t+1} />
  <Person p={[0,-1.15,-3.4]} h={3.8} look={opA} f={f} shadow pose={{mood:"shock",arms:"up",nerv:0.25}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#160608" frame="#ff5a4a" lines={[{t:"THE EVIDENCE",s:124,c:"#f5f7fa"},{t:"PROBLEM",s:140,c:"#ffd36a"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="PHOTOS: NO MISSILES AT ALL" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group>:null}
</>);};
/* S5 experts + satellite */
const S5 = ({ t, f }: Ctx) => { const bK=seg(t,45.0,45.5,Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(40.77,48.79,1.0,-0.6)} impacts={[[40.9,0.1],[45.1,0.12]]} /><Lights warm="#cfe8ff" /><Port t={t} />
  <Satellite p={[0,4.6,-6.4]} s={1.12} t={t} />
  <Person p={[-5.2,-1.15,-3.8]} h={4.0} look={opC} f={f} shadow pose={{mood:"shock",arms:"point",armK:0.9,armR:[1,0.5],lookX:0.5}} />
  <Person p={[5.2,-1.15,-3.6]} h={3.9} look={opB} f={f} shadow pose={{mood:"shock",arms:"head",lookX:-0.5}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#081426" frame="#8ae8ff" lines={[{t:"5 EXPERTS: CRUDE",s:116,c:"#f5f7fa"},{t:"A PROTOTYPE",s:124,c:"#8ae8ff"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="NO MISSILE PLANTS IN SATELLITE IMAGES" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group>:null}
</>);};
/* S6 embassy warning */
const S6 = ({ t, f }: Ctx) => { const bK=seg(t,55.1,55.6,Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(48.79,56.5,-1.2,0.6)} impacts={[[48.9,0.1],[55.2,0.12]]} /><Lights warm="#ffe9c4" /><Port t={t} />
  <Embassy p={[0,2.2,-6.6]} s={1.12} t={t} />
  <Jet p={[4.9,8.3,-8.8]} s={0.5} t={t+3} flip />
  <Person p={[-5.2,-1.15,-3.8]} h={4.0} look={opA} f={f} shadow pose={{mood:"shock",arms:"up"}} />
  <Person p={[5.2,-1.15,-3.6]} h={3.9} look={opB} f={f} shadow pose={{mood:"shock",arms:"up",lookX:-0.5}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#160608" frame="#ffd36a" lines={[{t:"AMERICANS IN CUBA:",s:104,c:"#f5f7fa"},{t:"CONSIDER LEAVING",s:112,c:"#ffd36a"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="AND HERE IS THE PAYOFF" bg="#2a1a08" fg="#ffd36a" frame="#ffd36a" /></group>:null}
</>);};
/* S7 payoff intel */
const S7 = ({ t, f }: Ctx) => { const bK=seg(t,65.0,65.5,Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(56.5,67.04,1.2,-0.4)} impacts={[[56.7,0.12],[60.5,0.1],[65.1,0.12]]} /><Lights warm="#ffd9c4" /><Port t={t} />
  <Folder p={[0,4.2,-6.4]} s={1.22} t={t} />
  <Person p={[-5.2,-1.15,-3.8]} h={4.0} look={opA} f={f} shadow pose={{mood:"shock",arms:"head"}} />
  <Person p={[5.2,-1.15,-3.6]} h={3.9} look={opC} f={f} shadow pose={{mood:"shock",arms:"up",lookX:-0.5}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#160608" frame="#ff5a4a" lines={[{t:"INTEL NEVER FOUND",s:108,c:"#ffd36a"},{t:"A MISSILE PROGRAM",s:108,c:"#ff9a8a"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="MIAMI: 230 MILES NORTH · 3 ANONYMOUS SOURCES" bg="#2a0e14" fg="#ffd36a" frame="#ff5a4a" /></group>:null}
</>);};
/* S8 question */
const S8 = ({ t, f }: Ctx) => { const qK=seg(t,67.2,67.7,Easing.out(Easing.back(1.8))); const brandK=seg(t,71.3,71.8,Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={mk(67.04,72.4,0,0)} impacts={[[67.2,0.12]]} /><Lights warm="#ffe9c4" /><Port t={t} />
  <Jet p={[0,4.1,-6.2]} s={1.12} t={t} />
  <Person p={[-5.2,-1.15,-3.8]} h={4.0} look={opA} f={f} shadow pose={{mood:"shock",arms:"up"}} />
  <Person p={[5.2,-1.15,-3.6]} h={3.9} look={opB} f={f} shadow pose={{mood:"shock",arms:"up",lookX:-0.5}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#081426" frame="#ffd36a" lines={[{t:"NECESSARY STRIKE?",s:112,c:"#f5f7fa"},{t:"OR UNCONFIRMED CLAIM?",s:100,c:"#ffd36a"}]} />
  {qK>0.02&&t<71.3?<group position={[0,8.5,-3.2]} scale={[qK,qK,1]}><Strip text="A) NECESSARY  B) NEVER CONFIRMED" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group>:null}
  {brandK>0.02?<group position={[0,8.5,-3.2]} scale={[brandK,brandK,1]}><Strip text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" frame="#7a4a8c" /></group>:null}
</>);};
const CUTS = [0, 12.43, 21.37, 32.36, 40.77, 48.79, 56.5, 67.04, 72.4];
export const TdnV150: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1626">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#081426" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#0a1a10" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#160608" trans="zoom">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#081426" trans="whip">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#160608" trans="flash">{(c) => <S6 {...c} />}</Scene>
    <Scene start={CUTS[6]} end={CUTS[7]} bg="#160608" trans="zoom">{(c) => <S7 {...c} />}</Scene>
    <Scene start={CUTS[7]} end={CUTS[8]} bg="#081426" trans="zoom">{(c) => <S8 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,180,120,.05)" />
    <Captions />
  </AbsoluteFill>);
};
