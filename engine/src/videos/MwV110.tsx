// Market Wire #110 - CoreWeave +36% in five sessions to $55.51 Fri (+7.56%), leaves Nasdaq-100 before Mon 21 Dec open after 182 days, $4.3B loan, $66.22B debt at Sep 30 (MarketCatalystUS/ChipDispatch/Barchart/DieSignal). No claim forced selling Monday still to come. Bull host, NFA uncovered. 800 frames 26.66s.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

/* ---------- scene wrapper (same pattern as MarketWireV16) ---------- */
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

/* ---------- shared boards (same pattern as MarketWireV16) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
/* a scoreboard tile: label, big value, coloured % pill */
const Tile: React.FC<{ p: V3; w?: number; label: string; value: string; pct: string; up: boolean; dim?: boolean }> = ({ p, w = 4.35, label, value, pct, up, dim }) => (
  <CanvasPlane p={p} s={[w, w * 0.78]} px={[560, 437]} frame={up ? "#2fd46a" : "#e5233a"} draw={(c, W, H) => {
    c.fillStyle = dim ? "#0b1220" : "#101828"; c.fillRect(0, 0, W, H);
    c.textAlign = "center"; c.textBaseline = "middle";
    c.fillStyle = dim ? "#5a7292" : "#8ae8ff"; c.font = "900 54px Inter, Arial"; c.fillText(label, W / 2, 58);
    c.fillStyle = dim ? "#7d8ea8" : "#f5f7fa"; let fs = 96; c.font = `900 ${fs}px Inter, Arial`;
    while (c.measureText(value).width > W - 40 && fs > 30) { fs -= 6; c.font = `900 ${fs}px Inter, Arial`; }
    c.fillText(value, W / 2, 168);
    const col = up ? "#2fd46a" : "#ff5a4c";
    c.fillStyle = col; const pw = 300, ph = 92, px = (W - pw) / 2, py = 268;
    c.beginPath(); c.roundRect(px, py, pw, ph, 40); c.fill();
    c.fillStyle = "#0b0d1a"; let pfs = 62; c.font = `900 ${pfs}px Inter, Arial`;
    while (c.measureText((up ? "▲ " : "▼ ") + pct).width > pw - 24 && pfs > 26) { pfs -= 4; c.font = `900 ${pfs}px Inter, Arial`; }
    c.fillText((up ? "▲ " : "▼ ") + pct, W / 2, py + ph / 2 + 4);
    c.fillStyle = dim ? "#5a7292" : col; c.font = "900 44px Inter, Arial"; c.fillText(up ? "▲" : "▼", W / 2, H - 34);
  }} />
);

