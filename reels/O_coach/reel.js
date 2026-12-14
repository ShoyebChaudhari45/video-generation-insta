import {THREE,L,T,icons,P,eo,eio,back,lerp,V,scene,cam,glowS,camRig,el,pop,out,centered,big,ic,dyn,flashes,frame,rnd} from './kit.js';
await icons(['send','message-circle','list','bell','bar-chart-3']);
const A=L.map(x=>x[0]);
// funnel
const FN=new THREE.Group();FN.position.set(0,0.9,0);scene.add(FN);
const cone=new THREE.Mesh(new THREE.CylinderGeometry(0.95,0.16,1.4,48,1,true),new THREE.MeshPhysicalMaterial({color:0x93c5fd,transparent:true,opacity:0.22,roughness:0.05,side:THREE.DoubleSide,depthWrite:false}));FN.add(cone);
const rimT=new THREE.Mesh(new THREE.TorusGeometry(0.95,0.018,8,96),new THREE.MeshBasicMaterial({color:0x60a5fa,toneMapped:false}));rimT.rotation.x=Math.PI/2;rimT.position.y=0.7;FN.add(rimT);
const rimB=new THREE.Mesh(new THREE.TorusGeometry(0.16,0.018,8,48),new THREE.MeshBasicMaterial({color:0x60a5fa,toneMapped:false}));rimB.rotation.x=Math.PI/2;rimB.position.y=-0.7;FN.add(rimB);
// stage rings
const STG=[0.45,0.15,-0.15,-0.45].map(y=>{const r=0.95-(0.7-y)/1.4*0.79;const m=new THREE.Mesh(new THREE.TorusGeometry(r,0.022,8,96),new THREE.MeshBasicMaterial({color:0x22c55e,transparent:true,opacity:0,toneMapped:false}));m.rotation.x=Math.PI/2;m.position.y=y;FN.add(m);return m;});
// holes (leaks)
const HOLES=[];for(let i=0;i<4;i++){const h=glowS(0xef4444,0.25,0);const a=i/4*6.28+0.6;const y=0.3-i*0.22;const r=0.95-(0.7-y)/1.4*0.79;h.position.set(Math.cos(a)*r,y,Math.sin(a)*r);FN.add(h);HOLES.push({h,a,y,r});}
// balls
const BC=[0x60a5fa,0xf472b6,0xfacc15,0x34d399,0xa78bfa,0xfb923c];
const BALLS=[];for(let i=0;i<26;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(0.055,16,12),new THREE.MeshStandardMaterial({color:BC[i%6],roughness:0.4,emissive:BC[i%6],emissiveIntensity:0.15}));scene.add(m);BALLS.push({m,off:i/26,leak:i%3!==0,hole:i%4,ang:rnd()*6.28});}
const pile=new THREE.Mesh(new THREE.CylinderGeometry(0.55,0.6,0.08,40),new THREE.MeshStandardMaterial({color:0x14532d,emissive:0x166534,emissiveIntensity:0.4}));pile.position.set(0,0.0,0);scene.add(pile);
// notebook sprite
function emo(e,s){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.font='200px IDX';g.textAlign='center';g.fillText(e,128,200);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const m=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,toneMapped:false,fog:false}));m.scale.set(s,s,1);scene.add(m);return m;}
const BOOK=emo('📒',0.6),PHONE=emo('📞',0.45);
const K=[[0,[0,1.3,4.0],[0,0.95,0]],[A[1],[0.8,1.6,3.6],[0,0.9,0]],[A[3],[0,1.4,4.0],[0,0.9,0]],[A[8],[0,1.2,4.6],[0,0.85,0]],[A[9],[0,1.2,4.4],[0,0.8,0]]];
const cr=camRig(K,[0.05,A[0]+2.4,A[1],A[2],A[3],A[4],A[5],A[6],A[7],A[8],A[9]]);
const ST=[['list','ENQUIRY LIST',A[4]],['message-circle','AUTO-REPLY',A[5]],['bell','DEMO REMINDER',A[6]],['bell','COUNSELLOR ALERT',A[7]]];
function ui(t){let h='';
 if(t<A[1]){h+=big('ENQUIRY ✅<br>ADMISSION ❌ 😩','#fff',140,t,0.05,A[1],86);if(t>=A[0]+2.6)h+=centered(t,A[0]+2.6,A[1],`<span class="pill coral" style="font:42px IDX">baaki students kahan? 🤔</span>`,1490);}
 if(t>=A[1]&&t<A[3]){h+=big('FOLLOW-UP NAHI HUA ❌','#ff6b5f',140,t,A[1],A[3],72);if(t>=A[2])h+=centered(t,A[2]+0.2,A[3],`<span class="pill dark" style="font:40px IDX">📞 call → 📒 copy → 😶 khatam</span>`,280);}
 if(t>=A[3]&&t<A[4])h+=big('FIX: 1 SYSTEM ⚙️','#5ef2b0',140,t,A[3],A[4],92);
 if(t>=A[4]&&t<A[8]){let cur=0;ST.forEach((s,i)=>{if(t>=s[2])cur=i;});
  h+=el(ST.map(([icn,n,t0],i)=>{const on=t>=t0;const a=eo(P(t,t0,0.3));return `<div style="display:flex;align-items:center;gap:16px;margin:8px 0;opacity:${on?(i===cur?1:0.55):0.15};transform:scale(${i===cur?1:0.94})"><div style="width:70px;height:70px;border-radius:20px;background:${on?'linear-gradient(135deg,#5ef2b0,#16a34a)':'rgba(255,255,255,.1)'};display:flex;align-items:center;justify-content:center">${ic(icn,'#06210f',38)}</div><span style="font:40px IDX;color:#fff">${i+1}. ${n}</span></div>`}).join(''),`left:60px;right:60px;top:130px`,'glass card');
  if(t>=A[4]&&t<A[5])h+=centered(t,A[4]+0.8,A[5],`<div style="display:flex;gap:10px"><span class="pill dark" style="font:32px IDX">📝 Form</span><span class="pill dark" style="font:32px IDX">📞 Call</span><span class="pill dark" style="font:32px IDX">📸 Instagram</span></div>`,1490);
  if(t>=A[5]&&t<A[6])h+=el(`<div style="background:#005c4b;border-radius:22px;padding:16px 22px;color:#e9edef;font:32px/1.35 ISB">👋 Namaste! JEE Batch details:<br>💰 Fees · ⏰ Timing<br>🎓 Free demo: <span style="color:#53bdeb">book-demo link</span></div>`,`left:170px;right:170px;top:1460px;opacity:${eo(P(t,A[5]+0.3,0.3))}`);
  if(t>=A[6]&&t<A[7])h+=el(`<div style="background:#005c4b;border-radius:22px;padding:16px 22px;color:#e9edef;font:32px/1.35 ISB">⏰ Demo class kab attend karoge?<br><span style="color:#53bdeb">[Kal 5 PM] [Shanivaar]</span></div>`,`left:170px;right:170px;top:1480px;opacity:${eo(P(t,A[6]+0.3,0.3))}`);
  if(t>=A[7]&&t<A[8])h+=centered(t,A[7]+0.3,A[8],`<span class="pill amber" style="font:38px IDX">🔔 Counsellor: Riya se baat karo</span>`,1490);}
 if(t>=A[8]&&t<A[9]){const p=pop(t,A[8]);const bars=[['Enquiry',100,'#60a5fa'],['Demo',62,'#a78bfa'],['Admission',38,'#22c55e']];h+=el(`<div style="font:30px JBB;color:#94a3b8;letter-spacing:2px">📊 HAFTE KI REPORT <span style="font-size:22px">(example)</span></div>`+bars.map(([n,v,c],i)=>{const k=eo(P(t,A[8]+0.4+i*0.5,0.5));return `<div style="display:flex;align-items:center;gap:16px;margin:14px 0"><span style="width:220px;font:38px IDX;color:#fff">${n}</span><div style="flex:1;height:46px;border-radius:23px;background:rgba(255,255,255,.08)"><div style="height:46px;border-radius:23px;width:${v*k}%;background:${c}"></div></div></div>`}).join(''),`left:60px;right:60px;top:130px;opacity:${p.a};transform:scale(${p.s})`,'glass card');}
 if(t>=A[9]){const p=pop(t,A[9],0.35);const pl=1+0.05*Math.sin(t*6);
  h+=el(`<div class="label" style="color:#86efac;text-align:center">COACHING ADMISSION SYSTEM</div><div style="font:84px/1.04 IDX;color:#fff;text-align:center;margin-top:10px">Comment<br><span style="color:#fbbf24">"ADMISSION"</span></div><div style="text-align:center;margin-top:18px"><span class="pill mint" style="font:42px IDX;transform:scale(${pl})">${ic('message-circle','#06210f',40)}ADMISSION</span></div>${t>=A[9]+2.4?`<div style="text-align:center;margin-top:20px;font:38px IDX;color:#fde68a;opacity:${eo(P(t,A[9]+2.4,0.3))}">ya seedha DM 📩</div>`:''}${t>=A[9]+3.8?`<div style="text-align:center;margin-top:12px;font:34px IDB;color:#e2e8f0;opacity:${eo(P(t,A[9]+3.8,0.3))}">${ic('send','#e2e8f0',32)} teacher dost ko bhejo 📚</div>`:''}`,`left:60px;right:60px;top:150px;padding:40px;opacity:${p.a};transform:scale(${p.s})`,'glass');}
 dyn.innerHTML=h;}
