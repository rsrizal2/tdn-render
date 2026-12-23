// FB REEL #171 - "992 - Ronaldo Scores, Al Nassr Lift the Trophy" FB 12:00 premake 24 Dec 2026 HQ-30.
// Saudi Super Cup final Kuwait 23 Dec 2026 FT Al Ahli 1-3 Al Nassr: Al-Ghamdi 9', Toney pen 59',
// Ronaldo pen 72' (career 992, eight from 1,000), Mane 88'. Revenge after four straight final defeats,
// fifth final with Al Nassr. Sportradar FT + World Soccer Talk live + Foot Africa. 838 frames 27.93s.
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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.2) contrast(1.07) brightness(1.02)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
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

// Generic toon stand-ins, no real likenesses. Yellow = Al Nassr, green = Al Ahli.
const cr7: Look = { skin: "#d9a878", body: "#f2c230", outfit: "shirt", shirt: "#f2c230", hair: "short", hairColor: "#14100c", shoe: "#f5f7fa" };
const mate: Look = { skin: "#8a5a3a", body: "#f2c230", outfit: "shirt", shirt: "#f2c230", hair: "short", hairColor: "#0c0c12", shoe: "#f5f7fa" };
const rival: Look = { skin: "#e8b88a", body: "#0e7a4a", outfit: "shirt", shirt: "#0e7a4a", hair: "short", hairColor: "#2a1c12", shoe: "#0c0c12" };
const keeper: Look = { skin: "#5a3a26", body: "#1c2432", outfit: "shirt", shirt: "#24344e", hair: "short", hairColor: "#0c0c12", shoe: "#ffd36a" };

