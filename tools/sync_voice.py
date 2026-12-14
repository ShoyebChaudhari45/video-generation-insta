# usage: python tools/sync_voice.py REELDIR AUDIO [--tempo 1.0] [--pause i:sec,...] [--dry]
import sys,json,re,subprocess,argparse,os,numpy as np,soundfile as sf
ap=argparse.ArgumentParser();ap.add_argument('d');ap.add_argument('wav');ap.add_argument('--tempo',type=float,default=1.0);ap.add_argument('--pause',default='');ap.add_argument('--dry',action='store_true');ap.add_argument('--gapcap',type=float,default=0.3);ap.add_argument('--shift',default='');ap.add_argument('--groups',default='');ap.add_argument('--split',default='')
a=ap.parse_args();d=a.d;SR=48000;ev=os.path.join(d,'ev_u');os.makedirs(ev,exist_ok=True)
subprocess.run(['ffmpeg','-v','error','-y','-i',a.wav,'-ar',str(SR),'-ac','1',ev+'/raw.wav'],check=True)
L=[re.sub(r'\[pause [\d.]+\]','',x).strip() for x in open(d+'/lines.txt',encoding='utf-8') if x.strip()]
open(ev+'/script.txt','w',encoding='utf-8').write('\n'.join(L))
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
subprocess.run([sys.executable,os.path.join(ROOT,'tools','align.py'),os.path.abspath(ev+'/raw.wav'),os.path.abspath(ev+'/script.txt')],cwd=ROOT,capture_output=True)
al=json.load(open(ev+'/align.json'));ch=[c for l in al['lines'] for c in l]
for sp in [q for q in a.split.split(',') if q][::-1]:
    i,tt=sp.split(':');i=int(i);tt=float(tt);c=ch[i];ch[i:i+1]=[[c[0],tt-0.02],[tt+0.02,c[1]]]
W=[len(re.findall(r'\S+',x)) for x in L];span=ch[-1][1]-ch[0][0];r=span/sum(W);N=len(ch);K=len(L);INF=1e18
gd=lambda i,j:ch[j-1][1]-ch[i][0]
best=[[INF]*(N+1) for _ in range(K+1)];arg=[[0]*(N+1) for _ in range(K+1)];best[0][0]=0
for k in range(1,K+1):
  for j in range(k,N+1):
    for i in range(k-1,j):
      if best[k-1][i]>=INF: continue
      gap=(ch[i][0]-ch[i-1][1]) if i>0 else 1
      c=best[k-1][i]+(gd(i,j)-W[k-1]*r*0.95)**2-5.0*gap
      if c<best[k][j]: best[k][j]=c;arg[k][j]=i
j=N;seg=[]
for k in range(K,0,-1): i=arg[k][j];seg.append((i,j-1));j=i
seg=seg[::-1];cost=best[K][N]
if a.groups: seg=[tuple(map(int,g.split('-'))) for g in a.groups.split(',')]
for p in [p for p in a.shift.split(',') if p]:
    k,n=map(int,p.split(':'));seg[k-1]=(seg[k-1][0],seg[k-1][1]+n);seg[k]=(seg[k][0]+n,seg[k][1])
for k,(i,j) in enumerate(seg): print(f'L{k} w{W[k]} chunks {i}-{j} {gd(i,j+1):.2f}s exp {W[k]*r*0.95:.2f}  | {L[k][:50]}')
print('COST',round(cost,2),'span',round(span,2))
if a.dry: sys.exit()
x,_=sf.read(ev+'/raw.wav');pz={int(p.split(':')[0]):float(p.split(':')[1]) for p in a.pause.split(',') if p}
t=0.25;LL=[];parts=[];CO=[]
for k,(i0,i1) in enumerate(seg):
    buf=[];pos=0;offs=[]
    for ci in range(i0,i1+1):
        s=max(0,ch[ci][0]-0.03);e=ch[ci][1]+0.05
        if ci>i0: g=min(a.gapcap,max(0.08,ch[ci][0]-ch[ci-1][1]));buf.append(np.zeros(int(g*SR)));pos+=g
        offs.append(round(pos/a.tempo,3));y=x[int(s*SR):int(e*SR)];buf.append(y);pos+=len(y)/SR
    y=np.concatenate(buf)
    if a.tempo!=1.0:
        sf.write(ev+'/l.wav',y,SR);subprocess.run(['ffmpeg','-v','error','-y','-i',ev+'/l.wav','-af',f'atempo={a.tempo}',ev+'/lf.wav'],check=True);y,_=sf.read(ev+'/lf.wav')
    dd=len(y)/SR;LL.append([round(t,3),round(t+dd,3)]);parts.append((t,y));CO.append(offs);t+=dd+(0.3 if k==0 else 0.2)+pz.get(k,0)
T=round(LL[-1][1]+2.6,2);out=np.zeros(int(T*SR)+SR)
for s,c in parts: i=int(s*SR);out[i:i+len(c)]+=c
sf.write(d+'/voice.wav',out,SR);json.dump({'L':LL,'total':T,'C':CO},open(d+'/tl.json','w'));print('TOTAL',T);[print(k,l,CO[k]) for k,l in enumerate(LL)]
