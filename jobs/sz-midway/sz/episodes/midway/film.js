// Midway — 5 minutes, 4 carriers, 4 June 1942. Segment Zero big-war special.
// One acted moment per sentence, keyed to word indices (Helio VO).
// Huge aircraft carriers centre-frame, dive bombers, torpedo planes,
// Midway atoll, code-breaker board (AF water trap), map. No gore.
import * as THREE from 'three';
import * as L from './core/layout.js';
import { place, seg, ss } from './core/cam.js';
import * as R6 from './cast/figure.js';
import { CAST_MILITARY as MIL, vary, exOf } from './cast/costumes_military.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const lerp=(a,b,u)=>a+(b-a)*u, clamp01=u=>Math.max(0,Math.min(1,u));
let seed=4406; const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
export async function build(ctx){
const mat=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.94,...o});
const basic=(c,o={})=>new THREE.MeshBasicMaterial({color:c,...o});
function put(p,m,x=0,y=0,z=0,sh=true){m.position.set(x,y,z);m.castShadow=sh;m.receiveShadow=true;p.add(m);return m;}
const box=(p,w,h,d,m,x,y,z)=>put(p,new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m),x,y,z);
const sph=(p,r,m,x,y,z,w=12,h=9)=>put(p,new THREE.Mesh(new THREE.SphereGeometry(r,w,h),m),x,y,z);
const cyl=(p,r0,r1,h,m,x,y,z,n=12)=>put(p,new THREE.Mesh(new THREE.CylinderGeometry(r0,r1,h,n),m),x,y,z);
const cone=(p,r,h,m,x,y,z,n=7)=>put(p,new THREE.Mesh(new THREE.ConeGeometry(r,h,n),m),x,y,z);
// procedural canvas textures (planks, hull panels, sea streaks) — clean Segment-Zero surfaces, no flat slabs
function procTex(w,h,draw,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;
 draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
 t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t;}
const deckTexJP=procTex(1024,256,(g,w,h)=>{g.fillStyle='#8a6f4d';g.fillRect(0,0,w,h);
 for(let y=0;y<h;y+=32){g.fillStyle=y%64?'#947851':'#7e6444';g.fillRect(0,y,w,30);
  g.fillStyle='rgba(40,26,14,.55)';g.fillRect(0,y+30,w,2);}
 for(let i=0;i<900;i++){g.fillStyle=`rgba(${50+rnd()*60|0},${34+rnd()*40|0},18,${.05+rnd()*.12})`;
  g.fillRect(rnd()*w,rnd()*h,20+rnd()*90,2);}
 g.fillStyle='rgba(30,20,10,.35)';for(let x=0;x<w;x+=128)g.fillRect(x,0,3,h);},3,1);
const deckTexUS=procTex(1024,256,(g,w,h)=>{g.fillStyle='#4c5a68';g.fillRect(0,0,w,h);
 for(let y=0;y<h;y+=32){g.fillStyle=y%64?'#546474':'#44525f';g.fillRect(0,y,w,30);
  g.fillStyle='rgba(16,24,32,.6)';g.fillRect(0,y+30,w,2);}
 for(let i=0;i<700;i++){g.fillStyle=`rgba(200,220,235,${.03+rnd()*.07})`;g.fillRect(rnd()*w,rnd()*h,14+rnd()*70,2);}
 g.fillStyle='rgba(14,20,28,.4)';for(let x=0;x<w;x+=128)g.fillRect(x,0,3,h);},3,1);
const hullTex=(base,line)=>procTex(1024,256,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);
 for(let y=0;y<h;y+=42){g.fillStyle=line;g.fillRect(0,y,w,3);}
 for(let x=0;x<w;x+=86){g.fillStyle=line;g.fillRect(x,0,3,h);}
 for(let i=0;i<1600;i++){g.fillStyle=`rgba(0,0,0,${.04+rnd()*.1})`;g.fillRect(rnd()*w,rnd()*h,3,3);}
 for(let x=44;x<w;x+=86)for(const y of[64,148]){g.fillStyle='#141a20';g.beginPath();g.arc(x,y,11,0,7);g.fill();
  g.strokeStyle='rgba(230,235,240,.5)';g.lineWidth=3;g.stroke();}
 const gr=g.createLinearGradient(0,h*.72,0,h);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(8,18,24,.55)');
 g.fillStyle=gr;g.fillRect(0,h*.72,w,h*.28);},2,1);
const seaTex=procTex(1024,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);
 gr.addColorStop(0,'#1a648c');gr.addColorStop(1,'#0e3d5c');g.fillStyle=gr;g.fillRect(0,0,w,h);
 for(let i=0;i<260;i++){const y=rnd()*h,x=rnd()*w,l=30+rnd()*150;
  g.strokeStyle=`rgba(${150+rnd()*80|0},${210+rnd()*40|0},240,${.05+rnd()*.16})`;g.lineWidth=1+rnd()*2.5;
  g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l/2,y-4-rnd()*7,x+l,y);g.stroke();}
 for(let i=0;i<120;i++){g.fillStyle=`rgba(240,250,255,${.1+rnd()*.25})`;
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,4+rnd()*16,1.5+rnd()*3,0,0,7);g.fill();}},6,3);
const glowTex=procTex(256,256,(g,w,h)=>{const gr=g.createRadialGradient(128,128,4,128,128,128);
 gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.35,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');
 g.fillStyle=gr;g.fillRect(0,0,w,h);});
