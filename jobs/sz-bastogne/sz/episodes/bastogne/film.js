// Bastogne — 200,000 Attacked. Bastogne Said NUTS. Segment Zero HQ30 big-war special (21 Dec 2026).
// Siege of Bastogne / Battle of the Bulge, 16-26 Dec 1944. Snow Ardennes, pine forest, stone town,
// Sherman vs Tiger/Panther (cross only, NO swastika), 101st trucks, siege ring, demand + NUTS papers,
// C-47 supply drops, Patton corridor. No gore. Camera push+arc, big overlay, hero foreground.
// Kursk — 5 July 1943, Operation Citadel. Segment Zero big-war special (HQ).
// One acted moment per sentence, 20 shots keyed to L.TLE(1..19) + L.DUR, aligned to script.txt.
// Huge detailed tanks centre-frame (green T-34 vs grey Tiger/Panther), golden wheat steppe,
// trenches / mine belts / barbed wire, salient map board, artillery, planes, USSR + German
// (cross only, NO swastika) flags, stylised smoke/fire/dust, no gore. Camera push+arc every shot,
// big overlay text every line, hero figures in the foreground.
import * as THREE from 'three';
import * as L from './core/layout.js';
import { place, seg, ss } from './core/cam.js';
import * as R6 from './cast/figure.js';
import { CAST_MILITARY as MIL, vary, exOf } from './cast/costumes_military.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const lerp=(a,b,u)=>a+(b-a)*u, clamp01=u=>Math.max(0,Math.min(1,u));
let seed=19441222; const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
export async function build(ctx){
const mat=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.94,...o});
const basic=(c,o={})=>new THREE.MeshBasicMaterial({color:c,...o});
function put(p,m,x=0,y=0,z=0,sh=true){m.position.set(x,y,z);m.castShadow=sh;m.receiveShadow=true;p.add(m);return m;}
const box=(p,w,h,d,m,x,y,z)=>put(p,new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m),x,y,z);
const sph=(p,r,m,x,y,z,w=12,h=9)=>put(p,new THREE.Mesh(new THREE.SphereGeometry(r,w,h),m),x,y,z);
const cyl=(p,r0,r1,h,m,x,y,z,n=12)=>put(p,new THREE.Mesh(new THREE.CylinderGeometry(r0,r1,h,n),m),x,y,z);
const cone=(p,r,h,m,x,y,z,n=7)=>put(p,new THREE.Mesh(new THREE.ConeGeometry(r,h,n),m),x,y,z);
// ---- procedural textures: steppe earth, tank armour panels ----
function procTex(w,h,draw,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;
 draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
 t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t;}
const earthTex=procTex(1024,512,(g,w,h)=>{g.fillStyle='#dfe7f2';g.fillRect(0,0,w,h);
 const cols=['#e8eef7','#d3deee','#f2f5fa','#c3d2e6','#e2e9f4','#ccd9ec'];
 for(let i=0;i<260;i++){g.fillStyle=cols[i%cols.length];g.globalAlpha=.25+rnd()*.4;
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,30+rnd()*150,12+rnd()*46,rnd()*.6-.3,0,7);g.fill();}
 g.globalAlpha=1;
 for(let i=0;i<5200;i++){g.strokeStyle=`rgba(150,170,200,${.18+rnd()*.3})`;
  g.lineWidth=1.4;const x=rnd()*w,y=rnd()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+(rnd()-.5)*7,y-7-rnd()*13);g.stroke();}
 for(let i=0;i<700;i++){g.fillStyle=`rgba(110,130,165,${.08+rnd()*.18})`;
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,3+rnd()*16,2+rnd()*5,0,0,7);g.fill();}},7,4);
const armourTex=(base,line,grime)=>procTex(1024,512,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);
 for(let i=0;i<220;i++){g.fillStyle=grime;g.globalAlpha=.05+rnd()*.13;
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,18+rnd()*110,10+rnd()*44,rnd()*.5,0,7);g.fill();}
 g.globalAlpha=1;g.strokeStyle=line;g.lineWidth=4;
 for(let x=0;x<=w;x+=170){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke();}
 for(let y=0;y<=h;y+=128){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke();}
 g.fillStyle='rgba(20,20,16,.65)';
 for(let x=26;x<w;x+=56)for(const y of[26,102,154,230,282,358,410,486]){g.beginPath();g.arc(x,y,5,0,7);g.fill();}
 for(let i=0;i<150;i++){g.strokeStyle=`rgba(30,26,18,${.12+rnd()*.25})`;g.lineWidth=2+rnd()*5;
  const x=rnd()*w,y=rnd()*h*.7;g.beginPath();g.moveTo(x,y);g.lineTo(x+(rnd()-.5)*24,y+34+rnd()*90);g.stroke();}
 const gr=g.createLinearGradient(0,h*.68,0,h);gr.addColorStop(0,'rgba(60,44,22,0)');gr.addColorStop(1,'rgba(60,44,22,.6)');
 g.fillStyle=gr;g.fillRect(0,h*.68,w,h*.32);},1.6,1);
const glowTex=procTex(256,256,(g,w,h)=>{const gr=g.createRadialGradient(128,128,4,128,128,128);
 gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.35,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');
 g.fillStyle=gr;g.fillRect(0,0,w,h);});
const earthM=mat(0xffffff,{map:earthTex,roughness:1});
const suArmour=mat(0xffffff,{map:armourTex('#4c6238','rgba(26,38,20,.55)','#33482a'),metalness:.3,roughness:.55});
const suArmour2=mat(0x43582f,{metalness:.3,roughness:.6});
const deArmour=mat(0xffffff,{map:armourTex('#6d6f6a','rgba(38,40,38,.55)','#4c4e48'),metalness:.34,roughness:.52});
const deArmour2=mat(0x5b5d58,{metalness:.34,roughness:.58});
const steelM=mat(0x6b7682,{metalness:.62,roughness:.38}),darkM=mat(0x272b2a,{metalness:.4,roughness:.55});
const trackM=mat(0x33302c,{metalness:.45,roughness:.7}),wheelSu=mat(0x3d5230,{metalness:.3,roughness:.6});
const wheelDe=mat(0x54554f,{metalness:.35,roughness:.58});
const creamM=mat(0xf2ead8),timberM=mat(0x6e4a2e),timberD=mat(0x4e3420);
const sandbagM=mat(0x9a855c,{roughness:1}),dirtM=mat(0x5d4526,{roughness:1}),dirtD=mat(0x3f2f1a,{roughness:1});
const wheatM=mat(0xc99a3e,{roughness:1}),wheatD=mat(0xa67c2e,{roughness:1});
const grassM=mat(0x5d7a36,{flatShading:true}),concreteM=mat(0x9aa0a2,{roughness:.95});
const glassM=mat(0x5f93a8,{metalness:.1,roughness:.12,transparent:true,opacity:.82});
ctx.scene.add(new THREE.HemisphereLight(0xcfe4ff,0x6a5a34,.55));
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
// flags: USSR red + gold star; German grey + black cross (Balkenkreuz). No swastika anywhere.
function flagMesh(kind,w=1.7,h=1.05){
 const c=document.createElement('canvas');c.width=512;c.height=320;const g=c.getContext('2d');
 if(kind==='us'){for(let i=0;i<7;i++){g.fillStyle=i%2?'#f2ead8':'#b8282e';g.fillRect(0,i*46,512,46);}
  g.fillStyle='#2b3a6e';g.fillRect(0,0,215,185);g.fillStyle='#fff';
  g.font='900 44px Montserrat, sans-serif';g.textAlign='center';
  for(let r=0;r<4;r++)for(let cI=0;cI<5;cI++)g.fillText('★',28+cI*42,48+r*44);
 }else if(kind==='su'){g.fillStyle='#b8282e';g.fillRect(0,0,512,320);
  g.fillStyle='#ffd27a';g.font='900 190px Montserrat, sans-serif';g.textAlign='center';g.textBaseline='middle';
  g.fillText('★',256,168);g.fillRect(0,272,512,14);
 }else{g.fillStyle='#5b5d58';g.fillRect(0,0,512,320);
  g.fillStyle='#f2ead8';g.fillRect(216,34,80,252);g.fillRect(130,120,252,80);
  g.fillStyle='#1c1e1c';g.fillRect(232,50,48,220);g.fillRect(146,136,220,48);}
 const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h,8,1),new THREE.MeshStandardMaterial({map:tex,roughness:.9,side:THREE.DoubleSide}));
 m.castShadow=true;return m;
}
function flagPole(kind,poleH=4.1,fw=1.95){
 const g=new THREE.Group();ctx.scene.add(g);
 cyl(g,.035,.05,poleH,timberM,0,poleH/2,0,8);sph(g,.09,basic(0xffd27a),0,poleH+.05,0,10,8);
 const f=flagMesh(kind,fw,fw*.62);f.position.set(fw/2+.04,poleH-fw*.36,0);g.add(f);
 g.userData={flag:f,poleH,fw};return g;
}
const waveFlag=(g,t,ph=0,droop=0)=>{const f=g.userData.flag;
 f.rotation.y=Math.sin(t*5.2+ph)*.34*(1-droop*.8);
 f.rotation.z=Math.sin(t*3.7+ph)*.06-droop*.5;
 f.position.y=g.userData.poleH-g.userData.fw*.36-droop*1.15;};
