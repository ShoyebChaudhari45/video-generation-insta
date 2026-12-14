import {THREE,TL,L,T,icons,P,eo,eio,back,lerp,V,scene,cam,glowS,camRig,el,pop,out,centered,big,ic,dyn,flashes,frame,rnd} from './kit.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
await icons(['map-pin','message-circle','globe','repeat','users','send','check','x','zap']);
const CO=TL.C;const M0=L[0][0]+CO[0][2],M6=L[6][0]+CO[6][3],M8a=L[8][0]+CO[8][2],M8b=L[8][0]+CO[8][3];
scene.fog=new THREE.Fog(0x070a14,7,18);
function ctex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
// ground
const gtex=ctex(512,512,(g,w,h)=>{g.fillStyle='#0e1424';g.fillRect(0,0,w,h);g.strokeStyle='#1c2742';g.lineWidth=3;for(let i=0;i<=w;i+=64){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(w,i);g.stroke();}});gtex.wrapS=gtex.wrapT=THREE.RepeatWrapping;gtex.repeat.set(6,6);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(16,16),new THREE.MeshStandardMaterial({map:gtex,roughness:0.9}));ground.rotation.x=-Math.PI/2;scene.add(ground);
const road=new THREE.Mesh(new THREE.PlaneGeometry(16,1.4),new THREE.MeshStandardMaterial({color:0x1e293b,roughness:0.8}));road.rotation.x=-Math.PI/2;road.position.set(0,0.005,1.9);scene.add(road);
function shop(name,col,w,sub){const g=new THREE.Group();
 const body=new THREE.Mesh(new RoundedBoxGeometry(w,1.15,1.0,3,0.04),new THREE.MeshStandardMaterial({color:col,roughness:0.6}));body.position.y=0.575;g.add(body);
 const roof=new THREE.Mesh(new THREE.BoxGeometry(w+0.15,0.1,1.15),new THREE.MeshStandardMaterial({color:0x334155}));roof.position.y=1.2;g.add(roof);
 const aw=ctex(256,64,(c,W,H)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?'#fff':'#ef4444';c.fillRect(i*32,0,32,H);}});
 const awn=new THREE.Mesh(new THREE.PlaneGeometry(w+0.1,0.45),new THREE.MeshStandardMaterial({map:aw,side:THREE.DoubleSide}));awn.position.set(0,0.98,0.62);awn.rotation.x=-0.75;g.add(awn);
 const sign=new THREE.Mesh(new THREE.PlaneGeometry(w*0.9,0.26),new THREE.MeshBasicMaterial({map:ctex(512,128,(c,W,H)=>{c.fillStyle='#0b1220';c.beginPath();c.roundRect(0,0,W,H,24);c.fill();c.fillStyle='#fde68a';c.font='800 64px IDX';c.textAlign='center';c.fillText(name,W/2,86);}),toneMapped:false}));sign.position.set(0,1.36,0.5);g.add(sign);
 const door=new THREE.Mesh(new THREE.PlaneGeometry(0.42,0.7),new THREE.MeshBasicMaterial({color:0xffd27a,toneMapped:false}));door.position.set(0,0.36,0.505);g.add(door);
 for(const sx of [-1,1]){const win=new THREE.Mesh(new THREE.PlaneGeometry(w*0.22,0.38),new THREE.MeshBasicMaterial({color:0x93c5fd,transparent:true,opacity:0.55,toneMapped:false}));win.position.set(sx*w*0.3,0.55,0.505);g.add(win);}
 const lg=glowS(0xffd27a,1.4,0.35);lg.position.set(0,0.4,0.8);g.add(lg);g.userData={door,lg};scene.add(g);return g;}
