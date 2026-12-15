#!/usr/bin/env python3
"""2.0 gallery: collects the screen pictures each 2.0 pull request's builder saved in v2/screens/,
and stacks each game's moments (start, middle, wrong tap, end ...) into one tall picture per game.
Usage: python3 collect-screens.py <prfiles dir> <cache dir> <site dir> <manifest out> [pr numbers...]
  <prfiles dir>/<n>.txt = "status path" lines (GitHub pulls/<n>/files, every page); <n>.sha = head sha.
A picture already used by an earlier piece (stacked pull requests repeat earlier units) is skipped.
"""
import sys, os, json, re, subprocess
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
PRF, CACHE, SITE, MAN = sys.argv[1:5]
ONLY = set(sys.argv[5:])
HERE = os.path.dirname(os.path.abspath(__file__))
pieces = [p for p in json.load(open(os.path.join(HERE, 'pieces.json'))) if p.get('pr')]
IMG = re.compile(r'^v2/screens/.*\.(png|jpe?g|webp)$', re.I)
FIRST = re.compile(r'(opener|intro|meet|map|path|story|welcome|signin|sign-in|home|menu)', re.I)
LAST = re.compile(r'(check|mastery|review|bonus|graduat|certif|done|end)', re.I)
def natkey(s): return [int(t) if t.isdigit() else t for t in re.split(r'(\d+)', s)]
def gamekey(path):
    d, f = os.path.split(path[len('v2/screens/'):])
    f = re.sub(r'\.(png|jpe?g|webp)$', '', f, flags=re.I)
    base = re.split(r'[-_](chromebook|phone|cb|desktop|laptop)', f)[0]
    return (d + '/' + base) if d else base
def human(k):
    t = k.split('/')[-1]
    t = re.sub(r'^unit\d+[-_]?', '', t)
    t = re.sub(r'^u(\d+)g(\d+)$', r'Unit \1, game \2', t)
    t = t.replace('-', ' ').replace('_', ' ').strip()
    return (t[:1].upper() + t[1:]) if t else k
def moment(path):
    f = os.path.basename(path)
    m = re.split(r'(chromebook|phone|cb)', f)
    s = m[-1] if len(m) > 1 else ''
    s = re.sub(r'\.(png|jpe?g|webp)$', '', s, flags=re.I).strip('-_ ')
    s = re.sub(r'^\d+[-_]?', '', s).replace('-', ' ').replace('_', ' ')
    return s or 'screen'
claimed = set(); out = []
for p in pieces:
    n = str(p['pr'])
    if ONLY and n not in ONLY: continue
    fn = os.path.join(PRF, n + '.txt')
    if not os.path.exists(fn): continue
    sha = open(os.path.join(PRF, n + '.sha')).read().strip()
    paths = [l.split(' ', 1)[1].strip() for l in open(fn) if l.strip() and not l.startswith('removed')]
    paths = [x for x in paths if IMG.match(x)]
    have = set(paths)
    keep = []
    for x in paths:
        if 'phone' in os.path.basename(x).lower():
            twin = x.replace('phone', 'chromebook')
            if twin in have: continue
        if x in claimed: continue
        keep.append(x)
    for x in keep: claimed.add(x)
    # download
    def dl(x):
        dst = os.path.join(CACHE, n, x)
        if os.path.exists(dst) and os.path.getsize(dst) > 0: return
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        subprocess.run(['curl', '-s', '-f', '-o', dst, f'https://raw.githubusercontent.com/tashbar-baltimore/tashbar-app/{sha}/{x}'])
    with ThreadPoolExecutor(8) as ex: list(ex.map(dl, keep))
    groups = {}
    for x in keep: groups.setdefault(gamekey(x), []).append(x)
    def order(k): return (0 if FIRST.search(k) else 2 if LAST.search(k) else 1, natkey(k))
    shots = []; i = 0
    os.makedirs(os.path.join(SITE, 'shots', p['id']), exist_ok=True)
    blocks, run = [], []
    for k in sorted(groups, key=order):
        fr = sorted(groups[k], key=natkey)
        if len(fr) == 1:
            run.append((k, fr[0]))
            if len(run) == 4: blocks.append((', '.join(human(x) for x, _ in run), [f for _, f in run], True)); run = []
            continue
        if run: blocks.append((', '.join(human(x) for x, _ in run), [f for _, f in run], True)); run = []
        blocks.append((human(k), fr, False))
    if run: blocks.append((', '.join(human(x) for x, _ in run), [f for _, f in run], True))
    for title, fr, single in blocks:
        ims = []
        for x in fr:
            try:
                im = Image.open(os.path.join(CACHE, n, x)).convert('RGB')
            except Exception:
                continue
            w = 1000 if im.width > im.height else 420
            im = im.resize((w, max(1, int(im.height * w / im.width))))
            ims.append((x, im))
        if not ims: continue
        # stack in parts of at most ~9000 px
        parts, cur, h = [], [], 0
        for x, im in ims:
            if cur and h + im.height > 9000: parts.append(cur); cur, h = [], 0
            cur.append((x, im)); h += im.height + 18
        if cur: parts.append(cur)
        for pi, part in enumerate(parts):
            i += 1
            W = max(im.width for _, im in part); H = sum(im.height for _, im in part) + 18 * (len(part) - 1)
            can = Image.new('RGB', (W, H), (229, 220, 203)); y = 0
            for _, im in part:
                can.paste(im, ((W - im.width) // 2, y)); y += im.height + 18
            name = f'{p["id"]}/{i:02d}.jpg'
            can.save(os.path.join(SITE, 'shots', name), quality=68, optimize=True)
            moments = ' · '.join((human(gamekey(x)) if single else moment(x)) for x, _ in part)
            shots.append({'i': i, 'title': title + (f' (part {pi + 1})' if len(parts) > 1 else ''), 'kick': f'{len(part)} picture{"s" if len(part) > 1 else ""}, top to bottom: {moments}', 'a': name})
    if shots:
        out.append({'id': p['id'], 'shots': shots, 'from': 'builder screens'})
    print(p['id'], len(keep), 'pictures,', len(shots), 'games', flush=True)
old = json.load(open(MAN)) if os.path.exists(MAN) else []
ids = {m['id'] for m in out}
json.dump([m for m in old if m['id'] not in ids] + out, open(MAN, 'w'), indent=1)
