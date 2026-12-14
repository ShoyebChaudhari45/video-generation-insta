import {THREE,L,T,icons,P,eo,eio,back,lerp,V,scene,cam,glowS,camRig,el,pop,out,centered,big,ic,dyn,flashes,frame} from './kit.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
await icons(['send','message-circle','brain']);
function ctex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.userData={g,draw,c};return t;}
// PHONE
const PH=new THREE.Group();scene.add(PH);
PH.add(new THREE.Mesh(new RoundedBoxGeometry(0.62,1.24,0.06,6,0.08),new THREE.MeshStandardMaterial({color:0x1b2029,metalness:1,roughness:0.25})));
const scr=ctex(320,640);const scrM=new THREE.Mesh(new THREE.PlaneGeometry(0.57,1.17),new THREE.MeshBasicMaterial({map:scr,toneMapped:false}));scrM.position.z=0.031;PH.add(scrM);
function drawScr(mode,t){const g=scr.userData.g;g.fillStyle=mode==='inc'?'#202124':'#0b1220';g.fillRect(0,0,320,640);g.textAlign='center';
 if(mode==='del'){g.fillStyle='#1e293b';g.beginPath();g.roundRect(20,40,280,90,24);g.fill();g.fillStyle='#e2e8f0';g.font='800 30px IDX';g.fillText('Battery 9% 😩',160,98);g.font='150px IDX';g.fillText(window.__rev?'❌':'🧊',160,370);g.fillStyle=window.__rev?'#fca5a5':'#93c5fd';g.font='800 30px IDX';g.fillText(window.__rev?'FREEZER = NUKSAAN':'FREEZER?',160,450);}
 else if(mode==='air'){g.fillStyle='#1e293b';g.beginPath();g.roundRect(20,40,280,90,24);g.fill();g.font='54px IDX';g.fillText('✈️',90,104);g.fillStyle='#fbbf24';g.font='800 30px IDX';g.fillText('ON',200,98);g.fillStyle='#64748b';g.font='600 22px ISB';g.fillText('📶 ✕   📡 ✕',160,190);g.fillStyle='#e2e8f0';g.font='120px IDX';g.fillText('📍',160,400);g.font='800 30px IDX';g.fillText('GPS?',160,460);}
 else if(mode==='g5'){const r=window.__rev3;g.fillStyle='#1e293b';g.beginPath();g.roundRect(20,40,280,90,24);g.fill();g.fillStyle=r?'#5ef2b0':'#e2e8f0';g.font='800 36px JBB';g.fillText(r?'🔑 New password':'Wi-Fi: Home_5G',160,102);g.font='140px IDX';g.fillText(r?'🚪':'📶',160,340);g.fillStyle='#e2e8f0';g.font='800 28px IDX';g.fillText(r?'sab devices bahar':'7 devices connected',160,430);}
 else if(mode==='lock'){g.fillStyle='#1e293b';g.beginPath();g.roundRect(16,40,288,80,24);g.fill();g.fillStyle='#fbbf24';g.font='700 28px JBB';g.fillText('Allow data access?',160,92);g.font='130px IDX';g.fillText('🔌',160,330);g.fillStyle='#e2e8f0';g.font='800 30px IDX';g.fillText('Public USB port',160,410);g.fillStyle='#fca5a5';g.font='600 24px ISB';g.fillText(window.__rev2?'DENY ❌':'Allow / Deny',160,470);}
 else if(mode==='inc'){g.font='130px IDX';g.fillText('🕶️',160,280);g.fillStyle='#e8eaed';g.font='800 34px IDX';g.fillText('Incognito',160,350);g.fillStyle='#9aa0a6';g.font='600 22px ISB';g.fillText('history save nahi',160,400);}
 else {g.font='130px IDX';g.fillText('🧠',160,300);g.fillStyle='#fbbf24';g.font='800 40px IDX';g.fillText('PART 4',160,380);}
 scr.needsUpdate=true;}
