// Market Wire #114 - $270M crypto liquidated 24h, Bitcoin below $45K
// CoinGlass via bitcoin.com 21 Dec 2026 ~16:00 UTC: ~$270M liquidations, longs $211M 78%, BTC $108M; Finnhub BTC $44,855.07 18:22 UTC -4.11%. Bull host, NFA uncovered. 921 frames 30.70s HQ-30.
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key } from "../style/extra";
import { Captions } from "../Main";

const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";

/* ---------- scene wrapper (same pattern as MarketWireV16) ---------- */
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

/* ---------- shared boards (same pattern as MarketWireV16) ---------- */
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#c9a227" }) => (
  <CanvasPlane p={p} s={[w, w * 0.34]} px={[1024, 348]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { const s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; c.fillText(l.t, W / 2, y + s / 2); y += s; }
  }} />
);
/* a scoreboard tile: label, big value, coloured % pill */
const Tile: React.FC<{ p: V3; w?: number; label: string; value: string; pct: string; up: boolean; dim?: boolean }> = ({ p, w = 4.35, label, value, pct, up, dim }) => (
  <CanvasPlane p={p} s={[w, w * 0.78]} px={[560, 437]} frame={up ? "#2fd46a" : "#e5233a"} draw={(c, W, H) => {
    c.fillStyle = dim ? "#0b1220" : "#101828"; c.fillRect(0, 0, W, H);
    c.textAlign = "center"; c.textBaseline = "middle";
    c.fillStyle = dim ? "#5a7292" : "#8ae8ff"; c.font = "900 54px Inter, Arial"; c.fillText(label, W / 2, 58);
    c.fillStyle = dim ? "#7d8ea8" : "#f5f7fa"; let fs = 96; c.font = `900 ${fs}px Inter, Arial`;
    while (c.measureText(value).width > W - 40 && fs > 30) { fs -= 6; c.font = `900 ${fs}px Inter, Arial`; }
    c.fillText(value, W / 2, 168);
    const col = up ? "#2fd46a" : "#ff5a4c";
    c.fillStyle = col; const pw = 300, ph = 92, px = (W - pw) / 2, py = 268;
    c.beginPath(); c.roundRect(px, py, pw, ph, 40); c.fill();
    c.fillStyle = "#0b0d1a"; let pfs = 62; c.font = `900 ${pfs}px Inter, Arial`;
    while (c.measureText((up ? "▲ " : "▼ ") + pct).width > pw - 24 && pfs > 26) { pfs -= 4; c.font = `900 ${pfs}px Inter, Arial`; }
    c.fillText((up ? "▲ " : "▼ ") + pct, W / 2, py + ph / 2 + 4);
    c.fillStyle = dim ? "#5a7292" : col; c.font = "900 44px Inter, Arial"; c.fillText(up ? "▲" : "▼", W / 2, H - 34);
  }} />
);

