// FB #185 — 331-0: Trump, China and the AI Chip Wall (27 Dec 2026 slot FB 22:00)
// Trump said 24 Dec he WILL sign; signature not confirmed 27 Dec. Reuters 24-25 Dec, ABC/AP via reports.
// Generic toon figures, no likenesses/logos. 720x1280 30fps, 920 frames, 30.67s.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key, SpotCone, Globe } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const suit: Look = { skin: "#f2c894", body: "#1d2a4a", outfit: "shirt", shirt: "#1d2a4a", hair: "short", hairColor: "#d8b25a", shoe: "#14141c" };
const red: Look = { skin: "#f2c894", body: "#b3122e", outfit: "shirt", shirt: "#b3122e", hair: "short", hairColor: "#14141c", shoe: "#14141c" };
const tech: Look = { skin: "#8a5a3a", body: "#0e7a4a", outfit: "shirt", shirt: "#0e7a4a", hair: "short", hairColor: "#14141c", shoe: "#f5f7fa" };
const official: Look = { skin: "#c98a5a", body: "#24344d", outfit: "shirt", shirt: "#24344d", hair: "short", hairColor: "#3a2a1a", shoe: "#14141c" };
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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.32) contrast(1.07) brightness(1.04)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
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
/* Chip fab hall: circuit floor, server racks bg, columns, spot cones */
const Hall: React.FC<{ t: number; wall?: string }> = ({ t, wall = "#101c2e" }) => (<>
  <Floor kind="tile" a="#16233a" b="#101a2c" unit={2.0} w={60} d={52} />
  {[-9,-6,-3,0,3,6,9].map((x,i)=><Box key={i} p={[x,0.07,-5.5]} s={[0.22,0.1,13]} color={i%2?"#1e9e6a":"#c9a227"} line={0} />)}
  {[-11,-7.5,7.5,11].map((x,i)=>(
    <group key={i}>
      <Box p={[x,3.4,-10.5]} s={[2.6,6.8,1.2]} color="#1a2a44" line={2} />
      {[1.4,2.6,3.8,5.0,6.0].map((y,j)=><Box key={j} p={[x,y,-9.82]} s={[2.1,0.5,0.1]} color={["#35d36a","#8ae8ff","#ffd36a","#35d36a","#ff5a4a"][(j+i)%5]} line={0} />)}
    </group>))}
  <Box p={[0,11.5,-14.2]} s={[34,4.5,0.4]} color={wall} line={0} />
  {[-8,8].map((x,i)=><group key={i}><SpotCone p={[x,12.5,-8]} h={11} r={4.2} color="#fff2c0" o={0.12} /><Glow p={[x,12.4,-8]} r={1.6} color="#ffe9c4" o={0.5} /></group>)}
</>);
/* AI chip hero: substrate, gold pins, die, traces, label */
const ChipHero: React.FC<{ p: V3; s?: number; label: string; die?: string; rotY?: number }> = ({ p, s = 1, label, die = "#35d36a", rotY = 0 }) => (
  <group position={p} scale={[s,s,s]} rotation={[0, rotY, 0]}>
    <Box p={[0,0,0]} s={[4.6,4.6,0.55]} color="#0e3a2a" line={2} />
    <Box p={[0,0,0.34]} s={[2.5,2.5,0.22]} color={die} line={2} />
    <Box p={[0,0,0.48]} s={[1.7,1.7,0.1]} color="#0b0d1a" line={1} />
    {[-1.8,-1.2,-0.6,0,0.6,1.2,1.8].map((v,i)=>(<group key={i}>
      <Box p={[v,2.62,0]} s={[0.34,0.7,0.3]} color="#ffd36a" line={1} />
      <Box p={[v,-2.62,0]} s={[0.34,0.7,0.3]} color="#ffd36a" line={1} />
      <Box p={[-2.62,v,0]} s={[0.7,0.34,0.3]} color="#ffd36a" line={1} />
      <Box p={[2.62,v,0]} s={[0.7,0.34,0.3]} color="#ffd36a" line={1} />
    </group>))}
    {[-1.9,-1.45,1.45,1.9].map((v,i)=>(<group key={i}>
      <Box p={[v,0,0.32]} s={[0.14,3.9,0.06]} color="#8ae8ff" line={0} />
      <Box p={[0,v,0.32]} s={[3.9,0.14,0.06]} color="#8ae8ff" line={0} />
    </group>))}
    <CanvasPlane p={[0,0,0.56]} s={[1.95,0.85]} px={[512,224]} draw={(c,W,H)=>{c.textAlign="center";c.textBaseline="middle";c.fillStyle="#f5f7fa";let fs=190;c.font=`900 ${fs}px Inter, Arial`;const tw=c.measureText(label).width;if(tw>W-24){fs=Math.floor(fs*(W-24)/tw);c.font=`900 ${fs}px Inter, Arial`;}c.fillText(label,W/2,H/2+4);}} />
  </group>
);
/* Rare-earth crystal cluster */
const Crystals: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s,s,s]}>
    <Box p={[0,-0.5,0]} s={[4.4,1.0,2.6]} color="#3a2a1a" line={2} />
    {[[-1.5,1.6,0,0.75,"#ff5a4a"],[-0.5,2.4,0.3,0.95,"#ffd36a"],[0.6,1.9,-0.2,0.85,"#ff8a3a"],[1.5,1.3,0.2,0.65,"#c95a2a"],[0.1,1.1,0.7,0.55,"#ffe9a8"]].map((c,i)=>(
      <Cyl key={i} p={[c[0] as number,c[1] as number,c[2] as number]} rt={0.06} rb={c[3] as number} h={(c[1] as number)*2} color={c[4] as string} line={2} rot={[0,0,(i-2)*0.14]} />
    ))}
  </group>
);
/* S1 0-8.78 HOOK 331-0 TRUMP CHINA AI CHIPS, chip hero, countermeasures sign */
const K1: Key[] = [{ t: 0, pos: [0,4.8,16.6], look: [0,5.0,-6], fov: 60 }, { t: 8.78, pos: [-1.4,4.4,13.8], look: [0,5.0,-6], fov: 57 }];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 6.1, 6.6, Easing.out(Easing.back(1.8)));
  const bob = Math.sin(t * 2.2) * 0.22;
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.08,0.1],[5.5,0.1],[7.3,0.09]]} /><Lights warm="#ffe9c4" /><Hall t={t} />
    <ChipHero p={[0,4.6+bob,-6.2]} s={1.18} label="AI" rotY={Math.sin(t*0.9)*0.16} />
    <Person p={[-4.7,0,-4.2]} h={5.0} look={suit} f={f} pose={{ mood:"joy", arms:"point", armK:0.9, armR:[1,0.4], lookX:0.5 }} />
    <Person p={[4.7,0,-4.2]} h={5.0} look={red} f={f} pose={{ mood:"shock", arms:"head", lookX:-0.5, nerv:0.5 }} />
    <Glow p={[0,5.0,-6.4]} r={5.4} color="#35d36a" o={0.3} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#140f08" frame="#ffd36a" lines={[{t:"331-0",s:158,c:"#ffd36a"},{t:"TRUMP - CHINA - AI CHIPS",s:72,c:"#f5f7fa"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.6,1.15]} text="BEIJING: RESOLUTE COUNTERMEASURES" bg="#2a0e14" fg="#ffd36a" size={128} frame="#ff5a4a" /></group>:null}
  </>);
};
/* S2 8.78-12.97 House 331-0, Senate unanimous: columns + vote balls */
const K2: Key[] = [{ t: 8.78, pos: [1.4,4.8,17.6], look: [0,5.0,-6], fov: 60 }, { t: 12.97, pos: [0,4.4,14.6], look: [0,5.0,-6], fov: 57 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 11.9, 12.35, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[9.0,0.08],[10.6,0.11],[12.2,0.09]]} /><Lights warm="#cfe8ff" /><Hall t={t} wall="#0c1622" />
    {[-6,-3,0,3,6].map((x,i)=>(<group key={i}><Cyl p={[x,3.4,-8.6]} rt={0.55} rb={0.65} h={6.8} color="#e8eef8" line={2} /><Box p={[x,7.05,-8.6]} s={[1.5,0.5,1.5]} color="#c9a227" line={1} /></group>))}
    <Box p={[0,7.75,-8.6]} s={[15.5,0.9,1.8]} color="#1d2a4a" line={2} />
    <ChipHero p={[0,3.9+Math.sin(t*2.4)*0.18,-5.4]} s={0.82} label="331" rotY={Math.sin(t)*0.2} />
    <Person p={[-4.7,0,-4.0]} h={4.8} look={official} f={f} pose={{ mood:"joy", arms:"up", lookX:0.4 }} />
    <Person p={[4.7,0,-4.0]} h={4.8} look={tech} f={f} pose={{ mood:"joy", arms:"up", lookX:-0.4 }} />
    {[-4.4,-2.2,2.2,4.4].map((x,i)=><Ball key={i} p={[x,1.0+Math.abs(Math.sin(t*4+i*1.3))*0.9,-3.7]} r={0.62} color="#35d36a" />)}
    <Glow p={[0,5.0,-6.4]} r={5} color="#8ae8ff" o={0.28} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#0c1622" frame="#8ae8ff" lines={[{t:"HOUSE 331 - 0",s:118,c:"#f5f7fa"},{t:"SENATE: UNANIMOUS",s:84,c:"#8ae8ff"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[11.8,1.1]} text="NO DISSENTING VOTE" bg="#140f08" fg="#ffd36a" size={135} frame="#ffd36a" /></group>:null}
  </>);
};
/* S3 12.97-20.21 PAYOFF middle: Blackwell restricted vs H200 licensable */
const K3: Key[] = [{ t: 12.97, pos: [-1.6,4.8,17.8], look: [0,5.0,-6], fov: 60 }, { t: 20.21, pos: [0.6,4.3,14.4], look: [0,5.0,-6], fov: 56 }];
const S3 = ({ t, f }: Ctx) => {
  const gateK = seg(t, 14.9, 15.6);
  const bK = seg(t, 18.2, 18.7, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[13.9,0.1],[15.3,0.12],[18.5,0.09]]} /><Lights warm="#ffe9c4" /><Hall t={t} />
    <ChipHero p={[-3.5,4.7+Math.sin(t*2.1)*0.2,-6.0]} s={1.02} label="B200" die="#ff5a4a" rotY={0.14} />
    <ChipHero p={[3.6,4.2+Math.sin(t*2.1+1.4)*0.2,-6.0]} s={0.8} label="H200" die="#35d36a" rotY={-0.14} />
    <group position={[-3.5, 4.7, -4.9]} rotation={[0,0,lerp(-0.7,0.7,gateK)]}>
      <Box p={[-1.1,0,0]} s={[0.42,6.4,0.3]} color="#ff5a4a" line={2} />
    </group>
    <Box p={[3.6,1.15,-4.9]} s={[4.6,0.5,0.35]} color="#35d36a" line={1} />
    <Person p={[0,0,-3.9]} h={4.8} look={tech} f={f} pose={{ mood:"shock", arms:"up", lookX:0 }} />
    <Glow p={[0,5.2,-6.4]} r={5.4} color="#ffd36a" o={0.3} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#140f08" frame="#ff5a4a" lines={[{t:"BLACKWELL: RESTRICTED",s:92,c:"#ffd36a"},{t:"H200: LICENSABLE",s:88,c:"#f5f7fa"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.4,1.15]} text="WITH NOTICE TO CONGRESS" bg="#0c1c16" fg="#8ae8ff" size={135} frame="#35d36a" /></group>:null}
  </>);
};
/* S4 20.21-25.48 Reuters: rare earth restrictions, possible outright ban */
const K4: Key[] = [{ t: 20.21, pos: [1.6,4.8,17.6], look: [0,5.0,-6], fov: 60 }, { t: 25.48, pos: [0,4.4,14.6], look: [0,5.0,-6], fov: 57 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 24.7, 25.15, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[20.5,0.09],[22.9,0.11],[25.1,0.1]]} /><Lights warm="#ffe9c4" /><Hall t={t} wall="#1c1208" />
    <Crystals p={[0,1.7,-6.2]} s={1.35} />
    <ChipHero p={[-5.9,5.6+Math.sin(t*2.3)*0.2,-6.4]} s={0.58} label="AI" />
    <Person p={[4.8,0,-4.1]} h={5.0} look={red} f={f} pose={{ mood:"joy", arms:"point", armK:0.9, armR:[-1,0.4], lookX:-0.5 }} />
    <Person p={[-4.8,0,-4.1]} h={4.8} look={suit} f={f} pose={{ mood:"worry", arms:"head", lookX:0.5, nerv:0.5 }} />
    <Glow p={[0,4.6,-6.4]} r={5.4} color="#ff8a3a" o={0.34} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#1c0f06" frame="#ff8a3a" lines={[{t:"RARE EARTHS",s:126,c:"#ffd36a"},{t:"REUTERS: CHINA CONSIDERING CURBS",s:62,c:"#f5f7fa"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.2,1.15]} text="POSSIBLY AN OUTRIGHT BAN" bg="#2a0e14" fg="#ffd36a" size={135} frame="#ff5a4a" /></group>:null}
  </>);
};
/* S5 25.48-30.67 six-month truce extension + TDN */
const K5: Key[] = [{ t: 25.48, pos: [0,4.8,18], look: [0,5.0,-6], fov: 60 }, { t: 30.67, pos: [0,4.3,14.4], look: [0,5.0,-6], fov: 56 }];
const S5 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 29.6, 30.0, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[25.8,0.09],[28.9,0.1],[29.8,0.08]]} /><Lights warm="#ffe9c4" /><Hall t={t} />
    <Globe p={[0,5.0,-7.0]} r={2.9} rotY={t*0.35} />
    <ChipHero p={[-5.6,5.4+Math.sin(t*2.2)*0.2,-6.2]} s={0.62} label="AI" />
    <Crystals p={[5.6,1.2,-6.2]} s={0.8} />
    <Person p={[-4.6,0,-4.2]} h={4.3} look={suit} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.85, armR:[1,0.3], lookX:0.5 }} />
    <Person p={[4.6,0,-4.2]} h={4.3} look={red} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.85, armR:[-1,0.3], lookX:-0.5 }} />
    <Glow p={[0,5.2,-6.4]} r={5.2} color="#8ae8ff" o={0.3} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#0c1622" frame="#8ae8ff" lines={[{t:"TRUCE EXTENDED",s:112,c:"#f5f7fa"},{t:"SIX MORE MONTHS",s:92,c:"#ffd36a"}]} />
    {brandK>0.02?<group position={[0,9.55,-7.2]} scale={[brandK,brandK,1]}><Sign p={[0,0,0]} s={[8.6,0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={120} frame="#7a4a8c" /></group>:null}
  </>);
};
const CUTS = [0, 8.78, 12.97, 20.21, 25.48, 30.67];
export const FbV185: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0c1a14">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c1622" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#140f08" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#1c0f06" trans="whip">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#0c1622" trans="zoom">{(c) => <S5 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(120,220,170,.05)" />
    <Captions />
  </AbsoluteFill>);
};
