import {THREE,L,T,icons,P,eo,eio,back,lerp,V,scene,cam,glowS,camRig,el,pop,out,centered,big,ic,dyn,flashes,frame} from './kit.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
await icons(['send','user-plus','message-circle']);
const A=L.map(x=>x[0]);
const M=[['🔋','Hamesha 100% tak','CHARGE zaroori','MYTH','#ef4444',['Beech-beech mein','thoda charge = ✅','Lithium battery ko','koi nuksaan nahi']],
['🧠','Zyada RAM =','Hamesha FAST','MYTH','#ef4444',['Processor ⚙️','Storage speed 💾','Software 🧩','> extra RAM']],
['✈️','Airplane mode mein','Wi-Fi NAHI chalega','MYTH','#ef4444',['Airplane ON karke bhi','Wi-Fi 📶 + Bluetooth','wapas ON','kar sakte ho ✅']],
['🕵️','VPN laga =','Poora ANONYMOUS','MYTH','#ef4444',['VPN company 👀','traffic dekh sakti','Login / cookies se','sites pehchaan leti']],
['🧲','Magnet paas =','Phone KHARAB','AADHA SACH','#f59e0b',['Storage: safe ✅','Compass 🧭 thodi der','confuse ho sakta','']]];
function cv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return [c.getContext('2d'),t];}
function front(i){const [g,t]=cv(800,1000);const m=M[i];const gr=g.createLinearGradient(0,0,800,1000);gr.addColorStop(0,'#1e293b');gr.addColorStop(1,'#0f172a');g.fillStyle=gr;g.beginPath();g.roundRect(0,0,800,1000,60);g.fill();g.strokeStyle='#60a5fa';g.lineWidth=10;g.beginPath();g.roundRect(14,14,772,972,50);g.stroke();
 g.fillStyle='#93c5fd';g.font='700 44px JBB';g.textAlign='center';g.fillText(`MYTH #${i+1}  ·  YA FACT?`,400,110);g.fillStyle='#000';g.font='300px IDX';g.fillText(m[0],400,480);g.fillStyle='#fff';g.font='800 72px IDX';g.fillText(m[1],400,660);g.fillStyle='#fde68a';g.font='800 84px IDX';g.fillText(m[2],400,770);g.fillStyle='#64748b';g.font='600 36px ISB';g.fillText('🤔 tum maante ho?',400,900);t.needsUpdate=true;return t;}
function backT(i){const [g,t]=cv(800,1000);const m=M[i];g.fillStyle='#0b1220';g.beginPath();g.roundRect(0,0,800,1000,60);g.fill();g.strokeStyle=m[4];g.lineWidth=12;g.beginPath();g.roundRect(14,14,772,972,50);g.stroke();
 g.save();g.translate(400,230);g.rotate(-0.12);g.strokeStyle=m[4];g.lineWidth=14;g.beginPath();g.roundRect(-300,-95,600,190,30);g.stroke();g.fillStyle=m[4];g.font=`800 ${m[3].length>5?92:150}px IDX`;g.textAlign='center';g.fillText(m[3]+(m[3]==='MYTH'?' ❌':''),0,m[3].length>5?38:54);g.restore();
 g.fillStyle='#5ef2b0';g.font='700 40px JBB';g.textAlign='center';g.fillText('✅ ASLI SACH',400,450);g.fillStyle='#fff';g.font='800 60px IDX';m[5].forEach((x,j)=>g.fillText(x,400,560+j*95));t.needsUpdate=true;return t;}
