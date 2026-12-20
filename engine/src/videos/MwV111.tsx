// Market Wire #111 - Oracle +24% in five sessions vs -$24.4B free cash flow
// Fool/FinFlash/ChartCompass 18-19 Dec 2026: Fri close $120.46 +23.96% five sessions, revenue +38% $22.1B, cloud infra +146% ~$10B, FCF -$24.4B. Bull host, NFA uncovered. 819 frames 27.30s HQ-30.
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










/* hero: detailed AI data-center server rack, panel rows + blinking lights (procedural) */
const Rack=({x=1.6,z=-4.8,s=1,t=0,hot=false}:{x?:number;z?:number;s?:number;t?:number;hot?:boolean})=>(<group position={[x,0,z]} scale={[s,s,s]}>
<Box p={[0,2.6,0]} s={[3.4,5.2,1.6]} color={hot?"#3a140f":"#14243a"} line={3}/>
<Box p={[0,5.45,0]} s={[3.7,0.35,1.85]} color="#c9a227" line={2}/>
{[0,1,2,3,4,5].map((r)=>(<group key={r}>
<Box p={[0,0.75+r*0.78,0.84]} s={[3.0,0.62,0.08]} color={r%2?"#1d3552":"#243f5e"} line={1}/>
{[0,1,2,3,4,5,6,7].map((i)=>(<Ball key={i} p={[-1.25+i*0.36,0.75+r*0.78,0.92]} r={0.07} color={(Math.floor(t*2)+r+i)%3===0?(hot?"#ff5a4c":"#2fd46a"):"#8ae8ff"} ink={0.01}/>))}
<Box p={[1.05,0.75+r*0.78,0.9]} s={[0.7,0.12,0.05]} color="#0b1220" line={1}/>
</group>))}
<CanvasPlane p={[0,5.45,0.98]} s={[3.2,0.34]} px={[512,56]} draw={(c,W,H)=>{c.clearRect(0,0,W,H);c.fillStyle="#14141f";c.textAlign="center";c.textBaseline="middle";c.font="900 40px Inter, Arial";c.fillText(hot?"ORACLE AI  •  CASH BURN":"ORACLE CLOUD  •  AI",W/2,H/2);}}/>
{hot?<Glow p={[0,3.2,1.2]} r={3.4} color="#ff5a4c" o={0.16}/>:<Glow p={[0,3.2,1.2]} r={3.4} color="#38b6d9" o={0.13}/>}
</group>);
/* rising / falling chart bars fg */
const Bars=({x=-6.2,z=-6.5,up=true}:{x?:number;z?:number;up?:boolean})=>(<group position={[x,0,z]}>
{[1.2,2.0,2.9,4.0,5.4].map((h,i)=>(<Box key={i} p={[i*0.85,(up?h:6.2-h)/2,0]} s={[0.62,up?h:6.2-h,0.62]} color={up?"#2fd46a":"#e5233a"} line={2}/>))}
</group>);

