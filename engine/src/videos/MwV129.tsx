// Market Wire #129 - SpaceX reportedly on track to buy ~$250B Nvidia chips 2027 (NYT 23 Dec via Morningstar/MarketWatch, Chip Dispatch, Motley Fool), ~1/3 projected ~$700B sales, ~2M chips already, NEITHER confirmed, no signed order, NVDA close 24 Dec $141.83 +0.72%. Bull host, NFA uncovered. 892 frames 29.73s.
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


/* HQ hero: giant rocket + GPU chip, orbital data-center ring */
const ChipHero=({x=1.6,z=-4.2,t=0,s=1,accent="#76b900",tag1="$250B",tag2="REPORTED",chipL="SPACEX",chipS="2027",chip2L="2M",chip2S="CHIPS"}:{x?:number;z?:number;t?:number;s?:number;accent?:string;tag1?:string;tag2?:string;chipL?:string;chipS?:string;chip2L?:string;chip2S?:string})=>{
 const yaw=Math.sin(t*0.45)*0.24, bob=Math.sin(t*1.4)*0.08;
 return(<group position={[x,3.7+bob,z]} rotation={[0.02,yaw,Math.sin(t*0.6)*0.015]} scale={[s,s,s]}>
 <Cyl p={[0,-2.95,0.3]} rt={3.1} h={0.06} color="#000000" line={0}/>
 <Glow p={[0,0.6,-1.2]} r={4.2} color={accent} o={0.16}/>
 <CanvasPlane p={[0,0.55,0.4]} s={[5.6,6.4]} px={[840,960]} draw={(c,W,H)=>{
   const sky=c.createLinearGradient(0,0,0,H); sky.addColorStop(0,"#050a1e"); sky.addColorStop(0.6,"#0a1a2e"); sky.addColorStop(1,"#0e2a14");
   c.fillStyle=sky; c.fillRect(0,0,W,H);
   c.fillStyle="#ffffff"; for(let j=0;j<70;j++){c.globalAlpha=0.3+0.6*Math.abs(Math.sin(t*1.7+j));c.beginPath();c.arc((j*197)%W,(j*131)%H,3.5,0,7);c.fill();} c.globalAlpha=1;
   // earth arc bottom
   c.fillStyle="#1c5f9e"; c.beginPath(); c.arc(W/2,H*1.55,H*0.72,0,7); c.fill();
   c.fillStyle="#2fd46a"; for(let j=0;j<10;j++){c.beginPath();c.ellipse(W*(0.15+j*0.08),H*(0.9+((j*37)%10)/90),60,22,j,0,7);c.fill();}
   // orbital ring + satellites
   c.strokeStyle="rgba(118,185,0,0.8)"; c.lineWidth=7; c.beginPath(); c.ellipse(W/2,H*0.42,W*0.44,H*0.16,-0.18,0,7); c.stroke();
   for(let j=0;j<6;j++){const a=t*0.5+j*Math.PI/3;const sx=W/2+Math.cos(a)*W*0.44, sy=H*0.42+Math.sin(a)*H*0.16- (sx-W/2)*0.18;c.fillStyle="#ffd36a";c.fillRect(sx-16,sy-10,32,20);c.fillStyle="#38b6d9";c.fillRect(sx-44,sy-7,24,14);c.fillRect(sx+20,sy-7,24,14);}
   // rocket body center-left, rising bob
   const rx=W*0.38, ry=H*0.42+Math.sin(t*2.0)*12;
   const flame=60+Math.sin(t*11)*22;
   const fg=c.createLinearGradient(0,ry+190,0,ry+190+flame+90); fg.addColorStop(0,"#ffffff"); fg.addColorStop(0.35,"#ffd36a"); fg.addColorStop(1,"rgba(255,90,40,0)");
   c.fillStyle=fg; c.beginPath(); c.moveTo(rx-42,ry+185); c.lineTo(rx,ry+285+flame); c.lineTo(rx+42,ry+185); c.closePath(); c.fill();
   c.fillStyle="#e5233a"; c.beginPath(); c.moveTo(rx-58,ry+120); c.lineTo(rx-118,ry+205); c.lineTo(rx-50,ry+205); c.closePath(); c.fill();
   c.beginPath(); c.moveTo(rx+58,ry+120); c.lineTo(rx+118,ry+205); c.lineTo(rx+50,ry+205); c.closePath(); c.fill();
   const bg2=c.createLinearGradient(rx-62,0,rx+62,0); bg2.addColorStop(0,"#9fb4c8"); bg2.addColorStop(0.45,"#ffffff"); bg2.addColorStop(1,"#7d93ab");
   c.fillStyle=bg2; c.beginPath(); c.moveTo(rx,ry-250); c.quadraticCurveTo(rx+62,ry-120,rx+58,ry+190); c.lineTo(rx-58,ry+190); c.quadraticCurveTo(rx-62,ry-120,rx,ry-250); c.fill();
   c.strokeStyle="#0b0d1a"; c.lineWidth=7; c.stroke();
   c.fillStyle="#101828"; c.beginPath(); c.arc(rx,ry-95,34,0,7); c.fill(); c.fillStyle="#8ae8ff"; c.beginPath(); c.arc(rx-10,ry-106,13,0,7); c.fill();
   c.fillStyle="#101828"; c.textAlign="center"; c.textBaseline="middle"; c.font="900 40px Inter, Arial"; c.save(); c.translate(rx,ry+45); c.rotate(Math.PI/2); c.fillText("SPACEX",0,0); c.restore();
   c.fillStyle="#76b900"; c.fillRect(rx-58,ry+140,116,20);
   // giant GPU chip right
   const gx=W*0.74, gy=H*0.40+Math.sin(t*1.6+1)*10, gs=210;
   c.fillStyle="#0c2a10"; c.fillRect(gx-gs/2,gy-gs/2,gs,gs); c.strokeStyle="#76b900"; c.lineWidth=9; c.strokeRect(gx-gs/2,gy-gs/2,gs,gs);
   c.strokeStyle="#c9a227"; c.lineWidth=8;
   for(let j=0;j<8;j++){const o=-gs/2+22+j*24;c.beginPath();c.moveTo(gx+o,gy-gs/2);c.lineTo(gx+o,gy-gs/2-34);c.moveTo(gx+o,gy+gs/2);c.lineTo(gx+o,gy+gs/2+34);c.moveTo(gx-gs/2,gy+o);c.lineTo(gx-gs/2-34,gy+o);c.moveTo(gx+gs/2,gy+o);c.lineTo(gx+gs/2+34,gy+o);c.stroke();}
   c.fillStyle="#76b900"; c.fillRect(gx-64,gy-64,128,128); c.strokeStyle="#0b0d1a"; c.lineWidth=6; c.strokeRect(gx-64,gy-64,128,128);
   c.fillStyle="#0b0d1a"; c.font="900 44px Inter, Arial"; c.fillText("GPU",gx,gy-18); c.font="900 34px Inter, Arial"; c.fillText("NVIDIA",gx,gy+30);
   c.fillStyle="#ffd36a"; c.font="900 36px Inter, Arial"; c.fillText("ORBITAL AI COMPUTE",W/2,H*0.965);
 }}/>
 <group position={[2.75,2.75,0.9]} rotation={[0,0,Math.sin(t*2.1)*0.12-0.14]}>
   <Box p={[0,0,0]} s={[2.0,1.12,0.1]} color="#76b900" line={3}/>
   <CanvasPlane p={[0,0,0.07]} s={[1.9,1.02]} px={[380,204]} draw={(c,W,H)=>{
     c.clearRect(0,0,W,H);c.textAlign="center";c.textBaseline="middle";
     c.fillStyle="#0b0d1a";c.font="900 58px Inter, Arial";c.fillText(tag1,W/2,H*0.36);
     c.fillStyle="#ffffff";c.font="900 46px Inter, Arial";c.fillText(tag2,W/2,H*0.75);
   }}/>
 </group>
 <PriceChip x={-3.05} y={2.7} z={0.6} r={0.82} label={chipL} sub={chipS} bg="#0a1a2e" fg="#8ae8ff" t={t} ph={0}/>
 <PriceChip x={2.9} y={-2.25} z={0.7} r={0.74} label={chip2L} sub={chip2S} bg="#0c2a10" fg="#a6e34d" t={t} ph={2.1}/>
 </group>);};


