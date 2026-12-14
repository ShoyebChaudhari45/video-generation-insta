import {THREE,L,T,icons,P,eo,eio,back,lerp,V,scene,cam,glowS,camRig,el,pop,out,centered,big,ic,dyn,flashes,frame} from './kit.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
await icons(['send','message-circle','qr-code','bell','star']);
const A=L.map(x=>x[0]);
scene.fog=new THREE.Fog(0x070a14,7,18);
function ctex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
const gtex=ctex(512,512,(g,w,h)=>{g.fillStyle='#14100c';g.fillRect(0,0,w,h);g.strokeStyle='#241b13';g.lineWidth=4;for(let i=0;i<=w;i+=64){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(w,i);g.stroke();}});gtex.wrapS=gtex.wrapT=THREE.RepeatWrapping;gtex.repeat.set(6,6);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(16,16),new THREE.MeshStandardMaterial({map:gtex,roughness:0.9}));ground.rotation.x=-Math.PI/2;scene.add(ground);
// restaurant
const R=new THREE.Group();R.position.set(0,0,-1.2);scene.add(R);
const body=new THREE.Mesh(new RoundedBoxGeometry(2.2,1.3,1.0,3,0.04),new THREE.MeshStandardMaterial({color:0x7c2d12,roughness:0.6}));body.position.y=0.65;R.add(body);
const aw=ctex(256,64,(c,W,H)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?'#fef3c7':'#15803d';c.fillRect(i*32,0,32,H);}});const awn=new THREE.Mesh(new THREE.PlaneGeometry(2.3,0.5),new THREE.MeshStandardMaterial({map:aw,side:THREE.DoubleSide}));awn.position.set(0,1.1,0.64);awn.rotation.x=-0.75;R.add(awn);
const sign=new THREE.Mesh(new THREE.PlaneGeometry(2.0,0.32),new THREE.MeshBasicMaterial({map:ctex(640,100,(c,W,H)=>{c.fillStyle='#0b1220';c.beginPath();c.roundRect(0,0,W,H,20);c.fill();c.fillStyle='#fde68a';c.font='800 62px IDX';c.textAlign='center';c.fillText('🍛 APKA RESTAURANT',W/2,72);}),toneMapped:false}));sign.position.set(0,1.5,0.5);R.add(sign);
for(const sx of [-0.65,0,0.65]){const w=new THREE.Mesh(new THREE.PlaneGeometry(0.45,0.5),new THREE.MeshBasicMaterial({color:0xffd27a,transparent:true,opacity:0.75,toneMapped:false}));w.position.set(sx,0.55,0.505);R.add(w);}
const lg=glowS(0xffb547,2.5,0.35);lg.position.set(0,0.6,0.9);R.add(lg);
// rating board
const [rbC]=[document.createElement('canvas')];rbC.width=640;rbC.height=220;const rg=rbC.getContext('2d');const rbT=new THREE.CanvasTexture(rbC);rbT.colorSpace=THREE.SRGBColorSpace;
function drawRB(stars,txt,col){rg.clearRect(0,0,640,220);rg.fillStyle='rgba(11,18,32,.95)';rg.beginPath();rg.roundRect(0,0,640,220,40);rg.fill();rg.strokeStyle=col;rg.lineWidth=6;rg.stroke();rg.fillStyle='#fff';rg.font='800 96px IDX';rg.textAlign='left';rg.fillText(txt,40,130);for(let i=0;i<5;i++){const f=Math.max(0,Math.min(1,stars-i));rg.fillStyle='#334155';rg.font='64px IDX';rg.fillText('★',250+i*72,120);if(f>0){rg.save();rg.beginPath();rg.rect(250+i*72,40,64*f,100);rg.clip();rg.fillStyle='#fbbf24';rg.fillText('★',250+i*72,120);rg.restore();}}rg.fillStyle='#94a3b8';rg.font='600 30px ISB';rg.fillText('Google rating (example)',40,190);rbT.needsUpdate=true;}
const RB=new THREE.Mesh(new THREE.PlaneGeometry(1.6,0.55),new THREE.MeshBasicMaterial({map:rbT,transparent:true,toneMapped:false}));RB.position.set(0,2.35,-0.8);scene.add(RB);
// table with QR stand
const TB=new THREE.Group();TB.position.set(0.0,0,0.9);scene.add(TB);
const top=new THREE.Mesh(new THREE.CylinderGeometry(0.6,0.6,0.05,48),new THREE.MeshStandardMaterial({color:0x92400e,roughness:0.5}));top.position.y=0.75;TB.add(top);
const leg=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.08,0.75,16),new THREE.MeshStandardMaterial({color:0x1f2937}));leg.position.y=0.37;TB.add(leg);
const Q=await (await fetch('qr.json')).json();
const qrT=ctex(300,420,(g,W,H)=>{g.fillStyle='#fff';g.beginPath();g.roundRect(0,0,W,H,24);g.fill();g.fillStyle='#15803d';g.beginPath();g.roundRect(0,0,W,80,24);g.fill();g.fillStyle='#fff';g.font='800 30px IDX';g.textAlign='center';g.fillText('⭐ REVIEW DO 🙏',W/2,52);const n=Q.length,s=220/n;g.fillStyle='#0b1020';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(Q[y][x])g.fillRect(40+x*s,100+y*s,s+0.5,s+0.5);g.fillStyle='#334155';g.font='700 24px ISB';g.fillText('scan karo · 10 sec',W/2,395);});
const stand=new THREE.Mesh(new THREE.BoxGeometry(0.26,0.36,0.02),[0,0,0,0,new THREE.MeshBasicMaterial({map:qrT,toneMapped:false}),0].map(x=>x||new THREE.MeshStandardMaterial({color:0xe2e8f0})));stand.position.set(0,0.95,0.1);stand.rotation.x=-0.25;TB.add(stand);
const plate=new THREE.Mesh(new THREE.CylinderGeometry(0.17,0.12,0.03,32),new THREE.MeshStandardMaterial({color:0xf8fafc}));plate.position.set(-0.3,0.79,0.15);TB.add(plate);
const food=new THREE.Mesh(new THREE.SphereGeometry(0.1,24,12,0,Math.PI*2,0,Math.PI/2),new THREE.MeshStandardMaterial({color:0xea580c,roughness:0.6}));food.position.set(-0.3,0.8,0.15);TB.add(food);
const scanG=glowS(0x22c55e,0.9,0);scanG.position.set(0,0.95,0.2);TB.add(scanG);
const K=[[0,[0,1.6,4.2],[0,1.4,-0.8]],[A[1],[-0.8,1.7,4.4],[0,1.3,-0.8]],[A[4],[0.25,1.25,2.1],[0,0.9,0.9]],[A[5],[0,1.6,4.0],[0,1.3,-0.5]],[A[8],[0.6,1.8,4.6],[0,1.4,-0.8]],[A[9],[0,1.5,4.4],[0,1.0,-0.6]]];
const cr=camRig(K,[0.05,A[1],A[2],A[3],A[4],A[5],A[6],A[7],A[8],A[9]]);
function ui(t){let h='';
 if(t<A[1]){h+=big('KHANA 🔥<br>RATING 3.8? 😬','#fff',140,t,0.05,A[1],88);if(t>=A[0]+3.0)h+=centered(t,A[0]+3.0,A[1],`<span class="pill coral" style="font:38px IDX">🚶 naye customers aage badh gaye</span>`,1470);}
 if(t>=A[1]&&t<A[3]){const c=(e,a,b,col,t0)=>`<div class="glass card" style="flex:1;text-align:center;opacity:${eo(P(t,t0,0.3))};transform:scale(${back(P(t,t0,0.35))});border-color:${col}"><div style="font:100px IDX">${e}</div><div style="font:36px IDX;color:#fff">${a}</div><div style="font:32px IDB;color:${col};margin-top:6px">${b}</div></div>`;
  h+=el(`<div style="display:flex;gap:18px">${c('😊','KHUSH','review? nahi… 🚶','#5ef2b0',A[1]+1.2)}${c('😡','NARAAZ','⭐ 1 review ✍️','#ff6b5f',A[2]+0.1)}</div>`,`left:50px;right:50px;top:140px`);}
 if(t>=A[3]&&t<A[4])h+=big('FIX: REVIEW DENA<br>AASAAN BANAO ✅','#5ef2b0',140,t,A[3],A[4],78);
 if(t>=A[4]&&t<A[5]){h+=big('1️⃣ TABLE PE QR','#fff',140,t,A[4],A[5],84);}
 if(t>=A[5]&&t<A[6]){h+=big('2️⃣ BILL + THANK-YOU','#fff',140,t,A[5],A[6],76);const p=pop(t,A[5]+0.4);h+=el(`<div style="background:#0b141a;border-radius:30px;padding:20px;border:2px solid #1f2c34"><div style="font:28px IDX;color:#e9edef;margin-bottom:12px">🍛 Apka Restaurant</div><div style="background:#005c4b;border-radius:20px;padding:18px 22px;color:#e9edef;font:32px/1.35 ISB">🙏 Thank you for visiting!<br>🧾 Bill: ₹840<br>⭐ Kaisa laga? Review do:<br><span style="color:#53bdeb">g.page/review-link</span></div></div>`,`left:150px;right:150px;top:330px;opacity:${p.a*out(t,A[6])};transform:scale(${p.s})`);}
 if(t>=A[6]&&t<A[7]){h+=big('3️⃣ HAR REVIEW KA REPLY','#fff',140,t,A[6],A[7],70);const r=(st,tx,rp,t0)=>`<div class="glass card" style="margin-bottom:14px;opacity:${eo(P(t,t0,0.3))}"><div style="font:34px IDX;color:#fbbf24">${st}</div><div style="font:34px IDB;color:#fff">${tx}</div>${t>=t0+1.0?`<div style="margin-top:10px;padding:12px 16px;border-left:5px solid #5ef2b0;background:rgba(94,242,176,.1);border-radius:12px;font:30px ISB;color:#bbf7d0;opacity:${eo(P(t,t0+1.0,0.3))}">↳ Owner: ${rp}</div>`:''}</div>`;
  h+=el(r('★★★★★','"Paneer tikka mast tha!"','Thank you 🙏 phir aana!',A[6]+0.4)+r('★★<span style="color:#475569">★★★</span>','"Service slow thi"','Sorry 🙏 hum improve kar rahe hain',A[6]+2.4),`left:70px;right:70px;top:300px`);}
 if(t>=A[7]&&t<A[8]){const p=pop(t,A[7]);h+=el(`<div style="font:54px IDX;color:#fecaca;text-align:center;margin-bottom:16px">⚠️ YE MAT KARNA</div><div style="font:44px IDX;color:#fff;margin:10px 0">❌ Fake reviews</div><div style="font:44px IDX;color:#fff;margin:10px 0;opacity:${eo(P(t,A[7]+1.6,0.3))}">❌ Review ke badle discount</div><div style="font:34px IDB;color:#fca5a5;margin-top:16px;opacity:${eo(P(t,A[7]+3.4,0.3))}">Google ki policy ke khilaf 🚫</div>`,`left:80px;right:80px;top:150px;background:rgba(127,29,29,.85);border:2px solid #ef4444;opacity:${p.a*out(t,A[8])};transform:scale(${p.s})`,'card');}
 if(t>=A[8]&&t<A[9]){const S=[['qr-code','QR table stands'],['message-circle','WhatsApp thank-you + link'],['bell','Naye review ka alert']];const p=pop(t,A[8]);
  h+=el(`<div style="font:30px JBB;color:#86efac;letter-spacing:3px;margin-bottom:14px">✅ HUM SET KARTE HAIN</div>`+S.map(([i,n],k)=>{const a=eo(P(t,A[8]+0.3+k*0.8,0.3));return `<div style="display:flex;align-items:center;gap:18px;margin:10px 0;opacity:${a};transform:translateX(${(1-a)*-40}px)"><div style="width:76px;height:76px;border-radius:22px;background:linear-gradient(135deg,#5ef2b0,#16a34a);display:flex;align-items:center;justify-content:center">${ic(i,'#06210f',42)}</div><span style="font:44px IDX;color:#fff">${n}</span></div>`}).join(''),`left:60px;right:60px;top:130px;opacity:${p.a};transform:scale(${p.s})`,'glass card');}
 if(t>=A[9]){const p=pop(t,A[9],0.35);const pl=1+0.05*Math.sin(t*6);
  h+=el(`<div class="label" style="color:#fde68a;text-align:center">RESTAURANT REVIEW SYSTEM</div><div style="font:88px/1.04 IDX;color:#fff;text-align:center;margin-top:10px">Comment<br><span style="color:#fbbf24">"REVIEW"</span></div><div style="text-align:center;margin-top:18px"><span class="pill amber" style="font:44px IDX;transform:scale(${pl})">${ic('message-circle','#1c1206',40)}REVIEW</span></div>${t>=A[9]+2.8?`<div style="text-align:center;margin-top:20px;font:34px IDB;color:#e2e8f0;opacity:${eo(P(t,A[9]+2.8,0.3))}">${ic('send','#e2e8f0',32)} restaurant wale dost ko bhejo 🍛</div>`:''}`,`left:60px;right:60px;top:150px;padding:40px;opacity:${p.a};transform:scale(${p.s})`,'glass');}
 dyn.innerHTML=h;}
window.renderAt=(t)=>{cr(t);
 R.scale.setScalar(back(P(t,0.05,0.5)));R.visible=!(t>=A[4]&&t<A[5]+0.4);
 const rbOn=t<A[1]+0.2;RB.visible=rbOn;RB.scale.setScalar(back(P(t,0.3,0.5)));
 if(t<A[6])drawRB(3.8,'3.8','#ef4444');else drawRB(3.8+0.0,'⭐ +','#22c55e');
 if(t>=A[6]){drawRB(3.8,'3.8','#fbbf24');}
 RB.position.y=2.35+0.04*Math.sin(t*2);
 TB.visible=t>=A[3];TB.scale.setScalar(back(P(t,A[3]+0.2,0.5)));
 scanG.material.opacity=t>=A[4]+1.5&&t<A[5]?0.5+0.4*Math.sin(t*8):0;
 flashes(t,[[A[3],0.25,'#86efac']]);
 ui(t);frame(t);};
window.ready=true;
