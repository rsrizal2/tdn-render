// Market Wire #108 - Ether +8.5% Saturday short squeeze, Sunday cooling
// CoinDesk via CoinCentral/TokenPost 19 Dec 2026: ETH +8.5% to $1,565/24h, SOL +9.48% $60.10, DOGE +9.9% $0.0504, $313M BTC+ETH shorts liquidated (ETH shorts $141.8M = 85%). Sunday cooling: ETH ~$1,543-1,557 (CoinGecko 07:09 GMT $1,543.25 -1.34%; Finnhub 12:56 UTC $1,557.24 -0.38%). Bull host, NFA uncovered. 961 frames 32.03s.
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










/* HQ hero: giant detailed Ether coin (procedural face, diamond logo, rim ticks) + SOL/DOGE support coins */
const CoinFace=({p,r,label,sub,bg,fg}:{p:V3;r:number;label:string;sub:string;bg:string;fg:string})=>(
 <CanvasPlane p={p} s={[r*2,r*2]} px={[768,768]} draw={(c,W,H)=>{
   const g=c.createRadialGradient(W*0.38,H*0.34,60,W/2,H/2,W/2);
   g.addColorStop(0,"#ffffff");g.addColorStop(0.25,bg);g.addColorStop(1,"#101828");
   c.fillStyle=g;c.beginPath();c.arc(W/2,H/2,W/2-4,0,7);c.fill();
   c.strokeStyle=fg;c.lineWidth=10;c.beginPath();c.arc(W/2,H/2,W/2-34,0,7);c.stroke();
   c.lineWidth=4;c.beginPath();c.arc(W/2,H/2,W/2-64,0,7);c.stroke();
   for(let i=0;i<48;i++){const a=i/48*Math.PI*2;c.strokeStyle=fg;c.lineWidth=i%4?4:9;c.beginPath();
     c.moveTo(W/2+Math.cos(a)*(W/2-58),H/2+Math.sin(a)*(H/2-58));
     c.lineTo(W/2+Math.cos(a)*(W/2-30),H/2+Math.sin(a)*(H/2-30));c.stroke();}
   // diamond logo
   c.fillStyle=fg;c.beginPath();
   c.moveTo(W/2,H*0.16);c.lineTo(W*0.66,H*0.44);c.lineTo(W/2,H*0.56);c.lineTo(W*0.34,H*0.44);c.closePath();c.fill();
   c.globalAlpha=0.72;c.beginPath();
   c.moveTo(W*0.34,H*0.50);c.lineTo(W/2,H*0.62);c.lineTo(W*0.66,H*0.50);c.lineTo(W/2,H*0.84);c.closePath();c.fill();
   c.globalAlpha=1;c.textAlign="center";c.textBaseline="middle";
   c.fillStyle="#ffffff";c.font="900 74px Inter, Arial";c.fillText(label,W/2,H*0.88);
   c.fillStyle=fg;c.font="900 46px Inter, Arial";c.fillText(sub,W/2,H*0.115);
 }}/>);
const SmallCoin=({x,y,z,r,label,sub,bg,fg,t,ph}:{x:number;y:number;z:number;r:number;label:string;sub:string;bg:string;fg:string;t:number;ph:number})=>(
 <group position={[x,y+Math.sin(t*1.9+ph)*0.16,z]} rotation={[0,Math.sin(t*0.9+ph)*0.3,0]}>
   <Cyl p={[0,0,0]} rt={r} h={0.22} color={bg} line={3} rot={[Math.PI/2,0,0]}/>
   <CoinFace p={[0,0,0.13]} r={r*0.96} label={label} sub={sub} bg={bg} fg={fg}/>
 </group>);
