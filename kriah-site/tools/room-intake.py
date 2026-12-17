#!/usr/bin/env python3
"""Bring the reading-room pictures (orders KRIAH-ROOMS-1 and -2) into the shared art library, ready for the site.

Run:  python3 -I kriah-site/tools/room-intake.py <folder with the arrived PNGs> [--sheet <folder for check pictures>]

For every arrived file named kk-room-*, kk-door-* or kk-icon-* (and nothing else):
  - a picture that came on a flat green (#00FF00) or magenta (#FF00FF) background instead of a transparent one gets its
    background taken out (soft edge, the green or magenta spill taken off the outline);
  - the original goes to art/originals/ (JPEG for an opaque room, PNG for a transparent piece; at most 1.5 MB);
  - the app-ready picture goes to art/pics/ as WebP (at most 1,100 px wide and 200 KB, the library's limits):
      a room (wait, glory, secret) and its stand lip are 2048 x 1152 and are kept sharp as two halves, <name>-1.webp (left) and
      <name>-2.webp (right), 1024 x 1152 each, the way the 3D road pictures are sliced (tools/site-art.js copies both);
      a door frame or leaf: 825 x 1100; a light, an icon, a trophy, a jewel, a shield: 512 x 512; a name plate: 1024 x 320;
  - a room's -spots picture is never shown: its red dots (where it differs from the room's -wait picture and is bright red)
    become that room's light spots in kriah-site/public/rooms.json, in % of the picture, left to right then top to bottom;
    the stand lip's box (from its -stand picture) is written there too. The -spots original is kept in art/originals/.
After it: node tools/art-catalog.js (new rows), fill in each row (source KRIAH-ROOMS-1/-2, alt text), and look at the check
pictures (--sheet) before anything is used: dots where the lights are, the stand box on the stand.
Never deletes or renames a library item (art rule c): an existing file of the same name is left alone and reported.
"""
import sys, os, io, json, re
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
ART = os.environ.get('KK_ART') or os.path.join(ROOT, 'art')          # KK_ART / KK_ROOMS: only for a dry run in a scratch folder
ROOMS_JSON = os.environ.get('KK_ROOMS') or os.path.join(ROOT, 'kriah-site', 'public', 'rooms.json')
PIC_MAX, ORIG_MAX = 195 * 1024, int(1.45 * 1024 * 1024)
NAME = re.compile(r'^kk-(room|door|icon)-[a-z0-9-]+\.png$')


def key_out(im):
    """A flat green or magenta background -> transparent. Leaves a picture that already has transparency alone."""
    im = im.convert('RGBA')
    a = im.getchannel('A')
    if a.getextrema()[0] < 250:
        return im, None
    w, h = im.size
    corners = [im.getpixel(p)[:3] for p in [(2, 2), (w - 3, 2), (2, h - 3), (w - 3, h - 3)]]
    def near(c, k): return all(abs(c[i] - k[i]) < 60 for i in range(3))
    key = None
    for k in [(0, 255, 0), (255, 0, 255)]:
        if sum(near(c, k) for c in corners) >= 3:
            key = k
    if key is None:
        return im, None
    px = im.load()
    for y in range(h):
        for x in range(w):
            r, g, b, _ = px[x, y]
            if key == (0, 255, 0):
                d = g - max(r, b)            # how green it is
                if d > 90: px[x, y] = (r, g, b, 0)
                elif d > 25:
                    al = int(255 * (90 - d) / 65); px[x, y] = (r, max(r, b), b, al)   # soft edge, spill off
                elif d > 0: px[x, y] = (r, max(r, b), b, 255)
            else:
                d = min(r, b) - g            # how magenta it is
                if d > 90: px[x, y] = (r, g, b, 0)
                elif d > 25:
                    al = int(255 * (90 - d) / 65); px[x, y] = (min(r, g + 40), g, min(b, g + 40), al)
    return im, ('green' if key[1] == 255 else 'magenta')


def cover(im, W, H):
    """Scale and centre-crop to exactly W x H."""
    s = max(W / im.width, H / im.height)
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    l, t = (im.width - W) // 2, (im.height - H) // 2
    return im.crop((l, t, l + W, t + H))


