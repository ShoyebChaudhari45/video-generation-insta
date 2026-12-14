import {THREE,L,T,icons,P,eo,eio,back,lerp,V,scene,cam,glowS,camRig,el,pop,out,centered,big,ic,dyn,flashes,frame} from './kit.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
await icons(['send','message-circle','bell','calendar-check','star']);
const A=L.map(x=>x[0]);
function ctex(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return [c.getContext('2d'),t];}
// slot wall
const WALL=new THREE.Group();WALL.position.set(0,1.55,-1.3);scene.add(WALL);
const TIMES=['9:00','9:30','10:00','10:30','11:00','11:30','12:00','12:30','2:00','2:30','3:00','3:30','4:00','4:30','5:00','5:30','6:00','6:30','7:00','7:30'];
const RED=[2,9,14];
const TILES=TIMES.map((tm,i)=>{const [g,t]=ctex(256,160);const m=new THREE.Mesh(new RoundedBoxGeometry(0.5,0.31,0.05,3,0.03),[0,0,0,0,new THREE.MeshBasicMaterial({map:t,toneMapped:false}),0].map(x=>x||new THREE.MeshStandardMaterial({color:0x1e293b})));m.position.set(((i%4)-1.5)*0.56,(2-Math.floor(i/4))*0.36,0);WALL.add(m);return {g,t,m,tm,st:''};});
function drawTile(o,st){if(o.st===st)return;o.st=st;const g=o.g;const c={booked:['#1e293b','#94a3b8','✓ booked'],empty:['#7f1d1d','#fecaca','✗ KHAALI'],ok:['#14532d','#86efac','✓ AAYA'],wait:['#78350f','#fde68a','⏳ waitlist']}[st];g.fillStyle=c[0];g.beginPath();g.roundRect(0,0,256,160,24);g.fill();g.fillStyle='#fff';g.font='800 52px IDX';g.textAlign='center';g.fillText(o.tm,128,74);g.fillStyle=c[1];g.font='700 30px IDX';g.fillText(c[2],128,124);o.t.needsUpdate=true;}
// phone
const PH=new THREE.Group();PH.position.set(0,0.98,0.55);scene.add(PH);
PH.add(new THREE.Mesh(new RoundedBoxGeometry(0.86,1.66,0.06,6,0.1),new THREE.MeshStandardMaterial({color:0x1b2029,metalness:1,roughness:0.25})));
const [cg,cT]=ctex(512,1000);const scr=new THREE.Mesh(new THREE.PlaneGeometry(0.79,1.54),new THREE.MeshBasicMaterial({map:cT,toneMapped:false}));scr.position.z=0.031;PH.add(scr);
const BUB=[{t:3,lines:['✅ Appointment confirm!','📅 Kal · 10:30 AM','📍 Location link'],btn:[]},{t:4,lines:['⏰ Reminder: kal 10:30 AM'],btn:['✅ Aa rahe hain','🔄 Reschedule']},{t:5,lines:['⏳ 2 ghante baaki · 10:30'],btn:[]},{t:6,lines:['🎉 Slot khaali hua!','Aaj 4:00 PM chahiye?'],btn:['✅ Haan, book karo']},{t:7,lines:['🙏 Visit kaisi rahi?','Review do ⭐⭐⭐⭐⭐'],btn:[]}];
function rr(g,x,y,w,h,r,c){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill();}
function drawChat(t){const g=cg;g.fillStyle='#0b141a';g.fillRect(0,0,512,1000);rr(g,0,0,512,120,0,'#1f2c34');g.fillStyle='#e9edef';g.font='800 34px IDX';g.textAlign='left';g.fillText('🏥 Aapka Clinic',30,72);g.fillStyle='#8696a0';g.font='600 22px ISB';g.fillText('auto-reminder · 24×7',30,104);
 const vis=BUB.filter(b=>t>=A[b.t]+0.3);let hs=vis.map(b=>40+b.lines.length*42+b.btn.length*62+20);let tot=hs.reduce((a,b)=>a+b+18,0);let y=Math.min(140,980-tot);
 vis.forEach((b,i)=>{const k=eo(P(t,A[b.t]+0.3,0.3));const h=hs[i];g.globalAlpha=k;rr(g,24,y+(1-k)*30,440,h,22,'#005c4b');g.fillStyle='#e9edef';g.font='700 30px ISB';b.lines.forEach((ln,j)=>g.fillText(ln,46,y+(1-k)*30+52+j*42));
  b.btn.forEach((bt,j)=>{const by=y+(1-k)*30+40+b.lines.length*42+j*62;rr(g,40,by,408,52,14,'#0b3d33');g.fillStyle='#53bdeb';g.font='700 28px IDX';g.textAlign='center';g.fillText(bt,244,by+36);g.textAlign='left';});
  g.fillStyle='#8696a0';g.font='500 20px ISB';g.textAlign='right';g.fillText('✓✓',450,y+(1-k)*30+h-12);g.textAlign='left';g.globalAlpha=1;y+=h+18;});
 cT.needsUpdate=true;}
