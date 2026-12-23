// Market Wire #120 - Bitcoin spiked +10% to $49,588 Tue then slipped (Finnhub high $49,588, spot $47,409 00:37 UTC Dec 23), Dec about -20% after worst-Dec pace since 2013, ETF outflows, $9.9B Christmas options expiry. Bull host, NFA uncovered. 1047 frames 34.89s.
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

/* HQ hero: giant Bitcoin coin, spiking chart, tag, price chips */
const CoinHero=({x=1.6,z=-4.2,t=0,s=1,accent="#2fd46a",tag1="+10%",tag2="SPIKE",chipL="BTC",chipS="$49,588",chip2L="DEC",chip2S="-20%",up=true}:{x?:number;z?:number;t?:number;s?:number;accent?:string;tag1?:string;tag2?:string;chipL?:string;chipS?:string;chip2L?:string;chip2S?:string;up?:boolean})=>{
 const yaw=Math.sin(t*0.45)*0.26, bob=Math.sin(t*1.4)*0.08;
 return(<group position={[x,3.7+bob,z]} rotation={[0.02,yaw,Math.sin(t*0.6)*0.015]} scale={[s,s,s]}>
 <Cyl p={[0,-2.95,0.3]} rt={3.1} h={0.06} color="#000000" line={0}/>
 <Glow p={[0,0.6,-1.2]} r={4.2} color={accent} o={0.16}/>
 <CanvasPlane p={[0,0.55,0.4]} s={[5.6,6.4]} px={[840,960]} draw={(c,W,H)=>{
   const sky=c.createLinearGradient(0,0,0,H); sky.addColorStop(0,"#241a08"); sky.addColorStop(0.65,"#1a1208"); sky.addColorStop(1,"#12081f");
   c.fillStyle=sky; c.fillRect(0,0,W,H);
   c.strokeStyle="rgba(255,211,106,0.35)"; c.lineWidth=4;
   for(let j=0;j<10;j++){const y=40+j*62;c.beginPath();c.moveTo(10,y);c.lineTo(W*0.4,y);c.lineTo(W*0.58,y+((j%3)-1)*56);c.lineTo(W-10,y+((j%3)-1)*56);c.stroke();}
   c.fillStyle="#ffd36a"; for(let j=0;j<28;j++){c.globalAlpha=0.4+0.4*Math.abs(Math.sin(t*1.7+j));c.beginPath();c.arc((j*197)%W,(j*131)%(H*0.66),5,0,7);c.fill();} c.globalAlpha=1;
   const cx=W/2, cy=H*0.38, R=H*0.27*(1+Math.sin(t*2.2)*0.02);
   const g=c.createRadialGradient(cx-R*0.35,cy-R*0.35,R*0.1,cx,cy,R);
   g.addColorStop(0,"#ffe9a8"); g.addColorStop(0.55,"#f7931a"); g.addColorStop(1,"#b35c00");
   c.fillStyle=g; c.beginPath(); c.arc(cx,cy,R,0,7); c.fill();
   c.strokeStyle="#ffd36a"; c.lineWidth=10; c.stroke();
   c.strokeStyle="rgba(90,45,0,0.65)"; c.lineWidth=6; c.beginPath(); c.arc(cx,cy,R*0.84,0,7); c.stroke();
   for(let j=0;j<36;j++){const a=j/36*Math.PI*2;c.fillStyle="#8a4a00";c.beginPath();c.arc(cx+Math.cos(a)*R*0.93,cy+Math.sin(a)*R*0.93,7,0,7);c.fill();}
   c.textAlign="center"; c.textBaseline="middle";
   c.fillStyle="#ffffff"; c.font="900 300px Inter, Arial"; c.fillText("B",cx,cy+14);
   c.strokeStyle="#8a4a00"; c.lineWidth=14;
   c.beginPath();c.moveTo(cx-58,cy-R*0.62);c.lineTo(cx-58,cy-R*0.34);c.moveTo(cx+58,cy-R*0.62);c.lineTo(cx+58,cy-R*0.34);
   c.moveTo(cx-58,cy+R*0.34);c.lineTo(cx-58,cy+R*0.62);c.moveTo(cx+58,cy+R*0.34);c.lineTo(cx+58,cy+R*0.62);c.stroke();
   c.fillStyle="#101828"; c.fillRect(W*0.07,H*0.74,W*0.86,H*0.2);
   c.strokeStyle=accent; c.lineWidth=5; c.strokeRect(W*0.07,H*0.74,W*0.86,H*0.2);
   c.strokeStyle="rgba(255,255,255,0.18)"; c.lineWidth=3;
   for(let j=1;j<4;j++){c.beginPath();c.moveTo(W*0.07,H*0.74+j*H*0.05);c.lineTo(W*0.93,H*0.74+j*H*0.05);c.stroke();}
   const pts=up?[[0.1,0.915],[0.24,0.9],[0.38,0.885],[0.5,0.86],[0.62,0.83],[0.76,0.795],[0.9,0.765]]:[[0.1,0.765],[0.24,0.79],[0.38,0.82],[0.5,0.845],[0.62,0.87],[0.76,0.9],[0.9,0.925]];
   const prog=Math.min(1,0.25+((t*0.14)%1)*0.95);
   c.strokeStyle=accent; c.lineWidth=11; c.lineJoin="round"; c.beginPath();
   pts.forEach((p,j)=>{const px=W*p[0],py=H*p[1]; if(j===0)c.moveTo(px,py); else if(j/(pts.length-1)<=prog) c.lineTo(px,py);});
   c.stroke();
   const lp=pts[Math.min(pts.length-1,Math.floor(prog*(pts.length-1)))];
   c.fillStyle=accent; c.beginPath(); c.arc(W*lp[0],H*lp[1],15,0,7); c.fill();
   c.strokeStyle="#0b0d1a"; c.lineWidth=5; c.stroke();
   c.fillStyle="#ffd36a"; c.font="900 38px Inter, Arial"; c.fillText("BITCOIN — TUESDAY SPIKE",W/2,H*0.985);
 }}/>
 <group position={[2.75,2.75,0.9]} rotation={[0,0,Math.sin(t*2.1)*0.12-0.14]}>
   <Box p={[0,0,0]} s={[2.0,1.12,0.1]} color={up?"#0b6e35":"#e5233a"} line={3}/>
   <CanvasPlane p={[0,0,0.07]} s={[1.9,1.02]} px={[380,204]} draw={(c,W,H)=>{
     c.clearRect(0,0,W,H);c.textAlign="center";c.textBaseline="middle";
     c.fillStyle="#ffffff";c.font="900 72px Inter, Arial";c.fillText(tag1,W/2,H*0.36);
     c.fillStyle="#ffd36a";c.font="900 52px Inter, Arial";c.fillText(tag2,W/2,H*0.75);
   }}/>
 </group>
 <PriceChip x={-3.05} y={2.7} z={0.6} r={0.82} label={chipL} sub={chipS} bg="#241a08" fg="#ffd36a" t={t} ph={0}/>
 <PriceChip x={2.9} y={-2.25} z={0.7} r={0.74} label={chip2L} sub={chip2S} bg="#141033" fg="#8ae8ff" t={t} ph={2.1}/>
 </group>);};

