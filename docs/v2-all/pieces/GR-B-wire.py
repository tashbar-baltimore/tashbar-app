#!/usr/bin/env python3
"""GR-B wiring: python3 wire.py <spec.json>. spec: {n, code, title, game:'sy'|'case', id, name, op, ch, does, items:[...], steps:[3 lines], ask?}
Does: program.json row lesson + game, test list (after g5-(n-1) or nearest built), half.js line, switch-yard level (items, level, steps)."""
import json, sys, re, os
REPO = '/home/user/tashbar-app'
sp = json.load(open(sys.argv[1])); n = sp['n']; page = 'grammar/g5-%d' % n
def rw(p, f):
    p = os.path.join(REPO, p); s = open(p).read(); t = f(s)
    if t != s: open(p, 'w').write(t); print('  wrote', p[len(REPO)+1:])
    else: print('  same', p[len(REPO)+1:])
# program.json: the row with this code
def prog(s):
    i = s.index('"code": "%s"' % sp['code'])
    a = s.rindex('{', 0, i); b = s.index('}', i)
    row = s[a:b]
    row2 = re.sub(r'"lesson": "[^"]*"', '"lesson": "/grammar/g5-%d.html"' % n, row)
    gname = ('The Switch Yard, line %s %s' if sp['game'] == 'sy' else 'The Case Files, level %s %s') % (sp['id'], sp['name'])
    row2 = re.sub(r'"game": "[^"]*"', '"game": "%s"' % gname.replace('"', '\\"'), row2)
    return s[:a] + row2 + s[b:]
rw('docs/v2-all/program/program.json', prog)
# test list
def tests(s):
    if "{ page: '%s'," % page in s: return s
    for k in range(n - 1, 0, -1):
        m = "{ page: 'grammar/g5-%d', minPaid: 27, product: " % k
        if m in s:
            i = s.index(m); j = s.index('}', i) + 1
            return s[:j] + ", { page: '%s', minPaid: 27, product: 4 }" % page + s[j:]
    raise SystemExit('no anchor in test list')
rw('v2/tests/g2-math-pv.js', tests)
# half.js
def half(s):
    if "'%s':" % page in s: return s
    if sp['game'] == 'sy':
        anchor = "    'grammar/g5-49': {"; line = "    '%s': { game: 'switch-yard', name: 'The Switch Yard', skill: '%s', does: %s },\n" % (page, sp['code'], json.dumps(sp['does']))
    else:
        anchor = "    'grammar/g5-45': {"; line = "    '%s': { game: 'case', name: 'The Case Files', skill: '%s', does: %s },\n" % (page, sp['code'], json.dumps(sp['does']))
    i = s.index(anchor); j = s.index('\n', i) + 1
    return s[:j] + line + s[j:]
rw('v2/app/games/half.js', half)
if sp['game'] == 'sy':
    def bank(s):
        if '{id: "%s"' % sp['id'] in s: return s
        items = '  %s: [   /* %s (%s): %s */\n' % (sp['id'], sp['code'], page, sp.get('note', sp['does'])) + ',\n'.join('    ' + json.dumps(x, ensure_ascii=False) for x in sp['items']) + '\n  ],\n'
        i = s.index('  CL5: [   /* GRAM.L05.40'); s = s[:i] + items + s[i:]
        lv = '  {id: "%s", ch: "%s", op: "%s", skill: "%s", name: %s},\n' % (sp['id'], sp['ch'], sp['op'], sp['code'], json.dumps(sp['name'], ensure_ascii=False))
        i = s.index('  {id: "CL5", ch: "q5b"'); j = s.index('\n', i) + 1; s = s[:j] + lv + s[j:]
        st = '    %s: %s,\n' % (sp['id'], json.dumps(sp['steps'], ensure_ascii=False))
        i = s.index('    CL5: ["Read the yellow part."'); j = s.index('\n', i) + 1; s = s[:j] + st + s[j:]
        if sp.get('ask'):
            s = s.replace('  var ASK_LV = { ', '  var ASK_LV = { "%s": %s, ' % (sp['id'], json.dumps(sp['ask'])), 1)
        return s
    rw('v2/app/games/switch-yard/bank.js', bank)
if sp['game'] == 'case':
    def cbank(s):
        if '"%s": [' % sp['id'] in s: return s
        items = '    "%s": [\n' % sp['id'] + ',\n'.join('      ' + json.dumps(x, ensure_ascii=False) for x in sp['items']) + '],\n'
        i = s.index('    "G545": ['); s = s[:i] + items + s[i:]
        lv = '    ["%s", "c4", "%s", %s],\n' % (sp['id'], sp['code'], json.dumps(sp['name'], ensure_ascii=False))
        i = s.index('    ["G545", "c4", "MECH.L05.09"'); j = s.index('\n', i) + 1; s = s[:j] + lv + s[j:]
        return s
    rw('v2/app/games/case/bank.js', cbank)
    def chelp(s):
        if '"%s": [' % sp['id'] in s: return s
        s = s.replace('var LHOW = {', 'var LHOW = {"%s": %s, ' % (sp['id'], json.dumps(sp['steps'], ensure_ascii=False)), 1)
        s = s.replace('var LEX = {', 'var LEX = {"%s": %s, ' % (sp['id'], json.dumps(sp['ex'], ensure_ascii=False)), 1)
        if sp.get('ask'): s = s.replace('var LASK = {', 'var LASK = {"%s": %s, ' % (sp['id'], json.dumps(sp['ask'], ensure_ascii=False)), 1)
        if sp.get('rule'): s = s.replace('var LRULE = {', 'var LRULE = {"%s": %s, ' % (sp['id'], json.dumps(sp['rule'], ensure_ascii=False)), 1)
        return s
    rw('v2/app/games/case/help.js', chelp)
