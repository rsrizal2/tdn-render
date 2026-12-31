// MW #155 — Silver -42% in 2026 worst year since 1981, gold -17% worst since 2013
// (Reuters/BullionVault + Bloomberg 31 Dec 2026; London fix gold ~$3,550 vs Jan record
// $5,594.82, silver below $42 final auction vs ~$120 late-Jan spike, bounced Dec 31).
// 720x1280 30fps native, 942f, 31.4s.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { let s = l.s ?? 92; c.font = `900 ${s}px Inter, Arial`; const tw = c.measureText(l.t).width; if (tw > W - 48) { s = Math.floor(s * (W - 48) / tw); c.font = `900 ${s}px Inter, Arial`; } c.fillStyle = l.c ?? "#f5f7fa"; c.fillText(l.t, W / 2, y + (l.s ?? 92) / 2); y += l.s ?? 92; }
  }} />
);
/* Wall Street set: exchange columns, skyline, ticker wall, floor */
const Set: React.FC<{ t: number; wall?: string }> = ({ t, wall = "#0a1a14" }) => (<>
  <Stars p={[0, 11, -11.5]} s={[28, 10]} t={t} />
  <Floor kind="tile" a="#1c2a22" b="#14201a" unit={2.6} w={60} d={52} />
  <Box p={[0, 6.4, -12.4]} s={[32, 13, 0.4]} color={wall} line={0} />
  {[-11, -7.4, -3.8, 3.8, 7.4, 11].map((x, i) => (
    <group key={i}>
      <Box p={[x, 4.4, -11]} s={[3.2, 8.8, 0.6]} color={["#14352a", "#1a2a44", "#14352a", "#1a2a44", "#14352a", "#1a2a44"][i]} line={1} />
      {[2.2, 4.4, 6.6].map((y, j) => <Box key={j} p={[x + (j % 2 ? 0.7 : -0.7), y, -10.62]} s={[0.85, 1.25, 0.14]} color={(i + j) % 3 ? "#2fd46a" : "#ffd36a"} line={0} />)}
    </group>
  ))}
  {[-8.6, 8.6].map((x, i) => <group key={i}><Cyl p={[x, 3.6, -6.8]} rt={0.42} rb={0.5} h={7.2} color="#e9e4d8" line={2} /><Box p={[x, 7.45, -6.8]} s={[1.5, 0.5, 1.5]} color="#c9a227" line={2} /><Box p={[x, 0.25, -6.8]} s={[1.5, 0.5, 1.5]} color="#c9a227" line={2} /></group>)}
</>);
/* Hero: rising green chart bars with arrow + coin stacks */
type BullPose = "point" | "down" | "shrug" | "thumb";
const Bull: React.FC<{ p: V3; t: number; pose?: BullPose; flip?: boolean; headTilt?: number; s?: number }> = ({ p, t, pose = "point", flip, headTilt = 0, s = 0.82 }) => {
  const bob = Math.sin(t * 2.1) * 0.045;
  const armRz: Record<BullPose, [number, number]> = {
    point: [-1.5, 0.14], down: [0.14, 0.14], shrug: [-2.25, 2.25], thumb: [-0.55, 0.14],
  };
  const [rzR, rzL] = armRz[pose];
  return (
    <group position={[p[0], p[1] + bob, p[2]]} scale={[s * (flip ? -1 : 1), s, s]}>
      <Box p={[-0.42, 0.12, 0.08]} s={[0.52, 0.24, 0.98]} color="#14141f" line={2} />
      <Box p={[0.42, 0.12, 0.08]} s={[0.52, 0.24, 0.98]} color="#14141f" line={2} />
      <Box p={[-0.42, 0.82, 0]} s={[0.54, 1.25, 0.62]} color="#23232e" line={2} />
      <Box p={[0.42, 0.82, 0]} s={[0.54, 1.25, 0.62]} color="#23232e" line={2} />
      <Box p={[0, 2.15, 0]} s={[1.95, 1.75, 1.02]} color="#1d2a44" line={3} />
      <Box p={[0, 2.18, 0.53]} s={[0.82, 1.5, 0.06]} color="#f5f7fa" line={1} />
      <Box p={[0, 2.2, 0.6]} s={[0.27, 1.15, 0.05]} color="#c9a227" line={1} />
      <CanvasPlane p={[0.63, 2.52, 0.56]} s={[0.54, 0.54]} px={[128, 128]} draw={(c, W, H) => {
        c.clearRect(0, 0, W, H); c.fillStyle = "#c9a227"; c.beginPath(); c.arc(W / 2, H / 2, 58, 0, 7); c.fill();
        c.fillStyle = "#14141f"; c.font = "900 52px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("SF", W / 2, H / 2 + 3);
      }} />
      <group position={[1.08, 2.78, 0]} rotation={[0, 0, rzR]}>
        <Box p={[0, -0.58, 0]} s={[0.44, 1.3, 0.52]} color="#1d2a44" line={2} />
        <Ball p={[0, -1.32, 0]} r={0.22} color="#8a5a32" ink={0.03} />
        {pose === "thumb" ? <Box p={[0.05, -1.62, 0.05]} s={[0.16, 0.42, 0.16]} color="#8a5a32" line={1} /> : null}
      </group>
      <group position={[-1.08, 2.78, 0]} rotation={[0, 0, rzL]}>
        <Box p={[0, -0.58, 0]} s={[0.44, 1.3, 0.52]} color="#1d2a44" line={2} />
        <Ball p={[0, -1.32, 0]} r={0.22} color="#8a5a32" ink={0.03} />
      </group>
      <Cyl p={[0, 3.12, 0]} rt={0.3} h={0.34} color="#7a4e2a" line={1} />
      <group position={[0, 3.92, 0]} rotation={[0, 0, headTilt]}>
        <Ball p={[0, 0, 0]} r={0.92} color="#8a5a32" s={[1.12, 0.98, 0.95]} ink={0.05} />
        <Cyl p={[-1.02, 0.44, -0.05]} rt={0.09} rb={0.17} h={0.95} color="#e9e4d8" line={2} rot={[0, 0, 0.85]} />
        <Cyl p={[1.02, 0.44, -0.05]} rt={0.09} rb={0.17} h={0.95} color="#e9e4d8" line={2} rot={[0, 0, -0.85]} />
        <Ball p={[-1.08, -0.02, 0]} r={0.3} color="#7a4e2a" s={[1, 0.55, 0.8]} ink={0.03} />
        <Ball p={[1.08, -0.02, 0]} r={0.3} color="#7a4e2a" s={[1, 0.55, 0.8]} ink={0.03} />
        <Ball p={[0, -0.34, 0.6]} r={0.5} color="#d9b98c" s={[1.25, 0.72, 0.8]} ink={0.04} />
        <Ball p={[-0.22, -0.3, 1.0]} r={0.07} color="#3a2415" ink={0.01} />
        <Ball p={[0.22, -0.3, 1.0]} r={0.07} color="#3a2415" ink={0.01} />
        <Box p={[-0.42, 0.14, 0.8]} s={[0.74, 0.42, 0.1]} color="#0b0d1a" line={2} />
        <Box p={[0.42, 0.14, 0.8]} s={[0.74, 0.42, 0.1]} color="#0b0d1a" line={2} />
        <Box p={[0, 0.14, 0.8]} s={[0.22, 0.09, 0.1]} color="#0b0d1a" line={1} />
      </group>
    </group>
  );
};




