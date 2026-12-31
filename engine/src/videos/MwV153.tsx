// MW #153 — Oil +6% Dec 31 2026 (Reuters 11:30 GMT Brent Mar $89.46 +6.10%, WTI $81.12 +6.23%);
// NYT: Trump seriously weighing major new strikes on Iran, no final decision; Araghchi "locked and
// loaded" (Reuters/CNN). Hormuz ~1/5 global oil+gas shipments. Tanker-mine claim omitted (unverified).
// 720x1280 30fps, 888f, 29.6s.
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



/* Hero: giant detailed oil barrel, ribs, gauge, rising price bars */
const Barrel: React.FC<{ t: number; p?: V3; s?: number; alarm?: boolean }> = ({ t, p=[0,0,-6.8], s=1, alarm }) => (
  <group position={p} scale={[s,s,s]}>
    <Box p={[0,0.3,0]} s={[11.5,0.6,3.8]} color="#140f08" line={2} />
    {[2.6,4.4,6.2].map((h,i)=>(
      <group key={i} position={[-4.6+i*1.55,0,-1.2]}>
        <Box p={[0,0.6+h/2,0]} s={[1.25,h,1.4]} color={["#8a6d1a","#c9a227","#2fd46a"][i]} line={2} />
        <Sign p={[0,1.05+h,0.75]} s={[1.7,0.62]} text={["+2%","+4%","+6%"][i]} bg="#101828" fg="#ffd36a" size={62} frame="#c9a227" />
      </group>
    ))}
    <group position={[1.4,0.6,0.4]} rotation={[0,Math.sin(t*0.7)*0.1,0]}>
      <Cyl p={[0,3.4,0]} rt={2.15} rb={2.15} h={6.8} color="#1d2a44" line={3} />
      {[0.7,2.2,3.7,5.2,6.55].map((y,i)=><Cyl key={i} p={[0,y,0]} rt={2.28} rb={2.28} h={0.34} color={i%2?"#c9a227":"#e9e4d8"} line={1} />)}
      <Cyl p={[0,6.95,0]} rt={1.55} rb={2.0} h={0.5} color="#14141f" line={2} />
      <Sign p={[0,4.45,2.22]} s={[3.4,1.25]} text="CRUDE OIL" bg="#0a1a14" fg="#ffd36a" size={72} frame="#c9a227" />
      <Sign p={[0,2.95,2.22]} s={[3.0,1.0]} text="BRENT $89.46" bg="#101828" fg="#f5f7fa" size={58} frame="#2fd46a" />
      <Ball p={[1.35,6.15,1.75]} r={0.52} color="#f5f7fa" ink={0.04} />
      <Box p={[1.35,6.3,2.28]} s={[0.09,0.62,0.06]} color="#e5233a" line={0} rot={[0,0,-0.7]} />
      {alarm ? <group position={[0,7.9,0]}>{[0,1,2].map(i=><Cyl key={i} p={[0,0,0]} rt={1.1+i*0.85+Math.sin(t*4-i)*0.12} rb={1.1+i*0.85+Math.sin(t*4-i)*0.12} h={0.1} color="#e5233a" line={0} />)}</group> : null}
    </group>
    {[-5.2,5.4].map((x,i)=>(<group key={i} position={[x,0.6,1.7]}>
      {[0,0.42,0.84].map((y,j)=><Cyl key={j} p={[0,0.25+y,0]} rt={0.68} rb={0.68} h={0.36} color="#c9a227" line={2} />)}
      <Sign p={[0,1.7,0.4]} s={[1.4,0.66]} text="$" bg="#241a03" fg="#ffd36a" size={78} frame="#c9a227" />
    </group>))}
  </group>
);
/* Hero: detailed tanker in a narrow strait, containers, bridge, wake */
const Tanker: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p=[0,0,-6.8], s=1 }) => (
  <group position={p} scale={[s,s,s]}>
    <Box p={[0,0.35,-0.6]} s={[12.5,0.7,5.2]} color="#0d3a52" line={2} />
    {[-5.6,-3.4,-1.2,1.0,3.2,5.4].map((x,i)=><Box key={'w'+i} p={[x+Math.sin(t*2.2+i)*0.18,0.78,1.35]} s={[1.5,0.14,0.3]} color="#8ae8ff" line={0} />)}
    <group position={[Math.sin(t*0.55)*0.35,1.55+Math.sin(t*1.6)*0.09,-0.5]} rotation={[0,-0.1,Math.sin(t*1.6)*0.012]}>
      <Box p={[0,0,0]} s={[9.6,1.7,2.5]} color="#7a1f1f" line={3} />
      <Box p={[5.15,-0.18,0]} s={[1.7,1.35,2.1]} color="#7a1f1f" line={3} rot={[0,0,-0.18]} />
      <Box p={[0,0.95,0]} s={[9.2,0.28,2.3]} color="#2a2f3a" line={2} />
      {[-3.9,-2.5,-1.1,0.3,1.7].map((x,i)=>(
        <group key={i}>
          <Cyl p={[x,1.75,0]} rt={0.58} rb={0.58} h={1.15} color={["#c9a227","#1d6a8a","#c9a227","#8a4a1d","#1d6a8a"][i]} line={2} />
          <Cyl p={[x,2.38,0]} rt={0.62} rb={0.62} h={0.16} color="#14141f" line={1} />
        </group>
      ))}
      <group position={[-4.35,1.1,0]}>
        <Box p={[0,1.15,0]} s={[1.5,2.3,2.0]} color="#e9e4d8" line={3} />
        {[0.55,1.25,1.95].map((y,i)=><Box key={i} p={[0.35,y,1.04]} s={[0.95,0.42,0.08]} color="#38b6d9" line={1} />)}
        <Cyl p={[-0.35,2.85,-0.4]} rt={0.34} rb={0.42} h={1.15} color="#14141f" line={2} />
        <Box p={[0.45,2.62,0.55]} s={[0.1,1.5,0.1]} color="#8a8f9a" line={1} />
        <Ball p={[0.45,3.45,0.55]} r={0.17} color="#e5233a" ink={0.02} />
      </group>
      <Sign p={[1.2,0.05,1.3]} s={[4.6,0.95]} text="HORMUZ" bg="#101828" fg="#8ae8ff" size={74} frame="#38b6d9" />
    </group>
    {[-6.4,6.4].map((x,i)=>(<group key={'c'+i} position={[x,0,-2.6]}>
      <Box p={[0,2.2,0]} s={[2.6,4.4,3.2]} color="#5a4632" line={3} />
      <Box p={[i?-0.7:0.7,4.9,0]} s={[1.8,1.4,2.6]} color="#6e563c" line={2} />
      <Box p={[0,1.0,1.66]} s={[2.0,0.28,0.1]} color="#c9a227" line={0} />
    </group>))}
  </group>
);
/* Hero: shield with locked-and-loaded board energy */
const Shield: React.FC<{ t: number; p?: V3; s?: number }> = ({ t, p=[0,0,-6.8], s=1 }) => (
  <group position={p} scale={[s,s,s]}>
    <Box p={[0,0.3,0]} s={[11.5,0.6,3.8]} color="#160a0a" line={2} />
    <group position={[0.6,4.9+Math.sin(t*1.8)*0.12,0]} rotation={[0,Math.sin(t*0.65)*0.09,0]}>
      <Box p={[0,0.9,0]} s={[5.6,4.6,0.75]} color="#7a1f1f" line={3} />
      <Box p={[0,-1.9,0]} s={[4.1,2.4,0.75]} color="#7a1f1f" line={3} rot={[0,0,0.0]} />
      <Box p={[0,0.55,0.48]} s={[4.7,4.9,0.22]} color="#a52a2a" line={2} />
      <Cyl p={[0,1.15,0.85]} rt={1.15} rb={1.15} h={0.35} color="#c9a227" line={3} rot={[Math.PI/2,0,0]} />
      <Sign p={[0,1.15,1.12]} s={[1.9,0.85]} text="IRAN" bg="#241a03" fg="#ffd36a" size={70} frame="#c9a227" />
      {[-1.8,1.8].map((x,i)=><Box key={i} p={[x,2.75,0.62]} s={[0.5,0.5,0.18]} color="#e9e4d8" line={1} />)}
      {[-1.8,1.8].map((x,i)=><Box key={'b'+i} p={[x,-1.35,0.62]} s={[0.5,0.5,0.18]} color="#e9e4d8" line={1} />)}
    </group>
    {[-4.9,5.6].map((x,i)=>(<group key={i} position={[x,0.6,1.2]}>
      <Cyl p={[0,1.5,0]} rt={0.62} rb={0.78} h={3.0} color="#1d2a44" line={2} />
      <Sign p={[0,3.45,0.55]} s={[1.65,0.72]} text={i?"WTI":"BRENT"} bg="#101828" fg="#ffd36a" size={56} frame="#c9a227" />
    </group>))}
  </group>
);
const K1: Key[] = [{t:0,pos:[0,4.6,16.6],look:[0,4.8,-6],fov:60},{t:8.9,pos:[-1.2,4.3,13.8],look:[0,4.8,-6],fov:57}];
const S1 = ({t}:Ctx)=>(<><Cam t={t} keys={K1} impacts={[[0.08,0.1],[2.26,0.09],[4.49,0.08],[6.87,0.08]]}/><Lights warm="#ffe9c4"/><Set t={t} wall="#1a1408"/>
  <Barrel t={t} p={[0.7,0,-6.6]}/><Bull p={[-4.4,0,-3.6]} t={t} pose="point" s={0.85}/><Glow p={[0,5,-6.8]} r={5} color="#c9a227" o={0.3}/>
  <Board p={[0,12.55,-10.2]} w={13.6} bg="#1a1408" frame="#c9a227" lines={[{t:"OIL +6% IN ONE DAY",s:118,c:"#ffd36a"},{t:"DEC 31 - 11:30 GMT",s:72,c:"#f5f7fa"}]}/></>);
