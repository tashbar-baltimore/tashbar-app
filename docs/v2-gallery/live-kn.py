#!/usr/bin/env python3
"""Turns a live K Numbers capture (scratch cap-kn.js: kn-manifest.json + jpgs) into gallery manifest zz-live-kn.json.
One numbered picture sheet per game (the artifact holds at most ~512 files): its start screen, every round, the wrong move and the end,
3 across; the captions (what the voice says) are listed under it by number. Long games keep the first 24 rounds.
Usage: python3 live-kn.py <capture dir> <site dir> <manifest dir>"""
import json, sys, os
from PIL import Image, ImageDraw, ImageFont
cap, site, mdir = sys.argv[1:4]
UNIT_PIECE = {1: 'pr253', 2: 'pr365', 3: 'pr366', 4: 'pr368', 5: 'pr373', 6: 'pr582', 7: 'pr600', 8: 'pr602'}
TW, TH, COLS, PAD = 440, 248, 3, 10
try: FONT = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 26)
except Exception: FONT = ImageFont.load_default()
out = {}
for g in json.load(open(os.path.join(cap, 'kn-manifest.json'))):
    pid = UNIT_PIECE.get(int(g['unit'])); shots = [s for s in g['shots'] if s.get('f')]
    if not pid or not shots: continue
    rounds = sum(1 for s in shots if s['cap'].startswith('Round') and 'second try' not in s['cap'])
    keep = shots if len(shots) <= 28 else shots[:26] + shots[-1:]
    rows = (len(keep) + COLS - 1) // COLS
    sheet = Image.new('RGB', (COLS * TW + (COLS + 1) * PAD, rows * TH + (rows + 1) * PAD), (250, 246, 238))
    d = ImageDraw.Draw(sheet)
    for i, s in enumerate(keep):
        im = Image.open(os.path.join(cap, s['f'])).convert('RGB').resize((TW, TH))
        x, y = PAD + (i % COLS) * (TW + PAD), PAD + (i // COLS) * (TH + PAD)
        sheet.paste(im, (x, y)); d.rounded_rectangle((x + 6, y + 6, x + 52, y + 42), 8, fill=(42, 33, 24)); d.text((x + 29, y + 24), str(i + 1), font=FONT, fill=(255, 212, 92), anchor='mm')
    os.makedirs(os.path.join(site, 'shots', pid), exist_ok=True)
    fn = f'live-u{g["unit"]}-{g["file"].replace(".html", "")}.jpg'
    sheet.save(os.path.join(site, 'shots', pid, fn), quality=72, optimize=True)
    m = out.setdefault(pid, {'id': pid, 'live': True, 'shots': []})
    more = '' if keep is shots else f' (the first {len(keep) - 1} pictures and the end shown; {len(shots) - len(keep)} more rounds played)'
    m['shots'].append({'i': len(m['shots']) + 1, 'title': g['title'], 'kick': f'{rounds} rounds, played live{more}', 'a': f'{pid}/{fn}',
                       'caps': [s['cap'] for s in keep]})
json.dump(list(out.values()), open(os.path.join(mdir, 'zz-live-kn.json'), 'w'), indent=1)
print({k: len(v['shots']) for k, v in out.items()})
