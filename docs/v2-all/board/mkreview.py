#!/usr/bin/env python3
# Builds the "Review 2.0 without playing" page: LEARN (lessons) beside PLAY (games), every screen as a picture.
import json, os, re, sys, html
from PIL import Image
S = os.environ.get('BOARD_WORK', '/tmp/claude-0/s/920352494486/scratchpad')   # scratch folder (pictures, never the project)
REPO = os.environ.get('BOARD_REPO', S + '/v2all')   # a checkout of claude/v2-all
TB = os.environ.get('BOARD_TB', S + '/tourbuild')   # the built 2.0 site the tours ran on
TOUR, GS, OUT = S + '/tour3', S + '/gameshots', S + '/review-out'
os.makedirs(OUT + '/s', exist_ok=True)
L = {x['u']: x['shots'] for x in json.load(open(TOUR + '/list.json'))} if os.path.exists(TOUR + '/list.json') else {}
GAMES = json.load(open(GS + '/games.json')) if os.path.exists(GS + '/games.json') else []
GBY = {g['row']: g for g in GAMES}

def title(u):
    f = TB + u.split('?')[0]
    if f.endswith('/'): f += 'index.html'
    try: t = re.search(r'<title>([^<]*)', open(f, encoding='utf8').read()).group(1)
    except Exception: t = u
    t = html.unescape(t)
    for cut in [' — Kindergarten Numbers', ' · Tashbar Learning 2.0', 'Grade 2 Math · ', ' — Kindergarten']:
        t = t.replace(cut, '')
    if '?g=' in u: t = 'Kriyah ' + u.split('=')[1].replace('u', 'Unit ').replace('g', ', game ')
    return t

def sig(p):
    im = Image.open(p).convert('L').resize((48, 27))
    return list(im.getdata())

def prep(files, src):
    """dedupe near-identical frames, resize, copy; return list of web names"""
    out, last = [], None
    for f in files:
        p = os.path.join(src, f)
        if not os.path.exists(p): continue
        s = sig(p)
        if last is not None and sum(abs(a - b) for a, b in zip(s, last)) / len(s) < 2.5: continue
        last = s
        name = re.sub(r'[^a-zA-Z0-9_.-]', '_', f)
        if not name.endswith('.jpg'): name = os.path.splitext(name)[0] + '.jpg'
        dst = OUT + '/s/' + name
        if not os.path.exists(dst):
            im = Image.open(p).convert('RGB'); im.thumbnail((768, 768)); im.save(dst, quality=55)
        out.append('s/' + name)
    return out

def lesson(u):
    if u == '/reading/why.html' and os.path.isdir(S + '/whynow'):
        W = S + '/whynow'
        return {'t': 'Grade 2 · Why? (The Bear on the Stairs)', 'u': u, 'shots': prep(sorted(os.listdir(W)), W), 'meta': {'ican': 'I can tell why something happened in a story, using "because".', 'summary': 'One book through the whole lesson. Try it, Watch me ("This one is MY turn"), Together, three practice pages that fade from guided to alone, Show what you know with a short write, then the Because! game. A friendly guide talks to him on every screen.'}, 'ready': [['Built', 'yes (sample page)'], ['On the 2.0 lesson engine', 'not yet (job A8b)'], ['Fresh reviewer', 'not yet'], ['Played as a boy', 'yes'], ['Its game (second half)', 'The Word Tower key words: not yet'], ['HoS yes', 'not yet']]}
    return {'t': title(u), 'u': u, 'open': u, 'shots': prep(L.get(u, []), TOUR)}

def pages(prefix, pat=None, excl=None):
    us = sorted(u for u in L if u.startswith(prefix) and (not pat or re.search(pat, u)) and not (excl and re.search(excl, u)))
    return us

def num(u):
    m = re.search(r'(\d+)\.html', u); return int(m.group(1)) if m else 0

def game(row, name, skills, status):
    g = GBY.get(row, {})
    shots = []
    for s in g.get('shots', []):
        w = prep([s['file']], GS)
        if w: shots.append({'f': w[0], 'c': s.get('caption', '')})
    return {'row': row, 'name': g.get('name', name), 'skills': g.get('skills', skills), 'status': g.get('status', status), 'note': g.get('note', ''), 'shots': shots}

