// FB REEL #167 - "10 Men Beat Chelsea 2-0: VAR Chaos at Stamford Bridge" FB 12:00 premake 23 Dec 2026 HQ-30.
// Aston Villa 10 men won 2-0 at Chelsea: Alysson first-half brace (7 in 7 league, both Manzambi assists),
// Joao Gomes sent off 55' second yellow, Alysson straight red overturned to yellow after VAR review,
// two Chelsea goals disallowed offside, 12 league unbeaten, Villa seventh. NBC Sports + AVFC official,
// supported SuperSport + Sky Sports. 818 frames 27.24s. Generic toon stand-ins, no real likenesses/logos.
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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.22) contrast(1.07) brightness(1.02)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
      <ThreeCanvas width={720} height={1280} camera={{ fov: 60, position: [0, 2, 8], near: 0.1, far: 200 }} gl={{ antialias: true }}>
        <color attach="background" args={[bg]} />{children({ t, f })}
      </ThreeCanvas>
      {!first && trans === "flash" ? <AbsoluteFill style={{ background: "#fff", opacity: 1 - clamp(f / 7) }} /> : null}
    </AbsoluteFill>
  );
};

const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#ffd36a" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; const tw = c.measureText(l.t).width; const fs = tw > W - 56 ? Math.floor(s * (W - 56) / tw) : s; c.font = `900 ${fs}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
const B = ({ k, frame, lines, y = 10.9 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={13.9} bg="#0a1226" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
// Cinematic push-in with a slow lateral drift each scene (no static shot).
const K = (a: number, b: number, dx = 0.7): Key[] => [{ t: a, pos: [-dx, 4.5, 11.8], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [dx, 4.15, 10.1], look: [0, 4.5, -6], fov: 57 }];

const villa: Look = { skin: "#c98a5a", body: "#7a1f3d", outfit: "shirt", shirt: "#8fd0f2", hair: "short", hairColor: "#140c08", shoe: "#f5f7fa" };
const villa2: Look = { skin: "#8a5a3a", body: "#7a1f3d", outfit: "shirt", shirt: "#8fd0f2", hair: "swept", hairColor: "#140c08", shoe: "#ffd36a" };
const chelsea: Look = { skin: "#f0c8a0", body: "#123a8a", outfit: "shirt", shirt: "#1e56c8", hair: "short", hairColor: "#3a2412", shoe: "#f5f7fa" };
const ref: Look = { skin: "#e8b88a", body: "#15151c", outfit: "shirt", shirt: "#23232e", hair: "short", hairColor: "#222222", shoe: "#0c0c12" };

// Stamford Bridge stand-in: blue seat tiers with crowd dots, roof, floodlights, ad boards, striped pitch, goal.
const Stadium = ({ t = 0 }: { t?: number }) => (<>
  <Box p={[0, 6.4, -12.4]} s={[36, 7.6, 0.7]} color="#12275c" line={1} />
  {[3.6, 5.0, 6.4, 7.8].map((y, r) => <Box key={y} p={[0, y, -11.95]} s={[34, 1.15, 0.25]} color={r % 2 ? "#1e56c8" : "#173f96"} line={0} />)}
  {Array.from({ length: 72 }, (_, i) => {
    const x = -15.5 + (i % 24) * 1.35, y = 3.7 + Math.floor(i / 24) * 1.45 + Math.abs(Math.sin(t * 3 + i * 1.7)) * 0.16;
    const cols = ["#f5f7fa", "#8fd0f2", "#ffd36a", "#e8b88a", "#7a1f3d"];
    return <Ball key={i} p={[x, y, -11.7]} r={0.3} color={cols[i % 5]} />;
  })}
  <Box p={[0, 10.6, -11.6]} s={[36, 0.55, 3.2]} color="#0c1a40" line={1} rot={[0.12, 0, 0]} />
  {[-11, 11].map((x) => (<group key={x}>
    <Cyl p={[x, 7.6, -10.6]} rt={0.16} h={7.6} color="#3a4358" line={1} />
    <Box p={[x, 11.5, -10.6]} s={[2.6, 1.15, 0.3]} color="#101828" line={1} />
    {[-0.8, 0, 0.8].map((dx) => <Ball key={dx} p={[x + dx, 11.5, -10.35]} r={0.32} color="#fff6d8" />)}
    <Glow p={[x, 11.5, -10.0]} r={2.6} color="#fff2c0" o={0.5} />
  </group>))}
  {[-9, -4.5, 0, 4.5, 9].map((x, i) => <Box key={x} p={[x, 1.05, -8.6]} s={[4.3, 1.5, 0.22]} color={i % 2 ? "#f5f7fa" : "#123a8a"} line={1} />)}
  <Box p={[0, -0.08, -1]} s={[36, 0.16, 24]} color="#1d7a3a" line={0} />
  {[-12, -8, -4, 0, 4, 8, 12].map((x, i) => <Box key={x} p={[x, 0.02, -1]} s={[3.8, 0.05, 20]} color={i % 2 ? "#249a48" : "#176b32"} line={0} />)}
  <Box p={[0, 0.06, -3.2]} s={[15, 0.06, 0.28]} color="#f5f7fa" line={0} />
  <Cyl p={[0, 0.07, -3.2]} rt={2.1} h={0.05} color="#f5f7fa" line={0} />
  <Cyl p={[0, 0.09, -3.2]} rt={1.85} h={0.05} color="#1d7a3a" line={0} />
</>);
// Goal with net lines, hero scale.
const Goal = ({ x = 3.4, z = -6.4 }: { x?: number; z?: number }) => (<group position={[x, 0, z]}>
  {[-2.1, 2.1].map((dx) => <Cyl key={dx} p={[dx, 1.9, 0]} rt={0.11} h={3.8} color="#f5f7fa" line={1} />)}
  <Cyl p={[0, 3.8, 0]} rt={0.11} h={4.4} color="#f5f7fa" line={1} rot={[0, 0, Math.PI / 2]} />
  {[-1.6, -0.8, 0, 0.8, 1.6].map((dx) => <Box key={dx} p={[dx, 1.9, -0.75]} s={[0.045, 3.7, 0.045]} color="#dfe8f2" line={0} />)}
  {[0.7, 1.6, 2.5, 3.4].map((y) => <Box key={y} p={[0, y, -0.75]} s={[4.2, 0.045, 0.045]} color="#dfe8f2" line={0} />)}
  <Box p={[0, 1.9, -0.85]} s={[4.3, 3.8, 0.06]} color="#bcd2e8" line={0} />
</group>);
// Giant match ball hero with black patches.
const MatchBall = ({ p, r = 1.05, spin = 0 }: { p: V3; r?: number; spin?: number }) => (<group position={p} rotation={[spin, spin * 1.4, 0]}>
  <Ball p={[0, 0, 0]} r={r} color="#f7f9fc" />
  {[[0.55, 0.55, 0.72], [-0.62, 0.35, 0.7], [0.1, -0.68, 0.72], [-0.3, -0.25, 0.92], [0.78, -0.35, 0.45]].map((q, i) =>
    <Ball key={i} p={[q[0] * r, q[1] * r, q[2] * r]} r={r * 0.34} color="#14141c" />)}
  <Glow p={[0, 0, r * 0.9]} r={r * 1.9} color="#ffffff" o={0.28} />
</group>);
// Giant referee card hero.
const GiantCard = ({ x, color, tilt = 0.1, label }: { x: number; color: string; tilt?: number; label: string }) => (<group position={[x, 3.1, -4.6]} rotation={[0, 0, tilt]}>
  <Box p={[0, 0, 0]} s={[2.5, 3.7, 0.22]} color={color} line={1} />
  <Box p={[0, 1.35, 0.14]} s={[2.5, 0.55, 0.06]} color="#101828" line={0} />
  <Sign p={[0, -0.45, 0.16]} s={[2.3, 1.15]} text={label} bg={color} fg="#101828" size={120} frame={color} />
  <Glow p={[0, 0, 0.7]} r={2.9} color={color} o={0.4} />
</group>);
// VAR monitor hero: screen with pitch lines + offside line.
const VarScreen = ({ x = 0, lineColor = "#ff3b30", t = 0 }: { x?: number; lineColor?: string; t?: number }) => (<group position={[x, 0, -6.2]}>
  <Box p={[0, 3.9, 0]} s={[6.6, 4.3, 0.35]} color="#101828" line={1} />
  <Box p={[0, 3.9, 0.22]} s={[6.0, 3.7, 0.08]} color="#14532e" line={0} />
  {[-2.2, -1.1, 0, 1.1, 2.2].map((dx, i) => <Box key={dx} p={[dx, 3.9, 0.28]} s={[1.0, 3.7, 0.04]} color={i % 2 ? "#1d7a3a" : "#176b32"} line={0} />)}
  <Box p={[0.85 + Math.sin(t * 1.6) * 0.08, 3.9, 0.34]} s={[0.16, 3.7, 0.05]} color={lineColor} line={0} />
  <Box p={[-0.9, 3.9, 0.34]} s={[0.12, 3.7, 0.05]} color="#f5f7fa" line={0} />
  <Ball p={[0.85, 4.9, 0.42]} r={0.3} color="#ffd36a" />
  <Ball p={[-0.9, 3.1, 0.42]} r={0.3} color="#8fd0f2" />
  <Sign p={[0, 6.35, 0.25]} s={[3.4, 0.95]} text="VAR CHECK" bg="#a83232" fg="#f5f7fa" size={105} frame="#f5f7fa" />
  <Cyl p={[0, 0.9, 0]} rt={0.22} h={1.8} color="#3a4358" line={1} />
  <Box p={[0, 0.16, 0]} s={[3.4, 0.32, 1.2]} color="#23232e" line={1} />
</group>);
// League ladder hero: steps up to a glowing 7.
const Ladder = ({ t = 0 }: { t?: number }) => (<group position={[-3.1, 0, -5.6]}>
  {[0, 1, 2, 3, 4].map((i) => <Box key={i} p={[i * 1.15, 0.55 + i * 0.85, 0]} s={[1.5, 1.1 + i * 1.7, 1.5]} color={i === 4 ? "#7a1f3d" : "#2a3448"} line={1} />)}
  <Sign p={[4.6, 5.6 + Math.abs(Math.sin(t * 2.2)) * 0.18, 0.85]} s={[2.0, 1.7]} text="7th" bg="#7a1f3d" fg="#ffd36a" size={210} frame="#ffd36a" />
  <Glow p={[4.6, 5.6, 1.1]} r={2.4} color="#ffd36a" o={0.45} />
</group>);
// Christmas tree with baubles + star.
const XmasTree = ({ x = 3.3, t = 0 }: { x?: number; t?: number }) => (<group position={[x, 0, -5.2]}>
  <Cyl p={[0, 0.45, 0]} rt={0.34} h={0.9} color="#5a3a22" line={1} />
  {[1.9, 1.45, 0.95].map((r, i) => <Cyl key={r} p={[0, 1.7 + i * 1.25, 0]} rt={0.12} rb={r} h={2.0} color={i % 2 ? "#176b32" : "#1d7a3a"} line={1} />)}
  {Array.from({ length: 14 }, (_, i) => {
    const y = 1.3 + i * 0.3, a = i * 2.4 + t * 0.4, rr = 1.75 - i * 0.1;
    const cols = ["#ff3b30", "#ffd36a", "#8fd0f2", "#f5f7fa"];
    return <Ball key={i} p={[Math.sin(a) * rr * 0.72, y, Math.cos(a) * rr * 0.55 + 0.45]} r={0.17} color={cols[i % 4]} />;
  })}
  <Ball p={[0, 5.15, 0.25]} r={0.42} color="#ffd36a" />
  <Glow p={[0, 5.15, 0.7]} r={1.5} color="#ffd36a" o={0.65} />
</group>);

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 4.91, 0.55)} impacts={[[0.05, 0.13], [0.66, 0.11], [2.4, 0.1]]} /><Lights warm="#ffe9c8" />
  <Stadium t={t} /><Goal x={3.6} z={-6.8} />
  <MatchBall p={[-0.2, 1.15 + Math.abs(Math.sin(t * 2.6)) * 0.35, -2.4]} r={1.0} spin={t * 0.9} />
  <Person p={[-2.35, 0, -1.0]} h={5.7} look={villa} f={f} pose={{ mood: "laugh", arms: "up", armK: 0.95, lookX: 0.35, air: Math.abs(Math.sin(t * 3.2)) * 0.5 }} />
  <Person p={[2.45, 0, -1.05]} h={5.6} look={chelsea} f={f} pose={{ mood: "shock", arms: "head", armK: 0.9, lookX: -0.4, nerv: 0.55 }} />
  {t < 2.4 ? <B k={1} frame="#ffd36a" lines={[{ t: "10 MEN", s:158, c: "#ffd36a" }, { t: "CHELSEA 0-2", s:118, c: "#f5f7fa" }]} /> : null}
  {t >= 2.4 ? <B k={pop(t, 2.4)} frame="#8fd0f2" lines={[{ t: "HOW DID VILLA WIN", s:92, c: "#f5f7fa" }, { t: "A MAN DOWN?", s:112, c: "#8fd0f2" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(4.91, 11.45, -0.7)} impacts={[[6.02, 0.12], [6.36, 0.11], [9.45, 0.1]]} /><Lights warm="#fff2d8" />
  <Stadium t={t} /><Goal x={3.3} z={-6.2} />
  <MatchBall p={[lerp(-1.1, 3.3, seg(t, 5.9, 6.7)), lerp(1.0, 2.5, seg(t, 5.9, 6.7)) + Math.sin(seg(t, 5.9, 6.7) * Math.PI) * 0.9, -3.4]} r={0.92} spin={t * 1.6} />
  <Person p={[-2.2, 0, -1.0]} h={5.7} look={villa} f={f} pose={{ mood: "grin", arms: t < 6.8 ? "point" : "up", armK: 0.92, lookX: 0.45 }} />
  <Person p={[0.55, 0, -1.35]} h={5.45} look={villa2} f={f} pose={{ mood: "smile", arms: "point", armK: 0.85, lookX: -0.35 }} />
  {t < 7.67 ? <B k={pop(t, 4.98)} frame="#ffd36a" lines={[{ t: "ALYSSON SCORES TWICE", s:84, c: "#f5f7fa" }, { t: "BEFORE HALF-TIME", s:96, c: "#ffd36a" }]} /> : null}
  {t >= 7.67 && t < 9.45 ? <B k={pop(t, 7.67)} frame="#8fd0f2" lines={[{ t: "7 GOALS IN 7", s:124, c: "#ffd36a" }, { t: "LEAGUE GAMES", s:96, c: "#f5f7fa" }]} /> : null}
  {t >= 9.45 ? <B k={pop(t, 9.45)} frame="#ffd36a" lines={[{ t: "BOTH SET UP BY", s:92, c: "#f5f7fa" }, { t: "JOHAN MANZAMBI", s:100, c: "#8fd0f2" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(11.45, 16.91, 0.65)} impacts={[[12.92, 0.13], [14.43, 0.12], [15.66, 0.12]]} /><Lights warm="#e8eef7" />
  <Stadium t={t} />
  {t < 14.82 ? <GiantCard x={-2.9} color="#e5233a" tilt={-0.1} label="RED" /> : null}
  {t >= 14.82 ? <VarScreen x={-2.6} lineColor={t < 15.66 ? "#ff3b30" : "#ffd36a"} t={t} /> : null}
  {t >= 15.66 ? <GiantCard x={3.15} color="#ffd23a" tilt={0.12} label="YELLOW" /> : null}
  <Person p={[0.35, 0, -1.0]} h={5.6} look={ref} f={f} pose={{ mood: "deadpan", arms: "point", armK: 0.95, lookX: t < 14.82 ? -0.45 : 0.4 }} />
  <Person p={[2.5, 0, -1.15]} h={5.55} look={villa} f={f} pose={{ mood: t < 15.66 ? "shock" : "grin", arms: t < 15.66 ? "head" : "up", armK: 0.9, lookX: -0.4, nerv: t < 15.66 ? 0.6 : 0 }} />
  {t < 13.15 ? <B k={pop(t, 11.52)} frame="#e5233a" lines={[{ t: "JOAO GOMES", s:112, c: "#f5f7fa" }, { t: "SENT OFF!", s:124, c: "#ff6a4a" }]} /> : null}
  {t >= 13.15 && t < 14.82 ? <B k={pop(t, 13.15)} frame="#e5233a" lines={[{ t: "ALYSSON SAW RED", s:100, c: "#ff6a4a" }, { t: "TOO...", s:112, c: "#f5f7fa" }]} /> : null}
  {t >= 14.82 ? <B k={pop(t, 14.82)} frame="#ffd36a" lines={[{ t: "VAR OVERTURNED IT", s:88, c: "#f5f7fa" }, { t: "RED -> YELLOW", s:112, c: "#ffd36a" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(16.91, 20.39, -0.6)} impacts={[[17.5, 0.11], [18.33, 0.12], [19.73, 0.12]]} /><Lights warm="#e8eef7" />
  <Stadium t={t} /><Goal x={3.5} z={-6.6} /><VarScreen x={-2.7} lineColor="#ff3b30" t={t} />
  <MatchBall p={[3.5, 2.3 + Math.sin(t * 2.2) * 0.18, -6.2]} r={0.85} spin={t} />
  <group position={[1.15, 3.5, -3.6]} rotation={[0, 0, -0.16]}>
    <Cyl p={[0, -1.5, 0]} rt={0.07} h={3.4} color="#f5f7fa" line={1} />
    <Box p={[0.62, 0.55, 0]} s={[1.35, 0.95, 0.08]} color="#ffd23a" line={1} />
    <Box p={[0.62, 0.55, 0.06]} s={[1.35, 0.3, 0.04]} color="#e5233a" line={0} />
  </group>
  <Person p={[-0.6, 0, -1.0]} h={5.6} look={chelsea} f={f} pose={{ mood: t < 18.33 ? "grin" : "shock", arms: t < 18.33 ? "up" : "head", armK: 0.92, lookX: 0.4, nerv: t < 18.33 ? 0 : 0.6 }} />
  <Person p={[2.55, 0, -1.1]} h={5.5} look={villa} f={f} pose={{ mood: "grin", arms: "point", armK: 0.85, lookX: -0.4 }} />
  {t < 18.33 ? <B k={pop(t, 16.98)} frame="#1e56c8" lines={[{ t: "CHELSEA SCORED", s:104, c: "#8fd0f2" }, { t: "TWICE...", s:124, c: "#f5f7fa" }]} /> : null}
  {t >= 18.33 ? <B k={pop(t, 18.33)} frame="#e5233a" lines={[{ t: "VAR: BOTH GOALS", s:96, c: "#f5f7fa" }, { t: "OFFSIDE x2", s:132, c: "#ff6a4a" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(20.39, 23.82, 0.55)} impacts={[[20.39, 0.12], [22.61, 0.11]]} /><Lights warm="#ffe9c8" />
  <Stadium t={t} /><Ladder t={t} /><XmasTree t={t} />
  <Person p={[-0.5, 0, -0.95]} h={5.7} look={villa} f={f} pose={{ mood: "laugh", arms: "up", armK: 0.95, lookX: 0.3, air: Math.abs(Math.sin(t * 3.4)) * 0.45 }} />
  <Person p={[1.9, 0, -1.2]} h={5.45} look={villa2} f={f} pose={{ mood: "grin", arms: "up", armK: 0.9, lookX: -0.25 }} />
  {t < 22.07 ? <B k={pop(t, 20.46)} frame="#ffd36a" lines={[{ t: "12 LEAGUE GAMES", s:100, c: "#f5f7fa" }, { t: "UNBEATEN", s:132, c: "#ffd36a" }]} /> : null}
  {t >= 22.07 ? <B k={pop(t, 22.07)} frame="#8fd0f2" lines={[{ t: "VILLA CLIMB TO 7TH", s:88, c: "#f5f7fa" }, { t: "AT CHRISTMAS", s:112, c: "#8fd0f2" }]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(23.82, 27.24, -0.5)} impacts={[[23.82, 0.12], [25.23, 0.11]]} /><Lights warm="#e8eef7" />
  <Stadium t={t} /><VarScreen x={-2.8} lineColor="#ffd36a" t={t} />
  <MatchBall p={[2.9, 1.6 + Math.abs(Math.sin(t * 2.8)) * 0.5, -3.6]} r={1.05} spin={t * 1.2} />
  <Person p={[-0.7, 0, -1.0]} h={5.6} look={villa} f={f} pose={{ mood: "grin", arms: "shrug", armK: 0.9, lookX: 0.35 }} />
  <Person p={[2.0, 0, -1.1]} h={5.55} look={chelsea} f={f} pose={{ mood: "worry", arms: "shrug", armK: 0.9, lookX: -0.35, nerv: 0.45 }} />
  {t < 25.23 ? <B k={pop(t, 23.89)} frame="#ffd36a" lines={[{ t: "DID VAR SAVE VILLA?", s:84, c: "#ffd36a" }, { t: "A or B?", s:112, c: "#f5f7fa" }]} /> : null}
  {t >= 25.23 && t < 26.64 ? <B k={pop(t, 25.23)} frame="#1e56c8" lines={[{ t: "OR DID CHELSEA", s:100, c: "#f5f7fa" }, { t: "BOTTLE IT?", s:124, c: "#8fd0f2" }]} /> : null}
  {t >= 26.64 ? <group position={[0, 6.4, -5.4]}><Sign p={[0, 0, 0]} s={[8.8, 1.8]} text="THE DAILY TOON NEWS" bg="#0a1226" fg="#ffd36a" size={170} frame="#e5233a" /></group> : null}
</>);

const CUTS = [0, 4.91, 11.45, 16.91, 20.39, 23.82, 27.24];
export const FbV167: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a1a3d">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0d2148" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#14102a" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1a3d" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0d2a1e" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#0a1226">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(140,190,255,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
