/* The Code Aleph reader (HoS 2026-12-02: "give it open access for now, as only inside people are getting the link ... before we give it
   out we can close down access"). At publish time web/build.js checks out the PRIVATE repository tashbar-baltimore/code-aleph (read-only
   key in the secret CODE_ALEPH_TOKEN) and runs this to turn it into plain reading pages at /explore/aleph/: every book and chapter, the
   story bible, the word list, the teacher guide and tests, the pictures and the printed PDFs. Nothing from Code Aleph is ever stored in
   THIS repository (it is public); the pages exist only on the website. To close access: set ALEPH_READER=off in the publish step (or
   remove the secret) and publish; the pages are gone at the next publish.
   Run: node tools/aleph-reader.js CODE_ALEPH_DIR OUT_DIR */
const fs = require('fs'), path = require('path');

const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function front(md) { const m = /^---\n([\s\S]*?)\n---\n?/.exec(md); if (!m) return { meta: {}, body: md }; const meta = {};
  m[1].split('\n').forEach(l => { const i = l.indexOf(':'); if (i > 0) meta[l.slice(0, i).trim()] = l.slice(i + 1).trim(); }); return { meta, body: md.slice(m[0].length) }; }
function inline(t, link) {
  t = esc(t);
  t = t.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, a, u) => '<img src="' + esc(link(u, true)) + '" alt="' + a + '" loading="lazy">');
  t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, a, u) => '<a href="' + esc(link(u, false)) + '">' + a + '</a>');
  t = t.replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/(^|[^*\w])\*([^*\n]+)\*(?!\w)/g, '$1<i>$2</i>').replace(/(^|\W)_([^_\n]+)_(?!\w)/g, '$1<i>$2</i>');
  return t;
}
/* Code Aleph is an English reader. Mixed blocks follow the authored English
   reading order even if they start with a pointed Hebrew word. Pure Hebrew
   blocks (including numeric references) keep their natural right-to-left base.
   Inspect rendered text only: markdown URLs and escaped punctuation aren't words. */
