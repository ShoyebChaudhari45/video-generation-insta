import {THREE,TL,L,T,icons,P,eo,eio,back,lerp,V,scene,cam,glowS,camRig,el,pop,out,centered,big,ic,dyn,flashes,frame} from './kit.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
await icons(['send','user-plus']);
const A=L.map(x=>x[0]);
const QN=['240p','480p','720p','1080p'],QC=[0x64748b,0xf59e0b,0x3b82f6,0x22c55e],QW=[24,48,110,240];
const TR=new THREE.Group();TR.position.set(0,2.05,-0.4);scene.add(TR);
const CH=[];for(let r=0;r<4;r++){const row=[];for(let c=0;c<8;c++){const m=new THREE.Mesh(new RoundedBoxGeometry(0.24,0.13,0.08,2,0.02),new THREE.MeshStandardMaterial({color:QC[r],roughness:0.4,emissive:QC[r],emissiveIntensity:0.1}));m.position.set(-0.95+c*0.27,(r-1.5)*0.18,0);TR.add(m);row.push(m);}CH.push(row);}
const lblC=document.createElement('canvas');lblC.width=256;lblC.height=512;const lg=lblC.getContext('2d');lg.font='800 52px JBB';lg.textAlign='right';QN.forEach((n,i)=>{lg.fillStyle=['#94a3b8','#fbbf24','#60a5fa','#4ade80'][i];lg.fillText(n,240,420-i*93);});const lblT=new THREE.CanvasTexture(lblC);lblT.colorSpace=THREE.SRGBColorSpace;
const lbl=new THREE.Mesh(new THREE.PlaneGeometry(0.36,0.72),new THREE.MeshBasicMaterial({map:lblT,transparent:true,toneMapped:false}));lbl.position.set(-1.3,0,0);TR.add(lbl);
// phone
const PH=new THREE.Group();PH.position.set(0,0.75,0.3);scene.add(PH);
PH.add(new RoundedBoxGeometry?new THREE.Mesh(new RoundedBoxGeometry(1.5,0.86,0.06,6,0.08),new THREE.MeshStandardMaterial({color:0x1b2029,metalness:1,roughness:0.25})):null);
const SC=document.createElement('canvas');SC.width=480;SC.height=270;const sg=SC.getContext('2d');const ST=new THREE.CanvasTexture(SC);ST.colorSpace=THREE.SRGBColorSpace;
const scr=new THREE.Mesh(new THREE.PlaneGeometry(1.42,0.8),new THREE.MeshBasicMaterial({map:ST,toneMapped:false}));scr.position.z=0.031;PH.add(scr);
const OFF=document.createElement('canvas');const og=OFF.getContext('2d');
function sceneDraw(g,w,h,t){const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#f97316');gr.addColorStop(0.55,'#fde68a');gr.addColorStop(0.56,'#0ea5e9');gr.addColorStop(1,'#075985');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='#fff7ed';g.beginPath();g.arc(w*0.7,h*0.42,h*0.13,0,7);g.fill();g.fillStyle='#7c2d12';g.beginPath();g.moveTo(0,h*0.56);g.lineTo(w*0.2,h*0.3);g.lineTo(w*0.38,h*0.56);g.fill();g.fillStyle='#9a3412';g.beginPath();g.moveTo(w*0.25,h*0.56);g.lineTo(w*0.45,h*0.24);g.lineTo(w*0.65,h*0.56);g.fill();
 g.fillStyle='#fff';g.font=`800 ${h*0.12}px IDX`;g.textAlign='left';g.fillText('@techwith_shoy',w*0.05,h*0.9);const bx=(t*0.12%1)*w;g.fillStyle='#0f172a';g.beginPath();g.moveTo(bx,h*0.7);g.lineTo(bx+w*0.12,h*0.7);g.lineTo(bx+w*0.09,h*0.8);g.lineTo(bx+w*0.03,h*0.8);g.fill();}
