# Independent mock-only probe of adapter.js truth/threshold handling (REV-SPEECH-TRUTH). No audio, no model, no real data.
import csv, io, json, os, random, re, shutil, subprocess, sys
D = sys.argv[1]; K = '/tmp/claude-0/s/410353458362/scratchpad/sp/kriah-site/tools/speech-bench'
SPLIT = json.load(open(D + '/split.json')); CAL = set(SPLIT['pairs']['calibration'])
res = []
def run(phones='MOCK-V3.jsonl', cal='MOCK-V1.jsonl,MOCK-V2.jsonl', truth=None, split='split.json', extra=()):
    truth = truth or [D + '/t1/actual-truth.csv', D + '/t2/actual-truth.csv', D + '/t3/actual-truth.csv']
    a = ['node', 'adapter.js', '--phones', D + '/' + phones, '--out', D + '/p.csv', '--split', D + '/' + split,
         '--calibrate-from', ','.join(D + '/' + c for c in cal.split(',')), '--truth', ','.join(truth)] + list(extra)
    p = subprocess.run(a, cwd=K, capture_output=True, text=True); return p.returncode, p.stdout + p.stderr
def lines(o):
    tau = re.search(r'tau (\S+)', o); g = lambda k: (re.search(k + r'.*', o) or [''])[0]
    return {'tau': tau and tau.group(1), 'fit': g('fit '), 'calho': g('calibration speakers x held-out'), 'hocal': g('held-out speaker MOCK-V3 x calibration'), 'head': g('HEADLINE')}
def rtruth(p): return list(csv.DictReader(open(p, encoding='utf-8')))
def wtruth(rows, p, raw=None):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    if raw is not None: open(p, 'w', encoding='utf-8', newline='').write(raw); return p
    w = csv.DictWriter(open(p, 'w', encoding='utf-8', newline=''), fieldnames=['speaker', 'id', 'havara', 'actual_label', 'mock'], lineterminator='\n'); w.writeheader(); w.writerows(rows); return p
def rph(f): return [json.loads(l) for l in open(D + '/' + f) if l.strip()]
def wph(rows, f): open(D + '/' + f, 'w').write('\n'.join(json.dumps(r, ensure_ascii=False) for r in rows) + '\n'); return f
def check(name, ok, detail=''): res.append((ok, name, detail)); print(('ok   ' if ok else 'FAIL ') + name + (' | ' + detail if detail else ''))
T = lambda v: D + '/t%d/actual-truth.csv' % v
rc, base = run(); B = lines(base); print(base)
check('baseline runs, tau from calibration only', rc == 0 and B['tau'] not in (None, 'NONE:'), B['tau'])
pair = lambda i: i[:3]
# --- 1 leakage: held-out speaker truth flipped everywhere -> tau/fit/cal lines byte-identical
flip = {'RIGHT': 'NOT_YET', 'NOT_YET': 'RIGHT', 'NO_EVIDENCE': 'RIGHT', 'UNRESOLVED': 'NO_EVIDENCE', 'AMBIGUOUS': 'RIGHT'}
t3 = rtruth(T(3)); x = wtruth([dict(r, actual_label=flip[r['actual_label']]) for r in t3], D + '/x3/actual-truth.csv')
rc, o = run(truth=[T(1), T(2), x]); L = lines(o)
check('L1 held-out truth all flipped: tau, fit and cal x held-out unchanged', rc == 0 and (L['tau'], L['fit'], L['calho']) == (B['tau'], B['fit'], B['calho']), L['tau'])
check('L1b ... and the HEADLINE does change (truth is really read)', L['head'] != B['head'], L['head'][:90])
# --- 2 leakage: held-out speaker phones scrambled
ph = rph('MOCK-V3.jsonl'); random.seed(5)
for r in ph:
    if r['tokens']: r['probs'] = [round(random.uniform(.31, .99), 3) for _ in r['tokens']]
wph(ph, 'MOCK-V3s.jsonl'); rc, o = run(phones='MOCK-V3s.jsonl'); L = lines(o)
check('L2 held-out phones changed: tau and fit unchanged', rc == 0 and (L['tau'], L['fit']) == (B['tau'], B['fit']), L['tau'])
# --- 3 leakage: calibration speakers' truth changed on HELD-OUT pairs only -> tau and fit unchanged
xs = []
for v in (1, 2):
    xs.append(wtruth([dict(r, actual_label=flip[r['actual_label']]) if pair(r['id']) not in CAL else r for r in rtruth(T(v))], D + '/c%dh/actual-truth.csv' % v))
rc, o = run(truth=xs + [T(3)]); L = lines(o)
check('L3 calibration speakers truth flipped on held-out pairs: tau and fit unchanged', rc == 0 and (L['tau'], L['fit']) == (B['tau'], B['fit']), L['tau'])
# --- 4 calibration phones changed on held-out pairs only -> tau unchanged
for v in (1, 2):
    ph = rph('MOCK-V%d.jsonl' % v)
    for r in ph:
        if pair(r['id']) not in CAL and r['tokens']: r['probs'] = [0.31] * len(r['tokens'])
    wph(ph, 'MOCK-V%dh.jsonl' % v)
