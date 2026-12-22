// TDN v114 — $2.8B MUSK SPACEX SHARES TO 9.2M KIDS (Trump Accounts).
// Reuters + CNN 21 Dec 2026: ~$2.8B, 9.2M claimed accounts, 2 shares ~$304,
// >70M accounts mostly unclaimed, pledge could top $20B if all claimed,
// contingent on claiming, total deposits >$13B, Dell $6.25B contrast.
// Verified 23 Dec 2026. 720x1280 30fps native, 1943f.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow, Plant } from "../style/props";
import { Cam, Key, Globe, Crown, Curtain, SpotCone } from "../style/extra";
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
    <AbsoluteFill style={{ opacity: first || trans === "flash" || trans === "whip" ? 1 : k, transform: `translateX(${tx}px) scale(${sc})`, background: bg, filter: `saturate(1.32) contrast(1.07) brightness(1.02)${blur > 0.2 ? ` blur(${blur.toFixed(1)}px)` : ""}` }}>
      <ThreeCanvas width={720} height={1280} camera={{ fov: 60, position: [0, 2, 8], near: 0.1, far: 200 }} gl={{ antialias: true }}>
        <color attach="background" args={[bg]} />{children({ t, f })}
      </ThreeCanvas>
      {!first && trans === "flash" ? <AbsoluteFill style={{ background: "#fff", opacity: 1 - clamp(f / 7) }} /> : null}
    </AbsoluteFill>
  );
};
const Board: React.FC<{ p: V3; w: number; lines: { t: string; s?: number; c?: string }[]; bg?: string; frame?: string }> = ({ p, w, lines, bg = "#101828", frame = "#ffd36a" }) => (
  <CanvasPlane p={p} s={[w, w * 0.36]} px={[1024, 369]} frame={frame} draw={(c, W, H) => {
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle";
    const total = lines.reduce((a, l) => a + (l.s ?? 92), 0); let y = (H - total) / 2;
    for (const l of lines) { let s = l.s ?? 92; c.fillStyle = l.c ?? "#f5f7fa"; c.font = `900 ${s}px Inter, Arial`; while (c.measureText(l.t).width > W - 70 && s > 28) { s -= 4; c.font = `900 ${s}px Inter, Arial`; } c.fillText(l.t, W / 2, y + (l.s ?? 92) / 2); y += l.s ?? 92; }
  }} />
);