const HTML_TAG = /(<[^>]+>)/g;
const HE_RUNE = '[\\u0591-\\u05C7\\u05D0-\\u05EA\\u05EF-\\u05F4\\uFB1D-\\uFB4F]';
const HE_RUN = new RegExp(HE_RUNE + '+(?:[ \\t\\u00A0]+' + HE_RUNE + '+)*', 'g');
const HEBREW = /[\u05D0-\u05EA\u05EF-\u05F2\uFB1D-\uFB4F]/;
const LATIN = /\p{Script=Latin}/u;
function textOf(t) { return t.split(HTML_TAG).filter((_,i) => i%2===0).join('').replace(/&(?:#\d+|#x[\da-f]+|[a-z][a-z\d]*);/gi, ''); }
function isolateHebrew(t) {
  return t.split(HTML_TAG).map((s, i) => i%2 ? s : s.replace(HE_RUN, w => HEBREW.test(w) ? '<bdi dir="rtl" lang="he">' + w + '</bdi>' : w)).join('');
}
function textBlock(tag, t, link) {
  const h = inline(t, link), plain = textOf(h);
  if (!HEBREW.test(plain)) return '<' + tag + ' dir="' + (LATIN.test(plain) ? 'ltr' : 'auto') + '">' + h + '</' + tag + '>';
  if (!LATIN.test(plain)) return '<' + tag + ' dir="rtl" lang="he">' + h + '</' + tag + '>';
  return '<' + tag + ' dir="ltr">' + isolateHebrew(h) + '</' + tag + '>';
}
/* a small Markdown reader: headings, paragraphs, lists, tables, quotes, rules, pictures, links */
function md2html(md, link) {
  const L = md.replace(/\r/g, '').split('\n'), out = []; let i = 0;
  const para = [];
  const flush = () => { if (para.length) { out.push(textBlock('p', para.join(' '), link)); para.length = 0; } };
  while (i < L.length) { const l = L[i];
    if (!l.trim()) { flush(); i++; continue; }
    let m;
    if ((m = /^(#{1,6})\s+(.*)$/.exec(l))) { flush(); const n = Math.min(6, m[1].length + 1); out.push(textBlock('h' + n, m[2], link)); i++; continue; }
    if (/^(-{3,}|\*{3,})\s*$/.test(l)) { flush(); out.push('<hr>'); i++; continue; }
    if (/^\|/.test(l) && i + 1 < L.length && /^\|?\s*:?-{2,}/.test(L[i + 1])) { flush(); const row = s => s.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
      const head = row(l); i += 2; const rows = []; while (i < L.length && /^\|/.test(L[i])) rows.push(row(L[i++]));
      out.push('<div class="tw"><table><thead><tr>' + head.map(c => textBlock('th', c, link)).join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => textBlock('td', c, link)).join('') + '</tr>').join('') + '</tbody></table></div>'); continue; }
    if (/^>\s?/.test(l)) { flush(); const q = []; while (i < L.length && /^>\s?/.test(L[i])) q.push(L[i++].replace(/^>\s?/, '')); out.push('<blockquote>' + md2html(q.join('\n'), link) + '</blockquote>'); continue; }
    if (/^\s*([-*+]|\d+[.)])\s+/.test(l)) { flush(); const ord = /^\s*\d/.test(l), items = [];
      while (i < L.length && (/^\s*([-*+]|\d+[.)])\s+/.test(L[i]) || (/^\s{2,}\S/.test(L[i]) && items.length))) { if (/^\s*([-*+]|\d+[.)])\s+/.test(L[i])) items.push(L[i].replace(/^\s*([-*+]|\d+[.)])\s+/, '')); else items[items.length - 1] += ' ' + L[i].trim(); i++; }
      out.push('<' + (ord ? 'ol' : 'ul') + '>' + items.map(t => textBlock('li', t, link)).join('') + '</' + (ord ? 'ol' : 'ul') + '>'); continue; }
    para.push(l.trim()); i++; }
  flush(); return out.join('\n');
}
const CSS = `:root{--ink:#14213d;--mut:#55607a;--line:#e3e7ef;--bg:#f7f8fb;--card:#fff;--blue:#2f5bd3;--gold:#f2b84b}
@media (prefers-color-scheme:dark){:root{--ink:#eef1f7;--mut:#a9b2c6;--line:#2a3247;--bg:#0f1422;--card:#171e30}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:18px/1.65 Georgia,"Times New Roman",serif}
header{position:sticky;top:0;background:var(--bg);border-bottom:1px solid var(--line);z-index:2}
header .w{display:flex;gap:12px;align-items:center;height:56px;font:700 16px system-ui,sans-serif}
header a{text-decoration:none;color:inherit}header .crumb{color:var(--mut);font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.w{max-width:760px;margin:0 auto;padding:0 18px}.wide{max-width:1080px}
main{padding:26px 0 60px}h1,h2,h3,h4{font-family:system-ui,sans-serif;line-height:1.2}h1{font-size:34px;margin:0 0 6px}
.meta{font:15px system-ui,sans-serif;color:var(--mut);margin:0 0 22px}
img{max-width:100%;height:auto;border-radius:12px;display:block;margin:14px auto}
a{color:var(--blue)}code{font-size:.9em;background:var(--line);padding:1px 5px;border-radius:5px}
blockquote{margin:14px 0;padding:6px 16px;border-left:4px solid var(--gold);background:var(--card);border-radius:8px}
.tw{overflow-x:auto}table{border-collapse:collapse;font:15px/1.4 system-ui,sans-serif;width:100%;margin:12px 0}th,td{border:1px solid var(--line);padding:6px 8px;text-align:start;vertical-align:top}th{background:var(--card)}
.nav{display:flex;justify-content:space-between;gap:10px;margin:34px 0 0;font:700 16px system-ui,sans-serif}.nav a{text-decoration:none;border:1px solid var(--line);background:var(--card);border-radius:999px;padding:10px 16px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:14px;font-family:system-ui,sans-serif}
.card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px}.card h3{margin:0 0 4px;font-size:18px}.card p{margin:0;color:var(--mut);font-size:15px}
details{background:var(--card);border:1px solid var(--line);border-radius:14px;margin:0 0 10px;font-family:system-ui,sans-serif}summary{cursor:pointer;padding:12px 16px;font-weight:700}
details ol,details ul{margin:0 0 12px;padding-left:40px;font-size:16px}.he{font-size:1.25em;font-family:"Frank Ruhl Libre","David","Times New Roman",serif}
.gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px}.gal img{margin:0;aspect-ratio:4/3;object-fit:cover}
input.q{width:100%;padding:10px 12px;border:1px solid var(--line);border-radius:10px;font:16px system-ui,sans-serif;background:var(--card);color:var(--ink)}
.note{font:14px system-ui,sans-serif;color:var(--mut)}`;
function page(title, crumb, body, depth) {
  const up = '../'.repeat(depth);
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>' + esc(title) + ' · Code Aleph</title><style>' + CSS + '</style></head><body>'
    + '<header><div class="w wide"><a href="' + up + '">Code Aleph</a><span class="crumb">' + crumb + '</span><a href="' + up + '../" style="margin-left:auto;color:var(--mut)">Explorer</a></div></header><main><div class="w' + (depth ? '' : ' wide') + '">' + body + '</div></main></body></html>';
}

