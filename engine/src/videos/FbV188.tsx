// FB #188 — 7,021 Dead: Congo Ebola, Second Deadliest Ever (28 Dec 2026 slot FB 18:00)
// Sober tragedy reporting, no comedy/gore. AP 26 Dec + AFP 26 Dec + Reuters 26 Dec.
// Generic toon figures, no likenesses/logos. 720x1280 30fps, 908 frames, 30.27s.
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
const medic: Look = { skin: "#8a5a3a", body: "#e8eef8", outfit: "shirt", shirt: "#e8eef8", hair: "short", hairColor: "#14141c", shoe: "#24344d" };
const medic2: Look = { skin: "#6b4226", body: "#2a7a8c", outfit: "shirt", shirt: "#2a7a8c", hair: "short", hairColor: "#14141c", shoe: "#14141c" };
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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.18) contrast(1.06) brightness(1.02)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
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
/* Sober clinic yard: ground, tents bg, hills, soft spot cones */
const Yard: React.FC<{ t: number; wall?: string }> = ({ t, wall = "#1a2a33" }) => (<>
  <Floor kind="tile" a="#22333a" b="#18262d" unit={2.0} w={60} d={52} />
  {[-11,-7.8,7.8,11].map((x,i)=>(
    <group key={i} position={[x,0,-12]}>
      <Box p={[0,1.5,0]} s={[3.4,3.0,2.4]} color="#dfe8ee" line={2} />
      <Cyl p={[0,3.6,0]} rt={0.1} rb={2.5} h={1.4} color="#2a7a8c" line={2} />
      <Box p={[0,1.5,1.25]} s={[0.9,1.8,0.1]} color="#24344d" line={1} />
      <Box p={[0,2.75,1.25]} s={[1.0,0.28,0.1]} color="#c0392b" line={0} />
      <Box p={[0,2.75,1.26]} s={[0.28,1.0,0.1]} color="#c0392b" line={0} />
    </group>))}
  <Box p={[0,11.5,-15.2]} s={[36,5,0.4]} color={wall} line={0} />
  {[-8,8].map((x,i)=><group key={i}><SpotCone p={[x,12.5,-8]} h={11} r={4.2} color="#dfeeff" o={0.1} /><Glow p={[x,12.4,-8]} r={1.5} color="#dfeeff" o={0.45} /></group>)}
</>);
/* Virus hero: detailed sphere with club spikes (generic, non-graphic) */
const VirusHero: React.FC<{ p: V3; s?: number; rotY?: number }> = ({ p, s = 1, rotY = 0 }) => {
  const spikes: [number,number,number][] = [];
  for (let i=0;i<26;i++){ const a=i*2.39996, y=1-(i/25)*2, r=Math.sqrt(Math.max(0,1-y*y)); spikes.push([Math.cos(a)*r,y,Math.sin(a)*r]); }
  return (
  <group position={p} scale={[s,s,s]} rotation={[0.15, rotY, 0]}>
    <Ball p={[0,0,0]} r={2.1} color="#7a3a5c" />
    <Ball p={[-0.7,0.6,1.7]} r={0.55} color="#9a4a72" />
    <Ball p={[0.8,-0.5,1.75]} r={0.45} color="#5c2a44" />
    <Ball p={[0.2,1.1,1.6]} r={0.4} color="#c97a9a" />
    {spikes.map((d,i)=>(
      <group key={i} position={[d[0]*2.05,d[1]*2.05,d[2]*2.05]} rotation={[d[2]*1.2,0,-d[0]*1.2]}>
        <Cyl p={[0,0.45,0]} rt={0.09} rb={0.16} h={0.9} color="#e8a8c0" line={1} />
        <Ball p={[0,0.95,0]} r={0.24} color="#ffd36a" />
      </group>))}
  </group>);
};
/* Vaccine vial hero: glass body, cap, label, empty level */
const Vial: React.FC<{ p: V3; s?: number; label: string }> = ({ p, s = 1, label }) => (
  <group position={p} scale={[s,s,s]}>
    <Cyl p={[0,0,0]} rt={1.25} rb={1.35} h={3.6} color="#bfe3ee" line={2} />
    <Cyl p={[0,-1.15,0]} rt={1.18} rb={1.28} h={1.1} color="#2a7a8c" line={1} />
    <Cyl p={[0,2.15,0]} rt={0.75} rb={0.95} h={0.8} color="#8ae8ff" line={2} />
    <Cyl p={[0,2.85,0]} rt={0.85} rb={0.85} h={0.65} color="#c0392b" line={2} />
    <CanvasPlane p={[0,0.25,1.38]} s={[2.1,1.5]} px={[512,368]} draw={(c,W,H)=>{c.fillStyle="#f5f7fa";c.fillRect(0,0,W,H);c.textAlign="center";c.textBaseline="middle";c.fillStyle="#24344d";let fs=120;c.font=`900 ${fs}px Inter, Arial`;const tw=c.measureText(label).width;if(tw>W-30){fs=Math.floor(fs*(W-30)/tw);c.font=`900 ${fs}px Inter, Arial`;}c.fillText(label,W/2,H/2-40);c.font="900 52px Inter, Arial";c.fillStyle="#c0392b";c.fillText("NONE APPROVED",W/2,H/2+80);}} />
  </group>
);
/* Aid truck stopped at barrier */
const Truck: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s,s,s]}>
    <Box p={[-1.4,1.9,0]} s={[4.6,2.9,2.4]} color="#e8eef8" line={2} />
    <Box p={[2.3,1.45,0]} s={[2.2,2.0,2.3]} color="#2a7a8c" line={2} />
    <Box p={[3.05,1.95,0]} s={[0.7,0.9,2.0]} color="#8ae8ff" line={1} />
    <Box p={[-1.4,2.5,1.25]} s={[1.6,0.45,0.1]} color="#c0392b" line={0} />
    <Box p={[-1.4,2.5,1.26]} s={[0.45,1.6,0.1]} color="#c0392b" line={0} />
    {[-2.6,0.2,2.5].map((x,i)=><Cyl key={i} p={[x,0.62,1.15]} rt={0.62} rb={0.62} h={0.4} color="#14141c" line={2} rot={[Math.PI/2,0,0]} />)}
    <Box p={[4.7,1.3,0.6]} s={[0.45,2.6,3.2]} color="#ffd36a" line={2} />
    <Box p={[4.7,2.1,0.6]} s={[0.5,0.5,3.25]} color="#c0392b" line={1} />
  </group>
);
/* S1 0-8.15 HOOK 7,021 CONGO EBOLA, virus hero, true toll may be higher */
const K1: Key[] = [{ t: 0, pos: [0,4.8,16.6], look: [0,5.0,-6], fov: 60 }, { t: 8.15, pos: [-1.3,4.4,13.9], look: [0,5.0,-6], fov: 57 }];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 5.9, 6.4, Easing.out(Easing.back(1.6)));
  const bob = Math.sin(t * 1.6) * 0.18;
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.08,0.07],[3.9,0.07]]} /><Lights warm="#dfeeff" /><Yard t={t} />
    <VirusHero p={[0,4.9+bob,-6.4]} s={1.05} rotY={t*0.35} />
    <Person p={[-3.9,0,-3.1]} h={5.6} look={medic} f={f} pose={{ mood:"worry", arms:"point", armK:0.8, armR:[1,0.3], lookX:0.5 }} />
    <Person p={[3.9,0,-3.1]} h={5.6} look={medic2} f={f} pose={{ mood:"worry", arms:"head", lookX:-0.5, nerv:0.35 }} />
    <Glow p={[0,5.1,-6.6]} r={5.2} color="#9a4a72" o={0.3} />
    <Board p={[0,12.9,-10.8]} w={13.8} bg="#160d14" frame="#e8a8c0" lines={[{t:"7,021 DEAD",s:150,c:"#ffd36a"},{t:"CONGO EBOLA OUTBREAK",s:76,c:"#f5f7fa"}]} />
    {bK>0.02?<group position={[0,9.55,-7.4]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.4,1.15]} text="TRUE TOLL MAY BE HIGHER" bg="#1c1420" fg="#ffd36a" size={135} frame="#e8a8c0" /></group>:null}
  </>);
};
/* S2 8.15-16.35 13,946 cases, 8 provinces, 3,921 recoveries: province pillars */
const K2: Key[] = [{ t: 8.15, pos: [1.4,4.8,17.6], look: [0,5.0,-6], fov: 60 }, { t: 16.35, pos: [0,4.4,14.6], look: [0,5.0,-6], fov: 57 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 13.9, 14.4, Easing.out(Easing.back(1.6)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[9.5,0.07],[12.0,0.07]]} /><Lights warm="#dfeeff" /><Yard t={t} wall="#14242e" />
    {[-7,-5,-3,-1,1,3,5,7].map((x,i)=>(
      <group key={i}>
        <Box p={[x,2.2+Math.sin(t*1.8+i)*0.12,-8.4]} s={[1.35,4.4,1.35]} color={i%2?"#2a7a8c":"#e8a8c0"} line={2} />
        <Ball p={[x,4.85+Math.sin(t*1.8+i)*0.12,-8.4]} r={0.42} color="#ffd36a" />
      </group>))}
    <VirusHero p={[0,6.9+Math.sin(t*1.7)*0.15,-6.6]} s={0.62} rotY={t*0.4} />
    <Person p={[-3.9,0,-3.1]} h={5.5} look={official} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.85, armR:[1,0.35], lookX:0.4 }} />
    <Person p={[3.9,0,-3.1]} h={5.5} look={medic} f={f} pose={{ mood:"worry", arms:"point", armK:0.8, armR:[-1,0.35], lookX:-0.4 }} />
    <Glow p={[0,5.2,-6.6]} r={5.2} color="#8ae8ff" o={0.26} />
    <Board p={[0,12.9,-10.8]} w={13.8} bg="#0e1a24" frame="#8ae8ff" lines={[{t:"13,946 CONFIRMED CASES",s:92,c:"#f5f7fa"},{t:"ACROSS 8 PROVINCES",s:88,c:"#8ae8ff"}]} />
    {bK>0.02?<group position={[0,9.55,-7.4]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[11.6,1.15]} text="3,921 PEOPLE RECOVERED" bg="#0c1c16" fg="#a8e8c0" size={135} frame="#35d36a" /></group>:null}
  </>);
};
/* S3 16.35-24.74 PAYOFF middle: near 50% fatality, Bundibugyo, no approved vaccine */
const K3: Key[] = [{ t: 16.35, pos: [-1.6,4.8,17.8], look: [0,5.0,-6], fov: 60 }, { t: 24.74, pos: [0.6,4.3,14.4], look: [0,5.0,-6], fov: 56 }];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 23.2, 23.7, Easing.out(Easing.back(1.6)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[17.8,0.08],[21.0,0.07]]} /><Lights warm="#dfeeff" /><Yard t={t} />
    <Vial p={[-3.4,3.6+Math.sin(t*1.7)*0.15,-6.2]} s={1.05} label="VACCINE" />
    <VirusHero p={[3.7,5.4+Math.sin(t*1.8+1)*0.18,-6.4]} s={0.85} rotY={t*0.38} />
    <Box p={[-3.4,1.0,-5.0]} s={[4.4,0.45,0.35]} color="#c0392b" line={1} />
    <Person p={[0,0,-3.0]} h={5.5} look={medic2} f={f} pose={{ mood:"worry", arms:"head", lookX:0, nerv:0.3 }} />
    <Glow p={[0,5.2,-6.6]} r={5.4} color="#8ae8ff" o={0.28} />
    <Board p={[0,12.9,-10.8]} w={13.8} bg="#160d14" frame="#ffd36a" lines={[{t:"FATALITY NEAR 50%",s:104,c:"#ffd36a"},{t:"RARE BUNDIBUGYO VIRUS",s:80,c:"#f5f7fa"}]} />
    {bK>0.02?<group position={[0,9.55,-7.4]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.6,1.15]} text="TRIALS ARE UNDER WAY" bg="#0c1c16" fg="#a8e8c0" size={135} frame="#35d36a" /></group>:null}
  </>);
};
/* S4 24.74-30.27 violence hindering response, second deadliest ever + TDN */
const K4: Key[] = [{ t: 24.74, pos: [1.4,4.8,17.8], look: [0,5.0,-6], fov: 60 }, { t: 30.27, pos: [0,4.3,14.4], look: [0,5.0,-6], fov: 56 }];
const S4 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 29.3, 29.7, Easing.out(Easing.back(1.6)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[25.0,0.07],[27.6,0.08]]} /><Lights warm="#dfeeff" /><Yard t={t} wall="#1c1a24" />
    <Truck p={[-1.5,0.15,-6.4]} s={1.05} />
    <Globe p={[5.8,7.4,-8.2]} r={1.7} rotY={t*0.3} />
    <Person p={[-4.4,0,-3.1]} h={5.4} look={medic} f={f} pose={{ mood:"worry", arms:"point", armK:0.85, armR:[1,0.3], lookX:0.5 }} />
    <Person p={[4.4,0,-3.1]} h={5.4} look={official} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.8, armR:[-1,0.3], lookX:-0.5 }} />
    <Glow p={[0,5.0,-6.6]} r={5.2} color="#ffd36a" o={0.24} />
    <Board p={[0,12.9,-10.8]} w={13.8} bg="#160d14" frame="#e8a8c0" lines={[{t:"VIOLENCE BLOCKS RESPONSE",s:84,c:"#f5f7fa"},{t:"2ND DEADLIEST EVER",s:96,c:"#ffd36a"}]} />
    {brandK>0.02?<group position={[0,9.55,-7.4]} scale={[brandK,brandK,1]}><Sign p={[0,0,0]} s={[8.6,0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={120} frame="#7a4a8c" /></group>:null}
  </>);
};
const CUTS = [0, 8.15, 16.35, 24.74, 30.27];
export const FbV188: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#141a22">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#101c26" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#16121e" trans="ghost">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#141a22" trans="zoom">{(c) => <S4 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(140,180,220,.05)" />
    <Captions />
  </AbsoluteFill>);
};
