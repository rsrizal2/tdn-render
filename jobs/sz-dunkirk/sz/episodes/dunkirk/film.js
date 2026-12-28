// Dunkirk — 338,226 trapped, the little ships, May-June 1940. Segment Zero big-war special (verdict test, NOT uploaded).
// One acted moment per sentence, keyed to word indices. Script/timeline are ESTIMATED placeholders (19 lines);
// when the real VO lands, replace timeline.json only: beats key to line ends L.TLE(n), word beats via L.T(L.LINE(n)+k).
// Beach queues + East Mole, one hero little boat (same boat frame 0 and finale), fishing boat / yacht / lifeboat,
// destroyer offshore, pocket map + Dynamo boards, exact counters, RAF vs Luftwaffe (no gore, no swastika).
import * as THREE from 'three';
import * as L from './core/layout.js';
import { place, seg, ss } from './core/cam.js';
import * as R6 from './cast/figure.js';
import { CAST_MILITARY as MIL, vary, exOf } from './cast/costumes_military.js';
import { CAST_CIVIL as CIV } from './cast/costumes_civil.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const lerp=(a,b,u)=>a+(b-a)*u, clamp01=u=>Math.max(0,Math.min(1,u));
const W=(line,k=0)=>L.T(L.LINE(line)+k); // start time of word k in line (1-based) — retime word beats here
let seed=2605; const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
export async function build(ctx){
const mat=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.94,...o});
const basic=(c,o={})=>new THREE.MeshBasicMaterial({color:c,...o});
function put(p,m,x=0,y=0,z=0,sh=true){m.position.set(x,y,z);m.castShadow=sh;m.receiveShadow=true;p.add(m);return m;}
const box=(p,w,h,d,m,x,y,z)=>put(p,new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m),x,y,z);
const sph=(p,r,m,x,y,z,w=12,h=9)=>put(p,new THREE.Mesh(new THREE.SphereGeometry(r,w,h),m),x,y,z);
const cyl=(p,r0,r1,h,m,x,y,z,n=12)=>put(p,new THREE.Mesh(new THREE.CylinderGeometry(r0,r1,h,n),m),x,y,z);
const cone=(p,r,h,m,x,y,z,n=7)=>put(p,new THREE.Mesh(new THREE.ConeGeometry(r,h,n),m),x,y,z);
// procedural canvas textures — clean Segment-Zero surfaces, no flat slabs
function procTex(w,h,draw,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;
 draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
 t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t;}
const sandTex=procTex(1024,512,(g,w,h)=>{g.fillStyle='#e6cd96';g.fillRect(0,0,w,h);
 for(let i=0;i<2600;i++){g.fillStyle=`rgba(${150+rnd()*80|0},${115+rnd()*60|0},60,${.06+rnd()*.14})`;
  g.fillRect(rnd()*w,rnd()*h,2+rnd()*5,2);}
 for(let i=0;i<70;i++){g.strokeStyle=`rgba(170,135,80,${.12+rnd()*.18})`;g.lineWidth=2+rnd()*3;
  const y=rnd()*h;g.beginPath();g.moveTo(0,y);g.quadraticCurveTo(w/2,y-14+rnd()*28,w,y);g.stroke();}
 for(let i=0;i<160;i++){g.fillStyle=`rgba(255,250,235,${.15+rnd()*.3})`;
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,3+rnd()*8,1.5+rnd()*3,0,0,7);g.fill();}},5,3);
const seaTex=procTex(1024,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);
 gr.addColorStop(0,'#2a7ba3');gr.addColorStop(1,'#175a80');g.fillStyle=gr;g.fillRect(0,0,w,h);
 for(let i=0;i<280;i++){const y=rnd()*h,x=rnd()*w,l=30+rnd()*150;
  g.strokeStyle=`rgba(${160+rnd()*70|0},${215+rnd()*35|0},242,${.05+rnd()*.16})`;g.lineWidth=1+rnd()*2.5;
  g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l/2,y-4-rnd()*7,x+l,y);g.stroke();}
 for(let i=0;i<130;i++){g.fillStyle=`rgba(240,250,255,${.1+rnd()*.25})`;
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,4+rnd()*16,1.5+rnd()*3,0,0,7);g.fill();}},6,3);
const plankTex=(base,line)=>procTex(512,256,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);
 for(let y=0;y<h;y+=36){g.fillStyle=line;g.fillRect(0,y,w,3);}
 for(let i=0;i<500;i++){g.fillStyle=`rgba(60,40,20,${.04+rnd()*.1})`;g.fillRect(rnd()*w,rnd()*h,16+rnd()*60,2);}},2,1);
const hullTex=(base,line)=>procTex(1024,256,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);
 for(let y=0;y<h;y+=42){g.fillStyle=line;g.fillRect(0,y,w,3);}
 for(let x=0;x<w;x+=86){g.fillStyle=line;g.fillRect(x,0,3,h);}
 for(let x=44;x<w;x+=86)for(const y of[64,148]){g.fillStyle='#141a20';g.beginPath();g.arc(x,y,11,0,7);g.fill();
  g.strokeStyle='rgba(230,235,240,.5)';g.lineWidth=3;g.stroke();}
 const gr=g.createLinearGradient(0,h*.72,0,h);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(8,18,24,.55)');
 g.fillStyle=gr;g.fillRect(0,h*.72,w,h*.28);},2,1);
const glowTex=procTex(256,256,(g,w,h)=>{const gr=g.createRadialGradient(128,128,4,128,128,128);
 gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.35,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');
 g.fillStyle=gr;g.fillRect(0,0,w,h);});
const seaM=mat(0xffffff,{map:seaTex,roughness:.32,metalness:.08}),foamM=basic(0xf4fbff);
const sandM=mat(0xffffff,{map:sandTex,roughness:1}),wetM=mat(0xc9ab74,{roughness:.55});
const grassM=mat(0x5d7d3c,{flatShading:true}),steelM=mat(0x6b7682,{metalness:.62,roughness:.38});
const darkM=mat(0x272c33,{metalness:.35,roughness:.6}),creamM=mat(0xf2ead8),redM=mat(0xc0272d);
const timberM=mat(0xffffff,{map:plankTex('#7a5636','rgba(40,26,14,.55)')});
const deckM=mat(0xffffff,{map:plankTex('#9a7c52','rgba(50,36,18,.5)'),roughness:.85});
const glassM=mat(0x5f93a8,{metalness:.1,roughness:.12,transparent:true,opacity:.85});
const navyHull=mat(0xffffff,{map:hullTex('#54626e','rgba(22,30,38,.55)'),metalness:.3,roughness:.55});
const hemi=new THREE.HemisphereLight(0xbfe0ff,0x8a7648,.55);ctx.scene.add(hemi);
const rim=new THREE.DirectionalLight(0xffd9a8,1.15);rim.position.set(-14,9,-18);ctx.scene.add(rim);
function textPlate(txt,w,h,bg,fg,size=92){
 const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*h/w);
 const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,c.width,c.height);
 g.strokeStyle=fg;g.lineWidth=12;g.strokeRect(9,9,c.width-18,c.height-18);
 g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';
 g.font=`900 ${size}px Montserrat, sans-serif`;g.fillText(txt,c.width/2,c.height/2+4);
 const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
 return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:tex,roughness:.85,side:THREE.DoubleSide}));
}
function flagUK(w=1.7,h=1.05){
 const c=document.createElement('canvas');c.width=512;c.height=320;const g=c.getContext('2d');
 g.fillStyle='#1c3f8c';g.fillRect(0,0,512,320);
 g.strokeStyle='#f2ead8';g.lineWidth=64;
 g.beginPath();g.moveTo(0,0);g.lineTo(512,320);g.moveTo(512,0);g.lineTo(0,320);g.stroke();
 g.strokeStyle='#c0272d';g.lineWidth=22;
 g.beginPath();g.moveTo(0,0);g.lineTo(512,320);g.moveTo(512,0);g.lineTo(0,320);g.stroke();
 g.fillStyle='#f2ead8';g.fillRect(206,0,100,320);g.fillRect(0,110,512,100);
 g.fillStyle='#c0272d';g.fillRect(226,0,60,320);g.fillRect(0,130,512,60);
 const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h,8,1),new THREE.MeshStandardMaterial({map:tex,roughness:.9,side:THREE.DoubleSide}));
 m.castShadow=true;return m;
}
function flagPole(poleH=4.1,fw=1.95){
 const g=new THREE.Group();ctx.scene.add(g);
 cyl(g,.035,.05,poleH,timberM,0,poleH/2,0,8);sph(g,.09,basic(0xffd27a),0,poleH+.05,0,10,8);
 const f=flagUK(fw,fw*.62);f.position.set(fw/2+.04,poleH-fw*.36,0);g.add(f);
 g.userData={flag:f,poleH,fw};return g;
}
const waveFlag=(g,t,ph=0)=>{const f=g.userData.flag;
 f.rotation.y=Math.sin(t*5.2+ph)*.34;f.rotation.z=Math.sin(t*3.7+ph)*.06;};
