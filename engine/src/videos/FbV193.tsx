// FB #193 — 21 Died Before Tiakola Performed, Yaounde (29 Dec 2026 slot FB 22:00)
// Sober tragedy framing: provisional toll 21 dead / 31 injured (PM office), organisers detained
// for investigation (no charges/findings announced), government unofficial-ticketing claim vs
// promoter World Angels denial (fake tickets), Tiakola cancelled rest of Africa tour.
// Visuals: empty stadium gate, candles, ticket hero — NO crowd-crush depiction, no likeness/logo.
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
const mourner: Look = { skin: "#8a5a3a", body: "#24344d", outfit: "shirt", shirt: "#24344d", hair: "short", hairColor: "#14141c", shoe: "#14141c" };
const mourner2: Look = { skin: "#6e4525", body: "#3a3f4a", outfit: "shirt", shirt: "#3a3f4a", hair: "short", hairColor: "#14141c", shoe: "#f5f7fa" };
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

/* Night stadium exterior: ground, tiered stands, floodlights, wall (fg/mg/bg depth) */
const Stadium: React.FC<{ t: number; wall?: string }> = ({ t, wall = "#0d1830" }) => (<>
  <Floor kind="tile" a="#1a2130" b="#141a28" unit={2.0} w={60} d={52} />
  <Box p={[0,0.06,-7.8]} s={[30,0.1,0.5]} color="#8a97ad" line={0} />
  {[-10.5,10.5].map((x,i)=>(<group key={i}>
    <Box p={[x,4.2,-11]} s={[5.5,8.4,1.2]} color="#1c2c4a" line={2} />
    {[1.8,3.4,5.0,6.6].map((y,j)=><Box key={j} p={[x,y,-10.32]} s={[4.8,0.85,0.1]} color={["#33507a","#2a4468","#3d5a86","#243c5e"][(j+i)%4]} line={0} />)}
  </group>))}
  <Box p={[0,11.6,-14.2]} s={[34,4.2,0.4]} color={wall} line={0} />
  {[-8,8].map((x,i)=><group key={i}><SpotCone p={[x,12.6,-8]} h={11} r={4.2} color="#dfe9ff" o={0.1} /><Glow p={[x,12.5,-8]} r={1.5} color="#dfe9ff" o={0.42} /></group>)}
</>);
/* Hero: detailed empty stadium entrance gate — pillars, arch, bars, turnstile, sign plate */
const Gate: React.FC<{ p: V3; s?: number; label?: string }> = ({ p, s = 1, label }) => (
  <group position={p} scale={[s,s,s]}>
    {[-4.4,4.4].map((x,i)=>(<group key={i}>
      <Box p={[x,3.4,0]} s={[1.5,6.8,1.6]} color="#33507a" line={2} />
      <Box p={[x,7.1,0]} s={[1.9,0.7,2.0]} color="#c9a227" line={2} />
      <Box p={[x,0.35,0]} s={[2.0,0.7,2.1]} color="#24344d" line={2} />
      {[1.6,3.2,4.8].map((y,j)=><Box key={j} p={[x,y,0.86]} s={[1.1,0.55,0.1]} color="#8ae8ff" line={1} />)}
    </group>))}
    <Box p={[0,7.35,0]} s={[10.6,1.15,1.7]} color="#16264d" line={2} />
    <Box p={[0,6.62,0.2]} s={[10.6,0.32,1.2]} color="#c9a227" line={1} />
    {[-3.3,-2.2,-1.1,0,1.1,2.2,3.3].map((x,i)=><Cyl key={i} p={[x,3.15,0.55]} rt={0.09} h={6.3} color="#c9d2e4" line={1} />)}
    <Box p={[0,5.9,0.55]} s={[7.6,0.22,0.22]} color="#8a97ad" line={1} />
    <Box p={[0,0.55,0.55]} s={[7.6,0.22,0.22]} color="#8a97ad" line={1} />
    <Box p={[0,1.05,1.5]} s={[2.4,2.1,0.9]} color="#24344d" line={2} />
    {[0,1,2].map((i)=><Box key={i} p={[0,1.85-i*0.62,2.0]} s={[1.7,0.3,0.08]} color="#ffd36a" line={1} />)}
    {label?<CanvasPlane p={[0,7.35,0.92]} s={[8.6,0.95]} px={[1024,114]} draw={(c,W,H)=>{c.textAlign="center";c.textBaseline="middle";c.fillStyle="#f5f7fa";let fs=88;c.font=`900 ${fs}px Inter, Arial`;const tw=c.measureText(label).width;if(tw>W-24){fs=Math.floor(fs*(W-24)/tw);c.font=`900 ${fs}px Inter, Arial`;}c.fillText(label,W/2,H/2+3);}} />:null}
  </group>
);
/* Memorial candles foreground row (flicker is pure function of t) */
const Candles: React.FC<{ t: number; y?: number; z?: number; n?: number }> = ({ t, y = 0, z = -2.6, n = 9 }) => (<>
  {Array.from({ length: n }, (_, i) => {
    const x = (i - (n - 1) / 2) * 1.45, h = 0.85 + ((i * 37) % 5) * 0.16;
    const fl = 0.16 + Math.sin(t * 9 + i * 1.7) * 0.035;
    return (<group key={i}>
      <Cyl p={[x,y+h/2,z]} rt={0.3} h={h} color="#f2ead8" line={1} />
      <Ball p={[x,y+h+0.22,z]} r={fl} color="#ffb84a" />
      <Glow p={[x,y+h+0.3,z]} r={0.85} color="#ff9a3a" o={0.4} />
    </group>);
  })}
</>);
/* Hero: oversized concert ticket with perforation + stub */
const Ticket: React.FC<{ p: V3; s?: number; rotY?: number; main: string; sub: string; tint?: string }> = ({ p, s = 1, rotY = 0, main, sub, tint = "#f2ead8" }) => (
  <group position={p} scale={[s,s,s]} rotation={[0, rotY, 0]}>
    <Box p={[0,0,0]} s={[9.6,4.6,0.35]} color={tint} line={2} />
    <Box p={[3.35,0,0.22]} s={[0.16,4.3,0.1]} color="#8a97ad" line={0} />
    {[-1.8,-0.9,0,0.9,1.8].map((y,i)=><Ball key={i} p={[3.35,y,0.3]} r={0.13} color="#16264d" />)}
    <CanvasPlane p={[-1.1,0.75,0.24]} s={[7.6,1.7]} px={[1024,230]} draw={(c,W,H)=>{c.textAlign="center";c.textBaseline="middle";c.fillStyle="#16264d";let fs=150;c.font=`900 ${fs}px Inter, Arial`;const tw=c.measureText(main).width;if(tw>W-30){fs=Math.floor(fs*(W-30)/tw);c.font=`900 ${fs}px Inter, Arial`;}c.fillText(main,W/2,H/2);}} />
    <CanvasPlane p={[-1.1,-1.05,0.24]} s={[7.6,1.15]} px={[1024,156]} draw={(c,W,H)=>{c.textAlign="center";c.textBaseline="middle";c.fillStyle="#5a2a12";let fs=104;c.font=`900 ${fs}px Inter, Arial`;const tw=c.measureText(sub).width;if(tw>W-30){fs=Math.floor(fs*(W-30)/tw);c.font=`900 ${fs}px Inter, Arial`;}c.fillText(sub,W/2,H/2);}} />
    <CanvasPlane p={[4.45,0,0.24]} s={[1.9,3.6]} px={[256,484]} draw={(c,W,H)=>{c.save();c.translate(W/2,H/2);c.rotate(-Math.PI/2);c.textAlign="center";c.textBaseline="middle";c.fillStyle="#16264d";c.font=`900 92px Inter, Arial`;c.fillText("ADMIT ONE",0,0);c.restore();}} />
  </group>
);
/* Empty microphone stand (the show that never happened) */
const MicStand: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s,s,s]}>
    <Cyl p={[0,2.2,0]} rt={0.09} h={4.4} color="#c9d2e4" line={1} />
    <Cyl p={[0,0.12,0]} rt={0.95} h={0.24} color="#24344d" line={2} />
    <Ball p={[0.35,4.65,0]} r={0.52} color="#16264d" />
    <Box p={[0.1,4.35,0]} s={[0.75,0.22,0.3]} color="#8a97ad" line={1} />
    {[0,1,2].map((i)=><Box key={i} p={[0.35,4.65,0.5]} s={[0.8,0.1,0.06]} color="#8ae8ff" line={0} />)}
  </group>
);