const seaM=mat(0xffffff,{map:seaTex,roughness:.32,metalness:.08}),foamM=basic(0xf4fbff),sandM=mat(0xe3c98f,{roughness:1});
const grassM=mat(0x4e7d3a,{flatShading:true}),steelM=mat(0x6b7682,{metalness:.62,roughness:.38});
const darkM=mat(0x272c33,{metalness:.35,roughness:.6}),hullJP=mat(0xffffff,{map:hullTex('#5f665c','rgba(28,32,28,.5)'),metalness:.28,roughness:.58}),hullUS=mat(0xffffff,{map:hullTex('#4a5d72','rgba(20,30,42,.55)'),metalness:.32,roughness:.52});
const deckM=mat(0xffffff,{map:deckTexJP,roughness:.82}),deckUSM=mat(0xffffff,{map:deckTexUS,roughness:.78}),creamM=mat(0xf2ead8),redM=mat(0xc0272d),timberM=mat(0x6e4a2e);
const glassM=mat(0x5f93a8,{metalness:.1,roughness:.12,transparent:true,opacity:.82});
ctx.scene.add(new THREE.HemisphereLight(0xbfe0ff,0x2a4a3a,.55));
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
function flagMesh(kind,w=1.7,h=1.05){
 const c=document.createElement('canvas');c.width=512;c.height=320;const g=c.getContext('2d');
 if(kind==='us'){for(let i=0;i<7;i++){g.fillStyle=i%2?'#f2ead8':'#b8282e';g.fillRect(0,i*46,512,46);}
  g.fillStyle='#1c3f8c';g.fillRect(0,0,215,172);g.fillStyle='#fff';
  for(let r=0;r<5;r++)for(let q=0;q<6;q++){g.beginPath();g.arc(22+q*36,22+r*34,9,0,7);g.fill();}
 }else{g.fillStyle='#f6f2e8';g.fillRect(0,0,512,320);g.fillStyle='#bc002d';
  g.beginPath();g.arc(256,160,92,0,7);g.fill();}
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
// SEA + foreground deck
const SEA=new THREE.Group();ctx.scene.add(SEA);const waveCaps=[],foamLines=[];
{
 const sea=put(SEA,new THREE.Mesh(new THREE.PlaneGeometry(130,60),seaM),0,-.35,-14,false);
 sea.rotation.x=-Math.PI/2;
 for(let i=0;i<52;i++){const w=sph(SEA,.55,mat(i%2?0x1d6a8c:0x2a84a8,{flatShading:true}),
  -24+rnd()*48,-.55,-20+rnd()*20,9,6);
  w.scale.set(2.6+rnd()*2.6,.5,.95);w.userData={ph:rnd()*6.28,x:w.position.x};waveCaps.push(w);}
 for(let i=0;i<5;i++){const f=box(SEA,70,.05,.28,foamM,0,-.18,-3.2-i*2.1);f.castShadow=false;
  f.userData={ph:i/5};foamLines.push(f);}
 box(SEA,26,.5,4.6,deckUSM,0,-.25,3.4);box(SEA,26,.06,.22,creamM,0,.03,1.55);
 for(let i=0;i<9;i++){box(SEA,.9,.05,.16,basic(0xe8e2d2),-6+i*1.5,.03,3.0);
  box(SEA,.9,.05,.16,creamM,-6+i*1.5,.03,4.35);box(SEA,.3,.05,.3,basic(0x8fa3b5),-5.25+i*1.5,.03,3.7);}
 for(const cx of[-2.6,2.7]){const ring=put(SEA,new THREE.Mesh(new THREE.TorusGeometry(.42,.13,8,24),creamM),cx,.45,4.15);
  const ring2=put(SEA,new THREE.Mesh(new THREE.TorusGeometry(.42,.14,8,24),redM),cx,.45,4.13);ring2.scale.set(1,1,.6);}
 for(const cx of[-3.4,3.5]){box(SEA,.8,.62,.62,timberM,cx,.31,2.6);
  cyl(SEA,.27,.27,.72,mat(0x3d5a78),cx+.75,.36,2.75,12);}
}
function setSea(t){
 waveCaps.forEach(w=>{w.position.x=w.userData.x+Math.sin(t*.7+w.userData.ph)*.9;
  w.position.y=-.55+Math.sin(t*1.5+w.userData.ph)*.1;});
 foamLines.forEach(f=>{const u=(t*.13+f.userData.ph)%1;f.position.z=-2.4-u*9;f.scale.x=.8+u*.3;});
}
// detailed plane mesh: lathe fuselage, rounded tapered wings, canopy, cowling, prop disc, flat insignia
function wingShape(len,chord,sweep=.28){
 // shape x = chord (along fuselage), y = span; rotateX maps span to -z
 const sh=new THREE.Shape();sh.moveTo(chord/2,0);sh.lineTo(chord/2-sweep,len*.82);
 sh.quadraticCurveTo(chord/2-sweep-.08,len,chord*.08,len);
 sh.quadraticCurveTo(-chord*.3,len,-chord/2-sweep*.4,len*.8);sh.lineTo(-chord/2,0);sh.closePath();
 const geo=new THREE.ExtrudeGeometry(sh,{depth:.07,bevelEnabled:true,bevelThickness:.025,bevelSize:.03,bevelSegments:1,curveSegments:10});
 geo.rotateX(-Math.PI/2);return geo;}
function planeMesh(side){
 const g=new THREE.Group();
 const bm=mat(side==='jp'?0x9aa48e:0x3f648c,{metalness:.34,roughness:.42});
 const bm2=mat(side==='jp'?0x7e8a76:0x2f4f73,{metalness:.34,roughness:.46});
 const pts=[];for(const[r,y]of[[.02,-1.65],[.13,-1.45],[.2,-.9],[.27,-.2],[.3,.45],[.29,1.05],[.24,1.5],[.1,1.72]])pts.push(new THREE.Vector2(r,y));
 const fus=put(g,new THREE.Mesh(new THREE.LatheGeometry(pts,20),bm),0,0,0);fus.rotation.z=-Math.PI/2;
 const cowl=cyl(g,.27,.3,.42,bm2,1.52,0,0,20);cowl.rotation.z=Math.PI/2;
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
  const tip=box(g,.5,.06,.34,bm2,.02,-.02,sgn*1.82);tip.rotation.y=sgn*-.18;}
 const tail=put(g,new THREE.Mesh(wingShape(.82,.52,.12),bm),-1.42,.08,0);
 const tail2=put(g,new THREE.Mesh(wingShape(.82,.52,.12),bm),-1.42,.08,0);tail2.scale.z=-1;
 const finSh=new THREE.Shape();finSh.moveTo(-.34,0);finSh.lineTo(.3,.06);finSh.quadraticCurveTo(.18,.62,-.1,.68);
 finSh.quadraticCurveTo(-.36,.5,-.34,0);
 const fin=put(g,new THREE.Mesh(new THREE.ExtrudeGeometry(finSh,{depth:.07,bevelEnabled:true,bevelThickness:.02,bevelSize:.02,bevelSegments:1,curveSegments:8}),bm2),-1.48,.12,-.035);
 for(const zz of[-1.42,1.42]){
  const ins=put(g,new THREE.Mesh(new THREE.CircleGeometry(.3,24),
   basic(side==='jp'?0xc0272d:0x1c3f8c,{side:THREE.DoubleSide})),.1,.015,zz,false);
  ins.rotation.x=-Math.PI/2;
  if(side!=='jp'){const st=textPlate('★',.44,.44,'#1c3f8c','#ffffff',640);put(g,st,.1,.03,zz,false);st.rotation.x=-Math.PI/2;}}
 const bomb=cyl(g,.12,.14,.8,darkM,.1,-.4,0,12);bomb.rotation.z=Math.PI/2;
 const bn=cone(g,.12,.3,darkM,.62,-.4,0,12);bn.rotation.z=-Math.PI/2;
 for(const a of[0,1.57,3.14,4.71]){const f=box(g,.26,.3,.03,steelM,-.36,-.4,0);f.rotation.x=a;}
 g.userData={prop,bomb,ph:rnd()*6.28};return g;}
function miniPlane(p,x,y,z,side,s=.55){
 const g=planeMesh(side);g.position.set(x,y+.24*s,z);g.scale.setScalar(s*.62);p.add(g);return g;}