/* Hero: stacked bullion ingots (silver/gold) with stamped faces, cracks, coin stacks */
const Ingots: React.FC<{ t: number; p?: V3; s?: number; metal?: "silver" | "gold"; crack?: boolean }> = ({ t, p=[0,0,-6.8], s=1, metal="silver", crack }) => {
  const main = metal === "silver" ? "#c7ccd6" : "#e8b73a";
  const dark = metal === "silver" ? "#8d95a5" : "#a87c14";
  const lite = metal === "silver" ? "#eef1f6" : "#ffd968";
  const stamp = metal === "silver" ? "Ag 999" : "Au 999.9";
  const bar = (x:number,y:number,z:number,rz:number,key:string)=>(
    <group key={key} position={[x,y,z]} rotation={[0,0,rz]}>
      <Box p={[0,0,0]} s={[3.4,1.05,1.7]} color={main} line={3} />
      <Box p={[0,0.62,0]} s={[2.7,0.28,1.25]} color={lite} line={2} />
      <Box p={[0,-0.1,0.88]} s={[3.0,0.62,0.06]} color={dark} line={1} />
      <Sign p={[0,-0.08,0.95]} s={[2.5,0.58]} text={stamp} bg={dark} fg="#101828" size={64} frame={lite} />
      {[-1.25,1.25].map((dx,i)=><Box key={i} p={[dx,0.35,0.88]} s={[0.16,0.16,0.06]} color="#101828" line={0} />)}
    </group>);
  return (
  <group position={p} scale={[s,s,s]}>
    <Box p={[0,0.3,0]} s={[11.5,0.6,3.8]} color="#10141f" line={2} />
    <group position={[0,Math.sin(t*1.6)*0.08,0]} rotation={[0,Math.sin(t*0.55)*0.07,0]}>
      {bar(-1.85,1.15,-0.5,0.03,"a")}{bar(1.85,1.15,-0.5,-0.03,"b")}
      {bar(-1.7,2.55,0.1,-0.05,"c")}{bar(1.7,2.55,0.1,0.05,"d")}
      {bar(0,3.95,0.6,0.02,"e")}
      {bar(0,5.35,0.9,-0.04,"f")}
      <Sign p={[0,6.85,1.1]} s={[4.6,1.05]} text={metal==="silver"?"SILVER":"GOLD"} bg="#101828" fg={lite} size={92} frame={dark} />
      {crack ? <group position={[0.3,3.4,1.85]} rotation={[0,0,0.45]}>
        <Box p={[0,1.6,0]} s={[0.2,3.2,0.1]} color="#e5233a" line={0} />
        <Box p={[0.5,-0.2,0]} s={[0.18,2.4,0.1]} color="#e5233a" line={0} rot={[0,0,-0.45]} />
        <Box p={[-0.35,-1.9,0]} s={[0.18,2.4,0.1]} color="#ffd36a" line={0} rot={[0,0,0.35]} />
      </group> : null}
    </group>
    {[-4.9,4.9].map((x,i)=>(<group key={i} position={[x,0.6,1.9]}>
      {[0,0.42,0.84].map((y,j)=><Cyl key={j} p={[0,0.25+y,0]} rt={0.72} rb={0.72} h={0.36} color={main} line={2} />)}
      <Sign p={[0,1.75,0.4]} s={[1.5,0.7]} text="$" bg="#101828" fg={lite} size={80} frame={dark} />
    </group>))}
  </group>);
};
/* Hero: price cliff bars Jan spike -> Dec 31 */
const CliffBars: React.FC<{ t: number; p?: V3; s?: number; bounce?: boolean }> = ({ t, p=[0,0,-6.8], s=1, bounce }) => (
  <group position={p} scale={[s,s,s]}>
    <Box p={[0,0.3,0]} s={[11.5,0.6,3.8]} color="#140a10" line={2} />
    {(bounce?[2.2,3.1,4.3]:[7.6,4.6,2.6]).map((h,i)=>(
      <group key={i} position={[-3.6+i*3.6,0,0]}>
        <Box p={[0,0.6+h/2,-0.4]} s={[2.5,h,1.8]} color={bounce?["#5a6b7d","#2f8f5b","#2fd46a"][i]:["#c7ccd6","#b33a2a","#e5233a"][i]} line={3} />
        {[0.25,0.5,0.75].map((f,j)=><Box key={j} p={[0,0.6+h*f,0.55]} s={[2.1,0.12,0.08]} color="#1a0f14" line={0} />)}
        <Sign p={[0,1.15+h,0.6]} s={[3.5,0.85]} text={(bounce?["DEC 30 LOW","DEC 31 BOUNCE","STILL -42%"]:["JAN ~$120","CRASH","DEC 31 <$42"])[i]} bg="#101828" fg={i===2?"#ff9a8a":"#f5f7fa"} size={54} frame={bounce?"#2fd46a":"#e5233a"} />
      </group>
    ))}
    <group position={[0.2,(bounce?6.4:8.8)+Math.sin(t*2)*0.12,0.7]} rotation={[0,0,bounce?0.38:-0.42]}>
      <Box p={[0,0,0]} s={[6.4,0.55,0.55]} color={bounce?"#2fd46a":"#e5233a"} line={2} />
      <Cyl p={[3.8,0,0]} rt={0.02} rb={0.95} h={1.6} color={bounce?"#2fd46a":"#e5233a"} line={2} rot={[0,0,-Math.PI/2]} />
    </group>
  </group>
);
const K1: Key[] = [{t:0,pos:[0,4.6,16.6],look:[0,4.8,-6],fov:60},{t:8.53,pos:[-1.2,4.3,13.8],look:[0,4.8,-6],fov:57}];
const S1 = ({t}:Ctx)=>(<><Cam t={t} keys={K1} impacts={[[0.08,0.1],[2.65,0.09],[5.37,0.09]]}/><Lights warm="#ffe9c4"/><Set t={t} wall="#141a26"/>
  <Ingots t={t} p={[0.9,0,-6.6]} metal="silver" crack/><Bull p={[-4.4,0,-3.6]} t={t} pose="point" s={0.85}/><Glow p={[0,5,-6.8]} r={5} color="#c7ccd6" o={0.3}/>
  <Board p={[0,12.55,-10.2]} w={13.6} bg="#141a26" frame="#c7ccd6" lines={[{t:"SILVER -42%",s:148,c:"#eef1f6"},{t:"WORST YEAR SINCE 1981",s:78,c:"#ff9a8a"}]}/></>);