const flagSU=flagPole('us'),flagDE=flagPole('de');// ============ ARDENNES SET: snow ground, road, pine forest, Bastogne town, foxholes ============
const STEPPE=new THREE.Group();ctx.scene.add(STEPPE);
const snowM=mat(0xe9eff7,{roughness:1}),snowD=mat(0xc9d6ea,{roughness:1});
const pineM=mat(0x2e4a38,{flatShading:true}),pineD=mat(0x223a2c,{flatShading:true});
{
 const ground=put(STEPPE,new THREE.Mesh(new THREE.PlaneGeometry(150,80),earthM),0,-.02,-16,false);
 ground.rotation.x=-Math.PI/2;
 const road=box(STEPPE,3.0,.05,46,mat(0x8d99ac,{roughness:1}),.4,.01,-16);road.castShadow=false;
 for(const off of[-.9,.9]){const rut=box(STEPPE,.55,.06,46,mat(0x6e7c92,{roughness:1}),.4+off,.015,-16);rut.castShadow=false;}
 for(const[hx,hz,hs]of[[-24,-40,16],[2,-44,20],[27,-40,15]]){
  const hill=sph(STEPPE,1,snowD,hx,-.4,hz,18,10);hill.scale.set(hs,3.0,5.5);}
 // pine forest walls left/right/back
 const pine=(x,z,s=1)=>{cyl(STEPPE,.09*s,.15*s,1.6*s,timberD,x,.8*s,z,6);
  for(let i=0;i<3;i++){const c=cone(STEPPE,(1.25-i*.32)*s,1.9*s,i%2?pineD:pineM,x,(1.9+i*1.05)*s,z,9);
   const cap=cone(STEPPE,(.8-i*.2)*s,.7*s,snowM,x,(2.45+i*1.05)*s,z,9);cap.castShadow=false;}};
 for(let i=0;i<46;i++){const side=i%2?1:-1;
  pine(side*(8.5+rnd()*13),2-rnd()*26,.9+rnd()*.9);}
 for(let i=0;i<30;i++)pine(-26+rnd()*52,-24-rnd()*9,1.0+rnd()*1.0);
 for(let i=0;i<10;i++)pine(-15+rnd()*30,-15-rnd()*6,.7+rnd()*.6);
 // Bastogne town: stone houses with snow roofs + church, centre-back
 const house=(x,z,w,h,ry=0,col=0xd8cdb4)=>{
  const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;STEPPE.add(g);
  box(g,w,h,w*.82,mat(col,{roughness:.95}),0,h/2,0);
  const rf=cone(g,w*.78,h*.52,mat(0x5d4a3a),0,h+h*.26,0,4);rf.rotation.y=Math.PI/4;rf.scale.z=.8;
  const cap=cone(g,w*.8,h*.3,snowM,0,h+h*.4,0,4);cap.rotation.y=Math.PI/4;cap.scale.z=.8;cap.castShadow=false;
  for(const wx of[-w*.26,w*.26])for(const wy of[h*.38,h*.72]){
   const win=box(g,.34,.5,.06,basic(0xffd98a),wx,wy,w*.42);win.castShadow=false;}
  box(g,.55,1.0,.08,timberD,0,.5,w*.42);
  cyl(g,.13,.15,.9,mat(0x8a7a68),w*.3,h+h*.42,0,8);
  return g;};
 house(-4.6,-11.5,2.6,2.4,.12);house(-1.4,-12.6,3.0,2.9,-.06,0xcdbfa6);
 house(2.2,-12.2,2.7,2.5,.08);house(5.2,-11.4,2.4,2.2,-.14,0xd8cdb4);
 house(-7.6,-10.2,2.2,2.0,.3,0xc4b498);house(8.0,-10.4,2.3,2.1,-.28,0xcdbfa6);
 // church with spire
 {const g=new THREE.Group();g.position.set(.4,0,-15.5);STEPPE.add(g);
  box(g,3.4,3.0,5.2,mat(0xcfc2a8),0,1.5,0);
  const rf=cone(g,2.9,1.7,mat(0x4e4238),0,3.85,0,4);rf.rotation.y=Math.PI/4;rf.scale.set(.72,1,1.25);
  box(g,1.5,5.6,1.5,mat(0xd8cdb4),0,2.8,3.1);
  cone(g,1.35,2.6,mat(0x3d4a56),0,6.9,3.1,4).rotation.y=Math.PI/4;
  const win=box(g,.6,1.5,.07,basic(0xa8dcff),0,3.6,3.88);win.castShadow=false;
  box(g,.1,1.0,.1,basic(0xffd27a),0,8.6,3.1);box(g,.6,.1,.1,basic(0xffd27a),0,8.75,3.1);}
 const bastSign=textPlate('BASTOGNE',3.4,.85,'#2e3a34','#ffd27a',190);
 put(STEPPE,bastSign,.4,1.15,-8.9);cyl(STEPPE,.06,.08,1.2,timberD,-1.1,.6,-8.9,7);
 cyl(STEPPE,.06,.08,1.2,timberD,1.9,.6,-8.9,7);
 // foxholes + sandbag line foreground
 for(const[fx,fz]of[[-3.4,-1.6],[-.6,-2.2],[2.4,-1.7],[5.0,-2.4],[-6.0,-2.6]]){
  const pit=cyl(STEPPE,.85,1.0,.22,mat(0x4a4238,{roughness:1}),fx,.05,fz,16);pit.castShadow=false;
  for(let i=0;i<7;i++){const a=i/7*6.28;
   const sb=sph(STEPPE,.3,snowM,fx+Math.cos(a)*1.05,.16,fz+Math.sin(a)*.8,10,7);
   sb.scale.set(1.25,.55,.8);}}
 for(let i=0;i<15;i++){const x=-5.6+i*.8;
  const sb=sph(STEPPE,.3,snowM,x,.1,3.45,10,7);sb.scale.set(1.3,.5,.8);
  const sb2=sph(STEPPE,.28,snowD,x+.35,.32,3.58,10,7);sb2.scale.set(1.25,.48,.75);}
 box(STEPPE,12,.3,1.1,snowD,0,-.08,3.8);
 // barbed wire rows
 for(const wz of[-4.8,-5.5]){
  for(let i=0;i<9;i++){const x=-9.6+i*2.4;
   const post=cyl(STEPPE,.045,.06,1.25,timberD,x,.62,wz,7);post.rotation.z=(i%2?.1:-.08);}
  for(let i=0;i<30;i++){const x=-9.6+i*.66;
   const coil=put(STEPPE,new THREE.Mesh(new THREE.TorusGeometry(.34,.022,5,18),steelM),x,.55,wz,false);
   coil.rotation.y=Math.PI/2+(i%2?.35:-.35);coil.rotation.x=(i%3)*.4;}}
 // crates, barrels, jerry cans
 for(const[cx,cz]of[[4.6,-.6],[5.4,-.9],[-4.4,-.5]]){
  box(STEPPE,.95,.55,.65,timberM,cx,.28,cz);box(STEPPE,.95,.5,.65,timberD,cx+.1,.8,cz);}
 for(const[dx,dz]of[[3.6,2.6],[-3.7,2.7]]){cyl(STEPPE,.3,.3,.85,mat(0x4c6238),dx,.43,dz,14);
  const ring=put(STEPPE,new THREE.Mesh(new THREE.TorusGeometry(.3,.03,6,20),darkM),dx,.62,dz,false);
  ring.rotation.x=Math.PI/2;}
 // snow drifts / bushes
 for(let i=0;i<26;i++){const x=-14+rnd()*28,z=2.5-rnd()*18;
  if(Math.abs(x-.4)<2.4)continue;
  const b=sph(STEPPE,.35+rnd()*.45,snowM,x,.14,z,9,7);b.scale.y=.38;}
}
const DEFENCE=STEPPE;
// falling snow (points, pure function of t via shader-free update in update())
const SNOW_N=900,snowPos=new Float32Array(SNOW_N*3),snowSeed=[];
for(let i=0;i<SNOW_N;i++)snowSeed.push([rnd()*36-18,rnd()*14,rnd()*22-16,.5+rnd()]);
const snowGeo=new THREE.BufferGeometry();
snowGeo.setAttribute('position',new THREE.BufferAttribute(snowPos,3));
const snowfall=new THREE.Points(snowGeo,new THREE.PointsMaterial({color:0xffffff,size:.13,transparent:true,opacity:.9,depthWrite:false}));
snowfall.frustumCulled=false;ctx.scene.add(snowfall);
function snowAt(t,on=true){snowfall.visible=on;if(!on)return;
 for(let i=0;i<SNOW_N;i++){const s=snowSeed[i];
  snowPos[i*3]=s[0]+Math.sin(t*.7+i)*.5;
  snowPos[i*3+1]=14-((s[1]+t*s[3]*1.6)%14);
  snowPos[i*3+2]=s[2];}
 snowGeo.attributes.position.needsUpdate=true;}
// ============ BOARDS: bulge map, seven roads, demand + NUTS papers ============
function bigBoard(drawFn){
 const g=new THREE.Group();ctx.scene.add(g);
 const c=document.createElement('canvas');c.width=1024;c.height=700;drawFn(c.getContext('2d'));
 const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
 box(g,7.0,4.9,.2,timberM,0,3.0,-.14);
 const face=put(g,new THREE.Mesh(new THREE.PlaneGeometry(6.6,4.5),
  new THREE.MeshStandardMaterial({map:tex,roughness:.85})),0,3.0,0);face.castShadow=false;
 for(const sx of[-2.8,2.8])cyl(g,.1,.13,1.0,timberM,sx,.45,0,8);
 return g;}
const bulgeBoard=bigBoard(g=>{
 g.fillStyle='#e8eef7';g.fillRect(0,0,1024,700);
 g.strokeStyle='rgba(90,120,160,.3)';g.lineWidth=3;
 for(let i=0;i<9;i++){g.beginPath();g.moveTo(i*128,0);g.lineTo(i*128,700);g.stroke();
  g.beginPath();g.moveTo(0,i*88);g.lineTo(1024,i*88);g.stroke();}
 g.fillStyle='rgba(60,62,58,.32)';
 g.beginPath();g.moveTo(1024,90);g.quadraticCurveTo(430,120,360,350);
 g.quadraticCurveTo(430,580,1024,610);g.closePath();g.fill();
 g.strokeStyle='#3c3e3a';g.lineWidth=14;
 g.beginPath();g.moveTo(1024,90);g.quadraticCurveTo(430,120,360,350);
 g.quadraticCurveTo(430,580,1024,610);g.stroke();
 g.fillStyle='#2b3a6e';g.font='900 64px Montserrat, sans-serif';g.textAlign='center';
 g.fillText('ANTWERP',360,120);
 g.fillStyle='#7ab8e8';g.fillRect(0,0,150,700);
 g.save();g.translate(75,350);g.rotate(-Math.PI/2);
 g.fillStyle='#fff';g.font='900 54px Montserrat, sans-serif';g.fillText('THE CHANNEL',0,18);g.restore();
 const arrow=(x,y,dx,dy)=>{g.strokeStyle='#b8282e';g.lineWidth=32;g.lineCap='round';
  g.beginPath();g.moveTo(x,y);g.lineTo(x+dx,y+dy);g.stroke();
  g.fillStyle='#b8282e';g.beginPath();
  g.moveTo(x+dx*1.24,y+dy*1.24);g.lineTo(x+dx-dy*.42,y+dy+dx*.42);g.lineTo(x+dx+dy*.42,y+dy-dx*.42);
  g.closePath();g.fill();};
 arrow(880,180,-330,60);arrow(880,520,-330,-60);
 g.fillStyle='#ffd27a';g.beginPath();g.arc(560,350,30,0,7);g.fill();
 g.strokeStyle='#2e3a34';g.lineWidth=8;g.stroke();
 g.fillStyle='#2e3a34';g.font='900 66px Montserrat, sans-serif';g.fillText('BASTOGNE',560,452);
 g.fillStyle='#b8282e';g.font='900 52px Montserrat, sans-serif';g.fillText('THE BULGE',790,672);
});
const roadsBoard=bigBoard(g=>{
 g.fillStyle='#2e3a34';g.fillRect(0,0,1024,700);
 g.fillStyle='#ffd27a';g.font='900 66px Montserrat, sans-serif';g.textAlign='center';
 g.fillText('BASTOGNE · 7 ROADS',512,88);
 const cx=512,cy=400;
 for(let i=0;i<7;i++){const a=i/7*6.283+.45;
  g.strokeStyle='#e8e2d2';g.lineWidth=30;g.lineCap='round';
  g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a)*400,cy+Math.sin(a)*265);g.stroke();
  g.fillStyle='#ffd27a';g.beginPath();
  g.arc(cx+Math.cos(a)*400,cy+Math.sin(a)*265,20,0,7);g.fill();}
 g.fillStyle='#b8282e';g.beginPath();g.arc(cx,cy,58,0,7);g.fill();
 g.fillStyle='#fff';g.font='900 84px Montserrat, sans-serif';g.fillText('★',cx,cy+30);
 g.fillStyle='#a8dcff';g.font='900 48px Montserrat, sans-serif';
 g.fillText('EVERY GERMAN COLUMN NEEDED THEM',512,668);
});
function paperBoard(lines,accent){
 const g=new THREE.Group();ctx.scene.add(g);
 const c=document.createElement('canvas');c.width=900;c.height=1100;const x=c.getContext('2d');
 x.fillStyle='#f6efdc';x.fillRect(0,0,900,1100);
 x.strokeStyle=accent;x.lineWidth=16;x.strokeRect(26,26,848,1048);
 x.textAlign='center';let y=210;
 for(const[txt,size,col]of lines){x.fillStyle=col;
  x.font=`900 ${size}px Montserrat, sans-serif`;x.fillText(txt,450,y);y+=size*1.55;}
 const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
 box(g,3.9,4.8,.14,timberM,0,3.1,-.1);
 const face=put(g,new THREE.Mesh(new THREE.PlaneGeometry(3.6,4.4),
  new THREE.MeshStandardMaterial({map:tex,roughness:.85})),0,3.1,0);face.castShadow=false;
 for(const sx of[-1.5,1.5])cyl(g,.09,.12,1.1,timberM,sx,.5,0,8);
 return g;}
