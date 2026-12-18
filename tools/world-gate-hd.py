#!/usr/bin/env python3
"""The Royal Road palace front, made richer (HoS 2026-12-17: "the doors and the gold things above the doors ... look a little bit
cheap ... We have shiny, beautiful, sharp marble in the front face of the student building. It's pretty shabby.").

Reads the shipped world-r2-gate slices (art/pics/world-r2-gate-1..4, 3072x3072 in all) and writes a NEW library item,
world-r3-gate (the old one is left as it is, art rule c):
  - gold: re-toned from flat lemon yellow to deep antique gilt (dark bronze shadows, warm mids, pale bright edges), more contrast;
  - marble: crisp white with fine grey Carrara veins and grain (new detail, drawn here), a little local contrast;
  - everything: sharpened, so carvings and edges read cleanly up close;
  - world-r3-gate-s-1..: a small "shine" map (gold = bright, polished marble = grey, the rest black) that road.js uses for
    reflections that move with the camera.
Run: python3 tools/world-gate-hd.py [--preview out.png x0 y0 x1 y1]   (needs numpy, scipy, Pillow)
"""
import sys, os, io
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd

ROOT = os.path.join(os.path.dirname(__file__), '..')
PICS = os.path.join(ROOT, 'art', 'pics'); ORIG = os.path.join(ROOT, 'art', 'originals')
SLICES = 6            # 512 px wide slices: each stays under the library's 200 KB
SHINE_SCALE = 6       # the shine map is 1/4 size (it is soft light, not detail)


def load_gate():
    ims = [Image.open(os.path.join(PICS, 'world-r2-gate-%d.webp' % i)).convert('RGBA') for i in range(1, 5)]
    w = sum(i.width for i in ims); h = ims[0].height; c = Image.new('RGBA', (w, h)); x = 0
    for i in ims: c.paste(i, (x, 0)); x += i.width
    return c


