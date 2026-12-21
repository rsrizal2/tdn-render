// Market Wire #113 - AST SpaceMobile +21% Monday, carrier JV first pick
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











/* HQ hero: giant detailed direct-to-device satellite — paneled bus, solar wings with cell grid,
   phased-array face, dish, blinking beacons, Earth limb + signal rings below */
const SolarWing=({x,t,ph}:{x:number;t:number;ph:number})=>(
 <group position={[x,0.55,0]} rotation={[0.12,Math.sin(t*0.6+ph)*0.14,0]}>
  <Box p={[0,0,-0.09]} s={[2.5,1.35,0.1]} color="#8a94a6" line={2}/>
  <CanvasPlane p={[0,0,0]} s={[2.4,1.25]} px={[600,290]} draw={(c,W,H)=>{
    const g=c.createLinearGradient(0,0,W,H); g.addColorStop(0,"#1d4ed8"); g.addColorStop(0.5,"#0b2a6b"); g.addColorStop(1,"#38b6d9");
    c.fillStyle=g; c.fillRect(0,0,W,H);
    c.strokeStyle="#9fd8ff"; c.lineWidth=3;
    for(let i=0;i<=10;i++){c.beginPath();c.moveTo(i*W/10,0);c.lineTo(i*W/10,H);c.stroke();}
    for(let j=0;j<=4;j++){c.beginPath();c.moveTo(0,j*H/4);c.lineTo(W,j*H/4);c.stroke();}
    c.fillStyle="rgba(255,255,255,0.20)"; c.beginPath(); c.moveTo(0,H); c.lineTo(W*0.45,0); c.lineTo(W*0.7,0); c.lineTo(W*0.25,H); c.fill();
  }}/>
 </group>);
const SatHero=({x=1.6,z=-4.2,t=0,s=1,accent="#38b6d9"}:{x?:number;z?:number;t?:number;s?:number;accent?:string})=>{
 const yaw=Math.sin(t*0.5)*0.3, bob=Math.sin(t*1.4)*0.16, blink=(Math.sin(t*6)>0.4)?1:0.15;
 return(<group position={[x,3.6+bob,z]} rotation={[0.05,yaw,Math.sin(t*0.7)*0.04]} scale={[s,s,s]}>
 <Glow p={[0,0.4,-1.2]} r={4.2} color={accent} o={0.20}/>
 {/* Earth limb below */}
 <Ball p={[0,-5.0,-0.8]} r={2.3} color="#1450a0" s={[1.6,0.55,1]} ink={0.03}/>
 <Ball p={[-1.5,-4.05,0.35]} r={0.55} color="#2fd46a" s={[1.4,0.5,0.7]} ink={0.02}/>
 <Ball p={[1.6,-4.15,0.3]} r={0.45} color="#2fd46a" s={[1.3,0.5,0.7]} ink={0.02}/>
 {/* signal rings to Earth */}
 <Cyl p={[0,-2.15,0.35]} rt={0.09} rb={0.85} h={1.9} color={accent} line={0}/>
 {[0,1].map(i=>{const k=((t*0.55+i/2)%1);return <Ball key={i} p={[0,-1.35-k*1.7,0.45]} r={0.13} color="#ffffff" ink={0}/>;})}
 {/* solar wings + booms */}
 <Box p={[-1.95,0.55,0]} s={[1.3,0.16,0.16]} color="#c9d4e4" line={1}/>
 <Box p={[1.95,0.55,0]} s={[1.3,0.16,0.16]} color="#c9d4e4" line={1}/>
 <SolarWing x={-3.05} t={t} ph={0}/><SolarWing x={3.05} t={t} ph={2}/>
 {/* main bus with panel/marking texture */}
 <Box p={[0,0.55,0]} s={[2.3,2.5,1.5]} color="#dfe7f2" line={3}/>
 <CanvasPlane p={[0,0.55,0.77]} s={[2.2,2.4]} px={[440,480]} draw={(c,W,H)=>{
   c.fillStyle="#e8eef7"; c.fillRect(0,0,W,H);
   c.strokeStyle="#8a94a6"; c.lineWidth=4;
   for(let i=1;i<4;i++){c.beginPath();c.moveTo(i*W/4,0);c.lineTo(i*W/4,H);c.stroke();}
   for(let j=1;j<5;j++){c.beginPath();c.moveTo(0,j*H/5);c.lineTo(W,j*H/5);c.stroke();}
   c.fillStyle="#c9a227"; c.fillRect(0,H*0.30,W,14); c.fillRect(0,H*0.72,W,14);
   c.fillStyle="#101828"; c.font="900 92px Inter, Arial"; c.textAlign="center"; c.fillText("AST",W/2,H*0.24);
   c.fillStyle="#1450a0"; c.font="900 44px Inter, Arial"; c.fillText("SPACEMOBILE",W/2,H*0.64);
   c.fillStyle="#e5233a"; c.font="900 40px Inter, Arial"; c.fillText("DIRECT-TO-DEVICE",W/2,H*0.90);
 }}/>
 {/* phased-array face + dish + mast */}
 <Box p={[0,-1.05,0.35]} s={[1.9,0.55,0.9]} color="#101828" line={2}/>
 <Cyl p={[0,2.15,0]} rt={0.07} h={0.9} color="#c9d4e4" line={1}/>
 <Ball p={[0,2.68,0]} r={0.16} color="#ff5a4c" ink={0.01}/>
 <Glow p={[0,2.68,0.3]} r={0.55} color="#ff5a4c" o={0.35*blink}/>
 <Cyl p={[-0.85,1.95,0.3]} rt={0.42} rb={0.1} h={0.35} color="#f5f7fa" line={2} rot={[0.7,0,0.5]}/>
 </group>);};
