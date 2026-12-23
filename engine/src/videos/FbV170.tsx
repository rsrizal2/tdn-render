// FB REEL #170 - "316+ Weapons Before the Christmas Ceasefire" FB 06:00 premake 24 Dec 2026 HQ-30.
// Reuters 23 Dec: at least 19 killed, dozens injured (Ukrainian officials, toll rising); Zelensky:
// 36 ballistic + 40 cruise + 240+ drones; 48h Christmas ceasefire due 21:00 GMT Wed; Russia says
// military/energy targets, will observe truce if Kyiv does. CNN/AP corroborate. 948 frames 31.6s.
// Sober, no gore/comedy, abstract trails only, no impacts on people.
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
const B = ({ k, frame, lines, y = 10.9 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={13.9} bg="#0c1424" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

// Generic toon stand-ins, no real likenesses. Sober winter coats.
const mother: Look = { skin: "#e8b88a", body: "#3a2a3a", outfit: "shirt", shirt: "#5a3a52", hair: "long", hairColor: "#3a2418", shoe: "#0c0c12" };
const father: Look = { skin: "#d9a878", body: "#22303e", outfit: "shirt", shirt: "#2e4256", hair: "short", hairColor: "#2a1c12", shoe: "#0c0c12" };
const official: Look = { skin: "#f0c8a0", body: "#1c2432", outfit: "shirt", shirt: "#24344e", hair: "short", hairColor: "#4a4a4a", shoe: "#0c0c12" };

// Kyiv night skyline in snow: apartment blocks, lit windows, church dome, river band.
const Kyiv = ({ t = 0 }: { t?: number }) => (<>
  <Stars />
  <Ball p={[5.8, 9.6, -12]} r={0.85} color="#e8eef7" />
  <Glow p={[5.8, 9.6, -11.4]} r={2.2} color="#cfe0f7" o={0.35} />
  {[-11, -7.5, -4, 3.5, 7, 10.5].map((x, i) => (
    <group key={x}>
      <Box p={[x, 2.6 + (i % 3) * 0.5, -11.4]} s={[3.0, 5.2 + (i % 3), 0.7]} color={i % 2 ? "#2a3448" : "#232e42"} line={1} />
      {[1.4, 2.6, 3.8, 5.0].map((y) => [-0.8, 0, 0.8].map((dx) => (
        <Box key={y + dx} p={[x + dx, y, -11.0]} s={[0.42, 0.55, 0.06]} color={((x * 7 + y * 3 + dx * 5) % 3 + 3) % 3 < 1.4 ? "#ffd36a" : "#141c2c"} line={0} />
      )))}
    </group>
  ))}
  <Cyl p={[-0.5, 5.2, -11.2]} rt={1.25} h={1.3} color="#c9a227" line={1} />
  <Ball p={[-0.5, 6.25, -11.2]} r={1.05} color="#d9b23c" />
  <Cyl p={[-0.5, 7.5, -11.2]} rt={0.09} h={1.1} color="#ffd36a" line={0} />
  <Box p={[0, -0.06, -2]} s={[34, 0.12, 22]} color="#dfe8f2" line={0} />
  {[-12, -8, -4, 0, 4, 8, 12].map((x, i) => <Box key={x} p={[x, 0.01, -1]} s={[3.6, 0.04, 16]} color={i % 2 ? "#cfdce9" : "#e6eef6"} line={0} />)}
  {Array.from({ length: 26 }, (_, i) => (
    <Ball key={i} p={[-8 + (i * 1.37) % 16, 1 + ((i * 2.13 + t * (0.55 + (i % 4) * 0.13)) % 9), -5 - (i % 5)]} r={0.07} color="#ffffff" ink={0.01} />
  ))}
</>);
// Abstract glowing trails arcing across the sky (no impacts shown).
const Trails = ({ t = 0 }: { t?: number }) => (<>
  {[-5.5, -2.5, 0.5, 3.5].map((x, i) => {
    const ph = (t * 0.22 + i * 0.27) % 1, px = x - 6 + ph * 12, py = 6.4 + Math.sin(ph * Math.PI) * 2.6 + i * 0.35;
    return (<group key={x}>
      <Cyl p={[px - 1.6, py - 0.55, -9.6]} rt={0.055} h={3.4} color="#ffb13c" line={0} rot={[0, 0, 1.15]} />
      <Ball p={[px, py, -9.6]} r={0.17} color="#ffe9a8" ink={0.02} />
      <Glow p={[px, py, -9.2]} r={0.9} color="#ffb13c" o={0.5} />
    </group>);
  })}
</>);
// Christmas wreath on a door, foreground hero.
const WreathDoor = ({ x = -3.4 }: { x?: number }) => (<group position={[x, 0, -3.2]}>
  <Box p={[0, 2.9, 0]} s={[2.7, 5.8, 0.35]} color="#4a3421" line={1} />
  <Box p={[0, 2.9, 0.2]} s={[2.25, 5.3, 0.08]} color="#5a4030" line={0} />
  <Ball p={[0.95, 2.9, 0.35]} r={0.16} color="#c9a227" />
  {Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return <Ball key={i} p={[Math.cos(a) * 0.78, 4.15 + Math.sin(a) * 0.78, 0.42]} r={0.3} color={i % 3 ? "#2e5a3a" : "#3a6e48"} />;
  })}
  {Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2 + 0.4;
    return <Ball key={i} p={[Math.cos(a) * 0.78, 4.15 + Math.sin(a) * 0.78, 0.66]} r={0.11} color="#e0483e" ink={0.02} />;
  })}
  <Ball p={[0, 3.25, 0.6]} r={0.2} color="#c9a227" />
