/* 2.0 TEST (run by tests/run.js): Kindergarten Numbers, THE APPLE PATH levels (k-numbers/path-levels.html?lv=1..4, G-KNUM year-long levels).
   For each level, played as a made-up boy in quick mode: it loads with no errors; the demo ends with "Now you!"; idle for a while earns nothing;
   one wrong move is answered with what happened and a look, and he goes on; the game can be won with 2+ stars, saved under the level's own id;
   every spoken line is 12 words or fewer and never says "bite"; the level really plays differently (spinner / puddle slip / hop cards);
   on a phone nothing is cut off and what he taps is at least 64 px. Dealt runs: the hop-card answer is never in the same place three times running,
   every card is the answer at least once, and every plan ends right on the flag. Also BUBBY'S CUP (shake-levels.html?lv=1..3): dealt spills one hand can show, fresh each game, the hidden part asked. Pictures go to tests/out/k-numbers-*-lv*.png. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
/* KLV_ONLY=path:1,path:3,cup:2 plays only those (a builder's quick run) */
const ALL = [['path', 'path-levels.html', 'PATHLV', [1, 2, 3, 4, 5]], ['cup', 'shake-levels.html', 'CUPLV', [1, 2, 3]]];
const RUNS = [].concat(...ALL.map(([g, page, api, lvs]) => lvs.map(lv => ({ g, page, api, lv })))).filter(r => !process.env.KLV_ONLY || process.env.KLV_ONLY.split(',').includes(r.g + ':' + r.lv));

