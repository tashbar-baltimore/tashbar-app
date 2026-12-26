# REV-STEPNOW-ENTER: reads 'TRACE <tag> [[ms, [x,y]|null, roadMode, stepnow], ...]' lines (pk1-trace.js, 100 ms samples from his code)
# and reports when Start is first visible, and every move of its centre of more than 30 px after that (a moving target).
import json, sys, re
for f in sys.argv[1:]:
    for line in open(f):
        m = re.match(r'TRACE (\S+ \S+) (\[.*\])\s*$', line)
        if not m: continue
        T = json.loads(m.group(2)); first = next((s for s in T if s[1]), None)
        if not first: print(f.split('/')[-1], m.group(1), 'Start NEVER visible in', T[-1][0], 'ms; modes', sorted({s[2] for s in T if s[2]})); continue
        moves, prev, gone = [], first, []
        for s in T[T.index(first) + 1:]:
            if not s[1]: gone.append(s[0]); continue
            d = abs(s[1][0] - prev[1][0]) + abs(s[1][1] - prev[1][1])
            if d > 30: moves.append('%d ms: %s -> %s (%s%s)' % (s[0], prev[1], s[1], s[2], ', pinned' if s[3] else ''))
            prev = s
        print(f.split('/')[-1], m.group(1), 'first visible %d ms at %s (%s%s)' % (first[0], first[1], first[2], ', pinned' if first[3] else ''),
              '| moves after: %d' % len(moves), ('| hidden again at ' + str(gone[:3])) if gone else '', *(['\n    ' + x for x in moves[:6]]))
