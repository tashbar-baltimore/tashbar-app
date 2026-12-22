# usage: python3 addlv.py spec.py  -- spec defines LV = [dict(id, ch, op, skill, name, comment, items=[...], steps=[3 strings])]
import json, sys, re
F = 'v2/app/games/switch-yard/bank.js'
src = open(F).read()
spec = {}; exec(open(sys.argv[1]).read(), spec)
for L in spec['LV']:
    if re.search(r'\{id: "%s"' % L['id'], src): print('skip', L['id']); continue
    after = L['after']
    # items: after the block of `after`... we insert before the next level block that follows it
    m = re.search(r'\n  %s: \[.*?\n  \],?\n' % after, src, re.S)
    if not m: m = re.search(r'\n  %s: \[.*?\n  \]' % after, src, re.S)
    blk = m.group(0)
    items = ',\n'.join('    ' + json.dumps(i, ensure_ascii=False) for i in L['items'])
    new = '  %s: [   /* %s */\n%s\n  ],\n' % (L['id'], L['comment'], items)
    end = m.end()
    # ensure the block we follow ends with a comma
    src = src[:end] + new + src[end:]
    lv = '  {id: "%s", ch: "%s", op: "%s", skill: "%s", name: %s},\n' % (L['id'], L['ch'], L['op'], L['skill'], json.dumps(L['name']))
    m2 = re.search(r'  \{id: "%s",[^\n]*\n' % after, src)
    src = src[:m2.end()] + lv + src[m2.end():]
    st = '    %s: %s,\n' % (L['id'], json.dumps(L['steps'], ensure_ascii=False))
    m3 = re.search(r'\n    %s: \[[^\n]*\n' % after, src)
    src = src[:m3.end()] + st + src[m3.end():]
    print('added', L['id'])
open(F, 'w').write(src)
