// Market Wire #107 - Micron -6.22% after record $63.61B quarter
// Fool/AInvest/WSJ 18 Dec 2026: rev $63.61B +366% YoY, EPS adj $39.93 beat, close Fri $806.37 -6.22% (-$53.44) after >11% intraday plunge, guidance ~$68B barely above $67.64B consensus below >$70B hopes, export controls + weak China. Bull host, NFA uncovered. 967 frames 32.23s.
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









/* share-certificate stack prop */
const Shares=({x=1.4,z=-4.6,s=1}:{x?:number;z?:number;s?:number})=>(<group position={[x,0,z]} scale={[s,s,s]}>
{[0,1,2,3,4].map((i)=>(<Box key={i} p={[(i%2?0.12:-0.12),0.28+i*0.34,0]} s={[3.6,0.3,2.0]} color={i%2?"#e9e4d8":"#c9a227"} line={2}/>))}
<Box p={[0,2.75,-0.2]} s={[3.2,1.9,0.14]} color="#f5f7fa" line={2} rot={[-0.12,0,0.06]}/>
<CanvasPlane p={[0,2.75,0.02]} s={[2.9,1.5]} px={[384,200]} draw={(c,W,H)=>{c.clearRect(0,0,W,H);c.fillStyle="#101828";c.textAlign="center";c.textBaseline="middle";c.font="900 92px Inter, Arial";c.fillText("MU",W/2,H/2-34);c.fillStyle="#c22a1e";c.font="900 54px Inter, Arial";c.fillText("-6.22%",W/2,H/2+52);}}/>
</group>);









