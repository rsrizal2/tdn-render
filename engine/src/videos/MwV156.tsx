// MW #156 Dow below 50,000: close Dec 30 49,962.51 -493.43 (first close under 50k since Dec 22);
// midday Dec 31 about 49,251 (-712, intraday, session open at production); 11/11 sectors red Dec 30,
// about 86% S&P stocks red; Fed minutes hawkish, Jan hike odds ~85%; 10Y 5.187% midday Dec 31; DXY near 22-mo high.
// 720x1280 30fps, 1013f, 33.77s.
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



/* Hero: Dow bars breaking the 50,000 line, detailed panels/markings */
const DowBars: React.FC<{ t: number; p?: V3; s?: number; deep?: boolean }> = ({ t, p=[0,0,-6.8], s=1, deep }) => (
  <group position={p} scale={[s,s,s]}>
    <Box p={[0,0.3,0]} s={[11.5,0.6,3.8]} color="#14080c" line={2} />
    {(deep?[8.6,6.4,4.6]:[8.6,7.0,5.9]).map((h,i)=>(
      <group key={i} position={[-3.6+i*3.6,0,0]}>
        <Box p={[0,0.6+h/2,-0.4]} s={[2.5,h,1.8]} color={["#2fd46a","#b33a2a","#e5233a"][i]} line={3} />
        {[0.2,0.4,0.6,0.8].map((f,j)=><Box key={j} p={[0,0.6+h*f,0.55]} s={[2.1,0.12,0.08]} color="#1a0a0e" line={0} />)}
        <Sign p={[0,1.2+h,0.6]} s={[3.4,0.85]} text={(deep?["50,456 DEC 29","49,962 DEC 30","~49,251 DEC 31"]:["ABOVE 50,000","49,962 DEC 30","-493 POINTS"])[i]} bg="#101828" fg={i===0?"#8affb0":"#ff9a8a"} size={52} frame={i===0?"#2fd46a":"#e5233a"} />
      </group>
    ))}
    <group position={[0,7.55,0.9]}>
      <Box p={[0,0,0]} s={[11.2,0.22,0.22]} color="#ffd36a" line={1} />
      <Sign p={[-3.9,0.62,0]} s={[3.2,0.8]} text="50,000 LINE" bg="#241a03" fg="#ffd36a" size={56} frame="#c9a227" />
    </group>
    <group position={[0.4,8.35+Math.sin(t*2)*0.12,0.7]} rotation={[0,0,-0.3]}>
      <Box p={[0,0,0]} s={[6.6,0.55,0.55]} color="#e5233a" line={2} />
      <Cyl p={[3.9,0,0]} rt={0.02} rb={0.95} h={1.6} color="#e5233a" line={2} rot={[0,0,-Math.PI/2]} />
    </group>
    {[-4.9,4.9].map((x,i)=>(<group key={i} position={[x,0.6,1.9]}>
      {[0,0.42].map((y,j)=><Cyl key={j} p={[0,0.25+y,0]} rt={0.72} rb={0.72} h={0.36} color="#c9a227" line={2} />)}
      <Sign p={[0,1.45,0.4]} s={[1.5,0.7]} text="$" bg="#241a03" fg="#ffd36a" size={80} frame="#c9a227" />
    </group>))}
  </group>
);
/* Hero: wall of red sector tiles */
const RedGrid: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p=[0,0,-6.8], s=1 }) => (
  <group position={p} scale={[s,s,s]}>
    <Box p={[0,0.3,0]} s={[11.5,0.6,3.8]} color="#14080c" line={2} />
    {Array.from({length:11},(_,i)=>{
      const x=-5+(i%6)*2, y=i<6?7.6:5.2, h=1.7+((i*37)%10)/14;
      return (<group key={i} position={[x,0,0]}>
        <Box p={[0,y,-0.4]} s={[1.7,h,1.2]} color={i%3?"#e5233a":"#b33a2a"} line={2} />
        <Sign p={[0,y+0.25,0.35]} s={[1.55,0.62]} text={["TECH","BANKS","ENERGY","HEALTH","RETAIL","CHIPS","AUTOS","MEDIA","FOOD","TRAVEL","HOMES"][i]} bg="#2a0f14" fg="#ffd9d2" size={44} frame="#7a1626" />
        <Box p={[0,y-0.55,0.35]} s={[1.1,0.14,0.08]} color="#ffd36a" line={0} rot={[0,0,-0.5]} />
      </group>);
    })}
    <Sign p={[0,2.6,0.6]} s={[7.6,1.15]} text="11 OF 11 SECTORS RED" bg="#101828" fg="#ff9a8a" size={62} frame="#e5233a" />
  </group>
);
/* Hero: rising yield arrow + dollar coin */
const YieldUp: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p=[0,0,-6.8], s=1 }) => (
  <group position={p} scale={[s,s,s]}>
    <Box p={[0,0.3,0]} s={[11.5,0.6,3.8]} color="#0d1430" line={2} />
    {[3.2,4.8,6.8].map((h,i)=>(
      <group key={i} position={[-3.6+i*3.6,0,0]}>
        <Box p={[0,0.6+h/2,-0.4]} s={[2.5,h,1.8]} color={["#38b6d9","#c9a227","#e5233a"][i]} line={3} />
        {[0.25,0.5,0.75].map((f,j)=><Box key={j} p={[0,0.6+h*f,0.55]} s={[2.1,0.12,0.08]} color="#0d1430" line={0} />)}
        <Sign p={[0,1.2+h,0.6]} s={[3.4,0.85]} text={["FED MINUTES","JAN HIKE ~85%","10Y YIELD 5.19%"][i]} bg="#101828" fg="#f5f7fa" size={50} frame={["#38b6d9","#c9a227","#e5233a"][i]} />
      </group>
    ))}
    <group position={[-0.2,8.9+Math.sin(t*2)*0.12,0.7]} rotation={[0,0,0.34]}>
      <Box p={[0,0,0]} s={[6.6,0.55,0.55]} color="#ffd36a" line={2} />
      <Cyl p={[3.9,0,0]} rt={0.02} rb={0.95} h={1.6} color="#ffd36a" line={2} rot={[0,0,-Math.PI/2]} />
    </group>
  </group>
);
const K1: Key[] = [{t:0,pos:[0,4.6,16.6],look:[0,4.8,-6],fov:60},{t:8.63,pos:[-1.2,4.3,13.8],look:[0,4.8,-6],fov:57}];
const S1 = ({t}:Ctx)=>(<><Cam t={t} keys={K1} impacts={[[0.08,0.1],[2.54,0.09],[5.66,0.09]]}/><Lights warm="#ffe9c4"/><Set t={t} wall="#1a0a0e"/>
  <DowBars t={t} p={[0.9,0,-6.6]}/><Bull p={[-4.4,0,-3.6]} t={t} pose="point" s={0.85}/><Glow p={[0,5,-6.8]} r={5} color="#e5233a" o={0.26}/>
  <Board p={[0,12.55,-10.2]} w={13.6} bg="#1a0a0e" frame="#e5233a" lines={[{t:"BELOW 50,000",s:140,c:"#ff9a8a"},{t:"DOW CLOSED DEC 30 AT 49,962",s:72,c:"#f5f7fa"}]}/></>);