const bell=glowS(0x22c55e,0.9,0);bell.position.set(0,1.85,0.6);scene.add(bell);
const K=[[0,[0,1.6,3.2],[0,1.55,-1.3]],[A[2],[0.5,1.3,3.5],[0,1.1,0]],[A[6],[-0.4,1.4,3.6],[0,1.15,-0.3]],[A[8],[0,1.4,4.0],[0,1.2,-0.4]],[A[9],[0,1.3,3.8],[0,1.1,0]]];
const cr=camRig(K,[0.05,A[1],A[2],A[3],A[4],A[5],A[6],A[7],A[8],A[9]]);
const STEP=[['📅','BOOKING'],['⏰','−1 DIN'],['⏳','−2 GHANTE'],['🔁','CANCEL→WAITLIST'],['⭐','VISIT KE BAAD']];
function ui(t){let h='';
 if(t<A[1]){h+=big('PATIENT AAYA<br>HI NAHI? 😤','#fff',140,t,0.05,A[1],90);if(t>=A[0]+3.2)h+=centered(t,A[0]+3.2,A[1],`<div style="display:flex;gap:12px"><span class="pill coral" style="font:36px IDX">🪑 slot khaali</span><span class="pill coral" style="font:36px IDX">⏳ time barbaad</span></div>`,1470);}
 if(t>=A[1]&&t<A[2]){h+=centered(t,A[1]+0.1,A[2],`<span class="pill dark" style="font:42px IDX">😶 bhool gaya</span>`,170);h+=centered(t,A[1]+2.0,A[2],`<span class="pill dark" style="font:42px IDX">🔄 plan badla, bataya nahi</span>`,270);}
 if(t>=A[2]&&t<A[3])h+=big('🤖 AUTO<br>WHATSAPP REMINDERS','#5ef2b0',140,t,A[2],A[3],78);
 if(t>=A[3]&&t<A[8]){let cur=0;for(let i=0;i<5;i++)if(t>=A[i+3])cur=i;h+=el(`<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">${STEP.map(([e,x],i)=>`<span class="pill ${i===cur?'mint':'dark'}" style="font:${i===cur?34:26}px IDX;padding:${i===cur?'14px 24px':'10px 16px'};opacity:${i<=cur?1:0.35}">${e} ${i===cur?x:''}</span>`).join('')}</div>`,`left:30px;right:30px;top:150px;opacity:${eo(P(t,A[3],0.3))}`);}
 if(t>=A[7]+2.6&&t<A[8])h+=centered(t,A[7]+2.6,A[8],`<span class="pill amber" style="font:40px IDX">🙌 staff ko kuch nahi karna</span>`,260);
 if(t>=A[8]&&t<A[9]){h+=big('JAHAN BHI<br>APPOINTMENT ✅','#fff',140,t,A[8],A[9],86);h+=el(`<div style="display:flex;gap:14px;justify-content:center">${[['🏥','Clinic'],['💇','Salon'],['📚','Coaching'],['🏋️','Gym']].map(([e,x],i)=>`<div style="text-align:center;opacity:${eo(P(t,A[8]+0.6+i*0.4,0.3))};transform:scale(${back(P(t,A[8]+0.6+i*0.4,0.3))})"><div style="width:150px;height:150px;border-radius:40px;background:rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center;font:84px IDX">${e}</div><div style="font:32px IDX;color:#fff;margin-top:8px">${x}</div></div>`).join('')}</div>`,`left:0;right:0;top:380px`);}
 if(t>=A[9]){const p=pop(t,A[9],0.35);const pl=1+0.05*Math.sin(t*6);
  h+=el(`<div class="label" style="color:#86efac;text-align:center">APNE CLINIC KE LIYE SETUP</div><div style="font:84px/1.04 IDX;color:#fff;text-align:center;margin-top:10px">Comment<br><span style="color:#fbbf24">"CLINIC"</span></div><div style="text-align:center;margin-top:18px"><span class="pill mint" style="font:44px IDX;transform:scale(${pl})">${ic('message-circle','#06210f',40)}CLINIC</span></div>${t>=A[9]+2.6?`<div style="text-align:center;margin-top:20px;font:38px IDX;color:#fde68a;opacity:${eo(P(t,A[9]+2.6,0.3))}">ya seedha DM 📩</div>`:''}${t>=A[9]+4.0?`<div style="text-align:center;margin-top:12px;font:34px IDB;color:#e2e8f0;opacity:${eo(P(t,A[9]+4.0,0.3))}">${ic('send','#e2e8f0',32)} doctor dost ko bhejo 🩺</div>`:''}`,`left:60px;right:60px;top:150px;padding:40px;opacity:${p.a};transform:scale(${p.s})`,'glass');}
 dyn.innerHTML=h;}
window.renderAt=(t)=>{cr(t);
 TILES.forEach((o,i)=>{let st='booked';if(RED.includes(i))st=t<A[3]+1.0?'empty':'ok';if(i===12&&t>=A[6])st=t<A[6]+2.2?'empty':'wait';if(i===12&&t>=A[7])st='ok';
  if(RED.includes(i)&&t>=A[3]+1.0){const k=RED.indexOf(i);st=t>=A[3]+1.0+k*1.6?'ok':'empty';}
  drawTile(o,st);const pulse=st==='empty'?0.06*Math.sin(t*8):0;o.m.scale.setScalar(back(P(t,0.05+i*0.03,0.4))*(1+pulse));o.m.position.z=st==='empty'?0.08:0;});
 WALL.visible=t<A[8]+0.3;WALL.position.y=1.55;WALL.scale.setScalar(1-0.3*eio(P(t,A[8],0.3)));
 const ph=t>=A[2]&&t<A[8];PH.visible=ph||t>=A[9];PH.scale.setScalar(ph?back(P(t,A[2],0.45)):(t>=A[9]?0.6:0.001));PH.position.set(t>=A[9]?0:0,t>=A[9]?0.55:0.98,0.55);PH.rotation.set(-0.05,0.2*Math.sin(t*0.6),0.02);
 drawChat(t);
 let bo=0;for(const b of BUB){const d=t-A[b.t]-0.3;if(d>=0&&d<0.6)bo=Math.max(bo,1-d/0.6);}bell.material.opacity=bo*0.8;
 flashes(t,[[A[2],0.25,'#86efac']]);
 ui(t);frame(t);};
window.ready=true;
