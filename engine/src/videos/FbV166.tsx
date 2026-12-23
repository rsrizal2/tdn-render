// FB REEL #166 - "$25M vs $111M: Trump Foundation to Buy Red Cross HQ?" FB 06:00 premake 23 Dec 2026 HQ-30.
// GSA agreed to sell 3-building Red Cross HQ near White House to Trump Presidential Library Foundation
// $25M, closing ~90 days, NOT closed; DC assessment >$111M; no competing bids; GSA says 45% above secret
// appraisal; Red Cross says never consulted; 1913 law permanent HQ. Brussels Signal + Newsmax. 927 frames 30.89s.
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


// Generic toon stand-ins, no real likenesses.
const official: Look = { skin: "#e8b88a", body: "#1c2432", outfit: "shirt", shirt: "#24344e", hair: "short", hairColor: "#c9a227", shoe: "#0c0c12" };
const worker: Look = { skin: "#f0c8a0", body: "#f5f7fa", outfit: "shirt", shirt: "#e0483e", hair: "short", hairColor: "#2a1c12", shoe: "#0c0c12" };
const critic: Look = { skin: "#d9a878", body: "#2a2a30", outfit: "shirt", shirt: "#3a3f4a", hair: "short", hairColor: "#5a5a5a", shoe: "#0c0c12" };

