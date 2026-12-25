// FB REEL #176 - "61 Dead, 60 Missing in Peru" FB 18:00 premake 25 Dec 2026 HQ-30. SOBER.
// San Gaban Puno mudslide Mon night 21 Dec: 61 dead 60 missing (AFP civil defence 23 Dec, up from 54),
// two buses swept, 19 homes destroyed, 2km highway knocked out, El Nino strongest since records 1950 (WMO),
// President Fujimori cancels Dec 29 US trip. AFP via Channels/EIB/ANA + Reuters/BBC/People. 905 frames 30.17s.
// No graphic detail, no victims shown, generic stand-ins only.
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
const B = ({ k, frame, lines, y = 10.45 }: { k: number; frame: string; lines: { t: string; s?: number; c?: string }[]; y?: number }) =>
  k > 0.02 ? <group position={[0, y, -10.2]} scale={[k, k, 1]}><Board p={[0, 0, 0]} w={12.3} bg="#0c1424" frame={frame} lines={lines} /></group> : null;

const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.4)));
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];

const rescuer: Look = { skin: "#d9a878", body: "#b85a1e", outfit: "shirt", shirt: "#d97a2a", hair: "short", hairColor: "#2a1c12", shoe: "#1c1c22" };
const rescuer2: Look = { skin: "#c98f5f", body: "#2a4a5a", outfit: "shirt", shirt: "#356276", hair: "short", hairColor: "#14100c", shoe: "#1c1c22" };
const leader: Look = { skin: "#e8b88a", body: "#3a2430", outfit: "shirt", shirt: "#5a2e3e", hair: "short", hairColor: "#1c1410", shoe: "#14100c" };
const family: Look = { skin: "#d9a878", body: "#2e3a4a", outfit: "shirt", shirt: "#3e4e62", hair: "short", hairColor: "#241a12", shoe: "#14100c" };

