// FB REEL #173 - "34 Years Later: Kevin Locked Out by His Son" FB 22:00 premake 24 Dec 2026 HQ-30.
// Macaulay Culkin Home Alone sequel early development Disney/20th Century, Seth Rogen/Evan Goldberg,
// adult Kevin locked out by his son (Culkin pitch), first return since Home Alone 2 1992, NO director/title/date.
// Fox News (Variety) + ComingSoon. 903 frames 30.1s. Generic stand-ins, no real likenesses/logos.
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
const pop = (t: number, a: number) => seg(t, a, a + 0.55, Easing.out(Easing.back(1.7)));
const K = (a: number, b: number): Key[] => [{ t: a, pos: [0, 4.4, 11.6], look: [0, 4.5, -6], fov: 60 }, { t: b, pos: [0, 4.2, 10.2], look: [0, 4.5, -6], fov: 58 }];



const kevin: Look = { skin: "#f0c8a0", body: "#7a2a2a", outfit: "shirt", shirt: "#a83232", hair: "short", hairColor: "#c9a24a", shoe: "#2a1c12" };
const son: Look = { skin: "#f0c8a0", body: "#2a4a72", outfit: "shirt", shirt: "#2e6ea8", hair: "short", hairColor: "#8a5a34", shoe: "#0c0c12" };
const exec: Look = { skin: "#e8b88a", body: "#1c2432", outfit: "shirt", shirt: "#24344e", hair: "short", hairColor: "#2a1c12", shoe: "#0c0c12" };
const writer: Look = { skin: "#d9a878", body: "#2a2a30", outfit: "shirt", shirt: "#3a5a3a", hair: "short", hairColor: "#5a3a22", shoe: "#0c0c12" };