const K2: Key[] = [{t:8.9,pos:[1.4,4.6,17.6],look:[0,4.8,-6],fov:60},{t:15.04,pos:[0,4.2,14.2],look:[0,4.8,-6],fov:56}];
const S2 = ({t}:Ctx)=>(<><Cam t={t} keys={K2} impacts={[[9.0,0.09],[10.6,0.1],[14.21,0.08]]}/><Lights warm="#ffe9c4"/><Set t={t} wall="#141c2e"/>
  <Barrel t={t} p={[0.5,0,-6.8]} alarm/><Bull p={[4.5,0,-3.8]} t={t} pose="shrug" s={0.82}/><Glow p={[0,5,-6.8]} r={5} color="#e5233a" o={0.22}/>
  <Board p={[0,12.55,-10.2]} w={13.6} bg="#141c2e" frame="#e5233a" lines={[{t:"TRUMP WEIGHING STRIKES",s:92,c:"#ff9a8a"},{t:"NO FINAL DECISION - NYT",s:68,c:"#f5f7fa"}]}/></>);
const K3: Key[] = [{t:15.04,pos:[-1.4,4.6,17.6],look:[0,4.8,-6],fov:60},{t:18.48,pos:[0.6,4.2,14.2],look:[0,4.8,-6],fov:56}];
const S3 = ({t}:Ctx)=>(<><Cam t={t} keys={K3} impacts={[[15.15,0.1],[17.3,0.09]]}/><Lights warm="#ffe9c4"/><Set t={t} wall="#2a0f14"/>
  <Shield t={t} p={[0.5,0,-6.8]}/><Bull p={[-4.5,0,-3.8]} t={t} pose="point" s={0.82}/><Glow p={[0,5,-6.8]} r={5} color="#e5233a" o={0.24}/>
  <Board p={[0,12.55,-10.2]} w={13.6} bg="#2a0f14" frame="#e5233a" lines={[{t:"\"LOCKED AND LOADED\"",s:104,c:"#ff9a8a"},{t:"IRAN FOREIGN MINISTER",s:70,c:"#f5f7fa"}]}/></>);