// Washington backdrop: White House silhouette, monument obelisk, trees, lawn.
const Washington = () => (<>
  <Box p={[-7.5, 2.6, -11.8]} s={[9, 5.2, 0.6]} color="#e8e2d4" line={1} />
  <Box p={[-7.5, 5.6, -11.7]} s={[9.6, 0.8, 0.7]} color="#d8d0bc" line={1} />
  {[-10.5,-8.5,-6.5,-4.5].map((x)=><Cyl key={x} p={[x,2.6,-11.3]} rt={0.28} h={4.6} color="#f5f0e6" line={1}/>)}
  <Cyl p={[9.5,5.2,-11.6]} rt={0.55} h={10.4} color="#d8d0bc" line={1} />
  <Ball p={[9.5,10.6,-11.6]} r={0.5} color="#c9a227" />
  {[-12.5,-1.5,5.5,12.5].map((x)=><group key={x}><Cyl p={[x,1.2,-9.6]} rt={0.14} h={2.4} color="#5a4630" line={1}/><Ball p={[x,3.4,-9.6]} r={0.9} color="#2e5a3a"/></group>)}
  <Box p={[0,-0.06,-2]} s={[34,0.12,22]} color="#3a5a3e" line={0} />
  {[-12,-8,-4,0,4,8,12].map((x,i)=><Box key={x} p={[x,0.01,-1]} s={[3.6,0.04,16]} color={i%2?"#44684a":"#334f38"} line={0}/>)}
</>);
// Hero: three-building Red Cross HQ, white classical facade, columns, giant red cross, price tags.
const RedCrossHQ = ({ t = 0, tag = true }: { t?: number; tag?: boolean }) => (<group position={[0,0,-5.2]}>
  <Box p={[-3.6,2.2,0]} s={[3.0,4.4,2.2]} color="#e8e2d4" line={1} />
  <Box p={[3.6,2.2,0]} s={[3.0,4.4,2.2]} color="#e8e2d4" line={1} />
  <Box p={[0,2.9,0.3]} s={[4.4,5.8,2.6]} color="#f5f0e6" line={1} />
  <Box p={[0,6.05,0.3]} s={[5.0,0.5,3.0]} color="#d8d0bc" line={1} />
  {[-1.7,-0.85,0,0.85,1.7].map((x)=><Cyl key={x} p={[x,2.6,1.75]} rt={0.2} h={5.0} color="#ffffff" line={1}/>)}
  {[1.4,2.8,4.2].map((y)=>[-3.6,3.6].map((x)=><Box key={y+x} p={[x,y,1.14]} s={[1.7,0.85,0.06]} color="#2a4a72" line={0}/>))}
  <group position={[0,4.9,1.72]}>
    <Box p={[0,0,0]} s={[0.62,1.9,0.12]} color="#e0483e" line={1} />
    <Box p={[0,0,0]} s={[1.9,0.62,0.12]} color="#e0483e" line={1} />
    <Glow p={[0,0,0.5]} r={2.0} color="#ffb0a0" o={0.45} />
  </group>
  {tag ? <group position={[-3.4,5.6+Math.sin(t*2.2)*0.14,1.6]} rotation={[0,0,-0.16]}>
    <Sign p={[0,0,0]} s={[3.4,1.25]} text="$25M" bg="#1e6e3e" fg="#ffffff" size={170} frame="#ffd36a" />
  </group> : null}
  {tag ? <group position={[3.4,5.6+Math.cos(t*2.2)*0.14,1.6]} rotation={[0,0,0.16]}>
    <Sign p={[0,0,0]} s={[3.4,1.25]} text="$111M+" bg="#a83232" fg="#ffffff" size={150} frame="#f5f7fa" />
  </group> : null}
</group>);
// Contract table with giant document + pen.
const Contract = () => (<group>
  <Box p={[0,1.55,-2.6]} s={[7.6,0.35,2.4]} color="#4a3421" line={1} />
  {[-3.4,3.4].map((x)=><Box key={x} p={[x,0.7,-2.6]} s={[0.4,1.4,1.8]} color="#3a2818" line={1}/>)}
  <Box p={[0,1.95,-2.5]} s={[2.8,0.12,2.0]} color="#f5f0e6" line={1} />
  {[-0.55,-0.18,0.18,0.55].map((dy,i)=><Box key={i} p={[0,2.03,-2.5+dy]} s={[2.1-i*0.25,0.04,0.14]} color="#8a93a8" line={0}/>)}
  <Ball p={[0.95,2.12,-1.85]} r={0.3} color="#c9a227" />
  <Cyl p={[-1.5,2.2,-2.0]} rt={0.09} h={1.5} color="#24344e" line={1} rot={[0,0,0.9]} />
</group>);
// Empty auction podium + single paddle (no competing bids).
const Auction = ({ t = 0 }: { t?: number }) => (<group position={[0,0,-4.6]}>
  <Box p={[0,1.5,0]} s={[2.2,3.0,1.6]} color="#5a3a22" line={1} />
  <Box p={[0,3.15,0]} s={[2.8,0.35,2.0]} color="#8a5a34" line={1} />
  <Cyl p={[0,3.7+Math.abs(Math.sin(t*3.2))*0.22,0]} rt={0.12} h={0.9} color="#3a2818" line={1} rot={[0,0,0.5]} />
  <Ball p={[0.42,4.05+Math.abs(Math.sin(t*3.2))*0.22,0]} r={0.34} color="#c9a227" />
  {[-3.6,-1.9,1.9,3.6].map((x)=><group key={x}><Box p={[x,0.55,1.2]} s={[1.15,0.18,1.0]} color="#6e5a42" line={1}/><Box p={[x,1.15,1.62]} s={[1.15,1.1,0.16]} color="#6e5a42" line={1}/></group>)}
  <Sign p={[0,5.6,0.4]} s={[5.6,1.3]} text="NO RIVAL BIDS" bg="#a83232" fg="#ffffff" size={120} frame="#f5f7fa" />
</group>);
// Balance scale hero for the closing A/B.
const Scales = ({ t = 0 }: { t?: number }) => { const tilt = Math.sin(t * 1.6) * 0.1; return (<group position={[0,0,-4.8]}>
  <Cyl p={[0,2.6,0]} rt={0.22} h={5.2} color="#c9a227" line={1} />
  <Box p={[0,0.3,0]} s={[2.6,0.6,1.8]} color="#8a6f1e" line={1} />
  <group position={[0,5.2,0]} rotation={[0,0,tilt]}>
    <Box p={[0,0,0]} s={[7.4,0.28,0.28]} color="#c9a227" line={1} />
    {[-3.4,3.4].map((x)=><group key={x} position={[x,0,0]}>
      <Cyl p={[0,-0.8,0]} rt={0.05} h={1.6} color="#3a3a3a" line={0} />
      <Cyl p={[0,-1.75,0]} rt={1.05} h={0.32} color="#e8c87a" line={1} />
    </group>)}
    <Sign p={[-3.4,-0.9,0.55]} s={[2.3,0.95]} text="$25M" bg="#1e6e3e" fg="#ffffff" size={130} frame="#ffd36a" />
    <Sign p={[3.4,-0.9,0.55]} s={[2.3,0.95]} text="$111M" bg="#a83232" fg="#ffffff" size={120} frame="#f5f7fa" />
  </group>
  <Glow p={[0,5.2,0.6]} r={2.2} color="#ffe9a8" o={0.4} />
</group>); };
// 1913 law pillar + scroll.
const Law1913 = () => (<group position={[0,0,-5.0]}>
  {[-2.9,2.9].map((x)=><Cyl key={x} p={[x,2.9,0]} rt={0.55} h={5.8} color="#e8e2d4" line={1}/>)}
  <Box p={[0,6.05,0]} s={[7.6,0.55,1.8]} color="#d8d0bc" line={1} />
  <Box p={[0,0.3,0]} s={[7.6,0.6,2.2]} color="#d8d0bc" line={1} />
  <Sign p={[0,4.35,0.55]} s={[4.9,1.55]} text="1913 LAW" bg="#101828" fg="#ffd36a" size={165} frame="#c9a227" />
  <Sign p={[0,2.55,0.55]} s={[4.9,1.15]} text="PERMANENT HOME" bg="#101828" fg="#f5f7fa" size={92} frame="#e0483e" />
</group>);