// SATELLITE (simple)
const SAT=new THREE.Group();const gold=new THREE.MeshStandardMaterial({color:0xd9a520,metalness:0.85,roughness:0.3,emissive:0x3a2600});SAT.add(new THREE.Mesh(new RoundedBoxGeometry(0.22,0.26,0.22,3,0.02),gold));for(const s of [-1,1]){const p=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.01,0.18),new THREE.MeshStandardMaterial({color:0x1d4ed8,metalness:0.4,roughness:0.3,emissive:0x0b2a6b}));p.position.x=s*0.34;SAT.add(p);}scene.add(SAT);
const PUL=[];for(let i=0;i<4;i++){const m=glowS(0x5ef2b0,0.16,1);scene.add(m);PUL.push(m);}
// ROUTER
const RT=new THREE.Group();RT.add(new THREE.Mesh(new RoundedBoxGeometry(0.7,0.16,0.42,3,0.04),new THREE.MeshStandardMaterial({color:0xe2e8f0,roughness:0.4})));for(const s of [-1,1]){const a=new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.018,0.42,8),new THREE.MeshStandardMaterial({color:0x334155}));a.position.set(s*0.25,0.26,-0.12);a.rotation.z=s*0.2;RT.add(a);}
const led=glowS(0x22c55e,0.18,1);led.position.set(0.2,0.02,0.22);RT.add(led);scene.add(RT);
const EYE=new THREE.Sprite(new THREE.SpriteMaterial({map:(()=>{const t=ctex(256,256);const g=t.userData.g;g.font='200px IDX';g.textAlign='center';g.fillText('👀',128,200);t.needsUpdate=true;return t;})(),transparent:true,toneMapped:false,fog:false}));scene.add(EYE);
const RP=[];for(let i=0;i<5;i++){const m=glowS(0xfbbf24,0.14,1);scene.add(m);RP.push(m);}
// BATTERY
const BAT=new THREE.Group();BAT.add(new THREE.Mesh(new THREE.CylinderGeometry(0.32,0.32,1.0,40,1,true),new THREE.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:0.18,roughness:0.05,side:THREE.DoubleSide})));
const cap=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.12,0.08,24),new THREE.MeshStandardMaterial({color:0xcbd5e1,metalness:0.9,roughness:0.2}));cap.position.y=0.54;BAT.add(cap);
const fillM=new THREE.MeshStandardMaterial({color:0x22c55e,emissive:0x16a34a,emissiveIntensity:0.6,roughness:0.3});const fill=new THREE.Mesh(new THREE.CylinderGeometry(0.29,0.29,1,40),fillM);BAT.add(fill);scene.add(BAT);
const ring=new THREE.Mesh(new THREE.TorusGeometry(0.62,0.025,12,120),new THREE.MeshBasicMaterial({color:0xfbbf24,toneMapped:false}));scene.add(ring);
const CONF=[];for(let i=0;i<40;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(0.05,0.08),new THREE.MeshBasicMaterial({color:[0x5ef2b0,0xfbbf24,0x60a5fa,0xf472b6][i%4],side:THREE.DoubleSide,toneMapped:false}));scene.add(m);CONF.push({m,a:Math.random()*6.28,v:0.8+Math.random()*1.4,r:Math.random()});}
const K=[[0,[0,1.35,4.3],[0,1.3,0]],[L[1][0],[0.3,1.4,4.2],[0,1.3,0]],[L[3][0],[-0.3,1.4,4.2],[0,1.3,0]],[L[5][0],[0.25,1.35,4.2],[0,1.3,0]],[L[7][0],[0,1.35,4.6],[0,1.3,0]]];
const cr=camRig(K,[0.05,L[1][0],L[2][0],L[3][0],L[4][0],L[5][0],L[6][0],L[7][0]]);
const QS=[{q:'Battery jaldi khatam?<br>Freezer mein rakho = theek?',ans:'NAHI',ex:['🥶 Zyada thand = nuksaan','💧 Andar nami ban sakti hai'],qi:1,ai:2},
 {q:'Public USB charging port =<br>data khatre mein?',ans:'HAAN',ans2:'(ho sakta hai)',ex:['🔌 Juice jacking','🧱 Apna charger + wall socket','🚫 Anjaan device ko ALLOW mat karo'],qi:3,ai:4},
 {q:'Wi-Fi password badlo =<br>sab devices bahar?',ans:'HAAN',ex:['🔑 Sabko naya password chahiye','🕵️ Unknown log? Yahi aasaan tarika'],qi:5,ai:6}];
