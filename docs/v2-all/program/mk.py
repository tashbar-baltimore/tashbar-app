#!/usr/bin/env python3
"""Builds v2/app/program/data.js (the Core Program review page) from program.json,
the reading Review Rooms index and the board's game list. Run: python3 docs/v2-all/program/mk.py"""
import json, os, re
R = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.abspath(os.path.join(R, '..', '..', '..'))
d = json.load(open(os.path.join(R, 'program.json')))
rr = json.load(open(os.path.join(REPO, 'review-room/lessons/index.json')))
# Review Room rows whose skill a built 2.0 lesson already teaches open that lesson. T-0002 "Add the E" (Grade 1 silent e, a phonics
# draft never reviewed) is Word Study Level 1: ws9 magic e long a (cap, cape), ws10 long i (kit, kite), ws11 long o and u.
COVERED = {'T-0002': '/g1-words/ws9.html'}
for s in d['subjects']:
    if s['grades'] == 'auto:review-room' or s.get('reviewroom'):
        # RD 2026-12-17: her reading ladder (program.json) first, then the Reading Review Rooms, Level by Level
        g = {k: list(v) for k, v in s['grades'].items()} if isinstance(s['grades'], dict) else {}
        for x in rr:
            if str(x.get('subject', '')).lower().startswith('read'):
                pg = '/reading/t' + x['job'][2:] + '.html'   # RD-CORE 2026-12-22: the Review Room on the shared stage (rr2stage.js), once built
                if x['job'] in COVERED: pg = COVERED[x['job']]   # G-SKY 2026-12-22: taught already in another 2.0 lesson; opens it (no duplicate build, no skill dropped)
                g.setdefault(str(x['grade']), []).append({'skill': x['title'], 'lesson': pg if os.path.exists(os.path.join(REPO, 'v2/app' + pg)) else '/board/', 'source': 'Reading Review Room ' + x['job'], 'status': x.get('lessonStatus', '')})
        s['grades'] = dict(sorted(g.items(), key=lambda kv: int(kv[0]) if str(kv[0]).isdigit() else 99))
games, seen = [], set()
for subj in json.load(open(os.path.join(R, '..', 'board', 'board.json'))):
    for t in subj['strands']:
        for gm in t.get('games', []):
            if gm['row'] not in seen:
                seen.add(gm['row']); games.append({'row': gm['row'], 'name': gm['name'], 'skills': gm.get('skills', ''), 'status': gm.get('status', ''), 'page': gm.get('page', ''), 'subject': subj['subject']})
d['games'] = games
# A row may name its lesson the short way ('g4-math/add5'); write it the long way ('/g4-math/add5.html') when that page is built,
# so its rules check, its link and its game half are not lost (seat BLEND, 2026-12-16: 14 math rows ended on plain Finish).
for s in d['subjects']:
    for rows in (s['grades'].values() if isinstance(s['grades'], dict) else []):
        for k in rows:
            l = str(k.get('lesson') or '').strip()
            if l and not l.endswith('.html') and re.fullmatch(r'/?[\w-]+/[\w-]+', l) and os.path.exists(os.path.join(REPO, 'v2/app', l.strip('/') + '.html')):
                k['lesson'] = '/' + l.strip('/') + '.html'
            # A built row that names its page only under `plan` (Level 3 and Level 6 math, 2026-12-17: 14 built lessons had no rules check,
            # no link and no game half): its plan page is its lesson once the page exists and the status says built.
            pl = str(k.get('plan') or '').strip()
            if not l and pl.endswith('.html') and str(k.get('status', '')).startswith('built') and os.path.exists(os.path.join(REPO, 'v2/app', pl.strip('/'))):
                k['lesson'] = '/' + pl.strip('/')
# THE RULES CHECK (audit.py): each built lesson shows MEETS THE RULES or what it still fails
ap = os.path.join(R, 'audit.json')
AUD = json.load(open(ap)) if os.path.exists(ap) else {}
for s in d['subjects']:
    for rows in (s['grades'].values() if isinstance(s['grades'], dict) else []):
        for k in rows:
            l = k.get('lesson', '')
            if l.endswith('.html'):
                key = l.strip('/')[:-5]; key = key.split('/', 1)[1] if key.startswith('g2-math/') else key
                if key in AUD: k['audit'] = AUD[key]
open(os.path.join(REPO, 'v2/app/program/data.js'), 'w').write('window.PROGRAM=' + json.dumps(d, ensure_ascii=False) + ';\n')
print('data.js:', sum(len(v) for s in d['subjects'] for v in s['grades'].values()), 'skills,', len(games), 'games')
# THE GAME HALF (seat BLEND, PROMPT-V4 section 4): each built lesson's game, from the map above, for the stage (v2/app/stage/plan.js).
# A lesson's own `game` in its data wins; then games/half.js (the levels that are ready); then this plan; then the family's game.
import re
GID = [('last cable car', 'cable-car'), ('snowline', 'snowline'), ('sky bridges', 'sky-bridges'), ('builders', 'yard'), ('switch yard', 'switch-yard'), ('case files', 'case'), ('word tower', 'word-tower'), ('harbour pilot', 'harbour'), ('market street', 'market'), ('the bakery', 'bakery')]
plan = {}
for s in d['subjects']:
    for rows in (s['grades'].values() if isinstance(s['grades'], dict) else []):
        for k in rows:
            l, g = k.get('lesson', ''), str(k.get('game') or '')
            if not l.endswith('.html') or not g: continue
            gl = g.lower()
            gid = 'none' if gl.startswith('none') else next((v for w, v in GID if w in gl), '')
            if gid: plan[l.strip('/')[:-5]] = {'game': gid, 'skill': k.get('code', ''), 'level': g}
open(os.path.join(REPO, 'v2/app/stage/plan.js'), 'w').write('/* made by docs/v2-all/program/mk.py from program.json: never edit by hand */\nwindow.HALF_PLAN=' + json.dumps(plan, ensure_ascii=False, sort_keys=True) + ';\n')
print('plan.js:', len(plan), 'lessons with a game')
