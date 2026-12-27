// TDN #137 — Frank Ocean first new song since 2020, Instagram only, 27 Dec 2026
// Sources The Fader + iHeart/Z100 27 Dec 2026; Taylor Russell via Rolling Stone.
// Generic toon stand-ins only: no copyrighted audio, art, likeness, logos.
// "My Letter" is a fan nickname only. No album/play-count claims.
// 720x1280 30fps native, 1852 frames, 61.73s.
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
const opA: Look = { skin: "#f2c894", body: "#1d4a9a", outfit: "shirt", shirt: "#1d4a9a", hair: "short", hairColor: "#2a1a12", shoe: "#101828" };
const opB: Look = { skin: "#8a5a3a", body: "#c8a21d", outfit: "shirt", shirt: "#c8a21d", hair: "short", hairColor: "#14141c", shoe: "#f5f7fa" };
const opC: Look = { skin: "#d9a06a", body: "#14663a", outfit: "shirt", shirt: "#14663a", hair: "long", hairColor: "#3a1a0a", shoe: "#101828" };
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
/* Night ocean: stars, moon, waves, snowy shore strip */
const Sky: React.FC<{ t: number }> = ({ t }) => (<>
  <Stars p={[0, 11, -12]} s={[30, 12]} t={t} />
  <Ball p={[7.5, 10.5, -11]} r={1.0} color="#f5f0d8" />
  <Glow p={[7.5, 10.5, -10.5]} r={2.3} color="#ffe9c4" o={0.4} />
  <Box p={[0, -1.5, -4]} s={[32, 0.5, 15]} color="#0e2a3a" line={0} />
  <Box p={[0, -1.22, -2]} s={[32, 0.08, 0.4]} color="#f5f0d8" line={0} />
  {Array.from({ length: 10 }, (_, i) => (
    <Box key={i} p={[-8 + i * 1.8 + Math.sin(t * 1.4 + i * 1.7) * 0.35, -1.05, -6.5 - (i % 3) * 1.4]} s={[1.3, 0.16, 0.3]} color={i % 2 ? "#2a7ab0" : "#8ae8ff"} line={0} rot={[0, 0, Math.sin(t * 1.4 + i) * 0.12]} />
  ))}
  {Array.from({ length: 16 }, (_, i) => {
    const k = ((t * 0.1 + i / 16) % 1);
    return <Ball key={i} p={[-7 + (i * 0.93) % 14 + Math.sin(t + i) * 0.3, 10 - k * 11, -5 - (i % 3)]} r={0.09} color="#ffffff" />;
  })}
</>);
/* Giant generic phone hero: screen, play button, waveform bars, no logos */
const Phone: React.FC<{ p: V3; s?: number; t: number; wave?: boolean }> = ({ p, s = 1, t, wave = true }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.3) * 0.12, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.5) * 0.14, Math.sin(t * 0.6) * 0.03]}>
    <Box p={[0, 0, 0]} s={[3.1, 6.2, 0.35]} color="#14141c" line={2} />
    <Box p={[0, 0, 0.2]} s={[2.75, 5.75, 0.08]} color="#123a5a" line={0} />
    <Box p={[0, 2.45, 0.26]} s={[1.1, 0.16, 0.05]} color="#8ae8ff" line={0} />
    <Cyl p={[0, 0.75, 0.28]} rt={0.95} h={0.12} color="#f5f7fa" line={2} rot={[Math.PI / 2, 0, 0]} />
    <Box p={[0.12, 0.75, 0.38]} s={[0.62, 0.62, 0.08]} color="#c8102e" line={0} rot={[0, 0, Math.PI / 4]} />
    {wave ? Array.from({ length: 9 }, (_, i) => (
      <Box key={i} p={[-1.05 + i * 0.26, -1.35, 0.28]} s={[0.15, 0.35 + Math.abs(Math.sin(t * 3.2 + i * 0.9)) * 0.95, 0.06]} color={i % 2 ? "#ffd36a" : "#8ae8ff"} line={0} />
    )) : null}
    <Box p={[0, -2.45, 0.26]} s={[1.7, 0.18, 0.05]} color="#2a7ab0" line={0} />
    <Glow p={[0, 0.4, 0.9]} r={2.4} color="#8ae8ff" o={0.4} />
  </group>
);
/* Giant acoustic guitar hero, generic */
const Guitar: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.5) * 0.1, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.45) * 0.12, -0.42 + Math.sin(t * 0.7) * 0.03]}>
    <Ball p={[0, -1.5, 0]} r={1.75} color="#c87a2a" s={[1.05, 1.15, 0.42]} />
    <Ball p={[0, 0.15, 0]} r={1.25} color="#d98a34" s={[1, 1.05, 0.42]} />
    <Ball p={[0, -0.35, 0.5]} r={0.55} color="#2a1608" s={[1, 1, 0.3]} />
    <Cyl p={[0, -0.35, 0.52]} rt={0.72} h={0.08} color="#ffd36a" line={1} rot={[Math.PI / 2, 0, 0]} />
    <Box p={[0, 2.15, 0.18]} s={[0.55, 3.1, 0.3]} color="#5a3a1a" line={2} />
    <Box p={[0, 3.95, 0.18]} s={[0.75, 0.7, 0.34]} color="#3a2410" line={2} />
    {[-0.16, 0, 0.16].map((x, i) => <Box key={i} p={[x, 0.9, 0.56]} s={[0.045, 5.6, 0.03]} color="#f5f0d8" line={0} />)}
    <Box p={[0, -1.85, 0.55]} s={[1.15, 0.24, 0.08]} color="#2a1608" line={0} />
    <Glow p={[0, -0.3, 1]} r={1.9} color="#ffd36a" o={0.4} />
  </group>
);
/* Vinyl record hero */
const Vinyl: React.FC<{ p: V3; s?: number; t: number; label?: string }> = ({ p, s = 1, t, label = "#c8102e" }) => (
  <group position={p} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.4) * 0.15, t * 0.55]}>
    <Cyl p={[0, 0, 0]} rt={2.35} h={0.22} color="#14141c" line={2} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 0, 0.13]} rt={1.75} h={0.06} color="#23232c" line={0} rot={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 0, 0.17]} rt={0.85} h={0.06} color={label} line={0} rot={[Math.PI / 2, 0, 0]} />
    <Ball p={[0, 0, 0.24]} r={0.16} color="#f5f0d8" />
    <Ball p={[1.35, 1.35, 0.2]} r={0.2} color="#8ae8ff" s={[1, 1, 0.4]} />
  </group>
);
/* Christmas tree + gift */
const Tree: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={p} scale={[s, s, s]}>
    <Cyl p={[0, 0.4, 0]} rt={0.3} h={0.9} color="#5a3a1a" line={1} />
    <Cyl p={[0, 2.0, 0]} rt={0.15} rb={2.0} h={2.6} color="#14663a" line={2} />
    <Cyl p={[0, 3.6, 0]} rt={0.12} rb={1.5} h={2.2} color="#1d7a44" line={2} />
    <Cyl p={[0, 5.0, 0]} rt={0.08} rb={1.0} h={1.9} color="#14663a" line={2} />
    <Ball p={[0, 6.25, 0]} r={0.34} color="#ffd36a" />
    <Glow p={[0, 6.25, 0.6]} r={1.1} color="#ffd36a" o={0.5} />
    {Array.from({ length: 12 }, (_, i) => {
      const y = 1.3 + (i % 4) * 1.25, r = 1.75 - (i % 4) * 0.36, a = i * 2.4 + t * 0.15;
      return <Ball key={i} p={[Math.cos(a) * r, y, Math.sin(a) * r * 0.55 + 0.5]} r={0.17} color={["#c8102e", "#ffd36a", "#8ae8ff"][i % 3]} />;
    })}
  </group>
);
const Gift: React.FC<{ p: V3; s?: number; t: number; open?: boolean }> = ({ p, s = 1, t, open = false }) => (
  <group position={[p[0], p[1] + Math.abs(Math.sin(t * 1.8)) * 0.08, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.6) * 0.12, 0]}>
    <Box p={[0, 0.8, 0]} s={[2.2, 1.6, 2.2]} color="#c8102e" line={2} />
    <Box p={[0, 0.8, 0]} s={[0.45, 1.66, 2.26]} color="#ffd36a" line={0} />
    <group position={[open ? -1.7 : 0, open ? 0.5 : 1.85, 0]} rotation={[0, 0, open ? 0.7 : 0]}>
      <Box p={[0, 0, 0]} s={[2.5, 0.5, 2.5]} color="#a81e2e" line={2} />
      <Box p={[0, 0, 0]} s={[0.45, 0.56, 2.56]} color="#ffd36a" line={0} />
    </group>
    {open ? <Glow p={[0, 2.1, 0.6]} r={1.5} color="#ffd36a" o={0.55} /> : null}
  </group>
);
/* Envelope letter hero */
const Envelope: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s = 1, t }) => (
  <group position={[p[0], p[1] + Math.sin(t * 1.4) * 0.14, p[2]]} scale={[s, s, s]} rotation={[0, Math.sin(t * 0.5) * 0.14, Math.sin(t * 0.6) * 0.04]}>
    <Box p={[0, 0, 0]} s={[5.2, 3.5, 0.28]} color="#f5f0d8" line={2} />
    <Box p={[-1.32, 0.82, 0.18]} s={[3.15, 0.16, 0.06]} color="#d8cbb0" line={0} rot={[0, 0, -0.58]} />
    <Box p={[1.32, 0.82, 0.18]} s={[3.15, 0.16, 0.06]} color="#d8cbb0" line={0} rot={[0, 0, 0.58]} />
    <Ball p={[0, 0.15, 0.24]} r={0.52} color="#c8102e" s={[1, 1, 0.35]} />
    <Ball p={[0, 0.15, 0.36]} r={0.24} color="#ffd36a" s={[1, 1, 0.35]} />
    <Box p={[1.85, 1.18, 0.18]} s={[0.85, 1.0, 0.06]} color="#2a7ab0" line={1} />
    <Glow p={[0, 0.2, 0.9]} r={2.0} color="#ffd36a" o={0.4} />
  </group>
);
/* S1 0-6.02 HOOK: six years of silence ended */
const K1: Key[] = [{ t: 0, pos: [0, 4.8, 16.5], look: [0, 4.9, -6], fov: 60 }, { t: 6.02, pos: [0, 4.4, 13.6], look: [0, 4.9, -6], fov: 56 }];
const S1 = ({ t, f }: Ctx) => {
  const bK = seg(t, 3.61, 4.11, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K1} impacts={[[0.08, 0.1], [3.7, 0.1]]} /><Lights warm="#ffe9c4" /><Sky t={t} />
    <Phone p={[0, 3.6, -6.2]} s={1.25} t={t} />
    <Guitar p={[-4.6, 2.2, -5.4]} s={0.95} t={t} />
    <Vinyl p={[4.7, 5.2, -6]} s={0.95} t={t} />
    <Person p={[-6.1, -1.15, -3.2]} h={3.6} look={opB} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Person p={[6.2, -1.15, -3.2]} h={3.6} look={opC} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [-1, 0.4], lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#8ae8ff" lines={[{ t: "6 YEARS OF SILENCE", s: 104, c: "#f5f7fa" }, { t: "FRANK OCEAN IS BACK", s: 104, c: "#ffd36a" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="ONE UNTITLED SONG · NO STREAMING" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S2 6.02-14.66 Sunday post, no announcement/title/warning */
const K2: Key[] = [{ t: 6.02, pos: [-1.4, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 14.66, pos: [0.8, 4.4, 14.4], look: [0, 4.9, -6], fov: 56 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 12.01, 12.51, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[6.15, 0.09], [11.3, 0.1], [12.1, 0.1]]} /><Lights warm="#cfe8ff" /><Sky t={t} />
    <Phone p={[0, 3.7, -6.2]} s={1.35} t={t} />
    <group position={[-4.9, 4.4, -5.8]} rotation={[0, 0.25, 0]}>
      <Box p={[0, 0, 0]} s={[3.0, 3.6, 0.3]} color="#f5f0d8" line={2} />
      <Box p={[0, 1.25, 0.18]} s={[3.0, 1.1, 0.08]} color="#c8102e" line={0} />
      <Box p={[0, -0.45, 0.18]} s={[1.7, 1.7, 0.08]} color="#123a5a" line={0} />
    </group>
    <Person p={[5.4, -1.15, -3.3]} h={3.8} look={opA} f={f} shadow pose={{ mood: "shock", arms: "head", lookX: -0.5, nerv: 0.35 }} />
    <Person p={[-6.0, -1.15, -3.3]} h={3.6} look={opB} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#ffd36a" lines={[{ t: "SUNDAY, DEC 27", s: 118, c: "#ffd36a" }, { t: "NEARLY 6-MINUTE TRACK", s: 76, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="NO ANNOUNCEMENT · NO TITLE" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group> : null}
  </>);
};
/* S3 14.66-22.85 first since 2020, Blonde a decade old */
const K3: Key[] = [{ t: 14.66, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 22.85, pos: [0, 4.3, 14.2], look: [0, 4.9, -6], fov: 55 }];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 20.59, 21.09, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[14.8, 0.1], [17.4, 0.09], [20.7, 0.1]]} /><Lights warm="#ffe9c4" /><Sky t={t} />
    <Vinyl p={[-3.2, 4.6, -6.2]} s={1.35} t={t} label="#2a7ab0" />
    <Vinyl p={[3.4, 4.6, -6.4]} s={1.15} t={t} label="#ffd36a" />
    <Box p={[0, 0.6, -5.6]} s={[9.5, 0.35, 0.5]} color="#ffd36a" line={1} />
    {[-3.2, 0, 3.4].map((x, i) => <Ball key={i} p={[x, 0.6, -5.2]} r={0.34} color={i === 2 ? "#c8102e" : "#8ae8ff"} />)}
    <Person p={[-6.0, -1.15, -3.3]} h={3.7} look={opC} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [1, 0.4], lookX: 0.5 }} />
    <Person p={[6.1, -1.15, -3.3]} h={3.7} look={opB} f={f} shadow pose={{ mood: "deadpan", arms: "up", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#140a10" frame="#ffd36a" lines={[{ t: "FIRST SONG SINCE 2020", s: 92, c: "#ffd36a" }, { t: "DEAR APRIL · CAYENDO", s: 68, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="BLONDE IS NOW A DECADE OLD" bg="#2a1a08" fg="#ffd36a" frame="#ffd36a" /></group> : null}
  </>);
};
/* S4 22.85-29.56 Christmas wait, no album, Sunday surprise */
const K4: Key[] = [{ t: 22.85, pos: [1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 29.56, pos: [0, 4.4, 14.4], look: [0, 4.9, -6], fov: 56 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 27.82, 28.32, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[23, 0.1], [25.5, 0.09], [27.9, 0.1]]} /><Lights warm="#ffd9c4" /><Sky t={t} />
    <Tree p={[-3.4, -1.15, -6.4]} s={1.25} t={t} />
    <Gift p={[3.2, -0.6, -5.6]} s={1.5} t={t} open={t > 27.82} />
    <Phone p={[5.6, 4.8, -6.6]} s={0.72} t={t} />
    <Person p={[-6.1, -1.15, -3.2]} h={3.6} look={opA} f={f} shadow pose={{ mood: "worry", arms: "head", lookX: 0.5, nerv: 0.35 }} />
    <Person p={[6.2, -1.15, -3.2]} h={3.6} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#0a1a10" frame="#38d97a" lines={[{ t: "CHRISTMAS CAME", s: 112, c: "#f5f7fa" }, { t: "THE ALBUM DIDN'T", s: 104, c: "#ff9a8a" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="THEN SUNDAY HIT EVEN HARDER" bg="#0a2018" fg="#8affc0" frame="#38d97a" /></group> : null}
  </>);
};
/* S5 29.56-35.19 voicemail from Taylor Russell */
const K5: Key[] = [{ t: 29.56, pos: [-1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 35.19, pos: [0.4, 4.4, 14.4], look: [0, 4.9, -6], fov: 56 }];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 34.25, 34.75, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[29.7, 0.09], [31.6, 0.1], [34.35, 0.1]]} /><Lights warm="#cfe8ff" /><Sky t={t} />
    <Phone p={[0, 3.7, -6.2]} s={1.35} t={t} />
    {Array.from({ length: 5 }, (_, i) => (
      <Box key={i} p={[-1.6 + i * 0.8, 7.6 + Math.abs(Math.sin(t * 3 + i * 0.9)) * 0.7, -5.6]} s={[0.34, 0.34 + Math.abs(Math.sin(t * 3 + i * 0.9)) * 0.9, 0.12]} color={i % 2 ? "#ffd36a" : "#8ae8ff"} line={0} />
    ))}
    <Glow p={[0, 7.8, -5.2]} r={1.4} color="#8ae8ff" o={0.35} />
    <Person p={[-5.8, -1.15, -3.3]} h={3.8} look={opC} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [1, 0.4], lookX: 0.5 }} />
    <Person p={[5.9, -1.15, -3.3]} h={3.8} look={opB} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#8ae8ff" lines={[{ t: "OPENS WITH A VOICEMAIL", s: 82, c: "#f5f7fa" }, { t: "TAYLOR RUSSELL", s: 112, c: "#ffd36a" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="CONFIRMED TO ROLLING STONE" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group> : null}
  </>);
};
/* S6 35.19-43.10 acoustic Christmas song, partner not ready */
const K6: Key[] = [{ t: 35.19, pos: [0, 4.8, 17.6], look: [0, 4.9, -6], fov: 60 }, { t: 43.1, pos: [0, 4.3, 13.8], look: [0, 5, -6], fov: 55 }];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 41.51, 42.01, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[35.35, 0.1], [38.6, 0.1], [41.6, 0.1]]} /><Lights warm="#ffe9c4" /><Sky t={t} />
    <Guitar p={[-2.2, 3.4, -5.8]} s={1.35} t={t} />
    <group position={[4.3, -1.15, -6.4]}>
      <Box p={[0, 1.9, 0]} s={[3.6, 3.8, 2.4]} color="#e8ddc8" line={2} />
      <Box p={[0, 4.25, 0]} s={[4.4, 0.9, 3.0]} color="#7a2a2a" line={2} rot={[0, 0, 0.0]} />
      <Box p={[0, 1.25, 1.24]} s={[1.05, 2.5, 0.1]} color="#3a2a18" line={1} />
      <Ball p={[0.35, 1.25, 1.34]} r={0.11} color="#ffd36a" />
      <Box p={[-1.05, 2.7, 1.24]} s={[0.75, 0.9, 0.08]} color="#ffd36a" line={0} />
      <Box p={[1.05, 2.7, 1.24]} s={[0.75, 0.9, 0.08]} color="#ffd36a" line={0} />
    </group>
    <Tree p={[6.3, -1.15, -5.2]} s={0.72} t={t} />
    <Person p={[-6.0, -1.15, -3.3]} h={3.7} look={opA} f={f} shadow pose={{ mood: "worry", arms: "head", lookX: 0.5, nerv: 0.3 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#1a0c08" frame="#ffd36a" lines={[{ t: "A BITTERSWEET", s: 104, c: "#ffb08a" }, { t: "CHRISTMAS SONG", s: 104, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="NOT READY TO BRING HIM HOME" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S7 43.10-50.04 fan nickname, no album/streaming */
const K7: Key[] = [{ t: 43.1, pos: [1.2, 4.8, 17.8], look: [0, 4.9, -6], fov: 60 }, { t: 50.04, pos: [0, 4.4, 14.2], look: [0, 4.9, -6], fov: 56 }];
const S7 = ({ t, f }: Ctx) => {
  const bK = seg(t, 47.2, 47.7, Easing.out(Easing.back(1.8)));
  return (<>
    <Cam t={t} keys={K7} impacts={[[43.25, 0.1], [46.1, 0.1], [47.3, 0.1]]} /><Lights warm="#ffe9c4" /><Sky t={t} />
    <Envelope p={[0, 4.2, -6.2]} s={1.3} t={t} />
    <Phone p={[-5.4, 3.4, -6]} s={0.8} t={t} wave={false} />
    <Vinyl p={[5.5, 5.4, -6.4]} s={0.85} t={t} label="#14663a" />
    <Person p={[-6.1, -1.15, -3.2]} h={3.6} look={opB} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Person p={[6.2, -1.15, -3.2]} h={3.6} look={opC} f={f} shadow pose={{ mood: "deadpan", arms: "point", armK: 0.9, armR: [-1, 0.4], lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#140a10" frame="#ffd36a" lines={[{ t: "\"MY LETTER\"", s: 124, c: "#ffd36a" }, { t: "FAN NICKNAME ONLY", s: 80, c: "#f5f7fa" }]} />
    {bK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[bK, bK, 1]}><Strip text="NO ALBUM · NO STREAMING RELEASE" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group> : null}
  </>);
};
/* S8 50.04-61.73 payoff: replay there or not at all + A/B */
const K8: Key[] = [{ t: 50.04, pos: [0, 4.8, 18], look: [0, 4.9, -6], fov: 60 }, { t: 61.73, pos: [0, 4.3, 13.8], look: [0, 4.9, -6], fov: 55 }];
const S8 = ({ t, f }: Ctx) => {
  const qK = seg(t, 56.93, 57.43, Easing.out(Easing.back(1.8)));
  const brandK = seg(t, 60.55, 61.05, Easing.out(Easing.back(1.7)));
  return (<>
    <Cam t={t} keys={K8} impacts={[[50.2, 0.1], [53.5, 0.1], [57.05, 0.09]]} /><Lights warm="#ffe9c4" /><Sky t={t} />
    <Phone p={[0, 3.6, -6.2]} s={1.3} t={t} />
    <Gift p={[-5.2, -0.7, -5.4]} s={1.15} t={t} open />
    <Vinyl p={[5.3, 5.6, -6.4]} s={1.0} t={t} />
    <Person p={[-6.1, -1.15, -3.2]} h={3.7} look={opC} f={f} shadow pose={{ mood: "shock", arms: "up", lookX: 0.5 }} />
    <Person p={[6.2, -1.15, -3.2]} h={3.7} look={opA} f={f} shadow pose={{ mood: "shock", arms: "point", armK: 0.9, armR: [-1, 0.4], lookX: -0.5 }} />
    <Board p={[0, 12.6, -10.2]} w={13.8} bg="#081426" frame="#ffd36a" lines={[{ t: "REPLAY IT THERE", s: 112, c: "#ffd36a" }, { t: "OR NOT AT ALL", s: 104, c: "#f5f7fa" }]} />
    {qK > 0.02 && t < 60.55 ? <group position={[0, 8.5, -3.2]} scale={[qK, qK, 1]}><Strip text="ONE-OFF GIFT, OR ALBUM ERA?" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group> : null}
    {brandK > 0.02 ? <group position={[0, 8.5, -3.2]} scale={[brandK, brandK, 1]}><Strip text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" frame="#7a4a8c" /></group> : null}
  </>);
};
const CUTS = [0, 6.02, 14.66, 22.85, 29.56, 35.19, 43.1, 50.04, 61.73];
export const TdnV137: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#061426">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#081426" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#140a10" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1a10" trans="zoom">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#081426" trans="whip">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#1a0c08" trans="flash">{(c) => <S6 {...c} />}</Scene>
    <Scene start={CUTS[6]} end={CUTS[7]} bg="#140a10" trans="zoom">{(c) => <S7 {...c} />}</Scene>
    <Scene start={CUTS[7]} end={CUTS[8]} bg="#061426" trans="zoom">{(c) => <S8 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(120,200,255,.05)" />
    <Captions />
  </AbsoluteFill>);
};