/* ---------- the host: cartoon bull in a suit, from the channel avatar ---------- */
type BullPose = "point" | "down" | "shrug" | "thumb";
const Bull: React.FC<{ p: V3; t: number; pose?: BullPose; flip?: boolean; headTilt?: number; s?: number }> = ({ p, t, pose = "point", flip, headTilt = 0, s = 0.82 }) => {
  const bob = Math.sin(t * 2.1) * 0.045;
  const armRz: Record<BullPose, [number, number]> = {
    point: [-1.5, 0.14], down: [0.14, 0.14], shrug: [-2.25, 2.25], thumb: [-0.55, 0.14],
  };
  const [rzR, rzL] = armRz[pose];
  return (
    <group position={[p[0], p[1] + bob, p[2]]} scale={[s * (flip ? -1 : 1), s, s]}>
      {/* shoes + trousers */}
      <Box p={[-0.42, 0.12, 0.08]} s={[0.52, 0.24, 0.98]} color="#14141f" line={2} />
      <Box p={[0.42, 0.12, 0.08]} s={[0.52, 0.24, 0.98]} color="#14141f" line={2} />
      <Box p={[-0.42, 0.82, 0]} s={[0.54, 1.25, 0.62]} color="#23232e" line={2} />
      <Box p={[0.42, 0.82, 0]} s={[0.54, 1.25, 0.62]} color="#23232e" line={2} />
      {/* suit torso, shirt, gold tie */}
      <Box p={[0, 2.15, 0]} s={[1.95, 1.75, 1.02]} color="#1d2a44" line={3} />
      <Box p={[0, 2.18, 0.53]} s={[0.82, 1.5, 0.06]} color="#f5f7fa" line={1} />
      <Box p={[0, 2.2, 0.6]} s={[0.27, 1.15, 0.05]} color="#c9a227" line={1} />
      {/* gold SF chest emblem */}
      <CanvasPlane p={[0.63, 2.52, 0.56]} s={[0.54, 0.54]} px={[128, 128]} draw={(c, W, H) => {
        c.clearRect(0, 0, W, H); c.fillStyle = "#c9a227"; c.beginPath(); c.arc(W / 2, H / 2, 58, 0, 7); c.fill();
        c.fillStyle = "#14141f"; c.font = "900 52px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("SF", W / 2, H / 2 + 3);
      }} />
      {/* arms */}
      <group position={[1.08, 2.78, 0]} rotation={[0, 0, rzR]}>
        <Box p={[0, -0.58, 0]} s={[0.44, 1.3, 0.52]} color="#1d2a44" line={2} />
        <Ball p={[0, -1.32, 0]} r={0.22} color="#8a5a32" ink={0.03} />
        {pose === "thumb" ? <Box p={[0.05, -1.62, 0.05]} s={[0.16, 0.42, 0.16]} color="#8a5a32" line={1} /> : null}
      </group>
      <group position={[-1.08, 2.78, 0]} rotation={[0, 0, rzL]}>
        <Box p={[0, -0.58, 0]} s={[0.44, 1.3, 0.52]} color="#1d2a44" line={2} />
        <Ball p={[0, -1.32, 0]} r={0.22} color="#8a5a32" ink={0.03} />
      </group>
      {/* neck + head */}
      <Cyl p={[0, 3.12, 0]} rt={0.3} h={0.34} color="#7a4e2a" line={1} />
      <group position={[0, 3.92, 0]} rotation={[0, 0, headTilt]}>
        <Ball p={[0, 0, 0]} r={0.92} color="#8a5a32" s={[1.12, 0.98, 0.95]} ink={0.05} />
        {/* horns + ears */}
        <Cyl p={[-1.02, 0.44, -0.05]} rt={0.09} rb={0.17} h={0.95} color="#e9e4d8" line={2} rot={[0, 0, 0.85]} />
        <Cyl p={[1.02, 0.44, -0.05]} rt={0.09} rb={0.17} h={0.95} color="#e9e4d8" line={2} rot={[0, 0, -0.85]} />
        <Ball p={[-1.08, -0.02, 0]} r={0.3} color="#7a4e2a" s={[1, 0.55, 0.8]} ink={0.03} />
        <Ball p={[1.08, -0.02, 0]} r={0.3} color="#7a4e2a" s={[1, 0.55, 0.8]} ink={0.03} />
        {/* snout + nostrils */}
        <Ball p={[0, -0.34, 0.6]} r={0.5} color="#d9b98c" s={[1.25, 0.72, 0.8]} ink={0.04} />
        <Ball p={[-0.22, -0.3, 1.0]} r={0.07} color="#3a2415" ink={0.01} />
        <Ball p={[0.22, -0.3, 1.0]} r={0.07} color="#3a2415" ink={0.01} />
        {/* sunglasses */}
        <Box p={[-0.42, 0.14, 0.8]} s={[0.74, 0.42, 0.1]} color="#0b0d1a" line={2} />
        <Box p={[0.42, 0.14, 0.8]} s={[0.74, 0.42, 0.1]} color="#0b0d1a" line={2} />
        <Box p={[0, 0.14, 0.8]} s={[0.22, 0.09, 0.1]} color="#0b0d1a" line={1} />
      </group>
    </group>
  );
};










/* background circuit wall panels for depth */
const CircuitWall=({accent="#38b6d9"}:{accent?:string})=>(<>
 {[-8.6,8.6].map((x,i)=>(<CanvasPlane key={i} p={[x,6.4,-11.6]} s={[5.6,10.5]} px={[448,840]} draw={(c,W,H)=>{
   c.fillStyle="#0c1626";c.fillRect(0,0,W,H);c.strokeStyle=accent;c.globalAlpha=0.55;c.lineWidth=6;
   for(let j=0;j<14;j++){const y=50+j*58;c.beginPath();c.moveTo(20,y);c.lineTo(W*0.45,y);c.lineTo(W*0.62,y+((j%3)-1)*70);c.lineTo(W-20,y+((j%3)-1)*70);c.stroke();}
   c.globalAlpha=1;c.fillStyle="#ffd36a";for(let j=0;j<36;j++){c.beginPath();c.arc((j*173)%W,(j*257)%H,8,0,7);c.fill();}
 }}/>))}
 <Box p={[-6.1,6.4,-11.4]} s={[0.16,11.5,0.16]} color={accent} line={0}/>
 <Box p={[6.1,6.4,-11.4]} s={[0.16,11.5,0.16]} color={accent} line={0}/>
</>);


