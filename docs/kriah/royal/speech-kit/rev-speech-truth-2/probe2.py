# REV-SPEECH-TRUTH-2: independent mock-only adversarial checks of 6f8ee1feb (3CC). No audio, model, people or real data.
import csv, json, os, shutil, subprocess, sys, tempfile
S = '/tmp/claude-0/s/410353458362/scratchpad'
NEW = S + '/sp/kriah-site/tools/speech-bench'; OLD = S + '/spold/kriah-site/tools/speech-bench'
FZ = json.load(open(S + '/sp/docs/kriah/royal/speech-kit/SPLIT.json'))['pairs']
D = tempfile.mkdtemp(dir=S + '/rt', prefix='P2.')
res = []
def chk(name, ok, det=''): res.append(ok); print(('ok   ' if ok else 'FAIL ') + name + (' | ' + det if det else ''))
def run(k, args): p = subprocess.run(['node', 'adapter.js'] + args, cwd=k, capture_output=True, text=True); return p.returncode, p.stdout + p.stderr
def kit(args): p = subprocess.run(['node', 'kit.js'] + args, cwd=NEW, capture_output=True, text=True); return p.returncode, p.stdout + p.stderr
def last(o): return o.strip().split('\n')[-1][:150]
for v in (1, 2, 3):
    run(NEW, ['--make-mock', f'{D}/MOCK-V{v}.jsonl', '--seed', str(10 + v), '--speaker', f'MOCK-V{v}'])
    kit(['mock-session', '--out', f'{D}/t{v}', '--speaker', f'MOCK-V{v}', '--seed', str(20 + v)])
def split(name, pairs, sc, sh): json.dump({'pairs': pairs, 'speakers': {'calibration': sc, 'heldout': sh}}, open(f'{D}/{name}', 'w')); return f'{D}/{name}'
T = ','.join(f'{D}/t{v}/actual-truth.csv' for v in (1, 2, 3))
def mock(sp, out='p.csv'): return ['--phones', f'{D}/MOCK-V3.jsonl', '--out', f'{D}/{out}', '--split', sp, '--calibrate-from', f'{D}/MOCK-V1.jsonl,{D}/MOCK-V2.jsonl', '--truth', T]
# ---- A: no changed calibration: same made-up inputs, old code (77c756dc3) vs new (6f8ee1feb): same words and same predictions
fz = split('fz.json', FZ, ['MOCK-V1', 'MOCK-V2'], ['MOCK-V3'])
ro, oo = run(OLD, mock(fz, 'old.csv')); rn, on = run(NEW, mock(fz, 'new.csv'))
same_out = oo.replace('old.csv', 'X') == on.replace('new.csv', 'X'); same_csv = open(f'{D}/old.csv').read() == open(f'{D}/new.csv').read()
chk('A1 frozen-split mock run: old and new code print the same lines and write the same predictions (calibration unchanged)', ro == rn == 0 and same_out and same_csv, on.split('\n')[0][-90:])
for extra in (['--calibrate'], ['--tau', '0.55']):   # single-speaker modes, unchanged
    a = ['--phones', f'{D}/MOCK-V3.jsonl', '--out', f'{D}/o.csv', '--truth', f'{D}/t3/actual-truth.csv'] + extra
    r1, o1 = run(OLD, a); c1 = open(f'{D}/o.csv').read(); r2, o2 = run(NEW, a); c2 = open(f'{D}/o.csv').read()
    chk('A2 single-speaker ' + ' '.join(extra) + ': old and new identical', r1 == r2 == 0 and o1 == o2 and c1 == c2)
# ---- B: frozen pairs even for mock
cal, ho = FZ['calibration'], FZ['heldout']
variants = {'swapped': (ho, cal), 'one pair moved': (cal[1:], ho + cal[:1]), 'a pair twice, one missing': (cal[:-1] + cal[:1], ho),
            'an extra pair P51': (cal + ['P51'], ho), 'a pair with a space': ([' ' + cal[0]] + cal[1:], ho), 'lower case p01': (['p01'] + cal[1:], ho),
            'both lists empty': ([], []), 'pairs as one string': (','.join(cal), ho)}
for k, (c, h) in variants.items():
    r, o = run(NEW, mock(split('b.json', {'calibration': c, 'heldout': h}, ['MOCK-V1', 'MOCK-V2'], ['MOCK-V3'])))
    chk('B mock split refused: ' + k, r != 0 and 'REFUSED' in o, last(o))
