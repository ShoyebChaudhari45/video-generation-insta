"""Step 2: build tl.json (kit timeline) + chunks.json from align.json and phrases.json.
Usage: python tools/build_tl.py episodes/EP27
phrases.json = {"phrases": [["Interviewer ne poocha:", "..."], ...], "keys": ["ChatGPT","token",...],
                "gap_after_line": {"0":0.4,"1":0.6,"11":0.65}}   # true-silence beats
Rules: 0.2s between phrases in a line, 0.32s between lines (new format)."""
import sys, json, re, os
d=sys.argv[1]; al=json.load(open(os.path.join(d,'align.json'),encoding='utf-8')); ph=json.load(open(os.path.join(d,'phrases.json'),encoding='utf-8'))
PH=ph['phrases']; KEY=set(ph.get('keys',[])); gal={int(k):v for k,v in ph.get('gap_after_line',{}).items()}; GIN=ph.get('gap_in',0.2); GLN=ph.get('gap_line',0.32)
t=0.05; chunks=[]
for li,cs in enumerate(al['lines']):
    assert len(cs)==len(PH[li]), f'line {li}: {len(cs)} chunks but {len(PH[li])} phrases'
    for k,c in enumerate(cs):
        if chunks: t+=(gal.get(li-1,GLN) if k==0 else GIN)
        dd=c[1]-c[0]; chunks.append({'line':li,'o0':c[0],'o1':c[1],'n0':round(t,3),'nd':round(dd,3),'words':PH[li][k].split(' ')}); t+=dd
S=[c['n0'] for c in chunks]; C=[[c['n0'],round(c['n0']+c['nd'],3)] for c in chunks]; W=[]
for c in chunks:
    ws=c['words']; ls=[len(re.sub(r'[^\w]','',w))+1 for w in ws]; tl=sum(ls); acc=0; row=[]
    for wd,l in zip(ws,ls):
        t0=c['n0']+acc/tl*c['nd']; acc+=l; t1=c['n0']+acc/tl*c['nd']; row.append([wd,round(t0,3),round(t1,3),re.sub(r'[^\w-]','',wd) in KEY])
    W.append(row)
END=round(t+0.35,3)
json.dump({'S':S,'C':C,'W':W,'E':{'total':round(END+1.8,3),'endcard':END}},open(os.path.join(d,'tl.json'),'w'),ensure_ascii=False)
json.dump(chunks,open(os.path.join(d,'chunks.json'),'w'),ensure_ascii=False)
for i,c in enumerate(chunks): print(f'S[{i}] {c["n0"]:6.2f}  {" ".join(c["words"])}')
print('endcard',END,' frames',int((END+1.8)*30)+1)
