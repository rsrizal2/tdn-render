// Market Wire #128 - Strategy (MSTR) +23% in 5 sessions near $66 Christmas Eve, off $51.65 low Dec 16, still -56% YTD from $197 high, 855k BTC bought ~$64B worth ~$41B (Finnhub/MarketsDaily/TrendSpider). Bull host, NFA uncovered. 877 frames 29.22s.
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
    for (const l of lines) { let s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; while (c.measureText(l.t).width > W - 48 && s > 28) { s -= 4; c.font = `900 ${s}px Inter, Arial`; } c.fillText(l.t, W / 2, y + (l.s ?? 92) / 2); y += l.s ?? 92; }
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


/* HQ hero: giant MSTR price-chart tower, plunge 197 -> 51.65, bounce to 66, orange coin */
const ChartHero=({x=1.6,z=-4.2,t=0,s=1,accent="#2fd46a",tag1="+23%",tag2="5 SESSIONS",chipL="$66",chipS="MSTR",chip2L="$51.65",chip2S="LOW"}:{x?:number;z?:number;t?:number;s?:number;accent?:string;tag1?:string;tag2?:string;chipL?:string;chipS?:string;chip2L?:string;chip2S?:string})=>{
 const yaw=Math.sin(t*0.45)*0.24, bob=Math.sin(t*1.4)*0.08;
 return(<group position={[x,3.7+bob,z]} rotation={[0.02,yaw,Math.sin(t*0.6)*0.015]} scale={[s,s,s]}>
 <Cyl p={[0,-2.95,0.3]} rt={3.1} h={0.06} color="#000000" line={0}/>
 <Glow p={[0,0.6,-1.2]} r={4.2} color={accent} o={0.16}/>
 <CanvasPlane p={[0,0.55,0.4]} s={[5.6,6.4]} px={[840,960]} draw={(c,W,H)=>{
   const sky=c.createLinearGradient(0,0,0,H); sky.addColorStop(0,"#07140d"); sky.addColorStop(0.6,"#0a1a12"); sky.addColorStop(1,"#140f06");
   c.fillStyle=sky; c.fillRect(0,0,W,H);
   c.fillStyle="#ffd36a"; for(let j=0;j<36;j++){c.globalAlpha=0.3+0.45*Math.abs(Math.sin(t*1.7+j));c.beginPath();c.arc((j*197)%W,(j*131)%(H*0.42),4,0,7);c.fill();} c.globalAlpha=1;
   // grid
   c.strokeStyle="rgba(120,220,160,0.22)"; c.lineWidth=3;
   for(let j=1;j<6;j++){c.beginPath();c.moveTo(W*0.08,H*0.16+j*H*0.11);c.lineTo(W*0.92,H*0.16+j*H*0.11);c.stroke();}
   for(let j=1;j<5;j++){c.beginPath();c.moveTo(W*0.08+j*W*0.17,H*0.16);c.lineTo(W*0.08+j*W*0.17,H*0.82);c.stroke();}
   // candlesticks background
   for(let j=0;j<12;j++){const cx=W*0.12+j*W*0.068, base=H*0.3+((j*137)%220), up=j%3!==1;
     c.fillStyle=up?"rgba(47,212,106,0.5)":"rgba(229,35,58,0.5)";
     c.fillRect(cx-13,base,26,90+((j*71)%70)); c.fillRect(cx-3,base-34,6,180);}
   // price line: 197 peak, plunge to 51.65, bounce to 66 (animated draw)
   const pts:[number,number][]=[[0.10,0.24],[0.24,0.30],[0.38,0.44],[0.52,0.58],[0.64,0.70],[0.74,0.78],[0.84,0.70],[0.92,0.64]];
   const prog=0.55+0.45*Math.abs(Math.sin(t*0.55));
   c.strokeStyle="#ff5a4c"; c.lineWidth=15; c.lineJoin="round"; c.beginPath();
   pts.slice(0,6).forEach((p,i)=>{const px=p[0]*W,py=p[1]*H; i===0?c.moveTo(px,py):c.lineTo(px,py);}); c.stroke();
   c.strokeStyle="#2fd46a"; c.beginPath();
   const bx=pts[5][0]*W, by=pts[5][1]*H; c.moveTo(bx,by);
   c.lineTo(bx+(pts[6][0]*W-bx)*prog, by+(pts[6][1]*H-by)*prog);
   if(prog>0.7) c.lineTo(pts[6][0]*W+(pts[7][0]*W-pts[6][0]*W)*(prog-0.7)/0.3, pts[6][1]*H+(pts[7][1]*H-pts[6][1]*H)*(prog-0.7)/0.3);
   c.stroke();
   // markers
   const mark=(fx:number,fy:number,txt:string,col:string,dy:number)=>{c.fillStyle=col;c.beginPath();c.arc(fx*W,fy*H,15,0,7);c.fill();c.strokeStyle="#0b0d1a";c.lineWidth=5;c.stroke();
     c.fillStyle=col;c.font="900 46px Inter, Arial";c.textAlign="center";c.textBaseline="middle";c.fillText(txt,fx*W,fy*H+dy);};
   mark(0.10,0.24,"$197","#ff9a8a",-52); mark(0.74,0.78,"$51.65","#ff5a4c",58); mark(0.92,0.64,"$66","#2fd46a",-54);
   // giant coin top-left
   const cx=W*0.24, cy=H*0.115, R=H*0.085*(1+Math.sin(t*2.2)*0.02);
   const g=c.createRadialGradient(cx-R*0.35,cy-R*0.4,R*0.1,cx,cy,R);
   g.addColorStop(0,"#ffe9a8"); g.addColorStop(0.55,"#f7931a"); g.addColorStop(1,"#9a5200");
   c.fillStyle=g; c.beginPath(); c.arc(cx,cy,R,0,7); c.fill();
   c.strokeStyle="#0b0d1a"; c.lineWidth=8; c.stroke();
   c.strokeStyle="rgba(90,45,0,0.75)"; c.lineWidth=5; c.beginPath(); c.arc(cx,cy,R*0.82,0,7); c.stroke();
   c.fillStyle="#ffffff"; c.font="900 104px Inter, Arial"; c.textAlign="center"; c.textBaseline="middle"; c.fillText("B",cx,cy+6);
   c.fillStyle="#f5f7fa"; c.font="900 92px Inter, Arial"; c.fillText("MSTR",W*0.64,H*0.115);
   c.fillStyle="#8ae8ff"; c.font="900 38px Inter, Arial"; c.fillText("STRATEGY - EX MICROSTRATEGY",W*0.64,H*0.175);
   // base strip
   c.fillStyle="#0b1220"; c.fillRect(0,H*0.9,W,H*0.1);
   c.fillStyle="#ffd36a"; c.font="900 42px Inter, Arial"; c.fillText("CORPORATE BITCOIN BET",W/2,H*0.95);
 }}/>
 <group position={[2.75,2.75,0.9]} rotation={[0,0,Math.sin(t*2.1)*0.12-0.14]}>
   <Box p={[0,0,0]} s={[2.0,1.12,0.1]} color={accent} line={3}/>
   <CanvasPlane p={[0,0,0.07]} s={[1.9,1.02]} px={[380,204]} draw={(c,W,H)=>{
     c.clearRect(0,0,W,H);c.textAlign="center";c.textBaseline="middle";
     c.fillStyle="#ffffff";c.font="900 58px Inter, Arial";c.fillText(tag1,W/2,H*0.36);
     c.fillStyle="#0b0d1a";c.font="900 46px Inter, Arial";c.fillText(tag2,W/2,H*0.75);
   }}/>
 </group>
 <PriceChip x={-3.05} y={2.7} z={0.6} r={0.82} label={chipL} sub={chipS} bg="#07140d" fg="#2fd46a" t={t} ph={0}/>
 <PriceChip x={2.9} y={-2.25} z={0.7} r={0.74} label={chip2L} sub={chip2S} bg="#1a0f06" fg="#ffb36a" t={t} ph={2.1}/>
 </group>);};