r, o = run(NEW, mock(split('b.json', {'calibration': list(reversed(cal)), 'heldout': list(reversed(ho))}, ['MOCK-V1', 'MOCK-V2'], ['MOCK-V3'])))
hl = lambda x: [l for l in x.split('\n') if 'HEADLINE' in l][0]
chk('B frozen pairs in another order: accepted, same headline', r == 0 and hl(o) == hl(on))
r, o = run(NEW, mock(split('b.json', {'calibration': cal, 'heldout': ho, 'extra': [1]}, ['MOCK-V1', 'MOCK-V2'], ['MOCK-V3'])))
note = 'accepted' if r == 0 else last(o); print('info extra pair key: ' + note)
# ---- C: real-format speaker allocation (made-up tokens re-flagged mock:false)
def real(v):
    rows = [json.loads(l) for l in open(f'{D}/MOCK-V{v}.jsonl') if l.strip()]
    return rows
codes = {1: 'V1', 2: 'V3', 3: 'V2'}   # files 1,2 calibrate as V1,V3; file 3 held out as V2
def mkreal(src, code):
    rows = [json.loads(l) for l in open(f'{D}/MOCK-V{src}.jsonl') if l.strip()]
    for r in rows: r.update(speaker=code, mock=False, model='made-up tokens', model_sha256='none')
    open(f'{D}/{code}.jsonl', 'w').write('\n'.join(json.dumps(r, ensure_ascii=False) for r in rows) + '\n')
    t = list(csv.DictReader(open(f'{D}/t{src}/actual-truth.csv', encoding='utf-8')))
    for r in t: r.update(speaker=code, mock='false')
    w = csv.DictWriter(open(f'{D}/T{code}.csv', 'w', encoding='utf-8', newline=''), fieldnames=list(t[0]), lineterminator='\n'); w.writeheader(); w.writerows(t)
def rrun(cal_codes, ho_code, sc, sh, pairs=FZ, extra=()):
    a = ['--phones', f'{D}/{ho_code}.jsonl', '--out', f'{D}/r.csv', '--split', split('r.json', pairs, sc, sh), '--calibrate-from', ','.join(f'{D}/{c}.jsonl' for c in cal_codes),
         '--truth', ','.join(f'{D}/T{c}.csv' for c in cal_codes + [ho_code])] + list(extra)
    return run(NEW, a)
for src, code in [(1, 'V1'), (2, 'V3'), (3, 'V2'), (3, 'V10'), (2, 'V11'), (1, 'V5'), (3, 'V4')]: mkreal(src, code)
r, o = rrun(['V1', 'V3'], 'V2', ['V1', 'V3'], ['V2']); chk('C odd V1 V3 calibrate, even V2 held out: runs', r == 0, o.split('\n')[0][-70:])
r, o = rrun(['V11', 'V5'], 'V10', ['V11', 'V5'], ['V10']); chk('C two-digit codes V11 V5 calibrate, V10 held out: runs', r == 0, last(o))
r, o = rrun(['V1', 'V3'], 'V2', ['V1', 'V3'], ['V2', 'V5']); chk('C an odd code (V5) listed held out (not even used): refused', r != 0 and 'enrollment' in o, last(o))
r, o = rrun(['V1', 'V3'], 'V2', ['V1', 'V3', 'V4'], ['V2']); chk('C an even code (V4) listed to calibrate (not used): refused', r != 0 and 'enrollment' in o, last(o))
r, o = rrun(['V1', 'V4'], 'V2', ['V1', 'V4'], ['V2']); chk('C even V4 calibrating: refused', r != 0 and 'REFUSED' in o, last(o))
r, o = rrun(['V1', 'V3'], 'V5', ['V1', 'V3'], ['V5']) if os.path.exists(f'{D}/V5.jsonl') else (1, 'n/a')
chk('C odd V5 held out: refused', r != 0 and 'REFUSED' in o, last(o))
# real run without a speaker split: what happens?
a = ['--phones', f'{D}/V2.jsonl', '--out', f'{D}/r2.csv', '--truth', f'{D}/TV2.csv', '--calibrate']; r, o = run(NEW, a)
print('info real-format single speaker --calibrate (no split): rc=%d %s' % (r, o.split('\n')[0][:200]))
a = ['--phones', f'{D}/V2.jsonl', '--out', f'{D}/r2.csv', '--truth', f'{D}/TV2.csv', '--tau', '0.4']; r, o = run(NEW, a)
print('info real-format single speaker --tau 0.4 (no split): rc=%d %s' % (r, o.split('\n')[0][:200]))
# ---- D: resolve tampering through the command line (mock sheets)
def fresh(tag):
    d = f'{D}/s_{tag}'; shutil.rmtree(d, ignore_errors=True); kit(['mock-session', '--out', d, '--speaker', 'MOCK-V1', '--seed', '5'])
    rd = lambda n: list(csv.DictReader(open(f'{d}/{n}', encoding='utf-8')))
    def wr(n, cols, rows):
        with open(f'{d}/{n}', 'w', encoding='utf-8', newline='') as f: w = csv.DictWriter(f, fieldnames=cols, quoting=csv.QUOTE_ALL, lineterminator='\n'); w.writeheader(); w.writerows(rows)
    wr('AGREED.csv', ['id', 'heard'], [r for r in rd('AGREED.csv') if r['id'] != 'P02-A']); wr('KEY-ADJ.csv', ['code', 'id'], [{'code': 'JAAAAA', 'id': 'P02-A'}])
    wr('ADJUDICATE.csv', ['code', 'heard_a', 'heard_b', 'decision'], [{'code': 'JAAAAA', 'heard_a': 'מָ', 'heard_b': 'מַ', 'decision': 'A'}]); return d