const demandPaper=paperBoard([['TO THE',64,'#3c3e3a'],['AMERICAN',84,'#3c3e3a'],
 ['COMMANDER',84,'#3c3e3a'],['SURRENDER',118,'#b8282e'],['2 HOURS',96,'#3c3e3a']],'#3c3e3a');
const nutsPaper=paperBoard([['TO THE GERMAN',58,'#3c3e3a'],['COMMANDER:',58,'#3c3e3a'],
 ['NUTS!',250,'#b8282e'],['THE AMERICAN',58,'#3c3e3a'],['COMMANDER',58,'#3c3e3a']],'#b8282e');
// ============ TRUCK (101st convoy) + C-47 + parachutes + ring ============
function truck(){
 const g=new THREE.Group();ctx.scene.add(g);
 const olive=mat(0x4c5a38,{metalness:.25,roughness:.6}),olive2=mat(0x3f4c2f,{metalness:.25,roughness:.65});
 box(g,5.6,.5,2.1,olive2,0,.95,0);
 box(g,1.5,1.25,2.0,olive,2.15,1.8,0);            // cab
 const shield=box(g,.08,.72,1.7,glassM,2.92,2.05,0);shield.rotation.z=-.18;
 box(g,.9,.62,1.9,olive,3.15,1.35,0);              // hood
 box(g,.18,.5,1.95,darkM,3.62,1.25,0);             // grille
 for(const hz of[-.72,.72]){const hl=cyl(g,.14,.14,.1,basic(0xffe9a8),3.68,1.5,hz,12);
  hl.rotation.z=Math.PI/2;hl.castShadow=false;}
 const bed=box(g,3.4,1.5,2.15,mat(0x5d6a44,{roughness:.95}),-1.15,2.0,0); // canvas tilt
 const roof=cyl(g,1.08,1.08,3.4,mat(0x66754c,{roughness:.95}),-1.15,2.72,0,14);
 roof.rotation.z=Math.PI/2;roof.scale.set(1,1,.42);
 for(let i=0;i<4;i++){const rib=put(g,new THREE.Mesh(new THREE.TorusGeometry(1.06,.035,6,20,Math.PI),olive2),
   -2.6+i*.95,2.72,0,false);rib.rotation.y=Math.PI/2;}
 const star=textPlate('★',.8,.8,'#4c5a38','#ffffff',700);
 put(g,star,2.15,1.8,1.03,false);
 const star2=textPlate('★',.8,.8,'#4c5a38','#ffffff',700);
 put(g,star2,2.15,1.8,-1.03,false);star2.rotation.y=Math.PI;
 const wheels=[];
 for(const[wx,wz]of[[2.5,1.02],[2.5,-1.02],[-1.7,1.02],[-1.7,-1.02],[-2.6,1.02],[-2.6,-1.02]]){
  const wh=cyl(g,.52,.52,.34,darkM,wx,.52,wz,20);wh.rotation.x=Math.PI/2;wheels.push(wh);
  const hub=cyl(g,.2,.2,.38,olive2,wx,.52,wz,12);hub.rotation.x=Math.PI/2;}
 const snowCap=box(g,1.55,.14,2.05,snowM,2.15,2.5,0);snowCap.castShadow=false;
 g.userData={wheels};return g;}
const trucks=[truck(),truck()];
function setTruck(g,x,y,z,ry,t){
 g.visible=true;g.position.set(x,y+Math.abs(Math.sin(t*8+x))*.04,z);g.rotation.y=ry;
 g.userData.wheels.forEach(w=>w.rotation.y=t*7);}
function c47(){
 const g=new THREE.Group();ctx.scene.add(g);
 const olive=mat(0x55663f,{metalness:.3,roughness:.45}),olive2=mat(0x475636,{metalness:.3,roughness:.5});
 const pts=[];for(const[r,y]of[[.03,-3.4],[.3,-2.9],[.52,-1.6],[.6,-.2],[.6,1.2],[.52,2.3],[.34,3.1],[.12,3.5]])
  pts.push(new THREE.Vector2(r,y));
 const fus=put(g,new THREE.Mesh(new THREE.LatheGeometry(pts,22),olive),0,0,0);fus.rotation.z=-Math.PI/2;
 const can=sph(g,.34,glassM,2.75,.42,0,16,12);can.scale.set(1.7,.8,1.15);
 for(const sgn of[1,-1]){
  const w=put(g,new THREE.Mesh(wingShape(4.6,1.7,.5),olive),.15,-.28,0);w.scale.z=sgn;
  const stripe=box(g,1.15,.1,.55,basic(0xf2ead8),.05,-.16,sgn*3.6);
  const stripe2=box(g,1.15,.1,.55,basic(0x1c1e1c),.05,-.16,sgn*4.25);
  const nac=cyl(g,.34,.4,1.7,olive2,.75,-.42,sgn*1.55,16);nac.rotation.z=Math.PI/2;
  const prop=new THREE.Group();prop.position.set(1.68,-.42,sgn*1.55);g.add(prop);
  for(let i=0;i<3;i++){const holder=new THREE.Group();holder.rotation.x=i*2.094;prop.add(holder);
   box(holder,.05,1.05,.17,darkM,0,.5,0);}
  const disc=put(g,new THREE.Mesh(new THREE.CircleGeometry(1.12,28),
   basic(0x1c222a,{transparent:true,opacity:.15,side:THREE.DoubleSide,depthWrite:false})),1.66,-.42,sgn*1.55,false);
  disc.rotation.y=Math.PI/2;
  if(!g.userData.props)g.userData.props=[];g.userData.props.push(prop);
  const star=put(g,new THREE.Mesh(new THREE.CircleGeometry(.52,24),basic(0x2b3a6e,{side:THREE.DoubleSide})),-.3,.62,sgn*.3,false);
  star.rotation.x=-Math.PI/2;
  const st=textPlate('★',.8,.8,'#2b3a6e','#ffffff',700);
  put(g,st,-.3,.65,sgn*.3,false);st.rotation.x=-Math.PI/2;}
 const tail=put(g,new THREE.Mesh(wingShape(1.7,.95,.2),olive),-3.15,.32,0);
 const tail2=put(g,new THREE.Mesh(wingShape(1.7,.95,.2),olive),-3.15,.32,0);tail2.scale.z=-1;
 const finSh=new THREE.Shape();finSh.moveTo(-.7,0);finSh.lineTo(.55,.1);
 finSh.quadraticCurveTo(.35,1.25,-.25,1.35);finSh.quadraticCurveTo(-.75,1.0,-.7,0);
 put(g,new THREE.Mesh(new THREE.ExtrudeGeometry(finSh,{depth:.1,bevelEnabled:true,bevelThickness:.03,bevelSize:.03,bevelSegments:1,curveSegments:8}),olive2),-3.3,.35,-.05);
 for(const sgn of[1,-1]){const stripe=box(g,.28,.62,.06,basic(0xf2ead8),-1.5,0,sgn*.6);
  const stripe2=box(g,.28,.62,.06,basic(0x1c1e1c),-1.82,0,sgn*.58);}
 return g;}
const cargoPlanes=[c47(),c47()];
function flyC47(g,x,y,z,t,yaw=-.4){
 g.visible=true;g.position.set(x,y+Math.sin(t*1.8)*.1,z);
 g.rotation.set(Math.sin(t*1.5)*.05,yaw,Math.sin(t*1.3)*.04);
 g.userData.props.forEach(p=>p.rotation.x=t*30);}
const chutes=[];
for(let i=0;i<9;i++){const g=new THREE.Group();ctx.scene.add(g);
 const canopy=sph(g,.85,mat(i%3?0xe8e2d2:0xc94f42,{roughness:.9,side:THREE.DoubleSide}),0,0,0,16,9);
 canopy.scale.y=.55;
 for(let k=0;k<4;k++){const a=k/4*6.28;
  const line=cyl(g,.012,.012,1.15,darkM,Math.cos(a)*.42,-.62,Math.sin(a)*.42,4);
  line.rotation.z=Math.cos(a)*.5;line.rotation.x=-Math.sin(a)*.5;line.castShadow=false;}
 box(g,.62,.62,.62,timberM,0,-1.45,0);
 box(g,.66,.14,.66,timberD,0,-1.2,0);
 g.userData={ph:rnd(),x:-6+rnd()*12,z:-3-rnd()*5};
 chutes.push(g);}
function chutesAt(t,on=true){chutes.forEach(g=>{
 g.visible=on;if(!on)return;const u=(t*.14+g.userData.ph)%1;
 g.position.set(g.userData.x+Math.sin(t*.9+g.userData.ph*9)*.5,6.3-u*6.6,g.userData.z);
 g.rotation.z=Math.sin(t*1.6+g.userData.ph*7)*.14;});}
// siege ring: glowing arc of German tank silhouettes around town (torus + markers)
const ring=new THREE.Group();ctx.scene.add(ring);
{
 const tor=put(ring,new THREE.Mesh(new THREE.TorusGeometry(7.6,.24,8,64),
  basic(0xff5a4a,{transparent:true,opacity:.85})),0,.35,0,false);
 tor.rotation.x=Math.PI/2;
 for(let i=0;i<14;i++){const a=i/14*6.283;
  const mk=cone(ring,.5,1.25,basic(0xffd27a),Math.cos(a)*7.6,.8,Math.sin(a)*7.6,6);
  mk.rotation.x=Math.PI;mk.castShadow=false;}
 ring.position.set(.4,0,-7.5);ring.scale.set(1,1,.62);
}
const whiteFlagPole=(()=>{const g=new THREE.Group();ctx.scene.add(g);
 cyl(g,.03,.045,3.4,timberM,0,1.7,0,8);
 const f=put(g,new THREE.Mesh(new THREE.PlaneGeometry(1.7,1.05,8,1),
  mat(0xffffff,{side:THREE.DoubleSide,roughness:.9})),.88,2.85,0);
 g.userData={flag:f};return g;})();
