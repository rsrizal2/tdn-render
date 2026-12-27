// FB #186 — 3 Dead: Hezbollah Chief Killed Near Beirut (28 Dec 2026 slot FB 06:00)
// Sober treatment. CNN 26-27 Dec + Reuters via BusinessDay 27 Dec. Generic stand-ins, no logos/likeness.
// Ordinal "third chief" avoided (sources differ); rebuild claim attributed to Israel; no US-coordination claim.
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
const official: Look = { skin: "#c98a5a", body: "#24344d", outfit: "shirt", shirt: "#24344d", hair: "short", hairColor: "#3a2a1a", shoe: "#14141c" };
const resident: Look = { skin: "#f2c894", body: "#5a4a6a", outfit: "shirt", shirt: "#5a4a6a", hair: "short", hairColor: "#14141c", shoe: "#14141c" };
const medic: Look = { skin: "#8a5a3a", body: "#e8eef8", outfit: "shirt", shirt: "#e8eef8", hair: "short", hairColor: "#14141c", shoe: "#14141c" };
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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.25) contrast(1.07) brightness(1.03)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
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
/* Coastal city backdrop: sea strip, skyline blocks with lit windows, hills, spot cones */
const City: React.FC<{ t: number; wall?: string }> = ({ t, wall = "#0e1a2c" }) => (<>
  <Floor kind="tile" a="#1a2436" b="#121c2c" unit={2.0} w={60} d={52} />
  <Box p={[-13.5,0.12,-6]} s={[7,0.16,26]} color="#14506e" line={0} />
  {[-10,-6.5,6.5,10].map((x,i)=>(
    <group key={i}>
      <Box p={[x,3.2+(i%2)*0.9,-11]} s={[2.8,6.4+(i%2)*1.8,1.4]} color={i%2?"#22344e":"#2a3c58"} line={2} />
      {[1.6,3.0,4.4,5.8].map((y,j)=><Box key={j} p={[x+(j%2?0.55:-0.55),y,-10.24]} s={[0.7,0.55,0.08]} color={(j+i)%3?"#ffd98a":"#33465e"} line={0} />)}
    </group>))}
  <Box p={[0,11.5,-14.6]} s={[36,4.6,0.4]} color={wall} line={0} />
  {[-8,8].map((x,i)=><group key={i}><SpotCone p={[x,12.5,-8]} h={11} r={4.2} color="#ffe9c4" o={0.1} /><Glow p={[x,12.4,-8]} r={1.5} color="#ffe9c4" o={0.45} /></group>)}
</>);
/* Apartment block hero: balconies, window grid, roof water tanks, AC units. Sober, intact. */
const BlockHero: React.FC<{ p: V3; s?: number; darkTop?: boolean }> = ({ p, s = 1, darkTop = false }) => (
  <group position={p} scale={[s,s,s]}>
    <Box p={[0,0,0]} s={[5.6,7.6,1.6]} color="#cbb59a" line={2} />
    <Box p={[0,3.95,0]} s={[6.0,0.35,1.9]} color="#8a6a4a" line={2} />
    {[-1.9,0,1.9].map((x,i)=>(<group key={i}>
      <Cyl p={[x,4.55,-0.2]} rt={0.42} rb={0.42} h={0.85} color="#e8eef8" line={1} />
    </group>))}
    {[2.7,1.35,0,-1.35,-2.7].map((y,r)=>(<group key={r}>
      {[-1.85,0,1.85].map((x,c)=>(<group key={c}>
        <Box p={[x,y,0.84]} s={[1.15,0.95,0.1]} color={darkTop && r===0 ? "#1c2432" : ((r+c)%3 ? "#ffd98a" : "#3a5a78")} line={1} />
        <Box p={[x,y-0.62,0.95]} s={[1.35,0.12,0.42]} color="#a8895f" line={1} />
      </group>))}
    </group>))}
    <Box p={[0,-3.55,0.9]} s={[1.2,1.5,0.14]} color="#24344d" line={1} />
  </group>
);
/* Coast map hero: tilted slab, sea, coastline blocks, capital marker + closing ring */
const MapHero: React.FC<{ p: V3; s?: number; ringK?: number }> = ({ p, s = 1, ringK = 0 }) => (
  <group position={p} scale={[s,s,s]} rotation={[-0.32,0,0]}>
    <Box p={[0,0,0]} s={[7.6,8.6,0.5]} color="#d8c9a8" line={2} />
    <Box p={[-2.5,0,0.3]} s={[2.4,8.2,0.12]} color="#1a6a94" line={0} />
    {[[-0.9,3.2],[0.6,2.2],[-0.4,0.9],[1.1,-0.4],[0.2,-1.9],[1.5,-3.1]].map((q,i)=>(
      <Box key={i} p={[q[0],q[1],0.34]} s={[1.5,1.05,0.14]} color={i%2?"#b8a67e":"#c4b28c"} line={1} />))}
    <Ball p={[-0.75,2.55,0.62]} r={0.34} color="#ff5a4a" />
    <Cyl p={[-0.75,2.55,0.42]} rt={0.52+ringK*0.34} rb={0.52+ringK*0.34} h={0.09} color="#ff5a4a" line={1} rot={[Math.PI/2,0,0]} />
    <Ball p={[0.55,0.35,0.62]} r={0.26} color="#24344d" />
    <Box p={[-0.1,1.45,0.4]} s={[0.14,2.3,0.08]} color="#24344d" line={0} />
  </group>
);
/* Rebuild hero: crane + stacked concrete blocks + gear-ish drum, abstract */
const CraneHero: React.FC<{ p: V3; s?: number; lift?: number }> = ({ p, s = 1, lift = 0 }) => (
  <group position={p} scale={[s,s,s]}>
    <Box p={[-2.6,1.6,0]} s={[0.5,8.6,0.5]} color="#c9a227" line={2} />
    <Box p={[0.4,5.75,0]} s={[6.6,0.45,0.45]} color="#c9a227" line={2} />
    <Box p={[-2.6,-2.85,0]} s={[2.2,0.5,1.6]} color="#24344d" line={2} />
    {[0.6,1.9,3.2].map((y,i)=><Box key={i} p={[-2.6,y-1.4,0.3]} s={[0.85,0.16,0.1]} color="#8a6a1a" line={0} />)}
    <Box p={[2.2,4.35-lift*0.4,0]} s={[0.09,2.4+lift*0.8,0.09]} color="#e8eef8" line={0} />
    <Box p={[2.2,2.85-lift*0.8,0]} s={[2.0,1.05,1.15]} color="#9aa8ba" line={2} />
    {[[-0.6,-2.35],[1.5,-2.35],[0.45,-1.25]].map((q,i)=>(
      <Box key={i} p={[q[0],q[1],0]} s={[1.95,1.05,1.15]} color={i%2?"#7e8ea4":"#9aa8ba"} line={2} />))}
  </group>
);
/* Cracked bridge hero: two spans, widening gap, frayed cables */
const BridgeHero: React.FC<{ p: V3; s?: number; gap?: number }> = ({ p, s = 1, gap = 0 }) => (
  <group position={p} scale={[s,s,s]}>
    <Box p={[-2.7-gap*0.5,0.6,0]} s={[4.6,0.65,1.7]} color="#5a6a80" line={2} rot={[0,0,0.05]} />
    <Box p={[2.7+gap*0.5,0.6,0]} s={[4.6,0.65,1.7]} color="#5a6a80" line={2} rot={[0,0,-0.05]} />
    {[-4.4,4.4].map((x,i)=>(<group key={i}>
      <Box p={[x,-1.7,0]} s={[0.85,4.4,1.5]} color="#3a4a60" line={2} />
      <Box p={[x,2.9,0]} s={[0.5,3.9,0.5]} color="#c9a227" line={2} />
    </group>))}
    {[-3.4,-2.2,2.2,3.4].map((x,i)=>(
      <Box key={i} p={[x,2.55,0]} s={[0.09,2.9,0.09]} color="#e8eef8" line={0} rot={[0,0,(x<0?1:-1)*0.42]} />))}
    <Box p={[0,-2.9,0]} s={[10.5,0.35,2.6]} color="#14506e" line={0} />
  </group>
);
/* S1 0-5.52 HOOK 3 DEAD HEZBOLLAH CHIEF BEIRUT */
const K1: Key[] = [{ t: 0, pos: [0,4.8,16.8], look: [0,5.0,-6], fov: 60 }, { t: 5.52, pos: [-1.4,4.4,13.9], look: [0,5.0,-6], fov: 57 }];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 3.6, 4.05, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.08,0.09],[2.6,0.08],[4.9,0.08]]} /><Lights warm="#ffe9c4" /><City t={t} />
    <BlockHero p={[0,4.35,-6.4]} s={1.02} darkTop />
    <Person p={[-4.8,0,-4.0]} h={4.9} look={resident} f={f} pose={{ mood:"worry", arms:"head", lookX:0.5, nerv:0.45 }} />
    <Person p={[4.8,0,-4.0]} h={4.9} look={medic} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.85, armR:[-1,0.4], lookX:-0.5 }} />
    <Glow p={[0,5.0,-6.6]} r={5.2} color="#ffd98a" o={0.26} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#160c0c" frame="#ff5a4a" lines={[{t:"3 DEAD",s:150,c:"#ff8a7a"},{t:"HEZBOLLAH CHIEF - BEIRUT",s:66,c:"#f5f7fa"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.4,1.15]} text="ISRAELI STRIKE SOUTH OF BEIRUT" bg="#101828" fg="#ffd98a" size={128} frame="#c9a227" /></group>:null}
  </>);
};
/* S2 5.52-12.87 Hezbollah confirms Abu Issa, Dohet al-Hoss, two others */
const K2: Key[] = [{ t: 5.52, pos: [1.5,4.8,17.4], look: [0,5.0,-6], fov: 60 }, { t: 12.87, pos: [0,4.4,14.4], look: [0,5.0,-6], fov: 57 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 10.1, 10.55, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[5.7,0.08],[8.2,0.09],[11.4,0.08]]} /><Lights warm="#cfe8ff" /><City t={t} wall="#0c1622" />
    <BlockHero p={[-1.6,4.35,-6.4]} s={0.98} darkTop />
    <MapHero p={[4.6,4.7,-6.6]} s={0.62} ringK={seg(t,8,12)} />
    <Person p={[-5.2,0,-3.9]} h={4.8} look={official} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.9, armR:[1,0.4], lookX:0.5 }} />
    <Person p={[5.0,0,-3.9]} h={4.8} look={resident} f={f} pose={{ mood:"worry", arms:"head", lookX:-0.5, nerv:0.4 }} />
    <Glow p={[0,5.0,-6.6]} r={5.2} color="#8ae8ff" o={0.24} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#0c1622" frame="#8ae8ff" lines={[{t:"HEZBOLLAH CONFIRMS",s:104,c:"#f5f7fa"},{t:"ABU ISSA KILLED SATURDAY",s:72,c:"#8ae8ff"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.6,1.15]} text="DOHET AL-HOSS - TWO OTHERS KILLED" bg="#160c0c" fg="#ffd98a" size={122} frame="#ff5a4a" /></group>:null}
  </>);
};
/* S3 12.87-18.65 PAYOFF middle: closest to Beirut since June ceasefire */
const K3: Key[] = [{ t: 12.87, pos: [-1.6,4.9,17.6], look: [0,5.0,-6], fov: 60 }, { t: 18.65, pos: [0.6,4.4,14.2], look: [0,5.0,-6], fov: 56 }];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 16.1, 16.55, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[13.3,0.09],[14.8,0.11],[17.5,0.08]]} /><Lights warm="#ffe9c4" /><City t={t} />
    <MapHero p={[0,4.9,-6.6]} s={1.02} ringK={seg(t,13.2,17.8)} />
    <Person p={[-5.0,0,-3.9]} h={4.8} look={official} f={f} pose={{ mood:"shock", arms:"up", lookX:0.5 }} />
    <Person p={[5.0,0,-3.9]} h={4.8} look={resident} f={f} pose={{ mood:"worry", arms:"head", lookX:-0.5, nerv:0.5 }} />
    <Glow p={[0,5.0,-6.8]} r={5.4} color="#ff8a7a" o={0.28} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#160c0c" frame="#ff5a4a" lines={[{t:"CLOSEST TO BEIRUT",s:112,c:"#ffd98a"},{t:"SINCE THE JUNE CEASEFIRE",s:74,c:"#f5f7fa"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.4,1.15]} text="U.S.-BROKERED CEASEFIRE - JUNE" bg="#101828" fg="#8ae8ff" size={128} frame="#8ae8ff" /></group>:null}
  </>);
};
/* S4 18.65-25.22 Israel says rebuild efforts; claim not accepted (attributed) */
const K4: Key[] = [{ t: 18.65, pos: [1.6,4.8,17.6], look: [0,5.0,-6], fov: 60 }, { t: 25.22, pos: [0,4.4,14.5], look: [0,5.0,-6], fov: 57 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 23.3, 23.75, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[19.0,0.08],[21.0,0.1],[24.0,0.08]]} /><Lights warm="#ffe9c4" /><City t={t} wall="#1c1408" />
    <CraneHero p={[0,4.05,-6.4]} s={0.92} lift={seg(t,20,24.5)} />
    <Person p={[-5.0,0,-3.9]} h={4.8} look={official} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.9, armR:[1,0.4], lookX:0.5 }} />
    <Person p={[5.0,0,-3.9]} h={4.8} look={resident} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.9, armR:[-1,0.4], lookX:-0.5 }} />
    <Glow p={[0,5.0,-6.6]} r={5.2} color="#ffd98a" o={0.26} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#1c1408" frame="#c9a227" lines={[{t:"ISRAEL SAYS:",s:104,c:"#ffd98a"},{t:"HE LED REBUILDING EFFORTS",s:72,c:"#f5f7fa"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.2,1.15]} text="CLAIM NOT ACCEPTED BY HEZBOLLAH" bg="#101828" fg="#ffd98a" size={122} frame="#c9a227" /></group>:null}
  </>);
};
/* S5 25.22-31.00 president: dangerous escalation, ceasefire could unravel */
const K5: Key[] = [{ t: 25.22, pos: [0,4.8,18], look: [0,5.0,-6], fov: 60 }, { t: 31.0, pos: [0,4.3,14.4], look: [0,5.0,-6], fov: 56 }];
const S5 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 29.9, 30.3, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[25.6,0.09],[27.8,0.1],[29.8,0.08]]} /><Lights warm="#cfe8ff" /><City t={t} />
    <BridgeHero p={[0,4.55,-6.6]} s={1.22} gap={seg(t,26,30.4)} />
    <Globe p={[6.3,7.7,-7.6]} r={1.05} rotY={t*0.3} />
    <Person p={[-4.8,0,-4.0]} h={4.6} look={official} f={f} pose={{ mood:"worry", arms:"point", armK:0.85, armR:[1,0.3], lookX:0.5, nerv:0.4 }} />
    <Person p={[4.8,0,-4.0]} h={4.6} look={resident} f={f} pose={{ mood:"worry", arms:"head", lookX:-0.5, nerv:0.5 }} />
    <Glow p={[0,5.0,-6.8]} r={5.2} color="#8ae8ff" o={0.26} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#160c0c" frame="#ff5a4a" lines={[{t:"DANGEROUS ESCALATION",s:100,c:"#ff8a7a"},{t:"CEASEFIRE COULD UNRAVEL",s:74,c:"#f5f7fa"}]} />
    {brandK>0.02?<group position={[0,9.55,-7.2]} scale={[brandK,brandK,1]}><Sign p={[0,0,0]} s={[8.6,0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={120} frame="#7a4a8c" /></group>:null}
  </>);
};
const CUTS = [0, 5.52, 12.87, 18.65, 25.22, 31.0];
export const FbV186: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#101a2c">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c1622" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#160c0c" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#1c1408" trans="whip">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#101a2c" trans="zoom">{(c) => <S5 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,180,120,.05)" />
    <Captions />
  </AbsoluteFill>);
};
