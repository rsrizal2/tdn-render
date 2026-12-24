// FB REEL #172 - "18 Years or Age 75: Slotkin vs the Supreme Court" FB 18:00 premake 24 Dec 2026 HQ-30.
// Sen. Elissa Slotkin Reform the Court Act (introduced bill only, NOT law): 18-year term / age-75 cap
// whichever first; Thomas 35y, Roberts 21y, Alito 20y phased off only if approved and once a replacement
// is confirmed; turnover about every 2 years; 6-3 conservative majority; Article III lifetime-tenure
// constitutional fight likely. NY Post 22 Dec + FOX 2 Detroit + Fox News, freshness rechecked 24 Dec.
// 938 frames 31.27s. Generic stand-ins, no real likenesses.
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Ball, Cyl, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Glow } from "../style/props";
import { Cam, Key } from "../style/extra";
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
const B = ({ k, frame, lines, y = 10.9 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={13.9} bg="#0c1424" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const senator: Look = { skin: "#f0c8a0", body: "#24344e", outfit: "blazer", shirt: "#2a4a72", hair: "bob", hairColor: "#6a4a2a", shoe: "#0c0c12" };
const justice: Look = { skin: "#e8b88a", body: "#14141c", outfit: "suit", shirt: "#1c1c28", hair: "grey", shoe: "#0c0c12" };
const justice2: Look = { skin: "#8a5a3a", body: "#14141c", outfit: "suit", shirt: "#1c1c28", hair: "grey", shoe: "#0c0c12" };

// Supreme Court facade hero: marble columns, pediment, steps, flag.
const Court = ({ t = 0 }: { t?: number }) => (<>
  <Box p={[0, -0.06, -2]} s={[34, 0.12, 22]} color="#4a5468" line={0} />
  {[-12, -8, -4, 0, 4, 8, 12].map((x, i) => <Box key={x} p={[x, 0.01, -1]} s={[3.6, 0.04, 16]} color={i % 2 ? "#55627a" : "#424e63"} line={0} />)}
  {[0.35, 0.75, 1.15].map((y, i) => <Box key={y} p={[0, y, -5.4 + i * 0.55]} s={[17 - i * 1.6, 0.42, 2.6]} color="#d8d2c4" line={1} />)}
  <Box p={[0, 4.6, -8.6]} s={[16.5, 6.4, 0.7]} color="#e8e2d4" line={1} />
  {[-6.8, -4.55, -2.3, 0, 2.3, 4.55, 6.8].map((x) => <group key={x}>
    <Cyl p={[x, 4.7, -7.6]} rt={0.52} h={6.6} color="#f5f0e6" line={1} />
    <Box p={[x, 8.15, -7.6]} s={[1.35, 0.35, 1.35]} color="#d8d2c4" line={1} />
    <Box p={[x, 1.35, -7.6]} s={[1.35, 0.35, 1.35]} color="#d8d2c4" line={1} />
  </group>)}
  <Box p={[0, 8.55, -8.2]} s={[17.5, 0.55, 2.2]} color="#e8e2d4" line={1} />
  <Box p={[0, 9.35, -8.2]} s={[11.5, 1.1, 1.9]} color="#f0eadd" line={1} rot={[0, 0, 0]} />
  <Ball p={[0, 9.35, -7.1]} r={0.62} color="#c9a227" />
  <Cyl p={[8.6, 6.2, -7.4]} rt={0.09} h={9.5} color="#8a93a8" line={0} />
  <Box p={[9.85, 10.15 + Math.sin(t * 2.2) * 0.08, -7.4]} s={[2.4, 1.25, 0.08]} color="#a83232" line={1} />
  <Box p={[9.85, 10.55 + Math.sin(t * 2.2) * 0.08, -7.34]} s={[2.4, 0.42, 0.08]} color="#f5f7fa" line={0} />
  <Box p={[9.15, 10.4 + Math.sin(t * 2.2) * 0.08, -7.3]} s={[0.95, 0.72, 0.08]} color="#2a4a72" line={0} />
  <Glow p={[0, 9.35, -6.4]} r={2.0} color="#ffe9a8" o={0.45} />
</>);
// Gilded justice chair with year counter sign.
const Chair = ({ x, years, name, drop = 0 }: { x: number; years: string; name: string; drop?: number }) => (
  <group position={[x, -drop, -4.6]}>
    <Box p={[0, 3.5, -0.55]} s={[2.1, 4.6, 0.4]} color="#5a2a2a" line={1} />
    <Box p={[0, 3.5, -0.3]} s={[1.7, 4.1, 0.18]} color="#7a3434" line={0} />
    <Ball p={[0, 6.05, -0.5]} r={0.42} color="#c9a227" />
    <Box p={[0, 1.35, 0.25]} s={[2.2, 0.45, 1.9]} color="#7a3434" line={1} />
    {[-0.9, 0.9].map((dx) => <Cyl key={dx} p={[dx, 0.55, 0.95]} rt={0.16} h={1.1} color="#4a3421" line={1} />)}
    <Sign p={[0, 4.35, -0.12]} s={[1.95, 1.25]} text={years} bg="#101828" fg="#ffd36a" size={150} frame="#c9a227" />
    <Sign p={[0, 0.62, 1.32]} s={[2.15, 0.85]} text={name} bg="#101828" fg="#f5f7fa" size={105} frame="#c9a227" />
  </group>
);
// Giant bill scroll hero.
const Bill = ({ x = 2.9, t = 0 }: { x?: number; t?: number }) => (<group position={[x, 0.4 + Math.sin(t * 1.6) * 0.12, -5.6]}>
  <Box p={[0, 3.2, 0]} s={[3.4, 5.6, 0.28]} color="#f5f0e6" line={1} />
  <Cyl p={[0, 6.15, 0]} rt={0.34} h={3.9} color="#c9a227" line={1} rot={[0, 0, Math.PI / 2]} />
  <Cyl p={[0, 0.25, 0]} rt={0.34} h={3.9} color="#c9a227" line={1} rot={[0, 0, Math.PI / 2]} />
  <Sign p={[0, 5.15, 0.22]} s={[3.0, 0.95]} text="REFORM ACT" bg="#2a4a72" fg="#f5f7fa" size={120} frame="#c9a227" />
  {[4.15, 3.6, 3.05, 2.5].map((y, i) => <Box key={y} p={[0, y, 0.2]} s={[2.6 - i * 0.35, 0.2, 0.06]} color="#8a93a8" line={0} />)}
  <Ball p={[0.95, 1.35, 0.28]} r={0.52} color="#a83232" />
  <Glow p={[0, 3.4, 0.8]} r={2.4} color="#ffe9a8" o={0.35} />
</group>);
// Balance scale hero for 6-3.
const Scale63 = ({ t = 0 }: { t?: number }) => {
  const tilt = Math.sin(t * 1.4) * 0.05 - 0.16;
  return (<group position={[0, 0, -5.2]}>
    <Cyl p={[0, 3.1, 0]} rt={0.22} h={6.2} color="#c9a227" line={1} />
    <Cyl p={[0, 0.3, 0]} rt={1.5} h={0.6} color="#8a6f1e" line={1} />
    <Ball p={[0, 6.55, 0]} r={0.45} color="#ffd36a" />
    <group position={[0, 6.1, 0]} rotation={[0, 0, tilt]}>
      <Box p={[0, 0, 0]} s={[9.6, 0.28, 0.28]} color="#c9a227" line={1} />
      {[-4.4, 4.4].map((dx, side) => <group key={dx} position={[dx, 0, 0]}>
        <Cyl p={[-0.8, -1.0, 0]} rt={0.05} h={2.1} color="#8a93a8" line={0} rot={[0, 0, 0.38]} />
        <Cyl p={[0.8, -1.0, 0]} rt={0.05} h={2.1} color="#8a93a8" line={0} rot={[0, 0, -0.38]} />
        <Cyl p={[0, -2.05, 0]} rt={1.55} h={0.32} color="#8a6f1e" line={1} />
        {Array.from({ length: side === 0 ? 6 : 3 }, (_, i) => (
          <Ball key={i} p={[-0.85 + (i % 3) * 0.85, -1.55 + Math.floor(i / 3) * 0.72, 0]} r={0.42} color={side === 0 ? "#a83232" : "#2a4a72"} />
        ))}
        <Sign p={[0, -3.15, 0.3]} s={[1.7, 1.0]} text={side === 0 ? "6" : "3"} bg="#101828" fg="#ffd36a" size={170} frame="#c9a227" />
      </group>)}
    </group>
  </group>);
};
// Two-year turnover clock hero.
const Clock2 = ({ t = 0 }: { t?: number }) => (<group position={[2.7, 0, -5.4]}>
  <Cyl p={[0, 3.6, 0]} rt={2.55} h={0.4} color="#f5f0e6" line={1} rot={[Math.PI / 2, 0, 0]} />
  <Cyl p={[0, 3.6, -0.12]} rt={2.8} h={0.3} color="#c9a227" line={1} rot={[Math.PI / 2, 0, 0]} />
  {Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return <Ball key={i} p={[Math.sin(a) * 2.1, 3.6 + Math.cos(a) * 2.1, 0.28]} r={0.16} color="#2a3442" />;
  })}
  <group position={[0, 3.6, 0.35]} rotation={[0, 0, -t * 1.5]}>
    <Box p={[0, 0.95, 0]} s={[0.2, 2.0, 0.08]} color="#a83232" line={0} />
  </group>
  <Ball p={[0, 3.6, 0.42]} r={0.3} color="#c9a227" />
  <Sign p={[0, 0.55, 0.4]} s={[3.4, 1.0]} text="EVERY 2 YEARS" bg="#101828" fg="#ffd36a" size={105} frame="#c9a227" />
</group>);

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 8.9)} impacts={[[0.05, 0.12], [3.3, 0.1], [6.47, 0.11]]} /><Lights warm="#ffe0b8" />
  <Court t={t} />
  <Person p={[-2.5, 0, -0.9]} h={5.6} look={senator} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.9, lookX: 0.4 }} />
  {t < 3.3 ? <B k={1} frame="#e0483e" lines={[{ t: "18 YEARS / AGE 75", s: 128, c: "#ffd36a" }, { t: "THOMAS • ROBERTS • ALITO", s: 80, c: "#f5f7fa" }]} /> : null}
  {t >= 3.3 && t < 6.47 ? <B k={pop(t, 3.3)} frame="#8fd0f2" lines={[{ t: "SLOTKIN'S BILL", s: 112, c: "#f5f7fa" }, { t: "REFORM THE COURT ACT", s: 84, c: "#8fd0f2" }]} /> : null}
  {t >= 6.47 ? <B k={pop(t, 6.47)} frame="#ffd36a" lines={[{ t: "END LIFETIME SEATS", s: 100, c: "#ffd36a" }, { t: "ON THE SUPREME COURT", s: 84, c: "#f5f7fa" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(8.9, 18.44)} impacts={[[9.62, 0.1], [12.02, 0.1], [14.35, 0.1], [16.62, 0.12]]} /><Lights warm="#e8eef7" />
  <Court t={t} />
  <Chair x={-3.1} years="35 YRS" name="THOMAS" drop={t > 16.62 ? Math.min(1.1, (t - 16.62) * 0.8) : 0} />
  <Chair x={0} years="21 YRS" name="ROBERTS" drop={t > 17.1 ? Math.min(0.8, (t - 17.1) * 0.8) : 0} />
  <Chair x={3.1} years="20 YRS" name="ALITO" drop={t > 17.55 ? Math.min(0.55, (t - 17.55) * 0.8) : 0} />
  <Person p={[-1.55, 0, -1.6]} h={5.4} look={justice2} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.3 }} />
  <Person p={[1.55, 0, -1.6]} h={5.4} look={justice} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.3 }} />
  {t < 12.02 ? <B k={pop(t, 8.97)} frame="#e0483e" lines={[{ t: "FIRST IN LINE", s: 116, c: "#ff6a4a" }, { t: "THOMAS — 35 YEARS", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 12.02 && t < 14.35 ? <B k={pop(t, 12.02)} frame="#ffd36a" lines={[{ t: "ROBERTS — 21 YEARS", s: 92, c: "#f5f7fa" }, { t: "CHIEF JUSTICE", s: 92, c: "#ffd36a" }]} /> : null}
  {t >= 14.35 && t < 16.29 ? <B k={pop(t, 14.35)} frame="#ffd36a" lines={[{ t: "ALITO — 20 YEARS", s: 100, c: "#f5f7fa" }, { t: "ALL PAST 18", s: 100, c: "#ff6a4a" }]} /> : null}
  {t >= 16.29 ? <B k={pop(t, 16.29)} frame="#8fd0f2" lines={[{ t: "PHASED OFF ONCE A", s: 92, c: "#f5f7fa" }, { t: "REPLACEMENT IS CONFIRMED", s: 72, c: "#8fd0f2" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(18.44, 21.44)} impacts={[[18.44, 0.11], [20.62, 0.1]]} /><Lights warm="#ffe0b8" />
  <Court t={t} /><Bill x={-3.0} t={t} /><Clock2 t={t} />
  <Person p={[0.2, 0, -0.9]} h={5.6} look={senator} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, lookX: 0.45 }} />
  {t < 20.27 ? <B k={pop(t, 18.51)} frame="#8fd0f2" lines={[{ t: "REGULAR TURNOVER", s: 100, c: "#f5f7fa" }, { t: "PROMISED", s: 104, c: "#8fd0f2" }]} /> : null}
  {t >= 20.27 ? <B k={pop(t, 20.27)} frame="#ffd36a" lines={[{ t: "ABOUT EVERY", s: 104, c: "#f5f7fa" }, { t: "2 YEARS", s: 140, c: "#ffd36a" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(21.44, 28.03)} impacts={[[21.44, 0.12], [22.65, 0.12], [24.43, 0.11], [26.78, 0.11]]} /><Lights warm="#e8eef7" />
  <Court t={t} /><Scale63 t={t} />
  <Person p={[-3.3, 0, -1.0]} h={5.5} look={justice} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.8, lookX: 0.4 }} />
  <Person p={[3.3, 0, -1.0]} h={5.5} look={senator} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4 }} />
  {t < 24.09 ? <B k={pop(t, 21.51)} frame="#e0483e" lines={[{ t: "BUT CONSERVATIVES HOLD", s: 80, c: "#f5f7fa" }, { t: "6-TO-3 MAJORITY", s: 112, c: "#ff6a4a" }]} /> : null}
  {t >= 24.09 && t < 26.4 ? <B k={pop(t, 24.09)} frame="#ffd36a" lines={[{ t: "ARTICLE III", s: 128, c: "#ffd36a" }, { t: "LIFETIME TENURE", s: 100, c: "#f5f7fa" }]} /> : null}
  {t >= 26.4 ? <B k={pop(t, 26.4)} frame="#e0483e" lines={[{ t: "COULD TRIGGER A", s: 100, c: "#f5f7fa" }, { t: "CONSTITUTIONAL FIGHT", s: 84, c: "#ff6a4a" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(28.03, 31.27)} impacts={[[28.03, 0.12], [29.0, 0.11]]} /><Lights warm="#ffe0b8" />
  <Court t={t} /><Bill x={0} t={t} />
  <Person p={[-3.0, 0, -1.0]} h={5.6} look={senator} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.35 }} />
  <Person p={[3.0, 0, -1.0]} h={5.5} look={justice} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.35 }} />
  {t < 30.55 ? <B k={pop(t, 28.1)} frame="#e0483e" lines={[{ t: "REFORM — OR", s: 116, c: "#f5f7fa" }, { t: "COURT-PACKING?", s: 124, c: "#ffd36a" }]} /> : null}
  {t >= 30.55 ? <group position={[0, 6.3, -5.2]}><Sign p={[0, 0, 0]} s={[8.8, 1.8]} text="THE DAILY TOON NEWS" bg="#0c1424" fg="#ffd36a" size={170} frame="#e0483e" /></group> : null}
</>);

const CUTS = [0, 8.9, 18.44, 21.44, 28.03, 31.27];
export const FbV172: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#141a2a">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101828" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#141a2a" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#101828" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#141a2a" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,140,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
