// Market Wire #125 - Anthropic +10.9% Wed Dec 23 close $152.91, back above $2T market cap, rebound after 11.1% two-day slide, Claude Opus/Sonnet 5.6 launched Dec 21 unchanged prices, Jefferies Buy top pick target $165, Thu Dec 24 intraday past $160 record. Bull host, NFA uncovered. 951 frames 31.7s.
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


/* HQ hero: giant AI chip with Claude-style starburst, rising chart, price chips */
const AiHero=({x=1.6,z=-4.2,t=0,s=1,accent="#d97757",tag1="+10.9%",tag2="WED CLOSE",chipL="$152.91",chipS="CLOSE",chip2L="$2T+",chip2S="VALUE"}:{x?:number;z?:number;t?:number;s?:number;accent?:string;tag1?:string;tag2?:string;chipL?:string;chipS?:string;chip2L?:string;chip2S?:string})=>{
 const yaw=Math.sin(t*0.45)*0.24, bob=Math.sin(t*1.4)*0.08;
 return(<group position={[x,3.7+bob,z]} rotation={[0.02,yaw,Math.sin(t*0.6)*0.015]} scale={[s,s,s]}>
 <Cyl p={[0,-2.95,0.3]} rt={3.1} h={0.06} color="#000000" line={0}/>
 <Glow p={[0,0.6,-1.2]} r={4.2} color={accent} o={0.16}/>
 <CanvasPlane p={[0,0.55,0.4]} s={[5.6,6.4]} px={[840,960]} draw={(c,W,H)=>{
   const sky=c.createLinearGradient(0,0,0,H); sky.addColorStop(0,"#0b1030"); sky.addColorStop(0.6,"#141a38"); sky.addColorStop(1,"#2a1608");
   c.fillStyle=sky; c.fillRect(0,0,W,H);
   c.strokeStyle="rgba(56,182,217,0.25)"; c.lineWidth=3;
   for(let j=0;j<9;j++){c.beginPath();c.moveTo(0,H*0.12+j*H*0.09);c.lineTo(W,H*0.12+j*H*0.09);c.stroke();}
   // rising chart line
   c.strokeStyle="#2fd46a"; c.lineWidth=16; c.lineJoin="round"; c.beginPath();
   const pts=[[0.05,0.82],[0.24,0.7],[0.38,0.78],[0.55,0.55],[0.72,0.38],[0.93,0.16]];
   pts.forEach(([px,py],i)=>{const yy=H*py+Math.sin(t*2+i)*6; i?c.lineTo(W*px,yy):c.moveTo(W*px,yy);}); c.stroke();
   c.fillStyle="#2fd46a"; const hx=W*0.93, hy=H*0.16+Math.sin(t*2+5)*6;
   c.beginPath();c.moveTo(hx+34,hy-30);c.lineTo(hx-30,hy-14);c.lineTo(hx+4,hy+34);c.closePath();c.fill();
   // skyline
   c.fillStyle="#141c38"; for(let j=0;j<8;j++){const bw=W*0.11,bh=H*(0.16+((j*37)%10)/38);c.fillRect(j*W*0.125,H*0.93-bh,bw,bh);}
   c.fillStyle="#ffd36a"; for(let j=0;j<32;j++){c.globalAlpha=0.5+0.5*Math.abs(Math.sin(t*2+j*1.3));c.fillRect((j*173)%W,H*0.72+(j*97)%(H*0.18),14,20);} c.globalAlpha=1;
   // giant chip
   const cx=W/2, cy=H*0.42, R=H*0.21*(1+Math.sin(t*2.2)*0.015);
   c.strokeStyle="#c9a227"; c.lineWidth=13;
   for(let j=0;j<7;j++){const o=-R*0.75+j*R*0.25;
     c.beginPath();c.moveTo(cx+o,cy-R-52);c.lineTo(cx+o,cy-R);c.moveTo(cx+o,cy+R);c.lineTo(cx+o,cy+R+52);
     c.moveTo(cx-R-52,cy+o);c.lineTo(cx-R,cy+o);c.moveTo(cx+R,cy+o);c.lineTo(cx+R+52,cy+o);c.stroke();}
   const g=c.createRadialGradient(cx-R*0.35,cy-R*0.4,R*0.1,cx,cy,R*1.4);
   g.addColorStop(0,"#ffb59a"); g.addColorStop(0.55,"#d97757"); g.addColorStop(1,"#8a3d1f");
   c.fillStyle=g; const r2=R*0.16;
   c.beginPath(); c.roundRect(cx-R,cy-R,R*2,R*2,r2); c.fill();
   c.strokeStyle="#0b0d1a"; c.lineWidth=10; c.stroke();
   c.strokeStyle="rgba(60,20,0,0.65)"; c.lineWidth=6; c.beginPath(); c.roundRect(cx-R*0.84,cy-R*0.84,R*1.68,R*1.68,r2); c.stroke();
   // starburst spark
   c.save(); c.translate(cx,cy-R*0.18); c.rotate(Math.sin(t*1.2)*0.14);
   c.fillStyle="#fff3d8"; c.beginPath();
   for(let j=0;j<16;j++){const a=j/16*Math.PI*2, rr=j%2?R*0.17:R*0.46; const px=Math.cos(a)*rr, py=Math.sin(a)*rr; j?c.lineTo(px,py):c.moveTo(px,py);}
   c.closePath(); c.fill(); c.restore();
   c.textAlign="center"; c.textBaseline="middle";
   c.fillStyle="#101828"; c.font="900 64px Inter, Arial"; c.fillText("ANTHROPIC",cx,cy+R*0.48);
   c.fillStyle="#101828"; c.font="900 40px Inter, Arial"; c.fillText("CLAUDE 5.6",cx,cy+R*0.72);
   c.fillStyle="#101828"; c.fillRect(0,H*0.93,W,H*0.07);
   c.fillStyle="#ffd36a"; c.font="900 38px Inter, Arial"; c.fillText("AI STOCK ROCKETS BACK",W/2,H*0.968);
 }}/>
 <group position={[2.75,2.75,0.9]} rotation={[0,0,Math.sin(t*2.1)*0.12-0.14]}>
   <Box p={[0,0,0]} s={[2.0,1.12,0.1]} color="#1d7a3f" line={3}/>
   <CanvasPlane p={[0,0,0.07]} s={[1.9,1.02]} px={[380,204]} draw={(c,W,H)=>{
     c.clearRect(0,0,W,H);c.textAlign="center";c.textBaseline="middle";
     c.fillStyle="#ffffff";c.font="900 58px Inter, Arial";c.fillText(tag1,W/2,H*0.36);
     c.fillStyle="#ffd36a";c.font="900 48px Inter, Arial";c.fillText(tag2,W/2,H*0.75);
   }}/>
 </group>
 <PriceChip x={-3.05} y={2.7} z={0.6} r={0.82} label={chipL} sub={chipS} bg="#141a38" fg="#ffd36a" t={t} ph={0}/>
 <PriceChip x={2.9} y={-2.25} z={0.7} r={0.74} label={chip2L} sub={chip2S} bg="#2a1608" fg="#ffb59a" t={t} ph={2.1}/>
 </group>);};