const K2: Key[] = [{t:8.53,pos:[1.4,4.6,17.6],look:[0,4.8,-6],fov:60},{t:17.82,pos:[0,4.2,14.2],look:[0,4.8,-6],fov:56}];
const S2 = ({t}:Ctx)=>(<><Cam t={t} keys={K2} impacts={[[8.65,0.09],[13.11,0.1],[15.91,0.08]]}/><Lights warm="#ffe9c4"/><Set t={t} wall="#1a0a0e"/>
  <CliffBars t={t} p={[0.7,0,-6.8]}/><Bull p={[4.5,0,-3.8]} t={t} pose="shrug" s={0.82}/><Glow p={[0,5,-6.8]} r={5} color="#e5233a" o={0.22}/>
  <Board p={[0,12.55,-10.2]} w={13.6} bg="#1a0a0e" frame="#e5233a" lines={[{t:"NEARLY TWO-THIRDS GONE",s:92,c:"#ff9a8a"},{t:"$120 SPIKE TO UNDER $42",s:76,c:"#f5f7fa"}]}/></>);
const K3: Key[] = [{t:17.82,pos:[-1.4,4.6,17.6],look:[0,4.8,-6],fov:60},{t:23.64,pos:[0.6,4.2,14.2],look:[0,4.8,-6],fov:56}];
const S3 = ({t}:Ctx)=>(<><Cam t={t} keys={K3} impacts={[[17.95,0.1],[20.92,0.09]]}/><Lights warm="#ffe9c4"/><Set t={t} wall="#241a03"/>
  <Ingots t={t} p={[0.6,0,-6.8]} metal="gold" crack/><Bull p={[-4.5,0,-3.8]} t={t} pose="point" s={0.82}/><Glow p={[0,5,-6.8]} r={5} color="#e8b73a" o={0.26}/>
  <Board p={[0,12.55,-10.2]} w={13.6} bg="#241a03" frame="#e8b73a" lines={[{t:"GOLD -17%",s:140,c:"#ffd968"},{t:"WORST SINCE 2013 - $3,550",s:76,c:"#f5f7fa"}]}/></>);