// BEACH: sand foreground, sea + horizon, town headland left, dunes, beach dressing (3 depth layers in every shot)
const BEACH=new THREE.Group();ctx.scene.add(BEACH);const waveCaps=[],foamLines=[];
{
 const sea=put(BEACH,new THREE.Mesh(new THREE.PlaneGeometry(140,34),seaM),0,-.32,-18.2,false);
 sea.rotation.x=-Math.PI/2;
 const sand=put(BEACH,new THREE.Mesh(new THREE.PlaneGeometry(70,11),sandM),0,0,4.1,false);
 sand.rotation.x=-Math.PI/2;
 const wet=put(BEACH,new THREE.Mesh(new THREE.PlaneGeometry(70,2.2),wetM),0,.012,-.9,false);
 wet.rotation.x=-Math.PI/2;
 for(let i=0;i<46;i++){const w=sph(BEACH,.55,mat(i%2?0x2a7ba3:0x3a94b8,{flatShading:true}),
  -24+rnd()*48,-.5,-3-rnd()*14,9,6);
  w.scale.set(2.6+rnd()*2.6,.5,.95);w.userData={ph:rnd()*6.28,x:w.position.x};waveCaps.push(w);}
 for(let i=0;i<5;i++){const f=box(BEACH,60,.04,.15,basic(0xf4fbff,{transparent:true,opacity:.4}),0,-.14,-1.7-i*1.5);f.castShadow=false;
  f.userData={ph:i/5};foamLines.push(f);}
 // Dunkirk town headland, far left: gabled blocks + church spire (backdrop layer)
 const townM=[0xd8c8a8,0xc4a888,0xe2d4b8,0xb89878].map(c=>mat(c));
 for(let i=0;i<7;i++){const x=-10.8+i*1.25,h=1.15+rnd()*1.05;
  box(BEACH,1.1,h,1.0,townM[i%4],x,h/2-.2,-11.5-rnd()*1.2);
  const rf=cone(BEACH,.85,.7,mat(0x6e4a3a,{flatShading:true}),x,h+.12,-11.5,4);rf.rotation.y=Math.PI/4;rf.scale.z=.8;}
 box(BEACH,.75,2.7,.75,townM[2],-7.6,1.15,-12);
 cone(BEACH,.55,1.4,mat(0x3e4a52,{flatShading:true}),-7.6,3.15,-12,4).rotation.y=Math.PI/4;
 const sign=textPlate('DUNKIRK',2.9,.68,'#2e3a34','#ffd27a',200);put(BEACH,sign,-4.35,.85,-4.6);
 for(const sx of[-5.5,-3.2])cyl(BEACH,.06,.08,1.0,timberM,sx,.4,-4.7,8);
 // dunes + grass tufts framing foreground corners, sandbags, crates, barrels, lifebelt post
 for(const[dx,dz,s]of[[-4.6,3.4,1.5],[4.8,3.6,1.7],[-5.4,.6,1.1],[5.6,.2,1.2]]){
  const d=sph(BEACH,1,sandM,dx,-.55*s,dz,14,9);d.scale.set(1.9*s,.85*s,1.15*s);
  for(let i=0;i<9;i++){const gx=dx+(rnd()-.5)*2.4*s,gz=dz+(rnd()-.5)*1.1;
   const tuft=cone(BEACH,.09,.62,grassM,gx,.32,gz,5);tuft.rotation.z=(rnd()-.5)*.6;}}
 for(const[cx,cz]of[[-3.3,2.5],[3.45,2.7],[-4.1,-.4]]){
  box(BEACH,.85,.65,.65,timberM,cx,.33,cz);
  cyl(BEACH,.28,.28,.75,mat(0x4a5d3a),cx+.8,.38,cz+.15,12);}
 for(let i=0;i<6;i++){const b=sph(BEACH,.34,mat(0x8a7a52),-3.9+(i%3)*.62,.22+(i>2?.42:0),1.15,10,7);
  b.scale.set(1.25,.62,.8);}
 const ring=put(BEACH,new THREE.Mesh(new THREE.TorusGeometry(.4,.13,8,24),creamM),-3.15,1.05,1.7);
 const ring2=put(BEACH,new THREE.Mesh(new THREE.TorusGeometry(.4,.14,8,24),redM),-3.15,1.05,1.68);ring2.scale.set(1,1,.6);
 cyl(BEACH,.05,.07,1.15,timberM,-3.15,.55,1.62,8);
 for(let i=0;i<9;i++){const p=box(BEACH,1.15,.06,.3,timberM,-2.9+i*.3,.04,4.7-i*.6);p.rotation.y=.5;}
 for(const tx of[-3.4,3.6])for(let i=0;i<7;i++){
  const tr=box(BEACH,.34,.02,1.15,mat(0xb08d58),tx+(i%2?.28:-.28),.015,4.4-i*.95);tr.rotation.y=.12;}
 for(const[px,pz,pr]of[[-2.7,2.9,.45],[2.9,3.3,.5],[.4,4.9,.6],[-4.2,.9,.4]]){
  const pd=cyl(BEACH,pr,pr,.025,mat(0x9db8bd,{roughness:.2,metalness:.05}),px,.02,pz,20);pd.scale.z=.55;pd.castShadow=false;}
 for(const[px,pz]of[[-3.7,3.9],[3.9,2.0]]){
  const coil=put(BEACH,new THREE.Mesh(new THREE.TorusGeometry(.34,.11,8,22),mat(0xc9b083)),px,.1,pz);
  coil.rotation.x=Math.PI/2;}
}
function setBeach(t){
 waveCaps.forEach(w=>{w.position.x=w.userData.x+Math.sin(t*.7+w.userData.ph)*.9;
  w.position.y=-.5+Math.sin(t*1.5+w.userData.ph)*.1;});
 foamLines.forEach(f=>{const u=(t*.13+f.userData.ph)%1;f.position.z=-1.6-u*6.5;f.scale.x=.8+u*.3;});
}
// EAST MOLE: long pier running diagonally into the sea on frame right
const MOLE=new THREE.Group();ctx.scene.add(MOLE);
const molePoint=s=>[1.5+s*1.05,.82,1.55-s*9.4];
{
 const deck=box(MOLE,1.25,.34,10.6,deckM,2.07,.62,-3.15);deck.rotation.y=-.13;
 const edge=box(MOLE,1.35,.16,10.6,timberM,2.07,.4,-3.15);edge.rotation.y=-.13;
 for(let i=0;i<9;i++){const s=i/8,[mx,,mz]=molePoint(s);
  for(const off of[-.5,.5])cyl(MOLE,.09,.11,1.5,timberM,mx+off,.05,mz,8);
  cyl(MOLE,.03,.03,.62,steelM,mx-.56,1.1,mz,6);}
 const rail=box(MOLE,.05,.05,10.4,steelM,1.53,1.42,-3.15);rail.rotation.y=-.13;
 for(const s of[.25,.6,.95]){const[mx,,mz]=molePoint(s);
  cyl(MOLE,.04,.06,1.9,darkM,mx+.52,1.75,mz,8);
  sph(MOLE,.13,basic(0xffd98a),mx+.52,2.78,mz,10,8);}
 const sign=textPlate('EAST MOLE',1.85,.46,'#2e3a34','#ffd27a',170);
 put(MOLE,sign,1.28,1.58,.8);sign.rotation.y=.3;
}
// LITTLE BOATS: hero rowboat (white/red, the twist object) + fishing boat, yacht, lifeboat, plain rowboats
function boatHull(len,wid,hullM,trimM){
 const g=new THREE.Group();
 const hs=new THREE.Shape(),L2=len/2;
 hs.moveTo(-L2,.32);hs.lineTo(-L2+.12,.78);hs.lineTo(L2-.75,.78);
 hs.quadraticCurveTo(L2+.25,.72,L2+.45,.3);hs.quadraticCurveTo(L2-.1,.02,L2-1.0,0);
 hs.lineTo(-L2+.55,0);hs.quadraticCurveTo(-L2,.05,-L2,.32);
 const geo=new THREE.ExtrudeGeometry(hs,{depth:wid,bevelEnabled:true,bevelThickness:.13,bevelSize:.11,bevelSegments:2,curveSegments:10});
 geo.translate(0,0,-wid/2);put(g,new THREE.Mesh(geo,hullM),0,0,0);
 for(const sgn of[1,-1])box(g,len*.9,.1,.14,trimM,-.05,.8,sgn*(wid/2+.03)); // gunwale rails, open interior
 box(g,.16,.1,wid+.1,trimM,-len/2+.14,.8,0);box(g,.5,.1,wid*.55,trimM,len/2-.28,.8,0);
 box(g,len*.8,.06,wid-.18,deckM,-.12,.34,0); // floorboards
 for(const bx of[-len*.3,0,len*.3])box(g,.34,.09,wid-.1,deckM,bx,.58,0); // benches
 return g;
}
function littleBoat(kind){
 const g=new THREE.Group();ctx.scene.add(g);
 let oars=[];
 if(kind==='hero'){
  g.add(boatHull(3.5,1.15,mat(0xffffff,{map:plankTex('#274b63','rgba(8,20,32,.55)')}),creamM));
  box(g,3.0,.16,1.32,redM,-.1,.18,0); // red waterline stripe
  box(g,2.9,.13,.05,creamM,-.12,.62,.72); // cream sheer stripe, reads on camera side
  const plate=textPlate('LITTLE SHIP',1.7,.42,'#f2ead8','#274b63',190);put(g,plate,-.15,.42,.75);
  cyl(g,.035,.05,1.7,timberM,-1.45,1.55,0,8);
  const f=flagUK(.95,.6);f.position.set(-.95,2.05,0);g.add(f);g.userData.flag=f;
  sph(g,.3,creamM,1.15,.72,-.3,12,8).scale.set(1.3,.5,.8); // coiled rope / sack
  cyl(g,.17,.2,.42,mat(0x4a5d3a),-1.15,.6,.32,10); // fuel can
 }else if(kind==='fishing'){
  g.add(boatHull(4.1,1.35,mat(0xffffff,{map:plankTex('#2e5d6e','rgba(10,30,40,.5)')}),timberM));
  box(g,1.15,.85,1.0,creamM,-.85,1.2,0);box(g,1.3,.12,1.15,mat(0x6e4a34),-.85,1.68,0);
  box(g,.7,.45,.06,glassM,-.85,1.35,.52);
  cyl(g,.04,.06,2.9,timberM,.65,2.1,0,8);
  const boom=cyl(g,.03,.04,2.0,timberM,-.15,2.5,0,7);boom.rotation.z=1.15;
  for(let i=0;i<4;i++)sph(g,.17,redM,1.25,.78,-.35+i*.24,10,8); // net floats
  box(g,.7,.5,.7,timberM,1.35,.85,.15);
 }else if(kind==='yacht'){
  g.add(boatHull(3.9,1.05,mat(0xf6f2e8,{roughness:.5}),mat(0x274b63)));
  box(g,1.5,.34,.8,creamM,-.3,.95,0);
  cyl(g,.035,.05,3.5,timberM,.55,2.5,0,8);
  const sailSh=new THREE.Shape();sailSh.moveTo(0,0);sailSh.lineTo(0,2.95);sailSh.quadraticCurveTo(-1.05,1.55,-1.85,.18);sailSh.closePath();
  const sail=put(g,new THREE.Mesh(new THREE.ShapeGeometry(sailSh,10),
   mat(0xfdf8ec,{side:THREE.DoubleSide,roughness:.9})),.5,1.05,0);
  const jibSh=new THREE.Shape();jibSh.moveTo(0,0);jibSh.lineTo(0,2.5);jibSh.lineTo(1.45,.1);jibSh.closePath();
  put(g,new THREE.Mesh(new THREE.ShapeGeometry(jibSh,8),mat(0xf3ead2,{side:THREE.DoubleSide,roughness:.9})),.62,1.05,0);
  const boom=cyl(g,.03,.04,2.1,timberM,-.5,1.1,0,7);boom.rotation.z=Math.PI/2;
  const f=flagUK(.8,.5);f.position.set(.95,4.0,0);g.add(f);g.userData.flag=f;
 }else if(kind==='lifeboat'){
  g.add(boatHull(3.8,1.3,mat(0xe8e2d2),mat(0xd8622a)));
  box(g,3.1,.2,1.42,mat(0xd8622a),-.1,.42,0);
  for(const ax of[-1.2,-.4,.4,1.2]){const arc=put(g,new THREE.Mesh(new THREE.TorusGeometry(.62,.05,8,18,Math.PI),steelM),ax,.82,0);
   arc.rotation.y=Math.PI/2;}
  const ring=put(g,new THREE.Mesh(new THREE.TorusGeometry(.32,.11,8,22),creamM),-1.55,1.0,.55);
  const ring2=put(g,new THREE.Mesh(new THREE.TorusGeometry(.32,.12,8,22),redM),-1.55,1.0,.53);ring2.scale.set(1,1,.6);
 }else{
  const cols={row1:0x7a5636,row2:0x3d5a78,row3:0x5d6e46};
  g.add(boatHull(3.3,1.1,mat(0xffffff,{map:plankTex('#'+(cols[kind]||0x7a5636).toString(16).padStart(6,'0'),'rgba(30,20,10,.5)')}),timberM));
  cyl(g,.035,.05,1.5,timberM,-1.3,1.4,0,8);
 }
 for(const sgn of[1,-1]){ // oars on pivots, rowing animation drives rotation
  const pivot=new THREE.Group();pivot.position.set(-.15,.86,sgn*.62);g.add(pivot);
  const shaft=cyl(pivot,.028,.035,1.9,timberM,0,0,sgn*.95,7);shaft.rotation.x=Math.PI/2;
  box(pivot,.16,.03,.55,deckM,0,0,sgn*1.95);oars.push(pivot);}
 const wake=sph(g,.6,foamM,-2.1,-.12,0,14,8);wake.scale.set(2.6,.14,1.1);wake.castShadow=false;
 wake.material=basic(0xeaf6ff,{transparent:true,opacity:.7});
 const lamp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffc46a,transparent:true,opacity:0,depthWrite:false}));
 lamp.position.set(-1.45,1.95,0);lamp.scale.set(1.5,1.5,1);g.add(lamp);
 g.userData={...g.userData,oars,lamp};
 return g;
}
const heroBoat=littleBoat('hero');
const fleet=[littleBoat('fishing'),littleBoat('yacht'),littleBoat('lifeboat'),
 littleBoat('row1'),littleBoat('row2'),littleBoat('row3')];
