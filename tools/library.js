/* The Library (HoS 2026-12-03: "all the things that were created that can have a dual usage and can be identified independently, like
   all the books and short stories that we are creating, can be put in a library by itself, and lessons and lesson plans and artwork ...
   available resources that can be gleaned from all the primary work").
   At every publish web/build.js runs this into /explore/library/: the page (web/site/library.html), library.json (books and stories,
   plans, teacher guides, sounds), pics.json (every picture in art/CATALOG.md) and one plain reading page per text (read/<ID>.html).
   Lessons and games are read in the browser from the Explorer's own data.json (no second copy of the ladder).
   Pictures and sounds the boys' app already serves at /pics/ and /sounds/ are linked there; the few it does not serve are copied into
   /explore/library/pics/ and /sounds/. Pictures marked "Keser Girls only" (and every keser- picture) are never copied to this site: they
   are listed only under the "Keser Girls" filter and shown from the Keser Girls site when it serves them. Code Aleph is read from its
   checkout at publish only (CODE_ALEPH_DIR), never stored here, and only when its reader is on the site. Nothing here is student data.
   Run: node tools/library.js OUT_DIR [SITE_DIR] [CODE_ALEPH_DIR]   (SITE_DIR: the built site, to see what /pics/ and /sounds/ serve) */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const REPO = 'https://github.com/tashbar-baltimore/tashbar-app';
const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const cut = (t, n) => { t = String(t || '').replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, '').replace(/[\s.,;:!?…]+$/, '') + '…' : t; };
const SUBJ = { MATH: 'Math', READ: 'Reading', WRIT: 'Writing', LANG: 'Language', SCI: 'Science', SS: 'Social Studies', LK: 'Kodesh', HEB: 'Hebrew', ELEC: 'Electives', COMP: 'Computing', LIFE: 'Life skills', SIM: 'Math' };
const JOB = { S: 'Social Studies', W13: 'Writing' };   /* every other text job is Reading */
const KIND = { story: 'Story', chapter: 'Chapter', article: 'Article', poem: 'Poem', play: 'Play', letter: 'Letter', speech: 'Speech', fable: 'Fable' };
const BAND = { K1: ['K', '1'], B23: ['2', '3'], E45: ['4', '5'], M68: ['6', '7', '8'] };
const slug = t => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const gname = g => g === 'K' ? 'Kindergarten' : 'Grade ' + g;

/* ---------- the reading pages ---------- */
const CSS = `:root{--ink:#14213d;--mut:#55607a;--line:#e3e7ef;--bg:#f7f8fb;--card:#fff;--blue:#2f5bd3;--gold:#f2b84b}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--ink:#eef1f7;--mut:#a9b2c6;--line:#2a3247;--bg:#0f1422;--card:#171e30;--blue:#8fb0ff}}
:root[data-theme="dark"]{--ink:#eef1f7;--mut:#a9b2c6;--line:#2a3247;--bg:#0f1422;--card:#171e30;--blue:#8fb0ff}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:19px/1.7 Georgia,"Times New Roman",serif}
header{position:sticky;top:0;background:var(--bg);border-bottom:1px solid var(--line);z-index:2}
header .w{display:flex;gap:12px;align-items:center;height:56px;font:700 16px system-ui,sans-serif}
header a{text-decoration:none;color:inherit}header .crumb{color:var(--mut);font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.w{max-width:760px;margin:0 auto;padding:0 18px}main{padding:26px 0 60px}
h1,h2{font-family:system-ui,sans-serif;line-height:1.2}h1{font-size:32px;margin:0 0 6px}h2{font-size:20px;margin:30px 0 8px}
.meta{font:15px system-ui,sans-serif;color:var(--mut);margin:0 0 22px}
img{max-width:100%;height:auto;border-radius:14px;display:block;margin:16px auto}img.sm{max-width:320px}
p{margin:0 0 14px}.who{font:800 14px system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--mut);display:block}
.pg{border:0;border-top:1px dashed var(--line);margin:26px 0}
.emo{font-size:44px;text-align:center;margin:10px 0}
dl{font:16px/1.5 system-ui,sans-serif;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 16px}dt{font-weight:800}dd{margin:0 0 8px;color:var(--mut)}
ol.ch{font:17px/1.5 system-ui,sans-serif;padding-left:26px}ol.ch li{margin:0 0 6px}a{color:var(--blue)}
.nav{display:flex;justify-content:space-between;gap:10px;margin:34px 0 0;font:700 16px system-ui,sans-serif}.nav a{text-decoration:none;border:1px solid var(--line);background:var(--card);border-radius:999px;padding:10px 16px;color:var(--ink)}
.note{font:14px system-ui,sans-serif;color:var(--mut)}`;
function page(title, crumb, body) {
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>' + esc(title) + ' · Library</title><style>' + CSS + '</style></head><body>'
    + '<header><div class="w"><a href="../">Library</a><span class="crumb">' + crumb + '</span><a href="../../" style="margin-left:auto;color:var(--mut)">Explorer</a></div></header><main><div class="w">' + body + '</div></main></body></html>';
}
const pic = (f, alt, cls) => /\.(webp|png|jpe?g|gif|svg)$/i.test(f) ? '<img src="/pics/' + esc(f) + '" alt="' + esc(alt) + '" loading="lazy"' + (cls ? ' class="' + cls + '"' : '') + '>' : (f ? '<div class="emo" aria-hidden="true">' + esc(f) + '</div>' : '');
function textBody(T) {
  let h = T.pic ? pic(T.pic, T.title) : '';
  T.pages.forEach((pg, i) => { if (i) h += '<hr class="pg">'; const pp = (T.pics || [])[i]; if (pp) h += pic(pp, T.title + ', page ' + (i + 1), 'sm');
    pg.forEach(b => { h += '<p dir="auto">' + (b.who ? '<span class="who">' + esc(b.who) + '</span>' : '') + esc((b.s || []).join(' ')) + '</p>'; }); });
  const G = T.glossary || {}, k = Object.keys(G);
  if (k.length) h += '<h2>Words to know</h2><dl>' + k.map(w => '<dt dir="auto">' + esc(w) + '</dt><dd>' + esc(G[w]) + '</dd>').join('') + '</dl>';
  return h;
}
const firstLines = T => cut(T.pages.flat().filter(b => !b.who || !/^(CAST|SETTING)$/.test(b.who)).map(b => (b.s || []).join(' ')).join(' '), 170);

