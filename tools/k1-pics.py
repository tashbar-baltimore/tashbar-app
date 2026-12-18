#!/usr/bin/env python3
"""Royal Road picture order 14 (the K-1 castle): clean and cut the three arrivals for the art library.
Usage: python3 tools/k1-pics.py <folder with world-k1-castle.png, world-k1-path.png, world-k1-stone.png>
Writes art/originals (PNG/JPEG under 1.5 MB) and art/pics (WebP, at most 1100 px wide and 200 KB).
Cleaning: the cut-out castle and stones arrived with stray coloured specks in the see-through background; everything
not joined to the picture itself (flood fill from its middle) is made fully clear. The glowing stone keeps its glow."""
import sys, os, io
from PIL import Image, ImageDraw, ImageFilter

SRC = sys.argv[1]
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'art')
OR, PI = os.path.join(ROOT, 'originals'), os.path.join(ROOT, 'pics')


def keep_body(im, seed, grow):
    """Clear every pixel not within `grow` px of the solid shape that holds `seed`."""
    a = im.getchannel('A')
    m = a.point(lambda v: 255 if v > 100 else 0)
    ImageDraw.floodfill(m, seed, 128)
    body = m.point(lambda v: 255 if v == 128 else 0)
    k = body
    while grow > 0:
        s = min(grow, 12)
        k = k.filter(ImageFilter.MaxFilter(2 * (s // 2) + 1))
        grow -= s
    out = im.copy()
    out.putalpha(Image.composite(a, Image.new('L', a.size, 0), k))
    return out


def save_under(im, path, fmt, limit, **kw):
    """Save as large as fits the byte limit (WebP/JPEG: lower the quality, then the size)."""
    q = kw.pop('quality', 88)
    while True:
        b = io.BytesIO()
        im.save(b, fmt, quality=q, **kw) if fmt != 'PNG' else im.save(b, 'PNG', optimize=True)
        if b.tell() <= limit:
            open(path, 'wb').write(b.getvalue())
            return im.size, b.tell(), q
        if fmt != 'PNG' and q > 60:
            q -= 4
        else:
            im = im.resize((round(im.width * .9), round(im.height * .9)), Image.LANCZOS)


ORIG_MAX, PIC_MAX = int(1.5 * 1024 * 1024) - 4096, 200 * 1024 - 2048

# 1. the castle: clean, original as PNG, app file as two halves of 1100 px
c = Image.open(os.path.join(SRC, 'world-k1-castle.png')).convert('RGBA')
c = keep_body(c, (c.width // 2, int(c.height * .62)), 8)
ci = c.resize((2048, 1152), Image.LANCZOS).quantize(256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.FLOYDSTEINBERG)   # 256 colours keep 2048 px under 1.5 MB
print('castle original', save_under(ci, os.path.join(OR, 'world-k1-castle.png'), 'PNG', ORIG_MAX))
app = c.resize((2200, round(2200 * c.height / c.width)), Image.LANCZOS)
for i in range(2):
    print('castle half', i + 1, save_under(app.crop((i * 1100, 0, (i + 1) * 1100, app.height)), os.path.join(PI, 'world-k1-castle-%d.webp' % (i + 1)), 'WEBP', PIC_MAX, quality=86, method=6))

# 2. the garden path: original as JPEG, app file 1100 wide in two slices (top, bottom)
p = Image.open(os.path.join(SRC, 'world-k1-path.png')).convert('RGB')
print('path original', save_under(p, os.path.join(OR, 'world-k1-path.jpg'), 'JPEG', ORIG_MAX, quality=90, optimize=True))
app = p.resize((1100, 1650), Image.LANCZOS)
for i in range(2):
    print('path slice', i + 1, save_under(app.crop((0, i * 825, 1100, (i + 1) * 825)), os.path.join(PI, 'world-k1-path-%d.webp' % (i + 1)), 'WEBP', PIC_MAX, quality=84, method=6))

# 3. the stones: clean each frame (the glowing one keeps a wide glow), original PNG, one app file per state
s = Image.open(os.path.join(SRC, 'world-k1-stone.png')).convert('RGBA')
frames = []
for i in range(3):
    f = s.crop((i * 512, 0, (i + 1) * 512, 512))
    frames.append(keep_body(f, (256, 256), 70 if i == 1 else 6))
clean = Image.new('RGBA', s.size, (0, 0, 0, 0))
for i, f in enumerate(frames):
    clean.paste(f, (i * 512, 0))
print('stone original', save_under(clean, os.path.join(OR, 'world-k1-stone.png'), 'PNG', ORIG_MAX))
for i, f in enumerate(frames):
    print('stone', i + 1, save_under(f, os.path.join(PI, 'world-k1-stone-%d.webp' % (i + 1)), 'WEBP', PIC_MAX, quality=88, method=6))
