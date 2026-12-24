#!/usr/bin/env python3
"""THE RULES CHECK for every 2.0 lesson on the shared stage (HoS 2026-12-16: "I want work done right the first time").
Counts each lesson against docs/v2-gallery/STANDARD.md and docs/LESSON-STAGE.md from the lesson as it really plays, then looks
for its independent review. Writes docs/v2-all/program/audit.json; mk.py shows it on the Core Program page as MEETS THE RULES or FAILS.
Run (about 15 s a lesson):
  STDAUDIT=/tmp/aud.json STDAUDIT_FAST=1 G2ONLY=<pages, or leave out for all> node <runner> v2/tests/g2-math-pv.js
  python3 docs/v2-all/program/audit.py /tmp/aud.json
(the runner: tests/run.js style, a script that launches chromium and calls the test with the browser.)"""
import json, os, re, sys, glob, hashlib
R = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.abspath(os.path.join(R, '..', '..', '..'))
OUT = os.path.join(R, 'audit.json')
old = json.load(open(OUT)) if os.path.exists(OUT) else {}
aud = json.load(open(sys.argv[1]))
# guard (2026-12-16: an empty run once set all 248 lessons to fail): a page the run saw no screens for keeps its old score
_empty = [p for p, a in aud.items() if not a.get('words')]
if _empty:
    print('audit.py: skipped %d page(s) with no screens in the run (kept their old score): %s' % (len(_empty), ', '.join(_empty[:10])))
    aud = {p: a for p, a in aud.items() if a.get('words')}
if not aud:
    sys.exit('audit.py: the run file has no screens at all; nothing written. Run the test with STDAUDIT set first.')

def grade(page):
    t = re.match(r'reading/t(\d{4})$', page)   # RD-CORE: a Review Room page takes its grade from review-room/lessons/index.json
    if t:
        for x in json.load(open(os.path.join(REPO, 'review-room/lessons/index.json'))):
            if x['job'] == 'T-' + t.group(1): return int(x['grade'])
    m = re.match(r'g(\d)-', page) or re.match(r'grammar/g(\d)-', page) or re.match(r'reading/r(\d)-', page)
    return int(m.group(1)) if m else 2

# independent reviews: docs/v2-gallery/reviews/*.json, by id or in a "lessons" map
REV = {}
def _added():   # when each review file was first committed (a file not committed yet counts as newest)
    try:
        import subprocess
        txt = subprocess.run(['git', '-C', REPO, 'log', '--diff-filter=A', '--format=@%ct', '--name-only', '--', 'docs/v2-gallery/reviews/'],
                             capture_output=True, text=True, timeout=60).stdout
    except Exception:
        return {}
    t, out = 0, {}
    for line in txt.splitlines():
        if line.startswith('@'): t = int(line[1:])
        elif line.strip(): out.setdefault(os.path.join(REPO, line.strip()), t)   # log is newest first: keep the first add seen
    return out
def _rev_files():   # oldest first by first commit (2026-12-16: by name, "g2-words.json" sorted after its re-reviews "g2-words-fix1-..." and won);
    # a re-review that lists "supersedes" (file names) is read after them, so it wins
    out, when = [], _added()
    for f in sorted(glob.glob(os.path.join(REPO, 'docs/v2-gallery/reviews/*.json')), key=lambda f: (when.get(f, 1 << 40), f)):
        try: out.append((f, json.load(open(f))))
        except Exception: continue
    return [x for x in out if not x[1].get('supersedes')] + [x for x in out if x[1].get('supersedes')]