window.renderAt=(t)=>{cr(t);
 const fixed=t>=A[4];const fy=0.9;
 FN.scale.setScalar(back(P(t,0.05,0.5)));FN.rotation.y=t*0.3;
 STG.forEach((s,i)=>{const t0=ST[i][2];s.material.opacity=t>=t0?0.9:0;s.scale.setScalar(t>=t0?back(P(t,t0,0.4)):1);});
 HOLES.forEach((o,i)=>{o.h.material.opacity=!fixed&&t>=A[0]+1.0?0.7+0.3*Math.sin(t*6+i):(fixed?0.6*(1-eo(P(t,A[4]+i*0.4,0.4))):0);});
 BALLS.forEach((b,i)=>{const per=3.2;const u=((t/per)+b.off)%1;const leak=!fixed&&b.leak;
  let p;if(u<0.15){const k=u/0.15;p=V(Math.cos(b.ang)*0.6,fy+1.4-0.6*k,Math.sin(b.ang)*0.6);}
  else{const k=(u-0.15)/0.85;const y=0.7-1.5*k;
   if(leak){const ho=HOLES[b.hole];if(y>ho.y){const r=0.95-(0.7-y)/1.4*0.79;const a=b.ang+(ho.a-b.ang)*Math.min(1,(0.7-y)/(0.7-ho.y));p=V(Math.cos(a)*r*0.9,fy+y,Math.sin(a)*r*0.9);}else{const d=ho.y-y;const a=ho.a+FN.rotation.y*0;p=V(Math.cos(ho.a)*(ho.r+d*0.9),fy+ho.y-d*1.6,Math.sin(ho.a)*(ho.r+d*0.9));}}
   else{const r=Math.max(0.05,(0.95-(0.7-Math.max(y,-0.7))/1.4*0.79)*0.6);const a=b.ang+k*6;p=V(Math.cos(a)*r,fy+Math.max(y,-0.75)-Math.max(0,-0.75-y)*1.2,Math.sin(a)*r);}}
  p.applyAxisAngle(V(0,1,0),0);b.m.position.copy(p);b.m.visible=t>=0.2;
  b.m.material.emissiveIntensity=leak&&u>0.5?0.05:0.2;b.m.scale.setScalar(leak&&p.y<0.2?0.6:1);});
 pile.material.emissiveIntensity=fixed?0.6+0.2*Math.sin(t*4):0.2;
 BOOK.visible=PHONE.visible=t>=A[2]&&t<A[3];BOOK.position.set(0.55,1.95,0.6);PHONE.position.set(-0.55,1.95,0.6);BOOK.material.rotation=0.1*Math.sin(t*3);
 flashes(t,[[A[3],0.3,'#86efac']]);
 ui(t);frame(t);};
window.ready=true;
