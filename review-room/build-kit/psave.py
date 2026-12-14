#!/usr/bin/env python3
"""Wrapper: psave.py <lane> <candsdir> <tile#> <pic-id> --alt "..." [--crop x,y,w,h]
Runs tools/pics-save.py save, then keeps an original JPEG (<=1.5 MB, cropped the same way) in <lane>/originals/<pic-id>.jpg.
Refuses Pixabay pictures whose uploader is Pexels."""
import json, os, sys, io, subprocess, urllib.request
from PIL import Image, ImageOps
REPO = '/home/user/tashbar-app'
a = sys.argv[1:]
lane, cdir, tile, pid = a[0], a[1], int(a[2]), a[3]
c = json.load(open(os.path.join(cdir, 'cands.json')))
c = c[tile] if isinstance(c, list) else c[str(tile)]
if 'pexels' in (c.get('author') or '').lower():
    sys.exit('REFUSED: uploader is Pexels')
r = subprocess.run([sys.executable, '-I', REPO + '/tools/pics-save.py', 'save', lane, cdir, str(tile), pid] + a[4:],
                   capture_output=True, text=True)
print(r.stdout.strip(), r.stderr.strip()[-400:])
if r.returncode: sys.exit(r.returncode)
url = c.get('big') or c.get('url')
raw = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'tashbar-learning-pics/1.0'}), timeout=90).read()
im = ImageOps.exif_transpose(Image.open(io.BytesIO(raw))).convert('RGB')
cr = a[a.index('--crop') + 1] if '--crop' in a else None
if cr:
    x, y, w, h = [float(v) for v in cr.split(',')]
    W, H = im.size
    im = im.crop((round(W * x / 100), round(H * y / 100), round(W * (x + w) / 100), round(H * (y + h) / 100)))
os.makedirs(lane + '/originals', exist_ok=True)
out = f'{lane}/originals/{pid}.jpg'
mw = 2400
while True:
    j = im if im.width <= mw else im.resize((mw, round(im.height * mw / im.width)), Image.LANCZOS)
    b = io.BytesIO(); j.save(b, 'JPEG', quality=85, optimize=True)
    if b.tell() <= 1450 * 1024 or mw < 900: break
    mw = int(mw * .85)
open(out, 'wb').write(b.getvalue())
print('original', out, j.size, round(b.tell() / 1024), 'KB')
