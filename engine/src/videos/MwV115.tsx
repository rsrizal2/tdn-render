// Market Wire #115 - Amazon 1,872 MW 20yr Beaver Valley PPA signed (Vistra 8-K 21 Dec, start Jan 1 2027 full 2029); 12x Xe-100 960 MW only funded feasibility study, no permit/FID/price. Vistra +6.5% X-energy +7.6% Mon afternoon Dec 21 (Fool 1:11PM ET). Bull host, NFA uncovered. 984 frames 32.78s.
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

/* HQ hero: giant Beaver Valley nuclear plant - two cooling towers + containment domes, detailed canvas facade, steam, atom ring, tag/chips */
const ReactorHero=({x=1.6,z=-4.2,t=0,s=1,accent="#ffd36a",tag1="1,872 MW",tag2="20 YEARS",chipL="AMAZON",chipS="SIGNED"}:{x?:number;z?:number;t?:number;s?:number;accent?:string;tag1?:string;tag2?:string;chipL?:string;chipS?:string})=>{
 const yaw=Math.sin(t*0.45)*0.26, bob=Math.sin(t*1.4)*0.08;
 return(<group position={[x,3.0+bob,z]} rotation={[0.02,yaw,Math.sin(t*0.6)*0.015]} scale={[s,s,s]}>
 <Cyl p={[0,-2.95,0.3]} rt={3.1} h={0.06} color="#000000" line={0}/>
 <Glow p={[0,0.6,-1.2]} r={4.2} color={accent} o={0.16}/>
 {/* plant facade: cooling towers, domes, panels, river, markings - one light detailed canvas */}
 <CanvasPlane p={[0,0.55,0.4]} s={[5.6,6.4]} px={[840,960]} draw={(c,W,H)=>{
   const sky=c.createLinearGradient(0,0,0,H); sky.addColorStop(0,"#123a5c"); sky.addColorStop(0.65,"#0d2a44"); sky.addColorStop(1,"#0a1e30");
   c.fillStyle=sky; c.fillRect(0,0,W,H);
   c.fillStyle="#ffd36a"; for(let j=0;j<40;j++){c.globalAlpha=0.5;c.beginPath();c.arc((j*197)%W,(j*131)%(H*0.4),3,0,7);c.fill();} c.globalAlpha=1;
   // steam plumes animated
   for(const cx of [W*0.3,W*0.72]) for(let j=0;j<7;j++){const ph=((t*0.35+j/7)%1);const yy=H*0.30-ph*H*0.26;const rr=26+ph*74;
     c.fillStyle="rgba(240,248,255,0.85)";c.globalAlpha=0.85-ph*0.55;c.beginPath();c.arc(cx+Math.sin(t+j)*14+ph*40,yy,rr,0,7);c.fill();}
   c.globalAlpha=1;
   // cooling towers (hyperboloid silhouettes with panel lines + rim)
   for(const cx of [W*0.3,W*0.72]){
     c.fillStyle="#cfd8e3"; c.beginPath();
     c.moveTo(cx-118,H*0.82); c.quadraticCurveTo(cx-72,H*0.55,cx-88,H*0.30);
     c.lineTo(cx+88,H*0.30); c.quadraticCurveTo(cx+72,H*0.55,cx+118,H*0.82); c.closePath(); c.fill();
     c.strokeStyle="#14141f"; c.lineWidth=7; c.stroke();
     c.fillStyle="#8fa3b8"; c.beginPath(); c.ellipse(cx,H*0.30,88,20,0,0,7); c.fill(); c.stroke();
     c.strokeStyle="rgba(20,40,60,0.45)"; c.lineWidth=4;
     for(let j=1;j<6;j++){const yy=H*0.30+j*H*0.085;const ww=88+Math.abs(j-2.5)*13;c.beginPath();c.moveTo(cx-ww,yy);c.quadraticCurveTo(cx,yy+16,cx+ww,yy);c.stroke();}
     for(let j=-2;j<=2;j++){c.beginPath();c.moveTo(cx+j*34,H*0.32);c.quadraticCurveTo(cx+j*26,H*0.56,cx+j*44,H*0.82);c.stroke();}
     c.fillStyle="#e5233a"; c.fillRect(cx-88,H*0.345,176,16);
   }
   // containment domes + reactor building between towers
   c.fillStyle="#e8eef5"; for(const cx of [W*0.16,W*0.86]){c.beginPath();c.arc(cx,H*0.82,74,Math.PI,0);c.fill();c.strokeStyle="#14141f";c.lineWidth=6;c.stroke();
     c.strokeStyle="rgba(20,40,60,0.4)";c.lineWidth=4;for(let j=1;j<4;j++){c.beginPath();c.arc(cx,H*0.82,74-j*17,Math.PI,0);c.stroke();}}
   c.fillStyle="#1d2a44"; c.fillRect(W*0.38,H*0.66,W*0.26,H*0.16); c.strokeStyle="#14141f"; c.lineWidth=6; c.strokeRect(W*0.38,H*0.66,W*0.26,H*0.16);
   c.fillStyle="#8ae8ff"; for(let j=0;j<6;j++)c.fillRect(W*0.405+j*W*0.04,H*0.695,W*0.026,H*0.045);
   c.fillStyle="#ffd36a"; c.font="900 40px Inter, Arial"; c.textAlign="center"; c.fillText("BEAVER VALLEY",W/2,H*0.795);
   // atom symbol spinning above building
   c.save(); c.translate(W/2,H*0.52); c.strokeStyle=accent; c.lineWidth=9;
   for(let j=0;j<3;j++){c.save();c.rotate(t*0.9+j*2.09);c.beginPath();c.ellipse(0,0,86,34,0,0,7);c.stroke();c.restore();}
   c.fillStyle=accent;c.beginPath();c.arc(0,0,17,0,7);c.fill(); c.restore();
   // river foreground with moving glints
   c.fillStyle="#0e4a66"; c.fillRect(0,H*0.82,W,H*0.18);
   c.strokeStyle="#8ae8ff"; c.lineWidth=5;
   for(let j=0;j<9;j++){const yy=H*0.85+j*H*0.016;const off=Math.sin(t*2+j*1.7)*26;c.beginPath();c.moveTo(30+off,yy);c.lineTo(W*0.42+off,yy);c.moveTo(W*0.58-off,yy);c.lineTo(W-30-off,yy);c.stroke();}
 }}/>
 {/* hanging deal tag */}
 <group position={[2.75,2.75,0.9]} rotation={[0,0,Math.sin(t*2.1)*0.12-0.14]}>
   <Box p={[0,0,0]} s={[2.0,1.12,0.1]} color="#ffd36a" line={3}/>
   <CanvasPlane p={[0,0,0.07]} s={[1.9,1.02]} px={[380,204]} draw={(c,W,H)=>{
     c.clearRect(0,0,W,H);c.textAlign="center";c.textBaseline="middle";
     c.fillStyle="#14141f";c.font="900 72px Inter, Arial";c.fillText(tag1,W/2,H*0.36);
     c.fillStyle="#0f5132";c.font="900 56px Inter, Arial";c.fillText(tag2,W/2,H*0.75);
   }}/>
 </group>
 <PriceChip x={-3.05} y={2.7} z={0.6} r={0.82} label={chipL} sub={chipS} bg="#101828" fg="#ffd36a" t={t} ph={0}/>
 <PriceChip x={2.9} y={-2.25} z={0.7} r={0.74} label="VISTRA" sub="PPA" bg="#0f5132" fg="#b6ffd2" t={t} ph={2.1}/>
 </group>);};