const K2: Key[] = [{t:8.63,pos:[1.4,4.6,17.6],look:[0,4.8,-6],fov:60},{t:15.27,pos:[0,4.2,14.2],look:[0,4.8,-6],fov:56}];
const S2 = ({t}:Ctx)=>(<><Cam t={t} keys={K2} impacts={[[8.75,0.1],[11.91,0.09],[13.53,0.09]]}/><Lights warm="#ffe9c4"/><Set t={t} wall="#14080c"/>
  <DowBars t={t} p={[0.7,0,-6.8]} deep/><Bull p={[4.5,0,-3.8]} t={t} pose="down" s={0.82}/><Glow p={[0,5,-6.8]} r={5} color="#e5233a" o={0.24}/>
  <Board p={[0,12.55,-10.2]} w={13.6} bg="#14080c" frame="#e5233a" lines={[{t:"ANOTHER -712 POINTS",s:110,c:"#ff9a8a"},{t:"MIDDAY DEC 31: ABOUT 49,251",s:70,c:"#f5f7fa"}]}/></>);
const K3: Key[] = [{t:15.27,pos:[-1.4,4.6,17.6],look:[0,4.8,-6],fov:60},{t:20.02,pos:[0.6,4.2,14.2],look:[0,4.8,-6],fov:56}];
const S3 = ({t}:Ctx)=>(<><Cam t={t} keys={K3} impacts={[[15.4,0.09],[17.84,0.09],[19.33,0.09]]}/><Lights warm="#ffe9c4"/><Set t={t} wall="#1a0a0e"/>
  <RedGrid t={t} p={[0.6,0,-6.8]}/><Bull p={[-4.5,0,-3.8]} t={t} pose="shrug" s={0.82}/><Glow p={[0,5,-6.8]} r={5} color="#e5233a" o={0.22}/>
  <Board p={[0,12.55,-10.2]} w={13.6} bg="#1a0a0e" frame="#e5233a" lines={[{t:"ALL 11 SECTORS RED",s:116,c:"#ff9a8a"},{t:"ABOUT 86% OF STOCKS CLOSED RED",s:64,c:"#f5f7fa"}]}/></>);
