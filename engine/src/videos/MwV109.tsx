// Market Wire #109 - Nike -6.65% $31.75 lowest close since Aug 2013, Greater China -29% $1.01B, revenue -11% $11.02B (Fri 18 Dec 2026 close; Fool/MarketRally/TradingView). Bull host, NFA uncovered. 854 frames 28.46s.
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


/* HQ hero: giant detailed sneaker (layered sole/upper/laces/air bubble, price tag) + support price chips */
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
const ShoeHero=({x=1.6,z=-4.2,t=0,s=1,accent="#e5233a"}:{x?:number;z?:number;t?:number;s?:number;accent?:string})=>{
 const yaw=Math.sin(t*0.55)*0.28, bob=Math.sin(t*1.6)*0.13, tilt=Math.sin(t*0.8)*0.04-0.06;
 return(<group position={[x,3.0+bob,z]} rotation={[0.03,yaw,tilt]} scale={[s,s,s]}>
 <Cyl p={[0,-2.75,0.3]} rt={3.0} h={0.06} color="#000000" line={0}/>
 <Glow p={[0,0.4,-1.0]} r={3.9} color={accent} o={0.18}/>
 {/* chunky sole: layered, tread ticks */}
 <Box p={[0,-1.15,0]} s={[6.2,0.85,2.15]} color="#f5f7fa" line={4}/>
 <Box p={[0,-1.62,0]} s={[6.35,0.28,2.25]} color="#14141f" line={3}/>
 {[-2.7,-1.9,-1.1,-0.3,0.5,1.3,2.1,2.85].map((tx,i)=>(<Box key={i} p={[tx,-1.78,0.9]} s={[0.42,0.18,0.5]} color={accent} line={1}/>))}
 {/* air bubble window */}
 <Box p={[-2.15,-1.12,1.1]} s={[1.7,0.52,0.12]} color="#8ae8ff" line={2}/>
 <Box p={[-2.15,-1.12,1.18]} s={[1.35,0.28,0.06]} color="#38b6d9" line={1}/>
 {/* upper: heel, mid, toe boxes sloping down */}
 <Box p={[-2.25,-0.05,0]} s={[1.9,1.75,1.95]} color="#1d2a44" line={4}/>
 <Box p={[-0.75,0.18,0]} s={[1.85,1.45,1.9]} color="#24365c" line={4} rot={[0,0,-0.1]}/>
 <Box p={[0.85,-0.08,0]} s={[1.9,1.05,1.85]} color="#2c4470" line={4} rot={[0,0,-0.16]}/>
 <Box p={[2.45,-0.42,0]} s={[1.7,0.72,1.75]} color="#f5f7fa" line={4} rot={[0,0,-0.08]}/>
 {/* collar + tongue */}
 <Box p={[-2.45,1.02,0]} s={[1.35,0.55,1.6]} color={accent} line={3}/>
 <Ball p={[-2.5,1.28,0]} r={0.62} color="#0b0d1a" s={[1.15,0.42,1.25]} ink={0.03}/>
 <Ball p={[3.05,-0.5,0]} r={0.62} color="#f5f7fa" s={[1.15,0.72,1.35]} ink={0.04}/>
 <Ball p={[-2.95,0.25,0]} r={0.78} color="#16233a" s={[0.62,1.25,1.2]} ink={0.04}/>
 <Box p={[-1.35,1.05,0]} s={[1.15,0.85,1.25]} color="#101828" line={3} rot={[0,0,0.35]}/>
 {/* laces: white bars down the slope */}
 {[-1.15,-0.55,0.05,0.65,1.25].map((lx,i)=>(<Box key={i} p={[lx,0.98-i*0.17,0.98]} s={[0.62,0.16,0.1]} color="#ffffff" line={1} rot={[0,0,-0.12]}/>))}
 {/* side swoosh-like speed stripe (generic) */}
 <CanvasPlane p={[0.1,-0.18,1.0]} s={[4.6,1.15]} px={[920,230]} draw={(c,W,H)=>{
   c.clearRect(0,0,W,H);c.fillStyle=accent;c.beginPath();
   c.moveTo(W*0.04,H*0.78);c.quadraticCurveTo(W*0.42,H*0.95,W*0.97,H*0.08);
   c.quadraticCurveTo(W*0.55,H*0.62,W*0.16,H*0.55);c.quadraticCurveTo(W*0.05,H*0.55,W*0.04,H*0.78);
   c.closePath();c.fill();
 }}/>
 {/* heel panel marking */}
 <CanvasPlane p={[-2.25,0.05,1.0]} s={[1.55,1.35]} px={[310,270]} draw={(c,W,H)=>{
   c.clearRect(0,0,W,H);c.strokeStyle="#8ae8ff";c.lineWidth=7;
   for(let i=0;i<4;i++){c.beginPath();c.moveTo(24,44+i*56);c.lineTo(W-24,24+i*56);c.stroke();}
   c.fillStyle="#ffd36a";c.font="900 54px Inter, Arial";c.textAlign="center";c.fillText("NKE",W/2,H-28);
 }}/>
 {/* hanging price tag */}
 <group position={[2.9,1.15,0.7]} rotation={[0,0,Math.sin(t*2.2)*0.14-0.18]}>
   <Box p={[0,0,0]} s={[1.85,1.05,0.1]} color="#ffd36a" line={3}/>
   <CanvasPlane p={[0,0,0.07]} s={[1.75,0.95]} px={[350,190]} draw={(c,W,H)=>{
     c.clearRect(0,0,W,H);c.textAlign="center";c.textBaseline="middle";
     c.fillStyle="#14141f";c.font="900 74px Inter, Arial";c.fillText("$31.75",W/2,H*0.36);
     c.fillStyle="#e5233a";c.font="900 56px Inter, Arial";c.fillText("-6.65%",W/2,H*0.72);
   }}/>
 </group>
 <PriceChip x={-3.6} y={1.9} z={0.4} r={0.78} label="2013" sub="LOW" bg="#7a1420" fg="#ffb3ab" t={t} ph={0}/>
 <PriceChip x={3.55} y={-2.0} z={0.6} r={0.72} label="CHINA" sub="-29%" bg="#101828" fg="#ff5a4c" t={t} ph={2.1}/>
 </group>);};

