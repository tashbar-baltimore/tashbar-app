#!/usr/bin/env python3
"""Builds the 2.0 gallery site: a home list of every 2.0 piece, and one long page per captured piece
showing every screen, unlocked, as a boy sees it.
Usage: python3 build-site.py <site folder> <manifest folder>   (site holds shots/<piece>/...; manifests are *.json from the capture tools)
"""
import json, sys, os, html, glob
SITE = sys.argv[1]
HERE = os.path.dirname(os.path.abspath(__file__))
pieces = json.load(open(os.path.join(HERE, 'pieces.json')))
ACT = json.load(open(sys.argv[3])) if len(sys.argv) > 3 else None   # activity.json from activity.py
WORK = json.load(open(os.path.join(HERE, 'WORKING.json')))['rows']
caps = {}
for f in sorted(glob.glob(os.path.join(sys.argv[2], '*.json'))):  # later files (zz-live-*) replace earlier captures
    for m in json.load(open(f)):
        caps[m['id']] = m
e = html.escape
reviews = {}
for f in glob.glob(os.path.join(HERE, 'reviews', '*.json')):
    r = json.load(open(f)); reviews[r['id']] = r
ROWS = [('skill','The skill'),('hook','Hook'),('review','Review'),('teach','Teach (I do)'),('together','Together (we do)'),('practice','Practice'),('big','Big moment'),('mistakes','Mistakes'),('mixed','Mixed review'),('check','Check (alone)'),('walkaway','Walk away with'),('pictures','Pictures'),('words','Words'),('replay','Reason to play again')]
STD = 'https://claude.ai/artifact/3kMpEJgaExtjx2WcCRB6XU'
def ready(r): return r.get('ready','').lower().startswith('ready')
def badge(r):
    if not r: return ''
    return f'<span class="pill {"ok" if ready(r) else "nw"}">{e(r["ready"])} · {r.get("overall","?")}/5</span>'
def extra(r):
    o = ''
    f = r.get('fit'); a = r.get('appeal')
    if f: o += f'<p class="rvx"><b>Teach it or game it?</b> {e(f.get("verdict",""))}. {e(f.get("why",""))}</p>'
    if a: o += f'<p class="rvx"><b>Does it pull a boy in?</b> {a.get("score","?")} of 5. {e(a.get("why",""))}</p>'
    return o
def review_box(r):
    if not r: return '<div class="rv"><h2>Review</h2><p>Not reviewed yet.</p></div>'
    sc = r.get('scores', {})
    cells = ''.join(f'<span class="sc s{v if isinstance(v,int) else 0}"><b>{v if isinstance(v,int) else "n/a"}</b>{e(lbl)}</span>' for k, lbl in ROWS for v in [sc.get(k)] if k in sc and v != 'n/a')
    def lst(t, xs): return f'<h3>{t}</h3><ul>' + ''.join(f'<li>{e(x)}</li>' for x in xs) + '</ul>' if xs else ''
    return (f'<div class="rv {"ok" if ready(r) else "nw"}"><h2>Review: {e(r["ready"])} · {r.get("overall","?")} of 5</h2>'
            f'<p class="rvm">Scored against <a href="{STD}">What a Full Lesson Has</a> (approved by the HoS) by a reviewer who did not build it, {e(r.get("date",""))}. Time for a boy: {e(str(r.get("minutes","?")))}{"" if "min" in str(r.get("minutes","")) else " minutes"}.</p>'
            f'<div class="scs">{cells}</div>' + extra(r) + lst('Missing', r.get('missing')) + lst('Change', r.get('change')) + lst('Upgrade', r.get('upgrade')) + '</div>')
