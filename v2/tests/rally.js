/* 2.0 TEST: MIDBAR RALLY, private lab slice (v2/app/lab/rally/, adventure #3, 2026-12-24), played as a made-up student.
   1. 1366x768, level A: no idle credit (a gate he never steers or taps for answers nothing, pays nothing, comes back); the page holds no key
      before the judge rules; a right answer (tapped tile) counts, banks a sprint and the sprint fires; THE BREAK stops everything.
   2. 1366x768, level A, stage 2 (the Sandstorm): two gates only; the storm rolls in while he rides; a right answer pushes it back.
   3. 390x844, level B: a wrong answer shows the full fact and the lesson's step, lights the right tile, comes back later; stage 3 asks the
      missing number; the Pause button is on the screen; every control 44 px or more; nothing wider than the screen; no page errors.
   Run alone: node v2/tests/rally.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R0 = path.join(__dirname, '..', '..');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] };
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2rally-'));
  try { cp.execFileSync(process.execPath, [path.join(R0, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Rally: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg', '.png': 'image/png', '.json': 'application/json', '.woff2': 'font/woff2' };
  async function open(w, h, lv) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { try { localStorage.clear(); } catch (e) {} if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await pg.route('**/*', (r) => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await pg.goto('http://v2.test/lab/rally/index.html?go=1&skip=1&lv=' + lv);
    await pg.waitForFunction(() => window.__rally && window.__rally.state() && window.__rally.G.started, null, { timeout: 60000 });
    return { ctx, pg, errs };
  }
  const st = (pg) => pg.evaluate(() => window.__rally.state());
  const until = (pg, fn, arg, ms) => pg.waitForFunction(fn, arg, { timeout: ms || 120000, polling: 100 });
  /* the gate now open: its item, its choices, the judge's right one, and whether the page put any key on it before the answer */
  const gate = (pg) => pg.evaluate(() => { const X = window.__rally, g = X.R.G.cur; if (!g || g.done || !g.q) return null; const c = X.G.cur[g.i];
    return { i: g.i, n: c.ch.length, ch: c.ch, right: X.B.judge(c.lv, c.i, '').right, keyed: g.q.items.some((x) => 'right' in x), card: document.getElementById('card').textContent }; });
  const tap = (pg, k) => pg.evaluate((k) => document.querySelectorAll('#lanes span')[k].dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })), k);
  /* jump to just before gate gi (earlier gates closed), so a stage can be checked without riding the whole course */
  const jumpTo = (pg, gi) => pg.evaluate((gi) => { const R = window.__rally.R, g = R.G.list[gi]; R.G.list.forEach((x) => { if (x.i < gi) x.done = true; }); R.P.s = g.s - 230; }, gi);
  async function common(tag, pg, errs) {
    if (await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) out.fails.push(tag + ': wider than the screen');
    const small = await pg.evaluate(() => [...document.querySelectorAll('#pads button, #pausebtn, #lanes span')].filter((b) => b.offsetParent && b.style.display !== 'none').filter((b) => { const r = b.getBoundingClientRect(); return r.width < 44 || r.height < 44; }).map((b) => b.id || b.className));
    if (small.length) out.fails.push(tag + ': controls under 44 px: ' + small.join(', '));
    const pb = await pg.evaluate(() => { const r = document.getElementById('pausebtn').getBoundingClientRect(); return r.right <= innerWidth && r.left >= 0 && r.top >= 0; });
    if (!pb) out.fails.push(tag + ': the Pause button is off the screen'); else out.oks.push(tag + ': Pause is on the screen');
    if (errs.length) out.fails.push(tag + ': page errors: ' + errs.slice(0, 3).join(' | ')); else out.oks.push(tag + ': no page errors');
  }

  /* ---------- 1. idle, right, sprint, break ---------- */
  { const tag = 'Rally A 1366', { ctx, pg, errs } = await open(1366, 768, 'A');
    try {
      await until(pg, () => window.__rally.R.G.cur && window.__rally.R.G.cur.q);
      const g0 = await gate(pg);
      if (g0.keyed) out.fails.push(tag + ': the page put the key on the gate before he answered'); else out.oks.push(tag + ': no key on the page before the answer');
      await until(pg, () => window.__rally.R.G.list[0].done);
      let s = await st(pg);
      if (s.idle !== 1 || s.right || s.miss) out.fails.push(tag + ': idle gate counted: ' + JSON.stringify(s)); else out.oks.push(tag + ': a gate he never chose for answers nothing');
      const money0 = await pg.evaluate(() => (window.STAGE.state && window.STAGE.state().earned) || 0);
      if (money0) out.fails.push(tag + ': the idle gate paid ' + money0); else out.oks.push(tag + ': the idle gate paid nothing');
      if (!(await pg.evaluate(() => window.__rally.G.back.length))) out.fails.push(tag + ': the idle item does not come back'); else out.oks.push(tag + ': the idle item comes back');
      await until(pg, () => { const g = window.__rally.R.G.cur; return g && g.i === 1 && g.q && !g.done; });
      const g1 = await gate(pg); await tap(pg, g1.ch.findIndex((v) => String(v) === g1.right));
      await until(pg, () => window.__rally.R.G.list[1].done);
      s = await st(pg);
      if (s.right !== 1 || s.bank !== 1) out.fails.push(tag + ': a tapped right answer: ' + JSON.stringify(s)); else out.oks.push(tag + ': a tapped right answer counts and banks a sprint');
      await pg.waitForTimeout(800); await pg.evaluate(() => window.__rally.fireSprint()); await pg.waitForTimeout(300);
      s = await st(pg); if (s.bank !== 0) out.fails.push(tag + ': the sprint did not fire (bank ' + s.bank + ')'); else out.oks.push(tag + ': the banked sprint fires');
      await pg.keyboard.press('p'); await pg.waitForTimeout(400); const a = await st(pg); await pg.waitForTimeout(2500); const b = await st(pg);
      if (!a.paused || Math.abs(a.s - b.s) > 0.01 || !(await pg.$('#paused.on'))) out.fails.push(tag + ': the break did not stop him ' + JSON.stringify([a.s, b.s, a.paused])); else out.oks.push(tag + ': the break stops everything');
      await pg.click('#goon'); await pg.waitForTimeout(800); const c = await st(pg);
      if (c.paused || c.s <= b.s) out.fails.push(tag + ': Ride on did not go on'); else out.oks.push(tag + ': Ride on goes on from the same place');
      await common(tag, pg, errs);
    } catch (e) { out.fails.push(tag + ': ' + String(e.message || e).slice(0, 200) + (errs.length ? ' (page: ' + errs[0] + ')' : '')); }
    await ctx.close(); }

  /* ---------- 2. the sandstorm ---------- */
  { const tag = 'Rally A storm', { ctx, pg, errs } = await open(1366, 768, 'A');
    try {
      const first = await pg.evaluate(() => window.__rally.STAGES[1].first);
      await jumpTo(pg, first);
      await until(pg, () => window.__rally.state().stage === 1);
      const s0 = (await st(pg)).storm; await pg.waitForTimeout(3000); const s1 = (await st(pg)).storm;
      if (!(s1 < s0)) out.fails.push(tag + ': the storm does not roll in (' + s0 + ' to ' + s1 + ')'); else out.oks.push(tag + ': the storm rolls in while he rides');
      await until(pg, (f) => { const g = window.__rally.R.G.cur; return g && g.i === f && g.q && !g.done; }, first);
      const g = await gate(pg); if (g.n !== 2) out.fails.push(tag + ': storm gate has ' + g.n + ' choices'); else out.oks.push(tag + ': storm gates have two choices');
      await tap(pg, g.ch.findIndex((v) => String(v) === g.right)); const b0 = (await st(pg)).storm;
      await until(pg, (f) => window.__rally.R.G.list[f].done, first); const b1 = (await st(pg)).storm;
      if (!(b1 > b0 + 10)) out.fails.push(tag + ': a right answer did not push the storm back (' + b0 + ' to ' + b1 + ')'); else out.oks.push(tag + ': a right answer pushes the storm back');
      if (!(await pg.evaluate(() => document.body.dataset.stage === 'storm' && getComputedStyle(document.getElementById('stormwrap')).display !== 'none'))) out.fails.push(tag + ': no storm meter'); else out.oks.push(tag + ': the storm meter shows');
      await common(tag, pg, errs);
    } catch (e) { out.fails.push(tag + ': ' + String(e.message || e).slice(0, 200) + (errs.length ? ' (page: ' + errs[0] + ')' : '')); }
    await ctx.close(); }

  /* ---------- 3. a wrong answer, the canyon, the phone ---------- */
  { const tag = 'Rally B 390', { ctx, pg, errs } = await open(390, 844, 'B');
    try {
      await until(pg, () => { const g = window.__rally.R.G.cur; return g && g.q && !g.done; });
      const g = await gate(pg), k = (g.ch.findIndex((v) => String(v) === g.right) + 1) % g.n; await tap(pg, k);
      await until(pg, (i) => window.__rally.R.G.list[i].done, g.i);
      const w = await pg.evaluate(() => ({ cls: document.getElementById('card').className, txt: document.getElementById('card').textContent, lit: !!document.querySelector('#lanes span.right'), back: window.__rally.G.back.length, s: window.__rally.state() }));
      if (w.s.miss !== 1 || w.cls !== 'why' || w.txt.indexOf('= ' + g.right) < 0 && w.txt.indexOf(g.right + ' =') < 0 || !w.lit || !w.back) out.fails.push(tag + ': wrong answer feedback: ' + JSON.stringify(w).slice(0, 220));
      else out.oks.push(tag + ': a wrong answer shows the fact and the step, lights the right tile, comes back');
      const first = await pg.evaluate(() => window.__rally.STAGES[2].first); await jumpTo(pg, first);
      await until(pg, (f) => { const g = window.__rally.R.G.cur; return g && g.i >= f && g.q && !g.done; }, first);
      const c = await pg.evaluate(() => { const X = window.__rally, g = X.R.G.cur, it = X.G.cur[g.i].it; return { card: window.SKYHELP.fact(it, '?') }; }); if (!/^\d+ [+\u2212\u00d7\u00f7] \? = \d+$/.test(c.card.trim())) out.fails.push(tag + ': the canyon card is not a missing number: ' + c.card); else out.oks.push(tag + ': the canyon asks the missing number ("' + c.card.trim() + '")');
      await common(tag, pg, errs);
    } catch (e) { out.fails.push(tag + ': ' + String(e.message || e).slice(0, 200) + (errs.length ? ' (page: ' + errs[0] + ')' : '')); }
    await ctx.close(); }
  return out;
};
if (require.main === module) (async () => {
  const { chromium } = require('playwright'); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const r = await module.exports(b); await b.close(); r.oks.forEach((x) => console.log('ok   ' + x)); r.fails.forEach((x) => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0);
})();
