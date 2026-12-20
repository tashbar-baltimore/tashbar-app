#!/usr/bin/env python3
"""Bring the KRIAH-ROOMS-3 pictures (and KRIAH-NEK-2) into the shared art library.

Run:  python3 -I kriah-site/tools/teach-intake.py <folder with the arrived PNGs>

  kk-teach-*      (nekudah objects, letter objects, shields): kept at their order size (all are 1,100 px wide or less), WebP <= 150 KB.
  kk-land-<land>  (2048 x 1152): two sharp halves kk-land-<land>-1.webp / -2.webp (1024 x 1152), the way rooms are sliced.
  kk-land-<land>-spots: never shown; its red dots (where it differs from kk-land-<land>) become kriah-site/public/lands.json
                  {"<land>": {"spots": [[x%, y%], ...]}} (blank banner faces, where code writes a letter).
  abp-nek-kometz-alef: the real picture (KRIAH-NEK-2) goes in as abp-nek-kometz-on-alef (the stand-in of the old name stays:
                  art rule c, nothing is replaced without the HoS).
Originals are not kept (HoS 2026-12-18); their names go to kriah-site/orders/RECEIVED.txt. Existing library files are never replaced.
"""
import sys, os, json, re, importlib.util
from PIL import Image
spec = importlib.util.spec_from_file_location('ri', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'room-intake.py'))
ri = importlib.util.module_from_spec(spec); spec.loader.exec_module(ri)
LANDS = os.path.join(ri.ROOT, 'kriah-site', 'public', 'lands.json')
RENAME = {'abp-nek-kometz-alef': 'abp-nek-kometz-on-alef'}


def main():
    src = sys.argv[1]; report = []
    lands = json.load(open(LANDS)) if os.path.exists(LANDS) else {}
    files = sorted(f[:-4] for f in os.listdir(src) if re.match(r'^(kk-teach-|kk-land-|abp-nek-kometz-alef)[a-z0-9-]*\.png$', f))
    for name in files:
        im = Image.open(os.path.join(src, name + '.png'))
        m = re.match(r'^kk-land-([a-z0-9]+)(-spots)?$', name)
        if m:
            land, sp = m.groups(); full = ri.cover(im.convert('RGB'), 2048, 1152)
            if sp:
                base = os.path.join(src, 'kk-land-' + land + '.png')
                plain = ri.cover(Image.open(base).convert('RGB'), 2048, 1152) if os.path.exists(base) else None
                lands.setdefault(land, {})['spots'] = ri.red_dots(full, plain)
                report.append(name + ': ' + str(len(lands[land]['spots'])) + ' spots' + ('' if plain else ' (no plain picture: check by eye)'))
            else:
                for i, l in ((1, 0), (2, 1024)):
                    ri.save_pic(name + '-' + str(i), full.crop((l, 0, l + 1024, 1152)), report)
            ri.save_orig(name, None, report); continue
        out = RENAME.get(name, name)
        im = im.convert('RGBA') if name.startswith('kk-teach-') else im.convert('RGB')
        if im.width > 1100: im = im.resize((1100, round(im.height * 1100 / im.width)), Image.LANCZOS)
        ri.save_pic(out, im, report); ri.save_orig(name, None, report)
    with open(LANDS, 'w') as f: json.dump(lands, f, indent=1); f.write('\n')
    print('\n'.join(report))


if __name__ == '__main__':
    main()
