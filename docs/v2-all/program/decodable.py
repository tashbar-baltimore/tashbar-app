#!/usr/bin/env python3
"""Decodable-words check for Word Study lessons (HoS 2026-12-16: "how can we expect the child to read
the word middle ... if we didn't teach those skills yet").

For each Level 2 Word Study unit (v2/app/g2-words/wsN.js) it lists every word a boy must READ
(story, sentences, choices, the note to fix, the opening) that uses a spelling pattern his book has
not taught yet by that unit. Allowed without a flag:
  - everything in her Level 1 (Grade 1) book: short vowels, blends, th sh ch tch wh ph ck ng,
    a_e i_e o_e u_e, e ee ea, o oa ow, i y igh, er ir ur or ar, ou ow oi oy;
  - the patterns of Level 2 units 1..N, and every spelling, review and heart word of units 1..N;
  - the heart words taught so far, the cast's names, Hebrew words, numbers.
Directions the voice reads aloud (say, hints, the teacher's notes) are listed apart, as lower
priority: keep them to easy words.
Usage: python3 docs/v2-all/program/decodable.py [--md docs/v2-all/DECODABLE.md]
"""
import json, re, sys, os, glob
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
SRC = os.path.join(ROOT, 'docs/v2-all/khaver-core/sources/spelling-g2.md')

# Patterns her Level 2 book teaches, by unit (regex on the word, lower case). A word matching a rule
# whose unit is later than the lesson's unit is flagged.
LATER = [
 (8,  r'c[eiy]|dge|ge$|g[iy](?!ve|ft|rl|n$)|ge(?!t|ar|ese|ck)', 'soft c or g'),
 (10, r'^(scr|spr|str|thr|spl|shr)', 'three-letter blend'),
 (11, r'ai|ay|eigh|ey$', 'long a team (ai, ay, eigh, ey)'),
 (12, r'ie$|ind$|ild$', 'long i (ie, ind, ild)'),
 (13, r'oe$|old$|ost$', 'long o (oe, old, ost)'),
 (14, r'ie[fv]|ey$|[^aeiou]y$', 'long e (ie, ey, y at the end)'),
 (15, r'ew|ue', 'long u (ew, ue)'),
 (16, r'^wr|^kn|^gn|mb$|sc[ei]|stle|sten|alk$|alf$', 'silent letter'),
 (18, r'ore|oar', 'or, ore, oar'),
 (19, r'eer|ere|ear', 'eer, ere, ear'),
 (20, r'are|air', 'are, air'),
 (23, r'oo|ui|ould', 'oo, ui, ould'),
 (24, r'aw|au|augh|ough|al[lkt]', 'aw, au, augh, ough, al'),
 (25, r'ead|eath|ouch|ouble|^gym|yth', 'short e as ea, short u as ou'),
 (28, r'[^aeiou]le$', 'consonant + le'),
]
ENDINGS = r'(ed|ing|est)$'           # no unit in her Level 2 book teaches endings
NOTEND = set('bring thing king ring sing wing string spring sting swing red bed fed led shed sled need seed feed weed speed best nest rest test west chest vest pest guest'.split())
IRREG = set('said says was were what who whom whose do does done of to two too you your they there their the a any many friend school once eye laugh could would should one come some'.split())
NAMES = set('avi dovid chaim naftali yehuda zaidy zeidy abba ima max dan eli moshe sruly ari zevi shmuli kalman rebbe reb shabbos sefarim sefer hashem gavi yossi shimon gedalya esther challah purim tzedakah'.split())  # cast names and Hebrew words (allowed: see above)
FIELDS_READ = ['SENT', 'CLUE', 'hook', 'par', 'warm', 'review', 'heart', 'RHY', 'opts', 'done', 'oops', 'who']
FIELDS_SAY = ['say', 'sortSay', 'sortHint', 'notes', 'why', 'hint', 'end', 'pay', 'title', 'label', 'c']   # 'c': the third speller's misspelling in Who's right? (ws-unit.js, MISTAKES 63), counted like the other spellers' 'say'

