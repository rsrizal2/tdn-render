// TDN #149 — Bing Crosby No.1 Billboard 200 after 68y11m27d, chart dated 2 Jan 2027
// Sources Billboard + People + Stereogum, 27-28 Dec 2026.
// Generic stand-in singer only: no real face, logos, or footage.
// 720x1280 30fps native, 1965 frames, 65.5s.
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
  {[-11,-8.5,8.5,11].map((x,i)=>(<group key={i}>
    <Box p={[x,4.5,-10.5]} s={[2.2,13,1]} color={i%2?"#6e0a1e":"#8c1028"} line={2} />
    {[0,1,2,3,4,5].map((j)=>(<Box key={j} p={[x,9.5-j*2.1,-9.9]} s={[1.9,0.28,0.08]} color="#ffd36a" line={0} />))}
  </group>))}
  {[-6.8,6.8].map((x,i)=>(<group key={i} position={[x,-1.2,-7]}>
    <Cyl p={[0,0.5,0]} rt={0.28} h={1} color="#5a3a1a" line={1} />
    {[0,1,2].map((j)=>(<Cyl key={j} p={[0,1.8+j*1.5,0]} rt={0.25} rb={1.9-j*0.45} h={2.2} color={j%2?"#0f6e3a":"#128a48"} line={1} />))}
    {[0,1,2,3,4,5,6,7].map((j)=>(<Ball key={j} p={[Math.cos(j*2.4+t*0.8)*(1.3-(j%3)*0.3),1.6+(j%4)*1.1,0.9]} r={0.17} color={["#ff5a4a","#ffd36a","#8ae8ff","#ff9ad8"][j%4]} />))}
    <Ball p={[0,5.9,0]} r={0.34} color="#ffd36a" />
  </group>))}
  {Array.from({length:14},(_,i)=>(<Ball key={i} p={[-9+i*1.38,10.6-Math.sin(i/13*Math.PI)*1.1,-8.5]} r={0.2} color={["#ffd36a","#ff5a4a","#8ae8ff","#38d97a"][i%4]} />))}
  {[-5.8,5.8].map((x,i)=>(<group key={i}>
    <Glow p={[x,6.8,-6]} r={1.9} color="#ffe9c4" o={0.45} />
    <Ball p={[x,6.8,-6.2]} r={0.36} color="#fff3d8" />
  </group>))}
