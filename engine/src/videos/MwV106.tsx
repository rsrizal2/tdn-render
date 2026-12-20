// Market Wire #106 - Rigetti +17.42%, JPMorgan quantum deadline, no contract announced
// Reuters/FinFlash/InvestedAlpha 18-19 Dec 2026: Rigetti +17.42% $13.21, Quantinuum +16.24% $67.70, IonQ +11.10% $36.72, JPMorgan post-quantum by 1 Jul 2027, Microsoft late 2027 from 2029 NSA warning, no contract announced. Bull host, NFA uncovered. 952 frames 31.73s.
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










/* quantum chip prop */
const Chip=({x=1.4,z=-4.6,s=1,t=0}:{x?:number;z?:number;s?:number;t?:number})=>(<group position={[x,0,z]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.7)*0.18,0]}>
<Box p={[0,1.7,0]} s={[3.4,3.4,0.35]} color="#101828" line={3}/>
<Box p={[0,1.7,0.22]} s={[2.2,2.2,0.12]} color="#123a5c" line={2}/>
<CanvasPlane p={[0,1.7,0.32]} s={[2.0,2.0]} px={[256,256]} draw={(c,W,H)=>{c.clearRect(0,0,W,H);c.strokeStyle="#8ae8ff";c.lineWidth=10;c.beginPath();c.arc(W/2,H/2,78,0,7);c.stroke();c.beginPath();c.ellipse(W/2,H/2,105,42,0.6,0,7);c.stroke();c.fillStyle="#ffd36a";c.beginPath();c.arc(W/2,H/2,26,0,7);c.fill();}}/>
{[-1.5,-0.75,0,0.75,1.5].map((i)=>(<group key={i}><Box p={[i,3.75,0]} s={[0.22,0.7,0.22]} color="#c9a227" line={1}/><Box p={[i,-0.35,0]} s={[0.22,0.7,0.22]} color="#c9a227" line={1}/></group>))}
</group>);

