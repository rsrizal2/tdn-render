// Market Wire #123 - BlackRock IBIT record 4.2% short interest (nearly tripled in 3 months, put-to-call 0.9 near record), Bitcoin about $46,829 at 16:58 UTC Dec 23 (Finnhub), 1 month -20.9%, Fear and Greed 10 extreme fear, days to cover near 1 limits squeeze pressure. Bull host, NFA uncovered. 879 frames 29.31s.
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
const CoinHero=({x=1.6,z=-4.2,t=0,s=1,accent="#2fd46a",tag1="4.2%",tag2="RECORD",chipL="IBIT",chipS="4.2%",chip2L="BTC",chip2S="$46,829",up=true}:{x?:number;z?:number;t?:number;s?:number;accent?:string;tag1?:string;tag2?:string;chipL?:string;chipS?:string;chip2L?:string;chip2S?:string;up?:boolean})=>{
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
   c.fillStyle="#ffd36a"; c.font="900 38px Inter, Arial"; c.fillText("BITCOIN — RECORD SHORTS",W/2,H*0.985);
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


/* S1 hook 0-7.80 record short + rebound price */
const K1: Key[] = [{t:0,pos:[0,4.6,18.2],look:[0,4.4,-6],fov:60},{t:2.6,pos:[-2.6,5.2,16.4],look:[0.4,4.4,-6],fov:58},{t:5.2,pos:[2.2,4.2,15.8],look:[0,4.3,-6],fov:57},{t:7.8,pos:[1.2,4.5,15.4],look:[0,4.3,-6],fov:57}];
const S1=({t}:Ctx)=>{const bK=seg(t,4.02,4.47,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K1} impacts={[[0.15,0.1],[2.1,0.09],[4.78,0.09]]}/><Lights warm="#fff3d8"/>
<Floor kind="tile" a="#2a1e0c" b="#1c1408" unit={2.4} w={60} d={56}/><CircuitWall accent="#f7931a"/>
<Box p={[0,6.2,-12.5]} s={[30,12.4,0.4]} color="#241a0c" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="MARKET WIRE — BITCOIN" bg="#101828" fg="#ffd36a" size={140} frame="#c9a227"/>
{t<4.02?<Board p={[0,11.2,-10.6]} w={14.2} bg="#2a0f14" frame="#e5233a" lines={[{t:"BLACKROCK IBIT",s:96,c:"#f5f7fa"},{t:"RECORD 4.2% SHORT",s:92,c:"#ff5a4c"}]}/>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#0b2a16" frame="#2fd46a" lines={[{t:"BITCOIN REBOUNDED",s:84,c:"#2fd46a"},{t:"ABOUT $46,829",s:96,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#f7931a" o={0.12}/>
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="IBIT SHORT" value="4.2%" pct="RECORD" up={false}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="BITCOIN" value="$46,829" pct="REBOUND" up={true}/>
<CoinHero x={1.9} t={t} s={1.2} accent="#ff5a4c" tag1="4.2%" tag2="RECORD SHORT" chipL="IBIT" chipS="4.2%" chip2L="BTC" chip2S="$46,829"/><Bull p={[-4.5,0,-3.4]} t={t} pose="point" s={0.95}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S2 tripled + put-call payoff 7.80-14.73 */
const K2: Key[] = [{t:7.8,pos:[2.2,4.8,17.6],look:[-0.3,4.3,-6],fov:60},{t:11.3,pos:[-2.4,3.9,15.4],look:[0.3,4.2,-6],fov:57},{t:14.73,pos:[1.4,4.5,15.6],look:[0,4.3,-6],fov:57}];
const S2=({t}:Ctx)=>{const aK=seg(t,7.8,8.25,Easing.out(Easing.back(1.7)));const bK=seg(t,11.33,11.78,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K2} impacts={[[9.62,0.1],[13.45,0.09]]}/><Lights warm="#d8e9ff"/>
<Floor kind="tile" a="#241016" b="#180a10" unit={2.4} w={60} d={52}/><CircuitWall accent="#e5233a"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#20101a" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="CROWDED SHORTS" bg="#101828" fg="#ffd36a" size={150} frame="#c9a227"/>
{aK>0.02&&t<11.33?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.2} bg="#2a0f14" frame="#e5233a" lines={[{t:"BET AGAINST IBIT",s:88,c:"#f5f7fa"},{t:"NEARLY TRIPLED",s:92,c:"#ff5a4c"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#101828" frame="#e5233a" lines={[{t:"PUT-TO-CALL 0.9",s:92,c:"#ff9a8a"},{t:"NEAR A RECORD",s:84,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#e5233a" o={0.1}/>
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="IBIT BET" value="x3" pct="3 MONTHS" up={false}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="PUT-CALL" value="0.9" pct="NEAR RECORD" up={false}/>
<CoinHero x={-1.9} t={t} s={1.2} accent="#ff5a4c" up={false} tag1="x3" tag2="TRIPLED" chipL="IBIT" chipS="SHORT" chip2L="0.9" chip2S="PUT-CALL"/><Bull p={[4.5,0,-3.4]} t={t} pose="shrug" s={0.9}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S3 month + fear 14.73-20.94 */
const K3: Key[] = [{t:14.73,pos:[-2.2,4.7,17.6],look:[0.3,4.3,-6],fov:60},{t:18.3,pos:[2.5,5.3,15.6],look:[-0.3,4.4,-6],fov:57},{t:20.94,pos:[1.5,4.6,15.6],look:[0,4.3,-6],fov:57}];
const S3=({t}:Ctx)=>{const aK=seg(t,14.73,15.18,Easing.out(Easing.back(1.7)));const bK=seg(t,18.37,18.82,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K3} impacts={[[15.84,0.1],[19.35,0.1]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#241c10" b="#1a140a" unit={2.4} w={60} d={52}/><CircuitWall accent="#ffd36a"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#20180e" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="STILL EXTREME FEAR" bg="#101828" fg="#ffd36a" size={150} frame="#c9a227"/>
{aK>0.02&&t<18.37?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.2} bg="#2a0f14" frame="#e5233a" lines={[{t:"BITCOIN -20.9%",s:96,c:"#ff5a4c"},{t:"IN ONE MONTH",s:84,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#101828" frame="#e5233a" lines={[{t:"FEAR & GREED: 10",s:88,c:"#ff9a8a"},{t:"EXTREME FEAR",s:92,c:"#f5f7fa"}]}/></group>:null}
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="BTC 1 MONTH" value="-20.9%" pct="DOWN" up={false}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="FEAR INDEX" value="10" pct="EXTREME" up={false}/>
<CoinHero x={1.9} t={t} s={1.2} accent="#ff5a4c" up={false} tag1="-20.9%" tag2="1 MONTH" chipL="BTC" chipS="-20.9%" chip2L="FEAR" chip2S="10"/><Bull p={[-4.5,0,-3.4]} t={t} pose="point" s={0.9}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S4 squeeze vs cover 20.94-25.34 */
const K4: Key[] = [{t:20.94,pos:[2.0,4.7,17.4],look:[-0.3,4.4,-6],fov:60},{t:23.2,pos:[-2.0,4.2,15.4],look:[0.3,4.4,-6],fov:57},{t:25.34,pos:[0.8,4.5,15.8],look:[0,4.4,-6],fov:57}];
const S4=({t}:Ctx)=>{const aK=seg(t,20.94,21.39,Easing.out(Easing.back(1.7)));const bK=seg(t,22.55,23.0,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K4} impacts={[[22.05,0.09],[24.6,0.09]]}/><Lights warm="#d8e9ff"/>
<Floor kind="tile" a="#101c2a" b="#0a1420" unit={2.4} w={60} d={52}/><CircuitWall accent="#38b6d9"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#0e1a28" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="SQUEEZE FUEL?" bg="#101828" fg="#ffd36a" size={160} frame="#c9a227"/>
{aK>0.02&&t<22.55?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.2} bg="#0f1e2a" frame="#38b6d9" lines={[{t:"CROWDED SHORTS",s:88,c:"#8ae8ff"},{t:"CAN FUEL A SQUEEZE",s:76,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#2a0f14" frame="#e5233a" lines={[{t:"DAYS TO COVER ~1",s:84,c:"#f5f7fa"},{t:"LIMITS PRESSURE",s:84,c:"#ff9a8a"}]}/></group>:null}
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="SHORTS" value="CROWDED" pct="SQUEEZE?" up={true}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="COVER" value="~1 DAY" pct="LIMIT" up={false}/>
<CoinHero x={-1.9} t={t} s={1.2} accent="#38b6d9" tag1="SQUEEZE?" tag2="COVER ~1" chipL="SHORTS" chipS="FUEL" chip2L="COVER" chip2S="1 DAY"/><Bull p={[4.5,0,-3.4]} t={t} pose="shrug" s={0.9}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S5 question/NFA 25.34-29.31 - bull small left, NFA board big uncovered */
const K5: Key[] = [{t:25.34,pos:[-1.8,4.7,17.8],look:[0.4,4.5,-6],fov:60},{t:27.2,pos:[0.6,4.4,16.2],look:[0.3,4.6,-6],fov:58},{t:29.31,pos:[0,4.3,15.2],look:[0.3,4.6,-6],fov:57}];
const S5=({t}:Ctx)=>{const qK=seg(t,25.34,25.79,Easing.out(Easing.back(1.7)));const nK=seg(t,26.77,27.17,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K5} impacts={[[25.47,0.08],[26.9,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#1a2740" b="#121e33" unit={2.4} w={60} d={52}/><CircuitWall accent="#c9a227"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
{qK>0.02&&t<26.77?<group position={[0.8,11.2,-10.6]} scale={[qK,qK,1]}><Board p={[0,0,0]} w={14.5} bg="#0f1e2a" frame="#38b6d9" lines={[{t:"SQUEEZE,",s:104,c:"#2fd46a"},{t:"OR SLIDE?",s:104,c:"#ffd36a"}]}/></group>:null}
{(qK>0.02&&t<26.77)?<Sign p={[0.8,15.6,-11]} s={[11.0,1.2]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={235} frame="#c9a227"/>:null}
{nK>0.02?<group position={[0,9.4,-9.2]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={15.4} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:104,c:"#ff9a8a"},{t:"ADVICE",s:104,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[-4.55,0,-3.5]} t={t} pose="shrug" s={0.7}/></>);};

const CUTS=[0,7.8,14.73,20.94,25.34,29.31];
export const MwV123: React.FC=()=>{const f=useCurrentFrame(),t=f/FPS;return(
<AbsoluteFill style={{background:"#000"}}><Audio src={staticFile("mix.wav")}/>
<Scene first start={CUTS[0]} end={CUTS[1]} bg="#1c1408">{(c)=><S1 {...c}/>}</Scene>
<Scene start={CUTS[1]} end={CUTS[2]} bg="#180a10" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
<Scene start={CUTS[2]} end={CUTS[3]} bg="#1a140a" trans="flash">{(c)=><S3 {...c}/>}</Scene>
<Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1420" trans="whip">{(c)=><S4 {...c}/>}</Scene>
<Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="zoom">{(c)=><S5 {...c}/>}</Scene>
<Grade t={t} shaft={false} tint={t<14.73?"rgba(247,147,26,.06)":t<20.94?"rgba(255,90,76,.05)":"rgba(80,180,255,.05)"}/>
<Captions/></AbsoluteFill>);};