/* ---------- the host: cartoon bull in a suit, from the channel avatar ---------- */
type BullPose = "point" | "down" | "shrug" | "thumb";
const Bull: React.FC<{ p: V3; t: number; pose?: BullPose; flip?: boolean; headTilt?: number; s?: number }> = ({ p, t, pose = "point", flip, headTilt = 0, s = 0.82 }) => {
  const bob = Math.sin(t * 2.1) * 0.045;
  const armRz: Record<BullPose, [number, number]> = {
    point: [-1.5, 0.14], down: [0.14, 0.14], shrug: [-2.25, 2.25], thumb: [-0.55, 0.14],
  };
  const [rzR, rzL] = armRz[pose];
  return (
    <group position={[p[0], p[1] + bob, p[2]]} scale={[s * (flip ? -1 : 1), s, s]}>
      {/* shoes + trousers */}
      <Box p={[-0.42, 0.12, 0.08]} s={[0.52, 0.24, 0.98]} color="#14141f" line={2} />
      <Box p={[0.42, 0.12, 0.08]} s={[0.52, 0.24, 0.98]} color="#14141f" line={2} />
      <Box p={[-0.42, 0.82, 0]} s={[0.54, 1.25, 0.62]} color="#23232e" line={2} />
      <Box p={[0.42, 0.82, 0]} s={[0.54, 1.25, 0.62]} color="#23232e" line={2} />
      {/* suit torso, shirt, gold tie */}
      <Box p={[0, 2.15, 0]} s={[1.95, 1.75, 1.02]} color="#1d2a44" line={3} />
      <Box p={[0, 2.18, 0.53]} s={[0.82, 1.5, 0.06]} color="#f5f7fa" line={1} />
      <Box p={[0, 2.2, 0.6]} s={[0.27, 1.15, 0.05]} color="#c9a227" line={1} />
      {/* gold SF chest emblem */}
      <CanvasPlane p={[0.63, 2.52, 0.56]} s={[0.54, 0.54]} px={[128, 128]} draw={(c, W, H) => {
        c.clearRect(0, 0, W, H); c.fillStyle = "#c9a227"; c.beginPath(); c.arc(W / 2, H / 2, 58, 0, 7); c.fill();
        c.fillStyle = "#14141f"; c.font = "900 52px Inter, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("SF", W / 2, H / 2 + 3);
      }} />
      {/* arms */}
      <group position={[1.08, 2.78, 0]} rotation={[0, 0, rzR]}>
        <Box p={[0, -0.58, 0]} s={[0.44, 1.3, 0.52]} color="#1d2a44" line={2} />
        <Ball p={[0, -1.32, 0]} r={0.22} color="#8a5a32" ink={0.03} />
        {pose === "thumb" ? <Box p={[0.05, -1.62, 0.05]} s={[0.16, 0.42, 0.16]} color="#8a5a32" line={1} /> : null}
      </group>
      <group position={[-1.08, 2.78, 0]} rotation={[0, 0, rzL]}>
        <Box p={[0, -0.58, 0]} s={[0.44, 1.3, 0.52]} color="#1d2a44" line={2} />
        <Ball p={[0, -1.32, 0]} r={0.22} color="#8a5a32" ink={0.03} />
      </group>
      {/* neck + head */}
      <Cyl p={[0, 3.12, 0]} rt={0.3} h={0.34} color="#7a4e2a" line={1} />
      <group position={[0, 3.92, 0]} rotation={[0, 0, headTilt]}>
        <Ball p={[0, 0, 0]} r={0.92} color="#8a5a32" s={[1.12, 0.98, 0.95]} ink={0.05} />
        {/* horns + ears */}
        <Cyl p={[-1.02, 0.44, -0.05]} rt={0.09} rb={0.17} h={0.95} color="#e9e4d8" line={2} rot={[0, 0, 0.85]} />
        <Cyl p={[1.02, 0.44, -0.05]} rt={0.09} rb={0.17} h={0.95} color="#e9e4d8" line={2} rot={[0, 0, -0.85]} />
        <Ball p={[-1.08, -0.02, 0]} r={0.3} color="#7a4e2a" s={[1, 0.55, 0.8]} ink={0.03} />
        <Ball p={[1.08, -0.02, 0]} r={0.3} color="#7a4e2a" s={[1, 0.55, 0.8]} ink={0.03} />
        {/* snout + nostrils */}
        <Ball p={[0, -0.34, 0.6]} r={0.5} color="#d9b98c" s={[1.25, 0.72, 0.8]} ink={0.04} />
        <Ball p={[-0.22, -0.3, 1.0]} r={0.07} color="#3a2415" ink={0.01} />
        <Ball p={[0.22, -0.3, 1.0]} r={0.07} color="#3a2415" ink={0.01} />
        {/* sunglasses */}
        <Box p={[-0.42, 0.14, 0.8]} s={[0.74, 0.42, 0.1]} color="#0b0d1a" line={2} />
        <Box p={[0.42, 0.14, 0.8]} s={[0.74, 0.42, 0.1]} color="#0b0d1a" line={2} />
        <Box p={[0, 0.14, 0.8]} s={[0.22, 0.09, 0.1]} color="#0b0d1a" line={1} />
      </group>
    </group>
  );
};