/* S1 hook + quantum rally 0-11.40 */
const K1: Key[] = [{t:0,pos:[0,4.4,17.6],look:[0,4.2,-6],fov:60},{t:11.4,pos:[0,4.2,15.8],look:[0,4.2,-6],fov:57}];
const S1=({t}:Ctx)=>{const bK=seg(t,6.43,6.88,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K1} impacts={[[0.15,0.1],[2.2,0.1],[6.55,0.09],[9.15,0.09]]}/><Lights warm="#d8e6ff"/>
<Floor kind="tile" a="#101c2e" b="#0c1422" unit={2.4} w={60} d={56}/>
<Box p={[0,6.2,-12.5]} s={[30,12.4,0.4]} color="#12263e" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="MARKET WIRE — QUANTUM" bg="#101828" fg="#ffd36a" size={150} frame="#c9a227"/>
{t<6.43?<Board p={[0,11.2,-10.6]} w={16.0} bg="#0f1e2a" frame="#38b6d9" lines={[{t:"JPMORGAN QUANTUM",s:82,c:"#8ae8ff"},{t:"RIGETTI +17.42%",s:96,c:"#2fd46a"}]}/>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#2fd46a" lines={[{t:"QUANTINUUM +16.24%",s:76,c:"#2fd46a"},{t:"IONQ +11.10%",s:92,c:"#ffd36a"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#38b6d9" o={0.12}/>
<Tile p={[-3.4,5.6,-8.6]} label="RIGETTI" value="$13.21" pct="+17.42%" up={true}/>
<Tile p={[3.4,5.6,-8.6]} label="QUANTINUUM" value="$67.70" pct="+16.24%" up={true}/>
<Chip x={1.4} t={t}/><Bull p={[-4.55,0,-3.6]} t={t} pose="point" headTilt={0.1}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S2 JPMorgan deadline + Microsoft 11.40-23.34 */
const K2: Key[] = [{t:11.4,pos:[0,4.4,17.4],look:[0,4.2,-6],fov:60},{t:23.34,pos:[0,4.2,15.6],look:[0,4.2,-6],fov:57}];
const S2=({t}:Ctx)=>{const aK=seg(t,11.4,11.85,Easing.out(Easing.back(1.7)));const bK=seg(t,16.89,17.34,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K2} impacts={[[11.55,0.1],[15.35,0.1],[17.0,0.1],[22.75,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#1c1a2e" b="#141222" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#1e1c3a" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="THE DEADLINE" bg="#101828" fg="#ffd36a" size={210} frame="#c9a227"/>
{aK>0.02&&t<16.89?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#38b6d9" lines={[{t:"POST-QUANTUM LOCK",s:80,c:"#8ae8ff"},{t:"BY 1 JULY 2027",s:96,c:"#ffd36a"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#e5233a" lines={[{t:"MICROSOFT: LATE 2027",s:72,c:"#f5f7fa"},{t:"FROM 2029 — NSA",s:88,c:"#ff5a4c"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#c9a227" o={0.1}/>
<Tile p={[-3.4,5.6,-8.6]} label="JPMORGAN" value="1 JUL 2027" pct="DEADLINE" up={true}/>
<Tile p={[3.4,5.6,-8.6]} label="MICROSOFT" value="2029→2027" pct="PULLED IN" up={true}/>
<Chip x={-1.4} s={1.1} t={t}/><Bull p={[4.5,0,-3.4]} t={t} pose="point" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S3 no contract + question 23.34-28.85 */
const K3: Key[] = [{t:23.34,pos:[0,4.4,17.4],look:[0,4.2,-6],fov:60},{t:28.85,pos:[0,4.2,15.4],look:[0,4.2,-6],fov:57}];
const S3=({t}:Ctx)=>{const aK=seg(t,23.34,23.79,Easing.out(Easing.back(1.7)));const bK=seg(t,26.06,26.51,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K3} impacts={[[23.5,0.1],[26.2,0.09]]}/><Lights warm="#cfd8ff"/>
<Floor kind="tile" a="#2e1418" b="#221014" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#3a1620" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="BUT WAIT" bg="#101828" fg="#ff9a8a" size={230} frame="#e5233a"/>
{aK>0.02&&t<26.06?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"NO CONTRACT",s:104,c:"#ff5a4c"},{t:"ANNOUNCED",s:96,c:"#f5f7fa"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#0f1e2a" frame="#38b6d9" lines={[{t:"QUANTUM REVOLUTION,",s:72,c:"#2fd46a"},{t:"OR RALLY, NO DEAL?",s:80,c:"#ff5a4c"}]}/></group>:null}
<Tile p={[-3.4,5.6,-8.6]} label="IONQ" value="$36.72" pct="+11.10%" up={true}/>
<Tile p={[3.4,5.6,-8.6]} label="CONTRACT" value="NONE" pct="ANNOUNCED" up={false}/>
<Chip x={1.4} t={t}/><Bull p={[-4.5,0,-3.4]} t={t} pose="shrug" s={0.8}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S4 NFA 28.85-31.73 — bull small left, NFA board big uncovered */
const K4: Key[] = [{t:28.85,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:31.73,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S4=({t}:Ctx)=>{const nK=seg(t,28.85,29.25,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K4} impacts={[[29.0,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
<Sign p={[0.8,15.6,-11]} s={[11.0,1.2]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={235} frame="#c9a227"/>
{nK>0.02?<group position={[0.3,9.4,-9.2]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={15.4} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:104,c:"#ff9a8a"},{t:"ADVICE",s:104,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[-4.55,0,-3.5]} t={t} pose="shrug" s={0.7}/></>);};

const CUTS=[0,11.4,23.34,28.85,31.73];
export const MwV106: React.FC=()=>{const f=useCurrentFrame(),t=f/FPS;return(
<AbsoluteFill style={{background:"#000"}}><Audio src={staticFile("mix.wav")}/>
<Scene first start={CUTS[0]} end={CUTS[1]} bg="#0c1422">{(c)=><S1 {...c}/>}</Scene>
<Scene start={CUTS[1]} end={CUTS[2]} bg="#141222" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
<Scene start={CUTS[2]} end={CUTS[3]} bg="#221014" trans="flash">{(c)=><S3 {...c}/>}</Scene>
<Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1120" trans="whip">{(c)=><S4 {...c}/>}</Scene>
<Grade t={t} shaft={false} tint={t<11.4?"rgba(120,220,255,.06)":t<23.34?"rgba(255,200,110,.06)":t<28.85?"rgba(255,120,110,.06)":"rgba(255,200,110,.05)"}/>
<Captions/></AbsoluteFill>);};