def fractal(h, w, seed, scales=(256, 96, 32, 10), weights=(1, .55, .3, .15)):
    rng = np.random.default_rng(seed); out = np.zeros((h, w), np.float32)
    for s, wt in zip(scales, weights):
        small = rng.standard_normal((max(2, h // s + 2), max(2, w // s + 2))).astype(np.float32)
        out += wt * nd.zoom(small, (h / (small.shape[0] - 1), w / (small.shape[1] - 1)), order=3)[:h, :w]
    return out / sum(weights)


def veins(h, w):
    """Carrara marble: thin grey veins running on a slant, broken up by turbulence; plus a fine grain."""
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    t = fractal(h, w, 7) * 9.0
    v1 = np.abs(np.sin((xx * .010 + yy * .006) + t))          # long slanting veins
    v2 = np.abs(np.sin((xx * .004 - yy * .011) + t * 1.3 + 2))  # a second, fainter set
    lines = np.clip(1 - v1 / .035, 0, 1) * .9 + np.clip(1 - v2 / .02, 0, 1) * .45
    lines = nd.gaussian_filter(lines, .7)
    cloud = fractal(h, w, 11, (180, 60, 20), (1, .5, .25))   # soft grey clouding
    grain = np.random.default_rng(3).standard_normal((h, w)).astype(np.float32)
    return lines, cloud, nd.gaussian_filter(grain, .6)


def smooth(m, s): return nd.gaussian_filter(m.astype(np.float32), s)


def enhance(img):
    a = np.asarray(img).astype(np.float32) / 255.0
    rgb, al = a[..., :3], a[..., 3]
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    mx, mn = rgb.max(-1), rgb.min(-1); sat = (mx - mn) / np.maximum(mx, 1e-4); L = .3 * r + .59 * g + .11 * b
    h, w = L.shape
    # --- gold: warm, saturated, not green, not red
    gold = ((r >= g) & (g >= b) & (sat > .32) & (mx > .3) & ((r - g) < (g - b) * 1.2 + .08)).astype(np.float32)
    gold = smooth(gold, 1.2) * (al > .1)
    # deep antique gilt: map luminance through a ramp, with an S-curve for punch
    Lc = np.clip((L - .18) / .78, 0, 1); Lc = Lc * Lc * (3 - 2 * Lc); Lc = .65 * Lc + .35 * np.clip((L - .1) / .9, 0, 1)
    stops = np.array([0, .25, .5, .72, .88, 1.0], np.float32)
    cols = np.array([[58, 30, 6], [118, 68, 16], [172, 114, 34], [212, 160, 70], [242, 208, 128], [255, 246, 214]], np.float32) / 255
    ramp = np.stack([np.interp(Lc, stops, cols[:, k]) for k in range(3)], -1)
    # local contrast on the gold: carvings read deeper
    det = L - smooth(L, 6); ramp = np.clip(ramp + det[..., None] * .7, 0, 1)
    out = rgb * (1 - gold[..., None] * .9) + ramp * gold[..., None] * .9
    # the small key blocks on top of each arch (red, blue, green, purple in the painting) become gilt like the rest (px of 4096, road.js GM)
    if w == h:
        k = w / 4096.0
        for cx in (815.5, 1396, 2045, 2699.5, 3277.5):
            x0, x1, y0, y1 = int((cx - 110) * k), int((cx + 110) * k), int(3170 * k), int(3340 * k)
            sl = (slice(y0, y1), slice(x0, x1)); keep = (sat[sl] > .12) & (al[sl] > .1) & (gold[sl] < .5)
            Lk = np.clip(Lc[sl] * .55 + .42, 0, 1)
            rk = np.stack([np.interp(Lk, stops, cols[:, c]) for c in range(3)], -1)
            o = out[sl]; o[keep] = rk[keep]; out[sl] = o
    # --- marble: light, nearly grey (cream) pixels
    marble = ((sat < .22) & (mx > .58)).astype(np.float32); marble = smooth(marble, 1.5) * (al > .1) * (1 - gold)
    lines, cloud, grain = veins(h, w)
    # whiten the cream (keep the painting's own light and shadow), lift contrast a little, lay fine veins on top
    wl = .2 + L * .82
    white = np.stack([wl * 1.0, wl * .992, wl * .975], -1)
    loc = L - smooth(L, 12); white = white + loc[..., None] * .3
    white = white * (1 - lines[..., None] * np.array([.17, .165, .155]) - np.clip(cloud, 0, 1)[..., None] * .018) + grain[..., None] * .004
    mrgb = np.clip(white, 0, 1)
    out = out * (1 - marble[..., None]) + mrgb * marble[..., None]
    # --- everything: sharpen (fine and medium)
    for s, k in ((.8, .55), (3.0, .2)):
        bl = np.stack([smooth(out[..., c], s) for c in range(3)], -1); out = np.clip(out + (out - bl) * k, 0, 1)
    res = np.dstack([out, al])
    shine = np.clip(gold * 1.0 + marble * .06, 0, 1) * (al > .1)
    return Image.fromarray((res * 255 + .5).astype(np.uint8), 'RGBA'), Image.fromarray((shine * 255 + .5).astype(np.uint8), 'L')


def save_webp(im, path, limit=200 * 1024):
    for q in (90, 86, 82, 78, 74, 70, 66, 62):
        buf = io.BytesIO(); im.save(buf, 'WEBP', quality=q, method=6)
        if buf.tell() <= limit - 2048: open(path, 'wb').write(buf.getvalue()); return q, buf.tell()
    raise SystemExit('too big: ' + path)


if __name__ == '__main__':
    gate = load_gate()
    if len(sys.argv) > 2 and sys.argv[1] == '--preview':
        x0, y0, x1, y1 = map(int, sys.argv[3:7]); pad = 64
        crop = gate.crop((x0 - pad, y0 - pad, x1 + pad, y1 + pad)); e, s = enhance(crop)
        e = e.crop((pad, pad, pad + x1 - x0, pad + y1 - y0)); before = gate.crop((x0, y0, x1, y1))
        c = Image.new('RGB', (before.width * 2 + 10, before.height), 'white'); c.paste(before, (0, 0), before); c.paste(e, (before.width + 10, 0), e); c.save(sys.argv[2]); sys.exit()
    e, s = enhance(gate)
    sw = e.width // SLICES
    for i in range(SLICES):
        q, n = save_webp(e.crop((i * sw, 0, (i + 1) * sw, e.height)), os.path.join(PICS, 'world-r3-gate-%d.webp' % (i + 1)))
        print('world-r3-gate-%d.webp q%d %d KB' % (i + 1, q, n // 1024))
    s2 = s.resize((s.width // SHINE_SCALE, s.height // SHINE_SCALE), Image.LANCZOS)
    q, n = save_webp(s2, os.path.join(PICS, 'world-r3-gate-s.webp'), 60 * 1024); print('world-r3-gate-s.webp', s2.size, n // 1024, 'KB')
    # the original: a JPEG-free PNG would be far over 1.5 MB at 3072 px, so the original is stored at 1536 px (the full size is the slices)
    for side in (1536, 1280, 1100, 1024, 900, 800):
        o = e.resize((side, side), Image.LANCZOS); buf = io.BytesIO(); o.save(buf, 'PNG', optimize=True)
        if buf.tell() <= 1.45 * 1024 * 1024: break
    open(os.path.join(ORIG, 'world-r3-gate.png'), 'wb').write(buf.getvalue()); print('original', o.size, buf.tell() // 1024, 'KB')
