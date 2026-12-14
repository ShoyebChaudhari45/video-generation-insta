import {THREE,TL,L,T,icons,P,eo,eio,back,lerp,V,scene,cam,glowS,camRig,el,pop,out,centered,big,ic,dyn,flashes,frame,rnd} from './kit.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
await icons(['globe','qr-code','check','message-circle','send','calendar','shield-alert','map-pin','search']);
const A=L.map(x=>x[0]);const D=L.map(x=>x[1]-x[0]);
const B=(i,f)=>A[i]+f*D[i];const CO=TL.C;const W=(i,k)=>A[i]+CO[i][Math.min(k,CO[i].length-1)];
const ENV=await (await fetch('env.json')).json();
const mat=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:0.5},o));

// ---------- STORE ----------
const STORE=new THREE.Group();scene.add(STORE);
const body=new THREE.Mesh(new RoundedBoxGeometry(2.4,1.5,0.9,4,0.06),mat(0x1e293b,{emissive:0x0a1020}));body.position.set(0,0.75,-0.3);STORE.add(body);
const front=new THREE.Mesh(new THREE.PlaneGeometry(2.1,1.0),new THREE.MeshBasicMaterial({color:0x0f2a2a,toneMapped:false}));front.position.set(0,0.62,0.152);STORE.add(front);
// shelves with medicine boxes
const BOXC=[0x22c55e,0x38bdf8,0xf59e0b,0xf472b6,0xe2e8f0,0xa78bfa];
for(let r=0;r<3;r++){const sh=new THREE.Mesh(new THREE.BoxGeometry(2.0,0.03,0.12),mat(0x64748b));sh.position.set(0,0.22+r*0.32,0.24);STORE.add(sh);
 for(let k=0;k<11;k++){const h=0.12+rnd()*0.1;const b=new THREE.Mesh(new RoundedBoxGeometry(0.14,h,0.1,2,0.015),mat(BOXC[(k+r)%6],{emissive:BOXC[(k+r)%6],emissiveIntensity:0.15}));b.position.set(-0.9+k*0.18,0.24+r*0.32+h/2,0.24);STORE.add(b);}}