const K4: Key[] = [{t:18.48,pos:[1.2,4.6,17.4],look:[0,4.8,-6],fov:60},{t:24.86,pos:[0,4.2,14],look:[0,4.8,-6],fov:56}];
const S4 = ({t}:Ctx)=>(<><Cam t={t} keys={K4} impacts={[[18.6,0.09],[20.24,0.09],[23.83,0.08]]}/><Lights warm="#ffe9c4"/><Set t={t} wall="#0a2436"/>
  <Tanker t={t} p={[0.4,0.4,-6.8]}/><Bull p={[4.5,0,-3.8]} t={t} pose="point" s={0.82}/><Glow p={[0,5,-6.8]} r={5} color="#38b6d9" o={0.24}/>
  <Board p={[0,12.55,-10.2]} w={13.6} bg="#0a2436" frame="#38b6d9" lines={[{t:"HORMUZ = 1/5 OF SHIPMENTS",s:88,c:"#8ae8ff"},{t:"GLOBAL OIL + GAS",s:76,c:"#f5f7fa"}]}/></>);
const K5: Key[] = [{t:24.86,pos:[0,4.6,17.8],look:[0,4.8,-6],fov:60},{t:29.6,pos:[0,4.2,14.6],look:[0,4.8,-6],fov:56}];
const S5 = ({t}:Ctx)=>{
  const nK=seg(t,26.7,27.2,Easing.out(Easing.back(1.8)));
  return (<><Cam t={t} keys={K5} impacts={[[24.95,0.09],[26.8,0.1]]}/><Lights warm="#ffe9c4"/><Set t={t} wall="#0d1430"/>
    <Barrel t={t} p={[3.4,0,-7.6]} s={0.72}/>
    <Bull p={[-4.4,0,-3.6]} t={t} pose="shrug" s={0.72}/>
    <Board p={[0,12.55,-10.2]} w={13.6} bg="#0d1430" frame="#38b6d9" lines={[{t:"REAL RISK, OR FEAR?",s:110,c:"#8ae8ff"},{t:"BRENT $89.46 - DEC 31",s:72,c:"#f5f7fa"}]}/>
    {nK>0.02?<group position={[0.4,7.6,-6.0]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={10.6} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:116,c:"#ff9a8a"},{t:"ADVICE",s:116,c:"#ff9a8a"}]}/></group>:null}
  </>);
};
const CUTS=[0,8.9,15.04,18.48,24.86,29.6];
export const MwV153: React.FC=()=>{
  const f=useCurrentFrame(), t=f/FPS;
  return (<AbsoluteFill style={{background:"#000"}}>
    <Audio src={staticFile("mix.wav")}/>
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#140f04">{(c)=><S1 {...c}/>}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c1220" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#180a0e" trans="flash">{(c)=><S3 {...c}/>}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#061826" trans="whip">{(c)=><S4 {...c}/>}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#08102a" trans="zoom">{(c)=><S5 {...c}/>}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,211,106,.06)"/>
    <Captions/>
  </AbsoluteFill>);
};
