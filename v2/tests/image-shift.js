/* v2/tests/image-shift.js: LATE PICTURES NEVER MOVE THE BUTTONS (audit lead 2026-12-20: in Grade 2 reading and math, pictures that
   loaded late pushed Next and the answer tiles down 126-265 px under the boy's finger; slow school Wi-Fi makes this common).
   1. build.js writes window.V2PICS (each named picture's width and height) into every page that names pictures and runs the stage.
   2. With every picture held back, the Next button and each picture's box are where they will be once the pictures arrive,
      at Chromebook (1366x768) and phone (390x844) size, on math, reading and word study pages.
   Run alone: node v2/tests/image-shift.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
const TYPES = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json' };
module.exports = async function (browser) {
  const out = { fails: [], oks: [] };
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2shift-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('image-shift: build failed: ' + String(e.stderr || e).slice(0, 300)); return out; }
  let pages = 0;
  (function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) { if (!(d === dist && /^(pics|sounds|models)$/.test(f))) walk(p); continue; }
    if (!f.endsWith('.html')) continue; const t = fs.readFileSync(p, 'utf8');
    if (/\/pics\/[a-z0-9-]+\.webp/.test(t) && t.includes('</head>') && !t.includes('window.V2PICS=')) out.fails.push('image-shift: ' + path.relative(dist, p) + ' names pictures but has no V2PICS sizes');
    if (t.includes('window.V2PICS=')) pages++; } })(dist);
  if (pages < 100) out.fails.push('image-shift: only ' + pages + ' pages got picture sizes');
  const PAGES = ['g2-math/add1', 'g2-math/pv1', 'reading/r3-1', 'g2-words/ws1', 'g1-words/ws1', 'g6-words/ws5'];
  for (const P of PAGES) for (const [w, h] of [[1366, 768], [390, 844]]) {
    const tag = `${P} ${w}x${h}`;
    const pg = await browser.newPage({ viewport: { width: w, height: h } }); const errs = []; let hold = true;
    pg.on('pageerror', e => errs.push(e.message));
    await pg.route('**/*', async r => { const u = new URL(r.request().url());
      if (u.host !== 'v2.test') return r.abort();
      const f = path.join(dist, decodeURIComponent(u.pathname.slice(1)));
      if (!f.startsWith(dist) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' });
      if (/\.(webp|png|jpg)$/.test(f)) while (hold) await new Promise(z => setTimeout(z, 50));
      return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); });
    const look = () => pg.evaluate(() => { const n = document.querySelector('#next'); const r = n && n.getBoundingClientRect();
      return { next: r ? Math.round(r.top) : null, pics: [...document.images].filter(i => /\/pics\//.test(i.src) && i.offsetParent).map(i => { const b = i.getBoundingClientRect(); return i.src.split('/').pop() + ' ' + Math.round(b.top) + ' ' + Math.round(b.width) + 'x' + Math.round(b.height); }), loaded: [...document.images].filter(i => /\/pics\//.test(i.src) && i.offsetParent).every(i => i.complete && i.naturalWidth) }; });
    try {
      await pg.goto(`http://v2.test/${P}.html`, { waitUntil: 'domcontentloaded' }); await pg.waitForTimeout(400);
      const a = await look(); hold = false;
      await pg.waitForFunction(() => [...document.images].filter(i => /\/pics\//.test(i.src) && i.offsetParent).every(i => i.complete && i.naturalWidth), null, { timeout: 8000 });
      await pg.waitForTimeout(200); const c = await look();
      if (a.next == null || !a.pics.length) out.fails.push(`${tag}: no Next button or no picture on the first screen`);
      else if (Math.abs(a.next - c.next) > 2) out.fails.push(`${tag}: Next moved from ${a.next} to ${c.next} px when the pictures arrived`);
      a.pics.forEach((x, k) => { if (x !== c.pics[k]) out.fails.push(`${tag}: picture box changed when it arrived: ${x} => ${c.pics[k]}`); });
    } catch (e) { out.fails.push(tag + ': ' + e.message); }
    if (errs.length) out.fails.push(tag + ': page error ' + errs[0]);
    await pg.close();
  }
  if (!out.fails.length) out.oks.push(`late pictures: ${pages} pages carry picture sizes; Next and every picture box stay put on ${PAGES.length} pages x 2 sizes`);
  try { fs.rmSync(dist, { recursive: true, force: true }); } catch (e) {}
  return out;
};
if (require.main === module) (async () => { const { chromium } = require('playwright'); const b = await chromium.launch(); const r = await module.exports(b); await b.close();
  console.log(r.fails.length ? 'FAILS\n' + r.fails.join('\n') : r.oks.join('\n')); process.exit(r.fails.length ? 1 : 0); })();