KN = pages('/k-numbers/', excl=r'index\.html$')
KS = pages('/k-shapes/', excl=r'index\.html$')
KR = sorted(pages('/k-kriyah/play.html'), key=lambda u: [int(x) for x in re.findall(r'\d+', u.split('=')[1])])
G2 = lambda *n: ['/g2-math/' + x + '.html' for x in n]
G3 = lambda *n: ['/g3-math/' + x + '.html' for x in n]
NS = 'not started yet'
RR = REPO + '/review-room'
RRSHOT = S + '/rrshots'
RI = {x['job']: x for x in json.load(open(RR + '/lessons/index.json'))}
RS = {x['job']: x for x in json.load(open(RR + '/lessons/status.json'))['lessons']}
ROOMS = json.load(open(RR + '/build-kit/rooms.json'))['rooms']
rrfiles = sorted(os.listdir(RRSHOT)) if os.path.exists(RRSHOT) else []

def mathmeta(u):
    f = TB + u.replace('.html', '.js'); m = {}
    try: head = open(f, encoding='utf8').read(1500)
    except Exception: return m
    a = re.search(r'(I can [^\n]*?\.)', head); b = re.search(r'(Builds on[^\n]*?\.)', head); c = re.search(r'from 1\.0 ([^\n)]*)', head)
    if a: m['ican'] = a.group(1)
    if b: m['builds'] = b.group(1)
    if c: m['from1'] = c.group(1).strip()
    return m

MS = json.load(open(S + '/mathshots/list.json')) if os.path.exists(S + '/mathshots/list.json') else {}
def mlesson(u, game):
    x = {'t': title(u), 'u': u, 'shots': prep(MS.get(u, []), S + '/mathshots') or prep(L.get(u, []), TOUR)}; x['meta'] = mathmeta(u)
    x['open'] = u
    x['ready'] = [['Built', 'yes'], ['Passes the lesson checks', 'no checker for 2.0 Math yet'], ['Fresh reviewer', 'not yet'], ['Every screen shown here', 'yes' if x['shots'] else 'no'], ['Its game (second half)', game], ['HoS yes', 'not yet']]
    return x

def rlesson(job):
    I = RI[job]; St = RS.get(job, {}); key = ('/review-room/index.html#' + job + '-play')
    k2 = re.sub(r'[^a-z0-9]+', '_', key, flags=re.I).strip('_')
    shots = prep(sorted([f for f in rrfiles if f.startswith(k2 + '_')], key=lambda f: int(re.search(r'_(\d+)\.jpg$', f).group(1))), RRSHOT)
    try: L = json.load(open(RR + '/' + I['file']))
    except Exception: L = {}
    sk = L.get('skill', {}) if isinstance(L, dict) else {}
    fails = St.get('fails')
    return {'t': 'Grade ' + str(I['grade']) + ' · ' + I['title'], 'u': key, 'open': key, 'shots': shots,
            'meta': {'ican': sk.get('iCan', ''), 'builds': '; '.join(sk.get('buildsOn', [])[:2]) if isinstance(sk.get('buildsOn'), list) else '', 'summary': I.get('summary', ''), 'from1': I.get('from1', ''), 'unit': I.get('unit', '')},
            'ready': [['Built', 'yes (version ' + str(I.get('version')) + ')'],
                      ['Passes the lesson checks', 'yes' if fails == 0 else ('no: ' + ', '.join(St.get('failRules', [])[:4])) if fails else 'not checked'],
                      ['Fresh reviewer', St.get('reviewed', 'no')], ['Played as a boy', St.get('played', 'no')],
                      ['Its game (second half)', I.get('gameStatus', '')], ['HoS yes', 'not yet']],
            'status': I.get('lessonStatus', '')}

def rgrade(job):
    try: return int(RI[job]['grade'])
    except Exception: return 0

reading = []
for R in ROOMS:
    if not R.get('strand'): continue
    jobs = [j for j in RI if j in RS and RS[j].get('room') == R['id'] and rgrade(j) >= 2]
    if not jobs: continue
    jobs.sort(key=lambda j: (rgrade(j), j))
    reading.append((R['name'], 'Reading Review Room (the plan for 2.0 reading). Second half: a key-word round in The Word Tower, or the game named on the lesson.', jobs))
left = [j for j in RI if j not in RS or not RS[j].get('room')]

