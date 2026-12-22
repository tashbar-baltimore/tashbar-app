#!/usr/bin/env python3
"""rr-port.py (seat RD-FIX, CORE-28, 2026-12-22): moves the Reading Review Room lessons onto the shared stage.
For each review-room/lessons/T-xxxx.json (story-case lessons, Grades 2-8) it writes v2/app/reading/r<grade>-t<NNNN>.html and .js:
the .js is RRS(<the lesson>) for the one reading maker v2/app/reading/rr-stage.js, with every picture named as /pics/<file>
(so the site build copies it). The Review Room file stays the source: change it there, then run this again.
It also reports every proof that is not found in its page (the maker would skip that proof step).
Run: python3 docs/v2-all/program/rr-port.py [T-0001 ...]"""
import json, os, re, sys, glob
R = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.abspath(os.path.join(R, '..', '..', '..'))
OUT = os.path.join(REPO, 'v2', 'app', 'reading')
PICS = os.path.join(REPO, 'art', 'pics')
want = set(a for a in sys.argv[1:] if a.startswith('T-'))
KEEP = ('meta', 'skill', 'book', 'caseCard', 'scenes')
def pic(k):
    for e in ('webp', 'png', 'jpg'):
        if os.path.exists(os.path.join(PICS, f'{k}.{e}')): return f'/pics/{k}.{e}'
    raise SystemExit(f'rr-port: picture {k} is not in art/pics')
def fix(o):
    if isinstance(o, dict):
        return {k: (pic(v) if k in ('pic', 'picTo', 'picFrom') and isinstance(v, str) and v else fix(v)) for k, v in o.items() if k not in ('order', 'NOTE')}
    if isinstance(o, list): return [fix(x) for x in o]
    return o
def norm(s): return re.sub(r'[^a-z0-9]+', ' ', re.sub(r"[\u2018\u2019']", '', str(s).lower())).strip()
def sents(t): return [x.strip() for x in re.findall(r'[^.!?]*(?:[.!?]+(?=[^\s.!?\u201d"\u2019)])[^.!?]*)*[.!?]+[\u201d"\u2019)]*(?:\s+|$)|[^.!?]+$', t) if x.strip()]
def proof_found(text, proofs):
    ns = [norm(s) for s in sents(text)]
    bad = []
    flat = []
    for p in ([proofs] if isinstance(proofs, str) else proofs or []): flat += p if isinstance(p, list) else [p]
    for p in flat:
        np_ = norm(p)
        if not any(s and np_ and (np_ in s or s in np_) for s in ns): bad.append(p)
    return bad
n, probs, PLAY = 0, [], []
for f in sorted(glob.glob(os.path.join(REPO, 'review-room', 'lessons', 'T-*.json'))):
    T = json.load(open(f)); job = T['meta']['jobId']
    if want and job not in want: continue
    if T.get('kind') != 'story-case': print(f'{job}: kind {T.get("kind")}, not a story lesson: not moved (see RD-FIX-HANDOFF)'); continue
    g = str(T['meta']['grade']); base = f'r{g}-t{job[2:]}'
    L = fix({k: T[k] for k in KEEP if k in T})
    # every proof must be in its own text (page, twin, case, check)
    for s in T['scenes']:
        for a, txt in ([(s['ask'], s.get('text', ''))] if s.get('ask') else []) + [(a, s.get('text', '')) for a in s.get('asks', [])]:
            if a.get('proof'): probs += [f'{job} "{a["q"][:40]}": proof not in its text: {b[:60]}' for b in proof_found(txt, a['proof'])]
            tw = a.get('twin')
            if tw and tw.get('proof'): probs += [f'{job} twin "{tw["q"][:40]}": proof not in its text: {b[:60]}' for b in proof_found(tw.get('text', ''), tw['proof'])]
    title = T['book']['title']
    js = (f'/* v2/app/reading/{base}.js: Reading Review Room lesson {job} ("{title}", Grade {g}) on the shared stage.\n'
          f'   WRITTEN by docs/v2-all/program/rr-port.py from review-room/lessons/{job}.json (version {T["meta"].get("version")}): do not edit here;\n'
          f'   change the Review Room file and run the port again. The maker: rr-stage.js. */\n'
          'RRS(' + json.dumps(L, ensure_ascii=False, indent=0) + ');\n')
    html = ('<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n'
            f'<title>Grade {g} Reading · {title}</title>\n'
            '<link rel="stylesheet" href="../stage/stage.css"><link rel="stylesheet" href="../stage/pv.css">\n</head><body>\n<div id="app"></div>\n'
            f'<script src="../stage/stage.js"></script><script src="../stage/pv.js"></script><script src="rr-stage.js"></script><script src="{base}.js"></script>\n</body></html>\n')
    open(os.path.join(OUT, base + '.js'), 'w').write(js); open(os.path.join(OUT, base + '.html'), 'w').write(html); n += 1
    # the play test's numbers, as the maker plays it with every answer right: paid = warm-up + together + the practice ladder;
    # made = the case card lines filled (one per slot)
    pages, before = [], 0
    for sc in T['scenes']:
        if sc['type'] == 'page' and sc.get('ask'): pages.append(sc)
    rev = [p for p in pages if re.search('review', p.get('title', ''), re.I) or re.match('review', p['ask'].get('kind', ''), re.I)]
    story = [p for p in pages if p not in rev]
    nwe = 3 if len(story) >= 6 else 2
    cases = [a for sc in T['scenes'] if sc['type'] == 'case' for a in sc.get('asks', [])]
    paid = (1 if rev else 0) + len(story[1:]) + len(cases) + (1 if any(sc['type'] == 'because' for sc in T['scenes']) else 0)
    slots = {a['slot'] for a in [p['ask'] for p in story] + cases if a.get('slot') and (a.get('fill') or a.get('answer'))}
    PLAY.append((f'reading/{base}', paid, len(slots)))
print(f'rr-port: {n} lessons written to v2/app/reading/')
for p in probs: print('  PROOF', p)
# the play test (v2/tests/g2-math-pv.js LESSONS): add or update each moved lesson's line
tp = os.path.join(REPO, 'v2', 'tests', 'g2-math-pv.js'); t = open(tp).read()
for page, paid, made in PLAY:
    line = "{ page: '%s', minPaid: %d, product: %d }" % (page, paid, made)
    old = re.search(r"\{ page: '%s', minPaid: \d+, product: \d+ \}" % re.escape(page), t)
    if old: t = t.replace(old.group(0), line)
    else:   # its own line under the LESSONS line (other seats add to that long line; separate lines merge cleanly)
        i = t.index('\n', t.index('const LESSONS = [')) + 1; t = t[:i] + '  ' + line + ',\n' + t[i:]
open(tp, 'w').write(t)
print(f'rr-port: {len(PLAY)} lines in the play test')