function build(SRC, OUT) {
  if (!fs.existsSync(path.join(SRC, 'books'))) throw new Error('no Code Aleph checkout at ' + SRC);
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
  const rd = f => fs.readFileSync(path.join(SRC, f), 'utf8'), ex = f => fs.existsSync(path.join(SRC, f));
  /* pictures and printed PDFs are copied as they are */
  const media = []; for (const d of ['art/pics', 'out']) if (ex(d)) { fs.mkdirSync(path.join(OUT, d), { recursive: true });
    fs.readdirSync(path.join(SRC, d)).filter(f => /\.(png|jpe?g|webp|gif|pdf)$/i.test(f)).forEach(f => { fs.copyFileSync(path.join(SRC, d, f), path.join(OUT, d, f)); media.push(d + '/' + f); }); }
  /* a link inside a page: other .md pages become their reader page; pictures point at the copies; anything else goes nowhere */
  const linker = from => (u, img) => { if (/^https?:/.test(u)) return u; const abs = path.posix.normalize(path.posix.join(path.posix.dirname(from), u.split('#')[0]));
    const depth = from.split('/').length - 1, up = '../'.repeat(depth);
    if (img || /\.(png|jpe?g|webp|gif|pdf)$/i.test(abs)) return up + abs; if (/\.md$/i.test(abs)) return up + abs.replace(/\.md$/i, '.html'); return '#'; };
  const pages = [];
  const render = (f, crumb) => { const { meta, body } = front(rd(f)), t = (meta.title || (/^#\s+(.+)/m.exec(body) || [])[1] || path.basename(f, '.md')).replace(/^["']|["']$/g, '');
    const depth = f.split('/').length - 1; let words = '';
    if (meta.new_words) words = '<p class="meta">New words: <span class="he">' + isolateHebrew(esc(meta.new_words.replace(/^\[|\]$/g, ''))) + '</span></p>';
    const o = path.join(OUT, f.replace(/\.md$/i, '.html')); fs.mkdirSync(path.dirname(o), { recursive: true });
    pages.push({ f, t, o, depth, crumb, html: (meta.chapter ? '' : '') + '<h1 dir="auto">' + esc(t) + '</h1>' + (meta.chapter ? '<p class="meta">Book ' + esc(meta.book) + ' · Chapter ' + esc(meta.chapter) + '</p>' : '') + words + md2html(body.replace(/^#\s+.+\n/, ''), linker(f)) });
    return { t, meta }; };
  /* books, in order, with chapter titles */
  const books = fs.readdirSync(path.join(SRC, 'books')).filter(d => /^book-\d+$/.test(d)).sort((a, b) => +a.split('-')[1] - +b.split('-')[1]).map(d => {
    const fsx = fs.readdirSync(path.join(SRC, 'books', d)), ch = fsx.filter(f => /^ch\d+\.md$/.test(f)).sort();
    const outline = fsx.includes('OUTLINE.md') ? render('books/' + d + '/OUTLINE.md', 'Book ' + d.split('-')[1] + ' › Outline') : null;
    const chs = ch.map(f => ({ f: 'books/' + d + '/' + f, ...render('books/' + d + '/' + f, 'Book ' + d.split('-')[1]) }));
    chs.forEach((c, k) => { const p = pages.find(x => x.f === c.f); p.prev = chs[k - 1]; p.next = chs[k + 1]; });
    return { d, n: d.split('-')[1], outline, chs }; });
  /* the other parts */
  const docs = []; const add = (f, grp) => { if (ex(f)) docs.push({ f, grp, ...render(f, grp) }); };
  add('START-HERE.md', 'The team'); add('BOARD.md', 'The team'); add('bible/STORY-BIBLE.md', 'The story');
  ['art/STYLE.md', 'art/WONDER.md'].forEach(f => add(f, 'Pictures')); if (ex('words/SUMMARY.md')) add('words/SUMMARY.md', 'Words');
  if (ex('teacher')) { const walk = d => fs.readdirSync(path.join(SRC, d)).sort().forEach(f => { const p = d + '/' + f; if (fs.statSync(path.join(SRC, p)).isDirectory()) walk(p); else if (/\.md$/.test(f)) add(p, 'Teacher guide'); }); walk('teacher'); }
  /* the word list as one searchable page */
  if (ex('words/core.csv')) { const rows = rd('words/core.csv').trim().split('\n').map(l => { const o = []; let c = '', q = false; for (const ch of l) { if (ch === '"') q = !q; else if (ch === ',' && !q) { o.push(c); c = ''; } else c += ch; } o.push(c); return o; });
    const H = rows.shift(), ix = k => H.indexOf(k), body = '<h1>The word list</h1><p class="meta">' + rows.length + ' words, in teaching order.</p><input class="q" id="q" placeholder="Find a word (Hebrew or English)" aria-label="Find a word"><div class="tw"><table id="t"><thead><tr><th>Level</th><th>Hebrew</th><th>Root</th><th>English</th><th>Kind</th><th>Times in Tanach</th></tr></thead><tbody>'
      + rows.map(r => '<tr><td>' + esc(r[ix('level')]) + '</td><td class="he" dir="rtl" lang="he">' + esc(r[ix('hebrew')]) + '</td><td class="he" dir="rtl" lang="he">' + esc(r[ix('root')]) + '</td><td>' + isolateHebrew(esc(r[ix('english')])) + '</td><td>' + esc(r[ix('pos')]) + '</td><td>' + esc(r[ix('tanach_count')]) + '</td></tr>').join('') + '</tbody></table></div>'
      + '<script>document.getElementById("q").oninput=function(){var v=this.value.toLowerCase();[].forEach.call(document.querySelectorAll("#t tbody tr"),function(r){r.style.display=r.textContent.toLowerCase().indexOf(v)<0?"none":"";});};</script>';
    fs.mkdirSync(path.join(OUT, 'words'), { recursive: true }); fs.writeFileSync(path.join(OUT, 'words', 'list.html'), page('The word list', 'Words', body, 1)); }
  /* write every page, with Previous / Next in a book */
  pages.forEach(p => { const nav = (p.prev || p.next) ? '<div class="nav">' + (p.prev ? '<a href="' + path.basename(p.prev.f, '.md') + '.html">← ' + esc(p.prev.t) + '</a>' : '<span></span>') + (p.next ? '<a href="' + path.basename(p.next.f, '.md') + '.html">' + esc(p.next.t) + ' →</a>' : '') + '</div>' : '';
    fs.writeFileSync(p.o, page(p.t, esc(p.crumb), p.html + nav, p.depth)); });
  /* the front page */
  const cover = media.find(m => /cover/i.test(m) && !/\.pdf$/i.test(m)), pics = media.filter(m => !/\.pdf$/i.test(m)), pdfs = media.filter(m => /\.pdf$/i.test(m));
  const grp = {}; docs.forEach(d => (grp[d.grp] = grp[d.grp] || []).push(d));
  let h = '<h1>Code Aleph</h1><p class="meta">An illustrated adventure series in 7 books that teaches Hebrew. Being written: for the team, editors and proofreaders. Updated at every publish.</p>'
    + (cover ? '<img src="' + cover + '" alt="Book 1 cover" style="max-width:360px">' : '')
    + '<h2>The books</h2>' + books.map(b => '<details' + (b.chs.length ? ' open' : '') + '><summary>Book ' + esc(b.n) + ' <span class="note">· ' + (b.chs.length ? b.chs.length + ' chapters written' : 'not started yet') + '</span></summary>'
      + (b.outline ? '<p style="margin:0 16px 8px"><a href="books/' + b.d + '/OUTLINE.html">The outline</a></p>' : '') + (b.chs.length ? '<ol>' + b.chs.map(c => '<li><a href="' + c.f.replace(/\.md$/, '.html') + '" dir="auto">' + esc(c.t) + '</a></li>').join('') + '</ol>' : '') + '</details>').join('')
    + '<h2>Everything else</h2><div class="grid">' + Object.keys(grp).map(g => '<div class="card"><h3>' + esc(g) + '</h3>' + grp[g].map(d => '<p><a href="' + d.f.replace(/\.md$/, '.html') + '" dir="auto">' + esc(d.t) + '</a></p>').join('') + (g === 'Words' ? '' : '') + '</div>').join('')
    + (ex('words/core.csv') ? '<div class="card"><h3>Words</h3><p><a href="words/list.html">The word list (search)</a></p></div>' : '') + (pdfs.length ? '<div class="card"><h3>Printed books</h3>' + pdfs.map(p => '<p><a href="' + p + '">' + esc(path.basename(p, '.pdf').replace(/-/g, ' ')) + ' (PDF)</a></p>').join('') + '</div>' : '') + '</div>'
    + (pics.length ? '<h2>Pictures</h2><div class="gal">' + pics.map(p => '<a href="' + p + '"><img src="' + p + '" alt="' + esc(path.basename(p).replace(/\.\w+$/, '').replace(/-/g, ' ')) + '" loading="lazy"></a>').join('') + '</div>' : '');
  fs.writeFileSync(path.join(OUT, 'index.html'), page('Code Aleph', '', h, 0));
  return { books: books.map(b => ({ n: b.n, chapters: b.chs.length })), pages: pages.length, pics: pics.length, pdfs: pdfs.length };
}
module.exports = { build, md2html };
if (require.main === module) { const r = build(process.argv[2], process.argv[3]); console.log('Code Aleph reader: ' + r.pages + ' pages, ' + r.pics + ' pictures, ' + r.pdfs + ' PDFs; books ' + r.books.map(b => b.n + ':' + b.chapters).join(' ')); }
