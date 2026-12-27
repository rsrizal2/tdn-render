// TDN #134 — Sheikh Hasina plans return 28 Dec 2026 despite death sentence
// Sources Reuters via CNN 25 Dec + Sowetan/Reuters 27 Dec + Al Jazeera 27 Dec.
// Framing: plans/says she will return; NOT crossed/arrested. Sober, no gore.
// Generic stand-ins only: no likeness, no logos. 720x1280 30fps, 1853 frames.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, seg, lerp, clamp, V3 } from "../style/kit";
import { Glow } from "../style/props";
import { Cam, Key, Stars } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const opA: Look = { skin: "#d9a06a", body: "#14663a", outfit: "shirt", shirt: "#14663a", hair: "short", hairColor: "#14141c", shoe: "#101828" };
const opB: Look = { skin: "#8a5a3a", body: "#2a3444", outfit: "shirt", shirt: "#2a3444", hair: "short", hairColor: "#14141c", shoe: "#f5f7fa" };
const opC: Look = { skin: "#f2c894", body: "#7a1f2b", outfit: "shirt", shirt: "#7a1f2b", hair: "long", hairColor: "#2a1a12", shoe: "#101828" };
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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.28) contrast(1.07) brightness(1.02)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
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
const Strip: React.FC<{ text: string; bg: string; fg: string; frame: string }> = ({ text, bg, fg, frame }) => (
  <CanvasPlane p={[0, 0, 0]} s={[9.2, 1.1]} px={[1280, 140]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    let fs = 92; c.font = `900 ${fs}px Inter, Arial`;
    const tw = c.measureText(text).width; if (tw > W - 56) { fs = Math.floor(fs * (W - 56) / tw); c.font = `900 ${fs}px Inter, Arial`; }
    c.fillStyle = fg; c.fillText(text, W / 2, H / 2 + 2);
  }} />
);
/* Dawn border ground, road, distant trees, low sun */
const Sky: React.FC<{ t: number; dawn?: boolean }> = ({ t, dawn }) => (<>
  <Stars p={[0, 11, -12]} s={[30, 12]} t={t} />
  <Ball p={[dawn ? 0 : -7.5, dawn ? 3.2 : 10.5, -11]} r={dawn ? 1.7 : 1.0} color={dawn ? "#ffb35a" : "#f5f0d8"} />
  <Glow p={[dawn ? 0 : -7.5, dawn ? 3.2 : 10.5, -10.5]} r={dawn ? 4.2 : 2.3} color="#ffe9c4" o={0.45} />
  <Box p={[0, -1.5, -4]} s={[32, 0.5, 15]} color="#1d3320" line={0} />
  <Box p={[0, -1.22, -1]} s={[3.4, 0.08, 14]} color="#2a2f38" line={0} />
  {[-1.45, 1.45].map((x, i) => <Box key={i} p={[x, -1.16, -1]} s={[0.16, 0.06, 14]} color="#f5f0d8" line={0} />)}
  {[-8.5, -6, 6, 8.5].map((x, i) => (
    <group key={i}>
      <Cyl p={[x, 0.1, -8.5]} rt={0.14} h={2.6} color="#3a2a18" line={1} />
      <Ball p={[x, 2.0, -8.5]} r={1.25} color={i % 2 ? "#14663a" : "#1d7a44"} s={[1, 1.2, 1]} />
    </group>
  ))}
</>);
/* Border gate hero: twin towers, arch beam, barrier arm, lamps */
const Gate: React.FC<{ p: V3; s?: number; t: number; open?: number }> = ({ p, s = 1, t, open = 0 }) => (
  <group position={p} scale={[s, s, s]}>
    {[-3.1, 3.1].map((x, i) => (
      <group key={i}>
        <Box p={[x, 2.4, 0]} s={[1.7, 7.2, 1.7]} color="#e8ddc8" line={2} />
        <Box p={[x, 6.25, 0]} s={[2.2, 0.55, 2.2]} color="#14663a" line={2} />
        <Box p={[x, 4.4, 0.88]} s={[0.85, 1.25, 0.07]} color="#ffd36a" line={0} />
        <Box p={[x, 2.2, 0.88]} s={[0.85, 1.25, 0.07]} color="#2a3444" line={1} />
        <Ball p={[x, 6.85, 0]} r={0.3} color={Math.floor(t * 2 + i) % 2 ? "#ffd36a" : "#c9a227"} />
        <Glow p={[x, 6.85, 0.6]} r={0.9} color="#ffd36a" o={0.4} />
      </group>
    ))}
    <Box p={[0, 5.7, 0]} s={[8.0, 1.15, 1.5]} color="#0f4a2a" line={2} />
    <Ball p={[0, 5.7, 0.8]} r={0.42} color="#c8102e" s={[1, 1, 0.35]} />
    {[-2.2, 2.2].map((x, i) => <Box key={i} p={[x, 5.7, 0.78]} s={[1.7, 0.5, 0.06]} color="#f5f0d8" line={0} />)}
    <group position={[-2.25, 1.15, 0.9]} rotation={[0, 0, open * 1.15]}>
      {[0, 1, 2, 3].map((i) => <Box key={i} p={[0.62 + i * 1.18, 0, 0]} s={[1.18, 0.34, 0.16]} color={i % 2 ? "#f5f7fa" : "#c8102e"} line={1} />)}
    </group>
    <Cyl p={[-2.25, 0.55, 0.9]} rt={0.34} h={1.1} color="#2a3444" line={2} />
  </group>
);
/* Generic elder figure in sari-like drape, no likeness */
const Elder: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.4) * 0.05, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.45) * 0.1, 0]}>
    <Cyl p={[0, 1.15, 0]} rt={0.58} rb={1.15} h={2.3} color="#e8e2d4" line={2} />
    <Box p={[0.18, 1.55, 0.55]} s={[0.95, 1.7, 0.12]} color="#14663a" line={1} rot={[0, 0, -0.32]} />
    <Ball p={[0, 2.78, 0]} r={0.58} color="#d9a06a" />
    <Ball p={[0, 3.05, -0.12]} r={0.62} color="#e8e2d4" s={[1, 0.82, 1]} />
    <Ball p={[0, 2.72, 0.42]} r={0.44} color="#d9a06a" s={[1, 1.05, 0.6]} />
    <Cyl p={[-0.78, 1.75, 0.3]} rt={0.16} h={1.25} color="#e8e2d4" line={1} rot={[0, 0, 0.5]} />
    <Cyl p={[0.82, 1.9, 0.3]} rt={0.16} h={1.3} color="#e8e2d4" line={1} rot={[0, 0, -0.85]} />
  </group>
);
/* Gavel + sounding block hero */
const Gavel: React.FC<{ p: V3; t: number }> = ({ p, t }) => {
  const hit = Math.pow(Math.max(0, Math.sin(t * 1.5)), 6);
  return (
    <group position={p}>
      <Cyl p={[0, 0.28, 0]} rt={1.9} rb={2.15} h={0.55} color="#3a2a18" line={2} />
      <Cyl p={[0, 0.62, 0]} rt={1.45} h={0.16} color="#5a3a1a" line={1} />
      <group position={[1.7, 2.5 - hit * 0.85, 0]} rotation={[0, 0, -0.72 + hit * 0.28]}>
        <Cyl p={[0, 0, 0]} rt={0.62} h={2.1} color="#7a4a22" line={2} rot={[Math.PI / 2, 0, 0]} />
        {[-0.95, 0.95].map((z, i) => <Cyl key={i} p={[0, 0, z]} rt={0.72} h={0.3} color="#c9a227" line={2} rot={[Math.PI / 2, 0, 0]} />)}
        <Cyl p={[1.9, -0.4, 0]} rt={0.17} h={3.4} color="#5a3a1a" line={1} rot={[0, 0, 1.25]} />
      </group>
      <Glow p={[0, 1.4, 1]} r={1.8} color="#ffd36a" o={0.3 + hit * 0.3} />
    </group>
  );
};
/* Memorial candles, sober */
const Candles: React.FC<{ p: V3; t: number }> = ({ p, t }) => (
  <group position={p}>
    <Box p={[0, 0.1, 0]} s={[7.6, 0.35, 2.4]} color="#23232c" line={2} />
    {Array.from({ length: 13 }, (_, i) => {
      const x = -3.3 + i * 0.55, h = 0.85 + ((i * 37) % 5) * 0.22, fl = 0.85 + Math.sin(t * 6 + i * 1.7) * 0.18;
      return (
        <group key={i} position={[x, 0.28, (i % 3 - 1) * 0.62]}>
          <Cyl p={[0, h / 2, 0]} rt={0.17} h={h} color="#f5f0d8" line={1} />
          <Ball p={[0, h + 0.22, 0]} r={0.15 * fl} color="#ffb35a" s={[0.75, 1.5, 0.75]} />
          <Glow p={[0, h + 0.3, 0.4]} r={0.55} color="#ffb35a" o={0.45} />
        </group>
      );
    })}
  </group>
);
/* Watchtower + checkpoint cones */
const Tower: React.FC<{ p: V3; t: number }> = ({ p, t }) => (
  <group position={p}>
    {[[-0.9, -0.9], [0.9, -0.9], [-0.9, 0.9], [0.9, 0.9]].map(([x, z], i) => (
      <Cyl key={i} p={[x * 0.82, 2.4, z * 0.82]} rt={0.13} h={4.9} color="#3a2a18" line={1} rot={[z * 0.1, 0, -x * 0.1]} />
    ))}
    <Box p={[0, 5.35, 0]} s={[2.7, 1.7, 2.7]} color="#2a3444" line={2} />
    <Box p={[0, 5.5, 1.38]} s={[2.2, 0.85, 0.07]} color="#ffd36a" line={0} />
    <Box p={[0, 6.45, 0]} s={[3.3, 0.4, 3.3]} color="#14663a" line={2} />
    <Ball p={[0, 6.95, 0]} r={0.24} color={Math.floor(t * 2.4) % 2 ? "#ff5a4a" : "#7a1f2b"} />
    <Glow p={[0, 6.95, 0.6]} r={0.95} color="#ff5a4a" o={0.45} />
    {[-2.6, -1.3, 1.3, 2.6].map((x, i) => (
      <group key={i} position={[x, 0, 1.9]}>
        <Cyl p={[0, 0.45, 0]} rt={0.1} rb={0.42} h={0.9} color="#e8641e" line={1} />
        <Box p={[0, 0.48, 0.3]} s={[0.5, 0.2, 0.06]} color="#f5f7fa" line={0} />
      </group>
    ))}
  </group>
);
/* S1 0-6.91 HOOK */
const K1: Key[] = [{ t: 0, pos: [0, 4.8, 16.5], look: [0, 4.9, -6], fov: 60 }, { t: 6.91, pos: [0, 4.4, 13.2], look: [0, 4.9, -6], fov: 56 }];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 5.1, 5.6, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [5.2, 0.1]]} /><Lights warm="#ffe9c4" /><Sky t={t} />
    <Gate p={[0, -1.15, -6.2]} s={1.28} t={t} />
    <Elder p={[0, -1.15, -2.6]} s={1.35} t={t} />
    <Person p={[-5.6, -1.15, -3.2]} h={3.7} look={opA} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [1, 0.4], lookX: 0.5 }} />
    <Person p={[5.7, -1.15, -3.2]} h={3.7} look={opB} f={f} shadow pose={{ mood: "worry", arms: "head", lookX: -0.5, nerv: 0.3 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#0a140e" frame="#38d97a" lines={[{ t: "79: SHEIKH HASINA", s: 112, c: "#f5f7fa" }, { t: "DEATH SENTENCE WAITING", s: 76, c: "#ffd36a" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="SAYS SHE'LL RETURN MONDAY" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S2 6.91-18.77 plan + fled */
const K2: Key[] = [{ t: 6.91, pos: [-1.6, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 18.77, pos: [1.0, 4.3, 14.2], look: [0, 4.9, -6], fov: 55 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 15.5, 16.0, Easing.out(Easing.back(1.8)));
  const walk = seg(t, 8.5, 17.5, Easing.inOut(Easing.cubic));
  return (<>
    <Cam t={t} keys={K2} impacts={[[7.1, 0.09], [10.6, 0.09], [15.6, 0.1]]} /><Lights warm="#ffe9c4" /><Sky t={t} dawn />
    <Gate p={[0, -1.15, -6.6]} s={1.35} t={t} open={walk * 0.55} />
    <Elder p={[-1.8 + walk * 3.4, -1.15, -1.6 - walk * 1.6]} s={1.3} t={t} />
    <Person p={[-5.8, -1.15, -3.2]} h={3.7} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Person p={[5.9, -1.15, -3.2]} h={3.7} look={opA} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#0a140e" frame="#ffd36a" lines={[{ t: "BENAPOLE · DEC 28", s: 112, c: "#ffd36a" }, { t: "PLANS TO CROSS FROM INDIA", s: 68, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="FLED AUGUST 2024 UPRISING" bg="#14263a" fg="#8ae8ff" frame="#3a7ac8" /></group> : null}
  </>);
};
/* S3 18.77-31.59 sentence + UN toll, sober */
const K3: Key[] = [{ t: 18.77, pos: [0, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 31.59, pos: [0, 4.3, 14.0], look: [0, 4.9, -6], fov: 55 }];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 27.5, 28.0, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[19.0, 0.1], [23.5, 0.09], [27.6, 0.1]]} /><Lights warm="#cfe8ff" /><Sky t={t} />
    <Box p={[0, 0.4, -6.4]} s={[9.5, 3.2, 1.2]} color="#2a3444" line={2} />
    {[-3.4, -1.7, 0, 1.7, 3.4].map((x, i) => <Cyl key={i} p={[x, 3.4, -6.2]} rt={0.42} h={3.6} color="#e8ddc8" line={2} />)}
    <Box p={[0, 5.45, -6.3]} s={[10.2, 0.65, 1.5]} color="#e8ddc8" line={2} />
    <Gavel p={[0, -0.9, -3.4]} t={t} />
    <Person p={[-5.4, -1.15, -3.2]} h={3.7} look={opB} f={f} shadow pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [1, 0.4], lookX: 0.5 }} />
    <Person p={[5.5, -1.15, -3.2]} h={3.7} look={opC} f={f} shadow pose={{ mood: "worry", arms: "head", lookX: -0.5, nerv: 0.3 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#120a10" frame="#ff5a4a" lines={[{ t: "NOV 2025: DEATH SENTENCE", s: 84, c: "#ff9a8a" }, { t: "IN ABSENTIA", s: 104, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="UN: UP TO 1,400 KILLED IN 2024" bg="#160a10" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S4 31.59-36.6 quote */
const K4: Key[] = [{ t: 31.59, pos: [1.2, 4.8, 17.6], look: [0, 4.9, -6], fov: 60 }, { t: 36.6, pos: [0, 4.4, 14.4], look: [0, 4.9, -6], fov: 56 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 32.0, 32.5, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[31.8, 0.09], [34.6, 0.1]]} /><Lights warm="#ffe9c4" /><Sky t={t} dawn />
    <Gate p={[-2.6, -1.15, -7]} s={1.15} t={t} />
    <Elder p={[2.0, -1.15, -3.0]} s={1.65} t={t} />
    <Person p={[5.9, -1.15, -3.2]} h={3.7} look={opA} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#0a140e" frame="#38d97a" lines={[{ t: "\"A DEATH WARRANT", s: 104, c: "#f5f7fa" }, { t: "DOES NOT FRIGHTEN ME\"", s: 84, c: "#8affc0" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="SHE DENIES WRONGDOING" bg="#14263a" fg="#8ae8ff" frame="#3a7ac8" /></group> : null}
  </>);
};
/* S5 36.6-49.85 theatre / arrest warning / security */
const K5: Key[] = [{ t: 36.6, pos: [-1.4, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 49.85, pos: [0.6, 4.3, 14.2], look: [0, 4.9, -6], fov: 55 }];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 44.0, 44.5, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[36.9, 0.1], [41.0, 0.09], [44.1, 0.1], [47.5, 0.09]]} /><Lights warm="#cfe8ff" /><Sky t={t} />
    <Gate p={[-2.8, -1.15, -6.8]} s={1.2} t={t} />
    <Tower p={[3.6, -1.15, -5.2]} t={t} />
    <Person p={[-5.6, -1.15, -3.2]} h={3.8} look={opB} f={f} shadow pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [1, 0.4], lookX: 0.5 }} />
    <Person p={[6.0, -1.15, -3.0]} h={3.7} look={opA} f={f} shadow pose={{ mood: "worry", arms: "head", lookX: -0.5, nerv: 0.35 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#120a10" frame="#ffd36a" lines={[{ t: "\"POLITICAL THEATRE\"", s: 104, c: "#ffd36a" }, { t: "GOVERNMENT: SHE WON'T CROSS", s: 64, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="IMMEDIATE ARREST IF SHE RETURNS" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S6 49.85-56.64 clashes toll, sober candles */
const K6: Key[] = [{ t: 49.85, pos: [0, 4.8, 17.4], look: [0, 4.9, -6], fov: 60 }, { t: 56.64, pos: [0, 4.3, 13.8], look: [0, 5, -6], fov: 55 }];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 53.5, 54.0, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[50.1, 0.09], [53.6, 0.09]]} /><Lights warm="#ffe9c4" /><Sky t={t} />
    <Gate p={[0, -1.15, -7.6]} s={1.25} t={t} />
    <Candles p={[0, -1.15, -3.2]} t={t} />
    <Person p={[-5.5, -1.15, -3.0]} h={3.7} look={opC} f={f} shadow pose={{ mood: "worry", arms: "head", lookX: 0.5, nerv: 0.3 }} />
    <Person p={[5.6, -1.15, -3.0]} h={3.7} look={opB} f={f} shadow pose={{ mood: "worry", arms: "head", lookX: -0.5, nerv: 0.3 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#120a10" frame="#ff5a4a" lines={[{ t: "AT LEAST 26 KILLED", s: 108, c: "#ff9a8a" }, { t: "CLASHES SINCE NOVEMBER", s: 76, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="POLICE + RIGHTS GROUPS" bg="#160a10" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S7 56.64-61.77 payoff test */
const K7: Key[] = [{ t: 56.64, pos: [0, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 61.77, pos: [0, 4.3, 13.8], look: [0, 4.9, -6], fov: 55 }];
const S7 = ({ t, f }: Ctx) => {
  const qK = seg(t, 58.6, 59.1, Easing.out(Easing.back(1.8)));
  const brandK = seg(t, 60.85, 61.3, Easing.out(Easing.back(1.7)));
  const open = seg(t, 57.2, 60.4, Easing.inOut(Easing.cubic));
  return (<>
    <Cam t={t} keys={K7} impacts={[[56.9, 0.1], [58.7, 0.1], [60.9, 0.09]]} /><Lights warm="#ffe9c4" /><Sky t={t} dawn />
    <Gate p={[0, -1.15, -6.4]} s={1.32} t={t} open={open * 0.8} />
    <Elder p={[0, -1.15, -2.4]} s={1.4} t={t} />
    <Person p={[-5.7, -1.15, -3.2]} h={3.7} look={opA} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Person p={[5.8, -1.15, -3.2]} h={3.7} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#0a140e" frame="#ffd36a" lines={[{ t: "MONDAY'S TEST", s: 118, c: "#ffd36a" }, { t: "CROSS, OR STAY AWAY?", s: 88, c: "#f5f7fa" }]} />
    {qK > 0.02 && t < 60.85 ? <group position={[0, 8.5, -3.2]} scale={[qK, qK, 1]}><Strip text="A) SHE CROSSES  B) SHE DOESN'T" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[brandK, brandK, 1]}><Strip text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 6.91, 18.77, 31.59, 36.6, 49.85, 56.64, 61.77];
export const TdnV134: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#06140c">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#140e06" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#0a0e16" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#06140c" trans="zoom">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a0e16" trans="whip">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#100a0e" trans="flash">{(c) => <S6 {...c} />}</Scene>
    <Scene start={CUTS[6]} end={CUTS[7]} bg="#140e06" trans="zoom">{(c) => <S7 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(120,255,180,.05)" />
    <Captions />
  </AbsoluteFill>);
};