const MY=shop('APKI DUKAAN',0xb45309,1.7);MY.position.set(-0.35,0,0);
const NB=shop('PADOSI',0x475569,1.2);NB.position.set(2.15,0,-0.9);NB.rotation.y=-0.35;
// people
const PEO=[];const pcol=[0xf472b6,0x60a5fa,0xfacc15,0x34d399,0xa78bfa,0xfb923c,0x22d3ee,0xf87171];
for(let i=0;i<8;i++){const g=new THREE.Group();const m=new THREE.MeshStandardMaterial({color:pcol[i],roughness:0.5});const b=new THREE.Mesh(new THREE.CapsuleGeometry(0.09,0.22,6,12),m);b.position.y=0.22;g.add(b);const hd=new THREE.Mesh(new THREE.SphereGeometry(0.075,16,12),new THREE.MeshStandardMaterial({color:0xfcd9b6,roughness:0.6}));hd.position.y=0.48;g.add(hd);scene.add(g);PEO.push({g,off:i/8*5.0,lane:(i%3-1)*0.25});}
const ghostM=new THREE.MeshStandardMaterial({color:0x94a3b8,transparent:true,opacity:0.35});
const GH=[];for(let i=0;i<5;i++){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.CapsuleGeometry(0.09,0.22,6,12),ghostM);b.position.y=0.22;g.add(b);const hd=new THREE.Mesh(new THREE.SphereGeometry(0.075,16,12),ghostM);hd.position.y=0.48;g.add(hd);g.position.set(-1.5+i*0.32,0,1.1+(i%2)*0.2);scene.add(g);GH.push(g);}
// floating badge sprite above shop (emoji)
function emoTex(e,lbl,c1){return ctex(512,512,(g,W,H)=>{g.fillStyle=c1;g.beginPath();g.arc(256,230,200,0,Math.PI*2);g.fill();g.font='230px IDX';g.textAlign='center';g.fillText(e,256,310);if(lbl){g.fillStyle='#0b1220';g.beginPath();g.roundRect(96,400,320,90,45);g.fill();g.fillStyle='#fff';g.font='800 58px IDX';g.fillText(lbl,256,466);}});}
const BADGES=[['📍','?','#ef4444'],['💬','3 HR','#ef4444'],['🐢','LOADING','#ef4444'],['🧾','HAATH SE','#ef4444'],['👻','BHOOLE','#ef4444']].map(([e,l,c])=>new THREE.SpriteMaterial({map:emoTex(e,l,c),transparent:true,toneMapped:false,fog:false}));
const GOOD=new THREE.SpriteMaterial({map:emoTex('✅','FIXED','#16a34a'),transparent:true,toneMapped:false,fog:false});
const BADGE=new THREE.Sprite(BADGES[0]);BADGE.scale.set(0.8,0.8,1);scene.add(BADGE);
// coins for fix phase
const COINS=[];for(let i=0;i<14;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,0.015,24),new THREE.MeshStandardMaterial({color:0xfbbf24,metalness:0.9,roughness:0.25,emissive:0x5a3a00}));scene.add(c);COINS.push(c);}
const K=[[0,[-0.9,2.3,6.6],[0.35,0.85,0]],[L[1][0],[-1.6,2.4,6.2],[0.1,0.9,0]],[L[3][0],[0.6,2.3,6.4],[0.2,0.9,0]],[L[5][0],[-1.2,2.6,6.9],[0.1,0.85,0]],[L[6][0],[-0.6,2.3,6.3],[-0.1,0.9,0]],[L[8][0],[-0.4,2.0,6.0],[0.0,0.35,0]]];
const cr=camRig(K,[0.05,L[1][0],L[2][0],L[3][0],L[4][0],L[5][0],L[6][0],L[7][0],L[8][0]]);
const G=[['1','GOOGLE PE<br>DUKAAN HI NAHI','map-pin','"near me" mein naam gayab'],['2','REPLY<br>GHANTON BAAD','message-circle','tab tak customer gaya'],['3','WEBSITE NAHI<br>YA SLOW','globe','khulne se pehle back ⬅️'],['4','SAB KAAM<br>HAATH SE','repeat','bill · reminder · follow-up'],['5','PURANE CUSTOMERS<br>BHOOL GAYE','users','sabse badi galti 💔']];
function card(t,i,t0,t1){const [n,txt,icn,sub]=G[i];const p=pop(t,t0);return el(`<div style="display:flex;align-items:center;gap:22px"><div style="width:120px;height:120px;border-radius:30px;background:linear-gradient(135deg,#ff7a6e,#e11d48);display:flex;align-items:center;justify-content:center;box-shadow:0 14px 40px rgba(225,29,72,.5)">${ic(icn,'#fff',64)}</div><div style="flex:1"><div style="font:30px JBB;color:#fca5a5;letter-spacing:3px">GALTI #${n}</div><div style="font:54px/1.04 IDX;color:#fff">${txt}</div></div></div><div style="font:34px IDB;color:#cbd5e1;margin-top:14px">${sub}</div>`,`left:60px;right:60px;top:130px;opacity:${p.a*out(t,t1)};transform:translateY(${(1-p.a)*30}px) scale(${p.s})`,'glass card');}
function ui(t){let h='';
 if(t<L[1][0]){h+=big('CUSTOMERS<br>PADOSI KE PAAS? 😤','#fff',140,t,0.05,M0,80); if(t>=M0)h+=big('5 GALTIYAN 👇','#fbbf24',150,t,M0,L[1][0],100);}
 for(let i=0;i<5;i++){const t0=L[i+1][0],t1=i<4?L[i+2][0]:L[6][0];if(t>=t0&&t<t1)h+=card(t,i,t0,t1);}
 // mistake tally
 if(t>=L[1][0]&&t<L[6][0]){let n=0;for(let i=0;i<5;i++)if(t>=L[i+1][0])n=i+1;h+=el(`<div style="display:flex;gap:10px">${[0,1,2,3,4].map(i=>`<div style="width:58px;height:58px;border-radius:16px;display:flex;align-items:center;justify-content:center;background:${i<n?'#e11d48':'rgba(255,255,255,.08)'};font:32px IDX;color:#fff">${i<n?'✗':i+1}</div>`).join('')}</div>`,`right:56px;top:470px`);}
 if(t>=L[6][0]&&t<L[7][0]){h+=big('PAANCHON FIX<br>HO SAKTE HAIN ✅','#5ef2b0',140,t,L[6][0],L[7][0],80);
  h+=el(`<div style="display:flex;gap:10px">${[0,1,2,3,4].map(i=>{const on=t>=L[6][0]+0.6+i*0.35;return `<div style="width:66px;height:66px;border-radius:18px;display:flex;align-items:center;justify-content:center;background:${on?'#16a34a':'#e11d48'};font:36px IDX;color:#fff;transform:scale(${on?back(P(t,L[6][0]+0.6+i*0.35,0.3)):1})">${on?'✓':'✗'}</div>`}).join('')}</div>`,`left:0;right:0;top:360px;display:flex;justify-content:center`);
  if(t>=M6)h+=centered(t,M6,L[7][0],`<span class="pill dark" style="font:40px IDX">💸 aur zyada mehenge bhi nahi</span>`,470);}
 if(t>=L[7][0]&&t<L[8][0]){const S=[['map-pin','Google Profile'],['message-circle','WhatsApp auto-reply'],['zap','Fast website'],['repeat','Automation']];const p=pop(t,L[7][0]);
  h+=el(`<div style="font:30px JBB;color:#86efac;letter-spacing:3px;margin-bottom:14px">✅ HUM SET KARTE HAIN</div>`+S.map(([i,n],k)=>{const a=eo(P(t,L[7][0]+0.3+k*0.75,0.3));return `<div style="display:flex;align-items:center;gap:18px;margin:10px 0;opacity:${a};transform:translateX(${(1-a)*-40}px)"><div style="width:76px;height:76px;border-radius:22px;background:linear-gradient(135deg,#5ef2b0,#16a34a);display:flex;align-items:center;justify-content:center">${ic(i,'#06210f',42)}</div><span style="font:48px IDX;color:#fff">${n}</span></div>`}).join(''),`left:70px;right:70px;top:130px;opacity:${p.a};transform:scale(${p.s})`,'glass card');}
 if(t>=L[8][0]){const p=pop(t,L[8][0],0.35);const pl=1+0.05*Math.sin(t*6);
  h+=el(`<div class="label" style="color:#86efac;text-align:center">FREE CHECKLIST · 5 FIXES</div><div style="font:88px/1.04 IDX;color:#fff;text-align:center;margin-top:10px">Comment<br><span style="color:#fbbf24">"FIX"</span></div><div style="text-align:center;margin-top:18px"><span class="pill mint" style="font:44px IDX;transform:scale(${pl})">${ic('message-circle','#06210f',40)}FIX</span></div>${t>=M8a?`<div style="text-align:center;margin-top:20px;font:38px IDX;color:#fde68a;opacity:${eo(P(t,M8a,0.3))}">ya seedha DM 📩</div>`:''}${t>=M8b?`<div style="text-align:center;margin-top:12px;font:34px IDB;color:#e2e8f0;opacity:${eo(P(t,M8b,0.3))}">${ic('send','#e2e8f0',32)} dukaan wale dost ko bhejo</div>`:''}`,`left:60px;right:60px;top:150px;padding:40px;opacity:${p.a};transform:scale(${p.s})`,'glass');}
 h+=sub(t)+bar(t);
 dyn.innerHTML=h;}
