// FB REEL #155 - "$90 Billion or 28,500 US Troops Leave South Korea" FB 12:00 premake 20 Dec 2026. Korea JoongAng Daily + Seoul Economic Daily 18-19 Dec: Trump Mar-a-Lago with Lee Jae Myung, troops may have to leave without deal, claimed $90B deficit + 45,000 troops; real ~28,500, $81.7B goods deficit, Seoul pays ~$1.13B, wants ~$3B/yr, hopes Kim Jong Un next year, no withdrawal order. 992 frames 33.05s.
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Ball, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

const suit: Look = { skin: "#e8b88a", body: "#1a2340", outfit: "shirt", shirt: "#33477a", hair: "short", hairColor: "#2a2a2a", shoe: "#0c0c12" };
const man: Look = { skin: "#c98f5f", body: "#3a3a46", outfit: "shirt", shirt: "#4c4c5c", hair: "short", hairColor: "#1c1c22", shoe: "#0c0c12" };
const woman: Look = { skin: "#d9a06a", body: "#63304a", outfit: "shirt", shirt: "#7a3a58", hair: "bob", hairColor: "#1c1c22", shoe: "#0c0c12" };
const player: Look = { skin: "#b97f4e", body: "#7a2a1e", outfit: "shirt", shirt: "#93392a", hair: "short", hairColor: "#14100c", shoe: "#e8e2d2" };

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
const B = ({ k, frame, lines, y = 10.9 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={13.9} bg="#0c1424" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const trump: Look = { skin: "#f0c8a0", body: "#1a2340", outfit: "shirt", shirt: "#24304f", hair: "short", hairColor: "#e8c84a", shoe: "#0c0c12" };
const lee: Look = { skin: "#e8b88a", body: "#2a2a34", outfit: "shirt", shirt: "#3a3a48", hair: "short", hairColor: "#14100c", shoe: "#0c0c12" };
const soldier: Look = { skin: "#c98f5f", body: "#3a4a2a", outfit: "shirt", shirt: "#4a5e36", hair: "short", hairColor: "#2a2a2a", shoe: "#1c1c22" };


// Summit stage: columns, two flags, long table. Generic toon stand-ins.
const Stage = () => (<>
  <Box p={[0, 3.2, -11.6]} s={[32, 6.4, 0.6]} color="#1c2440" line={1} />
  {[-11, -7.5, 7.5, 11].map((x) => <group key={x}>
    <Cyl p={[x, 4.5, -10.6]} rt={0.55} h={9} color="#d8dce8" line={1} />
    <Box p={[x, 9.3, -10.6]} s={[1.7, 0.5, 1.1]} color="#c9a227" line={1} />
  </group>)}
  <group position={[-4.8, 6.6, -10.2]}>
    <Cyl p={[0, -1.6, 0]} rt={0.07} h={5.4} color="#8a93a8" line={1} />
    {[0,1,2,3,4,5].map((i) => <Box key={i} p={[1.15, 0.85 - i * 0.34, 0]} s={[2.3, 0.34, 0.06]} color={i % 2 ? "#f5f7fa" : "#c22a1e"} line={0} />)}
    <Box p={[0.58, 0.51, 0.05]} s={[1.15, 1.02, 0.06]} color="#24304f" line={0} />
  </group>
  <group position={[4.8, 6.6, -10.2]}>
    <Cyl p={[0, -1.6, 0]} rt={0.07} h={5.4} color="#8a93a8" line={1} />
    <Box p={[-1.15, 0, 0]} s={[2.3, 2.04, 0.06]} color="#f5f7fa" line={1} />
    <Ball p={[-1.15, 0.25, 0.08]} r={0.42} color="#c22a1e" s={[1, 1, 0.25]} />
    <Ball p={[-1.15, -0.28, 0.08]} r={0.42} color="#24304f" s={[1, 1, 0.25]} />
  </group>
  {[-7.5, 7.5].map((x) => <Glow key={x} p={[x, 9.6, -9.4]} r={2.0} color="#fff2c4" o={0.75} />)}
</>);
const FloorStage = () => <Floor kind="plank" a="#3a3a5e" b="#2e2e4e" unit={2.2} w={58} d={48} />;
const Table = () => (<group>
  <Box p={[0, 1.55, -3.2]} s={[7.6, 0.28, 1.7]} color="#6a4a2a" line={1} />
  {[-3.4, 3.4].map((x) => <Box key={x} p={[x, 0.7, -3.2]} s={[0.35, 1.4, 1.3]} color="#4a3220" line={1} />)}
  <Box p={[-1.4, 1.85, -3.2]} s={[1.5, 0.3, 1.0]} color="#f5f7fa" line={1} />
  <Ball p={[1.6, 1.95, -3.2]} r={0.34} color="#ffd36a" />
</group>);

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 4.17)} impacts={[[0.1, 0.1], [2.42, 0.1]]} /><Lights warm="#ffe9c4" />
  <FloorStage /><Stage /><Table />
  <Person p={[-2.1, 0, -1.6]} h={5.2} look={trump} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.4 }} />
  <Person p={[1.9, 0, -1.6]} h={4.9} look={lee} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.4 }} />
  {t < 2.42 ? <B k={1} frame="#e0483e" lines={[{ t: "$90 BILLION OR WE LEAVE", s: 72, c: "#ffd36a" }, { t: "TRUMP TO SOUTH KOREA", s: 72, c: "#f5f7fa" }]} /> : null}
  {t >= 2.42 ? <B k={pop(t, 2.42)} frame="#e0483e" lines={[{ t: "28,500 US TROOPS", s: 92, c: "#f5f7fa" }, { t: "ON THE TABLE", s: 92, c: "#ff6a4a" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(4.17, 11.02)} impacts={[[4.3, 0.09], [9.67, 0.1]]} /><Lights warm="#e8eef7" />
  <FloorStage /><Stage /><Table />
  <Person p={[-2.1, 0, -1.6]} h={5.2} look={trump} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.4 }} />
  <Person p={[1.9, 0, -1.6]} h={4.9} look={lee} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.3 }} />
  {t < 7.44 ? <B k={pop(t, 4.25)} frame="#ffd36a" lines={[{ t: "MAR-A-LAGO SUMMIT", s: 84, c: "#ffd36a" }, { t: "WITH LEE JAE MYUNG", s: 80, c: "#f5f7fa" }]} /> : null}
  {t >= 7.44 && t < 9.67 ? <B k={pop(t, 7.44)} frame="#e0483e" lines={[{ t: "NO TRADE + DEFENSE DEAL?", s: 66, c: "#f5f7fa" }, { t: "THEN NO DEAL", s: 88, c: "#ff6a4a" }]} /> : null}
  {t >= 9.67 ? <B k={pop(t, 9.67)} frame="#e0483e" lines={[{ t: "TROOPS MAY HAVE", s: 88, c: "#f5f7fa" }, { t: "TO LEAVE", s: 104, c: "#ff6a4a" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(11.02, 15.48)} impacts={[[11.15, 0.1], [13.49, 0.1]]} /><Lights warm="#ffe9c4" />
  <FloorStage /><Stage /><Table />
  <Person p={[-2.1, 0, -1.6]} h={5.2} look={trump} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
  <Person p={[2.0, 0, -1.6]} h={4.9} look={soldier} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.3 }} />
  {t < 13.49 ? <B k={pop(t, 11.1)} frame="#ffd36a" lines={[{ t: "TRUMP CLAIMED:", s: 80, c: "#f5f7fa" }, { t: "$90 BILLION DEFICIT", s: 80, c: "#ffd36a" }]} /> : null}
  {t >= 13.49 ? <B k={pop(t, 13.49)} frame="#e0483e" lines={[{ t: "45,000 TROOPS", s: 96, c: "#ff6a4a" }, { t: "GETTING NOTHING?", s: 80, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(15.48, 25.0)} impacts={[[15.6, 0.09], [18.67, 0.1], [22.94, 0.1]]} /><Lights warm="#e8eef7" />
  <FloorStage /><Stage /><Table /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[-2.1, 0, -1.6]} h={5.2} look={trump} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.4 }} />
  <Person p={[1.9, 0, -1.6]} h={4.9} look={lee} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.3 }} />
  {t < 18.3 ? <B k={pop(t, 15.56)} frame="#2fd46a" lines={[{ t: "REAL NUMBER: 28,500", s: 76, c: "#2fd46a" }, { t: "NOT 45,000 TROOPS", s: 80, c: "#f5f7fa" }]} /> : null}
  {t >= 18.3 && t < 21.74 ? <B k={pop(t, 18.3)} frame="#ffd36a" lines={[{ t: "$81.7 BILLION", s: 96, c: "#ffd36a" }, { t: "GOODS DEFICIT", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 21.74 ? <B k={pop(t, 21.74)} frame="#38b6d9" lines={[{ t: "SEOUL ALREADY PAYS", s: 76, c: "#f5f7fa" }, { t: "ABOUT $1.13 BILLION", s: 76, c: "#8ae8ff" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(25.0, 33.05)} impacts={[[25.66, 0.09], [28.14, 0.1], [30.83, 0.1]]} /><Lights warm="#ffe9c4" />
  <FloorStage /><Stage /><Table /><Stars p={[0, 12.5, -12]} s={[26, 8]} t={t} />
  <Person p={[-2.1, 0, -1.6]} h={5.2} look={trump} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
  <Person p={[1.9, 0, -1.6]} h={4.9} look={lee} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.3 }} />
  {t < 27.68 ? <B k={pop(t, 25.08)} frame="#ffd36a" lines={[{ t: "HE WANTS CLOSER TO", s: 76, c: "#f5f7fa" }, { t: "$3 BILLION A YEAR", s: 84, c: "#ffd36a" }]} /> : null}
  {t >= 27.68 && t < 29.54 ? <B k={pop(t, 27.68)} frame="#38b6d9" lines={[{ t: "MEET KIM JONG UN", s: 84, c: "#8ae8ff" }, { t: "NEXT YEAR?", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 29.54 && t < 30.83 ? <B k={pop(t, 29.54)} frame="#2fd46a" lines={[{ t: "NO WITHDRAWAL", s: 88, c: "#f5f7fa" }, { t: "ORDER YET", s: 96, c: "#2fd46a" }]} /> : null}
  {t >= 30.83 ? <B k={pop(t, 30.83)} frame="#e0483e" lines={[{ t: "PAY MORE,", s: 104, c: "#ffd36a" }, { t: "OR TROOPS LEAVE?", s: 84, c: "#ff6a4a" }]} /> : null}
  {t >= 31.9 ? <group position={[0, 6.4, -5.2]} scale={[pop(t, 31.9), pop(t, 31.9), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#0c1424" fg="#ffd36a" size={170} frame="#e0483e" /></group> : null}
</>);

const CUTS = [0, 4.17, 11.02, 15.48, 25.0, 33.05];
export const FbV155: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#141c34">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101828" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#141c34" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#101828">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#141c34" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,110,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