// ============ TANK builder: detailed hero object, facing +X ============
// kind: 't34' green sloped, 'tiger' grey boxy + interleaved wheels, 'panther' grey sloped + long gun
function tank(kind,label){
 const su=kind==='t34';
 const armour=su?suArmour:deArmour,armour2=su?suArmour2:deArmour2,wheelM=su?wheelSu:wheelDe;
 const g=new THREE.Group();ctx.scene.add(g);
 const L_=kind==='tiger'?6.9:6.5,W_=2.55;
 for(const sgn of[1,-1]){
  const ts=new THREE.Shape();
  ts.moveTo(-L_/2+.55,0);ts.lineTo(L_/2-.55,0);
  ts.quadraticCurveTo(L_/2+.18,.12,L_/2+.1,.62);
  ts.quadraticCurveTo(L_/2,.98,L_/2-.7,1.02);ts.lineTo(-L_/2+.7,1.02);
  ts.quadraticCurveTo(-L_/2,.98,-L_/2-.1,.62);
  ts.quadraticCurveTo(-L_/2-.18,.12,-L_/2+.55,0);
  const tg=new THREE.ExtrudeGeometry(ts,{depth:.62,bevelEnabled:true,bevelThickness:.05,bevelSize:.05,bevelSegments:1,curveSegments:10});
  put(g,new THREE.Mesh(tg,trackM),0,.04,sgn*(W_/2-.31)-.31);
  for(let i=0;i<17;i++){const x=-L_/2+.45+i*(L_-.9)/16;
   box(g,.3,.09,.7,darkM,x,1.1,sgn*(W_/2-.31));
   box(g,.3,.09,.7,darkM,x,.02,sgn*(W_/2-.31));}
  const nW=kind==='t34'?5:kind==='panther'?8:7;
  for(let i=0;i<nW;i++){const x=-L_/2+.85+i*(L_-1.7)/(nW-1),r=kind==='t34'?.47:.42;
   const wh=cyl(g,r,r,.16,wheelM,x,.52,sgn*(W_/2+.02),22);wh.rotation.x=Math.PI/2;
   const hub=cyl(g,.15,.15,.22,armour2,x,.52,sgn*(W_/2+.05),14);hub.rotation.x=Math.PI/2;
   put(g,new THREE.Mesh(new THREE.TorusGeometry(r*.72,.035,6,24),darkM),x,.52,sgn*(W_/2+.11),false);
   for(let b=0;b<5;b++){const bolt=sph(g,.035,steelM,
     x+Math.cos(b*1.257)*.24,.52+Math.sin(b*1.257)*.24,sgn*(W_/2+.13),7,5);bolt.castShadow=false;}
   if(kind==='tiger'){const wh2=cyl(g,r*.96,r*.96,.13,wheelM,x+.3,.52,sgn*(W_/2-.14),22);wh2.rotation.x=Math.PI/2;}}
  for(const ex of[-L_/2+.42,L_/2-.42]){
   const sp=cyl(g,.4,.4,.18,wheelM,ex,.6,sgn*(W_/2+.02),18);sp.rotation.x=Math.PI/2;
   for(let b=0;b<9;b++){const tooth=box(g,.11,.13,.14,darkM,
     ex+Math.cos(b*.698)*.44,.6+Math.sin(b*.698)*.44,sgn*(W_/2+.02));tooth.rotation.z=b*.698;}}
  for(let i=0;i<4;i++){const rr=cyl(g,.14,.14,.12,wheelM,-L_/2+1.3+i*(L_-2.6)/3,1.0,sgn*(W_/2+.02),14);
   rr.rotation.x=Math.PI/2;}
  box(g,L_+.25,.09,.78,armour2,0,1.2,sgn*(W_/2-.28));
  box(g,1.15,.34,.6,armour2,-L_/2+1.15,1.42,sgn*(W_/2-.28));
  box(g,.85,.3,.58,timberM,L_/2-1.5,1.4,sgn*(W_/2-.28));
  for(let i=0;i<4;i++)box(g,.34,.1,.62,trackM,-.6+i*.42,1.3,sgn*(W_/2-.28));
 }
 const hs=new THREE.Shape();
 const nose=su||kind==='panther'?.95:.45;
 hs.moveTo(-L_/2+.15,.55);hs.lineTo(-L_/2+.15,1.62);hs.lineTo(L_/2-nose,1.66);
 hs.lineTo(L_/2+.12,.95);hs.lineTo(L_/2-.25,.55);hs.closePath();
 const hg=new THREE.ExtrudeGeometry(hs,{depth:W_-.85,bevelEnabled:true,bevelThickness:.09,bevelSize:.08,bevelSegments:2,curveSegments:6});
 hg.translate(0,0,-(W_-.85)/2);put(g,new THREE.Mesh(hg,armour),0,0,0);
 box(g,L_-.7,.16,W_-.7,armour2,0,1.68,0);
 const hl=cyl(g,.15,.17,.2,steelM,L_/2-.55,1.42,.62,14);hl.rotation.z=Math.PI/2-.5;
 const lens=cyl(g,.12,.12,.05,basic(0xffe9a8),L_/2-.44,1.47,.62,14);lens.rotation.z=Math.PI/2-.5;lens.castShadow=false;
 for(const hz of[-.75,.75])box(g,.3,.16,.2,darkM,L_/2-.35,.82,hz);
 for(let i=0;i<5;i++){const lk=box(g,.36,.3,.09,trackM,L_/2-.72+i*.02,1.12,-.72+i*.36);
  lk.rotation.z=-.62;}
 box(g,.72,.09,.62,armour2,L_/2-1.25,1.79,-.5);
 sph(g,.13,darkM,L_/2-.62,1.3,-.62,12,9);
 for(let i=0;i<5;i++)box(g,1.5,.06,.13,darkM,-L_/2+1.15,1.79,-.62+i*.31);
 for(const ez of[-.68,.68]){const ex=cyl(g,.11,.13,1.5,mat(0x5a4632,{metalness:.5,roughness:.55}),
   -L_/2+.95,1.86,ez,12);ex.rotation.z=Math.PI/2;}
 if(su)for(const dz of[-.62,.62]){const drum=cyl(g,.3,.3,1.15,suArmour2,-L_/2-.28,1.35,dz,16);
  drum.rotation.x=Math.PI/2;}
 else{box(g,.9,.5,1.5,armour2,-L_/2+.55,1.95,0);
  for(let i=0;i<3;i++){const can=box(g,.42,.55,.16,mat(0x6a6c62),-L_/2+.28,1.55,-.55+i*.55);can.rotation.z=.12;}}
 const cable=put(g,new THREE.Mesh(new THREE.TorusGeometry(1.55,.045,6,40,Math.PI),steelM),-.4,1.82,W_/2-.42,false);
 cable.rotation.set(Math.PI/2,0,0);cable.scale.set(1.5,.5,1);
 if(!su)for(const sgn of[1,-1])for(let i=0;i<6;i++){
  const sk=box(g,1.02,.62,.06,armour2,-L_/2+.75+i*1.06,.98,sgn*(W_/2+.16));sk.rotation.x=sgn*.06;}
 if(su){const log=cyl(g,.17,.17,3.6,timberM,-.3,1.48,W_/2+.02,10);log.rotation.z=Math.PI/2;
  box(g,1.3,.07,.2,timberD,1.2,1.8,W_/2-.45);}
 const tur=new THREE.Group();tur.position.set(su?.25:.1,1.74,0);g.add(tur);
 if(kind==='tiger'){
  box(tur,2.7,.95,1.95,armour,-.15,.48,0);
  box(tur,2.85,.14,2.08,armour2,-.15,1.0,0);
  box(tur,.8,.8,1.7,armour2,-1.75,.45,0);
 }else{
  const tm=put(tur,new THREE.Mesh(new THREE.CylinderGeometry(.92,1.22,1.0,10),armour),-.1,.5,0);
  tm.scale.set(1.45,1,1);
  const roof=cyl(tur,.94,.98,.13,armour2,-.1,1.04,0,18);roof.scale.x=1.4;
  if(kind==='panther')box(tur,.85,.62,1.35,armour2,-1.55,.42,0);
 }
 const barrelLen=kind==='t34'?3.1:4.3;
 box(tur,.55,.72,.95,armour2,1.18,.55,0);
 const mant=cyl(tur,.3,.36,.5,armour2,1.45,.55,0,16);mant.rotation.z=Math.PI/2;
 const gun=new THREE.Group();gun.position.set(1.55,.55,0);tur.add(gun);
 const barrel=cyl(gun,.085,.13,barrelLen,darkM,barrelLen/2,0,0,14);barrel.rotation.z=Math.PI/2;
 const sleeve=cyl(gun,.15,.17,.85,armour2,.45,0,0,14);sleeve.rotation.z=Math.PI/2;
 if(!su){const brake=cyl(gun,.17,.17,.52,darkM,barrelLen-.32,0,0,14);brake.rotation.z=Math.PI/2;
  for(const off of[-.16,.02])box(gun,.09,.4,.12,darkM,barrelLen-.32+off,0,0);}
 else{const tip=cyl(gun,.11,.1,.3,darkM,barrelLen-.1,0,0,12);tip.rotation.z=Math.PI/2;}
 cyl(tur,.34,.38,.34,armour2,-.55,1.22,-.42,16);
 cyl(tur,.36,.36,.09,armour2,-.55,1.44,-.42,16);
 for(let i=0;i<5;i++){const a=i/5*6.28;
  box(tur,.13,.16,.06,glassM,-.55+Math.cos(a)*.35,1.26,-.42+Math.sin(a)*.35);}
 cyl(tur,.4,.4,.08,armour2,.25,1.13,.48,18);
 sph(tur,.06,steelM,.25,1.2,.48,8,6);
 for(const px of[-.05,.55])box(tur,.2,.13,.26,darkM,px,1.14,-.55);
 const ant=cyl(tur,.012,.02,2.6,darkM,-1.25,2.3,.72,5);ant.rotation.z=.1;
 const aa=cyl(tur,.03,.04,.95,darkM,-.5,1.72,.18,8);aa.rotation.z=Math.PI/2-.5;
 box(tur,.34,.2,.16,darkM,-.78,1.5,.18);
 for(const sgn of[1,-1]){
  const mk=textPlate(su?'★':'✚',.78,.78,su?'#4c6238':'#6d6f6a',su?'#ffffff':'#f2ead8',700);
  put(tur,mk,-.15,.52,sgn*(kind==='tiger'?1.0:1.06),false);
  if(sgn<0)mk.rotation.y=Math.PI;
  const num=textPlate(label,1.05,.5,su?'#43582f':'#5b5d58','#ffd27a',300);
  put(g,num,-1.5,1.32,sgn*(W_/2-.4),false);if(sgn<0)num.rotation.y=Math.PI;}
 const flash=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffc46a,transparent:true,opacity:0,depthWrite:false}));
 flash.position.set(1.55+barrelLen+.35,.55,0);flash.scale.set(2.2,2.2,1);tur.add(flash);
 const flames=new THREE.Group();flames.visible=false;g.add(flames);const fm=[];
 const tear=(r,h)=>{const pts=[];for(let i=0;i<=8;i++){const u=i/8;
   pts.push(new THREE.Vector2(Math.max(.01,r*Math.sin(Math.PI*Math.pow(u,.72))*(1-u*.55)),u*h));}
  return new THREE.LatheGeometry(pts,14);};
 for(let i=0;i<7;i++){const fx=-2.2+i*.75+(rnd()-.5)*.3,fz=(rnd()-.5)*1.1;
  const f1=put(flames,new THREE.Mesh(tear(.46,2.3),basic(0xe65c1e,{transparent:true,opacity:.88})),fx,1.8,fz,false);
  const f2=put(flames,new THREE.Mesh(tear(.28,1.65),basic(0xffa62b,{transparent:true,opacity:.92})),fx,1.8,fz,false);
  const f3=put(flames,new THREE.Mesh(tear(.15,1.05),basic(0xffe08a,{transparent:true,opacity:.95})),fx,1.8,fz,false);
  const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff8c3a,transparent:true,opacity:.5,depthWrite:false}));
  glow.position.set(fx,2.7,fz);glow.scale.set(2.3,2.3,1);flames.add(glow);
  fm.push({m:f1,ph:rnd()*6.28},{m:f2,ph:rnd()*6.28},{m:f3,ph:rnd()*6.28});}
 const fireLight=new THREE.PointLight(0xff8c3a,0,15,1.6);fireLight.position.set(0,3.4,0);g.add(fireLight);
 g.userData={tur,gun,flash,flames,flameMeshes:fm,fireLight,kind};
 return g;}