const PriceChip=({x,y,z,r,label,sub,bg,fg,t,ph}:{x:number;y:number;z:number;r:number;label:string;sub:string;bg:string;fg:string;t:number;ph:number})=>(
 <group position={[x,y+Math.sin(t*1.9+ph)*0.16,z]} rotation={[0,Math.sin(t*0.9+ph)*0.3,0]}>
   <Cyl p={[0,0,0]} rt={r} h={0.22} color={bg} line={3} rot={[Math.PI/2,0,0]}/>
   <CanvasPlane p={[0,0,0.13]} s={[r*1.9,r*1.9]} px={[384,384]} draw={(c,W,H)=>{
     c.fillStyle=bg;c.beginPath();c.arc(W/2,H/2,W/2-4,0,7);c.fill();
     c.strokeStyle=fg;c.lineWidth=10;c.beginPath();c.arc(W/2,H/2,W/2-30,0,7);c.stroke();
     c.textAlign="center";c.textBaseline="middle";c.fillStyle="#ffffff";
     c.font="900 72px Inter, Arial";c.fillText(label,W/2,H*0.42);
     c.fillStyle=fg;c.font="900 58px Inter, Arial";c.fillText(sub,W/2,H*0.64);
   }}/>
 </group>);

/* HQ hero: giant detailed GPU server rack (cabinet, server rows, vents, LEDs, fans, chip, cables, tag) */
const GpuRackHero=({x=1.6,z=-4.2,t=0,s=1,accent="#2fd46a",tag1="$55.51",tag2="+36%",chipL="182",chipS="DAYS"}:{x?:number;z?:number;t?:number;s?:number;accent?:string;tag1?:string;tag2?:string;chipL?:string;chipS?:string})=>{
 const yaw=Math.sin(t*0.5)*0.3, bob=Math.sin(t*1.5)*0.1;
 return(<group position={[x,3.05+bob,z]} rotation={[0.02,yaw,Math.sin(t*0.7)*0.02]} scale={[s,s,s]}>
 <Cyl p={[0,-2.95,0.3]} rt={2.9} h={0.06} color="#000000" line={0}/>
 <Glow p={[0,0.4,-1.1]} r={4.0} color={accent} o={0.18}/>
 {/* cabinet shell + frame rails */}
 <Box p={[0,0.55,-0.35]} s={[3.5,6.1,1.5]} color="#101828" line={4}/>
 <Box p={[-1.82,0.55,0.35]} s={[0.22,6.2,0.5]} color="#38b6d9" line={2}/>
 <Box p={[1.82,0.55,0.35]} s={[0.22,6.2,0.5]} color="#38b6d9" line={2}/>
 <Box p={[0,3.72,0.2]} s={[3.85,0.34,1.7]} color="#1d2a44" line={3}/>
 <Box p={[0,-2.62,0.2]} s={[3.85,0.34,1.7]} color="#1d2a44" line={3}/>
 {/* header plate */}
 <CanvasPlane p={[0,3.72,1.08]} s={[3.5,0.34]} px={[700,68]} draw={(c,W,H)=>{
   c.fillStyle="#0b1220";c.fillRect(0,0,W,H);c.textAlign="center";c.textBaseline="middle";
   c.fillStyle="#8ae8ff";c.font="900 44px Inter, Arial";c.fillText("COREWEAVE GPU CLOUD",W/2,H/2+2);
 }}/>
 {/* server rows as one detailed canvas front panel (light: vents, spinning fans, blinking LEDs) */}
 <CanvasPlane p={[0,0.55,0.62]} s={[3.3,5.6]} px={[660,1120]} draw={(c,W,H)=>{
   c.fillStyle="#16233a";c.fillRect(0,0,W,H);
   const rh=H/6;
   for(let i=0;i<6;i++){const y=i*rh;
     c.fillStyle=i%2?"#24365c":"#2c4470";c.fillRect(10,y+10,W-20,rh-20);
     c.strokeStyle="#0b0d1a";c.lineWidth=6;c.strokeRect(10,y+10,W-20,rh-20);
     c.fillStyle="#0b1220";
     for(let j=0;j<4;j++)c.fillRect(40+j*52,y+rh*0.28,30,rh*0.44);
     const fx=W*0.52,fy=y+rh/2;
     c.beginPath();c.arc(fx,fy,rh*0.34,0,7);c.fill();
     c.strokeStyle="#8ae8ff";c.lineWidth=9;
     for(let b=0;b<3;b++){const a=t*7+i+b*2.09;c.beginPath();c.moveTo(fx,fy);c.lineTo(fx+Math.cos(a)*rh*0.3,fy+Math.sin(a)*rh*0.3);c.stroke();}
     for(let j=0;j<3;j++){const on=Math.sin(t*6+i*1.7+j*2.3)>-0.2;c.fillStyle=on?(j===2?accent:"#ffd36a"):"#3a4a63";c.beginPath();c.arc(W*0.72+j*56,y+rh*0.36,13,0,7);c.fill();}
     c.fillStyle=accent;c.fillRect(W*0.7,y+rh*0.62,150,14);
   }
 }}/>
 {/* giant GPU chip on the front */}
 <group position={[0,-2.0,0.85]} rotation={[0,0,Math.sin(t*1.1)*0.05]}>
   <Box p={[0,0,0]} s={[1.7,1.15,0.16]} color="#0f5132" line={3}/>
   <Box p={[0,0,0.1]} s={[0.95,0.68,0.08]} color="#14141f" line={2}/>
   {[-0.65,-0.4,-0.15,0.1,0.35,0.6].map((px,i)=>(<Box key={i} p={[px,0.68,0]} s={[0.1,0.24,0.06]} color="#ffd36a" line={1}/>))}
   {[-0.65,-0.4,-0.15,0.1,0.35,0.6].map((px,i)=>(<Box key={i} p={[px,-0.68,0]} s={[0.1,0.24,0.06]} color="#ffd36a" line={1}/>))}
   <CanvasPlane p={[0,0,0.16]} s={[0.9,0.6]} px={[270,180]} draw={(c,W,H)=>{
     c.clearRect(0,0,W,H);c.textAlign="center";c.textBaseline="middle";
     c.fillStyle="#2fd46a";c.font="900 74px Inter, Arial";c.fillText("GPU",W/2,H/2);
   }}/>
 </group>
 {/* side cables */}
 {[-2.15,2.15].map((cx,i)=>(<group key={i}>
   <Cyl p={[cx,1.4,-0.2]} rt={0.09} h={4.4} color={i?"#ffd36a":"#e5233a"} line={1} rot={[0,0,i?-0.08:0.08]}/>
   <Ball p={[cx+(i?0.18:-0.18),-0.85,-0.2]} r={0.16} color="#f5f7fa" ink={0.02}/>
 </group>))}
 {/* hanging price tag */}
 <group position={[2.3,2.9,0.8]} rotation={[0,0,Math.sin(t*2.2)*0.13-0.16]}>
   <Box p={[0,0,0]} s={[1.95,1.1,0.1]} color="#ffd36a" line={3}/>
   <CanvasPlane p={[0,0,0.07]} s={[1.85,1.0]} px={[370,200]} draw={(c,W,H)=>{
     c.clearRect(0,0,W,H);c.textAlign="center";c.textBaseline="middle";
     c.fillStyle="#14141f";c.font="900 76px Inter, Arial";c.fillText(tag1,W/2,H*0.36);
     c.fillStyle="#0f5132";c.font="900 60px Inter, Arial";c.fillText(tag2,W/2,H*0.74);
   }}/>
 </group>
 <PriceChip x={-2.9} y={2.6} z={0.5} r={0.8} label={chipL} sub={chipS} bg="#7a1420" fg="#ffb3ab" t={t} ph={0}/>
 <PriceChip x={2.75} y={-2.2} z={0.6} r={0.74} label="NASDAQ" sub="-100" bg="#101828" fg="#8ae8ff" t={t} ph={2.1}/>
 </group>);};

