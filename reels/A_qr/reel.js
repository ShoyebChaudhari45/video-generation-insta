import {THREE,L,T,icons,P,eo,eio,back,lerp,V,scene,cam,glowS,camRig,el,pop,out,centered,big,ic,dyn,flashes,frame,radTex} from './kit.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
await icons(['send','user-plus','scan-line','triangle-alert']);
const Q=await (await fetch('qr.json')).json(); const N=Q.length, s=0.034, H=N*s/2;
const QG=new THREE.Group(); QG.position.set(0,1.5,0); scene.add(QG);
const plateM=new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.5,emissive:0xffffff,emissiveIntensity:0.55});
const cut=25; const wL=(cut)*s, wR=(N-cut)*s;
const plL=new THREE.Mesh(new RoundedBoxGeometry(wL+0.12,N*s+0.24,0.04,3,0.02),plateM); plL.position.set(-H+(wL-0.12)/2+0.0,0,-0.02); QG.add(plL);
const plR=new THREE.Mesh(new RoundedBoxGeometry(wR+0.12,N*s+0.24,0.04,3,0.02),plateM); const plRbase=V(-H+wL+wR/2+0.06,0,-0.02); plR.position.copy(plRbase); QG.add(plR);
const MODS=[]; for(let y=0;y<N;y++)for(let x=0;x<N;x++) if(Q[y][x]) MODS.push({x,y,px:-H+s*(x+0.5),py:H-s*(y+0.5),r:Math.random(),finder:(x<7&&y<7)||(x>=N-7&&y<7)||(x<7&&y>=N-7)});
const IM=new THREE.InstancedMesh(new THREE.BoxGeometry(s*0.96,s*0.96,0.05),new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.35,metalness:0.1}),MODS.length); QG.add(IM);
const dm=new THREE.Object3D(), col=new THREE.Color();
// logo plate
function logoTex(){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#fff';g.beginPath();g.roundRect(8,8,240,240,48);g.fill();g.fillStyle='#7c2d12';g.beginPath();g.roundRect(28,28,200,200,40);g.fill();g.font='120px IDX';g.textAlign='center';g.fillText('☕',128,150);g.fillStyle='#fde68a';g.font='800 34px IDX';g.fillText('CAFE',128,212);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
const LOGO=new THREE.Mesh(new THREE.PlaneGeometry(9*s,9*s),new THREE.MeshBasicMaterial({map:logoTex(),transparent:true,toneMapped:false})); LOGO.position.z=0.06; QG.add(LOGO);
// cover sheet (half hidden)
const COVER=new THREE.Mesh(new THREE.PlaneGeometry(N*s*0.55,N*s+0.4),new THREE.MeshStandardMaterial({color:0x334155,roughness:0.8})); COVER.position.z=0.12; QG.add(COVER);
// finder glows
const FG=[[3,3],[N-4,3],[3,N-4]].map(([x,y])=>{const g=glowS(0x22d3ee,0.55,0);g.position.set(-H+s*(x+0.5),H-s*(y+0.5),0.1);QG.add(g);return g;});
// scan beam
const BEAM=new THREE.Mesh(new THREE.PlaneGeometry(N*s+0.4,0.03),new THREE.MeshBasicMaterial({color:0x22c55e,transparent:true,opacity:0,toneMapped:false,blending:THREE.AdditiveBlending}));BEAM.position.z=0.1;QG.add(BEAM);
const BG=glowS(0x22c55e,1.2,0);QG.add(BG);
const back0=QG.position.clone();
const K=[[0,[0,1.42,3.55],[0,1.33,0]],[L[2][0],[0.5,1.5,3.7],[0,1.35,0]],[L[4][0],[0,1.42,3.4],[0,1.33,0]],[L[6][0],[-0.4,1.5,3.6],[0,1.35,0]],[L[8][0],[0,1.42,4.2],[0,1.3,0]],[L[9][0],[0,1.42,3.55],[0,1.33,0]]];
const cr=camRig(K,[0.05,L[0][0]+1.6,L[1][0],L[2][0],L[3][0],L[4][0]+0.3,L[4][0]+2.6,L[5][0]+0.6,L[6][0],L[7][0],L[8][0],L[9][0]]);
// damage region ~30%
const DMG=m=>!m.finder && m.x>=6 && m.x<=30 && m.y>=12 && m.y<=26;
const BK=m=>!m.finder && (m.x*7+m.y*3)%5===0;
const scans=[L[0][0]+3.0,L[4][0]+3.6,L[5][0]+2.0,L[7][0]+0.2,L[7][0]+1.7,L[7][0]+3.2,L[9][0]+0.6];
function scanAt(t){for(const a of scans){const d=t-a;if(d>=0&&d<1.0)return d;}return -1;}
function ui(t){let h='';const [a0,b0]=L[0];
 h+=big('QR PHAT GAYA… 😱','#fff',150,t,0.05,a0+3.1,88);
 if(t>=a0+3.1&&t<L[1][0])h+=big('PHIR BHI SCAN ✓','#5ef2b0',150,t,a0+3.1,L[1][0]);
 if(t>=L[1][0]&&t<L[2][0]){const p=pop(t,L[1][0]+0.2);h+=el(`<div style="font:30px JBM;color:#cbd5e1;letter-spacing:2px;margin-bottom:12px">QR KE ANDAR</div><div style="display:flex;gap:10px;justify-content:center">${[0,1,2,3,4].map(i=>`<div style="width:92px;height:70px;border-radius:14px;background:#2563eb;opacity:${eo(P(t,L[1][0]+0.3+i*0.12,0.2))}"></div>`).join('')}${[0,1,2].map(i=>`<div style="width:92px;height:70px;border-radius:14px;background:#f97316;box-shadow:0 0 30px #f97316;opacity:${eo(P(t,L[1][0]+1.6+i*0.15,0.2))}"></div>`).join('')}</div><div style="display:flex;justify-content:space-between;margin-top:12px;font:36px IDX"><span style="color:#93c5fd">DATA</span><span style="color:#fdba74">+ BACKUP 🛟</span></div>`,`left:80px;right:80px;top:140px;text-align:center;opacity:${p.a*out(t,L[2][0])};transform:scale(${p.s})`,'glass card');}
 if(t>=L[2][0]&&t<L[3][0]){h+=big('REED-SOLOMON<br>ERROR CORRECTION','#fde68a',140,t,L[2][0],L[3][0],76);
  if(t>=L[2][0]+2.6)h+=centered(t,L[2][0]+2.6,L[3][0],`<div style="display:flex;gap:16px"><span class="pill dark" style="font:40px IDX">💿 CDs</span><span class="pill dark" style="font:40px IDX">🛰️ Space probes</span></div>`,330);}
 if(t>=L[3][0]&&t<L[5][0]){const lv=[['L','7%',7],['M','15%',15],['Q','25%',25],['H','30%',30]];const p=pop(t,L[3][0]);
  h+=el(`<div style="font:30px JBM;color:#cbd5e1;letter-spacing:2px;margin-bottom:14px;text-align:center">KITNA KHARAB CHAL JAYEGA?</div>`+lv.map(([n,pc,v],i)=>{const k=eo(P(t,L[3][0]+0.5+i*0.55,0.5));const hi=n==='H'&&t>=L[4][0];return `<div style="display:flex;align-items:center;gap:16px;margin:8px 0"><span style="font:48px IDX;width:56px;color:${hi?'#5ef2b0':'#fff'}">${n}</span><div style="flex:1;height:40px;border-radius:20px;background:rgba(255,255,255,.08)"><div style="height:40px;border-radius:20px;width:${v/30*100*k}%;background:${hi?'linear-gradient(90deg,#5ef2b0,#22c55e)':'linear-gradient(90deg,#60a5fa,#2563eb)'};box-shadow:${hi?'0 0 30px #22c55e':'none'}"></div></div><span style="font:40px JBB;width:120px;text-align:right;color:${hi?'#5ef2b0':'#e2e8f0'}">${pc}</span></div>`}).join(''),`left:70px;right:70px;top:130px;opacity:${p.a*(t>=L[4][0]+1.0?0:1)};transform:scale(${p.s})`,'glass card');
  if(t>=L[4][0]+1.0){ if(t<L[4][0]+3.2)h+=big('30% KHARAB ❌','#ff6b5f',150,t,L[4][0]+1.0,L[4][0]+3.2); else h+=big('DATA WAPAS ✓','#5ef2b0',150,t,L[4][0]+3.2,L[5][0]);}}
 if(t>=L[5][0]&&t<L[6][0])h+=big(t<L[5][0]+2.0?'BEECH MEIN LOGO? ☕':'PHIR BHI CHALTA ✓',t<L[5][0]+2.0?'#fde68a':'#5ef2b0',150,t,t<L[5][0]+2.0?L[5][0]:L[5][0]+2.0,t<L[5][0]+2.0?L[5][0]+2.0:L[6][0],80);
 if(t>=L[6][0]&&t<L[7][0]){h+=big('3 SQUARES = 🧭','#67e8f9',150,t,L[6][0],L[7][0]);
  if(t>=L[6][0]+2.4)h+=centered(t,L[6][0]+2.4,L[7][0],`<div style="display:flex;gap:14px"><span class="pill dark" style="font:36px IDX">📍 code kahan</span><span class="pill dark" style="font:36px IDX">🔄 kis taraf</span></div>`,290);}
 if(t>=L[7][0]&&t<L[8][0]){const w=['TILT ✓','ULTA ✓','AADHA CHHUPA ✓'];const i=Math.min(2,Math.floor((t-L[7][0])/1.5));h+=big(w[i],'#5ef2b0',150,t,L[7][0]+i*1.5,i<2?L[7][0]+(i+1)*1.5:L[8][0]);}
 if(t>=L[8][0]&&t<L[9][0]){const p=pop(t,L[8][0]);h+=big('⚠️ SCAN ≠ SAFE','#fbbf24',150,t,L[8][0],L[9][0],88);
  if(t>=L[8][0]+2.0){const q=pop(t,L[8][0]+2.0);h+=el(`<div style="font:28px JBM;color:#94a3b8;letter-spacing:2px">PAYMENT SE PEHLE</div><div style="font:44px IDB;color:#fff;margin-top:12px">Paying to:</div><div style="font:58px IDX;color:#fca5a5;margin-top:4px">❓ Unknown Name</div><div style="font:64px JBB;color:#fff;margin:10px 0 18px">₹ 5,000</div><span class="pill ${t>=L[8][0]+4.4?'mint':'coral'}" style="font:42px IDX">${t>=L[8][0]+4.4?'✓ NAAM CHECK KARO':'⛔ RUKO!'}</span>`,`left:150px;right:150px;top:420px;text-align:center;background:#0b1220;border:2px solid #fbbf2466;opacity:${q.a*out(t,L[9][0])};transform:scale(${q.s})`,'card');}}
 if(t>=L[9][0]){const p=pop(t,L[9][0],0.35);h+=el(`<div style="font:80px/1.05 IDX;color:#fff">SCAN KARO 😉</div><div style="font:32px IDB;color:#93c5fd;margin-top:6px">ye QR asli hai</div>`,`left:0;right:0;top:140px;text-align:center;opacity:${p.a};transform:scale(${p.s})`);
  h+=el(`<div style="display:flex;gap:14px;justify-content:center"><span class="pill blue" style="font:40px IDX">${ic('user-plus','#fff',40)}FOLLOW</span>${t>=L[9][0]+2.6?`<span class="pill amber" style="font:40px IDX">${ic('send','#1c1206',38)}DOST KO BHEJO</span>`:''}</div>`,`left:0;right:0;top:1500px;opacity:${eo(P(t,L[9][0]+0.6,0.3))}`);}
 dyn.innerHTML=h;}
window.renderAt=(t)=>{
 cr(t); const [a0]=L[0];
 const tearT=a0+1.6, heal=L[1][0]+0.2; const tear=eo(P(t,tearT,0.7))*(1-eio(P(t,heal,0.6)));
 const dmgOut=eo(P(t,L[4][0]+1.0,0.5)), dmgBack=eio(P(t,L[4][0]+2.4,0.9)); const dmg=dmgOut*(1-dmgBack);
 const logo=t>=L[5][0]+0.3&&t<L[6][0]; LOGO.visible=logo; LOGO.scale.setScalar(logo?back(P(t,L[5][0]+0.3,0.4)):1);
 const lc=(m)=>logo&&Math.abs(m.x-18)<=4&&Math.abs(m.y-18)<=4;
 let k=0; for(const m of MODS){ const d=Math.hypot(m.x-18,m.y-18); const intro=eo(P(t,0.05+d*0.012,0.4)); let x=m.px,y=m.py,z=0.025+(1-intro)*0.8, rx=0,ry=0, sc=intro;
  if(m.x>=cut&&tear>0){x+=tear*0.42;y+=tear*(0.12+m.r*0.1);z+=tear*0.25;rx=tear*(m.r-0.5)*2;}
  if(DMG(m)&&dmg>0){const a=m.r*6.28;x+=Math.cos(a)*dmg*(0.6+m.r);y+=Math.sin(a)*dmg*(0.6+m.r);z+=dmg*(0.5+m.r);rx=dmg*m.r*6;ry=dmg*m.r*4;}
  if(lc(m)) sc=0;
  dm.position.set(x,y,z); dm.rotation.set(rx,ry,0); dm.scale.setScalar(Math.max(0.001,sc)); dm.updateMatrix(); IM.setMatrixAt(k,dm.matrix);
  let c=0x0b1020; if(t>=L[1][0]+1.4&&t<L[2][0]&&BK(m)) c=0xf97316; if(DMG(m)&&t>=L[4][0]+2.4&&t<L[5][0]) c=t<L[4][0]+3.6?0x22c55e:0x0b1020; if(m.finder&&t>=L[6][0]&&t<L[7][0]) c=0x0891b2;
  IM.setColorAt(k,col.set(c)); k++; }
 IM.instanceMatrix.needsUpdate=true; IM.instanceColor.needsUpdate=true;
 plR.position.set(plRbase.x+tear*0.42,plRbase.y+tear*0.15,plRbase.z+tear*0.25); plR.rotation.z=-tear*0.12;
 plateM.color.set(t>=L[8][0]&&t<L[9][0]?0xffd6d6:0xffffff);
 // group motion
 let rz=0,rx=0,ry=0.12*Math.sin(t*0.6), sc=1;
 if(t>=L[6][0]+3.6&&t<L[7][0]) rz=eio(P(t,L[6][0]+3.6,0.8))*Math.PI/2;
 if(t>=L[7][0]&&t<L[8][0]){const a=L[7][0]; rx=0.75*eio(P(t,a,0.5))*(1-eio(P(t,a+1.4,0.3))); rz=Math.PI*eio(P(t,a+1.5,0.5))*(1-eio(P(t,a+2.9,0.3))); }
 if(t>=L[9][0]) ry*=1-eo(P(t,L[9][0],0.5));
 if(t>=L[8][0]&&t<L[9][0]) sc=0.75;
 QG.rotation.set(rx,ry,rz); QG.position.y=1.5-0.5*eio(P(t,L[8][0],0.5))*(1-eio(P(t,L[9][0],0.5))); QG.scale.setScalar(sc*(0.97+0.03*Math.sin(t*1.3)));
 COVER.visible=t>=L[7][0]+3.0&&t<L[8][0]; COVER.position.x=lerp(-1.6,-H+N*s*0.275,eo(P(t,L[7][0]+3.0,0.4)));
 FG.forEach((g,i)=>g.material.opacity=t>=L[6][0]&&t<L[7][0]?0.9*eo(P(t,L[6][0]+0.4+i*0.25,0.3))*(0.7+0.3*Math.sin(t*6)):0);
 const sa=scanAt(t); BEAM.material.opacity=sa>=0&&sa<0.7?0.9:0; BEAM.position.y=H+0.1-(sa/0.7)*(2*H+0.2); BG.material.opacity=sa>=0.7?0.8*(1-(sa-0.7)/0.3):0; BG.scale.setScalar(2.4);
 flashes(t,[[tearT,0.35],[L[4][0]+1.0,0.3,'#ff6b5f'],[L[4][0]+3.2,0.3,'#86efac']]);
 ui(t); frame(t);
};
window.ready=true;