// Kuwait stadium at night: tiered stands, floodlights, striped pitch, goal frame.
const Stadium = ({ t = 0 }: { t?: number }) => (<>
  <Stars p={[0, 10, -34]} s={[110, 30]} t={t} top="#03050d" bottom="#0a1226" n={90} />
  {[0, 1, 2].map((i) => <Box key={i} p={[0, 5.4 + i * 1.5, -12.4 - i * 0.7]} s={[36, 1.45, 0.7]} color={["#1c2c4e", "#243a66", "#2c4880"][i]} line={1} />)}
  {Array.from({ length: 60 }, (_, i) => <Ball key={i} p={[-16 + (i % 20) * 1.68, 5.1 + Math.floor(i / 20) * 1.5 + Math.abs(Math.sin(t * 3 + i)) * 0.16, -11.9 - Math.floor(i / 20) * 0.7]} r={0.17} color={["#ffd36a", "#f5f7fa", "#4a90d9", "#e0483e"][i % 4]} />)}
  {[-11, 11].map((x) => <group key={x}><Cyl p={[x, 8.6, -11.4]} rt={0.14} h={5.4} color="#8a93a8" line={1} /><Box p={[x, 11.5, -11.4]} s={[2.2, 1.1, 0.3]} color="#f5f7fa" line={1} /><Glow p={[x, 11.5, -10.8]} r={2.6} color="#fff3c8" o={0.55} /></group>)}
  <Box p={[0, -0.06, -2]} s={[36, 0.12, 24]} color="#1e7a3e" line={0} />
  {[-14, -10, -6, -2, 2, 6, 10, 14].map((x, i) => <Box key={x} p={[x, 0.01, -1]} s={[3.8, 0.04, 18]} color={i % 2 ? "#238a46" : "#1a6e37"} line={0} />)}
  <Box p={[0, 0.03, -3.4]} s={[13, 0.05, 0.16]} color="#f5f7fa" line={0} />
  <group position={[0, 0, -8.6]}>
    {[-3.4, 3.4].map((x) => <Cyl key={x} p={[x, 2.1, 0]} rt={0.11} h={4.2} color="#f5f7fa" line={1} />)}
    <Cyl p={[0, 4.2, 0]} rt={0.11} h={6.9} color="#f5f7fa" line={1} rot={[0, 0, Math.PI / 2]} />
    {[-2.4, -1.2, 0, 1.2, 2.4].map((x) => <Box key={x} p={[x, 2.1, -0.5]} s={[0.05, 4.2, 0.05]} color="#c8d2e0" line={0} />)}
    {[0.9, 2.1, 3.3].map((y) => <Box key={y} p={[0, y, -0.5]} s={[6.8, 0.05, 0.05]} color="#c8d2e0" line={0} />)}
  </group>
</>);
// Giant gold trophy hero with handles, stem, base, confetti sparks.
const Trophy = ({ x = 0, z = -4.2, t = 0, s = 1 }: { x?: number; z?: number; t?: number; s?: number }) => (<group position={[x, Math.abs(Math.sin(t * 1.6)) * 0.18, z]} scale={[s, s, s]}>
  <Cyl p={[0, 4.5, 0]} rt={1.55} h={2.1} color="#e8b83c" line={1} />
  <Ball p={[0, 5.55, 0]} r={1.5} color="#f2c84e" />
  {[-1.85, 1.85].map((dx) => <group key={dx}><Cyl p={[dx, 4.7, 0]} rt={0.16} h={1.7} color="#c9a227" line={1} /><Cyl p={[dx * 0.78, 5.5, 0]} rt={0.16} h={1.0} color="#c9a227" line={1} rot={[0, 0, Math.PI / 2]} /></group>)}
  <Cyl p={[0, 2.95, 0]} rt={0.42} h={1.1} color="#c9a227" line={1} />
  <Box p={[0, 2.25, 0]} s={[2.3, 0.5, 1.4]} color="#5a3a22" line={1} />
  <Sign p={[0, 4.55, 1.58]} s={[2.0, 0.85]} text="SUPER CUP" bg="#101828" fg="#ffd36a" size={80} frame="#f5f7fa" />
  <Glow p={[0, 4.6, 0.8]} r={3.0} color="#ffe9a8" o={0.45} />
  {Array.from({ length: 18 }, (_, i) => <Box key={i} p={[-3 + (i % 6) * 1.2, 6.6 - ((t * 1.4 + i * 0.37) % 3.4), 0.6]} s={[0.2, 0.3, 0.04]} color={["#ffd36a", "#e0483e", "#4a90d9", "#f5f7fa"][i % 4]} line={0} rot={[0, 0, t * 2 + i]} />)}
</group>);
// Big match ball hero with patches, rolling/bouncing.
const BallHero = ({ x = 2.6, z = -2.4, t = 0, bounce = 0 }: { x?: number; z?: number; t?: number; bounce?: number }) => (<group position={[x, 1.05 + Math.abs(Math.sin(t * 2.6)) * bounce, z]} rotation={[0, t * 0.7, 0]}>
  <Ball p={[0, 0, 0]} r={1.05} color="#f5f7fa" />
  {[[0, 0.55, 0.88], [-0.8, -0.2, 0.62], [0.8, -0.2, 0.62], [0, -0.85, 0.6], [-0.45, 0.75, -0.5], [0.6, 0.4, -0.75]].map((p, i) => <Ball key={i} p={p as V3} r={0.3} color="#141c2a" />)}
  <Glow p={[0, 0.3, 0.7]} r={1.7} color="#ffffff" o={0.3} />
</group>);
// Score pillar pair.
const Pillar = ({ x, h, color, label, sub }: { x: number; h: number; color: string; label: string; sub: string }) => (<group position={[x, 0, -5.2]}>
  <Box p={[0, h / 2, 0]} s={[1.9, h, 1.7]} color={color} line={1} />
  <Sign p={[0, h + 0.62, 0.5]} s={[2.5, 1.15]} text={label} bg="#101828" fg="#ffd36a" size={120} frame={color} />
  <Sign p={[0, 0.68, 0.95]} s={[2.3, 0.85]} text={sub} bg="#101828" fg="#f5f7fa" size={82} frame={color} />
</group>);
// 1,000-goal counter: 8 glowing dots left.
const Counter = ({ t = 0 }: { t?: number }) => (<group position={[0.8, 0, -6.4]}>
  <Box p={[0, 3.4, 0]} s={[7.6, 4.6, 0.35]} color="#0c1424" line={1} />
  <Sign p={[0, 4.75, 0.3]} s={[6.8, 1.5]} text="1,000 GOALS" bg="#0c1424" fg="#ffd36a" size={170} frame="#e0483e" />
  {Array.from({ length: 8 }, (_, i) => <Ball key={i} p={[-2.8 + i * 0.8, 3.15, 0.35]} r={0.3} color={t > 25.9 + i * 0.14 ? "#ffd36a" : "#3a4a66"} />)}
  <Sign p={[0, 2.05, 0.3]} s={[5.4, 1.0]} text="8 TO GO" bg="#a83232" fg="#f5f7fa" size={150} frame="#f5f7fa" />
</group>);

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 6.1)} impacts={[[0.05, 0.13], [2.49, 0.11], [5.57, 0.12]]} /><Lights warm="#ffe0b8" />
  <Stadium t={t} /><Trophy x={-2.8} z={-4.6} t={t} /><BallHero x={3.1} z={-2.6} t={t} bounce={0.35} />
  <Person p={[0.7, 0, -0.9]} h={5.8} look={cr7} f={f} pose={{ mood: "smile", arms: "point", armK: 0.95, lookX: -0.35 }} />
  {t < 3.12 ? <B k={1} frame="#e0483e" lines={[{ t: "992", s: 170, c: "#ffd36a" }, { t: "RONALDO SCORES AGAIN", s: 80, c: "#f5f7fa" }]} /> : null}
  {t >= 3.12 ? <B k={pop(t, 3.12)} frame="#ffd36a" lines={[{ t: "AL NASSR FINALLY", s: 92, c: "#f5f7fa" }, { t: "LIFT THE TROPHY", s: 100, c: "#ffd36a" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(6.1, 12.47)} impacts={[[6.84, 0.1], [7.88, 0.12], [10.1, 0.11]]} /><Lights warm="#e8eef7" />
  <Stadium t={t} /><BallHero x={0} z={-5.6} t={t} bounce={0.8} />
  <Person p={[-2.5, 0, -1.0]} h={5.6} look={mate} f={f} pose={{ mood: "smile", arms: "point", armK: 0.9, lookX: 0.45 }} />
  <Person p={[2.5, 0, -1.1]} h={5.6} look={rival} f={f} pose={{ mood: t < 9.41 ? "worry" : "smile", arms: "point", armK: 0.85, lookX: -0.45 }} />
  <Person p={[0, 0, -7.6]} h={5.2} look={keeper} f={f} pose={{ mood: "worry", arms: "down" }} />
  {t < 9.41 ? <B k={pop(t, 6.17)} frame="#ffd36a" lines={[{ t: "KUWAIT FINAL: 9'", s: 96, c: "#f5f7fa" }, { t: "AL-GHAMDI SCORES", s: 92, c: "#ffd36a" }]} /> : null}
  {t >= 9.41 ? <B k={pop(t, 9.41)} frame="#2ecc71" lines={[{ t: "TONEY PENALTY", s: 104, c: "#f5f7fa" }, { t: "LEVELS IT 1-1", s: 104, c: "#2ecc71" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(12.47, 18.3)} impacts={[[12.64, 0.11], [15.11, 0.14], [17.79, 0.11]]} /><Lights warm="#ffe0b8" />
  <Stadium t={t} /><BallHero x={1.9} z={-3.2} t={t} bounce={t > 15.11 ? 1.1 : 0.15} />
  <Person p={[-1.4, 0, -0.9]} h={5.9} look={cr7} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.95, lookX: 0.4 }} />
  <Person p={[0, 0, -7.6]} h={5.2} look={keeper} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4 }} />
  <Box p={[0, 0.04, -3.2]} s={[0.5, 0.06, 0.5]} color="#f5f7fa" line={0} />
  {t < 15.11 ? <B k={pop(t, 12.54)} frame="#e0483e" lines={[{ t: "72ND MINUTE", s: 112, c: "#f5f7fa" }, { t: "RONALDO STEPS UP...", s: 84, c: "#ff6a4a" }]} /> : null}
  {t >= 15.11 ? <B k={pop(t, 15.11)} frame="#ffd36a" lines={[{ t: "PENALTY BURIED!", s: 104, c: "#ffd36a" }, { t: "AL NASSR BACK IN FRONT", s: 76, c: "#f5f7fa" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(18.3, 21.34)} impacts={[[18.63, 0.11], [19.47, 0.12]]} /><Lights warm="#e8eef7" />
  <Stadium t={t} />
  <Pillar x={-2.7} h={4.6} color="#c9a227" label="3" sub="AL NASSR" />
  <Pillar x={2.7} h={2.0} color="#0e7a4a" label="1" sub="AL AHLI" />
  <Person p={[0, 0, -0.9]} h={5.7} look={mate} f={f} pose={{ mood: "smile", arms: "point", armK: 0.9, lookX: -0.4 }} />
  <BallHero x={-3.4} z={-2.2} t={t} bounce={0.5} />
  <B k={pop(t, 18.37)} frame="#ffd36a" lines={[{ t: "MANE SEALS IT", s: 104, c: "#f5f7fa" }, { t: "3-1 AL NASSR", s: 116, c: "#ffd36a" }]} />
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(21.34, 25.11)} impacts={[[21.7, 0.1], [23.37, 0.13]]} /><Lights warm="#ffe0b8" />
  <Stadium t={t} /><Trophy x={2.9} z={-4.8} t={t} s={0.95} />
  {[-3.6, -2.2, -0.8, 0.6].map((x, i) => <group key={x} position={[x, 0, -5.4]}><Box p={[0, 1.5, 0]} s={[1.15, 3.0, 0.3]} color="#3a2a3a" line={1} /><Sign p={[0, 2.2, 0.25]} s={[1.05, 1.05]} text="X" bg="#a83232" fg="#f5f7fa" size={150} frame="#f5f7fa" /><Sign p={[0, 0.75, 0.25]} s={[1.05, 0.7]} text={`FINAL ${i + 1}`} bg="#101828" fg="#8a93a8" size={72} frame="#5a4a66" /></group>)}
  <Person p={[-1.2, 0, -0.9]} h={5.8} look={cr7} f={f} pose={{ mood: "smile", arms: "point", armK: 0.95, lookX: 0.45 }} />
  {t < 23.37 ? <B k={pop(t, 21.41)} frame="#8fd0f2" lines={[{ t: "FOUR STRAIGHT", s: 104, c: "#f5f7fa" }, { t: "FINAL DEFEATS", s: 104, c: "#8fd0f2" }]} /> : null}
  {t >= 23.37 ? <B k={pop(t, 23.37)} frame="#ffd36a" lines={[{ t: "REVENGE", s: 140, c: "#ffd36a" }, { t: "COMPLETE!", s: 116, c: "#f5f7fa" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(25.11, 27.93)} impacts={[[25.11, 0.12], [26.76, 0.12]]} /><Lights warm="#e8eef7" />
  <Stadium t={t} /><Counter t={t} />
  <Person p={[-2.4, 0, -0.9]} h={5.8} look={cr7} f={f} pose={{ mood: "smile", arms: "point", armK: 0.95, lookX: 0.4 }} />
  <BallHero x={3.2} z={-2.4} t={t} bounce={0.4} />
  {t < 27.15 ? <B k={pop(t, 25.18)} frame="#e0483e" lines={[{ t: "992 DOWN", s: 128, c: "#ffd36a" }, { t: "EIGHT FROM 1,000", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 27.15 ? <group position={[0, 6.6, -5.2]}><Sign p={[0, 0, 0]} s={[8.2, 1.7]} text="THE DAILY TOON NEWS" bg="#0c1424" fg="#ffd36a" size={140} frame="#e0483e" /></group> : null}
</>);

const CUTS = [0, 6.1, 12.47, 18.3, 21.34, 25.11, 27.93];
export const FbV171: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0c1424">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1a2a" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0c1424" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1a2a">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#140e1e" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0c1424" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,210,120,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