for f, d in _rev_files():
    items = d['lessons'].items() if isinstance(d.get('lessons'), dict) else [(d.get('id', ''), d)]
    # a narrow re-review may give per-lesson scores at the top: "scores": {"g4-39": {...}} (2026-12-17, REV3: g4-39's pass was not read)
    if not isinstance(d.get('lessons'), dict) and isinstance(d.get('scores'), dict) and d['scores'] and all(isinstance(x, dict) for x in d['scores'].values()):
        items = [(('grammar/' + k) if re.match(r'^g\d-\d+$', k) else k, {'scores': v}) for k, v in d['scores'].items()]
    # a batch review may give one number per lesson: "scores": {"r4-1": 4} (2026-12-18, RD: rd-l4-a-3l4.json was not read)
    elif not isinstance(d.get('lessons'), dict) and isinstance(d.get('scores'), dict) and d['scores'] and all(isinstance(x, (int, float)) for x in d['scores'].values()) and all(re.match(r'^(r\d-\d+|g\d-\d+)$', k) for k in d['scores']):
        items = [((('reading/' if k[0] == 'r' else 'grammar/') + k), {'scores': {'all': v}}) for k, v in d['scores'].items()]
    for k, v in items:
        sc = [x for x in (v.get('scores') or {}).values() if isinstance(x, (int, float))]
        if k.startswith('g2-math/'): k = k[8:]   # Level 2 math pages are named bare (add1): one key, so the newest review wins
        # a narrow "Pass (changed items)" with no scores keeps the earlier review's scores (2026-12-17, 2L: rules18-math-3l3.json
        # dropped div5a, div5b, fact5, word5 to "lowest score None"); with no earlier review it still counts as not scored (MISTAKES 31)
        if not sc and k in REV and str(v.get('verdict', '')).lower().startswith('pass') and not v.get('wrong_answers'): continue
        REV[k] = {'file': os.path.relpath(f, REPO), 'low': min(sc) if sc else None, 'ready': v.get('ready', '')}
def review_of(page):
    keys = [page, page.replace('/', '-'), 'g2-' + page, page.split('/')[-1] if page.startswith('g2-math') else None]
    for k in keys:
        if k and k in REV: return REV[k]
    return None

ART = set(os.listdir(os.path.join(REPO, 'art/pics')))
EP = os.path.join(R, 'exceptions.json')
# rule 12, no guessing (seat FIX2): choices.js reads the grammar and Word Study data (math makes its items in code: not read here)
try:
    import subprocess
    CHO = json.loads(subprocess.run(['node', os.path.join(R, 'choices.js'), '--json'], capture_output=True, text=True, timeout=120).stdout or '{}')
except Exception:
    CHO = {}
