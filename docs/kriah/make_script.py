"""Make the rebbe's recording script from the recording list (HoS 2026-12-15: "We'll record our own with a rebbe").
Lines that sound the same are read once (סָ and תָ both say "saw"). The script is cut into short parts; each part is one recording.
Writes RECORDING-SCRIPT.html (to print) and CLIPS.csv (which clip each item plays).
Run: python3 docs/kriah/make_script.py"""
import csv, html, os
D = os.path.dirname(os.path.abspath(__file__))
rows = list(csv.DictReader(open(os.path.join(D, 'RECORDINGS.csv'), encoding='utf-8')))
NAMES = {'let': 'Letters', 'nek': 'Nekudos', 'beat': 'Letter + nekudah', 'two': 'Two beats', 'closed': 'Letter at the end', 'sheva': 'Sheva at the start',
         'long': 'Long words', 'siddur': 'Siddur words', 'sheva2': 'Quiet Sheva in the middle', 'vav': "Vav's three jobs", 'yud': 'Yud after Chirik or Tzeirei',
         'quiet': 'Quiet letters at the end', 'chataf': 'Chataf', 'dagesh': 'A dot that works twice', 'endpasach': 'Pasach at the end', 'katan': 'Kometz Katan',
         'phrase': 'Siddur phrases', 'line': 'Whole siddur lines'}
HOW = {'let': 'Say the letter\'s name, a short pause, then its sound: "Beis ... b". For Alef and Ayin, just the name.',
       'nek': 'Say the nekudah\'s name, a short pause, then the beat with Mem: "Kometz ... maw".',
       'beat': 'Say the beat once, as one sound.', 'line': 'Read the whole line at a calm davening pace.', 'phrase': 'Read the phrase smoothly, in one breath.'}
# one line per different sound; the first item that needs it shows its Hebrew
lines, seen = [], {}
for r in rows:
    key = (r['step'], r['say']) if r['step'] == 'beat' else (r['step'], r['hebrew'])
    if key in seen:
        seen[key]['uses'].append(r); continue
    seen[key] = {'step': r['step'], 'hebrew': r['hebrew'], 'say': r['say'], 'uses': [r]}
    lines.append(seen[key])
# parts: at most 20 lines, never mixing two steps
parts, cur = [], []
for ln in lines:
    if cur and (len(cur) == 20 or cur[-1]['step'] != ln['step']):
        parts.append(cur); cur = []
    cur.append(ln)
parts.append(cur)
out = []
for pi, part in enumerate(parts, 1):
    for li, ln in enumerate(part, 1):
        ln['clip'] = 'p%02d-%02d.mp3' % (pi, li)
        for u in ln['uses']:
            out.append({'item_clip': u['clip'], 'clip': ln['clip'], 'part': pi, 'line': li, 'hebrew': u['hebrew'], 'say': u['say']})
with open(os.path.join(D, 'CLIPS.csv'), 'w', encoding='utf-8', newline='') as f:
    w = csv.DictWriter(f, fieldnames=['item_clip', 'clip', 'part', 'line', 'hebrew', 'say']); w.writeheader(); w.writerows(out)
e = html.escape
sec = []
for pi, part in enumerate(parts, 1):
    st = part[0]['step']
    sec.append('<section><h2>Part %d <small>%s · %d lines</small></h2>%s<ol>%s</ol></section>' % (
        pi, e(NAMES.get(st, st)), len(part), ('<p class="how">%s</p>' % e(HOW[st])) if st in HOW else '',
        ''.join('<li><span class="he">%s</span><span class="g">%s</span></li>' % (e(l['hebrew']), e(l['say'])) for l in part)))
page = '''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Kriah recording script</title>
<meta name="claude:search" content="A printable recording script for a rebbe recording Hebrew reading (Kriah) sounds: letters, nekudos, beats, practice words and siddur lines, split into short numbered parts, with simple instructions for recording on a phone.">
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+Hebrew:wght@500&family=Nunito:wght@500;700;800&display=swap" rel="stylesheet">
<style>
:root{color-scheme:light dark;--bg:light-dark(#fff,#111821);--ink:light-dark(#14213a,#e8eef8);--soft:light-dark(#5b6880,#9fb0c8);--line:light-dark(#d9e0ec,#2a3f5e);--band:#0f3463;--gold:#f5b700}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 Nunito,system-ui,sans-serif}
header{background:var(--band);color:#fff;padding:26px 18px}header div,main{max-width:860px;margin:auto}h1{font-size:32px;line-height:1.1;margin:0 0 8px}header p{color:#d5e3ff;margin:4px 0}
main{padding:12px 16px 40px}.steps{background:light-dark(#fff6d6,#2e2610);border-radius:14px;padding:14px 18px}.steps ol{margin:6px 0;padding-inline-start:22px}.steps li{margin:4px 0}
h2{font-size:22px;margin:30px 0 4px;break-after:avoid}h2 small{color:var(--soft);font-weight:500;font-size:16px}.how{margin:2px 0 6px;color:var(--soft)}
section ol{margin:0;padding-inline-start:34px}section li{display:flex;justify-content:space-between;align-items:center;gap:14px;border-bottom:1px solid var(--line);padding:4px 0;break-inside:avoid}
section li::marker{color:var(--soft)}.he{font-family:"Noto Serif Hebrew",serif;font-size:30px;direction:rtl;order:2;text-align:right}.g{color:var(--soft);font-size:14px}
@media print{header{background:none;color:#000}header p{color:#000}section{break-before:page}section:first-of-type{break-before:auto}}
</style></head><body>
<header><div><h1>Kriah: recording script</h1><p>%d lines in %d short parts, about an hour in all. Thank you!</p></div></header>
<main>
<div class="steps"><b>How to record</b><ol>
<li><b>A quiet room</b> with soft things around (carpet, curtains, a bookshelf). Phone on airplane mode, about one foot from your mouth. Any voice recorder app is fine.</li>
<li><b>One recording for each part.</b> Start recording, wait one second, then read the part from top to bottom.</li>
<li><b>Each line once,</b> clearly and at a normal pace, then a pause of about <b>2 seconds</b> (count "one, two" silently). Say nothing else: no numbers, no "next".</li>
<li><b>A slip?</b> Stop, delete that recording, and start that part again. The parts are short on purpose.</li>
<li><b>Name each recording by its part</b> ("Part 01", "Part 02" ...) and send them all together. They are cut into single sounds and checked against this list automatically.</li>
<li>The grey writing is only a guide to the sound; read the Hebrew the way you teach it. For ה׳ in the siddur lines, say it the way you do when practicing with boys.</li></ol></div>
%s
</main></body></html>''' % (len(lines), len(parts), '\n'.join(sec))
open(os.path.join(D, 'RECORDING-SCRIPT.html'), 'w', encoding='utf-8').write(page)
print(len(lines), 'lines in', len(parts), 'parts;', len(out), 'items mapped')
