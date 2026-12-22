#!/usr/bin/env python3
"""Rule 11 for Reading Level 2 lessons (RD-BUILD 2026-12-22): every word on screen uses only what her Level 2 book has taught by
the lesson's unit (reading-L2-plan.md: r2-1 unit 6, r2-2 12, r2-3 20, r2-4 24, r2-5 30), checked with decodable.py's own rules
(LATER patterns, unit word lists, heart words, no -ed/-ing/-est, no two-beat words before Unit 26), plus the plan's hand rules:
ou/ow before Unit 21, oi/oy before 22. Words named in the lesson's comment "RD-READ-OK: ..." are allowed (Hebrew words, names).
Usage: python3 docs/v2-all/program/rd-read2.py reading/r2-1 [reading/r2-2 ...]"""
import json, os, re, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(os.path.dirname(HERE)))
src = open(os.path.join(HERE, 'decodable.py')).read(); src = src[:src.rindex('main()')]
G = {'__file__': os.path.join(HERE, 'decodable.py')}; exec(src, G)
UNIT = {'r2-1': 6, 'r2-2': 12, 'r2-3': 20, 'r2-4': 24, 'r2-5': 30}
U = G['units']()
L1HEART = set('the have give love done been great do who eye buy warm word could four would should was to said of put full you what are were one two they there once does come some again many'.split())   # Word Study Level 1 heart words (all of Level 1 comes before Level 2)
for page in sys.argv[1:]:
    n = UNIT[page.split('/')[-1]]
    known = set(w for u in range(1, n + 1) for w in U.get(u, []))
    m = re.search(r'RD-READ-OK:([^*\n]*)', open(os.path.join(ROOT, 'v2/app', page + '.js')).read())
    ok = set(x.strip().split()[0].lower() for x in (m.group(1).split(',') if m else []) if x.strip())
    ws = json.loads(subprocess.check_output(['node', os.path.join(HERE, 'rd-read.js'), page, '--dump'], text=True))
    flags = {}
    for w, where in ws:
        if w in known or w in G['NAMES'] or w in G['IRREG'] or w in L1HEART or w in ok or len(w) <= 2: continue
        why = [lab for u, rx, lab in G['LATER'] if u > n and re.search(rx, w)]
        if n < 21 and re.search(r'ou|ow(?!n?$)', w) and not re.search(r'ow$', w): why.append('ou/ow (Unit 21)')
        if n < 22 and re.search(r'oi|oy', w): why.append('oi/oy (Unit 22)')
        if re.search(G['ENDINGS'], w) and len(w) > 4 and w not in G['NOTEND']: why.append('-ed/-ing/-est')
        if G['syll'](w) >= 2 and n < 26 and not re.search(G['ENDINGS'], w): why.append('two beats')
        if why: flags.setdefault((w, '; '.join(why)), set()).add(where)
    scr = sorted(k for k, v in flags.items() if 'screen' in v); sp = sorted(k for k, v in flags.items() if 'screen' not in v)
    print(f'{page} (unit {n}): {len(scr)} on screen' + (': ' + ', '.join(f'{w} ({y})' for w, y in scr) if scr else '') + (' | spoken only: ' + ', '.join(w for w, _ in sp) if sp else ''))
