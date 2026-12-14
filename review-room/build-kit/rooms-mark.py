#!/usr/bin/env python3
"""rooms-mark.py <outdir> <room-id> <new-version>: after a successful publish, record the room's files and live version in rooms.json."""
import json, sys, os
M = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out, rid, ver = sys.argv[1:4]
c = json.load(open(f'{M}/build-kit/rooms.json'))
c.setdefault('published', {})[rid] = json.load(open(f'{out}/{rid}.state.json'))
next(r for r in c['rooms'] if r['id'] == rid)['version'] = ver
json.dump(c, open(f'{M}/build-kit/rooms.json', 'w'), indent=1, ensure_ascii=False)
print('marked', rid, ver)
