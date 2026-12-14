import {THREE,L,T,icons,P,eo,eio,back,lerp,V,scene,cam,glowS,camRig,el,pop,out,centered,big,ic,dyn,flashes,frame} from './kit.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
await icons(['send','message-circle','share-2','shopping-cart','zap']);
const A=L.map(x=>x[0]);
const PH=new THREE.Group();PH.position.set(0,1.02,0);scene.add(PH);
PH.add(new THREE.Mesh(new RoundedBoxGeometry(0.9,1.78,0.06,6,0.1),new THREE.MeshStandardMaterial({color:0x1b2029,metalness:1,roughness:0.25})));
const C=document.createElement('canvas');C.width=512;C.height=1000;const g=C.getContext('2d');const TX=new THREE.CanvasTexture(C);TX.colorSpace=THREE.SRGBColorSpace;TX.anisotropy=8;
const scr=new THREE.Mesh(new THREE.PlaneGeometry(0.83,1.64),new THREE.MeshBasicMaterial({map:TX,toneMapped:false}));scr.position.z=0.031;PH.add(scr);
const PR=[['👗','Kurti','₹799'],['👟','Sneakers','₹1,499'],['⌚','Watch','₹999'],['👜','Handbag','₹1,199'],['🧥','Jacket','₹1,899'],['🕶️','Shades','₹499']];
function rr(x,y,w,h,r,c){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill();}
function head(t1,t2){g.fillStyle='#0b141a';g.fillRect(0,0,512,1000);rr(0,0,512,120,0,'#1f2c34');g.fillStyle='#e9edef';g.font='800 34px IDX';g.textAlign='left';g.fillText(t1,30,70);g.fillStyle='#8696a0';g.font='600 22px ISB';g.fillText(t2,30,102);}
function bub(y,txt,me,col){g.font='700 30px ISB';const w=Math.min(440,g.measureText(txt).width+44);const x=me?512-24-w:24;rr(x,y,w,62,20,me?'#005c4b':'#202c33');g.fillStyle=col||'#e9edef';g.textAlign='left';g.fillText(txt,x+22,y+42);}
function draw(t){
 if(t<A[2]){head('🛍️ Apni Dukaan','online');const Q=['Bhaiya price kya hai?','Photo bhejo pls','Ye wala kitne ka?','Price??','Size M hai?','Photo bhejo','Kitne ka hai bhai'];const n=Math.min(Q.length,Math.floor((t-0.3)*1.6)+1);let y=150;for(let i=Math.max(0,n-6);i<n;i++){bub(y,Q[i],false);y+=82;if(i%2)bub(y-10,'📷 photo',true),y+=72;}
  if(t>=A[1]){g.fillStyle='rgba(0,0,0,.6)';g.fillRect(0,0,512,1000);g.fillStyle='#fca5a5';g.font='800 44px IDX';g.textAlign='center';g.fillText('🌙 11:48 PM',256,460);g.fillStyle='#e9edef';g.font='700 32px ISB';g.fillText('3 unread · jawab subah 😴',256,520);}}
 else if(t<A[5]){head('🛍️ Apni Dukaan','Catalog · 6 items');PR.forEach(([e,n,p],i)=>{const k=eo(P(t,A[3]+i*0.15,0.3));const x=24+(i%2)*240,y=150+Math.floor(i/2)*270;g.globalAlpha=t<A[3]?0.15:k;rr(x,y,224,250,20,'#1f2c34');g.font='110px IDX';g.textAlign='center';g.fillText(e,x+112,y+130);g.fillStyle='#e9edef';g.font='700 30px ISB';g.fillText(n,x+112,y+185);g.fillStyle='#25d366';g.font='800 32px IDX';g.fillText(p,x+112,y+225);g.globalAlpha=1;});
  if(t>=A[4]){rr(40,880,432,80,40,'#25d366');g.fillStyle='#04150b';g.font='800 32px IDX';g.textAlign='center';g.fillText('🔗 Catalog link share',256,932);}}
 else if(t<A[6]){head('🛒 Naya order','customer ne bheja');const items=[['👗 Kurti × 2','₹1,598'],['👟 Sneakers × 1','₹1,499']];items.forEach(([a,b],i)=>{g.globalAlpha=eo(P(t,A[5]+0.4+i*0.5,0.3));rr(30,170+i*110,452,90,18,'#1f2c34');g.fillStyle='#e9edef';g.font='700 32px ISB';g.textAlign='left';g.fillText(a,54,226+i*110);g.fillStyle='#25d366';g.textAlign='right';g.fillText(b,460,226+i*110);g.globalAlpha=1;});
  g.globalAlpha=eo(P(t,A[5]+1.8,0.3));rr(30,420,452,90,18,'#005c4b');g.fillStyle='#fff';g.font='800 34px IDX';g.textAlign='left';g.fillText('Total',54,476);g.textAlign='right';g.fillText('₹3,097',460,476);g.globalAlpha=1;}
 else if(t<A[7]){head('🛍️ Apni Dukaan','quick replies');bub(160,'Shop kahan hai?',false);const qr=['📍 /location','⏰ /timing','💳 /payment'];qr.forEach((q,i)=>{g.globalAlpha=eo(P(t,A[6]+0.5+i*0.5,0.3));rr(40,320+i*100,432,76,38,'#0b3d33');g.fillStyle='#53bdeb';g.font='800 32px IDX';g.textAlign='center';g.fillText(q,256,370+i*100);g.globalAlpha=1;});}
 else {head('🤖 Order Bot','auto · 24×7');const B=[['✅ Order #1042 confirm!',0.3],['💳 Payment link: pay.link/1042',1.4],['🚚 Out for delivery!',2.6],['📦 Delivered. Thank you 🙏',3.8]];let y=160;B.forEach(([x,d])=>{if(t>=A[7]+d){g.globalAlpha=eo(P(t,A[7]+d,0.3));bub(y,x,true);g.globalAlpha=1;y+=90;}});}
 TX.needsUpdate=true;}
