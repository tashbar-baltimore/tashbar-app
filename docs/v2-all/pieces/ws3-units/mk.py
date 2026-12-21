"""Level 3 Word Study (seat WS3): emits v2/app/g3-words/wsN.js from the unit files here, or (with no argument) only checks them.
Run: python3 docs/v2-all/pieces/ws3-units/mk.py [emit]"""
import json, os, sys, glob, re, subprocess
H = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.abspath(os.path.join(H, '../../../..'))
U = {}
for f in sorted(glob.glob(os.path.join(H, 'u[0-9]*.py'))):
    g = {}; exec(open(f).read(), g); U.update(g['U'])
g = {}; exec(open(os.path.join(H, 'retry.py')).read(), g)
for n, lines in g['RT'].items():
    assert len(lines) == len(U[n]['groups']), n
    for gr, t in zip(U[n]['groups'], lines): gr['reTry'] = t
g = {}; exec(open(os.path.join(H, 'place.py')).read(), g); GROW, WRITE = g['GROW'], g['WRITE']   # where each delivered scene's pieces go
prog = json.load(open(os.path.join(REPO, 'docs/v2-all/program/program.json')))
rows = {r['code']: r for r in prog['subjects'][0]['grades']['3']}
out = {}
PAGE = '''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Level 3 Word Study · Unit %d · %s</title>
<link rel="stylesheet" href="../stage/stage.css"><link rel="stylesheet" href="../stage/pv.css">
</head><body>
<div id="app"></div>
<script src="../stage/stage.js"></script><script src="../stage/pv.js"></script>
<script src="../games/half.js"></script><script src="../g2-words/ws-unit.js"></script><script src="ws%d.js"></script>
</body></html>
'''
for n, u in sorted(U.items()):
    r = rows['WS.G3.U%02d' % n]
    d = dict(id='g3-ws%d' % n, code=r['code']); d.update(u)
    # every Level 3 scene keeps its middle clear for the tiles (order WS3-1): he writes on the middle, sorts onto the lower band
    G = len(u['groups']); w = 84 / G
    d['scene'] = dict(u['scene'], at=WRITE.get(n, {'x': 50, 'y': 46, 'w': 44}), places=[{'x': round(8 + (i + 0.5) * w, 1), 'y': 64, 'w': round(w - 2, 1), 'h': 30} for i in range(G)])
    size, at = GROW[n]
    d['scene']['grows'] = dict(u['scene']['grows'], size=size, n=len(at), at=at, path=[[6, 12], [94, 12], 0])
    words = [w for g in u['groups'] for w in g['words']]
    assert sorted(words) == sorted(r['words'].split()), (n, words)
    assert u['skill'] == r['ican'], n
    out[n] = d
js = os.path.join(H, 'check.js')
p = subprocess.run(['node', js], input=json.dumps(out), capture_output=True, text=True)
print(p.stdout.strip() or 'ok', p.stderr.strip()[-800:])
if p.returncode: sys.exit(1)
if len(sys.argv) > 1 and sys.argv[1] == 'emit':
    D = os.path.join(REPO, 'v2/app/g3-words'); os.makedirs(D, exist_ok=True)
    for n, d in out.items():
        r = rows[d['code']]
        head = '/* v2/app/g3-words/ws%d.js: Level 3 Word Study, Unit %d (%s).\n   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.\n   Builds on: %s. Engine: ws-unit.js. Code: %s. */\n' % (n, n, r['skill'], d['builds'], d['code'])
        d = {k: v for k, v in d.items() if k not in ('code', 'act')}
        open(os.path.join(D, 'ws%d.js' % n), 'w').write(head + 'WSU(' + json.dumps(d, indent=0, ensure_ascii=False) + ');\n')
        open(os.path.join(D, 'ws%d.html' % n), 'w').write(PAGE % (n, r['skill'], n))
    print('emitted', len(out))
