import {THREE,L,T,icons,P,eo,eio,back,lerp,V,scene,cam,glowS,camRig,el,pop,out,centered,big,ic,dyn,flashes,frame} from './kit.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
await icons(['send','user-plus']);
const A=L.map(x=>x[0]);
function ctex(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return [c.getContext('2d'),t];}
const PW=0.84,PHh=1.68;
const PG=new THREE.Group();PG.position.set(0,1.1,0);scene.add(PG);
const body=new THREE.Mesh(new RoundedBoxGeometry(0.92,1.78,0.08,6,0.1),new THREE.MeshStandardMaterial({color:0x1b2029,metalness:1,roughness:0.25}));body.position.z=-0.045;PG.add(body);
const [dg,dT]=ctex(512,1024);const disp=new THREE.Mesh(new THREE.PlaneGeometry(PW,PHh),new THREE.MeshBasicMaterial({map:dT,toneMapped:false}));PG.add(disp);
const [gg,gT]=ctex(512,1024);const grid=new THREE.Mesh(new THREE.PlaneGeometry(PW,PHh),new THREE.MeshBasicMaterial({map:gT,transparent:true,toneMapped:false,depthWrite:false,side:THREE.DoubleSide}));PG.add(grid);
const glass=new THREE.Mesh(new RoundedBoxGeometry(PW+0.04,PHh+0.04,0.02,4,0.01),new THREE.MeshPhysicalMaterial({color:0xbfdbfe,transparent:true,opacity:0.16,roughness:0.05,metalness:0,clearcoat:1,depthWrite:false}));PG.add(glass);
const glEdge=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(PW+0.04,PHh+0.04,0.02)),new THREE.LineBasicMaterial({color:0x93c5fd,transparent:true,opacity:0.5,toneMapped:false}));glass.add(glEdge);
// field particles
const FN=500;const fpos=new Float32Array(FN*3);const fbase=[];for(let i=0;i<FN;i++){const x=(Math.random()-0.5)*PW,y=(Math.random()-0.5)*PHh;fbase.push([x,y,Math.random()]);}
const fgeo=new THREE.BufferGeometry();fgeo.setAttribute('position',new THREE.BufferAttribute(fpos,3));
const field=new THREE.Points(fgeo,new THREE.PointsMaterial({map:(await import('./kit.js')).GLOW,color:0x67e8f9,size:0.03,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false}));PG.add(field);
// fingers
const skin=new THREE.MeshStandardMaterial({color:0xf1c29a,roughness:0.55});const glove=new THREE.MeshStandardMaterial({color:0x334155,roughness:0.95});
function finger(){const g=new THREE.Group();const m=new THREE.Mesh(new THREE.CapsuleGeometry(0.075,0.7,8,16),skin);m.rotation.x=Math.PI/2;m.position.z=0.43;g.add(m);const tip=glowS(0x67e8f9,0.35,0);tip.position.z=0.05;g.add(tip);const thr=new THREE.Mesh(new THREE.TorusGeometry(0.076,0.008,8,32),new THREE.MeshBasicMaterial({color:0xfbbf24,toneMapped:false}));thr.position.z=0.12;g.add(thr);g.userData={m,tip,thr};PG.add(g);return g;}
const F1=finger(),F2=finger();
const SP=[];for(let i=0;i<10;i++){const s=glowS(0x67e8f9,0.07,0);PG.add(s);SP.push(s);}
const DROPS=[];const dm=new THREE.MeshPhysicalMaterial({color:0xdbeafe,transparent:true,opacity:0.55,roughness:0,transmission:0.6,thickness:0.05});for(let i=0;i<7;i++){const d=new THREE.Mesh(new THREE.SphereGeometry(0.035+Math.random()*0.03,16,12),dm);d.scale.z=0.45;PG.add(d);DROPS.push({d,u:60+Math.random()*390,v:150+Math.random()*700});}
const u2x=u=>(u/512-0.5)*PW, v2y=v=>(0.5-v/1024)*PHh;
// display drawing
const APPS=['📷','💬','🗺️','🎵','📧','⚙️','🛒','📺','☀️','📞','🧮','📁'];
function drawDisp(t,zoom,rip){const g=dg;g.setTransform(1,0,0,1,0,0);const gr=g.createLinearGradient(0,0,512,1024);gr.addColorStop(0,'#1e3a8a');gr.addColorStop(1,'#581c87');g.fillStyle=gr;g.fillRect(0,0,512,1024);
 g.save();g.translate(256,420);g.scale(zoom,zoom);g.translate(-256,-420);g.fillStyle='#fff';g.font='800 80px IDX';g.textAlign='center';g.fillText('10:42',256,170);g.font='600 26px ISB';g.fillStyle='#c7d2fe';g.fillText('Saturday, 5 December',256,210);
 APPS.forEach((e,i)=>{const x=80+(i%4)*117,y=330+Math.floor(i/4)*140;g.fillStyle='rgba(255,255,255,.16)';g.beginPath();g.roundRect(x-44,y-44,88,88,24);g.fill();g.font='52px IDX';g.fillText(e,x,y+18);});g.restore();
 if(rip){const [u,v,k,c]=rip;g.strokeStyle=c;g.lineWidth=8*(1-k);g.globalAlpha=1-k;g.beginPath();g.arc(u,v,20+90*k,0,Math.PI*2);g.stroke();g.globalAlpha=1;}
 dT.needsUpdate=true;}