const K4: Key[] = [{t:23.64,pos:[1.2,4.6,17.4],look:[0,4.8,-6],fov:60},{t:26.59,pos:[0,4.2,14],look:[0,4.8,-6],fov:56}];
const S4 = ({t}:Ctx)=>(<><Cam t={t} keys={K4} impacts={[[23.75,0.09],[25.99,0.09]]}/><Lights warm="#ffe9c4"/><Set t={t} wall="#0a1a14"/>
  <CliffBars t={t} p={[0.7,0,-6.8]} bounce/><Bull p={[4.5,0,-3.8]} t={t} pose="down" s={0.82}/><Glow p={[0,5,-6.8]} r={5} color="#2fd46a" o={0.2}/>
  <Board p={[0,12.55,-10.2]} w={13.6} bg="#0a1a14" frame="#2fd46a" lines={[{t:"BOUNCED DEC 31",s:116,c:"#8affb0"},{t:"DAMAGE ALREADY DONE",s:80,c:"#f5f7fa"}]}/></>);
const K5: Key[] = [{t:26.59,pos:[0,4.6,17.8],look:[0,4.8,-6],fov:60},{t:31.4,pos:[0,4.2,14.6],look:[0,4.8,-6],fov:56}];
const S5 = ({t}:Ctx)=>{
  const nK=seg(t,28.55,29.05,Easing.out(Easing.back(1.8)));
  return (<><Cam t={t} keys={K5} impacts={[[26.7,0.09],[28.65,0.1]]}/><Lights warm="#ffe9c4"/><Set t={t} wall="#141a26"/>
    <Ingots t={t} p={[3.4,0,-7.8]} s={0.66} metal="silver" crack/>
    <Bull p={[-4.6,0,-3.6]} t={t} pose="shrug" s={0.72}/>
    <Board p={[0,12.55,-10.2]} w={13.6} bg="#141a26" frame="#c7ccd6" lines={[{t:"SAFE HAVENS?",s:124,c:"#eef1f6"},{t:"OR FALLING KNIVES?",s:84,c:"#ff9a8a"}]}/>
    {nK>0.02?<group position={[0.2,7.4,-6.0]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={10.6} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:116,c:"#ff9a8a"},{t:"ADVICE",s:116,c:"#ff9a8a"}]}/></group>:null}
  </>);
};
const CUTS=[0,8.53,17.82,23.64,26.59,31.4];
export const MwV155: React.FC=()=>{
  const f=useCurrentFrame(), t=f/FPS;
  return (<AbsoluteFill style={{background:"#000"}}>
    <Audio src={staticFile("mix.wav")}/>
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0c1018">{(c)=><S1 {...c}/>}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#14080c" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#181103" trans="flash">{(c)=><S3 {...c}/>}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#08140e" trans="whip">{(c)=><S4 {...c}/>}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#0c1018" trans="zoom">{(c)=><S5 {...c}/>}</Scene>
    <Grade t={t} shaft={false} tint="rgba(200,210,230,.06)"/>
    <Captions/>
  </AbsoluteFill>);
};
