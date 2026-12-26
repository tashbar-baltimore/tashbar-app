// REV-FIX-G3-67-ALTS probe: real built g3-67 page; the lesson's own build items (with their alt lists, found in PV.L); each one asked on the
// practice screen and BUILT with real taps on the tiles in a chosen order; the stage's own judgment is read (done(ok)).
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const dist = process.argv[2], W = +(process.argv[3] || 1366), H = W < 500 ? 844 : 768, SHOTDIR = process.argv[4], PAGE = process.argv[5] || 'grammar/g3-67';
const ORDERS = JSON.parse(process.argv[6] || '{}');
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.json': 'application/json', '.mp3': 'audio/mpeg', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
(async () => {
  const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: W, height: H }, hasTouch: W < 500, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 150)));
  await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
  await ctx.route('**/*', r => { const u = new URL(r.request().url()); if (u.host !== 'v2.test') return r.abort();
    let p = decodeURIComponent(u.pathname); if (p.endsWith('/')) p += 'index.html'; const f = path.join(dist, p.slice(1));
    return fs.existsSync(f) && fs.statSync(f).isFile() ? r.fulfill({ body: fs.readFileSync(f), contentType: T[path.extname(f)] || 'application/octet-stream' }) : r.fulfill({ status: 404, body: '' }); });
  await pg.goto('http://v2.test/' + PAGE + '.html'); await pg.waitForFunction(() => window.PV && window.__pv, null, { timeout: 30000 });
  for (let s = 0; s < 40 && await pg.evaluate(() => window.__pv.id !== 'practice'); s++) { await pg.evaluate(() => PV.go()); await pg.waitForTimeout(150); }
  await pg.waitForTimeout(800);
  const ITEMS = JSON.parse(fs.readFileSync(process.argv[7], 'utf8'));
  const items = await pg.evaluate(L => { window.__wb = {}; return L.map(x => { const o = GR.build(x.n, 'Build it.', 'why', x.extra); o.alt = x.alt; window.__wb[x.n] = o; return { n: o.n, alt: o.alt, extra: o.extra, low: o.low }; }); }, ITEMS);
  const uniq = [...new Map(items.map(i => [i.n, i])).values()], res = [];
  for (const it of uniq) {
    const orders = [it.n].concat(it.alt, ORDERS[it.n] || []);
    for (const order of [...new Set(orders)]) {
      await pg.evaluate(n => { const o = Object.assign({}, window.__wb[n]); delete o.tiles; delete o._retry; window.__res = null; const sc = PV.L.screens.find(s => s.id === 'practice');
        PV.ask(sc, o, 'practice', function (ok) { window.__res = ok; }); }, it.n);
      await pg.waitForSelector('#wbw [data-wb]', { timeout: 8000 });
      const tiles = await pg.evaluate(() => [...document.querySelectorAll('#wbw [data-wb]')].map(b => b.innerText));
      const want = order.match(/[A-Za-z']+|[.,!?]/g), used = new Set(); let missing = null;
      for (const w of want) { let i = tiles.findIndex((t, j) => !used.has(j) && t === w); if (i < 0) i = tiles.findIndex((t, j) => !used.has(j) && t.toLowerCase() === w.toLowerCase()); if (i < 0) { missing = w; break; } used.add(i); await pg.click(`#wbw [data-wb="${i}"]`); await pg.waitForTimeout(60); }
      const line = await pg.evaluate(() => (document.querySelector('.wbline') || {}).innerText.replace(/\s+/g, ' ').trim());
      if (missing) { res.push({ n: it.n, order, verdict: 'NO TILE ' + missing, line }); continue; }
      await pg.click('#wbk'); await pg.waitForTimeout(1200);
      let ok = await pg.evaluate(() => window.__res);
      if (ok == null) ok = await pg.evaluate(() => { const f = document.querySelector('#fb'); const t = (f && f.innerText) || ''; const c = (f && f.className) || '';
        return /good|right|yes|ok\b/i.test(c) ? true : /bad|wrong|nope|miss/i.test(c) ? false : document.querySelector('.st-wrong, .wbline.nope, #fb.no') ? false : 'fb[' + c + '] ' + t.slice(0, 60); });
      const fb = await pg.evaluate(() => ((document.querySelector('#fb') || {}).innerText || '').replace(/\s+/g, ' ').slice(0, 120));
      if (SHOTDIR && ok === false && /^(Soon|Later|Tomorrow) /.test(order)) { const f = path.join(SHOTDIR, 'g3-67-' + order.split(' ').slice(0, 2).join('-').toLowerCase() + '-' + W + '.png'); await pg.screenshot({ path: f }); }
      res.push({ n: it.n, order, verdict: ok === true ? 'RIGHT' : ok === false ? 'WRONG' : 'no answer', line, fb });
      await pg.waitForTimeout(300);
    }
  }
  for (const r of res) console.log((r.order === r.n ? 'base ' : 'alt  ') + r.verdict.padEnd(10) + ' ' + JSON.stringify(r.order) + '  line: ' + r.line + (r.verdict === 'WRONG' ? '  fb: ' + r.fb : ''));
  console.log('builds', uniq.length, 'orders', res.length, 'judged wrong', res.filter(r => r.verdict !== 'RIGHT').length, 'page errors', errs.length, errs.slice(0, 2).join(' | '));
  await b.close();
})();
