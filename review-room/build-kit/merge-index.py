#!/usr/bin/env python3
"""merge-index.py: merge every build-kit/lane-*/index-T-*.json entry into lessons/index.json by job id (replace or append, sorted by job). Safe to run again."""
import json, glob, os
M = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = f'{M}/lessons/index.json'
I = json.load(open(p)); by = {e['job']: e for e in I}
n = 0
for f in sorted(glob.glob(f'{M}/build-kit/lane-*/index-T-*.json')):
    e = json.load(open(f)); by[e['job']] = e; n += 1
out = [by[k] for k in sorted(by)]
tmp = p + '.tmp'; json.dump(out, open(tmp, 'w'), indent=1, ensure_ascii=False); os.replace(tmp, p)
print('merged', n, 'lane entries;', len(out), 'lessons in index.json')