CSS = """
:root{--ink:#1f1a14;--soft:#6b5f50;--bg:#faf6ee;--card:#fff;--line:#e5dccb;--gold:#f2b705;--green:#2f7d4f}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:18px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}
a{color:#1d5fa8}header{background:#2a2118;color:#fff;padding:22px 20px}header h1{margin:0;font-size:30px}header p{margin:6px 0 0;color:#e8dcc8}
header a{color:#ffd45c}.wrap{max-width:1180px;margin:0 auto;padding:0 18px}
h2{font-size:24px;margin:28px 0 10px;border-bottom:3px solid var(--gold);display:inline-block}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px}
.card{display:block;background:var(--card);border:2px solid var(--line);border-radius:14px;padding:12px 14px;text-decoration:none;color:var(--ink)}
.card img{width:100%;height:150px;object-fit:cover;object-position:top;border-radius:8px;border:1px solid var(--line)}
.card b{display:block;font-size:18px;margin-top:6px}.card small{color:var(--soft);display:block}
.card.wait{opacity:.6}.pill{display:inline-block;font-size:13px;font-weight:700;padding:2px 9px;border-radius:99px;background:#e8f3ec;color:var(--green);margin-top:6px}
.card.wait .pill{background:#f1ece2;color:var(--soft)}
.meta{display:flex;flex-wrap:wrap;gap:8px 18px;margin:14px 0;color:var(--soft)}
.screen{background:var(--card);border:2px solid var(--line);border-radius:16px;margin:18px 0;padding:12px}
.screen h3{margin:2px 4px 10px;font-size:19px}.screen h3 span{color:var(--soft);font-weight:600}
.screen img{display:block;width:100%;height:auto;border-radius:8px;border:1px solid var(--line)}
.after{margin-top:12px}.after p{margin:4px 4px 8px;font-weight:700;color:var(--green)}
.nav{display:flex;justify-content:space-between;gap:10px;margin:22px 0 40px}
.doc{background:#fff;border:2px solid var(--line);border-radius:16px;padding:8px 24px 18px;margin:16px 0}.doc table{border-collapse:collapse;width:100%;font-size:16px}.doc td,.doc th{border:1px solid var(--line);padding:5px 8px;text-align:left;vertical-align:top}
.pill.ok{background:#e8f3ec;color:var(--green)}.pill.nw{background:#fdf0dc;color:#a35a00}
.rv{background:#fff;border:3px solid #e9a23b;border-radius:16px;padding:6px 22px 14px;margin:18px 0}.rv.ok{border-color:var(--green)}.rv h2{border:0;margin:12px 0 4px}.rv h3{margin:12px 0 2px;font-size:18px}.rv ul{margin:4px 0;padding-left:22px}.rvx{margin:10px 0 0}.rvm{color:var(--soft);margin:0 0 8px}
.scs{display:flex;flex-wrap:wrap;gap:6px}.sc{font-size:14px;border-radius:10px;padding:3px 10px;background:#f1ece2}.sc b{font-size:16px;margin-right:6px}.sc.s1,.sc.s2{background:#fbe0dc;color:#8a1f12}.sc.s3{background:#fdf0dc}.sc.s4,.sc.s5{background:#e8f3ec}
.now{border-collapse:collapse;width:100%;font-size:15px;background:#fff}.now td,.now th{border:1px solid var(--line);padding:5px 8px;text-align:left;vertical-align:top}.now th{background:#f1ece2}.now code{font-size:13px}
.caps{columns:2 320px;font-size:15px;color:var(--soft);margin:10px 0 0;padding-left:28px}.caps li{break-inside:avoid;margin:0 0 4px}
.toc{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.toc a{font-size:14px;background:var(--card);border:1px solid var(--line);border-radius:99px;padding:2px 10px;text-decoration:none}
"""
def page(title, body):
    return f'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{e(title)}</title><style>{CSS}</style></head><body>{body}</body></html>'

groups = []
for p in pieces:
    if p['group'] not in groups: groups.append(p['group'])
done = [p for p in pieces if p['id'] in caps]
home = [f'<header><div class="wrap"><h1>Tashbar Learning 2.0: everything in the works</h1><p>Every piece being prepared for 2.0, new or moving over from 1.0. Open a piece and scroll: every screen, as a boy sees it. Nothing to click, nothing locked.</p><p>{len(done)} of {len(pieces)} pieces shown. Each piece has a review against <a href=\"{STD}\">What a Full Lesson Has</a>: what is missing, what to change, what to upgrade. {sum(1 for r in reviews.values() if ready(r))} ready for final review, {sum(1 for r in reviews.values() if not ready(r))} need work.</p></div></header><main class="wrap">']
def board():
    o = ['<h2 id="now">Now being worked on</h2><p class="rvm">Everyone can see what everyone else is doing. Rows by hand from the builders (WORKING.json), then every branch with work in the last ' + (str(ACT['days']) if ACT else '7') + ' days, read from GitHub' + (' at ' + e(ACT['made']) if ACT else '') + '.</p><table class="now"><tr><th>Area</th><th>What</th><th>Who / where</th><th>Last</th></tr>']
    for w in WORK: o.append(f'<tr><td>{e(w["area"])}</td><td>{e(w["what"])}</td><td>{e(w["who"])}</td><td><b>{e(w["status"])}</b> · {e(w["since"])}</td></tr>')
    if ACT:
        for r in sorted(ACT['rows'], key=lambda r: (r['area'], r['when']), reverse=False):
            pr = f' · <a href="https://github.com/tashbar-baltimore/tashbar-app/pull/{r["pr"]["n"]}">pull request #{r["pr"]["n"]}</a>' if r.get('pr') else ' · no pull request yet'
            o.append(f'<tr><td>{e(r["area"])}</td><td>{e(r["last"])}</td><td><code>{e(r["branch"])}</code>{pr}</td><td>{e(r["when"])} UTC</td></tr>')
    o.append('</table>')
    return ''.join(o)