/* S1 hook crash 0-7.61 */
const K1: Key[] = [{t:0,pos:[0,4.6,18.2],look:[0,4.4,-6],fov:60},{t:2.6,pos:[-2.6,5.2,16.4],look:[0.4,4.4,-6],fov:58},{t:5.0,pos:[2.4,4.0,15.2],look:[-0.3,4.3,-6],fov:57},{t:7.61,pos:[1.6,4.3,15.4],look:[0,4.3,-6],fov:57}];
const S1=({t}:Ctx)=>{const bK=seg(t,5.04,5.49,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K1} impacts={[[0.15,0.1],[5.15,0.1]]}/><Lights warm="#ffe2d8"/>
<Floor kind="tile" a="#2a1620" b="#1e1018" unit={2.4} w={60} d={56}/><CircuitWall accent="#e5233a"/>
<Box p={[0,6.2,-12.5]} s={[30,12.4,0.4]} color="#241018" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="MARKET WIRE — NIKE" bg="#101828" fg="#ffd36a" size={170} frame="#c9a227"/>
{t<5.04?<Board p={[0,11.2,-10.6]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"NIKE -6.65% FRIDAY",s:84,c:"#ff5a4c"},{t:"$31.75",s:112,c:"#f5f7fa"}]}/>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#e5233a" lines={[{t:"LOWEST CLOSE",s:92,c:"#f5f7fa"},{t:"SINCE AUG 2013",s:88,c:"#ffd36a"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#e5233a" o={0.12}/>
<Tile p={[-3.4,6.35,-8.6]} label="NIKE FRI" value="$31.75" pct="-6.65%" up={false}/>
<Tile p={[3.4,6.35,-8.6]} label="SINCE" value="2013" pct="13-YR LOW" up={false}/>
<ShoeHero x={1.7} t={t} s={1.22} accent="#e5233a"/><Bull p={[-4.7,0,-3.4]} t={t} pose="down" headTilt={0.1}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S2 China + revenue payoff 7.61-17.43 */
const K2: Key[] = [{t:7.61,pos:[2.2,4.8,17.6],look:[-0.3,4.3,-6],fov:60},{t:10.6,pos:[-2.4,3.9,15.4],look:[0.3,4.2,-6],fov:57},{t:13.6,pos:[1.8,5.5,14.8],look:[-0.2,4.5,-6],fov:56},{t:17.43,pos:[-1.4,4.3,15.8],look:[0,4.3,-6],fov:57}];
const S2=({t}:Ctx)=>{const aK=seg(t,7.61,8.06,Easing.out(Easing.back(1.7)));const bK=seg(t,13.58,14.03,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K2} impacts={[[7.75,0.1],[13.7,0.1]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#241a10" b="#1a120a" unit={2.4} w={60} d={52}/><CircuitWall accent="#ffd36a"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#241a0e" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="THE PAYOFF IS BRUTAL" bg="#101828" fg="#ffd36a" size={150} frame="#c9a227"/>
{aK>0.02&&t<13.58?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"GREATER CHINA -29%",s:80,c:"#ff5a4c"},{t:"$1.01 BILLION",s:92,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#e5233a" lines={[{t:"REVENUE -11%",s:96,c:"#ff5a4c"},{t:"$11.02 BILLION",s:88,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#ffd36a" o={0.1}/>
<Tile p={[-3.4,6.35,-8.6]} label="CHINA" value="$1.01B" pct="-29%" up={false}/>
<Tile p={[3.4,6.35,-8.6]} label="REVENUE" value="$11.02B" pct="-11%" up={false}/>
<ShoeHero x={-1.7} t={t} s={1.22} accent="#ff7a1a"/><Bull p={[4.7,0,-3.4]} t={t} pose="point" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S3 net income + freeze 17.43-21.83 */
const K3: Key[] = [{t:17.43,pos:[-2.2,4.7,17.6],look:[0.3,4.3,-6],fov:60},{t:19.4,pos:[2.5,5.3,15.6],look:[-0.3,4.4,-6],fov:57},{t:21.83,pos:[1.5,4.6,15.6],look:[0,4.3,-6],fov:57}];
const S3=({t}:Ctx)=>{const aK=seg(t,17.43,17.88,Easing.out(Easing.back(1.7)));const bK=seg(t,19.71,20.16,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K3} impacts={[[17.55,0.09],[19.85,0.09]]}/><Lights warm="#cfd8ff"/>
<Floor kind="tile" a="#1a2740" b="#121e33" unit={2.4} w={60} d={52}/><CircuitWall accent="#38b6d9"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="COSTS FROZEN" bg="#101828" fg="#8ae8ff" size={200} frame="#38b6d9"/>
{aK>0.02&&t<19.71?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#e5233a" lines={[{t:"NET INCOME",s:92,c:"#f5f7fa"},{t:"-31%",s:112,c:"#ff5a4c"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#0f1e2a" frame="#38b6d9" lines={[{t:"HIRING FROZEN",s:92,c:"#8ae8ff"},{t:"TRAVEL CUT",s:92,c:"#f5f7fa"}]}/></group>:null}
<Tile p={[-3.4,6.35,-8.6]} label="NET INCOME" value="-31%" pct="DROPPED" up={false}/>
<Tile p={[3.4,6.35,-8.6]} label="NIKE" value="FREEZE" pct="HIRING" up={false}/>
<ShoeHero x={1.7} t={t} s={1.22} accent="#38b6d9"/><Bull p={[-4.7,0,-3.4]} t={t} pose="shrug" s={0.8}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S4 question/NFA 21.83-28.46 — bull small left, NFA board big uncovered */
const K4: Key[] = [{t:21.83,pos:[-1.8,4.7,17.8],look:[0.4,4.5,-6],fov:60},{t:25.77,pos:[0.6,4.4,16.2],look:[0.3,4.6,-6],fov:58},{t:28.46,pos:[0,4.3,15.2],look:[0.3,4.6,-6],fov:57}];
const S4=({t}:Ctx)=>{const qK=seg(t,21.83,22.28,Easing.out(Easing.back(1.7)));const nK=seg(t,25.77,26.17,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K4} impacts={[[21.95,0.08],[25.9,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#1a2740" b="#121e33" unit={2.4} w={60} d={52}/><CircuitWall accent="#c9a227"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
{qK>0.02&&t<25.77?<group position={[0.8,11.2,-10.6]} scale={[qK,qK,1]}><Board p={[0,0,0]} w={14.5} bg="#0f1e2a" frame="#38b6d9" lines={[{t:"DOWN HALF IN 2026:",s:72,c:"#ffd36a"},{t:"BROKEN, OR",s:88,c:"#ff5a4c"},{t:"RESETTING?",s:96,c:"#2fd46a"}]}/></group>:null}
{(qK>0.02&&t<25.77)?<Sign p={[0.8,15.6,-11]} s={[11.0,1.2]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={235} frame="#c9a227"/>:null}
{nK>0.02?<group position={[0.3,9.4,-9.2]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={15.4} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:104,c:"#ff9a8a"},{t:"ADVICE",s:104,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[-4.55,0,-3.5]} t={t} pose="shrug" s={0.7}/></>);};

const CUTS=[0,7.61,17.43,21.83,28.46];
export const MwV109: React.FC=()=>{const f=useCurrentFrame(),t=f/FPS;return(
<AbsoluteFill style={{background:"#000"}}><Audio src={staticFile("mix.wav")}/>
<Scene first start={CUTS[0]} end={CUTS[1]} bg="#1a0a10">{(c)=><S1 {...c}/>}</Scene>
<Scene start={CUTS[1]} end={CUTS[2]} bg="#1a120a" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
<Scene start={CUTS[2]} end={CUTS[3]} bg="#0a1120" trans="flash">{(c)=><S3 {...c}/>}</Scene>
<Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1120" trans="whip">{(c)=><S4 {...c}/>}</Scene>
<Grade t={t} shaft={false} tint={t<7.61?"rgba(255,90,76,.06)":t<17.43?"rgba(255,200,110,.06)":t<21.83?"rgba(120,190,255,.06)":"rgba(255,200,110,.05)"}/>
<Captions/></AbsoluteFill>);};