function placeBoat(g,x,y,z,ry,t,row=0,lampOn=0,sc=1){
 g.visible=true;g.scale.setScalar(sc);g.position.set(x,y+Math.sin(t*1.5+x*1.7)*.055,z);
 g.rotation.set(Math.sin(t*1.3+x)*.02,ry,Math.sin(t*1.6+x*2)*.028);
 if(g.userData.flag)g.userData.flag.rotation.y=Math.sin(t*5+x)*.32;
 g.userData.oars.forEach((o,i)=>{o.rotation.x=row*Math.sin(t*3.4+i*Math.PI)*.34;
  o.rotation.z=row*Math.cos(t*3.4)*.16;});
 g.userData.lamp.material.opacity=lampOn*.85;
}
// DESTROYER offshore: grey hull, bridge, two funnels, guns, UK flag
const destroyer=new THREE.Group();ctx.scene.add(destroyer);
{
 const hs=new THREE.Shape();
 hs.moveTo(-5.2,.3);hs.lineTo(-5.0,1.25);hs.lineTo(4.2,1.25);hs.quadraticCurveTo(5.8,1.1,6.6,.5);
 hs.quadraticCurveTo(5.4,.08,3.8,0);hs.lineTo(-4.3,0);hs.quadraticCurveTo(-5.15,.05,-5.2,.3);
 const geo=new THREE.ExtrudeGeometry(hs,{depth:1.9,bevelEnabled:true,bevelThickness:.16,bevelSize:.14,bevelSegments:2,curveSegments:12});
 geo.translate(0,0,-.95);put(destroyer,new THREE.Mesh(geo,navyHull),0,0,0);
 box(destroyer,10.2,.18,2.1,mat(0x1e2c38,{metalness:.3,roughness:.5}),.3,.16,0);
 box(destroyer,10.4,.16,2.24,mat(0x46525e,{roughness:.8}),.35,1.32,0);
 box(destroyer,1.9,.85,1.5,steelM,.9,1.82,0);
 box(destroyer,1.6,.7,1.35,steelM,.85,2.55,0);
 box(destroyer,1.72,.36,1.45,glassM,.85,2.98,0);box(destroyer,1.85,.13,1.55,darkM,.85,3.22,0);
 for(const fx of[-.7,-2.3]){cyl(destroyer,.34,.4,1.7,darkM,fx,2.25,0,16);
  cyl(destroyer,.37,.37,.2,mat(0x151a20),fx,3.14,0,16);}
 cyl(destroyer,.04,.06,3.1,darkM,1.9,3.2,0,8);box(destroyer,1.3,.06,.06,darkM,1.9,4.35,0);
 cyl(destroyer,.035,.05,2.3,darkM,-3.6,2.6,0,8);
 for(const gx of[3.9,2.9,-3.9]){cyl(destroyer,.42,.46,.36,steelM,gx,1.58,0,14);
  for(const off of[-.13,.13]){const gun=cyl(destroyer,.035,.045,1.35,darkM,gx+.55,1.86,off,8);
   gun.rotation.z=Math.PI/2-.32;}}
 for(let i=0;i<11;i++)cyl(destroyer,.022,.022,.4,steelM,-4.6+i*.95,1.6,1.06,6);
 box(destroyer,9.6,.045,.045,steelM,.2,1.82,1.06);
 const f=flagUK(1.35,.85);f.position.set(-4.35,3.55,0);destroyer.add(f);destroyer.userData.flag=f;
 const plate=textPlate('HMS DYNAMO',3.1,.62,'#46525e','#ffd27a',170);put(destroyer,plate,-.6,.72,1.12);
 for(const zz of[1.35,-1.35]){const wk=sph(destroyer,.6,foamM,.4,-.1,zz,14,8);
  wk.scale.set(10.5,.15,.8);wk.castShadow=false;wk.material=basic(0xeaf6ff,{transparent:true,opacity:.7});}
 const lamp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffc46a,transparent:true,opacity:0,depthWrite:false}));
 lamp.position.set(.85,3.5,0);lamp.scale.set(2.6,2.6,1);destroyer.add(lamp);destroyer.userData.lamp=lamp;
}
function placeDestroyer(x,y,z,ry,t,s=1,lampOn=0){
 destroyer.visible=true;destroyer.scale.setScalar(s);
 destroyer.position.set(x,y+Math.sin(t*1.1+x)*.06,z);
 destroyer.rotation.set(Math.sin(t+x)*.01,ry,Math.sin(t*1.05+x)*.013);
 destroyer.userData.flag.rotation.y=Math.sin(t*5+x)*.3;
 destroyer.userData.lamp.material.opacity=lampOn*.8;
}
// PLANES: RAF (roundels) vs Luftwaffe (grey-green, yellow nose, black cross — no swastika)
function wingShape(len,chord,sweep=.28){
 const sh=new THREE.Shape();sh.moveTo(chord/2,0);sh.lineTo(chord/2-sweep,len*.82);
 sh.quadraticCurveTo(chord/2-sweep-.08,len,chord*.08,len);
 sh.quadraticCurveTo(-chord*.3,len,-chord/2-sweep*.4,len*.8);sh.lineTo(-chord/2,0);sh.closePath();
 const geo=new THREE.ExtrudeGeometry(sh,{depth:.07,bevelEnabled:true,bevelThickness:.025,bevelSize:.03,bevelSegments:1,curveSegments:10});
 geo.rotateX(-Math.PI/2);return geo;}