let score=0;
function ui(t){let h='';
 if(t<L[1][0]){h+=big('QUIZ PART 4 🧠<br>3 SAWAL','#fff',140,t,0.05,L[1][0],88);if(t>=L[0][0]+3.4)h+=centered(t,L[0][0]+3.4,L[1][0],`<span class="pill amber" style="font:42px IDX">📝 score comment mein</span>`,400);}
 QS.forEach((Q,k)=>{const a=L[Q.qi][0],tEnd=k<2?L[QS[k+1].qi][0]:L[7][0],rv=L[Q.ai][0];if(t<a||t>=tEnd)return;const p=pop(t,a);const rev=t>=rv;
  const opt=(lbl,col)=>{const right=lbl===Q.ans;const st=rev?(right?`background:linear-gradient(135deg,#5ef2b0,#16a34a);color:#04150b;box-shadow:0 0 50px #22c55e;transform:scale(${1+0.08*back(P(t,rv,0.3))-0.08})`:'background:rgba(255,255,255,.06);color:#64748b'):`background:rgba(255,255,255,.1);color:#fff;border:2px solid ${col}`;return `<div style="flex:1;padding:20px 0;border-radius:24px;text-align:center;font:50px IDX;${st}">${lbl==='HAAN'?'✅':'❌'} ${lbl}</div>`;};
  h+=el(`<div style="display:flex;justify-content:space-between;align-items:center"><span style="font:30px JBB;color:#fbbf24;letter-spacing:3px">SAWAL ${k+1}/3</span><span style="display:flex;gap:8px">${[0,1,2].map(i=>`<span style="width:22px;height:22px;border-radius:50%;background:${i<k?'#5ef2b0':i===k?'#fbbf24':'rgba(255,255,255,.15)'}"></span>`).join('')}</span></div><div style="font:54px/1.12 IDX;color:#fff;margin:16px 0 22px">${Q.q}</div><div style="display:flex;gap:18px">${opt('HAAN','#5ef2b0')}${opt('NAHI','#ff6b5f')}</div>${rev&&Q.ans2?`<div style="text-align:center;font:34px IDB;color:#86efac;margin-top:10px">${Q.ans2}</div>`:''}`,`left:56px;right:56px;top:120px;opacity:${p.a*out(t,tEnd)};transform:scale(${p.s})`,'glass card');
  // countdown
  const ce=L[Q.qi][1]; if(t>=ce-0.1&&t<rv){const n=Math.max(1,3-Math.floor((t-ce)/((rv-ce)/3)));const fr=((t-ce)/((rv-ce)/3))%1;h+=el(`<div style="font:260px/1 JBB;color:#fbbf24;text-shadow:0 0 60px #f59e0b">${n}</div>`,`left:0;right:0;top:${k===2?1040:1000}px;text-align:center;opacity:${1-fr*0.5};transform:scale(${1.25-0.25*eo(fr)})`);}
  if(rev){Q.ex.forEach((x,i)=>{const t0=rv+0.7+i*1.4;if(t>=t0)h+=el(`<span class="pill dark" style="font:36px IDX">${x}</span>`,`left:0;right:0;top:${(k===2?600:620)+i*90}px;display:flex;justify-content:center;opacity:${eo(P(t,t0,0.25))*out(t,tEnd)};transform:translateX(${(1-eo(P(t,t0,0.3)))*-40}px)`);});}
 });
 if(t>=L[7][0]){const p=pop(t,L[7][0],0.35);const pl=1+0.05*Math.sin(t*6);
  h+=el(`<div class="label" style="color:#fbbf24;text-align:center">KITNE SAHI HUE?</div><div style="display:flex;gap:16px;justify-content:center;margin:22px 0">${['0','1','2','3'].map((n,i)=>`<div style="width:130px;height:130px;border-radius:32px;display:flex;align-items:center;justify-content:center;font:80px JBB;color:#fff;background:${i===3?'linear-gradient(135deg,#5ef2b0,#16a34a)':'rgba(255,255,255,.1)'};opacity:${eo(P(t,L[7][0]+0.3+i*0.2,0.25))};transform:scale(${back(P(t,L[7][0]+0.3+i*0.2,0.3))})">${n}</div>`).join('')}</div><div style="text-align:center"><span class="pill amber" style="font:44px IDX;transform:scale(${pl})">${ic('message-circle','#1c1206',40)}COMMENT SCORE</span></div>${t>=L[7][0]+3.6?`<div style="text-align:center;margin-top:22px;font:38px/1.25 IDX;color:#fde68a;opacity:${eo(P(t,L[7][0]+3.6,0.3))}">👤 Baaki parts profile pe 👀</div>`:''}`,`left:50px;right:50px;top:150px;padding:40px;opacity:${p.a};transform:scale(${p.s})`,'glass');}
 dyn.innerHTML=h;}
