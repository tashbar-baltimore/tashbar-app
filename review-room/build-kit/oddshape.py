#!/usr/bin/env python3
# MISTAKES 111: the odd one out by its shape. Lists 3-choice questions where two wrong choices share a
# visible label (Yes./No., "Label: ...", "Both"/"In both") and the right one is the only one with its label.
import json,glob,re,collections,sys
def asks(L):
    for i,s in enumerate(L.get('scenes',[])):
        for a in ([s['ask']] if s.get('ask') else [])+(s.get('asks') or []):
            yield i,a
            if a.get('twin'): yield str(i)+'t',a['twin']
    nd=L.get('nextDay'); nd=nd if isinstance(nd,list) else [nd] if nd else []
    for s in nd:
        for a in ([s.get('ask')] if s.get('ask') else [])+(s.get('asks') or []): yield 'nd',a
def lab(c):
    m=re.match(r'^([^:.,]{1,20})[:]',c)
    if m: return m.group(1).strip().lower()
    w=re.sub(r'[^a-z ]','',c.lower()).split()
    if w and w[0] in('yes','no'): return w[0]
    if c.lower().startswith(('both','in both')): return 'both'
    return None
out=collections.Counter()
for f in sorted(sys.argv[1:] or glob.glob('lessons/T-*.json')):
    L=json.load(open(f)); j=L.get('meta',{}).get('job') or f.split('/')[-1][:6]
    for i,a in asks(L):
        ch=a.get('choices')
        if not isinstance(ch,list) or len(ch)<3 or not all(isinstance(c,str) for c in ch): continue
        labs=[lab(c) for c in ch]; ans=lab(a.get('answer',''))
        if ans is None and any(labs):
            cnt=collections.Counter(l for l in labs if l)
            if sum(cnt.values())==len(ch)-1 and max(cnt.values())>=2: out[j]+=1; print(j,i,'| ANS', a['answer'][:50]); continue
        if ans is None: continue
        cnt=collections.Counter(labs)
        if cnt[ans]==1 and any(v>=2 for k,v in cnt.items() if k!=ans): out[j]+=1; print(j,i,'| ANS', a['answer'][:50])
print(dict(out)); print('total',sum(out.values()))