function planeMesh(side){
 const g=new THREE.Group();ctx.scene.add(g);
 const bm=mat(side==='raf'?0x5d6e46:0x707a72,{metalness:.34,roughness:.42});
 const bm2=mat(side==='raf'?0x46543a:0x565e58,{metalness:.34,roughness:.46});
 const pts=[];for(const[r,y]of[[.02,-1.65],[.13,-1.45],[.2,-.9],[.27,-.2],[.3,.45],[.29,1.05],[.24,1.5],[.1,1.72]])pts.push(new THREE.Vector2(r,y));
 const fus=put(g,new THREE.Mesh(new THREE.LatheGeometry(pts,20),bm),0,0,0);fus.rotation.z=-Math.PI/2;
 const cowl=cyl(g,.27,.3,.42,side==='raf'?bm2:mat(0xe0a81e,{metalness:.3,roughness:.45}),1.52,0,0,20);cowl.rotation.z=Math.PI/2;
 const hub=cone(g,.11,.34,steelM,1.86,0,0,14);hub.rotation.z=-Math.PI/2;
 const disc=put(g,new THREE.Mesh(new THREE.CircleGeometry(.78,28),
  basic(0x1c222a,{transparent:true,opacity:.16,side:THREE.DoubleSide,depthWrite:false})),1.8,0,0,false);
 disc.rotation.y=Math.PI/2;
 const prop=new THREE.Group();prop.position.set(1.8,0,0);g.add(prop);
 for(let i=0;i<3;i++){const bl=box(prop,.035,.72,.13,darkM,0,.34,0);bl.rotation.x=.5;
  const holder=new THREE.Group();holder.rotation.x=i*2.094;prop.add(holder);holder.add(bl);bl.position.set(0,.34,0);}
 const can=sph(g,.21,glassM,.62,.24,0,18,12);can.scale.set(2.1,.82,.92);
 box(g,.5,.1,.34,bm2,.62,.13,0);
 for(const sgn of[1,-1]){const w=put(g,new THREE.Mesh(wingShape(2.05,1.02),bm),.28,-.1,0);
  w.scale.z=sgn;w.rotation.x=sgn*.045;
  if(side==='raf'){ // concentric roundel on each wing
   for(const[r,c]of[[.34,0x1c3f8c],[.23,0xf2ead8],[.12,0xc0272d]]){
    const d=put(g,new THREE.Mesh(new THREE.CircleGeometry(r,24),basic(c,{side:THREE.DoubleSide})),.12,.02,sgn*1.42,false);
    d.rotation.x=-Math.PI/2;}}
  else{ // plain black cross, two bars
   box(g,.62,.03,.18,basic(0x1c222a),.12,.02,sgn*1.42).castShadow=false;
   box(g,.18,.03,.62,basic(0x1c222a),.12,.025,sgn*1.42).castShadow=false;}}
 const tail=put(g,new THREE.Mesh(wingShape(.82,.52,.12),bm),-1.42,.08,0);
 const tail2=put(g,new THREE.Mesh(wingShape(.82,.52,.12),bm),-1.42,.08,0);tail2.scale.z=-1;
 const finSh=new THREE.Shape();finSh.moveTo(-.34,0);finSh.lineTo(.3,.06);finSh.quadraticCurveTo(.18,.62,-.1,.68);
 finSh.quadraticCurveTo(-.36,.5,-.34,0);
 put(g,new THREE.Mesh(new THREE.ExtrudeGeometry(finSh,{depth:.07,bevelEnabled:true,bevelThickness:.02,bevelSize:.02,bevelSegments:1,curveSegments:8}),bm2),-1.48,.12,-.035);
 if(side==='raf')for(const zz of[.3,-.3])for(const[r,c]of[[.2,0x1c3f8c],[.13,0xf2ead8],[.07,0xc0272d]]){
  const d=put(g,new THREE.Mesh(new THREE.CircleGeometry(r,20),basic(c,{side:THREE.DoubleSide})),-.55,.05,zz,false);}
 g.userData={prop,ph:rnd()*6.28};return g;
}
const rafPlanes=Array.from({length:4},()=>planeMesh('raf'));
const luftPlanes=Array.from({length:4},()=>planeMesh('luft'));
function flyPlane(g,x,y,z,t,pitch=0,yaw=-.5,roll=0){
 g.visible=true;g.position.set(x,y+Math.sin(t*2.1+g.userData.ph)*.09,z);
 g.rotation.set(roll,yaw,pitch+Math.sin(t*1.7+g.userData.ph)*.04);
 g.userData.prop.rotation.x=t*36+g.userData.ph;
}
// ABANDONED EQUIPMENT: empty tank + truck + helmet/rifle stacks on the sand
const EQUIP=new THREE.Group();ctx.scene.add(EQUIP);
function tank(x,z,ry,col=0x5d6e46){
 const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;EQUIP.add(g);
 const bm=mat(col,{metalness:.35,roughness:.55});
 for(const sgn of[1,-1]){box(g,3.1,.72,.55,darkM,0,.42,sgn*.72);
  for(let i=0;i<5;i++){const wh=cyl(g,.3,.3,.14,steelM,-1.2+i*.6,.36,sgn*1.0,14);wh.rotation.x=Math.PI/2;}}
 box(g,3.0,.62,1.5,bm,0,.95,0);
 const nose=box(g,.8,.5,1.4,bm,1.75,.82,0);nose.rotation.z=-.35;
 cyl(g,.62,.7,.55,bm,-.25,1.55,0,16);
 const barrel=cyl(g,.055,.075,1.9,darkM,1.15,1.62,0,10);barrel.rotation.z=Math.PI/2-.06;
 box(g,.5,.3,.6,bm,-1.55,1.15,0);
 const hatch=cyl(g,.3,.3,.07,darkM,-.25,1.9,.25,14);hatch.rotation.z=.9; // open, empty
 return g;
}
function truck(x,z,ry){
 const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;EQUIP.add(g);
 const bm=mat(0x4a5d3a,{metalness:.25,roughness:.6});
 box(g,1.5,1.05,1.35,bm,1.55,.95,0);box(g,.75,.62,1.25,bm,2.45,.72,0);
 box(g,.9,.5,.06,glassM,1.62,1.25,.7);
 const door=box(g,.85,.95,.06,bm,1.5,.92,.95);door.rotation.y=.85; // door hanging open, empty cab
 box(g,2.6,.28,1.5,timberM,-.75,.78,0);
 for(const sx of[-1.95,-1.2,-.45,.3]){const hoop=put(g,new THREE.Mesh(new THREE.TorusGeometry(.78,.045,8,18,Math.PI),steelM),sx,.92,0);
  hoop.rotation.y=Math.PI/2;}
 const canvas=box(g,2.5,.1,1.45,mat(0x6e7a52),-.75,1.72,0);canvas.rotation.z=.05;
 for(const[wx,wz]of[[1.85,.72],[1.85,-.72],[-1.35,.72],[-1.35,-.72]]){
  const wh=cyl(g,.42,.42,.24,darkM,wx,.42,wz,16);wh.rotation.x=Math.PI/2;
  const hub=cyl(g,.17,.17,.27,steelM,wx,.42,wz,12);hub.rotation.x=Math.PI/2;}
 return g;
}
tank(-1.9,-1.5,.35);tank(3.4,-3.4,-.5,0x6e7264);truck(1.6,-1.1,-.28);truck(-4.3,-3.2,.55);
for(let i=0;i<7;i++){const h=sph(EQUIP,.21,mat(0x4a5d3a,{metalness:.4,roughness:.5}),
  -3.4+i*.5,.1,1.9+(i%2)*.35,12,7);h.scale.set(1.15,.55,1.15);} // abandoned helmets row
for(let i=0;i<3;i++){const r=cyl(EQUIP,.025,.035,1.35,timberM,.6+i*.22,.62,2.15,7);
 r.rotation.z=.42-i*.4;r.rotation.x=.18;} // stacked rifles, nobody holding them