window.renderAt=(t)=>{cr(t);window.__rev=t>=L[2][0];window.__rev2=t>=L[4][0];window.__rev3=t>=L[6][0];
 let q=-1;for(let k=0;k<3;k++)if(t>=L[QS[k].qi][0]-0.2)q=k; if(t>=L[7][0])q=3;
 const rev=q>=0&&q<3&&t>=L[QS[q].ai][0];
 PH.visible=q===0||q===1||q===-1||q===2; SAT.visible=false; RT.visible=EYE.visible=false; BAT.visible=false;PH.visible=PH.visible||q===2;
 PUL.forEach(m=>m.visible=false); RP.forEach(m=>m.visible=q===1&&rev);
 const base=V(0,0.75,0);
 if(q===-1){PH.position.set(0,0.75,0);PH.rotation.set(0,0.5*Math.sin(t*1.2),0);PH.scale.setScalar(back(P(t,0.1,0.4)));drawScr('chg',t);}
 if(q===0){const a=L[1][0];PH.position.set(0,0.62,0);PH.rotation.set(0,0.3*Math.sin(t),0);PH.scale.setScalar(back(P(t,a,0.4)));window.__rev=t>=L[2][0];window.__rev3=t>=L[6][0];drawScr('del',t);SAT.position.set(0.55,1.55+0.05*Math.sin(t*2),-0.3);SAT.rotation.set(0.2,t*0.6,0);SAT.scale.setScalar(back(P(t,a+0.3,0.4)));
  PUL.forEach((m,i)=>{const k=((t*0.9)+i/4)%1;m.position.copy(SAT.position.clone().lerp(V(-0.35,0.95,0.05),k));m.material.opacity=Math.sin(Math.PI*k);});}
 if(q===1){const a=L[3][0];PH.position.set(-0.45,0.6,0);PH.rotation.set(0,0.4,0);PH.scale.setScalar(back(P(t,a,0.4)));drawScr('lock',t);RT.position.set(0.5,0.45,-0.1);RT.rotation.set(0.3,-0.5,0);RT.scale.setScalar(back(P(t,a+0.3,0.4)));EYE.position.set(0.55,1.0+0.05*Math.sin(t*3),0);const es=t>=L[4][0]+3.5?0.55*back(P(t,L[4][0]+3.5,0.4)):0.001;EYE.scale.set(es,es,1);
  RP.forEach((m,i)=>{const k=((t*1.1)+i/5)%1;m.position.copy(V(-0.45,0.9,0.05).lerp(V(0.5,0.6,-0.1),k));m.material.opacity=Math.sin(Math.PI*k);});}
 if(q===2){const a=L[5][0];PH.position.set(0,0.62,0);PH.rotation.set(0,0.3*Math.sin(t),0);PH.scale.setScalar(back(P(t,a,0.4)));drawScr('g5',t);BAT.position.set(0,0.75,0);BAT.rotation.set(0.15,t*0.4,0);BAT.scale.setScalar(back(P(t,a,0.4)));
  let lv=lerp(0.9,0.02,eio(P(t,a+0.3,3.0))); if(t>=L[6][0]+1.5) lv=lerp(0.02,0.6,eio(P(t,L[6][0]+1.5,1.5))); fill.scale.y=Math.max(0.02,lv*0.96); fill.position.y=-0.48+lv*0.48; fillM.color.set(lv<0.15?0xef4444:(lv<0.4?0xf59e0b:0x5ef2b0));fillM.emissive.set(lv<0.15?0x7f1d1d:0x16a34a);}
 // countdown ring
 let ringOn=false; if(q>=0&&q<3){const ce=L[QS[q].qi][1],rv=L[QS[q].ai][0]; if(t>=ce&&t<rv){ringOn=true;const k=(t-ce)/(rv-ce);ring.scale.setScalar(1.3-0.6*k);ring.material.color.set(k>0.66?0xff4b3e:0xfbbf24);ring.position.set(0,0.75,0.5);ring.rotation.z=t*2;}}
 ring.visible=ringOn;
 // confetti on reveal
 let ct=-1;for(const k of [0,1,2]){const rv=L[QS[k].ai][0];if(t>=rv&&t<rv+1.6)ct=t-rv;} if(t>=L[7][0]&&t<L[7][0]+2)ct=t-L[7][0];
 CONF.forEach((c,i)=>{c.m.visible=ct>=0;if(ct>=0){const d=ct*c.v;c.m.position.set(Math.cos(c.a)*d*0.9,1.0+Math.sin(c.a)*d*0.7-ct*ct*0.9,0.4+c.r);c.m.rotation.set(ct*8*c.r,ct*6,0);}});
 const rvList=QS.map(Q=>[L[Q.ai][0],0.28,'#86efac']);flashes(t,rvList);
 ui(t);frame(t);};
window.ready=true;
