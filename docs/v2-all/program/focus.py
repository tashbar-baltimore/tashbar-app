#!/usr/bin/env python3
"""Focus check (HoS 2026-12-16: "you're not drawing the reader's attention to the right parts").
Lists, per lesson file, the things a script can find; a reviewer judges the rest with RULES.md rule 14:
  1. a sentence a boy reads that starts with a small letter ("flour and flower sound the same.");
  2. a Word Study opening (hook) that mixes its examples and its point in one list instead of
     hook.pair + hook.point (the side-by-side layout, model: v2/app/g4-words/ws27.js).
Grammar practice sentences that are MEANT to need a capital are skipped when the line says capital.
Reads the lesson files of every maker (v2/app/g*-*, grammar) and the JSON lessons (writing, review-room).
Usage: python3 docs/v2-all/program/focus.py [--md docs/v2-all/FOCUS.md]"""
import re, glob, os, sys, collections
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
def jstrings(line):
    """(start, end, quote, body) of each quoted string on a line, escapes and // comments respected."""
    out = []; i = 0; n = len(line)
    while i < n:
        c = line[i]
        if c == '/' and line[i:i+2] == '//': break
        if c in '\'"':
            j = i + 1
            while j < n and line[j] != c:
                j += 2 if line[j] == '\\' else 1
            if j >= n: break  # no closing quote on this line: an apostrophe in words, not a string
            out.append((i, j + 1, c, line[i+1:j])); i = j + 1
        else: i += 1
    return out
out = []; tot = collections.Counter()
for f in sorted(glob.glob(os.path.join(ROOT, 'v2/app/g*-*/*.js')) + glob.glob(os.path.join(ROOT, 'v2/app/grammar/*.js'))):
    if re.search(r'unit\.js$|bank|data\.js$', f): continue
    s = open(f).read(); rel = os.path.relpath(f, ROOT); items = []
    hdr = s.find('*/') if s.lstrip().startswith('/*') else -1; hdrl = s[:hdr].count('\n') + 1 if hdr > 0 else 0
    for ln, line in enumerate(s.split('\n'), 1):
        if ln <= hdrl or re.search(r'capital|fix the|needs a', line, re.I): continue
        if line.lstrip().startswith(('/*', '//', '* ')): continue  # a comment
        if rel.endswith('grammar/g3-3.js') or "S('" in line: continue  # sentences he fixes (the capitals lesson; show: S('...') to fix): small on purpose  # the file's header comment is not read by a boy
        for _a, _b, _q, body in jstrings(line):
            if not 8 <= len(body) <= 240: continue
            if line[:_a].rstrip().endswith(('+', '${')) or re.search(r'\+ \([^()]*[?:]\s*$', line[:_a]): continue  # the end of a joined string (n + ' is bigger.'): it does not start a sentence
            m = type('M', (), {'group': lambda self, k, b=body: b})()
            if 'parts:' in line and re.match(r'\s*<b>[^<]{1,6}</b>\s*:', m.group(2)): continue  # a sound-box label: the letters as written (te, cru)
            t = re.sub(r'<[^>]+>', '', m.group(2)).strip()
            t = re.sub(r'\s*\([^()]*\)$', '', t)  # a closing aside '(Not in wind.)': the sentence before it ends with the mark
            if ' ' in t and re.search(r'[.!?]$', t) and re.match(r'[a-z]', t) and '___' not in t and not re.match(r'[a-z]+ ?[·=+(/−×÷<>]', t):
                items.append(f'  - line {ln}: small first letter: "{t[:90]}"'); tot['small letter'] += 1
    if 'WSU(' in s and re.search(r'hook:\s*\{', s) or '"hook"' in s:
        if 'WSU(' in s and not re.search(r'\bpair\s*:|"pair"\s*:', s):  # 'pair' alone matched 'repair'
            items.append('  - opening: examples and point in one list: use hook.pair + hook.point'); tot['opening'] += 1
    if items: out.append(f'- **{rel}**\n' + '\n'.join(items))
# the JSON lessons (writing, the reading Review Rooms): only the lines he reads, by key (not the pieces he taps or builds, not notes)
import json
READ = {'say', 'text', 'q', 'hint', 'showWhy', 'title', 'button', 'guide', 'why'}
for f in sorted(glob.glob(os.path.join(ROOT, 'v2/app/writing/lessons/W-*.json')) + glob.glob(os.path.join(ROOT, 'review-room/lessons/T-*.json'))):
    rel = os.path.relpath(f, ROOT); items = []
    def walk(o, where):
        if isinstance(o, dict):
            for k, v in o.items():
                if k in ('meta', 'NOTE', 'gates', 'notes', 'builderNotes'): continue
                if k in READ and isinstance(v, str):
                    t = re.sub(r'<[^>]+>', '', v).strip(); t = re.sub(r'\s*\([^()]*\)$', '', t)
                    if ' ' in t and re.search(r'[.!?]$', t) and re.match(r'[a-z]', t):
                        items.append(f'  - {where} {k}: small first letter: "{t[:90]}"'); tot['small letter'] += 1
                else: walk(v, where)
        elif isinstance(o, list):
            for i, x in enumerate(o): walk(x, where if where else f'scene {i + 1}')
    try: walk(json.load(open(f)), '')
    except ValueError: continue
    if items: out.append(f'- **{rel}**\n' + '\n'.join(items))
head = ['# Focus report (made by docs/v2-all/program/focus.py)', '',
        f'Sentences starting with a small letter: **{tot["small letter"]}**. Word Study openings to put side by side: **{tot["opening"]}**.',
        'These are the parts a script can find. Rule 14 (RULES.md) is checked on every screen by the reviewer: what is the one point, and is it the biggest thing?', '']
txt = '\n'.join(head + out) + '\n'
if '--md' in sys.argv: open(os.path.join(ROOT, sys.argv[sys.argv.index('--md') + 1]), 'w').write(txt)
print('\n'.join(head[:3]))
