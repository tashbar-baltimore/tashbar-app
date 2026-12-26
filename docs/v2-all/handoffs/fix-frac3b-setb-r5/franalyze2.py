import json,sys
from fractions import Fraction as F
D=json.load(open(sys.argv[1]))
def kind(e): return 'same' if e.get('then') else (e['short'] or '').split(' ')[0]
def key(e): return kind(e)+' '+'/'.join(map(str,e['pair']))
def val(e): return F(e['pair'][0],e['pair'][1])
def ans(e): p=e['pair']; return (p[0]*p[2]//p[1],p[2])   # what he shades / names: n of d
tot={}
def c(k,n=1): tot[k]=tot.get(k,0)+n
for L in D:
    lg=L['log']; errs=L['errs']
    sets={s:[e for e in lg if e.get('set')==s and e.get('pair')] for s in (1,2,3)}
    i33=[i for i,e in enumerate(lg) if e.get('btn')=='Learn it again'][0]; i3=[i for i,e in enumerate(lg) if e.get('set')==3][0]
    ret=[e for e in lg[i33:i3] if 'mode' in e and e.get('pair')]+[dict(e,pair=[1,2,6],short='who 1/2/6') for e in lg[i33:i3] if e.get('id')=='we2' and not e.get('pair')]
    lastRet=[e for e in lg[i33:i3] if 'mode' in e][-1]
    shownAll=set(key(e) for e in lg if e.get('mode') and e['mode']!='check' and e.get('pair'))
    A,B,C=sets[1],sets[2],sets[3]
    for nm,S in (('A',A),('B',B),('C',C)):
        c(nm+' sets'); ks=[key(e) for e in S]; vs=[val(e) for e in S]; an=[ans(e) for e in S]
        if len(set(e['pair'][0:3].__repr__() for e in S))<len(S): c(nm+' same fact twice in set')
        c(nm+' same SHARE (value) twice in set', 1 if len(set(vs))<len(vs) else 0)
        c(nm+' same ANSWER (n of d) twice in set', 1 if len(set(an))<len(an) else 0)
        c(nm+' halves>2 (value 1/2)', 1 if sum(v==F(1,2) for v in vs)>2 else 0)
        c(nm+' questions walked through before (lesson)', sum(k in shownAll for k in ks))
    c('B repeats a question of A', sum(key(e) in [key(x) for x in A] for e in B))
    c('B opens with a share of A\'s last question', 1 if val(B[0])==val(A[-1]) else 0)
    c('C repeats a question of A or B', sum(key(e) in [key(x) for x in A+B] for e in C))
    rk=[key(e) for e in ret]; rv=[val(e) for e in ret]; ra=[ans(e) for e in ret]
    c('C questions identical to a reteach question', sum(key(e) in rk for e in C))
    c('C questions with a share taught in the reteach', sum(val(e) in rv for e in C))
    c('C questions with an answer shown in the reteach', sum(ans(e) in ra for e in C))
    c('C Q1 identical to a reteach question', 1 if key(C[0]) in rk else 0)
    c('C Q1 share = the reteach\'s last share', 1 if lastRet.get('pair') and val(C[0])==val(lastRet) else 0)
    c('C Q1 or Q2 share taught in reteach', 1 if (val(C[0]) in rv or val(C[1]) in rv) else 0)
    c('errors', len(errs))
    print(L['load'],L['vw'],'A',[key(e) for e in A],'\n   B',[key(e) for e in B],'\n   RT',rk,'\n   C',[key(e) for e in C])
print(json.dumps(tot,indent=0))