// CARRIER centre-frame hero object
function carrier(name,side){
 const g=new THREE.Group();ctx.scene.add(g);
 const hull=side==='jp'?hullJP:hullUS,deck=side==='jp'?deckM:deckUSM;
 // tapered hull: side-profile extrude with bevel (bow point, raked stern)
 const hs=new THREE.Shape();
 hs.moveTo(-4.5,.18);hs.lineTo(-4.35,1.05);hs.lineTo(3.9,1.05);hs.quadraticCurveTo(5.3,.95,6.15,.42);
 hs.quadraticCurveTo(5.2,.1,3.6,.02);hs.lineTo(-3.7,.02);hs.quadraticCurveTo(-4.45,.04,-4.5,.18);
 const hullGeo=new THREE.ExtrudeGeometry(hs,{depth:1.9,bevelEnabled:true,bevelThickness:.16,bevelSize:.14,bevelSegments:2,curveSegments:12});
 hullGeo.translate(0,0,-.95);put(g,new THREE.Mesh(hullGeo,hull),0,0,0);
 box(g,8.9,.16,2.14,mat(0x1e2c38,{metalness:.3,roughness:.5}),.15,.14,0); // waterline band
 // flight deck: rounded plan-shape extrude, plank texture
 const ds=new THREE.Shape();
 ds.moveTo(-4.9,-1.5);ds.lineTo(4.3,-1.5);ds.quadraticCurveTo(5.6,-1.2,5.75,0);
 ds.quadraticCurveTo(5.6,1.2,4.3,1.5);ds.lineTo(-4.9,1.5);ds.quadraticCurveTo(-5.25,0,-4.9,-1.5);
 const deckGeo=new THREE.ExtrudeGeometry(ds,{depth:.3,bevelEnabled:true,bevelThickness:.05,bevelSize:.05,bevelSegments:1,curveSegments:14});
 deckGeo.rotateX(Math.PI/2);const deckMesh=put(g,new THREE.Mesh(deckGeo,deck),.25,1.52,0);
 // deck markings: centreline dashes, edge lines, catapult tracks, arrestor wires, elevator outlines
 for(const zz of[1.34,-1.34])box(g,9.4,.035,.13,creamM,.25,1.56,zz);
 for(let i=0;i<8;i++)box(g,.72,.035,.15,creamM,-4.1+i*1.22,1.56,0);
 for(const zz of[.62,-.62]){box(g,5.6,.03,.09,darkM,1.7,1.555,zz);}
 for(let i=0;i<4;i++)box(g,.05,.03,2.5,darkM,-3.6+i*.55,1.555,0);
 for(const ex of[-1.9,2.2]){const el=box(g,1.5,.025,1.7,mat(side==='jp'?0x77603f:0x3e4c5a,{roughness:.85}),ex,1.55,0);el.castShadow=false;}
 if(side==='jp'){const d=cyl(g,.82,.82,.05,redM,3.6,1.57,0,32);d.castShadow=false;
  const ring=put(g,new THREE.Mesh(new THREE.TorusGeometry(.82,.035,8,40),creamM),3.6,1.58,0,false);ring.rotation.x=Math.PI/2;}
 else{const st=textPlate('★',1.45,1.45,'#4c5a68','#f2ead8',640);put(g,st,3.6,1.58,0,false);st.rotation.x=-Math.PI/2;}
 // railings: posts + top rail both edges
 for(const zz of[1.48,-1.48]){box(g,9.2,.045,.045,steelM,.2,1.92,zz);
  for(let i=0;i<13;i++)cyl(g,.022,.022,.38,steelM,-4.2+i*.74,1.74,zz,6);}
 // island: stepped levels, glass bridge band, radar, funnel, mast, flag
 const isl=new THREE.Group();isl.position.set(.9,1.52,-1.02);g.add(isl);
 box(isl,1.55,.62,.78,steelM,0,.31,0);box(isl,1.3,.55,.7,steelM,-.05,.88,0);
 box(isl,1.42,.34,.76,glassM,-.02,1.32,0);box(isl,1.58,.14,.86,darkM,-.02,1.56,0);
 for(let i=0;i<5;i++){const win=box(isl,.16,.2,.04,basic(0xffd98a),-.5+i*.25,.9,.37);win.castShadow=false;}
 cyl(isl,.24,.3,1.05,darkM,-1.15,.85,.05,14);cyl(isl,.27,.27,.14,mat(0x151a20),-1.15,1.42,.05,14);
 const radar=box(isl,.95,.07,.3,steelM,.25,1.86,0);radar.rotation.y=.5;
 cyl(isl,.035,.05,1.7,darkM,.25,1.95,0,8);
 cyl(isl,.04,.06,2.5,darkM,-.55,2.4,0,8);box(isl,1.15,.06,.06,darkM,-.55,3.25,0);box(isl,.8,.05,.05,darkM,-.55,2.85,0);
 const fl=flagMesh(side==='jp'?'jp':'us',1.2,.75);fl.position.set(.12,3.32,0);isl.add(fl);
 // AA turrets twin-barrel, deck-edge sponsons, searchlight, boats, crates
 for(const[gx,gz]of[[-4.2,1.3],[4.6,1.3],[-4.2,-1.3],[4.6,-1.3],[.2,1.42]]){
  cyl(g,.33,.37,.3,steelM,gx,1.7,gz,14);
  for(const off of[-.11,.11]){const gun=cyl(g,.032,.042,1.05,darkM,gx+.3,2.02,gz+off,8);gun.rotation.z=Math.PI/2-.62;}}
 for(const bx of[-2.9,3.1]){const boat=sph(g,.42,creamM,bx,.98,1.08,14,9);boat.scale.set(1.45,.36,.55);
  box(g,.75,.13,.34,timberM,bx,1.12,1.08);}
 for(let i=0;i<4;i++)box(g,.42,.36,.42,timberM,-4.35+i*.5,1.74,-1.15);
 const plate=textPlate(name,name.length>7?3.9:3.2,.72,side==='jp'?'#565e54':'#42566c','#ffd27a',190);
 put(g,plate,-.4,.6,1.12);
 for(let i=0;i<5;i++)miniPlane(g,-3.6+i*1.6,1.56,(i%2?.78:-.72),side,.6);
 // bow + side wake foam (tapered)
 for(const zz of[1.42,-1.42]){const wk=sph(g,.6,foamM,.5,-.1,zz,14,8);
  wk.scale.set(9.8,.16,.85);wk.castShadow=false;wk.material=basic(0xeaf6ff,{transparent:true,opacity:.75});}
 const bowFoam=sph(g,.7,foamM,5.9,-.08,0,14,8);bowFoam.scale.set(2.2,.22,1.5);
 bowFoam.castShadow=false;bowFoam.material=basic(0xffffff,{transparent:true,opacity:.85});
 // flames: layered teardrops + glow sprites (no cones)
 const flames=new THREE.Group();flames.visible=false;g.add(flames);const fm=[];
 const tear=(r,h)=>{const pts=[];for(let i=0;i<=8;i++){const u=i/8;
   pts.push(new THREE.Vector2(Math.max(.01,r*Math.sin(Math.PI*Math.pow(u,.72))*(1-u*.55)),u*h));}
  return new THREE.LatheGeometry(pts,14);};
 for(let i=0;i<11;i++){const fx=-3.6+i*.78+(rnd()-.5)*.35,fz=(rnd()-.5)*1.5;
  const f1=put(flames,new THREE.Mesh(tear(.52,2.6),basic(0xe65c1e,{transparent:true,opacity:.88})),fx,1.55,fz,false);
  const f2=put(flames,new THREE.Mesh(tear(.32,1.9),basic(0xffa62b,{transparent:true,opacity:.92})),fx,1.55,fz,false);
  const f3=put(flames,new THREE.Mesh(tear(.17,1.25),basic(0xffe08a,{transparent:true,opacity:.95})),fx,1.55,fz,false);
  const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff8c3a,transparent:true,opacity:.5,depthWrite:false}));
  glow.position.set(fx,2.5,fz);glow.scale.set(2.6,2.6,1);flames.add(glow);
  fm.push({m:f1,ph:rnd()*6.28,h:2.6},{m:f2,ph:rnd()*6.28,h:1.9},{m:f3,ph:rnd()*6.28,h:1.25});}
 const fireLight=new THREE.PointLight(0xff8c3a,0,16,1.6);fireLight.position.set(0,3.4,0);g.add(fireLight);
 g.userData={flag:fl,flames,flameMeshes:fm,fireLight,radar};
 return g;}
const jpCarriers=['AKAGI','KAGA','SORYU','HIRYU'].map(n=>carrier(n,'jp'));
const usCarriers=['ENTERPRISE','HORNET','YORKTOWN'].map(n=>carrier(n,'us'));
function setCarrier(g,x,y,z,ry,t,burn=0,list=0){
 g.visible=true;g.position.set(x,y+Math.sin(t*1.15+x)*.06,z);
 g.rotation.set(Math.sin(t+x*2)*.012+list*.5,ry,Math.sin(t*1.1+x)*.014+list);
 if(g.userData.flag)g.userData.flag.rotation.y=Math.sin(t*5+x)*.3;
 const fl=g.userData.flames;fl.visible=burn>0;if(g.userData.fireLight)g.userData.fireLight.intensity=burn*(7+Math.sin(t*11+x)*2);if(g.userData.radar)g.userData.radar.rotation.y=t*1.8;
 if(burn>0)g.userData.flameMeshes.forEach(f=>{
  const s=Math.max(.05,burn*(0.82+Math.sin(t*9+f.ph)*.28));
  f.m.scale.set(.85+Math.sin(t*7+f.ph)*.18,s,.85+Math.cos(t*6+f.ph)*.18);f.m.rotation.y=t*1.4+f.ph;});
}
// PLANES
const allPlanes=[];
function plane(side,s=1){
 const g=planeMesh(side);g.scale.setScalar(s);ctx.scene.add(g);allPlanes.push(g);return g;}
