// Market Wire #121 - US GDP +4.3% Q3 2026 third estimate fastest in 3 years, Nov core PCE 3.4% y/y, jobless 181k, CME Jan hike odds 85% (Barron's/HinduBusinessLine/Ways&Means 23 Dec). Bull host, NFA uncovered. 942 frames 31.4s.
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


/* HQ hero: giant detailed data panel - skyline, rising bars, big number, tag, chips */
const PanelHero=({x=1.6,z=-4.2,t=0,s=1,accent="#2fd46a",big="+4.3%",sub="US GDP Q3",foot="FASTEST IN 3 YEARS",tag1="+4.3%",tag2="GDP",chipL="Q2",chipS="2.2%",chip2L="Q3",chip2S="4.3%",up=true}:{x?:number;z?:number;t?:number;s?:number;accent?:string;big?:string;sub?:string;foot?:string;tag1?:string;tag2?:string;chipL?:string;chipS?:string;chip2L?:string;chip2S?:string;up?:boolean})=>{
 const yaw=Math.sin(t*0.45)*0.26, bob=Math.sin(t*1.4)*0.08;
 return(<group position={[x,3.7+bob,z]} rotation={[0.02,yaw,Math.sin(t*0.6)*0.015]} scale={[s,s,s]}>
 <Cyl p={[0,-2.95,0.3]} rt={3.1} h={0.06} color="#000000" line={0}/>
 <Glow p={[0,0.6,-1.2]} r={4.2} color={accent} o={0.16}/>
 <CanvasPlane p={[0,0.55,0.4]} s={[5.6,6.4]} px={[840,960]} draw={(c,W,H)=>{
   const sky=c.createLinearGradient(0,0,0,H); sky.addColorStop(0,"#0a1e3a"); sky.addColorStop(0.65,"#0d2a4a"); sky.addColorStop(1,"#12081f");
   c.fillStyle=sky; c.fillRect(0,0,W,H);
   c.fillStyle="#ffd36a"; for(let j=0;j<40;j++){c.globalAlpha=0.35+0.45*Math.abs(Math.sin(t*1.7+j));c.beginPath();c.arc((j*197)%W,(j*131)%(H*0.5),5,0,7);c.fill();} c.globalAlpha=1;
   for(let j=0;j<9;j++){const bw=W/9,bh=H*(0.16+((j*37)%10)/38);c.fillStyle=j%2?"#12325e":"#0e2a52";c.fillRect(j*bw+4,H*0.72-bh,bw-8,bh);
     c.fillStyle="#ffe9a8";for(let k=0;k<14;k++){if((j*13+k*7)%3)c.fillRect(j*bw+14+(k%3)*26,H*0.72-bh+16+Math.floor(k/3)*34,13,18);}}
   c.textAlign="center"; c.textBaseline="middle";
   c.fillStyle="#8ae8ff"; c.font="900 64px Inter, Arial"; c.fillText(sub,W/2,H*0.1);
   const pulse=1+Math.sin(t*2.2)*0.02;
   c.save(); c.translate(W/2,H*0.3); c.scale(pulse,pulse);
   c.fillStyle="#ffffff"; let fs=250; c.font=`900 ${fs}px Inter, Arial`;
   while(c.measureText(big).width>W-90&&fs>60){fs-=10;c.font=`900 ${fs}px Inter, Arial`;}
   c.shadowColor=accent; c.shadowBlur=42; c.fillText(big,0,0); c.restore();
   c.fillStyle="#101828"; c.fillRect(W*0.07,H*0.72,W*0.86,H*0.2);
   c.strokeStyle=accent; c.lineWidth=5; c.strokeRect(W*0.07,H*0.72,W*0.86,H*0.2);
   const vals=up?[0.3,0.42,0.55,0.78]:[0.78,0.62,0.48,0.34];
   vals.forEach((v,j)=>{const bw=W*0.13,bx=W*0.15+j*W*0.2,bh=H*0.16*v*(0.85+0.15*Math.sin(t*2+j));
     const g=c.createLinearGradient(0,H*0.92-bh,0,H*0.92);g.addColorStop(0,accent);g.addColorStop(1,"#0b3a5e");
     c.fillStyle=g;c.fillRect(bx,H*0.92-bh,bw,bh);c.strokeStyle="#ffffff";c.lineWidth=3;c.strokeRect(bx,H*0.92-bh,bw,bh);});
   c.strokeStyle=accent; c.lineWidth=10; c.lineJoin="round"; c.beginPath();
   vals.forEach((v,j)=>{const px=W*0.215+j*W*0.2,py=H*0.92-H*0.16*v-14; if(j===0)c.moveTo(px,py);else c.lineTo(px,py);}); c.stroke();
   c.fillStyle="#ffd36a"; c.font="900 40px Inter, Arial"; c.fillText(foot,W/2,H*0.97);
 }}/>
 <group position={[2.75,2.75,0.9]} rotation={[0,0,Math.sin(t*2.1)*0.12-0.14]}>
   <Box p={[0,0,0]} s={[2.0,1.12,0.1]} color={up?"#0b6e35":"#e5233a"} line={3}/>
   <CanvasPlane p={[0,0,0.07]} s={[1.9,1.02]} px={[380,204]} draw={(c,W,H)=>{
     c.clearRect(0,0,W,H);c.textAlign="center";c.textBaseline="middle";
     c.fillStyle="#ffffff";let fs=72;c.font=`900 ${fs}px Inter, Arial`;
     while(c.measureText(tag1).width>W-24&&fs>30){fs-=4;c.font=`900 ${fs}px Inter, Arial`;}
     c.fillText(tag1,W/2,H*0.36);
     c.fillStyle="#ffd36a";c.font="900 52px Inter, Arial";c.fillText(tag2,W/2,H*0.75);
   }}/>
 </group>
 <PriceChip x={-3.05} y={2.7} z={0.6} r={0.82} label={chipL} sub={chipS} bg="#0a1e3a" fg="#ffd36a" t={t} ph={0}/>
 <PriceChip x={2.9} y={-2.25} z={0.7} r={0.74} label={chip2L} sub={chip2S} bg="#141033" fg="#8ae8ff" t={t} ph={2.1}/>
 </group>);};

