#!/usr/bin/env python3
# REV-SPEECH-TRUTH-3 independent probes (session_01JPKZXDSYPw7HZBdZUg2t7c). MADE-UP tokens and sheets only:
# no audio, no model, no provider, no person. Usage: sprobe.py <speech-bench tool dir> <empty work dir>
import json, csv, os, sys, subprocess, shutil, re, hashlib
K, D = sys.argv[1], sys.argv[2]
SPLIT = os.path.join(K, '../../../docs/kriah/royal/speech-kit/SPLIT.json')
def node(*a):
    r = subprocess.run(['node', *a], cwd=K, capture_output=True, text=True)
    return r.returncode, (r.stdout + r.stderr)
def first(out, pat=r'REFUSED[^\n]*|HEADLINE[^\n]*|tau [^\n]*|Error[^\n]*'):
    m = re.search(pat, out); return m.group(0)[:130] if m else out.strip()[:130]
def sha(p): return hashlib.sha256(open(p, 'rb').read()).hexdigest()[:12] if os.path.exists(p) else 'MISSING'
for v in (1, 2, 3):
    node('adapter.js', '--make-mock', f'{D}/m{v}.jsonl', '--seed', str(40 + v), '--speaker', f'MOCK-V{v}')
    node('kit.js', 'mock-session', '--out', f'{D}/t{v}', '--speaker', f'MOCK-V{v}', '--seed', str(50 + v))
    rows = [json.loads(l) for l in open(f'{D}/m{v}.jsonl') if l.strip()]
    for r in rows: r.update(speaker=f'V{v}', mock=False, model='made-up tokens (not a model)', model_sha256='none')
    open(f'{D}/V{v}.jsonl', 'w').write('\n'.join(json.dumps(r, ensure_ascii=False) for r in rows) + '\n')
    t = list(csv.DictReader(open(f'{D}/t{v}/actual-truth.csv', encoding='utf-8')))
    with open(f'{D}/T{v}.csv', 'w', encoding='utf-8', newline='') as f:
        w = csv.DictWriter(f, fieldnames=['speaker', 'id', 'havara', 'actual_label', 'mock'], lineterminator='\n', quoting=csv.QUOTE_ALL); w.writeheader()
        for r in t: r.update(speaker=f'V{v}', mock='false'); w.writerow(r)
fz = json.load(open(SPLIT))['pairs']
def sp(name, obj):
    open(f'{D}/{name}.json', 'w').write(obj if isinstance(obj, str) else json.dumps(obj)); return f'{D}/{name}.json'
OK = {'calibration': ['V1', 'V3'], 'heldout': ['V2']}
TR = f'{D}/T1.csv,{D}/T2.csv,{D}/T3.csv'
def run(split='frozen', out=None, extra=(), phones='V2', cal='V1,V3', truth=None):
    a = ['adapter.js', '--phones', f'{D}/{phones}.jsonl', '--out', out or f'{D}/p.csv']
    if split: a += ['--split', split if '/' in split else f'{D}/{split}.json']
    if cal: a += ['--calibrate-from', ','.join(f'{D}/{c}.jsonl' for c in cal.split(','))]
    a += ['--truth', truth or TR] + list(extra)
    return node(*a)
sp('frozen', {'pairs': fz, 'speakers': OK})
print('== A. stale --out: a good run, then each kind of refusal with the same --out')
bad = {
  'pairs swapped': lambda: run(sp('sw', {'pairs': {'calibration': fz['heldout'], 'heldout': fz['calibration']}, 'speakers': OK})),
  'held-out truth missing': lambda: run(truth=f'{D}/T1.csv,{D}/T3.csv'),
  'phones file missing': lambda: run(phones='NOPE'),
  'split file is not JSON': lambda: run(sp('garbage', '{not json')),
  'held-out speaker in --calibrate-from': lambda: run(cal='V1,V2'),
}
for what, f in bad.items():
    run(); before = os.path.exists(f'{D}/p.csv'); code, out = f()
    print(f'  {what}: exit {code}; {first(out)} | p.csv before {before}, after {"STILL THERE" if os.path.exists(f"{D}/p.csv") else "gone"}')
print('== A2. --out naming an input another way (the input must survive)')
os.makedirs(f'{D}/sub', exist_ok=True)
KEEP=[f'{D}/T2.csv', f'{D}/frozen.json', f'{D}/V1.jsonl']
for p in KEEP: shutil.copy(p, p + '.bak')
def restore():
    for p in KEEP:
        if os.path.lexists(p) and os.path.islink(p): os.remove(p)
        shutil.copy(p + '.bak', p)
h0 = sha(f'{D}/T2.csv')
for what, o in [('same path', f'{D}/T2.csv'), ('via ..', f'{D}/sub/../T2.csv'), ('the split file', f'{D}/frozen.json'), ('a calibration phones file', f'{D}/V1.jsonl')]:
    hs = {p: sha(p) for p in (f'{D}/T2.csv', f'{D}/frozen.json', f'{D}/V1.jsonl')}
    code, out = run(out=o); hs2 = {p: sha(p) for p in hs}
    print(f'  {what}: exit {code}; {first(out)} | inputs unchanged: {hs == hs2}'); restore()
