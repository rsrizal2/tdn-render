// FB #184 — 48 Hours of Peace: Then Kyiv Was Struck Again (Christmas truce ended 25 Dec 2026)
// Sources CNN/Reuters, USA Today/AP, The Times 25-26 Dec 2026. Casualty/infrastructure figures
// Ukrainian officials; Russian MoD claim attributed; North-Korean-missile claim Zelenskyy's (caption only).
// Sober war story: no gore, no explosion depiction, generic residents, no likenesses/logos.
// 720x1280 30fps, 950 frames, 31.66s.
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
const resident: Look = { skin: "#e8b88a", body: "#2a4a7a", outfit: "shirt", shirt: "#2a4a7a", hair: "short", hairColor: "#2a1a12", shoe: "#14141c" };
const worker: Look = { skin: "#c98a5a", body: "#e86a2a", outfit: "shirt", shirt: "#e86a2a", hair: "short", hairColor: "#14141c", shoe: "#14141c" };
const elder: Look = { skin: "#f2c894", body: "#5a3a6a", outfit: "shirt", shirt: "#5a3a6a", hair: "short", hairColor: "#c9c9d4", shoe: "#14141c" };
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#8ae8ff" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { let s = l.s ?? 92; c.font = `900 ${s}px Inter, Arial`; const tw = c.measureText(l.t).width; if (tw > W - 48) { s = Math.floor(s * (W - 48) / tw); c.font = `900 ${s}px Inter, Arial`; } c.fillStyle = l.c ?? "#f5f7fa"; c.fillText(l.t, W / 2, y + (l.s ?? 92) / 2); y += l.s ?? 92; }
  }} />
);
/* Falling snow, deterministic */
const Snow: React.FC<{ t: number }> = ({ t }) => (<>
  {Array.from({ length: 36 }, (_, i) => {
    const x = -11 + ((i * 37) % 22) + Math.sin(t * 0.7 + i * 1.7) * 0.5;
    const y = 11 - ((t * (0.55 + (i % 5) * 0.09) + i * 1.31) % 11.5);
    return <Ball key={i} p={[x, y, -3.5 - (i % 4)]} r={0.07 + (i % 3) * 0.03} color="#ffffff" />;
  })}
</>);
/* Apartment hero block: panel facade, window grid (lit share = litK), snow roof, balconies */
const Apt: React.FC<{ p: V3; w?: number; h?: number; litK?: number; tone?: string }> = ({ p, w = 9, h = 8.6, litK = 0.55, tone = "#3a4a63" }) => (
  <group position={p}>
    <Box p={[0, h / 2, 0]} s={[w, h, 1.6]} color={tone} line={2} />
    <Box p={[0, h + 0.22, 0]} s={[w + 0.5, 0.45, 2.0]} color="#e8f2fa" line={1} />
    {Array.from({ length: 5 }, (_, r) => Array.from({ length: 6 }, (_, c) => {
      const lit = ((r * 6 + c) * 37 % 10) / 10 < litK;
      return <Box key={`${r}-${c}`} p={[-w / 2 + 1.05 + c * ((w - 2.1) / 5), 1.25 + r * ((h - 2.0) / 4), 0.85]} s={[0.85, 1.05, 0.08]} color={lit ? "#ffd36a" : "#141e2e"} line={0} />;
    }))}
    {[-w / 4, w / 4].map((x, i) => <Box key={i} p={[x, 0.55, 0.95]} s={[1.3, 1.1, 0.3]} color="#24344d" line={1} />)}
  </group>
);
/* Winter city depth: snow street, background blocks, streetlights, bare trees */
const City: React.FC<{ t: number; litK?: number }> = ({ t, litK = 0.4 }) => (<>
  <Floor kind="tile" a="#dfeaf4" b="#c9d9e8" unit={2.4} w={60} d={52} />
  <Box p={[0, 0.07, -3.2]} s={[30, 0.12, 2.6]} color="#8aa4ba" line={0} />
  <Apt p={[-10.5, 0, -13]} w={8} h={9.5} litK={litK} tone="#2c3c55" />
  <Apt p={[10.5, 0, -13.5]} w={8.5} h={10.5} litK={litK} tone="#33465f" />
  <Apt p={[0, 0, -17]} w={11} h={12} litK={litK * 0.8} tone="#26354c" />
  {[-7.5, 7.5].map((x, i) => (
    <group key={i}>
      <Cyl p={[x, 2.6, -4.6]} rt={0.09} rb={0.12} h={5.2} color="#24344d" line={0} />
      <Glow p={[x, 5.35, -4.6]} r={1.15} color="#ffe9c4" o={0.5} />
      <Ball p={[x, 5.35, -4.6]} r={0.24} color="#fff2c0" />
    </group>
  ))}
  {[-5.8, 5.9].map((x, i) => (
    <group key={`tr${i}`} position={[x, 0, -4.2]}>
      <Cyl p={[0, 1.1, 0]} rt={0.14} rb={0.22} h={2.2} color="#3a2c20" line={0} />
      {[0, 1, 2].map((j) => <Cyl key={j} p={[(j - 1) * 0.55, 2.7 + j * 0.28, 0]} rt={0.05} rb={0.08} h={1.5} color="#3a2c20" line={0} rot={[0, 0, (j - 1) * 0.6]} />)}
    </group>
  ))}
  <Snow t={t} />
</>);
/* Heat/power plant hero: cooling towers, chimney, turbine hall, pipes */
const Plant: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[-3.4, 3.1, 0]} rt={1.7} rb={2.5} h={6.2} color="#7a8aa0" line={2} />
    <Cyl p={[-3.4, 6.35, 0]} rt={1.78} rb={1.78} h={0.35} color="#e8f2fa" line={1} />
    <Cyl p={[2.9, 4.4, -0.6]} rt={0.55} rb={0.85} h={8.8} color="#b0563a" line={2} />
    {[6.4, 7.5, 8.6].map((y, i) => <Cyl key={i} p={[2.9, y, -0.6]} rt={0.62 - i * 0.04} rb={0.62 - i * 0.04} h={0.42} color="#f5f7fa" line={0} />)}
    <Box p={[0.4, 1.7, 0.9]} s={[6.4, 3.4, 2.2]} color="#3a4a63" line={2} />
    {[-2.2, -0.8, 0.6, 2.0].map((x, i) => <Box key={i} p={[x + 0.4, 2.2, 2.05]} s={[0.95, 1.3, 0.08]} color={i % 2 ? "#ffd36a" : "#8ae8ff"} line={0} />)}
    <Cyl p={[-1.2, 0.55, 1.6]} rt={0.34} rb={0.34} h={5.6} color="#c9a227" line={1} rot={[0, 0, Math.PI / 2]} />
    {[0, 1, 2].map((i) => {
      const k = (t * 0.16 + i / 3) % 1;
      return <Ball key={`st${i}`} p={[-3.4 + k * 1.6, 6.9 + k * 2.6, 0]} r={0.55 + k * 0.9} color="#dfeaf4" />;
    })}
  </group>
);
/* Distant drone silhouette (small, sober — no strike depiction) */
const Drone: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={p} scale={[s, s, s]}>
    <Box p={[0, 0, 0]} s={[1.15, 0.3, 0.55]} color="#1c2636" line={1} />
    <Box p={[0.75, 0, 0]} s={[0.45, 0.16, 0.16]} color="#1c2636" line={0} />
    {[-0.45, 0.45].map((x, i) => <Cyl key={i} p={[x, 0.26, 0]} rt={0.42} rb={0.42} h={0.05} color="#33465f" line={0} rot={[0, t * 9 + i, 0]} />)}
    <Ball p={[-0.62, -0.05, 0]} r={0.11} color="#ff5a4a" />
  </group>
);
/* S1 0-6.31 HOOK frame1 48 HOURS OF PEACE / KYIV, lit apartment hero, truce-ends sign */
const K1: Key[] = [{ t: 0, pos: [0, 4.9, 16.8], look: [0, 5.1, -6], fov: 60 }, { t: 6.31, pos: [-1.3, 4.5, 13.8], look: [0, 5.1, -6], fov: 57 }];
const S1 = ({ t, f }: Ctx) => {
  const signK = seg(t, 4.45, 4.95, Easing.out(Easing.back(1.7)));
  const litK = lerp(0.75, 0.32, seg(t, 4.5, 6.1));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.08, 0.07], [4.55, 0.08]]} /><Lights warm="#cfe8ff" /><City t={t} litK={0.45} />
    <Apt p={[0, 0, -7.6]} w={10.5} h={9.2} litK={litK} />
    <Person p={[-3.6, 0, -3.9]} h={3.9} look={resident} f={f} pose={{ mood: "worry", arms: "point", armK: 0.7, armR: [1, 0.35], lookX: 0.4 }} />
    <Person p={[3.8, 0, -4.1]} h={3.7} look={elder} f={f} pose={{ mood: "worry", arms: "head", lookX: -0.4 }} />
    <Glow p={[0, 5.4, -6.2]} r={5} color="#8ae8ff" o={0.26} />
    <Board p={[0, 12.9, -10.6]} w={13.8} bg="#0c1622" frame="#8ae8ff" lines={[{ t: "48 HOURS OF PEACE", s: 112, c: "#f5f7fa" }, { t: "KYIV", s: 132, c: "#ffd36a" }]} />
    {signK > 0.02 ? <group position={[0, 9.75, -7.0]} scale={[signK, signK, 1]}><Sign p={[0, 0, 0]} s={[12.6, 1.15]} text="TRUCE ENDED - RUSSIA STRUCK KYIV" bg="#2a0e14" fg="#ffd36a" size={125} frame="#ff5a4a" /></group> : null}
  </>);
};
/* S2 6.31-13.44 Ukraine says 11 ballistic + 73 drones, power/heating/water plant */
const K2: Key[] = [{ t: 6.31, pos: [1.5, 4.9, 17.6], look: [0, 5.1, -6], fov: 60 }, { t: 13.44, pos: [0, 4.5, 14.2], look: [0, 5.1, -6], fov: 57 }];
const S2 = ({ t, f }: Ctx) => {
  const signK = seg(t, 10.3, 10.8, Easing.out(Easing.back(1.7)));
  const drift = (t - 6.31) * 0.55;
  return (<>
    <Cam t={t} keys={K2} impacts={[[6.45, 0.07], [7.1, 0.08], [10.35, 0.07]]} /><Lights warm="#ffe9c4" /><City t={t} litK={0.3} />
    <Plant p={[0, 0, -7.8]} s={1.12} t={t} />
    <Drone p={[-6.5 + drift, 8.6, -6.4]} s={0.9} t={t} />
    <Drone p={[5.8 - drift * 0.7, 9.6, -7.2]} s={0.75} t={t} />
    <Person p={[-4.4, 0, -3.9]} h={3.9} look={worker} f={f} pose={{ mood: "worry", arms: "point", armK: 0.8, armR: [1, 0.4], lookX: 0.4 }} />
    <Glow p={[0, 5.4, -6.2]} r={5} color="#ffd36a" o={0.24} />
    <Board p={[0, 12.9, -10.6]} w={13.8} bg="#140f08" frame="#ffd36a" lines={[{ t: "11 BALLISTIC MISSILES", s: 96, c: "#ffd36a" }, { t: "73 DRONES - UKRAINE SAYS", s: 88, c: "#f5f7fa" }]} />
    {signK > 0.02 ? <group position={[0, 10.15, -7.0]} scale={[signK, signK, 1]}><Sign p={[0, 0, 0]} s={[12.8, 1.15]} text="POWER - HEATING - WATER HIT" bg="#101828" fg="#8ae8ff" size={135} frame="#8ae8ff" /></group> : null}
  </>);
};
/* S3 13.44-23.62 PAYOFF middle: 1 killed, 13 hospitalized; water cut, 3,000 buildings no heating */
const K3: Key[] = [{ t: 13.44, pos: [-1.6, 4.9, 17.8], look: [0, 5.1, -6], fov: 60 }, { t: 23.62, pos: [0.7, 4.4, 14.0], look: [0, 5.1, -6], fov: 56 }];
const S3 = ({ t, f }: Ctx) => {
  const heatK = seg(t, 19.9, 20.4, Easing.out(Easing.back(1.7)));
  const litK = lerp(0.4, 0.14, seg(t, 17.4, 22.5));
  return (<>
    <Cam t={t} keys={K3} impacts={[[13.55, 0.07], [17.5, 0.07], [20.0, 0.08]]} /><Lights warm="#cfe8ff" /><City t={t} litK={0.22} />
    <Apt p={[0, 0, -7.6]} w={10.5} h={9.2} litK={litK} tone="#33465f" />
    <Person p={[-3.8, 0, -3.9]} h={3.9} look={resident} f={f} pose={{ mood: "worry", arms: "head", lookX: 0.3 }} />
    <Person p={[3.9, 0, -4.1]} h={3.7} look={elder} f={f} pose={{ mood: "worry", arms: "point", armK: 0.6, armR: [-1, 0.3], lookX: -0.4 }} />
    <Glow p={[-3.8, 2.6, -3.4]} r={1.3} color="#ffd36a" o={0.4} />
    <Board p={[0, 12.9, -10.6]} w={13.8} bg="#0c1622" frame="#8ae8ff" lines={[{ t: "1 KILLED IN KYIV", s: 108, c: "#f5f7fa" }, { t: "13 HOSPITALIZED - OFFICIALS", s: 84, c: "#8ae8ff" }]} />
    {heatK > 0.02 ? <group position={[0, 9.75, -7.0]} scale={[heatK, heatK, 1]}><Sign p={[0, 0, 0]} s={[12.8, 1.15]} text="3,000 BUILDINGS WITHOUT HEATING" bg="#101828" fg="#ffd36a" size={125} frame="#ffd36a" /></group> : null}
  </>);
};
/* S4 23.62-27.35 Russia said plant supplied military (attributed) */
const K4: Key[] = [{ t: 23.62, pos: [1.6, 4.9, 17.4], look: [0, 5.1, -6], fov: 60 }, { t: 27.35, pos: [0, 4.5, 14.6], look: [0, 5.1, -6], fov: 57 }];
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K4} impacts={[[23.75, 0.07]]} /><Lights warm="#ffe9c4" /><City t={t} litK={0.25} />
  <Plant p={[0.6, 0, -7.8]} s={1.18} t={t} />
  <Person p={[-4.6, 0, -3.9]} h={3.9} look={worker} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [1, 0.35], lookX: 0.4 }} />
  <Glow p={[0, 5.4, -6.2]} r={5} color="#ff9a3a" o={0.22} />
  <Board p={[0, 12.9, -10.6]} w={13.8} bg="#140f08" frame="#ff9a3a" lines={[{ t: "RUSSIA SAID:", s: 104, c: "#f5f7fa" }, { t: "PLANT SUPPLIED THE MILITARY", s: 84, c: "#ffd36a" }]} />