const t34s=[tank('t34','214'),tank('t34','307'),tank('t34','118'),tank('t34','425')];
const tigers=[tank('tiger','131'),tank('tiger','222')];
const panthers=[tank('panther','433'),tank('panther','517')];
const allTanks=[...t34s,...tigers,...panthers];
function setTank(g,x,y,z,ry,t,opt={}){
 g.scale.multiplyScalar(1.14);
 g.visible=true;g.position.set(x,y+(opt.drive?Math.abs(Math.sin(t*7+x))*.045:0),z);
 g.rotation.set(opt.pitch||0,ry,opt.roll||(opt.drive?Math.sin(t*6+x)*.012:0));
 const ud=g.userData;
 ud.tur.rotation.y=opt.turYaw||0;
 ud.tur.rotation.z=opt.turPitch||0;
 const rec=opt.recoil||0;ud.gun.position.x=1.55-rec*.55;
 ud.flash.material.opacity=rec>.55?(rec-.55)*2.0:0;
 const fs=1.6+rec*1.6;ud.flash.scale.set(fs,fs,1);
 const burn=opt.burn||0;ud.flames.visible=burn>0;
 ud.fireLight.intensity=burn*(7+Math.sin(t*11+x)*2);
 if(burn>0)ud.flameMeshes.forEach(f=>{
  const s=Math.max(.05,burn*(0.82+Math.sin(t*9+f.ph)*.28));
  f.m.scale.set(.85+Math.sin(t*7+f.ph)*.18,s,.85+Math.cos(t*6+f.ph)*.18);f.m.rotation.y=t*1.4+f.ph;});
}
const recoilAt=(t,period,ph=0)=>{const u=((t+ph)%period)/period;
 return u<.09?Math.sin(u/.09*Math.PI):0;};
// ============ ARTILLERY ============
function artillery(){
 const g=new THREE.Group();ctx.scene.add(g);
 for(const sgn of[1,-1]){const wh=cyl(g,.62,.62,.16,wheelSu,0,.62,sgn*.85,20);wh.rotation.x=Math.PI/2;
  const hub=cyl(g,.16,.16,.22,suArmour2,0,.62,sgn*.88,12);hub.rotation.x=Math.PI/2;
  for(let b=0;b<6;b++){const sp=box(g,.07,.55,.07,timberD,Math.cos(b*1.047)*.3,.62+Math.sin(b*1.047)*.3,sgn*.9);
   sp.rotation.z=b*1.047;}}
 box(g,.1,1.35,2.0,suArmour,.35,1.15,0);
 box(g,.12,.5,2.05,suArmour2,.35,1.95,0);
 for(const sgn of[1,-1]){const trail=box(g,2.6,.22,.24,suArmour2,-1.5,.42,sgn*.62);
  trail.rotation.set(0,sgn*-.24,.14);
  box(g,.5,.5,.3,steelM,-2.75,.25,sgn*1.05);}
 const gunG=new THREE.Group();gunG.position.set(.3,1.35,0);g.add(gunG);
 const barrel=cyl(gunG,.11,.16,3.4,darkM,1.55,0,0,14);barrel.rotation.z=Math.PI/2;
 const breech=cyl(gunG,.2,.23,.9,suArmour2,.25,0,0,14);breech.rotation.z=Math.PI/2;
 const brake=cyl(gunG,.19,.19,.45,darkM,3.05,0,0,14);brake.rotation.z=Math.PI/2;
 box(gunG,.8,.6,.7,suArmour2,-.55,-.1,0);
 const flash=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffc46a,transparent:true,opacity:0,depthWrite:false}));
 flash.position.set(3.65,0,0);flash.scale.set(2.8,2.8,1);gunG.add(flash);
 for(let i=0;i<5;i++){cyl(g,.1,.12,.7,mat(0x8a7a3a,{metalness:.5,roughness:.4}),
   -1.15,.35,-1.35+i*.3,10);cone(g,.1,.26,steelM,-1.15,.83,-1.35+i*.3,10);}
 box(g,1.0,.55,.7,timberM,-2.0,.28,1.45);
 g.userData={gunG,flash};return g;}
const guns=[artillery(),artillery(),artillery()];
function setGun(g,x,y,z,ry,t,elev=.32,rec=0){
 g.visible=true;g.position.set(x,y,z);g.rotation.y=ry;
 g.userData.gunG.rotation.z=elev;
 g.userData.gunG.position.x=.3-rec*.5;
 g.userData.flash.material.opacity=rec>.5?(rec-.5)*1.9:0;
 const fs=2.2+rec*2.0;g.userData.flash.scale.set(fs,fs,1);}
// ============ PLANES ============
function wingShape(len,chord,sweep=.28){
 const sh=new THREE.Shape();sh.moveTo(chord/2,0);sh.lineTo(chord/2-sweep,len*.82);
 sh.quadraticCurveTo(chord/2-sweep-.08,len,chord*.08,len);
 sh.quadraticCurveTo(-chord*.3,len,-chord/2-sweep*.4,len*.8);sh.lineTo(-chord/2,0);sh.closePath();
 const geo=new THREE.ExtrudeGeometry(sh,{depth:.07,bevelEnabled:true,bevelThickness:.025,bevelSize:.03,bevelSegments:1,curveSegments:10});
 geo.rotateX(-Math.PI/2);return geo;}
function planeMesh(side){
 const g=new THREE.Group();
 const bm=mat(side==='su'?0x4c6238:0x6d6f6a,{metalness:.34,roughness:.42});
 const bm2=mat(side==='su'?0x3d5230:0x54554f,{metalness:.34,roughness:.46});
 const pts=[];for(const[r,y]of[[.02,-1.65],[.13,-1.45],[.2,-.9],[.27,-.2],[.3,.45],[.29,1.05],[.24,1.5],[.1,1.72]])pts.push(new THREE.Vector2(r,y));
 const fus=put(g,new THREE.Mesh(new THREE.LatheGeometry(pts,20),bm),0,0,0);fus.rotation.z=-Math.PI/2;
 const cowl=cyl(g,.27,.3,.42,bm2,1.52,0,0,20);cowl.rotation.z=Math.PI/2;
 const hub=cone(g,.11,.34,steelM,1.86,0,0,14);hub.rotation.z=-Math.PI/2;
 const disc=put(g,new THREE.Mesh(new THREE.CircleGeometry(.78,28),
  basic(0x1c222a,{transparent:true,opacity:.16,side:THREE.DoubleSide,depthWrite:false})),1.8,0,0,false);
 disc.rotation.y=Math.PI/2;
 const prop=new THREE.Group();prop.position.set(1.8,0,0);g.add(prop);
 for(let i=0;i<3;i++){const holder=new THREE.Group();holder.rotation.x=i*2.094;prop.add(holder);
  const bl=box(holder,.035,.72,.13,darkM,0,.34,0);bl.rotation.x=.5;}
 const can=sph(g,.21,glassM,.62,.24,0,18,12);can.scale.set(2.1,.82,.92);
 box(g,.5,.1,.34,bm2,.62,.13,0);
 for(const sgn of[1,-1]){const w=put(g,new THREE.Mesh(wingShape(2.05,1.02),bm),.28,-.1,0);
  w.scale.z=sgn;w.rotation.x=sgn*.045;
  const tip=box(g,.5,.06,.34,bm2,.02,-.02,sgn*1.82);tip.rotation.y=sgn*-.18;}
 const tail=put(g,new THREE.Mesh(wingShape(.82,.52,.12),bm),-1.42,.08,0);
 const tail2=put(g,new THREE.Mesh(wingShape(.82,.52,.12),bm),-1.42,.08,0);tail2.scale.z=-1;
 const finSh=new THREE.Shape();finSh.moveTo(-.34,0);finSh.lineTo(.3,.06);finSh.quadraticCurveTo(.18,.62,-.1,.68);
 finSh.quadraticCurveTo(-.36,.5,-.34,0);
 put(g,new THREE.Mesh(new THREE.ExtrudeGeometry(finSh,{depth:.07,bevelEnabled:true,bevelThickness:.02,bevelSize:.02,bevelSegments:1,curveSegments:8}),bm2),-1.48,.12,-.035);
 for(const zz of[-1.42,1.42]){
  const ins=put(g,new THREE.Mesh(new THREE.CircleGeometry(.3,24),
   basic(side==='su'?0xb8282e:0xf2ead8,{side:THREE.DoubleSide})),.1,.015,zz,false);
  ins.rotation.x=-Math.PI/2;
  const mk=textPlate(side==='su'?'★':'✚',.44,.44,side==='su'?'#b8282e':'#f2ead8',side==='su'?'#ffffff':'#1c1e1c',640);
  put(g,mk,.1,.03,zz,false);mk.rotation.x=-Math.PI/2;}
 const bomb=cyl(g,.12,.14,.8,darkM,.1,-.4,0,12);bomb.rotation.z=Math.PI/2;
 const bn=cone(g,.12,.3,darkM,.62,-.4,0,12);bn.rotation.z=-Math.PI/2;
 for(const a of[0,1.57,3.14,4.71]){const f=box(g,.26,.3,.03,steelM,-.36,-.4,0);f.rotation.x=a;}
 g.userData={prop,ph:rnd()*6.28};return g;}
const allPlanes=[];
function plane(side,s=1){const g=planeMesh(side);g.scale.setScalar(s);ctx.scene.add(g);allPlanes.push(g);return g;}
const suPlanes=Array.from({length:6},()=>plane('su',.92));
const dePlanes=Array.from({length:6},()=>plane('de',.92));
function flyPlane(g,x,y,z,t,pitch=0,yaw=-.5,roll=0){
 g.visible=true;g.position.set(x,y+Math.sin(t*2.1+g.userData.ph)*.09,z);
 g.rotation.set(roll,yaw,pitch+Math.sin(t*1.7+g.userData.ph)*.04);
 g.userData.prop.rotation.x=t*36+g.userData.ph;}// ============ FX ============