const jpPlanes=Array.from({length:7},()=>plane('jp',.92));
const usPlanes=Array.from({length:7},()=>plane('us',.95));
const divePlanes=Array.from({length:5},()=>plane('us',.92));
function flyPlane(g,x,y,z,t,pitch=0,yaw=-.5,roll=0){
 g.visible=true;g.position.set(x,y+Math.sin(t*2.1+g.userData.ph)*.09,z);
 g.rotation.set(roll,yaw,pitch+Math.sin(t*1.7+g.userData.ph)*.04);
 g.userData.prop.rotation.x=t*36+g.userData.ph;
}
// MIDWAY ATOLL
const ISLAND=new THREE.Group();ctx.scene.add(ISLAND);let radioRings=[];
{
 const sand=cyl(ISLAND,7.6,8.4,.55,sandM,0,-.1,-4.2,36);sand.scale.z=.62;
 const lag=cyl(ISLAND,3.4,3.4,.2,mat(0x2a9db8,{roughness:.35}),-.6,.16,-4.4,28);lag.scale.z=.6;
 const gr=cyl(ISLAND,5.6,6.2,.4,grassM,.4,.08,-4.6,30);gr.scale.z=.55;
 const rw=box(ISLAND,8.6,.16,1.25,mat(0x4a4f55),.2,.36,-3.1);rw.rotation.y=.1;
 for(let i=0;i<7;i++){const m=box(ISLAND,.7,.05,.16,creamM,-3.4+i*1.15,.47,-3.1+(i-3)*-.115);m.rotation.y=.1;}
 for(const[x,z,c]of[[-3.6,-5.6,0xe8dcc2],[-1.8,-6.1,0xd8b48a],[2.6,-5.9,0xe8dcc2],[4.1,-5.2,0xc9a86a]]){
  box(ISLAND,1.5,.95,1.15,mat(c),x,.72,z);
  const rf=cyl(ISLAND,.03,1.12,1.75,mat(0x8c4a34),x,1.42,z,4);
  rf.rotation.set(0,Math.PI/4,Math.PI/2);rf.scale.set(1,1,.7);}
 cyl(ISLAND,.85,.85,1.5,steelM,3.3,1.35,-4.1,16);cone(ISLAND,.95,.6,redM,3.3,2.4,-4.1,16);
 for(const lx of[2.75,3.85])cyl(ISLAND,.07,.07,.8,darkM,lx,.35,-4.1,7);
 const wp=textPlate('WATER',1.5,.5,'#5d6874','#ffffff',210);put(ISLAND,wp,3.3,1.35,-3.22);
 cyl(ISLAND,.05,.09,4.6,darkM,-3.1,2.5,-4.3,8);
 box(ISLAND,1.5,.07,.07,darkM,-3.1,4.35,-4.3);box(ISLAND,1.0,.07,.07,darkM,-3.1,3.8,-4.3);
 sph(ISLAND,.14,basic(0xff5a4e),-3.1,4.9,-4.3,10,8);
 for(let i=0;i<4;i++){const ring=put(ISLAND,new THREE.Mesh(new THREE.TorusGeometry(.6,.035,8,36),
  basic(0x7ee7ff,{transparent:true,opacity:.8,depthWrite:false})),-3.1,4.55,-4.3,false);
  ring.userData={ph:i/4};radioRings.push(ring);}
 const sign=textPlate('MIDWAY',3.2,.85,'#2e3a34','#ffd27a',200);put(ISLAND,sign,.1,1.05,-1.55);
 for(const sx of[-1.3,1.5])cyl(ISLAND,.06,.08,1.1,timberM,sx,.5,-1.62,8);
 for(let i=0;i<11;i++){const x=-6.2+rnd()*12.4,z=-6.4+rnd()*3.4;
  if(Math.abs(x)<1.6&&z>-4)continue;
  const tr=cyl(ISLAND,.07,.11,1.9,timberM,x,1.05,z,7);tr.rotation.z=(rnd()-.5)*.35;
  for(let k=0;k<5;k++){const leaf=cone(ISLAND,.16,1.35,grassM,x+Math.cos(k*1.26)*.5,2.15,z+Math.sin(k*1.26)*.5,5);
   leaf.rotation.set(Math.sin(k*1.26)*1.15,0,-Math.cos(k*1.26)*1.15);}}
 miniPlane(ISLAND,-2.2,.48,-3.0,'us',.6).rotation.y=.15;
 miniPlane(ISLAND,1.9,.48,-3.25,'us',.6).rotation.y=-.1;
}
function setIsland(t,radio=0){radioRings.forEach(r=>{
 const u=(t*.55+r.userData.ph)%1;r.visible=radio>0;
 const s=.6+u*3.4;r.scale.set(s,s,1);r.material.opacity=radio*.85*(1-u);});}
// BOARDS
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
const codeBoard=bigBoard(g=>{
 g.fillStyle='#17324a';g.fillRect(0,0,1024,700);
 g.fillStyle='#ffd27a';g.font='900 64px Montserrat, sans-serif';g.textAlign='center';
 g.fillText('SECRET CODE',512,86);
 g.font='900 52px monospace';g.fillStyle='#a8dcff';
 ['XK 41  ??  7F  22','AF  ??  03  QJ  91','??  AF  55  ??  18','M4  ??  AF  70  ??']
  .forEach((r,i)=>g.fillText(r,512,205+i*105));
 g.strokeStyle='#ff5a4e';g.lineWidth=10;
 g.beginPath();g.ellipse(330,262,105,58,0,0,7);g.stroke();
 g.beginPath();g.ellipse(430,367,105,58,0,0,7);g.stroke();
 g.fillStyle='#ff5a4e';g.font='900 120px Montserrat, sans-serif';g.fillText('AF = ?',512,650);
});
const afBoard=bigBoard(g=>{
 g.fillStyle='#17324a';g.fillRect(0,0,1024,700);
 g.fillStyle='#a8dcff';g.font='900 58px Montserrat, sans-serif';g.textAlign='center';
 g.fillText('INTERCEPTED MESSAGE',512,100);
 g.fillStyle='#ffffff';g.font='900 96px Montserrat, sans-serif';
 g.fillText('"AF IS SHORT',512,285);g.fillText('OF WATER"',512,405);
 g.fillStyle='#7ee787';g.font='900 110px Montserrat, sans-serif';g.fillText('AF = MIDWAY',512,590);
});
const mapBoard=bigBoard(g=>{
 g.fillStyle='#14506e';g.fillRect(0,0,1024,700);
 g.fillStyle='#e3c98f';g.beginPath();g.ellipse(512,360,120,62,0,0,7);g.fill();
 g.fillStyle='#2e3a34';g.font='900 58px Montserrat, sans-serif';g.textAlign='center';
 g.fillText('MIDWAY',512,380);
 g.fillStyle='#ffd27a';g.font='900 54px Montserrat, sans-serif';g.fillText('PACIFIC OCEAN',512,82);
 g.strokeStyle='#ff5a4e';g.lineWidth=16;
 for(const[x,y]of[[120,150],[190,110],[90,250]]){
  g.beginPath();g.moveTo(x,y);g.lineTo(430,320);g.stroke();
  g.fillStyle='#ff5a4e';g.beginPath();g.moveTo(455,330);g.lineTo(405,300);g.lineTo(420,355);g.closePath();g.fill();}
 g.fillStyle='#ffffff';g.font='900 44px Montserrat, sans-serif';g.fillText('JAPAN',150,105);
 for(const[x,y]of[[790,170],[880,250],[760,300]]){
  g.fillStyle='#3f648c';g.fillRect(x-62,y-17,124,34);
  g.fillStyle='#fff';g.font='900 40px Montserrat, sans-serif';g.fillText('★',x,y+14);}
 g.fillStyle='#a8dcff';g.font='900 44px Montserrat, sans-serif';g.fillText('USA WAITS',830,120);
 g.strokeStyle='#7ee787';g.lineWidth=12;g.setLineDash([22,16]);
 g.beginPath();g.arc(512,360,235,0,7);g.stroke();g.setLineDash([]);
});
const HARBOUR=new THREE.Group();ctx.scene.add(HARBOUR);
{
 for(const cx of[-4.6,4.8]){
  box(HARBOUR,.35,5.2,.35,steelM,cx,2.6,-6.5);
  box(HARBOUR,3.4,.3,.3,steelM,cx+(cx<0?1.4:-1.4),5.15,-6.5);
  cyl(HARBOUR,.03,.03,2.2,darkM,cx+(cx<0?2.7:-2.7),4.0,-6.5,6);
  box(HARBOUR,.7,.7,.7,timberM,cx+(cx<0?2.7:-2.7),2.75,-6.5);}
 const sign=textPlate('PEARL HARBOR',4.6,.95,'#2e3a34','#ffd27a',150);
 put(HARBOUR,sign,0,4.6,-7.2);
}
const flagUS=flagPole('us'),flagJP=flagPole('jp');
// spray + smoke
const spray=[];
for(let i=0;i<36;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xeaf6ff,transparent:true,opacity:.5,depthWrite:false}));
 s.position.set(0,-10,0);ctx.scene.add(s);
 s.userData={a:rnd()*6.28,r:.4+rnd()*2.4,h:.6+rnd()*2.4,ph:rnd()};spray.push(s);}