function drawGrid(t,st){const g=gg;g.clearRect(0,0,512,1024);const da=st.draw;if(da<=0){gT.needsUpdate=true;return;}
 g.globalAlpha=1;for(const b of st.blobs){if(b.a<=0)continue;const r=b.s;const gr=g.createRadialGradient(b.u,b.v,2,b.u,b.v,r);gr.addColorStop(0,`rgba(255,${b.ghost?80:200},60,${0.95*b.a})`);gr.addColorStop(0.5,`rgba(255,${b.ghost?40:120},40,${0.5*b.a})`);gr.addColorStop(1,'rgba(255,80,40,0)');g.fillStyle=gr;g.fillRect(b.u-r,b.v-r,2*r,2*r);}
 const n=Math.floor(da*48);g.lineWidth=3;
 for(let i=0;i<=16;i++){if(i*3>n)break;const x=i*32;const hl=st.col===i;g.strokeStyle=hl?'rgba(250,204,21,1)':'rgba(103,232,249,.55)';g.lineWidth=hl?7:3;g.beginPath();g.moveTo(x,0);g.lineTo(x,1024*Math.min(1,da*1.2));g.stroke();}
 for(let j=0;j<=32;j++){if(j*1.5>n)break;const y=j*32;const hl=st.row===j;g.strokeStyle=hl?'rgba(250,204,21,1)':'rgba(103,232,249,.55)';g.lineWidth=hl?7:3;g.beginPath();g.moveTo(0,y);g.lineTo(512*Math.min(1,da*1.2),y);g.stroke();}
 if(st.cross){const [u,v,a]=st.cross;g.globalAlpha=a;g.strokeStyle='#fff';g.lineWidth=4;g.setLineDash([12,8]);g.beginPath();g.moveTo(u,0);g.lineTo(u,1024);g.moveTo(0,v);g.lineTo(512,v);g.stroke();g.setLineDash([]);g.fillStyle='#fff';g.beginPath();g.arc(u,v,12,0,Math.PI*2);g.fill();g.globalAlpha=1;}
 gT.needsUpdate=true;}
