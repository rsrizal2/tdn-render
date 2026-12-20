// TDN v103 — "26,959: Curry Passes Hakeem and DeRozan in One Night":
// Curry returned in Toronto from inflamed right elbow, scoreless first half,
// GSW fell 13-0; entered 26,940 (6 behind Olajuwon 26,946, 12 behind
// DeRozan 26,952, whose No.15 stay lasted <24h); 14 third-quarter points,
// 25-footer past Olajuwon then ~4 min later 32-footer past DeRozan;
// finished 19 all after halftime, 26,959, 15th all-time, next Westbrook
// 27,176; Toronto won 115-112, GSW third straight loss.
// Sources: AP via theScore 19 Dec 2026; Sportsnet/CP 19 Dec; Bleacher
// Report 18 Dec. Verified 20 Dec 2026 (premade detail).
// 9:16 720x1280 30fps, 1990 frames (66.34s). Premake only — parent releases.
// CUTS=[0,10.7,23.89,30.6,42.45,54.64,66.34]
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


const curry: Look = { skin: "#c98a5a", body: "#1d428a", outfit: "shirt", hair: "short", hairColor: "#1a1208", shoe: "#ffc72c" };
const hakeem: Look = { skin: "#6e4525", body: "#ce1141", outfit: "shirt", hair: "short", hairColor: "#0c0c12", shoe: "#ffffff" };
const derozan: Look = { skin: "#7a4a28", body: "#23232e", outfit: "shirt", hair: "short", hairColor: "#0c0c12", shoe: "#e5233a" };
const raptor: Look = { skin: "#e8b98d", body: "#ce1141", outfit: "shirt", hair: "short", hairColor: "#2c2c38", shoe: "#0c0c12" };
const Hoop = ({ x = 0, z = -7.6 }: { x?: number; z?: number }) => (<>
  <Box p={[x, 3.1, z - 0.7]} s={[0.32, 6.2, 0.32]} color="#2c2c38" line={1} />
  <Box p={[x, 6.5, z]} s={[3.4, 2.2, 0.18]} color="#f5f7fa" line={2} />
  <Box p={[x, 6.3, z + 0.12]} s={[1.5, 1.1, 0.06]} color="#e5233a" line={0} />
  <Box p={[x, 5.62, z + 0.75]} s={[1.15, 0.14, 1.15]} color="#f07818" line={1} />
  <Box p={[x - 0.42, 5.05, z + 0.75]} s={[0.07, 1.0, 0.07]} color="#ffffff" line={0} />
  <Box p={[x + 0.42, 5.05, z + 0.75]} s={[0.07, 1.0, 0.07]} color="#ffffff" line={0} />
  <Box p={[x, 5.05, z + 0.35]} s={[0.07, 1.0, 0.07]} color="#ffffff" line={0} />
  <Box p={[x, 5.05, z + 1.15]} s={[0.07, 1.0, 0.07]} color="#ffffff" line={0} />
</>);
const Court = ({ wall, glow }: { wall: string; glow: string }) => (<>
  <Backdrop wall={wall} floorA="#c98a4a" floorB="#b87a3e" glow={glow} />
  <Cyl p={[0, 0.04, -3.4]} rt={2.6} h={0.07} color="#1d428a" line={1} />
  <Box p={[0, 0.05, -6.9]} s={[7.5, 0.06, 0.28]} color="#ffffff" line={0} />
  <Hoop />
</>);
const ShotBall = ({ t, at, dur = 1.1, fromX = -3.6 }: { t: number; at: number; dur?: number; fromX?: number }) => {
  const k = clamp((t - at) / dur); if (k <= 0 || k >= 1) return null;
  const x = lerp(fromX, 0, k), y = lerp(3.4, 5.7, k) + Math.sin(k * Math.PI) * 2.6, z = lerp(-2.4, -6.85, k);
  return <Ball p={[x, y, z]} r={0.42} color="#f07818" ink={0.03} />;
};
const IdleBall = ({ x, y = 0.45, z = -2.2 }: { x: number; y?: number; z?: number }) => <Ball p={[x, y, z]} r={0.45} color="#f07818" ink={0.03} />;

