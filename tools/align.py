"""Step 1: detect speech chunks in the ElevenLabs MP3 and align them to script lines.
Usage: python tools/align.py episodes/EP27/voice.mp3 episodes/EP27/script.txt
script.txt = one spoken line per row (Hinglish/Devanagari, exactly as recorded).
Writes episodes/EP27/align.json and prints each line's chunks so you can sanity-check splits."""
import sys, json, re, subprocess, os, numpy as np, soundfile as sf
mp3, script = sys.argv[1], sys.argv[2]; out_dir = os.path.dirname(script)
wav = os.path.join(out_dir, 'voice.wav')
subprocess.run(['ffmpeg','-v','error','-y','-i',mp3,'-ac','1','-ar','48000',wav], check=True)
a, sr = sf.read(wav); fr = int(.01*sr)
db = np.array([20*np.log10(np.sqrt((a[i:i+fr]**2).mean())+1e-12) for i in range(0,len(a)-fr,fr)])
dbs = np.convolve(db, np.ones(5)/5, 'same'); q = dbs < -50; gaps=[]; s=None
for i,x in enumerate(q):
    if x and s is None: s=i
    if not x and s is not None:
        if (i-s)*0.01 >= 0.14: gaps.append((s*0.01,i*0.01))
        s=None
if s is not None: gaps.append((s*0.01,len(q)*0.01))
ch=[]; p=0.0
for g0,g1 in gaps:
    if g0-p>0.05: ch.append((round(p,2),round(g0,2)))
    p=g1
if len(q)*0.01-p>0.05: ch.append((round(p,2),round(len(q)*0.01,2)))
L=[l.strip() for l in open(script,encoding='utf-8') if l.strip()]
def w(t):
    t=re.sub(r'[\s\.\,\?\!।:"]','',t); return len(re.findall(r'[\u0900-\u097F]',t))*0.55+len(re.findall(r'[A-Za-z]',t))*0.5
W=np.array([w(x) for x in L]); dur=[b-a for a,b in ch]; W=W/W.sum()*sum(dur)
n=len(ch); m=len(L); pre=np.cumsum([0]+dur); gapafter=[ch[i+1][0]-ch[i][1] if i+1<n else 1 for i in range(n)]
dp=np.full((m+1,n+1),1e9); bk=np.zeros((m+1,n+1),int); dp[0][0]=0
for j in range(1,m+1):
    for e in range(1,n+1):
        for s0 in range(j-1,e):
            d=pre[e]-pre[s0]; c=((d-W[j-1])/max(W[j-1],0.5))**2-1.2*gapafter[e-1]
            if dp[j-1][s0]+c<dp[j][e]: dp[j][e]=dp[j-1][s0]+c; bk[j][e]=s0
e=n; idx=[]
for j in range(m,0,-1): s0=int(bk[j][e]); idx.append((s0,e)); e=s0
idx=idx[::-1]
lines=[[list(ch[k]) for k in range(a,b)] for a,b in idx]
json.dump({'lines':lines,'script':L},open(os.path.join(out_dir,'align.json'),'w'),ensure_ascii=False,indent=1)
for i,cs in enumerate(lines): print(i, L[i][:40], '->', [round(c[1]-c[0],2) for c in cs])
print('\nNext: write phrases.json (Roman captions, one list per line, one phrase per chunk). Fix any wrong split by editing align.json.')
