// FB REEL #160 - "10-0 Chimaev Ragdolls Rashad, Calls Out GSP" FB 18:00 premake 21 Dec 2026.
// Bleacher Report + MMA Fighting (via MMA Monitor/Yardbarker) 19-20 Dec: RAF16 Uniondale, tech fall 10-0 <1min,
// 42s reported (official time unannounced per MMA Junkie scout), GSP in attendance not signed, "old man come back". 995f 33.18s HQ-30.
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
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.2} bg="#0c1424" frame={frame} lines={lines} /></group> : null;
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];


// Generic toon stand-ins, no real likenesses.
const kham: Look = { skin: "#d9a878", body: "#7a1e1e", outfit: "shirt", shirt: "#b02828", hair: "short", hairColor: "#14100c", shoe: "#f5f7fa" };
const rash: Look = { skin: "#6e4526", body: "#1c2a4a", outfit: "shirt", shirt: "#2a4a8a", hair: "short", hairColor: "#0c0c12", shoe: "#f5f7fa" };
const gsp: Look = { skin: "#eec39a", body: "#20242e", outfit: "shirt", shirt: "#3a4256", hair: "swept", hairColor: "#3a2c1c", shoe: "#0c0c12" };

// Arena: crowd tiers fg/mg/bg, floodlights, detailed wrestling mat with rings/markings.
const Arena = ({t=0}:{t?:number}) => (<>
  <Box p={[0, 3.6, -12.2]} s={[36, 7.2, 0.6]} color="#101a2e" line={1} />
  {[-13,-9,-5,-1,3,7,11].map((x,i)=><group key={x}>
    {[1.8,3.1,4.4,5.7,7.0].map((y,j)=><Box key={y} p={[x+(j%2?0.8:-0.8),y,-11.7]} s={[2.9,0.6,0.1]} color={(i+j)%4===0?"#ffd36a":(i+j)%3?"#2a4a72":"#8a2a3a"} line={0} />)}
  </group>)}
  {[-9,9].map(x=><group key={x}>
    <Cyl p={[x,5.2,-10]} rt={0.1} h={10.4} color="#8a93a8" line={1} />
    <Glow p={[x,10.6,-9.6]} r={2.7} color="#fff2c4" o={0.9} />
    <Box p={[x,10.6,-10.1]} s={[2.2,1.1,0.25]} color="#1c2434" line={1} />
  </group>)}
  {/* mat: layered panels, center circle rings, boundary stripes */}
  <Box p={[0,-0.09,-2]} s={[24,0.18,24]} color="#24365e" line={0} />
  <Box p={[0,0.01,-2]} s={[15,0.06,15]} color="#c8b490" line={0} />
  <Cyl p={[0,0.06,-2.2]} rt={4.6} h={0.07} color="#b02828" line={0} />
  <Cyl p={[0,0.1,-2.2]} rt={4.15} h={0.07} color="#e8dcc0" line={0} />
  <Cyl p={[0,0.14,-2.2]} rt={1.15} h={0.07} color="#2a4a8a" line={0} />
  {[-7.2,7.2].map(x=><Box key={x} p={[x,0.05,-2]} s={[0.35,0.08,15]} color="#ffd36a" line={0} />)}
  {[-9.4,5.4].map(z=><Box key={z} p={[0,0.05,z]} s={[15,0.08,0.35]} color="#ffd36a" line={0} />)}
  {/* fg barrier posts */}
  {[-6,-3,0,3,6].map(x=><Cyl key={x} p={[x,0.55,4.6]} rt={0.09} h={1.1} color="#c9a227" line={1} />)}
  <Box p={[0,1.08,4.6]} s={[13,0.14,0.14]} color="#c9a227" line={0} />
</>);
const Clock = ({t}:{t:number}) => {
  const a = -t*1.4;
  return (<group position={[5.6,6.4,-7.5]}>
    <Cyl p={[0,0,0]} rt={1.35} h={0.22} color="#f5f7fa" line={1} rot={[Math.PI/2,0,0]} />
    <Cyl p={[0,0,0.14]} rt={1.12} h={0.06} color="#101828" line={0} rot={[Math.PI/2,0,0]} />
    <Box p={[Math.sin(a)*0.42,Math.cos(a)*0.42,0.22]} s={[0.12,0.95,0.06]} color="#ff6a4a" line={0} rot={[0,0,-a]} />
    <Ball p={[0,0,0.26]} r={0.16} color="#ffd36a" />
  </group>);
};

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={[{t:0,pos:[-0.72,4.8,12.2],look:[0,4.4,-6],fov:60},{t:6.14,pos:[0.63,4.1,10.0],look:[0,4.4,-6],fov:57}]} impacts={[[0.1,0.12],[3.0,0.1],[5.0,0.09]]} /><Lights warm="#ffe9c4" />
  <Arena t={t} /><Clock t={t} />
  <Person p={[-2.2,0,-1.0]} h={5.6} look={kham} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.4 }} />
  <Person p={[2.1,0,-1.4]} h={5.3} look={rash} f={f} pose={{ mood: "gulp", arms: "down", lookX: -0.4 }} />
  {t < 2.8 ? <B k={1} frame="#ff6a4a" lines={[{ t: "10-0 CHIMAEV", s: 118, c: "#ff6a4a" }, { t: "UNDER A MINUTE", s: 96, c: "#ffd36a" }]} /> : null}
  {t >= 2.8 && t < 4.62 ? <B k={pop(t,2.8)} frame="#ffd36a" lines={[{ t: "RAGDOLLED RASHAD EVANS", s: 66, c: "#f5f7fa" }, { t: "RAF 16", s: 110, c: "#ffd36a" }]} /> : null}
  {t >= 4.62 ? <B k={pop(t,4.62)} frame="#8fd0f2" lines={[{ t: "THEN CALLED OUT", s: 88, c: "#f5f7fa" }, { t: "A LEGEND...", s: 108, c: "#8fd0f2" }]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => {
  const roll = Math.sin(Math.max(0,t-11.9)*3.4);
  const rashX = t < 11.9 ? 2.1 : 2.1 + roll*1.15;
  const rashY = t < 11.9 ? 0 : Math.abs(Math.cos(Math.max(0,t-11.9)*3.4))*0.55;
  return (<>
    <Cam t={t} keys={[{t:6.14,pos:[0.99,4.6,11.4],look:[0,4.2,-6],fov:59},{t:14.51,pos:[-0.81,3.9,9.8],look:[0,4.2,-6],fov:56}]} impacts={[[7.7,0.12],[11.9,0.11],[13.0,0.09]]} /><Lights warm="#e8eef7" />
    <Arena t={t} />
    <Person p={[-1.9,0,-1.0]} h={5.6} look={kham} f={f} pose={{ mood: "angry", arms: "point", armK: 0.95, lookX: 0.55 }} />
    <Person p={[rashX,rashY,-1.6]} h={5.3} look={rash} f={f} pose={{ mood: t<11.9?"worry":"shock", arms: t<11.9?"down":"up", lookX: -0.4 }} />
    {t < 8.55 ? <B k={pop(t,6.2)} frame="#ffd36a" lines={[{ t: "RAF 16 - NEW YORK", s: 84, c: "#ffd36a" }, { t: "47-YEAR-OLD RASHAD", s: 76, c: "#f5f7fa" }]} /> : null}
    {t >= 8.55 && t < 11.77 ? <B k={pop(t,8.55)} frame="#ff6a4a" lines={[{ t: "TAKEDOWN + BACK TAKE", s: 74, c: "#f5f7fa" }, { t: "FORMER UFC CHAMPION", s: 70, c: "#ff6a4a" }]} /> : null}
    {t >= 11.77 ? <B k={pop(t,11.77)} frame="#2fd46a" lines={[{ t: "GUT WRENCH", s: 112, c: "#2fd46a" }, { t: "ROLLED AGAIN + AGAIN", s: 72, c: "#f5f7fa" }]} /> : null}
  </>);
};
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={[{t:14.51,pos:[-0.90,4.9,12.0],look:[0,4.5,-6],fov:60},{t:20.61,pos:[0.27,4.0,9.6],look:[0,4.5,-6],fov:55}]} impacts={[[14.5,0.13],[16.0,0.11],[19.3,0.1]]} /><Lights warm="#ffe9c4" />
  <Arena t={t} /><Clock t={t} />
  <Person p={[-2.2,0,-1.0]} h={5.7} look={kham} f={f} pose={{ mood: "grin", arms: "up", lookX: 0.3 }} />
  <Person p={[2.3,0,-1.8]} h={5.2} look={rash} f={f} pose={{ mood: "shock", arms: "shrug", lookX: -0.4 }} />
  {t < 15.98 ? <B k={pop(t,14.55)} frame="#ff6a4a" lines={[{ t: "10 UNANSWERED POINTS", s: 72, c: "#f5f7fa" }, { t: "10-0", s: 150, c: "#ff6a4a" }]} /> : null}
  {t >= 15.98 && t < 18.76 ? <B k={pop(t,15.98)} frame="#ffd36a" lines={[{ t: "TECHNICAL FALL", s: 104, c: "#ffd36a" }, { t: "DONE IN ROUND 1", s: 84, c: "#f5f7fa" }]} /> : null}
  {t >= 18.76 ? <B k={pop(t,18.76)} frame="#8fd0f2" lines={[{ t: "REPORTEDLY 42 SECONDS", s: 70, c: "#f5f7fa" }, { t: "UNDER A MINUTE", s: 100, c: "#8fd0f2" }]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={[{t:20.61,pos:[1.08,4.7,11.6],look:[0,4.4,-6],fov:59},{t:27.25,pos:[-0.36,4.1,10.0],look:[0.4,4.4,-6],fov:56}]} impacts={[[21.6,0.09],[25.7,0.11]]} /><Lights warm="#e8eef7" />
  <Arena t={t} /><Stars p={[0,12.5,-12]} s={[26,8]} t={t} />
  <Person p={[-2.4,0,-1.0]} h={5.6} look={kham} f={f} pose={{ mood: "grin", arms: t<24.9?"up":"point", armK: 0.95, lookX: 0.55 }} />
  <Person p={[3.1,0.9,-5.6]} h={5.0} look={gsp} f={f} pose={{ mood: "deadpan", arms: "down", lookX: -0.4 }} />
  <Glow p={[3.1,6.6,-5.4]} r={1.7} color="#8fd0f2" o={0.55} />
  {t < 23.3 ? <B k={pop(t,20.66)} frame="#2fd46a" lines={[{ t: "STILL UNBEATEN IN RAF", s: 72, c: "#f5f7fa" }, { t: "ZERO POINTS CONCEDED", s: 72, c: "#2fd46a" }]} /> : null}
  {t >= 23.3 && t < 25.77 ? <B k={pop(t,23.3)} frame="#ffd36a" lines={[{ t: "NOT A SINGLE POINT", s: 84, c: "#ffd36a" }, { t: "GIVEN UP", s: 104, c: "#f5f7fa" }]} /> : null}
  {t >= 25.77 ? <B k={pop(t,25.77)} frame="#8fd0f2" lines={[{ t: "HE SPOTTED GSP", s: 104, c: "#8fd0f2" }, { t: "GEORGES ST-PIERRE", s: 82, c: "#f5f7fa" }]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={[{t:27.25,pos:[-0.81,4.8,12.0],look:[0,4.5,-6],fov:60},{t:33.18,pos:[0.36,4.2,10.2],look:[0,4.5,-6],fov:57}]} impacts={[[27.3,0.12],[30.3,0.1]]} /><Lights warm="#ffe9c4" />
  <Arena t={t} /><Stars p={[0,12.5,-12]} s={[26,8]} t={t} />
  <Person p={[-2.3,0,-1.0]} h={5.7} look={kham} f={f} pose={{ mood: "grin", arms: "point", armK: 0.95, lookX: 0.55 }} />
  <Person p={[2.7,0.7,-5.2]} h={5.1} look={gsp} f={f} pose={{ mood: "worry", arms: "shrug", lookX: -0.4 }} />
  {t < 29.29 ? <B k={pop(t,27.3)} frame="#ff6a4a" lines={[{ t: "\"OLD MAN,", s: 118, c: "#ff6a4a" }, { t: "COME BACK.\"", s: 118, c: "#ffd36a" }]} /> : null}
  {t >= 29.29 && t < 30.51 ? <B k={pop(t,29.29)} frame="#8fd0f2" lines={[{ t: "GSP IS NOT SIGNED", s: 88, c: "#f5f7fa" }, { t: "NO FIGHT CONFIRMED", s: 80, c: "#8fd0f2" }]} /> : null}
  {t >= 30.51 ? <B k={pop(t,30.51)} frame="#ffd36a" lines={[{ t: "DREAM MATCH", s: 110, c: "#ffd36a" }, { t: "OR DISRESPECT?", s: 104, c: "#ff6a4a" }]} /> : null}
  {t >= 32.35 ? <group position={[0,6.3,-5.2]} scale={[pop(t,32.35), pop(t,32.35), 1]}><Sign p={[0,0,0]} s={[10.6,2.1]} text="THE DAILY TOON NEWS" bg="#0c1424" fg="#ffd36a" size={170} frame="#8fd0f2" /></group> : null}
</>);

const CUTS = [0, 6.14, 14.51, 20.61, 27.25, 33.18];
export const FbV160: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#14102a">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0c1828" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1a0e1e" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0c1828">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#14102a" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,120,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
