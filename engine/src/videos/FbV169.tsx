// FB REEL #169 - "90 Days: Liberman's Ultimatum to Hamas" FB 22:00 premake 23 Dec 2026 HQ-30.
// Liberman 20 Dec Jerusalem to Board of Peace (Mladenov+Blair): Hamas disarm in 90 days or Israel acts
// "by all means at its disposal"; reconstruction contingent; Board did not endorse deadline; Eisenkot
// reportedly 4 months / publicly 18 months; Hamas rejected. Brussels Signal + SRN/Media Line. 936 frames 31.2s. Sober, no gore/comedy.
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


// Generic toon stand-ins, no real likenesses. Sober suits.
const minister: Look = { skin: "#e8b88a", body: "#1c2432", outfit: "shirt", shirt: "#24344e", hair: "short", hairColor: "#5a5a5a", shoe: "#0c0c12" };
const envoy: Look = { skin: "#f0c8a0", body: "#2a2a30", outfit: "shirt", shirt: "#3a3f4a", hair: "short", hairColor: "#2a1c12", shoe: "#0c0c12" };
const pm: Look = { skin: "#d9a878", body: "#20242e", outfit: "shirt", shirt: "#2e3a2e", hair: "short", hairColor: "#8a8a8a", shoe: "#0c0c12" };

