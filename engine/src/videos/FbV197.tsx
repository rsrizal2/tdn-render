// FB #197 - 2 Tankers Hit in Hormuz (30 Dec 2026 slot FB 22:00)
// Two tankers struck by unknown projectiles off Oman 28 Dec exiting Hormuz (UKMTO); attacker unnamed.
// CENTCOM sea-drone strike separate; JMIC severe, 16 struck in Dec as of 27 Dec advisory. Generic tanker, no logo.
// 720x1280 30fps, 869 frames, 28.97s.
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
const leader: Look = { skin: "#c98a5a", body: "#0e7a4a", outfit: "shirt", shirt: "#0e7a4a", hair: "short", hairColor: "#3a3a3a", shoe: "#14141c" };
const guard: Look = { skin: "#8a5a3a", body: "#24344d", outfit: "shirt", shirt: "#24344d", hair: "short", hairColor: "#14141c", shoe: "#14141c" };
const official: Look = { skin: "#8a5a3a", body: "#16264d", outfit: "shirt", shirt: "#16264d", hair: "short", hairColor: "#14141c", shoe: "#14141c" };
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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.18) contrast(1.07) brightness(1.02)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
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



/* Sea + strait cliffs backdrop fg/mg/bg, animated waves */
const Sea: React.FC<{ t: number }> = ({ t }) => (<>
  <Floor kind="tile" a="#0a2e4a" b="#082540" unit={2.0} w={60} d={52} />
  {[-9,-6,-3,0,3,6,9].map((x,i)=><Box key={i} p={[x+Math.sin(t*1.4+i)*0.5,0.12,-3.5-(i%3)*2.2]} s={[2.2,0.14,0.35]} color="#3ec6e0" line={0} />)}
  {[-11.5,11.5].map((x,i)=>(<group key={i}>
    <Box p={[x,4.2,-11]} s={[6,8.4,2.2]} color="#5a4632" line={2} />
    {[1.8,3.6,5.4,7.0].map((y,j)=><Box key={j} p={[x,y,-9.85]} s={[5.2,0.9,0.1]} color={["#6e563c","#4a3826","#7d6444","#5f4a33"][(j+i)%4]} line={0} />)}
    <Box p={[x,8.7,-11]} s={[6.6,0.6,2.6]} color="#c9a227" line={2} />
  </group>))}
  <Box p={[0,12.2,-15]} s={[38,4.6,0.4]} color="#071c30" line={0} />
  {[-8,8].map((x,i)=><group key={i}><SpotCone p={[x,13,-8]} h={11} r={4.2} color="#ffe9c4" o={0.1} /><Glow p={[x,12.9,-8]} r={1.5} color="#ffe9c4" o={0.42} /></group>)}
</>);
/* Hero: detailed oil tanker — hull, deck tanks, pipes, bridge tower, mast, markings */
const Tanker: React.FC<{ p: V3; s?: number; hull?: string; label: string; hit?: boolean; t: number }> = ({ p, s = 1, hull = "#8c2f1e", label, hit, t }) => (
  <group position={[p[0], p[1]+Math.sin(t*1.1)*0.08, p[2]]} scale={[s,s,s]}>
    <Box p={[0,1.15,0]} s={[11.6,2.3,3.0]} color={hull} line={2} />
    <Box p={[0,0.35,0]} s={[11.9,0.55,3.25]} color="#141c28" line={2} />
    <Box p={[5.9,1.35,0]} s={[1.1,1.9,2.5]} color={hull} line={2} />
    {[-4.2,-2.4,-0.6,1.2].map((x,i)=>(<group key={i}>
      <Cyl p={[x,2.85,0]} rt={0.78} h={1.1} color={["#c9d2e4","#e8b13a","#9fb4cc","#d8dee8"][i]} line={2} />
      <Box p={[x,3.45,0]} s={[1.7,0.16,1.7]} color="#5a6472" line={1} />
    </group>))}
    <Box p={[-1.5,3.15,1.05]} s={[7.6,0.28,0.28]} color="#e23b3b" line={1} />
    <Box p={[-1.5,2.72,1.55]} s={[7.6,0.2,0.12]} color="#ffd36a" line={0} />
    <group position={[3.9,0,0]}>
      <Box p={[0,3.9,0]} s={[2.5,3.4,2.7]} color="#e8eef8" line={2} />
      {[3.1,4.0,4.9].map((y,j)=><Box key={j} p={[0,y,1.4]} s={[2.1,0.55,0.1]} color="#123a5a" line={1} />)}
      <Box p={[0,5.85,0]} s={[2.8,0.4,3.0]} color="#24344d" line={2} />
      <Cyl p={[0,7.0,0]} rt={0.12} h={2.0} color="#c9d2e4" line={1} />
      <Ball p={[0,8.05,0]} r={0.24} color="#e23b3b" />
      {hit?<><Glow p={[1.05,4.9,1.6]} r={1.35} color="#ff7a2a" o={0.65} /><Ball p={[1.05,4.9,1.55]} r={0.42} color="#ffd36a" /></>:null}
    </group>
    <CanvasPlane p={[-1.4,1.3,1.56]} s={[6.8,1.05]} px={[1024,160]} draw={(c,W,H)=>{c.textAlign="center";c.textBaseline="middle";c.fillStyle="#f5f7fa";let fs=112;c.font=`900 ${fs}px Inter, Arial`;const tw=c.measureText(label).width;if(tw>W-24){fs=Math.floor(fs*(W-24)/tw);c.font=`900 ${fs}px Inter, Arial`;}c.fillText(label,W/2,H/2+3);}} />
    {[-4.6,-1.6,1.4,4.4].map((x,i)=><Ball key={i} p={[x,0.18,1.75]} r={0.3} color="#e8f6ff" />)}
  </group>
);
/* Hero: unmanned sea drone boat */
const DroneBoat: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1]+Math.sin(t*1.7)*0.1, p[2]]} scale={[s,s,s]}>
    <Box p={[0,0.8,0]} s={[6.4,1.5,2.2]} color="#2a3444" line={2} />
    <Box p={[3.4,0.95,0]} s={[1.0,1.2,1.8]} color="#2a3444" line={2} />
    <Box p={[-0.6,1.95,0]} s={[3.2,0.85,1.7]} color="#3d4c63" line={2} />
    {[-1.9,-0.6,0.7].map((x,i)=><Ball key={i} p={[x,1.7,1.0]} r={0.42} color="#141c28" />)}
    <Cyl p={[1.9,2.9,0]} rt={0.1} h={1.9} color="#c9d2e4" line={1} />
    <Ball p={[1.9,3.9,0]} r={0.22} color="#e23b3b" />
    <CanvasPlane p={[0,0.85,1.16]} s={[4.6,0.8]} px={[1024,180]} draw={(c,W,H)=>{c.textAlign="center";c.textBaseline="middle";c.fillStyle="#ffd36a";c.font=`900 104px Inter, Arial`;c.fillText("SEA DRONE",W/2,H/2);}} />
  </group>
);
/* Generic jet silhouette overhead */
const Jet: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s,s,s]}>
    <Box p={[0,0,0]} s={[5.6,0.7,1.1]} color="#8a97ad" line={2} />
    <Box p={[3.1,0.05,0]} s={[1.2,0.5,0.7]} color="#c9d2e4" line={1} />
    <Box p={[-0.4,-0.15,1.5]} s={[2.0,0.18,2.4]} color="#5a6472" line={1} />
    <Box p={[-0.4,-0.15,-1.5]} s={[2.0,0.18,2.4]} color="#5a6472" line={1} />
    <Box p={[-2.8,0.55,0]} s={[0.9,1.0,0.18]} color="#5a6472" line={1} />
    <Glow p={[-3.4,0,0]} r={0.85} color="#ff9a3a" o={0.6} />
  </group>
);
const sailor: Look = { skin: "#c98a5a", body: "#e86a17", outfit: "shirt", shirt: "#e86a17", hair: "short", hairColor: "#14141c", shoe: "#14141c" };
const officer: Look = { skin: "#8a5a3a", body: "#123a5a", outfit: "shirt", shirt: "#123a5a", hair: "short", hairColor: "#14141c", shoe: "#14141c" };
/* S1 0-3.57 HOOK 2 TANKERS HIT / HORMUZ */
const K1: Key[] = [{ t: 0, pos: [2.0,5.0,14.8], look: [0,5.2,-6], fov: 60 }, { t: 3.57, pos: [-1.2,4.7,12.8], look: [0,5.2,-6], fov: 57 }];
const S1 = ({ t, f }: Ctx) => {
  const px = -7 + seg(t, 0.7, 2.2, Easing.out(Easing.cubic)) * 11;
  return (<>
  <Cam t={t} keys={K1} impacts={[[0.08,0.07],[1.9,0.07],[3.0,0.06]]} /><Lights warm="#ffe9c4" /><Sea t={t} />
  <Tanker p={[0,0.2,-6.4]} s={0.98} label="TANKER" hit t={t} />
  <Ball p={[px,7.6-(px+7)*0.16,-4.6]} r={0.3} color="#ffd36a" />
  <Glow p={[px,7.6-(px+7)*0.16,-4.6]} r={0.9} color="#ff7a2a" o={0.55} />
  <Person p={[-3.5,0,-2.6]} h={4.9} look={sailor} f={f} pose={{ mood:"worry", arms:"point", armK:0.85, armR:[1,0.5], lookX:0.4, nerv:0.3 }} />
  <Person p={[3.5,0,-2.6]} h={4.9} look={officer} f={f} pose={{ mood:"worry", arms:"head", lookX:-0.4, nerv:0.35 }} />
  <Board p={[0,12.9,-10.6]} w={13.8} bg="#160b06" frame="#e23b3b" lines={[{t:"2 TANKERS HIT",s:118,c:"#f5f7fa"},{t:"HORMUZ · SHOOTER UNKNOWN",s:72,c:"#ffd36a"}]} />
</>);};
/* S2 3.57-9.43 first tanker, 9nm east of Kumzar */
const K2: Key[] = [{ t: 3.57, pos: [-2.2,5.2,14.8], look: [0,5.2,-6], fov: 60 }, { t: 9.43, pos: [0.6,4.8,12.6], look: [0,5.2,-6], fov: 57 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 7.6, 8.05, Easing.out(Easing.back(1.6)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[4.0,0.06],[6.2,0.07],[8.0,0.06]]} /><Lights warm="#ffe9c4" /><Sea t={t} />
    <Tanker p={[0,0.2,-6.6]} s={0.95} label="OUTBOUND" hit t={t} />
    <Person p={[-3.5,0,-2.6]} h={4.9} look={sailor} f={f} pose={{ mood:"worry", arms:"point", armK:0.85, armR:[1,0.45], lookX:0.4, nerv:0.3 }} />
    <Person p={[3.5,0,-2.6]} h={4.9} look={officer} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.7, armR:[-1,0.3], lookX:-0.4 }} />
    <Glow p={[3.9,5.1,-4.9]} r={2.2} color="#ff7a2a" o={0.3} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#081a2c" frame="#3ec6e0" lines={[{t:"9 NM EAST OF KUMZAR",s:88,c:"#f5f7fa"},{t:"UNKNOWN PROJECTILE · MONDAY",s:68,c:"#ffd36a"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.2,1.15]} text="BRIDGE HIT · OMAN COAST" bg="#081a2c" fg="#f5f7fa" size={124} frame="#3ec6e0" /></group>:null}
  </>);
};
/* S3 9.43-11.63 one injured, ship kept sailing */
const K3: Key[] = [{ t: 9.43, pos: [2.2,5.2,14.8], look: [0,5.0,-6], fov: 60 }, { t: 11.63, pos: [-0.8,4.8,12.4], look: [0,5.0,-6], fov: 56 }];
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K3} impacts={[[9.7,0.07],[10.8,0.06]]} /><Lights warm="#ffe9c4" /><Sea t={t} />
  <Tanker p={[-1.6+seg(t,9.43,11.63,Easing.out(Easing.cubic))*2.6,0.2,-6.6]} s={0.95} label="KEPT SAILING" t={t} />
  <Person p={[-3.5,0,-2.6]} h={4.9} look={sailor} f={f} pose={{ mood:"worry", arms:"head", lookX:0.4, nerv:0.3 }} />
  <Person p={[3.5,0,-2.6]} h={4.9} look={officer} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.85, armR:[-1,0.4], lookX:-0.4 }} />
  <Board p={[0,12.9,-10.6]} w={13.8} bg="#160b06" frame="#ffd36a" lines={[{t:"1 CREW INJURED",s:104,c:"#f5f7fa"},{t:"BUT THE SHIP KEPT SAILING",s:72,c:"#ffd36a"}]} />
