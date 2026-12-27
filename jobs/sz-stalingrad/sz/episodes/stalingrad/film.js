// Stalingrad — Nov 1942-Feb 1943, Operation Uranus pocket. Segment Zero big-war special (HQ). Winter ruined city + frozen Volga, no gore, no swastika (cross only).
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
let seed=19421119; const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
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
const earthTex=procTex(1024,512,(g,w,h)=>{g.fillStyle='#c7ced6';g.fillRect(0,0,w,h);
 const cols=['#d7dde4','#b9c2cc','#a8b2bc','#8d949c','#c2b8a6','#9aa4ae'];
 for(let i=0;i<260;i++){g.fillStyle=cols[i%cols.length];g.globalAlpha=.25+rnd()*.4;
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,30+rnd()*150,12+rnd()*46,rnd()*.6-.3,0,7);g.fill();}
 g.globalAlpha=1;
 for(let i=0;i<5200;i++){g.strokeStyle=`rgba(${90+rnd()*60|0},${95+rnd()*55|0},105,${.25+rnd()*.5})`;
  g.lineWidth=1.4;const x=rnd()*w,y=rnd()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+(rnd()-.5)*7,y-7-rnd()*13);g.stroke();}
 for(let i=0;i<700;i++){g.fillStyle=`rgba(52,38,20,${.1+rnd()*.25})`;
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
const wheatM=mat(0x8a7a5c,{roughness:1}),wheatD=mat(0x6e6250,{roughness:1});
const grassM=mat(0x5c665e,{flatShading:true}),concreteM=mat(0x9aa0a2,{roughness:.95});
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
 if(kind==='su'){g.fillStyle='#b8282e';g.fillRect(0,0,512,320);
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
const flagSU=flagPole('su'),flagDE=flagPole('de');
// ============ STEPPE: ground, wheat (instanced), dirt road, hills, village ============
const STEPPE=new THREE.Group();ctx.scene.add(STEPPE);
{
 const ground=put(STEPPE,new THREE.Mesh(new THREE.PlaneGeometry(150,80),earthM),0,-.02,-16,false);
 ground.rotation.x=-Math.PI/2;
 const road=box(STEPPE,2.7,.05,44,mat(0x9fb2c2,{roughness:.6}),.4,.01,-16);road.castShadow=false;
 for(const off of[-.85,.85]){const rut=box(STEPPE,.5,.06,44,mat(0x6b5230,{roughness:1}),.4+off,.015,-16);rut.castShadow=false;}
 const bandCols=[0xd7dde4,0xb9c2cc,0xc9cfd6,0xaeb8c2,0xe2e7ec];
 for(let i=0;i<7;i++){const b=box(STEPPE,26,.07,7,mat(bandCols[i%5],{roughness:1}),
   -34+i*11.5,.02,-25-(i%2)*7);b.castShadow=false;b.rotation.y=(i%3-1)*.14;}
 for(const[hx,hz,hs]of[[-24,-38,15],[2,-42,19],[27,-38,14]]){
  const hill=sph(STEPPE,1,mat(0xc2ccd6,{flatShading:true}),hx,-.4,hz,18,10);hill.scale.set(hs,2.6,5);}
 for(let i=0;i<26;i++){const x=-30+rnd()*60,z=-27-rnd()*6;
  cyl(STEPPE,.09,.14,1.5,timberD,x,.7,z,6);
  const cr=sph(STEPPE,.85+rnd()*.6,grassM,x,1.9+rnd()*.5,z,9,7);cr.scale.y=.82;}
 for(const[vx,vz]of[[13.5,-24],[16,-25.5],[18.6,-24.2]]){
  box(STEPPE,2.0,1.3,1.6,creamM,vx,.65,vz);
  const rf=cone(STEPPE,1.55,.95,mat(0x8c4a34),vx,1.78,vz,4);rf.rotation.y=Math.PI/4;rf.scale.z=.72;}
 box(STEPPE,1.1,2.6,1.1,creamM,15.8,1.3,-27);
 const dome=sph(STEPPE,.72,mat(0x3d6a8c,{metalness:.4,roughness:.4}),15.8,3.15,-27,14,10);dome.scale.y=1.25;
 cone(STEPPE,.12,.8,basic(0xffd27a),15.8,4.3,-27,8);
 for(let i=0;i<14;i++){const x=-13+rnd()*26,z=-2-rnd()*15,r=.7+rnd()*1.1;
  const cr=cyl(STEPPE,r,r*1.15,.14,dirtD,x,.03,z,18);cr.castShadow=false;
  const rimT=put(STEPPE,new THREE.Mesh(new THREE.TorusGeometry(r,.16,7,22),dirtM),x,.06,z,false);
  rimT.rotation.x=Math.PI/2;rimT.scale.y=.75;}
 for(let i=0;i<20;i++){const x=-14+rnd()*28,z=1.5-rnd()*17;
  if(Math.abs(x-.4)<2.4)continue;
  const b=sph(STEPPE,.34+rnd()*.3,grassM,x,.3,z,8,6);b.scale.y=.7;}
 for(let i=0;i<16;i++){const x=-9+rnd()*18,z=1.2-rnd()*9;
  if(Math.abs(x-.4)<2.2)continue;
  cyl(STEPPE,.03,.04,1.15,grassM,x,.57,z,6);
  const hd=cyl(STEPPE,.21,.21,.07,mat(0x7d7668),x,1.22,z,14);hd.rotation.x=1.1;
  const ctr=cyl(STEPPE,.11,.11,.09,mat(0x4e3420),x,1.24,z+.03,12);ctr.rotation.x=1.1;}
}
{
 const N=260,dummy=new THREE.Object3D(),spots=[];
 while(spots.length<N){const x=-17+rnd()*34,z=3.4-rnd()*24;
  if(Math.abs(x-.4)<2.1&&z<2)continue; if(z>1.1&&rnd()<.82)continue; spots.push([x,z]);}
 const stalkGeo=new THREE.CylinderGeometry(.012,.02,1,5);stalkGeo.translate(0,.5,0);
 const headGeo=new THREE.ConeGeometry(.048,.3,6);headGeo.translate(0,.15,0);
 const stalks=new THREE.InstancedMesh(stalkGeo,wheatD,N);
 const heads=new THREE.InstancedMesh(headGeo,wheatM,N);
 spots.forEach(([x,z],i)=>{const h=.66+rnd()*.42,tilt=(rnd()-.5)*.34,ry=rnd()*6.28;
  dummy.position.set(x,0,z);dummy.rotation.set(tilt,ry,tilt*.7);dummy.scale.set(1,h,1);
  dummy.updateMatrix();stalks.setMatrixAt(i,dummy.matrix);
  dummy.position.set(x+Math.sin(tilt)*h*.9,h*.96,z);dummy.scale.set(1,1,1);
  dummy.updateMatrix();heads.setMatrixAt(i,dummy.matrix);});
 stalks.castShadow=heads.castShadow=false;stalks.receiveShadow=heads.receiveShadow=true;
 STEPPE.add(stalks,heads);
}
// ============ DEFENCES: trench zigzag, sandbags, mines, barbed wire, dragon teeth ============
const DEFENCE=new THREE.Group();ctx.scene.add(DEFENCE);
{
 const segX=[-9,-6,-3,0,3,6,9];
 for(let i=0;i<segX.length-1;i++){const x0=segX[i],x1=segX[i+1];
  const z0=-2.6+(i%2?.85:-.85),z1=-2.6+((i+1)%2?.85:-.85);
  const len=Math.hypot(x1-x0,z1-z0),ang=Math.atan2(z1-z0,x1-x0);
  const slot=box(DEFENCE,len,.5,1.15,dirtD,(x0+x1)/2,-.16,(z0+z1)/2);slot.rotation.y=-ang;
  const par=box(DEFENCE,len,.42,1.0,dirtM,(x0+x1)/2,.12,(z0+z1)/2-.95);par.rotation.y=-ang;
  for(let k=0;k<6;k++){const u=(k+.5)/6;
   const pl=box(DEFENCE,.16,.78,.1,timberM,lerp(x0,x1,u),.1,lerp(z0,z1,u)+.55);pl.rotation.y=-ang;}
  for(let k=0;k<9;k++){const u=(k+.5)/9;
   const sb=sph(DEFENCE,.3,sandbagM,lerp(x0,x1,u),.42,lerp(z0,z1,u)-.95,10,7);
   sb.scale.set(1.25,.55,.8);sb.rotation.y=rnd()*.6;}}
 for(let i=0;i<15;i++){const x=-5.6+i*.8;
  const sb=sph(DEFENCE,.3,i%2?sandbagM:mat(0x8a764e),x,.1,3.45,10,7);sb.scale.set(1.3,.5,.8);
  const sb2=sph(DEFENCE,.28,sandbagM,x+.35,.32,3.58,10,7);sb2.scale.set(1.25,.48,.75);}
 box(DEFENCE,12,.3,1.1,dirtM,0,-.08,3.8);
 for(let r=0;r<3;r++)for(let i=0;i<11;i++){
  const x=-8.5+i*1.7+(r%2?.8:0),z=-6.2-r*1.5;
  cyl(DEFENCE,.34,.38,.17,mat(0x3a4034,{metalness:.3,roughness:.6}),x,.09,z,16);
  cyl(DEFENCE,.1,.13,.12,darkM,x,.22,z,10);}
 for(const sx of[-6.5,0,6.5]){cyl(DEFENCE,.05,.06,1.25,timberM,sx,.62,-5.5,7);
  const sign=textPlate('MINES',1.25,.42,'#e8e2d2','#b8282e',230);put(DEFENCE,sign,sx,1.25,-5.5);}
 for(const wz of[-4.6,-5.3]){
  for(let i=0;i<9;i++){const x=-9.6+i*2.4;
   const post=cyl(DEFENCE,.045,.06,1.25,timberD,x,.62,wz,7);post.rotation.z=(i%2?.1:-.08);}
  for(let i=0;i<30;i++){const x=-9.6+i*.66;
   const coil=put(DEFENCE,new THREE.Mesh(new THREE.TorusGeometry(.34,.022,5,18),steelM),x,.55,wz,false);
   coil.rotation.y=Math.PI/2+(i%2?.35:-.35);coil.rotation.x=(i%3)*.4;}}
 for(let i=0;i<10;i++){const x=-8.1+i*1.8;
  const tooth=cone(DEFENCE,.62,1.05,concreteM,x,.5,-8.6,4);tooth.rotation.y=Math.PI/4;}
 const bk=new THREE.Group();bk.position.set(-5.4,0,-1.4);bk.rotation.y=.3;DEFENCE.add(bk);
 box(bk,2.6,1.15,2.0,dirtM,0,.55,0);
 for(let i=0;i<6;i++){const log=cyl(bk,.14,.14,2.9,timberM,-1.15+i*.46,1.28,0,9);log.rotation.x=Math.PI/2;}
 box(bk,1.5,.3,.12,darkM,0,.85,1.02);
 const bkSign=textPlate('HQ',.8,.5,'#4c6238','#ffd27a',300);put(bk,bkSign,0,1.62,1.05);
 for(const[cx,cz]of[[4.6,-1.2],[5.4,-1.5],[-3.9,-.9]]){
  box(DEFENCE,.95,.55,.65,timberM,cx,.28,cz);box(DEFENCE,.95,.5,.65,timberD,cx+.1,.8,cz);
  for(let i=0;i<4;i++){cyl(DEFENCE,.09,.11,.62,mat(0x8a7a3a,{metalness:.5,roughness:.4}),
    cx-.75,.31,cz-.35+i*.24,10);cone(DEFENCE,.09,.24,steelM,cx-.75,.74,cz-.35+i*.24,10);}}
 for(const[dx,dz]of[[3.6,2.6],[-3.7,2.7]]){cyl(DEFENCE,.3,.3,.85,mat(0x4c6238),dx,.43,dz,14);
  const ring=put(DEFENCE,new THREE.Mesh(new THREE.TorusGeometry(.3,.03,6,20),darkM),dx,.62,dz,false);
  ring.rotation.x=Math.PI/2;}
}

// ============ CITY: ruined Stalingrad blocks, factory chimney, frozen Volga ============
const CITY=new THREE.Group();ctx.scene.add(CITY);
{
 const wallCols=[0x9a8d7a,0x8d8074,0xa89a84,0x7d7468,0x96876e];
 const winM=mat(0x22282e,{roughness:.9});
 function ruin(x,z,w,h,d,ry=0,broken=.35){
  const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;CITY.add(g);
  const wm=mat(wallCols[Math.abs(x*7+z|0)%wallCols.length],{roughness:1});
  box(g,w,h,d,wm,0,h/2,0);
  // jagged broken top: snow-capped chunks
  for(let i=0;i<5;i++){const bw=w/5;
   if(rnd()<broken)continue;
   box(g,bw,.5+rnd()*1.1,d*.92,wm,-w/2+bw*(i+.5),h+.3,z*0,);
   box(g,bw,.14,d*.96,mat(0xe6ebf0,{roughness:1}),-w/2+bw*(i+.5),h+.85+rnd()*.5,0);}
  const rows=Math.max(2,Math.floor(h/1.15)),cols=Math.max(2,Math.floor(w/1.05));
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
   if(rnd()<.28)continue;
   box(g,.52,.72,.06,winM,-w/2+(c+.5)*(w/cols),.85+r*1.15,d/2+.03);}
  // rubble at base
  for(let i=0;i<7;i++){const rb=sph(g,.3+rnd()*.45,mat(0x8d929a,{flatShading:true}),
    -w/2+rnd()*w,.18,d/2+.5+rnd()*.9,7,5);rb.scale.y=.55;
   const sn=sph(g,.26+rnd()*.3,mat(0xe6ebf0),-w/2+rnd()*w,.3,d/2+.6+rnd()*.7,8,6);sn.scale.y=.4;}
  return g;}
 ruin(-9.5,-13,5.5,6.5,3,.12);ruin(-4.2,-14.5,4.6,8.2,3,-.06);ruin(1.2,-13.5,5.2,5.6,3,.05);
 ruin(6.4,-14.8,4.8,7.4,3,-.1);ruin(11.2,-13.2,5.0,6.0,3,.14);
 ruin(-12.5,-9.5,4.2,4.6,2.6,.35);ruin(13,-9.8,4.4,5.0,2.6,-.32);
 ruin(-7.8,-18,6,9,3.4,.04);ruin(4.8,-18.5,6.4,8.4,3.4,-.04);
 // factory chimney + water tower silhouette
 cyl(CITY,.55,.8,9.5,mat(0x8a5a44,{roughness:1}),-6.8,4.75,-16.5,14);
 cyl(CITY,.62,.62,.5,mat(0xe6ebf0),-6.8,9.6,-16.5,14);
 cyl(CITY,.16,.2,5.2,timberD,9.6,2.6,-16,8);
 const wt=cyl(CITY,1.0,1.0,1.7,mat(0x7d8a94,{metalness:.3,roughness:.6}),9.6,6.0,-16,16);
 cone(CITY,1.2,.8,mat(0xe6ebf0),9.6,7.25,-16,16);
 // department-store sign block (Paulus HQ building, generic)
 const sign=textPlate('STALINGRAD',4.6,1.0,'#3a3f45','#ffd27a',150);
 put(CITY,sign,4.4,5.3,-11.8);
 // frozen Volga strip behind/right + ice slabs
 const river=box(CITY,60,.08,7,mat(0xa9c4d8,{metalness:.15,roughness:.32}),0,.02,-24);river.castShadow=false;
 for(let i=0;i<22;i++){const sl=box(CITY,1+rnd()*2.2,.16,.8+rnd(),mat(0xdce8f2,{roughness:.7}),
   -26+rnd()*52,.1,-21.5-rnd()*4.5);sl.rotation.y=rnd()*.8;sl.castShadow=false;}
 const volga=textPlate('VOLGA',2.6,.7,'#2e4a5e','#cfe6f5',210);
 put(CITY,volga,8.6,1.5,-20.6);
 // bare winter trees
 for(let i=0;i<16;i++){const x=-15+rnd()*30,z=-6-rnd()*6;
  cyl(CITY,.05,.09,1.9,timberD,x,.95,z,6);
  for(let b=0;b<3;b++){const br=cyl(CITY,.02,.035,1.0,timberD,x+(b-1)*.3,2.1,z,5);
   br.rotation.z=(b-1)*.7;}}
 // snow drifts foreground sides
 for(const[dx,dz,ds]of[[-5.5,2.8,1.6],[5.8,2.6,1.8],[-7.5,-1,2.2],[7.6,-1.2,2.0]]){
  const dr=sph(CITY,ds,mat(0xe9eef3,{roughness:1}),dx,-ds*.55,dz,14,9);dr.scale.y=.62;}
}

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
  const mk=textPlate(su?'★':'✚',.78,.78,su?'#4c6238':'#6d6f6a',su?'#e33a3a':'#14161a',700);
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
 g.userData.prop.rotation.x=t*36+g.userData.ph;}