function drawScreen(q,t,badge){const w=QW[q],h=Math.round(w*9/16);OFF.width=w;OFF.height=h;sceneDraw(og,w,h,t);sg.imageSmoothingEnabled=q>=2;sg.drawImage(OFF,0,0,480,270);sg.fillStyle='rgba(0,0,0,.6)';sg.beginPath();sg.roundRect(360,14,106,44,12);sg.fill();sg.fillStyle=['#cbd5e1','#fbbf24','#60a5fa','#4ade80'][q];sg.font='800 28px JBB';sg.textAlign='center';sg.fillText(QN[q],413,46);if(badge){sg.fillStyle='rgba(0,0,0,.6)';sg.beginPath();sg.roundRect(14,14,170,44,12);sg.fill();sg.fillStyle='#fde68a';sg.font='800 24px JBB';sg.fillText(badge,99,44);}ST.needsUpdate=true;}
const FLY=new THREE.Mesh(new RoundedBoxGeometry(0.24,0.13,0.08,2,0.02),new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xffffff,emissiveIntensity:0.4}));scene.add(FLY);
// speed schedule (Mbps) and quality choice
function speed(t){if(t<A[0]+CO[0][3])return 0.6;if(t<A[3])return 12;if(t<A[4])return 6;if(t<A[5]){const k=(t-A[4])/(A[5]-A[4]);return k<0.45?0.7:14;}if(t<A[7])return 10;if(t<A[8]){const k=(t-A[7])/(A[8]-A[7]);return k<0.2?10:(k<0.6?0.9:12);}return 12;}
function qual(t){if(t>=A[8]&&t<A[9])return 1;if(t>=A[5]&&t<A[6]){const k=(t-A[5])/(A[6]-A[5]);return Math.min(3,Math.floor(k*5));}const s=speed(t);return s<1?0:s<3?1:s<6?2:3;}
const K=[[0,[0,1.0,3.2],[0,0.85,0]],[A[1],[0,1.55,3.9],[0,1.5,0]],[A[3],[0,1.35,4.0],[0,1.3,0]],[A[9],[0,1.2,3.6],[0,1.0,0]]];
const CO=TL.C;
const cr=camRig(K,[0.05,A[0]+CO[0][3],A[1],A[2],A[3],A[4],A[5],A[6],A[7],A[8],A[9]]);
function ui(t){let h='';
 if(t<A[1]){h+=big(t<A[0]+CO[0][3]?'BLUR… 😑':'…ACHANAK HD 🤯','#fff',140,t,t<A[0]+CO[0][3]?0.05:A[0]+CO[0][3],t<A[0]+CO[0][3]?A[0]+CO[0][3]:A[1],96);if(t>=A[0]+CO[0][4])h+=centered(t,A[0]+CO[0][4],A[1],`<span class="pill amber" style="font:40px IDX">glitch nahi, smart trick 🧠</span>`,1420);}
 if(t>=A[1]&&t<A[2])h+=big('1 VIDEO = 4 QUALITY','#fff',140,t,A[1],A[2],80);
 if(t>=A[2]&&t<A[3])h+=big('✂️ CHHOTE CHUNKS','#fde68a',140,t,A[2],A[3],86);
 if(t>=A[3]&&t<A[9]&&t>=A[3]){const s=speed(t);h+=el(`<span class="pill dark" style="font:40px JBB;color:${s<1?'#fca5a5':s<6?'#fde68a':'#86efac'}">📶 ${s.toFixed(1)} Mbps</span>`,`left:0;right:0;top:${t<A[4]?300:1450}px;display:flex;justify-content:center;opacity:${eo(P(t,A[3],0.3))}`);}
 if(t>=A[3]&&t<A[4])h+=big('📏 SPEED NAAPO','#fff',140,t,A[3],A[4],86);
 if(t>=A[4]&&t<A[5])h+=big('KAM → LOW · ACCHI → HD','#fff',140,t,A[4],A[5],68);
 if(t>=A[5]&&t<A[6])h+=big('PEHLE LOW = TURANT START ▶️','#fff',140,t,A[5],A[6],62);
 if(t>=A[6]&&t<A[7]){h+=big('ADAPTIVE BITRATE','#5ef2b0',140,t,A[6],A[7],80);h+=centered(t,A[6]+CO[6][1],A[7],`<span class="pill dark" style="font:38px IDX">buffering kam ✅</span>`,260);}
 if(t>=A[7]&&t<A[8])h+=big('🚇 METRO ↓ · 📶 WI-FI ↑','#fff',140,t,A[7],A[8],70);
 if(t>=A[8]&&t<A[9])h+=big('💾 DATA SAVER: LOW FIX','#fde68a',140,t,A[8],A[9],70);
 if(t>=A[9]){const p=pop(t,A[9],0.35);h+=el(`<div style="font:76px/1.05 IDX;color:#fff">BLUR → HD =<br><span style="color:#5ef2b0">SMART PLAYER</span> 🧠</div>`,`left:0;right:0;top:140px;text-align:center;opacity:${p.a};transform:scale(${p.s})`);
  h+=el(`<div style="display:flex;gap:14px;justify-content:center"><span class="pill blue" style="font:40px IDX">${ic('user-plus','#fff',40)}FOLLOW</span>${t>=A[9]+CO[9][1]?`<span class="pill amber" style="font:36px IDX">${ic('send','#1c1206',34)}1080p wale dost ko</span>`:''}</div>`,`left:0;right:0;top:1500px;opacity:${eo(P(t,A[9]+0.5,0.3))}`);}
 h+=bar(t);
 dyn.innerHTML=h;}