const K4: Key[] = [{t:20.02,pos:[1.2,4.6,17.4],look:[0,4.8,-6],fov:60},{t:25.08,pos:[0,4.2,14],look:[0,4.8,-6],fov:56}];
const S4 = ({t}:Ctx)=>(<><Cam t={t} keys={K4} impacts={[[20.15,0.09],[22.86,0.09],[24.03,0.09]]}/><Lights warm="#ffe9c4"/><Set t={t} wall="#0d1430"/>
  <YieldUp t={t} p={[0.7,0,-6.8]}/><Bull p={[4.5,0,-3.8]} t={t} pose="point" s={0.82}/><Glow p={[0,5,-6.8]} r={5} color="#ffd36a" o={0.2}/>
  <Board p={[0,12.55,-10.2]} w={13.6} bg="#0d1430" frame="#ffd36a" lines={[{t:"FED MINUTES: MORE HIKES?",s:100,c:"#ffe9a8"},{t:"JANUARY HIKE ODDS NEAR 85%",s:70,c:"#f5f7fa"}]}/></>);
const K5: Key[] = [{t:25.08,pos:[-1.2,4.6,17.4],look:[0,4.8,-6],fov:60},{t:29.94,pos:[0,4.2,14],look:[0,4.8,-6],fov:56}];
const S5 = ({t}:Ctx)=>(<><Cam t={t} keys={K5} impacts={[[25.2,0.09],[26.15,0.1],[28.27,0.09]]}/><Lights warm="#ffe9c4"/><Set t={t} wall="#0d1430"/>
  <YieldUp t={t} p={[0.7,0,-6.8]}/><Bull p={[-4.5,0,-3.8]} t={t} pose="down" s={0.82}/><Glow p={[0,5,-6.8]} r={5} color="#38b6d9" o={0.2}/>
  <Board p={[0,12.55,-10.2]} w={13.6} bg="#0d1430" frame="#38b6d9" lines={[{t:"10-YEAR YIELD 5.19%",s:116,c:"#8ae8ff"},{t:"DOLLAR NEAR 22-MONTH HIGH",s:72,c:"#f5f7fa"}]}/></>);
const K6: Key[] = [{t:29.94,pos:[0,4.6,17.8],look:[0,4.8,-6],fov:60},{t:33.77,pos:[0,4.2,14.6],look:[0,4.8,-6],fov:56}];
const S6 = ({t}:Ctx)=>{
  const nK=seg(t,31.4,31.9,Easing.out(Easing.back(1.8)));
  return (<><Cam t={t} keys={K6} impacts={[[30.05,0.09],[31.58,0.1]]}/><Lights warm="#ffe9c4"/><Set t={t} wall="#14080c"/>
    <DowBars t={t} p={[3.2,0,-7.6]} s={0.72} deep/>
    <Bull p={[-4.4,0,-3.6]} t={t} pose="shrug" s={0.72}/>
    <Board p={[0,12.55,-10.2]} w={13.6} bg="#14080c" frame="#e5233a" lines={[{t:"SANTA RALLY, OR RATE SHOCK?",s:100,c:"#ff9a8a"},{t:"DOW UNDER 50,000",s:76,c:"#f5f7fa"}]}/>
    {nK>0.02?<group position={[0.4,7.6,-6.0]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={10.6} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:116,c:"#ff9a8a"},{t:"ADVICE",s:116,c:"#ff9a8a"}]}/></group>:null}
  </>);
};
const CUTS=[0,8.63,15.27,20.02,25.08,29.94,33.77];
export const MwV156: React.FC=()=>{
  const f=useCurrentFrame(), t=f/FPS;
  return (<AbsoluteFill style={{background:"#000"}}>
    <Audio src={staticFile("mix.wav")}/>
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#14080c">{(c)=><S1 {...c}/>}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#10060a" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#14080c" trans="flash">{(c)=><S3 {...c}/>}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#08102a" trans="whip">{(c)=><S4 {...c}/>}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#08102a" trans="zoom">{(c)=><S5 {...c}/>}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#10060a" trans="flash">{(c)=><S6 {...c}/>}</Scene>
    <Grade t={t} shaft={false} tint="rgba(160,255,120,.06)"/>
    <Captions/>
  </AbsoluteFill>);
};