/* HQ hero: giant detailed Micron memory chip on PCB, gold pins/traces, slow yaw+bob */
const ChipHero=({x=1.6,z=-4.2,t=0,s=1,accent="#2fd46a"}:{x?:number;z?:number;t?:number;s?:number;accent?:string})=>{
 const yaw=Math.sin(t*0.55)*0.34, bob=Math.sin(t*1.6)*0.14;
 const pins=[-1.8,-1.2,-0.6,0,0.6,1.2,1.8];
 return(<group position={[x,2.75+bob,z]} rotation={[0.06,yaw,Math.sin(t*0.8)*0.03]} scale={[s,s,s]}>
 {/* contact shadow + glow ring */}
 <Cyl p={[0,-2.62,0.3]} rt={2.9} h={0.06} color="#000000" line={0}/>
 <Glow p={[0,0,-0.9]} r={3.6} color={accent} o={0.16}/>
 {/* PCB substrate with procedural traces */}
 <Box p={[0,0,-0.32]} s={[5.3,4.5,0.28]} color="#0d4d33" line={3}/>
 <CanvasPlane p={[0,0,-0.16]} s={[5.1,4.3]} px={[1024,864]} draw={(c,W,H)=>{
   c.fillStyle="#0d5c3d";c.fillRect(0,0,W,H);
   c.strokeStyle="#d8b84a";c.lineWidth=7;
   for(let i=0;i<26;i++){const y=40+i*32;c.beginPath();c.moveTo(0,y);c.lineTo(W*0.28,y);c.lineTo(W*0.42,y+((i%3)-1)*46);c.lineTo(W,y+((i%3)-1)*46);c.stroke();}
   c.fillStyle="#f2d06b";for(let i=0;i<70;i++){c.beginPath();c.arc((i*149)%W,(i*211)%H,9,0,7);c.fill();}
   c.strokeStyle="rgba(255,255,255,.55)";c.lineWidth=4;c.strokeRect(26,26,W-52,H-52);
 }}/>
 {/* gold edge pins */}
 {pins.map((v,i)=>(<React.Fragment key={i}>
   <Box p={[v,2.42,-0.2]} s={[0.34,0.5,0.18]} color="#e8c85a" line={1}/>
   <Box p={[v,-2.42,-0.2]} s={[0.34,0.5,0.18]} color="#e8c85a" line={1}/>
   <Box p={[-2.82,v*0.92,-0.2]} s={[0.5,0.34,0.18]} color="#e8c85a" line={1}/>
   <Box p={[2.82,v*0.92,-0.2]} s={[0.5,0.34,0.18]} color="#e8c85a" line={1}/>
 </React.Fragment>))}
 {/* chip package + die window + markings */}
 <Box p={[0,0,0.18]} s={[3.7,3.1,0.62]} color="#141a26" line={4}/>
 <Box p={[0,0.18,0.52]} s={[2.5,1.9,0.1]} color="#1d2a44" line={2}/>
 <CanvasPlane p={[0,0.18,0.6]} s={[2.4,1.8]} px={[720,540]} draw={(c,W,H)=>{
   const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,"#274b8f");g.addColorStop(0.5,"#101c38");g.addColorStop(1,"#3a2a7a");
   c.fillStyle=g;c.fillRect(0,0,W,H);
   c.strokeStyle="rgba(138,232,255,.8)";c.lineWidth=5;
   for(let i=0;i<9;i++){c.beginPath();c.moveTo(40+i*80,30);c.lineTo(40+i*80,H-30);c.stroke();c.beginPath();c.moveTo(30,40+i*58);c.lineTo(W-30,40+i*58);c.stroke();}
   c.fillStyle="#ffffff";c.textAlign="center";c.textBaseline="middle";
   c.font="900 118px Inter, Arial";c.fillText("MICRON",W/2,H/2-58);
   c.fillStyle="#8ae8ff";c.font="900 64px Inter, Arial";c.fillText("HBM MEMORY",W/2,H/2+52);
 }}/>
 <CanvasPlane p={[0,-1.28,0.52]} s={[3.3,0.55]} px={[900,150]} draw={(c,W,H)=>{
   c.clearRect(0,0,W,H);c.fillStyle="#ffd36a";c.textAlign="center";c.textBaseline="middle";
   c.font="900 82px Inter, Arial";c.fillText("MU  •  $63.61B RECORD",W/2,H/2);
 }}/>
 {/* corner screws */}
 {[[-2.35,1.95],[2.35,1.95],[-2.35,-1.95],[2.35,-1.95]].map(([cx,cy],i)=>(
   <Cyl key={i} p={[cx,cy,-0.05]} rt={0.17} h={0.16} color="#c9d4e8" line={1} rot={[Math.PI/2,0,0]}/>))}
 </group>);};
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