window.renderAt=(t)=>{cr(t);
 const q=qual(t);drawScreen(q,t,t>=A[8]&&t<A[9]?'💾 data saver':null);
 PH.scale.setScalar(back(P(t,0.05,0.5)));PH.rotation.set(-0.05,0.15*Math.sin(t*0.5),0);
 const trOn=t>=A[1]&&t<A[9];TR.visible=trOn;TR.scale.setScalar(0.72*back(P(t,A[1],0.5)));TR.position.x=0.12;
 const col=Math.floor((t*1.3)%8);
 CH.forEach((row,r)=>row.forEach((m,c)=>{const cut=t>=A[2]?eo(P(t,A[2]+c*0.08,0.3)):0;m.position.x=-0.95+c*(0.24+0.03*cut)+(1-cut)*0;m.scale.set(t>=A[2]?1:1.1,1,1);const sel=t>=A[3]&&r===q&&c===col;m.material.emissiveIntensity=sel?0.9:(t>=A[3]&&r===q?0.35:0.08);m.scale.setScalar(sel?1.15:1);}));
 if(t>=A[3]&&t<A[9]){FLY.visible=true;const k=((t*1.3)%1);const src=new THREE.Vector3();CH[q][col].getWorldPosition(src);const dst=V(0,1.05,0.4);FLY.position.copy(src.lerp(dst,eio(k)));FLY.material.color.set(QC[q]);FLY.material.emissive.set(QC[q]);FLY.scale.setScalar(1-0.4*k);}else FLY.visible=false;
 flashes(t,[[A[0]+CO[0][3],0.3,'#fff']]);
 extras(t);ui(t);frame(t);};
window.ready=true;

const SUB=['Pehle <b>BLUR</b>… phir achanak <b>HD</b> 🤯','Ek video · <b>KAI QUALITY</b>: 240p → 1080p','Video = chhote <b>CHUNKS</b> ✂️','Har chunk se pehle <b>SPEED CHECK</b> 📏','Speed kam = <b>LOW</b> · speed achhi = <b>HD</b>','Pehle low = <b>TURANT START</b> ▶️','<b>ADAPTIVE BITRATE STREAMING</b> ✅','Metro mein ↓ · Wi-Fi pe <b>HD</b> ↑','Data bachao: quality <b>LOW PE FIX</b> 💾',''];
function sub(t){let i=-1;for(let k=0;k<L.length;k++)if(t>=L[k][0]-0.05&&t<L[k][1]+0.25)i=k;if(i<0||!SUB[i])return '';const p=pop(t,L[i][0]-0.05,0.2);return el(`<div style="display:inline-block;padding:16px 26px;border-radius:22px;background:rgba(5,8,16,.8);border:1px solid rgba(255,255,255,.15);font:46px/1.2 IDX;color:#fff">${SUB[i].replace(/<b>/g,'<span style="color:#fde047">').replace(/<\/b>/g,'</span>')}</div>`,`left:40px;right:40px;top:1500px;text-align:center;opacity:${p.a*out(t,L[i][1]+0.25)};transform:translateY(${(1-p.a)*30}px) scale(${p.s})`);}
function bar(t){return el(`<div style="height:10px;border-radius:5px;background:linear-gradient(90deg,#22c55e,#fde047);width:${(t/T*100).toFixed(2)}%"></div>`,'left:0;right:0;top:0;background:rgba(255,255,255,.08);height:10px');}
const BURST=[];for(let i=0;i<26;i++){const m=glowS([0x60a5fa,0xfde047,0x22c55e][i%3],0.12,0);scene.add(m);BURST.push({m,a:Math.random()*6.28,v:1.2+Math.random()*1.6});}
function extras(t){let bt=-1;for(const x of A){const d=t-x;if(d>=0&&d<0.7)bt=d;}BURST.forEach(b=>{if(bt<0){b.m.material.opacity=0;return;}b.m.position.set(Math.cos(b.a)*b.v*bt,0.6+Math.abs(Math.sin(b.a))*b.v*bt*0.6,Math.sin(b.a)*b.v*bt*0.6);b.m.material.opacity=0.9*(1-bt/0.7);});}