def units():
    rows = {}
    for line in open(SRC):
        m = re.match(r'\|\s*(\d+)\s*\|([^|]*)\|([^|]*)\|([^|]*)\|([^|]*)\|', line)
        if m:
            n = int(m.group(1)); rows[n] = [w.strip(' ’\'').lower() for g in m.groups()[2:] for w in re.split(r'[\s,]+', g) if w.strip()]
    return rows

def syll(w):
    w2 = w if re.search(r'[^aeiou]le$', w) else re.sub(r'(?<=[^aeiou])e[sd]?$', '', w)
    return max(1, len(re.findall(r'[aeiouy]+', w2)))

def strings(o, key=''):
    if isinstance(o, str): yield key, o
    elif isinstance(o, list):
        for x in o: yield from strings(x, key)
    elif isinstance(o, dict):
        for k, v in o.items():
            if k in ('pic', 'alt', 'id', 'kind', 'right', 'n', 'w', 'fix', 'groups', 'bin', 'tap', 'home'): continue
            yield from strings(v, k or key)

def words(t):
    t = re.sub(r'<[^>]+>', ' ', t); t = re.sub(r'/[a-z]+/', ' ', t)
    return [w.lower() for w in re.findall(r"[A-Za-z]+(?:'[a-z]+)?", t)]

def check(n, d, known):
    flags = {}
    for top in d:
        if top in ('skill', 'builds', 'groups', 'id'): continue
        for key, s in strings(d[top], top):
            read = top in FIELDS_READ and (key not in FIELDS_SAY or (top == 'hook' and key in ('title', 'label')))
            for w in words(s):
                base = w.split("'")[0]
                if base in known or base in NAMES or base in IRREG or len(base) <= 2: continue
                why = [lab for u, rx, lab in LATER if u > n and re.search(rx, base)]
                if re.search(ENDINGS, base) and len(base) > 4 and base not in NOTEND: why.append('ending -ed / -ing / -est (not taught)')
                if syll(base) >= 2 and n < 26 and not re.search(ENDINGS, base): why.append('two or more beats (syllables are Unit 26)')
                if why:
                    k = (w, '; '.join(why), 'reads' if read else 'hears')
                    flags[k] = flags.get(k, 0) + 1
    return flags

def main():
    U = units(); out = []; total = {'reads': 0, 'hears': 0}
    for f in sorted([p for p in glob.glob(os.path.join(ROOT, 'v2/app/g2-words/ws*.js')) if re.search(r'ws\d+\.js$', p)], key=lambda p: int(re.findall(r'ws(\d+)', p)[-1])):
        n = int(re.findall(r'ws(\d+)', f)[-1]); s = open(f).read()
        try: d = json.loads(s[s.index('WSU(') + 4:s.rindex(')')])
        except Exception as e: out.append(f'## Unit {n}: could not read ({e})'); continue
        known = set(w for u in range(1, n + 1) for w in U.get(u, []))
        fl = check(n, d, known)
        r = sorted(k for k in fl if k[2] == 'reads'); h = sorted(k for k in fl if k[2] == 'hears')
        total['reads'] += len(r); total['hears'] += len(h)
        out.append(f'## Level 2, Unit {n}: {len(r)} words he reads, {len(h)} in directions')
        for w, why, _ in r: out.append(f'- READS **{w}**: {why}')
        for w, why, _ in h: out.append(f'- hears {w}: {why}')
    head = [f'# Decodable-words report (made by docs/v2-all/program/decodable.py)', '',
            f'Words a boy must read that use a pattern not yet taught: **{total["reads"]}**. In directions (read aloud, lower priority): {total["hears"]}.',
            'A flag is a word to look at, not always a mistake: a reviewer decides. Fix by swapping in a taught word, or (rarely) by making it a taught heart word.', '']
    txt = '\n'.join(head + out) + '\n'
    if '--md' in sys.argv: open(os.path.join(ROOT, sys.argv[sys.argv.index('--md') + 1]), 'w').write(txt)
    print('\n'.join(head[:3])); print('\n'.join(l for l in out if l.startswith('## ')))
main()