/* S1 0-10.7 HOOK giant number, Toronto return/elbow, scoreless half */
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 0, 0.35, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 8.4, 8.95, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(0, 10.7)} impacts={[[0.15, 0.1], [8.5, 0.09]]} />
    <Lights warm="#ffe9c9" />
    <Court wall="#14265c" glow="#ffc72c" />
    <Person p={[-5.0, 0, -2.6]} h={4.15} look={hakeem} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[0, 0, -2.2]} h={3.9} look={curry} f={f} pose={{ mood: t < 8.4 ? "grin" : "worry", arms: "up", armK: 0.9 }} />
    <Person p={[5.0, 0, -2.6]} h={4.0} look={derozan} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <IdleBall x={1.5} />
    {t < 3.9 ? <group position={[0, 13.6, -11]} scale={[Math.max(bK, 0.01), Math.max(bK, 0.01), 1]}><Board p={[0, 0, 0]} w={13.4} bg="#0b1430" frame="#ffc72c" lines={[{ t: "26,959 CURRY", s: 112, c: "#ffc72c" }, { t: "2 LEGENDS IN 4 MINUTES", s: 66, c: "#ffffff" }]} /></group> : null}
    {t >= 3.9 && t < 8.4 ? <Board p={[0, 13.2, -11]} w={12.6} bg="#101828" frame="#25f4ee" lines={[{ t: "TORONTO RETURN", s: 84, c: "#8ae8ff" }, { t: "SORE RIGHT ELBOW", s: 72, c: "#ffffff" }]} /> : null}
    {sK > 0.02 ? <group position={[0, 11.4, -10.6]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={11.6} text="SCORELESS FIRST HALF" /></group> : null}
  </>);
};
/* S2 10.7-23.89 13-0 hole, history 13 away, entered 26,940 */
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 14.3, 14.85, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 17.2, 17.75, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(10.7, 23.89)} impacts={[[14.4, 0.09], [17.3, 0.09]]} />
    <Lights warm="#c9d9ff" />
    <Court wall="#3a1020" glow="#e5233a" />
    <Person p={[-4.8, 0, -2.6]} h={3.9} look={curry} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.5, nerv: 0.3 }} />
    <Person p={[4.8, 0, -2.6]} h={3.95} look={raptor} f={f} pose={{ mood: "grin", arms: "point", armK: 0.85, armR: [-0.9, 0.4], lookX: -0.5 }} />
    <IdleBall x={3.2} />
    {t < 14.3 ? <Board p={[0, 13.4, -11]} w={12.4} bg="#2e0d18" frame="#e5233a" lines={[{ t: "GOLDEN STATE DOWN", s: 72, c: "#ffffff" }, { t: "13-0", s: 110, c: "#ff8a9a" }]} /> : null}
    {bK > 0.02 && t < 17.2 ? <group position={[0, 13.4, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.8} bg="#0b1430" frame="#ffc72c" lines={[{ t: "HISTORY WAITING", s: 78, c: "#8ae8ff" }, { t: "13 POINTS AWAY", s: 92, c: "#ffc72c" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 13.2, -11]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={13.2} bg="#0b1430" frame="#ffc72c" lines={[{ t: "ENTERED: 26,940", s: 84, c: "#ffc72c" }, { t: "6 BEHIND HAKEEM", s: 64, c: "#ffffff" }, { t: "12 BEHIND DeROZAN", s: 64, c: "#ffffff" }]} /></group> : null}
  </>);
};
/* S3 23.89-30.6 DeRozan passed Hakeem a day earlier, No.15 <24h */
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 24.1, 24.65, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 27.6, 28.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(23.89, 30.6)} impacts={[[24.2, 0.08], [27.7, 0.1]]} />
    <Lights warm="#ffd9a8" />
    <Court wall="#2a1a4a" glow="#b18cff" />
    <Person p={[-5.0, 0, -2.6]} h={4.15} look={hakeem} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[0, 0, -2.2]} h={4.0} look={derozan} f={f} pose={{ mood: t < 27.6 ? "grin" : "shock", arms: "up", armK: 0.85 }} />
    <Person p={[5.0, 0, -2.6]} h={3.9} look={curry} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, armR: [-0.9, 0.4], lookX: -0.5 }} />
    {Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * Math.PI * 2; return <Ball key={i} p={[Math.cos(a) * 1.7, 9.6 + Math.sin(a) * 1.7, -8.8]} r={0.22} color="#ffd36a" ink={0.02} />; })}
    {bK > 0.02 && t < 27.6 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={13.0} bg="#1a0d2e" frame="#b18cff" lines={[{ t: "DeROZAN PASSED HAKEEM", s: 68, c: "#d8c9ff" }, { t: "ONE DAY EARLIER", s: 78, c: "#ffffff" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 11.6, -10.8]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={11.8} text="No. 15 FOR UNDER 24 HOURS" /></group> : null}
  </>);
};
/* S4 30.6-42.45 third-quarter eruption: 25ft past Hakeem, 32ft past DeRozan */
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 30.8, 31.35, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 39.9, 40.45, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(30.6, 42.45)} impacts={[[30.9, 0.1], [34.6, 0.08], [37.6, 0.08], [40.0, 0.1]]} />
    <Lights warm="#ffe9c9" />
    <Court wall="#0d2f4a" glow="#ffc72c" />
    <Person p={[-3.6, 0, -2.4]} h={3.95} look={curry} f={f} pose={{ mood: "grin", arms: "up", armK: 1 }} />
    <Person p={[4.9, 0, -2.8]} h={t < 36.5 ? 4.15 : 4.0} look={t < 36.5 ? hakeem : derozan} f={f} pose={{ mood: "shock", arms: "head", armK: 0.8, lookX: -0.5 }} />
    <ShotBall t={t} at={33.7} />
    <ShotBall t={t} at={36.6} fromX={-4.4} />
    {bK > 0.02 && t < 33.7 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={12.6} bg="#0b1430" frame="#ffc72c" lines={[{ t: "3RD QUARTER", s: 84, c: "#8ae8ff" }, { t: "CURRY ERUPTS: 14 PTS", s: 72, c: "#ffc72c" }]} /></group> : null}
    {t >= 33.7 && t < 36.6 ? <Board p={[0, 13.4, -11]} w={12.8} bg="#0b1430" frame="#ffc72c" lines={[{ t: "25-FOOTER", s: 100, c: "#ffc72c" }, { t: "PAST HAKEEM!", s: 80, c: "#ffffff" }]} /> : null}
    {t >= 36.6 && t < 39.9 ? <Board p={[0, 13.4, -11]} w={12.8} bg="#0b1430" frame="#ffc72c" lines={[{ t: "32-FOOTER", s: 100, c: "#ffc72c" }, { t: "PAST DeROZAN!", s: 80, c: "#ffffff" }]} /> : null}
    {sK > 0.02 ? <group position={[0, 11.6, -10.6]} scale={[sK, sK, 1]}><Stamp p={[0, 0, 0]} w={11.4} text="TWO ICONS, GONE" color="#ffc72c" /></group> : null}
  </>);
};
/* S5 42.45-54.64 payoff 19 / 26,959 15th / next Westbrook */
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 42.7, 43.25, Easing.out(Easing.back(1.7)));
  const gK = seg(t, 46.6, 47.2, Easing.out(Easing.back(1.7)));
  const sK = seg(t, 50.8, 51.35, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(42.45, 54.64)} impacts={[[42.8, 0.08], [46.8, 0.11], [50.9, 0.08]]} />
    <Lights warm="#ffe9c9" />
    <Court wall="#14265c" glow="#ffc72c" />
    <Person p={[-5.0, 0, -2.6]} h={4.15} look={hakeem} f={f} pose={{ mood: "deadpan", arms: "down", lookX: 0.5 }} />
    <Person p={[0, 0, -2.2]} h={4.0} look={curry} f={f} pose={{ mood: "laugh", arms: "up", armK: 1 }} />
    <Person p={[5.0, 0, -2.6]} h={4.0} look={derozan} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.5 }} />
    <IdleBall x={1.6} y={1.2} />
    {bK > 0.02 && t < 46.6 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={13.0} bg="#0b1430" frame="#25f4ee" lines={[{ t: "19 POINTS", s: 96, c: "#8ae8ff" }, { t: "ALL AFTER HALFTIME", s: 68, c: "#ffffff" }]} /></group> : null}
    {gK > 0.02 && t < 50.8 ? <group position={[0, 13.6, -11]} scale={[gK, gK, 1]}><Board p={[0, 0, 0]} w={13.4} bg="#0b1430" frame="#ffc72c" lines={[{ t: "26,959", s: 150, c: "#ffc72c" }, { t: "15TH IN NBA HISTORY", s: 70, c: "#ffffff" }]} /></group> : null}
    {sK > 0.02 ? <group position={[0, 13.2, -11]} scale={[sK, sK, 1]}><Board p={[0, 0, 0]} w={13.2} bg="#0b1430" frame="#e5233a" lines={[{ t: "NEXT TARGET", s: 72, c: "#8ae8ff" }, { t: "WESTBROOK: 27,176", s: 80, c: "#ffffff" }]} /></group> : null}
  </>);
};
/* S6 54.64-66.34 Toronto spoils it 115-112, A/B question, brand */
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 54.9, 55.45, Easing.out(Easing.back(1.7)));
  const qK = seg(t, 60.7, 61.25, Easing.out(Easing.back(1.7)));
  const brandK = seg(t, 64.6, 65.15, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={cam(54.64, 66.34)} impacts={[[55.0, 0.1], [60.8, 0.09]]} />
    <Lights warm="#c9d9ff" />
    <Court wall="#3a1020" glow="#e5233a" />
    <Person p={[-4.8, 0, -2.6]} h={3.9} look={curry} f={f} pose={{ mood: "worry", arms: "head", armK: 0.8, lookX: 0.5 }} />
    <Person p={[4.8, 0, -2.6]} h={3.95} look={raptor} f={f} pose={{ mood: "laugh", arms: "up", armK: 0.95, lookX: -0.5 }} />
    <IdleBall x={-3.0} />
    {bK > 0.02 && t < 60.7 ? <group position={[0, 13.6, -11]} scale={[bK, bK, 1]}><Board p={[0, 0, 0]} w={13.2} bg="#2e0d18" frame="#e5233a" lines={[{ t: "TORONTO 115-112", s: 96, c: "#ff8a9a" }, { t: "3RD STRAIGHT WARRIORS LOSS", s: 56, c: "#ffffff" }]} /></group> : null}
    {qK > 0.02 && t < 64.6 ? <group position={[0, 13.6, -11]} scale={[qK, qK, 1]}><Board p={[0, 0, 0]} w={13.4} bg="#0b1430" frame="#ffc72c" lines={[{ t: "CLIMBING TO TOP 10,", s: 72, c: "#8affc1" }, { t: "OR WINDOW CLOSING?", s: 72, c: "#ffc72c" }]} /></group> : null}
    {brandK > 0.02 ? <group position={[0, 10.4, -9.4]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 10.7, 23.89, 30.6, 42.45, 54.64, 66.34];
export const TdnV103: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#14265c">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#3a1020" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#2a1a4a" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0d2f4a" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#14265c" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#3a1020" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,199,44,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