// Snowy suburban house hero: brick facade, roof, chimney, wreath door, warm windows, tree, lights.
const House = ({t=0,doorOpen=false}:{t?:number;doorOpen?:boolean}) => (<group position={[0,0,-7.2]}>
  <Box p={[0,-0.06,5]} s={[36,0.12,24]} color="#dfe9f2" line={0} />
  {[-11,-6,6,11].map((x,i)=><Ball key={x} p={[x,-0.5,4.6]} r={1.7} color={i%2?"#eef4fa":"#d4e2ee"} />)}
  <Box p={[0,3.0,0]} s={[9.6,6.0,1.2]} color="#9a5a44" line={1} />
  {[1.1,2.0,2.9,3.8,4.7,5.6].map((y)=><Box key={y} p={[0,y,0.63]} s={[9.6,0.1,0.05]} color="#7d4634" line={0}/>)}
  <Box p={[-2.6,6.7,0]} s={[6.4,0.45,1.7]} color="#5a3428" line={1} rot={[0,0,0.42]} />
  <Box p={[2.6,6.7,0]} s={[6.4,0.45,1.7]} color="#6e4030" line={1} rot={[0,0,-0.42]} />
  <Box p={[3.4,7.6,-0.2]} s={[1.0,1.9,1.0]} color="#8a4f3a" line={1} />
  <Ball p={[3.55,8.75+Math.sin(t*1.6)*0.1,-0.2]} r={0.28} color="#f5f7fa" />
  <Ball p={[3.85,9.15+Math.sin(t*1.6+1)*0.12,-0.2]} r={0.36} color="#e8eef4" />
  {[-3.3,3.3].map((x)=>(<group key={x}>
    <Box p={[x,3.9,0.66]} s={[1.9,2.3,0.1]} color="#f5f0e6" line={1} />
    <Box p={[x,3.9,0.73]} s={[1.6,2.0,0.06]} color="#ffd36a" line={0} />
    <Box p={[x,3.9,0.78]} s={[0.12,2.0,0.05]} color="#f5f0e6" line={0} />
    <Box p={[x,3.9,0.78]} s={[1.6,0.12,0.05]} color="#f5f0e6" line={0} />
    <Glow p={[x,3.9,1.1]} r={1.7} color="#ffd36a" o={0.45} />
  </group>))}
  <Box p={[0,1.85,0.68]} s={[2.0,3.7,0.14]} color={doorOpen?"#ffd9a0":"#2e5a3a"} line={1} />
  <Ball p={[0,2.95,0.82]} r={0.55} color="#2e7a44" />
  <Ball p={[0,2.95,0.9]} r={0.34} color={doorOpen?"#ffd9a0":"#2e5a3a"} />
  {[0,1.2,2.4,3.6,4.8].map((a)=><Ball key={a} p={[Math.cos(a)*0.5,2.95+Math.sin(a)*0.5,0.95]} r={0.11} color="#e0483e" />)}
  <Ball p={[0.72,1.8,0.85]} r={0.14} color="#ffd36a" />
  <Cyl p={[-6.4,1.5,1.2]} rt={0.22} h={3.0} color="#5a4630" line={1} />
  <Ball p={[-6.4,3.6,1.2]} r={1.55} color="#2e6a44" /><Ball p={[-6.4,4.9,1.2]} r={1.15} color="#357a4e" /><Ball p={[-6.4,5.9,1.2]} r={0.75} color="#2e6a44" />
  {[-7.2,-5.7,-6.8,-6.0].map((x,i)=><Ball key={x} p={[x,3.2+i*0.85,2.35]} r={0.14} color={["#e0483e","#ffd36a","#8fd0f2","#ff9ad5"][i]} />)}
  <Ball p={[-6.4,6.85,1.2]} r={0.24} color="#ffd36a" />
  {Array.from({length:13},(_,i)=><Ball key={i} p={[-4.8+i*0.8,6.05-Math.sin(i/12*Math.PI)*0.45,0.95]} r={0.13} color={["#e0483e","#ffd36a","#8fd0f2","#7ae08a"][i%4]} />)}
  {[-8.5,-7.5,7.5,8.5].map((x)=><Box key={x} p={[x,0.75,3.4]} s={[0.22,1.5,0.22]} color="#f5f0e6" line={1}/>)}
  <Box p={[-8,1.0,3.4]} s={[2.4,0.18,0.18]} color="#f5f0e6" line={1} /><Box p={[8,1.0,3.4]} s={[2.4,0.18,0.18]} color="#f5f0e6" line={1} />
  {Array.from({length:26},(_,i)=><Ball key={i} p={[-11+(i*0.87)%22,7.5-((t*0.7+i*0.53)%7.5),2.8+(i%4)*0.7]} r={0.07} color="#ffffff" />)}
</group>);
// Giant padlock hero on the door.
const Padlock = ({x=2.9,y=2.6,z=-3.6,t=0}:{x?:number;y?:number;z?:number;t?:number}) => (<group position={[x,y+Math.sin(t*2.2)*0.12,z]} rotation={[0,0,Math.sin(t*2.2)*0.06]}>
  <Box p={[0,0,0]} s={[1.9,1.7,0.55]} color="#c9a227" line={1} />
  <Box p={[0,0,0.3]} s={[1.55,1.35,0.06]} color="#d9b23c" line={0} />
  <Cyl p={[-0.55,1.25,0]} rt={0.16} h={1.1} color="#8a93a8" line={1} /><Cyl p={[0.55,1.25,0]} rt={0.16} h={1.1} color="#8a93a8" line={1} />
  <Box p={[0,1.8,0]} s={[1.4,0.32,0.32]} color="#8a93a8" line={1} />
  <Ball p={[0,0.25,0.42]} r={0.3} color="#3a2c10" /><Box p={[0,-0.3,0.42]} s={[0.3,0.7,0.1]} color="#3a2c10" line={0} />
  <Glow p={[0,0.4,0.8]} r={1.9} color="#ffd36a" o={0.4} />
</group>);
// Studio gate + script pages hero.
const Studio = ({t=0}:{t?:number}) => (<group>
  <Box p={[0,-0.06,-2]} s={[36,0.12,24]} color="#8a7a66" line={0} />
  {[-5.2,5.2].map((x)=>(<group key={x}><Box p={[x,3.2,-7.6]} s={[1.5,6.4,1.5]} color="#e8dcc4" line={1}/><Ball p={[x,6.9,-7.6]} r={0.95} color="#c9a227"/></group>))}
  <Box p={[0,6.1,-7.6]} s={[12,1.1,0.8]} color="#24344e" line={1} />
  <Sign p={[0,6.1,-7.1]} s={[9.6,1.0]} text="STUDIO" bg="#24344e" fg="#ffd36a" size={150} frame="#c9a227" />
  <Cyl p={[0,4.4,-9.4]} rt={1.5} h={3.4} color="#b8c8d8" line={1} /><Ball p={[0,6.5,-9.4]} r={1.35} color="#8fd0f2" />
  {[-3.4,-1.7,0,1.7,3.4].map((x,i)=><Box key={x} p={[x,0.75,-4.6]} s={[0.16,1.5,0.16]} color="#2a2a30" line={1}/>)}
  <Box p={[0,1.45,-4.6]} s={[8.6,0.18,0.18]} color="#2a2a30" line={1} />
  <group position={[-3.1,2.5+Math.sin(t*1.8)*0.14,-3.2]} rotation={[0,0.25,-0.08]}>
    <Box p={[0,0,0]} s={[2.1,2.8,0.14]} color="#f5f0e6" line={1} />
    {[-0.9,-0.45,0,0.45,0.9].map((y,i)=><Box key={y} p={[0,y,0.1]} s={[1.6-i*0.12,0.13,0.05]} color="#8a93a8" line={0}/>)}
    <Ball p={[0.7,-1.15,0.14]} r={0.26} color="#a83232" />
  </group>
  <Glow p={[-3.1,2.6,-2.4]} r={1.8} color="#fff2cc" o={0.4} />
</group>);
// Trap props: swinging paint bucket, toy cars, rope.
const Traps = ({t=0}:{t?:number}) => (<group>
  <group position={[2.8,5.6,-4.2]} rotation={[0,0,Math.sin(t*2.6)*0.42]}>
    <Cyl p={[0,-0.9,0]} rt={0.05} h={1.8} color="#8a6f4d" line={0} />
    <Cyl p={[0,-2.15,0]} rt={0.62} h={0.95} color="#b8c0cc" line={1} />
    <Cyl p={[0,-1.72,0]} rt={0.55} h={0.14} color="#e0483e" line={0} />
  </group>
  {[-2.6,-1.2,0.4,1.9].map((x,i)=>(<group key={x} position={[x,0.22,-1.9+(i%2)*0.7]} rotation={[0,i*0.5-0.6,0]}>
    <Box p={[0,0,0]} s={[0.95,0.34,0.55]} color={["#e0483e","#2e6ea8","#ffd36a","#2e7a44"][i]} line={1} />
    <Box p={[-0.08,0.3,0]} s={[0.5,0.3,0.48]} color="#dfe9f2" line={1} />
    {[-0.32,0.32].map((dx)=><Cyl key={dx} p={[dx,-0.2,0.3]} rt={0.16} h={0.12} color="#1c1c22" line={0}/>)}
  </group>))}
  <Box p={[-3.6,0.5,-3.0]} s={[0.18,1.0,0.18]} color="#8a6f4d" line={1} />
  <Box p={[-2.2,0.92,-3.0]} s={[3.0,0.09,0.09]} color="#c9a86a" line={0} rot={[0,0,-0.16]} />
</group>);
// Big heart hero.
const Heart = ({t=0}:{t?:number}) => { const s=1+Math.sin(t*3.2)*0.05; return (<group position={[0,3.6,-4.6]} scale={[s,s,1]}>
  <Ball p={[-0.95,0.75,0]} r={1.05} color="#e0485e" /><Ball p={[0.95,0.75,0]} r={1.05} color="#e0485e" />
  <Box p={[0,-0.55,0]} s={[2.5,2.5,0.9]} color="#d63a52" line={1} rot={[0,0,Math.PI/4]} />
  <Ball p={[-0.7,1.05,0.85]} r={0.32} color="#ffb3c0" />
  <Glow p={[0,0.3,0.9]} r={2.6} color="#ff8aa0" o={0.45} />
</group>); };
// Calendar / film reel hero for 1992.
const Reel1992 = ({t=0}:{t?:number}) => (<group position={[2.75,3.7,-4.8]}>
  <Cyl p={[0,0,0]} rt={1.7} h={0.4} color="#2a2a30" line={1} rot={[Math.PI/2,0,0]} />
  {[0,1.26,2.51,3.77,5.03].map((a)=><Ball key={a} p={[Math.cos(a+t*0.9)*1.05,Math.sin(a+t*0.9)*1.05,0.26]} r={0.42} color="#dfe9f2" />)}
  <Ball p={[0,0,0.28]} r={0.4} color="#c9a227" />
  <Sign p={[0,-2.35,0.3]} s={[3.4,1.0]} text="1992" bg="#101828" fg="#ffd36a" size={190} frame="#c9a227" />
</group>);

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 3.75)} impacts={[[0.05,0.12],[1.88,0.11],[3.21,0.12]]} /><Lights warm="#ffe0b8" />
  <Stars p={[0,7,-14]} s={[36,18]} t={t} top="#0a1428" bottom="#24344e" /><House t={t} /><Padlock x={0.25} y={2.7} t={t} />
  <Person p={[-1.7,0,-1.0]} h={5.7} look={kevin} f={f} pose={{ mood:"worry", arms:"point", armK:0.9, lookX:0.4 }} />
  <Person p={[2.95,0,-1.0]} h={3.8} look={son} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.85, lookX:-0.4 }} />
  {t < 1.88 ? <B k={1} frame="#e0483e" lines={[{t:"34 YEARS LATER",s:128,c:"#ffd36a"},{t:"KEVIN IS BACK",s:104,c:"#f5f7fa"}]} /> : null}
  {t >= 1.88 ? <B k={pop(t,1.88)} frame="#ffd36a" lines={[{t:"LOCKED OUT...",s:124,c:"#f5f7fa"},{t:"BY HIS OWN SON!",s:104,c:"#ff6a4a"}]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(3.75, 12.03)} impacts={[[3.75,0.1],[4.99,0.11],[6.29,0.11],[10.26,0.11]]} /><Lights warm="#e8eef7" />
  <Studio t={t} />
  <Person p={[0.4,0,-1.0]} h={5.7} look={kevin} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.9, lookX:-0.35 }} />
  {t >= 9.14 ? <Person p={[2.65,0,-1.2]} h={5.5} look={writer} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.8, lookX:-0.4 }} /> : null}
  {t >= 10.95 ? <Person p={[-2.65,0,-1.3]} h={5.5} look={exec} f={f} pose={{ mood:"deadpan", arms:"down", lookX:0.4 }} /> : null}
  {t < 4.99 ? <B k={pop(t,3.82)} frame="#8fd0f2" lines={[{t:"MACAULAY CULKIN",s:104,c:"#f5f7fa"},{t:"CONFIRMED IT",s:112,c:"#8fd0f2"}]} /> : null}
  {t >= 4.99 && t < 7.18 ? <B k={pop(t,4.99)} frame="#ffd36a" lines={[{t:"HOME ALONE SEQUEL",s:100,c:"#ffd36a"},{t:"EARLY DEVELOPMENT",s:92,c:"#f5f7fa"}]} /> : null}
  {t >= 7.18 && t < 9.14 ? <B k={pop(t,7.18)} frame="#8fd0f2" lines={[{t:"DISNEY +",s:124,c:"#f5f7fa"},{t:"20TH CENTURY",s:112,c:"#8fd0f2"}]} /> : null}
  {t >= 9.14 ? <B k={pop(t,9.14)} frame="#7ae08a" lines={[{t:"SETH ROGEN +",s:112,c:"#f5f7fa"},{t:"EVAN GOLDBERG",s:104,c:"#7ae08a"}]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(12.03, 18.04)} impacts={[[12.1,0.12],[15.95,0.12],[17.57,0.11]]} /><Lights warm="#ffe0b8" />
  <Stars p={[0,7,-14]} s={[36,18]} t={t} top="#0a1428" bottom="#24344e" /><House t={t} /><Traps t={t} /><Padlock x={0.25} y={3.1} t={t} />
  <Person p={[-1.5,0,-1.0]} h={5.7} look={kevin} f={f} pose={{ mood:"worry", arms:"point", armK:0.9, lookX:0.45 }} />
  <Person p={[2.95,0,-1.0]} h={3.8} look={son} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.9, lookX:-0.45 }} />
  {t < 13.36 ? <B k={pop(t,12.1)} frame="#e0483e" lines={[{t:"THE TWIST",s:140,c:"#ff6a4a"},{t:"CULKIN PITCHED",s:100,c:"#f5f7fa"}]} /> : null}
  {t >= 13.36 && t < 15.95 ? <B k={pop(t,13.36)} frame="#ffd36a" lines={[{t:"KEVIN THE DAD",s:112,c:"#ffd36a"},{t:"DIVORCED OR WIDOWED",s:80,c:"#f5f7fa"}]} /> : null}
  {t >= 15.95 ? <B k={pop(t,15.95)} frame="#e0483e" lines={[{t:"SON LOCKS HIM OUT",s:92,c:"#f5f7fa"},{t:"AND SETS THE TRAPS!",s:88,c:"#ff6a4a"}]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(18.04, 21.15)} impacts={[[18.29,0.11],[20.66,0.12]]} /><Lights warm="#ffe0d8" />
  <Stars p={[0,7,-14]} s={[36,18]} t={t} top="#0a1428" bottom="#24344e" /><House t={t} doorOpen={t>=20.66} /><Heart t={t} />
  <Person p={[-2.4,0,-1.0]} h={5.7} look={kevin} f={f} pose={{ mood:"worry", arms:"point", armK:0.85, lookX:0.4 }} />
  <Person p={[2.5,0,-1.1]} h={3.6} look={son} f={f} pose={{ mood:"deadpan", arms:"down", lookX:-0.4 }} />
  {t < 20.38 ? <B k={pop(t,18.11)} frame="#ff8aa0" lines={[{t:"WIN HIS WAY BACK",s:96,c:"#f5f7fa"},{t:"INTO...",s:112,c:"#ff8aa0"}]} /> : null}
  {t >= 20.38 ? <B k={pop(t,20.38)} frame="#e0485e" lines={[{t:"HIS SON'S HEART",s:104,c:"#ff8aa0"},{t:"THAT'S THE REAL DOOR",s:76,c:"#f5f7fa"}]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(21.15, 24.84)} impacts={[[21.46,0.11],[22.22,0.12],[23.9,0.11]]} /><Lights warm="#e8eef7" />
  <Stars p={[0,7,-14]} s={[36,18]} t={t} top="#0a1428" bottom="#24344e" /><House t={t} /><Reel1992 t={t} />
  <Person p={[-1.9,0,-1.0]} h={5.7} look={kevin} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.9, lookX:0.45 }} />
  {t < 22.97 ? <B k={pop(t,21.22)} frame="#ffd36a" lines={[{t:"FIRST RETURN",s:124,c:"#ffd36a"},{t:"SINCE...",s:112,c:"#f5f7fa"}]} /> : null}
  {t >= 22.97 ? <B k={pop(t,22.97)} frame="#8fd0f2" lines={[{t:"HOME ALONE 2",s:124,c:"#f5f7fa"},{t:"1992",s:140,c:"#8fd0f2"}]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(24.84, 30.1)} impacts={[[24.84,0.12],[25.52,0.11],[27.77,0.12]]} /><Lights warm="#ffe0b8" />
  <Stars p={[0,7,-14]} s={[36,18]} t={t} top="#0a1428" bottom="#24344e" /><House t={t} /><Padlock x={0} y={2.4} z={-3.4} t={t} />
  <Person p={[-2.6,0,-1.0]} h={5.7} look={kevin} f={f} pose={{ mood:"worry", arms:"point", armK:0.85, lookX:0.4 }} />
  <Person p={[2.6,0,-1.0]} h={3.8} look={son} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.85, lookX:-0.4 }} />
  {t < 27.77 ? <B k={pop(t,24.91)} frame="#8fd0f2" lines={[{t:"NO DIRECTOR. NO TITLE.",s:76,c:"#f5f7fa"},{t:"NO RELEASE DATE YET",s:84,c:"#8fd0f2"}]} /> : null}
  {t >= 27.77 && t < 29.55 ? <B k={pop(t,27.77)} frame="#e0483e" lines={[{t:"TEAM KEVIN",s:124,c:"#ffd36a"},{t:"OR TEAM SON?",s:112,c:"#ff6a4a"}]} /> : null}
  {t >= 29.55 ? <group position={[0,6.3,-5.2]}><Sign p={[0,0,0]} s={[8.8,1.8]} text="THE DAILY TOON NEWS" bg="#0c1424" fg="#ffd36a" size={170} frame="#e0483e" /></group> : null}
</>);

const CUTS = [0, 3.75, 12.03, 18.04, 21.15, 24.84, 30.1];
export const FbV173: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#101828">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#141820" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#101828" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#1a1018">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#101828" trans="whip">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#101828" trans="zoom">{(c) => <S6 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(255,190,140,.04)" />
      <Captions />
    </AbsoluteFill>
  );
};