const CARDS=M.map((m,i)=>{const side=new THREE.MeshStandardMaterial({color:0x334155,metalness:0.4,roughness:0.4});const mats=[side,side,side,side,new THREE.MeshBasicMaterial({map:front(i),toneMapped:false}),new THREE.MeshBasicMaterial({map:backT(i),toneMapped:false})];const c=new THREE.Mesh(new RoundedBoxGeometry(1.36,1.7,0.04,4,0.02),mats);scene.add(c);const gl=glowS(new THREE.Color(m[4]),3.2,0);gl.position.z=-0.3;c.add(gl);c.userData.gl=gl;return c;});
// counter tokens
const K=[[0,[0,1.25,3.5],[0,1.2,0]],[A[12],[0,1.25,3.9],[0,1.2,0]]];
const PU=[0.05];for(let i=0;i<5;i++){PU.push(A[1+2*i],A[2+2*i]);}PU.push(A[11],A[12]);
const cr=camRig(K,PU);
function ui(t){let h='';
 if(t<A[1]){h+=big('MYTH vs FACT<br>PART 2 🤯','#fff',140,t,0.05,A[1],90);if(t>=A[0]+2.0)h+=centered(t,A[0]+2.0,A[1],`<span class="pill coral" style="font:42px IDX">5 naye myths ❌</span>`,360);}
 if(t>=A[1]&&t<A[11]){let k=Math.floor((t-A[1])>=0?[...Array(5).keys()].filter(i=>t>=A[1+2*i]).length-1:0);
  h+=el(`<div style="display:flex;gap:10px;justify-content:center">${M.map((m,i)=>{const done=t>=A[2+2*i];return `<div style="width:64px;height:64px;border-radius:18px;display:flex;align-items:center;justify-content:center;font:34px IDX;color:#fff;background:${done?m[4]:(i===k?'rgba(96,165,250,.5)':'rgba(255,255,255,.08)')};transform:scale(${done?back(P(t,A[2+2*i],0.3)):1})">${done?(m[3]==='MYTH'?'✗':'½'):i+1}</div>`}).join('')}</div>`,`left:0;right:0;top:150px`);}
 if(t>=A[11]&&t<A[12]){const p=pop(t,A[11]);h+=el(`<div style="font:78px/1.06 IDX;color:#fff;text-align:center">KITNE MYTHS<br>TUM MAANTE THE?</div><div style="display:flex;gap:14px;justify-content:center;margin-top:26px">${[0,1,2,3,4,5].map(n=>`<div style="width:110px;height:110px;border-radius:28px;display:flex;align-items:center;justify-content:center;font:64px JBB;color:#fff;background:rgba(255,255,255,.1);opacity:${eo(P(t,A[11]+0.3+n*0.15,0.2))}">${n}</div>`).join('')}</div><div style="text-align:center;margin-top:24px"><span class="pill amber" style="font:42px IDX">${ic('message-circle','#1c1206',38)}COMMENT NUMBER</span></div>`,`left:40px;right:40px;top:300px;opacity:${p.a};transform:scale(${p.s})`);}
 if(t>=A[12]){const p=pop(t,A[12],0.35);h+=el(`<div style="font:66px/1.1 IDX;color:#fde68a;text-align:center">📤 Us dost ko bhejo<br><span style="color:#fff;font-size:52px">jo har baar 100%<br>ka wait karta hai 😅</span></div>`,`left:40px;right:40px;top:360px;opacity:${p.a};transform:scale(${p.s})`);
  if(t>=A[12]+3.2)h+=el(`<div style="display:flex;justify-content:center"><span class="pill blue" style="font:42px IDX">${ic('user-plus','#fff',40)}FOLLOW · Part 1 profile pe</span></div>`,`left:0;right:0;top:820px;opacity:${eo(P(t,A[12]+3.2,0.3))}`);}
 dyn.innerHTML=h;}
window.renderAt=(t)=>{cr(t);
 CARDS.forEach((c,i)=>{const a=A[1+2*i],f=A[2+2*i],e=i<4?A[3+2*i]:A[11];
  if(t<A[1]-0.4){c.visible=true;const k=back(P(t,0.1+i*0.15,0.5));c.position.set((i-2)*0.42,1.0+0.03*Math.sin(t*2+i),-0.6-Math.abs(i-2)*0.1);c.rotation.set(0,(i-2)*-0.25,(i-2)*-0.08);c.scale.setScalar(0.62*k);c.userData.gl.material.opacity=0;return;}
  if(t<a-0.4||t>=e+0.2){c.visible=false;return;}c.visible=true;
  const inK=eo(P(t,a-0.4,0.5)),outK=eio(P(t,e-0.25,0.45));
  c.position.set(lerp(2.4,0,inK)+lerp(0,-2.6,outK),1.15+0.03*Math.sin(t*2),lerp(-0.5,0,inK));
  const flip=eio(P(t,f-0.05,0.55));c.rotation.set(0.05*Math.sin(t*1.3),Math.PI*flip+lerp(-0.5,0,inK)+0.12*Math.sin(t*0.9)*(1-outK)+lerp(0,0.6,outK),lerp(0.15,0,inK)-0.1*outK);
  c.scale.setScalar(1+0.08*Math.sin(Math.PI*P(t,f-0.05,0.55)));
  c.userData.gl.material.opacity=t>=f+0.3?0.35+0.1*Math.sin(t*4):0;});
 const fl=[];for(let i=0;i<5;i++)fl.push([A[2+2*i]+0.25,0.22,M[i][4]]);flashes(t,fl);
 ui(t);frame(t);};
window.ready=true;
