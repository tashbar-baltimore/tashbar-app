#!/usr/bin/env python3
"""KEEP VALID PASSES ON UNCHANGED BUILDS (MONDAY board, 2026-12-22).
A pass (rules check in audit.json, robot play in play.json) counts only for the lesson files it was run on. For each lesson this finds
the commit where its current audit result first appeared and the commit of its play result, and compares the lesson's own files
(v2/app/<dir>/<name>.*) at that commit with the files now. Same files: the pass is kept. Changed files: the pass is STALE and the
ledger says VERIFY (run the check again). Shared stage changes (v2/app/stage/) are not counted here: whoever changes the shared stage
re-runs the rules check and the play test on every lesson it touches (MONDAY.md, rule 4).
Writes docs/v2-all/program/passes.json. Run: python3 docs/v2-all/program/passes.py   (about 30 s; ledger.js reads the result)"""
import json, os, subprocess
R = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.abspath(os.path.join(R, '..', '..', '..'))
AUD = 'docs/v2-all/program/audit.json'; PLAY = 'docs/v2-all/program/play.json'
git = lambda *a: subprocess.run(['git', '-C', REPO] + list(a), capture_output=True, text=True).stdout

def path_of(key):   # audit/play key -> lesson path inside v2/app (mk.py drops 'g2-math/' from Grade 2 math keys)
    return key if '/' in key else 'g2-math/' + key

TREE = {}   # the lesson files from git (HEAD), not the disk: a sparse checkout has no v2/app files and would list none (MON-LOOK 12-22)
for f in git('ls-tree', '-r', '--name-only', 'HEAD', '--', 'v2/app').split('\n'):
    if f: TREE.setdefault(os.path.dirname(f), []).append(f)
def own_files(p):
    d, n = os.path.split(p)
    return sorted(f for f in TREE.get('v2/app/' + d, []) if os.path.basename(f).split('.')[0] == n)

# when did each lesson's current audit result first appear?
commits = git('log', '--reverse', '--date-order', '--format=%H', '--', AUD).split()   # a re-run that changes any part of the result (its words too) restamps it
since, sig = {}, {}
cat = subprocess.Popen(['git', '-C', REPO, 'cat-file', '--batch'], stdin=subprocess.PIPE, stdout=subprocess.PIPE)
def show(spec):
    cat.stdin.write((spec + '\n').encode()); cat.stdin.flush()
    head = cat.stdout.readline().decode().split()
    if len(head) < 3 or head[1] == 'missing': return None
    body = cat.stdout.read(int(head[2])); cat.stdout.read(1); return body
for c in commits:
    b = show(c + ':' + AUD)
    if b is None: continue
    try: a = json.loads(b)
    except Exception: continue
    for k, v in a.items():
        s = json.dumps(v, sort_keys=True)
        if sig.get(k) != s: sig[k] = s; since[k] = c

def blob(spec):
    cat.stdin.write((spec + '\n').encode()); cat.stdin.flush()   # batch mode prints the body too; read and drop it
    head = cat.stdout.readline().decode().split()
    if len(head) < 3 or head[1] == 'missing': return None
    cat.stdout.read(int(head[2])); cat.stdout.read(1); return head[0]

def fresh(commit, files):
    if not commit or not files: return None
    changed = [f for f in files if blob(commit + ':' + f) != blob('HEAD:' + f)]
    return changed

aud = json.load(open(os.path.join(REPO, AUD))); play = json.load(open(os.path.join(REPO, PLAY))).get('pages', {})
out = {}
for k in sorted(set(aud) | set(play)):
    p = path_of(k); files = own_files(p); o = {'files': files}
    if k in aud:
        ch = fresh(since.get(k), files)
        o['rules'] = {'ok': bool(aud[k].get('ok')), 'at': (since.get(k) or '')[:9], 'stale': ch if ch else []}
    if k in play:
        pc = play[k].get('commit', '')
        full = git('rev-parse', '--verify', '-q', pc + '^{commit}').strip() if pc else ''
        ch = fresh(full, files) if full else None
        o['play'] = {'both': bool(play[k].get('both')), 'at': pc, 'stale': ch if ch else ([] if full else ['pass commit not in history'])}
    out[k] = o
# person looks (looks.json, look.js): the newest look of each lesson; it counts only while the lesson's own files match its commit
try: looks = json.load(open(os.path.join(R, 'looks.json'))).get('looks', [])
except Exception: looks = []
ok_look = json.loads(subprocess.run(['node', '-e', 'const L=require(process.argv[1]);process.stdout.write(JSON.stringify(L.load().looks.map(x=>L.problems(x))))', os.path.join(R, 'look.js')], capture_output=True, text=True).stdout or '[]') if looks else []
for i, x in enumerate(looks):
    k = x.get('lesson', '').replace('g2-math/', '', 1) if x.get('lesson', '').startswith('g2-math/') else x.get('lesson', '')
    if k not in out: continue
    c = x.get('commit', ''); full = git('rev-parse', '--verify', '-q', c + '^{commit}').strip() if c else ''
    ch = fresh(full, out[k]['files']) if full else None
    out[k]['look'] = {'at': c, 'ok': not (ok_look[i] if i < len(ok_look) else ['not checked']), 'why': '; '.join(ok_look[i]) if i < len(ok_look) else 'not checked',
                      'reviewer': x.get('reviewer', ''), 'stale': ch if ch else ([] if full else ['look commit not in history'])}
cat.stdin.close()
json.dump(out, open(os.path.join(R, 'passes.json'), 'w'), indent=0, sort_keys=True)
st = lambda x: sum(1 for o in out.values() if o.get(x) and o[x]['stale'])
print('passes.json: %d lessons; rules passes stale %d, play passes stale %d, person looks %d (stale %d) (their files changed after the pass)' % (len(out), st('rules'), st('play'), sum(1 for o in out.values() if o.get('look')), st('look')))
