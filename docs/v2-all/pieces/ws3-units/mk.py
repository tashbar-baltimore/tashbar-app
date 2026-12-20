"""Level 3 Word Study (seat WS3): emits v2/app/g3-words/wsN.js from the unit files here, or (with no argument) only checks them.
Run: python3 docs/v2-all/pieces/ws3-units/mk.py [emit]"""
import json, os, sys, glob, re, subprocess
H = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.abspath(os.path.join(H, '../../../..'))
U = {}
for f in sorted(glob.glob(os.path.join(H, 'u*.py'))):
    g = {}; exec(open(f).read(), g); U.update(g['U'])
prog = json.load(open(os.path.join(REPO, 'docs/v2-all/program/program.json')))
rows = {r['code']: r for r in prog['subjects'][0]['grades']['3']}
out = {}
for n, u in sorted(U.items()):
    r = rows['WS.G3.U%02d' % n]
    d = dict(id='g3-ws%d' % n, code=r['code']); d.update(u)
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
        open(os.path.join(D, 'ws%d.js' % n), 'w').write(head + 'WSU(' + json.dumps(d, indent=0, ensure_ascii=False) + ');\n')
    print('emitted', len(out))