if os.path.lexists(f'{D}/link.csv'): os.remove(f'{D}/link.csv')
os.symlink(f'{D}/T2.csv', f'{D}/link.csv'); code, out = run(out=f'{D}/link.csv')
print(f'  symlink to T2.csv: exit {code}; {first(out)} | T2.csv {"intact" if sha(f"{D}/T2.csv") == h0 else "CHANGED/GONE"}'); restore()
print('== B. real format must use the frozen speaker split')
for what, a in [('--tau 0.4, no split', ['adapter.js', '--phones', f'{D}/V2.jsonl', '--out', f'{D}/q.csv', '--tau', '0.4', '--truth', f'{D}/T2.csv']),
                ('--calibrate on itself, no split', ['adapter.js', '--phones', f'{D}/V2.jsonl', '--out', f'{D}/q.csv', '--calibrate', '--truth', f'{D}/T2.csv']),
                ('--planned-labels, no split, --tau 0.4', ['adapter.js', '--phones', f'{D}/V2.jsonl', '--out', f'{D}/q.csv', '--planned-labels', '--tau', '0.4']),
                ('no truth, no split, no tau', ['adapter.js', '--phones', f'{D}/V2.jsonl', '--out', f'{D}/q.csv'])]:
    if os.path.exists(f'{D}/q.csv'): os.remove(f'{D}/q.csv')
    code, out = node(*a); print(f'  {what}: exit {code}; {first(out, r"REFUSED[^\n]*|HEADLINE[^\n]*|scored against[^\n]*|planned[^\n]*")} | q.csv written: {os.path.exists(f"{D}/q.csv")}')
code0, base = run()
tau0 = re.search(r'tau ([0-9.]+)', base); head0 = first(base, r'HEADLINE[^\n]*')
print(f'  frozen split run: exit {code0}; tau {tau0 and tau0.group(1)}; {head0}')
for what, extra in [('frozen split + --tau 0.9', ['--tau', '0.9']), ('frozen split + --calibrate', ['--calibrate']), ('frozen split + --planned-labels', ['--planned-labels'])]:
    code, out = run(extra=extra); t = re.search(r'tau ([0-9.]+)', out)
    print(f'  {what}: exit {code}; tau {t and t.group(1)}; {first(out)}')
print('== C. scored against actual truth (flip held-out speaker V2 truth on held-out pairs only)')
def flip(src, dst, ids, frm='RIGHT', to='NOT_YET'):
    rows = list(csv.DictReader(open(src, encoding='utf-8'))); n = 0
    for r in rows:
        if r['id'][:3] in ids and r['actual_label'] == frm and n < 5: r['actual_label'] = to; n += 1
    with open(dst, 'w', encoding='utf-8', newline='') as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()), lineterminator='\n', quoting=csv.QUOTE_ALL); w.writeheader(); w.writerows(rows)
    return n