SUBJECTS = [
 ('Reading, Grades 2-8', [(n, note, 'R', jobs, [game('G-E1W', 'The Word Tower', 'vocabulary; the key words of every reading lesson', 'live in 1.0; moving into 2.0')]) for n, note, jobs in reading] + [
   ('The Grade 2 "Why?" lesson (the 6-step sample you shaped)', 'To be rebuilt on the 2.0 lesson engine in the Review Rooms (job A8b).', 'U', ['/reading/why.html'], [game('G-E1W', 'The Word Tower', 'key words', 'live in 1.0; moving into 2.0')]),
   ('Phonics', 'No Grades 2-8 phonics lessons in 2.0 yet.', 'U', [], [game('G-E2', 'Snowline', 'READ.PA, READ.PHON', 'moving into 2.0 (job B0)')]),
   ('Grammar', 'No 2.0 grammar lessons yet.', 'U', [], [game('G-E3', 'The Switch Yard', 'LANG.GRAM', 'moving into 2.0 (job B0)')]),
   ('Capitals, punctuation, usage', 'No 2.0 lessons yet; the writing lessons will feed it their sentences.', 'U', [], [game('G-E4', 'The Case Files', 'LANG.MECH, LANG.USE', 'moving into 2.0 (job B0)')]),
 ]),
 ('Math, Grades 2-3', [
   ('Facts: add, subtract, times, divide', 'Learn the fact strategy in the lesson; make it fast in the game.', 'M', G2('add1', 'add2', 'add3', 'sub1') + G3('times1', 'times2', 'times3', 'times4', 'div1', 'div2'), [game('G-E1G', 'The Sky Bridges', 'MATH.OPS facts', 'live in 1.0; moving into 2.0')]),
   ('Place value and big numbers', '', 'M', G2('pv1', 'pv2', 'pv3', 'pv4', 'add4', 'sub2', 'num1', 'num2') + G3('times5'), [game('G-E5', "The Builders' Yard", 'MATH.PV, trading', 'moving into 2.0 (job B0)')]),
   ('Fractions', '', 'M', G2('frac1') + G3('frac3e', 'frac3a', 'frac3b', 'frac3c', 'frac3d'), [game('G-E5', "The Builders' Yard (fractions chapter)", 'MATH.FRAC', 'moving into 2.0 (job B0)')]),
   ('Number line, rounding, patterns', '', 'M', G3('est1', 'est2', 'pat1'), [game('G-E1X', 'The Harbour Pilot', 'MATH.NUM', 'being built in 1.0; moving into 2.0')]),
   ('Measurement: length, money, time', '', 'M', G2('len1', 'len2', 'money1', 'money2', 'time1'), [{'row': 'C-MEAS', 'name': 'Measurement game', 'skills': 'MATH.MEAS', 'status': NS, 'note': 'No game yet.', 'shots': []}]),
   ('Shapes and graphs', '', 'M', G2('geo1', 'data1'), [{'row': 'C-GEO', 'name': 'Shapes and graphs game', 'skills': 'MATH.GEO, MATH.STAT', 'status': NS, 'note': 'No game yet.', 'shots': []}]),
   ('Word problems', 'Thinking lessons: the lesson is the whole job.', 'M', G2('word1', 'word2') + G3('word3'), []),
 ]),
 ('Kodesh', [
   ('Chumash: shorashim, milim, prefixes, trop, pasuk, timeline', 'Built before the lesson engine; moves onto it (job A9).', 'U', sorted(pages('/kodesh/')) + ['/lab/index.html'], [game('G-K2', 'The Star Chart', 'shorashim, milim, prefixes', 'paused'), game('G-K3', 'Midbar Dash (kriyah speed)', 'LK.KRI', 'goes on (HoS 12-15); pull request #925')]),
 ]),
 ('Other games (paused by the HoS)', [
   ('Science and social studies', '', 'U', [], [game('G-E6', 'The Map Tower', 'maps', 'paused'), game('G-E7', 'The Sky Garden', 'science', 'paused')]),
 ]),
 ('Left for later: Kindergarten and Grade 1 (HoS: K-2 another time)', [
   ('Kindergarten Numbers', '', 'U', sorted(KN, key=num), []),
   ('Kindergarten Shapes', '', 'U', KS, []),
   ('Kindergarten ABC', '', 'U', pages('/k-abc/', excl=r'look\.html'), []),
   ('Kindergarten Kriyah', '', 'U', KR, []),
   ('Grade 1 Math', '', 'U', pages('/g1-math/'), []),
 ]),
]