function sprayBurst(cx,cy,cz,u,spread=1){spray.forEach(s=>{
 const d=s.userData,uu=clamp01(u*1.15-d.ph*.15);s.visible=uu>0&&uu<1;
 s.position.set(cx+Math.cos(d.a)*d.r*uu*spread,cy+d.h*uu*(1.15-uu*.6),cz+Math.sin(d.a)*d.r*uu*.45);
 const sc=.7+uu*2.0;s.scale.set(sc,sc*.75,1);s.material.opacity=.55*(1-uu);});}
const smoke=[];
for(let i=0;i<24;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x454d56,transparent:true,opacity:.4,depthWrite:false}));
 s.position.set(0,-10,0);ctx.scene.add(s);
 s.userData={ph:i/24,dx:(rnd()-.5)*3};smoke.push(s);}
function smokeAt(t,x,y,z,on=true,drift=-1.8,wide=1){smoke.forEach(s=>{
 s.visible=on;if(!on)return;const u=(t*.2+s.userData.ph)%1;
 s.position.set(x+s.userData.dx*wide+u*drift,y+u*3.4,z+Math.sin(u*7)*.2);
 const sc=1.1+u*3.6;s.scale.set(sc,sc*.78,1);s.material.opacity=.4*(1-u);s.material.rotation=u*1.2;});}
// CAST
const heroDef={...MIL.officer_war,base:'#2c4a66'};
const hero=R6.make(ctx,heroDef);
const menDefs=[0,1,2,3,4,5,6,7].map(i=>({...vary('soldier_fi',i+1),base:i%2?'#3d5a78':'#54606e'}));
const men=menDefs.map(d=>R6.make(ctx,d));
const E=(def,name,t,s)=>R6.expr({...exOf(def,name,R6.EX),blink:R6.blink(t,s)});
function standFig(f,def,x,y,z,t,expr='calm',yaw=1.35,hands=null,lean=0,seedN=5,head=null){
 f.mesh.visible=true;let H=R6.stand(f.G,[x,y,z],yaw,t,{seed:seedN});
 H.lean=lean;if(hands)H.hands=hands;if(head)H.head=head;
 f.draw({...H,E:E(def,expr,t,seedN)},{t});}
const heroAt=(x,y,z,t,expr,yaw,hands,lean,head)=>standFig(hero,heroDef,x,y,z,t,expr,yaw,hands,lean,5,head);
function manAt(i,x,y,z,t,expr='calm',yaw=1.35,hands=null,lean=0,head=null){
 standFig(men[i],menDefs[i],x,y,z,t,expr,yaw,hands,lean,i+2,head);}
function walkFig(f,def,x0,x1,y,z,u,t,expr='calm',seedN=5){
 f.mesh.visible=true;const dir=Math.sign(x1-x0||1);
 const path=q=>V(x0+q*dir,y,z);
 let H=R6.walk(f.G,path,u*Math.abs(x1-x0),{stride:.72,lean:.16});
 f.draw({...H,E:E(def,expr,t,seedN)},{t});}
const manWalk=(i,x0,x1,y,z,u,t,expr='effort')=>walkFig(men[i],menDefs[i],x0,x1,y,z,u,t,expr,i+2);
const armsUp=(x,y,z,h=1.84,w=.56)=>({L:{p:V(x+w,y+h,z+.25),kind:'open'},R:{p:V(x-w,y+h,z+.25),kind:'open'}});
const waveHand=(x,y,z,t,ph=0)=>({L:{p:V(x+.55,y+1.86+Math.sin(t*6+ph)*.14,z+.3),kind:'open'},
 R:{p:V(x-.42,y+.85,z+.3),kind:'open'}});