/* S1 hook 0-9.70 */
const K1: Key[] = [{t:0,pos:[0,4.6,18.2],look:[0,4.4,-6],fov:60},{t:3.2,pos:[-2.6,5.2,16.4],look:[0.4,4.4,-6],fov:58},{t:6.4,pos:[2.2,4.2,15.8],look:[0,4.3,-6],fov:57},{t:9.7,pos:[1.2,4.5,15.4],look:[0,4.3,-6],fov:57}];
const S1=({t}:Ctx)=>{const bK=seg(t,4.04,4.49,Easing.out(Easing.back(1.7)));const cK=seg(t,6.25,6.7,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K1} impacts={[[0.15,0.1],[4.17,0.09],[6.38,0.09]]}/><Lights warm="#fff3d8"/>
<Floor kind="tile" a="#2a1e0c" b="#1c1408" unit={2.4} w={60} d={56}/><CircuitWall accent="#f7931a"/>
<Box p={[0,6.2,-12.5]} s={[30,12.4,0.4]} color="#241a0c" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="MARKET WIRE — BITCOIN" bg="#101828" fg="#ffd36a" size={140} frame="#c9a227"/>
{t<4.04?<Board p={[0,11.2,-10.6]} w={14.2} bg="#0b2a16" frame="#2fd46a" lines={[{t:"BITCOIN +10%",s:104,c:"#2fd46a"},{t:"$49,588 SPIKE",s:104,c:"#f5f7fa"}]}/>:null}
{bK>0.02&&t<6.25?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#101828" frame="#ffd36a" lines={[{t:"THEN SLIPPED BACK",s:84,c:"#ffd36a"},{t:"TRADERS TIED IT TO",s:76,c:"#f5f7fa"}]}/></group>:null}
{cK>0.02?<group position={[0,11.2,-10.6]} scale={[cK,cK,1]}><Board p={[0,0,0]} w={14.2} bg="#141033" frame="#8ae8ff" lines={[{t:"ANTHROPIC QUANTUM NOTES",s:64,c:"#8ae8ff"},{t:"CAUSATION UNPROVEN",s:80,c:"#ff9a8a"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#f7931a" o={0.12}/>
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="BITCOIN SPIKE" value="$49,588" pct="+10%" up={true}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="THEN" value="SLIPPED" pct="BACK DOWN" up={false}/>
<CoinHero x={1.9} t={t} s={1.2} accent="#2fd46a" tag1="+10%" tag2="SPIKE" chipL="BTC" chipS="$49,588" chip2L="DEC" chip2S="-20%"/><Bull p={[-4.5,0,-3.4]} t={t} pose="point" s={0.95}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S2 December -20% 9.70-14.64 */
const K2: Key[] = [{t:9.7,pos:[2.2,4.8,17.6],look:[-0.3,4.3,-6],fov:60},{t:12.2,pos:[-2.4,3.9,15.4],look:[0.3,4.2,-6],fov:57},{t:14.64,pos:[1.4,4.5,15.6],look:[0,4.3,-6],fov:57}];
const S2=({t}:Ctx)=>{const aK=seg(t,9.7,10.15,Easing.out(Easing.back(1.7)));const bK=seg(t,11.91,12.36,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K2} impacts={[[9.83,0.1],[12.04,0.09]]}/><Lights warm="#d8e9ff"/>
<Floor kind="tile" a="#241016" b="#180a10" unit={2.4} w={60} d={52}/><CircuitWall accent="#e5233a"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#20101a" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="DECEMBER DAMAGE" bg="#101828" fg="#ffd36a" size={150} frame="#c9a227"/>
{aK>0.02&&t<11.91?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.2} bg="#2a0f14" frame="#e5233a" lines={[{t:"DECEMBER -20%",s:104,c:"#ff5a4c"},{t:"STILL DOWN BIG",s:80,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#101828" frame="#e5233a" lines={[{t:"WORST DECEMBER PACE",s:76,c:"#ff9a8a"},{t:"SINCE 2013",s:96,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#e5233a" o={0.1}/>
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="DECEMBER" value="-20%" pct="DOWN" up={false}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="PACE" value="WORST" pct="SINCE 2013" up={false}/>
<CoinHero x={-1.9} t={t} s={1.2} accent="#ff5a4c" up={false} tag1="-20%" tag2="DECEMBER" chipL="BTC" chipS="DEC" chip2L="2013" chip2S="WORST"/><Bull p={[4.5,0,-3.4]} t={t} pose="shrug" s={0.9}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S3 ETF outflow payoff 14.64-23.72 */
const K3: Key[] = [{t:14.64,pos:[-2.2,4.7,17.6],look:[0.3,4.3,-6],fov:60},{t:18.8,pos:[2.5,5.3,15.6],look:[-0.3,4.4,-6],fov:57},{t:23.72,pos:[1.5,4.6,15.6],look:[0,4.3,-6],fov:57}];
const S3=({t}:Ctx)=>{const aK=seg(t,14.64,15.09,Easing.out(Easing.back(1.7)));const bK=seg(t,19.48,19.93,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K3} impacts={[[14.77,0.1],[19.61,0.1]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#241c10" b="#1a140a" unit={2.4} w={60} d={52}/><CircuitWall accent="#ffd36a"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#20180e" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="ETF MONEY OUT" bg="#101828" fg="#ffd36a" size={160} frame="#c9a227"/>
{aK>0.02&&t<19.48?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.2} bg="#2a0f14" frame="#e5233a" lines={[{t:"ETFs LOST $216.6M",s:88,c:"#ff5a4c"},{t:"MONDAY — FARSIDE",s:76,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#101828" frame="#e5233a" lines={[{t:"$902 MILLION OUT",s:92,c:"#ff5a4c"},{t:"WEEK ENDED DEC 18",s:76,c:"#f5f7fa"}]}/></group>:null}
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="ETF MONDAY" value="-$216.6M" pct="OUTFLOW" up={false}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="ETF WEEK" value="-$902M" pct="TO DEC 18" up={false}/>
<CoinHero x={1.9} t={t} s={1.2} accent="#ff5a4c" up={false} tag1="ETF" tag2="OUTFLOW" chipL="$216.6M" chipS="MONDAY" chip2L="$902M" chip2S="WEEK"/><Bull p={[-4.5,0,-3.4]} t={t} pose="point" s={0.9}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S4 options expiry 23.72-30.67 */
const K4: Key[] = [{t:23.72,pos:[2.0,4.7,17.4],look:[-0.3,4.4,-6],fov:60},{t:27.2,pos:[-2.0,4.2,15.4],look:[0.3,4.4,-6],fov:57},{t:30.67,pos:[0.8,4.5,15.8],look:[0,4.4,-6],fov:57}];
const S4=({t}:Ctx)=>{const aK=seg(t,23.72,24.17,Easing.out(Easing.back(1.7)));const bK=seg(t,28.42,28.87,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K4} impacts={[[23.85,0.09],[28.55,0.09]]}/><Lights warm="#d8e9ff"/>
<Floor kind="tile" a="#101c2a" b="#0a1420" unit={2.4} w={60} d={52}/><CircuitWall accent="#38b6d9"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#0e1a28" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="CHRISTMAS EXPIRY" bg="#101828" fg="#ffd36a" size={150} frame="#c9a227"/>
{aK>0.02&&t<28.42?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.2} bg="#0f1e2a" frame="#38b6d9" lines={[{t:"$9.9 BILLION OPTIONS",s:80,c:"#8ae8ff"},{t:"EXPIRE CHRISTMAS DAY",s:76,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#2a0f14" frame="#e5233a" lines={[{t:"U.S. MARKETS + ETFs",s:80,c:"#f5f7fa"},{t:"SHUT",s:104,c:"#ff5a4c"}]}/></group>:null}
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="OPTIONS" value="$9.9B" pct="EXPIRY" up={false}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="CHRISTMAS" value="MARKETS" pct="SHUT" up={false}/>
<CoinHero x={-1.9} t={t} s={1.2} accent="#38b6d9" up={false} tag1="$9.9B" tag2="EXPIRY" chipL="DEC 25" chipS="CHRISTMAS" chip2L="ETF" chip2S="SHUT"/><Bull p={[4.5,0,-3.4]} t={t} pose="shrug" s={0.9}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S5 question/NFA 30.67-34.89 - bull small left, NFA board big uncovered */
const K5: Key[] = [{t:30.67,pos:[-1.8,4.7,17.8],look:[0.4,4.5,-6],fov:60},{t:32.6,pos:[0.6,4.4,16.2],look:[0.3,4.6,-6],fov:58},{t:34.89,pos:[0,4.3,15.2],look:[0.3,4.6,-6],fov:57}];
const S5=({t}:Ctx)=>{const qK=seg(t,30.67,31.12,Easing.out(Easing.back(1.7)));const nK=seg(t,32.26,32.66,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K5} impacts={[[30.8,0.08],[32.39,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#1a2740" b="#121e33" unit={2.4} w={60} d={52}/><CircuitWall accent="#c9a227"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
{qK>0.02&&t<32.26?<group position={[0.8,11.2,-10.6]} scale={[qK,qK,1]}><Board p={[0,0,0]} w={14.5} bg="#0f1e2a" frame="#38b6d9" lines={[{t:"BOUNCE,",s:104,c:"#2fd46a"},{t:"OR TRAP?",s:104,c:"#ffd36a"}]}/></group>:null}
{(qK>0.02&&t<32.26)?<Sign p={[0.8,15.6,-11]} s={[11.0,1.2]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={235} frame="#c9a227"/>:null}
{nK>0.02?<group position={[0,9.4,-9.2]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={15.4} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:104,c:"#ff9a8a"},{t:"ADVICE",s:104,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[-4.55,0,-3.5]} t={t} pose="shrug" s={0.7}/></>);};

const CUTS=[0,9.7,14.64,23.72,30.67,34.89];
export const MwV120: React.FC=()=>{const f=useCurrentFrame(),t=f/FPS;return(
<AbsoluteFill style={{background:"#000"}}><Audio src={staticFile("mix.wav")}/>
<Scene first start={CUTS[0]} end={CUTS[1]} bg="#1c1408">{(c)=><S1 {...c}/>}</Scene>
<Scene start={CUTS[1]} end={CUTS[2]} bg="#180a10" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
<Scene start={CUTS[2]} end={CUTS[3]} bg="#1a140a" trans="flash">{(c)=><S3 {...c}/>}</Scene>
<Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1420" trans="whip">{(c)=><S4 {...c}/>}</Scene>
<Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="zoom">{(c)=><S5 {...c}/>}</Scene>
<Grade t={t} shaft={false} tint={t<14.64?"rgba(247,147,26,.06)":t<23.72?"rgba(255,90,76,.05)":"rgba(80,180,255,.05)"}/>
<Captions/></AbsoluteFill>);};