def fit(im, W, H):
    """Scale to fit inside W x H on a transparent canvas, centred."""
    im = im.copy(); im.thumbnail((W, H), Image.LANCZOS)
    c = Image.new('RGBA', (W, H), (0, 0, 0, 0)); c.paste(im, ((W - im.width) // 2, (H - im.height) // 2)); return c


def webp_bytes(im):
    for q in [88, 82, 76, 70, 64, 58, 52, 46, 40]:
        b = io.BytesIO(); im.save(b, 'WEBP', quality=q, method=6)
        if b.tell() <= PIC_MAX: return b.getvalue()
    return None


def save_new(path, data, report):
    if os.path.exists(path):
        report.append('KEPT (already in the library, not replaced): ' + os.path.relpath(path, ROOT)); return
    with open(path, 'wb') as f: f.write(data)
    report.append('added ' + os.path.relpath(path, ROOT) + ' (' + str(len(data) // 1024) + ' KB)')


def save_pic(name, im, report):
    b = webp_bytes(im)
    while b is None:                         # still too big: a little smaller
        im = im.resize((int(im.width * .9), int(im.height * .9)), Image.LANCZOS); b = webp_bytes(im)
    save_new(os.path.join(ART, 'pics', name + '.webp'), b, report)


def save_orig(name, im, report):
    if im.mode == 'RGBA' and im.getchannel('A').getextrema()[0] < 250:
        while True:
            b = io.BytesIO(); im.save(b, 'PNG', optimize=True)
            if b.tell() <= ORIG_MAX: break
            im = im.resize((int(im.width * .85), int(im.height * .85)), Image.LANCZOS)
        save_new(os.path.join(ART, 'originals', name + '.png'), b.getvalue(), report)
    else:
        im = im.convert('RGB')
        for q in [92, 88, 84, 80, 75, 70]:
            b = io.BytesIO(); im.save(b, 'JPEG', quality=q, optimize=True)
            if b.tell() <= ORIG_MAX: break
        save_new(os.path.join(ART, 'originals', name + '.jpg'), b.getvalue(), report)


def red_dots(spots, wait):
    """Centres of the red dots painted on the -spots picture, in % (x, y), left to right then top to bottom."""
    W = 512; H = round(W * spots.height / spots.width)
    s = spots.convert('RGB').resize((W, H), Image.BILINEAR); s_px = s.load()
    w_px = wait.convert('RGB').resize((W, H), Image.BILINEAR).load() if wait else None
    hit = [[False] * W for _ in range(H)]
    for y in range(H):
        for x in range(W):
            r, g, b = s_px[x, y]
            red = r > 170 and g < 90 and b < 90 and r - max(g, b) > 110
            if red and w_px:
                r2, g2, b2 = w_px[x, y]; red = abs(r - r2) + abs(g - g2) + abs(b - b2) > 90
            hit[y][x] = red
    seen = [[False] * W for _ in range(H)]; dots = []
    for y in range(H):
        for x in range(W):
            if hit[y][x] and not seen[y][x]:
                st = [(x, y)]; seen[y][x] = True; pts = []
                while st:
                    cx, cy = st.pop(); pts.append((cx, cy))
                    for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                        if 0 <= nx < W and 0 <= ny < H and hit[ny][nx] and not seen[ny][nx]:
                            seen[ny][nx] = True; st.append((nx, ny))
                if len(pts) >= 4:
                    dots.append((round(100 * sum(p[0] for p in pts) / len(pts) / W, 1),
                                 round(100 * sum(p[1] for p in pts) / len(pts) / H, 1), len(pts)))
    dots.sort(key=lambda d: (d[0], d[1]))
    return [[d[0], d[1]] for d in dots]


def box(im):
    bb = im.getchannel('A').point(lambda v: 255 if v > 40 else 0).getbbox()
    if not bb: return None
    return [round(100 * bb[0] / im.width, 1), round(100 * bb[1] / im.height, 1),
            round(100 * (bb[2] - bb[0]) / im.width, 1), round(100 * (bb[3] - bb[1]) / im.height, 1)]


def fitted(land, r, glory, wait, on, report):
    """Try sprite sizes 2.5-10 % and drops -1-6 % of the height (quarter steps); keep the one whose lit room looks most like GLORY.
    Compared only close around each lantern (a wide window measured GLORY's warmer wall, not the lantern, and picked lanterns half size)."""
    try:
        import numpy as np
    except ImportError:
        report.append(land + ': numpy missing, light size not fitted (default 8)'); return False
    G = np.asarray(cover(glory.convert('RGB'), 2048, 1152)).astype(float); W = cover(wait.convert('RGB'), 2048, 1152); on = on.convert('RGBA')
    sp = r['spots']
    def err(size, dy):
        im = W.copy(); px = max(4, int(size / 100 * 2048)); s = on.resize((px, px), Image.LANCZOS)
        for x, y in sp: im.paste(s, (int(x / 100 * 2048 - px / 2), int(y / 100 * 1152 + dy / 100 * 1152 - px / 2)), s)
        A = np.asarray(im).astype(float); t = 0
        for x, y in sp:
            cx, cy = int(x / 100 * 2048), int(y / 100 * 1152)
            y0, y1 = max(0, cy - 40), cy + 160; t += np.abs(A[y0:y1, max(0, cx - 45):cx + 45] - G[y0:y1, max(0, cx - 45):cx + 45]).mean()
        return t / len(sp)
    best = min((err(s, d), s, d) for s in [2.5 + k / 4 for k in range(31)] for d in [-8 + k / 4 for k in range(57)])
    _, s, d = best
    r['size'] = s; r['spots'] = [[x, round(y + d, 1)] for x, y in sp]
    report.append(land + ': lights fitted to GLORY: size ' + str(s) + ' %, hung ' + str(d) + ' % below the dots (error ' + str(round(best[0], 1)) + ')')
    if best[0] > 15:   # the lit sprite does not look like GLORY's own light (Fortress Bridge: a solid glowing globe vs a clear one): measure by eye
        report.append('  ' + land + ': LOOK BY EYE: the fit is poor (error over 15); lay the lit sprite on GLORY and set size and spots by hand')
    return True


def main():
    args = sys.argv[1:]
    if not args: print(__doc__); sys.exit(1)
    src = args[0]; sheet = args[args.index('--sheet') + 1] if '--sheet' in args else None
    if sheet: os.makedirs(sheet, exist_ok=True)
    rooms = json.load(open(ROOMS_JSON)) if os.path.exists(ROOMS_JSON) else {}
    report, files = [], sorted(f for f in os.listdir(src) if NAME.match(f))
    skipped = sorted(f for f in os.listdir(src) if f.endswith('.png') and not NAME.match(f))
    got = {f[:-4]: Image.open(os.path.join(src, f)) for f in files}
    for name, raw in got.items():
        im, keyed = key_out(raw)
        if keyed: report.append(name + ': ' + keyed + ' background taken out')
        m = re.match(r'^kk-room-([a-z0-9]+)-(.+)$', name)
        if m and m.group(2) in ('wait', 'glory', 'secret', 'stand', 'spots'):   # -secret: KRIAH-HEART-1, a GLORY edit, sliced like it
            land, part = m.groups(); full = cover(im, 2048, 1152)
            if part == 'spots':
                wait = got.get('kk-room-' + land + '-wait')
                rooms.setdefault(land, {})['spots'] = red_dots(full, cover(wait.convert('RGBA'), 2048, 1152) if wait else None)
                report.append(name + ': ' + str(len(rooms[land]['spots'])) + ' light spots' + ('' if wait else ' (no -wait picture to compare: check by eye)'))
                save_orig(name, full.convert('RGB'), report); continue
            if part == 'stand':
                rooms.setdefault(land, {})['stand'] = box(full)
            save_orig(name, full if part == 'stand' else full.convert('RGB'), report)
            for i, l in ((1, 0), (2, 1024)):
                save_pic(name + '-' + str(i), full.crop((l, 0, l + 1024, 1152)) if part == 'stand' else full.crop((l, 0, l + 1024, 1152)).convert('RGB'), report)
            continue
        if name.startswith('kk-door-'):
            p = cover(im, 1200, 1600); save_orig(name, p, report); save_pic(name, p.resize((825, 1100), Image.LANCZOS), report)
            d = re.match(r'^kk-door-([a-z0-9]+)-(left|right)$', name)   # both leaves in: rooms.json says so, and the courtyard's golden door wears them (world.js doorArt, ROOMS-WORLD)
            if d and all(os.path.exists(os.path.join(ART, 'pics', 'kk-door-' + d.group(1) + '-' + side + '.webp')) for side in ('left', 'right')):
                rooms.setdefault(d.group(1), {})['door'] = True
            continue
        if name.startswith('kk-icon-plate'):
            p = fit(im, 1024, 320); save_orig(name, p, report); save_pic(name, p, report); continue
        p = fit(im, 1024, 1024); save_orig(name, p, report); save_pic(name, p.resize((512, 512), Image.LANCZOS), report)
    # fit each room's lights to its own GLORY picture: the light sprite's width (rooms.json size, % of the picture) and how far below
    # its red dot it hangs (the dot marks the hook or sconce; room.js centres the sprite on the spot). Measured, never guessed.
    for land, r in rooms.items():
        G_, W_, O_ = (got.get('kk-room-' + land + '-' + n) for n in ('glory', 'wait', 'light-on'))
        if r.get('spots') and G_ and W_ and O_ and fitted(land, r, G_, W_, O_, report): pass
    with open(ROOMS_JSON, 'w') as f:
        f.write('{}\n' if not rooms else '{\n' + ',\n'.join('  ' + json.dumps(k) + ': ' + json.dumps(rooms[k], separators=(',', ':')) for k in sorted(rooms)) + '\n}\n')
    if sheet:                                   # check pictures: the room with its spots numbered and the stand box
        for land, r in rooms.items():
            base = got.get('kk-room-' + land + '-wait')
            if not base: continue
            c = cover(base.convert('RGB'), 1024, 576); d = ImageDraw.Draw(c)
            for i, (x, y) in enumerate(r.get('spots', [])):
                X, Y = x * 10.24, y * 5.76; d.ellipse((X - 9, Y - 9, X + 9, Y + 9), outline=(255, 255, 0), width=3); d.text((X + 11, Y - 7), str(i + 1), fill=(255, 255, 0))
            if r.get('stand'):
                x, y, w, h = r['stand']; d.rectangle((x * 10.24, y * 5.76, (x + w) * 10.24, (y + h) * 5.76), outline=(0, 255, 255), width=3)
            c.save(os.path.join(sheet, 'check-' + land + '.jpg'), quality=80)
    print('\n'.join(report))
    if skipped: print('not a room, door or icon name (left alone):', ', '.join(skipped))
    print('rooms.json:', ', '.join(k + ' ' + str(len(v.get('spots', []))) + ' spots' for k, v in sorted(rooms.items())))
    # what is still to come, order by order (a batch often comes in parts): a name counts as in once its original is in art/originals
    have = {f.rsplit('.', 1)[0] for f in os.listdir(os.path.join(ART, 'originals'))} if os.path.isdir(os.path.join(ART, 'originals')) else set()
    have |= set(got)
    for o in ('KRIAH-ROOMS-1', 'KRIAH-ROOMS-2', 'KRIAH-HEART-1'):
        f = os.path.join(ROOT, 'kriah-site', 'orders', o + '.md')
        if not os.path.exists(f): continue
        want = sorted(set(re.findall(r'kk-(?:room|door|icon)-[a-z0-9-]+(?=\.png)', open(f, encoding='utf-8').read())))
        miss = [w for w in want if w not in have]
        print(o + ':', len(want) - len(miss), 'of', len(want), 'in' + ('' if not miss else '; still to come: ' + ' '.join(miss[:12]) + (' ...' if len(miss) > 12 else '')))


if __name__ == '__main__':
    main()
