// FB #195 - 79, Death Sentence, Locked Gate: Hasina Vows Return (30 Dec 2026 slot FB 12:00)
// Sober: ousted PM Sheikh Hasina, 79, first public appearance ~2.5y at Petrapole-Benapole 28 Dec,
// gate locked w/ trucks+containers (her account), escorted back to India, death sentence in absentia
// Nov 2025, Bangladesh condemned + demanded extradition, son says repeat unlikely until govt changes.
// Casualty counts conflict across reports - omitted. Generic gate/truck/container, no likeness/logo.
// 720x1280 30fps, 784 frames, 26.13s.
// 720x1280 30fps, 955 frames, 31.83s.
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


/* Border crossing backdrop: road, checkpoint buildings, fence, floodlights (fg/mg/bg) */
const Border: React.FC<{ t: number; wall?: string }> = ({ t, wall = "#0d2418" }) => (<>
  <Floor kind="tile" a="#1c2420" b="#151d18" unit={2.0} w={60} d={52} />
  <Box p={[0,0.05,-4.5]} s={[9,0.08,16]} color="#2a2f36" line={0} />
  {[-2.2,0,2.2].map((x,i)=><Box key={i} p={[x,0.1,-4.5]} s={[0.28,0.04,15]} color="#ffd36a" line={0} />)}
  {[-11,11].map((x,i)=>(<group key={i}>
    <Box p={[x,3.6,-11]} s={[6,7.2,1.4]} color="#1c3a2a" line={2} />
    {[1.6,3.2,4.8,6.2].map((y,j)=><Box key={j} p={[x,y,-10.25]} s={[5.2,0.8,0.1]} color={["#2a5a40","#234c36","#33704e","#1e4230"][(j+i)%4]} line={0} />)}
    <Box p={[x,7.5,-11]} s={[6.6,0.6,1.8]} color="#c9a227" line={2} />
  </group>))}
  <Box p={[0,11.8,-14.5]} s={[36,4.4,0.4]} color={wall} line={0} />
  {[-8,8].map((x,i)=><group key={i}><SpotCone p={[x,12.8,-8]} h={11} r={4.2} color="#fff2d0" o={0.1} /><Glow p={[x,12.7,-8]} r={1.5} color="#fff2d0" o={0.42} /></group>)}
</>);
/* Hero: locked border gate — pillars, arch sign, bars, chain + giant padlock */
const Gate: React.FC<{ p: V3; s?: number; label?: string }> = ({ p, s = 1, label }) => (
  <group position={p} scale={[s,s,s]}>
    {[-4.4,4.4].map((x,i)=>(<group key={i}>
      <Box p={[x,3.4,0]} s={[1.5,6.8,1.6]} color="#2a5a40" line={2} />
      <Box p={[x,7.1,0]} s={[1.9,0.7,2.0]} color="#c9a227" line={2} />
      <Box p={[x,0.35,0]} s={[2.0,0.7,2.1]} color="#1e4230" line={2} />
      {[1.6,3.2,4.8].map((y,j)=><Box key={j} p={[x,y,0.86]} s={[1.1,0.55,0.1]} color="#8ae8a8" line={1} />)}
    </group>))}
    <Box p={[0,7.35,0]} s={[10.6,1.15,1.7]} color="#123524" line={2} />
    <Box p={[0,6.62,0.2]} s={[10.6,0.32,1.2]} color="#c9a227" line={1} />
    {[-3.3,-2.2,-1.1,0,1.1,2.2,3.3].map((x,i)=><Cyl key={i} p={[x,3.15,0.55]} rt={0.09} h={6.3} color="#c9d2e4" line={1} />)}
    <Box p={[0,5.9,0.55]} s={[7.6,0.22,0.22]} color="#8a97ad" line={1} />
    <Box p={[0,0.55,0.55]} s={[7.6,0.22,0.22]} color="#8a97ad" line={1} />
    <Box p={[0,3.3,0.95]} s={[3.4,0.28,0.18]} color="#5a6472" line={1} />
    <group position={[0,2.35,1.15]}>
      <Box p={[0,0,0]} s={[1.5,1.7,0.55]} color="#c9a227" line={2} />
      <Cyl p={[0,1.15,0]} rt={0.55} h={0.3} color="#8a97ad" line={1} />
      <Ball p={[0,0.15,0.32]} r={0.24} color="#14141c" />
      <Box p={[0,-0.35,0.32]} s={[0.24,0.6,0.08]} color="#14141c" line={0} />
    </group>
    {label?<CanvasPlane p={[0,7.35,0.92]} s={[8.6,0.95]} px={[1024,114]} draw={(c,W,H)=>{c.textAlign="center";c.textBaseline="middle";c.fillStyle="#f5f7fa";let fs=88;c.font=`900 ${fs}px Inter, Arial`;const tw=c.measureText(label).width;if(tw>W-24){fs=Math.floor(fs*(W-24)/tw);c.font=`900 ${fs}px Inter, Arial`;}c.fillText(label,W/2,H/2+3);}} />:null}
  </group>
);
/* Hero: cargo truck blocking the road */
const Truck: React.FC<{ p: V3; s?: number; tint?: string }> = ({ p, s = 1, tint = "#b3541e" }) => (
  <group position={p} scale={[s,s,s]}>
    <Box p={[-1.2,2.5,0]} s={[6.4,3.4,2.6]} color={tint} line={2} />
    {[-3.6,-2.4,-1.2,0,1.2].map((x,i)=><Box key={i} p={[x,2.5,1.36]} s={[0.35,3.0,0.08]} color="#7a3a14" line={0} />)}
    <Box p={[3.3,1.9,0]} s={[2.2,2.4,2.4]} color="#24344d" line={2} />
    <Box p={[3.55,2.7,1.22]} s={[1.7,0.9,0.08]} color="#8ae8ff" line={1} />
    <Box p={[4.5,1.0,0]} s={[0.4,0.7,2.2]} color="#c9d2e4" line={1} />
    {[-3.2,-0.6,3.3].map((x,i)=>(<group key={i}><Cyl p={[x,0.75,1.25]} rt={0.75} h={0.4} color="#14141c" line={1} /><Ball p={[x,0.75,1.5]} r={0.3} color="#c9d2e4" /></group>))}
  </group>
);
/* Hero: shipping container with corrugation + markings */
const Container: React.FC<{ p: V3; s?: number; tint?: string; label: string }> = ({ p, s = 1, tint = "#123a7a", label }) => (
  <group position={p} scale={[s,s,s]}>
    <Box p={[0,1.9,0]} s={[8.6,3.8,2.7]} color={tint} line={2} />
    {[-3.6,-2.7,-1.8,-0.9,0,0.9,1.8,2.7,3.6].map((x,i)=><Box key={i} p={[x,1.9,1.4]} s={[0.4,3.4,0.1]} color="#0c2a5a" line={0} />)}
    <CanvasPlane p={[0,2.6,1.48]} s={[6.4,1.1]} px={[1024,176]} draw={(c,W,H)=>{c.textAlign="center";c.textBaseline="middle";c.fillStyle="#f5f7fa";c.font=`900 120px Inter, Arial`;c.fillText(label,W/2,H/2);}} />
  </group>
);
/* S1 0-5.23 HOOK 79 / DEATH SENTENCE / LOCKED GATE */
const K1: Key[] = [{ t: 0, pos: [2.0,5.0,14.8], look: [0,5.4,-6], fov: 60 }, { t: 5.23, pos: [-1.2,4.7,12.8], look: [0,5.4,-6], fov: 57 }];
const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.08,0.07],[1.9,0.07],[3.2,0.07]]} /><Lights warm="#fff2d0" /><Border t={t} />
  <Gate p={[0,0.4,-7.0]} s={0.96} label="PETRAPOLE-BENAPOLE" />
  <Person p={[-3.5,0,-3.2]} h={4.9} look={leader} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.85, armR:[1,0.3], lookX:0.4 }} />
  <Person p={[3.5,0,-3.2]} h={4.9} look={guard} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.7, armR:[-1,0.2], lookX:-0.4 }} />
  <Glow p={[0,4.2,-6.8]} r={5.2} color="#ffd36a" o={0.22} />
  <Board p={[0,12.9,-10.6]} w={13.8} bg="#0d1a12" frame="#c9a227" lines={[{t:"79 · DEATH SENTENCE",s:104,c:"#f5f7fa"},{t:"LOCKED GATE: HASINA VOWS RETURN",s:66,c:"#ffd36a"}]} />