/* S1 hook 0-10.18 */
const K1: Key[] = [{t:0,pos:[0,4.6,18.2],look:[0,4.4,-6],fov:60},{t:3.4,pos:[-2.6,5.2,16.4],look:[0.4,4.4,-6],fov:58},{t:6.8,pos:[2.2,4.2,15.8],look:[0,4.3,-6],fov:57},{t:10.18,pos:[1.2,4.5,15.4],look:[0,4.3,-6],fov:57}];
const S1=({t}:Ctx)=>{const bK=seg(t,3.36,3.81,Easing.out(Easing.back(1.7)));const cK=seg(t,7.43,7.88,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K1} impacts={[[0.15,0.1],[1.43,0.1],[7.56,0.09]]}/><Lights warm="#eafff0"/>
<Floor kind="tile" a="#0c2016" b="#08170f" unit={2.4} w={60} d={56}/><CircuitWall accent="#2fd46a"/>
<Box p={[0,6.2,-12.5]} s={[30,12.4,0.4]} color="#0a1a10" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="MARKET WIRE - STRATEGY MSTR" bg="#101828" fg="#ffd36a" size={110} frame="#2fd46a"/>
{t<3.36?<Board p={[0,11.2,-10.6]} w={14.2} bg="#0a2414" frame="#2fd46a" lines={[{t:"+23% IN 5 SESSIONS",s:92,c:"#2fd46a"},{t:"STRATEGY STOCK JUMPS",s:76,c:"#f5f7fa"}]}/>:null}
{bK>0.02&&t<7.43?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#101828" frame="#ffd36a" lines={[{t:"MSTR NEAR $66",s:96,c:"#ffd36a"},{t:"CHRISTMAS EVE BOUNCE",s:72,c:"#f5f7fa"}]}/></group>:null}
{cK>0.02?<group position={[0,11.2,-10.6]} scale={[cK,cK,1]}><Board p={[0,0,0]} w={14.2} bg="#2a0f14" frame="#e5233a" lines={[{t:"OFF $51.65 LOW",s:96,c:"#ff5a4c"},{t:"52-WEEK LOW DEC 16",s:72,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#2fd46a" o={0.12}/>
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="MSTR" value="$66" pct="+23% 5 SESSIONS" up={true}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="52W LOW" value="$51.65" pct="DEC 16" up={false}/>
<ChartHero x={1.9} t={t} s={1.2} accent="#2fd46a" tag1="+23%" tag2="5 SESSIONS" chipL="$66" chipS="MSTR" chip2L="$51.65" chip2S="LOW"/><Bull p={[-4.5,0,-3.4]} t={t} pose="point" s={0.95}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S2 brutal year 10.18-16.72 */
const K2: Key[] = [{t:10.18,pos:[2.2,4.8,17.6],look:[-0.3,4.3,-6],fov:60},{t:13.4,pos:[-2.4,3.9,15.4],look:[0.3,4.2,-6],fov:57},{t:16.72,pos:[1.4,4.5,15.6],look:[0,4.3,-6],fov:57}];
const S2=({t}:Ctx)=>{const aK=seg(t,10.18,10.63,Easing.out(Easing.back(1.7)));const bK=seg(t,14.9,15.35,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K2} impacts={[[10.31,0.1],[15.03,0.09]]}/><Lights warm="#ffe0e0"/>
<Floor kind="tile" a="#2a0c14" b="#1c0810" unit={2.4} w={60} d={52}/><CircuitWall accent="#e5233a"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#200a12" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="BUT THE YEAR WAS BRUTAL" bg="#101828" fg="#ffd36a" size={125} frame="#e5233a"/>
{aK>0.02&&t<14.9?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.2} bg="#2a0f14" frame="#e5233a" lines={[{t:"STILL -56% THIS YEAR",s:84,c:"#ff5a4c"},{t:"DESPITE THE BOUNCE",s:76,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#101828" frame="#e5233a" lines={[{t:"FROM $197 HIGH",s:96,c:"#ff5a4c"},{t:"52-WEEK PEAK",s:80,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#e5233a" o={0.12}/>
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="YEAR TO DATE" value="-56%" pct="BRUTAL" up={false}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="52W HIGH" value="$197" pct="PEAK" up={false}/>
<ChartHero x={-1.9} t={t} s={1.2} accent="#e5233a" tag1="-56%" tag2="THIS YEAR" chipL="$197" chipS="HIGH" chip2L="$66" chip2S="NOW"/><Bull p={[4.5,0,-3.4]} t={t} pose="down" s={0.9}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S3 payoff holdings 16.72-24.35 */
const K3: Key[] = [{t:16.72,pos:[-2.2,4.7,17.6],look:[0.3,4.3,-6],fov:60},{t:20.4,pos:[2.5,5.3,15.6],look:[-0.3,4.4,-6],fov:57},{t:24.35,pos:[1.5,4.6,15.6],look:[0,4.3,-6],fov:57}];
const S3=({t}:Ctx)=>{const aK=seg(t,16.72,17.17,Easing.out(Easing.back(1.7)));const bK=seg(t,22.29,22.74,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K3} impacts={[[16.85,0.1],[22.42,0.1]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#241c10" b="#1a140a" unit={2.4} w={60} d={52}/><CircuitWall accent="#f7931a"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#20180e" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="THE CORPORATE BITCOIN BET" bg="#101828" fg="#ffd36a" size={120} frame="#f7931a"/>
{aK>0.02&&t<22.29?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.2} bg="#241406" frame="#f7931a" lines={[{t:"855,000 BITCOIN",s:96,c:"#ffb36a"},{t:"BOUGHT FOR ABOUT $64B",s:68,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#2a0f14" frame="#e5233a" lines={[{t:"WORTH ABOUT $41B",s:88,c:"#ff5a4c"},{t:"TODAY",s:88,c:"#f5f7fa"}]}/></group>:null}
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="BITCOIN HELD" value="855K" pct="8-WEEK BUY STREAK" up={true}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="COST VS VALUE" value="$64B>$41B" pct="UNDERWATER" up={false}/>
<ChartHero x={1.9} t={t} s={1.2} accent="#f7931a" tag1="855K BTC" tag2="HELD" chipL="$64B" chipS="COST" chip2L="$41B" chip2S="VALUE"/><Bull p={[-4.5,0,-3.4]} t={t} pose="point" s={0.9}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S4 question 24.35-26.41 */
const K4: Key[] = [{t:24.35,pos:[2.0,4.7,17.4],look:[-0.3,4.4,-6],fov:60},{t:25.4,pos:[-1.6,4.2,15.6],look:[0.3,4.4,-6],fov:57},{t:26.41,pos:[0.8,4.5,15.8],look:[0,4.4,-6],fov:57}];
const S4=({t}:Ctx)=>{const aK=seg(t,24.35,24.8,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K4} impacts={[[24.48,0.09]]}/><Lights warm="#d8e9ff"/>
<Floor kind="tile" a="#101c2a" b="#0a1420" unit={2.4} w={60} d={52}/><CircuitWall accent="#38b6d9"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#0e1a28" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="BOUNCE OR DEAD CAT?" bg="#101828" fg="#ffd36a" size={140} frame="#38b6d9"/>
{aK>0.02?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.2} bg="#0f1e2a" frame="#38b6d9" lines={[{t:"SHARP BOUNCE,",s:96,c:"#2fd46a"},{t:"OR DEAD-CAT RALLY?",s:84,c:"#ff9a8a"}]}/></group>:null}
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="BULLS" value="+23%" pct="BOUNCE" up={true}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="BEARS" value="-56%" pct="DEAD CAT?" up={false}/>
<ChartHero x={-1.9} t={t} s={1.2} accent="#38b6d9" tag1="BOUNCE" tag2="OR DEAD CAT?" chipL="+23%" chipS="5 SESSIONS" chip2L="-56%" chip2S="YEAR"/><Bull p={[4.5,0,-3.4]} t={t} pose="shrug" s={0.9}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S5 NFA 26.41-29.22 - bull small left, NFA board big uncovered */
const K5: Key[] = [{t:26.41,pos:[-1.8,4.7,17.8],look:[0.4,4.5,-6],fov:60},{t:27.9,pos:[0.6,4.4,16.2],look:[0.3,4.6,-6],fov:58},{t:29.22,pos:[0,4.3,15.2],look:[0.3,4.6,-6],fov:57}];
const S5=({t}:Ctx)=>{const nK=seg(t,26.41,26.81,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K5} impacts={[[26.54,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#1a2740" b="#121e33" unit={2.4} w={60} d={52}/><CircuitWall accent="#c9a227"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
{nK>0.02?<group position={[0,9.4,-9.2]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={15.4} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:104,c:"#ff9a8a"},{t:"ADVICE",s:104,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[-4.55,0,-3.5]} t={t} pose="shrug" s={0.7}/></>);};

const CUTS=[0,10.18,16.72,24.35,26.41,29.22];
export const MwV128: React.FC=()=>{const f=useCurrentFrame(),t=f/FPS;return(
<AbsoluteFill style={{background:"#000"}}><Audio src={staticFile("mix.wav")}/>
<Scene first start={CUTS[0]} end={CUTS[1]} bg="#08170f">{(c)=><S1 {...c}/>}</Scene>
<Scene start={CUTS[1]} end={CUTS[2]} bg="#1c0810" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
<Scene start={CUTS[2]} end={CUTS[3]} bg="#1a140a" trans="flash">{(c)=><S3 {...c}/>}</Scene>
<Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1420" trans="whip">{(c)=><S4 {...c}/>}</Scene>
<Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="zoom">{(c)=><S5 {...c}/>}</Scene>
<Grade t={t} shaft={false} tint={t<10.18?"rgba(47,212,106,.05)":t<16.72?"rgba(229,35,58,.05)":"rgba(247,147,26,.05)"}/>
<Captions/></AbsoluteFill>);};