EXC = json.load(open(EP)) if os.path.exists(EP) else {}   # AIM FOR exceptions (docs/v2-all/RULES.md); never applied to a NEVER BEND rule
for page, a in aud.items():
    g = grade(page); ask = a.get('ask', {}); pics = a.get('pics', {}); scr = list(a.get('words', {}).keys())
    n = lambda pre: sum(v for k, v in ask.items() if re.match(pre, k))
    teach = len([s for s in scr if s.startswith('teach')])
    need_p = 8 if g == 0 else (15 if g >= 6 else 12)
    lv = a.get('levels') or []
    # a short try of about 6 when a game level follows (HoS 2026-12-20, TEACH-PRACTICE-DEEPEN F6): the game is the practice
    if a.get('game') and lv and sum(lv) < need_p: need_p = 5
    # NEVER BEND (docs/v2-all/RULES.md): a part missing entirely; the check; pictures only from art/; the review. AIM FOR: the numbers.
    # rule tuple: (name, kind 'never'|'aim', ok, why)
    def part(name, cnt, need, unit):
        if cnt < 1: return (name, 'never', False, f'missing ({cnt} {unit})')
        return (name, 'aim', cnt >= need, f'{cnt} {unit} (aim {need}+)')
    # HoS 2026-12-20 ("just simply teaching ... no busy work and empty slides ... most of the reinforcement is gonna be done in the game"):
    # when a game level follows, the lesson is today, a warm-up, watch me, together, a short try and the check. The big moment,
    # "What went wrong?", the mixed review and the take-home slips are the game's job, so they are not asked for here.
    gamed = bool(a.get('game'))
    rules = [
        ('a hook', 'never', 'hook' in scr, 'a hook screen'),
        part('review of an earlier lesson', n(r'review'), 1 if gamed else 2, 'questions'),
        part('teach (I do)', teach, 2 if gamed else 3, 'teaching screens'),
        part('together (we do)', n(r'we\d'), 2 if gamed else 4, 'questions'),
        (('practice ladder', 'never', False, 'missing') if not lv else ('practice ladder', 'aim', (len(lv) >= 3 or gamed) and sum(lv) >= need_p, f'{sum(lv)} questions in {len(lv)} levels (aim {need_p}+ in ' + ('1, a game follows' if gamed else '3') + ')')),
        ('check, no hints, new set on a fail', 'never', (a.get('check') or 0) >= 6, f'{a.get("check")} questions'),
        ('something that grows', 'aim', bool(a.get('grower')), 'the grower on screen'),
    ]
    if not gamed: rules[5:5] = [
        ('big hands-on moment', 'aim', n(r'big') >= 5, f'{n(r"big")} steps (aim 5+)'),
        ('What went wrong?', 'aim', n(r'oops') >= 1, 'an oops screen'),
        part('mixed review', n(r'mixed'), 4, 'questions'),
    ]
    if not gamed: rules.insert(-1, ('walk away with', 'aim', a.get('product', 0) >= 1 and a.get('home'), f'{a.get("product")} things he made; at-home line: {"yes" if a.get("home") else "no"}'))
    noart = sorted({p for v in pics.values() for p in v if not (p.startswith('/pics/') and p[6:] in ART)})
    rules.append(('pictures only from the art library', 'never', not noart, 'all from art/' if not noart else 'not in art/: ' + ', '.join(noart[:3])))
    mid = [s for s in scr if s not in ('check', 'done') and not s.startswith('review')]
    bare = [s for s in mid if not pics.get(s)]
    rules.append(('a picture on every screen', 'aim', not bare, f'{len(mid) - len(bare)} of {len(mid)} screens' + (': words only on ' + ', '.join(bare) if bare else '')))
    ch = CHO.get(page)
    if ch is not None:
        rules.append(('no guessing: 3+ choices (rule 12)', 'never', not ch['two'], 'every counted question has 3+ choices' if not ch['two'] else f'{len(ch["two"])} with 2 choices: ' + ch['two'][0][:80]))
        rules.append(('every choice is right somewhere (MISTAKES 47)', 'aim', not ch['never'], 'yes' if not ch['never'] else ch['never'][0][:90]))
    rv = review_of(page)
    rules.append(('independent review, no score below 3', 'never', bool(rv) and (rv['low'] or 0) >= 3,
                  ('none yet' if not rv else f'{rv["file"]}: lowest score {rv["low"]}')))
    ex = EXC.get(page, {}); excused = []
    for i, (r, kind, ok, why) in enumerate(rules):
        e = ex.get(r) or {}
        if not ok and kind == 'aim' and e.get('accepted') is True:
            rules[i] = (r, kind, True, why); excused.append(f'{r}: exception: {e.get("why", "")}')
    fails = [f'{"NEVER BEND " if kind == "never" else "AIM FOR "}{r}: {why}' for r, kind, ok, why in rules if not ok]
    # src (L68-REST 2026-12-22): a fingerprint of the lesson's own files when this ran, so a re-run on changed files is a new result and
    # passes.py stamps the pass at the commit that records it (before, a re-run with the same counts kept the old, stale stamp)
    _d, _n = os.path.split(page if '/' in page else 'g2-math/' + page); _full = os.path.join(REPO, 'v2', 'app', _d)
    _h = hashlib.sha1()
    for _f in (sorted(f for f in os.listdir(_full) if f.split('.')[0] == _n) if os.path.isdir(_full) else []): _h.update(open(os.path.join(_full, _f), 'rb').read())
    old[page] = {'ok': not fails, 'fails': fails, 'exceptions': excused, 'meets': [r for r, kind, ok, why in rules if ok], 'src': _h.hexdigest()[:10]}
json.dump(old, open(OUT, 'w'), indent=1, sort_keys=True)
ok = sum(1 for v in old.values() if v['ok'])
print(f'audit.json: {len(old)} lessons, {ok} meet every rule')
from collections import Counter
c = Counter(f.split(':')[0] for v in old.values() for f in v['fails'])
print(f"  {sum(len(v.get('exceptions', [])) for v in old.values())} accepted exceptions")
for k, v in c.most_common(): print(f'  {v:3} fail: {k}')