module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = m => out.fails.push('2.0 K Numbers levels: ' + m);
  if (process.env.PART && !/^1\//.test(process.env.PART)) return out;   /* CI parts: played once, in part 1 */
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2kp-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { bad('build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const shots = path.join(R, 'tests', 'out'); fs.mkdirSync(shots, { recursive: true });
  async function open(file, w, h) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 800 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ path: f }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await pg.goto('http://v2.test/k-numbers/' + file);
    return { ctx, pg, errs };
  }
  const until = (pg, f, t) => pg.waitForFunction(f, null, { timeout: t || 30000, polling: 30 });
  async function act(pg, list) { for (const a of list) if (a.tap) { await pg.click(a.tap, { force: true }); await pg.waitForTimeout(40); } }

  for (const { g, page, api, lv } of RUNS) {
    let w; const file = page + '?fast=1&lv=' + lv, tag = g + ' lv' + lv;
    try {
      w = await open(file, 1366, 768); const pg = w.pg;
      await pg.waitForSelector('#play', { timeout: 15000 });
      const L = await pg.evaluate(a => window[a].L, api);
      if (g === 'cup') {   /* dealt runs: parts one hand can show, fresh numbers, the hidden part never the same three times running */
        const ds = await pg.evaluate(() => { const r = []; for (let i = 0; i < 60; i++) r.push(CUPLV.deal()); return r; });
        for (const d of ds) { const y = d.map(([n, r]) => n - r);
          if (d.length !== L.rounds || d.some(([n, r]) => n < L.lo || n > L.hi || r < 1 || r > 5 || n - r < 1 || n - r > 5) || new Set(d.map(x => x.join())).size !== d.length || y.some((v, i) => i > 1 && v === y[i - 1] && v === y[i - 2])) { bad(tag + ': a bad deal: ' + JSON.stringify(d)); break; } }
        if (new Set(ds.map(d => d[0].join())).size < 3) bad(tag + ': the first spill is almost always the same');
      }
      /* dealt runs: 60 fresh plans */
      const deals = g === 'path' ? await pg.evaluate(() => { const r = []; for (let i = 0; i < 60; i++) r.push(PATHLV.deal()); return r; }) : [];
      for (const d of deals) { let pos = L.from, slips = 0, early = false;
        d.ks.forEach((x, i) => { const k = x.k || x; pos += k; if (d.pud.includes(pos)) { pos--; slips++; } if (pos === L.to && i < d.ks.length - 1) early = true; });
        if (d.ks.length !== L.rounds || pos !== L.to || early || slips < (L.puddles || 0)) { bad(tag + ': a dealt game does not end right on the flag: ' + JSON.stringify(d)); break; }
        if (L.move === 'mix' && d.ks.some((x, i) => x.t === 'pick' && d.pud.includes(d.ks.slice(0, i + 1).reduce((a, y) => a + y.k, L.from) - (d.ks.slice(0, i).some((y, j) => y.t === 'spin' && d.pud.includes(d.ks.slice(0, j + 1).reduce((a, z) => a + z.k, L.from))) ? 1 : 0)))) { bad(tag + ': a pick turn lands in the puddle: ' + JSON.stringify(d)); break; }
        if (L.move === 'pick' && (d.ks.some((k, i) => i > 1 && k === d.ks[i - 1] && k === d.ks[i - 2]) || ![1, 2, 3].every(c => d.ks.includes(c)))) { bad(tag + ': a dealt game repeats a card three times or never uses one: ' + d.ks); break; } }
      if (L.move === 'pick') { const first = deals.map(d => d.ks[0]); if (new Set(first).size < 2) bad(tag + ': the first answer is always the same card'); }
      await pg.click('#play', { force: true });
      await until(pg, () => GAME.phase === 'answer' && GAME.right, 40000);
      const said0 = await pg.evaluate(() => NK.said.slice());
      if (said0.some(s => /Watch me/.test(s)) && !said0.some(s => /^Now you!/.test(s))) bad(tag + ': the demo does not end with "Now you!"');
      /* idle: nothing he did not do happens (no round won, no apple, no star) */
      const before = await pg.evaluate(() => [FR.S.round, FR.S.results.length, window.PATHLV ? PATHLV.got() : 0]); await pg.waitForTimeout(2500);
      const after = await pg.evaluate(() => [FR.S.round, FR.S.results.length, window.PATHLV ? PATHLV.got() : 0]);
      if (JSON.stringify(before) !== JSON.stringify(after)) bad(tag + ': idle for 2.5 s changed the game: ' + JSON.stringify([before, after]));
      /* the level's own move is there */
      const ui = g === 'path' ? await pg.evaluate(() => ({ spin: !document.getElementById('spin').hidden, cards: document.querySelectorAll('.hopcard').length, pud: PATHLV.pud(), plan: PATHLV.plan() })) : {};
      if (L.move === 'spin' && !ui.spin) bad(tag + ': no spinner'); if (L.move === 'pick' && (ui.spin || ui.cards !== 3)) bad(tag + ': the three hop cards are not shown (or the spinner is)');
      if (L.puddles && ui.pud.length !== L.puddles) bad(tag + ': puddles missing: ' + JSON.stringify(ui.pud));
      if (L.move === 'pick') { const p = ui.plan; if (p.reduce((a, b) => a + b, 0) !== L.to - L.from) bad(tag + ': the hops do not end on the flag: ' + p);
        if (p.some((k, i) => i > 1 && k === p[i - 1] && k === p[i - 2])) bad(tag + ': the same card is right three times running: ' + p);
        if (![1, 2, 3].every(c => p.includes(c))) bad(tag + ': not every card is ever the answer: ' + p); }
      await pg.screenshot({ path: path.join(shots, 'k-numbers-' + tag.replace(' ', '-') + '-round-chromebook.png') });
      let wrong = false, moves = 0, slip = false;
      while (moves < 80) {
        await until(pg, () => (GAME.phase === 'answer' && GAME.right) || GAME.phase === 'done', 40000);
        if (await pg.evaluate(() => GAME.phase === 'done')) break;
        if (await pg.evaluate(() => NK.said.slice(-2).some(s => /Splash! A puddle/.test(s)))) slip = true;
        if (!wrong && await pg.evaluate(() => !!GAME.wrong)) {
          wrong = true; const n0 = await pg.evaluate(() => NK.said.length);
          await act(pg, await pg.evaluate(() => GAME.wrong()));
          await until(pg, () => GAME.phase === 'answer' && GAME.right, 30000).catch(() => bad(tag + ': after a wrong move the game does not go on'));
          const said = await pg.evaluate(n => NK.said.slice(n).join(' | '), n0);
          if (!/look|let's count|let's see/i.test(said) || !/show me|shining|fix the hands/i.test(said)) bad(tag + ': a wrong move is not shown and explained: ' + said.slice(0, 160));
          await pg.screenshot({ path: path.join(shots, 'k-numbers-' + tag.replace(' ', '-') + '-wrong-chromebook.png') });
          continue;
        }
        await act(pg, await pg.evaluate(() => GAME.right())); moves++;
      }
      await until(pg, () => GAME.phase === 'done', 40000);
      const end = await pg.evaluate(id => ({ s: FR.S.stars, g: (JSON.parse(localStorage.getItem('tl2.kNumbers') || '{}').games || {})[id], said: NK.said, got: window.PATHLV ? PATHLV.got() : 0 }), L.id);
      if (!end.g || !end.g.passed || end.s < 2) bad(tag + ': winning with one slip should pass (2+ stars, saved as ' + L.id + '): ' + JSON.stringify(end.g));
      if (L.puddles && !slip) bad(tag + ': he never landed in a puddle (the level\'s new move)');
      if (g === 'cup' && L.hidden && !(end.said.some(s => /came out/.test(s)) && end.said.some(s => /still inside/.test(s)))) bad(tag + ': the hidden part was never asked');
      if (L.move === 'mix' && !(end.said.some(s => /spinner/.test(s)) && end.said.some(s => /How many hops/.test(s)))) bad(tag + ': the mix did not deal both moves');
      if (L.move === 'pick' && end.got !== L.rounds) bad(tag + ': the basket is not full at the end: ' + end.got);
      const long = end.said.filter(s => s.split(/\s+/).length > 12); if (long.length) bad(tag + ': spoken lines longer than 12 words: ' + long.join(' | '));
      if (end.said.some(s => /\bbites?\b/i.test(s))) bad(tag + ': a spoken line has a word boys must never see');
      w.errs.forEach(e => bad(tag + ' page error: ' + e)); await w.ctx.close(); w = null;

      w = await open(file, 390, 844); const ph = w.pg;
      await ph.click('#play', { force: true }); await until(ph, () => GAME.phase === 'answer' && GAME.right, 40000);
      const fit = await ph.evaluate(() => [...document.querySelectorAll('#stage *, .top button')].filter(e => e.offsetParent && !e.closest('svg')).map(e => { const r = e.getBoundingClientRect(); return { q: e.id || e.className, r: [r.left, r.top, r.right, r.bottom] }; }));
      const cut = fit.filter(f => f.r[0] < -2 || f.r[1] < -2 || f.r[2] > 392 || f.r[3] > 846); if (cut.length) bad(tag + ': on a phone something is cut off: ' + cut.slice(0, 3).map(c => c.q).join(', '));
      const small = await ph.evaluate(() => [...document.querySelectorAll('#stage button, .top button, .stone, .tspot')].filter(b => (b.offsetParent || b.classList.contains('stone')) && getComputedStyle(b).display !== 'none' && !b.hidden).map(b => { const r = b.getBoundingClientRect(); return [b.id || b.className, Math.min(r.width, r.height)]; }).filter(x => x[1] > 0 && x[1] < 64));
      if (small.length) bad(tag + ': on a phone these are under 64 px: ' + small.slice(0, 4).map(x => x[0] + ' ' + Math.round(x[1])).join(', '));
      await ph.screenshot({ path: path.join(shots, 'k-numbers-' + tag.replace(' ', '-') + '-round-phone.png') });
      w.errs.forEach(e => bad(tag + ' page error (phone): ' + e)); await w.ctx.close(); w = null;
    } catch (e) { bad(tag + ' crashed: ' + String(e).slice(0, 200)); }
    finally { if (w) await w.ctx.close().catch(() => {}); }
  }
  fs.rmSync(dist, { recursive: true, force: true });
  if (!out.fails.length) out.oks.push('2.0 K Numbers levels: ' + RUNS.map(r => r.g + ' ' + r.lv).join(', ') + ' load, show first, ignore idle, explain a mistake, can be won and saved, fit a phone');
  return out;
};
