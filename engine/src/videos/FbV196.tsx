// FB #196 - 136 Fields: Claude's Hidden Module Could Report Your PC (30 Dec 2026 slot FB 18:00)
// Umber Finch: encrypted device check in Claude Desktop, offline run 153 queries / 136-field report
// (capability, not proof every field collected from every user). Anthropic: fraud-prevention test
// 15-27 Dec, <10% Free/Pro/Max/Ultra desktop, never Team/Enterprise, chats/documents/typing never
// read, test off, data being deleted, module removed v20.3155.2 28 Dec, similar mobile code stopping.
// "Spyware" is critics' label only. Generic laptop/bird/shield/phone, no logo/likeness.
// 720x1280 30fps, 1003 frames, 33.43s.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, Easing, Audio, staticFile } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Box, Cyl, Ball, CanvasPlane } from "../style/toon";
import { Look } from "../style/puppet";
import { Person, Lights, Grade, Sign, seg, lerp, clamp, V3 } from "../style/kit";
import { Floor, Glow } from "../style/props";
import { Cam, Key, SpotCone } from "../style/extra";
import { Captions } from "../Main";
const FPS = 30, LEAD = 6, TAIL = 8;
type Ctx = { t: number; f: number };
type Trans = "ghost" | "zoom" | "flash" | "whip";
const user: Look = { skin: "#c98a5a", body: "#b3541e", outfit: "shirt", shirt: "#b3541e", hair: "short", hairColor: "#2a1a12", shoe: "#14141c" };
const researcher: Look = { skin: "#8a5a3a", body: "#123a7a", outfit: "shirt", shirt: "#123a7a", hair: "short", hairColor: "#14141c", shoe: "#14141c" };
const exec: Look = { skin: "#e8b08a", body: "#3a3a44", outfit: "shirt", shirt: "#3a3a44", hair: "short", hairColor: "#14141c", shoe: "#14141c" };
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
    for (const l of lines) { let s = l.s ?? 92; c.font = `900 ${s}px Inter, Arial`; const tw = c.measureText(l.t).width; if (tw > W - 48) { s = Math.floor(s * (W - 48) / tw); c.font = `900 ${s}px Inter, Arial`; } c.fillStyle = l.c ?? "#f5f7fa"; c.fillText(l.t, W / 2, y + (l.s ?? 92) / 2); y += l.s ?? 92; }
  }} />
);