// ============ BOARDS ============
function bigBoard(drawFn){
 const g=new THREE.Group();ctx.scene.add(g);
 const c=document.createElement('canvas');c.width=1024;c.height=700;drawFn(c.getContext('2d'));
 const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
 box(g,7.0,4.9,.2,timberM,0,3.0,-.14);
 const face=put(g,new THREE.Mesh(new THREE.PlaneGeometry(6.6,4.5),
  new THREE.MeshStandardMaterial({map:tex,roughness:.85})),0,3.0,0);face.castShadow=false;
 for(const sx of[-2.8,2.8])cyl(g,.1,.13,1.0,timberM,sx,.45,0,8);
 return g;}
const salientBoard=bigBoard(g=>{
 g.fillStyle='#e8dcc0';g.fillRect(0,0,1024,700);
 g.fillStyle='#a9c4d8';g.fillRect(760,0,264,700);
 g.strokeStyle='rgba(120,90,40,.35)';g.lineWidth=3;
 for(let i=0;i<9;i++){g.beginPath();g.moveTo(i*128,0);g.lineTo(i*128,700);g.stroke();
  g.beginPath();g.moveTo(0,i*88);g.lineTo(1024,i*88);g.stroke();}
 g.strokeStyle='#b8282e';g.lineWidth=20;
 g.beginPath();g.ellipse(560,350,255,235,0,0,7);g.stroke();
 g.fillStyle='rgba(90,93,88,.30)';
 g.beginPath();g.ellipse(560,350,245,225,0,0,7);g.fill();
 g.fillStyle='#2e3a34';g.font='900 64px Montserrat, sans-serif';g.textAlign='center';
 g.fillText('STALINGRAD',560,375);
 g.fillStyle='#3c3e3a';g.font='900 54px Montserrat, sans-serif';
 g.fillText('6TH ARMY',560,300);g.fillText('~300,000',560,450);
 g.fillStyle='#2e4a5e';g.font='900 56px Montserrat, sans-serif';
 g.save();g.translate(895,350);g.rotate(Math.PI/2);g.fillText('VOLGA',0,0);g.restore();
 const arrow=(x,y,dx,dy)=>{g.strokeStyle='#b8282e';g.lineWidth=34;g.lineCap='round';
  g.beginPath();g.moveTo(x,y);g.lineTo(x+dx,y+dy);g.stroke();
  g.fillStyle='#b8282e';g.beginPath();
  g.moveTo(x+dx*1.22,y+dy*1.22);g.lineTo(x+dx-dy*.42,y+dy+dx*.42);g.lineTo(x+dx+dy*.42,y+dy-dx*.42);
  g.closePath();g.fill();};
 arrow(120,90,230,150);arrow(120,610,230,-150);
 g.fillStyle='#b8282e';g.font='900 52px Montserrat, sans-serif';
 g.fillText('URANUS',170,70);g.fillText('KALACH',300,668);
});
const beltsBoard=bigBoard(g=>{
 g.fillStyle='#2e3a44';g.fillRect(0,0,1024,700);
 g.fillStyle='#ffd27a';g.font='900 72px Montserrat, sans-serif';g.textAlign='center';
 g.fillText('THE POCKET',512,92);
 const rows=[['NO BREAKOUT','#ff8a7a'],['SUPPLY BY AIR','#a8dcff'],['WINTER','#e8e2d2'],
             ['RELIEF FAILED','#ffb3a7'],['RING SHRINKING','#7ee787']];
 rows.forEach(([txt,col],i)=>{const y=195+i*98;
  g.strokeStyle=col;g.lineWidth=7;g.setLineDash(i===1?[26,18]:i===2?[8,14]:[]);
  g.beginPath();g.moveTo(70,y-22);g.lineTo(954,y-22);g.stroke();g.setLineDash([]);
  g.fillStyle=col;g.font='900 58px Montserrat, sans-serif';g.fillText(txt,512,y+42);});
});
// ============ FX ============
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
 m.rotation.z=dir*Math.atan2(Math.cos(u*Math.PI)*.9,17)*2.2;});}