</>);
/* S4 11.63-18.30 PAYOFF middle: second tanker 7nm north of Khasab, crew safe */
const K4: Key[] = [{ t: 11.63, pos: [-1.6,5.0,13.6], look: [0,5.2,-6], fov: 58 }, { t: 18.3, pos: [0.8,4.8,12.4], look: [0,5.2,-6], fov: 56 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 15.6, 16.05, Easing.out(Easing.back(1.6)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[11.9,0.07],[14.2,0.06],[16.0,0.07]]} /><Lights warm="#ffe9c4" /><Sea t={t} />
    <Tanker p={[0,0.2,-6.6]} s={0.95} hull="#123a5a" label="SECOND TANKER" hit t={t} />
    <Person p={[-3.5,0,-2.6]} h={4.9} look={officer} f={f} pose={{ mood:"worry", arms:"point", armK:0.85, armR:[1,0.45], lookX:0.4, nerv:0.3 }} />
    <Person p={[3.5,0,-2.6]} h={4.9} look={sailor} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.7, armR:[-1,0.3], lookX:-0.4 }} />
    <Glow p={[0,4.6,-5.6]} r={5.2} color="#3ec6e0" o={0.22} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#081a2c" frame="#3ec6e0" lines={[{t:"7 NM NORTH OF KHASAB",s:88,c:"#f5f7fa"},{t:"SECOND TANKER HIT",s:84,c:"#ffd36a"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.4,1.15]} text="CREW SAFE · NO SPILL REPORTED" bg="#081a2c" fg="#8ae8a8" size={116} frame="#8ae8a8" /></group>:null}
  </>);
};
/* S5 18.30-24.09 CENTCOM: US aircraft destroyed Iranian sea drone, suspected mine-laying */
const K5: Key[] = [{ t: 18.3, pos: [2.0,5.2,14.8], look: [0,5.4,-6], fov: 60 }, { t: 24.09, pos: [-0.8,4.8,12.4], look: [0,5.4,-6], fov: 56 }];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 21.8, 22.25, Easing.out(Easing.back(1.6)));
  const jx = -6 + seg(t, 18.6, 23.6, Easing.out(Easing.cubic)) * 10;
  return (<>
    <Cam t={t} keys={K5} impacts={[[18.7,0.06],[21.0,0.07],[22.6,0.06]]} /><Lights warm="#ffe9c4" /><Sea t={t} />
    <DroneBoat p={[0,0.3,-5.8]} s={1.05} t={t} />
    <Jet p={[jx,8.6,-7.6]} s={0.95} />
    <Glow p={[0,2.6,-5.2]} r={3.4} color="#ff7a2a" o={0.3} />
    <Person p={[-3.5,0,-2.6]} h={4.9} look={officer} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.85, armR:[1,0.55], lookX:0.4 }} />
    <Person p={[3.5,0,-2.6]} h={4.9} look={sailor} f={f} pose={{ mood:"worry", arms:"head", lookX:-0.4, nerv:0.3 }} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#160b06" frame="#e23b3b" lines={[{t:"US AIRCRAFT DESTROYED",s:88,c:"#f5f7fa"},{t:"IRANIAN SEA DRONE",s:92,c:"#ffd36a"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.2,1.15]} text="SUSPECTED OF LAYING MINES" bg="#160b06" fg="#ffd36a" size={124} frame="#ffd36a" /></group>:null}
  </>);
};
/* S6 24.09-28.97 sixteen struck in December, threat severe */
const K6: Key[] = [{ t: 24.09, pos: [0,5.2,14.8], look: [0,5.4,-6], fov: 60 }, { t: 28.97, pos: [0,4.8,12.4], look: [0,5.4,-6], fov: 56 }];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 26.4, 26.85, Easing.out(Easing.back(1.6)));
  const brandK = seg(t, 27.8, 28.2, Easing.out(Easing.back(1.6)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[24.5,0.06],[25.9,0.06],[27.6,0.06]]} /><Lights warm="#ffe9c4" /><Sea t={t} />
    <Tanker p={[0,0.2,-7.0]} s={0.9} label="HORMUZ" t={t} />
    <Person p={[-3.5,0,-2.6]} h={4.9} look={sailor} f={f} pose={{ mood:"worry", arms:"point", armK:0.85, armR:[1,0.4], lookX:0.4, nerv:0.3 }} />
    <Person p={[3.5,0,-2.6]} h={4.9} look={officer} f={f} pose={{ mood:"worry", arms:"head", lookX:-0.4, nerv:0.35 }} />
    <Glow p={[0,4.4,-6.2]} r={5.2} color="#e23b3b" o={0.22} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#160b06" frame="#e23b3b" lines={[{t:"16 VESSELS STRUCK",s:100,c:"#f5f7fa"},{t:"IN DECEMBER · THREAT SEVERE",s:68,c:"#ffd36a"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[11.6,1.15]} text="SHOOTER STILL UNKNOWN" bg="#160b06" fg="#f5f7fa" size={128} frame="#e23b3b" /></group>:null}
    {brandK>0.02?<group position={[0,8.15,-6.4]} scale={[brandK,brandK,1]}><Sign p={[0,0,0]} s={[8.6,0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={120} frame="#7a4a8c" /></group>:null}
  </>);
};
const CUTS = [0, 3.57, 9.43, 11.63, 18.3, 24.09, 28.97];
export const FbV197: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#071c30">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#081a2c" trans="ghost">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#160b06" trans="zoom">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#081a2c" trans="ghost">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#160b06" trans="zoom">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#071c30" trans="ghost">{(c) => <S6 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(80,180,220,.05)" />
    <Captions />
  </AbsoluteFill>);
};