/* S1 hook rally 0-7.17 */
const K1: Key[] = [{t:0,pos:[0,4.6,18.2],look:[0,4.4,-6],fov:60},{t:2.6,pos:[-2.6,5.2,16.4],look:[0.4,4.4,-6],fov:58},{t:5.0,pos:[2.4,4.0,15.2],look:[-0.3,4.3,-6],fov:57},{t:7.17,pos:[1.6,4.3,15.4],look:[0,4.3,-6],fov:57}];
const S1=({t}:Ctx)=>{const bK=seg(t,4.88,5.33,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K1} impacts={[[0.15,0.1],[5.0,0.1]]}/><Lights warm="#d8ffe2"/>
<Floor kind="tile" a="#10241a" b="#0a1a12" unit={2.4} w={60} d={56}/><CircuitWall accent="#2fd46a"/>
<Box p={[0,6.2,-12.5]} s={[30,12.4,0.4]} color="#0e2016" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="MARKET WIRE — COREWEAVE" bg="#101828" fg="#ffd36a" size={150} frame="#c9a227"/>
{t<4.88?<Board p={[0,11.2,-10.6]} w={16.0} bg="#0b2a16" frame="#2fd46a" lines={[{t:"COREWEAVE +36%",s:96,c:"#2fd46a"},{t:"KICKED OUT MONDAY",s:84,c:"#ff5a4c"}]}/>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#2fd46a" lines={[{t:"+36% IN 5 SESSIONS",s:84,c:"#2fd46a"},{t:"$55.51 FRIDAY +7.56%",s:76,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#2fd46a" o={0.12}/>
<Tile p={[-3.6,6.9,-8.6]} w={3.9} label="COREWEAVE FRI" value="$55.51" pct="+7.56%" up={true}/>
<Tile p={[3.6,6.9,-8.6]} w={3.9} label="5 SESSIONS" value="+36%" pct="RALLY" up={true}/>
<GpuRackHero x={1.9} t={t} s={1.22} accent="#2fd46a"/><Bull p={[-4.5,0,-3.4]} t={t} pose="point" s={0.95}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S2 exit payoff 7.17-12.5 */
const K2: Key[] = [{t:7.17,pos:[2.2,4.8,17.6],look:[-0.3,4.3,-6],fov:60},{t:9.4,pos:[-2.4,3.9,15.4],look:[0.3,4.2,-6],fov:57},{t:11.2,pos:[1.8,5.5,14.8],look:[-0.2,4.5,-6],fov:56},{t:12.5,pos:[-1.4,4.3,15.8],look:[0,4.3,-6],fov:57}];
const S2=({t}:Ctx)=>{const aK=seg(t,7.17,7.62,Easing.out(Easing.back(1.7)));const bK=seg(t,9.97,10.42,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K2} impacts={[[7.3,0.1],[10.1,0.1]]}/><Lights warm="#ffe2d8"/>
<Floor kind="tile" a="#2a1620" b="#1e1018" unit={2.4} w={60} d={52}/><CircuitWall accent="#e5233a"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#241018" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="OUT BEFORE THE OPEN" bg="#101828" fg="#ffd36a" size={150} frame="#c9a227"/>
{aK>0.02&&t<9.97?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"LEAVES NASDAQ-100",s:84,c:"#ff5a4c"},{t:"MONDAY, BEFORE OPEN",s:76,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#e5233a" lines={[{t:"ONLY 182 DAYS",s:100,c:"#ffd36a"},{t:"AFTER JOINING",s:84,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#e5233a" o={0.1}/>
<Tile p={[-3.6,6.9,-8.6]} w={3.9} label="NASDAQ-100" value="EXIT" pct="MONDAY" up={false}/>
<Tile p={[3.6,6.9,-8.6]} w={3.9} label="IN INDEX" value="182 DAYS" pct="ONLY" up={false}/>
<GpuRackHero x={-1.9} t={t} s={1.22} accent="#e5233a" tag1="182 DAYS" tag2="EXIT MON"/><Bull p={[4.5,0,-3.4]} t={t} pose="down" s={0.9} headTilt={0.1}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S3 loan vs debt 12.5-20.75 */
const K3: Key[] = [{t:12.5,pos:[-2.2,4.7,17.6],look:[0.3,4.3,-6],fov:60},{t:15.5,pos:[2.5,5.3,15.6],look:[-0.3,4.4,-6],fov:57},{t:18.2,pos:[-1.8,4.1,15.0],look:[0.2,4.4,-6],fov:56},{t:20.75,pos:[1.5,4.6,15.6],look:[0,4.3,-6],fov:57}];
const S3=({t}:Ctx)=>{const aK=seg(t,12.5,12.95,Easing.out(Easing.back(1.7)));const bK=seg(t,15.5,15.95,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K3} impacts={[[12.62,0.09],[15.62,0.1]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#241a10" b="#1a120a" unit={2.4} w={60} d={52}/><CircuitWall accent="#ffd36a"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#241a0e" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="LOAN UP, DEBT LOOMS" bg="#101828" fg="#ffd36a" size={160} frame="#c9a227"/>
{aK>0.02&&t<15.5?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#0b2a16" frame="#2fd46a" lines={[{t:"$4.3 BILLION LOAN",s:84,c:"#2fd46a"},{t:"FUELLED THE RALLY",s:80,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"BUT $66.22B DEBT",s:88,c:"#ff5a4c"},{t:"AT SEPTEMBER 30",s:80,c:"#f5f7fa"}]}/></group>:null}
<Tile p={[-3.6,6.9,-8.6]} w={3.9} label="LOAN" value="$4.3B" pct="FUEL" up={true}/>
<Tile p={[3.6,6.9,-8.6]} w={3.9} label="DEBT SEP 30" value="$66.22B" pct="CARRIED" up={false}/>
<GpuRackHero x={1.9} t={t} s={1.22} accent="#ffd36a" tag1="$66.22B" tag2="DEBT" chipL="$4.3B" chipS="LOAN"/><Bull p={[-4.5,0,-3.4]} t={t} pose="shrug" s={0.9}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S4 question/NFA 20.75-26.66 — bull small left, NFA board big uncovered */
const K4: Key[] = [{t:20.75,pos:[-1.8,4.7,17.8],look:[0.4,4.5,-6],fov:60},{t:23.8,pos:[0.6,4.4,16.2],look:[0.3,4.6,-6],fov:58},{t:26.66,pos:[0,4.3,15.2],look:[0.3,4.6,-6],fov:57}];
const S4=({t}:Ctx)=>{const qK=seg(t,20.75,21.2,Easing.out(Easing.back(1.7)));const nK=seg(t,23.8,24.2,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K4} impacts={[[20.87,0.08],[23.92,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#1a2740" b="#121e33" unit={2.4} w={60} d={52}/><CircuitWall accent="#c9a227"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
{qK>0.02&&t<23.8?<group position={[0.8,11.2,-10.6]} scale={[qK,qK,1]}><Board p={[0,0,0]} w={14.5} bg="#0f1e2a" frame="#38b6d9" lines={[{t:"AFTER THE EXIT:",s:76,c:"#ffd36a"},{t:"RALLY HOLDS,",s:88,c:"#2fd46a"},{t:"OR DEBT WINS?",s:92,c:"#ff5a4c"}]}/></group>:null}
{(qK>0.02&&t<23.8)?<Sign p={[0.8,15.6,-11]} s={[11.0,1.2]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={235} frame="#c9a227"/>:null}
{nK>0.02?<group position={[0.3,9.4,-9.2]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={15.4} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:104,c:"#ff9a8a"},{t:"ADVICE",s:104,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[-4.55,0,-3.5]} t={t} pose="shrug" s={0.7}/></>);};

const CUTS=[0,7.17,12.5,20.75,26.66];
export const MwV110: React.FC=()=>{const f=useCurrentFrame(),t=f/FPS;return(
<AbsoluteFill style={{background:"#000"}}><Audio src={staticFile("mix.wav")}/>
<Scene first start={CUTS[0]} end={CUTS[1]} bg="#081a10">{(c)=><S1 {...c}/>}</Scene>
<Scene start={CUTS[1]} end={CUTS[2]} bg="#1a0a10" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
<Scene start={CUTS[2]} end={CUTS[3]} bg="#1a120a" trans="flash">{(c)=><S3 {...c}/>}</Scene>
<Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1120" trans="whip">{(c)=><S4 {...c}/>}</Scene>
<Grade t={t} shaft={false} tint={t<7.17?"rgba(80,255,140,.06)":t<12.5?"rgba(255,90,76,.06)":t<20.75?"rgba(255,200,110,.06)":"rgba(255,200,110,.05)"}/>
<Captions/></AbsoluteFill>);};
