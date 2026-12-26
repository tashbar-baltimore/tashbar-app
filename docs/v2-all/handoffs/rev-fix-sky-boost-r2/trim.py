import sys,re
for f in sys.argv[1:]:
    L=open(f).read().split('\n'); o=[]; skip=False
    for l in L:
        if l.startswith('  await play('): continue
        if l.startswith('  /* G6:'): skip=True
        if skip and l.startswith('  return out;'): skip=False
        if not skip: o.append(l)
    open(f.replace('.js','-b.js'),'w').write('\n'.join(o)); print(f,len(L),len(o))