const CoinHero=({x=1.6,z=-4.2,t=0,s=1,accent="#627eea"}:{x?:number;z?:number;t?:number;s?:number;accent?:string})=>{
 const yaw=Math.sin(t*0.55)*0.32, bob=Math.sin(t*1.6)*0.14;
 return(<group position={[x,3.1+bob,z]} rotation={[0.04,yaw,Math.sin(t*0.8)*0.03]} scale={[s,s,s]}>
 <Cyl p={[0,-3.0,0.3]} rt={2.9} h={0.06} color="#000000" line={0}/>
 <Glow p={[0,0,-1.0]} r={3.8} color={accent} o={0.18}/>
 <Cyl p={[0,0,0]} rt={2.55} h={0.42} color="#3c4a8f" line={4} rot={[Math.PI/2,0,0]}/>
 <CoinFace p={[0,0,0.23]} r={2.45} label="ETHER" sub="ETH +8.5%" bg="#627eea" fg="#c7d2ff"/>
 <SmallCoin x={-3.1} y={-1.5} z={0.7} r={1.05} label="SOL" sub="+9.48%" bg="#14f195" fg="#0b3d2a" t={t} ph={0}/>
 <SmallCoin x={3.15} y={-1.65} z={0.7} r={0.95} label="DOGE" sub="+9.9%" bg="#c2a633" fg="#fff3c4" t={t} ph={2.1}/>
 <SmallCoin x={2.9} y={2.15} z={-0.5} r={0.62} label="BTC" sub="SHORTS" bg="#f7931a" fg="#fff0dd" t={t} ph={4.0}/>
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


/* S1 hook+squeeze 0-14.28 */
const K1: Key[] = [{t:0,pos:[0,4.6,18.2],look:[0,4.4,-6],fov:60},{t:3.4,pos:[-2.6,5.2,16.4],look:[0.4,4.4,-6],fov:58},{t:6.8,pos:[2.4,4.0,15.2],look:[-0.3,4.3,-6],fov:57},{t:10.4,pos:[-2.0,5.4,14.6],look:[0.3,4.5,-6],fov:56},{t:14.28,pos:[1.6,4.3,15.4],look:[0,4.3,-6],fov:57}];
const S1=({t}:Ctx)=>{const aK=seg(t,5.0,5.45,Easing.out(Easing.back(1.7)));const bK=seg(t,8.98,9.43,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K1} impacts={[[0.15,0.1],[5.1,0.09],[9.1,0.1]]}/><Lights warm="#d8e6ff"/>
<Floor kind="tile" a="#1a2740" b="#121e33" unit={2.4} w={60} d={56}/><CircuitWall accent="#627eea"/>
<Box p={[0,6.2,-12.5]} s={[30,12.4,0.4]} color="#141c33" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="MARKET WIRE — ETHER" bg="#101828" fg="#ffd36a" size={160} frame="#c9a227"/>
{t<5.0?<Board p={[0,11.2,-10.6]} w={16.0} bg="#0f1e2a" frame="#2fd46a" lines={[{t:"ETHER +8.5% SATURDAY",s:76,c:"#2fd46a"},{t:"$1,565",s:110,c:"#f5f7fa"}]}/>:null}
{aK>0.02&&t<8.98?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"$313M SHORTS WIPED",s:84,c:"#ff5a4c"},{t:"BITCOIN + ETHER",s:80,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#e5233a" lines={[{t:"ETH SHORTS -$141.8M",s:80,c:"#ff5a4c"},{t:"85% OF LIQUIDATIONS",s:72,c:"#ffd36a"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#627eea" o={0.12}/>
<Tile p={[-3.4,6.35,-8.6]} label="ETHER SAT" value="$1,565" pct="+8.5%" up={true}/>
<Tile p={[3.4,6.35,-8.6]} label="SHORTS" value="$313M" pct="WIPED" up={false}/>
<CoinHero x={1.7} t={t} accent="#627eea"/><Bull p={[-4.7,0,-3.4]} t={t} pose="point" headTilt={0.1}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S2 SOL/DOGE 14.28-21.06 */
const K2: Key[] = [{t:14.28,pos:[2.2,4.8,17.6],look:[-0.3,4.3,-6],fov:60},{t:16.6,pos:[-2.4,3.9,15.4],look:[0.3,4.2,-6],fov:57},{t:18.8,pos:[1.8,5.5,14.8],look:[-0.2,4.5,-6],fov:56},{t:21.06,pos:[-1.4,4.3,15.8],look:[0,4.3,-6],fov:57}];
const S2=({t}:Ctx)=>{const aK=seg(t,14.28,14.73,Easing.out(Easing.back(1.7)));const bK=seg(t,17.89,18.34,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K2} impacts={[[14.4,0.1],[18.0,0.1]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#14291e" b="#0e1f16" unit={2.4} w={60} d={52}/><CircuitWall accent="#14f195"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#12241a" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="ALTCOINS RIPPED" bg="#101828" fg="#ffd36a" size={190} frame="#c9a227"/>
{aK>0.02&&t<17.89?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#0f2a1c" frame="#2fd46a" lines={[{t:"SOLANA +9.48%",s:96,c:"#2fd46a"},{t:"$60.10",s:100,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a2108" frame="#c9a227" lines={[{t:"DOGECOIN +9.9%",s:96,c:"#ffd36a"},{t:"PAST $0.05",s:96,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#14f195" o={0.1}/>
<Tile p={[-3.4,6.35,-8.6]} label="SOLANA" value="$60.10" pct="+9.48%" up={true}/>
<Tile p={[3.4,6.35,-8.6]} label="DOGECOIN" value="$0.0504" pct="+9.9%" up={true}/>
<CoinHero x={-1.7} t={t} accent="#14f195"/><Bull p={[4.7,0,-3.4]} t={t} pose="thumb" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S3 Sunday cooling 21.06-26.78 */
const K3: Key[] = [{t:21.06,pos:[-2.2,4.7,17.6],look:[0.3,4.3,-6],fov:60},{t:23.2,pos:[2.5,5.3,15.6],look:[-0.3,4.4,-6],fov:57},{t:25.2,pos:[-2.0,3.9,14.9],look:[0.2,4.2,-6],fov:56},{t:26.78,pos:[1.5,4.6,15.6],look:[0,4.3,-6],fov:57}];
const S3=({t}:Ctx)=>{const aK=seg(t,21.06,21.51,Easing.out(Easing.back(1.7)));const bK=seg(t,25.09,25.54,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K3} impacts={[[21.2,0.09],[25.2,0.09]]}/><Lights warm="#cfd8ff"/>
<Floor kind="tile" a="#1a2740" b="#121e33" unit={2.4} w={60} d={52}/><CircuitWall accent="#38b6d9"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="SUNDAY COOLED" bg="#101828" fg="#8ae8ff" size={210} frame="#38b6d9"/>
{aK>0.02&&t<25.09?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#38b6d9" lines={[{t:"ETHER EASED",s:96,c:"#f5f7fa"},{t:"NEAR $1,550",s:96,c:"#8ae8ff"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#e5233a" lines={[{t:"SOLANA SLIPPED",s:88,c:"#f5f7fa"},{t:"BELOW $60",s:100,c:"#ff5a4c"}]}/></group>:null}
<Tile p={[-3.4,6.35,-8.6]} label="ETHER SUN" value="~$1,550" pct="COOLING" up={false}/>
<Tile p={[3.4,6.35,-8.6]} label="SOLANA" value="<$60" pct="SLIPPED" up={false}/>
<CoinHero x={1.7} t={t} accent="#38b6d9"/><Bull p={[-4.7,0,-3.4]} t={t} pose="shrug" s={0.8}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S4 question/NFA 26.78-32.03 — bull small left, NFA board big uncovered */
const K4: Key[] = [{t:26.78,pos:[-1.8,4.7,17.8],look:[0.4,4.5,-6],fov:60},{t:29.26,pos:[0.6,4.4,16.2],look:[0.3,4.6,-6],fov:58},{t:32.03,pos:[0,4.3,15.2],look:[0.3,4.6,-6],fov:57}];
const S4=({t}:Ctx)=>{const qK=seg(t,26.78,27.23,Easing.out(Easing.back(1.7)));const nK=seg(t,29.26,29.66,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K4} impacts={[[26.9,0.08],[29.4,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#1a2740" b="#121e33" unit={2.4} w={60} d={52}/><CircuitWall accent="#c9a227"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
{qK>0.02&&t<29.26?<group position={[0.8,11.2,-10.6]} scale={[qK,qK,1]}><Board p={[0,0,0]} w={14.5} bg="#0f1e2a" frame="#38b6d9" lines={[{t:"ALTCOIN SEASON,",s:84,c:"#2fd46a"},{t:"OR DEAD CAT",s:88,c:"#ffd36a"},{t:"BOUNCE?",s:96,c:"#ff5a4c"}]}/></group>:null}
{(qK>0.02&&t<29.26)?<Sign p={[0.8,15.6,-11]} s={[11.0,1.2]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={235} frame="#c9a227"/>:null}
{nK>0.02?<group position={[0.3,9.4,-9.2]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={15.4} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:104,c:"#ff9a8a"},{t:"ADVICE",s:104,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[-4.55,0,-3.5]} t={t} pose="shrug" s={0.7}/></>);};

const CUTS=[0,14.28,21.06,26.78,32.03];
export const MwV108: React.FC=()=>{const f=useCurrentFrame(),t=f/FPS;return(
<AbsoluteFill style={{background:"#000"}}><Audio src={staticFile("mix.wav")}/>
<Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1120">{(c)=><S1 {...c}/>}</Scene>
<Scene start={CUTS[1]} end={CUTS[2]} bg="#0e1f16" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
<Scene start={CUTS[2]} end={CUTS[3]} bg="#0a1120" trans="flash">{(c)=><S3 {...c}/>}</Scene>
<Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1120" trans="whip">{(c)=><S4 {...c}/>}</Scene>
<Grade t={t} shaft={false} tint={t<14.28?"rgba(110,140,255,.06)":t<21.06?"rgba(110,255,190,.06)":t<26.78?"rgba(120,190,255,.06)":"rgba(255,200,110,.05)"}/>
<Captions/></AbsoluteFill>);};
