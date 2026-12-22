#!/usr/bin/env python3
"""GR-BUILD (CORE-28): wire a new Grammar Level 5 lesson g5-N into the one spot.
Usage: python3 docs/v2-all/program/gr5-wire.py N "Skill title" PRODUCT
- writes v2/app/grammar/g5-N.html (same page as every grammar lesson),
- adds { page: 'grammar/g5-N', minPaid: 27, product: PRODUCT } to v2/tests/g2-math-pv.js after the nearest lower g5 entry,
- sets the program.json row (its code is read from the lesson file) to lesson '/grammar/g5-N.html'.
Then run python3 docs/v2-all/program/mk.py."""
import json, os, re, sys
R = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.abspath(os.path.join(R, '..', '..', '..'))
n, title, product = int(sys.argv[1]), sys.argv[2], int(sys.argv[3])
G = os.path.join(REPO, 'v2/app/grammar')
src = open(os.path.join(G, 'g5-%d.js' % n)).read()
code = re.search(r"code: '([A-Z]+\.L05\.\d+)'", src).group(1)
open(os.path.join(G, 'g5-%d.html' % n), 'w').write('''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Level 5 Grammar · Lesson %d · %s</title>
<link rel="stylesheet" href="../stage/stage.css"><link rel="stylesheet" href="../stage/pv.css">
</head><body>
<div id="app"></div>
<script src="../stage/stage.js"></script><script src="../stage/pv.js"></script><script src="gr-unit.js"></script><script src="g5-%d.js"></script>
</body></html>
''' % (n, title, n))
tp = os.path.join(REPO, 'v2/tests/g2-math-pv.js'); t = open(tp).read()
me = "{ page: 'grammar/g5-%d'," % n
if me not in t:
    have = sorted(int(x) for x in re.findall(r"\{ page: 'grammar/g5-(\d+)'", t))
    lower = [x for x in have if x < n]
    anchor = re.search(r"\{ page: 'grammar/g5-%d'[^}]*\}" % (lower[-1] if lower else have[0]), t)
    ins = "{ page: 'grammar/g5-%d', minPaid: 27, product: %d }" % (n, product)
    t = t[:anchor.end()] + ', ' + ins + t[anchor.end():] if lower else t[:anchor.start()] + ins + ', ' + t[anchor.start():]
    open(tp, 'w').write(t)
pp = os.path.join(R, 'program.json'); raw = open(pp).read()
m = re.search(r'("lesson": ")([^"]*)(",\s*"source": "[^"]*",\s*"code": "%s")' % re.escape(code), raw)
if not m: sys.exit('program.json row for %s not found in the expected shape' % code)
raw = raw[:m.start()] + m.group(1) + '/grammar/g5-%d.html' % n + m.group(3) + raw[m.end():]
json.loads(raw); open(pp, 'w').write(raw)
print('wired g5-%d (%s): page, test list, program.json' % (n, code))
