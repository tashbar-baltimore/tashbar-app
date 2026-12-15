#!/usr/bin/env python3
"""montage.py out.jpg id1 id2 ... : tiles pics/<id>.webp with their ids, 4 per row."""
import sys
from PIL import Image, ImageDraw
out, ids = sys.argv[1], sys.argv[2:]
W, H = 340, 240
rows = (len(ids) + 3) // 4
m = Image.new('RGB', (W * 4, (H + 20) * rows), 'white'); d = ImageDraw.Draw(m)
for i, p in enumerate(ids):
    im = Image.open(f'/home/user/review-room/pics/{p}.webp').convert('RGB'); im.thumbnail((W - 6, H - 6))
    x, y = (i % 4) * W, (i // 4) * (H + 20)
    m.paste(im, (x + 3, y + 3)); d.text((x + 4, y + H + 3), p[:48], fill='black')
m.save(out, quality=80)
