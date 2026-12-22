// Market Wire #118 - Brent +3.2% to $93.49 Tue US trading (WSJ; Reuters 13:29 GMT +3.02% $93.35); Windward 12 ships/24h to Mon 18:00 GMT, 10 tracking off, vs ~88/day pre-crisis; Houthi/IRGC claims framed claimed/said. Bull host, NFA uncovered. 963 frames 32.09s.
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










/* background sea-wave wall panels for depth */
const SeaWall=({accent="#38b6d9"}:{accent?:string})=>(<>
 {[-8.6,8.6].map((x,i)=>(<CanvasPlane key={i} p={[x,6.4,-11.6]} s={[5.6,10.5]} px={[448,840]} draw={(c,W,H)=>{
   c.fillStyle="#081826";c.fillRect(0,0,W,H);c.strokeStyle=accent;c.globalAlpha=0.6;c.lineWidth=6;
   for(let j=0;j<14;j++){const y=50+j*58;c.beginPath();for(let px=0;px<=W;px+=16){const py=y+Math.sin(px/46+j)*14;px===0?c.moveTo(px,py):c.lineTo(px,py);}c.stroke();}
   c.globalAlpha=1;c.fillStyle="#ffd36a";for(let j=0;j<30;j++){c.beginPath();c.arc((j*173)%W,(j*257)%H,7,0,7);c.fill();}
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
     c.font="900 68px Inter, Arial";c.fillText(label,W/2,H*0.42);
     c.fillStyle=fg;c.font="900 56px Inter, Arial";c.fillText(sub,W/2,H*0.64);
   }}/>
 </group>);

/* HQ hero: giant oil tanker in a narrow strait, cliffs, sea, rising Brent chart */
const TankerHero=({x=1.6,z=-4.2,t=0,s=1,accent="#2fd46a",tag1="12 SHIPS",tag2="HORMUZ",chipL="BRENT",chipS="+3.2%"}:{x?:number;z?:number;t?:number;s?:number;accent?:string;tag1?:string;tag2?:string;chipL?:string;chipS?:string})=>{
 const yaw=Math.sin(t*0.45)*0.24, bob=Math.sin(t*1.3)*0.09;
 return(<group position={[x,3.7+bob,z]} rotation={[0.02,yaw,Math.sin(t*0.6)*0.015]} scale={[s,s,s]}>
 <Cyl p={[0,-2.95,0.3]} rt={3.1} h={0.06} color="#000000" line={0}/>
 <Glow p={[0,0.6,-1.2]} r={4.2} color={accent} o={0.15}/>
 <CanvasPlane p={[0,0.55,0.4]} s={[5.6,6.4]} px={[840,960]} draw={(c,W,H)=>{
   const sky=c.createLinearGradient(0,0,0,H); sky.addColorStop(0,"#0b2a3a"); sky.addColorStop(0.55,"#0a1e30"); sky.addColorStop(1,"#081826");
   c.fillStyle=sky; c.fillRect(0,0,W,H);
   c.fillStyle="#ffd36a"; c.beginPath(); c.arc(W*0.82,H*0.14,44,0,7); c.fill();
   c.strokeStyle="rgba(255,211,106,0.5)"; c.lineWidth=6; c.beginPath(); c.arc(W*0.82,H*0.14,60,0,7); c.stroke();
   // strait cliffs left/right (fg/bg depth)
   c.fillStyle="#3a2a1c"; c.beginPath(); c.moveTo(0,H*0.2); c.lineTo(W*0.2,H*0.34); c.lineTo(W*0.15,H*0.62); c.lineTo(0,H*0.7); c.closePath(); c.fill();
   c.fillStyle="#4a3624"; c.beginPath(); c.moveTo(W,H*0.16); c.lineTo(W*0.82,H*0.32); c.lineTo(W*0.87,H*0.62); c.lineTo(W,H*0.68); c.closePath(); c.fill();
   c.strokeStyle="rgba(255,211,106,0.45)"; c.lineWidth=4;
   for(let j=0;j<5;j++){c.beginPath();c.moveTo(6,H*(0.3+j*0.08));c.lineTo(W*0.16,H*(0.36+j*0.07));c.stroke();
     c.beginPath();c.moveTo(W-6,H*(0.26+j*0.08));c.lineTo(W*0.85,H*(0.34+j*0.07));c.stroke();}
   // sea with moving waves
   const sea=c.createLinearGradient(0,H*0.6,0,H*0.74); sea.addColorStop(0,"#0e4a66"); sea.addColorStop(1,"#083049");
   c.fillStyle=sea; c.fillRect(0,H*0.6,W,H*0.14);
   c.strokeStyle="rgba(138,232,255,0.75)"; c.lineWidth=5;
   for(let j=0;j<3;j++){c.beginPath();for(let px=0;px<=W;px+=18){const py=H*(0.625+j*0.04)+Math.sin(px/52+t*3+j*2)*7;px===0?c.moveTo(px,py):c.lineTo(px,py);}c.stroke();}
   // giant tanker: hull, deck tanks, bridge, funnel, markings
   const bobY=Math.sin(t*1.6)*8, hy=H*0.52+bobY;
   c.fillStyle="#7a1f1f"; c.beginPath();
   c.moveTo(W*0.16,hy); c.lineTo(W*0.86,hy); c.lineTo(W*0.8,hy+H*0.1); c.lineTo(W*0.24,hy+H*0.1); c.closePath(); c.fill();
   c.strokeStyle="#0b0d1a"; c.lineWidth=6; c.stroke();
   c.fillStyle="#101828"; c.fillRect(W*0.16,hy-14,W*0.7,16);
   c.fillStyle="#ffd36a"; c.font="900 40px Inter, Arial"; c.textAlign="center"; c.textBaseline="middle";
   c.fillText("BRENT CARRIER",W*0.5,hy+H*0.05);
   for(let j=0;j<4;j++){const tx=W*(0.26+j*0.13);
     const tg=c.createLinearGradient(tx,hy-H*0.13,tx,hy); tg.addColorStop(0,"#e8eef4"); tg.addColorStop(1,"#9fb4c4");
     c.fillStyle=tg; c.beginPath(); c.roundRect(tx,hy-H*0.13,W*0.105,H*0.13,18); c.fill();
     c.strokeStyle="#0b0d1a"; c.lineWidth=5; c.stroke();
     c.strokeStyle="rgba(16,24,40,0.5)"; c.lineWidth=4;
     c.beginPath(); c.moveTo(tx+8,hy-H*0.065); c.lineTo(tx+W*0.105-8,hy-H*0.065); c.stroke();}
   c.fillStyle="#f5f7fa"; c.fillRect(W*0.72,hy-H*0.24,W*0.11,H*0.24);
   c.strokeStyle="#0b0d1a"; c.lineWidth=5; c.strokeRect(W*0.72,hy-H*0.24,W*0.11,H*0.24);
   c.fillStyle="#38b6d9"; for(let j=0;j<3;j++) c.fillRect(W*0.735,hy-H*(0.22-j*0.06),W*0.08,H*0.035);
   c.fillStyle="#c9a227"; c.fillRect(W*0.755,hy-H*0.32,W*0.04,H*0.08);
   c.strokeStyle="#0b0d1a"; c.strokeRect(W*0.755,hy-H*0.32,W*0.04,H*0.08);
   // rising Brent chart panel, bottom
   c.fillStyle="#101828"; c.fillRect(W*0.07,H*0.76,W*0.86,H*0.18);
   c.strokeStyle=accent; c.lineWidth=5; c.strokeRect(W*0.07,H*0.76,W*0.86,H*0.18);
   c.strokeStyle="rgba(47,212,106,0.3)"; c.lineWidth=3;
   for(let j=1;j<4;j++){c.beginPath();c.moveTo(W*0.07,H*0.76+j*H*0.045);c.lineTo(W*0.93,H*0.76+j*H*0.045);c.stroke();}
   const pts=[[0.1,0.905],[0.24,0.89],[0.38,0.865],[0.5,0.855],[0.62,0.83],[0.76,0.81],[0.9,0.79]];
   const prog=Math.min(1,0.25+((t*0.14)%1)*0.95);
   c.strokeStyle="#2fd46a"; c.lineWidth=11; c.lineJoin="round"; c.beginPath();
   pts.forEach((p,j)=>{const px=W*p[0],py=H*p[1]; if(j===0)c.moveTo(px,py); else if(j/(pts.length-1)<=prog) c.lineTo(px,py);});
   c.stroke();
   const lp=pts[Math.min(pts.length-1,Math.floor(prog*(pts.length-1)))];
   c.fillStyle="#2fd46a"; c.beginPath(); c.arc(W*lp[0],H*lp[1],15,0,7); c.fill();
   c.strokeStyle="#0b0d1a"; c.lineWidth=5; c.stroke();
   c.fillStyle="#ffd36a"; c.font="900 38px Inter, Arial"; c.fillText("BRENT CRUDE — TUESDAY",W/2,H*0.978);
 }}/>
 <group position={[2.75,2.75,0.9]} rotation={[0,0,Math.sin(t*2.1)*0.12-0.14]}>
   <Box p={[0,0,0]} s={[2.15,1.12,0.1]} color="#b8860b" line={3}/>
   <CanvasPlane p={[0,0,0.07]} s={[2.05,1.02]} px={[410,204]} draw={(c,W,H)=>{
     c.clearRect(0,0,W,H);c.textAlign="center";c.textBaseline="middle";
     c.fillStyle="#ffffff";c.font="900 66px Inter, Arial";c.fillText(tag1,W/2,H*0.36);
     c.fillStyle="#0b0d1a";c.font="900 52px Inter, Arial";c.fillText(tag2,W/2,H*0.75);
   }}/>
 </group>
 <PriceChip x={-3.05} y={2.7} z={0.6} r={0.82} label={chipL} sub={chipS} bg="#0b2a16" fg="#8affb0" t={t} ph={0}/>
 <PriceChip x={2.9} y={-2.25} z={0.7} r={0.74} label="SHIPS" sub="12 ONLY" bg="#2a1f08" fg="#ffd36a" t={t} ph={2.1}/>
 </group>);};

/* S1 hook 0-11.27 */
const K1: Key[] = [{t:0,pos:[0,4.6,18.2],look:[0,4.4,-6],fov:60},{t:3,pos:[-2.6,5.2,16.4],look:[0.4,4.4,-6],fov:58},{t:6.5,pos:[2.2,4.2,15.8],look:[0,4.3,-6],fov:57},{t:11.27,pos:[1.2,4.5,15.4],look:[0,4.3,-6],fov:57}];
const S1=({t}:Ctx)=>{const bK=seg(t,0.95,1.4,Easing.out(Easing.back(1.7)));const cK=seg(t,4.25,4.7,Easing.out(Easing.back(1.7)));const dK=seg(t,8.67,9.12,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K1} impacts={[[0.15,0.1],[1.08,0.09],[4.38,0.09],[8.8,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#0e2a3a" b="#0a1e2c" unit={2.4} w={60} d={56}/><SeaWall accent="#38b6d9"/>
<Box p={[0,6.2,-12.5]} s={[30,12.4,0.4]} color="#0c2233" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="MARKET WIRE — HORMUZ" bg="#101828" fg="#ffd36a" size={118} frame="#c9a227"/>
{t<0.95?<Board p={[0,11.2,-10.6]} w={14.2} bg="#2a1f08" frame="#ffd36a" lines={[{t:"12 SHIPS",s:128,c:"#ffd36a"},{t:"STRAIT OF HORMUZ",s:80,c:"#f5f7fa"}]}/>:null}
{bK>0.02&&t<4.25?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#101828" frame="#ffd36a" lines={[{t:"THAT'S ALL THAT CROSSED",s:72,c:"#f5f7fa"},{t:"IN 24 HOURS",s:96,c:"#ffd36a"}]}/></group>:null}
{cK>0.02&&t<8.67?<group position={[0,11.2,-10.6]} scale={[cK,cK,1]}><Board p={[0,0,0]} w={14.2} bg="#0f1e2a" frame="#38b6d9" lines={[{t:"WINDWARD COUNTED 12",s:80,c:"#8ae8ff"},{t:"10 TRACKING OFF",s:88,c:"#ff5a4c"}]}/></group>:null}
{dK>0.02?<group position={[0,11.2,-10.6]} scale={[dK,dK,1]}><Board p={[0,0,0]} w={14.2} bg="#2a0f14" frame="#e5233a" lines={[{t:"VS ABOUT 88 A DAY",s:88,c:"#ff5a4c"},{t:"BEFORE THE CRISIS",s:80,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#ffd36a" o={0.12}/>
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="HORMUZ 24H" value="12 SHIPS" pct="WINDWARD" up={false}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="NORMAL" value="~88 / DAY" pct="PRE-CRISIS" up={false}/>
<TankerHero x={1.9} t={t} s={1.2}/><Bull p={[-4.5,0,-3.4]} t={t} pose="point" s={0.95}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S2 payoff Brent 11.27-17.63 */
const K2: Key[] = [{t:11.27,pos:[2.2,4.8,17.6],look:[-0.3,4.3,-6],fov:60},{t:14,pos:[-2.4,3.9,15.4],look:[0.3,4.2,-6],fov:57},{t:17.63,pos:[1.4,4.5,15.6],look:[0,4.3,-6],fov:57}];
const S2=({t}:Ctx)=>{const aK=seg(t,11.27,11.72,Easing.out(Easing.back(1.7)));const bK=seg(t,15.06,15.51,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K2} impacts={[[11.4,0.1],[15.19,0.09]]}/><Lights warm="#d8ffd8"/>
<Floor kind="tile" a="#0e2a1a" b="#0a1e12" unit={2.4} w={60} d={52}/><SeaWall accent="#2fd46a"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#0c2416" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="BRENT CRUDE JUMPS" bg="#101828" fg="#ffd36a" size={140} frame="#c9a227"/>
{aK>0.02&&t<15.06?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.2} bg="#0b2a16" frame="#2fd46a" lines={[{t:"BRENT +3.2%",s:104,c:"#2fd46a"},{t:"TO $93.49",s:96,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#101828" frame="#2fd46a" lines={[{t:"TUESDAY U.S. TRADING",s:76,c:"#f5f7fa"},{t:"FIFTH STRAIGHT GAIN",s:80,c:"#2fd46a"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#2fd46a" o={0.1}/>
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="BRENT TUESDAY" value="$93.49" pct="+3.2%" up={true}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="STREAK" value="5TH GAIN" pct="IN A ROW" up={true}/>
<TankerHero x={-1.9} t={t} s={1.2} tag1="+3.2%" tag2="BRENT" chipL="$93.49" chipS="BRENT"/><Bull p={[4.5,0,-3.4]} t={t} pose="thumb" s={0.9}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S3 Houthi claims 17.63-23.25 */
const K3: Key[] = [{t:17.63,pos:[-2.2,4.7,17.6],look:[0.3,4.3,-6],fov:60},{t:20.5,pos:[2.5,5.3,15.6],look:[-0.3,4.4,-6],fov:57},{t:23.25,pos:[1.5,4.6,15.6],look:[0,4.3,-6],fov:57}];
const S3=({t}:Ctx)=>{const aK=seg(t,17.63,18.08,Easing.out(Easing.back(1.7)));const bK=seg(t,20.72,21.17,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K3} impacts={[[17.76,0.1],[20.85,0.1]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#2a1e10" b="#1e150a" unit={2.4} w={60} d={52}/><SeaWall accent="#ffd36a"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#241a0e" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="CLAIMED ATTACKS" bg="#101828" fg="#ffd36a" size={150} frame="#c9a227"/>
{aK>0.02&&t<20.72?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.2} bg="#2a1f08" frame="#ffd36a" lines={[{t:"HOUTHIS CLAIMED",s:88,c:"#ffd36a"},{t:"SAUDI ARAMCO SITES",s:80,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#101828" frame="#ffd36a" lines={[{t:"JAZAN PORT +",s:88,c:"#f5f7fa"},{t:"UTHMANIYAH GAS",s:84,c:"#ffd36a"}]}/></group>:null}
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="HOUTHI CLAIM" value="ARAMCO" pct="CLAIMED" up={false}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="ALSO CLAIMED" value="JAZAN" pct="UTHMANIYAH" up={false}/>
<TankerHero x={1.9} t={t} s={1.2} accent="#ffd36a" tag1="CLAIMED" tag2="HOUTHIS" chipL="ARAMCO" chipS="CLAIM"/><Bull p={[-4.5,0,-3.4]} t={t} pose="point" s={0.9}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S4 IRGC said 23.25-27.05 */
const K4: Key[] = [{t:23.25,pos:[2.0,4.7,17.4],look:[-0.3,4.4,-6],fov:60},{t:25.2,pos:[-2.0,4.2,15.4],look:[0.3,4.4,-6],fov:57},{t:27.05,pos:[0.8,4.5,15.8],look:[0,4.4,-6],fov:57}];
const S4=({t}:Ctx)=>{const aK=seg(t,23.25,23.7,Easing.out(Easing.back(1.7)));const bK=seg(t,24.91,25.36,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K4} impacts={[[23.38,0.09],[25.04,0.09]]}/><Lights warm="#ffd8d8"/>
<Floor kind="tile" a="#2a1214" b="#1e0c0e" unit={2.4} w={60} d={52}/><SeaWall accent="#ff5a4c"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#240e10" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="IRAN'S GUARDS SAID" bg="#101828" fg="#ffd36a" size={140} frame="#c9a227"/>
{aK>0.02&&t<24.91?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.2} bg="#2a0f14" frame="#e5233a" lines={[{t:"REVOLUTIONARY GUARDS",s:76,c:"#f5f7fa"},{t:"SAID...",s:96,c:"#ff5a4c"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#101828" frame="#e5233a" lines={[{t:"FOUR TANKERS BURNED",s:80,c:"#ff5a4c"},{t:"IN HORMUZ",s:96,c:"#f5f7fa"}]}/></group>:null}
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="IRGC SAID" value="4 TANKERS" pct="BURNED" up={false}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="WHERE" value="HORMUZ" pct="CLAIM" up={false}/>
<TankerHero x={-1.9} t={t} s={1.2} accent="#ff5a4c" tag1="4 TANKERS" tag2="IRGC SAID" chipL="HORMUZ" chipS="FIRE?"/><Bull p={[4.5,0,-3.4]} t={t} pose="shrug" s={0.9}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S5 question/NFA 27.05-32.09 - bull small left, NFA board big uncovered */
const K5: Key[] = [{t:27.05,pos:[-1.8,4.7,17.8],look:[0.4,4.5,-6],fov:60},{t:29.5,pos:[0.6,4.4,16.2],look:[0.3,4.6,-6],fov:58},{t:32.09,pos:[0,4.3,15.2],look:[0.3,4.6,-6],fov:57}];
const S5=({t}:Ctx)=>{const qK=seg(t,27.05,27.5,Easing.out(Easing.back(1.7)));const nK=seg(t,29.22,29.62,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K5} impacts={[[27.18,0.08],[29.35,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#1a2740" b="#121e33" unit={2.4} w={60} d={52}/><SeaWall accent="#c9a227"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
{qK>0.02&&t<29.22?<group position={[0.8,11.2,-10.6]} scale={[qK,qK,1]}><Board p={[0,0,0]} w={14.5} bg="#0f1e2a" frame="#38b6d9" lines={[{t:"OIL PANIC,",s:96,c:"#ff5a4c"},{t:"OR OVERREACTION?",s:88,c:"#ffd36a"}]}/></group>:null}
{(qK>0.02&&t<29.22)?<Sign p={[0.8,15.6,-11]} s={[11.0,1.2]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={235} frame="#c9a227"/>:null}
{nK>0.02?<group position={[0,9.4,-9.2]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={15.4} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:104,c:"#ff9a8a"},{t:"ADVICE",s:104,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[-4.55,0,-3.5]} t={t} pose="shrug" s={0.7}/></>);};

const CUTS=[0,11.27,17.63,23.25,27.05,32.09];
export const MwV118: React.FC=()=>{const f=useCurrentFrame(),t=f/FPS;return(
<AbsoluteFill style={{background:"#000"}}><Audio src={staticFile("mix.wav")}/>
<Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1e2c">{(c)=><S1 {...c}/>}</Scene>
<Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1e12" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
<Scene start={CUTS[2]} end={CUTS[3]} bg="#1e150a" trans="flash">{(c)=><S3 {...c}/>}</Scene>
<Scene start={CUTS[3]} end={CUTS[4]} bg="#1e0c0e" trans="whip">{(c)=><S4 {...c}/>}</Scene>
<Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="zoom">{(c)=><S5 {...c}/>}</Scene>
<Grade t={t} shaft={false} tint={t<11.27?"rgba(255,200,110,.06)":t<17.63?"rgba(80,255,140,.05)":t<23.25?"rgba(255,200,110,.06)":"rgba(255,90,76,.06)"}/>
<Captions/></AbsoluteFill>);};
