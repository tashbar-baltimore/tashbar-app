#!/usr/bin/env python3
# CLEAR-6: builds the look page (never stored in the repo; pictures stay in a scratch folder): before (a1fc9d9a, before any CLEAR seat) and after (the branch now), first day, both sizes.
import json, os, sys, html
from PIL import Image
S = os.environ.get('CLEAR_DIR') or sys.exit('CLEAR_DIR=<folder with b4/ af/ before.json after.json>')
B, A, O = S + '/b4', S + '/af', S + '/look'
os.makedirs(O, exist_ok=True)
stamp = sys.argv[1] if len(sys.argv) > 1 else ''
SCREENS = [
  ('d1-gate', 'His gate', 'He taps his name to come in.'),
  ('d1-courtyard', 'The courtyard, before his lesson', 'He should see one gold thing: today\'s lesson.'),
  ('d1-L1-card-1-read', 'Lesson 1, the first card', 'The king names what is coming.'),
  ('d1-L1-card-2-meet', 'Meet Alef', 'The letter, its picture, and "quiet".'),
  ('d1-L1-card-3-meet', 'Meet Beis', ''),
  ('d1-L1-card-4-meet', 'Meet Kometz', ''),
  ('d1-L1-card-7-read', 'Reading together', ''),
  ('d1-L1-card-18-stretch', 'The stretch break', ''),
  ('d1-L1-card-19-check', 'Show me', ''),
  ('d1-L1-card-25-end', 'The end of the lesson', 'What comes next, one gold button.'),
  ('d1-courtyard-after', 'Back in the courtyard', 'After the lesson the Garden opens.'),
]
def counts(js):
  out = {}
  if not os.path.exists(js): return out
  for r in json.load(open(js)):
    k = str(r['size']) + ' ' + r['label']
    out[k] = r
  return out
CB, CA = counts(S + '/before.json'), counts(S + '/after.json')
LIM = {'gold': 1, 'dead': 0, 'lock': 0, 'off': 0, 'cover': 0, 'small': 0}
WORD = {'gold': 'gold things', 'dead': 'taps that do nothing', 'lock': 'locked doors or stickers', 'off': 'cut off', 'cover': 'covered', 'small': 'Hebrew smaller than English'}
def badge(r):
  if not r: return '<span class=b>not counted</span>'
  bad = [k for k in LIM if r['C'][k] > LIM[k]]
  if not bad: return '<span class="b ok">passes the yardstick</span>'
  return ''.join(f'<span class="b no">{r["C"][k]} {WORD[k]}</span>' for k in bad)
def label_of(key):  # file label -> json label
  return key.replace('-', ' ').replace('L1 card', 'L1 card').replace('d1 courtyard after', 'd1 courtyard after')
def img(src, dst, w):
  if not os.path.exists(src): return None
  im = Image.open(src).convert('RGB'); im.thumbnail((w, 2000)); im.save(dst, 'JPEG', quality=72); return os.path.basename(dst)
rows = []
for size in (1366, 390):
  for key, title, note in SCREENS:
    f = f'clear-{size}-{key}.png'
    b = img(f'{B}/{f}', f'{O}/b-{size}-{key}.jpg', 900 if size > 1000 else 390)
    a = img(f'{A}/{f}', f'{O}/a-{size}-{key}.jpg', 900 if size > 1000 else 390)
    if not (a or b): continue
    jl = ' '.join(key.split('-')[:1]) + ' ' + ' '.join(key.split('-')[1:])
    jl = jl.replace('L1 card ', 'L1 card ')
    rb = CB.get(f'{size} {jl}'); ra = CA.get(f'{size} {jl}')
    rows.append((size, title, note, b, a, badge(rb), badge(ra)))
def fig(src, cap, bd):
  return f'<figure><figcaption>{cap} {bd}</figcaption>' + (f'<img src="{src}" alt="{cap}" loading="lazy">' if src else '<div class=none>not seen</div>') + '</figure>'
body = ''
for sz in (1366, 390):
  body += f'<h2>{"Chromebook (1366 by 768)" if sz > 1000 else "Phone (390 by 844)"}</h2>'
  for size, title, note, b, a, bb, ba in [r for r in rows if r[0] == sz]:
    body += f'<section class="{"wide" if sz > 1000 else "tall"}"><h3>{html.escape(title)}</h3>' + (f'<p>{html.escape(note)}</p>' if note else '') + f'<div class=pair>{fig(b, "Before", bb)}{fig(a, "Now", ba)}</div></section>'
page = f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Kriyah Kingdom: before and now</title>
<meta name="claude:search" content="A private look page for Kriyah Kingdom, a Hebrew reading app for boys: each screen of the first day shown before and after the clarity work, side by side, at Chromebook and phone size, with a pass or fail mark against a seven-point yardstick.">
<style>
:root{{color-scheme:light dark;--bg:light-dark(#fbf6ea,#151022);--ink:light-dark(#1c1530,#f3ecdc);--acc:#d39b00;--no:#c0392b;--ok:#1e8e4e}}
:root[data-theme=light]{{color-scheme:light}}:root[data-theme=dark]{{color-scheme:dark}}
*{{box-sizing:border-box;min-width:0}}
body{{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 system-ui,sans-serif;overflow-x:clip}}
header{{background:#2a1a4a;color:#fff6dc;padding:28px 16px}}header div,main{{max-width:1240px;margin:auto}}
h1{{font-size:clamp(28px,5vw,44px);line-height:1.05;margin:0 0 10px}}header p{{margin:4px 0;max-width:70ch}}
main{{padding:8px 16px 40px}}h2{{margin:28px 0 6px;font-size:26px}}h3{{margin:0;font-size:19px}}section{{margin:18px 0;padding-top:12px;border-top:1px solid #8884}}
section p{{margin:2px 0 6px}}.pair{{display:grid;gap:14px;grid-template-columns:repeat(2,minmax(0,1fr))}}.tall .pair{{max-width:820px}}
figure{{margin:0}}figcaption{{font-weight:600;margin-bottom:4px;display:flex;flex-wrap:wrap;gap:6px;align-items:center}}
img{{width:100%;height:auto;border-radius:8px;box-shadow:0 2px 10px #0004;display:block}}.none{{padding:30px;border:1px dashed #8886;border-radius:8px}}
.b{{font-size:13px;font-weight:600;padding:2px 8px;border-radius:999px;background:#8883}}.b.ok{{background:var(--ok);color:#fff}}.b.no{{background:var(--no);color:#fff}}
@media(max-width:700px){{.wide .pair{{grid-template-columns:minmax(0,1fr)}}}}
</style></head><body>
<header><div><h1>Kriyah Kingdom, the first day: before and now</h1>
<p>Each screen a boy sees on his first day, before the clarity work and on the work branch now{(' (' + html.escape(stamp) + ')') if stamp else ''}.</p>
<p>The mark beside each picture is the yardstick counted by a test: one gold thing, nothing that looks tappable and does nothing, no locked stickers, nothing cut off or covered, the Hebrew the biggest thing on a card.</p></div></header>
<main>{body}</main></body></html>'''
open(O + '/index.html', 'w').write(page)
print(len(rows), 'rows', sum(os.path.getsize(O + '/' + f) for f in os.listdir(O)) // 1024, 'KB')