const fan: Look = { skin: "#f2c894", body: "#b81f2e", outfit: "shirt", hair: "short", hairColor: "#5a3a1a", shoe: "#0c0c12" };
const fan2: Look = { skin: "#d9a06a", body: "#2456c8", outfit: "shirt", hair: "short", hairColor: "#23232e", shoe: "#1b1b2a" };
const critic: Look = { skin: "#e8b98d", body: "#2a2a3e", outfit: "suit", tie: "#e5233a", hair: "short", hairColor: "#888888", shoe: "#0c0c12" };
const usher: Look = { skin: "#c98a5a", body: "#7a1020", outfit: "suit", tie: "#ffd36a", hair: "short", hairColor: "#111111", shoe: "#0c0c12" };
const camA = (a: number, b: number): Key[] => [{ t: a, pos: [-1.2, 5.2, 16.5], look: [0, 4.2, -6], fov: 60 }, { t: b, pos: [0.9, 4.4, 13.8], look: [0, 4.0, -6], fov: 56 }];
const camB = (a: number, b: number): Key[] => [{ t: a, pos: [1.4, 6.4, 17], look: [0, 3.8, -6], fov: 62 }, { t: b, pos: [-0.8, 4.6, 14], look: [0, 4.0, -6], fov: 57 }];
const camC = (a: number, b: number): Key[] => [{ t: a, pos: [0, 3.4, 15], look: [0, 4.6, -6], fov: 58 }, { t: b, pos: [0, 5.8, 16.8], look: [0, 4.2, -6], fov: 61 }];
/* cinema world: wall, marquee bulb rows, red carpet, side towers, glow */
const Cinema = ({ wall, glow, t }: { wall: string; glow: string; t: number }) => (<>
  <Floor kind="carpet" a="#5e0f1e" b="#470b16" unit={2.6} w={60} d={52} />
  <Box p={[0, 6.2, -11]} s={[28, 12.4, 0.4]} color={wall} line={0} />
  <Glow p={[0, 9, -10]} r={4.6} color={glow} o={0.3} />
  <Box p={[0, 0.06, -1]} s={[5.2, 0.12, 15]} color="#a3162e" line={1} />
  <Box p={[-2.85, 0.08, -1]} s={[0.28, 0.14, 15]} color="#ffd36a" line={0} />
  <Box p={[2.85, 0.08, -1]} s={[0.28, 0.14, 15]} color="#ffd36a" line={0} />
  {[-8.6, 8.6].map((x, i) => (<group key={i}><Box p={[x, 5.2, -9.6]} s={[2.4, 10.4, 1.2]} color="#241430" line={1} />
    {Array.from({ length: 7 }, (_, j) => <Ball key={j} p={[x, 1.6 + j * 1.35, -8.9]} r={0.21} color={(j + Math.floor(t * 3)) % 2 ? "#ffd36a" : "#fff3c9"} />)}</group>))}
  {Array.from({ length: 13 }, (_, i) => <Ball key={i} p={[-7.2 + i * 1.2, 13.55, -10.2]} r={0.23} color={(i + Math.floor(t * 3)) % 2 ? "#ffd36a" : "#ff8a9a"} />)}
  {[-6.4, 6.4].map((x, i) => (<group key={i}><Box p={[x, 5.6, -10.5]} s={[2.7, 6.4, 0.18]} color={i ? "#123a44" : "#3e0d2a"} line={1} /><Box p={[x, 7.6, -10.35]} s={[2.2, 1.1, 0.08]} color="#ffd36a" line={0} /><Ball p={[x, 5.5, -10.3]} r={0.85} color={i ? "#8ae8ff" : "#ff8a9a"} /><Box p={[x, 3.4, -10.35]} s={[2.2, 0.55, 0.08]} color="#f5f7fa" line={0} /></group>))}
  <SpotCone p={[-5.5, 12.6, -7]} h={9} r={3.2} color="#fff2c0" o={0.10} rot={[0, 0, -0.35]} />
  <SpotCone p={[5.5, 12.6, -7]} h={9} r={3.2} color="#ffe9c9" o={0.10} rot={[0, 0, 0.35]} />
</>);
/* giant detailed ticket booth hero */
const Booth = ({ x = 0, z = -4.8, sc = 1.35 }: { x?: number; z?: number; sc?: number }) => (<group position={[x, 0, z]} scale={[sc, sc, sc]}>
  <Box p={[0, 0.25, 0.9]} s={[7.8, 0.5, 3.6]} color="#2a1430" line={2} />
  <Box p={[0, 2.0, 0]} s={[4.4, 3.6, 1.8]} color="#7a1020" line={2} />
  <Box p={[0, 2.35, 0.96]} s={[3.2, 2.2, 0.1]} color="#bfe8ff" line={1} />
  <Box p={[0, 2.35, 1.03]} s={[0.14, 2.2, 0.06]} color="#7a1020" line={0} />
  <Box p={[0, 4.05, 0]} s={[5.2, 0.5, 2.4]} color="#ffd36a" line={1} />
  {[-1.8, -0.9, 0, 0.9, 1.8].map((bx, i) => <Ball key={i} p={[bx, 4.05, 1.25]} r={0.17} color="#fff3c9" />)}
  <Box p={[0, 1.0, 0.98]} s={[3.6, 0.55, 0.08]} color="#101828" line={1} />
  <Cyl p={[-2.6, 1.5, 0.8]} rt={0.16} h={3.0} color="#ffd36a" line={1} />
  <Cyl p={[2.6, 1.5, 0.8]} rt={0.16} h={3.0} color="#ffd36a" line={1} />
  <Ball p={[-2.6, 3.15, 0.8]} r={0.3} color="#ffd36a" /><Ball p={[2.6, 3.15, 0.8]} r={0.3} color="#ffd36a" />
</group>);
/* giant popcorn bucket fg prop */
const Popcorn = ({ p, s = 1 }: { p: V3; s?: number }) => (<group position={p} scale={[s, s, s]}>
  <Cyl p={[0, 0.9, 0]} rt={0.95} rb={0.62} h={1.8} color="#f5f7fa" line={1} />
  {[-0.55, 0, 0.55].map((x, i) => <Box key={i} p={[x, 0.9, 0.72 - Math.abs(x) * 0.35]} s={[0.34, 1.7, 0.08]} color="#e5233a" line={0} />)}
  {[[-0.5, 1.95, 0.2], [0, 2.15, 0], [0.5, 1.95, 0.2], [-0.25, 2.0, -0.35], [0.3, 2.05, -0.3]].map((q, i) => <Ball key={i} p={q as V3} r={0.34} color="#ffe9a8" />)}
</group>);
/* crowd queue depth rows */
const Crowd = ({ t }: { t: number }) => (<>
  {[0, 1, 2].map((row) => Array.from({ length: 9 - row }, (_, i) => {
    const x = (i - (8 - row) / 2) * (2.15 + row * 0.35), z = 2.1 - row * 2.0, bob = Math.sin(t * 3.4 + i * 1.7 + row * 2.3) * 0.1;
    return (<group key={`${row}-${i}`} position={[x, bob, z]}>
      <Box p={[0, 0.5, 0]} s={[1.0, 1.0, 0.6]} color={["#b81f2e", "#ffd36a", "#2456c8", "#3a7a5a"][(i + row) % 4]} line={1} />
      <Ball p={[0, 1.32, 0]} r={0.4} s={[0.95, 1.05, 0.95]} color={["#e8b98d", "#d9a06a", "#f2c894", "#c98a5a"][(i + row * 2) % 4]} />
    </group>);
  }))}
</>);
const TopBoard = ({ k, bg, frame, lines }: { k: number; bg: string; frame: string; lines: { t: string; s?: number; c?: string }[] }) => (
  <group position={[0, 11.5, -10.4]} scale={[Math.max(k, 0.01), Math.max(k, 0.01), 1]}><Board p={[0, 0, 0]} w={11.8} bg={bg} frame={frame} lines={lines} /></group>
);

