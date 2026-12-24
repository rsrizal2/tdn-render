// FB REEL #174 - "346 Claimed in a 48-Hour Christmas Truce" FB 06:00 premake 25 Dec 2026 HQ-30.
// US-brokered 48h Christmas ceasefire largely held 24 Dec; Russia claims 346 Ukrainian violations
// (NOT independently verified), Ukraine claims Russian FPV/artillery violations; Zelenskyy + European
// partners want continuous truce through Orthodox Christmas, Kremlin: no such decision. AAP/Reuters,
// Reuters, CNN, BBC/ABC via sardaana. 967 frames 32.23s. Sober, two-sided, no graphic detail.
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



// Generic toon stand-ins, no real likenesses, no flags/insignia. Sober winter coats.
const coatA: Look = { skin: "#e8b88a", body: "#24344e", outfit: "shirt", shirt: "#2e4460", hair: "short", hairColor: "#3a2a1c", shoe: "#0c0c12" };
const coatB: Look = { skin: "#f0c8a0", body: "#3a3f4a", outfit: "shirt", shirt: "#4a4a42", hair: "short", hairColor: "#5a5a5a", shoe: "#0c0c12" };
const leader: Look = { skin: "#d9a878", body: "#1c2432", outfit: "shirt", shirt: "#24344e", hair: "short", hairColor: "#2a1c12", shoe: "#0c0c12" };

// Snowy winter field: snow ground, pine treeline, distant village roofs, falling snow dots.
const Snowfield = ({t=0}:{t?:number}) => (<>
  <Box p={[0,-0.06,-2]} s={[36,0.12,24]} color="#dfe9f2" line={0} />
  {[-13,-9,-5,-1,3,7,11].map((x,i)=><Box key={x} p={[x,0.01,-1]} s={[3.6,0.04,16]} color={i%2?"#eef4fa":"#d2e0ee"} line={0}/>)}
  {[-14,-10.5,-7,7,10.5,14].map((x,i)=>(<group key={x} position={[x,0,-10.5]}>
    <Cyl p={[0,1.0,0]} rt={0.16} h={2.0} color="#4a3421" line={1}/>
    <Cyl p={[0,3.1,0]} rt={0.15} rb={1.35} h={3.4} color={i%2?"#1e4a34":"#26573e"} line={1}/>
    <Ball p={[0,4.9,0]} r={0.5} color="#eef4fa"/></group>))}
  {[-4.5,0,4.5].map((x,i)=>(<group key={x} position={[x,0,-11.4]}>
    <Box p={[0,1.15,0]} s={[3.2,2.3,0.5]} color={i%2?"#8a7a66":"#7a6a58"} line={1}/>
    <Box p={[0,2.65,0]} s={[3.7,0.55,0.6]} color="#eef4fa" line={1} rot={[0,0,0.0]}/>
    <Box p={[-0.8,1.15,0.3]} s={[0.62,0.8,0.08]} color="#ffd36a" line={0}/>
    <Box p={[0.8,1.15,0.3]} s={[0.62,0.8,0.08]} color="#ffca55" line={0}/></group>))}
  {Array.from({length:46},(_,i)=>{
    const x=-11+((i*37)%22), y=8.6-(((t*0.55)+(i*0.37))%8.6), z=-7+((i*13)%6);
    return <Ball key={i} p={[x,y,z]} r={0.075} color="#ffffff"/>;
  })}
</>);
// Giant Christmas tree hero with warm lights and star.
const Tree = ({x=0,z=-4.6,t=0}:{x?:number;z?:number;t?:number}) => (<group position={[x,0,z]}>
  <Cyl p={[0,0.55,0]} rt={0.34} h={1.1} color="#5a3a22" line={1} />
  <Cyl p={[0,2.5,0]} rt={0.2} rb={2.15} h={3.2} color="#1e5a3a" line={1} />
  <Cyl p={[0,4.5,0]} rt={0.16} rb={1.6} h={2.9} color="#256b44" line={1} />
  <Cyl p={[0,6.35,0]} rt={0.1} rb={1.05} h={2.5} color="#2e7d4f" line={1} />
  {Array.from({length:26},(_,i)=>{
    const a=i*2.4, lvl=i%3, y=1.7+lvl*1.85+((i*7)%10)*0.09, rr=1.85-lvl*0.5;
    const cols=["#ffd36a","#ff6a4a","#8fd0f2","#f5f7fa"];
    return <Ball key={i} p={[Math.cos(a)*rr,y,Math.sin(a)*rr*0.55+0.55]} r={0.13+0.035*Math.sin(t*3+i)} color={cols[i%4]}/>;
  })}
  <Ball p={[0,7.85,0.25]} r={0.34} color="#ffd36a" />
  <Glow p={[0,7.85,0.6]} r={1.5} color="#ffe9a8" o={0.55} />
  <Glow p={[0,4.2,1.1]} r={3.1} color="#ffdf9e" o={0.3} />
</group>);
// Giant 48-hour clock hero.
const Clock48 = ({x=-3.1,z=-4.2,t=0}:{x?:number;z?:number;t?:number}) => (<group position={[x,0,z]}>
  <Cyl p={[0,0.3,0]} rt={1.15} h={0.6} color="#3a4452" line={1} />
  <Cyl p={[0,3.35,0]} rt={1.95} h={0.42} color="#f5f0e6" line={1} rot={[Math.PI/2,0,0]} />
  <Cyl p={[0,3.35,-0.16]} rt={2.08} h={0.2} color="#c9a227" line={1} rot={[Math.PI/2,0,0]} />
  {Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return <Ball key={i} p={[Math.sin(a)*1.6,3.35+Math.cos(a)*1.6,0.28]} r={0.1} color="#24344e"/>;})}
  <Box p={[0.0,3.95,0.3]} s={[0.16,1.25,0.1]} color="#a83232" line={0} rot={[0,0,-t*0.5]} />
  <Box p={[0.55,3.35,0.3]} s={[1.15,0.16,0.1]} color="#24344e" line={0} />
  <Ball p={[0,3.35,0.34]} r={0.2} color="#a83232" />
  <Sign p={[0,0.95,0.75]} s={[2.5,0.85]} text="48 HOURS" bg="#101828" fg="#ffd36a" size={96} frame="#c9a227" />
