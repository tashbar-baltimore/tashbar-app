/* KESER GIRLS 3.0 · WORD GARDEN (M. Heinemann 2026-12-10: "create really cool interactive games that the girls can play with each lab" ... "lets start with the word garden").
   Played as a made-up girl in the Chumash Lab, Prefixes & Suffixes:
   1. Unit 1: a wrong piece gets a kind hint and goes back to the tray; she grows all 8 words by tapping a piece and then a spot; 8 flowers bloom,
      the unit shows the game as done and her garden count is saved;
   2. she DRAGS a piece onto a spot with the mouse (pointer events), and it lands there;
   3. Unit 6 (suffixes): the suffix goes at the end; a word missed twice is shown and comes back, and the bed still fills;
   4. every game screen has a "How to do it" box, only Keser kit buttons, no money words, no sideways scroll at 390 px. */
const path = require('path'), os = require('os'), fs = require('fs'), cp = require('child_process'), http = require('http');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };
module.exports = async (browser) => {
  const fails = [], oks = [], K = path.join(__dirname, '..'), out = fs.mkdtempSync(path.join(os.tmpdir(), 'keser-wg-'));
  cp.execFileSync(process.execPath, [path.join(K, 'build.js')], { env: Object.assign({}, process.env, { KESER_OUT: out }), stdio: 'pipe' });
  const srv = http.createServer((q, r) => { const f = path.join(out, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
    if (!f.startsWith(out) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise(ok => srv.listen(0, '127.0.0.1', ok));
  const shots = path.join(__dirname, '..', '..', 'tests', 'out'); fs.mkdirSync(shots, { recursive: true });
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } }), pg = await ctx.newPage(), errs = [];
  pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error' && !/fonts\.g|Failed to load resource/.test(m.text())) errs.push(m.text()); });
  /* in the page: helpers that read the screen like a girl would, and know the answer from the lab's own word list */
  const HELP = () => { window.WGT = {
    root: () => document.getElementById('clab'), sleep: ms => new Promise(r => setTimeout(r, ms)),
    strip: s => String(s).replace(/[֑-ׇ]/g, ''),
    scan(o) { const root = WGT.root(); if (root.querySelector('.fbx') && !/How to do it/.test(root.innerHTML)) o.noHow++;
      [...root.querySelectorAll('button')].forEach(x => { if (!x.classList.contains('tlk')) o.nonKit.push(x.outerHTML.slice(0, 80)); });
      if (/\bgems?\b|\bpoints\b|\$\d|T\$/i.test(root.innerText)) o.money++; },
    word(ui) { const ask = WGT.root().querySelector('.wg-ask b'); if (!ask) return null; const t = ask.textContent.replace(/[“”]/g, '');
      const U = window.CLAB_DATA.UNITS; for (let i = 0; i <= ui; i++) { const x = U[i].items.find(y => y.t === t); if (x) return x; } return null; },
    async place(L, slot) { const root = WGT.root(); const t = [...root.querySelectorAll('.wg-tile')].find(b => b.getAttribute('aria-label') === L);
      if (!t) return false; t.click(); await WGT.sleep(5); root.querySelector('[data-slot="' + slot + '"]').click(); await WGT.sleep(5); return true; },
    async solve(ui) { const x = WGT.word(ui); if (!x) return 'no word'; const pre = x.parts.filter(p => p.k === 'p'), suf = x.parts.filter(p => p.k === 's');
      const slots = pre.length === 2 ? ['p0', 'p1'] : ['p1'];
      for (let i = 0; i < pre.length; i++) if (!await WGT.place(WGT.strip(pre[i].h), slots[i])) return 'no tile ' + pre[i].h;
      if (suf.length && !await WGT.place(WGT.strip(suf[0].h), 's0')) return 'no tile ' + suf[0].h;
      WGT.root().querySelector('[data-a=grow]').click(); await WGT.sleep(5); return WGT.root().querySelector('.wg-grew') ? 'ok' : 'not grown'; },
    decoy(ui) { const x = WGT.word(ui), own = x.parts.filter(p => p.k !== 'b').map(p => WGT.strip(p.h));
      const t = [...WGT.root().querySelectorAll('.wg-tile')].find(b => own.indexOf(b.getAttribute('aria-label')) < 0); return t ? t.getAttribute('aria-label') : null; },
    next() { const b = WGT.root().querySelector('.fbx [data-a=nx]'); if (b) { b.click(); return true; } return false; } }; };
  try {
    await pg.goto('http://127.0.0.1:' + srv.address().port + '/home.html'); await pg.waitForFunction(() => window.KHOME);
    await pg.click('.choice[data-go="kodesh"]'); await pg.waitForSelector('#clab', { timeout: 20000 }); await pg.evaluate(HELP);
    /* 1. unit 1 by taps */
    const r1 = await pg.evaluate(async () => { const o = { noHow: 0, nonKit: [], money: 0, bad: [] }, X = window.CLAB, root = WGT.root();
      try { localStorage.removeItem('clab:keser-girl'); } catch (e) {} X.openLab('ps'); await WGT.sleep(10); root.querySelector('[data-u="0"]').click(); await WGT.sleep(10);
      const tile = root.querySelector('[data-s="g:garden"]'); if (!tile) { o.bad.push('no Word Garden step in unit 1'); return o; } tile.click(); await WGT.sleep(10); WGT.scan(o);
      o.plots = root.querySelectorAll('.wg-plot').length;
      /* a wrong piece first */
      const d = WGT.decoy(0); await WGT.place(d, 'p1'); root.querySelector('[data-a=grow]').click(); await WGT.sleep(20);
      o.hint = (root.querySelector('.fbx .clab-fb.bad') || {}).textContent || ''; o.badSlot = !!root.querySelector('.wg-slot.bad'); WGT.scan(o);
      await WGT.sleep(1000); o.backInTray = !root.querySelector('.wg-slot.full');
      let n = 0; while (!root.querySelector('.wg-end') && n++ < 20) { const s = await WGT.solve(0); if (s !== 'ok') { o.bad.push('unit 1: ' + s); break; } WGT.scan(o); WGT.next(); await WGT.sleep(10); }
      o.flowers = root.querySelectorAll('.wg-plot.bloom svg').length; o.end = (root.querySelector('.wg-end') || {}).textContent || ''; WGT.scan(o);
      o.step = !!(X.prog().steps.ps0 && X.prog().steps.ps0.g_garden); o.garden = X.prog().garden; return o; });
    await pg.screenshot({ path: path.join(shots, 'keser-wordgarden-bloom.png') });
    if (r1.bad.length) fails.push('Keser Word Garden: ' + r1.bad.join('; '));
    else if (!/does not need it/.test(r1.hint) || !r1.badSlot || !r1.backInTray) fails.push('Keser Word Garden: a wrong piece must get a kind hint and go back to the tray (got "' + r1.hint + '")');
    else if (r1.plots !== 8 || r1.flowers !== 8 || !/in bloom/.test(r1.end) || !r1.step || r1.garden !== 8) fails.push('Keser Word Garden: unit 1 must grow 8 flowers and save the game (got ' + JSON.stringify({ plots: r1.plots, flowers: r1.flowers, end: r1.end, step: r1.step, garden: r1.garden }) + ')');
    else oks.push('Keser Word Garden: unit 1 played by taps; a wrong piece gets a hint and goes back; 8 flowers bloom and the game is saved');
    /* 2. a real drag with the mouse */
    await pg.evaluate(async () => { WGT.root().querySelector('.fbx [data-a=again]').click(); await WGT.sleep(10); });
    await pg.screenshot({ path: path.join(shots, 'keser-wordgarden-start.png') });
    const tgt = await pg.evaluate(() => { const x = WGT.word(0), p = x.parts.find(q => q.k === 'p'); return p ? WGT.strip(p.h) : null; });
    const tb = tgt && await pg.locator('.wg-tile[aria-label="' + tgt + '"]').first().boundingBox(), sb = await pg.locator('[data-slot="p1"]').boundingBox();
    if (tb && sb) { await pg.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2); await pg.mouse.down(); await pg.mouse.move(tb.x + 30, tb.y - 20, { steps: 4 });
      await pg.mouse.move(sb.x + sb.width / 2, sb.y + sb.height / 2, { steps: 8 }); await pg.screenshot({ path: path.join(shots, 'keser-wordgarden-drag.png') }); await pg.mouse.up(); }
    const dropped = await pg.evaluate(() => (WGT.root().querySelector('[data-slot="p1"]') || {}).getAttribute && WGT.root().querySelector('[data-slot="p1"]').getAttribute('aria-label'));
    if (!tgt || !dropped || dropped.indexOf(tgt) < 0) fails.push('Keser Word Garden: dragging a piece onto the front spot did not place it (got ' + dropped + ')'); else oks.push('Keser Word Garden: a piece can be dragged onto its spot');
    /* 3. unit 6: suffixes, and a word missed twice */
    const r3 = await pg.evaluate(async () => { const o = { noHow: 0, nonKit: [], money: 0, bad: [] }, X = window.CLAB, root = WGT.root();
      X.prog().done.ps = [0, 1, 2, 3, 4]; X.save(); X.openLab('ps'); await WGT.sleep(10); root.querySelector('[data-u="5"]').click(); await WGT.sleep(10);
      root.querySelector('[data-s="g:garden"]').click(); await WGT.sleep(10);
      const miss = WGT.word(5); o.missed = miss.t;
      for (let k = 0; k < 2; k++) { const d = WGT.decoy(5); await WGT.place(d, 's0'); root.querySelector('[data-a=grow]').click(); await WGT.sleep(k ? 20 : 1000); }
      o.shown = /comes back soon/.test(root.querySelector('.fbx').textContent); WGT.scan(o); WGT.next(); await WGT.sleep(10);
      let n = 0, seen = 0; while (!root.querySelector('.wg-end') && n++ < 20) { if (WGT.word(5) && WGT.word(5).t === o.missed) seen++; const s = await WGT.solve(5); if (s !== 'ok') { o.bad.push('unit 6: ' + s); break; } WGT.next(); await WGT.sleep(10); }
      o.cameBack = seen > 0; o.flowers = root.querySelectorAll('.wg-plot.bloom svg').length; o.end = (root.querySelector('.wg-end') || {}).textContent || ''; return o; });
    if (r3.bad.length) fails.push('Keser Word Garden: ' + r3.bad.join('; '));
    else if (!r3.shown || !r3.cameBack || r3.flowers !== 8 || !/1 words|[0-7] of 8 words/.test(r3.end)) fails.push('Keser Word Garden: a word missed twice must be shown, come back, and the bed still fill (got ' + JSON.stringify(r3) + ')');
    else oks.push('Keser Word Garden: unit 6 suffixes grow at the end; a word missed twice is shown and comes back');
    const all = [r1, r3]; const noHow = all.reduce((a, o) => a + o.noHow, 0), nonKit = [].concat(...all.map(o => o.nonKit)), money = all.reduce((a, o) => a + o.money, 0);
    if (noHow) fails.push('Keser Word Garden: ' + noHow + ' screen(s) with no "How to do it" box');
    if (nonKit.length) fails.push('Keser Word Garden: buttons not from the Keser kit: ' + [...new Set(nonKit)].slice(0, 3).join(' | '));
    if (money) fails.push('Keser Word Garden: money words on a game screen');
    /* 4. phone */
    await pg.setViewportSize({ width: 390, height: 844 });
    const wide = await pg.evaluate(async () => { WGT.root().querySelector('.fbx [data-a=again]').click(); await WGT.sleep(30); const b = WGT.root().querySelector('.clab-body'); return b.scrollWidth > b.clientWidth + 2; });
    await pg.screenshot({ path: path.join(shots, 'keser-wordgarden-phone.png') });
    if (wide) fails.push('Keser Word Garden: sideways scroll at 390 px'); else oks.push('Keser Word Garden: How to do it on every screen, kit buttons only, fits a phone');
  } catch (e) { fails.push('Keser Word Garden test stopped: ' + String(e).slice(0, 300)); }
  finally { errs.forEach(e => fails.push('Keser Word Garden: ' + e)); await ctx.close(); srv.close(); fs.rmSync(out, { recursive: true, force: true }); }
  return { fails, oks };
};