/* giant detailed rocket hero */
const Rocket = ({ x=0, z=-5.4, sc=1, t=0, flame=1 }: { x?: number; z?: number; sc?: number; t?: number; flame?: number }) => (<group position={[x, Math.sin(t*1.6)*0.08, z]} scale={[sc,sc,sc]} rotation={[0, Math.sin(t*0.5)*0.08, 0]}>
  <Cyl p={[0,4.6,0]} rt={1.15} rb={1.45} h={6.4} color="#f5f7fa" line={2} />
  <Cyl p={[0,8.55,0]} rt={0.08} rb={1.15} h={1.9} color="#101828" line={1} />
  <Box p={[0,6.7,1.28]} s={[1.5,0.85,0.12]} color="#101828" line={1} />
  <Ball p={[0,5.55,1.38]} r={0.42} color="#8ae8ff" />
  <Box p={[0,4.15,1.42]} s={[2.1,0.62,0.1]} color="#e5233a" line={0} />
  <Box p={[0,3.15,1.48]} s={[1.7,0.5,0.1]} color="#101828" line={0} />
  {[-1.55,1.55].map((fx,i)=>(<group key={i}><Box p={[fx,2.15,0]} s={[0.95,2.7,0.28]} color="#101828" line={1} /><Box p={[fx,1.25,0.2]} s={[0.7,0.7,0.1]} color="#e5233a" line={0} /></group>))}
  <Cyl p={[0,1.35,0]} rt={1.25} rb={0.75} h={0.9} color="#2a3448" line={1} />
  {flame>0 ? <><Cyl p={[0,0.35,0]} rt={0.72} rb={0.08} h={1.5+Math.sin(t*11)*0.18} color="#ffb36a" line={0} /><Ball p={[0,0.95,0]} r={0.62} color="#ffd36a" /></> : null}
  {[-0.8,0,0.8].map((sx,i)=><Ball key={i} p={[sx,-0.15-Math.abs(sx)*0.2,0.5]} r={0.55} color="#dfe8f2" />)}
</group>);
/* giant share certificate hero */
const Cert = ({ p, title, sub, col, rot=0 }: { p: V3; title: string; sub: string; col: string; rot?: number }) => (<group position={p} rotation={[0,rot,rot*0.4]}>
  <Box p={[0,0,0]} s={[5.6,7.4,0.32]} color="#f7efda" line={2} />
  <Box p={[0,3.05,0.2]} s={[5.0,0.95,0.08]} color={col} line={0} />
  <Sign p={[0,3.05,0.28]} s={[4.8,0.85]} text="SPACEX SHARE" bg={col} fg="#ffffff" size={72} frame={col} />
  <Ball p={[0,1.25,0.24]} r={1.05} color="#ffd36a" />
  <Sign p={[0,1.25,1.38]} s={[1.9,1.1]} text="$" bg="#ffd36a" fg="#7a4a00" size={150} frame="#ffd36a" />
  <Sign p={[0,-0.55,0.26]} s={[4.9,1.25]} text={title} bg="#f7efda" fg="#101828" size={92} frame="#f7efda" />
  <Sign p={[0,-1.85,0.26]} s={[4.9,0.95]} text={sub} bg="#f7efda" fg={col} size={64} frame="#f7efda" />
  <Box p={[0,-3.05,0.22]} s={[4.4,0.16,0.06]} color="#b8a888" line={0} />
</group>);
/* giant coin hero */
const Coin = ({ p, label, t }: { p: V3; label: string; t: number }) => (<group position={p} rotation={[0, Math.sin(t*0.9)*0.22, 0]}>
  <Cyl p={[0,0,0]} rt={2.55} rb={2.55} h={0.55} color="#ffd36a" line={2} rot={[Math.PI/2,0,0]} />
  <Sign p={[0,0.35,0.34]} s={[4.2,1.7]} text={label} bg="#ffd36a" fg="#7a4a00" size={150} frame="#ffd36a" />
  <Sign p={[0,-1.25,0.36]} s={[3.6,0.85]} text="PER CHILD" bg="#ffd36a" fg="#101828" size={76} frame="#ffd36a" />
</group>);

