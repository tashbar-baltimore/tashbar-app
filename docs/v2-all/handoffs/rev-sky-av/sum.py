import sys,json
for f in sys.argv[1:]:
  L=open(f+'.log').read().splitlines()
  a=[l for l in L if l.startswith('AUDIO ')]; j=[l for l in L if l.startswith('{')]
  print('=====',f)
  if j:
    d=json.loads(j[-1]); print({k:d.get(k) for k in ['secs','right','wrong','end','errs','pause','fps','manual','retaps']})
    s=d.get('sound') or {}; print('sound', {k:s.get(k) for k in ['running','plays','loops','judgedWithSoundSameFrame']})
  if a:
    A=json.loads(a[-1][6:]); print('states',A['states'],'fails',A['fails'],'rmsMed',A['rmsMed'],'quiet',A['quietShare'])
    for k,v in A['events'].items(): print('  ',k,v)
  P=json.load(open(f+'.json')); lv=P['lvl']; print('peak>=1:',sum(1 for x in lv if x[2]>=1),'of',len(lv),'max',max(x[2] for x in lv))
  if not j: print('\n'.join(L[-5:]))
