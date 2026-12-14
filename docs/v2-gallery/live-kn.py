#!/usr/bin/env python3
"""Turns a live K Numbers capture (scratch cap-kn.js: kn-manifest.json + jpgs) into gallery manifest zz-live-kn.json.
One section per game: its start screen, then every round, the wrong move and the end, with what the voice says.
Usage: python3 live-kn.py <capture dir> <site dir> <manifest dir>"""
import json, sys, os, shutil
cap, site, mdir = sys.argv[1:4]
UNIT_PIECE = {1: 'pr253', 2: 'pr365', 3: 'pr366', 4: 'pr368', 5: 'pr373', 6: 'pr582', 7: 'pr600', 8: 'pr602'}
games = json.load(open(os.path.join(cap, 'kn-manifest.json')))
out = {}
for g in games:
    pid = UNIT_PIECE.get(int(g['unit']))
    shots = [s for s in g['shots'] if s.get('f')]
    if not pid or not shots: continue
    d = os.path.join(site, 'shots', pid); os.makedirs(d, exist_ok=True)
    for s in shots: shutil.copy(os.path.join(cap, s['f']), os.path.join(d, 'live-' + s['f']))
    m = out.setdefault(pid, {'id': pid, 'live': True, 'shots': []})
    rounds = sum(1 for s in shots if s['cap'].startswith('Round') and 'second try' not in s['cap'])
    m['shots'].append({'i': len(m['shots']) + 1, 'title': g['title'], 'kick': f'{rounds} rounds, played live',
                       'a': f'{pid}/live-{shots[0]["f"]}', 'note': shots[0]['cap'],
                       'more': [{'cap': s['cap'], 'f': f'{pid}/live-{s["f"]}'} for s in shots[1:]]})
json.dump(list(out.values()), open(os.path.join(mdir, 'zz-live-kn.json'), 'w'), indent=1)
print({k: len(v['shots']) for k, v in out.items()})