function books(OUT) {
  const T = require('./core/texts.js').load().out, R = path.join(OUT, 'read'); fs.mkdirSync(R, { recursive: true });
  const byBook = {}, out = [];
  T.forEach(t => { if (t.book) (byBook[t.book] = byBook[t.book] || []).push(t); });
  Object.keys(byBook).forEach(b => byBook[b].sort((x, y) => x.chapter - y.chapter));
  const subj = t => JOB[t.id.split('.')[0]] || 'Reading';
  /* one page per text */
  T.forEach(t => { const B = t.book ? byBook[t.book] : null, k = B ? B.indexOf(t) : -1;
    const meta = gname(t.grade) + ' · ' + (B ? esc(t.book) + ', chapter ' + t.chapter : (KIND[t.kind] || t.kind) + (t.topic ? ' · ' + esc(t.topic) : '')) + ' · ' + t.words + ' words';
    let nav = ''; if (B) nav = '<div class="nav">' + (B[k - 1] ? '<a href="' + B[k - 1].id + '.html">← ' + esc(B[k - 1].title) + '</a>' : '<a href="book-' + slug(t.book) + '.html">All chapters</a>') + (B[k + 1] ? '<a href="' + B[k + 1].id + '.html">' + esc(B[k + 1].title) + ' →</a>' : '<a href="book-' + slug(t.book) + '.html">All chapters</a>') + '</div>';
    fs.writeFileSync(path.join(R, t.id + '.html'), page(t.title, esc(B ? t.book : (KIND[t.kind] || '')), '<h1 dir="auto">' + esc(t.title) + '</h1><p class="meta">' + meta + '</p>' + textBody(t) + nav)); });
  /* one card per chapter book, one per other text */
  Object.keys(byBook).forEach(b => { const C = byBook[b], c0 = C[0], cover = (C.find(c => c.pic) || {}).pic || '';
    fs.writeFileSync(path.join(R, 'book-' + slug(b) + '.html'), page(b, 'Chapter book', '<h1 dir="auto">' + esc(b) + '</h1><p class="meta">' + gname(c0.grade) + ' · ' + C.length + ' chapters · ' + C.reduce((a, c) => a + c.words, 0) + ' words</p>'
      + (cover ? pic(cover, b, 'sm') : '') + '<ol class="ch">' + C.map(c => '<li><a href="' + c.id + '.html">' + esc(c.title) + '</a></li>').join('') + '</ol>'));
    out.push({ k: 'books', t: b, g: String(c0.grade), s: subj(c0), kind: 'Chapter book', n: C.length, p: firstLines(c0), pic: cover, u: 'read/book-' + slug(b) + '.html', u2: 'read/' + c0.id + '.html' }); });
  T.filter(t => !t.book).forEach(t => out.push({ k: 'books', t: t.title, g: String(t.grade), s: subj(t), kind: KIND[t.kind] || t.kind, topic: t.topic, p: firstLines(t), pic: /\.\w+$/.test(t.pic || '') ? t.pic : '', u: 'read/' + t.id + '.html' }));
  return { list: out, texts: T.length };
}