</>);
/* S2 5.23-12.09 first public appearance 2.5 years, reached border Monday */
const K2: Key[] = [{ t: 5.23, pos: [-2.2,5.2,14.8], look: [0,5.4,-6], fov: 60 }, { t: 12.09, pos: [0.6,4.8,12.6], look: [0,5.4,-6], fov: 57 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 9.3, 9.75, Easing.out(Easing.back(1.6)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[5.6,0.06],[7.0,0.07],[9.5,0.06]]} /><Lights warm="#fff2d0" /><Border t={t} wall="#0c1f14" />
    <Gate p={[0,0.4,-7.6]} s={0.92} label="BENAPOLE" />
    <Person p={[-3.5,0,-3.2]} h={4.9} look={leader} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.85, armR:[1,0.3], lookX:0.4 }} />
    <Person p={[3.5,0,-3.2]} h={4.9} look={guard} f={f} pose={{ mood:"worry", arms:"head", lookX:-0.4, nerv:0.35 }} />
    <Glow p={[0,3.6,-5.5]} r={5} color="#8ae8a8" o={0.24} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#0c1f14" frame="#8ae8a8" lines={[{t:"FIRST APPEARANCE IN 2.5 YEARS",s:76,c:"#f5f7fa"},{t:"OUSTED PM REACHES THE BORDER",s:72,c:"#ffd36a"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.6,1.15]} text="PETRAPOLE-BENAPOLE · MONDAY" bg="#0d1a12" fg="#f5f7fa" size={124} frame="#8ae8a8" /></group>:null}
  </>);
};
/* S3 12.09-15.85 PAYOFF middle: trucks + containers blocked gate, escorted back */
const K3: Key[] = [{ t: 12.09, pos: [2.2,5.2,14.8], look: [0,5.0,-6], fov: 60 }, { t: 15.85, pos: [-0.8,4.8,12.4], look: [0,5.0,-6], fov: 56 }];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 14.4, 14.85, Easing.out(Easing.back(1.6)));
  const slide = seg(t, 12.3, 13.4, Easing.out(Easing.cubic));
  return (<>
    <Cam t={t} keys={K3} impacts={[[12.4,0.07],[13.5,0.07],[14.6,0.06]]} /><Lights warm="#ffe9c4" /><Border t={t} />
    <Gate p={[0,0.3,-8.4]} s={0.88} label="LOCKED" />
    <Truck p={[-6.5+slide*3.2,0.1,-5.2]} s={0.95} />
    <Container p={[7.2-slide*3.4,0.1,-4.6]} s={0.9} label="BLOCKED" />
    <Person p={[-2.7,0,-1.9]} h={4.8} look={leader} f={f} pose={{ mood:"worry", arms:"head", lookX:0.4, nerv:0.3 }} />
    <Glow p={[0,4.4,-6.4]} r={5.2} color="#ffd36a" o={0.22} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#140f08" frame="#ffd36a" lines={[{t:"TRUCKS + CONTAINERS",s:96,c:"#f5f7fa"},{t:"BLOCKED THE GATE",s:88,c:"#ffd36a"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.2,1.15]} text="ESCORTED BACK INTO INDIA" bg="#140f08" fg="#ffd36a" size={128} frame="#ffd36a" /></group>:null}
  </>);
};
/* S4 15.85-17.94 quote */
const K4: Key[] = [{ t: 15.85, pos: [-1.6,5.0,13.6], look: [0,5.2,-6], fov: 58 }, { t: 17.94, pos: [0.4,4.8,12.2], look: [0,5.2,-6], fov: 56 }];
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[16.1,0.07],[17.1,0.06]]} /><Lights warm="#fff2d0" /><Border t={t} wall="#0d2418" />
  <Gate p={[0,0.4,-7.8]} s={0.94} label="PETRAPOLE" />
  <Person p={[0,0,-3.2]} h={5.4} look={leader} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.9, armR:[1,0.45], lookX:0 }} />
  <Person p={[-3.7,0,-3.4]} h={4.8} look={guard} f={f} pose={{ mood:"deadpan", arms:"head", lookX:0.4 }} />
  <Person p={[3.7,0,-3.4]} h={4.8} look={guard} f={f} pose={{ mood:"worry", arms:"head", lookX:-0.4, nerv:0.3 }} />
  <Glow p={[0,4.6,-5.8]} r={5.4} color="#8ae8a8" o={0.26} />
  <Board p={[0,12.9,-10.6]} w={13.8} bg="#0d1a12" frame="#8ae8a8" lines={[{t:"\"I DON'T CARE WHAT IS",s:92,c:"#f5f7fa"},{t:"IN MY DESTINY\"",s:104,c:"#ffd36a"}]} />