n = flip(f'{D}/T2.csv', f'{D}/T2f.csv', set(fz['heldout']))
code, out = run(truth=f'{D}/T1.csv,{D}/T2f.csv,{D}/T3.csv'); t = re.search(r'tau ([0-9.]+)', out)
print(f'  {n} held-out RIGHT clips of V2 become NOT_YET (he misread them): tau {t and t.group(1)} (was {tau0 and tau0.group(1)}); {first(out, r"HEADLINE[^\n]*")}')
print('== D. held-out data cannot move tau')
n = flip(f'{D}/T2.csv', f'{D}/T2g.csv', set(fz['calibration']))
code, out = run(truth=f'{D}/T1.csv,{D}/T2g.csv,{D}/T3.csv'); t = re.search(r'tau ([0-9.]+)', out)
print(f'  held-out speaker V2 truth changed on calibration pairs ({n} clips): tau {t and t.group(1)} (was {tau0 and tau0.group(1)})')
n1 = flip(f'{D}/T1.csv', f'{D}/T1h.csv', set(fz['heldout'])); n3 = flip(f'{D}/T3.csv', f'{D}/T3h.csv', set(fz['heldout']))
code, out = run(truth=f'{D}/T1h.csv,{D}/T2.csv,{D}/T3h.csv'); t = re.search(r'tau ([0-9.]+)', out)
print(f'  calibration speakers V1 V3 truth changed on held-out pairs ({n1}+{n3} clips): tau {t and t.group(1)} (was {tau0 and tau0.group(1)}); headline {"same" if first(out, r"HEADLINE[^\n]*") == head0 else "changed"}')
n1 = flip(f'{D}/T1.csv', f'{D}/T1c.csv', set(fz['calibration']), 'NOT_YET', 'RIGHT')
code, out = run(truth=f'{D}/T1c.csv,{D}/T2.csv,{D}/T3.csv'); t = re.search(r'tau ([0-9.]+)', out)
print(f'  control: calibration speaker V1 truth changed on calibration pairs ({n1} clips): tau {t and t.group(1)} (was {tau0 and tau0.group(1)}) (may move: that is where tau comes from)')
print('== E. bad split shapes and codes (each must be refused, never a crash, never a headline)')
for name, obj in [('pairs a string', {'pairs': {'calibration': ','.join(fz['calibration']), 'heldout': fz['heldout']}, 'speakers': OK}), ('null', 'null'), ('a list', '[]'),
                  ('extra top key', {'pairs': fz, 'speakers': OK, 'note': 'x'}), ('extra pairs key', {'pairs': dict(fz, extra=['P51']), 'speakers': OK}),
                  ('V03', {'pairs': fz, 'speakers': {'calibration': ['V1', 'V03'], 'heldout': ['V2']}}), ('lower v1', {'pairs': fz, 'speakers': {'calibration': ['v1', 'V3'], 'heldout': ['V2']}}),
                  ('" V1"', {'pairs': fz, 'speakers': {'calibration': [' V1', 'V3'], 'heldout': ['V2']}}), ('number 1', {'pairs': fz, 'speakers': {'calibration': [1, 'V3'], 'heldout': ['V2']}}),
                  ('V1 twice', {'pairs': fz, 'speakers': {'calibration': ['V1', 'V3', 'V1'], 'heldout': ['V2']}}), ('MOCK-V1 in a real run', {'pairs': fz, 'speakers': {'calibration': ['MOCK-V1', 'V3'], 'heldout': ['V2']}}),
                  ('pair P1 (no 0)', {'pairs': {'calibration': ['P1'] + fz['calibration'][1:], 'heldout': fz['heldout']}, 'speakers': OK}),
                  ('pair twice', {'pairs': {'calibration': fz['calibration'] + [fz['calibration'][0]], 'heldout': fz['heldout']}, 'speakers': OK}),
                  ('nested list', {'pairs': {'calibration': [fz['calibration']], 'heldout': fz['heldout']}, 'speakers': OK}),
                  ('speakers missing', {'pairs': fz}), ('empty heldout speakers', {'pairs': fz, 'speakers': {'calibration': ['V1', 'V3'], 'heldout': []}})]:
    code, out = run(sp('e', obj)); ok = code != 0 and 'REFUSED' in out and 'HEADLINE' not in out and 'Error' not in out.replace('REFUSED', '')
    print(f'  {"ok  " if ok else "BAD "} {name}: exit {code}; {first(out)}')
print('== F. truth / sheet extra columns')
rows = open(f'{D}/T2.csv', encoding='utf-8').read().splitlines()
open(f'{D}/T2x.csv', 'w', encoding='utf-8').write('\n'.join([rows[0] + ',"notes"'] + [r + ',""' for r in rows[1:]]) + '\n')
code, out = run(truth=f'{D}/T1.csv,{D}/T2x.csv,{D}/T3.csv'); print(f'  truth with a notes column: exit {code}; {first(out)}')
def sess(seed=5):
    shutil.rmtree(f'{D}/s', ignore_errors=True); node('kit.js', 'mock-session', '--out', f'{D}/s', '--speaker', 'MOCK-V1', '--seed', str(seed), '--heard', 'P02-A=מַ,P02-B=מָ,P04-A=UNCLEAR')
def res():
    if os.path.exists(f'{D}/s/actual-truth.csv'): os.remove(f'{D}/s/actual-truth.csv')
    code, out = node('kit.js', 'resolve', '--mock', '--dir', f'{D}/s', '--adjudicated', f'{D}/s/ADJUDICATE.csv', '--havara', 'yeshivish', '--speaker', 'MOCK-V1')
    return code, first(out, r'REFUSED[^\n]*|truth: [^\n]*|Error[^\n]*')[:110], os.path.exists(f'{D}/s/actual-truth.csv')
sess(); print('  control session:', res())
for fn in ('AGREED.csv', 'KEY-ADJ.csv', 'ADJUDICATE.csv'):
    for kind in ('extra header column', 'extra cell on the first row'):
        sess(); L = open(f'{D}/s/{fn}', encoding='utf-8').read().splitlines()
        if kind.startswith('extra header'): L = [L[0] + ',notes'] + [x + ',' for x in L[1:]]
        elif len(L) > 1: L[1] = L[1] + ',"Moshe"'
        else: print(f'  {fn} {kind}: (no rows in this made-up session)'); continue
        open(f'{D}/s/{fn}', 'w', encoding='utf-8').write('\n'.join(L) + '\n'); print(f'  {fn} {kind}:', res())
print('== G. output files and claims')
print('  files written by these runs:', sorted(set(os.path.splitext(f)[1] for _, _, fs in os.walk(D) for f in fs)))
