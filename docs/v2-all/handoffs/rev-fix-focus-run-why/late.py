# LATE probe: makes the test read the card late, as a slow runner does. Run on a copy of v2/tests/focus-run.js (old or patched):
#   python3 late.py v2/tests/_frw_X.js ; LATE=3500 bash lane.sh --run ~/job v2/tests/_frw_X.js
import sys;p=sys.argv[1];s=open(p).read()
k="        const r2 = await pg.evaluate("
assert s.count(k)==1
s=s.replace(k,"        await pg.waitForTimeout(+(process.env.LATE||0));\n"+k);open(p,'w').write(s)