/* S1 hook+deal 0-11.73 */
const K1: Key[] = [{t:0,pos:[0,4.6,18.2],look:[0,4.4,-6],fov:60},{t:3.2,pos:[-2.6,5.2,16.4],look:[0.4,4.4,-6],fov:58},{t:7.0,pos:[2.4,4.0,15.2],look:[-0.3,4.3,-6],fov:57},{t:11.73,pos:[1.6,4.3,15.6],look:[0,4.3,-6],fov:57}];
const S1=({t}:Ctx)=>{const bK=seg(t,2.47,2.92,Easing.out(Easing.back(1.7)));const cK=seg(t,7.69,8.14,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K1} impacts={[[0.15,0.1],[2.6,0.09],[7.82,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#10243a" b="#0a1a2c" unit={2.4} w={60} d={56}/><CircuitWall accent="#ffd36a"/>
<Box p={[0,6.2,-12.5]} s={[30,12.4,0.4]} color="#0e2238" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="MARKET WIRE — AMAZON NUCLEAR" bg="#101828" fg="#ffd36a" size={132} frame="#c9a227"/>
{t<2.47?<Board p={[0,11.2,-10.6]} w={16.0} bg="#2a1f08" frame="#ffd36a" lines={[{t:"1,872 MW",s:118,c:"#ffd36a"},{t:"AMAZON BUYS IT ALL",s:80,c:"#f5f7fa"}]}/>:null}
{bK>0.02&&t<7.69?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#ffd36a" lines={[{t:"20-YEAR DEAL SIGNED",s:80,c:"#ffd36a"},{t:"BEAVER VALLEY OUTPUT",s:78,c:"#f5f7fa"}]}/></group>:null}
{cK>0.02?<group position={[0,11.2,-10.6]} scale={[cK,cK,1]}><Board p={[0,0,0]} w={16.0} bg="#0b2a16" frame="#2fd46a" lines={[{t:"STARTS JAN 1, 2027",s:84,c:"#2fd46a"},{t:"FULL VOLUME BY 2029",s:80,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#ffd36a" o={0.12}/>
<Tile p={[-3.6,6.9,-8.6]} w={3.9} label="BEAVER VALLEY" value="1,872 MW" pct="ENTIRE OUTPUT" up={true}/>
<Tile p={[3.6,6.9,-8.6]} w={3.9} label="AMAZON PPA" value="20 YEARS" pct="SIGNED" up={true}/>
<ReactorHero x={1.9} t={t} s={1.18} accent="#ffd36a"/><Bull p={[-4.5,0,-3.4]} t={t} pose="point" s={0.95}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S2 stocks 11.73-16.77 */
const K2: Key[] = [{t:11.73,pos:[2.2,4.8,17.6],look:[-0.3,4.3,-6],fov:60},{t:14.0,pos:[-2.4,3.9,15.4],look:[0.3,4.2,-6],fov:57},{t:16.77,pos:[1.4,4.5,15.6],look:[0,4.3,-6],fov:57}];
const S2=({t}:Ctx)=>{const aK=seg(t,11.73,12.18,Easing.out(Easing.back(1.7)));const bK=seg(t,15.06,15.51,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K2} impacts={[[11.86,0.1],[15.19,0.09]]}/><Lights warm="#d8ffe2"/>
<Floor kind="tile" a="#10241a" b="#0a1a12" unit={2.4} w={60} d={52}/><CircuitWall accent="#2fd46a"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#0e2016" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="MONDAY AFTERNOON, DEC 21" bg="#101828" fg="#ffd36a" size={138} frame="#c9a227"/>
{aK>0.02&&t<15.06?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#0b2a16" frame="#2fd46a" lines={[{t:"VISTRA +6.5%",s:104,c:"#2fd46a"},{t:"MONDAY AFTERNOON",s:80,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#2fd46a" lines={[{t:"X-ENERGY +7.6%",s:100,c:"#2fd46a"},{t:"SAME SESSION",s:84,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#2fd46a" o={0.1}/>
<Tile p={[-3.6,6.9,-8.6]} w={3.9} label="VISTRA MON PM" value="+6.5%" pct="DEC 21" up={true}/>
<Tile p={[3.6,6.9,-8.6]} w={3.9} label="X-ENERGY MON PM" value="+7.6%" pct="DEC 21" up={true}/>
<ReactorHero x={-1.9} t={t} s={1.18} accent="#2fd46a" tag1="+6.5%" tag2="VISTRA" chipL="+7.6%" chipS="X-ENERGY"/><Bull p={[4.5,0,-3.4]} t={t} pose="thumb" s={0.9}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S3 catch: SMR study only 16.77-24.03 (payoff middle) */
const K3: Key[] = [{t:16.77,pos:[-2.2,4.7,17.6],look:[0.3,4.3,-6],fov:60},{t:19.6,pos:[2.5,5.3,15.6],look:[-0.3,4.4,-6],fov:57},{t:22.0,pos:[-1.8,4.1,15.0],look:[0.2,4.4,-6],fov:56},{t:24.03,pos:[1.5,4.6,15.6],look:[0,4.3,-6],fov:57}];
const S3=({t}:Ctx)=>{const aK=seg(t,16.77,17.22,Easing.out(Easing.back(1.7)));const bK=seg(t,21.83,22.28,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K3} impacts={[[16.9,0.1],[21.96,0.1]]}/><Lights warm="#ffe2d8"/>
<Floor kind="tile" a="#2a1a10" b="#1e120a" unit={2.4} w={60} d={52}/><CircuitWall accent="#ff9a3c"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#24160e" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="BUT HERE IS THE CATCH" bg="#101828" fg="#ffd36a" size={150} frame="#c9a227"/>
{aK>0.02&&t<21.83?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a1a08" frame="#ff9a3c" lines={[{t:"12 SMALL REACTORS?",s:88,c:"#ffb36a"},{t:"960 MW EXTRA",s:92,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"ONLY A FEASIBILITY",s:84,c:"#ff5a4c"},{t:"STUDY. NOT BUILT.",s:92,c:"#ffd36a"}]}/></group>:null}
<Tile p={[-3.6,6.9,-8.6]} w={3.9} label="X-ENERGY SMR" value="12 x 80 MW" pct="960 MW" up={true}/>
<Tile p={[3.6,6.9,-8.6]} w={3.9} label="STATUS" value="STUDY" pct="FEASIBILITY" up={false}/>
<ReactorHero x={1.9} t={t} s={1.18} accent="#ff9a3c" tag1="960 MW" tag2="STUDY ONLY" chipL="12 SMR" chipS="XE-100"/><Bull p={[-4.5,0,-3.4]} t={t} pose="shrug" s={0.9}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S4 no permit/FID/price 24.03-28.02 */
const K4: Key[] = [{t:24.03,pos:[2.0,4.7,17.4],look:[-0.3,4.4,-6],fov:60},{t:26.2,pos:[-2.0,4.2,15.4],look:[0.3,4.4,-6],fov:57},{t:28.02,pos:[0.8,4.5,15.8],look:[0,4.4,-6],fov:57}];
const S4=({t}:Ctx)=>{const aK=seg(t,24.03,24.48,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K4} impacts={[[24.16,0.09]]}/><Lights warm="#ffe2d8"/>
<Floor kind="tile" a="#241018" b="#1a0c12" unit={2.4} w={60} d={52}/><CircuitWall accent="#e5233a"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#201018" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="WHAT IS MISSING" bg="#101828" fg="#ffd36a" size={160} frame="#c9a227"/>
{aK>0.02?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"NO PERMIT. NO FID.",s:88,c:"#ff5a4c"},{t:"NO PRICE DISCLOSED",s:80,c:"#f5f7fa"}]}/></group>:null}
<Tile p={[-3.6,6.9,-8.6]} w={3.9} label="CONSTRUCTION" value="NO PERMIT" pct="YET" up={false}/>
<Tile p={[3.6,6.9,-8.6]} w={3.9} label="INVESTMENT" value="NO FID" pct="YET" up={false}/>
<ReactorHero x={-1.9} t={t} s={1.18} accent="#e5233a" tag1="NO PERMIT" tag2="NO FID" chipL="PRICE" chipS="UNDISCLOSED"/><Bull p={[4.5,0,-3.4]} t={t} pose="down" s={0.9} headTilt={0.1}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S5 question/NFA 28.02-32.78 - bull small left, NFA board big uncovered */
const K5: Key[] = [{t:28.02,pos:[-1.8,4.7,17.8],look:[0.4,4.5,-6],fov:60},{t:30.2,pos:[0.6,4.4,16.2],look:[0.3,4.6,-6],fov:58},{t:32.78,pos:[0,4.3,15.2],look:[0.3,4.6,-6],fov:57}];
const S5=({t}:Ctx)=>{const qK=seg(t,28.02,28.47,Easing.out(Easing.back(1.7)));const nK=seg(t,29.97,30.37,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K5} impacts={[[28.14,0.08],[30.09,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#1a2740" b="#121e33" unit={2.4} w={60} d={52}/><CircuitWall accent="#c9a227"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
{qK>0.02&&t<29.97?<group position={[0.8,11.2,-10.6]} scale={[qK,qK,1]}><Board p={[0,0,0]} w={14.5} bg="#0f1e2a" frame="#38b6d9" lines={[{t:"SIGNED POWER,",s:92,c:"#2fd46a"},{t:"OR NUCLEAR HYPE?",s:88,c:"#ff9a3c"}]}/></group>:null}
{(qK>0.02&&t<29.97)?<Sign p={[0.8,15.6,-11]} s={[11.0,1.2]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={235} frame="#c9a227"/>:null}
{nK>0.02?<group position={[0.3,9.4,-9.2]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={15.4} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:104,c:"#ff9a8a"},{t:"ADVICE",s:104,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[-4.55,0,-3.5]} t={t} pose="shrug" s={0.7}/></>);};

const CUTS=[0,11.73,16.77,24.03,28.02,32.78];
export const MwV115: React.FC=()=>{const f=useCurrentFrame(),t=f/FPS;return(
<AbsoluteFill style={{background:"#000"}}><Audio src={staticFile("mix.wav")}/>
<Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1a2c">{(c)=><S1 {...c}/>}</Scene>
<Scene start={CUTS[1]} end={CUTS[2]} bg="#081a10" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
<Scene start={CUTS[2]} end={CUTS[3]} bg="#1a120a" trans="flash">{(c)=><S3 {...c}/>}</Scene>
<Scene start={CUTS[3]} end={CUTS[4]} bg="#1a0a10" trans="whip">{(c)=><S4 {...c}/>}</Scene>
<Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="zoom">{(c)=><S5 {...c}/>}</Scene>
<Grade t={t} shaft={false} tint={t<11.73?"rgba(255,200,110,.06)":t<16.77?"rgba(80,255,140,.06)":t<24.03?"rgba(255,150,80,.06)":"rgba(255,90,76,.05)"}/>
<Captions/></AbsoluteFill>);};
