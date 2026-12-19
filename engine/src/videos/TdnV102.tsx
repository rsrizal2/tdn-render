// TDN v102 — 425 MONTHS: Mangione not life federal, NY murder trial Feb 2027.
// Federal: 425 months (35y5m) 18 Dec 2026, Judge Garnett, guilty plea Aug 2026
// two federal stalking counts; prosecutors life, defense <=25y; "assassination,
// not terrorism"; apologized, "certainly not a hero". NY state: second-degree
// murder/weapons/forgery, pleaded NOT GUILTY, trial 9 Feb 2027, 25-to-life if
// convicted. Sober, no glorification. Sources: Le Monde 19 Dec 2026; NY Post
// 18 Dec 2026. Verified 20 Dec 2026. 9:16 720x1280 30fps, 1940 frames (64.64s).
// CUTS=[0,6.68,17.44,29.98,40.71,54.94,64.64]
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const judge: Look = { skin: "#f2c894", body: "#1d2f6e", outfit: "suit", tie: "#ffd36a", hair: "short", hairColor: "#f0f0f0", shoe: "#0c0c12" };
const teen: Look = { skin: "#d9a06a", body: "#111118", outfit: "shirt", hair: "short", hairColor: "#23232e", shoe: "#1b1b2a" };
const exec: Look = { skin: "#e8b98d", body: "#1c4e54", outfit: "suit", tie: "#25f4ee", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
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
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#ffd36a" }) => (
  <CanvasPlane p={p} s={[w, w * 0.36]} px={[1024, 369]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const Stamp: React.FC<{ p: V3; w: number; text: string; color?: string }> = ({ p, w, text, color = "#e5233a" }) => (
  <group position={p} rotation={[0, 0, -0.14]}>
    <CanvasPlane p={[0, 0, 0]} s={[w, w * 0.3]} px={[1024, 307]} draw={(c, W, H) => {
      c.clearRect(0, 0, W, H); c.strokeStyle = color; c.lineWidth = 16; c.strokeRect(14, 14, W - 28, H - 28);
      c.fillStyle = color; c.textAlign = "center"; c.textBaseline = "middle";
      let fs = 118; c.font = `900 ${fs}px Inter, Arial`;
      while (c.measureText(text).width > W - 110 && fs > 30) { fs -= 6; c.font = `900 ${fs}px Inter, Arial`; }
      c.fillText(text, W / 2, H / 2 + 4);
    }} />
  </group>
);
/* giant phone with endlessly scrolling video tiles (offset from t, deterministic) */
const Backdrop: React.FC<{ wall: string; floorA: string; floorB: string; glow: string }> = ({ wall, floorA, floorB, glow }) => (<>
  <Floor kind="tile" a={floorA} b={floorB} unit={2.6} w={60} d={52} />
  <Box p={[0, 5.8, -10.4]} s={[27, 11.6, 0.4]} color={wall} line={0} />
  <Glow p={[0, 8.5, -9.5]} r={4.2} color={glow} o={0.28} />
</>);
const cam = (a: number, b: number): Key[] => [
  { t: a, pos: [0, 4.6, 15.8], look: [0, 3.9, -6], fov: 60 },
  { t: b, pos: [0, 4.3, 13.6], look: [0, 3.9, -6], fov: 57 },
];


const mangione: Look = { skin: "#e8b98d", body: "#23232e", outfit: "suit", tie: "#5a5a6e", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const judgeL: Look = { skin: "#f2c894", body: "#14141c", outfit: "suit", tie: "#ffd36a", hair: "short", hairColor: "#e8e0d0", shoe: "#0c0c12" };
const pros: Look = { skin: "#d9a06a", body: "#1d2f6e", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#23232e", shoe: "#0c0c12" };
const defense: Look = { skin: "#f2c894", body: "#24503a", outfit: "suit", tie: "#8affc1", hair: "short", hairColor: "#5a3a1a", shoe: "#0c0c12" };
const bench = () => (<>
  <Box p={[0,1.6,-6.2]} s={[9.5,3.2,1.2]} color="#4a3220" line={2} />
  <Box p={[0,3.35,-6.2]} s={[10.2,0.35,1.5]} color="#6e4a2a" line={1} />
  <Box p={[-7.5,4.2,-8.8]} s={[0.35,8.4,0.35]} color="#c9b896" line={1} />
  <Box p={[7.5,4.2,-8.8]} s={[0.35,8.4,0.35]} color="#c9b896" line={1} />
</>);
const calendar = (label:string) => (<>
  <Box p={[0,4.6,-6.4]} s={[6.8,6.2,0.35]} color="#f5f7fa" line={2} />
  <Box p={[0,7.1,-6.15]} s={[6.8,1.2,0.12]} color="#e5233a" line={0} />
  <Sign p={[0,4.4,-6.0]} s={[6.2,1.6]} text={label} bg="#ffffff" fg="#101828" size={150} frame="#101828" />
</>);

/* S1 0-6.68 HOOK */
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0, 0.35, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 3.2, 3.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(0, 6.68)} impacts={[[0.15, 0.1], [3.3, 0.09]]} />
    <Lights warm="#ffe9c9" />
    <Backdrop wall="#2a2a3e" floorA="#2e2e42" floorB="#222232" glow="#ffd36a" />
    {bench()}
    <Person p={[0, 0, -2.2]} h={4.0} look={mangione} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.3 }} />
    <Person p={[-5.2, 0, -2.8]} h={3.85} look={pros} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[5.2, 0, -2.8]} h={3.85} look={defense} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <group position={[0, 13.6, -11]} scale={[Math.max(bK, 0.01), Math.max(bK, 0.01), 1]}>
      <Board p={[0, 0, 0]} w={13.4} bg="#0b0b18" frame="#ffd36a" lines={[{ t: "425 MONTHS", s: 130, c: "#ffd36a" }, { t: "MANGIONE — NOT LIFE", s: 72, c: "#ffffff" }]} />
    </group>
    {sK > 0.02 ? <group position={[0, 9.9, -10.2]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={12.6} text="BUT NOT OVER" /></group> : null}
  </>);
};
/* S2 6.68-17.44 sentence */
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 6.9, 7.45, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 11.6, 12.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(6.68, 17.44)} impacts={[[7.0, 0.08], [11.7, 0.08]]} />
    <Lights warm="#c9d9ff" />
    <Backdrop wall="#1c2a4a" floorA="#1e2e52" floorB="#16223e" glow="#8ae8ff" />
    {bench()}
    <Person p={[0, 3.5, -6.6]} h={3.6} look={judgeL} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, armR: [0.9, 0.2] }} />
    <Person p={[-4.8, 0, -2.4]} h={3.9} look={mangione} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, nerv: 0.3 }} />
    <Person p={[4.8, 0, -2.4]} h={3.85} look={defense} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    {t < 11.6 ? <group position={[0, 13.6, -11]} scale={[Math.max(bK,0.01), Math.max(bK,0.01), 1]}><Board p={[0,0,0]} w={13.0} bg="#0d1b3e" frame="#8ae8ff" lines={[{ t: "35 YEARS, 5 MONTHS", s: 84, c: "#8ae8ff" }, { t: "FEDERAL SENTENCE — FRIDAY", s: 52, c: "#ffffff" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 13.4, -11]} scale={[sK, sK, 1]}><Board p={[0,0,0]} w={13.0} bg="#0d1b3e" frame="#ffd36a" lines={[{ t: "BRIAN THOMPSON", s: 84, c: "#ffd36a" }, { t: "UNITEDHEALTHCARE CHIEF — DEC 2024", s: 44, c: "#ffffff" }]} /></group> : null}
  </>);
};
/* S3 17.44-29.98 life vs 25, neither, assassination not terrorism */
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 17.6, 18.15, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 24.5, 25.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(17.44, 29.98)} impacts={[[17.7, 0.09], [24.6, 0.09]]} />
    <Lights warm="#ffd9a8" />
    <Backdrop wall="#3e2a2a" floorA="#3a2626" floorB="#2c1c1c" glow="#e5233a" />
    {bench()}
    <Person p={[-5.0, 0, -2.4]} h={3.95} look={pros} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
    <Person p={[5.0, 0, -2.4]} h={3.9} look={defense} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [-0.9, 0.5], lookX: -0.5 }} />
    <Person p={[0, 3.5, -6.6]} h={3.5} look={judgeL} f={f} pose={{ mood: "deadpan", arms: "down" }} />
    {t < 21.5 ? <group position={[0, 13.6, -11]} scale={[Math.max(bK,0.01), Math.max(bK,0.01), 1]}><Board p={[0,0,0]} w={13.2} bg="#2e0d18" frame="#e5233a" lines={[{ t: "PROSECUTORS: LIFE", s: 80, c: "#ff8a9a" }, { t: "DEFENSE: 25 YEARS MAX", s: 64, c: "#8affc1" }]} /></group> : null}
    {t >= 21.5 && t < 24.5 ? <Sign p={[0, 13.4, -11]} s={[12.4, 0.95]} text="JUDGE GARNETT CHOSE NEITHER" bg="#0b0b18" fg="#ffd36a" size={62} frame="#ffd36a" /> : null}
    {sK > 0.02 ? <group position={[0, 13.4, -11]} scale={[sK, sK, 1]}><Board p={[0,0,0]} w={13.2} bg="#0b0b18" frame="#ffd36a" lines={[{ t: "\"ASSASSINATION,\"", s: 84, c: "#ffd36a" }, { t: "NOT TERRORISM", s: 76, c: "#ffffff" }]} /></group> : null}
  </>);
};
/* S4 29.98-40.71 guilty plea, apology, not a hero, not end */
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 30.1, 30.65, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 35.2, 35.75, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 38.6, 39.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(29.98, 40.71)} impacts={[[30.2, 0.08], [38.7, 0.1]]} />
    <Lights warm="#c9fff6" />
    <Backdrop wall="#243a3a" floorA="#243a3a" floorB="#1a2c2c" glow="#25f4ee" />
    {bench()}
    <Person p={[0, 0, -2.2]} h={4.0} look={mangione} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.25 }} />
    <Plant p={[-9.2, 0, -3.6]} /><Plant p={[9.2, 0, -3.6]} />
    {t < 33.7 ? <group position={[0, 13.6, -11]} scale={[Math.max(bK,0.01), Math.max(bK,0.01), 1]}><Board p={[0,0,0]} w={13.0} bg="#0b2a30" frame="#25f4ee" lines={[{ t: "PLEADED GUILTY — AUGUST", s: 66, c: "#8ae8ff" }, { t: "2 FEDERAL STALKING COUNTS", s: 58, c: "#ffffff" }]} /></group> : null}
    {t >= 33.7 && t < 38.6 ? <group position={[0, 13.4, -11]} scale={[Math.max(sK,0.01), Math.max(sK,0.01), 1]}><Board p={[0,0,0]} w={13.0} bg="#0b2a30" frame="#ffd36a" lines={[{ t: "\"I AM CERTAINLY", s: 80, c: "#ffd36a" }, { t: "NOT A HERO\"", s: 88, c: "#ffffff" }]} /></group> : null}
    {qK > 0.02 ? <group position={[0, 12.8, -10.6]} scale={[qK, qK, 1]}><Stamp p={[0,0,0]} w={13.0} text="THIS DOES NOT END THE CASE" /></group> : null}
  </>);
};
/* S5 40.71-54.94 NY state second trial */
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 40.9, 41.45, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 46.7, 47.25, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 52.0, 52.55, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(40.71, 54.94)} impacts={[[41.0, 0.1], [47.0, 0.08], [52.1, 0.09]]} />
    <Lights warm="#ffe9c9" />
    <Backdrop wall="#4a2a1c" floorA="#42261a" floorB="#341c12" glow="#ffb36a" />
    {t >= 47.5 && t < 52.0 ? calendar("FEB 9, 2027") : bench()}
    <Person p={[-5.0, 0, -2.4]} h={3.95} look={pros} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [0.9, 0.5], lookX: 0.5 }} />
    <Person p={[5.0, 0, -2.4]} h={3.9} look={mangione} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.35 }} />
    {t < 46.7 ? <group position={[0, 13.6, -11]} scale={[Math.max(bK,0.01), Math.max(bK,0.01), 1]}><Board p={[0,0,0]} w={13.2} bg="#2e1808" frame="#ffb36a" lines={[{ t: "NEW YORK STATE: MURDER", s: 68, c: "#ffb36a" }, { t: "WEAPONS + FORGERY CHARGES", s: 54, c: "#ffffff" }]} /></group> : null}
    {t >= 46.7 && t < 52.0 ? <group position={[0, 13.6, -11]} scale={[Math.max(sK,0.01), Math.max(sK,0.01), 1]}><Board p={[0,0,0]} w={13.0} bg="#2e1808" frame="#8affc1" lines={[{ t: "PLEADED NOT GUILTY", s: 80, c: "#8affc1" }, { t: "SECOND TRIAL: FEB 9, 2027", s: 58, c: "#ffffff" }]} /></group> : null}
    {qK > 0.02 ? <group position={[0, 13.4, -11]} scale={[qK, qK, 1]}><Board p={[0,0,0]} w={13.2} bg="#2e0d18" frame="#e5233a" lines={[{ t: "IF CONVICTED:", s: 68, c: "#ffffff" }, { t: "25 YEARS TO LIFE", s: 92, c: "#ff8a9a" }]} /></group> : null}
  </>);
};
/* S6 54.94-64.64 payoff + brand */
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 57.0, 57.55, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 61.2, 61.75, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 63.5, 64.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(54.94, 64.64)} impacts={[[57.1, 0.08], [61.3, 0.1]]} />
    <Lights warm="#ffe9c9" />
    <Backdrop wall="#2a2a3e" floorA="#2e2e42" floorB="#222232" glow="#ffd36a" />
    {bench()}
    <Person p={[-4.8, 0, -2.4]} h={3.95} look={judgeL} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[4.8, 0, -2.4]} h={3.9} look={mangione} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.5, nerv: 0.3 }} />
    {t < 57.0 ? <Sign p={[0, 13.4, -11]} s={[12.4, 0.95]} text="FEDERAL COURT HAS SPOKEN" bg="#0b0b18" fg="#8ae8ff" size={66} frame="#25f4ee" /> : null}
    {t >= 57.0 && t < 61.2 ? <group position={[0, 13.4, -11]} scale={[Math.max(bK,0.01), Math.max(bK,0.01), 1]}><Board p={[0,0,0]} w={13.2} bg="#0b0b18" frame="#ffd36a" lines={[{ t: "A SECOND COURTROOM", s: 76, c: "#ffd36a" }, { t: "DECIDES WHAT COMES NEXT", s: 56, c: "#ffffff" }]} /></group> : null}
    {qK > 0.02 && t < 63.5 ? <group position={[0, 13.4, -11]} scale={[qK, qK, 1]}><Board p={[0,0,0]} w={13.2} bg="#0b0b18" frame="#e5233a" lines={[{ t: "425 MONTHS: ENOUGH,", s: 72, c: "#8affc1" }, { t: "OR SHOULD IT BE LIFE?", s: 68, c: "#ffd36a" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 10.6, -9.4]} scale={[brandK, brandK, 1]}><Sign p={[0,0,0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 6.68, 17.44, 29.98, 40.71, 54.94, 64.64];
export const TdnV102: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#222232">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#16223e" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#2c1c1c" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1a2c2c" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#341c12" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#222232" trans="whip">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,211,106,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