rc, o = run(cal='MOCK-V1h.jsonl,MOCK-V2h.jsonl'); L = lines(o)
check('L4 calibration phones weakened on held-out pairs: tau and fit unchanged', rc == 0 and (L['tau'], L['fit']) == (B['tau'], B['fit']), L['tau'])
# --- 5 calibration truth on calibration pairs IS used (not the plan): flip -> fit line changes
xs = [wtruth([dict(r, actual_label=flip[r['actual_label']]) if pair(r['id']) in CAL else r for r in rtruth(T(v))], D + '/c%dc/actual-truth.csv' % v) for v in (1, 2)]
rc, o = run(truth=xs + [T(3)]); L = lines(o)
check('L5 calibration truth on calibration pairs flipped: calibration reacts (fit or tau changes / no point)', L != B and (L['fit'] != B['fit'] or L['tau'] != B['tau']), (L['tau'] or '') + ' ' + L['fit'][:80])
# --- 6 held-out actual errors: a held-out-pair clip the model hears as the target (high conf), truth NOT_YET -> false green counted
ph = rph('MOCK-V3.jsonl'); t3 = rtruth(T(3)); tl = {r['id']: r['actual_label'] for r in t3}
right_ho = [r for r in ph if pair(r['id']) not in CAL and tl[r['id']] == 'RIGHT' and r['tokens'] and min(r['probs']) > .8 and 'ʌ' not in r['tokens'] and r['kind'] == 'clear']
tgt = right_ho[0]['id']; print('target clip', tgt)
x = wtruth([dict(r, actual_label='NOT_YET') if r['id'] == tgt else r for r in t3], D + '/e3/actual-truth.csv')
rc, o = run(truth=[T(1), T(2), x]); L = lines(o)
fg = lambda s: int(re.search(r'false green (\d+)', s).group(1)); fr = lambda s: int(re.search(r'false red (\d+)', s).group(1))
check('E1 planned/heard RIGHT but actually misread (truth NOT_YET): HEADLINE false green +1', rc == 0 and fg(L['head']) == fg(B['head']) + 1, L['head'][:110])
# planned NOT_YET actually read right: model detects NOT_YET at high conf, truth RIGHT -> false red +1
ny = [r for r in ph if pair(r['id']) not in CAL and tl[r['id']] == 'NOT_YET']
import subprocess as sp
pc = {row['id']: row['prediction'] for row in csv.DictReader(open(D + '/p.csv'))}
rc, o = run(); pc = {row['id']: row['prediction'] for row in csv.DictReader(open(D + '/p.csv'))}
ny = [r['id'] for r in ny if pc[r['id']] == 'NOT_YET']
x = wtruth([dict(r, actual_label='RIGHT') if r['id'] == ny[0] else r for r in t3], D + '/e4/actual-truth.csv')
rc, o = run(truth=[T(1), T(2), x]); L = lines(o)
check('E2 model says NOT_YET, adjudicated truth RIGHT: HEADLINE false red +1', rc == 0 and fr(L['head']) == fr(B['head']) + 1, ny[0] + ' ' + L['head'][:100])
# NO_EVIDENCE vs UNRESOLVED kept apart
x = wtruth([dict(r, actual_label='UNRESOLVED') if r['id'] == tgt else r for r in t3], D + '/e5/actual-truth.csv')
rc, o = run(truth=[T(1), T(2), x]); L = lines(o)
check('E3 an UNRESOLVED clip is scored in no cell and counted apart', rc == 0 and 'unresolved %d' % (int(re.search(r'unresolved (\d+)', B['head']).group(1)) + 1) in L['head'] and re.search(r'no-evidence to grown-up \d+/(\d+)', L['head']).group(1) == re.search(r'no-evidence to grown-up \d+/(\d+)', B['head']).group(1), L['head'][:140])
x = wtruth([dict(r, actual_label='NO_EVIDENCE') if r['id'] == tgt else r for r in t3], D + '/e6/actual-truth.csv')
rc, o = run(truth=[T(1), T(2), x]); L = lines(o)
check('E4 actually silent but model reads it RIGHT: no-evidence total +1, to grown-up not +1 (shown as a miss)', rc == 0 and L['head'] != B['head'], L['head'][:140])
# --- abstention: calibration phones confidently wrong everywhere -> no operating point, every prediction UNCERTAIN
for v in (1, 2):
    ph = rph('MOCK-V%d.jsonl' % v)
    for r in ph:
        if r['tokens']: r['tokens'] = ['m', 'a']; r['probs'] = [.99, .99]; r['speech'] = .9
    wph(ph, 'MOCK-V%dw.jsonl' % v)