/* hero: giant detailed Bitcoin coin, gold rim segments + B marking + crack (procedural) */
const Coin=({x=0.4,z=-4.8,s=1,t=0,hot=false}:{x?:number;z?:number;s?:number;t?:number;hot?:boolean})=>{
const tilt=Math.sin(t*0.9)*0.10, drop=hot?Math.sin(Math.min(1,t%4/2)*Math.PI)*-0.35:Math.sin(t*1.4)*0.12;
return(<group position={[x,3.1+drop,z]} rotation={[0,tilt,hot?-0.14:-0.05]} scale={[s,s,s]}>
<Cyl p={[0,0,0]} rt={2.25} h={0.5} color={hot?"#b8860b":"#e8a91c"} line={3} rot={[Math.PI/2,0,0]}/>
<Cyl p={[0,0,0.28]} rt={1.92} h={0.1} color={hot?"#d99a16":"#f7b733"} line={2} rot={[Math.PI/2,0,0]}/>
{Array.from({length:24}).map((_,i)=>{const a=i/24*Math.PI*2;return(<Ball key={i} p={[Math.cos(a)*2.12,Math.sin(a)*2.12,0.3]} r={0.11} color="#8a5f08" ink={0.01}/>);})}
<CanvasPlane p={[0,0,0.36]} s={[3.1,3.1]} px={[512,512]} draw={(c,W,H)=>{c.clearRect(0,0,W,H);c.strokeStyle="rgba(138,95,8,0.85)";c.lineWidth=10;c.beginPath();c.arc(W/2,H/2,225,0,7);c.stroke();c.fillStyle="#fff3d6";c.font="900 330px Inter, Arial";c.textAlign="center";c.textBaseline="middle";c.fillText("B",W/2,H/2+14);c.fillStyle="#fff3d6";c.fillRect(W/2-58,58,26,70);c.fillRect(W/2+32,58,26,70);c.fillRect(W/2-58,H-128,26,70);c.fillRect(W/2+32,H-128,26,70);}}/>
{hot?<><Box p={[-0.7,1.1,0.42]} s={[0.09,1.7,0.05]} color="#3a140f" line={0}/><Box p={[0.15,0.2,0.42]} s={[0.09,1.9,0.05]} color="#3a140f" line={0}/><Box p={[0.85,-0.8,0.42]} s={[0.09,1.5,0.05]} color="#3a140f" line={0}/></>:null}
<Glow p={[0,0,0.9]} r={3.6} color={hot?"#ff5a4c":"#f7b733"} o={hot?0.17:0.13}/>
</group>);};
/* falling red chart bars fg/bg depth */
const Bars=({x=-6.4,z=-6.8}:{x?:number;z?:number})=>(<group position={[x,0,z]}>
{[5.6,4.5,3.5,2.5,1.5].map((h,i)=>(<Box key={i} p={[i*0.9,h/2,0]} s={[0.66,h,0.66]} color="#e5233a" line={2}/>))}
</group>);