def resolve(d): return kit(['resolve', '--dir', d, '--adjudicated', f'{d}/ADJUDICATE.csv', '--havara', 'yeshivish', '--speaker', 'MOCK-V1', '--mock'])
d = fresh('ctl'); r, o = resolve(d); chk('D control: an untouched made-up session resolves from the command line', r == 0 and os.path.exists(f'{d}/actual-truth.csv'), last(o))
adj0 = open(f'{d}/ADJUDICATE.csv', encoding='utf-8').read(); print('info ADJUDICATE rows:', adj0.count('\n') - 1, '| KEY-ADJ:', open(f'{d}/KEY-ADJ.csv').read().strip().replace('\n', ' / ')[:120])
def tamper(tag, fn, want):
    d = fresh(tag); r0, _ = resolve(d); assert r0 == 0; fn(d); r, o = resolve(d)
    left = [f for f in ('truth.csv', 'truth-corrections.csv', 'actual-truth.csv') if os.path.exists(f'{d}/{f}')]
    chk(f'D {tag}: refused' + (' (' + want + ')' if want else ''), r != 0 and 'REFUSED' in o and (not want or want in o), last(o))
    chk(f'E {tag}: no truth file left from the earlier good resolve', not left, ','.join(left))
ap = lambda f, line: lambda d: open(f'{d}/{f}', 'a', encoding='utf-8').write(line + '\n')
def edit(f, a, b):
    def go(d):
        t = open(f'{d}/{f}', encoding='utf-8').read(); assert a in t, (f, a); open(f'{d}/{f}', 'w', encoding='utf-8').write(t.replace(a, b, 1))
    return go
tamper('AGREED id with a space', edit('AGREED.csv', '"P01-A"', '" P01-A"'), '')
tamper('AGREED id lower case', edit('AGREED.csv', '"P01-A"', '"p01-a"'), '')
tamper('AGREED empty id row', ap('AGREED.csv', '"","בָּ"'), '')
tamper('AGREED twice, same value', lambda d: ap('AGREED.csv', open(f'{d}/AGREED.csv', encoding='utf-8').read().split('\n')[1])(d), 'twice')
tamper('ADJUDICATE row twice', ap('ADJUDICATE.csv', '"JAAAAA","מָ","מַ","B"'), '')
tamper('ADJUDICATE a second code not in KEY-ADJ', ap('ADJUDICATE.csv', '"JZZZZQ","מָ","מַ","A"'), '')
tamper('ADJUDICATE emptied', lambda d: open(f'{d}/ADJUDICATE.csv', 'w').write('code,heard_a,heard_b,decision\n'), '')
tamper('ADJUDICATE code not in KEY-ADJ', edit('ADJUDICATE.csv', 'JAAAAA', 'JZZZZQ'), '')
tamper('KEY-ADJ points the code at a clip that is in AGREED', edit('KEY-ADJ.csv', '"P02-A"', '"P01-A"'), '')
tamper('decision A but heard_a edited to a name-like Latin word', edit('ADJUDICATE.csv', '"מָ"', '"Moshe"'), '')
tamper('AGREED missing one clip', lambda d: (lambda t: open(f'{d}/AGREED.csv', 'w', encoding='utf-8').write('\n'.join(t.split('\n')[:-2]) + '\n'))(open(f'{d}/AGREED.csv', encoding='utf-8').read()), '')
tamper('AGREED extra column', edit('AGREED.csv', '"id","heard"', '"id","heard","note"'), '')
# ---- E: adapter refusals leave no stale predictions file
for k, args in {'truth refused': mock(fz, 'stale.csv')[:-1] + [T.replace('t3/actual', 'bad3')],
                'split refused': mock(split('sw.json', {'calibration': ho, 'heldout': cal}, ['MOCK-V1', 'MOCK-V2'], ['MOCK-V3']), 'stale.csv'),
                'no --truth': mock(fz, 'stale.csv')[:-2]}.items():
    run(NEW, mock(fz, 'stale.csv')); assert os.path.exists(f'{D}/stale.csv')
    r, o = run(NEW, args)
    chk(f'E adapter {k}: refused and the old --out file is gone (no stale predictions)', r != 0 and not os.path.exists(f'{D}/stale.csv'), last(o) + ' | stale.csv ' + ('STILL THERE' if os.path.exists(f'{D}/stale.csv') else 'gone'))
print('\nSUMMARY', sum(res), 'ok', len(res) - sum(res), 'fail | dir', D)