/* Server-room backdrop: floor, racks with blinking lights, back wall (fg/mg/bg) */
const Lab: React.FC<{ t: number; wall?: string }> = ({ t, wall = "#0a1428" }) => (<>
  <Floor kind="tile" a="#141c2e" b="#0e1626" unit={2.0} w={60} d={52} />
  <Box p={[0,11.8,-14.5]} s={[36,4.4,0.4]} color={wall} line={0} />
  {[-10.5,10.5].map((x,i)=>(<group key={i}>
    <Box p={[x,4.4,-10.5]} s={[4.6,8.8,1.6]} color="#16264d" line={2} />
    {[1.4,2.8,4.2,5.6,7.0].map((y,j)=>(<group key={j}>
      <Box p={[x,y,-9.65]} s={[3.9,1.05,0.1]} color={["#1e3560","#243c6a","#1a2f56"][(j+i)%3]} line={0} />
      {[-1.4,-0.5,0.4,1.3].map((dx,k)=><Ball key={k} p={[x+dx,y,-9.55]} r={0.13} color={Math.sin(t*3+j*1.7+k*2.1+i)>0?"#3aff8a":"#ffb02e"} />)}
    </group>))}
    <Box p={[x,9.15,-10.5]} s={[5.2,0.55,1.9]} color="#c9a227" line={2} />
  </group>))}
  {[-8,8].map((x,i)=><group key={i}><SpotCone p={[x,12.8,-8]} h={11} r={4.2} color="#cfe4ff" o={0.09} /><Glow p={[x,12.7,-8]} r={1.5} color="#cfe4ff" o={0.4} /></group>)}
</>);
/* Hero: giant laptop, screen = device report with field rows */
const Laptop: React.FC<{ p: V3; s?: number; title: string; rows: string[]; accent?: string }> = ({ p, s = 1, title, rows, accent = "#ffb02e" }) => (
  <group position={p} scale={[s,s,s]}>
    <Box p={[0,3.55,-0.55]} s={[8.4,5.9,0.42]} color="#1a2233" line={2} />
    <CanvasPlane p={[0,3.55,-0.3]} s={[7.7,5.25]} px={[900,614]} draw={(c,W,H)=>{
      c.fillStyle="#0a1220"; c.fillRect(0,0,W,H);
      c.fillStyle=accent; c.fillRect(0,0,W,86);
      c.fillStyle="#101828"; c.textAlign="center"; c.textBaseline="middle"; c.font="900 54px Inter, Arial"; c.fillText(title,W/2,46);
      c.textAlign="left";
      rows.forEach((r,i)=>{ const y=150+i*88; c.fillStyle=i%2?"#12203c":"#0e1a30"; c.fillRect(36,y-36,W-72,72);
        c.fillStyle="#3aff8a"; c.beginPath(); c.arc(84,y,15,0,7); c.fill();
        c.fillStyle="#f5f7fa"; c.font="900 46px Inter, Arial"; c.fillText(r,126,y+2); });
    }} />
    <Box p={[0,0.42,0.9]} s={[8.8,0.5,3.6]} color="#24344d" line={2} />
    {[-3.6,-2.7,-1.8,-0.9,0,0.9,1.8,2.7,3.6].map((x,i)=><Box key={i} p={[x,0.72,0.55]} s={[0.72,0.12,0.72]} color="#3a4a66" line={0} />)}
    {[-2.7,-1.8,-0.9,0,0.9,1.8,2.7].map((x,i)=><Box key={i} p={[x,0.72,1.5]} s={[0.72,0.12,0.72]} color="#2c3a52" line={0} />)}
    <Box p={[0,0.72,2.35]} s={[3.4,0.12,0.6]} color="#141c2e" line={1} />
  </group>
);
/* Hero: umber finch (small brown bird) perched on encrypted vault file */
const Finch: React.FC<{ p: V3; s?: number; bob?: number }> = ({ p, s = 1, bob = 0 }) => (
  <group position={[p[0],p[1]+bob,p[2]]} scale={[s,s,s]}>
    <Ball p={[0,0,0]} r={1.05} color="#8a5a2e" s={[1.15,0.95,0.9]} />
    <Ball p={[0.28,-0.32,0.62]} r={0.72} color="#e8cfa8" s={[1,0.9,0.7]} />
    <Ball p={[1.05,0.72,0.25]} r={0.62} color="#6e4420" />
    <Cyl p={[1.78,0.62,0.42]} rt={0.02} rb={0.24} h={0.72} color="#ffb02e" line={1} rot={[0,0,-Math.PI/2]} />
    <Ball p={[1.28,0.92,0.78]} r={0.13} color="#14141c" />
    <Box p={[-0.35,0.28,0.78]} s={[1.5,0.85,0.16]} color="#5a3a1a" rot={[0,0,0.5]} line={1} />
    <Box p={[-1.55,-0.35,0]} s={[1.35,0.42,0.5]} color="#4a2f14" rot={[0,0,0.45]} line={1} />
    {[-0.35,0.35].map((x,i)=><Cyl key={i} p={[x,-1.15,0.3]} rt={0.07} h={0.65} color="#ffb02e" line={0} />)}
  </group>
);
const Vault: React.FC<{ p: V3; s?: number; label: string }> = ({ p, s = 1, label }) => (
  <group position={p} scale={[s,s,s]}>
    <Box p={[0,1.7,0]} s={[5.6,3.4,2.4]} color="#2a1f3d" line={2} />
    <Box p={[0,3.62,0]} s={[6.1,0.5,2.8]} color="#7a4a8c" line={2} />
    <Cyl p={[0,1.5,1.28]} rt={1.05} h={0.28} color="#c9a227" line={2} rot={[Math.PI/2,0,0]} />
    <Ball p={[0,1.5,1.48]} r={0.3} color="#14141c" />
    <Box p={[0,1.0,1.48]} s={[0.3,0.75,0.1]} color="#14141c" line={0} />
    <CanvasPlane p={[0,2.98,1.26]} s={[4.9,0.8]} px={[900,148]} draw={(c,W,H)=>{c.textAlign="center";c.textBaseline="middle";c.fillStyle="#ffd36a";let fs=92;c.font=`900 ${fs}px Inter, Arial`;const tw=c.measureText(label).width;if(tw>W-24){fs=Math.floor(fs*(W-24)/tw);c.font=`900 ${fs}px Inter, Arial`;}c.fillText(label,W/2,H/2+3);}} />
  </group>
);
/* Hero: security shield */
const Shield: React.FC<{ p: V3; s?: number; label: string; tint?: string }> = ({ p, s = 1, label, tint = "#0e7a4a" }) => (
  <group position={p} scale={[s,s,s]}>
    <Box p={[0,2.6,0]} s={[4.6,4.2,0.55]} color={tint} line={2} />
    <Box p={[0,0.35,0]} s={[3.1,1.7,0.55]} color={tint} rot={[0,0,Math.PI/4]} line={2} />
    <Box p={[0,4.95,0]} s={[5.1,0.6,0.8]} color="#c9a227" line={2} />
    <CanvasPlane p={[0,3.1,0.34]} s={[4.1,1.7]} px={[760,316]} draw={(c,W,H)=>{c.textAlign="center";c.textBaseline="middle";c.fillStyle="#f5f7fa";let fs=118;c.font=`900 ${fs}px Inter, Arial`;const tw=c.measureText(label).width;if(tw>W-30){fs=Math.floor(fs*(W-30)/tw);c.font=`900 ${fs}px Inter, Arial`;}c.fillText(label,W/2,H/2);}} />
    <CanvasPlane p={[0,1.65,0.34]} s={[1.7,1.4]} px={[340,280]} draw={(c,W,H)=>{c.strokeStyle="#3aff8a";c.lineWidth=52;c.lineCap="round";c.beginPath();c.moveTo(60,150);c.lineTo(140,228);c.lineTo(292,52);c.stroke();}} />
  </group>
);
/* Hero: keyboard + mouse with event counter */
const Keys: React.FC<{ p: V3; s?: number; count: string }> = ({ p, s = 1, count }) => (
  <group position={p} scale={[s,s,s]}>
    <Box p={[-0.7,0.55,0]} s={[8.2,0.65,3.1]} color="#1a2233" line={2} />
    {[0,1,2].map((r)=>(<group key={r}>{[-4.1,-3.2,-2.3,-1.4,-0.5,0.4,1.3,2.2].map((x,i)=><Box key={i} p={[x,0.98,-0.95+r*0.95]} s={[0.76,0.2,0.76]} color={["#3a4a66","#24344d","#4a5a7a"][(i+r)%3]} line={0} />)}</group>))}
    <Box p={[-1.4,0.98,1.15]} s={[3.6,0.2,0.6]} color="#5a6a8a" line={0} />
    <Ball p={[4.35,0.75,0.35]} r={1.05} color="#7a4a8c" s={[0.85,0.62,1.25]} />
    <Box p={[4.35,1.32,-0.35]} s={[0.16,0.16,0.85]} color="#ffd36a" line={0} />
    <CanvasPlane p={[0.4,3.1,-0.6]} s={[6.8,1.65]} px={[1024,250]} frame="#ffb02e" draw={(c,W,H)=>{c.fillStyle="#140f08";c.fillRect(0,0,W,H);c.textAlign="center";c.textBaseline="middle";c.fillStyle="#ffd36a";c.font="900 104px Inter, Arial";c.fillText(count,W/2,H/2+4);}} />
  </group>
);
/* Hero: phone with similar-code warning */
const Phone: React.FC<{ p: V3; s?: number; label: string }> = ({ p, s = 1, label }) => (
  <group position={p} scale={[s,s,s]}>
    <Box p={[0,3.1,0]} s={[3.5,6.6,0.42]} color="#1a2233" line={2} />
    <CanvasPlane p={[0,3.25,0.26]} s={[3.05,5.9]} px={[560,1084]} draw={(c,W,H)=>{
      c.fillStyle="#0a1220"; c.fillRect(0,0,W,H);
      c.fillStyle="#ffb02e"; c.fillRect(0,0,W,150);
      c.fillStyle="#101828"; c.textAlign="center"; c.textBaseline="middle"; c.font="900 72px Inter, Arial"; c.fillText("MOBILE",W/2,78);
      c.fillStyle="#f5f7fa"; c.font="900 92px Inter, Arial";
      label.split(" ").forEach((w,i)=>c.fillText(w,W/2,330+i*128));
      c.strokeStyle="#ff4a4a"; c.lineWidth=34; c.beginPath(); c.arc(W/2,H-215,128,0,7); c.stroke();
      c.beginPath(); c.moveTo(W/2-92,H-307); c.lineTo(W/2+92,H-123); c.stroke();
    }} />
    <Ball p={[0,0.28,0.26]} r={0.22} color="#3a4a66" />
  </group>
);
/* S1 0-4.71 HOOK 136 FIELDS / CLAUDE */
const K1: Key[] = [{ t: 0, pos: [2.0,5.0,14.8], look: [0,5.4,-6], fov: 60 }, { t: 4.71, pos: [-1.2,4.7,12.8], look: [0,5.4,-6], fov: 57 }];
const S1 = ({ t, f }: Ctx) => (<>
  <Cam t={t} keys={K1} impacts={[[0.08,0.07],[1.5,0.07],[3.0,0.07]]} /><Lights warm="#ffe9c4" /><Lab t={t} />
  <Laptop p={[0,0.35,-6.6]} s={1.02} title="DEVICE REPORT" rows={["HARDWARE ID: ...","TPM KEY: ...","DEFENDER: ...","PORTS: ...","PROXY: ..."]} />
  <Finch p={[3.9,7.6,-5.6]} s={0.85} bob={Math.sin(t*4)*0.12} />
  <Person p={[-3.9,0,-2.9]} h={4.9} look={user} f={f} pose={{ mood:"worry", arms:"head", lookX:0.4, nerv:0.4 }} />
  <Glow p={[0,4.4,-6.2]} r={5.4} color="#ffb02e" o={0.24} />
  <Board p={[0,12.9,-10.6]} w={13.8} bg="#140f08" frame="#ffb02e" lines={[{t:"136 FIELDS",s:128,c:"#ffd36a"},{t:"CLAUDE'S HIDDEN MODULE?",s:72,c:"#f5f7fa"}]} />
</>);
/* S2 4.71-8.95 Umber Finch encrypted, unlocked only by Anthropic servers */
const K2: Key[] = [{ t: 4.71, pos: [-2.2,5.2,14.8], look: [0,5.4,-6], fov: 60 }, { t: 8.95, pos: [0.6,4.8,12.6], look: [0,5.4,-6], fov: 57 }];
const S2 = ({ t, f }: Ctx) => {
  const bK = seg(t, 7.5, 7.95, Easing.out(Easing.back(1.6)));
  return (<>
    <Cam t={t} keys={K2} impacts={[[5.2,0.06],[6.4,0.07],[8.0,0.06]]} /><Lights warm="#e8dcff" /><Lab t={t} wall="#140a28" />
    <Vault p={[0,0.3,-6.4]} s={1.08} label="umber-finch.bin" />
    <Finch p={[0,5.6,-5.9]} s={1.0} bob={Math.sin(t*4.4)*0.14} />
    <Person p={[-3.9,0,-2.9]} h={4.9} look={researcher} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.85, armR:[1,0.35], lookX:0.4 }} />
    <Person p={[3.9,0,-2.9]} h={4.9} look={user} f={f} pose={{ mood:"worry", arms:"head", lookX:-0.4, nerv:0.35 }} />
    <Glow p={[0,4.6,-6.0]} r={5.2} color="#b48ae8" o={0.26} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#140a28" frame="#b48ae8" lines={[{t:"\"UMBER FINCH\"",s:112,c:"#f5f7fa"},{t:"ENCRYPTED DEVICE CHECK",s:72,c:"#ffd36a"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.8,1.15]} text="UNLOCKED ONLY BY ANTHROPIC SERVERS" bg="#140a28" fg="#f5f7fa" size={112} frame="#b48ae8" /></group>:null}
  </>);
};
/* S3 8.95-14.06 PAYOFF 153 queries: hardware IDs, TPM, Defender, BitLocker */
const K3: Key[] = [{ t: 8.95, pos: [2.2,5.2,14.8], look: [0,5.0,-6], fov: 60 }, { t: 14.06, pos: [-0.8,4.8,12.4], look: [0,5.0,-6], fov: 56 }];
const S3 = ({ t, f }: Ctx) => {
  const bK = seg(t, 12.7, 13.15, Easing.out(Easing.back(1.6)));
  return (<>
    <Cam t={t} keys={K3} impacts={[[9.6,0.07],[11.2,0.07],[13.0,0.06]]} /><Lights warm="#ffe9c4" /><Lab t={t} />
    <Laptop p={[-1.25,0.35,-6.8]} s={0.9} title="153 QUERIES" rows={["HARDWARE IDs","TPM KEYS","DEFENDER STATUS","BITLOCKER","SECURE BOOT"]} accent="#3aff8a" />
    <Shield p={[4.15,0.6,-5.6]} s={0.7} label="DEFENDER" />
    <Person p={[-4.25,0,-2.6]} h={4.6} look={researcher} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.85, armR:[1,0.3], lookX:0.4 }} />
    <Glow p={[0,4.4,-6.4]} r={5.4} color="#3aff8a" o={0.2} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#08140c" frame="#3aff8a" lines={[{t:"153 SYSTEM QUERIES",s:98,c:"#f5f7fa"},{t:"RUN OFFLINE BY RESEARCHERS",s:66,c:"#ffd36a"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.4,1.15]} text="CAPABILITY, NOT PROOF OF COLLECTION" bg="#08140c" fg="#ffd36a" size={108} frame="#3aff8a" /></group>:null}
  </>);
};
/* S4 14.06-19.19 ports, VM, proxy, keyboard/mouse counts, not keys */
const K4: Key[] = [{ t: 14.06, pos: [-1.6,5.0,13.6], look: [0,5.2,-6], fov: 58 }, { t: 19.19, pos: [0.4,4.8,12.2], look: [0,5.2,-6], fov: 56 }];
const S4 = ({ t, f }: Ctx) => {
  const bK = seg(t, 18.3, 18.75, Easing.out(Easing.back(1.6)));
  return (<>
    <Cam t={t} keys={K4} impacts={[[14.5,0.07],[16.0,0.06],[17.8,0.06]]} /><Lights warm="#fff2d0" /><Lab t={t} wall="#0d1a12" />
    <Keys p={[0,1.5,-6.2]} s={1.05} count="EVENTS / 5 SEC" />
    <Laptop p={[0,4.6,-9.2]} s={0.72} title="LISTENING PORTS" rows={["VIRTUAL MACHINE?","PROXY / VPN?","REMOTE ACCESS?"]} accent="#8ae8ff" />
    <Person p={[-4.0,0,-2.8]} h={4.9} look={user} f={f} pose={{ mood:"worry", arms:"head", lookX:0.4, nerv:0.4 }} />
    <Person p={[4.0,0,-2.8]} h={4.9} look={researcher} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.8, armR:[-1,0.3], lookX:-0.4 }} />
    <Glow p={[0,4.6,-6.0]} r={5.4} color="#ffd36a" o={0.22} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#140f08" frame="#ffd36a" lines={[{t:"PORTS · VM · PROXY",s:104,c:"#f5f7fa"},{t:"KEYBOARD + MOUSE COUNTS",s:78,c:"#ffd36a"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[11.6,1.15]} text="COUNTS ONLY, NOT THE KEYS" bg="#140f08" fg="#3aff8a" size={124} frame="#ffd36a" /></group>:null}
  </>);
};
/* S5 19.19-25.98 Anthropic: fraud test 15-27 Dec, <10%, never Team/Enterprise */
const K5: Key[] = [{ t: 19.19, pos: [2.0,5.2,14.8], look: [0,5.4,-6], fov: 60 }, { t: 25.98, pos: [-0.8,4.8,12.4], look: [0,5.4,-6], fov: 56 }];
const S5 = ({ t, f }: Ctx) => {
  const bK = seg(t, 24.3, 24.75, Easing.out(Easing.back(1.6)));
  return (<>
    <Cam t={t} keys={K5} impacts={[[19.8,0.06],[22.0,0.06],[24.6,0.07]]} /><Lights warm="#ffe9c4" /><Lab t={t} />
    <Laptop p={[0,0.35,-6.6]} s={1.0} title="FRAUD-PREVENTION TEST" rows={["15-27 DECEMBER","UNDER 10% PERSONAL","FREE / PRO / MAX / ULTRA","TEAM: NEVER","ENTERPRISE: NEVER"]} accent="#8ae8ff" />
    <Person p={[-3.9,0,-2.9]} h={4.9} look={exec} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.85, armR:[1,0.35], lookX:0.4 }} />
    <Person p={[3.9,0,-2.9]} h={4.9} look={user} f={f} pose={{ mood:"worry", arms:"head", lookX:-0.4, nerv:0.3 }} />
    <Glow p={[0,4.4,-6.2]} r={5.4} color="#8ae8ff" o={0.22} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#0a1428" frame="#8ae8ff" lines={[{t:"ANTHROPIC: FRAUD TEST",s:100,c:"#f5f7fa"},{t:"15-27 DEC · UNDER 10%",s:84,c:"#ffd36a"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.2,1.15]} text="NEVER TEAM OR ENTERPRISE" bg="#0a1428" fg="#f5f7fa" size={124} frame="#8ae8ff" /></group>:null}
  </>);
};
/* S6 25.98-33.43 chats never read, test off, data deleted, removed 28 Dec, mobile stopping */
const K6: Key[] = [{ t: 25.98, pos: [0,5.2,14.8], look: [0,5.4,-6], fov: 60 }, { t: 33.43, pos: [0,4.8,12.4], look: [0,5.4,-6], fov: 56 }];
const S6 = ({ t, f }: Ctx) => {
  const bK = seg(t, 30.4, 30.85, Easing.out(Easing.back(1.6)));
  const brandK = seg(t, 32.3, 32.7, Easing.out(Easing.back(1.6)));
  return (<>
    <Cam t={t} keys={K6} impacts={[[26.5,0.06],[28.8,0.06],[31.8,0.06]]} /><Lights warm="#fff2d0" /><Lab t={t} wall="#0d1a12" />
    <Shield p={[-2.85,0.5,-6.2]} s={0.8} label="TEST OFF" tint="#123a7a" />
    <Phone p={[3.05,0.3,-6.0]} s={0.8} label="SIMILAR CODE STOPPING" />
    <Finch p={[-3.7,7.75,-6.2]} s={0.72} bob={Math.sin(t*4)*0.12} />
    <Person p={[-4.25,0,-2.6]} h={4.6} look={exec} f={f} pose={{ mood:"deadpan", arms:"point", armK:0.8, armR:[1,0.35], lookX:0.4 }} />
    <Person p={[4.25,0,-2.6]} h={4.6} look={user} f={f} pose={{ mood:"deadpan", arms:"head", lookX:-0.4 }} />
    <Glow p={[0,4.4,-6.2]} r={5.4} color="#3aff8a" o={0.22} />
    <Board p={[0,12.9,-10.6]} w={13.8} bg="#08140c" frame="#3aff8a" lines={[{t:"CHATS NEVER READ, IT SAYS",s:82,c:"#f5f7fa"},{t:"TEST OFF · DATA DELETING",s:84,c:"#ffd36a"}]} />
    {bK>0.02?<group position={[0,9.55,-7.2]} scale={[bK,bK,1]}><Sign p={[0,0,0]} s={[12.8,1.15]} text="MODULE REMOVED 28 DECEMBER" bg="#08140c" fg="#f5f7fa" size={120} frame="#3aff8a" /></group>:null}
    {brandK>0.02?<group position={[0,8.15,-6.4]} scale={[brandK,brandK,1]}><Sign p={[0,0,0]} s={[8.6,0.95]} text="THE DAILY TOON NEWS" bg="#12081f" fg="#ffd36a" size={120} frame="#7a4a8c" /></group>:null}
  </>);
};
const CUTS = [0, 4.71, 8.95, 14.06, 19.19, 25.98, 33.43];
export const FbV196: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (<AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("mix.wav")} />
    <Scene first start={CUTS[0]} end={CUTS[1]} bg="#140f08">{(c) => <S1 {...c} />}</Scene>
    <Scene start={CUTS[1]} end={CUTS[2]} bg="#140a28" trans="ghost">{(c) => <S2 {...c} />}</Scene>
    <Scene start={CUTS[2]} end={CUTS[3]} bg="#08140c" trans="zoom">{(c) => <S3 {...c} />}</Scene>
    <Scene start={CUTS[3]} end={CUTS[4]} bg="#140f08" trans="ghost">{(c) => <S4 {...c} />}</Scene>
    <Scene start={CUTS[4]} end={CUTS[5]} bg="#0a1428" trans="zoom">{(c) => <S5 {...c} />}</Scene>
    <Scene start={CUTS[5]} end={CUTS[6]} bg="#08140c" trans="ghost">{(c) => <S6 {...c} />}</Scene>
    <Grade t={t} shaft={false} tint="rgba(255,176,46,.05)" />
    <Captions />
  </AbsoluteFill>);
};