const S1 = ({ t, f }: Ctx) => { const bK = seg(t, 0, 0.35, Easing.out(Easing.back(1.7))); const sK = seg(t, 6.0, 6.55, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(0, 9.27)} impacts={[[0.15, 0.1], [6.1, 0.09]]} /><Lights warm="#ffe9c9" />
  <Cinema wall="#0d1b3e" glow="#8ae8ff" t={t} /><group position={[0,-1.15,0]}><Rocket t={t} sc={0.88} /></group>
  <Person p={[-4.7, 0, -2.4]} h={4.4} look={usher} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [0.95, 0.6], lookX: 0.4 }} /><Person p={[4.7, 0, -2.4]} h={4.4} look={fan} f={f} pose={{ mood: "happy", arms: "point", armK: 0.9, armR: [-0.95, 0.6], lookX: -0.4 }} />
  <Crowd t={t} />
  <TopBoard k={bK} bg="#0d1b3e" frame="#ffd36a" lines={[{ t: "$2.8 BILLION", s: 118, c: "#ffd36a" }, { t: "MUSK + SPACEX", s: 78, c: "#ffffff" }]} />
  {sK > 0.02 ? <Sign p={[0, 9.15, -10]} s={[11.2, 0.95]} text="9.2 MILLION KIDS" bg="#2e0d18" fg="#ff8a9a" size={72} frame="#e5233a" /> : null}
