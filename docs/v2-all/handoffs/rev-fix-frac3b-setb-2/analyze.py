import sys,json,re
tot={'sets':0,'exact_rep':0,'dup_in_set':0,'first_from_prev':0,'halves_over2':0,'kind_swap_prev':0,'shown':0}
for fn in sys.argv[1:]:
  for line in open(fn,errors='ignore'):
    if not line.startswith('REC'): continue
    w,js=line[4:].split(' ',1); rec=json.loads(js); sets=[];cur=None
    for r in rec:
      m=re.match(r'On your own · (\d+) of',r['head']); n=int(m.group(1))
      if n==1 and (cur is None or cur['last']!=1): cur={'q':{},'last':1}; sets.append(cur)
      cur['last']=n
      t=re.search(r'(\d+)/(\d+)/(\d+)',r['short']) 
      if r['short'].startswith('same'): continue
      if not t: continue
      trip=t.group(0); kind=r['short'].split()[0]
      if n in cur['q']: kind='same'   # the cover step of a 'same' question was recorded first; mark it
      cur['q'][n]=(kind,trip); tot['shown']+=1 if r.get('shown') else 0
    # fix: the same-share item is the n that has a following 'same' record; detect by say text
    out=[]
    for si,s in enumerate(sets):
      qs=[s['q'][k] for k in sorted(s['q'])]; out.append(' '.join(k[0]+':'+k[1] for k in qs)); tot['sets']+=1
      trips=[q[1] for q in qs]
      if len(set(trips))<len(trips): tot['dup_in_set']+=1
      if sum(1 for q in trips if q.split('/')[1]=='2')>2: tot['halves_over2']+=1
      if si:
        earlier=set(q for e in sets[:si] for q in [e['q'][k] for k in e['q']])
        tot['exact_rep']+=sum(1 for q in qs if q in earlier)
        prev=[sets[si-1]['q'][k] for k in sorted(sets[si-1]['q'])]
        if qs and qs[0][1] in [p[1] for p in prev[-2:]]: tot['first_from_prev']+=1
        tot['kind_swap_prev']+=sum(1 for q in qs if q[1] in [p[1] for p in prev])
    print(fn.split('/')[-1],w,'|| '.join(out))
print(json.dumps(tot))