const myDoor=V(-0.35,0,0.75), nbDoor=V(1.95,0,-0.35);

const SUB=['Dukaan achhi… phir bhi customers <b>PADOSI</b> ke paas? 😤','#1 Google pe dukaan <b>HAI HI NAHI</b> 📍','#2 WhatsApp reply <b>GHANTON BAAD</b> ⏳','#3 Website nahi, ya <b>SLOW</b> 🐢','#4 Sab kaam <b>HAATH SE</b> 🧾','#5 Purane customers <b>BHOOL GAYE</b> 💔','Paanchon <b>FIX</b> ho sakte hain ✅','<b>HUM SET KARTE HAIN</b> 🚀',''];
function sub(t){let i=-1;for(let k=0;k<L.length;k++)if(t>=L[k][0]-0.05&&t<L[k][1]+0.25)i=k;if(i<0||!SUB[i])return '';const p=pop(t,L[i][0]-0.05,0.2);return el(`<div style="display:inline-block;padding:16px 26px;border-radius:22px;background:rgba(5,8,16,.8);border:1px solid rgba(255,255,255,.15);font:46px/1.2 IDX;color:#fff">${SUB[i].replace(/<b>/g,'<span style="color:#fde047">').replace(/<\/b>/g,'</span>')}</div>`,`left:40px;right:40px;top:1500px;text-align:center;opacity:${p.a*out(t,L[i][1]+0.25)};transform:translateY(${(1-p.a)*30}px) scale(${p.s})`);}
function bar(t){return el(`<div style="height:10px;border-radius:5px;background:linear-gradient(90deg,#ef4444,#22c55e);width:${(t/T*100).toFixed(2)}%"></div>`,'left:0;right:0;top:0;background:rgba(255,255,255,.08);height:10px');}
const BURST=[];for(let i=0;i<26;i++){const m=glowS([0xef4444,0xfde047,0x22c55e][i%3],0.12,0);scene.add(m);BURST.push({m,a:Math.random()*6.28,v:1.0+Math.random()*1.5});}
function extras(t){let bt=-1;for(const x of L.map(l=>l[0])){const d=t-x;if(d>=0&&d<0.7)bt=d;}BURST.forEach(b=>{if(bt<0){b.m.material.opacity=0;return;}b.m.position.set(-0.35+Math.cos(b.a)*b.v*bt,1.6+Math.sin(b.a)*b.v*bt,0.6);b.m.material.opacity=0.9*(1-bt/0.7);});}