</>); };
const S2 = ({ t, f }: Ctx) => { const bK = seg(t, 9.45, 10.0, Easing.out(Easing.back(1.7))); const sK = seg(t, 12.9, 13.45, Easing.out(Easing.back(1.7))); const drop = seg(t, 9.6, 11.2); return (<>
  <Cam t={t} keys={camB(9.27, 15.13)} impacts={[[9.6, 0.08], [13.0, 0.08]]} /><Lights warm="#c9d9ff" />
  <Cinema wall="#14264a" glow="#8ae8ff" t={t} />
  <Cert p={[-3.1, lerp(8.6, 4.7, drop), -5.6]} title="1 SHARE" sub="FROM SPACEX" col="#2456c8" rot={0.1} />
  {t > 12.7 ? <Cert p={[3.1, lerp(9.4, 4.7, seg(t, 12.8, 14.3)), -5.6]} title="1 MORE" sub="MUSK MATCHES" col="#e5233a" rot={-0.1} /> : null}
  <Crowd t={t} />
  {t < 12.9 ? <TopBoard k={bK} bg="#0d1b3e" frame="#8ae8ff" lines={[{ t: "ONE SHARE EACH", s: 96, c: "#8ae8ff" }, { t: "EVERY CLAIMED ACCOUNT", s: 56, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0d1b3e" frame="#ffd36a" lines={[{ t: "MUSK MATCHES IT", s: 100, c: "#ffd36a" }, { t: "A SECOND SHARE", s: 62, c: "#ffffff" }]} /> : null}
</>); };
const S3 = ({ t, f }: Ctx) => { const bK = seg(t, 15.3, 15.85, Easing.out(Easing.back(1.7))); const sK = seg(t, 17.8, 18.35, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camC(15.13, 20.58)} impacts={[[15.5, 0.09], [18.0, 0.1]]} /><Lights warm="#ffd9a8" />
  <Cinema wall="#33240e" glow="#ffb36a" t={t} />
  <Coin p={[0, 5.1, -6.0]} label="$304" t={t} />
  <Box p={[0, 1.15, -6.2]} s={[5.8, 2.3, 2.4]} color="#2a2a3e" line={2} />
  <Sign p={[0, 1.15, -4.9]} s={[5.0, 1.15]} text="2 SHARES OF STOCK" bg="#2a2a3e" fg="#ffd36a" size={68} frame="#ffd36a" />
  <Person p={[-4.5, 0, -2.0]} h={4.2} look={fan} f={f} pose={{ mood: "happy", arms: "point", armK: 0.95, armR: [0.9, 0.7], lookX: 0.5 }} />
  <Person p={[4.5, 0, -2.0]} h={4.2} look={fan2} f={f} pose={{ mood: "happy", arms: "point", armK: 0.95, armR: [-0.9, 0.7], lookX: -0.5 }} />
  <Crowd t={t} />
  {t < 17.8 ? <TopBoard k={bK} bg="#2e1808" frame="#ffb36a" lines={[{ t: "~$152 A SHARE", s: 104, c: "#ffb36a" }, { t: "MONDAY'S PRICE", s: 60, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#2e1808" frame="#ffd36a" lines={[{ t: "$304 PER CHILD", s: 104, c: "#ffd36a" }, { t: "IN SPACEX STOCK", s: 62, c: "#ffffff" }]} /> : null}
</>); };
const S4 = ({ t, f }: Ctx) => { const bK = seg(t, 20.8, 21.35, Easing.out(Easing.back(1.7))); const sK = seg(t, 24.6, 25.15, Easing.out(Easing.back(1.7))); const grow = seg(t, 21.2, 26.8); return (<>
  <Cam t={t} keys={camA(20.58, 27.56)} impacts={[[20.9, 0.08], [25.0, 0.09]]} /><Lights warm="#c9fff6" />
  <Cinema wall="#0e2a30" glow="#25f4ee" t={t} />
  {/* giant account card + growing wealth bars */}
  <group position={[0, 5.6, -6.0]} rotation={[0, Math.sin(t*0.6)*0.07, -0.02]}>
    <Box p={[0,0,0]} s={[10.2, 5.6, 0.4]} color="#123a5e" line={2} />
    <Box p={[0,1.85,0.26]} s={[10.2,0.9,0.08]} color="#ffd36a" line={0} />
    <Sign p={[0,1.85,0.34]} s={[9.4,0.85]} text="TRUMP ACCOUNT" bg="#ffd36a" fg="#101828" size={84} frame="#ffd36a" />
    <Sign p={[0,0.25,0.3]} s={[9.2,1.35]} text="UNDER 18" bg="#123a5e" fg="#8ae8ff" size={130} frame="#123a5e" />
    <Sign p={[0,-1.65,0.3]} s={[9.2,1.0]} text="BUILD WEALTH IN THE MARKET" bg="#123a5e" fg="#ffffff" size={58} frame="#123a5e" />
  </group>
  {[-3.6,-1.2,1.2,3.6].map((x,i)=><Box key={i} p={[x, 0.35+(0.7+i*0.55)*grow, -4.6]} s={[1.7,(1.4+i*1.1)*Math.max(grow,0.03),1.1]} color={["#2456c8","#25a8ee","#2fd46a","#ffd36a"][i]} line={1} />)}
  <Crowd t={t} />
  {t < 24.6 ? <TopBoard k={bK} bg="#0b2a30" frame="#25f4ee" lines={[{ t: "TAX-ADVANTAGED", s: 100, c: "#8ae8ff" }, { t: "KIDS' INVESTMENT ACCOUNTS", s: 54, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0b2a30" frame="#ffd36a" lines={[{ t: "UNDER 18 ONLY", s: 104, c: "#ffd36a" }, { t: "WEALTH THAT GROWS UP", s: 58, c: "#ffffff" }]} /> : null}
</>); };
const S5 = ({ t, f }: Ctx) => { const bK = seg(t, 27.8, 28.35, Easing.out(Easing.back(1.7))); const sK = seg(t, 30.9, 31.45, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camB(27.56, 33.32)} impacts={[[28.0, 0.08], [31.1, 0.1]]} /><Lights warm="#ffe9f2" />
  <Cinema wall="#2e1428" glow="#ff8ac9" t={t} />
  {/* giant $1000 bill hero + cradle */}
  <group position={[0, 6.1, -6.0]} rotation={[0, Math.sin(t*0.7)*0.06, 0.02]}>
    <Box p={[0,0,0]} s={[10.4,4.9,0.35]} color="#2e7a4a" line={2} />
    <Ball p={[0,0,0.24]} r={1.55} s={[1,1,0.35]} color="#dff2e2" />
    <Sign p={[0,0.15,0.92]} s={[6.8,1.9]} text="$1,000" bg="#2e7a4a" fg="#ffffff" size={170} frame="#2e7a4a" />
    <Sign p={[0,-1.75,0.3]} s={[9.2,0.9]} text="FEDERAL CONTRIBUTION" bg="#2e7a4a" fg="#dff2e2" size={64} frame="#2e7a4a" />
  </group>
  <Box p={[0,1.15,-4.8]} s={[5.6,1.5,2.2]} color="#8a5a8c" line={2} />
  <Ball p={[0,2.15,-4.8]} r={0.85} color="#f2c894" />
  <Box p={[0,1.75,-4.55]} s={[2.4,0.7,0.9]} color="#8ae8ff" line={1} />
  {[-3.4,3.4].map((x,i)=><Cyl key={i} p={[x,1.5,-4.8]} rt={0.14} h={3.0} color="#ffd36a" line={1} />)}
  <Crowd t={t} />
  {t < 30.9 ? <TopBoard k={bK} bg="#2e0d24" frame="#ff8ac9" lines={[{ t: "BORN 2025-2028?", s: 100, c: "#ff8ac9" }, { t: "BABIES QUALIFY TOO", s: 60, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0b2a18" frame="#2fd46a" lines={[{ t: "+$1,000 FEDERAL", s: 100, c: "#8affc1" }, { t: "FROM THE GOVERNMENT", s: 58, c: "#ffffff" }]} /> : null}
</>); };
const S6 = ({ t, f }: Ctx) => { const bK = seg(t, 33.55, 34.1, Easing.out(Easing.back(1.7))); const sK = seg(t, 37.2, 37.75, Easing.out(Easing.back(1.7))); const grow = seg(t, 34.6, 38.8); return (<>
  <Cam t={t} keys={camC(33.32, 39.71)} impacts={[[33.7, 0.1], [37.5, 0.11]]} /><Lights warm="#ffd9d9" />
  <Cinema wall="#2e1420" glow="#e5233a" t={t} />
  {/* 70M accounts vs 9M claimed bars */}
  <Box p={[0, 0.35, -6.4]} s={[11, 0.7, 1.6]} color="#101828" line={2} />
  <Box p={[-3.2, 0.7 + 3.6*grow, -6.4]} s={[3.7, 7.2*Math.max(grow,0.02), 1.25]} color="#2456c8" line={2} />
  <Box p={[3.2, 0.7 + 0.5*grow, -6.4]} s={[3.7, 1.0*Math.max(grow,0.02), 1.25]} color="#e5233a" line={2} />
  <Sign p={[-3.2, 8.75, -6.2]} s={[4.1, 1.05]} text="70M+" bg="#0d1b3e" fg="#8ae8ff" size={120} frame="#8ae8ff" />
  <Sign p={[3.2, 2.65, -6.2]} s={[4.1, 1.05]} text="~9M" bg="#2e0d18" fg="#ff8a9a" size={120} frame="#e5233a" />
  <Sign p={[-3.2, 1.7, -5.7]} s={[3.4, 0.8]} text="ACCOUNTS" bg="#2456c8" fg="#ffffff" size={62} frame="#2456c8" />
  <Sign p={[3.2, 1.05, -5.7]} s={[3.4, 0.8]} text="CLAIMED" bg="#e5233a" fg="#ffffff" size={62} frame="#e5233a" />
  <Person p={[0, 0, -2.2]} h={4.1} look={critic} f={f} pose={{ mood: "worry", arms: "point", armK: 0.9, armR: [0.9, 0.6], lookX: 0.5 }} />
  <Crowd t={t} />
  {t < 37.2 ? <TopBoard k={bK} bg="#2e0d18" frame="#e5233a" lines={[{ t: "BUT HERE'S THE TWIST", s: 84, c: "#ffffff" }, { t: "70 MILLION ACCOUNTS EXIST", s: 56, c: "#ff8a9a" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#2e0d18" frame="#e5233a" lines={[{ t: "ONLY ~9M CLAIMED", s: 96, c: "#ff8a9a" }, { t: "MOST SIT UNTOUCHED", s: 60, c: "#ffffff" }]} /> : null}
</>); };
const S7 = ({ t, f }: Ctx) => { const bK = seg(t, 39.95, 40.5, Easing.out(Easing.back(1.7))); const sK = seg(t, 43.5, 44.05, Easing.out(Easing.back(1.7))); const gate = seg(t, 44.4, 45.8); return (<>
  <Cam t={t} keys={camA(39.71, 46.76)} impacts={[[40.1, 0.08], [43.7, 0.1]]} /><Lights warm="#ffe9c9" />
  <Cinema wall="#241a3e" glow="#ffd36a" t={t} />
  {/* Dell vault vs claim gate */}
  <group position={[-3.6, 0, -5.8]}><Box p={[0,3.5,0]} s={[5.8,7.0,1.4]} color="#123a5e" line={2} />
    <Ball p={[0,4.7,0.78]} r={1.35} s={[1,1,0.4]} color="#ffd36a" />
    <Sign p={[0,4.7,1.45]} s={[2.4,1.2]} text="$" bg="#ffd36a" fg="#7a4a00" size={150} frame="#ffd36a" />
    <Sign p={[0,2.35,0.78]} s={[5.0,1.15]} text="$6.25B DELL" bg="#123a5e" fg="#8ae8ff" size={84} frame="#8ae8ff" />
    <Sign p={[0,1.05,0.78]} s={[5.0,0.9]} text="PAID EITHER WAY" bg="#123a5e" fg="#ffffff" size={56} frame="#123a5e" /></group>
  <group position={[3.6, 0, -5.8]}>
    {[-1.9,1.9].map((x,i)=><Cyl key={i} p={[x,3.3,0]} rt={0.28} h={6.6} color="#ffd36a" line={1} />)}
    <Box p={[0,6.75,0]} s={[4.6,0.55,0.6]} color="#ffd36a" line={1} />
    <Box p={[lerp(-2.6,0,gate),3.1,0.3]} s={[0.35,6.0,0.35]} color="#e5233a" line={1} />
    <Box p={[lerp(2.6,0,gate),3.1,0.3]} s={[0.35,6.0,0.35]} color="#e5233a" line={1} />
    <Sign p={[0,5.35,0.45]} s={[4.3,1.05]} text="CLAIM FIRST" bg="#2e0d18" fg="#ff8a9a" size={78} frame="#e5233a" />
    <Sign p={[0,1.35,0.45]} s={[4.3,1.0]} text="MUSK SHARES" bg="#101828" fg="#ffffff" size={70} frame="#ffd36a" /></group>
  <Crowd t={t} />
  {t < 43.5 ? <TopBoard k={bK} bg="#12081f" frame="#8ae8ff" lines={[{ t: "DELL: $6.25 BILLION", s: 88, c: "#8ae8ff" }, { t: "INVESTED EITHER WAY", s: 58, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#12081f" frame="#e5233a" lines={[{ t: "MUSK: CLAIM FIRST", s: 96, c: "#ff8a9a" }, { t: "OR THE SHARES DON'T ARRIVE", s: 52, c: "#ffffff" }]} /> : null}
</>); };
const S8 = ({ t, f }: Ctx) => { const bK = seg(t, 47.0, 47.55, Easing.out(Easing.back(1.7))); const sK = seg(t, 53.6, 54.15, Easing.out(Easing.back(1.7))); const rise = seg(t, 47.2, 54.5); return (<>
  <Cam t={t} keys={camC(46.76, 55.69)} impacts={[[47.1, 0.09], [53.9, 0.11]]} /><Lights warm="#c9d9ff" />
  <Cinema wall="#0d1b3e" glow="#ffd36a" t={t} />
  <group position={[0, lerp(-2.3, -0.15, rise), 0]}><Rocket t={t} sc={0.95} /></group>
  {[-4.8,4.8].map((x,i)=><group key={i} position={[x,0,-3.2]}><Box p={[0,2.6,0]} s={[2.2,5.2,0.5]} color="#101828" line={1} />
    <Sign p={[0,3.9,0.32]} s={[2.0,1.5]} text="EVERY" bg="#101828" fg="#8ae8ff" size={64} frame="#8ae8ff" />
    <Sign p={[0,2.15,0.32]} s={[2.0,1.5]} text="MONTH" bg="#101828" fg="#ffd36a" size={64} frame="#ffd36a" /></group>)}
  <Crowd t={t} />
  {t < 53.6 ? <TopBoard k={bK} bg="#0d1b3e" frame="#8ae8ff" lines={[{ t: "MORE EVERY MONTH", s: 96, c: "#8ae8ff" }, { t: "AS FAMILIES SIGN UP", s: 60, c: "#ffffff" }]} /> : null}
  {sK > 0.02 ? <TopBoard k={sK} bg="#0d1b3e" frame="#ffd36a" lines={[{ t: "COULD TOP $20 BILLION", s: 84, c: "#ffd36a" }, { t: "IF EVERY ACCOUNT IS CLAIMED", s: 52, c: "#ffffff" }]} /> : null}
</>); };
const S9 = ({ t, f }: Ctx) => { const bK = seg(t, 55.95, 56.5, Easing.out(Easing.back(1.7))); const qK = seg(t, 58.4, 58.95, Easing.out(Easing.back(1.7))); const brandK = seg(t, 63.4, 63.95, Easing.out(Easing.back(1.7))); return (<>
  <Cam t={t} keys={camA(55.69, 64.74)} impacts={[[56.1, 0.1], [58.7, 0.09]]} /><Lights warm="#ffe9c9" />
  <Cinema wall="#0d1b3e" glow="#ffd36a" t={t} /><group position={[0,-1.15,0]}><Rocket t={t} sc={0.85} /></group>
  <Person p={[-4.7, 0, -2.4]} h={4.4} look={usher} f={f} pose={{ mood: "happy", arms: "point", armK: 0.85, armR: [0.9, 0.5], lookX: 0.4 }} /><Person p={[4.7, 0, -2.4]} h={4.4} look={fan2} f={f} pose={{ mood: "worry", arms: "down", nerv: 0.25, lookX: -0.4 }} />
  <Crowd t={t} />
  {t < 58.4 ? <TopBoard k={bK} bg="#0d1b3e" frame="#ffd36a" lines={[{ t: "$13B+ DEPOSITED", s: 104, c: "#ffd36a" }, { t: "ALREADY — AND CLIMBING", s: 58, c: "#ffffff" }]} /> : null}
  {qK > 0.02 && t < 63.4 ? <TopBoard k={qK} bg="#0d1b3e" frame="#8ae8ff" lines={[{ t: "HEAD START — OR", s: 92, c: "#8ae8ff" }, { t: "HEADLINE GIFT NEVER CLAIMED?", s: 60, c: "#ffffff" }]} /> : null}
  {brandK > 0.02 ? <group position={[0, 9.6, -9.6]} scale={[brandK, brandK, 1]}><Sign p={[0, 0, 0]} s={[8.6, 0.95]} text="THE DAILY TOON NEWS" bg="#0d1b3e" fg="#ffd36a" size={100} frame="#7a4a8c" /></group> : null}
</>); };
const CUTS = [0, 9.27, 15.13, 20.58, 27.56, 33.32, 39.71, 46.76, 55.69, 64.74];
export const TdnV114: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("mix.wav")} />
      <Scene first start={CUTS[0]} end={CUTS[1]} bg="#0a142e">{(c) => <S1 {...c} />}</Scene>
      <Scene start={CUTS[1]} end={CUTS[2]} bg="#0d1b3e" trans="zoom">{(c) => <S2 {...c} />}</Scene>
      <Scene start={CUTS[2]} end={CUTS[3]} bg="#261a08" trans="flash">{(c) => <S3 {...c} />}</Scene>
      <Scene start={CUTS[3]} end={CUTS[4]} bg="#0a2026" trans="whip">{(c) => <S4 {...c} />}</Scene>
      <Scene start={CUTS[4]} end={CUTS[5]} bg="#200d1c" trans="zoom">{(c) => <S5 {...c} />}</Scene>
      <Scene start={CUTS[5]} end={CUTS[6]} bg="#200d16" trans="flash">{(c) => <S6 {...c} />}</Scene>
      <Scene start={CUTS[6]} end={CUTS[7]} bg="#180f30" trans="whip">{(c) => <S7 {...c} />}</Scene>
      <Scene start={CUTS[7]} end={CUTS[8]} bg="#0a142e" trans="zoom">{(c) => <S8 {...c} />}</Scene>
      <Scene start={CUTS[8]} end={CUTS[9]} bg="#0a142e" trans="flash">{(c) => <S9 {...c} />}</Scene>
      <Grade t={t} shaft={false} tint="rgba(138,232,255,.05)" />
      <Captions />
    </AbsoluteFill>
  );
};