function emo(e,s){const c=document.createElement('canvas');c.width=c.height=256;const gg=c.getContext('2d');gg.font='200px IDX';gg.textAlign='center';gg.fillText(e,128,200);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const m=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,toneMapped:false,fog:false}));m.scale.set(s,s,1);scene.add(m);return m;}
const SH=['👗','🍬','📺','🥐'].map(e=>emo(e,0.45));
const K=[[0,[0,1.15,3.4],[0,1.0,0]],[A[3],[0.35,1.2,3.2],[0,1.0,0]],[A[5],[-0.35,1.15,3.3],[0,1.0,0]],[A[8],[0,1.2,4.0],[0,1.0,0]],[A[9],[0,1.2,3.8],[0,0.9,0]]];
const cr=camRig(K,[0.05,A[1],A[2],A[3],A[4],A[5],A[6],A[7],A[8],A[9]]);
function ui(t){let h='';
 if(t<A[1])h+=big('"BHAIYA PRICE?" 😩<br>× 100 BAAR','#fff',140,t,0.05,A[1],78);
 if(t>=A[1]&&t<A[2])h+=big('⏳ ROZ GHANTE BARBAAD','#fca5a5',140,t,A[1],A[2],70);
 if(t>=A[2]&&t<A[3])h+=big('FIX: CATALOG 🛍️','#5ef2b0',140,t,A[2],A[3],92);
 if(t>=A[3]&&t<A[4])h+=big('📸 PHOTO · 💰 PRICE · 📝 DETAIL','#fff',150,t,A[3],A[4],58);
 if(t>=A[4]&&t<A[5]){h+=big('🔗 1 LINK, HAR JAGAH','#fff',140,t,A[4],A[5],76);h+=el(`<div style="display:flex;gap:12px;justify-content:center">${['🟢 Status','📸 Insta bio','📍 Google profile'].map((x,i)=>`<span class="pill dark" style="font:34px IDX;opacity:${eo(P(t,A[4]+0.8+i*0.6,0.3))}">${x}</span>`).join('')}</div>`,`left:0;right:0;top:260px`);}
 if(t>=A[5]&&t<A[6])h+=big('🛒 CART → ORDER LIST','#fff',140,t,A[5],A[6],76);
 if(t>=A[6]&&t<A[7])h+=big('⚡ QUICK REPLIES','#fde68a',140,t,A[6],A[7],84);
 if(t>=A[7]&&t<A[8])h+=big('🤖 ZYADA ORDERS? BOT','#5ef2b0',140,t,A[7],A[8],74);
 if(t>=A[8]&&t<A[9])h+=big('HAR DUKAAN KE LIYE ✅','#fff',140,t,A[8],A[9],76);
 if(t>=A[9]){const p=pop(t,A[9],0.35);const pl=1+0.05*Math.sin(t*6);
  h+=el(`<div class="label" style="color:#86efac;text-align:center">WHATSAPP CATALOG SETUP</div><div style="font:88px/1.04 IDX;color:#fff;text-align:center;margin-top:10px">Comment<br><span style="color:#fbbf24">"CATALOG"</span></div><div style="text-align:center;margin-top:18px"><span class="pill mint" style="font:44px IDX;transform:scale(${pl})">${ic('message-circle','#06210f',40)}CATALOG</span></div>${t>=A[9]+2.6?`<div style="text-align:center;margin-top:20px;font:38px IDX;color:#fde68a;opacity:${eo(P(t,A[9]+2.6,0.3))}">ya seedha DM 📩</div>`:''}${t>=A[9]+4.0?`<div style="text-align:center;margin-top:12px;font:34px IDB;color:#e2e8f0;opacity:${eo(P(t,A[9]+4.0,0.3))}">${ic('send','#e2e8f0',32)} dukaan wale dost ko bhejo</div>`:''}`,`left:60px;right:60px;top:150px;padding:40px;opacity:${p.a};transform:scale(${p.s})`,'glass');}
 dyn.innerHTML=h;}
window.renderAt=(t)=>{cr(t);
 PH.scale.setScalar(back(P(t,0.05,0.5))*(t>=A[9]?0.6:1));PH.position.y=t>=A[9]?0.55:1.02;PH.rotation.set(-0.03,0.18*Math.sin(t*0.6),0.02);
 draw(t);
 SH.forEach((m,i)=>{const on=t>=A[8]&&t<A[9];m.visible=on;if(on){const a=i/4*6.28+t*0.8;m.position.set(Math.cos(a)*0.9,1.0+Math.sin(a*1.3)*0.5,Math.sin(a)*0.4+0.3);m.scale.setScalar(0.45*back(P(t,A[8]+0.3+i*0.3,0.4)));}});
 flashes(t,[[A[2],0.25,'#86efac']]);
 ui(t);frame(t);};
window.ready=true;