const K=[[0,[0,1.1,3.2],[0,1.05,0]],[A[2],[1.9,2.5,2.2],[0,0.95,0]],[A[5],[1.4,2.7,2.4],[0,0.95,0]],[A[7],[-1.7,2.4,2.4],[0,0.95,0]],[A[9],[0,1.1,3.4],[0,1.0,0]]];
const cr=camRig(K,[0.05,A[0]+2.6,A[1],A[2],A[4],A[5],A[6],A[6]+3.0,A[7],A[7]+3.8,A[8],A[9]],0.9);
function ui(t){let h='';
 if(t<A[1]){h+=big(t<A[0]+2.4?'GLOVE ❌':'UNGLI ✅','#fff',140,t,t<A[0]+2.4?0.05:A[0]+2.4,t<A[0]+2.4?A[0]+2.4:A[1],100);if(t>=A[0]+3.6)h+=centered(t,A[0]+3.6,A[1],`<span class="pill amber" style="font:48px IDX">KYUN? 🤔</span>`,290);}
 if(t>=A[1]&&t<A[2])h+=big('TOUCH NAHI…<br>BIJLI ⚡','#67e8f9',140,t,A[1]+0.2,A[2],92);
 if(t>=A[2]&&t<A[3]){h+=big('INVISIBLE GRID 🔲','#67e8f9',140,t,A[2],A[3],80);h+=el(`<div style="display:flex;flex-direction:column;gap:10px">${[['🪟','GLASS',0.6],['🔲','GRID (rows × columns)',1.5],['📱','DISPLAY',2.4]].map(([e,x,d])=>`<span class="pill dark" style="font:34px IDX;opacity:${eo(P(t,A[2]+d,0.3))}">${e} ${x}</span>`).join('')}</div>`,`left:60px;top:330px`);}
 if(t>=A[3]&&t<A[4])h+=big('⚡ CHHOTA ELECTRIC FIELD','#67e8f9',150,t,A[3],A[4],70);
 if(t>=A[4]&&t<A[5]){h+=big('UNGLI = CONDUCTOR','#fbbf24',140,t,A[4],A[5],80);if(t>=A[4]+2.4)h+=centered(t,A[4]+2.4,A[5],`<span class="pill coral" style="font:40px IDX">⚡ charge kheencha!</span>`,260);}
 if(t>=A[5]&&t<A[6])h+=big('ROW × COLUMN<br>SCAN 🔍','#facc15',140,t,A[5],A[6],86);
 if(t>=A[6]&&t<A[7]){if(t<A[6]+3.0)h+=big('📍 EXACT POINT','#fff',150,t,A[6],A[6]+3.0,88);else h+=big('2 UNGLI = 2 POINTS<br>= ZOOM 🔍','#5ef2b0',140,t,A[6]+3.0,A[7],76);}
 if(t>=A[7]&&t<A[8]){if(t<A[7]+3.6)h+=big('🧤 INSULATOR ❌','#ff6b5f',150,t,A[7],A[7]+3.6,88);else h+=big('CONDUCTIVE<br>DHAAGE ✅','#fbbf24',140,t,A[7]+3.6,A[8],86);}
 if(t>=A[8]&&t<A[9]){h+=big(t<A[8]+2.4?'💧 GEELI SCREEN':'👻 GHOST TOUCH','#93c5fd',150,t,t<A[8]+2.4?A[8]:A[8]+2.4,t<A[8]+2.4?A[8]+2.4:A[9],88);}
 if(t>=A[9]){const p=pop(t,A[9],0.35);h+=el(`<div style="font:76px/1.05 IDX;color:#fff">ROZ KI TECH KE<br><span style="color:#67e8f9">SECRETS</span> 🔍</div>`,`left:0;right:0;top:140px;text-align:center;opacity:${p.a};transform:scale(${p.s})`);
  h+=el(`<div style="display:flex;gap:14px;justify-content:center"><span class="pill blue" style="font:40px IDX">${ic('user-plus','#fff',40)}FOLLOW</span>${t>=A[9]+2.8?`<span class="pill amber" style="font:38px IDX">${ic('send','#1c1206',36)}🧤 GLOVE WALE DOST KO</span>`:''}</div>`,`left:0;right:0;top:1500px;opacity:${eo(P(t,A[9]+0.5,0.3))}`);}
 dyn.innerHTML=h;}