/* S1 hook 0-6.34 */
const K1: Key[] = [{t:0,pos:[0,4.6,18.2],look:[0,4.4,-6],fov:60},{t:3.2,pos:[-2.6,5.2,16.4],look:[0.4,4.4,-6],fov:58},{t:6.34,pos:[1.2,4.5,15.4],look:[0,4.3,-6],fov:57}];
const S1=({t}:Ctx)=>{const bK=seg(t,1.98,2.43,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K1} impacts={[[0.15,0.1],[2.11,0.09]]}/><Lights warm="#e8ffd8"/>
<Floor kind="tile" a="#0c1c14" b="#08140e" unit={2.4} w={60} d={56}/><CircuitWall accent="#76b900"/>
<Box p={[0,6.2,-12.5]} s={[30,12.4,0.4]} color="#0a1a10" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="MARKET WIRE — SPACEX × NVIDIA" bg="#101828" fg="#a6e34d" size={105} frame="#76b900"/>
{t<1.98?<Board p={[0,11.2,-10.6]} w={14.2} bg="#0c2a10" frame="#76b900" lines={[{t:"$250 BILLION",s:112,c:"#a6e34d"},{t:"OF NVIDIA CHIPS?",s:84,c:"#f5f7fa"}]}/>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#101828" frame="#8ae8ff" lines={[{t:"SPACEX REPORTEDLY",s:80,c:"#8ae8ff"},{t:"ON TRACK FOR 2027",s:80,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#76b900" o={0.12}/>
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="REPORTED" value="$250B" pct="2027 CHIPS" up={true}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="SPACEX" value="BUYER?" pct="UNCONFIRMED" up={true}/>
<ChipHero x={1.9} t={t} s={1.2} accent="#76b900" tag1="$250B" tag2="REPORTED" chipL="SPACEX" chipS="2027" chip2L="GPU" chip2S="NVIDIA"/><Bull p={[-4.5,0,-3.4]} t={t} pose="point" s={0.95}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S2 payoff 6.34-15.14 */
const K2: Key[] = [{t:6.34,pos:[2.2,4.8,17.6],look:[-0.3,4.3,-6],fov:60},{t:11.0,pos:[-2.4,3.9,15.4],look:[0.3,4.2,-6],fov:57},{t:15.14,pos:[1.4,4.5,15.6],look:[0,4.3,-6],fov:57}];
const S2=({t}:Ctx)=>{const aK=seg(t,6.34,6.79,Easing.out(Easing.back(1.7)));const bK=seg(t,11.74,12.19,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K2} impacts={[[6.47,0.1],[11.87,0.09]]}/><Lights warm="#e8ffd8"/>
<Floor kind="tile" a="#0e2016" b="#0a1810" unit={2.4} w={60} d={52}/><CircuitWall accent="#76b900"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#0c2012" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="ONE CUSTOMER, ONE THIRD" bg="#101828" fg="#a6e34d" size={125} frame="#76b900"/>
{aK>0.02&&t<11.74?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.2} bg="#0c2a10" frame="#76b900" lines={[{t:"~1/3 OF NVIDIA SALES",s:80,c:"#a6e34d"},{t:"PROJECTED ~$700B IN 2027",s:68,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#101828" frame="#8ae8ff" lines={[{t:"ALREADY ~2 MILLION",s:84,c:"#8ae8ff"},{t:"ADVANCED NVIDIA CHIPS",s:72,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#76b900" o={0.12}/>
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="NVIDIA 2027" value="~$700B" pct="PROJECTED" up={true}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="SPACEX NOW" value="~2M" pct="CHIPS RUNNING" up={true}/>
<ChipHero x={-1.9} t={t} s={1.2} accent="#76b900" tag1="1/3" tag2="OF SALES" chipL="~$700B" chipS="2027" chip2L="2M" chip2S="CHIPS"/><Bull p={[4.5,0,-3.4]} t={t} pose="thumb" s={0.9}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S3 catch + close 15.14-24.88 */
const K3: Key[] = [{t:15.14,pos:[-2.2,4.7,17.6],look:[0.3,4.3,-6],fov:60},{t:20.0,pos:[2.5,5.3,15.6],look:[-0.3,4.4,-6],fov:57},{t:24.88,pos:[1.5,4.6,15.6],look:[0,4.3,-6],fov:57}];
const S3=({t}:Ctx)=>{const aK=seg(t,15.14,15.59,Easing.out(Easing.back(1.7)));const bK=seg(t,19.5,19.95,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K3} impacts={[[15.27,0.1],[19.63,0.1]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#241c10" b="#1a140a" unit={2.4} w={60} d={52}/><CircuitWall accent="#ffd36a"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#20180e" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="BUT NOBODY CONFIRMED IT" bg="#101828" fg="#ffd36a" size={125} frame="#c9a227"/>
{aK>0.02&&t<19.5?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.2} bg="#2a0f14" frame="#e5233a" lines={[{t:"NEITHER CONFIRMED",s:88,c:"#ff5a4c"},{t:"NO SIGNED ORDER DISCLOSED",s:64,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#0c2a10" frame="#76b900" lines={[{t:"NVDA $141.83",s:100,c:"#a6e34d"},{t:"DEC 24 CLOSE  +0.72%",s:72,c:"#f5f7fa"}]}/></group>:null}
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="CONFIRMED?" value="NO" pct="NEITHER SIDE" up={false}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="NVDA DEC 24" value="$141.83" pct="+0.72%" up={true}/>
<ChipHero x={1.9} t={t} s={1.2} accent="#ffd36a" tag1="NO" tag2="CONFIRM" chipL="NVDA" chipS="$141.83" chip2L="+0.72%" chip2S="DEC 24"/><Bull p={[-4.5,0,-3.4]} t={t} pose="point" s={0.9}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S4 question 24.88-26.98 */
const K4: Key[] = [{t:24.88,pos:[2.0,4.7,17.4],look:[-0.3,4.4,-6],fov:60},{t:26.0,pos:[-1.6,4.2,15.6],look:[0.3,4.4,-6],fov:57},{t:26.98,pos:[0.8,4.5,15.8],look:[0,4.4,-6],fov:57}];
const S4=({t}:Ctx)=>{const aK=seg(t,24.88,25.33,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K4} impacts={[[25.01,0.09]]}/><Lights warm="#d8e9ff"/>
<Floor kind="tile" a="#101c2a" b="#0a1420" unit={2.4} w={60} d={52}/><CircuitWall accent="#38b6d9"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#0e1a28" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="GENIUS BET OR RISK?" bg="#101828" fg="#ffd36a" size={140} frame="#38b6d9"/>
{aK>0.02?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.2} bg="#0f1e2a" frame="#38b6d9" lines={[{t:"GENIUS BET,",s:96,c:"#a6e34d"},{t:"OR CONCENTRATION RISK?",s:72,c:"#8ae8ff"}]}/></group>:null}
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="GENIUS BET" value="$250B" pct="REPORTED" up={true}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="ONE BUYER" value="~1/3" pct="OF SALES" up={false}/>
<ChipHero x={-1.9} t={t} s={1.2} accent="#38b6d9" tag1="GENIUS?" tag2="OR RISK?" chipL="$250B" chipS="2027" chip2L="1/3" chip2S="SALES"/><Bull p={[4.5,0,-3.4]} t={t} pose="shrug" s={0.9}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S5 NFA 26.98-29.73 - bull small left, NFA board big uncovered */
const K5: Key[] = [{t:26.98,pos:[-1.8,4.7,17.8],look:[0.4,4.5,-6],fov:60},{t:28.5,pos:[0.6,4.4,16.2],look:[0.3,4.6,-6],fov:58},{t:29.73,pos:[0,4.3,15.2],look:[0.3,4.6,-6],fov:57}];
const S5=({t}:Ctx)=>{const nK=seg(t,26.98,27.38,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K5} impacts={[[27.11,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#1a2740" b="#121e33" unit={2.4} w={60} d={52}/><CircuitWall accent="#c9a227"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
{nK>0.02?<group position={[0,9.4,-9.2]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={15.4} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:104,c:"#ff9a8a"},{t:"ADVICE",s:104,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[-4.55,0,-3.5]} t={t} pose="shrug" s={0.7}/></>);};

const CUTS=[0,6.34,15.14,24.88,26.98,29.73];
export const MwV129: React.FC=()=>{const f=useCurrentFrame(),t=f/FPS;return(
<AbsoluteFill style={{background:"#000"}}><Audio src={staticFile("mix.wav")}/>
<Scene first start={CUTS[0]} end={CUTS[1]} bg="#08140e">{(c)=><S1 {...c}/>}</Scene>
<Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1810" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
<Scene start={CUTS[2]} end={CUTS[3]} bg="#1a140a" trans="flash">{(c)=><S3 {...c}/>}</Scene>
<Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1420" trans="whip">{(c)=><S4 {...c}/>}</Scene>
<Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="zoom">{(c)=><S5 {...c}/>}</Scene>
<Grade t={t} shaft={false} tint={t<15.14?"rgba(118,185,0,.05)":t<24.88?"rgba(255,211,106,.05)":"rgba(80,180,255,.05)"}/>
<Captions/></AbsoluteFill>);};
