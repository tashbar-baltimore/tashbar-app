#!/usr/bin/env python3
"""merge-index.py: merge every build-kit/lane-*/index-T-*.json entry into lessons/index.json by job id (replace or append, sorted by job). Safe to run again."""
import json, glob, os
M = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = f'{M}/lessons/index.json'
I = json.load(open(p)); by = {e['job']: e for e in I}
n = 0
for f in sorted(glob.glob(f'{M}/build-kit/lane-*/index-T-*.json')):
    e = json.load(open(f))
    o = by.get(e['job'])  # never let an older lane copy replace a newer or equal index entry
    if o and int(o.get('version') or 0) >= int(e.get('version') or 0): continue
    by[e['job']] = e; n += 1
out = [by[k] for k in sorted(by)]
# STOP-THE-FAILS rule 1: the shown status is computed by build-kit/check-all.js, never typed
try: ST = {l['job']: l for l in json.load(open(f'{M}/build-kit/status.json'))['lessons']}
except Exception: ST = {}
for e in out:
    r = ST.get(e['job'])
    e['lessonStatus'] = 'PREVIEW READY' if r and r['shown'] == 'PREVIEW READY' and str(r['version']) == str(e.get('version')) else 'DRAFT, not reviewed'
tmp = p + '.tmp'; json.dump(out, open(tmp, 'w'), indent=1, ensure_ascii=False); os.replace(tmp, p)
print('merged', n, 'lane entries;', len(out), 'lessons in index.json')