const pointHand=(x,y,z,dx=.85)=>({L:{p:V(x+dx,y+1.58,z+.3),kind:'open'},R:{p:V(x-.42,y+.9,z+.3),kind:'open'}});
// OVERLAY
const ov=document.createElement('canvas');ov.width=1080;ov.height=1920;
ov.style.cssText='position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:4;pointer-events:none';
document.body.appendChild(ov);const og=ov.getContext('2d');
function overlay(t){
 og.setTransform(1,0,0,1,0,0);og.globalAlpha=1;og.clearRect(0,0,1080,1920);
 const big=(txt,y,size,col='#fff')=>{og.save();og.translate(540,y);
  og.font=`900 ${size}px Montserrat, sans-serif`;og.textAlign='center';og.textBaseline='middle';
  og.lineJoin='round';og.strokeStyle='rgba(8,22,38,.92)';og.lineWidth=size/7;
  og.strokeText(txt,0,0);og.fillStyle=col;og.fillText(txt,0,0);og.restore();};
 if(t<L.TLE(1)){big('5 MINUTES',205,150,'#ffd27a');big('4 CARRIERS BURNING',368,92,'#ffb3a7');}
 else if(t<L.TLE(2)){big('4 JUNE 1942',210,138,'#ffd27a');big('JAPAN SAILS',362,118);}
 else if(t<L.TLE(3)){big('4 HUGE',205,150,'#ffd27a');big('CARRIERS',362,142);}
 else if(t<L.TLE(4)){big('6 MONTHS EARLIER',212,104,'#ffd27a');big('PEARL HARBOR',362,126,'#ffb3a7');}
 else if(t<L.TLE(5)){big('CODE BREAKERS',212,118,'#7ee7ff');big('READ THE SECRET',362,104);}
 else if(t<L.TLE(6)){big('TARGET:',205,118,'#ffd27a');big('"AF"',378,190,'#ff5a4e');}
 else if(t<L.TLE(7)){big('A LIE BY RADIO',212,116,'#ffd27a');big('WATER PLANT BROKEN',362,88,'#a8dcff');}
 else if(t<L.TLE(8)){big('"AF IS SHORT',212,122,'#ffffff');big('OF WATER"',362,132,'#a8dcff');}
 else if(t<L.TLE(9)){big('THE TRAP',205,150,'#7ee787');big('WORKED',368,150);}
 else if(t<L.TLE(10)){big('3 AMERICAN',205,132,'#ffd27a');big('CARRIERS WAIT',362,118,'#a8dcff');}
 else if(t<L.TLE(11)){big('DAWN ATTACK',212,132,'#ffd27a');big('ON MIDWAY',362,132,'#ffb3a7');}
 else if(t<L.TLE(12)){big('TORPEDO PLANES',212,110,'#ffd27a');big('WAVE AFTER WAVE',362,100);}
 else if(t<L.TLE(13)){big('FIGHTERS PULLED',212,110,'#ffd27a');big('DOWN LOW',362,142,'#a8dcff');}
 else if(t<L.TLE(14)){big('10:20 AM',205,168,'#ffd27a');big('DIVE BOMBERS!',368,122,'#7ee787');}
 else if(t<L.TLE(15)){big('STRAIGHT',205,146,'#ffd27a');big('DOWN!',368,170,'#ff5a4e');}
 else if(t<L.TLE(16)){big('5 MINUTES',205,150,'#ffd27a');big('3 BURNING',368,150,'#ffb3a7');}
 else if(t<L.TLE(17)){big('THAT AFTERNOON',212,108,'#ffd27a');big('HIRYU DOOMED',362,128,'#ffb3a7');}
 else if(t<L.TLE(18)){big('JAPAN 4 — USA 1',218,118,'#ffd27a');big('CARRIERS LOST',362,112);}
 else if(t<L.TLE(19)){big('THE HUNTER',205,138,'#ffd27a');big('AMBUSHED',368,146,'#7ee787');}
 else{big('MIDWAY',205,170,'#ffd27a');big('TIDE TURNED',372,136,'#7ee787');}
}
// SHOTS camera always moving push+arc
const SHOTS=[
[0,L.TLE(1),[.5,1.7,7.2,0,1.6,-2,48],[-.4,1.55,6.1,0,1.5,-2,48],'dawn',[0,1.5,-1]],
[L.TLE(1),L.TLE(2),[-1.4,2.6,11.2,.2,1.9,-3,49],[.6,2.35,10.0,.1,1.8,-3,49],'dawn',[.1,1.8,-2]],
[L.TLE(2),L.TLE(3),[1.3,2.7,11.6,0,1.9,-3,49],[-.7,2.45,10.4,0,1.8,-3,49],'day',[0,1.8,-2]],
[L.TLE(3),L.TLE(4),[-.8,2.2,10.4,.2,2.0,-3,49],[.5,2.0,9.3,.1,1.9,-3,49],'grey',[.1,1.9,-2]],
[L.TLE(4),L.TLE(5),[.6,1.9,9.0,0,2.2,-3,48],[-.5,1.75,8.0,0,2.1,-3,48],'moon',[0,2.0,-2]],
[L.TLE(5),L.TLE(6),[-.6,1.9,9.2,.1,2.3,-3,48],[.5,1.75,8.2,0,2.2,-3,48],'moon',[0,2.1,-2]],
[L.TLE(6),L.TLE(7),[1.0,2.3,10.6,0,1.9,-3,49],[-.6,2.1,9.5,0,1.8,-3,49],'day',[0,1.8,-2]],
[L.TLE(7),L.TLE(8),[-.7,2.0,9.6,.1,2.2,-3,48],[.6,1.85,8.6,0,2.1,-3,48],'day',[0,2.0,-2]],
[L.TLE(8),L.TLE(9),[.7,2.2,10.2,0,2.0,-3,49],[-.6,2.0,9.1,0,1.9,-3,49],'day',[0,1.9,-2]],
[L.TLE(9),L.TLE(10),[-1.2,2.6,11.4,.2,1.9,-3,49],[.7,2.35,10.2,.1,1.8,-3,49],'day',[.1,1.8,-2]],
[L.TLE(10),L.TLE(11),[1.1,2.5,11.0,0,1.9,-3,49],[-.7,2.3,9.9,0,1.8,-3,49],'dawn',[0,1.8,-2]],
[L.TLE(11),L.TLE(12),[-.9,2.1,10.4,.2,1.8,-3,49],[.6,1.95,9.3,.1,1.7,-3,49],'grey',[.1,1.7,-2]],
[L.TLE(12),L.TLE(13),[.8,2.0,10.2,0,1.9,-3,49],[-.6,1.85,9.1,0,1.8,-3,49],'grey',[0,1.8,-2]],
[L.TLE(13),L.TLE(14),[-.6,1.8,9.8,.1,2.5,-3,49],[.5,2.1,8.8,0,2.6,-3,49],'day',[0,2.3,-2]],
[L.TLE(14),L.TLE(15),[.6,2.2,10.4,0,2.1,-3,49],[-.5,2.0,9.3,0,2.0,-3,49],'day',[0,2.0,-2]],
[L.TLE(15),L.TLE(16),[-1.1,2.6,11.6,.2,2.0,-3,49],[.7,2.4,10.4,.1,1.9,-3,49],'day',[.1,1.9,-2]],
[L.TLE(16),L.TLE(17),[.9,2.3,10.8,0,1.9,-3,49],[-.6,2.1,9.7,0,1.8,-3,49],'dawn',[0,1.8,-2]],
[L.TLE(17),L.TLE(18),[-.8,2.4,11.2,.1,1.9,-3,49],[.6,2.2,10.1,0,1.8,-3,49],'grey',[0,1.8,-2]],
[L.TLE(18),L.TLE(19),[.7,2.1,10.0,0,2.1,-3,48],[-.6,1.95,9.0,0,2.0,-3,48],'day',[0,2.0,-2]],
[L.TLE(19),L.DUR,[-.7,2.0,10.6,.2,1.9,-3,49],[.4,1.85,9.2,.1,1.8,-3,49],'dawn',[.1,1.8,-2]],
];
const shotAt=t=>{let s=SHOTS[0];for(const q of SHOTS)if(t>=q[0])s=q;return s;};
const camAt=t=>{const s=shotAt(t),u=ss(seg(t,s[0],s[1]));return s[2].map((a,i)=>lerp(a,s[3][i],u));};
let curState='';
function update(ts,tc){
 const t=tc,s=shotAt(t),idx=SHOTS.indexOf(s),cam=camAt(ts);
 if(idx===0){const sh=Math.sin(t*20)*.03*(1-clamp01(t/2));cam[0]+=sh;cam[1]+=sh*.6;}
 cam[1]+=Math.sin(t*1.9)*.045;cam[0]+=Math.sin(t*1.4+1)*.04;
 place(ctx,cam);
 if(s[4]!==curState){ctx.setState(s[4],false,true);curState=s[4];
  ctx.setShadow({cx:0,cz:0,half:30,dist:130});}
 overlay(t);hero.mesh.visible=true;
 for(const p of men)p.mesh.visible=false;
 SEA.visible=ISLAND.visible=HARBOUR.visible=false;
 codeBoard.visible=afBoard.visible=mapBoard.visible=false;
 flagUS.visible=flagJP.visible=false;
 for(const c of[...jpCarriers,...usCarriers]){c.visible=false;c.scale.setScalar(1);}
 for(const p of allPlanes)p.visible=false;
 spray.forEach(x=>x.visible=false);smokeAt(t,0,-10,0,false);setIsland(t,0);
 const u=ss(seg(t,s[0],s[1]));
 if(idx===0){
  SEA.visible=true;setSea(t);
  setCarrier(jpCarriers[0],.3,-.15,-4.6,-.16,t,.55+u*.45);
  smokeAt(t,.3,3.2,-4.6,true,-2.0,1.4);
  divePlanes.forEach((p,i)=>{const uu=clamp01(u*1.3-i*.12);
   flyPlane(p,lerp(-3.5+i*1.7,-1.5+i*.9,uu),lerp(7.6,4.6,uu),-4.2-i*.3,t,-1.05,-.25,.2);});
  sprayBurst(2.6,.1,-2.6,clamp01((t%.8)/.8),1.1);
  heroAt(-.55,0,2.15,t,'proud',1.0,armsUp(-.55,0,2.15,1.88,.58),.1,{yaw:.35,pitch:-.15,tilt:0});
  manAt(0,1.0,0,1.9,t,'surprise',1.45,armsUp(1.0,0,1.9,1.8,.5),.12);
  manAt(1,1.95,0,2.4,t,'effort',1.7,null,.26);
 }else if(idx===1){
  SEA.visible=ISLAND.visible=true;setSea(t);
  ISLAND.position.set(4.6,0,-7.5);ISLAND.scale.setScalar(.72);
  setCarrier(jpCarriers[0],-.6,-.15,-4.4,-.14,t);
  jpCarriers[1].scale.setScalar(.78);setCarrier(jpCarriers[1],-4.9,-.2,-7.6,-.1,t);
  jpCarriers[2].scale.setScalar(.72);setCarrier(jpCarriers[2],3.9,-.2,-8.2,-.2,t);
  jpPlanes.forEach((p,i)=>flyPlane(p,-7+((t*2.2+i*2.6)%15),5.2+(i%3)*.8,-6.5-(i%2),t,0,-.35));
  heroAt(-1.5,0,2.2,t,'worry',.9,pointHand(-1.5,0,2.2,.95),.12,{yaw:.5,pitch:-.08,tilt:0});
  manAt(0,.4,0,1.95,t,'calm',1.5,null,.14);
 }else if(idx===2){
  SEA.visible=true;setSea(t);
  const pos=[[-3.1,-3.6,.92],[2.9,-4.6,.92],[-2.7,-7.4,.74],[3.1,-8.2,.74]];
  jpCarriers.forEach((c,i)=>{c.scale.setScalar(pos[i][2]);
   setCarrier(c,pos[i][0],-.15,pos[i][1],i%2?-.3:.08,t);});
  flagJP.visible=true;flagJP.position.set(-3.3,0,1.2);waveFlag(flagJP,t,1);
  heroAt(-.4,0,2.25,t,'surprise',1.1,armsUp(-.4,0,2.25,1.84,.6),.08,{yaw:.3,pitch:-.18,tilt:0});
  manAt(0,1.15,0,2.0,t,'surprise',1.5,armsUp(1.15,0,2.0,1.76,.5),.1);
 }else if(idx===3){
  SEA.visible=HARBOUR.visible=true;setSea(t);
  setCarrier(jpCarriers[0],.2,-.15,-5.2,-.12,t);
  jpPlanes.forEach((p,i)=>{const uu=(t*.28+i/7)%1;
   flyPlane(p,lerp(-7,7,uu),lerp(6.4,3.9,uu),-5.6-(i%3)*.8,t,-.32,-.3,.15);});
  smokeAt(t,-2.6,1.6,-6.8,true,-1.4,.8);
  heroAt(-1.15,0,2.2,t,'tired',1.05,null,.3,{yaw:.2,pitch:.42,tilt:0});
  manAt(0,.55,0,1.95,t,'worry',1.45,null,.26,{yaw:.1,pitch:.3,tilt:0});
  manAt(1,1.8,0,2.4,t,'calm',1.65,null,.18);
 }else if(idx===4||idx===5){
  SEA.visible=true;setSea(t);
  codeBoard.visible=true;codeBoard.position.set(.35,.55,-4.3);codeBoard.rotation.y=-.1;
  heroAt(-1.55,0,2.1,t,idx===4?'proud':'surprise',.85,pointHand(-1.55,0,2.1,1.0),.1,{yaw:.55,pitch:-.12,tilt:0});
  manAt(0,.7,0,1.9,t,'grin',1.45,waveHand(.7,0,1.9,t,1),.06);
  manAt(1,1.95,0,2.35,t,'calm',1.65,null,.14);
  manWalk(2,-3.4,.2,0,2.85,u,t,'effort');
 }else if(idx===6){
  SEA.visible=ISLAND.visible=true;setSea(t);
  ISLAND.position.set(-.45,0,-.6);ISLAND.scale.setScalar(.96);setIsland(t,1);
  heroAt(-1.35,.28,1.75,t,'proud',.95,pointHand(-1.35,.28,1.75,.95),.1,{yaw:.45,pitch:-.2,tilt:0});
  manAt(0,.85,.28,1.55,t,'grin',1.45,waveHand(.85,.28,1.55,t,2),.06);
  manAt(1,2.15,.28,1.9,t,'calm',1.65,null,.14);
 }else if(idx===7){
  SEA.visible=true;setSea(t);
  afBoard.visible=true;afBoard.position.set(-.5,.55,-4.6);afBoard.rotation.y=.12;
  jpCarriers[1].scale.setScalar(.8);setCarrier(jpCarriers[1],3.4,-.2,-6.4,-.35,t);
  heroAt(-1.5,0,2.15,t,'grin',.9,armsUp(-1.5,0,2.15,1.86,.56),.06);
  manAt(0,.35,0,1.9,t,'laugh',1.45,armsUp(.35,0,1.9,1.82,.52),.05);
  manAt(1,1.7,0,2.35,t,'grin',1.65,waveHand(1.7,0,2.35,t,3),.06);
 }else if(idx===8){
  SEA.visible=true;setSea(t);
  mapBoard.visible=true;mapBoard.position.set(.3,.55,-4.4);mapBoard.rotation.y=-.1;
  heroAt(-1.6,0,2.1,t,'proud',.85,pointHand(-1.6,0,2.1,1.0),.1,{yaw:.55,pitch:-.1,tilt:0});
  manAt(0,.75,0,1.9,t,'grin',1.45,armsUp(.75,0,1.9,1.82,.52),.06);
  manWalk(1,3.2,.6,0,2.8,u,t,'grin');
 }else if(idx===9){
  SEA.visible=ISLAND.visible=true;setSea(t);
  ISLAND.position.set(-5.2,0,-8.6);ISLAND.scale.setScalar(.62);
  const pos=[[.2,-4.2,.98],[-4.4,-7.2,.76],[4.5,-7.8,.76]];
  usCarriers.forEach((c,i)=>{c.scale.setScalar(pos[i][2]);
   setCarrier(c,pos[i][0],-.15,pos[i][1],i===1?.1:-.22,t);});
  flagUS.visible=true;flagUS.position.set(-3.2,0,1.1);waveFlag(flagUS,t,0);
  heroAt(-.55,0,2.25,t,'proud',1.1,pointHand(-.55,0,2.25,.9),.1,{yaw:.4,pitch:-.1,tilt:0});
  manAt(0,1.05,0,2.0,t,'calm',1.5,null,.14);
  manAt(1,2.15,0,2.45,t,'grin',1.7,waveHand(2.15,0,2.45,t,1),.06);
 }else if(idx===10){
  SEA.visible=ISLAND.visible=true;setSea(t);
  ISLAND.position.set(-.4,0,-.8);ISLAND.scale.setScalar(.96);
  jpPlanes.forEach((p,i)=>{const uu=(t*.3+i/7)%1;
   flyPlane(p,lerp(-7.5,7.5,uu),lerp(6.2,3.6,uu)+(i%2)*.7,-4.6-(i%3)*.7,t,-.28,-.3,.12);});
  sprayBurst(-1.6,.5,-3.4,clamp01((t%.9)/.9),1.2);
  smokeAt(t,1.8,.9,-4.2,true,-1.2,.7);
  heroAt(-1.4,.28,1.7,t,'effort',1.0,null,.3,{yaw:.35,pitch:-.3,tilt:0});
  manAt(0,.7,.28,1.5,t,'worry',1.45,armsUp(.7,.28,1.5,1.78,.5),.14);
  manWalk(1,3.0,.8,.28,2.0,u,t,'effort');
 }else if(idx===11){
  SEA.visible=true;setSea(t);
  setCarrier(jpCarriers[0],.6,-.15,-5.0,-.14,t);
  usPlanes.forEach((p,i)=>{const uu=(t*.24+i/7)%1;
   flyPlane(p,lerp(-7.5,4.5,uu),1.15+(i%3)*.5,-2.5-(i%2)*.8,t,-.06,-.18,.08);});
  sprayBurst(-2.4,.05,-2.2,clamp01((t%.7)/.7),1.3);
  heroAt(-1.3,0,2.2,t,'effort',.95,pointHand(-1.3,0,2.2,.9),.16,{yaw:.45,pitch:.05,tilt:0});
  manAt(0,.6,0,1.95,t,'worry',1.45,null,.24);
 }else if(idx===12){
  SEA.visible=true;setSea(t);
  jpCarriers[2].scale.setScalar(.92);setCarrier(jpCarriers[2],.4,-.15,-5.4,-.12,t);
  jpPlanes.forEach((p,i)=>{const uu=clamp01(u*1.25-i*.07);
   flyPlane(p,-4.5+i*1.45+Math.sin(t*1.6+i)*.5,lerp(6.3,1.15,uu),-4.4-(i%2)*.8,t,-.55*(1-uu),-.35,.3);});
  usPlanes.slice(0,4).forEach((p,i)=>flyPlane(p,-5.5+((t*3+i*3.2)%12),.8+i*.3,-2.7,t,-.05,-.15));
  heroAt(-1.25,0,2.2,t,'surprise',1.0,armsUp(-1.25,0,2.2,1.84,.56),.1,{yaw:.4,pitch:-.25,tilt:0});
  manAt(0,.65,0,1.95,t,'grin',1.45,waveHand(.65,0,1.95,t,2),.06);
 }else if(idx===13){
  SEA.visible=true;setSea(t);
  jpCarriers[0].scale.setScalar(.9);setCarrier(jpCarriers[0],.2,-.15,-5.6,-.12,t);
  divePlanes.forEach((p,i)=>{const uu=clamp01(u*1.2-i*.1);
   flyPlane(p,lerp(-4+i*1.9,-1.6+i*.85,uu),lerp(8.6,6.2,uu),-4.6-i*.25,t,lerp(-.15,-.95,uu),-.25,.22);});
  usPlanes.slice(0,3).forEach((p,i)=>flyPlane(p,-6+((t*2.6+i*4.4)%13),7.4+i*.6,-6.5,t,0,-.3));
  heroAt(-1.2,0,2.2,t,'surprise',1.0,pointHand(-1.2,0,2.2,.85),.08,{yaw:.4,pitch:-.45,tilt:0});
  manAt(0,.7,0,1.95,t,'surprise',1.45,armsUp(.7,0,1.95,1.84,.52),.08,{yaw:.3,pitch:-.42,tilt:0});
 }else if(idx===14){
  SEA.visible=true;setSea(t);
  const pos=[[-3.0,-4.2],[2.8,-4.8],[0,-7.6]];
  pos.forEach(([x,z],i)=>{jpCarriers[i].scale.setScalar(i===2?.78:.9);
   setCarrier(jpCarriers[i],x,-.15,z,i%2?-.28:.06,t,clamp01(u*1.6-.55-i*.18));});
  divePlanes.forEach((p,i)=>{const uu=clamp01(u*1.35-i*.11);
   flyPlane(p,lerp(-3.6+i*1.75,-2.2+i*1.15,uu),lerp(7.8,3.1,uu),-4.3-(i%2)*.7,t,-1.12,-.2,.18);});
  smokeAt(t,0,3.0,-5.0,u>.45,-1.8,1.6);
  sprayBurst(2.4,.1,-2.8,clamp01((t%.75)/.75),1.1);
  heroAt(-.9,0,2.2,t,'effort',1.05,armsUp(-.9,0,2.2,1.88,.58),.12,{yaw:.35,pitch:-.3,tilt:0});
  manAt(0,.85,0,1.95,t,'surprise',1.45,armsUp(.85,0,1.95,1.82,.52),.1);
 }else if(idx===15){
  SEA.visible=true;setSea(t);
  const pos=[[-3.1,-4.0],[2.9,-4.6],[0,-7.8]];
  pos.forEach(([x,z],i)=>{jpCarriers[i].scale.setScalar(i===2?.8:.94);
   setCarrier(jpCarriers[i],x,-.22,z,i%2?-.3:.07,t,1,i===1?.05:-.04);});
  smokeAt(t,0,3.4,-5.2,true,-2.2,1.9);
  divePlanes.forEach((p,i)=>flyPlane(p,-6.5+((t*3.1+i*2.9)%14),6.4+(i%2)*.8,-5.4,t,.18,-.3,-.2));
  const hy=Math.abs(Math.sin(t*4.4))*.1;
  heroAt(-.75,hy,2.2,t,'laugh',1.1,armsUp(-.75,hy,2.2,1.9,.58),.05);
  const my=Math.abs(Math.sin(t*4.6+1.4))*.1;
  manAt(0,.9,my,1.95,t,'laugh',1.45,armsUp(.9,my,1.95,1.86,.54),.05);
  manAt(1,2.1,0,2.45,t,'grin',1.65,waveHand(2.1,0,2.45,t,2),.06);
 }else if(idx===16){
  SEA.visible=true;setSea(t);
  setCarrier(jpCarriers[3],.3,-.3,-4.7,-.18,t,.35+u*.65,lerp(0,.09,u));
  smokeAt(t,.3,3.3,-4.7,true,-2.0,1.3);
  divePlanes.forEach((p,i)=>{const uu=clamp01(u*1.3-i*.12);
   flyPlane(p,lerp(4.5-i*1.6,1.8-i*.8,uu),lerp(7.6,4.4,uu),-4.4-i*.3,t,-1.0,.35,-.2);});
  heroAt(-1.25,0,2.2,t,'proud',.95,pointHand(-1.25,0,2.2,.9),.1,{yaw:.45,pitch:-.12,tilt:0});
  manAt(0,.55,0,1.95,t,'grin',1.45,armsUp(.55,0,1.95,1.82,.52),.06);
 }else if(idx===17){
  SEA.visible=true;setSea(t);
  const pos=[[-3.4,-4.4],[-1.1,-6.8],[1.4,-5.2],[3.6,-7.4]];
  jpCarriers.forEach((c,i)=>{c.scale.setScalar(.72);
   setCarrier(c,pos[i][0],-.55-u*.35,pos[i][1],i%2?-.3:.08,t,.55,(i%2?1:-1)*(.06+u*.07));});
  usCarriers[2].scale.setScalar(.82);setCarrier(usCarriers[2],2.9,-.4,-3.4,-.3,t,.3,.05);
  smokeAt(t,0,2.8,-5.6,true,-2.0,1.8);
  flagUS.visible=true;flagUS.position.set(-3.1,0,1.2);waveFlag(flagUS,t,0,.55);
  heroAt(-.6,0,2.2,t,'tired',1.1,null,.3,{yaw:.15,pitch:.48,tilt:0});
  manAt(0,.8,0,1.95,t,'tired',1.45,null,.32,{yaw:.1,pitch:.5,tilt:0});
  manAt(1,2.0,0,2.4,t,'calm',1.65,null,.28,{yaw:0,pitch:.45,tilt:0});
 }else if(idx===18){
  SEA.visible=true;setSea(t);
  mapBoard.visible=true;mapBoard.position.set(.3,.55,-4.5);mapBoard.rotation.y=-.1;
  jpCarriers[0].scale.setScalar(.68);setCarrier(jpCarriers[0],-4.3,-.25,-6.6,.25,t,.4,-.06);
  usCarriers[0].scale.setScalar(.68);setCarrier(usCarriers[0],4.4,-.2,-6.8,-.4,t);
  heroAt(-1.55,0,2.1,t,'proud',.85,pointHand(-1.55,0,2.1,1.0),.1,{yaw:.55,pitch:-.1,tilt:0});
  manAt(0,.7,0,1.9,t,'grin',1.45,armsUp(.7,0,1.9,1.84,.54),.06);
  manWalk(1,-3.2,.4,0,2.85,u,t,'grin');
 }else{
  SEA.visible=ISLAND.visible=true;setSea(t);
  ISLAND.position.set(4.9,0,-8.2);ISLAND.scale.setScalar(.66);
  usCarriers[0].scale.setScalar(1.02);setCarrier(usCarriers[0],-.3,-.12,-4.5,-.14,t);
  usPlanes.forEach((p,i)=>flyPlane(p,-7.5+((t*2.7+i*2.3)%16),5.6+(i%3)*.75,-6.2-(i%2),t,.05,-.32,-.12));
  flagUS.visible=true;flagUS.position.set(-3.15,0,1.15);waveFlag(flagUS,t,1);
  sprayBurst(2.7,.05,-2.5,clamp01((t%.85)/.85),1.0);
  const hy=Math.abs(Math.sin(t*4.4))*.1;
  heroAt(-.7,hy,2.2,t,'laugh',1.1,armsUp(-.7,hy,2.2,1.9,.58),.05);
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