// Rain streaks (deterministic)
const Rain = ({t=0,n=40}:{t?:number;n?:number}) => (<group>
  {Array.from({length:n},(_,i)=><Box key={i} p={[-11+(i*1.37)%22, 9-((t*3.2+i*0.71)%9), -2-(i%5)*1.1]} s={[0.05,0.65,0.05]} color="#9fc4e0" line={0} rot={[0,0,0.22]} />)}
</group>);
// Mountain highway hero: slope, road, mud/rock spill, river below, rain. Sober, no victims.
const Mountain = ({t=0,mud=1}:{t?:number;mud?:number}) => (<group>
  <Box p={[0,-0.06,-2]} s={[38,0.12,26]} color="#33413a" line={0} />
  {/* backdrop slabs kept low/far (peaks ~y7.2 max, z<=-13) so they never cover the hook board at y10.45/z-10.2 */}
  <Box p={[-7.5,1.7,-13]} s={[12,6,3]} color="#2e4638" line={1} rot={[0,0,0.5]} />
  <Box p={[8,1.5,-13.5]} s={[11,5.5,3]} color="#24382e" line={1} rot={[0,0,-0.45]} />
  <Box p={[0,2.2,-14]} s={[11,5,2.5]} color="#1e2e28" line={1} rot={[0,0,0.12]} />
  {[-8,-5.5,5.5,8.5].map((x,i)=>(<group key={x}><Cyl p={[x,1.4,-6.5]} rt={0.18} h={2.8} color="#3a2c1e" line={1}/><Ball p={[x,3.4,-6.5]} r={1.25} color={i%2?"#2e5a3e":"#35684a"}/></group>))}
  <Box p={[0,0.28,-3.4]} s={[24,0.28,3.4]} color="#2c2f36" line={1} />
  {Array.from({length:9},(_,i)=><Box key={i} p={[-10+i*2.5,0.45,-3.4]} s={[1.3,0.06,0.24]} color="#e8d98a" line={0}/>)}
  <Box p={[0,0.5,-0.9]} s={[24,0.5,0.5]} color="#6a5638" line={1} />
  <group scale={[mud,1,1]}>
    <Box p={[-1.2,1.15,-3.3]} s={[7.5,1.5,3.9]} color="#5d4a32" line={1} rot={[0,0.08,-0.1]} />
    <Ball p={[-3.6,1.7,-3.0]} r={1.35} color="#6e583c" /><Ball p={[0.6,1.9,-3.6]} r={1.55} color="#54422c" />
    <Ball p={[2.6,1.45,-2.8]} r={1.05} color="#75603f" /><Ball p={[-1.4,2.25,-3.3]} r={0.95} color="#635134" />
    {[[-4.6,0.9,-2.2,0.55],[-0.4,0.8,-1.9,0.45],[3.4,0.85,-2.4,0.6],[1.6,2.6,-3.9,0.5],[-2.8,2.7,-3.7,0.42]].map(([x,y,z,r],i)=><Ball key={i} p={[x,y,z]} r={r} color="#7a7f88" />)}
  </group>
  <Box p={[0,0.1,1.8]} s={[26,0.18,2.2]} color="#2e5a72" line={0} />
  {Array.from({length:7},(_,i)=><Box key={i} p={[-10+i*3.2+Math.sin(t*1.4+i)*0.3,0.24,1.8]} s={[1.7,0.05,0.3]} color="#7ab0cc" line={0}/>)}
  <Rain t={t} />
</group>);
// Bus hero (empty, intact, stopped at the slide edge - sober, no crash depiction)
const Bus = ({x=0,y=0.45,z=-3.4,c="#c94f38",flip=false}:{x?:number;y?:number;z?:number;c?:string;flip?:boolean}) => (<group position={[x,y,z]} scale={[flip?-1:1,1,1]}>
  <Box p={[0,1.55,0]} s={[6.4,2.5,2.1]} color={c} line={1} />
  <Box p={[0,2.45,0]} s={[6.5,0.5,2.2]} color="#f0e6d4" line={1} />
  {[-2.4,-1.2,0,1.2,2.4].map((dx)=><Box key={dx} p={[dx,2.05,1.08]} s={[0.95,0.85,0.06]} color="#cfe4f2" line={0}/>)}
  <Box p={[0,1.05,1.08]} s={[6.0,0.35,0.06]} color="#f0e6d4" line={0} />
  <Box p={[3.05,1.7,0.4]} s={[0.5,1.5,1.6]} color="#a83e2c" line={1} />
  {[-2.2,2.2].map((dx)=>(<group key={dx}><Cyl p={[dx,0.42,1.05]} rt={0.46} h={0.3} color="#181820" line={1} rot={[Math.PI/2,0,0]}/><Ball p={[dx,0.42,1.24]} r={0.2} color="#b8c0cc"/></group>))}
  <Glow p={[3.5,1.15,0.7]} r={0.85} color="#ffd98a" o={0.55} /><Glow p={[3.5,1.15,-0.7]} r={0.85} color="#ffd98a" o={0.55} />
</group>);
// Village homes row
const Homes = ({t=0}:{t?:number}) => (<group>
  <Box p={[0,-0.06,-2]} s={[38,0.12,26]} color="#3a4438" line={0} />
  <Box p={[0,3.2,-13]} s={[18,6.5,2.5]} color="#26382e" line={1} rot={[0,0,0.14]} />
  {[-6.4,-3.2,0,3.2,6.4].map((x,i)=>{ const tilt=i===1||i===3; return (<group key={x} position={[x,0,-6.8]} rotation={[0,0,tilt?(i===1?-0.07:0.06):0]}>
    <Box p={[0,1.5,0]} s={[3.1,3.0,1.6]} color={["#c9b18a","#b89a72","#cbb490","#b09468","#c2a87e"][i]} line={1} />
    <Box p={[-0.85,3.45,0]} s={[2.2,0.4,2.0]} color="#7a4632" line={1} rot={[0,0,0.5]} />
    <Box p={[0.85,3.45,0]} s={[2.2,0.4,2.0]} color="#8a5240" line={1} rot={[0,0,-0.5]} />
    <Box p={[0,1.15,0.84]} s={[0.95,2.3,0.1]} color="#4a3424" line={1} />
    <Box p={[-0.95,2.0,0.84]} s={[0.75,0.85,0.08]} color={i===2?"#ffd98a":"#5a6a78"} line={0} />
    <Box p={[0.95,2.0,0.84]} s={[0.75,0.85,0.08]} color="#5a6a78" line={0} />
    {i===2?<Glow p={[-0.95,2.0,1.3]} r={1.0} color="#ffd98a" o={0.5}/>:null}
  </group>);})}
  <Box p={[0,0.22,-3.2]} s={[24,0.24,2.6]} color="#2c2f36" line={1} />
  <Box p={[3.4,0.65,-3.2]} s={[4.6,0.9,2.9]} color="#5d4a32" line={1} rot={[0,0.1,-0.06]} />
  <Ball p={[2.2,1.15,-3.0]} r={0.8} color="#6e583c" /><Ball p={[4.8,1.0,-3.5]} r={0.7} color="#54422c" />
  {Array.from({length:6},(_,i)=><Box key={i} p={[-10+i*2.2,0.38,-3.2]} s={[1.2,0.06,0.24]} color="#e8d98a" line={0}/>)}
  <Rain t={t} n={26} />
</group>);
// Excavator + floodlights for rescue scene
const Excavator = ({t=0}:{t?:number}) => (<group position={[3.9,0.4,-3.9]} scale={[-0.92,0.92,1]}>
  <Box p={[0,0.35,0]} s={[3.4,0.7,1.7]} color="#2c2c34" line={1} />
  {[-1.2,0,1.2].map((dx)=><Ball key={dx} p={[dx,0.35,0.9]} r={0.34} color="#45454f" />)}
  <Box p={[-0.5,1.5,0]} s={[2.3,1.6,1.7]} color="#d98a2a" line={1} />
  <Box p={[-1.15,2.0,0.5]} s={[1.0,1.15,0.9]} color="#cfe4f2" line={1} />
  <group position={[0.7,2.1,0]} rotation={[0,0,-0.5+Math.sin(t*0.9)*0.1]}>
    <Box p={[1.5,0,0]} s={[3.1,0.55,0.7]} color="#e89a34" line={1} />
    <group position={[3.0,0,0]} rotation={[0,0,0.85+Math.sin(t*0.9+0.6)*0.14]}>
      <Box p={[1.15,0,0]} s={[2.4,0.42,0.55]} color="#d98a2a" line={1} />
      <Box p={[2.45,-0.45,0]} s={[0.9,0.95,1.1]} color="#6a6f7a" line={1} rot={[0,0,0.4]} />
    </group>
  </group>
  <Glow p={[-1.7,2.6,1.0]} r={1.1} color="#ffe9b8" o={0.55} />
</group>);
const Floodlight = ({x=0}:{x?:number}) => (<group position={[x,0,-2.2]}>
  <Cyl p={[0,2.2,0]} rt={0.09} h={4.4} color="#3a3f4a" line={1} />
  <Box p={[0,4.55,0]} s={[1.15,0.62,0.3]} color="#2c2f36" line={1} />
  <Box p={[0,4.55,0.18]} s={[0.95,0.45,0.06]} color="#fff3cf" line={0} />
  <Glow p={[0,4.55,0.8]} r={1.9} color="#ffe9b8" o={0.6} />
</group>);
// Ocean / thermometer for El Nino
const Ocean = ({t=0}:{t?:number}) => (<group>
  <Box p={[0,0.7,-6]} s={[30,1.6,9]} color="#1e5a7a" line={1} />
  {Array.from({length:8},(_,i)=><Box key={i} p={[-12+i*3.4+Math.sin(t*1.3+i*1.7)*0.5,1.58,-4.6-(i%3)*1.6]} s={[2.0,0.1,0.45]} color="#7ac2e0" line={0}/>)}
  <Ball p={[-3.8,4.9,-7.5]} r={2.3} color="#2a7ab0" />
  <Ball p={[-4.6,5.6,-5.4]} r={0.8} color="#3e9a5a" /><Ball p={[-3.0,4.3,-5.5]} r={0.65} color="#3e9a5a" /><Ball p={[-3.9,6.3,-5.6]} r={0.48} color="#57b878" />
  <group position={[3.6,0,-5.2]}>
    <Cyl p={[0,3.6,0]} rt={0.62} h={6.4} color="#eef2f6" line={1} />
    <Cyl p={[0,2.6+Math.sin(t*1.1)*0.15,0.38]} rt={0.38} h={4.4} color="#d63a2e" line={0} />
    <Ball p={[0,0.55,0.42]} r={1.0} color="#d63a2e" />
    {[1.6,2.8,4.0,5.2,6.4].map((y)=><Box key={y} p={[0.85,y,0.3]} s={[0.65,0.12,0.1]} color="#3a3f4a" line={0}/>)}
    <Glow p={[0,0.8,1.0]} r={1.7} color="#ff8a6a" o={0.5} />
  </group>
  <Rain t={t} n={46} />
</group>);
// Calendar Dec 29 + plane
const Calendar29 = ({t=0}:{t?:number}) => (<group position={[-2.55,3.9,-5.4]} rotation={[0,0.18,-0.04]} scale={[0.88,0.88,1]}>
  <Box p={[0,0,0]} s={[3.9,4.7,0.3]} color="#f2ead8" line={1} />
  <Box p={[0,1.85,0.18]} s={[3.9,1.0,0.08]} color="#a83e2c" line={0} />
  <Sign p={[0,1.85,0.3]} s={[3.4,0.9]} text="DECEMBER" bg="#a83e2c" fg="#f7f2e6" size={170} frame="#7a2c1e" />
  <Sign p={[0,-0.55,0.3]} s={[2.9,2.4]} text="29" bg="#f2ead8" fg="#2c2f36" size={430} frame="#c9bda2" />
  <Box p={[0,-0.55,0.55]} s={[4.4,0.34,0.12]} color="#d63a2e" line={0} rot={[0,0,0.62]} />
  <Box p={[0,-0.55,0.55]} s={[4.4,0.34,0.12]} color="#d63a2e" line={0} rot={[0,0,-0.62]} />
</group>);
const Plane = ({t=0}:{t?:number}) => (<group position={[2.65,5.7+Math.sin(t*1.6)*0.16,-6.2]} scale={[0.88,0.88,1]} rotation={[0,-0.35,0.1]}>
  <Cyl p={[0,0,0]} rt={0.62} h={4.6} color="#dfe7ee" line={1} rot={[0,0,Math.PI/2]} />
  <Ball p={[2.35,0,0]} r={0.6} color="#c9d6e2" />
  <Box p={[-0.2,-0.15,0]} s={[1.15,0.16,4.4]} color="#8fb4cc" line={1} rot={[0.35,0,0]} />
  <Box p={[-2.25,0.65,0]} s={[0.8,1.5,0.16]} color="#a83e2c" line={1} />
  {[-1.5,-0.7,0.1,0.9].map((dx)=><Ball key={dx} p={[dx,0.22,0.6]} r={0.17} color="#356276" />)}
</group>);
// Candles at dawn
const Candles = ({t=0}:{t?:number}) => (<group>
  {[-4.8,-3.2,-1.6,0,1.6,3.2,4.8].map((x,i)=>{ const h=1.1+(i%3)*0.55; return (<group key={x} position={[x,0,-3.6-(i%2)*0.9]}>
    <Cyl p={[0,h/2,0]} rt={0.42} h={h} color="#f2e8d4" line={1} />
    <Ball p={[Math.sin(t*3+i*1.9)*0.07,h+0.32,0]} r={0.24} color="#ffb84a" />
    <Ball p={[Math.sin(t*3+i*1.9)*0.07,h+0.3,0.14]} r={0.12} color="#ffe9a8" />
    <Glow p={[0,h+0.35,0.55]} r={1.25} color="#ffc46a" o={0.55} />
  </group>);})}
  <Box p={[0,-0.06,-3]} s={[30,0.12,16]} color="#2c3038" line={0} />
  <Ball p={[0,8.6,-13]} r={2.1} color="#f2c98a" /><Glow p={[0,8.6,-11.5]} r={4.2} color="#ffd9a0" o={0.5} />
  <Box p={[-8.5,2.4,-13]} s={[12,5.5,2]} color="#232c30" line={1} rot={[0,0,0.42]} />
  <Box p={[9,2.2,-13.5]} s={[12,5.5,2]} color="#1c262a" line={1} rot={[0,0,-0.4]} />
</group>);

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 3.13)} impacts={[[0.05,0.1]]} /><Lights warm="#cfdce8" />
  <Stars p={[0,7,-14]} s={[36,18]} t={t} top="#0a1220" bottom="#1e2e3e" /><Mountain t={t} />
  <Bus x={3.4} z={-2.7} c="#c94f38" /><Bus x={-4.3} z={-4.8} c="#2e6ea8" flip />
  <Person p={[-2.3,0,-0.6]} h={5.4} look={rescuer} f={f} pose={{ mood:"worry", arms:"down", lookX:0.35 }} />
  {t < 1.11 ? <B k={1} frame="#d63a2e" lines={[{t:"61 DEAD",s:168,c:"#f5f7fa"},{t:"IN PERU",s:104,c:"#ff9a7a"}]} /> : null}
  {t >= 1.11 ? <B k={pop(t,1.11)} frame="#e8a33a" lines={[{t:"60 STILL",s:140,c:"#f5f7fa"},{t:"MISSING",s:140,c:"#ffd36a"}]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(3.13, 8.36)} impacts={[[4.03,0.1],[6.81,0.09]]} /><Lights warm="#cfdce8" />
  <Stars p={[0,7,-14]} s={[36,18]} t={t} top="#0a1220" bottom="#1e2e3e" /><Mountain t={t} />
  <Bus x={3.4} z={-2.7} c="#c94f38" /><Bus x={-4.3} z={-4.8} c="#2e6ea8" flip />
  <Sign p={[0,7.3,-8.6]} s={[7.6,1.35]} text="SAN GABAN - PUNO" bg="#14202c" fg="#e8eef4" size={150} frame="#8fb4cc" />
  <Person p={[-2.3,0,-0.6]} h={5.4} look={rescuer} f={f} pose={{ mood:"worry", arms:"point", armK:0.8, lookX:0.4 }} />
  {t < 4.7 ? <B k={pop(t,3.2)} frame="#8fb4cc" lines={[{t:"MONDAY NIGHT",s:112,c:"#f5f7fa"},{t:"A MUDSLIDE STRUCK",s:88,c:"#9fc4e0"}]} /> : null}
  {t >= 4.7 && t < 6.81 ? <B k={pop(t,4.7)} frame="#d63a2e" lines={[{t:"TWO BUSES",s:140,c:"#ffd36a"},{t:"SWEPT OFF THE HIGHWAY",s:72,c:"#f5f7fa"}]} /> : null}
  {t >= 6.81 ? <B k={pop(t,6.81)} frame="#8fb4cc" lines={[{t:"SAN GABAN, PUNO",s:104,c:"#f5f7fa"},{t:"SOUTHEASTERN PERU",s:80,c:"#9fc4e0"}]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(8.36, 12.44)} impacts={[[8.36,0.1],[10.17,0.09]]} /><Lights warm="#e2d8c4" />
  <Stars p={[0,7,-14]} s={[36,18]} t={t} top="#101a26" bottom="#2a3a44" /><Homes t={t} />
  <Person p={[-2.6,0,-0.7]} h={5.4} look={family} f={f} pose={{ mood:"worry", arms:"down", lookX:0.3 }} />
  <Person p={[2.7,0,-0.8]} h={5.4} look={rescuer2} f={f} pose={{ mood:"worry", arms:"point", armK:0.75, lookX:-0.35 }} />
  {t < 10.17 ? <B k={pop(t,8.43)} frame="#e8a33a" lines={[{t:"19 HOMES",s:150,c:"#ffd36a"},{t:"DESTROYED",s:124,c:"#f5f7fa"}]} /> : null}
  {t >= 10.17 ? <B k={pop(t,10.17)} frame="#8fb4cc" lines={[{t:"2 KM OF HIGHWAY",s:104,c:"#f5f7fa"},{t:"KNOCKED OUT",s:124,c:"#9fc4e0"}]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(12.44, 15.27)} impacts={[[12.44,0.09]]} /><Lights warm="#ffe9c4" />
  <Stars p={[0,7,-14]} s={[36,18]} t={t} top="#0a1220" bottom="#1e2e3e" /><Mountain t={t} mud={1.12} />
  <Excavator t={t} /><Floodlight x={-5.4} /><Floodlight x={6.0} />
  <Person p={[-2.5,0,-0.6]} h={5.4} look={rescuer} f={f} pose={{ mood:"worry", arms:"point", armK:0.85, lookX:0.4 }} />
  <Person p={[-0.4,0,-0.9]} h={5.4} look={rescuer2} f={f} pose={{ mood:"worry", arms:"down", lookX:0.3 }} />
  <B k={pop(t,12.51)} frame="#ffd36a" lines={[{t:"RESCUE TEAMS",s:120,c:"#f5f7fa"},{t:"STILL SEARCHING",s:104,c:"#ffd36a"}]} />
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(15.27, 21.68)} impacts={[[16.42,0.09],[18.78,0.1],[20.68,0.09]]} /><Lights warm="#d8ecf7" />
  <Stars p={[0,7,-14]} s={[36,18]} t={t} top="#0e1e30" bottom="#2a4a62" /><Ocean t={t} />
  <Person p={[-2.2,0,-0.7]} h={5.4} look={rescuer2} f={f} pose={{ mood:"worry", arms:"point", armK:0.85, lookX:0.45 }} />
  {t < 17.59 ? <B k={pop(t,15.34)} frame="#4aa3d6" lines={[{t:"THE RAIN IS LINKED",s:88,c:"#f5f7fa"},{t:"TO EL NINO",s:140,c:"#7ac2e0"}]} /> : null}
  {t >= 17.59 && t < 19.53 ? <B k={pop(t,17.59)} frame="#d63a2e" lines={[{t:"WMO: THE STRONGEST",s:88,c:"#f5f7fa"},{t:"ON RECORD",s:140,c:"#ff9a7a"}]} /> : null}
  {t >= 19.53 ? <B k={pop(t,19.53)} frame="#ffd36a" lines={[{t:"SINCE RECORDS BEGAN",s:84,c:"#f5f7fa"},{t:"IN 1950",s:160,c:"#ffd36a"}]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(21.68, 27.35)} impacts={[[23.16,0.1],[25.39,0.09]]} /><Lights warm="#e8e2d4" />
  <Stars p={[0,7,-14]} s={[36,18]} t={t} top="#141c28" bottom="#2e3a48" />
  <Box p={[0,-0.06,-2]} s={[38,0.12,26]} color="#33383f" line={0} />
  <Calendar29 t={t} /><Plane t={t} />
  <Person p={[1.6,0,-0.7]} h={5.6} look={leader} f={f} pose={{ mood:"worry", arms:"point", armK:0.8, lookX:-0.4 }} />
  {t < 23.16 ? <B k={pop(t,21.75)} frame="#c98aa0" lines={[{t:"PRESIDENT FUJIMORI",s:92,c:"#f5f7fa"},{t:"STAYS IN PERU",s:112,c:"#e8b8c8"}]} /> : null}
  {t >= 23.16 && t < 25.39 ? <B k={pop(t,23.16)} frame="#d63a2e" lines={[{t:"DEC 29 US TRIP",s:120,c:"#ffd36a"},{t:"CANCELLED",s:140,c:"#f5f7fa"}]} /> : null}
  {t >= 25.39 ? <B k={pop(t,25.39)} frame="#8fb4cc" lines={[{t:"TO LEAD",s:140,c:"#f5f7fa"},{t:"THE RESPONSE",s:120,c:"#9fc4e0"}]} /> : null}
</>);
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(27.35, 30.17)} impacts={[[27.35,0.08]]} /><Lights warm="#ffe0b8" />
  <Stars p={[0,7,-14]} s={[36,18]} t={t} top="#18222e" bottom="#4a3e34" /><Candles t={t} />
  <Person p={[-3.7,0,-0.8]} h={5.4} look={family} f={f} pose={{ mood:"worry", arms:"down", lookX:0.25 }} />
  <Person p={[3.7,0,-0.8]} h={5.4} look={rescuer} f={f} pose={{ mood:"worry", arms:"down", lookX:-0.25 }} />
  {t < 29.5 ? <B k={pop(t,27.42)} frame="#ffd36a" lines={[{t:"OUR THOUGHTS ARE WITH",s:76,c:"#f5f7fa"},{t:"THE FAMILIES WAITING",s:84,c:"#ffd36a"}]} /> : null}
  {t >= 29.5 ? <group position={[0,6.3,-5.2]}><Sign p={[0,0,0]} s={[8.8,1.8]} text="THE DAILY TOON NEWS" bg="#0c1424" fg="#ffd36a" size={170} frame="#8fb4cc" /></group> : null}
</>);

const CUTS = [0, 3.13, 8.36, 12.44, 15.27, 21.68, 27.35, 30.17];
export const FbV176: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0e1622">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0e1622" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#141c24">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0e1622" trans="zoom">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#10202e">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#141a22" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#181e28">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(150,180,220,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
