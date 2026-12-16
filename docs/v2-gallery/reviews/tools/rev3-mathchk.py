import json, re, collections, sys
W = {w:i for i,w in enumerate('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split())}
for i,w in enumerate('twenty thirty forty fifty sixty seventy eighty ninety'.split()): W[w]=20+10*i
def words2n(s):
    tot=0; cur=0
    for t in re.split(r'[ ,\-]+', s.strip()):
        if not t: continue
        if t in W: cur+=W[t]
        elif t=='hundred': cur*=100
        elif t in ('thousand','million','billion'): tot+=cur*{'thousand':10**3,'million':10**6,'billion':10**9}[t]; cur=0
        else: raise ValueError(t)
    return tot+cur
num=lambda s: int(s.replace(',','').replace('About ','').strip())
def ev(s):
    s=s.replace('<sup>','**').replace('</sup>','').replace('×','*').replace('÷','/').replace('−','-').replace('[','(').replace(']',')').replace(',','')
    return eval(s)
bad=[]; stat=collections.defaultdict(collections.Counter); cnt=collections.Counter()
for line in open(sys.argv[1]):
    d=json.loads(line); L=d['L']; k=d['kind']; g=L+' '+d['src']; cnt[L]+=1
    def B(msg): bad.append(g+' '+msg+' :: '+json.dumps(d)[:250])
    if k=='mul2':
        if d['n']!=d['a']*d['b']: B('mul2')
    elif k=='ldiv':
        if d['n']!=d['a']//d['b'] or d['r']!=d['a']%d['b']: B('ldiv')
    elif k=='qr':
        if d['q']!=d['a']//d['b'] or d['r']!=d['a']%d['b'] or d['r']==0: B('qr')
    elif k=='words':
        if words2n(d['showText'])!=d['n'] or len(str(d['n']))!=d['places']: B('words')
    elif k=='pad':
        e=d['showText'].replace('= ?','').strip() if '?' in d['showText'] else None
        if e is None:  # 'Write 10^k as a number'
            m=re.search(r'10<sup>(\d+)</sup>', d['say']); v=10**int(m.group(1))
        else: v=ev(re.sub(r'10(\d+)$', lambda m:'10**'+m.group(1), e) if '<' not in e else e)
        if e and re.search(r'10\d+$',e): v=ev(d['short'])
        if abs(v-d['n'])>1e-9 or d['n']<0 or d['n']!=int(d['n']): B('pad %s'%v)
        stat[L]['pad digits max']=max(stat[L]['pad digits max'], len(str(d['n'])))
    elif k=='expr':
        v=ev(d['short'])
        if v!=d['n'] or d['n']<1 or v!=int(v): B('expr %s'%v)
        # every step integer: check sub-results of / are whole
        for m in re.finditer(r'(\d+) ÷ (\d+)', d['short']):
            if int(m.group(1))%int(m.group(2)): B('expr div not whole')
    elif k=='qr': pass
    elif k=='pick':
        o=d['opts']; r=o[d['right']]
        if len(set(o))!=len(o): B('dup opts')
        sh=d.get('short','')
        if sh.startswith('the '):   # worth
            m=re.match(r'the (\d) in ([\d,]+)', sh); dg=m.group(1); s=m.group(2).replace(',','')
            # red digit index from showText not available: accept if value's digit at that place equals dg
            v=num(r); p=len(str(v))-1; 
            if s[len(s)-1-p]!=dg or v!=int(dg)*10**p: B('worth')
        elif sh.endswith('as a power'):
            n=num(sh.replace(' as a power','')); kk=int(re.search(r'<sup>(\d+)',r).group(1))
            if 10**kk!=n: B('zeros')
        elif sh.startswith('about '):
            a,b=[int(x.replace(',','')) for x in re.findall(r'[\d,]+',sh)]
            import math; e=math.floor(a/100+.5)*100*math.floor(b/10+.5)*10
            if num(r)!=e: B('est')
            # is 'About e' closest to a*b among options?
            if min(o,key=lambda x:abs(num(x)-a*b))!=r: B('est not closest')
        elif ' × ' in sh and d['say'].startswith('Row 2'):
            a,t=[int(x.replace(',','')) for x in re.findall(r'[\d,]+',sh)]
            if num(r)!=a*t: B('row2')
        elif re.match(r'\d+s in \d+',sh):
            b,a=map(int,re.findall(r'\d+',sh)); 
            if int(r)!=a//b: B('fit')
        elif sh.startswith('start of'):
            a,b=[int(x.replace(',','')) for x in re.findall(r'[\d,]+',sh)]; q=a//b
            want='hundreds' if len(str(q))==3 else 'tens' if len(str(q))==2 else 'x'
            if not r.startswith('Over the '+want): B('first %d'%q)
        elif sh.startswith('first in'):
            pass
        elif ' for ' in sh:  # off: 'g for a ÷ b'
            g_,a,b=[int(x) for x in re.findall(r'\d+',sh)]; q=a//b
            want='Too big' if g_>q else 'Too small' if g_<q else 'Just right'
            if not r.startswith(want): B('off')
        elif sh.startswith('check'):
            a,b=[int(x.replace(',','')) for x in re.findall(r'[\d,]+',sh)]; s=int(re.search(r'= (\d+)\?',d['say']).group(1))
            if (r=='Yes')!=(a==b*s): B('chk')
        else: stat[L]['unchecked pick '+sh[:12]]+=1
        stat[L+' '+(sh.split(' ')[0] if not sh.startswith('Row') else 'row2')]['answer '+r if len(o)<=3 and not any(c.isdigit() for c in r) else 'pos%d'%d['right']]+=1
        try:
            vals=[num(x) for x in o]
            if len(vals)==3: stat[L+' middle-check']['%s right is middle'%(sh.split(' ')[0])]+= sorted(vals)[1]==num(r)
            if len(vals)==3: stat[L+' middle-check']['%s total'%(sh.split(' ')[0])]+= 1
        except Exception: pass
    else: stat[L]['kind '+k]+=1
print('items',dict(cnt)); print('BAD',len(bad))
for b in bad[:15]: print(' ',b)
for k,v in sorted(stat.items()): print(k, dict(v))
