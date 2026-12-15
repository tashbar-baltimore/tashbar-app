#!/usr/bin/env python3
"""Board step 1 (docs/v2-all/board/README.md): put the reading Review Room player into the built 2.0 site (only the pictures its
lessons name), and write the lists of pages the tours visit. Usage: prep-board.py <repo> <built site> <work dir>"""
import json, os, re, shutil, sys, glob
REPO, SITE, WORK = sys.argv[1:4]
os.makedirs(WORK, exist_ok=True)
RR, DST = REPO + '/review-room', SITE + '/review-room'
shutil.rmtree(DST, ignore_errors=True)
shutil.copytree(RR, DST, ignore=shutil.ignore_patterns('build-kit', 'shots', 'HANDOFF.md'))
pics = {}
for f in glob.glob(REPO + '/art/pics/*.webp') + glob.glob(RR + '/build-kit/**/pics/*.webp', recursive=True):
    pics.setdefault(os.path.basename(f)[:-5], f)
want = set()
for f in glob.glob(RR + '/lessons/*.json') + [RR + '/index.html', RR + '/art.js']:
    if os.path.exists(f): want |= set(re.findall(r'[a-z0-9][a-z0-9-]{2,}', open(f, encoding='utf8').read()))
os.makedirs(DST + '/pics', exist_ok=True); n = 0
for w in want & set(pics):
    shutil.copyfile(pics[w], DST + '/pics/' + w + '.webp'); n += 1
idx = json.load(open(RR + '/lessons/index.json'))
json.dump(['/review-room/index.html#' + x['job'] + '-play' for x in idx if str(x.get('grade')) not in ('K', '1')], open(WORK + '/rr.json', 'w'))
B = json.load(open(REPO + '/docs/v2-all/board/board.json')); pages = []
for sb in B:
    if sb['subject'].startswith('Left for later'): continue
    for st in sb['strands']:
        if st['kind'] == 'U' and isinstance(st['lessons'], list): pages += st['lessons']
        pages += [g['page'] for g in st['games'] if g.get('page')]
json.dump(sorted(set(p for p in pages if os.path.exists(SITE + p.split('#')[0].split('?')[0]))), open(WORK + '/pages.json', 'w'))
print('review room pictures', n, '· pages to tour', len(pages))