</group>);
// Claim tally board hero: rows of tally marks.
const Tally = ({x=3.0,z=-5.2,lit=0}:{x?:number;z?:number;lit?:number}) => (<group position={[x,0,z]}>
  <Box p={[0,3.15,0]} s={[4.3,5.3,0.35]} color="#f0e8d8" line={1} />
  <Box p={[0,5.42,0.22]} s={[4.3,0.78,0.1]} color="#24344e" line={0} />
  <Sign p={[0,5.42,0.34]} s={[4.05,0.72]} text="CLAIMED: 346" bg="#24344e" fg="#ffd36a" size={76} frame="#c9a227" />
  {Array.from({length:60},(_,i)=>{
    const on=i<lit;
    return <Box key={i} p={[-1.72+(i%10)*0.38,4.55-Math.floor(i/10)*0.62,0.24]} s={[0.1,0.46,0.06]} color={on?"#a83232":"#cbbfa8"} line={0} rot={[0,0,(i%5===4)?0.7:0.12]}/>;
  })}
</group>);
// Small distant drone silhouette (no impact, no graphic detail).
const Drone = ({t=0}:{t?:number}) => (<group position={[2.6+Math.sin(t*0.8)*0.7,6.1+Math.sin(t*2.1)*0.16,-6.4]}>
  <Box p={[0,0,0]} s={[1.15,0.32,0.7]} color="#2a3442" line={1} />
  {[-0.85,0.85].map((dx)=>(<group key={dx}><Cyl p={[dx,0.28,0]} rt={0.5} h={0.07} color="#8a93a8" line={0}/><Box p={[dx*0.62,0.1,0]} s={[0.62,0.12,0.16]} color="#2a3442" line={0}/></group>))}
  <Ball p={[0,-0.28,0.2]} r={0.17} color="#101828" />
  <Ball p={[0.42,0.05,0.4]} r={0.08} color="#ff6a4a" />
</group>);
// Calendar bridge hero: three pause blocks joined by one continuous ribbon.
const Bridge = ({t=0}:{t?:number}) => (<group position={[0,0,-6.0]}>
  {[-3.4,0,3.4].map((x,i)=>(<group key={x} position={[x,0,0]}>
    <Box p={[0,2.35,0]} s={[2.7,4.1,0.35]} color="#f0e8d8" line={1}/>
    <Box p={[0,4.12,0.22]} s={[2.7,0.62,0.1]} color={i===1?"#24344e":"#a83232"} line={0}/>
    <Sign p={[0,3.05,0.3]} s={[2.45,1.0]} text={["CHRISTMAS","NEW YEAR","ORTHODOX"][i]} bg="#101828" fg="#f5f7fa" size={72} frame="#c9a227"/>
    <Sign p={[0,1.75,0.3]} s={[2.2,0.9]} text="48H" bg="#101828" fg="#ffd36a" size={120} frame="#c9a227"/>
  </group>))}
  <Box p={[0,4.85,0.35]} s={[Math.min(10.4,Math.max(0.1,(t-19.4)*4.2)),0.34,0.14]} color="#ffd36a" line={1} />
  <Glow p={[0,4.85,0.8]} r={2.4} color="#ffe9a8" o={0.35} />
</group>);
// Three separate pause pillars.
const Pillar = ({x,h,color,label,sub}:{x:number;h:number;color:string;label:string;sub:string}) => (<group position={[x,0,-4.9]}>
  <Box p={[0,h/2,0]} s={[1.8,h,1.6]} color={color} line={1} />
  <Sign p={[0,h+0.6,0.45]} s={[2.35,1.05]} text={label} bg="#101828" fg="#ffd36a" size={88} frame={color} />
  <Sign p={[0,0.68,0.95]} s={[2.15,0.82]} text={sub} bg="#101828" fg="#f5f7fa" size={76} frame={color} />
</group>);

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 4.2)} impacts={[[0.05,0.12],[2.51,0.1]]} /><Lights warm="#ffe0b8" />
  <Snowfield t={t} /><Tree x={2.7} z={-5.2} t={t} /><Clock48 x={-2.55} z={-4.6} t={t} />
  <Person p={[-1.05,0,-0.9]} h={5.7} look={coatA} f={f} pose={{ mood:"worry", arms:"down", lookX:0.35 }} />
  <Person p={[1.15,0,-1.15]} h={5.5} look={coatB} f={f} pose={{ mood:"worry", arms:"down", lookX:-0.35 }} />
  {t < 2.51 ? <B k={1} frame="#e0483e" lines={[{t:"346 CLAIMED",s:138,c:"#ffd36a"},{t:"CHRISTMAS TRUCE",s:92,c:"#f5f7fa"}]} /> : null}
  {t >= 2.51 ? <B k={pop(t,2.51)} frame="#ffd36a" lines={[{t:"48 HOURS",s:150,c:"#ffd36a"},{t:"OF SILENCE?",s:104,c:"#f5f7fa"}]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(4.2, 10.01)} impacts={[[4.2,0.11],[6.23,0.12],[8.07,0.12]]} /><Lights warm="#e8eef7" />
  <Snowfield t={t} /><Tally x={2.65} lit={Math.floor(Math.max(0,t-6.23)*16)} /><Tree x={-3.4} z={-6.2} t={t} />
  <Person p={[-1.9,0,-0.95]} h={5.7} look={coatB} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.9, lookX:0.45 }} />
  {t >= 8.07 ? <group position={[0.4,5.1,-3.1]} rotation={[0,0,-0.13]}><Sign p={[0,0,0]} s={[7.6,1.55]} text="NOT INDEPENDENTLY VERIFIED" bg="#a83232" fg="#f5f7fa" size={96} frame="#f5f7fa" /></group> : null}
  {t < 6.23 ? <B k={pop(t,4.27)} frame="#8fd0f2" lines={[{t:"RUSSIA SAYS:",s:112,c:"#f5f7fa"},{t:"UKRAINE BROKE IT",s:100,c:"#8fd0f2"}]} /> : null}
  {t >= 6.23 && t < 8.07 ? <B k={pop(t,6.23)} frame="#e0483e" lines={[{t:"346 TIMES",s:150,c:"#ff6a4a"},{t:"MOSCOW'S CLAIM",s:92,c:"#f5f7fa"}]} /> : null}
  {t >= 8.07 ? <B k={pop(t,8.07)} frame="#ffd36a" lines={[{t:"A CLAIM...",s:116,c:"#f5f7fa"},{t:"NOT VERIFIED",s:116,c:"#ffd36a"}]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(10.01, 14.38)} impacts={[[10.01,0.11],[12.5,0.1],[13.67,0.1]]} /><Lights warm="#ffe0b8" />
  <Snowfield t={t} /><Tree x={-3.2} z={-5.4} t={t} /><Drone t={t} />
  <Person p={[0.4,0,-0.95]} h={5.7} look={coatA} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.9, lookX:0.4 }} />
  <Person p={[2.7,0,-1.2]} h={5.4} look={coatB} f={f} pose={{ mood:"worry", arms:"down", lookX:-0.4 }} />
  {t < 12.5 ? <B k={pop(t,10.08)} frame="#8fd0f2" lines={[{t:"UKRAINE SAYS:",s:112,c:"#f5f7fa"},{t:"RUSSIA VIOLATED IT TOO",s:80,c:"#8fd0f2"}]} /> : null}
  {t >= 12.5 ? <B k={pop(t,12.5)} frame="#e0483e" lines={[{t:"FPV DRONES",s:124,c:"#ff6a4a"},{t:"AND ARTILLERY",s:104,c:"#f5f7fa"}]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(14.38, 18.25)} impacts={[[14.38,0.1],[15.86,0.12]]} /><Lights warm="#ffe0b8" />
  <Snowfield t={t} /><Tree x={0} z={-4.4} t={t} /><Clock48 x={-3.6} z={-6.4} t={t} />
  <Person p={[-2.35,0,-1.0]} h={5.6} look={coatA} f={f} pose={{ mood:"worry", arms:"down", lookX:0.35 }} />
  <Person p={[2.35,0,-1.0]} h={5.5} look={coatB} f={f} pose={{ mood:"worry", arms:"down", lookX:-0.35 }} />
  {t < 15.86 ? <B k={pop(t,14.45)} frame="#ffd36a" lines={[{t:"YET THE GUNS",s:116,c:"#f5f7fa"},{t:"LARGELY...",s:116,c:"#ffd36a"}]} /> : null}
  {t >= 15.86 ? <B k={pop(t,15.86)} frame="#2e7d4f" lines={[{t:"FELL SILENT",s:138,c:"#7fe0a8"},{t:"NO LONG-RANGE STRIKES REPORTED",s:62,c:"#f5f7fa"}]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(18.25, 23.12)} impacts={[[18.25,0.11],[20.76,0.12],[22.1,0.1]]} /><Lights warm="#e8eef7" />
  <Snowfield t={t} /><Bridge t={t} />
  <Person p={[-2.15,0,-0.95]} h={5.7} look={leader} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.9, lookX:0.4 }} />
  <Person p={[2.35,0,-1.1]} h={5.5} look={coatB} f={f} pose={{ mood:"worry", arms:"down", lookX:-0.4 }} />
  {t < 20.31 ? <B k={pop(t,18.32)} frame="#8fd0f2" lines={[{t:"ZELENSKYY + EUROPE:",s:88,c:"#f5f7fa"},{t:"MAKE IT LONGER",s:104,c:"#8fd0f2"}]} /> : null}
  {t >= 20.31 ? <B k={pop(t,20.31)} frame="#ffd36a" lines={[{t:"ONE CONTINUOUS TRUCE",s:76,c:"#ffd36a"},{t:"THROUGH ORTHODOX CHRISTMAS",s:62,c:"#f5f7fa"}]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(23.12, 28.44)} impacts={[[23.12,0.12],[25.6,0.11],[27.76,0.1]]} /><Lights warm="#ffe0b8" />
  <Snowfield t={t} />
  <Pillar x={-2.85} h={3.1} color="#a83232" label="CHRISTMAS" sub="48 HOURS" />
  <Pillar x={0} h={3.7} color="#24344e" label="NEW YEAR" sub="48 HOURS" />
  <Pillar x={2.85} h={3.1} color="#a83232" label="ORTHODOX" sub="48 HOURS" />
  <Person p={[-1.55,0,-0.9]} h={5.6} look={coatB} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.85, lookX:0.4 }} />
  {t < 25.6 ? <B k={pop(t,23.19)} frame="#e0483e" lines={[{t:"THE KREMLIN:",s:112,c:"#f5f7fa"},{t:"NO SUCH DECISION",s:100,c:"#ff6a4a"}]} /> : null}
  {t >= 25.6 ? <B k={pop(t,25.6)} frame="#ffd36a" lines={[{t:"3 SHORT PAUSES",s:104,c:"#ffd36a"},{t:"OR 1 LONG SILENCE?",s:92,c:"#f5f7fa"}]} /> : null}