</>);
/* S5 17.94-21.29 Bangladesh condemned, demanded extradition */
const K5: Key[] = [{ t: 17.94, pos: [2.0,5.2,14.8], look: [0,5.4,-6], fov: 60 }, { t: 21.29, pos: [-0.8,4.8,12.4], look: [0,5.4,-6], fov: 56 }];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 20.0, 20.45, Easing.out(Easing.back(1.6)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[18.3,0.06],[20.1,0.07]]} /><Lights warm="#ffe9c4" /><Border t={t} />
    <Container p={[0,0.2,-6.0]} s={1.05} tint="#0e5a3a" label="EXTRADITION" />
    <Person p={[-3.7,0,-3.2]} h={4.9} look={guard} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.85, armR:[1,0.3], lookX:0.4 }} />
    <Person p={[3.7,0,-3.2]} h={4.9} look={leader} f={f} pose={{ mood:"worry", arms:"head", lookX:-0.4, nerv:0.35 }} />
    <Glow p={[0,4.6,-6.4]} r={5.2} color="#ffd36a" o={0.22} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#140f08" frame="#ffd36a" lines={[{t:"BANGLADESH CONDEMNED IT",s:84,c:"#f5f7fa"},{t:"DEMANDED HER EXTRADITION",s:80,c:"#ffd36a"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[11.8,1.15]} text="DHAKA: EXTRADITE HER" bg="#140f08" fg="#ffd36a" size={132} frame="#ffd36a" /></group>:null}
  </>);
};
/* S6 21.29-26.13 try again next month vs son unlikely until govt changes */
const K6: Key[] = [{ t: 21.29, pos: [0,5.2,14.8], look: [0,5.4,-6], fov: 60 }, { t: 26.13, pos: [0,4.8,12.4], look: [0,5.4,-6], fov: 56 }];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 23.9, 24.35, Easing.out(Easing.back(1.6)));
  const brandK = seg(t, 25.2, 25.6, Easing.out(Easing.back(1.6)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[21.7,0.06],[22.8,0.06],[25.0,0.06]]} /><Lights warm="#fff2d0" /><Border t={t} wall="#0d1a12" />
    <Gate p={[0,0.4,-8.2]} s={0.86} label="NEXT MONTH?" />
    <Container p={[3.9,0.1,-5.6]} s={0.72} tint="#7a4a8c" label="WAIT" />
    <Person p={[-3.5,0,-3.0]} h={4.9} look={leader} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.85, armR:[1,0.4], lookX:0.4 }} />
    <Person p={[3.5,0,-3.0]} h={4.9} look={guard} f={f} pose={{ mood:"worry", arms:"head", lookX:-0.4, nerv:0.35 }} />
    <Glow p={[0,4.2,-6.4]} r={5.2} color="#8ae8a8" o={0.24} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#0d1a12" frame="#8ae8a8" lines={[{t:"\"TRY AGAIN NEXT MONTH\"",s:88,c:"#f5f7fa"},{t:"SON: UNLIKELY UNTIL GOVT CHANGES",s:62,c:"#ffd36a"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.4,1.15]} text="REPEAT UNLIKELY, SAYS HER SON" bg="#0d1a12" fg="#f5f7fa" size={124} frame="#8ae8a8" /></group>:null}
    {brandK>0.02?<group position={[0,8.15,-6.4]} scale={[brandK,brandK,1]}><Sign p={[0,0,0]} s={[8.6,0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={120} frame="#7a4a8c" /></group>:null}
  </>);
};
const CUTS = [0, 5.23, 12.09, 15.85, 17.94, 21.29, 26.13];
export const FbV195: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0d1a12">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c1f14" trans="ghost">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#140f08" trans="zoom">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#0d2418" trans="ghost">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#140f08" trans="zoom">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#0d1a12" trans="ghost">{(c) => <S6 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(120,200,150,.05)" />
    <Captions />
  </AbsoluteFill>);
};
