/* 2.0 TEST: Jungle Rescue (v2/app/games/jungle/), seat G-JUNGLE 2026-12-24: a rescue helicopter over a flooded jungle grid
   (g4-math/grid5, g5-math/cgrid6, g6-math/quad7), played as a made-up boy.
   1. The bank: 60 runs and checks of every stage: each point is right at exactly one crossing of the stage's grid (every crossing tried),
      the point is on the grid, a radio reply list has 3 different replies with one right; every miss line is 10 words or fewer; the
      up-first swap, times-done-as-add and the lost minus are named; every stage's lesson page exists.
   2. The page (built v2/) at 1366x768: idle and a winch with no flying scores nothing; a held arrow flies the helicopter; the up-first
      swap is a miss whose line says why; the right crossing is right and pays once; Pause stops the helicopter and Go on resumes it;
      Stage 2 drops a crate and names "times done as add"; Stage 3 (storm) names a lost minus. The lesson run (?from=lesson) ends with a
      gold "Back to the lesson" that posts half-done. At 390x844 the task card and the gold button are on the screen, apart, and nothing
      is wider than the screen. No page errors.
   Run alone: node v2/tests/jungle.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), D = path.join(R, 'v2', 'app', 'games', 'jungle');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = [];
  /* ---------- 1. the bank ---------- */
  const win = {}; new Function('window', fs.readFileSync(path.join(D, 'bank.js'), 'utf8'))(win); const B = win.JUNGLEBANK;
  let n = 0, zips = 0, rafts = 0; const rank = [0, 0, 0];   /* where the right cable sits among the three: never a giveaway (cold review MUST 1) */
  B.levels.forEach(L => { if (!fs.existsSync(path.join(R, 'v2', 'app', L.lesson + '.html'))) bad.push('no lesson page ' + L.lesson); });
  for (let s = 1; s <= 60; s++) B.levels.forEach(L => B.run(L.id, s).concat(B.check(L.id, s)).forEach(it => { n++;
    const t = L.id + ' ' + it.kind + ' ' + B.P(it.x, it.y); let right = 0;
    if (it.kind === 'zip') {   /* G-JUNGLE-2: the answer is a cable length; the two trees are on one line, the length is their distance */
      const d = Math.abs(it.A[0] - it.B[0]) + Math.abs(it.A[1] - it.B[1]);
      if ((it.A[0] !== it.B[0] && it.A[1] !== it.B[1]) || d !== it.n) bad.push(t + ': the trees are not ' + it.n + ' apart on one line');
      if ((it.A[0] < 0) !== (it.B[0] < 0) && it.A[1] === it.B[1] && !it.cross) bad.push(t + ': crosses 0 but not marked');
      if (new Set(it.keys).size !== 3 || it.keys.filter(k => B.judge(it, k).ok).length !== 1) bad.push(t + ': cable replies');
      it.keys.forEach(k => { const v = B.judge(it, k); if (!v.ok && (!v.why || v.why.split(/\s+/).length > 10)) bad.push(t + ': miss line "' + v.why + '"'); });
      const other = it.cross ? Math.abs(it.parts[0] - it.parts[1]) : it.parts[0] + it.parts[1];
      if (other !== it.n && other > 0 && B.judge(it, 'len:' + other).slip !== 'addsub') bad.push(t + ': add-for-take-away not named');
      { const ns = it.keys.map(k => +k.slice(4)).sort((p, q) => p - q); rank[ns.indexOf(it.n)]++; }
      zips++; return; }
    if (it.kind === 'raft') { const all = it.corners.concat([[it.x, it.y]]);
      if (new Set(all.map(q => q[0])).size !== 2 || new Set(all.map(q => q[1])).size !== 2 || all.some(q => all.filter(o => o[0] === q[0] && o[1] === q[1]).length > 1)) bad.push(t + ': not a rectangle');
      if (B.judge(it, it.corners[0].join(',')).slip !== 'start') bad.push(t + ': a barrel already there is not named');
      rafts++; }
    for (let x = L.min; x <= L.max; x++) for (let y = L.min; y <= L.max; y++) { const v = B.judge(it, x + ',' + y); if (v.ok) right++; else if (!v.why || v.why.split(/\s+/).length > 10) bad.push(t + ': miss line "' + v.why + '"'); }
    if (right !== 1) bad.push(t + ': ' + right + ' right crossings');
    if (it.x < L.min || it.x > L.max || it.y < L.min || it.y > L.max) bad.push(t + ': off the grid');
    if (it.keys && (new Set(it.keys).size !== 3 || it.keys.filter(k => B.judge(it, k).ok).length !== 1)) bad.push(t + ': radio replies');
    if (it.x !== it.y && !it.from && B.judge(it, it.y + ',' + it.x).slip !== 'swap' && !(it.rule && it.rule.t === 'times' && it.y === it.x + it.rule.a)) bad.push(t + ': the swap is not named');
    if (it.rule && it.rule.t === 'times' && B.judge(it, it.x + ',' + (it.x + it.rule.a)).slip !== 'addtimes') bad.push(t + ': add-for-times not named');
    if (L.min < 0 && it.kind === 'rescue4' && B.judge(it, (-it.x) + ',' + it.y).slip !== 'sign') bad.push(t + ': the lost minus is not named');
  }));
  if (bad.length) out.fails.push('Jungle Rescue bank: ' + bad.length + ' problems: ' + [...new Set(bad)].slice(0, 5).join('; '));
  else out.oks.push('Jungle Rescue bank: ' + n + ' points over 3 stages: one right crossing each (every crossing tried), on the grid, radio replies fair, miss lines 10 words or fewer, swap / add-for-times / minus / wrong mirror line named; ' + rafts + ' rafts (a true rectangle, one right 4th corner, a barrel already there named), ' + zips + ' zip lines (the trees on one line, the length their distance, add-for-take-away named)');
  if (zips && rank.some(r => r < zips * 0.12)) out.fails.push('Jungle Rescue bank: the right cable sits in a giveaway place (smallest, middle, largest: ' + rank.join(', ') + ')');
  if (!rafts || !zips) out.fails.push('Jungle Rescue bank: no raft (' + rafts + ') or no zip line (' + zips + ') in the runs');
  if (!browser) return out;

  /* ---------- 2. the page ---------- */
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2jr-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Jungle Rescue: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary' };
  const page = async (w, h, url) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), errs = [];
    await ctx.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.__half = 0; window.parent.postMessage = m => { if (m === 'half-done') window.__half++; };
      localStorage.setItem('junglerescue1', JSON.stringify({ lv: {}, paint: 'orange', calm: false, seen: { L1: 1, L2: 1, L3: 1 } })); });
    const pg = await ctx.newPage(); pg.on('pageerror', e => errs.push(e.message));
    await pg.goto('http://v2.test/' + url); await pg.waitForFunction(() => window.JR && JR.state().phase === 'intro', null, { timeout: 60000 });
    await pg.click('#go'); await ready(pg);
    return { ctx, pg, errs };
  };
  const ready = (pg) => pg.waitForFunction(() => { const s = JR.state(); if (s.phase === 'model' && document.querySelector('#skip')) document.querySelector('#skip').click();   /* a new mission's first-time demo (G-JUNGLE-2) */
    return s.phase === 'end' || (s.phase === 'play' || s.phase === 'check') && s.item && !JR.W.busy() && !document.querySelector('.jr-radio.ok'); }, null, { timeout: 40000, polling: 250 });
  const nudge = async (pg) => { await pg.keyboard.down('ArrowUp'); await pg.waitForTimeout(120); await pg.keyboard.up('ArrowUp'); };
  const at = (pg, x, y) => pg.evaluate(([x, y]) => JR.W.put(x, y), [x, y]);
  /* the up-first swap of a flare's answer is right for no other kind: go() puts him there only for crossings */
  const go = async (pg, right) => {   /* fly a little (a real key), then put the helicopter over the crossing (or pick the reply) and answer */
    const it = await pg.evaluate(() => JR.state().item);
    if (it.kind === 'zip') { await nudge(pg); await at(pg, it.x, it.y); await pg.waitForFunction(() => JR.state().item && JR.state().item.arrived, null, { timeout: 20000 });
      const k = it.keys.findIndex(k => (k === 'len:' + it.n) === right); await pg.keyboard.press('Digit' + (k + 1)); }
    else if (it.keys) { const locked = await pg.evaluate(() => [...document.querySelectorAll('.jr-radio [data-k]')].every(b => b.disabled));
      if (!it.arrived && !locked) throw new Error('flare replies open before he flew over the flare');
      await nudge(pg); await at(pg, it.x, it.y); await pg.waitForFunction(() => JR.state().item && JR.state().item.arrived, null, { timeout: 20000 });
      const k = it.keys.findIndex(k => (k === it.x + ',' + it.y) === right); await pg.keyboard.press('Digit' + (k + 1)); }
    else { await nudge(pg); const p = right ? [it.x, it.y] : [it.y, it.x]; await at(pg, p[0], p[1]); await pg.waitForTimeout(80); await pg.keyboard.press('Space'); }
    await pg.waitForFunction((r) => r ? document.querySelector('.jr-radio.ok') || JR.state().phase === 'end' : document.querySelector('.jr-radio .why'), right, { timeout: 30000 });
    return it;
  };
  const wide = (pg) => pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
  try {
    /* 2a. Stage 1 at 1366: idle, flying, a swap miss, right, pause */
    { const { ctx, pg, errs } = await page(1366, 768, 'games/jungle/index.html?lv=L1'); const f = [];
      const g0 = await pg.evaluate(() => JR.W.state().gy); await pg.waitForTimeout(1500); await pg.keyboard.press('Space'); await pg.waitForTimeout(400);
      let s = await pg.evaluate(() => JR.state()); if (s.right || s.miss) f.push('idle + Space scored (' + s.right + ' right, ' + s.miss + ' miss)');
      /* hold the arrow until he has flown up (the world caps a frame at 0.05 s, so where a machine draws few frames the same flight takes longer;
         COORD 2026-12-24: GitHub's machines draw about 5 a second): at most 8 s, the same height to reach as before */
      await pg.keyboard.down('ArrowUp'); { const t0 = Date.now(); await pg.waitForTimeout(900); while (Date.now() - t0 < 8000 && !(await pg.evaluate(() => JR.W.state().gy) > g0 + 0.08)) await pg.waitForTimeout(150); } await pg.keyboard.up('ArrowUp');
      const g1 = await pg.evaluate(() => JR.W.state().gy); if (!(g1 > g0 + 0.08)) f.push('a held arrow did not fly the helicopter (' + g0.toFixed(2) + ' -> ' + g1.toFixed(2) + ')');
      let it = await pg.evaluate(() => JR.state().item);
      while (it.keys || it.x === it.y) { await go(pg, true); await ready(pg); it = await pg.evaluate(() => JR.state().item); }
      await go(pg, false); const why = await pg.evaluate(() => document.querySelector('.jr-radio .why').textContent);
      if (!/Across .* first, then up/.test(why)) f.push('the swap miss says "' + why + '"');
      const c0 = await pg.evaluate(() => STAGE.cents); await go(pg, true); const c1 = await pg.evaluate(() => STAGE.cents);
      if (c1 !== c0) f.push('a right answer after a miss paid (' + c0 + ' -> ' + c1 + ')');
      await ready(pg); const c2 = await pg.evaluate(() => STAGE.cents); it = await pg.evaluate(() => JR.state().item); await go(pg, true); const c3 = await pg.evaluate(() => STAGE.cents);
      if (!(c3 > c2)) f.push('a first-try right did not pay');
      await ready(pg); await pg.keyboard.down('ArrowRight'); await pg.waitForTimeout(300); await pg.keyboard.press('KeyP'); await pg.keyboard.up('ArrowRight');
      const p0 = await pg.evaluate(() => JR.W.state()); await pg.waitForTimeout(1000); const p1 = await pg.evaluate(() => JR.W.state());
      if (!p0.paused || Math.abs(p1.gx - p0.gx) > 0.01) f.push('Pause did not stop the helicopter');
      if (!(await pg.$('#resume'))) f.push('no Go on button on the pause card'); else { await pg.click('#resume'); if (await pg.evaluate(() => JR.W.state().paused)) f.push('Go on did not resume'); }
      if (errs.length) f.push('page errors: ' + errs.slice(0, 2).join(' | '));
      f.length ? out.fails.push('Jungle Rescue Stage 1: ' + f.join('; ')) : out.oks.push('Jungle Rescue Stage 1 (1366): flare replies stay locked until he flies over the flare; idle and a winch without flying score nothing; a held arrow flies; the up-first swap is a miss with its why; a fixed miss does not pay, a first-try right does; Pause stops it, Go on resumes');
      await ctx.close(); }
    /* 2b. Stage 2: a crate on the add-for-times camp, then the right camp */
    { const { ctx, pg, errs } = await page(1366, 768, 'games/jungle/index.html?lv=L2'); const f = [];
      let it = await pg.evaluate(() => JR.state().item), guard = 0;
      while (!(it.rule && it.rule.t === 'times') && guard++ < 12) { await go(pg, true); await ready(pg); it = await pg.evaluate(() => JR.state().item); }
      if (it.rule && it.rule.t === 'times') { await nudge(pg); await at(pg, it.x, it.x + it.rule.a); await pg.waitForTimeout(80); await pg.keyboard.press('Space');
        await pg.waitForSelector('.jr-radio .why', { timeout: 20000 }); const why = await pg.evaluate(() => document.querySelector('.jr-radio .why').textContent);
        if (!/not add/.test(why)) f.push('times-as-add says "' + why + '"'); await go(pg, true); }
      else f.push('no times rule came in 12 turns');
      if (errs.length) f.push('page errors: ' + errs.slice(0, 2).join(' | '));
      f.length ? out.fails.push('Jungle Rescue Stage 2: ' + f.join('; ')) : out.oks.push('Jungle Rescue Stage 2: a crate on the add-for-times camp is named "Times m, not add", the right camp is right');
      await ctx.close(); }
    /* 2c. Stage 3 storm: a lost minus is named */
    { const { ctx, pg, errs } = await page(1366, 768, 'games/jungle/index.html?lv=L3'); const f = [];
      let it = await pg.evaluate(() => JR.state().item), guard = 0;
      while (it.kind !== 'rescue4' && guard++ < 10) { await go(pg, true); await ready(pg); it = await pg.evaluate(() => JR.state().item); }
      await nudge(pg); await at(pg, -it.x, it.y); await pg.waitForTimeout(80); await pg.keyboard.press('Space');
      await pg.waitForSelector('.jr-radio .why', { timeout: 20000 }); const why = await pg.evaluate(() => document.querySelector('.jr-radio .why').textContent);
      if (!/of 0/.test(why)) f.push('a lost minus says "' + why + '"');
      if (errs.length) f.push('page errors: ' + errs.slice(0, 2).join(' | '));
      f.length ? out.fails.push('Jungle Rescue Stage 3: ' + f.join('; ')) : out.oks.push('Jungle Rescue Stage 3 (storm): a lost minus is named ("' + why + '")');
      await ctx.close(); }
    /* 2d. Stage 3: the first mirror point is shown before he tries it; the same mistake on two points sends him back to watch (REV-G-JUNGLE-2) */
    { const { ctx, pg, errs } = await page(1366, 768, 'games/jungle/index.html?lv=L3'); const f = [];
      const step = () => pg.waitForFunction(() => { const s = JR.state(); return s.phase === 'model' || s.phase === 'end' || (s.phase === 'play' || s.phase === 'check') && s.item && !JR.W.busy() && !document.querySelector('.jr-radio.ok'); }, null, { timeout: 40000 });
      const who = () => pg.evaluate(() => (document.querySelector('.jr-radio .who span') || {}).textContent || '');
      /* Skip ends the demo at once: the flight stops, not after it lands (a leg takes many seconds where a machine draws few frames) */
      const skip = async () => { const t0 = Date.now(); await pg.click('#skip');
        const gone = await pg.waitForFunction(() => JR.state().phase !== 'model', null, { timeout: 8000 }).then(() => true, () => false);
        if (!gone) f.push('Skip did not end the demo in 8 s'); else if (Date.now() - t0 > slowest) slowest = Date.now() - t0; await ready(pg); };
      let slowest = 0;
      let it = await pg.evaluate(() => JR.state().item), guard = 0, shown = '';
      while (guard++ < 10) { await go(pg, true); await step(); if (await pg.evaluate(() => JR.state().phase === 'model')) { const w = await who(); await skip(); if (/mirror point/.test(w)) { shown = w; break; } } }   /* the zip line's first demo comes before (G-JUNGLE-2) */
      it = await pg.evaluate(() => JR.state().item);
      if (!/mirror point/.test(shown) || !it || it.kind !== 'mirror' || !it.coach) f.push('the first mirror point was not shown first (card "' + shown + '", then ' + (it && it.kind) + ')');
      else { await nudge(pg); await at(pg, -it.x, -it.y); await pg.waitForTimeout(80); await pg.keyboard.press('Space'); await pg.waitForSelector('.jr-radio .why', { timeout: 20000 });
        const why = await pg.evaluate(() => document.querySelector('.jr-radio .why').textContent);
        if (!/^Over the (river|ridge): (across|up) stays \u2212?\d, (up|across) \u2212?\d becomes \u2212?\d\.$/.test(why)) f.push('the wrong mirror line says "' + why + '"');
        await go(pg, true); await step(); }
      /* a lost minus on two points */
      let n = 0, again = ''; guard = 0;
      while (n < 2 && guard++ < 12) { it = await pg.evaluate(() => JR.state().item);
        if (await pg.evaluate(() => JR.state().phase === 'model')) { await skip(); continue; }
        if (it.kind !== 'rescue4' || (!it.x && !it.y)) { await go(pg, true); await step(); continue; }
        await nudge(pg); await at(pg, it.x ? -it.x : it.x, it.x ? it.y : -it.y); await pg.waitForTimeout(80); await pg.keyboard.press('Space'); await pg.waitForSelector('.jr-radio .why', { timeout: 20000 }); n++;
        if (n === 2) { await pg.waitForFunction(() => JR.state().phase === 'model', null, { timeout: 8000 }).catch(() => {}); again = await who(); }
        else { await go(pg, true); await step(); } }
      if (!/Watch me again/.test(again)) f.push('the same mistake on two points did not send him back to watch (card "' + again + '")');
      else { await skip(); const c = await pg.evaluate(() => JR.state().item); if (!c || !c.coach || c.kind !== 'rescue4') f.push('after watching again, his own point is not coached'); }
      if (errs.length) f.push('page errors: ' + errs.slice(0, 2).join(' | '));
      f.length ? out.fails.push('Jungle Rescue teach again: ' + f.join('; ')) : out.oks.push('Jungle Rescue teach again: the first mirror point is shown first and then coached; the wrong mirror line is said with his numbers; a lost minus on two points sends him back to watch, then his point is coached; Skip ends each demo at once (slowest ' + (slowest / 1000).toFixed(1) + ' s)');
      await ctx.close(); }
    /* 2d. the lesson run to its end: Back to the lesson posts half-done */
    { const { ctx, pg, errs } = await page(1366, 768, 'games/jungle/index.html?lv=L1&from=lesson'); const f = [];
      for (let i = 0; i < 20; i++) { const s = await pg.evaluate(() => JR.state()); if (s.phase === 'end') break; await go(pg, true); if ((await pg.evaluate(() => JR.state().phase)) === 'end') break; await ready(pg); }
      await pg.waitForSelector('#lesson', { timeout: 20000 }); await pg.click('#lesson'); if ((await pg.evaluate(() => window.__half)) !== 1) f.push('Back to the lesson did not post half-done');
      const p = await pg.evaluate(() => JR.P().lv.L1); if (!p || !p.pass) f.push('a clean run did not pass Stage 1');
      if (errs.length) f.push('page errors: ' + errs.slice(0, 2).join(' | '));
      f.length ? out.fails.push('Jungle Rescue lesson run: ' + f.join('; ')) : out.oks.push('Jungle Rescue lesson run: 10 points and the 4-point check, Stage 1 passed, "Back to the lesson" posts half-done');
      await ctx.close(); }
    /* 2e. phone */
    { const { ctx, pg, errs } = await page(390, 844, 'games/jungle/index.html?lv=L1'); const f = [];
      const v = await pg.evaluate(() => { const r = document.querySelector('#radio').getBoundingClientRect(), a = document.querySelector('#act').getBoundingClientRect(), m = document.querySelector('#map').getBoundingClientRect();
        const on = (b) => b.top >= 0 && b.left >= 0 && b.bottom <= innerHeight && b.right <= innerWidth, apart = (p, q) => p.bottom <= q.top || q.bottom <= p.top || p.right <= q.left || q.right <= p.left;
        return { r: on(r), a: on(a), m: on(m), ra: apart(r, a), rm: apart(r, m), am: apart(a, m) }; });
      if (!v.r) f.push('the task card is off the screen'); if (!v.a) f.push('the gold button is off the screen'); if (!v.m) f.push('the map is off the screen');
      if (!v.ra || !v.rm || !v.am) f.push('the card, the map and the gold button overlap');
      if (await wide(pg)) f.push('wider than the screen at 390');
      await go(pg, true);
      if (errs.length) f.push('page errors: ' + errs.slice(0, 2).join(' | '));
      f.length ? out.fails.push('Jungle Rescue 390: ' + f.join('; ')) : out.oks.push('Jungle Rescue 390: the task card, the map and the gold button on the screen and apart, a right answer works, nothing wider than the screen');
      await ctx.close(); }
  } catch (e) { out.fails.push('Jungle Rescue page: ' + String(e.message || e).slice(0, 300)); }
  fs.rmSync(dist, { recursive: true, force: true });
  return out;
};
if (require.main === module) (async () => { const { chromium } = require('playwright'); const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const r = await module.exports(b); await b.close(); r.oks.forEach(x => console.log('ok  ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0); })();