/* S1 hook+record+EPS 0-13.03 */
const K1: Key[] = [{t:0,pos:[0,4.6,18.2],look:[0,4.4,-6],fov:60},{t:3.2,pos:[-2.6,5.2,16.4],look:[0.4,4.4,-6],fov:58},{t:6.4,pos:[2.4,4.0,15.2],look:[-0.3,4.3,-6],fov:57},{t:9.6,pos:[-2.0,5.4,14.6],look:[0.3,4.5,-6],fov:56},{t:13.03,pos:[1.6,4.3,15.4],look:[0,4.3,-6],fov:57}];
const S1=({t}:Ctx)=>{const aK=seg(t,6.17,6.62,Easing.out(Easing.back(1.7)));const bK=seg(t,9.14,9.59,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K1} impacts={[[0.15,0.1],[6.3,0.09],[9.3,0.1]]}/><Lights warm="#d8e6ff"/>
<Floor kind="tile" a="#2c2016" b="#1e150e" unit={2.4} w={60} d={56}/><CircuitWall accent="#e5233a"/>
<Box p={[0,6.2,-12.5]} s={[30,12.4,0.4]} color="#2a1a12" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="MARKET WIRE — MICRON" bg="#101828" fg="#ffd36a" size={160} frame="#c9a227"/>
{t<6.17?<Board p={[0,11.2,-10.6]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"MICRON RECORD $63.61B",s:80,c:"#2fd46a"},{t:"STOCK -6.22%",s:96,c:"#ff5a4c"}]}/>:null}
{aK>0.02&&t<9.14?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#2fd46a" lines={[{t:"REVENUE +366%",s:96,c:"#2fd46a"},{t:"YEAR ON YEAR",s:88,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#2fd46a" lines={[{t:"EPS ADJ $39.93",s:96,c:"#f5f7fa"},{t:"BOTH BEAT ESTIMATES",s:72,c:"#2fd46a"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#e5233a" o={0.12}/>
<Tile p={[-3.4,5.6,-8.6]} label="RECORD Q1" value="$63.61B" pct="+366% YOY" up={true}/>
<Tile p={[3.4,5.6,-8.6]} label="FRIDAY CLOSE" value="-6.22%" pct="$806.37" up={false}/>
<ChipHero x={1.7} t={t} accent="#2fd46a"/><Bull p={[-4.7,0,-3.4]} t={t} pose="point" headTilt={0.1}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S2 close/intraday 13.03-19.77 */
const K2: Key[] = [{t:13.03,pos:[2.2,4.8,17.6],look:[-0.3,4.3,-6],fov:60},{t:15.6,pos:[-2.4,3.9,15.4],look:[0.3,4.2,-6],fov:57},{t:17.9,pos:[1.8,5.5,14.8],look:[-0.2,4.5,-6],fov:56},{t:19.77,pos:[-1.4,4.3,15.8],look:[0,4.3,-6],fov:57}];
const S2=({t}:Ctx)=>{const aK=seg(t,13.03,13.48,Easing.out(Easing.back(1.7)));const bK=seg(t,17.77,18.22,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K2} impacts={[[13.2,0.1],[17.9,0.1]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#33241a" b="#241a10" unit={2.4} w={60} d={52}/><CircuitWall accent="#c9a227"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#2e2114" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="RECORD, THEN RED" bg="#101828" fg="#ffd36a" size={190} frame="#c9a227"/>
{aK>0.02&&t<17.77?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#e5233a" lines={[{t:"CLOSED $806.37",s:96,c:"#ffd36a"},{t:"DOWN $53.44 FRIDAY",s:80,c:"#ff5a4c"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"INTRADAY PLUNGE",s:88,c:"#f5f7fa"},{t:"OVER 11%",s:110,c:"#ff5a4c"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#c9a227" o={0.1}/>
<Tile p={[-3.4,5.6,-8.6]} label="CLOSE" value="$806.37" pct="-$53.44" up={false}/>
<Tile p={[3.4,5.6,-8.6]} label="INTRADAY" value="-11%+" pct="PLUNGE" up={false}/>
<ChipHero x={-1.7} t={t} accent="#e5233a"/><Bull p={[4.7,0,-3.4]} t={t} pose="down" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S3 guidance/export-China 19.77-27.15 */
const K3: Key[] = [{t:19.77,pos:[-2.2,4.7,17.6],look:[0.3,4.3,-6],fov:60},{t:22.5,pos:[2.5,5.3,15.6],look:[-0.3,4.4,-6],fov:57},{t:24.6,pos:[-2.0,3.9,14.9],look:[0.2,4.2,-6],fov:56},{t:27.15,pos:[1.5,4.6,15.6],look:[0,4.3,-6],fov:57}];
const S3=({t}:Ctx)=>{const aK=seg(t,19.77,20.22,Easing.out(Easing.back(1.7)));const bK=seg(t,22.49,22.94,Easing.out(Easing.back(1.7)));const cK=seg(t,24.48,24.93,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K3} impacts={[[19.9,0.09],[22.6,0.1],[24.6,0.09]]}/><Lights warm="#cfd8ff"/>
<Floor kind="tile" a="#1a2740" b="#121e33" unit={2.4} w={60} d={52}/><CircuitWall accent="#38b6d9"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="NOT ENOUGH?" bg="#101828" fg="#8ae8ff" size={210} frame="#38b6d9"/>
{aK>0.02&&t<22.49?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#38b6d9" lines={[{t:"GUIDANCE ~$68B",s:96,c:"#f5f7fa"},{t:"BARELY BEAT CONSENSUS",s:68,c:"#ffd36a"}]}/></group>:null}
{bK>0.02&&t<24.48?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#e5233a" lines={[{t:"BELOW HOPES",s:88,c:"#f5f7fa"},{t:"ABOVE $70 BILLION",s:84,c:"#ff5a4c"}]}/></group>:null}
{cK>0.02?<group position={[0,11.2,-10.6]} scale={[cK,cK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"EXPORT CONTROLS +",s:80,c:"#f5f7fa"},{t:"WEAK CHINA DEMAND",s:80,c:"#ff5a4c"}]}/></group>:null}
<Tile p={[-3.4,5.6,-8.6]} label="GUIDANCE" value="~$68B" pct="VS $67.64B" up={true}/>
<Tile p={[3.4,5.6,-8.6]} label="HOPES" value=">$70B" pct="MISSED" up={false}/>
<ChipHero x={1.7} t={t} accent="#38b6d9"/><Bull p={[-4.7,0,-3.4]} t={t} pose="shrug" s={0.8}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S4 question/NFA 27.15-32.23 — bull small left, NFA board big uncovered */
const K4: Key[] = [{t:27.15,pos:[-1.8,4.7,17.8],look:[0.4,4.5,-6],fov:60},{t:29.4,pos:[0.6,4.4,16.2],look:[0.3,4.6,-6],fov:58},{t:32.23,pos:[0,4.3,15.2],look:[0.3,4.6,-6],fov:57}];
const S4=({t}:Ctx)=>{const qK=seg(t,27.15,27.6,Easing.out(Easing.back(1.7)));const nK=seg(t,29.37,29.77,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K4} impacts={[[27.3,0.08],[29.5,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#1a2740" b="#121e33" unit={2.4} w={60} d={52}/><CircuitWall accent="#c9a227"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
{qK>0.02&&t<29.37?<group position={[0.8,11.2,-10.6]} scale={[qK,qK,1]}><Board p={[0,0,0]} w={14.5} bg="#0f1e2a" frame="#38b6d9" lines={[{t:"BOOM OVER,",s:96,c:"#ff5a4c"},{t:"OR EXPECTATIONS",s:80,c:"#ffd36a"},{t:"TOO HIGH?",s:96,c:"#2fd46a"}]}/></group>:null}
{(qK>0.02&&t<29.37)?<Sign p={[0.8,15.6,-11]} s={[11.0,1.2]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={235} frame="#c9a227"/>:null}
{nK>0.02?<group position={[0.3,9.4,-9.2]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={15.4} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:104,c:"#ff9a8a"},{t:"ADVICE",s:104,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[-4.55,0,-3.5]} t={t} pose="shrug" s={0.7}/></>);};

const CUTS=[0,13.03,19.77,27.15,32.23];
export const MwV107: React.FC=()=>{const f=useCurrentFrame(),t=f/FPS;return(
<AbsoluteFill style={{background:"#000"}}><Audio src={staticFile("mix.wav")}/>
<Scene first start={CUTS[0]} end={CUTS[1]} bg="#140e0a">{(c)=><S1 {...c}/>}</Scene>
<Scene start={CUTS[1]} end={CUTS[2]} bg="#241a12" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
<Scene start={CUTS[2]} end={CUTS[3]} bg="#0a1120" trans="flash">{(c)=><S3 {...c}/>}</Scene>
<Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1120" trans="whip">{(c)=><S4 {...c}/>}</Scene>
<Grade t={t} shaft={false} tint={t<13.03?"rgba(255,120,110,.06)":t<19.77?"rgba(255,200,110,.06)":t<27.15?"rgba(120,190,255,.06)":"rgba(255,200,110,.05)"}/>
<Captions/></AbsoluteFill>);};