rc, o = run(cal='MOCK-V1w.jsonl,MOCK-V2w.jsonl'); preds = [row['prediction'] for row in csv.DictReader(open(D + '/p.csv'))]
check('A1 no safe threshold on calibration: tau NONE, all 100 held-out predictions UNCERTAIN', rc == 0 and 'NONE' in o and set(preds) == {'UNCERTAIN'} and len(preds) == 100, o.split('\n')[0][:160])
# calibration speakers mostly not heard (<80%)
for v in (1, 2):
    ph = rph('MOCK-V%d.jsonl' % v); wph(ph[:50], 'MOCK-V%dcut.jsonl' % v)
rc, o = run(cal='MOCK-V1cut.jsonl,MOCK-V2cut.jsonl'); preds = [row['prediction'] for row in csv.DictReader(open(D + '/p.csv'))] if rc == 0 else []
check('A2 calibration half mostly unheard: no operating point (or refused), never a tau', ('NONE' in o and set(preds) == {'UNCERTAIN'}) or 'REFUSED' in o, o.split('\n')[0][:160])
# --- strict truth matching: each must be REFUSED
raw = open(T(3), encoding='utf-8').read()
bad = {
 'BOM at start': '\ufeff' + raw, 'lower-case label': raw.replace('"RIGHT"', '"right"', 1),
 'label with a space': raw.replace('"RIGHT"', '" RIGHT"', 1), 'speaker other case': raw.replace('MOCK-V3', 'mock-v3'), 'speaker MOCK-V03': raw.replace('MOCK-V3', 'MOCK-V03'),
 'mock True': raw.replace('"true"', '"True"'), 'mock flag false on mock phones': raw.replace('"true"', '"false"').replace('MOCK-V3', 'V3'),
 'extra column': raw.replace('mock\n', 'mock,note\n', 1).replace('"true"\n', '"true","x"\n'), 'columns reordered': raw.replace('speaker,id,havara,actual_label,mock', 'id,speaker,havara,actual_label,mock', 1),
 'id lower case': raw.replace('P01-A', 'p01-a', 1), 'one row dropped': '\n'.join(raw.split('\n')[:-2]) + '\n', 'one row twice': raw + raw.split('\n')[1] + '\n',
 'unknown clip added': raw + '"MOCK-V3","P99-A","yeshivish","RIGHT","true"\n', 'havara litvish': raw.replace('yeshivish', 'litvish'), 'one row other havara': raw.replace('yeshivish', 'litvish', 1),
 'label UNCERTAIN': raw.replace('"RIGHT"', '"UNCERTAIN"', 1), 'empty label': raw.replace('"RIGHT"', '""', 1), 'mock flag empty': raw.replace('"true"', '""', 1), 'header only': raw.split('\n')[0] + '\n', 'a real code V3 on mock phones': raw.replace('MOCK-V3', 'V3'),
 'speaker a name': raw.replace('MOCK-V3', 'Moshe'),
}
for k, v in bad.items():
    p = wtruth(None, D + '/bad/%s/actual-truth.csv' % re.sub(r'\W', '_', k), raw=v)
    rc, o = run(truth=[T(1), T(2), p]); check('S refuse truth with ' + k, rc != 0 and 'REFUSED' in o, o.strip().split('\n')[-1][:130])
p = wtruth(None, D + '/bad/crlf/actual-truth.csv', raw=raw.replace('\n', '\r\n')); rc, o = run(truth=[T(1), T(2), p]); print('info: CRLF ->', 'accepted, same headline' if rc == 0 and lines(o)['head'] == B['head'] else o.strip().split('\n')[-1][:120])
# trailing spaces in mock column / quoted fields are allowed? record what happens
p = wtruth(None, D + '/bad/quoted/actual-truth.csv', raw='\n'.join(','.join('"%s"' % c for c in l.split(',')) if l else l for l in raw.split('\n')))
rc, o = run(truth=[T(1), T(2), p]); print('info: fully quoted CSV ->', 'accepted, same headline' if rc == 0 and lines(o)['head'] == B['head'] else o.strip().split('\n')[-1][:120])
# --- split integrity (frozen SPLIT.json): a post-hoc split
s = json.load(open(D + '/split.json')); s['pairs']['calibration'], s['pairs']['heldout'] = s['pairs']['heldout'], s['pairs']['calibration']; json.dump(s, open(D + '/swap.json', 'w'))
rc, o = run(split='swap.json'); L = lines(o)
check('P1 a SPLIT whose pairs differ from the frozen docs SPLIT.json is refused', rc != 0, 'rc=%d tau %s vs frozen %s' % (rc, L['tau'], B['tau']))
s = json.load(open(D + '/split.json')); s['speakers']['calibration'] = ['MOCK-V1', 'MOCK-V2']; s['speakers']['heldout'] = ['MOCK-V3']
print('\nSUMMARY', sum(1 for r in res if r[0]), 'ok', sum(1 for r in res if not r[0]), 'fail')
