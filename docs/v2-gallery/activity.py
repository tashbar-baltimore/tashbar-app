#!/usr/bin/env python3
"""Who is working on what: every branch with a commit in the last N days (default 7), its area, last commit, open pull request.
Reads git (run `git fetch origin '+refs/heads/*:refs/remotes/origin/*'` first) and GitHub's open pull requests (gh api).
Writes <manifest dir>/activity.json; build-site.py shows it as the "Now being worked on" board on the home page.
Usage: python3 activity.py <manifest dir> [days]"""
import json, subprocess, sys, datetime, os
out = sys.argv[1]; days = int(sys.argv[2]) if len(sys.argv) > 2 else 7
def sh(*a): return subprocess.run(a, capture_output=True, text=True).stdout
since = (datetime.datetime.now(datetime.timezone.utc) - datetime.timedelta(days=days)).strftime('%Y-%m-%d')
prs = {}
for page in (1, 2):
    for p in json.loads(sh('gh', 'api', f'repos/tashbar-baltimore/tashbar-app/pulls?state=open&per_page=100&page={page}') or '[]'):
        prs[p['head']['ref']] = {'n': p['number'], 'title': p['title']}
AREAS = [('review-room/', '2.0 Reading comprehension (Review Rooms)'), ('v2/app/royal', '2.0 Royal Road (the front world)'), ('v2/', '2.0 app'),
         ('docs/extras/', 'Extras (electives, trades, life skills)'), ('keser/', 'Keser Girls 3.0'), ('docs/games/', 'Games sprint'),
         ('src/games', 'Games sprint'), ('src/U_', '1.0 core lessons'), ('src/', '1.0 app'), ('art/', 'Art library'), ('docs/', 'Plans and boards'), ('tools/', 'Tools')]
rows = []
for line in sh('git', 'for-each-ref', '--sort=-committerdate', 'refs/remotes/origin', '--format=%(committerdate:iso-strict)|%(refname:lstrip=3)|%(subject)').splitlines():
    d, ref, subj = line.split('|', 2)
    if d[:10] < since: break
    if ref in ('main', 'HEAD') or ref.startswith(('claude/seat-', 'claude/claim-')) or subj.startswith(('keep-alive', 'claim ', 'takeover', 'release')): continue
    files = sh('git', 'diff', '--name-only', f'origin/main...origin/{ref}').split()
    if not files: continue
    area = 'Other'
    for pre, name in AREAS:
        if any(f.startswith(pre) for f in files): area = name; break
    if ref.startswith('claude/work-game') or 'game' in ref.lower() and area in ('1.0 app', 'Other'): area = 'Games sprint'
    if subj.startswith('Merge '): subj = sh('git', 'log', '-1', '--no-merges', '--format=%s', f'origin/{ref}').strip() or subj
    rows.append({'area': area, 'branch': ref, 'when': d[:16].replace('T', ' '), 'last': subj[:160], 'pr': prs.get(ref), 'files': len(files)})
os.makedirs(out, exist_ok=True)
json.dump({'made': datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%d %H:%M UTC'), 'days': days, 'rows': rows}, open(os.path.join(out, 'activity.json'), 'w'), indent=1)
from collections import Counter
print(len(rows), Counter(r['area'] for r in rows))