// ============ CAST ============
const heroDef={...MIL.officer_su,base:'#5a6238'};
const hero=R6.make(ctx,heroDef);
const menDefs=[0,1,2,3].map(i=>({...vary('soldier_su',i+1),base:i%2?'#5d6a3c':'#6a7248'}));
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
const deWalk=(i,x0,x1,y,z,u,t,expr='tired')=>walkFig(deMen[i],deDefs[i],x0,x1,y,z,u,t,expr,i+11);
const manWalk=(i,x0,x1,y,z,u,t,expr='effort')=>walkFig(men[i],menDefs[i],x0,x1,y,z,u,t,expr,i+2);
const armsUp=(x,y,z,h=1.84,w=.56)=>({L:{p:V(x+w,y+h,z+.25),kind:'open'},R:{p:V(x-w,y+h,z+.25),kind:'open'}});
const waveHand=(x,y,z,t,ph=0)=>({L:{p:V(x+.55,y+1.86+Math.sin(t*6+ph)*.14,z+.3),kind:'open'},
 R:{p:V(x-.42,y+.85,z+.3),kind:'open'}});
const pointHand=(x,y,z,dx=.85)=>({L:{p:V(x+dx,y+1.58,z+.3),kind:'open'},R:{p:V(x-.42,y+.9,z+.3),kind:'open'}});
// ============ OVERLAY big text, one beat per line (script.txt) ============
const ov=document.createElement('canvas');ov.width=1080;ov.height=1920;
ov.style.cssText='position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:4;pointer-events:none';
document.body.appendChild(ov);const og=ov.getContext('2d');
function overlay(t){
 og.setTransform(1,0,0,1,0,0);og.globalAlpha=1;og.clearRect(0,0,1080,1920);
 const big=(txt,y,size,col='#fff')=>{og.save();og.translate(540,y);
  og.font=`900 ${size}px Montserrat, sans-serif`;og.textAlign='center';og.textBaseline='middle';
  og.lineJoin='round';og.strokeStyle='rgba(24,20,8,.92)';og.lineWidth=size/7;
  og.strokeText(txt,0,0);og.fillStyle=col;og.fillText(txt,0,0);og.restore();};
 if(t<L.TLE(1)){big('300,000 TRAPPED',205,108,'#ffd27a');big('ONE CITY',368,152,'#ff8a7a');}
 else if(t<L.TLE(2)){big('19 NOV 1942',205,138,'#ffd27a');big('OPERATION URANUS',362,92,'#7ee787');}
 else if(t<L.TLE(3)){big('THE 6TH ARMY',212,122,'#ffb3a7');big('INSIDE STALINGRAD',362,86);}
 else if(t<L.TLE(4)){big('NORTH + SOUTH',212,118,'#7ee787');big('THE FLANKS BREAK',362,92);}
 else if(t<L.TLE(5)){big('4 DAYS',205,160,'#ffd27a');big('RING CLOSED: KALACH',362,84,'#ff8a7a');}
 else if(t<L.TLE(6)){big('~300,000 MEN',212,126,'#ffd27a');big('TRAPPED INSIDE',362,112,'#ff8a7a');}
 else if(t<L.TLE(7)){big('HOLD THE CITY',212,118,'#ffb3a7');big('NO BREAKOUT',362,128,'#ff8a7a');}
 else if(t<L.TLE(8)){big('SUPPLY BY AIR',212,116,'#a8dcff');big('THEY WERE PROMISED',362,86);}
 else if(t<L.TLE(9)){big('NEVER ENOUGH',212,122,'#ff8a7a');big('PLANES COULD NOT CARRY IT',362,66);}
 else if(t<L.TLE(10)){big('WINTER CLOSED IN',212,102,'#a8dcff');big('FUEL + FOOD LOW',362,108,'#ffb3a7');}
 else if(t<L.TLE(11)){big('RELIEF PUSHED CLOSE',212,86,'#ffd27a');big('THEN STOPPED SHORT',362,92,'#ff8a7a');}
 else if(t<L.TLE(12)){big('INSIDE THE POCKET',212,96,'#ffd27a');big('THE RING SHRANK',362,112,'#7ee787');}
 else if(t<L.TLE(13)){big('10 JANUARY',205,132,'#ffd27a');big('FINAL ASSAULT',362,120,'#ff8a7a');}
 else if(t<L.TLE(14)){big('AIRFIELDS FELL',212,112,'#ffb3a7');big('THE AIRLIFT DIED',362,108,'#ff8a7a');}
 else if(t<L.TLE(15)){big('30 JANUARY',205,132,'#ffd27a');big('PAULUS: FIELD MARSHAL',362,78,'#ffb3a7');}
 else if(t<L.TLE(16)){big('NEVER BEFORE',212,126,'#ffd27a');big('HAD ONE SURRENDERED',362,86);}
 else if(t<L.TLE(17)){big('31 JANUARY',205,132,'#7ee787');big('PAULUS SURRENDERED',362,82);}
 else if(t<L.TLE(18)){big('2 FEBRUARY',205,132,'#7ee787');big('LAST POCKET GAVE UP',362,92);}
 else if(t<L.TLE(19)){big('91,000 PRISONERS',212,112,'#ffd27a');big('INTO CAPTIVITY',362,112,'#ffb3a7');}
 else{big('AN ENTIRE ARMY GONE',212,76,'#ffd27a');big('THE TURNING POINT',372,96,'#7ee787');}
}
// ============ SHOTS: camera push + arc every shot, keyed L.TLE ============
const SHOTS=[
[0,L.TLE(1),[.6,1.8,8.0,0,1.7,-2.5,48],[-.5,1.62,6.7,0,1.6,-2.5,48],'dawn',[0,1.6,-1.5]],
[L.TLE(1),L.TLE(2),[-1.5,2.7,11.4,.2,2.0,-3,49],[.7,2.45,10.1,.1,1.9,-3,49],'grey',[.1,1.9,-2]],
[L.TLE(2),L.TLE(3),[.7,2.0,9.6,0,2.3,-3,48],[-.6,1.85,8.6,0,2.2,-3,48],'grey',[0,2.1,-2]],
[L.TLE(3),L.TLE(4),[-.8,2.3,10.6,.2,2.1,-3,49],[.6,2.1,9.5,.1,2.0,-3,49],'grey',[.1,2.0,-2]],
[L.TLE(4),L.TLE(5),[.6,1.9,9.2,0,2.2,-3,48],[-.5,1.75,8.2,0,2.1,-3,48],'grey',[0,2.0,-2]],
[L.TLE(5),L.TLE(6),[-1.2,2.4,11.0,.2,1.8,-3,49],[.6,2.2,9.8,.1,1.7,-3,49],'grey',[.1,1.7,-2]],
[L.TLE(6),L.TLE(7),[1.1,2.3,10.8,0,1.9,-3,49],[-.7,2.1,9.6,0,1.8,-3,49],'moon',[0,1.8,-2]],
[L.TLE(7),L.TLE(8),[-1.3,2.2,11.2,0,1.9,-3,49],[.8,2.0,9.9,0,1.8,-3,49],'grey',[0,1.8,-2]],
[L.TLE(8),L.TLE(9),[1.3,2.4,11.4,0,2.0,-3,49],[-.8,2.2,10.1,0,1.9,-3,49],'grey',[0,1.9,-2]],
[L.TLE(9),L.TLE(10),[-1.1,2.1,10.6,.2,1.9,-3,49],[.7,1.95,9.4,.1,1.8,-3,49],'grey',[.1,1.8,-2]],
[L.TLE(10),L.TLE(11),[.8,2.4,11.0,0,2.0,-3,49],[-.7,2.2,9.8,0,1.9,-3,49],'grey',[0,1.9,-2]],
[L.TLE(11),L.TLE(12),[-.6,1.9,9.8,.1,1.9,-3,49],[.5,1.78,8.6,0,1.8,-3,49],'grey',[0,1.8,-2]],
[L.TLE(12),L.TLE(13),[.7,2.1,10.4,0,1.9,-3,49],[-.6,1.95,9.2,0,1.8,-3,49],'grey',[0,1.8,-2]],
[L.TLE(13),L.TLE(14),[-.8,2.2,10.6,.1,2.0,-3,49],[.6,2.05,9.4,0,1.9,-3,49],'grey',[0,1.9,-2]],
[L.TLE(14),L.TLE(15),[1.0,2.2,10.8,0,1.9,-3,49],[-.7,2.05,9.6,0,1.8,-3,49],'grey',[0,1.8,-2]],
[L.TLE(15),L.TLE(16),[-.8,2.3,10.6,.1,2.1,-3,49],[.6,2.1,9.4,0,2.0,-3,49],'moon',[0,2.0,-2]],
[L.TLE(16),L.TLE(17),[1.2,2.3,11.2,0,1.9,-3,49],[-.8,2.1,9.9,0,1.8,-3,49],'grey',[0,1.8,-2]],
[L.TLE(17),L.TLE(18),[-.9,2.3,11.0,.2,2.0,-3,49],[.7,2.1,9.7,.1,1.9,-3,49],'grey',[.1,1.9,-2]],
[L.TLE(18),L.TLE(19),[.8,2.3,11.2,0,2.0,-3,49],[-.7,2.1,9.9,0,1.9,-3,49],'grey',[0,1.9,-2]],
[L.TLE(19),L.DUR,[-.8,2.0,10.8,.2,1.9,-3,49],[.5,1.85,9.3,.1,1.8,-3,49],'dawn',[.1,1.8,-2]],
];
const shotAt=t=>{let s=SHOTS[0];for(const q of SHOTS)if(t>=q[0])s=q;return s;};
const camAt=t=>{const s=shotAt(t),u=ss(seg(t,s[0],s[1]));return s[2].map((a,i)=>lerp(a,s[3][i],u));};
let curState='';
function update(ts,tc){
 const t=tc,s=shotAt(t),idx=SHOTS.indexOf(s),cam=camAt(ts);
 if(idx===0||idx===12){const sh=Math.sin(t*19)*.028;cam[0]+=sh;cam[1]+=sh*.6;}
 cam[1]+=Math.sin(t*1.9)*.045;cam[0]+=Math.sin(t*1.4+1)*.04;
 place(ctx,cam);
 if(s[4]!==curState){ctx.setState(s[4],false,true);curState=s[4];
  ctx.setShadow({cx:0,cz:0,half:30,dist:130});}
 overlay(t);hero.mesh.visible=true;
 for(const p of[...men,...deMen])p.mesh.visible=false;
 STEPPE.visible=true;DEFENCE.visible=true;CITY.visible=true;
 salientBoard.visible=beltsBoard.visible=false;
 flagSU.visible=flagDE.visible=false;flagSU.scale.setScalar(1);flagDE.scale.setScalar(1);
 salientBoard.scale.setScalar(1);beltsBoard.scale.setScalar(1);
 salientBoard.rotation.y=0;beltsBoard.rotation.y=0;
 for(const tk of allTanks){tk.visible=false;tk.scale.setScalar(1);}
 for(const gn of guns){gn.visible=false;gn.scale.setScalar(1);}
 for(const p of allPlanes){p.visible=false;p.scale.setScalar(.92);p.rotation.set(0,0,0);}
 dust.forEach(x=>x.visible=false);smokeAt(t,0,-10,0,false);
 tracers.forEach(m=>m.visible=false);
 const u=ss(seg(t,s[0],s[1]));
 if(idx===0){ // l1 hook: T-34 vs grey tank nose to nose, ruined city behind
  setTank(t34s[0],-2.3,0,-4.5,.1,t,{turYaw:.12,recoil:recoilAt(t,1.7,.4)});
  setTank(tigers[0],2.45,0,-4.9,Math.PI-.08,t,{turYaw:-.1});
  tracerRun(t,2.15,-4.5,6);
  dustBurst(0,.4,-3.4,clamp01((t%.85)/.85),1.2);
  smokeAt(t,2.7,3.4,-6.5,true,1.4,.9);
  heroAt(-.85,0,2.15,t,'proud',1.0,armsUp(-.85,0,2.15,1.9,.58),.1,{yaw:.35,pitch:-.15,tilt:0});
  manAt(0,.75,0,1.95,t,'surprise',1.45,armsUp(.75,0,1.95,1.82,.5),.12);
  deAt(0,1.95,0,2.5,t,'worry',1.7,null,.26);
 }else if(idx===1){ // l2 Operation Uranus: Soviet armour + planes surge
  flagSU.visible=true;flagSU.position.set(-2.6,0,1.1);waveFlag(flagSU,t,0);
  setTank(t34s[0],lerp(-1.4,.8,u),0,-4.3,-.04,t,{drive:true,turYaw:.12,recoil:recoilAt(t,2.1,.5)});
  t34s[1].scale.setScalar(.85);setTank(t34s[1],lerp(-6.0,-4.2,u),0,-7.3,.03,t,{drive:true});
  t34s[2].scale.setScalar(.8);setTank(t34s[2],lerp(4.4,5.6,u),0,-7.9,-.02,t,{drive:true,turYaw:-.18});
  dustBurst(0,.3,-4.6,clamp01((t%.7)/.7),1.7);
  suPlanes.forEach((p,i)=>flyPlane(p,-7.5+((t*2.8+i*2.6)%16),5.8+(i%3)*.75,-7.2,t,-.1,-.32,-.14));
  heroAt(-1.35,0,2.2,t,'effort',.95,armsUp(-1.35,0,2.2,1.9,.58),.08);
  manAt(0,.8,0,1.95,t,'grin',1.45,waveHand(.8,0,1.95,t,2),.06);
 }else if(idx===2){ // l3 Sixth Army inside the city
  flagDE.visible=true;flagDE.position.set(2.55,0,1.15);waveFlag(flagDE,t,1);
  setTank(tigers[0],-.4,0,-4.6,-.08,t,{turYaw:.18});
  tigers[1].scale.setScalar(.8);setTank(tigers[1],4.4,0,-7.6,.1,t,{turYaw:-.2});
  smokeAt(t,-1.5,3.6,-7,true,1.6,1.4);
  deAt(0,-1.7,0,2.3,t,'calm',1.15,null,.18);
  deAt(1,.2,0,2.0,t,'worry',1.45,null,.24);
  heroAt(-.75,0,2.2,t,'worry',1.0,pointHand(-.75,0,2.2,.95),.12,{yaw:.4,pitch:-.05,tilt:0});
 }else if(idx===3){ // l4 pincers strike flanks: pocket map
  salientBoard.visible=true;salientBoard.position.set(.35,.85,-4.6);salientBoard.rotation.y=-.1;
  heroAt(-1.6,0,2.1,t,'proud',.85,pointHand(-1.6,0,2.1,1.05),.1,{yaw:.55,pitch:-.12,tilt:0});
  manAt(0,.75,0,1.9,t,'grin',1.45,waveHand(.75,0,1.9,t,1),.06);
  manWalk(1,3.2,.9,0,2.8,u,t,'effort');
 }else if(idx===4){ // l5 ring closed at Kalach: T-34s meet
  setTank(t34s[0],lerp(-4.2,-2.2,u),0,-4.4,.15,t,{drive:true,turYaw:.2});
  setTank(t34s[1],lerp(4.2,2.3,u),0,-4.8,Math.PI-.15,t,{drive:true,turYaw:-.2});
  flagSU.visible=true;flagSU.position.set(0,0,1.05);waveFlag(flagSU,t,0);
  dustBurst(0,.3,-4.2,clamp01((t%.7)/.7),1.5);
  heroAt(-1.5,0,2.2,t,'laugh',.9,armsUp(-1.5,0,2.2,1.9,.58),.06);
  manAt(0,1.35,0,2.0,t,'laugh',1.55,armsUp(1.35,0,2.0,1.86,.54),.06);
 }else if(idx===5){ // l6 trapped inside: pocket board + grey tank
  beltsBoard.visible=true;beltsBoard.position.set(.4,.55,-5.2);beltsBoard.rotation.y=-.08;beltsBoard.scale.setScalar(.92);
  setTank(tigers[0],-3.6,-.1,-6.8,.3,t,{turYaw:.3});
  deAt(0,1.9,0,2.35,t,'tired',1.6,null,.3,{yaw:.1,pitch:.4,tilt:0});
  heroAt(-1.55,0,2.1,t,'proud',.85,pointHand(-1.55,0,2.1,1.0),.1,{yaw:.55,pitch:-.12,tilt:0});
  manAt(0,.55,0,1.92,t,'grin',1.45,waveHand(.55,0,1.92,t,1),.06);
 }else if(idx===6){ // l7 hold, no breakout: drooping flag, static tank
  flagDE.visible=true;flagDE.position.set(2.5,0,1.15);waveFlag(flagDE,t,1,.45);
  setTank(tigers[0],-.6,-.08,-4.8,-.12,t,{turYaw:.1});
  smokeAt(t,1.8,3.4,-7,true,1.5,1.1);
  deAt(0,-1.9,0,2.35,t,'worry',1.2,null,.26);
  deAt(1,1.75,0,2.3,t,'tired',1.6,null,.3,{yaw:.1,pitch:.4,tilt:0});
  heroAt(-.55,0,2.2,t,'worry',1.05,armsUp(-.55,0,2.2,1.8,.54),.12);
 }else if(idx===7){ // l8 supply by air promised: transport planes + crates
  dePlanes.forEach((p,i)=>{p.scale.setScalar(1.05);flyPlane(p,-8+((t*2.2+i*3.4)%17),5.2+(i%2)*.8,-6.8-(i%2),t,0,-.3);});
  setTank(tigers[0],2.9,-.1,-6.6,Math.PI-.2,t,{});
  heroAt(-1.45,0,2.2,t,'worry',.9,pointHand(-1.45,0,2.2,.95),.12,{yaw:.5,pitch:-.2,tilt:0});
  deAt(0,.7,0,2.0,t,'calm',1.45,waveHand(.7,0,2.0,t,2),.1);
  deAt(1,1.95,0,2.45,t,'calm',1.65,null,.18);
 }else if(idx===8){ // l9 never enough: few planes, smoke, tired men
  dePlanes.slice(0,2).forEach((p,i)=>flyPlane(p,-8+((t*2.0+i*6)%17),6.2+i*.7,-8,t,-.05,-.3));
  setTank(tigers[0],-.8,-.18,-5.2,-.16,t,{burn:.35,roll:.04});
  smokeAt(t,-.8,3.2,-5.8,true,1.7,1.1);
  deAt(0,1.9,0,2.35,t,'tired',1.6,null,.34,{yaw:.1,pitch:.5,tilt:0});
  deAt(1,-2.1,0,2.5,t,'tired',1.15,null,.32,{yaw:0,pitch:.45,tilt:0});
  heroAt(-.8,0,2.2,t,'tired',1.0,null,.26,{yaw:.3,pitch:.3,tilt:0});
 }else if(idx===9){ // l10 winter: grey, stalled tank, hunched men
  setTank(tigers[0],1.6,-.2,-5.4,-.2,t,{roll:.05,pitch:.03});
  tigers[1].scale.setScalar(.82);setTank(tigers[1],-4.4,-.15,-7.4,.25,t,{roll:-.04});
  smokeAt(t,0,3.4,-7.5,true,1.8,1.8);
  deAt(0,-1.8,0,2.35,t,'tired',1.2,null,.36,{yaw:.1,pitch:.55,tilt:0});
  deAt(1,.4,0,2.05,t,'tired',1.45,null,.34,{yaw:0,pitch:.5,tilt:0});
  heroAt(-.75,0,2.25,t,'tired',1.0,null,.3,{yaw:.3,pitch:.35,tilt:0});
 }else if(idx===10){ // l11 relief stopped short: grey armour vs T-34 wall
  setTank(tigers[0],lerp(3.4,2.5,u),0,-4.7,Math.PI-.1,t,{drive:true,recoil:recoilAt(t,1.9,.6)});
  setTank(t34s[0],-2.7,0,-4.3,.1,t,{turYaw:.15,recoil:recoilAt(t,1.7,.2)});
  tracerRun(t,2.2,-4.5,8);
  dustBurst(0,.35,-3.8,clamp01((t%.7)/.7),1.4);
  heroAt(-.85,0,2.15,t,'effort',1.0,armsUp(-.85,0,2.15,1.88,.56),.12);
  deAt(0,2.0,0,2.4,t,'worry',1.65,null,.28);
 }else if(idx===11){ // l12 ring shrinking: pocket board closer + guns
  beltsBoard.visible=true;beltsBoard.position.set(-.4,.7,-7.6);beltsBoard.scale.setScalar(.86);
  setTank(t34s[0],1.7,-.25,-4.8,.12,t,{turYaw:.18,recoil:recoilAt(t,1.8,.4)});
  setGun(guns[0],-3.9,0,-5.8,.25,t,.42,recoilAt(t,1.3,.2));
  flagSU.visible=true;flagSU.position.set(2.55,0,1.15);waveFlag(flagSU,t,2);
  heroAt(-1.35,0,2.15,t,'proud',.92,pointHand(-1.35,0,2.15,.95),.09);
  manAt(0,.55,0,1.92,t,'grin',1.45,waveHand(.55,0,1.92,t,1),.06);
 }else if(idx===12){ // l13 final assault 10 Jan: artillery + T-34 mass
  setGun(guns[0],-.4,0,-4.8,.1,t,.44,recoilAt(t,1.25,.3));
  guns[1].scale.setScalar(.85);setGun(guns[1],-4.3,0,-6.8,.2,t,.46,recoilAt(t,1.4,.9));
  setTank(t34s[0],lerp(-1.2,.9,u),0,-6.9,-.03,t,{drive:true,turYaw:.1});
  tracerRun(t,2.5,-5.6,10);
  smokeAt(t,1.5,3.6,-8,true,2.0,1.8);
  heroAt(-.9,0,2.2,t,'effort',1.05,armsUp(-.9,0,2.2,1.88,.56),.1);
  manAt(0,.85,0,1.95,t,'effort',1.45,null,.28);
 }else if(idx===13){ // l14 airfields fell: downed transport, smoke
  const dp=dePlanes[0];dp.visible=true;dp.scale.setScalar(1.25);
  dp.position.set(-.6,.55,-5.2);dp.rotation.set(.5,-.4,.28);dp.userData.prop.rotation.x=0;
  setTank(t34s[0],3.4,0,-6.8,-.25,t,{turYaw:-.3});
  smokeAt(t,-.6,2.2,-5.6,true,1.6,1.0);
  deAt(0,2.0,0,2.35,t,'tired',1.6,null,.34,{yaw:.1,pitch:.5,tilt:0});
  heroAt(-1.45,0,2.2,t,'proud',.9,pointHand(-1.45,0,2.2,.95),.1);
  manAt(0,.4,0,1.95,t,'grin',1.45,waveHand(.4,0,1.95,t,2),.06);
 }else if(idx===14){ // l15 Paulus field marshal: flag up, officer figure
  flagDE.visible=true;flagDE.position.set(-2.6,0,1.1);waveFlag(flagDE,t,1,.15);
  setTank(tigers[0],1.2,-.1,-5.6,-.14,t,{});
  deAt(0,-.9,0,2.15,t,'calm',1.25,null,.12);
  deAt(1,.75,0,2.35,t,'calm',1.55,null,.16);
  heroAt(-1.7,0,2.3,t,'worry',.85,pointHand(-1.7,0,2.3,.9),.12);
 }else if(idx===15){ // l16 never surrendered: drooping flag, quiet
  flagDE.visible=true;flagDE.position.set(2.5,0,1.15);waveFlag(flagDE,t,1,.7);
  setTank(tigers[0],-1.6,-.2,-5.4,-.18,t,{burn:.3,roll:.05});
  smokeAt(t,-1.4,3.2,-6,true,1.7,1.2);
  deAt(0,.9,0,2.2,t,'tired',1.5,null,.32,{yaw:.1,pitch:.45,tilt:0});
  heroAt(-.85,0,2.2,t,'tired',1.0,null,.26,{yaw:.3,pitch:.3,tilt:0});
 }else if(idx===16){ // l17 Paulus surrendered: hands up, flag down
  flagDE.visible=true;flagDE.position.set(2.6,0,1.2);waveFlag(flagDE,t,1,.95);
  setTank(tigers[0],-2.8,-.2,-6.2,.3,t,{burn:.25,roll:.05});
  deAt(0,-.7,0,2.15,t,'tired',1.3,armsUp(-.7,0,2.15,1.86,.52),.18,{yaw:.1,pitch:.3,tilt:0});
  deAt(1,.85,0,2.3,t,'tired',1.55,armsUp(.85,0,2.3,1.84,.52),.18,{yaw:0,pitch:.3,tilt:0});
  heroAt(-1.75,0,2.3,t,'proud',.85,pointHand(-1.75,0,2.3,.9),.08);
  manAt(0,2.0,0,2.5,t,'calm',1.7,null,.14);
 }else if(idx===17){ // l18 last pocket gave up: SU flag, more hands up
  flagSU.visible=true;flagSU.position.set(-2.55,0,1.15);waveFlag(flagSU,t,0);
  setTank(t34s[0],2.6,0,-5.2,-.2,t,{turYaw:-.25});
  deAt(0,-.6,0,2.15,t,'tired',1.3,armsUp(-.6,0,2.15,1.86,.52),.18);
  deAt(1,.95,0,2.35,t,'tired',1.55,armsUp(.95,0,2.35,1.84,.52),.18);
  deAt(2,2.2,0,2.6,t,'tired',1.75,null,.3,{yaw:0,pitch:.45,tilt:0});
  heroAt(-1.6,0,2.25,t,'proud',.9,armsUp(-1.6,0,2.25,1.88,.54),.07);
 }else if(idx===18){ // l19 91,000 prisoners: column walks past
  flagSU.visible=true;flagSU.position.set(2.55,0,1.15);waveFlag(flagSU,t,2);
  setTank(t34s[0],-3.4,0,-6.6,.2,t,{turYaw:.3});
  deWalk(0,2.8,-.8,0,2.2,u,t,'tired');
  deWalk(1,4.4,.8,0,2.75,u,t,'tired');
  deAt(2,-2.0,0,2.4,t,'tired',1.15,null,.32,{yaw:.1,pitch:.45,tilt:0});
  heroAt(-.95,0,2.25,t,'tired',.95,null,.24,{yaw:.35,pitch:.28,tilt:0});
  manAt(0,1.15,0,1.95,t,'calm',1.5,null,.16);
 }else{ // l20 turning point finale: SU flag + T-34s + planes, dawn
  flagSU.visible=true;flagSU.position.set(-2.55,0,1.15);flagSU.scale.setScalar(1.1);waveFlag(flagSU,t,1);
  setTank(t34s[0],-.2,0,-4.5,-.12,t,{turYaw:.16});
  t34s[1].scale.setScalar(.84);setTank(t34s[1],-4.8,0,-7.6,.05,t,{drive:true});
  t34s[2].scale.setScalar(.8);setTank(t34s[2],4.5,0,-7.9,-.04,t,{drive:true,turYaw:-.2});
  suPlanes.forEach((p,i)=>flyPlane(p,-7.5+((t*2.7+i*2.7)%16),5.9+(i%3)*.75,-6.8,t,.04,-.3,-.12));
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