const dust=[];
for(let i=0;i<40;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xd9b87a,transparent:true,opacity:.45,depthWrite:false}));
 s.position.set(0,-10,0);ctx.scene.add(s);
 s.userData={a:rnd()*6.28,r:.4+rnd()*2.6,h:.6+rnd()*2.6,ph:rnd()};dust.push(s);}
function dustBurst(cx,cy,cz,u,spread=1){dust.forEach(s=>{
 const d=s.userData,uu=clamp01(u*1.15-d.ph*.15);s.visible=uu>0&&uu<1;
 s.position.set(cx+Math.cos(d.a)*d.r*uu*spread,cy+d.h*uu*(1.15-uu*.6),cz+Math.sin(d.a)*d.r*uu*.45);
 const sc=.8+uu*2.3;s.scale.set(sc,sc*.72,1);s.material.opacity=.5*(1-uu);});}
const smoke=[];
for(let i=0;i<26;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x454d56,transparent:true,opacity:.4,depthWrite:false}));
 s.position.set(0,-10,0);ctx.scene.add(s);
 s.userData={ph:i/26,dx:(rnd()-.5)*3.2};smoke.push(s);}
function smokeAt(t,x,y,z,on=true,drift=1.9,wide=1){smoke.forEach(s=>{
 s.visible=on;if(!on)return;const u=(t*.2+s.userData.ph)%1;
 s.position.set(x+s.userData.dx*wide+u*drift,y+u*3.6,z+Math.sin(u*7)*.2);
 const sc=1.1+u*3.8;s.scale.set(sc,sc*.78,1);s.material.opacity=.4*(1-u);s.material.rotation=u*1.2;});}
const tracers=[];
for(let i=0;i<14;i++){const m=sph(ctx.scene,.09,basic(i%2?0xffd27a:0xff8a5a),0,-10,0,8,6);
 m.castShadow=false;m.scale.set(4.2,.55,.55);tracers.push(m);}
function tracerRun(t,y0=2.0,z=-4.6,n=14){tracers.forEach((m,i)=>{
 if(i>=n){m.visible=false;return;}
 const u=(t*.55+i/n)%1,dir=i%2?1:-1;
 m.visible=true;
 m.position.set(dir*lerp(-8.5,8.5,u),y0+Math.sin(u*Math.PI)*.9+(i%3)*.35,z-(i%4)*.8);
 m.rotation.z=dir*Math.atan2(Math.cos(u*Math.PI)*.9,17)*2.2;});}// ============ CAST ============
const heroDef={...MIL.officer_su,base:'#5a6238'};
const hero=R6.make(ctx,heroDef);
const menDefs=[0,1,2,3].map(i=>({...vary('soldier_su_winter',i+1),base:i%2?'#5d6a3c':'#6a7248'}));
const men=menDefs.map(d=>R6.make(ctx,d));
const deDefs=[0,1,2].map(i=>({...vary('soldier_fi',i+3),base:'#5b5d58'}));
const deMen=deDefs.map(d=>R6.make(ctx,d));
const E=(def,name,t,s)=>R6.expr({...exOf(def,name,R6.EX),blink:R6.blink(t,s)});
function standFig(f,def,x,y,z,t,expr='calm',yaw=1.35,hands=null,lean=0,seedN=5,head=null){
 f.mesh.visible=true;let H=R6.stand(f.G,[x,y,z],yaw,t,{seed:seedN});
 H.lean=lean;if(hands)H.hands=hands;if(head)H.head=head;
 f.draw({...H,E:E(def,expr,t,seedN)},{t});}
const heroAt=(x,y,z,t,expr,yaw,hands,lean,head)=>standFig(hero,heroDef,x,y,z,t,expr,yaw,hands,lean,5,head);
function manAt(i,x,y,z,t,expr='calm',yaw=1.35,hands=null,lean=0,head=null){
 standFig(men[i],menDefs[i],x,y,z,t,expr,yaw,hands,lean,i+2,head);}
function deAt(i,x,y,z,t,expr='calm',yaw=1.35,hands=null,lean=0,head=null){
 standFig(deMen[i],deDefs[i],x,y,z,t,expr,yaw,hands,lean,i+11,head);}
function walkFig(f,def,x0,x1,y,z,u,t,expr='calm',seedN=5){
 f.mesh.visible=true;const dir=Math.sign(x1-x0||1);
 const path=q=>V(x0+q*dir,y,z);
 let H=R6.walk(f.G,path,u*Math.abs(x1-x0),{stride:.72,lean:.16});
 f.draw({...H,E:E(def,expr,t,seedN)},{t});}
const manWalk=(i,x0,x1,y,z,u,t,expr='effort')=>walkFig(men[i],menDefs[i],x0,x1,y,z,u,t,expr,i+2);
const armsUp=(x,y,z,h=1.84,w=.56)=>({L:{p:V(x+w,y+h,z+.25),kind:'open'},R:{p:V(x-w,y+h,z+.25),kind:'open'}});
const waveHand=(x,y,z,t,ph=0)=>({L:{p:V(x+.55,y+1.86+Math.sin(t*6+ph)*.14,z+.3),kind:'open'},
 R:{p:V(x-.42,y+.85,z+.3),kind:'open'}});
