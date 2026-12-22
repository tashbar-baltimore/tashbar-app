# usage: wire.py n code game_id game_name does  -> program.json row + half.js line
import json, sys, re
n, code, gid, gname, does = sys.argv[1:6]
game = 'switch-yard' if not gid.startswith('case:') else 'case'
gid = gid.replace('case:', '')
P = 'docs/v2-all/program/program.json'
D = json.load(open(P))
def find(o):
    if isinstance(o, dict):
        if o.get('code') == code: return o
        for v in o.values():
            r = find(v)
            if r: return r
    if isinstance(o, list):
        for v in o:
            r = find(v)
            if r: return r
row = find(D)
row['lesson'] = '/grammar/g5-%s.html' % n
row['game'] = ('The Switch Yard, line %s %s' if game == 'switch-yard' else 'The Case Files, case %s %s') % (gid, gname)
open(P, 'w').write(json.dumps(D, indent=1, ensure_ascii=False) + '\n')
H = 'v2/app/games/half.js'; h = open(H).read()
key = "'grammar/g5-%s'" % n
if key not in h:
    name = 'The Switch Yard' if game == 'switch-yard' else 'The Case Files'
    line = "    %s: { game: '%s', name: '%s', skill: '%s', does: %s },\n" % (key, game, name, code, json.dumps(does))
    anchor = "    'grammar/g5-15': "
    i = h.index(anchor); j = h.index('\n', i) + 1
    h = h[:j] + line + h[j:]
    open(H, 'w').write(h)
print('wired', n, code, row['game'])
