// FB #183 — 41 Points: Wembanyama Owns Christmas at the Garden (Spurs 93-91 Knicks, 25 Dec 2026)
// Sources AP via TSN/theScore, Reuters, USA Today, NY Post 25-26 Dec 2026. Finals rematch framing only.
// Generic toon players, no likenesses/logos. 720x1280 30fps, 854 frames, 28.47s.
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
const tall: Look = { skin: "#8a5a3a", body: "#f5f7fa", outfit: "shirt", shirt: "#f5f7fa", hair: "short", hairColor: "#14141c", shoe: "#c8102e" };
const orange: Look = { skin: "#d9a06a", body: "#e86a2a", outfit: "shirt", shirt: "#e86a2a", hair: "short", hairColor: "#1a1a1a", shoe: "#1d4a7a" };
const blue: Look = { skin: "#f2c894", body: "#1d4a7a", outfit: "shirt", shirt: "#1d4a7a", hair: "short", hairColor: "#2a1a12", shoe: "#f5f7fa" };
const fan: Look = { skin: "#c98a5a", body: "#7a2a8c", outfit: "shirt", shirt: "#7a2a8c", hair: "short", hairColor: "#14141c", shoe: "#0c0c12" };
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
/* Arena: wood court, painted key, crowd tiers, light rigs, jumbotron glow */
const Arena: React.FC<{ t: number; wall?: string }> = ({ t, wall = "#141c30" }) => (<>
  <Floor kind="plank" a="#c98a4a" b="#b57a3a" unit={2.2} w={60} d={52} />
  <Box p={[0, 0.06, -6.4]} s={[7.5, 0.1, 9]} color="#1d4a7a" line={1} />
  <Cyl p={[0, 0.12, -3.4]} rt={2.1} rb={2.1} h={0.08} color="#e86a2a" line={1} />
  <Box p={[0, 0.1, -10.6]} s={[16, 0.12, 0.35]} color="#f5f7fa" line={0} />
  {[3.2, 5.6, 8.0].map((y, i) => (
    <group key={i}>
      <Box p={[0, y, -12.6 - i * 0.7]} s={[30, 1.9, 0.5]} color={["#24344d", "#1e2c42", "#18243a"][i]} line={1} />
      {[-12, -9, -6, -3, 0, 3, 6, 9, 12].map((x, j) => (
        <Ball key={j} p={[x + Math.sin(t * 3 + j * 1.7 + i) * 0.12, y + 0.45 + Math.abs(Math.sin(t * 4 + j + i * 2)) * 0.22, -12.2 - i * 0.7]} r={0.42} color={["#e86a2a", "#1d4a7a", "#f5f7fa", "#c8102e", "#ffd36a"][ (j + i) % 5 ]} />
      ))}
    </group>
  ))}
  <Box p={[0, 11.5, -14.2]} s={[34, 4.5, 0.4]} color={wall} line={0} />
  {[-8, 8].map((x, i) => <group key={i}><SpotCone p={[x, 12.5, -8]} h={11} r={4.2} color="#fff2c0" o={0.13} /><Glow p={[x, 12.4, -8]} r={1.6} color="#ffe9c4" o={0.55} /></group>)}
</>);
/* Hoop hero: stanchion, glass board, rim, net strands */
const Hoop: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 2.2, -1.5]} s={[1.1, 4.4, 1.1]} color="#24344d" line={2} />
    <Box p={[0, 5.1, -0.9]} s={[0.5, 0.5, 1.6]} color="#3a4458" line={1} />
    <Box p={[0, 5.6, 0]} s={[4.6, 2.9, 0.18]} color="#cfe8ff" line={2} opacity={0.92} />
    <Box p={[0, 5.35, 0.14]} s={[1.9, 1.4, 0.06]} color="#e86a2a" line={1} />
    <Box p={[0, 5.35, 0.2]} s={[1.55, 1.05, 0.05]} color="#cfe8ff" line={0} />
    <Cyl p={[0, 4.62, 0.85]} rt={0.78} rb={0.78} h={0.14} color="#c8102e" line={1} />
    <Cyl p={[0, 4.62, 0.85]} rt={0.6} rb={0.6} h={0.16} color="#141c30" line={0} />
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const a = (i / 6) * Math.PI * 2;
      return <Cyl key={i} p={[Math.cos(a) * 0.55, 4.05, 0.85 + Math.sin(a) * 0.55]} rt={0.045} rb={0.045} h={1.05} color="#f5f7fa" line={0} rot={[Math.sin(a) * 0.22, 0, -Math.cos(a) * 0.22]} />;
    })}
  </group>
);
/* Basketball hero with seams */
const Bball: React.FC<{ p: V3; r?: number; spin?: number }> = ({ p, r = 1, spin = 0 }) => (
  <group position={p} rotation={[spin, spin * 0.6, 0]}>
    <Ball p={[0, 0, 0]} r={r} color="#e86a2a" />
    <Cyl p={[0, 0, 0]} rt={r * 1.01} rb={r * 1.01} h={r * 0.09} color="#7a3a10" line={0} />
    <Cyl p={[0, 0, 0]} rt={r * 1.01} rb={r * 1.01} h={r * 0.09} color="#7a3a10" line={0} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 0, 0]} rt={r * 1.01} rb={r * 1.01} h={r * 0.09} color="#7a3a10" line={0} rot={[0, 0, Math.PI / 2]} />
  </group>
);
/* S1 0-6.26 HOOK frame1 41 POINTS + WEMBANYAMA giant, tall shooter + hoop + ball arc */
const K1: Key[] = [{ t: 0, pos: [0, 4.8, 16.6], look: [0, 5.0, -6], fov: 60 }, { t: 6.26, pos: [-1.2, 4.4, 13.6], look: [0, 5.0, -6], fov: 57 }];
const S1 = ({ t, f }: Ctx) => {
  const arc = seg(t, 3.6, 5.6);
  const bx = lerp(-3.4, 3.4, arc), by = 6.4 + Math.sin(arc * Math.PI) * 2.6 - arc * 1.4;
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [4.95, 0.09]]} /><Lights warm="#ffe9c4" /><Arena t={t} />
    <Hoop p={[3.4, 0.4, -7.4]} s={1.15} />
    <Person p={[-3.4, 0, -4.6]} h={5.4} look={tall} f={f} pose={{ mood: "joy", arms: "up", lookX: 0.5 }} />
    <Person p={[6.6, 0, -4.2]} h={4.0} look={orange} f={f} pose={{ mood: "shock", arms: "head", lookX: -0.5, nerv: 0.4 }} />
    <Bball p={[bx, by, -5.6]} r={0.95} spin={t * 3} />
    <Bball p={[-6.4, 1.0 + Math.abs(Math.sin(t * 4)) * 0.8, -3.6]} r={0.85} spin={t * 2} />
    <Glow p={[0, 5.2, -6.4]} r={5} color="#ff9a3a" o={0.3} />
    <Board p={[0, 12.9, -10.6]} w={13.8} bg="#140f08" frame="#ff9a3a" lines={[{ t: "41 POINTS", s: 150, c: "#ffd36a" }, { t: "WEMBANYAMA", s: 104, c: "#f5f7fa" }]} />
  </>);
};
/* S2 6.26-10.28 first meeting since Finals, New York ties it late */
const K2: Key[] = [{ t: 6.26, pos: [1.4, 4.8, 17.6], look: [0, 5.0, -6], fov: 60 }, { t: 10.28, pos: [0, 4.4, 14.6], look: [0, 5.0, -6], fov: 57 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 9.5, 10.0, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[6.4, 0.08], [9.6, 0.11]]} /><Lights warm="#cfe8ff" /><Arena t={t} wall="#101c2e" />
    <Hoop p={[-3.8, 0.4, -7.6]} s={1.05} />
    <Person p={[2.8, 0, -4.6]} h={4.6} look={orange} f={f} pose={{ mood: "joy", arms: "up", lookX: -0.4 }} />
    <Person p={[-0.4, 0, -4.2]} h={5.2} look={tall} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [1, 0.3], lookX: 0.4 }} />
    <Bball p={[1.6, 1.0 + Math.abs(Math.sin(t * 5)) * 1.1, -3.8]} r={0.9} spin={t * 4} />
    <Glow p={[0, 5.2, -6.4]} r={4.8} color="#8ae8ff" o={0.28} />
    <Board p={[0, 12.9, -10.6]} w={13.8} bg="#0c1622" frame="#8ae8ff" lines={[{ t: "FIRST MEETING", s: 104, c: "#f5f7fa" }, { t: "SINCE THE FINALS", s: 84, c: "#8ae8ff" }]} />
    {bK > 0.02 ? <group position={[0, 9.7, -7.2]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[11.6, 1.15]} text="NEW YORK TIES IT LATE" bg="#2a1408" fg="#ffd36a" size={140} frame="#ff9a3a" /></group> : null}
  </>);
};
/* S3 10.28-17.30 PAYOFF middle: 18 in fourth, four-point play 1:03, Towns 6th foul */
const K3: Key[] = [{ t: 10.28, pos: [-1.6, 4.8, 17.8], look: [0, 5.0, -6], fov: 60 }, { t: 17.3, pos: [0.6, 4.3, 14.2], look: [0, 5.0, -6], fov: 56 }];
const S3 = ({ t, f }: Ctx) => {
  const arc = seg(t, 12.9, 14.6);
  const bx = lerp(-3.6, 3.6, arc), by = 6.8 + Math.sin(arc * Math.PI) * 2.8 - arc * 1.6;
  const bK = seg(t, 13.4, 13.9, Easing.out(Easing.back(1.8)));
  const foulK = seg(t, 16.3, 16.8, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[11.55, 0.1], [13.55, 0.12], [16.85, 0.1]]} /><Lights warm="#ffe9c4" /><Arena t={t} />
    <Hoop p={[3.6, 0.4, -7.4]} s={1.2} />
    <Person p={[-3.6, 0, -4.6]} h={5.4} look={tall} f={f} pose={{ mood: "joy", arms: "up", lookX: 0.5 }} />
    <Person p={[-1.2, 0, -4.0]} h={4.4} look={blue} f={f} pose={{ mood: "worry", arms: "head", lookX: 0.4, nerv: 0.5 }} />
    <Bball p={[bx, by, -5.6]} r={1.0} spin={t * 3.5} />
    <Glow p={[0, 5.4, -6.4]} r={5.2} color="#ffd36a" o={0.32} />
    <Board p={[0, 12.9, -10.6]} w={13.8} bg="#140f08" frame="#ffd36a" lines={[{ t: "18 IN THE FOURTH", s: 104, c: "#ffd36a" }, { t: "SPURS 93 - KNICKS 91", s: 80, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 9.7, -7.2]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 1.15]} text="FOUR-POINT PLAY - 1:03 LEFT" bg="#2a0e14" fg="#ffd36a" size={135} frame="#ff5a4a" /></group> : null}
    {foulK > 0.02 ? <group position={[-0.8, 8.25, -7.2]} scale={[foulK, foulK, 1]}><Sign p={[0, 0, 0]} s={[11.8, 1.05]} text="TOWNS FOULS OUT - SIXTH FOUL" bg="#101828" fg="#8ae8ff" size={130} frame="#8ae8ff" /></group> : null}
  </>);
};
/* S4 17.30-22.85 thirteen rebounds, 27-6 best record */
const K4: Key[] = [{ t: 17.3, pos: [1.6, 4.8, 17.6], look: [0, 5.0, -6], fov: 60 }, { t: 22.85, pos: [0, 4.4, 14.6], look: [0, 5.0, -6], fov: 57 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 20.2, 20.7, Easing.out(Easing.back(1.8)));
  const jump = Math.abs(Math.sin((t - 17.3) * 1.6)) * 1.1;
  return (<>
    <Cam t={t} keys={K4} impacts={[[17.85, 0.1], [20.35, 0.1]]} /><Lights warm="#ffe9c4" /><Arena t={t} wall="#14263a" />
    <Hoop p={[0, 0.4, -8.2]} s={1.25} />
    <group position={[0, jump, 0]}><Person p={[0, 0, -4.8]} h={5.4} look={tall} f={f} pose={{ mood: "joy", arms: "up", lookX: 0 }} /></group>
    <Person p={[-5.6, 0, -4.2]} h={4.0} look={orange} f={f} pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Person p={[5.6, 0, -4.2]} h={4.0} look={fan} f={f} pose={{ mood: "joy", arms: "up", lookX: -0.5 }} />
    <Bball p={[0, 7.6 + jump, -5.2]} r={1.05} spin={t * 2.5} />
    <Glow p={[0, 5.4, -6.4]} r={5} color="#38d9a9" o={0.28} />
    <Board p={[0, 12.9, -10.6]} w={13.8} bg="#0c1c16" frame="#38d9a9" lines={[{ t: "13 REBOUNDS", s: 118, c: "#f5f7fa" }, { t: "AND COUNTING", s: 76, c: "#38d9a9" }]} />
    {bK > 0.02 ? <group position={[0, 9.7, -7.2]} scale={[bK, bK, 1]}><Sign p={[0, 0, 0]} s={[12.4, 1.15]} text="27-6 - BEST RECORD IN THE NBA" bg="#140f08" fg="#ffd36a" size={135} frame="#ffd36a" /></group> : null}
  </>);
};
/* S5 22.85-28.47 fifth player ever, multiple 40-point Christmas games + TDN */
const K5: Key[] = [{ t: 22.85, pos: [0, 4.8, 18], look: [0, 5.0, -6], fov: 60 }, { t: 28.47, pos: [0, 4.3, 14.4], look: [0, 5.0, -6], fov: 56 }];
const S5 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 27.2, 27.6, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[23.9, 0.11], [25.55, 0.1], [27.4, 0.08]]} /><Lights warm="#ffe9c4" /><Arena t={t} />
    <Hoop p={[-4.2, 0.4, -7.8]} s={1.1} />
    <Person p={[2.6, 0, -4.6]} h={5.4} look={tall} f={f} pose={{ mood: "joy", arms: "up", lookX: -0.3 }} />
    <Person p={[6.4, 0, -4.2]} h={4.0} look={fan} f={f} pose={{ mood: "joy", arms: "up", lookX: -0.5 }} />
    {[-6.2, -3.4, 5.8].map((x, i) => <Bball key={i} p={[x, 1.0 + Math.abs(Math.sin(t * 4 + i * 1.4)) * 0.9, -3.8]} r={0.85} spin={t * 3 + i} />)}
    <CanvasPlane p={[-1.4, 7.4, -6.0]} s={[2.6, 2.6]} px={[220, 220]} draw={(c, W, H) => { c.fillStyle = "#ffd36a"; c.font = "900 190px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("5", W / 2, H / 2 + 6); }} />
    <Glow p={[0, 5.4, -6.4]} r={5.2} color="#ffd36a" o={0.32} />
    <Board p={[0, 12.9, -10.6]} w={13.8} bg="#140f08" frame="#ffd36a" lines={[{ t: "FIFTH PLAYER EVER", s: 100, c: "#ffd36a" }, { t: "MULTIPLE 40-PT CHRISTMAS GAMES", s: 62, c: "#f5f7fa" }]} />
    {brandK > 0.02 ? <group position={[0, 9.7, -7.2]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={120} frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 6.26, 10.28, 17.3, 22.85, 28.47];
export const FbV183: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#140f08">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c1622" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#140f08" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#0c1c16" trans="whip">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#140f08" trans="zoom">{(c) => <S5 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,200,110,.06)" />
    <Captions />
  </AbsoluteFill>);
};