const pointHand=(x,y,z,dx=.85)=>({L:{p:V(x+dx,y+1.58,z+.3),kind:'open'},R:{p:V(x-.42,y+.9,z+.3),kind:'open'}});// ============ OVERLAY big text, one beat per line (script.txt) ============
const ov=document.createElement('canvas');ov.width=1080;ov.height=1920;
ov.style.cssText='position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:4;pointer-events:none';
document.body.appendChild(ov);const og=ov.getContext('2d');
function overlay(t){
 og.setTransform(1,0,0,1,0,0);og.globalAlpha=1;og.clearRect(0,0,1080,1920);
 const big=(txt,y,size,col='#fff')=>{og.save();og.translate(540,y);
  og.font=`900 ${size}px Montserrat, sans-serif`;og.textAlign='center';og.textBaseline='middle';
  og.lineJoin='round';og.strokeStyle='rgba(16,22,38,.92)';og.lineWidth=size/7;
  og.strokeText(txt,0,0);og.fillStyle=col;og.fillText(txt,0,0);og.restore();};
 if(t<L.TLE(1)){big('200,000 ATTACKED',205,112,'#ffd27a');big('BASTOGNE SAID NUTS!',368,92,'#ff8a7a');}
 else if(t<L.TLE(2)){big('16 DEC 1944',205,142,'#ffd27a');big('FOG OVER THE ARDENNES',362,76,'#a8dcff');}
 else if(t<L.TLE(3)){big('NEARLY 1,000',212,128,'#ffb3a7');big('GERMAN TANKS',368,128);}
 else if(t<L.TLE(4)){big('TARGET: ANTWERP',212,108,'#ffd27a');big('AND THE CHANNEL',362,108,'#a8dcff');}
 else if(t<L.TLE(5)){big('ONE TOWN',205,140,'#ffd27a');big('SEVEN ROADS',368,138,'#7ee787');}
 else if(t<L.TLE(6)){big('101st AIRBORNE',212,116,'#7ee787');big('RACES INTO TOWN',362,104);}
 else if(t<L.TLE(7)){big('THE RING CLOSES',212,104,'#ffb3a7');big('SURROUNDED',368,140);}
 else if(t<L.TLE(8)){big('SNOW · FOXHOLES',212,108,'#a8dcff');big('SHELLS KEEP COMING',362,88,'#ffb3a7');}
 else if(t<L.TLE(9)){big('NO SUPPLY PLANES',212,100,'#ffd27a');big('FOR DAYS',368,150,'#ffb3a7');}
 else if(t<L.TLE(10)){big('22 DECEMBER',205,132,'#ffd27a');big('A WHITE FLAG',368,126,'#ffffff');}
 else if(t<L.TLE(11)){big('ONE WRITTEN DEMAND',212,88,'#ffb3a7');big('SURRENDER',368,142);}
 else if(t<L.TLE(12)){big('TWO HOURS',205,150,'#ffd27a');big('TO DECIDE',368,140);}
 else if(t<L.TLE(13)){big('GENERAL McAULIFFE',212,92,'#7ee787');big('ONE WORD BACK',362,112);}
 else if(t<L.TLE(14)){big('NUTS!',250,300,'#ff5a4a');big('THE WHOLE REPLY',470,104,'#ffd27a');}
 else if(t<L.TLE(15)){big('IT MEANS:',205,130,'#ffd27a');big('GO TO HELL',368,150,'#7ee787');}
 else if(t<L.TLE(16)){big('23 DECEMBER',205,136,'#ffd27a');big('THE SKY CLEARS',368,122,'#a8dcff');}
 else if(t<L.TLE(17)){big('SUPPLIES FALL',212,124,'#7ee787');big('FROM THE SKY',362,124);}
 else if(t<L.TLE(18)){big('26 DECEMBER',205,136,'#ffd27a');big("PATTON'S TANKS",362,118,'#7ee787');}
 else if(t<L.TLE(19)){big('THE CORRIDOR OPENS',212,92,'#7ee787');big('SIEGE OVER',368,142);}
 else{big('THE LAST GREAT',205,118,'#ffd27a');big('OFFENSIVE FAILED',368,104,'#7ee787');}
}
// ============ SHOTS: camera push + arc every shot, keyed L.TLE ============
const SHOTS=[
[0,L.TLE(1),[.6,1.8,8.0,0,1.7,-2.5,48],[-.5,1.62,6.7,0,1.6,-2.5,48],'grey',[0,1.6,-1.5]],
[L.TLE(1),L.TLE(2),[-1.5,2.7,11.4,.2,2.0,-3,49],[.7,2.45,10.1,.1,1.9,-3,49],'grey',[.1,1.9,-2]],
[L.TLE(2),L.TLE(3),[.7,2.0,9.6,0,2.3,-3,48],[-.6,1.85,8.6,0,2.2,-3,48],'grey',[0,2.1,-2]],
[L.TLE(3),L.TLE(4),[-.8,2.3,10.6,.2,2.1,-3,49],[.6,2.1,9.5,.1,2.0,-3,49],'grey',[.1,2.0,-2]],
[L.TLE(4),L.TLE(5),[.6,1.9,9.2,0,2.2,-3,48],[-.5,1.75,8.2,0,2.1,-3,48],'day',[0,2.0,-2]],
[L.TLE(5),L.TLE(6),[-1.2,2.4,11.0,.2,1.8,-3,49],[.6,2.2,9.8,.1,1.7,-3,49],'grey',[.1,1.7,-2]],
[L.TLE(6),L.TLE(7),[1.1,2.6,11.6,0,1.9,-3.5,49],[-.7,2.35,10.4,0,1.8,-3.5,49],'grey',[0,1.8,-2]],
[L.TLE(7),L.TLE(8),[-1.3,2.2,11.2,0,1.9,-3,49],[.8,2.0,9.9,0,1.8,-3,49],'grey',[0,1.8,-2]],
[L.TLE(8),L.TLE(9),[1.3,2.4,11.4,0,2.0,-3,49],[-.8,2.2,10.1,0,1.9,-3,49],'grey',[0,1.9,-2]],
[L.TLE(9),L.TLE(10),[-1.1,2.1,10.6,.2,1.9,-3,49],[.7,1.95,9.4,.1,1.8,-3,49],'day',[.1,1.8,-2]],
[L.TLE(10),L.TLE(11),[.8,2.4,11.0,0,2.0,-3,49],[-.7,2.2,9.8,0,1.9,-3,49],'day',[0,1.9,-2]],
[L.TLE(11),L.TLE(12),[-.6,1.9,9.8,.1,1.9,-3,49],[.5,1.78,8.6,0,1.8,-3,49],'day',[0,1.8,-2]],
[L.TLE(12),L.TLE(13),[.7,2.1,10.4,0,1.9,-3,49],[-.6,1.95,9.2,0,1.8,-3,49],'day',[0,1.8,-2]],
[L.TLE(13),L.TLE(14),[-.8,2.2,10.6,.1,2.0,-3,49],[.6,2.05,9.4,0,1.9,-3,49],'day',[0,1.9,-2]],
[L.TLE(14),L.TLE(15),[1.0,2.2,10.8,0,1.9,-3,49],[-.7,2.05,9.6,0,1.8,-3,49],'day',[0,1.8,-2]],
[L.TLE(15),L.TLE(16),[-.8,2.3,10.6,.1,2.1,-3,49],[.6,2.1,9.4,0,2.0,-3,49],'day',[0,2.0,-2]],
[L.TLE(16),L.TLE(17),[1.2,2.6,11.6,0,2.4,-3.5,49],[-.8,2.35,10.4,0,2.3,-3.5,49],'day',[0,2.2,-2]],
[L.TLE(17),L.TLE(18),[-.9,2.3,11.0,.2,2.0,-3,49],[.7,2.1,9.7,.1,1.9,-3,49],'day',[.1,1.9,-2]],
[L.TLE(18),L.TLE(19),[.8,2.3,11.2,0,2.0,-3,49],[-.7,2.1,9.9,0,1.9,-3,49],'day',[0,1.9,-2]],
[L.TLE(19),L.DUR,[-.8,2.0,10.8,.2,1.9,-3,49],[.5,1.85,9.3,.1,1.8,-3,49],'dawn',[.1,1.8,-2]],
];
const shotAt=t=>{let s=SHOTS[0];for(const q of SHOTS)if(t>=q[0])s=q;return s;};
const camAt=t=>{const s=shotAt(t),u=ss(seg(t,s[0],s[1]));return s[2].map((a,i)=>lerp(a,s[3][i],u));};
let curState='';
function update(ts,tc){
 const t=tc,s=shotAt(t),idx=SHOTS.indexOf(s),cam=camAt(ts);
 if(idx===0||idx===7||idx===12){const sh=Math.sin(t*19)*.028;cam[0]+=sh;cam[1]+=sh*.6;}
 cam[1]+=Math.sin(t*1.9)*.045;cam[0]+=Math.sin(t*1.4+1)*.04;
 place(ctx,cam);
 if(s[4]!==curState){ctx.setState(s[4],false,true);curState=s[4];
  ctx.setShadow({cx:0,cz:0,half:30,dist:130});}
 overlay(t);hero.mesh.visible=true;
 for(const p of[...men,...deMen])p.mesh.visible=false;
 STEPPE.visible=true;
 bulgeBoard.visible=roadsBoard.visible=demandPaper.visible=nutsPaper.visible=false;
 flagSU.visible=flagDE.visible=false;flagSU.scale.setScalar(1);flagDE.scale.setScalar(1);
 bulgeBoard.scale.setScalar(1);roadsBoard.scale.setScalar(1);
 demandPaper.scale.setScalar(1);nutsPaper.scale.setScalar(1);
 ring.visible=false;whiteFlagPole.visible=false;
 for(const tk of allTanks){tk.visible=false;tk.scale.setScalar(1);}
 for(const gn of guns){gn.visible=false;gn.scale.setScalar(1);}
 for(const p of allPlanes)p.visible=false;
 for(const tr of trucks){tr.visible=false;tr.scale.setScalar(1);}
 for(const cp of cargoPlanes){cp.visible=false;cp.scale.setScalar(1);}
 chutesAt(t,false);
 dust.forEach(x=>x.visible=false);smokeAt(t,0,-10,0,false);
 tracers.forEach(m=>m.visible=false);
 snowAt(t,idx<15);
 const u=ss(seg(t,s[0],s[1]));
 if(idx===0){ // l1 hook: Sherman vs Tiger in snow, town behind, hero arms up
  setTank(t34s[0],-2.3,0,-4.5,.1,t,{turYaw:.12,recoil:recoilAt(t,1.7,.4)});
  setTank(tigers[0],2.45,0,-4.9,Math.PI-.08,t,{turYaw:-.1,recoil:recoilAt(t,2.1,0)});
  tracerRun(t,2.15,-4.5,8);
  dustBurst(0,.4,-3.4,clamp01((t%.85)/.85),1.4);
  flagSU.visible=true;flagSU.position.set(-2.35,0,.9);waveFlag(flagSU,t,0);
  heroAt(-.85,0,2.15,t,'proud',1.0,armsUp(-.85,0,2.15,1.9,.58),.1,{yaw:.35,pitch:-.15,tilt:0});
  manAt(0,.75,0,1.95,t,'surprise',1.45,armsUp(.75,0,1.95,1.82,.5),.12);
  manAt(1,1.85,0,2.45,t,'effort',1.7,null,.26);
 }else if(idx===1){ // l2 fog Ardennes: German column emerges through pines
  flagDE.visible=true;flagDE.position.set(-3.0,0,1.1);waveFlag(flagDE,t,1);
  setTank(tigers[0],lerp(-.6,.9,u),0,-4.2,-.06,t,{drive:true,turYaw:.15});
  panthers[0].scale.setScalar(.82);
  setTank(panthers[0],lerp(-5.2,-3.6,u),0,-7.4,-.04,t,{drive:true});
  tigers[1].scale.setScalar(.78);
  setTank(tigers[1],lerp(4.6,3.2,u),0,-8.0,.05,t,{drive:true,turYaw:-.2});
  smokeAt(t,0,2.6,-6.5,true,2.4,2.6);
  dustBurst(0,.3,-4.6,clamp01((t%.7)/.7),1.8);
  heroAt(-1.5,0,2.2,t,'worry',.9,pointHand(-1.5,0,2.2,.95),.12,{yaw:.5,pitch:-.08,tilt:0});
  manAt(0,.4,0,1.95,t,'calm',1.5,null,.14);
 }else if(idx===2){ // l3 nearly 1000 tanks burst through forest
  setTank(tigers[0],lerp(-1.2,.6,u),0,-4.3,-.05,t,{drive:true,turYaw:.18,recoil:recoilAt(t,2.3,.8)});
  panthers[0].scale.setScalar(.88);
  setTank(panthers[0],lerp(5.4,3.9,u),0,-7.2,.06,t,{drive:true});
  panthers[1].scale.setScalar(.8);
  setTank(panthers[1],lerp(-6.2,-4.8,u),0,-7.8,-.03,t,{drive:true,turYaw:-.15});
  tigers[1].scale.setScalar(.74);
  setTank(tigers[1],lerp(2.2,3.4,u),0,-9.6,.02,t,{drive:true});
  dustBurst(.4,.3,-4.4,clamp01((t%.65)/.65),1.9);
  deAt(0,1.9,0,2.3,t,'effort',1.6,null,.24);
  heroAt(-1.45,0,2.2,t,'worry',.9,pointHand(-1.45,0,2.2,.95),.14,{yaw:.5,pitch:-.05,tilt:0});
  manAt(0,.35,0,1.95,t,'effort',1.45,null,.26);
 }else if(idx===3){ // l4 target Antwerp / Channel: bulge map board
  bulgeBoard.visible=true;bulgeBoard.position.set(-.15,.55,-4.9);bulgeBoard.scale.setScalar(.92);bulgeBoard.rotation.y=-.1;
  heroAt(-1.6,0,2.1,t,'proud',.85,pointHand(-1.6,0,2.1,1.05),.1,{yaw:.55,pitch:-.12,tilt:0});
  manAt(0,.75,0,1.9,t,'calm',1.45,null,.14);
  manWalk(1,3.2,.9,0,2.8,u,t,'effort');
 }else if(idx===4){ // l5 seven roads board
  roadsBoard.visible=true;roadsBoard.position.set(-.1,.5,-4.9);roadsBoard.scale.setScalar(.9);roadsBoard.rotation.y=-.1;
  heroAt(-1.6,0,2.1,t,'proud',.85,pointHand(-1.6,0,2.1,1.05),.1,{yaw:.55,pitch:-.12,tilt:0});
  manAt(0,.75,0,1.9,t,'grin',1.45,waveHand(.75,0,1.9,t,1),.06);
  manAt(1,1.9,0,2.45,t,'calm',1.65,null,.15);
 }else if(idx===5){ // l6 trucks race 101st into town
  setTruck(trucks[0],lerp(-4.5,1.2,u),0,-3.6,.04,t);
  trucks[1].scale.setScalar(.85);
  setTruck(trucks[1],lerp(-8.5,-2.8,u),0,-6.4,.02,t);
  dustBurst(-1,.3,-3.8,clamp01((t%.7)/.7),1.7);
  flagSU.visible=true;flagSU.position.set(2.6,0,1.1);waveFlag(flagSU,t,2);
  heroAt(-1.35,0,2.2,t,'laugh',.95,armsUp(-1.35,0,2.2,1.9,.58),.05);
  manWalk(0,-2.6,.6,0,2.75,u,t,'grin');
  manAt(1,1.15,0,1.95,t,'laugh',1.5,waveHand(1.15,0,1.95,t,2),.05);
 }else if(idx===6){ // l7 ring closes around town
  ring.visible=true;ring.scale.set(1.15-u*.15,1,(1.15-u*.15)*.62);
  setTank(t34s[0],-2.6,0,-4.4,.14,t,{turYaw:.2});
  tigers[0].scale.setScalar(.8);
  setTank(tigers[0],4.8,0,-6.6,Math.PI-.3,t,{drive:true});
  panthers[0].scale.setScalar(.8);
  setTank(panthers[0],-5.2,0,-6.8,.3,t,{drive:true,turYaw:-.2});
  heroAt(-.8,0,2.2,t,'worry',1.05,armsUp(-.8,0,2.2,1.8,.54),.12,{yaw:.3,pitch:-.1,tilt:0});
  manAt(0,.7,0,1.95,t,'surprise',1.45,null,.2);
 }else if(idx===7){ // l8 snow foxholes shells
  setGun(guns[0],3.4,0,-6.2,-.2,t,.42,recoilAt(t,1.3,.3));
  setTank(t34s[0],-3.0,-.3,-5.2,.18,t,{turYaw:.22,recoil:recoilAt(t,1.9,.5)});
  tracerRun(t,2.2,-4.8,10);
  dustBurst(1.8,.4,-3.6,clamp01((t%.7)/.7),1.5);
  smokeAt(t,-2.5,2.8,-6.0,true,1.8,1.2);
  heroAt(-.85,0,2.15,t,'effort',1.0,null,.3,{yaw:.3,pitch:-.2,tilt:0});
  manAt(0,.8,0,1.95,t,'worry',1.45,armsUp(.8,0,1.95,1.78,.5),.16);
  manAt(1,1.95,0,2.45,t,'tired',1.65,null,.3,{yaw:.1,pitch:.4,tilt:0});
 }else if(idx===8){ // l9 no supply planes: grey sky, grounded truck, empty chutes none
  setTruck(trucks[0],.2,0,-4.6,.1,t);
  smokeAt(t,0,3.4,-7.0,true,2.6,2.8);
  flagSU.visible=true;flagSU.position.set(-2.6,0,1.1);waveFlag(flagSU,t,0,.35);
  heroAt(-1.4,0,2.2,t,'tired',.9,null,.28,{yaw:.2,pitch:.3,tilt:0});
  manAt(0,.3,0,1.95,t,'tired',1.45,null,.3,{yaw:.1,pitch:.42,tilt:0});
  manAt(1,1.7,0,2.45,t,'calm',1.65,null,.2,{yaw:.1,pitch:-.35,tilt:0});
 }else if(idx===9){ // l10 white flag approaches
  whiteFlagPole.visible=true;
  whiteFlagPole.position.set(lerp(2.6,.7,u),0,-3.0);whiteFlagPole.scale.setScalar(1.25);
  whiteFlagPole.userData.flag.rotation.y=Math.sin(t*5)*.4;
  deAt(0,lerp(3.1,1.25,u),0,-2.5,t,'calm',1.9,null,.18);
  deAt(1,lerp(3.9,2.0,u),0,-3.5,t,'calm',1.9,null,.18);
  setTank(t34s[0],-3.2,-.2,-5.4,.16,t,{turYaw:.3});
  heroAt(-1.35,0,2.15,t,'calm',.92,pointHand(-1.35,0,2.15,.95),.08,{yaw:.48,pitch:-.05,tilt:0});
  manAt(0,.35,0,1.92,t,'calm',1.45,null,.16);
 }else if(idx===10){ // l11 demand paper
  demandPaper.visible=true;demandPaper.position.set(.5,.45,-4.4);demandPaper.rotation.y=-.08;
  deAt(0,2.2,0,2.3,t,'calm',1.7,null,.14);
  deAt(1,3.1,0,2.7,t,'calm',1.85,null,.14);
  heroAt(-1.5,0,2.15,t,'worry',.88,pointHand(-1.5,0,2.15,1.0),.1,{yaw:.52,pitch:-.1,tilt:0});
  manAt(0,-.2,0,1.92,t,'worry',1.45,null,.2);
 }else if(idx===11){ // l12 two hours: demand + ticking men
  demandPaper.visible=true;demandPaper.position.set(-.6,.7,-7.6);demandPaper.scale.setScalar(.86);
  setTank(t34s[0],2.2,-.2,-4.8,-.1,t,{turYaw:-.15});
  heroAt(-1.35,0,2.15,t,'calm',.92,armsUp(-1.35,0,2.15,1.84,.55),.08,{yaw:.4,pitch:-.12,tilt:0});
  manAt(0,.55,0,1.92,t,'worry',1.45,waveHand(.55,0,1.92,t,1),.1);
  manWalk(1,-3.4,.1,0,2.9,u,t,'effort');
 }else if(idx===12){ // l13 McAuliffe reads, one word back
  demandPaper.visible=true;demandPaper.position.set(1.7,.5,-5.2);demandPaper.scale.setScalar(.8);
  demandPaper.rotation.y=-.35;
  flagSU.visible=true;flagSU.position.set(-2.6,0,1.1);waveFlag(flagSU,t,1);
  heroAt(-.7,0,2.2,t,'proud',1.02,pointHand(-.7,0,2.2,.95),.08,{yaw:.4,pitch:-.12,tilt:0});
  manAt(0,.75,0,1.95,t,'grin',1.45,waveHand(.75,0,1.95,t,2),.06);
  manAt(1,1.95,0,2.45,t,'calm',1.65,null,.14);
 }else if(idx===13){ // l14 NUTS paper huge centre
  nutsPaper.visible=true;nutsPaper.position.set(.75,.05,-4.4);nutsPaper.rotation.y=-.06;
  const pop=1+Math.sin(Math.min(1,u*3)*Math.PI)*.06;nutsPaper.scale.setScalar(pop);
  flagSU.visible=true;flagSU.position.set(-2.7,0,1.1);waveFlag(flagSU,t,0);
  heroAt(-1.5,0,2.2,t,'laugh',.9,armsUp(-1.5,0,2.2,1.92,.58),.04);
  manAt(0,.9,0,1.95,t,'laugh',1.45,armsUp(.9,0,1.95,1.88,.54),.04);
  manAt(1,2.1,0,2.5,t,'laugh',1.65,waveHand(2.1,0,2.5,t,3),.05);
 }else if(idx===14){ // l15 go to hell: Harper explains, Germans walk off
  nutsPaper.visible=true;nutsPaper.position.set(-.7,.7,-7.8);nutsPaper.scale.setScalar(.84);
  deAt(0,lerp(1.6,3.6,u),0,2.35,t,'tired',2.2,null,.3,{yaw:.1,pitch:.45,tilt:0});
  deAt(1,lerp(2.6,4.4,u),0,2.7,t,'tired',2.3,null,.3,{yaw:0,pitch:.45,tilt:0});
  heroAt(-1.35,0,2.15,t,'laugh',.92,pointHand(-1.35,0,2.15,.95),.06,{yaw:.48,pitch:-.1,tilt:0});
  manAt(0,.4,0,1.92,t,'laugh',1.45,armsUp(.4,0,1.92,1.86,.54),.05);
 }else if(idx===15){ // l16 sky clears: sun, C-47 enters
  flyC47(cargoPlanes[0],lerp(-6,2.2,u),5.0,-6.5,t,-.35);
  setTank(t34s[0],-2.7,0,-4.6,.14,t,{turYaw:.2});
  flagSU.visible=true;flagSU.position.set(2.55,0,1.15);waveFlag(flagSU,t,2);
  heroAt(-.85,0,2.2,t,'laugh',1.05,armsUp(-.85,0,2.2,1.9,.58),.05,{yaw:.35,pitch:-.3,tilt:0});
  manAt(0,.75,0,1.95,t,'laugh',1.45,waveHand(.75,0,1.95,t,2),.05);
 }else if(idx===16){ // l17 supplies fall: C-47s + parachutes
  flyC47(cargoPlanes[0],-6.5+((t*2.2)%15),5.35,-6.8,t,-.32);
  cargoPlanes[1].scale.setScalar(.82);
  flyC47(cargoPlanes[1],-8+((t*2.0+5)%16),6.5,-9.5,t,-.3);
  chutesAt(t,true);
  setTruck(trucks[0],2.6,0,-4.4,-.08,t);
  heroAt(-1.2,0,2.2,t,'laugh',.98,armsUp(-1.2,0,2.2,1.9,.58),.04,{yaw:.4,pitch:-.3,tilt:0});
  manWalk(0,-2.6,.7,0,2.8,u,t,'grin');
  manAt(1,1.2,0,1.95,t,'laugh',1.5,waveHand(1.2,0,1.95,t,3),.05);
 }else if(idx===17){ // l18 Patton tanks break ring
  ring.visible=true;ring.scale.set(1,1,.62);
  setTank(t34s[0],lerp(-4.2,-.6,u),0,-4.3,-.04,t,{drive:true,recoil:recoilAt(t,2.0,.6)});
  t34s[1].scale.setScalar(.86);setTank(t34s[1],lerp(-7.5,-4.4,u),0,-7.0,.03,t,{drive:true});
  t34s[2].scale.setScalar(.8);setTank(t34s[2],lerp(-6.4,-3.2,u),0,-8.6,-.02,t,{drive:true,turYaw:-.15});
  tigers[0].scale.setScalar(.82);
  setTank(tigers[0],3.6,-.12,-6.4,Math.PI-.2,t,{burn:.5,roll:.04});
  smokeAt(t,3.6,3.0,-7.0,true,1.7,.9);
  tracerRun(t,2.4,-5.2,8);
  dustBurst(-1,.3,-4.5,clamp01((t%.65)/.65),1.8);
  flagSU.visible=true;flagSU.position.set(-2.6,0,1.1);waveFlag(flagSU,t,1);
  heroAt(-.85,0,2.2,t,'laugh',1.05,armsUp(-.85,0,2.2,1.9,.58),.05);
  manAt(0,.8,0,1.95,t,'laugh',1.45,waveHand(.8,0,1.95,t,2),.05);
 }else if(idx===18){ // l19 corridor opens: trucks + tanks stream in
  setTruck(trucks[0],lerp(-4.8,1.4,u),0,-3.7,.03,t);
  setTank(t34s[0],lerp(-6.5,-2.6,u),0,-6.6,.05,t,{drive:true});
  t34s[1].scale.setScalar(.85);setTank(t34s[1],3.4,0,-5.6,-.14,t,{turYaw:-.2});
  flagSU.visible=true;flagSU.position.set(2.55,0,1.15);flagSU.scale.setScalar(1.1);waveFlag(flagSU,t,2);
  heroAt(-1.2,0,2.2,t,'laugh',.98,armsUp(-1.2,0,2.2,1.9,.58),.04);
  manAt(0,.7,0,1.95,t,'laugh',1.45,armsUp(.7,0,1.95,1.86,.54),.05);
 }else{ // l20 offensive failed: dawn finale, flag, tanks, C-47
  flagSU.visible=true;flagSU.position.set(-2.3,0,1.15);flagSU.scale.setScalar(1.0);waveFlag(flagSU,t,1);
  setTank(t34s[0],-.2,0,-4.5,-.12,t,{turYaw:.16});
  t34s[1].scale.setScalar(.84);setTank(t34s[1],-4.8,0,-7.6,.05,t,{drive:true});
  setTruck(trucks[0],3.9,0,-6.2,-.1,t);
  flyC47(cargoPlanes[0],-7+((t*2.4)%15),5.7,-7.5,t,-.32);
  chutesAt(t,true);
  const hy=Math.abs(Math.sin(t*4.4))*.1;
  heroAt(-.75,hy,2.2,t,'laugh',1.1,armsUp(-.75,hy,2.2,1.9,.58),.05);
  const my=Math.abs(Math.sin(t*4.6+1.5))*.1;
  manAt(0,.9,my,1.95,t,'laugh',1.45,armsUp(.9,my,1.95,1.86,.54),.05);
  manAt(1,2.15,0,2.45,t,'grin',1.65,waveHand(2.15,0,2.45,t,3),.06);
 }
 ctx.setFocus(V(...s[5]),{range:3.8,max:4});
}
return{dur:L.DUR,camAt,update,
 cuts:SHOTS.slice(1).map(s=>({t:s[0],why:'new sentence moment'})),
 noDof:[],mbMin:()=>2};
}