/* background starfield / orbit panels for depth */
const StarWall=({accent="#38b6d9"}:{accent?:string})=>(<>
 {[-8.6,8.6].map((x,i)=>(<CanvasPlane key={i} p={[x,6.4,-11.6]} s={[5.6,10.5]} px={[448,840]} draw={(c,W,H)=>{
   c.fillStyle="#060d1f";c.fillRect(0,0,W,H);
   for(let j=0;j<110;j++){c.fillStyle=j%5?"#ffffff":accent;c.globalAlpha=0.35+((j*37)%60)/100;
     c.beginPath();c.arc((j*173)%W,(j*257)%H,j%7?2.5:4.5,0,7);c.fill();}
   c.globalAlpha=0.6;c.strokeStyle=accent;c.lineWidth=5;
   c.beginPath();c.ellipse(W/2,H/2,W*0.44,H*0.3,-0.5,0,7);c.stroke();
   c.globalAlpha=1;
 }}/>))}
 <Box p={[-6.1,6.4,-11.4]} s={[0.16,11.5,0.16]} color={accent} line={0}/>
 <Box p={[6.1,6.4,-11.4]} s={[0.16,11.5,0.16]} color={accent} line={0}/>
</>);

/* S1 hook +21% carrier pick 0-8.29 */
const K1: Key[] = [{t:0,pos:[0,4.6,18.2],look:[0,4.4,-6],fov:60},{t:2.6,pos:[-2.6,5.2,16.4],look:[0.4,4.4,-6],fov:58},{t:5.2,pos:[2.4,4.0,15.2],look:[-0.3,4.3,-6],fov:57},{t:8.29,pos:[1.6,4.3,15.4],look:[0,4.3,-6],fov:57}];
const S1=({t}:Ctx)=>{const aK=seg(t,4.37,4.82,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K1} impacts={[[0.15,0.1],[4.5,0.1]]}/><Lights warm="#ffe2c4"/>
<Floor kind="tile" a="#0e1a30" b="#0a1424" unit={2.4} w={60} d={56}/><StarWall accent="#38b6d9"/>
<Box p={[0,6.2,-12.5]} s={[30,12.4,0.4]} color="#081226" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="MARKET WIRE — ASTS" bg="#101828" fg="#ffd36a" size={150} frame="#c9a227"/>
{t<4.37?<Board p={[0,11.2,-10.6]} w={16.0} bg="#0f2a1c" frame="#2fd46a" lines={[{t:"+21% MONDAY",s:104,c:"#2fd46a"},{t:"AST SPACEMOBILE",s:80,c:"#f5f7fa"}]}/>:null}
{aK>0.02?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#0f2a1c" frame="#2fd46a" lines={[{t:"AT&T + T-MOBILE",s:82,c:"#8ae8ff"},{t:"+ VERIZON PICK AST",s:76,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#38b6d9" o={0.12}/>
<Tile p={[-3.4,6.35,-8.6]} label="ASTS MONDAY" value="+21%" pct="ROCKETED" up={true}/>
<Tile p={[3.4,6.35,-8.6]} label="FIRST PICK" value="3 CARRIERS" pct="JV CHOICE" up={true}/>
<SatHero x={1.55} z={-3.2} s={1.32} t={t} accent="#38b6d9"/><Bull p={[-4.7,0,-3.4]} t={t} pose="point" headTilt={0.1}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S2 phones straight to satellites 8.29-15.15 */
const K2: Key[] = [{t:8.29,pos:[2.2,4.8,17.6],look:[-0.3,4.3,-6],fov:60},{t:10.6,pos:[-2.4,3.9,15.4],look:[0.3,4.2,-6],fov:57},{t:12.99,pos:[1.8,5.5,14.8],look:[-0.2,4.5,-6],fov:56},{t:15.15,pos:[-1.4,4.3,15.8],look:[0,4.3,-6],fov:57}];
const S2=({t}:Ctx)=>{const aK=seg(t,8.29,8.74,Easing.out(Easing.back(1.7)));const bK=seg(t,12.99,13.44,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K2} impacts={[[8.45,0.09],[13.15,0.1]]}/><Lights warm="#d8f4ff"/>
<Floor kind="tile" a="#10243a" b="#0b1a2c" unit={2.4} w={60} d={52}/><StarWall accent="#2fd46a"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#0a1c30" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="NO TOWERS NEEDED" bg="#101828" fg="#ffd36a" size={190} frame="#c9a227"/>
{aK>0.02&&t<12.99?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#0f2a3a" frame="#38b6d9" lines={[{t:"ORDINARY PHONES,",s:78,c:"#8ae8ff"},{t:"STRAIGHT TO SATELLITES",s:66,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#0f2a1c" frame="#2fd46a" lines={[{t:"13 SATELLITES",s:96,c:"#2fd46a"},{t:"ALREADY IN ORBIT",s:72,c:"#ffd36a"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#2fd46a" o={0.1}/>
<Tile p={[-3.4,6.35,-8.6]} label="DEAD ZONES" value="NO TOWERS" pct="COVERAGE" up={true}/>
<Tile p={[3.4,6.35,-8.6]} label="IN ORBIT" value="13 SATS" pct="ALREADY UP" up={true}/>
<SatHero x={-1.55} z={-3.2} s={1.32} t={t} accent="#2fd46a"/><Bull p={[4.7,0,-3.4]} t={t} pose="thumb" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S3 the catch 15.15-22.68 */
const K3: Key[] = [{t:15.15,pos:[-2.2,4.7,17.6],look:[0.3,4.3,-6],fov:60},{t:17.6,pos:[2.5,5.3,15.6],look:[-0.3,4.4,-6],fov:57},{t:20.0,pos:[-2.0,3.9,14.9],look:[0.2,4.2,-6],fov:56},{t:22.68,pos:[1.5,4.6,15.6],look:[0,4.3,-6],fov:57}];
const S3=({t}:Ctx)=>{const aK=seg(t,15.15,15.6,Easing.out(Easing.back(1.7)));const bK=seg(t,19.75,20.2,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K3} impacts={[[15.3,0.09],[19.9,0.09]]}/><Lights warm="#ffe0c4"/>
<Floor kind="tile" a="#2a1e12" b="#1f160c" unit={2.4} w={60} d={52}/><StarWall accent="#ffb020"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#241a0e" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="BUT HERE'S THE CATCH" bg="#101828" fg="#ffb020" size={170} frame="#ffb020"/>
{aK>0.02&&t<19.75?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a1e08" frame="#ffb020" lines={[{t:"IN PRINCIPLE ONLY",s:82,c:"#ffb020"},{t:"NON-EXCLUSIVE",s:84,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"NO FINAL CONTRACT",s:76,c:"#ff5a4c"},{t:"NO TERMS DISCLOSED",s:72,c:"#ffd36a"}]}/></group>:null}
<Tile p={[-3.4,6.35,-8.6]} label="DEAL STATUS" value="IN PRINCIPLE" pct="NOT FINAL" up={false}/>
<Tile p={[3.4,6.35,-8.6]} label="EXCLUSIVE?" value="NO" pct="RIVALS STAY" up={false}/>
<SatHero x={1.55} z={-3.2} s={1.32} t={t} accent="#ffb020"/><Bull p={[-4.7,0,-3.4]} t={t} pose="shrug" s={0.8}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S4 2027 + question/NFA 22.68-32.5 — bull small left, NFA board big uncovered */
const K4: Key[] = [{t:22.68,pos:[-1.8,4.7,17.8],look:[0.4,4.5,-6],fov:60},{t:25.5,pos:[0.6,4.4,16.2],look:[0.3,4.6,-6],fov:58},{t:27.21,pos:[-0.6,4.5,16.6],look:[0.4,4.6,-6],fov:58},{t:29.51,pos:[0.4,4.35,15.6],look:[0.3,4.6,-6],fov:57},{t:32.5,pos:[0,4.3,15.2],look:[0.3,4.6,-6],fov:57}];
const S4=({t}:Ctx)=>{const aK=seg(t,22.68,23.13,Easing.out(Easing.back(1.7)));const qK=seg(t,27.21,27.66,Easing.out(Easing.back(1.7)));const nK=seg(t,29.51,29.91,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K4} impacts={[[22.85,0.08],[27.35,0.08],[29.65,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#1a2740" b="#121e33" unit={2.4} w={60} d={52}/><StarWall accent="#c9a227"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
{aK>0.02&&t<27.21?<group position={[0.8,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.5} bg="#0f2a3a" frame="#38b6d9" lines={[{t:"SERVICE TARGET:",s:78,c:"#8ae8ff"},{t:"2027",s:130,c:"#2fd46a"},{t:"IF APPROVALS LAND",s:64,c:"#ffd36a"}]}/></group>:null}
{qK>0.02&&t<29.51?<group position={[0.8,11.2,-10.6]} scale={[qK,qK,1]}><Board p={[0,0,0]} w={14.5} bg="#0f1e2a" frame="#38b6d9" lines={[{t:"FIRST PICK,",s:92,c:"#2fd46a"},{t:"OR FIRST",s:92,c:"#ffd36a"},{t:"IN LINE?",s:104,c:"#ff5a4c"}]}/></group>:null}
{(t<29.51)?<Sign p={[0.8,15.6,-11]} s={[11.0,1.2]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={235} frame="#c9a227"/>:null}
{nK>0.02?<group position={[0.3,9.4,-9.2]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={15.4} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:104,c:"#ff9a8a"},{t:"ADVICE",s:104,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[-4.55,0,-3.5]} t={t} pose="shrug" s={0.7}/></>);};

const CUTS=[0,8.29,15.15,22.68,32.5];
export const MwV113: React.FC=()=>{const f=useCurrentFrame(),t=f/FPS;return(
<AbsoluteFill style={{background:"#000"}}><Audio src={staticFile("mix.wav")}/>
<Scene first start={CUTS[0]} end={CUTS[1]} bg="#060d1f">{(c)=><S1 {...c}/>}</Scene>
<Scene start={CUTS[1]} end={CUTS[2]} bg="#081426" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
<Scene start={CUTS[2]} end={CUTS[3]} bg="#140f06" trans="flash">{(c)=><S3 {...c}/>}</Scene>
<Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1120" trans="whip">{(c)=><S4 {...c}/>}</Scene>
<Grade t={t} shaft={false} tint={t<8.29?"rgba(90,200,255,.07)":t<15.15?"rgba(110,255,190,.06)":t<22.68?"rgba(255,180,80,.07)":"rgba(255,200,110,.05)"}/>
<Captions/></AbsoluteFill>);};
