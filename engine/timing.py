# usage: python timing.py REELDIR   (reads lines.txt; line may end with "  [pause 0.6]")
import sys,json,re
d=sys.argv[1]; WPS=0.36; GAP=0.22; t=0.25; L=[]; out=[]
for raw in open(d+'/lines.txt',encoding='utf-8'):
    raw=raw.strip()
    if not raw: continue
    m=re.search(r'\[pause ([\d.]+)\]',raw); pz=float(m.group(1)) if m else 0
    txt=re.sub(r'\[pause [\d.]+\]','',raw).strip()
    n=len(txt.split()); dur=round(n*WPS+0.15,2)
    L.append([round(t,2),round(t+dur,2)]); out.append((t,t+dur,txt)); t+=dur+GAP+pz
T=round(t+2.6,2)
json.dump({'L':L,'total':T},open(d+'/tl.json','w'))
with open(d+'/SCRIPT_timed.md','w',encoding='utf-8') as f:
    f.write(f'Total video: {T:.1f} s · voice ends ~{L[-1][1]:.1f} s\n\n')
    for i,(a,b,x) in enumerate(out): f.write(f'[{int(a//60)}:{a%60:05.2f} → {int(b//60)}:{b%60:05.2f}]  {x}\n')
print(T, len(L)); [print(i,round(a,2),round(b,2)) for i,(a,b,_) in enumerate(out)]
