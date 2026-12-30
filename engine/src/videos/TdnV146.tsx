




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
const opA: Look = { skin: "#8a5a3a", body: "#1d4a9a", outfit: "shirt", shirt: "#1d4a9a", hair: "short", hairColor: "#14141c", shoe: "#ffd36a" };
const opB: Look = { skin: "#f2c894", body: "#c8102e", outfit: "shirt", shirt: "#c8102e", hair: "short", hairColor: "#2a1a12", shoe: "#f5f7fa" };
const opC: Look = { skin: "#d9a06a", body: "#f5f7fa", outfit: "shirt", shirt: "#f5f7fa", hair: "long", hairColor: "#3a1a0a", shoe: "#101828" };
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

/* Exchange hall depth */
const Hall: React.FC<{ t: number }> = ({ t }) => (<>
  <Stars p={[0, 11, -12]} s={[30, 12]} t={t} />
  <Box p={[0, -1.55, -4]} s={[34, 0.5, 16]} color="#2a2a3a" line={0} />
  {[-8,-4,0,4,8].map((x,i)=>(<Box key={i} p={[x,-1.28,-4]} s={[0.22,0.06,13]} color="#f0b90b" line={0} />))}
  {[-7.5,7.5].map((x,i)=>(<group key={i}>
    <Box p={[x,2.6,-9]} s={[2.6,7.6,1.2]} color="#1c1c28" line={2} />
    {Array.from({length:8},(_,j)=>(<Box key={j} p={[x,5.6-j*0.85,-8.35]} s={[2.1,0.55,0.08]} color={j%3?"#2c2c3e":"#f0b90b"} line={0} />))}
  </group>))}
  {[-5,5].map((x,i)=>(<group key={i}><Glow p={[x,10.6,-8]} r={1.9} color="#ffe9b0" o={0.45} /><Ball p={[x,10.6,-8.4]} r={0.4} color="#fff6da" /></group>))}
  {Array.from({length:24},(_,i)=>(<Ball key={i} p={[-9+(i%8)*2.6,8.6+Math.floor(i/8)*1.1+Math.abs(Math.sin(t*2+i))*0.12,-11]} r={0.22} color={["#f0b90b","#ffd36a","#ff9a8a","#8ae8ff"][i%4]} />))}
</>);
/* Giant crypto coin hero */
const Coin: React.FC<{ p: V3; s?: number; t: number; ice?: boolean }> = ({ p, s=1, t, ice }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.5)*0.14,p[2]]} scale={[s,s,s]} rotation={[Math.sin(t*0.4)*0.08,Math.sin(t*0.7)*0.4,0]}>
    <Cyl p={[0,0,0]} rt={2.6} h={0.55} color={ice?"#8ae8ff":"#f0b90b"} line={2} rot={[Math.PI/2,0,0]} />
    <Cyl p={[0,0,0.32]} rt={2.05} h={0.14} color={ice?"#dff6ff":"#ffd36a"} line={1} rot={[Math.PI/2,0,0]} />
    <Box p={[0,0,0.45]} s={[0.55,2.6,0.12]} color="#7a5200" line={0} />
    <Box p={[0,0.85,0.45]} s={[1.5,0.5,0.12]} color="#7a5200" line={0} />
    <Box p={[0,-0.85,0.45]} s={[1.5,0.5,0.12]} color="#7a5200" line={0} />
    {Array.from({length:10},(_,i)=>{const a=i/10*Math.PI*2;return <Ball key={i} p={[Math.cos(a)*2.35,Math.sin(a)*2.35,0.35]} r={0.17} color="#fff6da" />;})}
    <Glow p={[0,0,1.2]} r={2.5} color={ice?"#8ae8ff":"#f0b90b"} o={0.45} />
  </group>
);
/* Vault door hero */
const Vault: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s=1, t }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.2)*0.06,p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.45)*0.15,0]}>
    <Box p={[0,0,0]} s={[5.4,6.2,1.2]} color="#3a3f4a" line={2} />
    <Cyl p={[0,0.3,0.7]} rt={2.1} h={0.5} color="#8a94a4" line={2} rot={[Math.PI/2,0,0]} />
    <Cyl p={[0,0.3,1.05]} rt={0.65} h={0.4} color="#f0b90b" line={1} rot={[Math.PI/2,0,0]} />
    {Array.from({length:6},(_,i)=>{const a=i/6*Math.PI*2+t*0.5;return <Box key={i} p={[Math.cos(a)*1.45,0.3+Math.sin(a)*1.45,1.0]} s={[0.32,0.9,0.25]} color="#5a6474" line={0} rot={[0,0,a+Math.PI/2]} />;})}
    <Glow p={[0,0.3,1.6]} r={2.2} color="#ffd36a" o={0.35} />
  </group>
);
/* Laptop hero with warning */
const Laptop: React.FC<{ p: V3; s?: number; t: number; alarm?: boolean }> = ({ p, s=1, t, alarm }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.5)*0.12,p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.6)*0.3,0]}>
    <Box p={[0,0.9,0]} s={[5.0,3.4,0.3]} color="#101828" line={2} />
    <Box p={[0,0.9,0.2]} s={[4.4,2.8,0.08]} color={alarm?"#5a0e14":"#14263a"} line={0} />
    <Ball p={[0,1.35,0.3]} r={0.55} color={alarm?"#ff5a4a":"#8ae8ff"} />
    <Box p={[0,0.35,0.3]} s={[2.6,0.35,0.08]} color="#f5f7fa" line={0} />
    <Box p={[0,-1.05,0.7]} s={[5.4,0.35,2.2]} color="#2c3444" line={1} rot={[0.18,0,0]} />
    <Glow p={[0,0.9,1.1]} r={2.2} color={alarm?"#ff7a5a":"#5ab8ff"} o={0.4} />
  </group>
);
/* Interview desk hero: two chairs + table */
const Desk: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s=1, t }) => (
  <group position={[p[0],p[1],p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.4)*0.12,0]}>
    <Box p={[0,0.6,0]} s={[5.6,0.4,2.4]} color="#7a4a22" line={2} />
    {[-2.4,2.4].map((x,i)=>(<Box key={i} p={[x,-0.9,0]} s={[0.4,2.8,2.0]} color="#5a3418" line={1} />))}
    <Box p={[-1.2,1.25,0]} s={[1.9,0.18,1.3]} color="#f5f0d8" line={1} rot={[0,0.3,0]} />
    <Cyl p={[1.5,1.15,0]} rt={0.42} h={0.7} color="#c8102e" line={1} />
    <Glow p={[0,1.4,1.2]} r={2.0} color="#ffd36a" o={0.32} />
  </group>
);
/* Shield hero */
const Shield: React.FC<{ p: V3; s?: number; t: number }> = ({ p, s=1, t }) => (
  <group position={[p[0],p[1]+Math.sin(t*1.5)*0.12,p[2]]} scale={[s,s,s]} rotation={[0,Math.sin(t*0.5)*0.2,0]}>
    <Box p={[0,0.7,0]} s={[3.8,3.2,0.55]} color="#1d4a9a" line={2} />
    <Box p={[0,-1.7,0]} s={[2.5,2.2,0.55]} color="#1d4a9a" line={2} rot={[0,0,Math.PI/4]} />
    <Ball p={[0,0.5,0.45]} r={0.7} color="#ffd36a" />
    <Glow p={[0,0,1.2]} r={2.3} color="#5ab8ff" o={0.42} />
  </group>
);
const K = (a:number,b:number): Key[] => [{t:a,pos:[0,4.8,17.2],look:[0,4.9,-6],fov:60},{t:b,pos:[0,4.35,13.9],look:[0,4.9,-6],fov:55}];
/* S1 0-7.79 HOOK */
const S1 = ({ t, f }: Ctx) => { const bK = seg(t, 5.4, 5.9, Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={K(0,7.79)} impacts={[[0.08,0.1],[1.45,0.12]]} /><Lights warm="#ffe9c4" /><Hall t={t} />
  <Coin p={[0,3.7,-6.2]} s={1.2} t={t} />
  <Person p={[-5.2,-1.15,-3.8]} h={4.3} look={opB} f={f} shadow pose={{mood:"shock",arms:"head",lookX:0.5,nerv:0.35}} />
  <Person p={[5.2,-1.15,-3.6]} h={4.0} look={opA} f={f} shadow pose={{mood:"shock",arms:"point",armK:0.9,armR:[-1,0.4],lookX:-0.5}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#12081f" frame="#ff5a4a" lines={[{t:"$6.95 BILLION",s:132,c:"#ffd36a"},{t:"NORTH KOREA",s:118,c:"#ff9a8a"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="RECORD CRYPTO THEFT · SAYS SEOUL" bg="#2a0e14" fg="#ffd36a" frame="#ff5a4a" /></group>:null}
</>);};
/* S2 7.79-15.66 NIS estimate */
const S2 = ({ t, f }: Ctx) => { const bK = seg(t, 14.4, 14.9, Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={K(7.79,15.66)} impacts={[[7.9,0.09],[10.45,0.12]]} /><Lights warm="#cfe8ff" /><Hall t={t} />
  <Vault p={[0,3.6,-6.4]} s={1.1} t={t} />
  <Person p={[-5.2,-1.15,-3.8]} h={4.1} look={opC} f={f} shadow pose={{mood:"worry",arms:"point",armK:0.9,armR:[1,0.4],lookX:0.5}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#081426" frame="#8ae8ff" lines={[{t:"9.3 TRILLION WON",s:100,c:"#f5f7fa"},{t:"MOST ON RECORD",s:104,c:"#8ae8ff"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="NIS ESTIMATE · DEC 29" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group>:null}
</>);};
/* S3 15.66-24.1 91 percent Binance */
const S3 = ({ t, f }: Ctx) => { const bK = seg(t, 22.4, 22.9, Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={K(15.66,24.1)} impacts={[[15.8,0.1],[21.6,0.12]]} /><Lights warm="#ffe9c4" /><Hall t={t} />
  <Coin p={[-2.9,3.9,-6.0]} s={1.05} t={t} /><Coin p={[3.1,3.5,-6.6]} s={0.8} t={t+1} />
  <Person p={[0,-1.15,-3.4]} h={3.8} look={opA} f={f} shadow pose={{mood:"shock",arms:"up",nerv:0.3}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#140a10" frame="#f0b90b" lines={[{t:"91% ONE HEIST",s:118,c:"#ffd36a"},{t:"$6.34B BINANCE",s:110,c:"#f5f7fa"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="OCT 29 · UNDER 4 HOURS" bg="#2a1a08" fg="#ffd36a" frame="#f0b90b" /></group>:null}
</>);};
/* S4 24.1-29.6 FBI TraderTraitor, denied */
const S4 = ({ t, f }: Ctx) => { const bK = seg(t, 28.3, 28.8, Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={K(24.1,29.6)} impacts={[[24.25,0.09],[27.35,0.12]]} /><Lights warm="#cfe8ff" /><Hall t={t} />
  <Shield p={[0,3.9,-6.0]} s={1.2} t={t} />
  <Person p={[-5.2,-1.15,-3.8]} h={4.0} look={opB} f={f} shadow pose={{mood:"shock",arms:"point",armK:0.9,armR:[1,0.4],lookX:0.5}} />
  <Person p={[5.2,-1.15,-3.6]} h={3.9} look={opC} f={f} shadow pose={{mood:"worry",arms:"head",lookX:-0.5}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#081426" frame="#5ab8ff" lines={[{t:"FBI BLAMED",s:118,c:"#f5f7fa"},{t:"TRADERTRAITOR",s:104,c:"#8ae8ff"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="PYONGYANG DENIED IT" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group>:null}
</>);};
/* S5 29.6-37.5 fake job interview */
const S5 = ({ t, f }: Ctx) => { const bK = seg(t, 35.2, 35.7, Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={K(29.6,37.5)} impacts={[[29.75,0.09],[34.0,0.1],[36.75,0.12]]} /><Lights warm="#ffe9c4" /><Hall t={t} />
  <Desk p={[0,1.6,-6.2]} s={1.15} t={t} />
  <Laptop p={[0,5.6,-6.4]} s={0.95} t={t} alarm />
  <Person p={[-5.4,-1.15,-3.8]} h={4.1} look={opA} f={f} shadow pose={{mood:"worry",arms:"point",armK:0.9,armR:[1,0.4],lookX:0.5,nerv:0.3}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#140a10" frame="#ff5a4a" lines={[{t:"FAKE JOB",s:126,c:"#f5f7fa"},{t:"INTERVIEWS",s:118,c:"#ff9a8a"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="DOWNLOAD CARRIED MALWARE" bg="#2a0e14" fg="#ff9a8a" frame="#ff5a4a" /></group>:null}
</>);};
/* S6 37.5-44.13 AI tool takeover */
const S6 = ({ t, f }: Ctx) => { const bK = seg(t, 42.5, 43.0, Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={K(37.5,44.13)} impacts={[[37.65,0.1],[41.3,0.12]]} /><Lights warm="#cfe8ff" /><Hall t={t} />
  <Laptop p={[-3.0,4.2,-6.0]} s={1.0} t={t} alarm /><Laptop p={[3.2,3.8,-6.6]} s={0.85} t={t+2} />
  <Person p={[0,-1.15,-3.4]} h={3.8} look={opC} f={f} shadow pose={{mood:"shock",arms:"head",nerv:0.35}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#081426" frame="#8ae8ff" lines={[{t:"BINANCE OWN",s:110,c:"#f5f7fa"},{t:"AI TOOL USED",s:110,c:"#8ae8ff"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="2 WALLET MACHINES TAKEN OVER" bg="#14263a" fg="#8ae8ff" frame="#8ae8ff" /></group>:null}
</>);};
/* S7 44.13-51.8 frozen 2.9B */
const S7 = ({ t, f }: Ctx) => { const bK = seg(t, 49.6, 50.1, Easing.out(Easing.back(1.8))); return (<>
  <Cam t={t} keys={K(44.13,51.8)} impacts={[[44.3,0.1],[47.9,0.12]]} /><Lights warm="#ffe9c4" /><Hall t={t} />
  <Coin p={[0,3.8,-6.2]} s={1.15} t={t} ice />
  <Person p={[-5.2,-1.15,-3.8]} h={4.0} look={opB} f={f} shadow pose={{mood:"shock",arms:"up",lookX:0.4}} />
  <Person p={[5.2,-1.15,-3.6]} h={3.9} look={opA} f={f} shadow pose={{mood:"worry",arms:"point",armK:0.9,armR:[-1,0.4],lookX:-0.5}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#061426" frame="#8ae8ff" lines={[{t:"$2.9 BILLION",s:118,c:"#8ae8ff"},{t:"FROZEN / RETURNED",s:88,c:"#f5f7fa"}]} />
  {bK>0.02?<group position={[0,8.5,-3.2]} scale={[bK,bK,1]}><Strip text="CASHED OUT? STILL UNCLEAR" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group>:null}
</>);};
/* S8 51.8-60.62 payoff */
const S8 = ({ t, f }: Ctx) => { const qK = seg(t, 56.2, 56.7, Easing.out(Easing.back(1.8))); const brandK = seg(t, 59.4, 59.8, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={K(51.8,60.62)} impacts={[[51.95,0.1],[54.1,0.12],[56.3,0.09]]} /><Lights warm="#ffe9c4" /><Hall t={t} />
  <Coin p={[2.6,4.0,-6.0]} s={1.1} t={t} />
  <Laptop p={[-3.4,3.6,-6.4]} s={0.9} t={t} alarm />
  <Person p={[5.4,-1.15,-3.6]} h={3.9} look={opA} f={f} shadow pose={{mood:"shock",arms:"head",lookX:-0.5,nerv:0.35}} />
  <Board p={[0,12.6,-10.2]} w={13.8} bg="#12081f" frame="#ff5a4a" lines={[{t:"ONE FAKE JOB",s:110,c:"#f5f7fa"},{t:"BILLIONS GONE",s:110,c:"#ffd36a"}]} />
  {qK>0.02 && t<59.4?<group position={[0,8.5,-3.2]} scale={[qK,qK,1]}><Strip text="EXCHANGE FAILURE OR STATE HEIST?" bg="#14263a" fg="#ffd36a" frame="#ffd36a" /></group>:null}
  {brandK>0.02?<group position={[0,8.5,-3.2]} scale={[brandK,brandK,1]}><Strip text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" frame="#7a4a8c" /></group>:null}
</>);};
const CUTS = [0, 7.79, 15.66, 24.1, 29.6, 37.5, 44.13, 51.8, 60.62];
export const TdnV146: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#12081f">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#081426" trans="zoom">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#140a10" trans="flash">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#081426" trans="zoom">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#140a10" trans="whip">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#081426" trans="flash">{(c) => <S6 {...c} />}</Scene>
    <Scene start={CUTS[6]} end={CUTS[7]} bg="#061426" trans="zoom">{(c) => <S7 {...c} />}</Scene>
    <Scene start={CUTS[7]} end={CUTS[8]} bg="#12081f" trans="zoom">{(c) => <S8 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(240,185,11,.05)" />
    <Captions />
  </AbsoluteFill>);
};
