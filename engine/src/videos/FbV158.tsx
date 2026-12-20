// FB REEL #158 Bucks $15M + 2 first-round picks cap cheating HQ-30 21 Dec 2026, 826 frames 27.53s. CNN+Sky+NBC 19-20 Dec: $15M fine, 2031+2032 picks forfeited, Horst suspended thru 31 Aug 2027, Trent final 3yrs voided but counts on cap, Bucks accepted/apologized.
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

const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; const tw = c.measureText(l.t).width; const fs = tw > W - 56 ? Math.floor(s * (W - 56) / tw) : s; c.font = `900 ${fs}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);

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




const trent: Look = { skin: "#8a5a34", body: "#0a4d2e", outfit: "shirt", shirt: "#0e6b3e", hair: "short", hairColor: "#14100c", shoe: "#f5f7fa" };
const gm: Look = { skin: "#e8b88a", body: "#24304f", outfit: "shirt", shirt: "#2a3a5e", hair: "short", hairColor: "#3a2a1a", shoe: "#14100c" };
const official: Look = { skin: "#c98f5f", body: "#101828", outfit: "shirt", shirt: "#1c2436", hair: "short", hairColor: "#14100c", shoe: "#14100c" };

// Arena: tiered stands (light crowd for scale2), floodlights, hoop. Generic toon, no logos.
const Arena = () => (<>
  <Box p={[0, 5.2, -12.4]} s={[36, 10.4, 0.6]} color="#0c2418" line={1} />
  {[3.2, 5.8, 8.4].map((y, r) => <group key={y}>
    <Box p={[0, y, -11.9 + r * 0.12]} s={[34, 1.9, 0.35]} color={r % 2 ? "#143824" : "#1a4a30"} line={0} />
    {[-12,-6,0,6,12].map((x, i) => <Ball key={x} p={[x + (r % 2 ? 1.5 : 0), y + 0.3, -11.55 + r * 0.12]} r={0.45} color={["#ffd36a","#f5f7fa","#e8b88a"][(i + r) % 3]} s={[1,1,0.5]} />)}
  </group>)}
  {[-12.5, 12.5].map((x) => <group key={x}>
    <Cyl p={[x, 7.5, -10.8]} rt={0.16} h={9} color="#8a93a8" line={1} />
    <Box p={[x, 12.3, -10.8]} s={[3.4, 1.5, 0.3]} color="#2a3448" line={1} />
    {[-1.1, 0, 1.1].map((dx) => <Ball key={dx} p={[x + dx, 12.3, -10.55]} r={0.42} color="#fff6d8" s={[1,1,0.4]} />)}
    <Glow p={[x, 12.3, -10.2]} r={2.6} color="#fff2c4" o={0.8} />
  </group>)}
</>);
const Court = () => (<>
  <Floor kind="plank" a="#c89858" b="#b07f42" unit={2.2} w={58} d={48} />
  <Box p={[0, 0.06, -2.6]} s={[15.5, 0.12, 11]} color="#0e6b3e" line={1} />
  <Ball p={[0, 0.16, -2.6]} r={2.1} color="#f5e8c8" s={[1, 0.05, 1]} />
  <Ball p={[0, 0.2, -2.6]} r={1.55} color="#0e6b3e" s={[1, 0.05, 1]} />
  {/* hoop: pole, glass board, rim, net strands */}
  <Cyl p={[5.8, 3.4, -6.8]} rt={0.22} h={6.8} color="#2a3448" line={1} />
  <Box p={[5.8, 7.1, -6.6]} s={[3.6, 2.2, 0.18]} color="#cfe8f2" line={1} />
  <Box p={[5.8, 6.9, -6.45]} s={[1.5, 1.1, 0.1]} color="#e0483e" line={0} />
  <Cyl p={[5.8, 6.05, -5.9]} rt={0.62} h={0.14} color="#e06a1e" line={1} />
  {[-0.45,-0.2,0.05,0.3,0.5].map((dx) => <Cyl key={dx} p={[5.8+dx, 5.45, -5.9]} rt={0.035} h={1.1} color="#f5f7fa" line={0} rot={[0,0,dx*0.5]} />)}
</>);
// Hero basketball foreground with seams.
const Bball = ({ p, spin = 0, bob = 0 }: { p: V3; spin?: number; bob?: number }) => (
  <group position={[p[0], p[1] + bob, p[2]]} rotation={[0.2, spin, 0.15]}>
    <Ball p={[0, 0, 0]} r={1.25} color="#e06a1e" />
    <Cyl p={[0, 0, 0]} rt={1.27} h={0.09} color="#5a2a10" line={0} />
    <Cyl p={[0, 0, 0]} rt={1.27} h={0.09} color="#5a2a10" line={0} rot={[Math.PI/2, 0, 0]} />
    <Cyl p={[0, 0, 0]} rt={1.27} h={0.09} color="#5a2a10" line={0} rot={[0, 0, Math.PI/2]} />
    <Glow p={[0.6, 0.7, 0.9]} r={1.1} color="#ffb36a" o={0.5} />
  </group>
);
// Draft-pick coin token.
const Pick = ({ p, year, spin = 0 }: { p: V3; year: string; spin?: number }) => (
  <group position={p} rotation={[0.15, spin, 0]}>
    <Cyl p={[0, 0, 0]} rt={1.05} h={0.28} color="#ffd36a" line={1} rot={[Math.PI/2, 0, 0]} />
    <Cyl p={[0, 0, 0.16]} rt={0.82} h={0.06} color="#c9a227" line={0} rot={[Math.PI/2, 0, 0]} />
    <Sign p={[0, 0, 0.24]} s={[1.7, 0.62]} text={year} bg="#8a6a10" fg="#fff6d8" size={190} frame="#ffd36a" />
  </group>
);
// Contract sheet hero.
const Contract = ({ p, tilt = 0, stamp = false }: { p: V3; tilt?: number; stamp?: boolean }) => (
  <group position={p} rotation={[0.1, tilt, -0.06]}>
    <Box p={[0, 0, 0]} s={[3.1, 4.1, 0.14]} color="#f7f2e2" line={1} />
    {[1.45, 0.95, 0.45, -0.05, -0.55].map((y, i) => <Box key={y} p={[0, y, 0.1]} s={[2.5 - (i % 2) * 0.5, 0.16, 0.05]} color="#8a93a8" line={0} />)}
    <Sign p={[0, 1.82, 0.12]} s={[2.7, 0.55]} text="$64M DEAL" bg="#0a4d2e" fg="#ffd36a" size={180} frame="#0a4d2e" />
    {stamp ? <Sign p={[0, -1.35, 0.16]} s={[2.8, 0.85]} text="VOIDED" bg="#c0392b" fg="#ffffff" size={210} frame="#7a1a10" /> : null}
  </group>
);
const B = ({ k, frame, lines, y = 10.35 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.0} bg="#0a1f14" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const K = (a: number, b: number, x0 = 0, x1 = 0): Key[] => [{ t: a, pos: [x0, 4.8, 11.8], look: [0, 4.4, -6], fov: 60 }, { t: b, pos: [x1, 4.3, 10.0], look: [0, 4.4, -6], fov: 57 }];

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 4.66, -1.6, 0.6)} impacts={[[0.1, 0.12], [2.96, 0.11]]} /><Lights warm="#fff2c4" />
  <Court /><Arena />
  <Bball p={[-3.9, 2.3, 1.8]} spin={t * 0.8} bob={Math.abs(Math.sin(t * 3.2)) * 0.5} />
  <Pick p={[3.9, 2.6, 0.6]} year="2031" spin={Math.sin(t * 1.6) * 0.4} />
  <Person p={[0.2, 0, -2.2]} h={5.4} look={trent} f={f} pose={{ mood: "nerv", arms: "down", lookX: 0.2 }} />
  <Person p={[3.4, 0, -3.4]} h={5.0} look={official} f={f} pose={{ mood: "nerv", arms: "point", armK: 0.9, lookX: -0.4 }} />
  {t < 2.96 ? <B k={1} frame="#e0483e" lines={[{ t: "$15 MILLION", s: 118, c: "#ffd36a" }, { t: "2 PICKS GONE", s: 92, c: "#f5f7fa" }]} /> : null}
  {t >= 2.96 ? <B k={pop(t, 2.96)} frame="#ffd36a" lines={[{ t: "BUCKS CAUGHT", s: 96, c: "#f5f7fa" }, { t: "CHEATING THE CAP", s: 82, c: "#e0483e" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(4.66, 10.85, 1.8, -0.8)} impacts={[[4.8, 0.09], [7.6, 0.11]]} /><Lights warm="#e8f2ff" />
  <Court /><Arena />
  <Contract p={[3.2, 3.6, -0.6]} tilt={Math.sin(t * 1.3) * 0.22} />
  <Bball p={[-4.1, 1.6, 1.2]} spin={t * 0.6} bob={Math.abs(Math.sin(t * 2.8)) * 0.4} />
  <Person p={[-1.9, 0, -2.2]} h={5.4} look={trent} f={f} pose={{ mood: "grin", arms: "point", armK: 0.9, lookX: 0.4 }} />
  <Person p={[0.7, 0, -3.2]} h={5.0} look={gm} f={f} pose={{ mood: "grin", arms: "up", lookX: -0.3 }} />
  {t < 7.6 ? <B k={pop(t, 4.75)} frame="#3a6ad8" lines={[{ t: "THE SECRET PROMISE", s: 78, c: "#9fd8f2" }, { t: "GARY TRENT JR.", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 7.6 ? <B k={pop(t, 7.6)} frame="#ffd36a" lines={[{ t: "CHEAP YEAR FIRST", s: 84, c: "#f5f7fa" }, { t: "THEN $64 MILLION", s: 88, c: "#ffd36a" }]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(10.85, 18.96, -2.0, 1.2)} impacts={[[11.3, 0.13], [13.5, 0.1], [16.65, 0.12]]} /><Lights warm="#fff2c4" />
  <Court /><Arena />
  <Contract p={[-3.4, 3.7, -0.4]} tilt={Math.sin(t * 1.2) * 0.18} stamp={t >= 11.3} />
  <Pick p={[3.3, 3.1, 0.2]} year="2031" spin={Math.sin(t * 1.8) * 0.45} />
  <Pick p={[4.6, 1.5, 1.0]} year="2032" spin={Math.cos(t * 1.8) * 0.45} />
  <Person p={[-0.6, 0, -2.4]} h={5.4} look={trent} f={f} pose={{ mood: "nerv", arms: "down", lookX: 0.3 }} />
  <Person p={[1.9, 0, -3.2]} h={5.0} look={gm} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.3 }} />
  {t < 13.5 ? <B k={pop(t, 10.95)} frame="#e0483e" lines={[{ t: "FINAL 3 YEARS", s: 92, c: "#f5f7fa" }, { t: "VOIDED!", s: 118, c: "#e0483e" }]} /> : null}
  {t >= 13.5 && t < 16.65 ? <B k={pop(t, 13.5)} frame="#ffd36a" lines={[{ t: "GM HORST SUSPENDED", s: 78, c: "#f5f7fa" }, { t: "THRU AUG 2027", s: 92, c: "#ffd36a" }]} /> : null}
  {t >= 16.65 ? <B k={pop(t, 16.65)} frame="#e0483e" lines={[{ t: "2031 + 2032 PICKS", s: 86, c: "#ffd36a" }, { t: "TAKEN AWAY", s: 96, c: "#e0483e" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(19.14, 23.7, 0.8, -1.2)} impacts={[[19.3, 0.1], [21.7, 0.09]]} /><Lights warm="#ffe9c4" />
  <Court /><Arena />
  <Contract p={[3.3, 3.6, -0.6]} tilt={Math.sin(t * 1.2) * 0.2} stamp />
  <Bball p={[-4.0, 1.7, 1.4]} spin={t * 0.5} bob={Math.abs(Math.sin(t * 2.6)) * 0.35} />
  <Person p={[-1.8, 0, -2.4]} h={5.4} look={trent} f={f} pose={{ mood: "nerv", arms: "down", lookX: 0.3 }} />
  <Person p={[0.9, 0, -3.0]} h={5.0} look={gm} f={f} pose={{ mood: "nerv", arms: "down", lookX: -0.3 }} />
  {t < 21.7 ? <B k={pop(t, 19.25)} frame="#e0483e" lines={[{ t: "VOIDED MONEY STILL", s: 80, c: "#f5f7fa" }, { t: "COUNTS ON THE CAP", s: 84, c: "#e0483e" }]} /> : null}
  {t >= 21.7 ? <B k={pop(t, 21.7)} frame="#3a6ad8" lines={[{ t: "BUCKS ACCEPTED IT", s: 84, c: "#9fd8f2" }, { t: "AND APOLOGIZED", s: 88, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(23.7, 27.53, -1.4, 0)} impacts={[[23.8, 0.11], [25.64, 0.1]]} /><Lights warm="#fff2c4" />
  <Court /><Arena /><Stars p={[0, 13.5, -12]} s={[26, 7]} t={t} />
  <Bball p={[-3.9, 2.2, 1.8]} spin={t * 0.8} bob={Math.abs(Math.sin(t * 3.2)) * 0.45} />
  <Pick p={[3.9, 2.5, 0.8]} year="2032" spin={Math.sin(t * 1.7) * 0.4} />
  <Person p={[-1.3, 0, -2.4]} h={5.4} look={trent} f={f} pose={{ mood: "nerv", arms: "point", armK: 0.9, lookX: 0.3 }} />
  <Person p={[1.7, 0, -3.0]} h={5.0} look={official} f={f} pose={{ mood: "nerv", arms: "point", armK: 0.9, lookX: -0.3 }} />
  {t < 25.64 ? <B k={pop(t, 23.8)} frame="#ffd36a" lines={[{ t: "FAIR PUNISHMENT?", s: 92, c: "#ffd36a" }, { t: "$15M + 2 PICKS", s: 88, c: "#f5f7fa" }]} /> : null}
  {t >= 25.64 ? <B k={pop(t, 25.64)} frame="#e0483e" lines={[{ t: "OR REBUILD", s: 96, c: "#f5f7fa" }, { t: "DESTROYED?", s: 110, c: "#e0483e" }]} /> : null}
  {t >= 26.9 ? <group position={[0, 6.0, -5.2]} scale={[pop(t, 26.9), pop(t, 26.9), 1]}><Sign p={[0, 0, 0]} s={[10.6, 2.1]} text="THE DAILY TOON NEWS" bg="#0a1f14" fg="#ffd36a" size={170} frame="#e0483e" /></group> : null}
</>);

const CUTS = [0, 4.66, 10.85, 18.96, 23.7, 27.53];
export const FbV158: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0c2418">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0a1f14" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#0c2418" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1f14" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#0c2418" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(120,255,180,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
