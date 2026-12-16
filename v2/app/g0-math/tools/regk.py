"""Add a Level K math row: python3 regk.py page code skill game pics(comma)"""
import sys, json, os
os.chdir('/home/user/tashbar-app')
page, code, skill, game, pics = sys.argv[1:6]
p = 'docs/v2-all/program/program.json'; s = open(p).read()
row = '     {\n      "skill": "%s",\n      "lesson": "/g0-math/%s.html",\n      "source": "Mrs. Khaver\'s 10-20+ kg math book order (sources/math-her-books.md)",\n      "code": "%s",\n      "game": "%s"\n     }' % (skill, page, code, game)
i = s.index('"name": "Math"'); j = s.index('"grades": {', i) + len('"grades": {')
if '"K": [' in s[j:j+20]:
    k = s.index('\n    ],', j); s = s[:k] + ',\n' + row + s[k:]
else:
    s = s[:j] + '\n    "K": [\n' + row + '\n    ],' + s[j:]
open(p, 'w').write(s); json.load(open(p))
p = 'art/CATALOG.md'; L = open(p).read().split('\n'); n = 0
for i, l in enumerate(L):
    for k in pics.split(','):
        if l.startswith('| ' + k + ' '):
            c = l.split(' | '); u = '2.0 v2/app/g0-math/%s.js' % page
            c[9] = u if c[9] == 'not used yet' else c[9] + '; ' + u; L[i] = ' | '.join(c); n += 1
open(p, 'w').write('\n'.join(L)); print('catalog rows', n)
