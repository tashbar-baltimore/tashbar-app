/* 2.0 TEST: the Games 2.0 slice of The Trail (v2/app/lab/trail2/, seat G-MOTO, 2026-12-24), played as a made-up student.
   The baseline (games/trail) keeps its own test (trail.js); this one checks only what the slice adds:
   1. R4 THE COIN RUN at 1366x768: idle 12 s collects nothing and answers nothing; the Jump board never shows his total (counting his
      coins is the skill); a run with no coins lands short (a miss, the line says how much he had); a hop under the coins that make the
      amount lands right. Every coin stream holds the coins the amount needs (solvable), so no item is unfair.
   2. R1 THE COACHED JUMP at 390x844: the first jump is "Watch Zaidy": only the right ramp can be picked; it pays nothing and does not count;
      then "Together"; then jump 1 of 10. A first-try right answer he did alone charges one turbo cell; the turbo waits while the boards
      are up (its time does not run down at the gate).
   3. H2 THE RACE at 1366x768: Dovi waits until he first rides; Dovi stops when the bike waits at the gate; THE BREAK: nothing moves for
      3 s (bike, Dovi), Resume goes on from the same place; the race line shows.
   No page errors, nothing wider than the screen, every control 44 px or more. Run alone: node v2/tests/trail2.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] };
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2trail2-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Trail2: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.png': 'image/png', '.json': 'application/json' };
  async function open(w, h, lv) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await pg.goto('http://v2.test/lab/trail2/index.html?lv=' + lv);
    await pg.waitForFunction(() => window.__trail && window.__trail.state().R && document.querySelector('#ridebtn'), null, { timeout: 60000 });
    return { ctx, pg, errs };
  }
  const S = (pg) => pg.evaluate(() => { const s = window.__trail.state(); return { armed: s.armed, mode: s.mode, x: s.x, speed: s.speed, gap: s.gap, turbo: s.turbo, paused: s.paused, cur: s.cur, coins: s.coinsLeft, asked: s.R && s.R.asked, right: s.R && s.R.right, tb: s.R && s.R.tb, earned: s.stage && s.stage.earned }; });
  const until = async (pg, fn, arg, ms) => { await pg.waitForFunction(fn, arg, { timeout: ms || 90000, polling: 100 }); };
  async function common(tag, pg, errs) {
    if (await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) out.fails.push(tag + ': wider than the screen');
    const small = await pg.evaluate(() => [...document.querySelectorAll('.tr-pad, #pausebtn')].filter(b => { const r = b.getBoundingClientRect(); return r.width < 44 || r.height < 44; }).map(b => b.id));
    if (small.length) out.fails.push(tag + ': controls under 44 px: ' + small.join(', '));
    if (errs.length) out.fails.push(tag + ': page errors: ' + errs.slice(0, 3).join(' | ')); else out.oks.push(tag + ': no page errors');
  }
  /* an in-page hopper: hops under the coins that still fit the amount (no round-trip lag); wrong = hop under nothing */
  const hopper = (pg, on) => pg.evaluate((on) => { window.__hopOn = on; if (window.__hopper) return; window.__hopper = 1; const T = window.__trail;
    (function f() { const s = T.state(); if (window.__hopOn && s.cur && s.cur.coin && !s.armed) { const c = s.cur.coin, nx = (s.coinsLeft || [])[0]; let r = c.T - c.have; const need = [];
        for (const [k, v] of [['q', 25], ['d', 10], ['n', 5], ['p', 1]]) while (r >= v) { need.push(k); r -= v; }
        if (nx && nx.dx < 2.2 && nx.dx > 0.6 && need.includes(nx.k)) T.W.hop(); }
      requestAnimationFrame(f); })(); }, on);

  /* ---------- 1. R4 the Coin Run ---------- */
  { const tag = 'Trail2 R4 1366', { ctx, pg, errs } = await open(1366, 768, 'R4');
    try {
      await pg.waitForTimeout(3500); const a = await S(pg); await pg.waitForTimeout(12000); const b = await S(pg);
      if (b.x - a.x > 0.5 || (b.cur && b.cur.coin && b.cur.coin.have) || b.asked) out.fails.push(tag + ': idle 12 s moved or collected (' + JSON.stringify([a.x, b.x, b.cur && b.cur.coin]) + ')'); else out.oks.push(tag + ': idle 12 s: no ride, no coin, no answer');
      /* solvable: every stream holds the coins the amount needs */
      const solv = await pg.evaluate(() => { const s = window.__trail.state(), need = ((T) => { const o = []; for (const [k, v] of [['q', 25], ['d', 10], ['n', 5], ['p', 1]]) while (T >= v) { o.push(k); T -= v; } return o; })(s.cur.coin.T), have = s.coinsLeft.map(c => c.k);
        return need.every(k => { const i = have.indexOf(k); if (i < 0) return false; have.splice(i, 1); return true; }); });
      if (!solv) out.fails.push(tag + ': the coin stream does not hold the coins the amount needs'); else out.oks.push(tag + ': the coin stream can make the amount');
      /* jump 1: ride with no hops: lands short */
      await pg.keyboard.down('ArrowRight');
      await until(pg, () => window.__trail.state().armed);
      const lbl = await pg.evaluate(() => (document.querySelector('.t2-coinjump') || {}).textContent || '');
      if (/¢|\d/.test(lbl)) out.fails.push(tag + ': the Jump board shows his total: ' + lbl); else out.oks.push(tag + ': the Jump board never shows his total');
      await pg.keyboard.press('1');
      await until(pg, () => document.querySelector('.gk-miss .gk-gotit'));
      const line = await pg.evaluate(() => document.querySelector('.gk-missline').textContent);
      if (!/You had 0¢/.test(line)) out.fails.push(tag + ': no coins: miss line was ' + line); else out.oks.push(tag + ': no coins lands short: "' + line + '"');
      await pg.click('.gk-miss .gk-gotit');
      /* the next coin jumps: hop under the right coins until one is a coin jump answered right */
      await hopper(pg, true); let ok = false;
      for (let k = 0; k < 4 && !ok; k++) {
        await until(pg, () => { const s = window.__trail.state(); return s.armed || document.querySelector('.gk-miss .gk-gotit, #why:not([hidden]) #gotit'); });
        if (await pg.$('.gk-miss .gk-gotit')) { await pg.click('.gk-miss .gk-gotit'); continue; }
        if (await pg.$('#why:not([hidden]) #gotit')) { await pg.click('#why #gotit'); continue; }
        const s = await S(pg), r0 = s.right;
        if (s.cur && s.cur.coin) { const exact = s.cur.coin.have === s.cur.coin.T; await pg.keyboard.press('1'); await until(pg, (r0) => window.__trail.state().R.right > r0 || document.querySelector('.gk-miss'), r0, 30000);
          ok = exact && (await S(pg)).right > r0; if (!exact) out.fails.push(tag + ': the hopper made ' + s.cur.coin.have + '¢ of ' + s.cur.coin.T + '¢'); }
        else { await pg.evaluate(() => { const s = window.__trail.state(); window.__trail.choose(s.cur.keys.indexOf(window.__trail.B.judge(s.cur.lv, s.cur.i, '').right)); }); await pg.waitForTimeout(1500); }
      }
      if (ok) out.oks.push(tag + ': the coins that make the amount land the jump right'); else out.fails.push(tag + ': no coin jump landed right');
      await pg.keyboard.up('ArrowRight');
      await common(tag, pg, errs);
    } catch (e) { out.fails.push(tag + ': ' + String(e.message || e).slice(0, 200) + (errs.length ? ' (page: ' + errs[0] + ')' : '')); }
    await ctx.close(); }

  /* ---------- 2. R1 the coached jump + turbo ---------- */
  { const tag = 'Trail2 R1 390', { ctx, pg, errs } = await open(390, 844, 'R1');
    try {
      await pg.keyboard.down('ArrowRight');
      await until(pg, () => window.__trail.state().armed && document.querySelector('.tr-board'));
      const w = await pg.evaluate(() => { const s = window.__trail.state(), r = window.__trail.B.judge(s.cur.lv, s.cur.i, '').right;
        return { coach: s.cur.coach, open: [...document.querySelectorAll('.tr-board')].map((b, i) => !b.disabled ? s.cur.keys[i] : null).filter(Boolean), right: r, earned: s.stage && s.stage.earned }; });
      if (w.coach !== 'watch' || w.open.length !== 1 || w.open[0] !== w.right) out.fails.push(tag + ': Watch Zaidy: ' + JSON.stringify(w)); else out.oks.push(tag + ': Watch Zaidy: only the right ramp can be picked');
      await pg.evaluate(() => { const s = window.__trail.state(); window.__trail.choose(s.cur.keys.indexOf(window.__trail.B.judge(s.cur.lv, s.cur.i, '').right)); });
      await until(pg, () => { const s = window.__trail.state(); return s.armed && s.cur && s.cur.coach === 'together'; });
      const t = await S(pg); if (t.asked || t.tb) out.fails.push(tag + ': the Watch jump counted or charged a turbo'); else out.oks.push(tag + ': the Watch jump does not count, pay or charge a turbo');
      await pg.evaluate(() => { const s = window.__trail.state(); window.__trail.choose(s.cur.keys.indexOf(window.__trail.B.judge(s.cur.lv, s.cur.i, '').right)); });
      await until(pg, () => { const s = window.__trail.state(); return s.armed && s.cur && !s.cur.coach; });
      await pg.evaluate(() => { const s = window.__trail.state(); window.__trail.choose(s.cur.keys.indexOf(window.__trail.B.judge(s.cur.lv, s.cur.i, '').right)); });
      await until(pg, () => window.__trail.state().R.tb >= 1, null, 60000); out.oks.push(tag + ': a first-try right answer alone charges a turbo cell');
      /* fire it, then check it waits at the next gate */
      await until(pg, () => window.__trail.state().mode === 'ride'); await pg.evaluate(() => window.__trail.fireTurbo());
      await until(pg, () => window.__trail.state().armed);
      const g1 = (await S(pg)).turbo; await pg.keyboard.up('ArrowRight'); await pg.waitForTimeout(2500); const g2 = (await S(pg)).turbo;
      if (g1 > 0 && Math.abs(g1 - g2) > 0.05) out.fails.push(tag + ': the turbo ran down at the gate (' + g1.toFixed(2) + ' to ' + g2.toFixed(2) + ')'); else out.oks.push(tag + ': the turbo waits while the boards are up');
      await common(tag, pg, errs);
    } catch (e) { out.fails.push(tag + ': ' + String(e.message || e).slice(0, 200) + (errs.length ? ' (page: ' + errs[0] + ')' : '')); }
    await ctx.close(); }

  /* ---------- 3. H2 the race with Dovi + the break ---------- */
  { const tag = 'Trail2 H2 1366', { ctx, pg, errs } = await open(1366, 768, 'H2');
    try {
      await pg.waitForTimeout(4000); const a = await S(pg);
      if (Math.abs(a.gap - (-3)) > 0.6) out.fails.push(tag + ': Dovi moved before he rode (gap ' + a.gap + ')'); else out.oks.push(tag + ': Dovi waits until he first rides');
      await pg.keyboard.down('ArrowRight');
      await until(pg, () => window.__trail.state().mode === 'wait');
      await pg.waitForTimeout(600); const g1 = (await S(pg)).gap; await pg.keyboard.up('ArrowRight'); await pg.waitForTimeout(3000); const g2 = (await S(pg)).gap;
      if (Math.abs(g1 - g2) > 0.4) out.fails.push(tag + ': Dovi moved while the bike waited at the gate (' + g1.toFixed(1) + ' to ' + g2.toFixed(1) + ')'); else out.oks.push(tag + ': Dovi waits while the bike waits at the gate');
      if (!(await pg.$eval('#t2race', e => !e.hidden && /m ahead|lead|Neck/.test(e.textContent)).catch(() => false))) out.fails.push(tag + ': no race line'); else out.oks.push(tag + ': the race line shows');
      await pg.evaluate(() => { const s = window.__trail.state(); window.__trail.choose(s.cur.keys.indexOf(window.__trail.B.judge(s.cur.lv, s.cur.i, '').right)); });
      await pg.keyboard.down('ArrowRight'); await pg.waitForTimeout(500);
      await pg.keyboard.press('p'); await pg.waitForTimeout(300); const p1 = await S(pg); await pg.waitForTimeout(3000); const p2 = await S(pg);
      if (!(await pg.$('#t2pause'))) out.fails.push(tag + ': P opened no break card');
      else if (Math.abs(p1.x - p2.x) > 0.05 || Math.abs(p1.gap - p2.gap) > 0.05) out.fails.push(tag + ': things moved during the break ' + JSON.stringify([p1.x, p2.x, p1.gap, p2.gap])); else out.oks.push(tag + ': the break stops the bike and Dovi');
      await pg.click('#resume'); await pg.waitForTimeout(1200); const p3 = await S(pg);
      if (p3.paused || await pg.$('#t2pause')) out.fails.push(tag + ': Resume did not go on'); else out.oks.push(tag + ': Resume goes on from the same place (mode ' + p3.mode + ')');
      await pg.keyboard.up('ArrowRight');
      await common(tag, pg, errs);
    } catch (e) { out.fails.push(tag + ': ' + String(e.message || e).slice(0, 200) + (errs.length ? ' (page: ' + errs[0] + ')' : '')); }
    await ctx.close(); }
  return out;
};
if (require.main === module) (async () => {
  const { chromium } = require('playwright'); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const r = await module.exports(b); await b.close(); r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0);
})();