/* S1 hook 0-6.82 */
const K1: Key[] = [{t:0,pos:[0,4.6,18.2],look:[0,4.4,-6],fov:60},{t:3.2,pos:[-2.6,5.2,16.4],look:[0.4,4.4,-6],fov:58},{t:6.82,pos:[1.2,4.5,15.4],look:[0,4.3,-6],fov:57}];
const S1=({t}:Ctx)=>{const bK=seg(t,4.31,4.76,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K1} impacts={[[0.15,0.1],[4.44,0.09]]}/><Lights warm="#fff3d8"/>
<Floor kind="tile" a="#1c1430" b="#120c22" unit={2.4} w={60} d={56}/><CircuitWall accent="#d97757"/>
<Box p={[0,6.2,-12.5]} s={[30,12.4,0.4]} color="#160f2e" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="MARKET WIRE — ANTHROPIC" bg="#101828" fg="#ffd36a" size={120} frame="#d97757"/>
{t<4.31?<Board p={[0,11.2,-10.6]} w={14.2} bg="#0d2a16" frame="#2fd46a" lines={[{t:"+10.9% TO $152.91",s:96,c:"#2fd46a"},{t:"ANTHROPIC ROCKETS",s:88,c:"#f5f7fa"}]}/>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#101828" frame="#ffd36a" lines={[{t:"BACK ABOVE $2 TRILLION",s:80,c:"#ffd36a"},{t:"MARKET VALUE RECLAIMED",s:72,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#d97757" o={0.12}/>
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="ANTHROPIC" value="$152.91" pct="+10.9% WED" up={true}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="MARKET CAP" value="$2T+" pct="RECLAIMED" up={true}/>
<AiHero x={1.9} t={t} s={1.2} tag1="+10.9%" tag2="WED CLOSE" chipL="$152.91" chipS="CLOSE" chip2L="$2T+" chip2S="VALUE"/><Bull p={[-4.5,0,-3.4]} t={t} pose="point" s={0.95}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S2 slide erased 6.82-11.36 */
const K2: Key[] = [{t:6.82,pos:[2.2,4.8,17.6],look:[-0.3,4.3,-6],fov:60},{t:9.2,pos:[-2.4,3.9,15.4],look:[0.3,4.2,-6],fov:57},{t:11.36,pos:[1.4,4.5,15.6],look:[0,4.3,-6],fov:57}];
const S2=({t}:Ctx)=>{const aK=seg(t,6.82,7.27,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K2} impacts={[[6.95,0.1]]}/><Lights warm="#ffe0e0"/>
<Floor kind="tile" a="#2a0c14" b="#1c0810" unit={2.4} w={60} d={52}/><CircuitWall accent="#e5233a"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#200a12" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="THE COMEBACK CLOSE" bg="#101828" fg="#ffd36a" size={140} frame="#2fd46a"/>
{aK>0.02?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.2} bg="#2a0f14" frame="#e5233a" lines={[{t:"11% TWO-DAY SLIDE",s:92,c:"#ff5a4c"},{t:"MOSTLY ERASED WEDNESDAY",s:68,c:"#f5f7fa"}]}/></group>:null}
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="MON-TUE" value="-11.1%" pct="WORST SLIDE" up={false}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="WEDNESDAY" value="+10.9%" pct="REBOUND" up={true}/>
<AiHero x={-1.9} t={t} s={1.2} accent="#e5233a" tag1="-11.1%" tag2="2-DAY SLIDE" chipL="$137.85" chipS="TUE" chip2L="$152.91" chip2S="WED"/><Bull p={[4.5,0,-3.4]} t={t} pose="thumb" s={0.9}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S3 Claude payoff 11.36-19.56 */
const K3: Key[] = [{t:11.36,pos:[-2.2,4.7,17.6],look:[0.3,4.3,-6],fov:60},{t:15.4,pos:[2.5,5.3,15.6],look:[-0.3,4.4,-6],fov:57},{t:19.56,pos:[1.5,4.6,15.6],look:[0,4.3,-6],fov:57}];
const S3=({t}:Ctx)=>{const aK=seg(t,11.36,11.81,Easing.out(Easing.back(1.7)));const bK=seg(t,15.77,16.22,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K3} impacts={[[11.49,0.1],[15.9,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#241c10" b="#1a140a" unit={2.4} w={60} d={52}/><CircuitWall accent="#ffd36a"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#20180e" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="THE SPARK: CLAUDE 5.6" bg="#101828" fg="#ffd36a" size={135} frame="#d97757"/>
{aK>0.02&&t<15.77?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.2} bg="#2a1608" frame="#d97757" lines={[{t:"OPUS + SONNET 5.6",s:96,c:"#ffb59a"},{t:"LAUNCHED DECEMBER 21",s:76,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#0d2a16" frame="#2fd46a" lines={[{t:"SAME PRICE,",s:96,c:"#2fd46a"},{t:"FAR CHEAPER COMPUTE",s:84,c:"#f5f7fa"}]}/></group>:null}
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="CLAUDE" value="5.6" pct="DEC 21" up={true}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="PRICE" value="UNCHANGED" pct="CHEAPER RUN" up={true}/>
<AiHero x={1.9} t={t} s={1.2} accent="#ffd36a" tag1="CLAUDE" tag2="5.6 IS HERE" chipL="OPUS" chipS="5.6" chip2L="SONNET" chip2S="5.6"/><Bull p={[-4.5,0,-3.4]} t={t} pose="point" s={0.9}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S4 Jefferies 19.56-24.05 */
const K4: Key[] = [{t:19.56,pos:[2.0,4.7,17.4],look:[-0.3,4.4,-6],fov:60},{t:21.8,pos:[-1.6,4.2,15.6],look:[0.3,4.4,-6],fov:57},{t:24.05,pos:[0.8,4.5,15.8],look:[0,4.4,-6],fov:57}];
const S4=({t}:Ctx)=>{const aK=seg(t,19.56,20.01,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K4} impacts={[[19.69,0.09]]}/><Lights warm="#d8e9ff"/>
<Floor kind="tile" a="#101c2a" b="#0a1420" unit={2.4} w={60} d={52}/><CircuitWall accent="#38b6d9"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#0e1a28" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="WALL STREET BACKS IT" bg="#101828" fg="#ffd36a" size={135} frame="#38b6d9"/>
{aK>0.02?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.2} bg="#0f1e2a" frame="#38b6d9" lines={[{t:"JEFFERIES: BUY, TOP PICK",s:76,c:"#8ae8ff"},{t:"TARGET $165",s:100,c:"#ffd36a"}]}/></group>:null}
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="JEFFERIES" value="BUY" pct="TOP PICK" up={true}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="TARGET" value="$165" pct="ANALYST VIEW" up={true}/>
<AiHero x={-1.9} t={t} s={1.2} accent="#38b6d9" tag1="TOP PICK" tag2="JEFFERIES" chipL="$165" chipS="TARGET" chip2L="BUY" chip2S="RATING"/><Bull p={[4.5,0,-3.4]} t={t} pose="thumb" s={0.9}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S5 Thursday record + question 24.05-29.38 */
const K5: Key[] = [{t:24.05,pos:[-2.0,4.7,17.4],look:[0.3,4.4,-6],fov:60},{t:26.6,pos:[1.8,4.2,15.6],look:[-0.3,4.4,-6],fov:57},{t:29.38,pos:[0.6,4.5,15.8],look:[0,4.4,-6],fov:57}];
const S5=({t}:Ctx)=>{const aK=seg(t,24.05,24.5,Easing.out(Easing.back(1.7)));const bK=seg(t,27.82,28.27,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K5} impacts={[[24.18,0.09],[27.95,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#12240f" b="#0c1a0a" unit={2.4} w={60} d={52}/><CircuitWall accent="#2fd46a"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#0e2010" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="THURSDAY: RECORD HIGH" bg="#101828" fg="#ffd36a" size={135} frame="#2fd46a"/>
{aK>0.02&&t<27.82?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={14.2} bg="#0d2a16" frame="#2fd46a" lines={[{t:"PAST $160 INTRADAY",s:92,c:"#2fd46a"},{t:"A RECORD HIGH THURSDAY",s:72,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={14.2} bg="#101828" frame="#ffd36a" lines={[{t:"MOMENTUM,",s:100,c:"#ffd36a"},{t:"OR MANIA?",s:100,c:"#ff9a8a"}]}/></group>:null}
<Tile p={[-4.4,7.6,-6.4]} w={3.3} label="THURSDAY" value="$160+" pct="INTRADAY" up={true}/>
<Tile p={[4.4,7.6,-6.4]} w={3.3} label="RECORD" value="ALL-TIME" pct="HIGH" up={true}/>
<AiHero x={1.9} t={t} s={1.2} accent="#2fd46a" tag1="$160+" tag2="RECORD" chipL="RECORD" chipS="HIGH" chip2L="$160+" chip2S="THU"/><Bull p={[-4.5,0,-3.4]} t={t} pose="shrug" s={0.9}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S6 NFA 29.38-31.7 - bull small left, NFA board big uncovered */
const K6: Key[] = [{t:29.38,pos:[-1.8,4.7,17.8],look:[0.4,4.5,-6],fov:60},{t:30.6,pos:[0.6,4.4,16.2],look:[0.3,4.6,-6],fov:58},{t:31.7,pos:[0,4.3,15.2],look:[0.3,4.6,-6],fov:57}];
const S6=({t}:Ctx)=>{const nK=seg(t,29.38,29.78,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K6} impacts={[[29.51,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#1a2740" b="#121e33" unit={2.4} w={60} d={52}/><CircuitWall accent="#c9a227"/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
{nK>0.02?<group position={[0,9.4,-9.2]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={15.4} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:104,c:"#ff9a8a"},{t:"ADVICE",s:104,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[-4.55,0,-3.5]} t={t} pose="shrug" s={0.7}/></>);};

const CUTS=[0,6.82,11.36,19.56,24.05,29.38,31.7];
export const MwV125: React.FC=()=>{const f=useCurrentFrame(),t=f/FPS;return(
<AbsoluteFill style={{background:"#000"}}><Audio src={staticFile("mix.wav")}/>
<Scene first start={CUTS[0]} end={CUTS[1]} bg="#120c22">{(c)=><S1 {...c}/>}</Scene>
<Scene start={CUTS[1]} end={CUTS[2]} bg="#1c0810" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
<Scene start={CUTS[2]} end={CUTS[3]} bg="#1a140a" trans="flash">{(c)=><S3 {...c}/>}</Scene>
<Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1420" trans="whip">{(c)=><S4 {...c}/>}</Scene>
<Scene start={CUTS[4]} end={CUTS[5]} bg="#0c1a0a" trans="zoom">{(c)=><S5 {...c}/>}</Scene>
<Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1120" trans="zoom">{(c)=><S6 {...c}/>}</Scene>
<Grade t={t} shaft={false} tint={t<11.36?"rgba(217,119,87,.05)":t<19.56?"rgba(255,211,106,.05)":"rgba(80,255,150,.05)"}/>
<Captions/></AbsoluteFill>);};
