// Market Wire #131 - Bitcoin reclaimed $50k Christmas Day first since 10 Dec, peak $50,705, faded $49,454 (Finnhub Binance 25 Dec 18:34 UTC), liquidations ~$481.48M incl ~$325.2M shorts (CoinGlass via CryptoSlate), Deribit ~194,900 BTC/$9.7B settled $49,697, spot ETF inflow $281.7M 24 Dec largest since 8 Dec. Bull host, NFA uncovered. 900 frames 29.98s.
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
const CoinHero=({x=1.6,z=-4.2,t=0,s=1,accent="#f7931a",tag1="$481M",tag2="LIQUIDATED",chipL="BTC",chipS="$50,000",chip2L="DEC 25",chip2S="CHRISTMAS"}:{x?:number;z?:number;t?:number;s?:number;accent?:string;tag1?:string;tag2?:string;chipL?:string;chipS?:string;chip2L?:string;chip2S?:string})=>{
 const yaw=Math.sin(t*0.45)*0.24, bob=Math.sin(t*1.4)*0.08;
 return(<group position={[x,3.7+bob,z]} rotation={[0.02,yaw,Math.sin(t*0.6)*0.015]} scale={[s,s,s]}>
 <Cyl p={[0,-2.95,0.3]} rt={3.1} h={0.06} color="#000000" line={0}/>
 <Glow p={[0,0.6,-1.2]} r={4.2} color={accent} o={0.16}/>
 <CanvasPlane p={[0,0.55,0.4]} s={[5.6,6.4]} px={[840,960]} draw={(c,W,H)=>{
   const sky=c.createLinearGradient(0,0,0,H); sky.addColorStop(0,"#120a02"); sky.addColorStop(0.55,"#1a1206"); sky.addColorStop(1,"#0a1a10");
   c.fillStyle=sky; c.fillRect(0,0,W,H);
   // christmas lights / snow
   const cols=["#ff5a4c","#ffd36a","#2fd46a","#8ae8ff"];
   for(let j=0;j<48;j++){c.fillStyle=cols[j%4];c.globalAlpha=0.35+0.6*Math.abs(Math.sin(t*2.2+j*1.7));c.beginPath();c.arc((j*173)%W,(j*97)%(H*0.35),7,0,7);c.fill();}
   c.globalAlpha=1;c.fillStyle="#ffffff";
   for(let j=0;j<60;j++){const sx=(j*211)%W, sy=((j*149)+t*46)%H;c.globalAlpha=0.5;c.beginPath();c.arc(sx,sy,3.2,0,7);c.fill();}
   c.globalAlpha=1;
   // dashed $50,000 line
   const lineY=H*0.34;
   c.strokeStyle="#ffd36a";c.lineWidth=6;c.setLineDash([22,16]);c.beginPath();c.moveTo(30,lineY);c.lineTo(W-30,lineY);c.stroke();c.setLineDash([]);
   c.fillStyle="#ffd36a";c.font="900 44px Inter, Arial";c.textAlign="left";c.textBaseline="middle";c.fillText("$50,000",36,lineY-42);
   // price path: rise, cross, peak, fade below
   const pts:[[number,number]]=[[0.06,0.78],[0.24,0.66],[0.40,0.46],[0.52,0.24],[0.62,0.17],[0.74,0.38],[0.86,0.52],[0.96,0.56]] as any;
   c.strokeStyle="#f7931a";c.lineWidth=16;c.lineJoin="round";c.beginPath();
   pts.forEach((q:any,i:number)=>{const x=q[0]*W,y=q[1]*H+Math.sin(t*2+i)*4;i?c.lineTo(x,y):c.moveTo(x,y);});
   c.stroke();
   c.strokeStyle="#ffe2b0";c.lineWidth=5;c.stroke();
   const pulse=0.5+0.5*Math.sin(t*4);
   c.fillStyle="#ffffff";c.beginPath();c.arc(W*0.62,H*0.17,16+pulse*8,0,7);c.fill();
   c.fillStyle="#f7931a";c.font="900 46px Inter, Arial";c.textAlign="center";c.fillText("$50,705 PEAK",W*0.62,H*0.09);
   c.fillStyle="#ff5a4c";c.font="900 42px Inter, Arial";c.fillText("$49,454 FADE",W*0.80,H*0.66);
   // giant BTC coin center-low, bobbing
   const cx=W*0.42, cy=H*0.62+Math.sin(t*1.8)*14, cr=185;
   const cg=c.createRadialGradient(cx-60,cy-70,30,cx,cy,cr);cg.addColorStop(0,"#ffe9b0");cg.addColorStop(0.55,"#f7931a");cg.addColorStop(1,"#b45f06");
   c.fillStyle=cg;c.beginPath();c.arc(cx,cy,cr,0,7);c.fill();
   c.strokeStyle="#7a3d02";c.lineWidth=10;c.stroke();
   c.strokeStyle="rgba(255,255,255,0.75)";c.lineWidth=6;c.beginPath();c.arc(cx,cy,cr-28,0,7);c.stroke();
   c.fillStyle="#ffffff";c.font="900 230px Inter, Arial";c.textAlign="center";c.textBaseline="middle";c.fillText("\u20BF",cx,cy+8);
   // liquidation bars right, falling red
   for(let j=0;j<5;j++){const bx=W*0.72+j*42, bh=120+((j*67)%150)+Math.sin(t*3+j)*18;c.fillStyle=j%2?"#e5233a":"#ff5a4c";c.fillRect(bx,H*0.92-bh,30,bh);}
   c.fillStyle="#ffd36a";c.font="900 38px Inter, Arial";c.fillText("LIQUIDATIONS",W*0.82,H*0.965);
   c.fillStyle="#ffffff";c.font="900 36px Inter, Arial";c.textAlign="left";c.fillText("CHRISTMAS SQUEEZE",36,H*0.965);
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


/* S1 hook 0-6.11 */
const K1: Key[] = [{t:0,pos:[0,4.6,18.2],look:[0,4.4,-6],fov:60},{t:3.0,pos:[-2.6,5.2,16.4],look:[0.4,4.4,-6],fov:58},{t:6.11,pos:[1.2,4.5,15.4],look:[0,4.3,-6],fov:57}];
const S1=({t}:Ctx)=>{const bK=seg(t,2.31,2.76,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K1} impacts={[[0.15,0.1],[2.44,0.09]]}/><Lights warm="#ffe2b0"/>
<Floor kind="tile" a="#241806" b="#180f04" unit={2.4} w={60} d={56}/><CircuitWall accent="#f7931a"/>
<Box p={[0,6.2,-12.5]} s={[30,12.4,0.4]} color="#1c1206" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="MARKET WIRE — BITCOIN" bg="#101828" fg="#ffd36a" size={125} frame="#f7931a"/>
{t<2.31?<Board p={[0,11.2,-10.6]} w={14.2} bg="#2a0f14" frame="#e5233a" lines={[{t:"$481 MILLION",s:112,c:"#ff5a4c"},{t:"LIQUIDATED",s:96,c:"#f5f7fa"}]}/>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#241806" frame="#f7931a" lines={[{t:"BITCOIN $50,000",s:96,c:"#ffd36a"},{t:"BACK SINCE DEC 10",s:76,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#f7931a" o={0.12}/>
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="LIQUIDATED" value="$481M" pct="24 HOURS" up={false}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="BITCOIN" value="$50,000" pct="RECLAIMED" up={true}/>
<CoinHero x={1.9} t={t} s={1.2} accent="#f7931a" tag1="$481M" tag2="LIQUIDATED" chipL="BTC" chipS="$50,000" chip2L="DEC 25" chip2S="CHRISTMAS"/><Bull p={[-4.5,0,-3.4]} t={t} pose="point" s={0.95}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S2 peak, fade, shorts payoff 6.11-14.14 */
const K2: Key[] = [{t:6.11,pos:[2.2,4.8,17.6],look:[-0.3,4.3,-6],fov:60},{t:10.0,pos:[-2.4,3.9,15.4],look:[0.3,4.2,-6],fov:57},{t:14.14,pos:[1.4,4.5,15.6],look:[0,4.3,-6],fov:57}];
const S2=({t}:Ctx)=>{const aK=seg(t,8.39,8.84,Easing.out(Easing.back(1.7)));const bK=seg(t,11.2,11.65,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K2} impacts={[[6.24,0.1],[8.52,0.09],[11.33,0.1]]}/><Lights warm="#ffe2b0"/>
<Floor kind="tile" a="#201606" b="#160e04" unit={2.4} w={60} d={52}/><CircuitWall accent="#f7931a"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#1c1206" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="PEAK, THEN THE FADE" bg="#101828" fg="#ffd36a" size={130} frame="#f7931a"/>
{t<8.39?<Board p={[0,11.2,-10.6]} w={14.2} bg="#241806" frame="#f7931a" lines={[{t:"PEAK $50,705",s:104,c:"#ffd36a"},{t:"CHRISTMAS DAY HIGH",s:72,c:"#f5f7fa"}]}/>:null}
{aK>0.02&&t<11.2?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.2} bg="#2a0f14" frame="#e5233a" lines={[{t:"THEN IT FADED",s:92,c:"#ff5a4c"},{t:"BACK NEAR $49,454",s:80,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#2a0f14" frame="#e5233a" lines={[{t:"SHORTS: ~$325M",s:96,c:"#ff5a4c"},{t:"OF THE LIQUIDATION WAVE",s:64,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#e5233a" o={0.12}/>
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="BTC PEAK" value="$50,705" pct="DEC 25 HIGH" up={true}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="BTC LATER" value="$49,454" pct="BELOW $50K" up={false}/>
<CoinHero x={-1.9} t={t} s={1.2} accent="#e5233a" tag1="$325M" tag2="SHORTS HIT" chipL="$50,705" chipS="PEAK" chip2L="$49,454" chip2S="FADE"/><Bull p={[4.5,0,-3.4]} t={t} pose="down" s={0.9}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S3 Deribit expiry 14.14-21.0 */
const K3: Key[] = [{t:14.14,pos:[-2.2,4.7,17.6],look:[0.3,4.3,-6],fov:60},{t:17.5,pos:[2.5,5.3,15.6],look:[-0.3,4.4,-6],fov:57},{t:21.0,pos:[1.5,4.6,15.6],look:[0,4.3,-6],fov:57}];
const S3=({t}:Ctx)=>{const aK=seg(t,14.14,14.59,Easing.out(Easing.back(1.7)));const bK=seg(t,17.67,18.12,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K3} impacts={[[14.27,0.1],[17.8,0.1]]}/><Lights warm="#d8e9ff"/>
<Floor kind="tile" a="#101c2a" b="#0a1420" unit={2.4} w={60} d={52}/><CircuitWall accent="#38b6d9"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#0e1a28" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="$9.7B OPTIONS SETTLED" bg="#101828" fg="#8ae8ff" size={125} frame="#38b6d9"/>
{aK>0.02&&t<17.67?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.2} bg="#0f1e2a" frame="#38b6d9" lines={[{t:"~$9.7 BILLION",s:100,c:"#8ae8ff"},{t:"DERIBIT BTC OPTIONS",s:72,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#2a0f14" frame="#e5233a" lines={[{t:"SETTLED $49,697",s:92,c:"#ff5a4c"},{t:"BELOW THE $50,000 LINE",s:64,c:"#f5f7fa"}]}/></group>:null}
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="DERIBIT" value="~194,900" pct="BTC OPTIONS" up={true}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="SETTLEMENT" value="$49,697" pct="BELOW $50K" up={false}/>
<CoinHero x={1.9} t={t} s={1.2} accent="#38b6d9" tag1="$9.7B" tag2="OPTIONS" chipL="DERIBIT" chipS="EXPIRY" chip2L="$49,697" chip2S="SETTLED"/><Bull p={[-4.5,0,-3.4]} t={t} pose="point" s={0.9}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S4 ETF + question 21.0-27.11 */
const K4: Key[] = [{t:21.0,pos:[2.0,4.7,17.4],look:[-0.3,4.4,-6],fov:60},{t:24.0,pos:[-1.6,4.2,15.6],look:[0.3,4.4,-6],fov:57},{t:27.11,pos:[0.8,4.5,15.8],look:[0,4.4,-6],fov:57}];
const S4=({t}:Ctx)=>{const aK=seg(t,21.0,21.45,Easing.out(Easing.back(1.7)));const bK=seg(t,25.28,25.73,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K4} impacts={[[21.13,0.09],[25.41,0.09]]}/><Lights warm="#d8ffd8"/>
<Floor kind="tile" a="#0e2016" b="#0a1810" unit={2.4} w={60} d={52}/><CircuitWall accent="#2fd46a"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#0c2012" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="ETF MONEY CAME BACK" bg="#101828" fg="#a6e34d" size={130} frame="#2fd46a"/>
{aK>0.02&&t<25.28?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.2} bg="#0c2a10" frame="#2fd46a" lines={[{t:"ETF INFLOW $281.7M",s:84,c:"#a6e34d"},{t:"BIGGEST SINCE DEC 8",s:72,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#241806" frame="#f7931a" lines={[{t:"REAL BREAKOUT,",s:92,c:"#ffd36a"},{t:"OR HOLIDAY SQUEEZE?",s:76,c:"#8ae8ff"}]}/></group>:null}
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="SPOT BTC ETF" value="$281.7M" pct="DEC 24 INFLOW" up={true}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="BTC NOW" value="$49,454" pct="STILL UNDER $50K" up={false}/>
<CoinHero x={-1.9} t={t} s={1.2} accent="#2fd46a" tag1="BREAKOUT?" tag2="OR SQUEEZE?" chipL="$281.7M" chipS="ETF IN" chip2L="DEC 8" chip2S="BIGGEST SINCE"/><Bull p={[4.5,0,-3.4]} t={t} pose="shrug" s={0.9}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S5 NFA 27.11-29.98 - bull small left, NFA board big uncovered */
const K5: Key[] = [{t:27.11,pos:[-1.8,4.7,17.8],look:[0.4,4.5,-6],fov:60},{t:28.6,pos:[0.6,4.4,16.2],look:[0.3,4.6,-6],fov:58},{t:29.98,pos:[0,4.3,15.2],look:[0.3,4.6,-6],fov:57}];
const S5=({t}:Ctx)=>{const nK=seg(t,27.11,27.51,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K5} impacts={[[27.24,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#1a2740" b="#121e33" unit={2.4} w={60} d={52}/><CircuitWall accent="#c9a227"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
{nK>0.02?<group position={[0,9.4,-9.2]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={15.4} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:104,c:"#ff9a8a"},{t:"ADVICE",s:104,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[-4.55,0,-3.5]} t={t} pose="shrug" s={0.7}/></>);};

const CUTS=[0,6.11,14.14,21.0,27.11,29.98];
export const MwV131: React.FC=()=>{const f=useCurrentFrame(),t=f/FPS;return(
<AbsoluteFill style={{background:"#000"}}><Audio src={staticFile("mix.wav")}/>
<Scene first start={CUTS[0]} end={CUTS[1]} bg="#180f04">{(c)=><S1 {...c}/>}</Scene>
<Scene start={CUTS[1]} end={CUTS[2]} bg="#160e04" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
<Scene start={CUTS[2]} end={CUTS[3]} bg="#0a1420" trans="flash">{(c)=><S3 {...c}/>}</Scene>
<Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1810" trans="whip">{(c)=><S4 {...c}/>}</Scene>
<Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="zoom">{(c)=><S5 {...c}/>}</Scene>
<Grade t={t} shaft={false} tint={t<14.14?"rgba(247,147,26,.05)":t<21.0?"rgba(80,180,255,.05)":"rgba(47,212,106,.05)"}/>
<Captions/></AbsoluteFill>);};
