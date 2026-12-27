// FB #187 — 4 League Errors: Donnarumma Throws It Straight to Murphy (28 Dec 2026 slot FB 12:00)
// Reuters + TSN/AP 26 Dec 2026. 4 errors = Premier League only (Opta). Rest = Maresca words, not a decision.
// Generic toon figures, no likenesses/logos. 720x1280 30fps, 855 frames, 28.5s.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key, SpotCone } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const keeper: Look = { skin: "#f2c894", body: "#ffd36a", outfit: "shirt", shirt: "#ffd36a", hair: "short", hairColor: "#2a1a0e", shoe: "#14141c" };
const sky: Look = { skin: "#f2c894", body: "#6ab8e8", outfit: "shirt", shirt: "#6ab8e8", hair: "short", hairColor: "#d8b25a", shoe: "#f5f7fa" };
const stripes: Look = { skin: "#c98a5a", body: "#f5f7fa", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#14141c", shoe: "#14141c" };
const manager: Look = { skin: "#f2c894", body: "#1d2a4a", outfit: "shirt", shirt: "#1d2a4a", hair: "short", hairColor: "#3a2a1a", shoe: "#14141c" };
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
/* Stadium: striped pitch, stands with crowd dots, floodlights */
const Stadium: React.FC<{ t: number }> = ({ t }) => (<>
  <Floor kind="tile" a="#1e7a3a" b="#176331" unit={2.4} w={60} d={52} />
  {[-7.5,-2.5,2.5,7.5].map((x,i)=><Box key={i} p={[x,0.05,-4]} s={[0.28,0.06,15]} color="#f5f7fa" line={0} />)}
  <Box p={[0,0.05,-4]} s={[16,0.06,0.28]} color="#f5f7fa" line={0} />
  {[7.6,9.2,10.8].map((y,r)=>(
    <group key={r}>
      <Box p={[0,y,-13.5-r*0.7]} s={[34,1.5,0.5]} color={["#16233a","#1d2a4a","#141c30"][r]} line={0} />
      {[-14,-11,-8,-5,-2,1,4,7,10,13].map((x,i)=><Ball key={i} p={[x+(r%2)*1.2,y+0.15+Math.sin(t*5+i+r)*0.09,-13.1-r*0.7]} r={0.34} color={["#ffd36a","#8ae8ff","#f5f7fa","#ff8a3a","#6ab8e8"][(i+r)%5]} />)}
    </group>))}
  {[-10.5,10.5].map((x,i)=>(<group key={i}>
    <Cyl p={[x,6,-11]} rt={0.16} rb={0.22} h={12} color="#8a94a8" line={1} />
    <Box p={[x,12.4,-11]} s={[2.4,1.1,0.4]} color="#f5f7fa" line={1} />
    <SpotCone p={[x,11.8,-9]} h={11} r={4.6} color="#fff2c0" o={0.12} />
    <Glow p={[x,12.4,-10.6]} r={1.9} color="#ffe9c4" o={0.55} />
  </group>))}
</>);
/* Detailed football hero: white sphere, black patches, seam rings */
const BallHero: React.FC<{ p: V3; r?: number; spin?: number; tint?: string }> = ({ p, r = 1.5, spin = 0, tint = "#f5f7fa" }) => (
  <group position={p} rotation={[spin * 0.6, spin, spin * 0.3]}>
    <Ball p={[0,0,0]} r={r} color={tint} />
    {[[0,0,r*0.92],[r*0.8,r*0.45,r*0.4],[-r*0.8,r*0.45,r*0.4],[r*0.55,-r*0.7,r*0.45],[-r*0.55,-r*0.7,r*0.45],[0,r*0.92,r*0.35]].map((q,i)=>(
      <Box key={i} p={q as V3} s={[r*0.52,r*0.52,r*0.18]} color="#14141c" line={1} rot={[0,0,i*0.6]} />
    ))}
  </group>
);
/* Goal frame + net */
const Goal: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s,s,s]}>
    <Cyl p={[-3.4,2.2,0]} rt={0.14} rb={0.14} h={4.4} color="#f5f7fa" line={1} />
    <Cyl p={[3.4,2.2,0]} rt={0.14} rb={0.14} h={4.4} color="#f5f7fa" line={1} />
    <Cyl p={[0,4.4,0]} rt={0.14} rb={0.14} h={7.1} color="#f5f7fa" line={1} rot={[0,0,Math.PI/2]} />
    {[-2.7,-1.8,-0.9,0,0.9,1.8,2.7].map((x,i)=><Box key={i} p={[x,2.2,-0.9]} s={[0.05,4.3,0.05]} color="#cfe8ff" line={0} />)}
    {[0.8,1.7,2.6,3.5].map((y,i)=><Box key={i} p={[0,y,-0.9]} s={[6.7,0.05,0.05]} color="#cfe8ff" line={0} />)}
  </group>
);
/* S1 0-6.31 HOOK: throw straight to Murphy, lob 1-1 */
const K1: Key[] = [{ t: 0, pos: [0,4.8,16.6], look: [0,5.0,-6], fov: 60 }, { t: 6.31, pos: [-1.4,4.4,13.8], look: [0,5.0,-6], fov: 57 }];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 4.9, 5.4, Easing.out(Easing.back(1.8)));
  const throwK = clamp((t - 1.7) / 1.7), lobK = clamp((t - 3.6) / 1.6);
  const bx = lobK > 0 ? lerp(3.2, -1.6, lobK) : lerp(-3.6, 3.2, throwK);
  const by = lobK > 0 ? lerp(2.2, 3.6, lobK) + Math.sin(lobK * Math.PI) * 2.6 : lerp(3.4, 2.2, throwK) + Math.sin(throwK * Math.PI) * 0.9;
  const bz = lobK > 0 ? lerp(-4.0, -7.6, lobK) : -4.0;
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.08,0.1],[3.5,0.09],[5.2,0.12]]} /><Lights warm="#ffe9c4" /><Stadium t={t} />
    <Goal p={[0,0,-8.2]} s={1.15} />
    <Person p={[-3.9,0,-4.2]} h={5.0} look={keeper} f={f} pose={{ mood: t<3.6?"deadpan":"shock", arms: t<3.6?"point":"head", armK:0.9, armR:[1,0.5], lookX:0.5, nerv: t>3.6?0.55:0 }} />
    <Person p={[3.9,0,-4.2]} h={5.0} look={stripes} f={f} pose={{ mood:"joy", arms:"up", lookX:-0.5 }} />
    <BallHero p={[bx,by,bz]} r={0.85} spin={t*2.4} />
    <Glow p={[0,5.0,-6.4]} r={5.4} color="#ffd36a" o={0.3} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#140f08" frame="#ffd36a" lines={[{t:"4 LEAGUE ERRORS",s:140,c:"#ffd36a"},{t:"DONNARUMMA",s:104,c:"#f5f7fa"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.6,1.15]} text="THREW IT STRAIGHT TO MURPHY: 1-1" bg="#2a0e14" fg="#ffd36a" size={128} frame="#ff5a4a" /></group>:null}
  </>);
};
/* S2 6.31-11.83 Haaland 17', Doku restores lead */
const K2: Key[] = [{ t: 6.31, pos: [1.4,4.8,17.6], look: [0,5.0,-6], fov: 60 }, { t: 11.83, pos: [0,4.4,14.6], look: [0,5.0,-6], fov: 57 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 9.7, 10.15, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[6.6,0.09],[9.8,0.11]]} /><Lights warm="#cfe8ff" /><Stadium t={t} />
    <Goal p={[0,0,-8.2]} s={1.15} />
    <BallHero p={[0,4.4+Math.sin(t*2.2)*0.25,-6.2]} r={1.55} spin={t*0.9} />
    <Person p={[-3.9,0,-4.0]} h={4.9} look={sky} f={f} pose={{ mood:"joy", arms:"up", lookX:0.4 }} />
    <Person p={[3.9,0,-4.0]} h={4.9} look={sky} f={f} pose={{ mood:"joy", arms:"point", armK:0.9, armR:[-1,0.4], lookX:-0.4 }} />
    <Glow p={[0,5.0,-6.4]} r={5} color="#6ab8e8" o={0.3} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#0c1622" frame="#6ab8e8" lines={[{t:"HAALAND 17' : 1-0",s:112,c:"#f5f7fa"},{t:"CITY AT NEWCASTLE",s:80,c:"#8ae8ff"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.4,1.15]} text="DOKU RESTORES THE LEAD: 2-1" bg="#0c1c16" fg="#ffd36a" size={128} frame="#35d36a" /></group>:null}
  </>);
};
/* S3 11.83-17.74 PAYOFF middle: Opta 4th league error, most of any player */
const K3: Key[] = [{ t: 11.83, pos: [-1.6,4.8,17.8], look: [0,5.0,-6], fov: 60 }, { t: 17.74, pos: [0.6,4.3,14.4], look: [0,5.0,-6], fov: 56 }];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 16.4, 16.85, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[12.9,0.1],[13.6,0.12],[16.6,0.09]]} /><Lights warm="#ffe9c4" /><Stadium t={t} />
    {[-4.3,-1.45,1.45,4.3].map((x,i)=>{
      const pop = seg(t, 12.6+i*0.45, 13.1+i*0.45, Easing.out(Easing.back(1.7)));
      return <group key={i} position={[x,3.6+Math.abs(Math.sin(t*2.6+i))*0.35,-6.0]} scale={[Math.max(pop,0.001),Math.max(pop,0.001),1]}>
        <BallHero p={[0,0,0]} r={1.3} spin={t*0.7+i} tint={i===3?"#ffd36a":"#f5f7fa"} />
      </group>;
    })}
    <Person p={[0,0,-3.9]} h={4.8} look={keeper} f={f} pose={{ mood:"shock", arms:"head", nerv:0.55 }} />
    <Glow p={[0,5.2,-6.4]} r={5.4} color="#ff5a4a" o={0.3} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#140f08" frame="#ff5a4a" lines={[{t:"4TH LEAGUE ERROR",s:118,c:"#ffd36a"},{t:"MOST OF ANY PLAYER",s:88,c:"#f5f7fa"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.4,1.15]} text="OPTA: PREMIER LEAGUE ONLY" bg="#2a0e14" fg="#8ae8ff" size={135} frame="#ff5a4a" /></group>:null}
  </>);
};
/* S4 17.74-24.15 Maresca barely celebrated, silly goals, may rest him */
const K4: Key[] = [{ t: 17.74, pos: [1.6,4.8,17.6], look: [0,5.0,-6], fov: 60 }, { t: 24.15, pos: [0,4.4,14.6], look: [0,5.0,-6], fov: 57 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 22.6, 23.05, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[18.9,0.08],[22.8,0.1]]} /><Lights warm="#ffe9c4" /><Stadium t={t} />
    <Box p={[0,0.9,-6.6]} s={[9.5,0.5,1.6]} color="#1d2a4a" line={2} />
    <Box p={[0,2.1,-7.3]} s={[9.5,2.0,0.4]} color="#16233a" line={1} />
    {[-3.6,-1.2,1.2,3.6].map((x,i)=><Box key={i} p={[x,1.35,-6.5]} s={[1.7,0.45,1.3]} color="#6ab8e8" line={1} />)}
    <BallHero p={[0,5.6+Math.sin(t*2.0)*0.2,-6.8]} r={1.35} spin={t*0.8} tint="#ffd36a" />
    <Person p={[-3.9,0,-4.1]} h={5.0} look={manager} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.85, armR:[1,0.2], lookX:0.5 }} />
    <Person p={[3.9,0,-4.1]} h={4.9} look={keeper} f={f} pose={{ mood:"worry", arms:"head", lookX:-0.5, nerv:0.5 }} />
    <Glow p={[0,5.2,-6.4]} r={5.2} color="#ffd36a" o={0.28} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#140f08" frame="#ffd36a" lines={[{t:"MARESCA BARELY",s:112,c:"#f5f7fa"},{t:"CELEBRATED",s:104,c:"#ffd36a"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[13.0,1.15]} text="&quot;WE CANNOT KEEP CONCEDING SILLY GOALS&quot;" bg="#2a0e14" fg="#ffd36a" size={112} frame="#ff5a4a" /></group>:null}
  </>);
};
/* S5 24.15-28.5 City won 2-1, second, 34 points + TDN */
const K5: Key[] = [{ t: 24.15, pos: [0,4.8,18], look: [0,5.0,-6], fov: 60 }, { t: 28.5, pos: [0,4.3,14.4], look: [0,5.0,-6], fov: 56 }];
const S5 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 27.4, 27.85, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[24.5,0.09],[25.3,0.1],[27.6,0.08]]} /><Lights warm="#ffe9c4" /><Stadium t={t} />
    <Goal p={[0,0,-8.2]} s={1.15} />
    <BallHero p={[0,4.6+Math.sin(t*2.2)*0.25,-6.2]} r={1.7} spin={t*0.9} />
    <Person p={[-3.9,0,-4.2]} h={4.9} look={sky} f={f} pose={{ mood:"joy", arms:"up", lookX:0.4 }} />
    <Person p={[3.9,0,-4.2]} h={4.9} look={keeper} f={f} pose={{ mood:"worry", arms:"head", lookX:-0.4, nerv:0.4 }} />
    <Glow p={[0,5.2,-6.4]} r={5.2} color="#6ab8e8" o={0.3} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#0c1622" frame="#6ab8e8" lines={[{t:"CITY WIN 2-1",s:132,c:"#f5f7fa"},{t:"SECOND - 34 POINTS",s:88,c:"#ffd36a"}]} />
    {brandK>0.02?<group position={[0,9.55,-7.2]} scale={[brandK,brandK,1]}><Sign p={[0,0,0]} s={[8.6,0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={120} frame="#7a4a8c" /></group>:null}
  </>);
};
const CUTS = [0, 6.31, 11.83, 17.74, 24.15, 28.5];
export const FbV187: React.FC = () => {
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