/* S1 hook 0-5.18 ORACLE +24% then $120.46 */
const K1: Key[] = [{t:0,pos:[0,4.4,17.6],look:[0,4.2,-6],fov:60},{t:5.18,pos:[-0.8,4.2,15.4],look:[0,4.2,-6],fov:57}];
const S1=({t}:Ctx)=>{const aK=seg(t,3.04,3.49,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K1} impacts={[[0.15,0.1],[3.2,0.09]]}/><Lights warm="#d8ffe2"/>
<Floor kind="tile" a="#0e1c14" b="#0a140e" unit={2.4} w={60} d={56}/>
<Box p={[0,6.2,-12.5]} s={[30,12.4,0.4]} color="#12241a" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="MARKET WIRE — ORACLE" bg="#101828" fg="#ffd36a" size={170} frame="#c9a227"/>
{t<3.04?<Board p={[0,11.2,-10.6]} w={16.0} bg="#0c2a16" frame="#2fd46a" lines={[{t:"ORACLE +24%",s:104,c:"#2fd46a"},{t:"IN FIVE SESSIONS",s:80,c:"#ffd36a"}]}/>:null}
{aK>0.02?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#2fd46a" lines={[{t:"FRIDAY CLOSE",s:80,c:"#f5f7fa"},{t:"$120.46",s:112,c:"#2fd46a"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#2fd46a" o={0.12}/>
<Tile p={[-3.4,5.6,-8.6]} label="ORACLE" value="+24%" pct="5 SESSIONS" up={true}/>
<Tile p={[3.4,5.6,-8.6]} label="FRIDAY CLOSE" value="$120.46" pct="+0.38% FRI" up={true}/>
<Bars up={true}/><Rack x={2.2} t={t}/><Bull p={[-4.55,0,-3.4]} t={t} pose="point" headTilt={0.1}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S2 why: revenue +38% then cloud +146% (payoff middle) 5.18-13.38 */
const K2: Key[] = [{t:5.18,pos:[0.8,4.4,17.4],look:[0,4.2,-6],fov:60},{t:13.38,pos:[-0.6,4.1,15.2],look:[0,4.2,-6],fov:57}];
const S2=({t}:Ctx)=>{const aK=seg(t,5.62,6.07,Easing.out(Easing.back(1.7)));const bK=seg(t,9.43,9.88,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K2} impacts={[[5.8,0.09],[9.6,0.11]]}/><Lights warm="#cfd8ff"/>
<Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="WHY THE RIP?" bg="#101828" fg="#8ae8ff" size={200} frame="#38b6d9"/>
{aK>0.02&&t<9.43?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#38b6d9" lines={[{t:"REVENUE +38%",s:96,c:"#2fd46a"},{t:"$22.1 BILLION",s:88,c:"#ffd36a"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#0c2a16" frame="#2fd46a" lines={[{t:"CLOUD INFRA +146%",s:84,c:"#2fd46a"},{t:"TO $10 BILLION",s:88,c:"#f5f7fa"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#38b6d9" o={0.11}/>
<Tile p={[-3.4,5.6,-8.6]} label="REVENUE" value="+38%" pct="$22.1B" up={true}/>
<Tile p={[3.4,5.6,-8.6]} label="CLOUD INFRA" value="+146%" pct="$10B" up={true}/>
<Rack x={-2.0} t={t} s={1.12}/><Bull p={[4.5,0,-3.4]} t={t} pose="thumb" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S3 twist FCF -$24.4B 13.38-20.33 */
const K3: Key[] = [{t:13.38,pos:[0,4.4,17.4],look:[0,4.2,-6],fov:60},{t:20.33,pos:[0.7,4.2,15.3],look:[0,4.2,-6],fov:57}];
const S3=({t}:Ctx)=>{const aK=seg(t,13.98,14.43,Easing.out(Easing.back(1.7)));const bK=seg(t,16.23,16.68,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K3} impacts={[[14.1,0.1],[16.4,0.12]]}/><Lights warm="#ffd9c4"/>
<Floor kind="tile" a="#1c120e" b="#140d0a" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#2a1712" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="BUT HERE IS THE TWIST" bg="#101828" fg="#ff9a8a" size={160} frame="#e5233a"/>
{aK>0.02&&t<16.23?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"AI DATA CENTERS",s:88,c:"#f5f7fa"},{t:"BURNED CASH",s:96,c:"#ff5a4c"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"FREE CASH FLOW",s:84,c:"#f5f7fa"},{t:"-$24.4 BILLION",s:92,c:"#ff5a4c"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#e5233a" o={0.12}/>
<Tile p={[-3.4,5.6,-8.6]} label="FREE CASH FLOW" value="-$24.4B" pct="ONE QUARTER" up={false}/>
<Tile p={[3.4,5.6,-8.6]} label="STOCK" value="+24%" pct="5 SESSIONS" up={true}/>
<Bars up={false}/><Rack x={2.2} t={t} hot={true}/><Bull p={[-4.5,0,-3.4]} t={t} pose="down" s={0.8} headTilt={-0.12}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S4 backlog bet 20.33-22.48 */
const K4: Key[] = [{t:20.33,pos:[0,4.4,17.2],look:[0,4.2,-6],fov:60},{t:22.48,pos:[0,4.2,15.6],look:[0,4.2,-6],fov:57}];
const S4=({t}:Ctx)=>{const aK=seg(t,20.33,20.78,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K4} impacts={[[20.5,0.08]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#1c1a10" b="#14120a" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#2a2412" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="THE BET" bg="#101828" fg="#ffd36a" size={220} frame="#c9a227"/>
{aK>0.02?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#c9a227" lines={[{t:"INVESTORS BET THE",s:80,c:"#f5f7fa"},{t:"BACKLOG PAYS IT BACK",s:72,c:"#ffd36a"}]}/></group>:null}
<Tile p={[-3.4,5.6,-8.6]} label="CLOUD" value="+146%" pct="$10B" up={true}/>
<Tile p={[3.4,5.6,-8.6]} label="CASH FLOW" value="-$24.4B" pct="1 QUARTER" up={false}/>
<Rack x={-2.0} t={t}/><Bull p={[4.5,0,-3.4]} t={t} pose="shrug" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S5 question/NFA 22.48-27.30 — bull small left, NFA board big uncovered */
const K5: Key[] = [{t:22.48,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:27.3,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S5=({t}:Ctx)=>{const qK=seg(t,22.48,22.93,Easing.out(Easing.back(1.7)));const nK=seg(t,24.47,24.87,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K5} impacts={[[22.6,0.08],[24.6,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
{qK>0.02&&t<24.47?<group position={[0.8,11.2,-10.6]} scale={[qK,qK,1]}><Board p={[0,0,0]} w={14.5} bg="#0f1e2a" frame="#38b6d9" lines={[{t:"CLOUD ROCKET,",s:96,c:"#2fd46a"},{t:"OR CASH FURNACE?",s:84,c:"#ff9a8a"}]}/></group>:null}
{(qK>0.02&&t<24.47)?<Sign p={[0.8,15.6,-11]} s={[11.0,1.2]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={235} frame="#c9a227"/>:null}
{nK>0.02?<group position={[0.3,9.4,-9.2]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={15.4} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:104,c:"#ff9a8a"},{t:"ADVICE",s:104,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[-4.55,0,-3.5]} t={t} pose="shrug" s={0.7}/></>);};

const CUTS=[0,5.18,13.38,20.33,22.48,27.3];
export const MwV111: React.FC=()=>{const f=useCurrentFrame(),t=f/FPS;return(
<AbsoluteFill style={{background:"#000"}}><Audio src={staticFile("mix.wav")}/>
<Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a140e">{(c)=><S1 {...c}/>}</Scene>
<Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1120" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
<Scene start={CUTS[2]} end={CUTS[3]} bg="#140d0a" trans="flash">{(c)=><S3 {...c}/>}</Scene>
<Scene start={CUTS[3]} end={CUTS[4]} bg="#14120a" trans="zoom">{(c)=><S4 {...c}/>}</Scene>
<Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="whip">{(c)=><S5 {...c}/>}</Scene>
<Grade t={t} shaft={false} tint={t<5.18?"rgba(110,255,160,.06)":t<13.38?"rgba(120,190,255,.06)":t<20.33?"rgba(255,120,90,.06)":t<22.48?"rgba(255,200,110,.06)":"rgba(255,200,110,.05)"}/>
<Captions/></AbsoluteFill>);};
