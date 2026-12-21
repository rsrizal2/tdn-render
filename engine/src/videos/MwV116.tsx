// Market Wire #116 - Alphabet +2.6% late Mon Dec 21 (StockAnalysis 15:29 EST +2.59% $289.80; Finnhub 15:27 $289.82) on Gemini Helium (released Fri Dec 18, >40% fewer output tokens, coding -20-30% Google claim; independent test reportedly matched top rival at ~1/3 cost/task); rebound from 52w low $259 Dec 16, ~+10% 4 sessions. Bull host, NFA uncovered. 880 frames 29.32s.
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

/* HQ hero: giant Gemini-style sparkle star over a rising price chart, token coins, orbiting chips, deal tag */
const SparkHero=({x=1.6,z=-4.2,t=0,s=1,accent="#8ae8ff",tag1="+2.6%",tag2="ALPHABET",chipL="GEMINI",chipS="HELIUM"}:{x?:number;z?:number;t?:number;s?:number;accent?:string;tag1?:string;tag2?:string;chipL?:string;chipS?:string})=>{
 const yaw=Math.sin(t*0.45)*0.26, bob=Math.sin(t*1.4)*0.08;
 return(<group position={[x,3.0+bob,z]} rotation={[0.02,yaw,Math.sin(t*0.6)*0.015]} scale={[s,s,s]}>
 <Cyl p={[0,-2.95,0.3]} rt={3.1} h={0.06} color="#000000" line={0}/>
 <Glow p={[0,0.6,-1.2]} r={4.2} color={accent} o={0.16}/>
 <CanvasPlane p={[0,0.55,0.4]} s={[5.6,6.4]} px={[840,960]} draw={(c,W,H)=>{
   const sky=c.createLinearGradient(0,0,0,H); sky.addColorStop(0,"#1a1440"); sky.addColorStop(0.65,"#141033"); sky.addColorStop(1,"#0d0a26");
   c.fillStyle=sky; c.fillRect(0,0,W,H);
   c.fillStyle="#cfe9ff"; for(let j=0;j<46;j++){c.globalAlpha=0.35+0.4*Math.abs(Math.sin(t*1.7+j));c.beginPath();c.arc((j*197)%W,(j*131)%(H*0.72),3,0,7);c.fill();} c.globalAlpha=1;
   // token stream: coins shrinking left-to-right (fewer output tokens)
   for(let j=0;j<9;j++){const ph=((t*0.22+j/9)%1);const cx=W*0.08+ph*W*0.84;const cy=H*0.16+Math.sin(t*2+j*1.3)*10;const rr=30-ph*19;
     c.fillStyle="#ffd36a";c.globalAlpha=1-ph*0.35;c.beginPath();c.arc(cx,cy,rr,0,7);c.fill();
     c.strokeStyle="#14141f";c.lineWidth=5;c.stroke();
     c.fillStyle="#14141f";c.font=`900 ${Math.max(14,rr)}px Inter, Arial`;c.textAlign="center";c.textBaseline="middle";c.fillText("T",cx,cy+1);}
   c.globalAlpha=1;
   // giant four-point sparkle, pulsing, blue-violet gradient
   const cx=W/2, cy=H*0.44, R=H*0.27*(1+Math.sin(t*2.2)*0.035), r=R*0.16;
   const g=c.createLinearGradient(cx-R,cy-R,cx+R,cy+R);
   g.addColorStop(0,"#8ae8ff"); g.addColorStop(0.5,"#5a7bff"); g.addColorStop(1,"#b45aff");
   c.fillStyle=g; c.beginPath();
   c.moveTo(cx,cy-R); c.quadraticCurveTo(cx+r,cy-r,cx+R,cy); c.quadraticCurveTo(cx+r,cy+r,cx,cy+R);
   c.quadraticCurveTo(cx-r,cy+r,cx-R,cy); c.quadraticCurveTo(cx-r,cy-r,cx,cy-R); c.closePath(); c.fill();
   c.strokeStyle="#0b0d1a"; c.lineWidth=7; c.stroke();
   c.fillStyle="rgba(255,255,255,0.85)"; c.beginPath(); c.arc(cx,cy,R*0.09,0,7); c.fill();
   // orbiting small sparkles
   for(let j=0;j<3;j++){const a=t*0.9+j*2.09;const ox=cx+Math.cos(a)*R*1.25, oy=cy+Math.sin(a)*R*0.72, oR=34+Math.sin(t*3+j)*7;
     c.fillStyle="#ffd36a";c.beginPath();
     c.moveTo(ox,oy-oR);c.quadraticCurveTo(ox+6,oy-6,ox+oR,oy);c.quadraticCurveTo(ox+6,oy+6,ox,oy+oR);
     c.quadraticCurveTo(ox-6,oy+6,ox-oR,oy);c.quadraticCurveTo(ox-6,oy-6,ox,oy-oR);c.closePath();c.fill();
     c.strokeStyle="#14141f";c.lineWidth=4;c.stroke();}
   // rising price chart panel, bottom
   c.fillStyle="#101828"; c.fillRect(W*0.07,H*0.74,W*0.86,H*0.2);
   c.strokeStyle=accent; c.lineWidth=5; c.strokeRect(W*0.07,H*0.74,W*0.86,H*0.2);
   c.strokeStyle="rgba(138,232,255,0.3)"; c.lineWidth=3;
   for(let j=1;j<4;j++){c.beginPath();c.moveTo(W*0.07,H*0.74+j*H*0.05);c.lineTo(W*0.93,H*0.74+j*H*0.05);c.stroke();}
   const pts=[[0.1,0.9],[0.24,0.925],[0.38,0.905],[0.5,0.885],[0.62,0.845],[0.76,0.815],[0.9,0.775]];
   const prog=Math.min(1,0.25+((t*0.14)%1)*0.95);
   c.strokeStyle="#2fd46a"; c.lineWidth=11; c.lineJoin="round"; c.beginPath();
   pts.forEach((p,j)=>{const px=W*p[0],py=H*p[1]; if(j===0)c.moveTo(px,py); else if(j/ (pts.length-1)<=prog) c.lineTo(px,py);});
   c.stroke();
   const lp=pts[Math.min(pts.length-1,Math.floor(prog*(pts.length-1)))];
   c.fillStyle="#2fd46a"; c.beginPath(); c.arc(W*lp[0],H*lp[1],15,0,7); c.fill();
   c.strokeStyle="#0b0d1a"; c.lineWidth=5; c.stroke();
   c.fillStyle="#ffd36a"; c.font="900 38px Inter, Arial"; c.textAlign="center"; c.fillText("GOOGL — LATE MONDAY",W/2,H*0.985);
 }}/>
 <group position={[2.75,2.75,0.9]} rotation={[0,0,Math.sin(t*2.1)*0.12-0.14]}>
   <Box p={[0,0,0]} s={[2.0,1.12,0.1]} color="#2fd46a" line={3}/>
   <CanvasPlane p={[0,0,0.07]} s={[1.9,1.02]} px={[380,204]} draw={(c,W,H)=>{
     c.clearRect(0,0,W,H);c.textAlign="center";c.textBaseline="middle";
     c.fillStyle="#0b0d1a";c.font="900 72px Inter, Arial";c.fillText(tag1,W/2,H*0.36);
     c.fillStyle="#0f5132";c.font="900 52px Inter, Arial";c.fillText(tag2,W/2,H*0.75);
   }}/>
 </group>
 <PriceChip x={-3.05} y={2.7} z={0.6} r={0.82} label={chipL} sub={chipS} bg="#141033" fg="#8ae8ff" t={t} ph={0}/>
 <PriceChip x={2.9} y={-2.25} z={0.7} r={0.74} label="TOKENS" sub="-40%" bg="#0f5132" fg="#b6ffd2" t={t} ph={2.1}/>
 </group>);};