BOARD = REPO + '/docs/v2-all/board/board.json'
def gdef(g):
    return {'row': g.get('row'), 'name': g.get('name'), 'skills': g.get('skills'), 'status': g.get('status'), 'note': g.get('note', ''), 'page': g.get('page', '')}
if os.environ.get('DUMP'):
    out = []
    for subj, strands in SUBJECTS:
        out.append({'subject': subj, 'strands': [{'name': n, 'note': note, 'kind': k, 'lessons': (learn if k != 'R' else 'auto: review-room/lessons'), 'games': [gdef(g) for g in play]} for n, note, k, learn, play in strands]})
    json.dump(out, open(BOARD, 'w'), indent=1, ensure_ascii=False); print('dumped'); sys.exit(0)
if os.path.exists(BOARD):
    B = json.load(open(BOARD)); NEW = []
    for sb in B:
        if sb['subject'].startswith('Reading'):
            extra = [(st['name'], st['note'], st['kind'], st['lessons'], [game(g['row'], g['name'], g['skills'], g['status']) if g['row'] in GBY else g for g in st['games']]) for st in sb['strands'] if st['kind'] != 'R']
            NEW.append((sb['subject'], [(n, note, 'R', jobs, [game('G-E1W', 'The Word Tower', 'vocabulary; the key words of every reading lesson', 'live in 1.0; moving into 2.0')]) for n, note, jobs in reading] + extra))
        else:
            NEW.append((sb['subject'], [(st['name'], st['note'], st['kind'], st['lessons'], [game(g['row'], g['name'], g['skills'], g['status']) if g['row'] in GBY else dict(g, shots=[]) for g in st['games']]) for st in sb['strands']]))
    SUBJECTS = NEW
data = []
for subj, strands in SUBJECTS:
    ss = []
    for name, note, kind, learn, play in strands:
        if kind == 'R': lessons = [rlesson(j) for j in learn]
        elif kind == 'M': lessons = [mlesson(u, (play[0]['name'] + ': ' + play[0]['status']) if play else 'none: the lesson is the whole job') for u in learn if u in L or u in MS]
        else: lessons = [lesson(u) for u in learn if u in L]
        games = []
        for g in play:
            if g.get('pages') is not None:
                g = dict(g); g['list'] = [lesson(u) for u in g.pop('pages') if u in L]; g['shots'] = []
            games.append(g)
        ss.append({'name': name, 'note': note, 'learn': lessons, 'play': games})
    data.append({'subj': subj, 'strands': ss})
for _s in data:
    for _st in _s['strands']:
        for _g in _st['play']: _g.setdefault('shots', []); _g['shots'] = _g['shots'] or []
json.dump(data, open(OUT + '/data.json', 'w'))
n = sum(len(l['shots']) for s in data for st in s['strands'] for l in st['learn']) + sum(len(x['shots']) for s in data for st in s['strands'] for g in st['play'] for x in (g.get('list') or [])) + sum(len(g['shots']) for s in data for st in s['strands'] for g in st['play'])
print('pictures', n, 'files', len(os.listdir(OUT + '/s')))
import datetime
page = open(os.environ.get('REVIEW_PAGE', S + '/review-page.html'), encoding='utf8').read()
foot = 'Made ' + datetime.datetime.utcnow().strftime('%Y-%m-%d %H:%M UTC') + ' from the one spot (branch claude/v2-all, ' + os.environ.get('BOARD_SHA', '')[:7] + '): every page toured by a made-up boy at Chromebook size. Rebuilt by itself every 30 minutes when the one spot changes. Status: docs/v2-all/STATUS.md.'
data = json.load(open(OUT + '/data-sp.json')) if os.path.exists(OUT + '/data-sp.json') and os.environ.get('SP') else data
page = page.replace('/*DATA*/null', json.dumps(data, ensure_ascii=False).replace('</', '<\\/')).replace("/*FOOT*/''", json.dumps(foot))
open(OUT + '/index.html', 'w', encoding='utf8').write(page)
print('page', len(page))
