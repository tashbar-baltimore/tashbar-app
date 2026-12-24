import os,sys
from PIL import Image
for d in sys.argv[1:]:
  fs=[f for f in sorted(os.listdir(d)) if f.startswith('lesson-1366') and 'zz' not in f]
  hs=[Image.open(os.path.join(d,f)).height for f in fs]
  over=[(f.split('-',3)[3][:-4],h) for f,h in zip(fs,hs) if h>800]
  ids=sorted(set(o[0] for o in over))
  print(os.path.basename(d), len(over),'of',len(fs),'shots over 800px; max',max(hs),'; screens:',' '.join(ids))