function setF(F,u,v,h,mat,vis){F.visible=vis;if(!vis)return;F.position.set(u2x(u),v2y(v),h);F.userData.m.material=mat;}
window.renderAt=(t)=>{cr(t);
 // explode amount
 const ex=eio(P(t,A[2]+0.2,1.0))*(1-eio(P(t,A[9],0.8)));
 disp.position.z=0.0;grid.position.z=0.012+0.32*ex;glass.position.z=0.03+0.62*ex;
 PG.rotation.set(-0.08,0.15*Math.sin(t*0.4)*(1-ex),0);PG.scale.setScalar(back(P(t,0.05,0.5)));
 const st={draw:0,blobs:[],row:-1,col:-1,cross:null};
 st.draw=t>=A[2]?eo(P(t,A[2]+0.6,1.4)):0; grid.visible=t>=A[2]&&t<A[9]+0.8;
 const top=glass.position.z+0.012;
 let zoom=1,rip=null;
 // finger 1 states
 let f1=false,f1u=256,f1v=430,f1h=0.6,f1m=skin,f2=false;
 if(t<A[1]){f1=true;const gl=t<A[0]+2.4;f1m=gl?glove:skin;const t0=gl?A[0]+0.5:A[0]+2.6;const k=P(t,t0,0.5),k2=P(t,t0+0.9,0.4);f1h=top+lerp(0.7,0,eio(k))+lerp(0,0.6,eio(k2));if(!gl&&t>=t0+0.5&&t<t0+1.2)rip=[f1u,f1v,P(t,t0+0.5,0.7),'#5ef2b0'];if(gl&&t>=t0+0.5&&t<t0+1.2)rip=[f1u,f1v,P(t,t0+0.5,0.7),'#ff4b3e'];}
 else if(t<A[2]){f1=true;f1h=top+0.35+0.03*Math.sin(t*4);}
 else if(t<A[4]){f1=t>=A[3];f1h=top+0.6;}
 else if(t<A[7]){f1=true;const k=eio(P(t,A[4]+0.3,1.2));f1h=top+lerp(0.6,0.0,k);
   if(t>=A[6]+3.0){f2=true;const s=eio(P(t,A[6]+3.6,1.6));f1u=lerp(256,170,s);f1v=lerp(430,330,s);zoom=1+0.6*s;}}
 else if(t<A[8]){f1=true;const gl2=t>=A[7]+3.6;const k=eio(P(t,(gl2?A[7]+3.6:A[7])+0.2,0.8));f1h=top+lerp(0.5,0,k);f1m=glove;}
 else if(t<A[9]){f1=false;}
 setF(F1,f1u,f1v,f1h,f1m,f1);
 const f2u=f2?lerp(256,350,eio(P(t,A[6]+3.6,1.6))):0,f2v=f2?lerp(430,540,eio(P(t,A[6]+3.6,1.6))):0;
 setF(F2,f2u,f2v,top+lerp(0.5,0,eio(P(t,A[6]+3.0,0.5))),skin,f2&&t<A[7]);
 F1.userData.thr.visible=t>=A[7]+3.6&&t<A[8];F1.userData.tip.material.opacity=(t>=A[1]&&t<A[2])||(t>=A[4]&&t<A[7])||(t>=A[7]+3.6&&t<A[8])?0.8:0;F2.userData.thr.visible=false;
 // sparkles around finger tip (bijli)
 SP.forEach((s,i)=>{const on=t>=A[1]&&t<A[2];s.material.opacity=on?0.9*Math.abs(Math.sin(t*9+i)):0;const a=i/10*6.28+t*3;s.position.set(F1.position.x+Math.cos(a)*0.12,F1.position.y+Math.sin(a)*0.12,F1.position.z+0.03+0.05*Math.sin(t*7+i));});
 // blobs
 const press=(h)=>cl01(1-(h-top)/0.25);
 function cl01(x){return Math.max(0,Math.min(1,x));}
 if(t>=A[4]&&t<A[7]){st.blobs.push({u:f1u,v:f1v,s:70*press(f1h)+20,a:press(f1h)});if(f2&&t<A[7])st.blobs.push({u:f2u,v:f2v,s:85,a:press(F2.position.z)});}
 if(t>=A[7]+3.6&&t<A[8])st.blobs.push({u:f1u,v:f1v,s:80,a:press(f1h)});
 if(t>=A[8]+1.2&&t<A[9]){DROPS.forEach((d,i)=>{const fl=Math.sin(t*7+i*2.3)>0.2?1:0;if(i%2===0)st.blobs.push({u:d.u,v:d.v,s:50,a:fl,ghost:true});});}
 if(t>=A[5]&&t<A[6]){const k=(t-A[5])/(A[6]-A[5]);st.row=Math.floor((k*3%1)*33);st.col=Math.floor((k*5%1)*17);}
 if(t>=A[6]&&t<A[6]+3.0)st.cross=[f1u,f1v,eo(P(t,A[6]+0.3,0.3))];
 drawGrid(t,st);drawDisp(t,zoom,rip);
 // field particles
 const fo=t>=A[3]&&t<A[8]?eo(P(t,A[3],0.5)):0;field.material.opacity=fo*0.9;const fz=grid.position.z+0.02;
 for(let i=0;i<FN;i++){let [x,y,r]=fbase[i];let z=fz+0.04*Math.sin(t*2+r*20)+0.02;
  if(t>=A[4]&&f1){const dx=F1.position.x-x,dy=F1.position.y-y,dd=Math.hypot(dx,dy);const pull=press(f1h)*Math.max(0,1-dd/0.35);x+=dx*pull*0.8;y+=dy*pull*0.8;z+=pull*(F1.position.z-z)*0.6;}
  fpos[i*3]=x;fpos[i*3+1]=y;fpos[i*3+2]=z;}
 fgeo.attributes.position.needsUpdate=true;
 DROPS.forEach((d,i)=>{const on=t>=A[8]&&t<A[9];d.d.visible=on;if(on){d.d.position.set(u2x(d.u),v2y(d.v),top+0.01);d.d.scale.setScalar(back(P(t,A[8]+0.2+i*0.12,0.4)));d.d.scale.z=0.45;}});
 flashes(t,[[A[0]+3.1,0.25,'#86efac'],[A[1]+0.2,0.3,'#67e8f9']]);
 ui(t);frame(t);};
window.ready=true;