/* S1 hook 0-8.19 $270M LIQUIDATED then BITCOIN BELOW $45,000 */
const K1: Key[] = [{t:0,pos:[0,4.4,17.6],look:[0,4.2,-6],fov:60},{t:8.19,pos:[-0.8,4.2,15.4],look:[0,4.2,-6],fov:57}];
const S1=({t}:Ctx)=>{const aK=seg(t,3.62,4.07,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K1} impacts={[[0.15,0.11],[3.8,0.09]]}/><Lights warm="#ffd9c4"/>
<Floor kind="tile" a="#1c120e" b="#140d0a" unit={2.4} w={60} d={56}/>
<Box p={[0,6.2,-12.5]} s={[30,12.4,0.4]} color="#2a1712" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="MARKET WIRE — CRYPTO" bg="#101828" fg="#ffd36a" size={170} frame="#c9a227"/>
{t<3.62?<Board p={[0,11.2,-10.6]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"$270 MILLION",s:104,c:"#ff5a4c"},{t:"LIQUIDATED IN 24 HOURS",s:66,c:"#ffd36a"}]}/>:null}
{aK>0.02?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"BITCOIN BELOW",s:84,c:"#f5f7fa"},{t:"$45,000 MONDAY",s:96,c:"#ff5a4c"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#e5233a" o={0.12}/>
<Tile p={[-3.4,5.6,-8.6]} label="LIQUIDATED 24H" value="$270M" pct="COINGLASS" up={false}/>
<Tile p={[3.4,5.6,-8.6]} label="BITCOIN" value="$44,855" pct="-4.1% MON" up={false}/>
<Bars/><Coin x={0.4} t={t} hot={true} s={0.95}/><Bull p={[-4.55,0,-3.4]} t={t} pose="down" headTilt={-0.1}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S2 forced closures, payoff 78% longs 8.19-15.91 */
const K2: Key[] = [{t:8.19,pos:[0.8,4.4,17.4],look:[0,4.2,-6],fov:60},{t:15.91,pos:[-0.6,4.1,15.2],look:[0,4.2,-6],fov:57}];
const S2=({t}:Ctx)=>{const aK=seg(t,8.19,8.64,Easing.out(Easing.back(1.7)));const bK=seg(t,12.73,13.18,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K2} impacts={[[8.4,0.09],[12.9,0.12]]}/><Lights warm="#ffd9c4"/>
<Floor kind="tile" a="#1c120e" b="#140d0a" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#2a1712" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="FORCED CLOSURES" bg="#101828" fg="#ff9a8a" size={190} frame="#e5233a"/>
{aK>0.02&&t<12.73?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#e5233a" lines={[{t:"COINGLASS COUNTED",s:76,c:"#f5f7fa"},{t:"$270M WIPED OUT",s:92,c:"#ff5a4c"}]}/></group>:null}
{bK>0.02?<group position={[0,11.2,-10.6]} scale={[bK,bK,1]}><Board p={[0,0,0]} w={16.0} bg="#2a0f14" frame="#e5233a" lines={[{t:"78% WERE LONGS",s:96,c:"#ff5a4c"},{t:"BETTING ON A BOUNCE",s:70,c:"#ffd36a"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#e5233a" o={0.12}/>
<Tile p={[-3.4,5.6,-8.6]} label="LONGS" value="$211M" pct="78% OF TOTAL" up={false}/>
<Tile p={[3.4,5.6,-8.6]} label="SHORTS" value="$59.6M" pct="22% OF TOTAL" up={false}/>
<Bars x={3.2}/><Coin x={-0.4} t={t} hot={true} s={0.95}/><Bull p={[4.5,0,-3.4]} t={t} pose="shrug" s={0.8}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S3 Bitcoin $108M of wipeout 15.91-20.06 */
const K3: Key[] = [{t:15.91,pos:[0,4.4,17.4],look:[0,4.2,-6],fov:60},{t:20.06,pos:[0.7,4.2,15.3],look:[0,4.2,-6],fov:57}];
const S3=({t}:Ctx)=>{const aK=seg(t,15.91,16.36,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K3} impacts={[[16.1,0.1]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#1c1a10" b="#14120a" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#2a2412" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="BITCOIN TOOK THE HIT" bg="#101828" fg="#ffd36a" size={160} frame="#c9a227"/>
{aK>0.02?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#c9a227" lines={[{t:"BITCOIN ALONE",s:84,c:"#f5f7fa"},{t:"$108 MILLION",s:104,c:"#ffd36a"}]}/></group>:null}
<Glow p={[0,11,-11]} r={7} color="#f7b733" o={0.11}/>
<Tile p={[-3.4,5.6,-8.6]} label="BTC LIQUIDATED" value="$108M" pct="OF $270M" up={false}/>
<Tile p={[3.4,5.6,-8.6]} label="BTC LONGS" value="~80%" pct="OF BTC TOTAL" up={false}/>
<Bars/><Coin x={0.4} t={t} s={1.0}/><Bull p={[-4.5,0,-3.4]} t={t} pose="point" s={0.8}/><Plant p={[6.6,0,-4.5]}/></>);};

/* S4 Monday evening UTC $44,855 20.06-25.55 */
const K4: Key[] = [{t:20.06,pos:[0,4.4,17.2],look:[0,4.2,-6],fov:60},{t:25.55,pos:[0,4.2,15.6],look:[0,4.2,-6],fov:57}];
const S4=({t}:Ctx)=>{const aK=seg(t,20.06,20.51,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K4} impacts={[[20.3,0.08]]}/><Lights warm="#cfd8ff"/>
<Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
<Sign p={[0,15.8,-11]} s={[14.5,1.2]} text="MONDAY EVENING UTC" bg="#101828" fg="#8ae8ff" size={170} frame="#38b6d9"/>
{aK>0.02?<group position={[0,11.2,-10.6]} scale={[aK,aK,1]}><Board p={[0,0,0]} w={16.0} bg="#101828" frame="#38b6d9" lines={[{t:"BITCOIN SAT NEAR",s:80,c:"#f5f7fa"},{t:"$44,855",s:112,c:"#ff5a4c"}]}/></group>:null}
<Tile p={[-3.4,5.6,-8.6]} label="BITCOIN" value="$44,855" pct="-4.1% MON" up={false}/>
<Tile p={[3.4,5.6,-8.6]} label="MONDAY LOW" value="$44,674" pct="INTRADAY" up={false}/>
<Bars x={3.2}/><Coin x={-0.4} t={t} s={0.95}/><Bull p={[4.5,0,-3.4]} t={t} pose="down" s={0.8} headTilt={-0.12}/><Plant p={[-6.6,0,-4.5]}/></>);};

/* S5 question/NFA 25.55-30.70 — bull small left, NFA board big uncovered */
const K5: Key[] = [{t:25.55,pos:[0,4.4,17.6],look:[0,4.3,-6],fov:60},{t:30.7,pos:[0,4.2,15.6],look:[0,4.3,-6],fov:57}];
const S5=({t}:Ctx)=>{const qK=seg(t,25.55,26.0,Easing.out(Easing.back(1.7)));const nK=seg(t,27.65,28.05,Easing.out(Easing.back(1.7)));return(<>
<Cam t={t} keys={K5} impacts={[[25.7,0.08],[27.8,0.09]]}/><Lights warm="#ffe9c4"/>
<Floor kind="tile" a="#131c2e" b="#0f1624" unit={2.4} w={60} d={52}/>
<Box p={[0,6.4,-12.5]} s={[30,12.8,0.4]} color="#16233a" line={0}/>
{qK>0.02&&t<27.65?<group position={[0.8,11.2,-10.6]} scale={[qK,qK,1]}><Board p={[0,0,0]} w={14.5} bg="#0f1e2a" frame="#38b6d9" lines={[{t:"DIP BUYERS,",s:104,c:"#2fd46a"},{t:"OR FALLING KNIFE?",s:84,c:"#ff9a8a"}]}/></group>:null}
{(qK>0.02&&t<27.65)?<Sign p={[0.8,15.6,-11]} s={[11.0,1.2]} text="THE MARKET WIRE" bg="#12081f" fg="#ffd36a" size={235} frame="#c9a227"/>:null}
{nK>0.02?<group position={[0,9.4,-9.2]} scale={[nK,nK,1]}><Board p={[0,0,0]} w={13.8} bg="#2a0f14" frame="#e5233a" lines={[{t:"NOT FINANCIAL",s:104,c:"#ff9a8a"},{t:"ADVICE",s:104,c:"#ff9a8a"}]}/></group>:null}
<Bull p={[-4.55,0,-3.5]} t={t} pose="shrug" s={0.7}/></>);};

const CUTS=[0,8.19,15.91,20.06,25.55,30.7];
export const MwV114: React.FC=()=>{const f=useCurrentFrame(),t=f/FPS;return(
<AbsoluteFill style={{background:"#000"}}><Audio src={staticFile("mix.wav")}/>
<Scene first start={CUTS[0]} end={CUTS[1]} bg="#140d0a">{(c)=><S1 {...c}/>}</Scene>
<Scene start={CUTS[1]} end={CUTS[2]} bg="#140d0a" trans="zoom">{(c)=><S2 {...c}/>}</Scene>
<Scene start={CUTS[2]} end={CUTS[3]} bg="#14120a" trans="flash">{(c)=><S3 {...c}/>}</Scene>
<Scene start={CUTS[3]} end={CUTS[4]} bg="#0a1120" trans="zoom">{(c)=><S4 {...c}/>}</Scene>
<Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1120" trans="whip">{(c)=><S5 {...c}/>}</Scene>
<Grade t={t} shaft={false} tint={t<8.19?"rgba(255,120,90,.06)":t<15.91?"rgba(255,120,90,.06)":t<20.06?"rgba(255,200,110,.06)":t<25.55?"rgba(120,190,255,.06)":"rgba(255,200,110,.05)"}/>
<Captions/></AbsoluteFill>);};