// BOARDS: pocket map, Dynamo order, hope board, dynamic counter, final board
function bigBoard(drawFn){
 const g=new THREE.Group();ctx.scene.add(g);
 const c=document.createElement('canvas');c.width=1024;c.height=700;drawFn(c.getContext('2d'));
 const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
 box(g,7.0,4.9,.2,timberM,0,3.0,-.14);
 const face=put(g,new THREE.Mesh(new THREE.PlaneGeometry(6.6,4.5),
  new THREE.MeshStandardMaterial({map:tex,roughness:.85})),0,3.0,0);face.castShadow=false;
 for(const sx of[-2.8,2.8])cyl(g,.1,.13,1.0,timberM,sx,.45,0,8);
 return g;
}
const pocketBoard=bigBoard(g=>{
 g.fillStyle='#14506e';g.fillRect(0,0,1024,700);
 g.fillStyle='#e3c98f';g.beginPath();g.moveTo(0,700);g.lineTo(0,330);
 g.quadraticCurveTo(360,240,620,300);g.quadraticCurveTo(860,350,1024,300);g.lineTo(1024,700);g.closePath();g.fill();
 g.fillStyle='#a8dcff';g.font='900 54px Montserrat, sans-serif';g.textAlign='center';
 g.fillText('THE SEA',512,105);
 g.strokeStyle='#ff5a4e';g.lineWidth=17;
 for(const[x,y]of[[110,640],[300,660],[760,660],[930,620]]){
  g.beginPath();g.moveTo(x,y);g.lineTo(500,385);g.stroke();
  g.fillStyle='#ff5a4e';g.beginPath();g.moveTo(512,368);g.lineTo(468,412);g.lineTo(538,420);g.closePath();g.fill();}
 g.strokeStyle='#c0272d';g.lineWidth=11;g.setLineDash([24,15]);
 g.beginPath();g.ellipse(512,470,215,150,0,0,7);g.stroke();g.setLineDash([]);
 g.fillStyle='#c0272d';g.beginPath();g.arc(512,330,26,0,7);g.fill();
 g.strokeStyle='#ffffff';g.lineWidth=7;g.beginPath();g.arc(512,330,38,0,7);g.stroke();
 g.fillStyle='#2e3a34';g.font='900 76px Montserrat, sans-serif';g.fillText('DUNKIRK',512,268);
 g.fillStyle='#7a2a22';g.font='900 52px Montserrat, sans-serif';g.fillText('THE POCKET',512,640);
});
const dynamoBoard=bigBoard(g=>{
 g.fillStyle='#17324a';g.fillRect(0,0,1024,700);
 g.fillStyle='#ffd27a';g.font='900 62px Montserrat, sans-serif';g.textAlign='center';
 g.fillText('OPERATION',512,130);
 g.font='900 150px Montserrat, sans-serif';g.fillText('DYNAMO',512,300);
 g.fillStyle='#ffffff';g.font='900 84px Montserrat, sans-serif';
 g.fillText('BRING THEM',512,465);g.fillText('HOME',512,575);
 g.fillStyle='#7ee787';g.font='900 46px Montserrat, sans-serif';g.fillText('26 MAY 1940',512,655);
});
const hopeBoard=bigBoard(g=>{
 g.fillStyle='#17324a';g.fillRect(0,0,1024,700);
 g.fillStyle='#a8dcff';g.font='900 58px Montserrat, sans-serif';g.textAlign='center';
 g.fillText('THE HOPE:',512,120);
 g.fillStyle='#ffd27a';g.font='900 190px Montserrat, sans-serif';g.fillText('45,000',512,330);
 g.fillStyle='#ffffff';g.font='900 104px Montserrat, sans-serif';g.fillText('IN 2 DAYS',512,520);
 g.fillStyle='#ffb3a7';g.font='900 46px Montserrat, sans-serif';g.fillText('THAT IS ALL THEY EXPECTED',512,640);
});
const finalBoard=bigBoard(g=>{
 g.fillStyle='#17324a';g.fillRect(0,0,1024,700);
 g.fillStyle='#ffd27a';g.font='900 118px Montserrat, sans-serif';g.textAlign='center';
 g.fillText('THE LITTLE',512,190);g.fillText('SHIPS',512,330);
 g.fillStyle='#ffffff';g.font='900 64px Montserrat, sans-serif';g.fillText('DUNKIRK · 1940',512,465);
 g.strokeStyle='#a8dcff';g.lineWidth=10;
 g.beginPath();g.moveTo(330,560);g.lineTo(694,560);g.lineTo(640,625);g.lineTo(385,625);g.closePath();g.stroke();
 g.beginPath();g.moveTo(512,560);g.lineTo(512,495);g.stroke();
 g.fillStyle='#c0272d';g.fillRect(512,495,74,42);
});
// dynamic counter board (exact numbers, counts up inside its beat)
const counter={g:new THREE.Group(),label:'',value:-1,sub:''};
ctx.scene.add(counter.g);
{
 const c=document.createElement('canvas');c.width=1024;c.height=700;
 counter.canvas=c;counter.tex=new THREE.CanvasTexture(c);counter.tex.colorSpace=THREE.SRGBColorSpace;
 box(counter.g,7.0,4.9,.2,timberM,0,3.0,-.14);
 const face=put(counter.g,new THREE.Mesh(new THREE.PlaneGeometry(6.6,4.5),
  new THREE.MeshStandardMaterial({map:counter.tex,roughness:.85})),0,3.0,0);face.castShadow=false;
 for(const sx of[-2.8,2.8])cyl(counter.g,.1,.13,1.0,timberM,sx,.45,0,8);
}
function setCounter(label,value,sub){
 const v=Math.round(value);
 if(counter.label===label&&counter.value===v&&counter.sub===sub)return;
 counter.label=label;counter.value=v;counter.sub=sub;
 const g=counter.canvas.getContext('2d');
 g.fillStyle='#17324a';g.fillRect(0,0,1024,700);
 g.fillStyle='#a8dcff';g.font='900 62px Montserrat, sans-serif';g.textAlign='center';
 g.fillText(label,512,125);
 g.fillStyle='#ffd27a';g.font=`900 ${v>=100000?168:196}px Montserrat, sans-serif`;
 g.fillText(v.toLocaleString('en-US'),512,365);
 g.fillStyle='#7ee787';g.font='900 72px Montserrat, sans-serif';g.fillText(sub,512,545);
 counter.tex.needsUpdate=true;
}
const flagUKPole=flagPole();
// smoke + spray sprites
const smoke=[];
for(let i=0;i<24;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x454d56,transparent:true,opacity:.4,depthWrite:false}));
 s.position.set(0,-10,0);ctx.scene.add(s);
 s.userData={ph:i/24,dx:(rnd()-.5)*3};smoke.push(s);}
function smokeAt(t,x,y,z,on=true,drift=1.8,wide=1){smoke.forEach(s=>{
 s.visible=on;if(!on)return;const u=(t*.2+s.userData.ph)%1;
 s.position.set(x+s.userData.dx*wide+u*drift,y+u*3.4,z+Math.sin(u*7)*.2);
 const sc=1.1+u*3.6;s.scale.set(sc,sc*.78,1);s.material.opacity=.4*(1-u);s.material.rotation=u*1.2;});}
const spray=[];
for(let i=0;i<30;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xeaf6ff,transparent:true,opacity:.5,depthWrite:false}));
 s.position.set(0,-10,0);ctx.scene.add(s);
 s.userData={a:rnd()*6.28,r:.4+rnd()*2.2,h:.6+rnd()*2.0,ph:rnd()};spray.push(s);}
function sprayBurst(cx,cy,cz,u,spread=1){spray.forEach(s=>{
 const d=s.userData,uu=clamp01(u*1.15-d.ph*.15);s.visible=uu>0&&uu<1;
 s.position.set(cx+Math.cos(d.a)*d.r*uu*spread,cy+d.h*uu*(1.15-uu*.6),cz+Math.sin(d.a)*d.r*uu*.45);
 const sc=.7+uu*2.0;s.scale.set(sc,sc*.75,1);s.material.opacity=.55*(1-uu);});}
// CAST: hero = English boatman (craftsman), soldiers in khaki, civilian crews
const heroDef={...MIL.craftsman,base:'#274b63'};
const hero=R6.make(ctx,heroDef);
const menDefs=[0,1,2,3,4,5,6,7].map(i=>({...vary('soldier_fi',i+1),base:i%2?'#6e6248':'#7d7050'}));
const men=menDefs.map(d=>R6.make(ctx,d));
const civDefs=[{...CIV.gent_flatcap,base:'#5d4a36'},{...CIV.worker_big,base:'#4a5d6e'},
 {...CIV.farmer_sweater,base:'#6e4a34'},{...CIV.engineer_scarf,base:'#3d4a5d'}];
const civs=civDefs.map(d=>R6.make(ctx,d));
const E=(def,name,t,s)=>R6.expr({...exOf(def,name,R6.EX),blink:R6.blink(t,s)});
function standFig(f,def,x,y,z,t,expr='calm',yaw=1.35,hands=null,lean=0,seedN=5,head=null){
 f.mesh.visible=true;let H=R6.stand(f.G,[x,y,z],yaw,t,{seed:seedN});
 H.lean=lean;if(hands)H.hands=hands;if(head)H.head=head;
 f.draw({...H,E:E(def,expr,t,seedN)},{t});}
const heroAt=(x,y,z,t,expr,yaw,hands,lean,head)=>standFig(hero,heroDef,x,y,z,t,expr,yaw,hands,lean,5,head);
function manAt(i,x,y,z,t,expr='calm',yaw=1.35,hands=null,lean=0,head=null){
 standFig(men[i],menDefs[i],x,y,z,t,expr,yaw,hands,lean,i+2,head);}
function civAt(i,x,y,z,t,expr='calm',yaw=1.35,hands=null,lean=0,head=null){
 standFig(civs[i],civDefs[i],x,y,z,t,expr,yaw,hands,lean,i+11,head);}