/* S1 hook 0-5.16 */
const K1: Key[] = [{t:0,pos:[0,4.6,18.2],look:[0,4.4,-6],fov:60},{t:2.2,pos:[-2.6,5.2,16.4],look:[0.4,4.4,-6],fov:58},{t:5.16,pos:[1.6,4.3,15.6],look:[0,4.3,-6],fov:57}];
const S1=({t}:Ctx)=>{const bK=seg(t,1.3,1.75,Easing.out(Easing.back(1.7)));const cK=seg(t,3.21,3.66,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K1} impacts={[[0.15,0.1],[1.43,0.09],[3.34,0.09]]}/><Lights warm="#d8e9ff"/>
<Floor kind="tile" a="#141a38" b="#0e1229" unit={2.4} w={60} d={56}/><CircuitWall accent="#8ae8ff"/>
<Box p={[0,6.2,-12.5]} s={[30,12.4,0.4]} color="#121638" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="MARKET WIRE — ALPHABET" bg="#101828" fg="#ffd36a" size={132} frame="#c9a227"/>
{t<1.3?<Board p={[0,11.2,-10.6]} w={14.2} bg="#0b2a16" frame="#2fd46a" lines={[{t:"+2.6%",s:118,c:"#2fd46a"},{t:"ALPHABET JUMPS",s:80,c:"#f5f7fa"}]}/>:null}
{bK>0.02&&t<3.21?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#101828" frame="#2fd46a" lines={[{t:"LATE MONDAY",s:88,c:"#2fd46a"},{t:"WALL STREET CHEERS",s:76,c:"#f5f7fa"}]}/></group>:null}
{cK>0.02?<group position={[0,11.2,-10.6]} scale={[cK,cK,1]}><Board p={[0,0,0]} w={14.2} bg="#141033" frame="#8ae8ff" lines={[{t:"GEMINI HELIUM",s:96,c:"#8ae8ff"},{t:"GOOGLE'S NEW MODEL",s:76,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#8ae8ff" o={0.12}/>
<Tile p={[-4.3,7.4,-8.6]} w={3.3} label="ALPHABET LATE MON" value="+2.6%" pct="DEC 21" up={true}/>
<Tile p={[4.3,7.4,-8.6]} w={3.3} label="GEMINI HELIUM" value="NEW MODEL" pct="FRIDAY" up={true}/>
<SparkHero x={1.9} t={t} s={1.32} accent="#8ae8ff"/><Bull p={[-4.5,0,-3.4]} t={t} pose="point" s={0.95}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S2 cheaper model 5.16-12.56 */
const K2: Key[] = [{t:5.16,pos:[2.2,4.8,17.6],look:[-0.3,4.3,-6],fov:60},{t:8.6,pos:[-2.4,3.9,15.4],look:[0.3,4.2,-6],fov:57},{t:12.56,pos:[1.4,4.5,15.6],look:[0,4.3,-6],fov:57}];
const S2=({t}:Ctx)=>{const aK=seg(t,5.16,5.61,Easing.out(Easing.back(1.7)));const bK=seg(t,9.48,9.93,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K2} impacts={[[5.29,0.1],[9.61,0.09]]}/><Lights warm="#d8ffe2"/>
<Floor kind="tile" a="#10241a" b="#0a1a12" unit={2.4} w={60} d={52}/><CircuitWall accent="#2fd46a"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#0e2016" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="RELEASED FRIDAY" bg="#101828" fg="#ffd36a" size={150} frame="#c9a227"/>
{aK>0.02&&t<9.48?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.2} bg="#0b2a16" frame="#2fd46a" lines={[{t:"OVER 40% FEWER",s:88,c:"#2fd46a"},{t:"OUTPUT TOKENS",s:88,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#101828" frame="#2fd46a" lines={[{t:"CODING COSTS",s:88,c:"#f5f7fa"},{t:"-20% TO -30%",s:96,c:"#2fd46a"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#2fd46a" o={0.1}/>
<Tile p={[-4.3,7.4,-8.6]} w={3.3} label="OUTPUT TOKENS" value="-40%+" pct="REPORTED" up={true}/>
<Tile p={[4.3,7.4,-8.6]} w={3.3} label="CODING COST" value="-20-30%" pct="GOOGLE SAYS" up={true}/>
<SparkHero x={-1.9} t={t} s={1.32} accent="#2fd46a" tag1="-40%" tag2="TOKENS" chipL="CODING" chipS="-20-30%"/><Bull p={[4.5,0,-3.4]} t={t} pose="thumb" s={0.9}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S3 payoff: matched rival at 1/3 cost 12.56-17.32 */
const K3: Key[] = [{t:12.56,pos:[-2.2,4.7,17.6],look:[0.3,4.3,-6],fov:60},{t:15.0,pos:[2.5,5.3,15.6],look:[-0.3,4.4,-6],fov:57},{t:17.32,pos:[1.5,4.6,15.6],look:[0,4.3,-6],fov:57}];
const S3=({t}:Ctx)=>{const aK=seg(t,12.56,13.01,Easing.out(Easing.back(1.7)));const bK=seg(t,15.4,15.85,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K3} impacts={[[12.69,0.1],[15.53,0.1]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#241c10" b="#1a140a" unit={2.4} w={60} d={52}/><CircuitWall accent="#ffd36a"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#20180e" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="INDEPENDENT TEST" bg="#101828" fg="#ffd36a" size={150} frame="#c9a227"/>
{aK>0.02&&t<15.4?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.2} bg="#2a1f08" frame="#ffd36a" lines={[{t:"MATCHED A TOP",s:88,c:"#ffd36a"},{t:"RIVAL MODEL",s:88,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#0b2a16" frame="#2fd46a" lines={[{t:"AT ONE THIRD",s:96,c:"#2fd46a"},{t:"THE COST PER TASK",s:80,c:"#f5f7fa"}]}/></group>:null}
<Tile p={[-4.3,7.4,-8.6]} w={3.3} label="BENCHMARK" value="MATCHED" pct="TOP RIVAL" up={true}/>
<Tile p={[4.3,7.4,-8.6]} w={3.3} label="COST PER TASK" value="1/3" pct="REPORTED" up={true}/>
<SparkHero x={1.9} t={t} s={1.32} accent="#ffd36a" tag1="1/3 COST" tag2="PER TASK" chipL="MATCHED" chipS="TOP RIVAL"/><Bull p={[-4.5,0,-3.4]} t={t} pose="point" s={0.9}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S4 rebound from $259 low 17.32-24.01 */
const K4: Key[] = [{t:17.32,pos:[2.0,4.7,17.4],look:[-0.3,4.4,-6],fov:60},{t:20.6,pos:[-2.0,4.2,15.4],look:[0.3,4.4,-6],fov:57},{t:24.01,pos:[0.8,4.5,15.8],look:[0,4.4,-6],fov:57}];
const S4=({t}:Ctx)=>{const aK=seg(t,17.32,17.77,Easing.out(Easing.back(1.7)));const bK=seg(t,21.3,21.75,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K4} impacts={[[17.45,0.09],[21.43,0.09]]}/><Lights warm="#d8e9ff"/>
<Floor kind="tile" a="#101c2a" b="#0a1420" unit={2.4} w={60} d={52}/><CircuitWall accent="#38b6d9"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#0e1a28" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="FROM THE LOWS" bg="#101828" fg="#ffd36a" size={160} frame="#c9a227"/>
{aK>0.02&&t<21.3?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.2} bg="#2a0f14" frame="#e5233a" lines={[{t:"52-WEEK LOW $259",s:84,c:"#ff5a4c"},{t:"TOUCHED LAST WEEK",s:80,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#0b2a16" frame="#2fd46a" lines={[{t:"ROUGHLY +10%",s:96,c:"#2fd46a"},{t:"IN FOUR SESSIONS",s:84,c:"#f5f7fa"}]}/></group>:null}
<Tile p={[-4.3,7.4,-8.6]} w={3.3} label="52-WEEK LOW" value="$259" pct="LAST WEEK" up={false}/>
<Tile p={[4.3,7.4,-8.6]} w={3.3} label="FOUR SESSIONS" value="~+10%" pct="REBOUND" up={true}/>
<SparkHero x={-1.9} t={t} s={1.32} accent="#38b6d9" tag1="~+10%" tag2="4 SESSIONS" chipL="$259" chipS="52W LOW"/><Bull p={[4.5,0,-3.4]} t={t} pose="thumb" s={0.9}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S5 question/NFA 24.01-29.32 - bull small left, NFA board big uncovered */
const K5: Key[] = [{t:24.01,pos:[-1.8,4.7,17.8],look:[0.4,4.5,-6],fov:60},{t:26.4,pos:[0.6,4.4,16.2],look:[0.3,4.6,-6],fov:58},{t:29.32,pos:[0,4.3,15.2],look:[0.3,4.6,-6],fov:57}];
const S5=({t}:Ctx)=>{const qK=seg(t,24.01,24.46,Easing.out(Easing.back(1.7)));const nK=seg(t,26.47,26.87,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K5} impacts={[[24.14,0.08],[26.59,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#1a2740" b="#121e33" unit={2.4} w={60} d={52}/><CircuitWall accent="#c9a227"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
{qK>0.02&&t<26.47?<group position={[0.8,11.2,-10.6]} scale={[qK,qK,1]}><Board p={[0,0,0]} w={14.5} bg="#0f1e2a" frame="#38b6d9" lines={[{t:"CHEAPER AI,",s:96,c:"#2fd46a"},{t:"OR DEAD-CAT BOUNCE?",s:80,c:"#ff9a3c"}]}/></group>:null}
{(qK>0.02&&t<26.47)?<Sign p={[0.8,15.6,-11]} s={[11.0,1.2]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={235} frame="#c9a227"/>:null}
{nK>0.02?<group position={[0,9.4,-9.2]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={15.4} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:104,c:"#ff9a8a"},{t:"ADVICE",s:104,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[-4.55,0,-3.5]} t={t} pose="shrug" s={0.7}/></>);};

const CUTS=[0,5.16,12.56,17.32,24.01,29.32];
export const MwV116: React.FC=()=>{const f=useCurrentFrame(),t=f/FPS;return(
<AbsoluteFill style={{background:"#000"}}><Audio src={staticFile("mix.wav")}/>
<Scene first start={CUTS[0]} end={CUTS[1]} bg="#0d0a26">{(c)=><S1 {...c}/>}</Scene>
<Scene start={CUTS[1]} end={CUTS[2]} bg="#081a10" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
<Scene start={CUTS[2]} end={CUTS[3]} bg="#1a140a" trans="flash">{(c)=><S3 {...c}/>}</Scene>
<Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1420" trans="whip">{(c)=><S4 {...c}/>}</Scene>
<Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="zoom">{(c)=><S5 {...c}/>}</Scene>
<Grade t={t} shaft={false} tint={t<5.16?"rgba(138,232,255,.06)":t<12.56?"rgba(80,255,140,.06)":t<17.32?"rgba(255,200,110,.06)":"rgba(80,180,255,.05)"}/>
<Captions/></AbsoluteFill>);};