/* S1 0-3.65 HOOK 21 DIED / BEFORE TIAKOLA PERFORMED, empty gate + candles */
const K1: Key[] = [{ t: 0, pos: [2.0,5.0,14.8], look: [0,5.4,-6], fov: 60 }, { t: 3.65, pos: [-1.2,4.7,12.8], look: [0,5.4,-6], fov: 57 }];
const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.08,0.07],[1.7,0.07]]} /><Lights warm="#ffe9c4" /><Stadium t={t} />
  <Gate p={[0,0.4,-6.4]} s={1.02} label="YAOUNDE" />
  <Candles t={t} z={-2.4} />
  <Glow p={[0,4.2,-6.8]} r={5.2} color="#ffb84a" o={0.22} />
  <Board p={[0,12.9,-10.6]} w={13.8} bg="#120d10" frame="#8a97ad" lines={[{t:"21 DIED",s:140,c:"#f5f7fa"},{t:"BEFORE TIAKOLA PERFORMED",s:72,c:"#ffd36a"}]} />
</>);
/* S2 3.65-9.22 provisional toll 21 dead / 31 injured, most young */
const K2: Key[] = [{ t: 3.65, pos: [-2.2,5.2,14.8], look: [0,5.4,-6], fov: 60 }, { t: 9.22, pos: [0.6,4.8,12.6], look: [0,5.4,-6], fov: 57 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 7.6, 8.05, Easing.out(Easing.back(1.6)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[4.0,0.06],[6.6,0.07],[8.0,0.06]]} /><Lights warm="#ffe9c4" /><Stadium t={t} wall="#0c1626" />
    <Gate p={[0,0.4,-7.6]} s={0.92} label="NGOA-EKELLE" />
    <Candles t={t} z={-2.4} n={11} />
    <Person p={[-4.6,0,-3.6]} h={4.8} look={mourner} f={f} pose={{ mood:"worry", arms:"head", lookX:0.4, nerv:0.4 }} />
    <Person p={[4.6,0,-3.6]} h={4.8} look={mourner2} f={f} pose={{ mood:"deadpan", arms:"head", lookX:-0.4 }} />
    <Glow p={[0,3.6,-5.5]} r={5} color="#ffb84a" o={0.24} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#0c1626" frame="#8a97ad" lines={[{t:"21 DEAD · 31 INJURED",s:96,c:"#f5f7fa"},{t:"PROVISIONAL TOLL",s:84,c:"#ffd36a"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[11.4,1.15]} text="MOST OF THEM YOUNG" bg="#141021" fg="#f5f7fa" size={132} frame="#8a97ad" /></group>:null}
  </>);
};
/* S3 9.22-14.26 entrance gates, Saturday night (empty gate hero, no crush depiction) */
const K3: Key[] = [{ t: 9.22, pos: [2.2,5.2,14.8], look: [0,5.4,-6], fov: 60 }, { t: 14.26, pos: [-0.8,4.8,12.4], look: [0,5.4,-6], fov: 56 }];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 12.9, 13.35, Easing.out(Easing.back(1.6)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[9.6,0.06],[11.2,0.07],[13.2,0.06]]} /><Lights warm="#dfe9ff" /><Stadium t={t} />
    <Gate p={[0,0.3,-6.0]} s={1.1} label="MILITARY STADIUM" />
    <Candles t={t} z={-2.2} n={7} />
    <Glow p={[0,4.6,-6.4]} r={5.4} color="#8ae8ff" o={0.2} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#0c1626" frame="#8ae8ff" lines={[{t:"AT THE ENTRANCE GATES",s:88,c:"#f5f7fa"},{t:"SATURDAY NIGHT",s:96,c:"#ffd36a"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.6,1.15]} text="NGOA-EKELLE · YAOUNDE" bg="#0c1626" fg="#8ae8ff" size={128} frame="#8ae8ff" /></group>:null}
  </>);
};
/* S4 14.26-18.60 PAYOFF middle: organisers detained for investigation (not guilty) */
const K4: Key[] = [{ t: 14.26, pos: [-2.0,5.2,14.8], look: [0,5.4,-6], fov: 60 }, { t: 18.6, pos: [0.8,4.8,12.6], look: [0,5.4,-6], fov: 57 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 17.2, 17.65, Easing.out(Easing.back(1.6)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[14.6,0.07],[15.9,0.07],[17.5,0.06]]} /><Lights warm="#ffe9c4" /><Stadium t={t} wall="#101a2e" />
    <Gate p={[0,0.4,-7.4]} s={0.94} label="INVESTIGATION" />
    <Person p={[-4.6,0,-3.6]} h={4.9} look={official} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.8, armR:[1,0.25], lookX:0.4 }} />
    <Person p={[4.6,0,-3.6]} h={4.9} look={mourner} f={f} pose={{ mood:"worry", arms:"head", lookX:-0.4, nerv:0.4 }} />
    <Candles t={t} z={-2.4} n={7} />
    <Glow p={[0,4.4,-6.4]} r={5.2} color="#ffd36a" o={0.22} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#120f08" frame="#ffd36a" lines={[{t:"ORGANISERS DETAINED",s:92,c:"#f5f7fa"},{t:"FOR THE INVESTIGATION",s:84,c:"#ffd36a"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.8,1.15]} text="GOVT: UNOFFICIAL TICKETING" bg="#140f08" fg="#ffd36a" size={124} frame="#ffd36a" /></group>:null}
  </>);
};
/* S5 18.60-26.25 crowd above ~5,000 vs promoter denies overselling, fake tickets */
const K5: Key[] = [{ t: 18.6, pos: [2.0,5.2,14.8], look: [0,5.5,-6], fov: 60 }, { t: 26.25, pos: [-0.8,4.8,12.4], look: [0,5.5,-6], fov: 56 }];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 23.2, 23.65, Easing.out(Easing.back(1.6)));
  const bob = Math.sin(t * 1.6) * 0.14;
  return (<>
    <Cam t={t} keys={K5} impacts={[[19.0,0.06],[20.8,0.07],[23.6,0.07],[25.7,0.06]]} /><Lights warm="#ffe9c4" /><Stadium t={t} />
    <Ticket p={[0,4.7+bob,-6.2]} s={1.06} rotY={-0.16+Math.sin(t*0.6)*0.05} main="TICKET" sub="~5,000 CAPACITY" />
    <Person p={[-4.6,0,-3.6]} h={4.8} look={official} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.8, armR:[1,0.25], lookX:0.4 }} />
    <Person p={[4.6,0,-3.6]} h={4.8} look={mourner2} f={f} pose={{ mood:"worry", arms:"point", armK:0.8, armR:[-1,0.25], lookX:-0.4 }} />
    <Candles t={t} z={-2.4} n={7} />
    <Glow p={[0,4.8,-6.6]} r={5.2} color="#ffd36a" o={0.24} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#0c1626" frame="#ffd36a" lines={[{t:"CROWD FAR ABOVE 5,000",s:88,c:"#f5f7fa"},{t:"PROMOTER DENIES OVERSELLING",s:68,c:"#ffd36a"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.4,1.15]} text="WORLD ANGELS: FAKE TICKETS" bg="#140f08" fg="#ffd36a" size={124} frame="#ffd36a" /></group>:null}
  </>);
};
/* S6 26.25-31.83 tour cancelled, no charges/findings yet, candles + TDN */
const K6: Key[] = [{ t: 26.25, pos: [0,5.2,14.8], look: [0,5.4,-6], fov: 60 }, { t: 31.83, pos: [0,4.8,12.4], look: [0,5.4,-6], fov: 56 }];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 29.9, 30.35, Easing.out(Easing.back(1.6)));
  const brandK = seg(t, 30.9, 31.3, Easing.out(Easing.back(1.6)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[26.7,0.06],[28.8,0.06],[30.3,0.06]]} /><Lights warm="#ffe9c4" /><Stadium t={t} wall="#0d1424" />
    <Gate p={[0,0.4,-8.2]} s={0.86} label="YAOUNDE" />
    <MicStand p={[2.1,0.5,-4.9]} s={1.35} />
    <Candles t={t} z={-2.3} n={11} />
    <Person p={[-4.6,0,-3.6]} h={4.8} look={mourner} f={f} pose={{ mood:"worry", arms:"head", lookX:0.4, nerv:0.35 }} />
    <Person p={[4.6,0,-3.6]} h={4.8} look={mourner2} f={f} pose={{ mood:"deadpan", arms:"head", lookX:-0.4 }} />
    <Glow p={[0,3.8,-5.6]} r={5.2} color="#ffb84a" o={0.26} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#120d10" frame="#8a97ad" lines={[{t:"AFRICA TOUR CANCELLED",s:88,c:"#f5f7fa"},{t:"NO CHARGES ANNOUNCED YET",s:76,c:"#ffd36a"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.2,1.15]} text="NO FINAL FINDINGS YET" bg="#141021" fg="#f5f7fa" size={128} frame="#8a97ad" /></group>:null}
    {brandK>0.02?<group position={[0,8.15,-6.4]} scale={[brandK,brandK,1]}><Sign p={[0,0,0]} s={[8.6,0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={120} frame="#7a4a8c" /></group>:null}
  </>);
};
const CUTS = [0, 3.65, 9.22, 14.26, 18.6, 26.25, 31.83];
export const FbV193: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#120d10">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c1626" trans="ghost">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#0d1830" trans="zoom">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#101a2e" trans="ghost">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#0c1626" trans="zoom">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#120d10" trans="ghost">{(c) => <S6 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(120,140,200,.05)" />
    <Captions />
  </AbsoluteFill>);
};