const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(0, 6.34)} impacts={[[0.05,0.12],[2.76,0.11],[4.34,0.12]]} /><Lights warm="#ffe0b8" />
  <Washington /><RedCrossHQ t={t} />
  <Person p={[0.6,0,-0.9]} h={5.7} look={official} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.9, lookX:-0.35 }} />
  {t < 2.76 ? <B k={1} frame="#e0483e" lines={[{t:"$25M vs $111M",s:140,c:"#ffd36a"},{t:"TRUMP / RED CROSS",s:88,c:"#f5f7fa"}]} /> : null}
  {t >= 2.76 ? <B k={pop(t,2.76)} frame="#ffd36a" lines={[{t:"ASSESSED ABOVE",s:100,c:"#f5f7fa"},{t:"$111 MILLION. HOW?",s:104,c:"#ff6a4a"}]} /> : null}
</>);
const S2 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(6.34, 13.63)} impacts={[[6.98,0.11],[10.0,0.11],[12.05,0.12]]} /><Lights warm="#e8eef7" />
  <Washington /><Contract /><RedCrossHQ t={t} tag={false} />
  <Person p={[-2.3,0,-1.0]} h={5.6} look={official} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.9, lookX:0.45 }} />
  <Person p={[2.4,0,-1.1]} h={5.5} look={worker} f={f} pose={{ mood:"worry", arms:"down", lookX:-0.45 }} />
  {t < 10.0 ? <B k={pop(t,6.41)} frame="#8fd0f2" lines={[{t:"AGREED TO SELL",s:112,c:"#f5f7fa"},{t:"NOT CLOSED YET",s:100,c:"#8fd0f2"}]} /> : null}
  {t >= 10.0 && t < 12.05 ? <B k={pop(t,10.0)} frame="#ffd36a" lines={[{t:"TRUMP'S LIBRARY",s:104,c:"#ffd36a"},{t:"FOUNDATION BUYS",s:104,c:"#f5f7fa"}]} /> : null}
  {t >= 12.05 ? <B k={pop(t,12.05)} frame="#e0483e" lines={[{t:"CLOSING IN ABOUT",s:96,c:"#f5f7fa"},{t:"90 DAYS",s:128,c:"#ffd36a"}]} /> : null}