function walkPath(f,def,from,to,u,t,expr='calm',seedN=5){
 f.mesh.visible=true;
 const dx=to[0]-from[0],dz=to[2]-from[2],dist=Math.hypot(dx,dz)||1;
 const path=q=>V(from[0]+dx/dist*q,from[1]+(to[1]-from[1])*q/dist,from[2]+dz/dist*q);
 let H=R6.walk(f.G,path,u*dist,{stride:.72,lean:.16});
 f.draw({...H,E:E(def,expr,t,seedN)},{t});}
const manWalk=(i,from,to,u,t,expr='effort')=>walkPath(men[i],menDefs[i],from,to,u,t,expr,i+2);
const armsUp=(x,y,z,h=1.84,w=.56)=>({L:{p:V(x+w,y+h,z+.25),kind:'open'},R:{p:V(x-w,y+h,z+.25),kind:'open'}});
const waveHand=(x,y,z,t,ph=0)=>({L:{p:V(x+.55,y+1.86+Math.sin(t*6+ph)*.14,z+.3),kind:'open'},
 R:{p:V(x-.42,y+.85,z+.3),kind:'open'}});
const pointHand=(x,y,z,dx=.85,dy=1.58)=>({L:{p:V(x+dx,y+dy,z+.3),kind:'open'},R:{p:V(x-.42,y+.9,z+.3),kind:'open'}});
const rowHands=(x,y,z,t)=>{const s=Math.sin(t*3.4),c=Math.cos(t*3.4);
 return{L:{p:V(x+.5,y+1.05+s*.22,z+.55+c*.18),kind:'grip'},R:{p:V(x-.5,y+1.05+s*.22,z+.55+c*.18),kind:'grip'}};};