// sign board + green cross
const board=new THREE.Mesh(new RoundedBoxGeometry(2.5,0.42,0.14,3,0.04),mat(0x0b3b2a,{emissive:0x064e3b,emissiveIntensity:0.5}));board.position.set(0,1.72,0.0);STORE.add(board);
function txtTex(s,w,h,font,col){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.fillStyle=col;g.font=font;g.textAlign='center';g.textBaseline='middle';g.fillText(s,w/2,h/2);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
const signT=new THREE.Mesh(new THREE.PlaneGeometry(1.9,0.32),new THREE.MeshBasicMaterial({map:txtTex('MEDICAL STORE',1024,170,'900 120px IDX','#d1fae5'),transparent:true,toneMapped:false}));signT.position.set(0.2,1.72,0.075);STORE.add(signT);
const CROSS=new THREE.Group();CROSS.position.set(-1.0,1.72,0.1);STORE.add(CROSS);
const cm=new THREE.MeshBasicMaterial({color:0x22ff88,toneMapped:false});
CROSS.add(new THREE.Mesh(new THREE.BoxGeometry(0.28,0.09,0.05),cm));CROSS.add(new THREE.Mesh(new THREE.BoxGeometry(0.09,0.28,0.05),cm));
const cg=glowS(0x22ff88,0.9,0.5);CROSS.add(cg);
// counter
const counter=new THREE.Mesh(new RoundedBoxGeometry(1.6,0.5,0.4,3,0.04),mat(0x334155));counter.position.set(0,0.2,0.75);STORE.add(counter);

// ---------- PHONE (website) ----------
function siteTex(){const c=document.createElement('canvas');c.width=360;c.height=720;const g=c.getContext('2d');
 g.fillStyle='#f8fafc';g.fillRect(0,0,360,720);g.fillStyle='#065f46';g.fillRect(0,0,360,110);
 g.fillStyle='#fff';g.font='800 30px IDX';g.fillText('✚ Shree Medical',20,52);g.font='500 20px IDX';g.fillStyle='#a7f3d0';g.fillText('Lucknow · example site',20,84);
 const rows=[['Drug Licence','UP-XX-XXXX'],['Pharmacist','Reg. No. ·····'],['Address','Shop 4, Main Rd'],['Stock','Updated: this week']];
 rows.forEach((r,i)=>{const y=140+i*120;g.fillStyle='#e2e8f0';g.beginPath();g.roundRect(16,y,328,100,16);g.fill();g.fillStyle='#64748b';g.font='600 20px IDX';g.fillText(r[0],32,y+36);g.fillStyle='#0f172a';g.font='800 26px IDX';g.fillText(r[1],32,y+74);});
 g.fillStyle='#22c55e';g.beginPath();g.roundRect(16,630,328,64,32);g.fill();g.fillStyle='#fff';g.font='800 24px IDX';g.textAlign='center';g.fillText('📍 Directions · 📞 Call',180,670);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
const PHONE=new THREE.Group();PHONE.position.set(0,1.25,1.1);scene.add(PHONE);
PHONE.add(new THREE.Mesh(new RoundedBoxGeometry(0.62,1.2,0.06,4,0.06),mat(0x0f172a,{metalness:0.4,roughness:0.3})));
const scr=new THREE.Mesh(new THREE.PlaneGeometry(0.56,1.12),new THREE.MeshBasicMaterial({map:siteTex(),toneMapped:false}));scr.position.z=0.031;PHONE.add(scr);
const pg=glowS(0x22c55e,1.6,0.25);pg.position.z=-0.1;PHONE.add(pg);

// ---------- QR standee ----------
function qrTex(){const n=25,s=12,c=document.createElement('canvas');c.width=c.height=n*s+48;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.fillStyle='#0f172a';
 const fin=(x,y)=>{g.fillRect(24+x*s,24+y*s,7*s,7*s);g.fillStyle='#fff';g.fillRect(24+(x+1)*s,24+(y+1)*s,5*s,5*s);g.fillStyle='#0f172a';g.fillRect(24+(x+2)*s,24+(y+2)*s,3*s,3*s);};
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const inF=(x<8&&y<8)||(x>16&&y<8)||(x<8&&y>16);if(!inF&&rnd()<0.48)g.fillRect(24+x*s,24+y*s,s,s);}
 fin(0,0);fin(18,0);fin(0,18);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
const QR=new THREE.Group();QR.position.set(0.45,0.78,0.6);scene.add(QR);
QR.add(new THREE.Mesh(new RoundedBoxGeometry(0.46,0.56,0.03,3,0.03),mat(0x22c55e,{emissive:0x14532d})));
const qp=new THREE.Mesh(new THREE.PlaneGeometry(0.38,0.38),new THREE.MeshBasicMaterial({map:qrTex(),toneMapped:false}));qp.position.set(0,0.04,0.017);QR.add(qp);
const scanL=new THREE.Mesh(new THREE.PlaneGeometry(0.4,0.012),new THREE.MeshBasicMaterial({color:0x22ff88,toneMapped:false,transparent:true}));scanL.position.z=0.02;QR.add(scanL);

// ---------- Google pin (outside UP line) ----------
const PIN=new THREE.Group();PIN.position.set(0,2.35,0);scene.add(PIN);
const pinM=mat(0xef4444,{emissive:0x7f1d1d});const sph=new THREE.Mesh(new THREE.SphereGeometry(0.16,32,16),pinM);PIN.add(sph);
const cone=new THREE.Mesh(new THREE.ConeGeometry(0.16,0.3,32),pinM);cone.rotation.x=Math.PI;cone.position.y=-0.2;PIN.add(cone);
const dot=new THREE.Mesh(new THREE.SphereGeometry(0.06,16,8),mat(0xffffff));dot.position.z=0.12;PIN.add(dot);

// ---------- camera ----------
const K=[[0,[0,1.3,6.2],[0,1.0,0]],[A[1],[0,1.25,5.2],[0,1.1,0.5]],[A[2],[0,1.9,7.4],[0,1.75,0]],[A[5],[0,1.9,6.8],[0,1.6,0]],[A[6],[0.6,0.95,2.4],[0.45,0.78,0.6]],[A[7],[0,2.0,7.5],[0,1.8,0]],[A[8],[0,1.5,6.0],[0,1.4,0]],[A[9],[0,2.1,7.8],[0,2.0,0]]];
const cr=camRig(K,[0.05,B(0,0.35),A[1],A[2],A[3],A[4],A[5],A[6],A[7],A[8],A[9],A[10]]);

// ---------- UI ----------
const CHK=[['🏷️','Pharmacy ka naam',W(2,1)],['🪪','Drug licence number',W(2,2)],['👤','Licence holder details',W(2,2)+1.0],['💊','Pharmacist: naam · reg. no. · photo',W(3,0)+0.2],['📍','Dukaan ka poora address',W(3,2)],['📦','Stock info · HAR HAFTE update',W(4,0)+0.3]];
const row=(icon,txt,tt,t)=>{const on=t>=tt;const k=eo(P(t,tt,0.3));return `<div style="display:flex;align-items:center;gap:18px;margin:12px 0;padding:14px 18px;border-radius:24px;background:${on?'linear-gradient(135deg,#0f2e24,#08161a)':'#0a1016'};border:2px solid ${on?'#22c55e':'#1e293b'};box-shadow:${on?'0 0 24px rgba(34,197,94,.45)':'none'};filter:${on?'none':'grayscale(1) brightness(.45)'};transform:translateX(${on?(1-k)*40:0}px) scale(${on?0.94+0.06*k:0.94})"><span style="display:inline-flex;width:68px;height:68px;border-radius:16px;align-items:center;justify-content:center;background:#e2e8f0;font:40px IDX">${icon}</span><span style="flex:1;font:40px/1.15 IDX;color:#fff">${txt}</span><span style="display:inline-flex;width:54px;height:54px;border-radius:50%;align-items:center;justify-content:center;border:4px solid ${on?'#22c55e':'#334155'};transform:scale(${on?back(P(t,tt+0.1,0.3)):0.6})">${on?ic('check','#22c55e',34,4):''}</span></div>`;};
const calendar=(t,t0)=>{const p=pop(t,t0,0.35);return `<div style="display:inline-block;width:230px;border-radius:30px;background:#fff;box-shadow:0 18px 40px rgba(0,0,0,.5),0 0 40px rgba(34,197,94,.3);overflow:hidden;transform:rotate(${6-6*p.a}deg) scale(${p.s});opacity:${p.a}"><div style="height:62px;background:#ef4444;position:relative"><span style="position:absolute;left:52px;top:-14px;width:18px;height:40px;border-radius:9px;background:#94a3b8"></span><span style="position:absolute;right:52px;top:-14px;width:18px;height:40px;border-radius:9px;background:#94a3b8"></span></div><div style="text-align:center;font:900 112px/1 IDX;color:#0f172a;margin-top:12px">1</div><div style="text-align:center;font:900 56px IDX;color:#0f172a;margin:4px 0 16px">NOV</div></div>`;};
function ui(t){let h='';
 if(t<A[1]){const shake=t<W(0,3)?Math.sin(t*40)*4*(t<1.2?1:0.3):0;
  if(t<W(0,3))h+=el(`<div style="font:150px IDX;transform:rotate(${-12+shake}deg)">📢</div><div style="font:92px/1.05 IDX;color:#fff;margin-top:6px">MEDICAL STORE<br><span style="color:#fbbf24">WALO!</span> ⚠️</div>`,`left:0;right:0;top:150px;text-align:center;opacity:${eo(P(t,0.05,0.25))};transform:scale(${pop(t,0.05,0.3).s})`);
  else h+=el(`<div style="font:92px/1.05 IDX;color:#fff">NAYA RULE:</div><div style="font:100px/1.05 IDX;color:#5ef2b0;text-shadow:0 0 30px rgba(94,242,176,.6)">WEBSITE<br>ZAROORI</div>`,`left:0;right:0;top:150px;text-align:center;opacity:${pop(t,W(0,3),0.3).a};transform:scale(${pop(t,W(0,3),0.3).s})`);
  if(t>=W(0,4))h+=centered(t,W(0,4),A[1],`<span class="pill coral" style="font:40px IDX">zyaadatar log nahi jaante 😬</span>`,560);}
 if(t>=A[1]&&t<A[2]){h+=el(`<span class="pill dark" style="font:34px IDX">${ic('shield-alert','#fff',32)} UP FSDA order</span>`,`left:0;right:0;top:130px;display:flex;justify-content:center;opacity:${eo(P(t,A[1],0.3))}`);
  h+=el(calendar(t,W(1,1)),`left:60px;top:230px`);
  if(t>=W(1,2))h+=el(`<div style="font:62px/1.08 IDX;color:#fff">Har pharmacy ki<br><span style="color:#5ef2b0">PUBLIC WEBSITE</span> 🌐</div>`,`left:320px;right:30px;top:260px;opacity:${pop(t,W(1,2)).a};transform:scale(${pop(t,W(1,2)).s})`);
  if(t>=W(1,3))h+=centered(t,W(1,3),A[2],`<span class="pill amber" style="font:40px IDX">🏥 hospital pharmacy bhi</span>`,560);}
 if(t>=A[2]&&t<A[5]){h+=el(`<div style="font:32px JBB;color:#86efac;margin-bottom:6px;text-align:center">${ic('globe','#86efac',32)} WEBSITE PE KYA DIKHANA HAI</div>${CHK.map(([i,s,tt])=>row(i,s,tt,t)).join('')}`,`left:40px;right:40px;top:110px;opacity:${eo(P(t,A[2],0.3))}`);}
 if(t>=A[5]&&t<A[6]){h+=el(`<div style="display:flex;align-items:center;gap:22px;justify-content:center"><span style="font:120px IDX">🏥</span><span style="font:66px/1.05 IDX;color:#fbbf24">HOSPITAL<br>PHARMACY</span></div>`,`left:0;right:0;top:130px;opacity:${pop(t,A[5]).a};transform:scale(${pop(t,A[5]).s})`);
  h+=el(`<div class="card" style="text-align:center;background:#08161a;border-radius:28px;padding:26px;border:2px solid #22c55e;box-shadow:0 0 30px rgba(34,197,94,.35)"><div style="font:32px JBB;color:#94a3b8">PRICE BHI DIKHAO</div><div style="display:flex;gap:26px;justify-content:center;margin-top:14px"><div><div style="font:32px IDX;color:#94a3b8">Kharid price</div><div style="font:60px JBB;color:#fff">PTR</div></div><div style="font:60px IDX;color:#475569">+</div><div style="opacity:${eo(P(t,W(5,1)+1.0,0.3))}"><div style="font:32px IDX;color:#94a3b8">Bikri price</div><div style="font:60px JBB;color:#5ef2b0">PTC</div></div></div></div>`,`left:100px;right:100px;top:350px;opacity:${eo(P(t,W(5,1),0.3))}`);}
 if(t>=A[6]&&t<A[7]){h+=big(`${ic('qr-code','#fff',70)} COUNTER PE QR`,'#fff',140,t,A[6],A[7],80);
  if(t>=W(6,1))h+=centered(t,W(6,1),A[7],`<span class="pill mint" style="font:40px IDX">📱 scan → check ✅</span>`,280);}
 if(t>=A[7]&&t<A[8]){h+=el(`<div style="display:flex;align-items:center;gap:20px;justify-content:center"><span style="font:110px IDX">📋🔍</span><span style="font:64px/1.05 IDX;color:#fff">INSPECTION<br>DRIVE</span></div>`,`left:0;right:0;top:120px;opacity:${pop(t,A[7]).a};transform:scale(${pop(t,A[7]).s})`);
  const ts=W(7,1)+0.9;if(t>=ts){const p=pop(t,ts,0.3);const sl=1.6-0.6*eo(P(t,ts,0.18));h+=el(`<div style="font:110px IDX;transform:translate(150px,${-80*(1-eo(P(t,ts-0.25,0.25)))}px) rotate(-20deg)">🔨</div><div style="display:inline-block;border:10px solid #ef4444;color:#ef4444;font:900 88px/1 IDX;padding:12px 34px;border-radius:22px;transform:rotate(-8deg) scale(${sl});background:rgba(40,0,0,.92);box-shadow:0 0 40px rgba(239,68,68,.5)">LICENCE<br>SUSPEND</div><div style="font:30px IDX;color:#fca5a5;margin-top:26px">Lucknow · hospital pharmacies (reports)</div>`,`left:0;right:0;top:300px;text-align:center;opacity:${p.a}`);}}
 if(t>=A[8]&&t<A[9]){h+=big('Rule ho ya na ho…','#fff',140,t,A[8],A[9],76);
  h+=el(`<div style="display:flex;align-items:center;gap:16px;background:#fff;border-radius:44px;padding:18px 30px;font:40px IDX;color:#1e293b">${ic('search','#64748b',40)}<span>${'medical store near me'.slice(0,Math.floor(eo(P(t,W(8,1)+0.4,1.4))*21))}<span style="opacity:${Math.sin(t*10)>0?1:0}">|</span></span></div>`,`left:80px;right:80px;top:300px;opacity:${eo(P(t,W(8,1),0.3))}`);
  if(t>=W(8,2))h+=centered(t,W(8,2),A[9],`<span class="pill coral" style="font:42px IDX">website nahi = dikhte hi nahi 👻</span>`,430);}
 if(t>=A[9]&&t<A[10]){const p=pop(t,A[9],0.35);
  h+=el(`<div class="label" style="color:#86efac;text-align:center">MEDICAL STORE · CLINIC · KOI BHI BUSINESS</div>
  <div style="margin:18px auto 0;width:600px"><div style="background:#0b1220;border:10px solid #cbd5e1;border-bottom:none;border-radius:28px 28px 0 0;padding:16px 20px 30px;box-shadow:0 0 50px rgba(34,197,94,.35)"><div style="display:flex;gap:10px;margin-bottom:16px"><span style="width:20px;height:20px;border-radius:50%;background:#ef4444"></span><span style="width:20px;height:20px;border-radius:50%;background:#f59e0b"></span><span style="width:20px;height:20px;border-radius:50%;background:#22c55e"></span></div><div style="font:76px/1.02 IDX;color:#fff;text-align:center">WEBSITE<br><span style="color:#5ef2b0">3 DIN</span> MEIN<br>READY ${t>=W(9,1)?`<span style="display:inline-flex;width:76px;height:76px;border-radius:50%;background:#22c55e;align-items:center;justify-content:center;vertical-align:middle;transform:scale(${back(P(t,W(9,1),0.35))})">${ic('check','#fff',50,4)}</span>`:''}</div></div><div style="height:34px;margin:0 -50px;background:linear-gradient(#e2e8f0,#94a3b8);border-radius:0 0 30px 30px"></div></div>
  <div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:26px">${['🌐 Websites','⚙️ Automation','🧾 Billing system','📱 Apps'].map((x,i)=>`<span class="pill dark" style="font:36px IDX;opacity:${eo(P(t,W(9,2)+i*0.45,0.25))}">${x}</span>`).join('')}</div>`,`left:30px;right:30px;top:120px;opacity:${p.a};transform:scale(${p.s})`);}
 if(t>=A[10]){const p=pop(t,A[10],0.35);const pl=1+0.05*Math.sin(t*6);
  h+=el(`<div class="label" style="color:#86efac;text-align:center">PHARMACY WEBSITE · READY IN 3 DAYS</div><div style="font:84px/1.04 IDX;color:#fff;text-align:center;margin-top:10px">Comment<br><span style="color:#fbbf24">"PHARMACY"</span></div><div style="text-align:center;margin-top:18px"><span class="pill mint" style="font:42px IDX;transform:scale(${pl})">${ic('message-circle','#06210f',40)}ya DM karo 📩</span></div>${t>=W(10,2)?`<div style="text-align:center;margin-top:20px;font:36px IDB;color:#e2e8f0;opacity:${eo(P(t,W(10,2),0.3))}">${ic('send','#e2e8f0',32)} medical store wale dost ko bhejo</div>`:''}<div style="text-align:center;margin-top:22px;font:32px IDX;color:#94a3b8">WhatsApp +91 74996 01744 · @techwith_shoy</div>`,`left:50px;right:50px;top:150px;padding:40px;opacity:${p.a};transform:scale(${p.s})`,'glass');}
 h+=avatar(t)+sub(t)+bar(t);
 dyn.innerHTML=h;}

// ---------- talking avatar ----------
function avatar(t){const f=Math.min(ENV.length-1,Math.max(0,Math.round(t*30)));const e=Math.min(1,(ENV[f]+ (ENV[f-1]||0)*0.5)/1.5);const open=Math.max(0,e-0.08)*1.1;
 const S=360/740;const bob=Math.sin(t*2.2)*4+e*5;const tilt=Math.sin(t*1.3)*2.5;const k=eo(P(t,0.3,0.5));
 const blink=((t%3.7)<0.12)?1:0;
 const jaw=`<div style="position:absolute;inset:0;background:url(avatar.png) 0 0/740px 740px;clip-path:polygon(255px 525px,292px 480px,372px 482px,452px 480px,490px 520px,470px 610px,275px 610px);transform:translateY(${open*12}px)"></div>`;
 const mouth=`<div style="position:absolute;left:${372-58}px;top:472px;width:116px;height:${4+open*22}px;border-radius:0 0 60px 60px;background:radial-gradient(ellipse at 50% 20%,#5b1616,#2a0707);opacity:${open>0.03?1:0}"></div>`;
 const lids=blink?`<div style="position:absolute;left:258px;top:318px;width:76px;height:58px;border-radius:40px;background:#f2b79c"></div><div style="position:absolute;left:414px;top:318px;width:76px;height:58px;border-radius:40px;background:#f2b79c"></div>`:'';
 return el(`<div style="position:absolute;left:-30px;top:-10px;width:420px;height:420px;border-radius:50%;background:radial-gradient(circle,rgba(34,197,94,${0.25+e*0.35}),rgba(34,197,94,0) 65%)"></div><div style="position:relative;width:740px;height:740px;transform:scale(${S});transform-origin:0 0;-webkit-mask-image:linear-gradient(#000 78%,transparent 96%)"><div style="position:absolute;inset:0;background:url(avatar.png) 0 0/740px 740px"></div>${mouth}${jaw}${lids}</div>`,`left:-10px;top:1250px;width:360px;height:360px;transform:translateY(${(1-k)*200-bob}px) rotate(${tilt}deg);transform-origin:50% 100%`);}
const SUB=['Naya rule: pharmacy ki <b>WEBSITE ZAROORI</b> ⚠️','Har pharmacy ki <b>PUBLIC WEBSITE</b> 🌐','Naam · <b>LICENCE NO.</b> · holder details','<b>PHARMACIST</b> details + <b>ADDRESS</b>','Stock · <b>HAR HAFTE</b> update 📦','Hospital pharmacy: <b>KHARID + BIKRI PRICE</b>','Counter pe <b>QR CODE</b> 📱','<b>INSPECTION</b> drive 🔍','Customer pehle <b>GOOGLE</b> pe 🔍','Website <b>3 DIN</b> mein ready ⚡',''];
function sub(t){let i=-1;for(let k=0;k<L.length;k++)if(t>=L[k][0]-0.05&&t<L[k][1]+0.25)i=k;if(i<0||!SUB[i])return '';if(i>=2&&i<=4)return '';const p=pop(t,L[i][0]-0.05,0.2);return el(`<div style="display:inline-block;padding:18px 26px;border-radius:28px 28px 28px 6px;background:rgba(8,24,18,.92);border:2px solid #22c55e;box-shadow:0 0 24px rgba(34,197,94,.35);font:42px/1.2 IDX;color:#fff">${SUB[i].replace(/<b>/g,'<span style="color:#fde047">').replace(/<\/b>/g,'</span>')}</div>`,`left:345px;right:40px;top:1330px;text-align:left;opacity:${p.a*out(t,L[i][1]+0.25)};transform:translateY(${(1-p.a)*30}px) scale(${p.s});transform-origin:0 50%`);}
function bar(t){return el(`<div style="height:10px;border-radius:5px;background:linear-gradient(90deg,#22c55e,#fde047);width:${(t/T*100).toFixed(2)}%"></div>`,'left:0;right:0;top:0;background:rgba(255,255,255,.08);height:10px');}
const BURST=[];for(let i=0;i<26;i++){const m=glowS([0x22c55e,0xfde047,0x60a5fa][i%3],0.12,0);scene.add(m);BURST.push({m,a:Math.random()*6.28,v:1.0+Math.random()*1.5});}
function extras(t){let bt=-1;for(const x of A){const d=t-x;if(d>=0&&d<0.7)bt=d;}BURST.forEach(b=>{if(bt<0){b.m.material.opacity=0;return;}b.m.position.set(Math.cos(b.a)*b.v*bt,1.2+Math.sin(b.a)*b.v*bt,0.8);b.m.material.opacity=0.9*(1-bt/0.7);});}

window.renderAt=(t)=>{cr(t);
 STORE.scale.setScalar(back(P(t,0.05,0.6)));STORE.rotation.y=0.12*Math.sin(t*0.35);
 CROSS.rotation.y=t*1.2;cg.material.opacity=0.35+0.2*Math.sin(t*5);
 const phOn=t>=A[1]&&t<A[2];PHONE.visible=phOn;
 const pk=back(P(t,A[1]+0.2,0.5));PHONE.scale.setScalar(Math.max(0.001,pk));
 PHONE.position.set(t>=A[2]&&t<A[5]?0.55:0,t>=A[2]&&t<A[5]?0.95:1.2,1.1);PHONE.rotation.y=-0.25+0.08*Math.sin(t*0.9);PHONE.rotation.x=-0.05;
 const qOn=t>=A[6]&&t<A[8];QR.visible=qOn;QR.scale.setScalar(qOn?back(P(t,A[6]+0.2,0.45)):0.001);scanL.position.y=0.04+0.17*Math.sin(t*3);scanL.material.opacity=t>=B(6,0.62)?0.9:0;
 const pOn=t>=B(8,0.5)&&t<A[9];PIN.visible=pOn;PIN.scale.setScalar(pOn?back(P(t,B(8,0.5),0.45)):0.001);PIN.position.y=2.35+0.06*Math.sin(t*3);PIN.rotation.y=t*1.5;
 flashes(t,[[B(0,0.35),0.25,'#fbbf24'],[B(7,0.45),0.3,'#ef4444'],[A[9],0.25,'#86efac']]);
 extras(t);ui(t);frame(t);};
window.ready=true;