// Jerusalem skyline: stone walls, dome, tower, cypress trees, warm dusk.
const Jerusalem = () => (<>
  <Box p={[0, 2.2, -11.8]} s={[34, 4.4, 0.6]} color="#8a6f4d" line={1} />
  {[-13,-9,-5,-1,3,7,11].map((x,i)=><Box key={x} p={[x,4.9,-11.6]} s={[2.2,1.0,0.5]} color={i%2?"#a8895e":"#96754e"} line={1}/>)}
  <Cyl p={[-6.5,5.6,-11.2]} rt={1.7} h={1.6} color="#c9a227" line={1} />
  <Ball p={[-6.5,6.9,-11.2]} r={1.45} color="#d9b23c" />
  <Cyl p={[7.5,6.4,-11.2]} rt={0.55} h={5.2} color="#a8895e" line={1} />
  <Ball p={[7.5,9.3,-11.2]} r={0.75} color="#8a6f4d" />
  {[-11,-2.5,4.5,12].map((x)=><group key={x}><Cyl p={[x,1.2,-9.6]} rt={0.14} h={2.4} color="#5a4630" line={1}/><Ball p={[x,3.4,-9.6]} r={0.85} color="#2e5a3a"/></group>)}
  <Box p={[0,-0.06,-2]} s={[34,0.12,22]} color="#6e5a42" line={0} />
  {[-12,-8,-4,0,4,8,12].map((x,i)=><Box key={x} p={[x,0.01,-1]} s={[3.6,0.04,16]} color={i%2?"#7d684c":"#63503a"} line={0}/>)}
</>);
// Giant hourglass hero: glass bulbs, falling sand, wooden caps.
const Hourglass = ({x=-3.6,z=-3.0,t=0}:{x?:number;z?:number;t?:number}) => (<group position={[x,0,z]}>
  <Cyl p={[0,0.25,0]} rt={1.55} h={0.5} color="#5a3a22" line={1} />
  <Cyl p={[0,5.35,0]} rt={1.55} h={0.5} color="#5a3a22" line={1} />
  {[-1.35,1.35].map((dx)=><Cyl key={dx} p={[dx,2.8,0]} rt={0.13} h={5.1} color="#8a5a34" line={1}/>)}
  <Cyl p={[0,4.15,0]} rt={1.15} h={1.9} color="#bfe3f2" line={1} />
  <Cyl p={[0,1.45,0]} rt={1.15} h={1.9} color="#bfe3f2" line={1} />
  <Ball p={[0,3.55,0]} r={0.78} color="#e8c87a" />
  <Ball p={[0,0.95,0]} r={0.85} color="#e8c87a" />
  <Cyl p={[0,2.45,0]} rt={0.07} h={1.7} color="#ffd36a" line={0} />
  <Ball p={[0,2.8-Math.abs(Math.sin(t*2.4))*0.5,0.2]} r={0.13} color="#ffd36a" />
  <Glow p={[0,2.9,0.6]} r={2.3} color="#ffe9a8" o={0.4} />
</group>);
// Calendar wall hero: 90 day cells lighting up.
const Calendar90 = ({t=0}:{t?:number}) => (<group position={[3.9,0,-5.4]}>
  <Box p={[0,3.1,0]} s={[4.6,5.4,0.35]} color="#f0e8d8" line={1} />
  <Box p={[0,5.45,0.22]} s={[4.6,0.75,0.1]} color="#a83232" line={0} />
  {Array.from({length:90},(_,i)=>{
    const on=t>0.4+i*0.045;
    return <Box key={i} p={[-1.8+(i%9)*0.45,4.65-Math.floor(i/9)*0.42,0.24]} s={[0.34,0.3,0.06]} color={on?"#e0483e":"#cbbfa8"} line={0}/>;
  })}
</group>);
// Meeting table with document hero.
const TableDoc = () => (<group>
  <Box p={[0,1.55,-2.6]} s={[7.6,0.35,2.4]} color="#4a3421" line={1} />
  {[-3.4,3.4].map((x)=><Box key={x} p={[x,0.7,-2.6]} s={[0.4,1.4,1.8]} color="#3a2818" line={1}/>)}
  <Box p={[0,1.95,-2.5]} s={[2.6,0.12,1.9]} color="#f5f0e6" line={1} />
  {[-0.55,-0.18,0.18,0.55].map((dy,i)=><Box key={i} p={[0,2.03,-2.5+dy]} s={[2.0-i*0.25,0.04,0.14]} color="#8a93a8" line={0}/>)}
  <Ball p={[0.85,2.12,-1.85]} r={0.3} color="#a83232" />
</group>);
// Reconstruction crane + unfinished tower hero.
const Crane = ({t=0}:{t?:number}) => (<group position={[-3.4,0,-4.6]}>
  <Box p={[1.8,2.4,0]} s={[3.2,4.8,2.6]} color="#9a8f7d" line={1} />
  {[1.2,2.6,4.0].map((y)=>[-0.7,0.7].map((dx)=><Box key={y+dx} p={[1.8+dx,y,1.34]} s={[0.85,0.95,0.06]} color="#2a3442" line={0}/>))}
  <Cyl p={[-1.6,4.4,0]} rt={0.16} h={8.8} color="#c9a227" line={1} />
  <Box p={[0.4,8.75,0]} s={[5.6,0.28,0.28]} color="#c9a227" line={1} />
  <Cyl p={[2.6,7.1+Math.sin(t*0.9)*0.25,0]} rt={0.045} h={3.0} color="#3a3a3a" line={0} />
  <Box p={[2.6,5.45+Math.sin(t*0.9)*0.25,0]} s={[1.15,0.7,0.9]} color="#b0a28c" line={1} />
  <Glow p={[2.6,8.9,0.4]} r={1.1} color="#ffb13c" o={0.6} />
</group>);
// Timeline pillar with label board.
const Pillar = ({x,h,color,label,sub}:{x:number;h:number;color:string;label:string;sub:string}) => (<group position={[x,0,-4.8]}>
  <Box p={[0,h/2,0]} s={[2.0,h,1.6]} color={color} line={1} />
  <Box p={[0,h+0.55,0.3]} s={[2.7,1.05,0.18]} color="#101828" line={1} />
  <Sign p={[0,h+0.55,0.45]} s={[2.6,1.0]} text={label} bg="#101828" fg="#ffd36a" size={150} frame={color} />
  <Sign p={[0,0.65,0.95]} s={[2.4,0.8]} text={sub} bg="#101828" fg="#f5f7fa" size={120} frame={color} />
</group>);

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 6.21)} impacts={[[0.05,0.12],[3.03,0.1],[4.4,0.1]]} /><Lights warm="#ffe0b8" />
  <Jerusalem /><Hourglass t={t} /><Calendar90 t={t} /><Stars p={[0,12.5,-12]} s={[26,8]} t={t} />
  <Person p={[0.6,0,-0.9]} h={5.7} look={minister} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.9, lookX:-0.35 }} />
  {t < 3.03 ? <B k={1} frame="#e0483e" lines={[{t:"90 DAYS",s:150,c:"#ffd36a"},{t:"LIBERMAN vs HAMAS",s:88,c:"#f5f7fa"}]} /> : null}
  {t >= 3.03 ? <B k={pop(t,3.03)} frame="#ffd36a" lines={[{t:"SURRENDER WEAPONS",s:92,c:"#f5f7fa"},{t:"OR ISRAEL ACTS",s:92,c:"#ff6a4a"}]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(6.21, 14.82)} impacts={[[6.65,0.1],[8.72,0.11],[12.97,0.12]]} /><Lights warm="#e8eef7" />
  <Jerusalem /><TableDoc /><Hourglass x={-4.6} z={-5.6} t={t} />
  <Person p={[-2.3,0,-1.0]} h={5.6} look={minister} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.9, lookX:0.45 }} />
  <Person p={[2.4,0,-1.1]} h={5.5} look={envoy} f={f} pose={{ mood:"worry", arms:"down", lookX:-0.45 }} />
  {t < 8.72 ? <B k={pop(t,6.28)} frame="#8fd0f2" lines={[{t:"JERUSALEM TALKS",s:104,c:"#f5f7fa"},{t:"BOARD OF PEACE",s:92,c:"#8fd0f2"}]} /> : null}
  {t >= 8.72 && t < 12.97 ? <B k={pop(t,8.72)} frame="#ffd36a" lines={[{t:"IF DIPLOMACY FAILS",s:92,c:"#f5f7fa"},{t:"IN 90 DAYS...",s:104,c:"#ffd36a"}]} /> : null}
  {t >= 12.97 ? <B k={pop(t,12.97)} frame="#e0483e" lines={[{t:"\"BY ALL MEANS\"",s:112,c:"#ff6a4a"},{t:"AT ITS DISPOSAL",s:92,c:"#f5f7fa"}]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(14.82, 18.59)} impacts={[[15.21,0.1],[16.24,0.11],[17.36,0.1]]} /><Lights warm="#ffe0b8" />
  <Jerusalem /><Crane t={t} />
  <Box p={[2.7,1.15,-2.2]} s={[4.4,0.32,0.32]} color="#e0483e" line={1} rot={[0,0,0.1]} />
  <Box p={[2.7,0.55,-2.2]} s={[4.4,0.32,0.32]} color="#f5f7fa" line={1} rot={[0,0,-0.08]} />
  <Person p={[2.6,0,-0.9]} h={5.6} look={minister} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.85, lookX:-0.4 }} />
  {t < 16.24 ? <B k={pop(t,14.89)} frame="#ffd36a" lines={[{t:"GAZA REBUILDING",s:104,c:"#f5f7fa"},{t:"CANNOT MOVE",s:104,c:"#ffd36a"}]} /> : null}
  {t >= 16.24 ? <B k={pop(t,16.24)} frame="#e0483e" lines={[{t:"UNTIL HAMAS",s:112,c:"#f5f7fa"},{t:"DISARMS FIRST",s:104,c:"#ff6a4a"}]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(18.59, 21.93)} impacts={[[18.59,0.12],[19.98,0.11],[20.86,0.11]]} /><Lights warm="#e8eef7" />
  <Jerusalem /><TableDoc />
  <Person p={[-2.3,0,-1.0]} h={5.6} look={minister} f={f} pose={{ mood:"worry", arms:"down", lookX:0.4 }} />
  <Person p={[2.4,0,-1.1]} h={5.5} look={envoy} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.8, lookX:-0.4 }} />
  <group position={[0,4.6,-4.4]} rotation={[0,0,-0.14]}><Sign p={[0,0,0]} s={[6.4,1.5]} text="NOT ENDORSED" bg="#a83232" fg="#f5f7fa" size={190} frame="#f5f7fa" /></group>
  {t < 19.98 ? <B k={pop(t,18.66)} frame="#e0483e" lines={[{t:"BUT HERE'S THE CLASH",s:88,c:"#ff6a4a"},{t:"THE BOARD...",s:104,c:"#f5f7fa"}]} /> : null}
  {t >= 19.98 ? <B k={pop(t,19.98)} frame="#ffd36a" lines={[{t:"HAS NOT ENDORSED",s:100,c:"#f5f7fa"},{t:"HIS DEADLINE",s:104,c:"#ffd36a"}]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(21.93, 29.09)} impacts={[[22.49,0.1],[23.72,0.11],[25.66,0.11],[27.07,0.12]]} /><Lights warm="#ffe0b8" />
  <Jerusalem />
  <Pillar x={-3.6} h={2.2} color="#a83232" label="90 DAYS" sub="LIBERMAN" />
  <Pillar x={0} h={3.4} color="#c9a227" label="4 MONTHS" sub="REPORTEDLY" />
  <Pillar x={3.6} h={5.2} color="#2a4a72" label="18 MONTHS" sub="EISENKOT" />
  <Person p={[-1.6,0,-0.9]} h={5.6} look={pm} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.85, lookX:0.4 }} />
  {t >= 27.07 ? <group position={[2.5,4.3,-2.6]} rotation={[0,0,0.12]}><Sign p={[0,0,0]} s={[5.2,1.4]} text="HAMAS: REJECTED" bg="#a83232" fg="#f5f7fa" size={170} frame="#f5f7fa" /></group> : null}
  {t < 23.72 ? <B k={pop(t,22.0)} frame="#8fd0f2" lines={[{t:"PM EISENKOT",s:112,c:"#f5f7fa"},{t:"REPORTEDLY PLANNED...",s:80,c:"#8fd0f2"}]} /> : null}
  {t >= 23.72 && t < 27.07 ? <B k={pop(t,23.72)} frame="#ffd36a" lines={[{t:"4 MONTHS vs 18",s:116,c:"#ffd36a"},{t:"THREE CLOCKS, ONE WAR",s:76,c:"#f5f7fa"}]} /> : null}
  {t >= 27.07 ? <B k={pop(t,27.07)} frame="#e0483e" lines={[{t:"HAMAS REJECTED IT",s:100,c:"#ff6a4a"},{t:"OUTRIGHT",s:104,c:"#f5f7fa"}]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(29.09, 31.2)} impacts={[[29.09,0.12],[29.91,0.1]]} /><Lights warm="#e8eef7" />
  <Jerusalem /><Hourglass x={0} z={-4.4} t={t} /><Stars p={[0,12.5,-12]} s={[26,8]} t={t} />
  <Person p={[-2.9,0,-1.0]} h={5.6} look={minister} f={f} pose={{ mood:"worry", arms:"down", lookX:0.35 }} />
  <Person p={[2.9,0,-1.0]} h={5.5} look={envoy} f={f} pose={{ mood:"worry", arms:"down", lookX:-0.35 }} />
  {t < 30.55 ? <B k={pop(t,29.16)} frame="#e0483e" lines={[{t:"90 DAYS",s:140,c:"#ffd36a"},{t:"THEN WHAT?",s:116,c:"#f5f7fa"}]} /> : null}
  {t >= 30.55 ? <group position={[0,6.3,-5.2]}><Sign p={[0,0,0]} s={[8.8,1.8]} text="THE DAILY TOON NEWS" bg="#0c1424" fg="#ffd36a" size={170} frame="#e0483e" /></group> : null}
</>);

const CUTS = [0, 6.21, 14.82, 18.59, 21.93, 29.09, 31.2];
export const FbV169: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#1a140e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#141820" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#1a140e" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#141820">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#1a140e" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#101828" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,180,140,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