const carryHands=(x,y,z)=>({L:{p:V(x+.34,y+.92,z+.52),kind:'grip'},R:{p:V(x-.34,y+.92,z+.52),kind:'grip'}});
// soldier queues standing in the shallows / on sand, two receding lines (mood: wait | cheer | tired)
function queue(t,mood='wait',n=8){
 for(let i=0;i<n;i++){
  const side=i%2?1:-1,k=Math.floor(i/2);
  const x=side*(1.6+k*.44)+Math.sin(t*1.3+i*2.1)*.03, z=.75-k*.9, y=0;
  if(mood==='cheer'&&i%3!==2)manAt(i,x,y,z,t,i%2?'laugh':'grin',1.35-side*.25,armsUp(x,y,z,1.82,.5),.05);
  else if(mood==='tired')manAt(i,x,y,z,t,'tired',1.35-side*.2,null,.3,{yaw:0,pitch:.45,tilt:0});
  else manAt(i,x,y,z,t,i%3?'calm':'worry',1.35-side*.25,i===1?waveHand(x,y,z,t,1):null,.16,
   {yaw:side*.3,pitch:-.12,tilt:0});
 }
}
function boardScene(board,t,expr='proud'){
 BEACH.visible=true;setBeach(t);board.visible=true;
 board.scale.setScalar(.8);board.position.set(.35,.25,-3.3);board.rotation.y=-.08;
 placeDestroyer(-4.6,-.25,-11.5,-.1,t,.8);
 heroAt(-1.42,0,1.95,t,expr,.9,pointHand(-1.42,0,1.95,1.0),.1,{yaw:.55,pitch:-.1,tilt:0});
 manAt(0,.85,0,1.75,t,'grin',1.45,waveHand(.85,0,1.75,t,1),.06);
 manAt(1,2.0,0,2.2,t,'calm',1.65,null,.14);
}
// BEATS: one per script line (19). cam = [x,y,z, lookX,lookY,lookZ, fov] start -> end (always push + arc, never still).
// ov = [line1, line2, colour1, colour2] big overlay, exact numbers. act(t,u) sets the whole scene for the beat.
const BEATS=[
{line:1,state:'dawn',cam:[.6,2.0,9.6,0,1.7,-2,49],cam2:[-.5,1.8,6.1,0,1.6,-2,49],focus:[0,1.6,0],
 ov:['338,226','TRAPPED','#ffd27a','#ffb3a7'],act:(t,u)=>{
  BEACH.visible=MOLE.visible=true;setBeach(t);
  placeDestroyer(-2.4,-.2,-11.8,-.12,t,.95);
  placeBoat(heroBoat,0,0,1.55,.38,t,0,0,.92); // the little boat, foreground centre, frame 0
  heroAt(-.3,.62,1.95,t,'surprise',1.05,waveHand(-.3,.62,1.95,t,0),.08,{yaw:.3,pitch:-.1,tilt:0});
  queue(t,'wait',8);
  smokeAt(t,-6.2,3.4,-10.8,true,1.6,.9);
 }},
{line:2,state:'grey',cam:[-1.2,2.5,11.0,.1,1.9,-3,49],cam2:[.7,2.3,9.8,0,1.8,-3,49],focus:[0,1.8,-2],
 ov:['MAY 1940','TANKS TO THE SEA','#ffd27a','#ffffff'],act:(t,u)=>{
  BEACH.visible=MOLE.visible=EQUIP.visible=true;setBeach(t);
  placeDestroyer(-3.2,-.25,-12,-.1,t,.85);
  heroAt(-1.5,0,2.1,t,'worry',.9,pointHand(-1.5,0,2.1,-.95,1.5),.14,{yaw:-.55,pitch:.05,tilt:0});
  manAt(0,.5,0,1.9,t,'worry',1.45,null,.24,{yaw:-.4,pitch:.15,tilt:0});
  manWalk(1,[3.4,0,2.6],[.9,0,2.5],u,t,'effort');
  manWalk(2,[-3.6,0,2.8],[-1.2,0,2.6],clamp01(u*1.15),t,'effort');
  smokeAt(t,-5.8,3.2,-10.6,true,1.8,1.1);
 }},
{line:3,state:'grey',cam:[.7,2.0,9.4,0,2.2,-3,48],cam2:[-.6,1.85,8.4,0,2.1,-3,48],focus:[0,2.1,-2],
 ov:['THE POCKET','ONLY DUNKIRK LEFT','#ffb3a7','#ffffff'],act:(t,u)=>boardScene(pocketBoard,t,'worry')},
{line:4,state:'day',cam:[-.7,2.0,9.4,.1,2.2,-3,48],cam2:[.6,1.85,8.4,0,2.1,-3,48],focus:[0,2.1,-2],
 ov:['OPERATION','DYNAMO','#ffd27a','#7ee787'],act:(t,u)=>{
  boardScene(dynamoBoard,t,'proud');
  civAt(0,-2.9,0,2.3,t,'grin',1.1,armsUp(-2.9,0,2.3,1.82,.52),.06);
 }},
{line:5,state:'day',cam:[.6,1.95,9.2,0,2.2,-3,48],cam2:[-.6,1.8,8.2,0,2.1,-3,48],focus:[0,2.1,-2],
 ov:['45,000','IN 2 DAYS','#ffd27a','#ffffff'],act:(t,u)=>{
  boardScene(hopeBoard,t,'surprise');
  manAt(2,-3.0,0,2.35,t,'surprise',1.15,armsUp(-3.0,0,2.35,1.8,.5),.08);
 }},
{line:6,state:'grey',cam:[-.8,2.1,10.2,.1,2.0,-3,49],cam2:[.6,1.95,9.1,0,1.9,-3,49],focus:[0,1.9,-2],
 ov:['DAY ONE','ONLY 7,669','#a8dcff','#ffb3a7'],act:(t,u)=>{
  BEACH.visible=true;setBeach(t);
  counter.g.visible=true;counter.g.scale.setScalar(.8);counter.g.position.set(.55,.25,-3.4);counter.g.rotation.y=-.08;
  setCounter('DAY ONE',7669*ss(clamp01(u*2.6)),'MEN SAVED');
  placeDestroyer(-4.4,-.25,-11.8,-.1,t,.8);
  placeBoat(heroBoat,-2.7,0,-.9,.25,t);
  heroAt(-2.95,.62,-.55,t,'tired',1.1,null,.3,{yaw:.15,pitch:.42,tilt:0});
  queue(t,'tired',6);
 }},
{line:7,state:'day',cam:[1.0,2.4,11.2,0,1.9,-3,49],cam2:[-.7,2.2,10.0,0,1.8,-3,49],focus:[0,1.8,-2],
 ov:['THE CALL','EVERY HARBOUR','#ffd27a','#a8dcff'],act:(t,u)=>{
  BEACH.visible=MOLE.visible=true;setBeach(t);
  flagUKPole.visible=true;flagUKPole.position.set(-3.25,0,1.15);waveFlag(flagUKPole,t,0);
  placeDestroyer(3.4,-.25,-12.2,-.2,t,.85);
  fleet.forEach((b,i)=>{const uu=clamp01(u*1.2-i*.09);
   placeBoat(b,lerp(-8+i*3.1,-4.6+i*1.85,uu),0,lerp(-10.5,-6.4-(i%2)*1.3,uu),.5,t,i%2);});
  placeBoat(heroBoat,0,0,1.35,.3,t,0,0,.92);
  heroAt(-.3,.62,1.75,t,'grin',1.05,armsUp(-.3,.62,1.75,1.86,.56),.06);
  queue(t,'cheer',6);
 }},
{line:8,state:'day',cam:[-1.1,2.3,11.4,.1,1.9,-3,49],cam2:[.7,2.1,10.1,0,1.8,-3,49],focus:[0,1.8,-2],
 ov:['LITTLE SHIPS','ANSWERED','#ffd27a','#7ee787'],act:(t,u)=>{
  BEACH.visible=true;setBeach(t);
  placeDestroyer(-3.6,-.25,-12.4,-.1,t,.8);
  placeBoat(fleet[0],-2.75,0,-.9,.3,t,1);   // fishing boat
  placeBoat(fleet[1],2.25,0,-1.9,-.35,t,0,0,.9); // yacht under sail
  placeBoat(fleet[2],-1.1,0,-4.3,.15,t,1);  // lifeboat
  placeBoat(fleet[3],1.5,0,-4.9,-.2,t,1);
  placeBoat(heroBoat,0,0,1.25,.3,t,1,0,.92);
  heroAt(-.3,.62,1.65,t,'grin',1.05,rowHands(-.3,.62,1.65,t),.22);
  civAt(0,-3.0,.62,-.55,t,'grin',1.2,waveHand(-3.0,.62,-.55,t,2),.08);
  civAt(1,2.05,.62,-1.55,t,'proud',1.5,null,.12);
  civAt(2,-1.3,.62,-3.95,t,'effort',1.3,rowHands(-1.3,.62,-3.95,t),.24);
  manAt(0,-2.0,0,2.1,t,'grin',1.3,armsUp(-2.0,0,2.1,1.82,.5),.06);
  manAt(1,2.05,0,2.2,t,'laugh',1.55,armsUp(2.05,0,2.2,1.84,.52),.06);
 }},
{line:9,state:'day',cam:[.9,2.2,10.8,0,1.85,-3,49],cam2:[-.7,2.0,9.6,0,1.75,-3,49],focus:[0,1.75,-2],
 ov:['FROM THE BEACH','BY LITTLE BOAT','#ffd27a','#a8dcff'],act:(t,u)=>{
  BEACH.visible=MOLE.visible=true;setBeach(t);
  placeDestroyer(2.9,-.2,-11.6,-.18,t,.9);
  const bx=lerp(-.6,1.15,u),bz=lerp(.6,-3.4,u);
  placeBoat(heroBoat,bx,0,bz,lerp(-.1,.85,u),t,1);
  heroAt(bx-.45,.62,bz+.3,t,'effort',1.15,rowHands(bx-.45,.62,bz+.3,t),.26);
  manAt(0,bx+.55,.62,bz-.15,t,'grin',1.4,waveHand(bx+.55,.62,bz-.15,t,1),.06);
  manAt(1,bx+.15,.62,bz+.55,t,'calm',1.5,null,.16);
  placeBoat(fleet[0],-2.9,0,-1.4,.3,t,1);
  civAt(0,-3.15,.62,-1.05,t,'effort',1.2,rowHands(-3.15,.62,-1.05,t),.24);
  queue(t,'wait',4);
  sprayBurst(bx-.8,.05,bz+.6,clamp01((t%.8)/.8),.9);
 }},
{line:10,state:'day',cam:[-1.0,2.5,11.6,.2,2.0,-3,49],cam2:[.7,2.3,10.3,.1,1.9,-3,49],focus:[.1,1.9,-2],
 ov:['OUT TO THE','DESTROYERS','#ffd27a','#a8dcff'],act:(t,u)=>{
  BEACH.visible=true;setBeach(t);
  placeDestroyer(.7,-.15,-6.4,-.14,t,1.02);
  placeBoat(heroBoat,-1.15,0,-2.5,.55,t,1);
  heroAt(-1.55,.62,-2.15,t,'proud',1.0,pointHand(-1.55,.62,-2.15,.95,1.85),.1,{yaw:.5,pitch:-.3,tilt:0});
  manAt(0,-.55,.62,-2.75,t,'grin',1.4,armsUp(-.55,.62,-2.75,1.84,.5),.06);
  manAt(1,1.85,1.45,-4.55,t,'grin',1.5,waveHand(1.85,1.45,-4.55,t,2),.06); // aboard the destroyer
  manAt(2,2.75,1.45,-4.7,t,'calm',1.6,null,.14);
  placeBoat(fleet[2],2.9,0,-2.2,-.4,t,1);
  civAt(2,2.7,.62,-1.85,t,'effort',1.45,rowHands(2.7,.62,-1.85,t),.24);
  sprayBurst(-1.9,.05,-1.9,clamp01((t%.85)/.85),.9);
 }},
{line:11,state:'day',cam:[1.1,2.4,11.2,.3,1.9,-3,49],cam2:[-.5,2.15,9.9,.2,1.8,-3,49],focus:[.2,1.8,-2],
 ov:['EAST MOLE','BOARDING','#ffd27a','#7ee787'],act:(t,u)=>{
  BEACH.visible=MOLE.visible=true;setBeach(t);
  placeDestroyer(1.9,-.15,-9.8,-.3,t,.95);
  for(let i=0;i<6;i++){const s0=.06+i*.15,uu=clamp01(u*.55+s0);
   const a=molePoint(s0),b=molePoint(Math.min(1,s0+.42));
   manWalk(i,a,b,clamp01(u*1.2),t,i%2?'calm':'effort');}
  const hp=molePoint(.32);
  heroAt(hp[0]-.95,0,hp[2]+.6,t,'proud',1.0,pointHand(hp[0]-.95,0,hp[2]+.6,.95,1.7),.1,{yaw:.5,pitch:-.15,tilt:0});
  placeBoat(heroBoat,-1.7,0,-1.2,.35,t,1);
  civAt(1,-1.95,.62,-.85,t,'effort',1.2,rowHands(-1.95,.62,-.85,t),.24);
 }},
{line:12,state:'grey',cam:[-.8,2.2,10.6,.1,2.6,-3,49],cam2:[.7,2.5,9.5,0,2.7,-3,49],focus:[0,2.4,-2],
 ov:['RAF vs','LUFTWAFFE','#a8dcff','#ffb3a7'],act:(t,u)=>{
  BEACH.visible=MOLE.visible=true;setBeach(t);
  placeDestroyer(-3.0,-.25,-12,-.1,t,.85);
  rafPlanes.forEach((p,i)=>{const uu=(t*.3+i/4)%1;
   p.scale.setScalar(.78);flyPlane(p,lerp(-6.5,6.5,uu),4.7+(i%2)*.75,-5.4-(i%2)*1.0,t,0,-.32,-.28);});
  luftPlanes.forEach((p,i)=>{const uu=(t*.26+i/4+.13)%1;
   p.scale.setScalar(.78);flyPlane(p,lerp(6.5,-6.5,uu),5.6+(i%2)*.7,-6.4-(i%2)*.9,t,0,2.82,.3);});
  placeBoat(heroBoat,0,0,1.15,.3,t,1,0,.92);
  heroAt(-.3,.62,1.55,t,'surprise',1.05,pointHand(-.3,.62,1.55,.8,2.0),.1,{yaw:.35,pitch:-.5,tilt:0});
  queue(t,'wait',6);
  sprayBurst(2.3,.05,-2.4,clamp01((t%.75)/.75),1.1);
 }},
{line:13,state:'day',cam:[.8,2.2,10.8,0,2.0,-3,49],cam2:[-.7,2.0,9.6,0,1.9,-3,49],focus:[0,1.9,-2],
 ov:['BIGGEST DAY','68,014','#ffd27a','#7ee787'],act:(t,u)=>{
  BEACH.visible=true;setBeach(t);
  counter.g.visible=true;counter.g.scale.setScalar(.8);counter.g.position.set(.55,.25,-3.4);counter.g.rotation.y=-.08;
  setCounter('31 MAY · BIGGEST DAY',68014*ss(clamp01(u*2.6)),'MEN IN ONE DAY');
  placeDestroyer(-4.4,-.25,-11.8,-.1,t,.8);
  placeBoat(heroBoat,-2.6,0,-.7,.25,t,1);
  heroAt(-2.85,.62,-.35,t,'laugh',1.1,armsUp(-2.85,.62,-.35,1.88,.56),.05);
  placeBoat(fleet[1],3.1,0,-2.6,-.4,t,0);
  queue(t,'cheer',6);
 }},
{line:14,state:'day',cam:[-1.0,2.3,11.2,.1,1.9,-3,49],cam2:[.7,2.1,10.0,0,1.8,-3,49],focus:[0,1.8,-2],
 ov:['DAY AFTER DAY','THEY CAME BACK','#ffd27a','#7ee787'],act:(t,u)=>{
  BEACH.visible=true;setBeach(t);
  placeDestroyer(3.2,-.25,-12.2,-.2,t,.85);
  fleet.forEach((b,i)=>{const ph=(u+i/6)%1;
   placeBoat(b,lerp(-5.2+i*1.9,-3.4+i*1.45,ph),0,lerp(-7.2,-2.2-(i%2)*1.4,ph),.45,t,i%2);});
  const bx=lerp(1.6,-.4,u),bz=lerp(-3.8,.5,u);
  placeBoat(heroBoat,bx,0,bz,lerp(.8,-.1,u),t,1);
  heroAt(bx-.45,.62,bz+.3,t,'effort',1.15,rowHands(bx-.45,.62,bz+.3,t),.26);
  queue(t,'cheer',6);
 }},
{line:15,state:'grey',cam:[.9,2.1,10.6,0,1.85,-3,49],cam2:[-.7,1.95,9.4,0,1.75,-3,49],focus:[0,1.75,-2],
 ov:['LEFT BEHIND','TANKS + TRUCKS','#ffb3a7','#ffffff'],act:(t,u)=>{
  BEACH.visible=EQUIP.visible=true;setBeach(t);
  placeDestroyer(-3.4,-.25,-12,-.1,t,.85);
  placeBoat(heroBoat,2.55,0,-.5,-.35,t,1);
  heroAt(2.2,.62,-.15,t,'proud',1.35,waveHand(2.2,.62,-.15,t,0),.08);
  manWalk(0,[-2.6,0,2.2],[1.2,0,2.0],u,t,'effort');
  carryCrate.visible=true;
  const cx=lerp(-2.6,1.2,u);carryCrate.position.set(cx,.95,2.55);
  manAt(1,-.6,0,1.75,t,'tired',1.3,null,.3,{yaw:.2,pitch:.4,tilt:0});
  manAt(2,.75,0,2.3,t,'calm',1.5,carryHands(.75,0,2.3),.2);
  smokeAt(t,-5.8,3.0,-10.6,true,1.6,.9);
 }},
{line:16,state:'moon',cam:[-.9,2.2,11.0,.1,1.9,-3,49],cam2:[.7,2.0,9.8,0,1.8,-3,49],focus:[0,1.8,-2],
 ov:['LAST NIGHT','LAST SHIPS','#a8dcff','#ffd27a'],act:(t,u)=>{
  BEACH.visible=MOLE.visible=true;setBeach(t);
  placeDestroyer(2.6,-.2,-11.4,-.18,t,.9,1);
  const bx=lerp(-1.4,.9,u),bz=lerp(.4,-3.2,u);
  placeBoat(heroBoat,bx,0,bz,lerp(-.1,.8,u),t,1,1);
  heroAt(bx-.45,.62,bz+.3,t,'calm',1.15,rowHands(bx-.45,.62,bz+.3,t),.24);
  manAt(0,bx+.55,.62,bz-.15,t,'calm',1.4,waveHand(bx+.55,.62,bz-.15,t,2),.08);
  placeBoat(fleet[0],-3.0,0,-2.2,.35,t,1,1);
  placeBoat(fleet[2],3.2,0,-3.4,-.4,t,1,1);
  queue(t,'wait',4);
 }},
{line:17,state:'dawn',cam:[.7,2.15,10.6,0,2.0,-3,49],cam2:[-.7,1.95,9.3,0,1.9,-3,49],focus:[0,1.9,-2],
 ov:['338,226','SAVED','#ffd27a','#7ee787'],act:(t,u)=>{
  BEACH.visible=true;setBeach(t);
  counter.g.visible=true;counter.g.scale.setScalar(.8);counter.g.position.set(.55,.25,-3.4);counter.g.rotation.y=-.08;
  setCounter('IN NINE DAYS',lerp(300000,338226,ss(clamp01(u*2.6))),'MEN SAVED');
  placeDestroyer(-4.4,-.25,-11.8,-.1,t,.8);
  placeBoat(heroBoat,-2.6,0,-.6,.25,t,1);
  const hy=Math.abs(Math.sin(t*4.4))*.1;
  heroAt(-2.85,.62+hy,-.25,t,'laugh',1.1,armsUp(-2.85,.62+hy,-.25,1.9,.58),.05);
  placeBoat(fleet[1],3.2,0,-2.4,-.4,t,0);
  queue(t,'cheer',8);
 }},
{line:18,state:'dawn',cam:[-.6,1.95,9.2,.1,1.75,-2,49],cam2:[.5,1.8,6.5,0,1.65,-2,49],focus:[0,1.65,0],
 ov:['ONE LITTLE BOAT','IMPOSSIBLE','#ffd27a','#7ee787'],act:(t,u)=>{
  BEACH.visible=MOLE.visible=true;setBeach(t);
  flagUKPole.visible=true;flagUKPole.position.set(-3.25,0,1.15);waveFlag(flagUKPole,t,1);
  placeDestroyer(-2.4,-.2,-11.8,-.12,t,.95);
  placeBoat(heroBoat,0,0,1.55,.38,t,0,0,.92); // same little boat as frame 0
  const hy=Math.abs(Math.sin(t*4.4))*.1;
  heroAt(-.3,.62+hy,1.95,t,'laugh',1.05,armsUp(-.3,.62+hy,1.95,1.9,.58),.05);
  queue(t,'cheer',8);
  placeBoat(fleet[0],-3.4,0,-2.6,.35,t,1);
  placeBoat(fleet[1],3.5,0,-3.0,-.4,t,0);
 }},
{line:19,state:'dawn',cam:[.6,2.0,10.2,0,1.9,-3,49],cam2:[-.4,1.85,8.8,0,1.8,-3,49],focus:[0,1.8,-1],
 ov:['DUNKIRK','THE LITTLE SHIPS','#ffd27a','#7ee787'],act:(t,u)=>{
  BEACH.visible=MOLE.visible=true;setBeach(t);
  finalBoard.visible=true;finalBoard.scale.setScalar(.8);finalBoard.position.set(.35,.25,-3.8);finalBoard.rotation.y=-.06;
  placeDestroyer(-4.6,-.25,-12,-.1,t,.8);
  placeBoat(heroBoat,-.95,0,1.85,.3,t,1,0,.92);
  heroAt(-1.3,.62,2.25,t,'proud',1.0,waveHand(-1.3,.62,2.25,t,0),.06);
  manAt(0,1.15,0,1.9,t,'laugh',1.45,armsUp(1.15,0,1.9,1.86,.54),.05);
  manAt(1,2.25,0,2.3,t,'grin',1.65,waveHand(2.25,0,2.3,t,2),.06);
  civAt(0,-2.85,0,2.1,t,'grin',1.2,armsUp(-2.85,0,2.1,1.82,.52),.06);
  placeBoat(fleet[2],3.3,0,-2.2,-.4,t,1);
 }},
];
// carry crate prop (single mesh, repositioned — never allocated per frame)
const carryCrate=box(BEACH,.62,.5,.45,timberM,0,-10,0);carryCrate.visible=false;
const SHOTS=BEATS.map(b=>({t0:b.line===1?0:L.TLE(b.line-1),t1:b.line<L.NLINES?L.TLE(b.line):L.DUR,...b}));
const shotAt=t=>{let s=SHOTS[0];for(const q of SHOTS)if(t>=q.t0)s=q;return s;};
const camAt=t=>{const s=shotAt(t),u=ss(seg(t,s.t0,s.t1));const c=s.cam.map((a,i)=>lerp(a,s.cam2[i],u));c[1]+=.8;c[4]-=.32;return c;};
// OVERLAY: big exact-number titles top of frame (captions 1-2 words come from the engine, band 62-76% kept clear)
const ov=document.createElement('canvas');ov.width=1080;ov.height=1920;
ov.style.cssText='position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:4;pointer-events:none';
document.body.appendChild(ov);const og=ov.getContext('2d');
function overlay(t){
 og.setTransform(1,0,0,1,0,0);og.globalAlpha=1;og.clearRect(0,0,1080,1920);
 const s=shotAt(t),[a,b,c1,c2]=s.ov;
 if(s.state==='moon'){og.fillStyle='rgba(5,11,38,.42)';og.fillRect(0,0,1080,1920);}
 const big=(txt,y,size,col)=>{og.save();og.translate(540,y);
  og.font=`900 ${size}px Montserrat, sans-serif`;og.textAlign='center';og.textBaseline='middle';
  og.lineJoin='round';og.strokeStyle='rgba(8,22,38,.92)';og.lineWidth=size/7;
  og.strokeText(txt,0,0);og.fillStyle=col;og.fillText(txt,0,0);og.restore();};
 big(a,205,a.length>11?104:148,c1);
 big(b,368,b.length>13?86:118,c2);
}
let curState='';
function update(ts,tc){
 const t=tc,s=shotAt(t),cam=camAt(ts);
 if(s.line===1){const sh=Math.sin(t*20)*.03*(1-clamp01(t/2));cam[0]+=sh;cam[1]+=sh*.6;}
 cam[1]+=Math.sin(t*1.9)*.045;cam[0]+=Math.sin(t*1.4+1)*.04; // camera never stands still
 place(ctx,cam);
 if(s.state!==curState){ctx.setState(s.state,false,true);curState=s.state;
  ctx.setShadow({cx:0,cz:0,half:30,dist:130});}
 overlay(t);hemi.intensity=s.state==='moon'?.16:.55;rim.intensity=s.state==='moon'?.22:1.15;
 BEACH.visible=MOLE.visible=EQUIP.visible=false;
 pocketBoard.visible=dynamoBoard.visible=hopeBoard.visible=finalBoard.visible=false;
 counter.g.visible=false;flagUKPole.visible=false;carryCrate.visible=false;
 heroBoat.visible=false;destroyer.visible=false;
 for(const b of fleet)b.visible=false;
 for(const p of[...rafPlanes,...luftPlanes])p.visible=false;
 hero.mesh.visible=true;
 for(const p of[...men,...civs])p.mesh.visible=false;
 spray.forEach(x=>x.visible=false);smokeAt(t,0,-10,0,false);
 s.act(t,ss(seg(t,s.t0,s.t1)));
 ctx.setFocus(V(...s.focus),{range:3.8,max:4});
}
return{dur:L.DUR,camAt,update,
 cuts:SHOTS.slice(1).map(s=>({t:s.t0,why:'new sentence moment'})),
 noDof:[],mbMin:()=>2};
}