</>);
const S3 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(13.63, 20.37)} impacts={[[13.63,0.12],[15.7,0.11],[17.89,0.11],[19.43,0.12]]} /><Lights warm="#ffe0b8" />
  <Washington /><Auction t={t} />
  <Person p={[-2.6,0,-0.9]} h={5.6} look={critic} f={f} pose={{ mood:"worry", arms:"point", armK:0.85, lookX:0.4 }} />
  <Person p={[2.6,0,-0.9]} h={5.6} look={official} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.85, lookX:-0.4 }} />
  {t < 15.7 ? <B k={pop(t,13.7)} frame="#e0483e" lines={[{t:"NO COMPETING BIDS",s:100,c:"#ff6a4a"},{t:"ONE BUYER ONLY",s:100,c:"#f5f7fa"}]} /> : null}
  {t >= 15.7 && t < 17.89 ? <B k={pop(t,15.7)} frame="#ffd36a" lines={[{t:"CRITICS: \"SWEETHEART",s:92,c:"#f5f7fa"},{t:"DEAL\"",s:112,c:"#ffd36a"}]} /> : null}
  {t >= 17.89 ? <B k={pop(t,17.89)} frame="#8fd0f2" lines={[{t:"GOVT: 45% ABOVE A",s:96,c:"#f5f7fa"},{t:"SECRET APPRAISAL",s:100,c:"#8fd0f2"}]} /> : null}
</>);
const S4 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(20.37, 23.83)} impacts={[[20.37,0.11],[21.74,0.12],[23.43,0.11]]} /><Lights warm="#e8eef7" />
  <Washington /><RedCrossHQ t={t} tag={false} />
  <Person p={[0,0,-0.9]} h={5.7} look={worker} f={f} pose={{ mood:"worry", arms:"down", lookX:0.3 }} />
  {t >= 21.74 ? <group position={[0,4.6,-3.2]} rotation={[0,0,-0.12]}><Sign p={[0,0,0]} s={[6.8,1.5]} text="NEVER CONSULTED" bg="#a83232" fg="#f5f7fa" size={150} frame="#f5f7fa" /></group> : null}
  {t < 21.74 ? <B k={pop(t,20.44)} frame="#e0483e" lines={[{t:"THE RED CROSS SAYS",s:96,c:"#f5f7fa"},{t:"IT WAS...",s:112,c:"#ff6a4a"}]} /> : null}
  {t >= 21.74 ? <B k={pop(t,21.74)} frame="#ffd36a" lines={[{t:"NEVER CONSULTED",s:104,c:"#ffd36a"},{t:"LEARNED FROM MEDIA",s:92,c:"#f5f7fa"}]} /> : null}
</>);
const S5 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(23.83, 28.35)} impacts={[[24.09,0.12],[25.86,0.11],[27.14,0.12]]} /><Lights warm="#ffe0b8" />
  <Washington /><Law1913 />
  <Person p={[-2.4,0,-0.9]} h={5.6} look={worker} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.85, lookX:0.4 }} />
  <Person p={[2.4,0,-0.9]} h={5.6} look={official} f={f} pose={{ mood:"worry", arms:"down", lookX:-0.4 }} />
  {t < 25.86 ? <B k={pop(t,23.9)} frame="#ffd36a" lines={[{t:"A 1913 LAW MADE THIS",s:92,c:"#f5f7fa"},{t:"ITS PERMANENT HOME",s:92,c:"#ffd36a"}]} /> : null}
  {t >= 25.86 ? <B k={pop(t,25.86)} frame="#e0483e" lines={[{t:"SO A LEGAL FIGHT",s:104,c:"#ff6a4a"},{t:"COULD FOLLOW",s:104,c:"#f5f7fa"}]} /> : null}
</>);
const S6 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K(28.35, 30.89)} impacts={[[28.48,0.12],[29.76,0.11]]} /><Lights warm="#e8eef7" />
  <Washington /><Scales t={t} />
  <Person p={[-2.2,0,-1.0]} h={5.6} look={official} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.8, lookX:0.35 }} />
  <Person p={[2.2,0,-1.0]} h={5.5} look={worker} f={f} pose={{ mood:"worry", arms:"down", lookX:-0.35 }} />
  {t < 30.15 ? <B k={pop(t,28.42)} frame="#e0483e" lines={[{t:"FAIR PRICE...",s:124,c:"#ffd36a"},{t:"OR A GIVEAWAY?",s:112,c:"#f5f7fa"}]} /> : null}
  {t >= 30.15 ? <group position={[0,6.3,-5.2]}><Sign p={[0,0,0]} s={[8.8,1.8]} text="THE DAILY TOON NEWS" bg="#0c1424" fg="#ffd36a" size={170} frame="#e0483e" /></group> : null}
</>);

const CUTS = [0, 6.34, 13.63, 20.37, 23.83, 28.35, 30.89];
export const FbV166: React.FC = () => {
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
