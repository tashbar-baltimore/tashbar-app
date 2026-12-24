# Snowline sound check (1G, 2026-12-17): read gates that sound like the word, rhyme decoys that rhyme, keys that do not.
# Needs: pip install cmudict. Run: node -e "<dump SNOW_WS items as [level, kind, ...] JSON lines>" > items.jsonl; python3 snow-sound.py items.jsonl
# "KEY NO RHYME" on a word missing from the dictionary (sunnier, dismount) is noise: say it aloud.
import json,sys,cmudict
D=cmudict.dict()
def pr(w): return [tuple(p) for p in D.get(w.lower(),[])]
def rime(p):
    # from last stressed vowel to end
    idx=[i for i,s in enumerate(p) if s[-1] in '12']
    i=idx[-1] if idx else max([i for i,s in enumerate(p) if s[-1].isdigit()] or [0])
    return tuple(s.rstrip('012') for s in p[i:])
bad=[];nod=set()
for l in open(sys.argv[1]):
    x=json.loads(l); lv,k=x[0],x[1]
    if k=='read':
        key,gates=x[2],x[3:]
        for g in gates:
            if not pr(g): nod.add(g)
            if set(pr(key))&set(pr(g)): bad.append(('SAME SOUND',lv,key,g))
        if not pr(key): nod.add(key)
    if k=='rhyme':
        t,key,dec=x[2],x[3],x[4:]
        rt={rime(p) for p in pr(t)}
        if pr(key) and not ({rime(p) for p in pr(key)}&rt): bad.append(('KEY NO RHYME',lv,t,key))
        for d in dec:
            if {rime(p) for p in pr(d)}&rt: bad.append(('DECOY RHYMES',lv,t,d))
            if not pr(d): nod.add(d)
for b in bad: print(*b)
print('not in dictionary:',' '.join(sorted(nod)))
