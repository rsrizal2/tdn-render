// TDN #151 — Google Gemini 4 Hydrogen + Carbon code copied 24-25 Dec 2026, disclosed 29 Dec.
// Sources: Reuters via Hindu BusinessLine + The Register + MacRumors/Reuters experts.
// Weights NOT confirmed taken; attacker unnamed. Generic stand-ins, no logos/faces.
// 720x1280 30fps native, 2140 frames, 71.33s.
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

/* Data-center depth: server rows, floor grid, hanging light bars, blinking dots */
const Vault: React.FC<{ t: number }> = ({ t }) => (<>
  <Stars p={[0, 11, -12]} s={[30, 12]} t={t} />
  <Box p={[0, -1.55, -4]} s={[36, 0.5, 17]} color="#0a1420" line={0} />
  {[-9,-4.5,0,4.5,9].map((x,i)=>(<Box key={i} p={[x,-1.28,-4]} s={[0.22,0.06,14]} color="#1d6ea8" line={0} />))}
  {[-11,-8.5,8.5,11].map((x,i)=>(<group key={i}>
    <Box p={[x,4.5,-10.5]} s={[2.1,13,1.2]} color={i%2?"#12283e":"#0e2034"} line={2} />
    {[0,1,2,3,4,5].map((j)=>(<group key={j}>
      <Box p={[x,9.5-j*2.1,-9.85]} s={[1.8,0.3,0.08]} color="#1d4a6e" line={0} />
      <Ball p={[x-0.6,9.5-j*2.1,-9.75]} r={0.13} color={Math.sin(t*3+i+j)>0?"#38d97a":"#ff5a4a"} />
      <Ball p={[x+0.1,9.5-j*2.1,-9.75]} r={0.13} color="#8ae8ff" />
      <Ball p={[x+0.7,9.5-j*2.1,-9.75]} r={0.13} color="#ffd36a" />
    </group>))}
  </group>))}
  {[-6,0,6].map((x,i)=>(<group key={i}>
    <Box p={[x,11.2,-7]} s={[3.4,0.22,0.5]} color="#dff4ff" line={1} />
    <Glow p={[x,10.8,-6.4]} r={1.7} color="#bfe8ff" o={0.4} />
  </group>))}
  {Array.from({length:12},(_,i)=>(<Ball key={i} p={[-8.5+i*1.55,7.6+Math.sin(i*1.7+t*1.3)*0.5,-8.8]} r={0.14} color={["#8ae8ff","#ffd36a","#ff9ad8","#38d97a"][i%4]} />))}
</>);
/* AI core hero: glowing sphere, orbit rings, code panels */
const Core: React.FC<{ p: V3; s?: number; t: number; color: string; ring: string }> = ({ p, s=1, t, color, ring }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.6)*0.1,p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.5)*0.2,0]}>
    <Ball p={[0,0,0]} r={2.1} color={color} />
    {[0,1,2].map((j)=>(<Cyl key={j} p={[0,0,0]} rt={2.85} h={0.14} color={ring} line={1} rot={[Math.PI/2+j*0.55,t*0.7+j,j*0.4]} />))}
    {[0,1,2,3,4,5,6,7].map((j)=>(<Ball key={j} p={[Math.cos(j*0.785+t*1.8)*2.85,Math.sin(j*0.785+t*1.8)*1.15,0.9]} r={0.2} color="#f5f7fa" />))}
    <Ball p={[-0.7,0.75,1.75]} r={0.5} color="#ffffff" />
    <Box p={[0,-2.75,0]} s={[3.4,0.5,1.6]} color="#12283e" line={2} />
    <Glow p={[0,0.3,1.5]} r={2.9} color={color} o={0.45} />
  </group>
);
/* Giant keycard hero */
const Keycard: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s=1, t }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.4)*0.1,p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.55)*0.3,Math.sin(t*0.6)*0.05]}>
    <Box p={[0,0,0]} s={[5.2,3.3,0.3]} color="#f5f0d8" line={2} />
    <Box p={[0,1.15,0.2]} s={[5.2,0.85,0.08]} color="#c8102e" line={0} />
    <Box p={[-1.55,-0.45,0.2]} s={[1.5,1.15,0.08]} color="#ffd36a" line={1} />
    {[0,1,2].map((j)=>(<Box key={j} p={[1.15,0.05-j*0.55,0.2]} s={[2.5-j*0.5,0.3,0.08]} color="#5a6a7a" line={0} />))}
    <Ball p={[2.05,-1.15,0.3]} r={0.34} color="#38d97a" />
    <Glow p={[0,0.2,1.1]} r={2.4} color="#ffe9c4" o={0.4} />
  </group>
);
/* Shield hero */
const Shield: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s=1, t }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.5)*0.1,p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.5)*0.22,0]}>
    <Box p={[0,0.9,0]} s={[4.4,3.4,0.45]} color="#1d6ea8" line={2} />
    <Cyl p={[0,-1.35,0]} rt={0.35} rb={2.2} h={2.2} color="#1d6ea8" line={2} />
    <Box p={[0,0.9,0.3]} s={[3.5,2.6,0.1]} color="#8ae8ff" line={0} />
    <Box p={[-0.75,0.75,0.42]} s={[0.55,1.7,0.1]} color="#0a3a1e" line={0} rot={[0,0,0.7]} />
    <Box p={[0.65,1.0,0.42]} s={[0.55,2.6,0.1]} color="#0a3a1e" line={0} rot={[0,0,-0.55]} />
    <Glow p={[0,0.6,1.3]} r={2.6} color="#8ae8ff" o={0.45} />
  </group>
);
/* Regulator filing tower hero */
const Tower: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s=1, t }) => (
  <group position={[p[0],p[1],p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.45)*0.16,0]}>
    <Box p={[0,0.6,0]} s={[5.6,6.4,1.6]} color="#2a3a4e" line={2} />
    {[-1.8,-0.6,0.6,1.8].map((x,i)=>([0,1,2,3].map((j)=>(<Box key={`${i}-${j}`} p={[x,2.9-j*1.45,0.85]} s={[0.85,0.95,0.08]} color={Math.sin(t*2+i*3+j)>0.2?"#ffd36a":"#5a7a9a"} line={0} />))))}
    <Box p={[0,4.15,0]} s={[6.4,0.6,2.0]} color="#c9a227" line={2} />
    <Box p={[0,-2.85,0.4]} s={[2.0,1.3,0.5]} color="#101828" line={1} />
    <Glow p={[0,2.4,1.6]} r={2.4} color="#ffd36a" o={0.4} />
  </group>
);
/* Crown jewel hero */
const Jewel: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s=1, t }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.7)*0.12,p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.65)*0.35,0]}>
    <Cyl p={[0,1.15,0]} rt={0.4} rb={2.3} h={2.1} color="#ff2a6e" line={2} />
    <Cyl p={[0,-0.75,0]} rt={2.3} rb={0.3} h={1.9} color="#c8104e" line={2} />
    <Box p={[0,0.28,0]} s={[4.7,0.35,0.5]} color="#ffd9e8" line={0} />
    {[-1.7,0,1.7].map((x,i)=>(<Ball key={i} p={[x,2.45,0.3]} r={0.36} color="#ffd36a" />))}
    <Ball p={[-0.8,0.9,1.35]} r={0.45} color="#ffffff" />
    <Glow p={[0,0.5,1.6]} r={2.8} color="#ff7ab0" o={0.5} />
  </group>
);
/* Code-file stack hero */
const Files: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s=1, t }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.4)*0.08,p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.5)*0.25,0]}>
    {[0,1,2].map((j)=>(<group key={j} position={[j*0.55-0.55,j*0.42,0]}>
      <Box p={[0,0,0]} s={[3.9,5.0,0.28]} color={["#f5f7fa","#dff4ff","#fff3d8"][j]} line={2} />
      {[0,1,2,3,4,5].map((r)=>(<Box key={r} p={[-0.25,1.75-r*0.68,0.2]} s={[2.9-(r%3)*0.7,0.34,0.06]} color={r%2?"#1d6ea8":"#c8102e"} line={0} />))}
    </group>))}
    <Glow p={[0,0.4,1.2]} r={2.4} color="#bfe8ff" o={0.4} />
  </group>
);
const mk = (a:number,b:number,x0:number,x1:number):Key[] => [{t:a,pos:[x0,4.8,17.2],look:[0,4.9,-6],fov:60},{t:b,pos:[x1,4.3,13.9],look:[0,4.9,-6],fov:55}];
/* S1 0-5.71 HOOK */
const S1 = ({ t, f }: Ctx) => { const bK=seg(t,2.6,3.1,Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(0,5.71,0,0)} impacts={[[0.08,0.12],[2.65,0.12]]} /><Lights warm="#ffe9c4" /><Vault t={t} />
  <Core p={[-2.5,3.9,-6.2]} s={0.95} t={t} color="#18b8e8" ring="#ffd36a" />
  <Core p={[2.7,3.6,-6.4]} s={0.85} t={t+2} color="#2a2a34" ring="#ff5a4a" />
  <Person p={[0,-1.15,-3.4]} h={3.8} look={opB} f={f} shadow pose={{mood:"shock",arms:"head",nerv:0.3}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#160608" frame="#ff5a4a" lines={[{t:"2 GEMINI MODELS",s:124,c:"#ffd36a"},{t:"COPIED — GOOGLE",s:124,c:"#ff9a8a"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="OVER CHRISTMAS · ADMITTED DEC 29" bg="#2a0e14" fg="#ffd36a" frame="#ff5a4a" /></group>:null}
</>);};
/* S2 break-in credential */
const S2 = ({ t, f }: Ctx) => { const bK=seg(t,11.3,11.8,Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(5.71,14.81,-1.4,0.8)} impacts={[[5.9,0.09],[11.4,0.12]]} /><Lights warm="#cfe8ff" /><Vault t={t} />
  <Keycard p={[0,3.9,-6.2]} s={1.15} t={t} />
  <Person p={[-5.2,-1.15,-3.8]} h={4.0} look={opA} f={f} shadow pose={{mood:"shock",arms:"point",armK:0.9,armR:[1,0.4],lookX:0.5}} />
  <Person p={[5.2,-1.15,-3.6]} h={3.9} look={opC} f={f} shadow pose={{mood:"shock",arms:"up",lookX:-0.5}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#081426" frame="#8ae8ff" lines={[{t:"DEC 24 + 25",s:140,c:"#f5f7fa"},{t:"CLOUD TEST VAULT",s:104,c:"#8ae8ff"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="ONE EMPLOYEE CREDENTIAL FLAW" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group>:null}
</>);};
/* S3 Hydrogen + Carbon */
const S3 = ({ t, f }: Ctx) => { const bK=seg(t,22.9,23.4,Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(14.81,26.54,1.2,-0.4)} impacts={[[15.0,0.1],[19.0,0.1],[23.0,0.12]]} /><Lights warm="#ffe9c4" /><Vault t={t} />
  <Core p={[-2.6,4.0,-6.2]} s={1.0} t={t} color="#18b8e8" ring="#ffd36a" />
  <Core p={[2.8,3.7,-6.4]} s={0.92} t={t+2} color="#2a2a34" ring="#ff5a4a" />
  <Files p={[0,0.4,-4.6]} s={0.62} t={t} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#0a1a10" frame="#38d97a" lines={[{t:"GEMINI 4 HYDROGEN",s:104,c:"#8ae8ff"},{t:"+ CARBON CODE",s:124,c:"#ffd36a"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="CARBON: CYBER DEFENDERS, LATE OCT" bg="#0a2018" fg="#8affc0" frame="#38d97a" /></group>:null}
</>);};
/* S4 blocked, no data */
const S4 = ({ t, f }: Ctx) => { const bK=seg(t,32.0,32.5,Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(26.54,36.93,-1.2,0.6)} impacts={[[26.7,0.1],[29.5,0.12],[32.1,0.1]]} /><Lights warm="#ffd9c4" /><Vault t={t} />
  <Shield p={[0,3.9,-6.2]} s={1.15} t={t} />
  <Person p={[-5.2,-1.15,-3.8]} h={4.0} look={opA} f={f} shadow pose={{mood:"happy",arms:"up"}} />
  <Person p={[5.2,-1.15,-3.6]} h={3.9} look={opB} f={f} shadow pose={{mood:"shock",arms:"head",lookX:-0.5}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#160608" frame="#38d97a" lines={[{t:"ACCESS BLOCKED",s:118,c:"#8affc0"},{t:"NO USER DATA HIT",s:110,c:"#f5f7fa"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="GOOGLE: NO TAMPERING, NO INSIDER" bg="#0a2018" fg="#8affc0" frame="#38d97a" /></group>:null}
</>);};
/* S5 normal ops */
const S5 = ({ t, f }: Ctx) => { const bK=seg(t,40.0,40.5,Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(36.93,42.51,1.0,-0.6)} impacts={[[37.1,0.1],[40.1,0.1]]} /><Lights warm="#cfe8ff" /><Vault t={t} />
  <Core p={[0,3.9,-6.2]} s={1.1} t={t} color="#18b8e8" ring="#38d97a" />
  <Person p={[5.2,-1.15,-3.6]} h={4.0} look={opC} f={f} shadow pose={{mood:"happy",arms:"point",armK:0.9,armR:[-1,0.4],lookX:-0.5}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#081426" frame="#8ae8ff" lines={[{t:"UNRELEASED MODELS",s:104,c:"#f5f7fa"},{t:"NOT REACHED",s:132,c:"#8ae8ff"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="PRODUCTS RUNNING NORMALLY" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group>:null}
</>);};
/* S6 regulators + law enforcement */
const S6 = ({ t, f }: Ctx) => { const bK=seg(t,47.5,48.0,Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(42.51,51.72,-1.2,0.6)} impacts={[[42.7,0.1],[47.6,0.12]]} /><Lights warm="#ffe9c4" /><Vault t={t} />
  <Tower p={[0,3.6,-6.4]} s={1.05} t={t} />
  <Person p={[-5.2,-1.15,-3.8]} h={4.0} look={opA} f={f} shadow pose={{mood:"shock",arms:"point",armK:0.9,armR:[1,0.4],lookX:0.5}} />
  <Person p={[5.2,-1.15,-3.6]} h={3.9} look={opB} f={f} shadow pose={{mood:"shock",arms:"up",lookX:-0.5}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#160608" frame="#ffd36a" lines={[{t:"MATERIAL CYBER",s:116,c:"#ffd36a"},{t:"INCIDENT FILED",s:118,c:"#ff9a8a"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="LAW ENFORCEMENT HUNTING ATTACKER" bg="#2a1a08" fg="#ffd36a" frame="#ffd36a" /></group>:null}
</>);};
/* S7 first disclosed */
const S7 = ({ t, f }: Ctx) => { const bK=seg(t,55.5,56.0,Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(51.72,58.27,1.2,-0.4)} impacts={[[51.9,0.1],[55.6,0.12]]} /><Lights warm="#cfe8ff" /><Vault t={t} />
  <Files p={[-2.4,3.8,-6.2]} s={0.95} t={t} />
  <Shield p={[3.2,3.6,-6.4]} s={0.85} t={t+1} />
  <Person p={[0,-1.15,-3.4]} h={3.8} look={opC} f={f} shadow pose={{mood:"shock",arms:"up"}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#081426" frame="#ffd36a" lines={[{t:"FIRST DISCLOSED",s:118,c:"#f5f7fa"},{t:"AI CODE THEFT",s:128,c:"#ffd36a"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="EXPERTS TO REUTERS: SILICON VALLEY FIRST" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group>:null}
</>);};
/* S8 weights payoff */
const S8 = ({ t, f }: Ctx) => { const qK=seg(t,65.0,65.5,Easing.out(Easing.back(1.8))); const brandK=seg(t,69.9,70.3,Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={mk(58.27,71.33,0,0)} impacts={[[58.5,0.1],[62.0,0.1],[65.1,0.12],[68.4,0.12]]} /><Lights warm="#ffe9c4" /><Vault t={t} />
  <Jewel p={[0,3.9,-6.2]} s={1.15} t={t} />
  <Person p={[-5.2,-1.15,-3.8]} h={4.0} look={opA} f={f} shadow pose={{mood:"shock",arms:"head"}} />
  <Person p={[5.2,-1.15,-3.6]} h={3.9} look={opB} f={f} shadow pose={{mood:"shock",arms:"up",lookX:-0.5}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#160608" frame="#ff5a4a" lines={[{t:"WEIGHTS TAKEN?",s:126,c:"#f5f7fa"},{t:"GOOGLE WON'T SAY",s:110,c:"#ffd36a"}]} />
  {qK>0.02&&t<69.9?<group position={[0,8.5,-3.2]} scale={[qK,qK,1]}><Strip text="CODE ONLY, OR THE CROWN JEWELS TOO?" bg="#2a0e14" fg="#ffd36a" frame="#ff5a4a" /></group>:null}
  {brandK>0.02?<group position={[0,8.5,-3.2]} scale={[brandK,brandK,1]}><Strip text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" frame="#7a4a8c" /></group>:null}
</>);};
const CUTS = [0, 5.71, 14.81, 26.54, 36.93, 42.51, 51.72, 58.27, 71.33];
export const TdnV151: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#160608">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#081426" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#0a1a10" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#160608" trans="zoom">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#081426" trans="whip">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#160608" trans="flash">{(c) => <S6 {...c} />}</Scene>
    <Scene start={CUTS[6]} end={CUTS[7]} bg="#081426" trans="zoom">{(c) => <S7 {...c} />}</Scene>
    <Scene start={CUTS[7]} end={CUTS[8]} bg="#160608" trans="zoom">{(c) => <S8 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(140,200,255,.05)" />
    <Captions />
  </AbsoluteFill>);
};