home.append(board())
for g in groups:
    home.append(f'<h2>{e(g)}</h2><div class="grid">')
    for p in [x for x in pieces if x['group'] == g]:
        c = caps.get(p['id'])
        if c:
            first = c['shots'][0]['a'] if c['shots'] else None
            home.append(f'<a class="card" href="{p["id"]}.html">' + (f'<img src="shots/{first}" alt="" loading="lazy">' if first else '<div style="height:150px;display:grid;place-items:center;background:#f1ece2;border-radius:8px">A written plan</div>') + f'<b>{e(p["title"])}</b><small>{e(p["source"])}{" · " + e(p["note"]) if p["note"] else ""}</small>{badge(reviews.get(p["id"]))} <span class="pill">{(str(len(c["shots"]))+(" parts" if c.get("from") else " screens")) if c["shots"] else "Plan to read"}</span></a>')
        else:
            home.append(f'<div class="card wait"><b>{e(p["title"])}</b><small>{e(p["source"])}{" · " + e(p["note"]) if p["note"] else ""}</small><span class="pill">Being added</span></div>')
    home.append('</div>')
home.append('<p style="margin:30px 0;color:var(--soft)">Pictures are still frames: sound, voice and motion do not show here. Each piece links to its live look link for that.</p></main>')
open(os.path.join(SITE, 'index.html'), 'w').write(page('2.0: everything in the works', ''.join(home)))

for k, p in enumerate(done):
    c = caps[p['id']]
    prev = done[k - 1] if k > 0 else None
    nxt = done[k + 1] if k + 1 < len(done) else None
    links = []
    if p.get('pr'): links.append(f'<a href="https://github.com/tashbar-baltimore/tashbar-app/pull/{p["pr"]}">Pull request #{p["pr"]}</a>')
    if p.get('look'): links.append(f'<a href="{p["look"]}">Play it live</a>')
    b = [f'<header><div class="wrap"><p><a href="index.html">← All 2.0 pieces</a></p><h1>{e(p["title"])}</h1><p>{e(p["group"])} · {e(p["source"])}{" · " + e(p["note"]) if p["note"] else ""}</p></div></header><main class="wrap">', review_box(reviews.get(p['id']))]
    if c.get('doc'): b.append(f'<div class="meta">{"".join(f"<span>{l}</span>" for l in links)}</div><article class="doc">{c["doc"]}</article>')
    b.append(f'<div class="meta"><span>{len(c["shots"])} screens</span>{"".join(f"<span>{l}</span>" for l in links)}</div>')
    b.append('<div class="toc">' + ''.join(f'<a href="#s{s["i"]}">{s["i"]}. {e(s.get("title") or s.get("kick") or "")}</a>' for s in c['shots']) + '</div>')
    for s in c['shots']:
        lab = e(s.get('kick') or '')
        b.append(f'<section class="screen" id="s{s["i"]}"><h3>Screen {s["i"]} of {len(c["shots"])}: {e(s.get("title") or "")} <span>{lab}</span></h3><img src="shots/{s["a"]}" alt="Screen {s["i"]}" loading="lazy">')
        if s.get('note'): b.append(f'<p>{e(s["note"])}</p>')
        if s.get('caps'): b.append('<ol class="caps">' + ''.join(f'<li>{e(c)}</li>' for c in s['caps']) + '</ol>')
        if s.get('b'):
            ans = f': “{e(s["ans"])}”' if s.get('ans') else ''
            b.append(f'<div class="after"><p>After the right answer{ans}</p><img src="shots/{s["b"]}" alt="Screen {s["i"]}, answered" loading="lazy"></div>')
        for x in s.get('more', []):
            b.append(f'<div class="after"><p>{e(x["cap"])}</p><img src="shots/{x["f"]}" alt="" loading="lazy"></div>')
        b.append('</section>')
    b.append('<div class="nav">' + (f'<a href="{prev["id"]}.html">← {e(prev["title"])}</a>' if prev else '<span></span>') + (f'<a href="{nxt["id"]}.html">{e(nxt["title"])} →</a>' if nxt else '<span></span>') + '</div></main>')
    open(os.path.join(SITE, p['id'] + '.html'), 'w').write(page(p['title'], ''.join(b)))
print(len(done), 'pages;', len(pieces), 'pieces listed')
