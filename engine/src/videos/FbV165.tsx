// FB REEL #165 - Trump: Election Fraud Report Done, But Classified, Zero Findings. FB 22:00 premake 22 Dec 2026 HQ-30.
// Truth Social 20 Dec, ODNI assessment 18 Dec, same document unconfirmed (NY Post / Democracy Docket). 893 frames 29.77s.
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Ball, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Glow } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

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
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; const tw = c.measureText(l.t).width; const fs = tw > W - 56 ? Math.floor(s * (W - 56) / tw) : s; c.font = `900 ${fs}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ k, frame, lines, y = 11.0 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[Math.min(k, 1), Math.min(k, 1), 1]}><Board p={[0, 0, 0]} w={12.4} bg="#0c1424" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const K = (a: number, b: number, x = 0): Key[] => [{ t: a, pos: [x - 0.7, 4.5, 11.8], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [x + 0.7, 4.1, 10.0], look: [0, 4.5, -6], fov: 57 }];

const prez: Look = { skin: "#f0b98a", body: "#16264e", outfit: "shirt", shirt: "#1e3266", hair: "short", hairColor: "#e8c85a", shoe: "#0c0c12" };
const official: Look = { skin: "#eec39a", body: "#23272e", outfit: "shirt", shirt: "#2e3542", hair: "short", hairColor: "#14100c", shoe: "#0c0c12" };
const aide: Look = { skin: "#c98a5e", body: "#3a2a4e", outfit: "shirt", shirt: "#4a3670", hair: "short", hairColor: "#14100c", shoe: "#0c0c12" };

// HERO: giant classified report folder - cream cover, red stripe, redaction bars, gold seal, ribbon, stamp.
const Doc = ({ p, t, s = 1, stamp = "CLASSIFIED" }: { p: V3; t: number; s?: number; stamp?: string }) => (
  <group position={p} scale={[s, s, s]} rotation={[Math.sin(t * 0.7) * 0.05, Math.sin(t * 0.55) * 0.2, 0]}>
    <Box p={[0.18, -0.18, -0.42]} s={[5.4, 7.0, 0.35]} color="#8a6f3a" line={1} />
    <Box p={[0, 0, -0.1]} s={[5.4, 7.0, 0.4]} color="#e9dfc8" line={1} />
    <Box p={[0, 3.05, 0.16]} s={[5.4, 0.9, 0.12]} color="#b03a2e" line={0} />
    <CanvasPlane p={[0, 1.55, 0.14]} s={[4.9, 2.2]} px={[640, 288]} draw={(c, W, H) => {
      c.fillStyle = "#e9dfc8"; c.fillRect(0, 0, W, H); c.textAlign = "center";
      c.fillStyle = "#1a2436"; c.font = "900 64px Inter, Arial"; c.fillText("ELECTION FRAUD", W / 2, 78);
      c.font = "900 64px Inter, Arial"; c.fillText("REPORT", W / 2, 152);
      c.fillStyle = "#5a4a2a"; c.font = "700 34px Inter, Arial"; c.fillText("FOREIGN INTERFERENCE", W / 2, 222);
    }} />
    {[-0.35, -1.05, -1.75].map((y, i) => <Box key={y} p={[i % 2 ? 0.35 : -0.3, y, 0.16]} s={[3.9 - i * 0.5, 0.42, 0.1]} color="#14181f" line={0} />)}
    <group position={[1.55, -2.75, 0.3]}>
      <Cyl p={[0, 0, 0]} rt={0.78} h={0.28} color="#c9a227" line={1} />
      <Ball p={[0, 0, 0.22]} r={0.42} color="#e8c85a" s={[1, 1, 0.55]} />
      <Box p={[-0.32, -0.95, -0.05]} s={[0.42, 1.15, 0.08]} color="#b03a2e" line={0} />
      <Box p={[0.32, -0.95, -0.05]} s={[0.42, 1.15, 0.08]} color="#274a8f" line={0} />
    </group>
    <group position={[-0.7, -2.35, 0.42]} rotation={[0, 0, -0.16]}>
      <CanvasPlane p={[0, 0, 0]} s={[3.6, 1.0]} px={[512, 144]} draw={(c, W, H) => {
        c.clearRect(0, 0, W, H); c.strokeStyle = "#c22e22"; c.lineWidth = 12; c.strokeRect(14, 14, W - 28, H - 28);
        c.fillStyle = "#c22e22"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "900 74px Inter, Arial";
        const tw = c.measureText(stamp).width; if (tw > W - 60) c.font = `900 ${Math.floor(74 * (W - 60) / tw)}px Inter, Arial`;
        c.fillText(stamp, W / 2, H / 2 + 4);
      }} />
    </group>
    <Glow p={[0, 0, 1.0]} r={3.6} color="#ffd36a" o={0.26} />
  </group>
);
// Archive vault: shelf wall of file boxes, side pillars, floor.
const Archive = () => (<>
  <Box p={[0, 4.5, -12.2]} s={[36, 11, 0.6]} color="#171c28" line={0} />
  {[-10.5, -7, -3.5, 3.5, 7, 10.5].map((x, i) => <group key={x}>
    {[1.6, 4.1, 6.6].map((y, j) => <group key={y}>
      <Box p={[x, y, -11.4]} s={[3.0, 2.1, 0.9]} color={(i + j) % 2 ? "#3a4256" : "#46536c"} line={1} />
      <Box p={[x, y + 0.35, -10.9]} s={[1.7, 0.55, 0.08]} color="#e9dfc8" line={0} />
      <Box p={[x, y - 0.45, -10.9]} s={[2.2, 0.3, 0.08]} color="#14181f" line={0} />
    </group>)}
  </group>)}
  {[-12, -8, -4, 0, 4, 8, 12].map((x, i) => <Box key={x} p={[x, -0.06, -2]} s={[4, 0.12, 22]} color={i % 2 ? "#232a3c" : "#2c364c"} line={0} />)}
  {[-8.6, 8.6].map((x) => <group key={x}>
    <Box p={[x, 4.6, -7.5]} s={[1.1, 9.2, 1.1]} color="#39465e" line={1} />
    <Glow p={[x, 9.4, -7.2]} r={1.9} color="#ffe9c4" o={0.65} />
  </group>)}
</>);
// Podium room: columns, warm wall, generic flags.
const Podium = () => (<>
  <Box p={[0, 4.5, -12.2]} s={[36, 11, 0.6]} color="#2c1e14" line={0} />
  {[-11, -6.5, 6.5, 11].map((x) => <group key={x}>
    <Cyl p={[x, 4.8, -10.6]} rt={0.85} h={9.6} color="#e8dcc4" line={1} />
    <Box p={[x, 9.9, -10.6]} s={[2.2, 0.5, 2.2]} color="#c9a86a" line={1} />
  </group>)}
  {[-12, -8, -4, 0, 4, 8, 12].map((x, i) => <Box key={x} p={[x, -0.06, -2]} s={[4, 0.12, 22]} color={i % 2 ? "#4a3421" : "#5c422a"} line={0} />)}
  {[-4.6, 4.6].map((x, i) => <group key={x} position={[x, 0, -6.4]}>
    <Cyl p={[0, 4.4, 0]} rt={0.09} h={8.8} color="#c9a227" line={0} />
    <Box p={[i ? -1.15 : 1.15, 7.6, 0]} s={[2.3, 1.5, 0.08]} color={i ? "#274a8f" : "#b03a2e"} line={0} />
    <Box p={[i ? -1.15 : 1.15, 7.25, 0.06]} s={[2.3, 0.35, 0.06]} color="#f5f7fa" line={0} />
  </group>)}
  <group position={[0, 0, -2.6]}>
    <Box p={[0, 1.5, 0]} s={[2.6, 3.0, 1.2]} color="#3a2a1c" line={1} />
    <Box p={[0, 3.1, 0]} s={[3.1, 0.28, 1.5]} color="#c9a227" line={1} />
    <Ball p={[0, 2.1, 0.68]} r={0.5} color="#c9a227" />
  </group>
</>);
// Intel room: screen wall with map-ish panels + desks.
const Intel = () => (<>
  <Box p={[0, 4.5, -12.2]} s={[36, 11, 0.6]} color="#0c1a24" line={0} />
  {[-9.5, 0, 9.5].map((x, i) => <group key={x}>
    <Box p={[x, 6.4, -11.5]} s={[7.6, 4.4, 0.25]} color="#0a2e3e" line={1} />
    {[-1.2, 0, 1.2].map((dy, j) => <Box key={dy} p={[x - 1.2 + j * 0.9, 6.4 + dy, -11.3]} s={[4.6 - j, 0.42, 0.08]} color={j === 1 ? "#ff8a5a" : "#57e6ff"} line={0} />)}
    <Ball p={[x + 2.6, 7.6, -11.3]} r={0.34} color="#ffd36a" />
  </group>)}
  {[-12, -8, -4, 0, 4, 8, 12].map((x, i) => <Box key={x} p={[x, -0.06, -2]} s={[4, 0.12, 22]} color={i % 2 ? "#14283e" : "#1a3450"} line={0} />)}
  {[-5.9, 5.9].map((x) => <group key={x} position={[x, 0, -4.2]}>
    <Box p={[0, 1.1, 0]} s={[3.4, 2.2, 1.4]} color="#1d2c46" line={1} />
    <Box p={[0, 2.45, 0.2]} s={[2.6, 0.5, 0.9]} color="#57e6ff" line={0} />
  </group>)}
</>);

const S1 = ({ t }: Ctx) => (<>
  <Cam t={t} keys={K(0, 5.74)} impacts={[[0.08, 0.12], [3.38, 0.12], [4.34, 0.1]]} /><Lights warm="#ffe9c4" />
  <Archive /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Doc p={[0, 3.9 + Math.sin(t * 1.5) * 0.16, -3.6]} t={t} s={0.92} />
  {t < 2.36 ? <B k={1} frame="#e0483e" lines={[{ t: "TRUMP: REPORT DONE", s: 92, c: "#f5f7fa" }, { t: "ELECTION FRAUD", s: 96, c: "#ffd36a" }]} /> : null}
  {t >= 2.36 && t < 4.19 ? <B k={pop(t, 2.36)} frame="#e0483e" lines={[{ t: "SO WHY IS IT", s: 92, c: "#f5f7fa" }, { t: "CLASSIFIED?", s: 124, c: "#ff6a4a" }]} /> : null}
  {t >= 4.19 ? <B k={pop(t, 4.19)} frame="#ffd36a" lines={[{ t: "ZERO", s: 168, c: "#ffd36a" }, { t: "FINDINGS RELEASED", s: 84, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(5.74, 13.18, -0.5)} impacts={[[7.27, 0.1], [9.24, 0.09], [11.19, 0.13]]} /><Lights warm="#ffe2b8" />
  <Podium />
  <Person p={[-2.9, 0, -1.3]} h={5.7} look={prez} f={f} pose={{ mood: "grin", arms: "point", armK: 0.95, lookX: 0.55 }} />
  <Doc p={[3.0, 4.55 + Math.sin(t * 1.5) * 0.14, -4.4]} t={t} s={0.78} />
  {t < 8.3 ? <B k={pop(t, 5.81)} frame="#ffd36a" lines={[{ t: "DECEMBER 20:", s: 96, c: "#ffd36a" }, { t: "\"SUBMITTED ON TIME\"", s: 80, c: "#f5f7fa" }]} /> : null}
  {t >= 8.3 && t < 10.59 ? <B k={pop(t, 8.3)} frame="#57e6ff" lines={[{ t: "\"COMPREHENSIVE +", s: 84, c: "#f5f7fa" }, { t: "HIGHLY ACCURATE\"", s: 92, c: "#57e6ff" }]} /> : null}
  {t >= 10.59 ? <B k={pop(t, 10.59)} frame="#e0483e" lines={[{ t: "\"TEMPORARILY CLASSIFIED\"", s: 68, c: "#ff6a4a" }, { t: "UNTIL \"THE APPROPRIATE TIME\"", s: 62, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(13.18, 15.73, 0.4)} impacts={[[13.18, 0.12], [13.97, 0.12], [14.77, 0.13]]} /><Lights warm="#e8eef7" />
  <Archive />
  <Doc p={[0, 3.8 + Math.sin(t * 1.6) * 0.14, -3.8]} t={t} s={0.88} stamp="NO FINDINGS" />
  <Person p={[-3.35, 0, -1.4]} h={5.2} look={official} f={f} pose={{ mood: "gulp", arms: "shrug", lookX: 0.4 }} />
  <Person p={[3.35, 0, -1.4]} h={5.2} look={aide} f={f} pose={{ mood: "shock", arms: "shrug", lookX: -0.4 }} />
  {t < 13.97 ? <B k={pop(t, 13.18)} frame="#e0483e" lines={[{ t: "NO FINDINGS.", s: 128, c: "#ff6a4a" }]} /> : null}
  {t >= 13.97 && t < 14.77 ? <B k={pop(t, 13.97)} frame="#e0483e" lines={[{ t: "NO AUTHOR.", s: 128, c: "#ff6a4a" }]} /> : null}
  {t >= 14.77 ? <B k={pop(t, 14.77)} frame="#ffd36a" lines={[{ t: "NO RELEASE DATE.", s: 112, c: "#ffd36a" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(15.73, 23.26, -0.4)} impacts={[[16.65, 0.1], [18.64, 0.11], [21.0, 0.1], [22.61, 0.12]]} /><Lights warm="#d8f2ff" />
  <Intel /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Doc p={[-2.7, 4.2 + Math.sin(t * 1.5) * 0.14, -4.4]} t={t} s={0.74} stamp="ASSESSMENT" />
  <Person p={[2.5, 0, -1.3]} h={5.6} look={official} f={f} pose={{ mood: "gulp", arms: "point", armK: 0.9, lookX: -0.45 }} />
  {t < 18.1 ? <B k={pop(t, 15.8)} frame="#57e6ff" lines={[{ t: "2 DAYS EARLIER:", s: 96, c: "#57e6ff" }, { t: "INTEL ASSESSMENT DONE", s: 76, c: "#f5f7fa" }]} /> : null}
  {t >= 18.1 && t < 20.68 ? <B k={pop(t, 18.1)} frame="#8fd0f2" lines={[{ t: "REQUIRED CHECK OF", s: 80, c: "#f5f7fa" }, { t: "THE 2026 MIDTERMS", s: 88, c: "#8fd0f2" }]} /> : null}
  {t >= 20.68 ? <B k={pop(t, 20.68)} frame="#ffd36a" lines={[{ t: "SAME DOCUMENT?", s: 104, c: "#ffd36a" }, { t: "NOBODY HAS CONFIRMED IT", s: 72, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(23.26, 26.41, 0.4)} impacts={[[23.46, 0.1], [25.82, 0.12]]} /><Lights warm="#ffe9c4" />
  <Archive />
  <Doc p={[3.0, 4.55 + Math.sin(t * 1.5) * 0.14, -4.4]} t={t} s={0.78} stamp="TASK FORCE" />
  <Person p={[-2.9, 0, -1.3]} h={5.7} look={prez} f={f} pose={{ mood: "grin", arms: "point", armK: 0.95, lookX: 0.55 }} />
  {t < 25.08 ? <B k={pop(t, 23.33)} frame="#ffd36a" lines={[{ t: "TRANSPARENCY TASK FORCE", s: 72, c: "#ffd36a" }, { t: "EXTENDED", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 25.08 ? <B k={pop(t, 25.08)} frame="#57e6ff" lines={[{ t: "NOW RUNS UNTIL", s: 84, c: "#f5f7fa" }, { t: "JANUARY 28", s: 128, c: "#57e6ff" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(26.41, 29.77)} impacts={[[26.41, 0.12], [27.8, 0.11]]} /><Lights warm="#ffe9c4" />
  <Archive /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Doc p={[0, 4.0 + Math.sin(t * 1.6) * 0.15, -3.7]} t={t} s={0.85} />
  <Person p={[-3.35, 0, -1.4]} h={5.2} look={prez} f={f} pose={{ mood: "gulp", arms: "shrug", lookX: 0.4 }} />
  <Person p={[3.35, 0, -1.4]} h={5.2} look={official} f={f} pose={{ mood: "angry", arms: "point", armK: 0.9, lookX: -0.4 }} />
  {t < 28.9 ? <B k={pop(t, 26.48)} frame="#ffd36a" lines={[{ t: "PROOF COMING?", s: 104, c: "#ffd36a" }, { t: "OR A SECRET, NO RECEIPTS?", s: 72, c: "#ff6a4a" }]} /> : null}
  {t >= 28.95 ? <group position={[0, 8.1, -4.4]} scale={[Math.min(pop(t, 28.95), 1), Math.min(pop(t, 28.95), 1), 1]}><Sign p={[0, 0, 0]} s={[7.4, 1.6]} text="THE DAILY TOON NEWS" bg="#0c1424" fg="#ffd36a" size={170} frame="#e0483e" /></group> : null}
</>);

const CUTS = [0, 5.74, 13.18, 15.73, 23.26, 26.41, 29.77];
export const FbV165: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#141926">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#241a10" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#141926" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1c28">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#141926" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#141926" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,210,120,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