</>);
/* Giant vinyl hero: grooved disc, red label, tonearm, highlights */
const Vinyl: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s=1, t }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.5)*0.09,p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.5)*0.18,0]}>
    <Cyl p={[0,0,0]} rt={3.4} h={0.32} color="#14141c" line={2} rot={[Math.PI/2,0,0]} />
    {[3.05,2.7,2.35,2.0].map((r,i)=>(<Cyl key={i} p={[0,0,0.18]} rt={r} h={0.05} color={i%2?"#24242e":"#1a1a24"} line={0} rot={[Math.PI/2,0,0]} />))}
    <Cyl p={[0,0,0.24]} rt={1.25} h={0.1} color="#c8102e" line={1} rot={[Math.PI/2,0,0]} />
    <Cyl p={[0,0,0.32]} rt={0.24} h={0.12} color="#ffd36a" line={1} rot={[Math.PI/2,0,0]} />
    {[0,1,2,3,4,5].map((j)=>(<Ball key={j} p={[Math.cos(j*1.047+t*2.2)*2.55,Math.sin(j*1.047+t*2.2)*2.55,0.32]} r={0.16} color="#f5f7fa" />))}
    <Box p={[3.9,2.7,0.5]} s={[0.28,3.6,0.24]} color="#c9d4e2" line={1} rot={[0,0,0.75]} />
    <Ball p={[4.9,3.9,0.5]} r={0.5} color="#ffd36a" />
    <Glow p={[0,0.4,1.4]} r={2.8} color="#ffb0a0" o={0.38} />
  </group>
);
/* Album sleeve hero */
const Sleeve: React.FC<{ p: V3; s?: number; t: number; color?: string }> = ({ p, s=1, t, color="#0f6e3a" }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.4)*0.1,p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.55)*0.24,Math.sin(t*0.5)*0.03]}>
    <Box p={[0,0,0]} s={[4.6,4.6,0.32]} color={color} line={2} />
    <Box p={[0,1.55,0.2]} s={[4.6,1.25,0.08]} color="#f5f0d8" line={0} />
    <Cyl p={[0,-0.7,0.22]} rt={1.25} h={0.1} color="#14141c" line={1} rot={[Math.PI/2,0,0]} />
    <Cyl p={[0,-0.7,0.3]} rt={0.5} h={0.1} color="#c8102e" line={0} rot={[Math.PI/2,0,0]} />
    {[-1.6,0,1.6].map((x,i)=>(<Ball key={i} p={[x,1.55,0.32]} r={0.24} color={["#ff5a4a","#ffd36a","#8ae8ff"][i]} />))}
    <Glow p={[0,0.3,1.1]} r={2.2} color="#8affc0" o={0.35} />
  </group>
);
/* Chart bars hero with rising gold bar */
const Chart: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s=1, t }) => (
  <group position={[p[0],p[1],p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.45)*0.14,0]}>
    <Box p={[0,-2.4,0]} s={[7.6,0.35,1.4]} color="#f5f0d8" line={1} />
    {[-2.7,-0.9,0.9,2.7].map((x,i)=>{ const h=[1.8,2.8,3.9,5.4][i]*(0.92+0.08*Math.sin(t*2+i)); return (<group key={i}>
      <Box p={[x,-2.2+h/2,0]} s={[1.35,h,1.1]} color={i===3?"#ffd36a":["#2a7ab8","#38d97a","#ff7a2a"][i]} line={2} />
      <Ball p={[x,-2+h+0.55,0.4]} r={0.3} color="#f5f7fa" />
    </group>);})}
    <Glow p={[2.7,1.5,1.2]} r={2.2} color="#ffd36a" o={0.45} />
  </group>
);
/* Trophy hero */
const Trophy: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s=1, t }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.6)*0.1,p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.6)*0.3,0]}>
    <Cyl p={[0,1.2,0]} rt={1.7} rb={0.85} h={2.4} color="#ffd36a" line={2} />
    <Box p={[-1.95,1.55,0]} s={[0.85,1.15,0.3]} color="#c9a227" line={1} />
    <Box p={[1.95,1.55,0]} s={[0.85,1.15,0.3]} color="#c9a227" line={1} />
    <Cyl p={[0,-0.45,0]} rt={0.42} h={1.1} color="#c9a227" line={1} />
    <Box p={[0,-1.25,0]} s={[2.6,0.55,1.5]} color="#3a1a12" line={1} />
    <Ball p={[0,2.75,0.5]} r={0.42} color="#fff3b0" />
    <Glow p={[0,1.2,1.4]} r={2.5} color="#ffd36a" o={0.5} />
  </group>
);
/* Vintage mic stand for generic singer */
const Mic: React.FC<{ p: V3; t: number }> = ({ p, t }) => (
  <group position={[p[0],p[1],p[2]]} rotation={[0,0,Math.sin(t*1.2)*0.04]}>
    <Box p={[0,2.2,0]} s={[0.16,4.4,0.16]} color="#2a2a34" line={1} />
    <Cyl p={[0,4.85,0.25]} rt={0.52} h={1.05} color="#c9d4e2" line={2} rot={[0.5,0,0]} />
    {[0,1,2].map((j)=>(<Box key={j} p={[0,4.6+j*0.3,0.72]} s={[0.9,0.13,0.06]} color="#5a6a7a" line={0} />))}
    <Box p={[0,0.12,0]} s={[1.5,0.22,1.1]} color="#14141c" line={1} />
  </group>
);
const mk = (a:number,b:number,x0:number,x1:number):Key[] => [{t:a,pos:[x0,4.8,17.2],look:[0,4.9,-6],fov:60},{t:b,pos:[x1,4.3,13.9],look:[0,4.9,-6],fov:55}];
/* S1 0-7.94 HOOK */
const S1 = ({ t, f }: Ctx) => { const bK=seg(t,3.4,3.9,Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(0,7.94,0,0)} impacts={[[0.08,0.12],[3.45,0.12]]} /><Lights warm="#ffe9c4" /><Stage t={t} />
  <Vinyl p={[-1.6,3.9,-6.2]} s={1.05} t={t} />
  <Person p={[4.6,-1.15,-4.2]} h={4.6} look={opC} f={f} shadow pose={{mood:"happy",arms:"up",lookX:-0.4}} />
  <Mic p={[3.5,-1.15,-3.6]} t={t} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#160608" frame="#ffd36a" lines={[{t:"69 YEARS",s:150,c:"#ffd36a"},{t:"BING CROSBY",s:128,c:"#ff9a8a"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="DEAD SINCE 1977 — BACK AT No. 1" bg="#2a0e14" fg="#ffd36a" frame="#ff5a4a" /></group>:null}
</>);};
/* S2 climb */
const S2 = ({ t, f }: Ctx) => { const bK=seg(t,11.5,12.0,Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(7.94,14.85,-1.4,0.8)} impacts={[[8.1,0.09],[11.6,0.12]]} /><Lights warm="#cfe8ff" /><Stage t={t} />
  <Chart p={[0,3.6,-6.2]} s={1.05} t={t} />
  <Person p={[-5.2,-1.15,-3.8]} h={4.0} look={opA} f={f} shadow pose={{mood:"shock",arms:"point",armK:0.9,armR:[1,0.4],lookX:0.5}} />
  <Person p={[5.2,-1.15,-3.6]} h={3.9} look={opB} f={f} shadow pose={{mood:"happy",arms:"up",lookX:-0.5}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#081426" frame="#ffd36a" lines={[{t:"No. 2 TO No. 1",s:124,c:"#f5f7fa"},{t:"ULTIMATE CHRISTMAS",s:96,c:"#ffd36a"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="CHART DATED JAN 2, 2027" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group>:null}
</>);};
/* S3 units */
const S3 = ({ t, f }: Ctx) => { const bK=seg(t,20.5,21.0,Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(14.85,24.18,1.2,-0.4)} impacts={[[15.0,0.1],[20.6,0.12]]} /><Lights warm="#ffe9c4" /><Stage t={t} />
  <Sleeve p={[0,3.9,-6.2]} s={1.25} t={t} />
  <Person p={[5.2,-1.15,-3.6]} h={4.0} look={opB} f={f} shadow pose={{mood:"shock",arms:"head",lookX:-0.5}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#0a1a10" frame="#38d97a" lines={[{t:"113,000 UNITS",s:126,c:"#8affc0"},{t:"UP 45%",s:132,c:"#ffd36a"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="DEC 18-24 TRACKING WEEK" bg="#0a2018" fg="#8affc0" frame="#38d97a" /></group>:null}
</>);};
/* S4 streams */
const S4 = ({ t, f }: Ctx) => { const bK=seg(t,29.5,30.0,Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(24.18,33.02,-1.2,0.6)} impacts={[[24.35,0.1],[29.6,0.12]]} /><Lights warm="#ffd9c4" /><Stage t={t} />
  <Vinyl p={[-2.4,4.2,-6.4]} s={0.9} t={t} />
  <Sleeve p={[3.2,3.4,-6.2]} s={0.85} t={t+2} color="#8c1028" />
  <Person p={[0,-1.15,-3.4]} h={3.8} look={opA} f={f} shadow pose={{mood:"shock",arms:"up",nerv:0.25}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#160608" frame="#ff5a4a" lines={[{t:"114.23 MILLION",s:118,c:"#ffd36a"},{t:"STREAMS",s:140,c:"#ff9a8a"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="ALBUM SALES: ONLY ~4,000" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group>:null}
</>);};
/* S5 1958 */
const S5 = ({ t, f }: Ctx) => { const bK=seg(t,36.8,37.3,Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(33.02,39.6,1.0,-0.6)} impacts={[[33.2,0.1],[36.9,0.1]]} /><Lights warm="#cfe8ff" /><Stage t={t} />
  <Sleeve p={[0,3.9,-6.2]} s={1.2} t={t} color="#2a4a8c" />
  <Person p={[-5.2,-1.15,-3.8]} h={4.0} look={opC} f={f} shadow pose={{mood:"happy",arms:"point",armK:0.9,armR:[1,0.4],lookX:0.5}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#081426" frame="#8ae8ff" lines={[{t:"MERRY CHRISTMAS",s:108,c:"#f5f7fa"},{t:"JAN 6, 1958",s:132,c:"#8ae8ff"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="HIS LAST No. 1 ALBUM" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group>:null}
</>);};
/* S6 gap record */
const S6 = ({ t, f }: Ctx) => { const bK=seg(t,44.5,45.0,Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(39.6,48.3,-1.2,0.6)} impacts={[[39.8,0.1],[43.9,0.12],[44.6,0.1]]} /><Lights warm="#ffe9c4" /><Stage t={t} />
  <Trophy p={[0,3.8,-6.2]} s={1.25} t={t} />
  <Person p={[-5.2,-1.15,-3.8]} h={4.0} look={opA} f={f} shadow pose={{mood:"shock",arms:"up"}} />
  <Person p={[5.2,-1.15,-3.6]} h={3.9} look={opB} f={f} shadow pose={{mood:"shock",arms:"head",lookX:-0.5}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#160608" frame="#ffd36a" lines={[{t:"68Y 11M 27D",s:140,c:"#ffd36a"},{t:"LONGEST GAP EVER",s:102,c:"#ff9a8a"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="BILLBOARD 200 HISTORY" bg="#2a1a08" fg="#ffd36a" frame="#ffd36a" /></group>:null}
</>);};
/* S7 Ray + 11th */
const S7 = ({ t, f }: Ctx) => { const bK=seg(t,54.5,55.0,Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={mk(48.3,57.78,1.2,-0.4)} impacts={[[48.5,0.1],[52.1,0.12],[54.6,0.1]]} /><Lights warm="#cfe8ff" /><Stage t={t} />
  <Chart p={[-2.2,3.4,-6.4]} s={0.9} t={t} />
  <Trophy p={[3.4,3.6,-6.2]} s={0.95} t={t+1} />
  <Person p={[0,-1.15,-3.4]} h={3.8} look={opC} f={f} shadow pose={{mood:"shock",arms:"up"}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#081426" frame="#ffd36a" lines={[{t:"RAY CHARLES: 42Y",s:112,c:"#f5f7fa"},{t:"RECORD BROKEN",s:116,c:"#ffd36a"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="11TH HOLIDAY No. 1 · FIRST IN A DECADE" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group>:null}
</>);};
/* S8 payoff */
const S8 = ({ t, f }: Ctx) => { const qK=seg(t,61.8,62.3,Easing.out(Easing.back(1.8))); const brandK=seg(t,64.6,65.0,Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={mk(57.78,65.5,0,0)} impacts={[[58.0,0.1],[61.9,0.12]]} /><Lights warm="#ffe9c4" /><Stage t={t} />
  <Vinyl p={[-1.6,3.9,-6.2]} s={1.05} t={t} />
  <Person p={[4.6,-1.15,-4.2]} h={4.6} look={opC} f={f} shadow pose={{mood:"happy",arms:"up",lookX:-0.4}} />
  <Mic p={[3.5,-1.15,-3.6]} t={t} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#160608" frame="#ffd36a" lines={[{t:"ANOTHER CENTURY",s:112,c:"#f5f7fa"},{t:"BEAT EVERY STAR",s:116,c:"#ffd36a"}]} />
  {qK>0.02&&t<64.6?<group position={[0,8.5,-3.2]} scale={[qK,qK,1]}><Strip text="TIMELESS CLASSIC, OR ALGORITHM MAGIC?" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group>:null}
  {brandK>0.02?<group position={[0,8.5,-3.2]} scale={[brandK,brandK,1]}><Strip text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" frame="#7a4a8c" /></group>:null}
</>);};
const CUTS = [0, 7.94, 14.85, 24.18, 33.02, 39.6, 48.3, 57.78, 65.5];
export const TdnV149: React.FC = () => {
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
    <Grade t={t} shaft={false} tint="rgba(255,180,120,.05)" />
    <Captions />
  </AbsoluteFill>);
};
