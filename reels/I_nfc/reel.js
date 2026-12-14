import {THREE,L,T,icons,P,eo,eio,back,lerp,V,scene,cam,glowS,camRig,el,pop,out,centered,big,ic,dyn,flashes,frame} from './kit.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
await icons(['send','user-plus']);
const A=L.map(x=>x[0]);
function cv(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw&&draw(g,w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.userData.g=g;return t;}
// TERMINAL
const TERM=new THREE.Group();TERM.position.set(0,0.62,0);scene.add(TERM);
TERM.add(new THREE.Mesh(new RoundedBoxGeometry(0.95,1.35,0.22,6,0.08),new THREE.MeshStandardMaterial({color:0x1f2937,roughness:0.5,metalness:0.3})));
const tsc=cv(400,260);const tscr=new THREE.Mesh(new THREE.PlaneGeometry(0.75,0.48),new THREE.MeshBasicMaterial({map:tsc,toneMapped:false}));tscr.position.set(0,0.33,0.111);TERM.add(tscr);
function drawT(txt,col,sub){const g=tsc.userData.g;g.fillStyle='#0b1220';g.fillRect(0,0,400,260);g.fillStyle=col;g.font='800 56px IDX';g.textAlign='center';g.fillText(txt,200,130);g.fillStyle='#94a3b8';g.font='600 28px ISB';g.fillText(sub||'',200,190);tsc.needsUpdate=true;}
const tapIcon=new THREE.Mesh(new THREE.PlaneGeometry(0.4,0.4),new THREE.MeshBasicMaterial({map:cv(256,256,(g)=>{g.strokeStyle='#e2e8f0';g.lineWidth=14;g.lineCap='round';for(let i=0;i<4;i++){g.beginPath();g.arc(70,128,40+i*40,-0.7,0.7);g.stroke();}}),transparent:true,toneMapped:false}));tapIcon.position.set(0,-0.25,0.111);TERM.add(tapIcon);
// keypad dots
for(let i=0;i<9;i++){const k=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,0.02,16),new THREE.MeshStandardMaterial({color:0x475569}));k.rotation.x=Math.PI/2;k.position.set(((i%3)-1)*0.12,-0.48+Math.floor(i/3)*-0.0,0.115);k.visible=false;TERM.add(k);}
// FIELD rings
const RINGS=[];for(let i=0;i<5;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(0.3,0.008,8,100),new THREE.MeshBasicMaterial({color:0x60a5fa,transparent:true,opacity:0,toneMapped:false,blending:THREE.AdditiveBlending}));r.position.set(0,0.37,0.2);scene.add(r);RINGS.push(r);}
// CARD
const CARD=new THREE.Group();scene.add(CARD);
const cTex=cv(640,404,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#4f46e5');gr.addColorStop(1,'#0f172a');g.fillStyle=gr;g.beginPath();g.roundRect(0,0,w,h,36);g.fill();g.fillStyle='#fde68a';g.beginPath();g.roundRect(70,130,110,84,14);g.fill();g.strokeStyle='#b45309';g.lineWidth=3;for(let i=1;i<3;i++){g.beginPath();g.moveTo(70,130+i*28);g.lineTo(180,130+i*28);g.stroke();}g.fillStyle='#fff';g.font='800 40px IDX';g.fillText('TECH BANK',70,80);g.font='600 40px JBB';g.fillText('•••• •••• •••• 4242',70,300);g.font='600 26px ISB';g.fillStyle='#c7d2fe';g.fillText('DEBIT · CONTACTLESS',70,350);g.strokeStyle='#fff';g.lineWidth=8;for(let i=0;i<3;i++){g.beginPath();g.arc(520,170,24+i*22,-0.8,0.8);g.stroke();}});
const cMat=new THREE.MeshBasicMaterial({map:cTex,transparent:true,toneMapped:false});
const cBody=new THREE.Mesh(new RoundedBoxGeometry(1.0,0.63,0.02,4,0.008),[0,0,0,0,cMat,0].map(x=>x||new THREE.MeshStandardMaterial({color:0x312e81,transparent:true})));CARD.add(cBody);
// coil (x-ray)
const coilPts=[];for(let k=0;k<4;k++){const m=0.06+k*0.025;const w=0.5-m,h=0.315-m;coilPts.push([-w,-h],[w,-h],[w,h],[-w,h],[-w,-h]);}
const coilGeo=new THREE.BufferGeometry().setFromPoints(coilPts.map(([x,y])=>V(x,y,0.015)));const coil=new THREE.Line(coilGeo,new THREE.LineBasicMaterial({color:0xfbbf24,transparent:true,opacity:0,toneMapped:false}));CARD.add(coil);
const chip=new THREE.Mesh(new RoundedBoxGeometry(0.17,0.13,0.02,2,0.01),new THREE.MeshStandardMaterial({color:0xfbbf24,metalness:0.9,roughness:0.25,emissive:0x000000}));chip.position.set(-0.3,0.04,0.02);CARD.add(chip);
const chipGlow=glowS(0xfde047,0.6,0);chipGlow.position.copy(chip.position);CARD.add(chipGlow);
// coil runners
const pathLen=[];let tot=0;for(let i=1;i<coilPts.length;i++){const d=Math.hypot(coilPts[i][0]-coilPts[i-1][0],coilPts[i][1]-coilPts[i-1][1]);pathLen.push(d);tot+=d;}
function onCoil(u){let d=u*tot;for(let i=1;i<coilPts.length;i++){if(d<=pathLen[i-1]){const f=d/pathLen[i-1];return V(lerp(coilPts[i-1][0],coilPts[i][0],f),lerp(coilPts[i-1][1],coilPts[i][1],f),0.02);}d-=pathLen[i-1];}return V(0,0,0);}
const RUN=[];for(let i=0;i<16;i++){const m=glowS(0xfde047,0.08,0);CARD.add(m);RUN.push(m);}
const DATA=[];for(let i=0;i<5;i++){const m=glowS(0x5ef2b0,0.14,0);scene.add(m);DATA.push(m);}
// PHONE (for NFC section)
const PH=new THREE.Group();scene.add(PH);PH.add(new THREE.Mesh(new RoundedBoxGeometry(0.5,1.0,0.05,6,0.07),new THREE.MeshStandardMaterial({color:0x1b2029,metalness:1,roughness:0.25})));
const pscr=new THREE.Mesh(new THREE.PlaneGeometry(0.45,0.93),new THREE.MeshBasicMaterial({map:cv(256,512,(g)=>{g.fillStyle='#0f172a';g.fillRect(0,0,256,512);g.fillStyle='#4f46e5';g.beginPath();g.roundRect(28,120,200,126,16);g.fill();g.fillStyle='#fff';g.font='800 26px IDX';g.textAlign='center';g.fillText('TAP TO PAY',128,320);g.font='80px IDX';g.fillText('📳',128,440);}),toneMapped:false}));pscr.position.z=0.026;PH.add(pscr);
const nfcChip=glowS(0x22d3ee,0.5,0);nfcChip.position.set(0,0.2,0.03);PH.add(nfcChip);
const K=[[0,[0,1.2,3.3],[0,1.0,0]],[A[1],[0.2,1.45,3.0],[0,1.35,0.3]],[A[2],[0.9,1.3,3.1],[0,0.9,0]],[A[6],[1.4,1.0,2.4],[0,0.8,0.1]],[A[7],[0,1.2,3.2],[0,1.0,0]],[A[9],[0,1.2,3.4],[0,1.0,0]]];
const cr=camRig(K,[0.05,A[0]+2.6,A[1],A[2],A[3],A[3]+1.6,A[4],A[5],A[6],A[7],A[8],A[9]]);
function ui(t){let h='';
 if(t<A[1]){h+=big(t<A[0]+2.6?'BATTERY: 0 🔋❌':'PHIR BHI TAP ✅','#fff',140,t,t<A[0]+2.6?0.05:A[0]+2.6,t<A[0]+2.6?A[0]+2.6:A[1],88);if(t>=A[0]+3.6)h+=centered(t,A[0]+3.6,A[1],`<span class="pill amber" style="font:44px IDX">⚡ power kahan se?</span>`,290);}
 if(t>=A[1]&&t<A[2]){h+=big('ANDAR KA X-RAY 🔍','#fde68a',140,t,A[1],A[2],80);h+=el(`<div style="display:flex;gap:12px;justify-content:center"><span class="pill dark" style="font:36px IDX;opacity:${eo(P(t,A[1]+0.5,0.3))}">🟨 chip</span><span class="pill dark" style="font:36px IDX;opacity:${eo(P(t,A[1]+2.6,0.3))}">🌀 antenna coil</span></div>`,`left:0;right:0;top:270px`);}
 if(t>=A[2]&&t<A[3])h+=big('🧲 INVISIBLE<br>MAGNETIC FIELD','#93c5fd',140,t,A[2],A[3],80);
 if(t>=A[3]&&t<A[4]){h+=big('FIELD → COIL<br>= CURRENT ⚡','#fde047',140,t,A[3],A[4],86);if(t>=A[3]+3.2)h+=centered(t,A[3]+3.2,A[4],`<span class="pill mint" style="font:40px IDX">🟨 chip ON ✓</span>`,340);}
 if(t>=A[4]&&t<A[5]){h+=big('INDUCTION 🌀','#fff',140,t,A[4],A[5],96);if(t>=A[4]+2.2)h+=centered(t,A[4]+2.2,A[5],`<span class="pill dark" style="font:38px IDX">🔌 wireless charging bhi yahi</span>`,280);}
 if(t>=A[5]&&t<A[6])h+=big('📤 DATA WAPAS','#5ef2b0',140,t,A[5],A[6],92);
 if(t>=A[6]&&t<A[7]){h+=big('RANGE: SIRF<br>KUCH CM 📏','#fff',140,t,A[6],A[7],86);}
 if(t>=A[7]&&t<A[8]){h+=big('HAR PAYMENT =<br>NAYA CODE 🔐','#5ef2b0',140,t,A[7],A[8],80);const codes=['#A7F3-91QK','#9K2Q-X4M8','#T6PZ-3LW1','#M0RB-77DE'];const i=Math.min(3,Math.floor((t-A[7])/1.3));h+=centered(t,A[7]+0.4,A[8],`<span class="pill dark" style="font:44px JBB;color:#fde68a">${codes[i]}</span>`,320);if(t>=A[7]+3.4)h+=centered(t,A[7]+3.4,A[8],`<span class="pill coral" style="font:36px IDX">📋 copy = bekaar ❌</span>`,430);}
 if(t>=A[8]&&t<A[9])h+=big('📱 PHONE = NFC CHIP','#67e8f9',140,t,A[8],A[9],80);
 if(t>=A[9]){const p=pop(t,A[9],0.35);h+=el(`<div style="font:76px/1.05 IDX;color:#fff">CARD MEIN<br><span style="color:#fde047">BATTERY NAHI</span> 😉</div>`,`left:0;right:0;top:140px;text-align:center;opacity:${p.a};transform:scale(${p.s})`);
  h+=el(`<div style="display:flex;gap:14px;justify-content:center"><span class="pill blue" style="font:40px IDX">${ic('user-plus','#fff',40)}FOLLOW</span>${t>=A[9]+2.4?`<span class="pill amber" style="font:38px IDX">${ic('send','#1c1206',36)}DOST KO BHEJO</span>`:''}</div>`,`left:0;right:0;top:1500px;opacity:${eo(P(t,A[9]+0.5,0.3))}`);}
 dyn.innerHTML=h;}
window.renderAt=(t)=>{cr(t);
 const near=V(0,0.42,0.33), far=V(0.15,1.5,0.45);
 let cp=far.clone(),crot=0.2*Math.sin(t*0.8),cs=1;
 if(t<A[1]){const k=eio(P(t,A[0]+2.6,0.6))*(1-eio(P(t,A[0]+3.6,0.5)));cp=far.clone().lerp(near,k);}
 else if(t<A[2]){cp=V(0,1.4,0.3);cs=1.15;crot=0.08*Math.sin(t);}
 else if(t<A[3]){cp=far.clone();}
 else if(t<A[6]){const k=eio(P(t,A[3]+0.2,1.0));cp=far.clone().lerp(near,k);}
 else if(t<A[7]){const k=Math.sin(Math.PI*P(t,A[6]+0.3,3.0));cp=near.clone().lerp(V(0,0.42,0.75),k);}
 else if(t<A[8]){cp=near.clone();}
 const showCard=t<A[8]||t>=A[9];CARD.visible=showCard;CARD.position.copy(t>=A[9]?V(0,1.35,0.3):cp);CARD.rotation.set(-0.15,crot,0.05);CARD.scale.setScalar(cs*back(P(t,0.05,0.5)));
 const xr=(t>=A[1]&&t<A[6])?eo(P(t,A[1]+0.3,0.6)):0; cMat.opacity=1-0.8*xr; coil.material.opacity=xr;
 const powered=(t>=A[3]+1.2&&t<A[8]);
 RUN.forEach((m,i)=>{m.material.opacity=powered&&xr>0.5?0.9:0;m.position.copy(onCoil(((t*0.35)+i/16)%1));});
 chip.material.emissive.set(powered?0xb45309:0x000000);chipGlow.material.opacity=powered?0.6+0.3*Math.sin(t*10):0;
 // field rings
 const fOn=(t>=A[2]&&t<A[8])||(t>=A[8]&&t<A[9])||(t>=A[0]+2.4&&t<A[1]);
 RINGS.forEach((r,i)=>{const k=((t*0.6)+i/5)%1;r.scale.setScalar(0.4+k*2.2);r.material.opacity=fOn?0.6*(1-k):0;r.position.z=0.12+k*0.5;});
 // data back
 DATA.forEach((m,i)=>{const on=t>=A[5]&&t<A[6];const k=((t*1.2)+i/5)%1;m.position.copy(CARD.position.clone().lerp(V(0,0.95,0.13),k));m.material.opacity=on?Math.sin(Math.PI*k):0;});
 // terminal screen
 if(t<A[0]+3.0)drawT('TAP ⟶','#e2e8f0','₹ 249.00');else if(t<A[1])drawT('✓ PAID','#5ef2b0','₹ 249.00');
 else if(t<A[5]+1.5)drawT('TAP ⟶','#e2e8f0','reading…');else if(t<A[8])drawT('✓ PAID','#5ef2b0','one-time code ✓');else drawT('✓ PAID','#5ef2b0','via phone NFC');
 // phone
 PH.visible=t>=A[8]&&t<A[9];if(PH.visible){const k=eio(P(t,A[8]+0.2,0.9));PH.position.copy(V(0.2,1.6,0.5).lerp(V(0,0.5,0.35),k));PH.rotation.set(-0.2,0.1,0);nfcChip.material.opacity=0.7+0.3*Math.sin(t*8);}
 TERM.scale.setScalar(back(P(t,0.05,0.5)));TERM.rotation.y=0.1*Math.sin(t*0.4);
 flashes(t,[[A[0]+3.0,0.3,'#86efac'],[A[3]+1.2,0.35,'#fde047']]);
 ui(t);frame(t);};
window.ready=true;