/* S1 hook GDP 0-10.96 */
const K1: Key[] = [{t:0,pos:[0,4.6,18.2],look:[0,4.4,-6],fov:60},{t:3.4,pos:[-2.6,5.2,16.4],look:[0.4,4.4,-6],fov:58},{t:7,pos:[2.2,4.2,15.8],look:[0,4.3,-6],fov:57},{t:10.96,pos:[1.2,4.5,15.4],look:[0,4.3,-6],fov:57}];
const S1=({t}:Ctx)=>{const bK=seg(t,4.61,5.06,Easing.out(Easing.back(1.7)));const cK=seg(t,8.76,9.21,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K1} impacts={[[0.15,0.1],[4.74,0.09],[8.89,0.09]]}/><Lights warm="#fff3d8"/>
<Floor kind="tile" a="#0e2a4a" b="#0a1e3a" unit={2.4} w={60} d={56}/><CircuitWall accent="#2fd46a"/>
<Box p={[0,6.2,-12.5]} s={[30,12.4,0.4]} color="#0c2444" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="MARKET WIRE — U.S. GDP" bg="#101828" fg="#ffd36a" size={130} frame="#c9a227"/>
{t<4.61?<Board p={[0,11.2,-10.6]} w={14.2} bg="#0b2a16" frame="#2fd46a" lines={[{t:"U.S. GDP +4.3%",s:104,c:"#2fd46a"},{t:"FASTEST IN 3 YEARS",s:88,c:"#f5f7fa"}]}/>:null}
{bK>0.02&&t<8.76?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#101828" frame="#ffd36a" lines={[{t:"Q3 THIRD ESTIMATE",s:80,c:"#ffd36a"},{t:"4.3% ANNUALIZED",s:88,c:"#f5f7fa"}]}/></group>:null}
{cK>0.02?<group position={[0,11.2,-10.6]} scale={[cK,cK,1]}><Board p={[0,0,0]} w={14.2} bg="#0b2a16" frame="#2fd46a" lines={[{t:"NEARLY DOUBLE Q2",s:84,c:"#2fd46a"},{t:"Q2 WAS 2.2%",s:88,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#2fd46a" o={0.12}/>
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="U.S. GDP Q3" value="+4.3%" pct="ANNUALIZED" up={true}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="U.S. GDP Q2" value="2.2%" pct="PRIOR" up={true} dim/>
<PanelHero x={1.9} t={t} s={1.2} accent="#2fd46a" big="+4.3%" sub="U.S. GDP — Q3" foot="FASTEST IN 3 YEARS" tag1="+4.3%" tag2="GDP" chipL="Q2" chipS="2.2%" chip2L="Q3" chip2S="4.3%"/><Bull p={[-4.5,0,-3.4]} t={t} pose="point" s={0.95}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S2 core PCE payoff 10.96-17.9 */
const K2: Key[] = [{t:10.96,pos:[2.2,4.8,17.6],look:[-0.3,4.3,-6],fov:60},{t:14.4,pos:[-2.4,3.9,15.4],look:[0.3,4.2,-6],fov:57},{t:17.9,pos:[1.4,4.5,15.6],look:[0,4.3,-6],fov:57}];
const S2=({t}:Ctx)=>{const aK=seg(t,10.96,11.41,Easing.out(Easing.back(1.7)));const bK=seg(t,15.87,16.32,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K2} impacts={[[11.09,0.1],[16,0.09]]}/><Lights warm="#ffe0d8"/>
<Floor kind="tile" a="#2a1210" b="#1c0c0a" unit={2.4} w={60} d={52}/><CircuitWall accent="#e5233a"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#241016" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="BUT INFLATION STICKS" bg="#101828" fg="#ffd36a" size={130} frame="#c9a227"/>
{aK>0.02&&t<15.87?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.2} bg="#2a0f14" frame="#e5233a" lines={[{t:"CORE PCE 3.4%",s:104,c:"#ff5a4c"},{t:"NOVEMBER, YEAR OVER YEAR",s:64,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#101828" frame="#e5233a" lines={[{t:"WELL ABOVE FED TARGET",s:72,c:"#ff9a8a"},{t:"TARGET: 2%",s:96,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#e5233a" o={0.1}/>
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="CORE PCE NOV" value="3.4%" pct="YEAR/YEAR" up={false}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="FED TARGET" value="2%" pct="STILL ABOVE" up={false}/>
<PanelHero x={-1.9} t={t} s={1.2} accent="#ff5a4c" big="3.4%" sub="CORE PCE — NOV" foot="ABOVE 2% TARGET" tag1="3.4%" tag2="CORE PCE" chipL="NOV" chipS="3.4%" chip2L="FED" chip2S="2% TGT"/><Bull p={[4.5,0,-3.4]} t={t} pose="shrug" s={0.9}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S3 jobless 17.9-20.7 */
const K3: Key[] = [{t:17.9,pos:[-2.2,4.7,17.6],look:[0.3,4.3,-6],fov:60},{t:19.4,pos:[2.0,5.1,15.6],look:[-0.3,4.4,-6],fov:57},{t:20.7,pos:[1.5,4.6,15.6],look:[0,4.3,-6],fov:57}];
const S3=({t}:Ctx)=>{const aK=seg(t,17.9,18.35,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K3} impacts={[[18.03,0.1]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#241c10" b="#1a140a" unit={2.4} w={60} d={52}/><CircuitWall accent="#ffd36a"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#20180e" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="JOBS STAY STRONG" bg="#101828" fg="#ffd36a" size={140} frame="#c9a227"/>
{aK>0.02?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.2} bg="#0f1e2a" frame="#38b6d9" lines={[{t:"JOBLESS CLAIMS 181,000",s:76,c:"#8ae8ff"},{t:"STAYED LOW",s:88,c:"#f5f7fa"}]}/></group>:null}
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="JOBLESS CLAIMS" value="181,000" pct="LOW" up={true}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="LAYOFFS" value="LOW" pct="STABLE" up={true}/>
<PanelHero x={1.9} t={t} s={1.2} accent="#38b6d9" big="181K" sub="JOBLESS CLAIMS" foot="STAYED LOW" tag1="181K" tag2="CLAIMS" chipL="WEEK" chipS="DEC 19" chip2L="LOW" chip2S="STABLE" up={false}/><Bull p={[-4.5,0,-3.4]} t={t} pose="point" s={0.9}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S4 Jan hike odds 20.7-25.1 */
const K4: Key[] = [{t:20.7,pos:[2.0,4.7,17.4],look:[-0.3,4.4,-6],fov:60},{t:23,pos:[-2.0,4.2,15.4],look:[0.3,4.4,-6],fov:57},{t:25.1,pos:[0.8,4.5,15.8],look:[0,4.4,-6],fov:57}];
const S4=({t}:Ctx)=>{const aK=seg(t,20.7,21.15,Easing.out(Easing.back(1.7)));const bK=seg(t,23.95,24.4,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K4} impacts={[[20.83,0.09],[24.08,0.1]]}/><Lights warm="#d8e9ff"/>
<Floor kind="tile" a="#101c2a" b="#0a1420" unit={2.4} w={60} d={52}/><CircuitWall accent="#38b6d9"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#0e1a28" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="FED HIKE ODDS" bg="#101828" fg="#ffd36a" size={150} frame="#c9a227"/>
{aK>0.02&&t<23.95?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.2} bg="#0f1e2a" frame="#38b6d9" lines={[{t:"CME FEDWATCH",s:88,c:"#8ae8ff"},{t:"JANUARY RATE HIKE",s:80,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#2a0f14" frame="#e5233a" lines={[{t:"85% ODDS",s:116,c:"#ff5a4c"},{t:"ANOTHER HIKE?",s:80,c:"#f5f7fa"}]}/></group>:null}
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="JAN HIKE ODDS" value="85%" pct="CME FEDWATCH" up={false}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="FED" value="POSITIONED" pct="TO HIKE" up={false}/>
<PanelHero x={-1.9} t={t} s={1.2} accent="#ff5a4c" big="85%" sub="JAN HIKE ODDS" foot="CME FEDWATCH" tag1="85%" tag2="HIKE ODDS" chipL="JAN" chipS="HIKE?" chip2L="CME" chip2S="85%"/><Bull p={[4.5,0,-3.4]} t={t} pose="shrug" s={0.9}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S5 question/NFA 25.1-31.4 - bull small left, NFA board big uncovered */
const K5: Key[] = [{t:25.1,pos:[-1.8,4.7,17.8],look:[0.4,4.5,-6],fov:60},{t:27.8,pos:[0.6,4.4,16.2],look:[0.3,4.6,-6],fov:58},{t:31.4,pos:[0,4.3,15.2],look:[0.3,4.6,-6],fov:57}];
const S5=({t}:Ctx)=>{const qK=seg(t,25.1,25.55,Easing.out(Easing.back(1.7)));const nK=seg(t,28.66,29.06,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K5} impacts={[[25.23,0.08],[28.79,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#1a2740" b="#121e33" unit={2.4} w={60} d={52}/><CircuitWall accent="#c9a227"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
{qK>0.02&&t<28.66?<group position={[0.8,11.2,-10.6]} scale={[qK,qK,1]}><Board p={[0,0,0]} w={14.5} bg="#0f1e2a" frame="#38b6d9" lines={[{t:"STRONG ECONOMY,",s:80,c:"#2fd46a"},{t:"STICKY INFLATION?",s:80,c:"#ffd36a"}]}/></group>:null}
{(qK>0.02&&t<28.66)?<Sign p={[0.8,15.6,-11]} s={[11.0,1.2]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={235} frame="#c9a227"/>:null}
{nK>0.02?<group position={[0,9.4,-9.2]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={15.4} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:104,c:"#ff9a8a"},{t:"ADVICE",s:104,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[-4.55,0,-3.5]} t={t} pose="shrug" s={0.7}/></>);};

const CUTS=[0,10.96,17.9,20.7,25.1,31.4];
export const MwV121: React.FC=()=>{const f=useCurrentFrame(),t=f/FPS;return(
<AbsoluteFill style={{background:"#000"}}><Audio src={staticFile("mix.wav")}/>
<Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1e3a">{(c)=><S1 {...c}/>}</Scene>
<Scene start={CUTS[1]} end={CUTS[2]} bg="#1c0c0a" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
<Scene start={CUTS[2]} end={CUTS[3]} bg="#1a140a" trans="flash">{(c)=><S3 {...c}/>}</Scene>
<Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1420" trans="whip">{(c)=><S4 {...c}/>}</Scene>
<Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="zoom">{(c)=><S5 {...c}/>}</Scene>
<Grade t={t} shaft={false} tint={t<10.96?"rgba(47,212,106,.06)":t<20.7?"rgba(255,90,76,.05)":"rgba(80,180,255,.05)"}/>
<Captions/></AbsoluteFill>);};
