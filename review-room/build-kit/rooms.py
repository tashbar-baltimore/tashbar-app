#!/usr/bin/env python3
"""Assemble one folder per Review Room from the master folder (this Review Room tree).
Usage: python3 build-kit/rooms.py [outdir=/home/user/rooms]
Each room gets: index.html, art.js, room.json, lessons/{index,ladders,plan}.json, its own lessons/T-*.json,
the pics/ its lessons use, and shots/ named after its jobs. Prints the file count per room (must be <= 512)."""
import json, os, re, shutil, sys
M = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = sys.argv[1] if len(sys.argv) > 1 else '/home/user/rooms'
cfg = json.load(open(f'{M}/build-kit/rooms.json'))
plan = json.load(open(f'{M}/lessons/plan.json'))
index = json.load(open(f'{M}/lessons/index.json'))
where = {}
for s in plan['strands']:
    for g, ls in s['grades'].items():
        for l in ls:
            if l.get('job'): where[l['job']] = (s['strand'], g)
def room_of(job):
    for r in cfg['rooms']:
        if job in r.get('jobs', []): return r['id']
    if job in where:
        st, g = where[job]
        for r in cfg['rooms']:
            if r['strand'] == st and g in r['grades']: return r['id']
    return 'home'
pics = {f[:-5] for f in os.listdir(f'{M}/pics') if f.endswith('.webp')}
def strings(x):
    if isinstance(x, dict):
        for v in x.values(): yield from strings(v)
    elif isinstance(x, list):
        for v in x: yield from strings(v)
    elif isinstance(x, str): yield x
only = sys.argv[2:]
links = {}
for e in index:
    rid = room_of(e['job']); rr = next(x for x in cfg['rooms'] if x['id'] == rid)
    if rid == 'home' or e['job'] in rr.get('live', []):
        if rr.get('url'): links[e['job']] = rr['url']
    elif cfg.get('legacy'): links[e['job']] = cfg['legacy']['url']
total = {}
for r in cfg['rooms']:
    if only and r['id'] not in only: continue
    d = f"{OUT}/{r['id']}"
    shutil.rmtree(d, ignore_errors=True); os.makedirs(d + '/lessons'); os.makedirs(d + '/pics'); os.makedirs(d + '/shots')
    for f in ('index.html', 'art.js'): shutil.copy(f'{M}/{f}', d)
    live = set(r.get('live', [])) if r['id'] != 'home' else {e['job'] for e in index if room_of(e['job']) == 'home'}
    mine = [e for e in index if room_of(e['job']) == r['id'] and e['job'] in live]
    json.dump(mine, open(d + '/lessons/index.json', 'w'), indent=1, ensure_ascii=False)
    for f in ('ladders.json', 'plan.json', 'status.json'): shutil.copy(f'{M}/lessons/{f}', d + '/lessons')
    json.dump({'id': r['id'], 'name': 'Tashbar Review Rooms', 'links': links,
               'rooms': [{k: x[k] for k in ('id', 'name', 'strand', 'grades', 'url')} for x in cfg['rooms']]},
              open(d + '/room.json', 'w'), indent=1, ensure_ascii=False)
    used = set()
    for e in mine:
        shutil.copy(f"{M}/{e['file']}", d + '/lessons')
        L = json.load(open(f"{M}/{e['file']}"))
        used |= {s for s in strings(L) if s in pics}
        for s in strings(e):
            if s.startswith('shots/') and os.path.exists(f'{M}/{s}'): shutil.copy(f'{M}/{s}', d + '/shots')
    for p in used: shutil.copy(f'{M}/pics/{p}.webp', d + '/pics')
    n = sum(len(fs) for _, _, fs in os.walk(d)); total[r['id']] = n
    print(f"{r['id']:8} lessons {len(mine):3}  pics {len(used):3}  files {n}{'  OVER 512!' if n > 512 else ''}")

# ---- what changed since the last publish of each room ----
import hashlib
pub = cfg.setdefault('published', {})
for r in cfg['rooms']:
    if only and r['id'] not in only: continue
    d = f"{OUT}/{r['id']}"; cur = {}
    for dp, _, fs in os.walk(d):
        for f in fs:
            p = os.path.join(dp, f); cur[os.path.relpath(p, d)] = hashlib.sha256(open(p, 'rb').read()).hexdigest()
    old = pub.get(r['id'], {})
    ch = [{'as': k, 'path': f'{d}/{k}'} for k in sorted(cur) if old.get(k) != cur[k]]
    gone = [k for k in old if k not in cur]
    json.dump({'files': ch, 'remove': gone}, open(f"{OUT}/{r['id']}.changed.json", 'w'))
    json.dump(cur, open(f"{OUT}/{r['id']}.state.json", 'w'))
    print(f"  {r['id']}: {len(ch)} changed, {len(gone)} to remove")