</>);
/* S5 27.35-31.66 Kyiv warns more strikes may come before New Year truce + TDN */
const K5: Key[] = [{ t: 27.35, pos: [0, 4.9, 17.8], look: [0, 5.1, -6], fov: 60 }, { t: 31.66, pos: [0, 4.4, 14.2], look: [0, 5.1, -6], fov: 56 }];
const S5 = ({ t, f }: Ctx) => {
  const brandK = seg(t, 30.55, 30.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[27.5, 0.07], [28.65, 0.07]]} /><Lights warm="#cfe8ff" /><City t={t} litK={0.3} />
    <Apt p={[0, 0, -7.6]} w={10.5} h={9.2} litK={0.3} />
    <Drone p={[-7 + (t - 27.35) * 1.1, 9.2, -6.6]} s={0.8} t={t} />
    <Person p={[-3.6, 0, -3.9]} h={3.9} look={resident} f={f} pose={{ mood: "worry", arms: "point", armK: 0.75, armR: [1, 0.4], lookX: 0.4 }} />
    <Person p={[3.8, 0, -4.1]} h={3.7} look={elder} f={f} pose={{ mood: "worry", arms: "head", lookX: -0.4 }} />
    <Glow p={[0, 5.4, -6.2]} r={5} color="#8ae8ff" o={0.26} />
    <Board p={[0, 12.9, -10.6]} w={13.8} bg="#0c1622" frame="#8ae8ff" lines={[{ t: "MORE STRIKES MAY COME", s: 100, c: "#ffd36a" }, { t: "BEFORE THE NEW YEAR TRUCE", s: 80, c: "#f5f7fa" }]} />
    {brandK > 0.02 ? <group position={[0, 9.75, -7.0]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={120} frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 6.31, 13.44, 23.62, 27.35, 31.66];
export const FbV184: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0c1622">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#140f08" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#0c1622" trans="ghost">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#140f08" trans="whip">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#0c1622" trans="zoom">{(c) => <S5 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(160,200,255,.05)" />
    <Captions />
  </AbsoluteFill>);
};