</>);
const S7 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(28.44, 32.24)} impacts={[[28.44,0.12],[29.67,0.1]]} /><Lights warm="#e8eef7" />
  <Snowfield t={t} /><Tree x={0} z={-4.8} t={t} />
  <Person p={[-2.3,0,-1.0]} h={5.6} look={coatA} f={f} pose={{ mood:"worry", arms:"point", armK:0.8, lookX:0.35 }} />
  <Person p={[2.3,0,-1.0]} h={5.5} look={coatB} f={f} pose={{ mood:"worry", arms:"point", armK:0.8, lookX:-0.35 }} />
  <Sign p={[-2.0,6.15,-2.6]} s={[3.3,1.25]} text="A: EXTEND IT" bg="#1e5a3a" fg="#f5f7fa" size={92} frame="#7fe0a8" />
  <Sign p={[2.0,6.15,-2.6]} s={[3.3,1.25]} text="B: 3 PAUSES ONLY" bg="#24344e" fg="#f5f7fa" size={72} frame="#8fd0f2" />
  {t < 30.9 ? <B k={pop(t,28.51)} frame="#ffd36a" lines={[{t:"TEAM A OR TEAM B?",s:100,c:"#ffd36a"},{t:"346 CLAIMED - NOT VERIFIED",s:68,c:"#f5f7fa"}]} /> : null}
  {t >= 30.9 ? <group position={[0,6.9,-5.4]}><Sign p={[0,0,0]} s={[8.8,1.8]} text="THE DAILY TOON NEWS" bg="#0c1424" fg="#ffd36a" size={170} frame="#e0483e" /></group> : null}
</>);

const CUTS = [0, 4.2, 10.01, 14.38, 18.25, 23.12, 28.44, 32.24];
export const FbV174: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#101a28">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#141c2a" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#101a28" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#12202e">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#141c2a" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#101a28">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#0c1424" trans="zoom">{(c) => <S7 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(160,200,255,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