/* ---------- Code Aleph (only when its reader is on the site) ---------- */
function aleph(CA) {
  const out = { books: [], guides: [] }; if (!CA || !fs.existsSync(path.join(CA, 'books'))) return out;
  const rd = f => fs.readFileSync(path.join(CA, f), 'utf8'), ex = f => fs.existsSync(path.join(CA, f));
  const front = md => { const m = /^---\n([\s\S]*?)\n---\n?/.exec(md); return m ? md.slice(m[0].length) : md; };
  const cover = ex('art/pics') ? (fs.readdirSync(path.join(CA, 'art/pics')).find(f => /cover/i.test(f) && /\.(png|jpe?g|webp)$/i.test(f)) || '') : '';
  fs.readdirSync(path.join(CA, 'books')).filter(d => /^book-\d+$/.test(d)).sort((a, b) => +a.split('-')[1] - +b.split('-')[1]).forEach(d => {
    const n = +d.split('-')[1], ch = fs.readdirSync(path.join(CA, 'books', d)).filter(f => /^ch\d+\.md$/.test(f)).sort(); if (!ch.length) return;
    const body = front(rd('books/' + d + '/' + ch[0])).split('\n').filter(l => l.trim() && !/^[#|>]/.test(l)).slice(0, 6).join(' ').replace(/[*_`]/g, '');
    out.books.push({ k: 'books', t: 'Code Aleph, Book ' + n, g: String(n + 1), s: 'Hebrew', kind: 'Chapter book', n: ch.length, p: cut(body.split('## ')[0], 170), pic: n === 1 && cover ? '../aleph/art/pics/' + cover : '', u: '../aleph/', u2: '../aleph/books/' + d + '/ch01.html', ext: 1 }); });
  const title = f => (/^#\s+(.+)/m.exec(front(rd(f))) || [])[1] || path.basename(f, '.md');
  if (ex('teacher')) { const walk = d => fs.readdirSync(path.join(CA, d)).sort().forEach(f => { const p = d + '/' + f; if (fs.statSync(path.join(CA, p)).isDirectory()) walk(p); else if (/\.md$/.test(f) && f !== 'README.md') {
      const m = /book-(\d+)/.exec(p); out.guides.push({ k: 'guides', t: title(p).replace(/[*_`]/g, ''), g: m ? String(+m[1] + 1) : '', s: 'Hebrew', kind: /test|check/i.test(f) ? 'Test' : 'Teacher guide', from: 'Code Aleph', u: '../aleph/' + p.replace(/\.md$/, '.html') }); } }); walk('teacher'); }
  if (ex('words/core.csv')) out.guides.push({ k: 'guides', t: 'The Code Aleph word list', g: '', s: 'Hebrew', kind: 'Word list', from: 'Code Aleph', u: '../aleph/words/list.html' });
  if (ex('out')) fs.readdirSync(path.join(CA, 'out')).filter(f => /\.pdf$/i.test(f)).sort().forEach(f => { const m = /book-(\d+)/.exec(f);
    out.guides.push({ k: 'guides', t: f.replace(/\.pdf$/i, '').replace(/-/g, ' ').replace(/^./, c => c.toUpperCase()), g: m ? String(+m[1] + 1) : '', s: 'Hebrew', kind: 'Printable (PDF)', from: 'Code Aleph', u: '../aleph/out/' + f }); });
  return out;
}

/* ---------- plans: unit plans, visual support plans, book plans (all in this public repository) ---------- */
function plans() {
  const out = [], head = f => ((/^#\s+(.+)/m.exec(fs.readFileSync(path.join(ROOT, f), 'utf8')) || [])[1] || path.basename(f, '.md')).replace(/[*`]/g, '');
  const subjOf = s => { const w = /\b(Social Studies|Science|Math|Reading|Writing|Grammar)\b/.exec(s); if (w) return w[1] === 'Grammar' ? 'Language' : w[1];
    if (/\bS\.U\d/.test(s)) return 'Science'; const m = /\b(MATH|READ|WRIT|LANG|SCI|SS|LK|HEB|ELEC|COMP|LIFE)\b/.exec(s); return m ? SUBJ[m[1]] : ''; };
  const IDS = /\bG\d-|(?:\b[A-Z]{1,5})?(?:\.[A-Z0-9]{1,6})+(?:-\.?\d+)?/g;
  /* a plain title: the "(Grade 2 grammar ...)" part when there is one, no lesson ids, no "Round 2 unit plan", no prompt versions */
  const clean = t => { t = t.replace(/^Visual Support Plan:\s*/i, '').replace(/,?\s*Round 2 unit plan.*$/i, '').replace(/\s*\((?:SAMPLE|master prompt[^)]*)\)/gi, '').replace(/,\s*Round 2$/i, '');
    const par = /\(([^)]*\bGrade \d[^)]*)\)/.exec(t), quote = par ? (/"([^"]+)"/.exec(t.slice(0, par.index)) || [])[1] : '';
    if (par) t = par[1].replace(/[:;].*$/, '').replace(/,\s*(?:\d+ lessons?|one lesson|batch.*|lessons.*|Unit \d+)$/i, '') + (quote ? ': ' + quote : '');
    else t = t.replace(/^[^:]*\b[A-Z]{2,5}\.[A-Z0-9.]+[^:]*:\s*/, '').replace(/\s*\([^)]*\)/g, m => /[A-Z]{2,5}\./.test(m) ? '' : m);
    t = t.replace(/,\s*unit plan$/i, '').replace(IDS, '').replace(/\s+/g, ' ').replace(/\s+([,:])/g, '$1').replace(/^[\s:·,-]+|[\s:·,-]+$/g, ''); return t.charAt(0).toUpperCase() + t.slice(1); };
  const add = (dir, kind) => { const D = path.join(ROOT, dir); if (!fs.existsSync(D)) return; fs.readdirSync(D).filter(f => /\.md$/.test(f) && !/^README/i.test(f)).sort().forEach(f => {
    const h = head(dir + '/' + f); if (/inventory|picture orders/i.test(h)) return; const g = (/^G(\d)/.exec(f) || /Grade (\d)/.exec(h) || [])[1] || '';
    const sub = (/\b(MATH|READ|WRIT|LANG|SCI|SS)\b/.test(f) ? subjOf(f) : '') || subjOf(h); let t = clean(h);
    if (/^(Grade \d)?$/.test(t) || /[A-Z]{2,}\./.test(t)) t = (g ? 'Grade ' + g + ' ' : '') + (sub || 'plan').toLowerCase();
    out.push({ k: 'plans', t, g, s: sub, kind, u: REPO + '/blob/main/' + dir + '/' + f }); }); };
  add('docs/lesson-redesign/plans', 'Unit plan'); add('docs/visual-plans', 'Visual support plan');
  /* the plans of the Grade 4-5 chapter books (B1-plan.md is the plan of the texts C45.B1.*) */
  const T = require('./core/texts.js').load().out, D = path.join(ROOT, 'docs/core-growth/texts/C45');
  if (fs.existsSync(D)) fs.readdirSync(D).filter(f => /^B\d+-plan\.md$/.test(f)).sort().forEach(f => { const b = T.find(t => t.id.startsWith('C45.' + f.split('-')[0] + '.'));
    if (b && b.book) out.push({ k: 'plans', t: b.book + ': the book plan', g: String(b.grade), s: 'Reading', kind: 'Book plan', u: REPO + '/blob/main/docs/core-growth/texts/C45/' + f }); });
  return out;
}

/* ---------- pictures and sounds from art/CATALOG.md ---------- */
function catalog() {
  const L = fs.readFileSync(path.join(ROOT, 'art', 'CATALOG.md'), 'utf8').split('\n'), a = L.findIndex(l => /^## In the library/.test(l)), rows = [];
  for (let i = a + 1; i < L.length && !/^## /.test(L[i]); i++) { const l = L[i]; if (!/^\| /.test(l) || /^\| id \||^\|---/.test(l)) continue;
    const c = l.split('|').slice(1, -1).map(x => x.trim()); if (c.length < 12) continue;
    rows.push({ id: c[0], files: (c[1].match(/`([^`]+)`/g) || []).map(x => x.slice(1, -1)), what: c[2], who: c[3], band: c[4], src: c[5], lic: c[6], by: c[7], used: c[9], alt: c[11] }); }
  return rows;
}
function subjectsOf(used) { const s = {}; (String(used).match(/\b(MATH|READ|WRIT|LANG|SCI|SS|LK|HEB|ELEC|COMP|LIFE|SIM)\.[A-Z]/g) || []).forEach(m => { s[SUBJ[m.split('.')[0]]] = 1; }); if (/game/i.test(used)) s.Games = 1; return Object.keys(s); }
function grades(band) { const g = []; String(band).split(/[,\s]+/).forEach(b => (BAND[b] || []).forEach(x => g.indexOf(x) < 0 && g.push(x))); return g; }
function keserServed() { const s = new Set(), D = path.join(ROOT, 'keser', 'app'); if (!fs.existsSync(D)) return s;
  (function walk(d) { fs.readdirSync(d).forEach(f => { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (/\.(html|js|css|json)$/.test(f)) { const re = /\/pics\/([a-z0-9][a-z0-9-]*\.[a-z0-9]+)/g, t = fs.readFileSync(p, 'utf8'); let m; while ((m = re.exec(t))) s.add(m[1]); } }); })(D);
  return s; }
function media(OUT, SITE) {
  const rows = catalog(), K = keserServed(), pics = [], sounds = []; let copied = 0, bytes = 0;
  const served = (kind, f) => SITE && fs.existsSync(path.join(SITE, kind, f));
  const copy = (kind, f) => { const s = path.join(ROOT, 'art', kind, f); if (!fs.existsSync(s)) return ''; fs.mkdirSync(path.join(OUT, kind), { recursive: true }); fs.copyFileSync(s, path.join(OUT, kind, f)); copied++; bytes += fs.statSync(s).size; return kind + '/' + f; };
  rows.forEach(r => {
    const keser = /keser girls only/i.test(r.what + ' ' + r.alt + ' ' + r.used) || /^keser-/.test(r.id);
    const pf = r.files.find(f => /^pics\/[^/]+\.(webp|png|jpe?g|gif|svg)$/i.test(f));
    if (pf) { const f = pf.slice(5); let u = '';
      if (keser) u = K.has(f) ? 'https://keser-girls-3.web.app/pics/' + f : '';   /* never copied to this site */
      else u = served('pics', f) ? '/pics/' + f : copy('pics', f);
      const w = cut(r.what.replace(/^Keser Girls only\.\s*/i, ''), 160), p = { id: r.id, w, u, g: grades(r.band), s: subjectsOf(r.used), lic: cut(r.lic, 60), by: cut(r.by, 50) };
      if (r.alt && cut(r.alt, 160) !== w) p.a = cut(r.alt, 160); if (/^https?:/.test(r.src)) p.src = r.src; if (r.who) p.who = cut(r.who, 60); if (keser) p.ks = 1; pics.push(p); }
    const sf = r.files.find(f => /^sounds\/[^/]+\.mp3$/i.test(f)) || r.files.find(f => /^sounds\/[^/]+\.(ogg|wav|m4a)$/i.test(f));
    if (sf && !keser) { const f = sf.slice(7), u = served('sounds', f) ? '/sounds/' + f : copy('sounds', f);
      if (u) sounds.push({ k: 'sounds', t: cut(r.what, 140), id: r.id, g: grades(r.band)[0] || '', gs: grades(r.band), s: subjectsOf(r.used)[0] || '', u, lic: cut(r.lic, 60) }); }
  });
  return { pics, sounds, copied, mb: bytes / 1048576 };
}

function build(OUT, SITE, CA) {
  fs.mkdirSync(OUT, { recursive: true });
  const page0 = path.join(ROOT, 'web', 'site', 'library.html'); fs.copyFileSync(page0, path.join(OUT, 'index.html'));
  const B = books(OUT), A = aleph(CA), P = plans(), M = media(OUT, SITE);
  const gk = g => g === "K" ? 0 : +g || 9, all = A.books.concat(B.list).sort((x, y) => gk(x.g) - gk(y.g) || (y.n ? 1 : 0) - (x.n ? 1 : 0));
  const data = { built: new Date().toISOString(), books: all, plans: P, guides: A.guides, sounds: M.sounds };
  fs.writeFileSync(path.join(OUT, 'library.json'), JSON.stringify(data));
  fs.writeFileSync(path.join(OUT, 'pics.json'), JSON.stringify(M.pics));
  return { books: data.books.length, texts: B.texts, plans: P.length, guides: A.guides.length, sounds: M.sounds.length, pics: M.pics.length, keser: M.pics.filter(p => p.ks).length, copied: M.copied, mb: M.mb.toFixed(1) };
}
module.exports = { build };
if (require.main === module) { const r = build(process.argv[2], process.argv[3], process.argv[4]);
  console.log('library: ' + r.books + ' books and stories (' + r.texts + ' texts), ' + r.plans + ' plans, ' + r.guides + ' teacher guides, ' + r.sounds + ' sounds, ' + r.pics + ' pictures (' + r.keser + ' Keser Girls), ' + r.copied + ' files copied (' + r.mb + ' MB)'); }