window.renderAt=(t)=>{cr(t);
 const fixed=t>=L[6][0]+0.4;
 PEO.forEach((p,i)=>{const per=5.0;const u=((t+p.off)%per)/per;const st=V(-3.2,0,1.9+p.lane);const mid=V(0.0,0,1.9+p.lane);const dest=fixed?myDoor:nbDoor;let pos;
  if(u<0.45)pos=st.clone().lerp(mid,u/0.45);else if(u<0.55){pos=mid.clone();}else pos=mid.clone().lerp(dest,(u-0.55)/0.45);
  p.g.position.copy(pos);p.g.position.y=Math.abs(Math.sin(t*9+i))*0.03;const fade=u>0.92?(1-(u-0.92)/0.08):1;p.g.scale.setScalar(Math.max(0.01,fade)*back(P(t,0.1+i*0.1,0.4)));
  const dir=u<0.45?V(1,0,0):(u<0.55?V(0,0,1):dest.clone().sub(mid).normalize());p.g.rotation.y=Math.atan2(dir.x,dir.z);});
 GH.forEach((g,i)=>{const on=t>=L[5][0]+0.4&&t<L[6][0]+0.6;g.visible=on;g.position.y=on?0.05*Math.sin(t*3+i):0;g.children.forEach(c=>{});ghostM.opacity=0.35*eo(P(t,L[5][0]+0.4,0.6))*(1-eo(P(t,L[6][0],0.6)));});
 // badge
 let bi=-1;for(let i=0;i<5;i++)if(t>=L[i+1][0]&&t<(i<4?L[i+2][0]:L[6][0]))bi=i;
 if(bi>=0){BADGE.visible=true;BADGE.material=BADGES[bi];const sc=0.85*back(P(t,L[bi+1][0]+0.2,0.4));BADGE.scale.set(sc,sc,1);BADGE.position.set(-0.35,2.0+0.06*Math.sin(t*3),0.3);}
 else if(t>=L[6][0]&&t<L[7][0]){BADGE.visible=true;BADGE.material=GOOD;const sc=0.85*back(P(t,L[6][0],0.4));BADGE.scale.set(sc,sc,1);BADGE.position.set(-0.35,2.0+0.06*Math.sin(t*3),0.3);}
 else BADGE.visible=false;
 MY.userData.lg.material.opacity=fixed?0.7+0.2*Math.sin(t*4):0.25; NB.userData.lg.material.opacity=fixed?0.15:0.6;
 MY.scale.setScalar(back(P(t,0.05,0.5))); NB.scale.setScalar(back(P(t,0.3,0.5)));
 COINS.forEach((c,i)=>{const on=t>=L[6][0]+0.6;c.visible=on;if(on){const u=((t*0.6+i/14)%1);c.position.set(-0.35+Math.sin(i*2.1)*0.9,0.4+u*2.4,0.6+Math.cos(i*1.7)*0.5);c.rotation.set(t*3+i,t*2,0);c.scale.setScalar(Math.sin(Math.PI*u));}});
 flashes(t,[[L[6][0]+0.4,0.35,'#86efac']]);
 extras(t);ui(t);frame(t);};
window.ready=true;