</group>);
// Counter pillar with big number label.
const Pillar = ({ x, h, color, label, sub }: { x: number; h: number; color: string; label: string; sub: string }) => (<group position={[x, 0, -4.8]}>
  <Box p={[0, h / 2, 0]} s={[1.9, h, 1.6]} color={color} line={1} />
  <Box p={[0, h + 0.62, 0.3]} s={[2.55, 1.15, 0.18]} color="#101828" line={1} />
  <Sign p={[0, h + 0.62, 0.45]} s={[2.45, 1.05]} text={label} bg="#101828" fg="#ffd36a" size={110} frame={color} />
  <Sign p={[0, 0.68, 0.95]} s={[2.35, 0.85]} text={sub} bg="#101828" fg="#f5f7fa" size={72} frame={color} />
</group>);
// Memorial candles row, sober.
const Candles = ({ t = 0 }: { t?: number }) => (<group position={[0, 0, -3.6]}>
  <Box p={[0, 0.32, 0]} s={[8.6, 0.64, 1.7]} color="#3a4256" line={1} />
  {Array.from({ length: 9 }, (_, i) => {
    const x = -3.6 + i * 0.9, fl = 1 + Math.sin(t * 6 + i * 1.7) * 0.14;
    return (<group key={i}>
      <Cyl p={[x, 1.15, 0]} rt={0.21} h={1.0 + (i % 3) * 0.28} color="#f5f0e6" line={1} />
      <Ball p={[x, 1.85 + (i % 3) * 0.28, 0.1]} r={0.16 * fl} color="#ffb13c" ink={0.02} s={[0.75, 1.5, 0.75]} />
      <Glow p={[x, 1.9 + (i % 3) * 0.28, 0.5]} r={0.85} color="#ffb13c" o={0.45} />
    </group>);
  })}
</group>);
// Metro shelter arch with bench and signs.
const Metro = () => (<group position={[0, 0, -6.4]}>
  <Box p={[0, 4.6, 0]} s={[11.5, 1.1, 0.6]} color="#2a3448" line={1} />
  {[-5.2, 5.2].map((x) => <Box key={x} p={[x, 2.1, 0]} s={[1.1, 4.2, 0.6]} color="#2a3448" line={1} />)}
  <Sign p={[0, 4.6, 0.42]} s={[5.6, 0.95]} text="METRO SHELTER" bg="#101828" fg="#8fd0f2" size={96} frame="#8fd0f2" />
  <Box p={[0, 0.85, 1.6]} s={[7.2, 0.28, 1.1]} color="#5a4030" line={1} />
  {[-3.1, 3.1].map((x) => <Box key={x} p={[x, 0.4, 1.6]} s={[0.4, 0.8, 0.9]} color="#3a2a1c" line={1} />)}
  {[-2.4, -0.8, 0.8, 2.4].map((x) => <Box key={x} p={[x, 1.35, 1.25]} s={[0.85, 0.75, 0.55]} color="#7a5a3a" line={1} />)}
</group>);
// Giant 48-hour clock hero.
const Clock48 = ({ t = 0 }: { t?: number }) => {
  const a = -t * 0.55;
  return (<group position={[0, 0, -4.6]}>
    <Cyl p={[0, 3.6, 0]} rt={2.65} h={0.42} color="#f5f0e6" line={1} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 3.6, -0.16]} rt={2.85} h={0.3} color="#c9a227" line={1} rot={[Math.PI / 2, 0, 0]} />
    {Array.from({ length: 12 }, (_, i) => {
      const an = (i / 12) * Math.PI * 2;
      return <Box key={i} p={[Math.sin(an) * 2.2, 3.6 + Math.cos(an) * 2.2, 0.28]} s={[0.16, 0.42, 0.06]} color="#101828" line={0} rot={[0, 0, -an]} />;
    })}
    <Box p={[Math.sin(a) * 0.95, 3.6 + Math.cos(a) * 0.95, 0.34]} s={[0.2, 1.95, 0.07]} color="#a83232" line={0} rot={[0, 0, -a]} />
    <Box p={[Math.sin(a * 0.12 + 2.2) * 0.65, 3.6 + Math.cos(a * 0.12 + 2.2) * 0.65, 0.34]} s={[0.26, 1.35, 0.07]} color="#101828" line={0} rot={[0, 0, -(a * 0.12 + 2.2)]} />
    <Ball p={[0, 3.6, 0.42]} r={0.3} color="#c9a227" />
    <Box p={[-1.7, 0.55, 0]} s={[0.5, 1.1, 0.8]} color="#3a2a1c" line={1} />
    <Box p={[1.7, 0.55, 0]} s={[0.5, 1.1, 0.8]} color="#3a2a1c" line={1} />
  </group>);
};

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 5.2)} impacts={[[0.05, 0.12], [2.15, 0.1], [3.83, 0.1]]} /><Lights warm="#ffe0b8" />
  <Kyiv t={t} /><Trails t={t} /><WreathDoor />
  <Person p={[2.5, 0, -1.0]} h={5.6} look={mother} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4 }} />
  {t < 2.15 ? <B k={1} frame="#e0483e" lines={[{ t: "316+ WEAPONS", s: 148, c: "#ffd36a" }, { t: "RUSSIA vs UKRAINE", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 2.15 ? <B k={pop(t, 2.15)} frame="#8fd0f2" lines={[{ t: "HOURS BEFORE THE", s: 88, c: "#f5f7fa" }, { t: "CHRISTMAS CEASEFIRE", s: 88, c: "#8fd0f2" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(5.2, 10.11)} impacts={[[5.2, 0.11], [6.85, 0.1], [8.46, 0.11]]} /><Lights warm="#e8eef7" />
  <Kyiv t={t} /><Trails t={t} />
  <Pillar x={-2.85} h={2.4} color="#a83232" label="36" sub="BALLISTIC" />
  <Pillar x={0} h={3.3} color="#c9a227" label="40" sub="CRUISE" />
  <Pillar x={2.85} h={4.6} color="#2a4a72" label="240+" sub="DRONES" />
  <Person p={[-1.7, 0, -0.9]} h={5.6} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, lookX: 0.4 }} />
  {t < 6.85 ? <B k={pop(t, 5.27)} frame="#e0483e" lines={[{ t: "36 BALLISTIC", s: 116, c: "#ff6a4a" }, { t: "MISSILES FIRED", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 6.85 && t < 8.46 ? <B k={pop(t, 6.85)} frame="#ffd36a" lines={[{ t: "40 CRUISE MISSILES", s: 100, c: "#ffd36a" }, { t: "UKRAINE SAYS", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 8.46 ? <B k={pop(t, 8.46)} frame="#8fd0f2" lines={[{ t: "240+ DRONES", s: 132, c: "#8fd0f2" }, { t: "IN ONE BARRAGE", s: 92, c: "#f5f7fa" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(10.11, 15.87)} impacts={[[10.11, 0.12], [12.21, 0.1], [14.44, 0.1]]} /><Lights warm="#ffe0b8" />
  <Kyiv t={t} /><Candles t={t} />
  <Person p={[-3.1, 0, -0.9]} h={5.6} look={mother} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4 }} />
  <Person p={[3.1, 0, -0.9]} h={5.6} look={father} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.4 }} />
  {t < 12.21 ? <B k={pop(t, 10.18)} frame="#e0483e" lines={[{ t: "AT LEAST 19 KILLED", s: 104, c: "#ff6a4a" }, { t: "UKRAINIAN OFFICIALS SAY", s: 72, c: "#f5f7fa" }]} /> : null}
  {t >= 12.21 && t < 14.44 ? <B k={pop(t, 12.21)} frame="#ffd36a" lines={[{ t: "DOZENS WOUNDED", s: 112, c: "#f5f7fa" }, { t: "ACROSS UKRAINE", s: 92, c: "#ffd36a" }]} /> : null}
  {t >= 14.44 ? <B k={pop(t, 14.44)} frame="#8fd0f2" lines={[{ t: "THE TOLL IS", s: 104, c: "#f5f7fa" }, { t: "STILL RISING", s: 116, c: "#8fd0f2" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(15.87, 22.86)} impacts={[[15.87, 0.11], [17.99, 0.1], [19.53, 0.11], [21.1, 0.12]]} /><Lights warm="#e8eef7" />
  <Kyiv t={t} /><Metro />
  <Person p={[-2.3, 0, -1.0]} h={5.6} look={mother} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.4 }} />
  <Person p={[0.2, 0, -1.1]} h={4.1} look={father} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.3 }} />
  <Person p={[2.6, 0, -1.0]} h={5.6} look={father} f={f} pose={{ mood: "worry", arms: "point", armK: 0.7, lookX: -0.4 }} />
  {t < 17.99 ? <B k={pop(t, 15.94)} frame="#ffd36a" lines={[{ t: "KYIV + ZAPORIZHZHIA", s: 92, c: "#ffd36a" }, { t: "WERE HIT", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 17.99 && t < 19.53 ? <B k={pop(t, 17.99)} frame="#8fd0f2" lines={[{ t: "FAMILIES SHELTERED", s: 96, c: "#f5f7fa" }, { t: "UNDERGROUND", s: 112, c: "#8fd0f2" }]} /> : null}
  {t >= 19.53 ? <B k={pop(t, 19.53)} frame="#e0483e" lines={[{ t: "ZELENSKY:", s: 92, c: "#f5f7fa" }, { t: "\"UTTERLY SENSELESS EVIL\"", s: 76, c: "#ff6a4a" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(22.86, 27.61)} impacts={[[22.86, 0.11], [23.78, 0.1], [25.62, 0.11]]} /><Lights warm="#ffe0b8" />
  <Kyiv t={t} /><WreathDoor x={3.4} />
  <Person p={[-2.4, 0, -1.0]} h={5.6} look={official} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.85, lookX: 0.4 }} />
  {t < 23.78 ? <B k={pop(t, 22.93)} frame="#8fd0f2" lines={[{ t: "RUSSIA SAYS IT STRUCK", s: 84, c: "#f5f7fa" }, { t: "MILITARY TARGETS", s: 100, c: "#8fd0f2" }]} /> : null}
  {t >= 23.78 && t < 25.62 ? <B k={pop(t, 23.78)} frame="#ffd36a" lines={[{ t: "MILITARY + ENERGY", s: 100, c: "#ffd36a" }, { t: "TARGETS, MOSCOW SAYS", s: 80, c: "#f5f7fa" }]} /> : null}
  {t >= 25.62 ? <B k={pop(t, 25.62)} frame="#8fd0f2" lines={[{ t: "WILL OBSERVE THE TRUCE", s: 84, c: "#f5f7fa" }, { t: "IF KYIV DOES", s: 116, c: "#8fd0f2" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(27.61, 31.59)} impacts={[[27.61, 0.12], [30.31, 0.11]]} /><Lights warm="#e8eef7" />
  <Kyiv t={t} /><Clock48 t={t} />
  <Person p={[-2.9, 0, -1.0]} h={5.6} look={mother} f={f} pose={{ mood: "worry", arms: "down", lookX: 0.35 }} />
  <Person p={[2.9, 0, -1.0]} h={5.6} look={father} f={f} pose={{ mood: "worry", arms: "down", lookX: -0.35 }} />
  {t < 30.31 ? <B k={pop(t, 27.68)} frame="#ffd36a" lines={[{ t: "48-HOUR CEASEFIRE", s: 100, c: "#ffd36a" }, { t: "DUE WEDNESDAY NIGHT", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 30.31 && t < 31.0 ? <B k={pop(t, 30.31)} frame="#e0483e" lines={[{ t: "WILL IT HOLD?", s: 140, c: "#f5f7fa" }, { t: "CHRISTMAS AT WAR", s: 84, c: "#ff6a4a" }]} /> : null}
  {t >= 31.0 ? <group position={[0, 6.3, -5.2]}><Sign p={[0, 0, 0]} s={[8.8, 1.8]} text="THE DAILY TOON NEWS" bg="#0c1424" fg="#ffd36a" size={170} frame="#e0483e" /></group> : null}
</>);

const CUTS = [0, 5.2, 10.11, 15.87, 22.86, 27.61, 31.59];
export const FbV170: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0e1626">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#101a2e" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#141226" trans="ghost">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0e1626" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#101a2e" trans="ghost">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0c1424" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(140,180,255,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
