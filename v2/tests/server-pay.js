/* 2.0 TEST: money from the school server (v2/app/stage/server.js, src/V2Money.js; HoS 2026-12-18 first launch set, 2026-12-20 money is central:
   lessons pay most, games a little). A pretend server answers the calls.
   1. A lesson (g2-math/pv1) with a boy signed in (the Royal Road's hello): it opens a sitting, reports each first-try right answer and each
      first miss (never the check), the jar loses the "preview" label, and when the server pays less than the stage showed (an item paid
      before) the jar shows what the server paid.
   2. No sign-in: nothing is sent and the jar stays a preview.
   1b. Passing the check: the jar adds the pass (and the no-miss extra on set A) and the server is told { set, right, of } once.
   3. The Builders' Yard (B1) with a boy signed in: the run is a 2.0 server round (v2GameStart, then v2GameSave with the level, the score and
      every answer as { n, ok, ms }), and the end card's amount is what the server paid.
   4. The launch list (lessons/LESSONS.json): the Yard's Gate Raising and plan offer only the launch rungs.
   5. Every lesson and game page talks to the server: a lesson that does not load server.js, and a game on the shared stage (a 2.0 round).
   Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }; if (!browser) return out;
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2pay-')), API = 'https://api.v2.test/x';
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist, V2_API_URL: API }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('2.0 server pay: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.json': 'application/json' };
  const B = (() => { const win = {}; new Function('window', fs.readFileSync(path.join(R, 'v2', 'app', 'games', 'yard', 'bank.js'), 'utf8'))(win); return win.YARDBANK; })();
  async function page(w, h, calls, answer, signIn) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(s => { window.__YARD_ROBOT = { fork: 'right', speed: 8 }; if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; if (s) sessionStorage.setItem('tl2-session', JSON.stringify(s)); }, signIn || null);
    await pg.route('**/*', async r => { const u = new URL(r.request().url());
      if (u.host === 'api.v2.test') { const b = JSON.parse(r.request().postData() || '{}'); calls.push(b); return r.fulfill({ body: JSON.stringify({ ok: true, result: answer(b.fn, b.args) }), contentType: 'application/json' }); }
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    return { ctx, pg, errs };
  }
  const BOY = { token: 'tok-made-up', sid: 'TESTPAY01' };

  /* 1 + 2: the lesson */
  for (const signed of [true, false]) {
    const calls = [], tag = signed ? 'signed in' : 'no sign-in';
    let seenOk = 0;   /* the pretend server: the first 3 right answers were "paid before", the rest pay 50 cents; a pass pays $15 */
    const { ctx, pg, errs } = await page(1366, 768, calls, (fn, a) => fn === 'v2LessonStart' ? { ok: true, id: 'lmadeup0001' }
      : fn === 'v2LessonSave' ? { ok: true, cents: a[3].answers.filter(x => x.ok).reduce(t => (++seenOk > 3 ? t + 50 : t), 0) + (a[3].check ? 1500 : 0), paid: [] } : { ok: false }, signed ? BOY : null);
    try {
      await pg.goto('http://v2.test/g2-math/pv1.html'); await pg.waitForFunction(() => window.STAGE && document.querySelector('.st-hud'), null, { timeout: 30000 });
      await pg.waitForTimeout(1200);
      await pg.evaluate(() => { const b = document.createElement('button'); document.body.appendChild(b);
        for (let i = 0; i < 6; i++) { STAGE.item(); STAGE.right(b); }
        STAGE.item(); STAGE.wrong(b); STAGE.right(b);
        STAGE.item(); STAGE.quiet(true); STAGE.right(b); STAGE.quiet(false); });
      await pg.waitForTimeout(1500);
      const st = await pg.evaluate(() => ({ cents: STAGE.state().cents, prev: STAGE.rates.preview, jar: (document.getElementById('st-jar') || {}).textContent || '' }));
      const saves = calls.filter(c => c.fn === 'v2LessonSave'), sent = saves.reduce((a, c) => a.concat(c.args[3].answers), []);
      await pg.evaluate(() => { STAGE.passed('A', 6, 6); STAGE.passed('A', 6, 6); }); await pg.waitForTimeout(1500);   /* he passed the check (pv.js calls this once; a second call adds nothing) */
      const st2 = await pg.evaluate(() => STAGE.state().cents), checks = calls.filter(c => c.fn === 'v2LessonSave' && c.args[3].check).map(c => c.args[3].check);
      if (signed) {
        if (checks.length !== 1 || JSON.stringify(checks[0]) !== '{"set":"A","right":6,"of":6}') out.fails.push('2.0 server pay (lesson): the pass must be sent once as { set, right, of } (got ' + JSON.stringify(checks) + ')');
        if (st2 !== st.cents + 1500) out.fails.push('2.0 server pay (lesson): after the pass the jar shows the pass the server paid ($15 more), shows ' + st2);
      } else if (checks.length || st2 !== st.cents + 1500) out.fails.push('2.0 server pay (lesson, no sign-in): the pass shows in the preview jar ($15 more) and nothing is sent (got ' + JSON.stringify({ st2, checks }) + ')');
      if (signed) {
        const start = calls.find(c => c.fn === 'v2LessonStart');
        if (!start || start.args[0] !== BOY.token || start.args[2] !== 'g2-math/pv1') out.fails.push('2.0 server pay (lesson, ' + tag + '): no sitting opened for g2-math/pv1 (' + JSON.stringify(calls.map(c => c.fn)) + ')');
        if (sent.length !== 7 || sent.filter(x => x.ok && x.first).length !== 6 || sent.some(x => x.phase === 'check')) out.fails.push('2.0 server pay (lesson): want 6 first-try rights and 1 miss sent, the check never (got ' + JSON.stringify(sent).slice(0, 300) + ')');
        if (st.prev || /preview/.test(st.jar)) out.fails.push('2.0 server pay (lesson): with a sitting open the jar must not say preview (' + st.jar + ')');
        if (st.cents !== 150) out.fails.push('2.0 server pay (lesson): the jar must show what the server paid (150 cents), shows ' + st.cents);
      } else {
        if (calls.length) out.fails.push('2.0 server pay (lesson, ' + tag + '): sent ' + calls.map(c => c.fn).join(', ') + ' with no boy signed in');
        if (!st.prev || st.cents !== 300) out.fails.push('2.0 server pay (lesson, ' + tag + '): the jar stays a preview (300 cents shown), got ' + JSON.stringify(st));
      }
      if (errs.length) out.fails.push('2.0 server pay (lesson, ' + tag + '): page errors ' + errs.join(' | '));
    } catch (e) { out.fails.push('2.0 server pay (lesson, ' + tag + '): ' + String(e).slice(0, 200)); }
    await ctx.close();
  }

  /* 5: every lesson and game page talks to the server (stage.js loads server.js): a lesson that does not load it, and a game on the
     shared stage (its right and wrong answers make one 2.0 round, game rates, the jar corrected to what the server paid) */
  { const calls = []; let paid = 0;
    const { ctx, pg, errs } = await page(1366, 768, calls, (fn, a) => fn === 'v2LessonStart' ? { ok: true, id: 'lmadeup0002' } : fn === 'v2LessonSave' ? { ok: true, cents: 0, paid: [] }
      : fn === 'v2GameStart' ? { ok: true, id: 'gmadeup0002' } : fn === 'v2GameSave' ? { ok: true, cents: a[3].answers.filter(x => x.ok).length * 2 - (paid++ ? 0 : 2), paid: [] } : { ok: false }, BOY);
    try {
      await pg.goto('http://v2.test/g3-math/times1.html'); await pg.waitForFunction(() => window.STAGE && window.TLS, null, { timeout: 30000 });
      await pg.waitForTimeout(1500);
      if (!calls.some(c => c.fn === 'v2LessonStart' && c.args[2] === 'g3-math/times1')) out.fails.push('2.0 server pay: a lesson page that does not load server.js itself still opens a sitting (' + JSON.stringify(calls.map(c => c.fn)) + ')');
      calls.length = 0;
      await pg.goto('http://v2.test/games/focus-cart/index.html'); await pg.waitForFunction(() => window.STAGE && window.TLS, null, { timeout: 30000 });
      await pg.waitForTimeout(1500);
      await pg.evaluate(() => { const b = document.createElement('button'); document.body.appendChild(b);
        for (let i = 0; i < 4; i++) { STAGE.item(); STAGE.right(b); } STAGE.item(); STAGE.wrong(b); });
      await pg.waitForTimeout(6000);
      const st = await pg.evaluate(() => ({ cents: STAGE.state().cents, prev: STAGE.rates.preview, right: STAGE.rates.right }));
      const sent = calls.filter(c => c.fn === 'v2GameSave').reduce((a, c) => a.concat(c.args[3].answers), []);
      if (!calls.some(c => c.fn === 'v2GameStart' && c.args[2] === 'focus-cart')) out.fails.push('2.0 server pay (game): a game on the stage opens a 2.0 round (' + JSON.stringify(calls.map(c => c.fn)) + ')');
      if (sent.length !== 5 || sent.filter(x => x.ok).length !== 4 || sent.some((x, i) => x.n !== i)) out.fails.push('2.0 server pay (game): 4 rights and 1 miss sent as { n, ok, ms } (got ' + JSON.stringify(sent) + ')');
      if (st.right !== 2 || st.prev || st.cents !== 6) out.fails.push('2.0 server pay (game): game rates (2c), no preview, the jar shows what the server paid (6c): ' + JSON.stringify(st));
      await pg.evaluate(() => STAGE.finish(3)); await pg.waitForTimeout(1500);   /* the end of a run: his score goes to the server (a new best pays) */
      const end = calls.filter(c => c.fn === 'v2GameSave' && c.args[3].score != null).map(c => c.args[3]);
      if (end.length !== 1 || end[0].score !== 4 || end[0].level !== 'focus-cart' || end[0].answers.length) out.fails.push('2.0 server pay (game): the end of a run sends { level, score } once (got ' + JSON.stringify(end) + ')');
      if (errs.length) out.fails.push('2.0 server pay (pages): page errors ' + errs.join(' | '));
    } catch (e) { out.fails.push('2.0 server pay (pages): ' + String(e).slice(0, 200)); }
    await ctx.close();
  }

  /* 5b (FIX-K-GAME-PAY): the K Numbers games pay too (HoS: every game pays a little). giveme.html (the game half of g0-math/count10) played
     with its own test moves (window.GAME), one wrong on purpose: one round 'k-numbers', one answer per round (only the slip is not ok),
     the end of the run sends { level: 'giveme', score: first tries }. */
  { const calls = [];
    const { ctx, pg, errs } = await page(1366, 768, calls, (fn, a) => fn === 'v2GameStart' ? { ok: true, id: 'gmadeup0003' } : fn === 'v2GameSave' ? { ok: true, cents: 0, paid: [] } : { ok: false }, BOY);
    try {
      await pg.goto('http://v2.test/k-numbers/giveme.html?fast=1'); await pg.waitForSelector('#play', { timeout: 30000 });
      const until = (f, t) => pg.waitForFunction(f, null, { timeout: t || 25000, polling: 30 });
      const act = async (list) => { for (const x of list) {
        if (x.tap) { await pg.click(x.tap, { force: true }); await pg.waitForTimeout(40); }
        if (x.drag) { const s = await pg.locator(x.drag[0]).boundingBox(), t = await pg.locator(x.drag[1]).boundingBox(); await pg.mouse.move(s.x + s.width / 2, s.y + s.height / 2); await pg.mouse.down();
          await pg.mouse.move(t.x + t.width / 2, t.y + t.height / 2, { steps: 6 }); await pg.mouse.up(); await pg.waitForTimeout(40); } } };
      await pg.click('#play', { force: true }); let wrong = false, rounds = 0;
      for (let k = 0; k < 60; k++) {
        await until(() => (GAME.phase === 'answer' && GAME.right) || GAME.phase === 'done' || GAME.phase === 'end', 40000);
        if (await pg.evaluate(() => GAME.phase !== 'answer')) break;
        if (!wrong && await pg.evaluate(() => !!GAME.wrong)) { wrong = true; await act(await pg.evaluate(() => GAME.wrong())); await until(() => GAME.phase === 'answer' && GAME.right, 30000); }
        await act(await pg.evaluate(() => GAME.right())); rounds++; await pg.waitForTimeout(60);
      }
      await until(() => GAME.phase === 'done', 40000); await pg.waitForTimeout(5000);
      const st = await pg.evaluate(() => ({ first: window.FR && FR.S ? FR.S.first : null }));
      const sent = calls.filter(c => c.fn === 'v2GameSave').reduce((a, c) => a.concat(c.args[3].answers || []), []);
      const end = calls.filter(c => c.fn === 'v2GameSave' && c.args[3].score != null).map(c => c.args[3]);
      if (!calls.some(c => c.fn === 'v2GameStart' && c.args[2] === 'k-numbers')) out.fails.push('2.0 server pay (K Numbers): giveme opens a k-numbers round (' + JSON.stringify(calls.map(c => c.fn)) + ')');
      else if (sent.length < 4 || sent.filter(x => !x.ok).length !== 1 || sent.some((x, i) => x.n !== i)) out.fails.push('2.0 server pay (K Numbers): one answer a round, only the slip not ok (got ' + JSON.stringify(sent) + ')');
      else if (end.length !== 1 || end[0].level !== 'u3-give' || end[0].score !== sent.filter(x => x.ok).length) out.fails.push('2.0 server pay (K Numbers): the end of the run sends { level: u3-give, score } once (got ' + JSON.stringify(end) + ')');
      else out.oks.push('2.0 server pay (K Numbers): giveme, ' + sent.length + ' rounds sent to one k-numbers round (1 slip), end score ' + end[0].score);
      if (errs.length) out.fails.push('2.0 server pay (K Numbers): page errors ' + errs.join(' | '));
    } catch (e) { out.fails.push('2.0 server pay (K Numbers): ' + String(e).split('\n')[0].slice(0, 200)); }
    await ctx.close();
  }
  /* 5c (FIX-K-GAME-PAY): Peek (its own page) pays the same way: 8 rounds and the bonus round(s), one wrong on purpose; the end sends { level: 'peek', score: first tries of the 8 } = 7. */
  { const calls = [];
    const { ctx, pg, errs } = await page(1366, 768, calls, (fn, a) => fn === 'v2GameStart' ? { ok: true, id: 'gmadeup0004' } : fn === 'v2GameSave' ? { ok: true, cents: 0, paid: [] } : { ok: false }, BOY);
    try {
      await pg.goto('http://v2.test/k-numbers/peek.html?fast=1'); await pg.waitForSelector('#play', { timeout: 30000 });
      const until = (f, t) => pg.waitForFunction(f, null, { timeout: t || 25000, polling: 30 });
      const tap = async () => { await pg.click('#crate .pa >> nth=0', { force: true }); await pg.waitForTimeout(40); };
      await pg.click('#play', { force: true });
      for (let r = 0; r < 12; r++) {
        await until(() => PEEK.phase === 'answer' || PEEK.phase === 'end' || PEEK.phase === 'done', 40000);
        if (await pg.evaluate(() => PEEK.phase !== 'answer')) break;
        const t = await pg.evaluate(() => PEEK.target);
        if (r === 0) { for (let i = 0; i < t + 1; i++) await tap(); await pg.click('#check', { force: true }); await until(() => PEEK.phase === 'fix', 30000); await pg.click('#inb .ba >> nth=0', { force: true }); await pg.waitForTimeout(60); }
        const now = await pg.evaluate(() => PEEK.basket || 0); for (let i = now; i < t; i++) await tap();
        await pg.click('#check', { force: true }); await pg.waitForTimeout(60);
      }
      await until(() => PEEK.phase === 'done', 40000); await pg.waitForTimeout(5000);
      const sent = calls.filter(c => c.fn === 'v2GameSave').reduce((a, c) => a.concat(c.args[3].answers || []), []);
      const end = calls.filter(c => c.fn === 'v2GameSave' && c.args[3].score != null).map(c => c.args[3]);
      if (!calls.some(c => c.fn === 'v2GameStart' && c.args[2] === 'k-numbers')) out.fails.push('2.0 server pay (K Peek): peek opens a k-numbers round');
      else if (sent.length < 8 || sent.filter(x => !x.ok).length !== 1) out.fails.push('2.0 server pay (K Peek): one answer a round, only the slip not ok (got ' + JSON.stringify(sent) + ')');
      else if (end.length !== 1 || end[0].level !== 'peek' || end[0].score !== 7) out.fails.push('2.0 server pay (K Peek): end sends { level: peek, score } once (got ' + JSON.stringify(end.map(e => ({ level: e.level, score: e.score }))) + ' sent ' + sent.length + ' bad ' + sent.filter(x => !x.ok).length + ')');
      else out.oks.push('2.0 server pay (K Peek): ' + sent.length + ' rounds sent (1 slip), end score ' + end[0].score);
      if (errs.length) out.fails.push('2.0 server pay (K Peek): page errors ' + errs.join(' | '));
    } catch (e) { out.fails.push('2.0 server pay (K Peek): ' + String(e).split('\n')[0].slice(0, 200)); }
    await ctx.close();
  }

  /* 5d (FIX-KSHAPE-PAY): the K Shapes games pay too. find-triangles played at a boy's pace through its lesson, 2 wrong pieces, the rest
     right, then the friend's mistake with one wrong answer: one 'k-shapes' round, 3 answers not ok, the end sends { level: 'triangles', score }. */
  { const calls = [];
    const { ctx, pg, errs } = await page(1366, 768, calls, (fn, a) => fn === 'v2GameStart' ? { ok: true, id: 'gmadeup0005' } : fn === 'v2GameSave' ? { ok: true, cents: 0, paid: [] } : { ok: false }, BOY);
    const S = () => pg.evaluate(() => window.__shp);
    const drag = async (id, box) => { const a = await pg.evaluate(i => window.__shp.shapePt(i), id), b = await pg.evaluate(i => window.__shp.boxPt(i), box);
      await pg.mouse.move(a.x, a.y); await pg.mouse.down(); await pg.mouse.move(a.x + 15, a.y + 15, { steps: 3 }); await pg.mouse.move(b.x, b.y, { steps: 8 }); await pg.mouse.up(); await pg.waitForTimeout(500); };
    const onRug = id => pg.evaluate(i => window.__shp.list().some(x => x.id === i), id);
    try {
      await pg.goto('http://v2.test/k-shapes/find-triangles.html?fast=1');
      await pg.waitForFunction(() => window.__shp && window.__shp.ready, null, { timeout: 30000 }); await pg.click('#start', { force: true });
      for (let g = 0; g < 20; g++) {
        await pg.waitForFunction(() => ['tap', 'find'].includes(window.__shp.name), null, { timeout: 30000 });
        if ((await S()).name === 'find') break;
        const pts = await pg.evaluate(() => window.__shp.cornerPts());
        if (pts.length) for (let i = 0; i < pts.length; i++) { const p = await pg.evaluate(() => window.__shp.cornerPts()); if (!p.length) break; await pg.mouse.click(p[0].x, p[0].y); await pg.waitForTimeout(80); }
        else { const p = await pg.evaluate(() => window.__shp.tapTarget()); if (p) { await pg.mouse.click(p.x, p.y); await pg.waitForTimeout(150); } }
        await pg.waitForFunction(() => window.__shp.name !== 'tap', null, { timeout: 15000 }).catch(() => {});
      }
      let list = await pg.evaluate(() => window.__shp.list());
      for (const x of list.filter(x => x.box < 0).slice(0, 2)) await drag(x.id, 0);
      for (const x of (await pg.evaluate(() => window.__shp.list())).filter(x => x.box >= 0))
        for (let t = 0; t < 3 && await onRug(x.id); t++) { await pg.waitForFunction(i => { const s = window.__shp.list().find(x => x.id === i); return !s || !s.busy; }, x.id, { timeout: 5000 }).catch(() => {}); await drag(x.id, x.box); }
      await pg.waitForFunction(() => window.__shp.name === 'mistake', null, { timeout: 30000 }); await pg.waitForSelector('.judge.show', { timeout: 15000 });
      await pg.waitForTimeout(500); await pg.click(await pg.evaluate(() => window.__shp.wrongSel), { force: true }); await pg.waitForTimeout(500);
      await pg.click(await pg.evaluate(() => window.__shp.answerSel), { force: true }); await pg.waitForTimeout(300);
      const cp = await pg.evaluate(() => window.__shp.cornerPts()); for (let i = 0; i < cp.length; i++) { const p = await pg.evaluate(() => window.__shp.cornerPts()); if (!p.length) break; await pg.mouse.click(p[0].x, p[0].y); await pg.waitForTimeout(80); }
      await pg.waitForFunction(() => window.__shp.done, null, { timeout: 30000 }); await pg.waitForTimeout(5000);
      const st = await pg.evaluate(() => window.__shp.paid);
      const sent = calls.filter(c => c.fn === 'v2GameSave').reduce((a, c) => a.concat(c.args[3].answers || []), []);
      const end = calls.filter(c => c.fn === 'v2GameSave' && c.args[3].score != null).map(c => ({ level: c.args[3].level, score: c.args[3].score }));
      if (!calls.some(c => c.fn === 'v2GameStart' && c.args[2] === 'k-shapes')) out.fails.push('2.0 server pay (K Shapes): find-triangles opens a k-shapes round (' + JSON.stringify(calls.map(c => c.fn)) + ')');
      else if (sent.length !== st.right + st.wrong || sent.filter(x => !x.ok).length !== 3 || st.right < 4) out.fails.push('2.0 server pay (K Shapes): every pick sent, 3 not ok (got ' + sent.length + ' sent, ' + sent.filter(x => !x.ok).length + ' not ok; page ' + JSON.stringify(st) + ')');
      else if (end.length !== 1 || end[0].level !== 'triangles' || end[0].score !== st.first) out.fails.push('2.0 server pay (K Shapes): the end sends { level: triangles, score } once (got ' + JSON.stringify(end) + ', first ' + st.first + ')');
      else out.oks.push('2.0 server pay (K Shapes): find-triangles, ' + sent.length + ' picks sent to one k-shapes round (3 not ok), end score ' + end[0].score);
      if (errs.length) out.fails.push('2.0 server pay (K Shapes): page errors ' + errs.join(' | '));
    } catch (e) { let at = ''; try { at = await pg.evaluate(() => window.__shp.name); } catch (x) {} out.fails.push('2.0 server pay (K Shapes) (at ' + at + '): ' + String(e).split('\n')[0].slice(0, 200)); }
    await ctx.close();
  }
  /* 5e (FIX-KABC-RECEIPT): Kindergarten ABC pays too (it has its own page, no shared stage). u1 rhyme played by the K ABC robot with one
     slip on purpose, a boy signed in: one 'k-abc' round, one answer a round (only the slipped round not ok, n in order), the end sends
     { level: 'u1-rhyme', score: first tries } once. With no sign-in nothing is sent. */
  for (const signed of [true, false]) {
    const calls = [], tag = signed ? 'signed in' : 'no sign-in', KA = require('./k-abc-unit1.js'); let gStart = 0, gUsed = 0, times = 0;
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    if (signed) await pg.addInitScript(s => sessionStorage.setItem('tl2-session', JSON.stringify(s)), BOY);
    await pg.route('**/*', async r => { const u = new URL(r.request().url());
      if (u.host === 'api.v2.test') { const b = JSON.parse(r.request().postData() || '{}'); calls.push(b);
        /* the real server's time rule (src/V2Money.js v2GameSave): the answers' time may not add up to more than the round has been open + 5 s */
        if (b.fn === 'v2GameStart') { gStart = Date.now(); gUsed = 0; }
        let res = b.fn === 'v2GameStart' ? { ok: true, id: 'gmadeup0006' } : { ok: false };
        if (b.fn === 'v2GameSave') { const ms = (b.args[3].answers || []).reduce((t, x) => t + (x.ms || 0), 0); if (gUsed + ms > Date.now() - gStart + 5000) { res = { ok: false, why: 'time' }; times++; } else { gUsed += ms; res = { ok: true, cents: 0, paid: [] }; } }
        return r.fulfill({ body: JSON.stringify({ ok: true, result: res }), contentType: 'application/json' }); }
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ path: f }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    try {
      await pg.goto('http://v2.test/k-abc/play.html?u=1&g=rhyme&fast=1'); await pg.waitForFunction(() => window.__abc && window.__abc.ready, null, { timeout: 60000 }); await pg.waitForTimeout(8000);   /* a boy looks at the start screen first: that time is not play */
      const res = await KA.play(pg, { wrong: true, limit: 180000 }); await pg.waitForTimeout(5000);
      const sent = calls.filter(c => c.fn === 'v2GameSave').reduce((a, c) => a.concat(c.args[3].answers || []), []);
      const end = calls.filter(c => c.fn === 'v2GameSave' && c.args[3].score != null).map(c => c.args[3]);
      const first = await pg.evaluate(() => window.__abc.firstTry), rounds = await pg.evaluate(() => window.__abc.rounds);
      if (!signed) { if (calls.length) out.fails.push('2.0 server pay (K ABC, ' + tag + '): sent ' + calls.map(c => c.fn).join(', ') + ' with no boy signed in'); else out.oks.push('2.0 server pay (K ABC, no sign-in): nothing sent'); }
      else if (!calls.some(c => c.fn === 'v2GameStart' && c.args[2] === 'k-abc' && c.args[0] === BOY.token)) out.fails.push('2.0 server pay (K ABC): rhyme opens a k-abc round (' + JSON.stringify(calls.map(c => c.fn)) + ')');
      else if (times) out.fails.push('2.0 server pay (K ABC): the server refused ' + times + ' saves for time (the answers claim more time than the round was open)');
      else if (sent.length !== rounds || sent.filter(x => !x.ok).length !== rounds - first || !(res.wrongs >= 1) || rounds - first < 1 || sent.some((x, i) => x.n !== i)) out.fails.push('2.0 server pay (K ABC): one answer a round, only the slipped round not ok (rounds ' + rounds + ', first tries ' + first + ', got ' + JSON.stringify(sent) + ')');
      else if (end.length !== 1 || end[0].level !== 'u1-rhyme' || end[0].score !== first) out.fails.push('2.0 server pay (K ABC): the end sends { level: u1-rhyme, score: ' + first + ' } once (got ' + JSON.stringify(end.map(e => ({ level: e.level, score: e.score }))) + ')');
      else out.oks.push('2.0 server pay (K ABC): rhyme, ' + sent.length + ' rounds sent to one k-abc round (' + (rounds - first) + ' slipped), end score ' + end[0].score);
      if (errs.length) out.fails.push('2.0 server pay (K ABC, ' + tag + '): page errors ' + errs.join(' | '));
    } catch (e) { out.fails.push('2.0 server pay (K ABC, ' + tag + '): ' + String(e).split('\n')[0].slice(0, 200)); }
    await ctx.close();
  }

  /* 5f (REV-FIX-KABC-RECEIPT MUST-1, MUST-2): every K ABC round he plays reaches the server, and nothing is sent for doing nothing.
     - Picture Train (u1 train counts its own rounds) at 1366, the K ABC robot with one slip: one answer a round, the right ones = his first
       tries = the end score.
     - Drum on d (u3 d-hunt: tap the drum only for a d picture, wait for the others) at 390 by touch on the drum, misses on purpose: he lets one
       d picture go by twice (a missed round), and taps the drum on one picture that is not d (a wrong move). Every drum round and the wrong tap
       is one answer; a picture he rightly let go by is not an answer (waiting is no move); the end score is the right answers sent, so the
       server's best rule (a best counts only answers it saw) takes it.
     - Drum on d, a boy who never touches the screen (390): no right answer is sent; each d picture he let go by is one not-ok answer. */
  for (const [w, h, play] of [[1366, 768, 'train'], [390, 844, 'drum'], [390, 844, 'idle']]) {
    const calls = [], tag = 'K ABC ' + play + ' ' + w, KA = require('./k-abc-unit1.js'); let gStart = 0, gUsed = 0, times = 0;
    const ctx = await browser.newContext(w === 390 ? { viewport: { width: w, height: h }, hasTouch: true, isMobile: true } : { viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(s => sessionStorage.setItem('tl2-session', JSON.stringify(s)), BOY);
    await pg.route('**/*', async r => { const u = new URL(r.request().url());
      if (u.host === 'api.v2.test') { const b = JSON.parse(r.request().postData() || '{}'); calls.push(b);
        if (b.fn === 'v2GameStart') { gStart = Date.now(); gUsed = 0; }
        let res = b.fn === 'v2GameStart' ? { ok: true, id: 'gmadeup0007' } : { ok: false };
        if (b.fn === 'v2GameSave') { const ms = (b.args[3].answers || []).reduce((t, x) => t + (x.ms || 0), 0); if (gUsed + ms > Date.now() - gStart + 5000) { res = { ok: false, why: 'time' }; times++; } else { gUsed += ms; res = { ok: true, cents: 0, paid: [] }; } }
        return r.fulfill({ body: JSON.stringify({ ok: true, result: res }), contentType: 'application/json' }); }
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ path: f }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    try {
      await pg.goto('http://v2.test/k-abc/play.html?u=' + (play === 'train' ? '1&g=train' : '3&g=d-hunt') + '&fast=1'); await pg.waitForFunction(() => window.__abc && window.__abc.ready, null, { timeout: 60000 });
      const said = () => pg.evaluate(() => window.__abc.said.map(x => (x.text || x) + ''));
      if (play === 'train') { const res = await KA.play(pg, { wrong: true, limit: 180000 }); if (!(res.wrongs >= 1)) throw new Error('the robot made no slip'); }
      else { await pg.tap('#play', { force: true }); const t0 = Date.now(); let idled = false, tapped = false, xy = null;
        while (Date.now() - t0 < 150000) { const s = await pg.evaluate(() => ({ name: window.__abc.name, rounds: window.__abc.rounds, next: window.__abc.nextScreen ? window.__abc.nextScreen() : null, last: window.__abc.said.map(x => (x.text || x) + '').pop() || '' }));
          if (s.name === 'end' || (play === 'idle' && s.rounds >= 4)) break;
          if (play === 'idle') { await pg.waitForTimeout(400); continue; }
          if (s.next && s.next.kind === 'tap' && s.next.x != null) { xy = { x: s.next.x, y: s.next.y };
            if (!idled && /^d[a-z]*$/.test(s.last)) { idled = true; await pg.waitForFunction(() => window.__abc.said.some(x => /Next time, tap the drum/.test(x.text || x)), null, { timeout: 30000 }); continue; }
            await pg.touchscreen.tap(s.next.x, s.next.y); await pg.waitForTimeout(1200); continue; }
          if (xy && !tapped && /^[a-ce-z][a-z]*$/.test(s.last)) { tapped = true; await pg.touchscreen.tap(xy.x, xy.y); await pg.waitForTimeout(1200); continue; }
          await pg.waitForTimeout(120); }
        if (play === 'drum' && !(idled && tapped)) throw new Error('the misses on purpose did not happen (let go by ' + idled + ', wrong tap ' + tapped + ')'); }
      await pg.waitForTimeout(6000);   /* the page sends answers 4 s after the last one */
      const sent = calls.filter(c => c.fn === 'v2GameSave').reduce((a, c) => a.concat(c.args[3].answers || []), []), okN = sent.filter(x => x.ok).length;
      const end = calls.filter(c => c.fn === 'v2GameSave' && c.args[3].score != null).map(c => c.args[3]), A = await pg.evaluate(() => ({ rounds: window.__abc.rounds, first: window.__abc.firstTry }));
      const waited = (await said()).filter(x => /^Good waiting!/.test(x)).length, fail = m => out.fails.push('2.0 server pay (' + tag + '): ' + m);
      if (times) fail('the server refused ' + times + ' saves for time');
      else if (sent.some((x, i) => x.n !== i)) fail('answers not numbered in order');
      else if (play === 'train' && (sent.length !== A.rounds || okN !== A.first || A.rounds - A.first < 1)) fail('one answer a round (' + A.rounds + ' rounds, ' + A.first + ' first try), got ' + sent.length + ' answers, ' + okN + ' right');
      else if (play === 'drum' && (sent.length !== A.rounds - waited || sent.length - okN < 2)) fail('every drum round and the wrong tap is one answer, a picture he rightly let go by is none (' + A.rounds + ' rounds, ' + waited + ' let go by), got ' + sent.length + ' answers, ' + (sent.length - okN) + ' not ok; said: ' + (await said()).filter(x => /^(Good waiting|Next time|.*Listen to the start)/.test(x)).join(' / '));
      else if (play === 'idle' && (okN !== 0 || sent.length < 1 || sent.length !== A.rounds - waited)) fail('a boy who never touches: no right answer, one not-ok answer for each d picture he let go by (' + A.rounds + ' rounds, ' + waited + ' waits), got ' + okN + ' right of ' + sent.length);
      else if (play !== 'idle' && (end.length !== 1 || end[0].score !== okN)) fail('the end score is the right answers sent (' + okN + '), once; got ' + JSON.stringify(end.map(e => e.score)));
      else out.oks.push('2.0 server pay (' + tag + '): ' + A.rounds + ' rounds, ' + waited + ' let go by, ' + sent.length + ' answers sent, ' + okN + ' right' + (end.length ? ', end score ' + end[0].score : ', no end yet'));
      if (errs.length) out.fails.push('2.0 server pay (' + tag + '): page errors ' + errs.join(' | '));
    } catch (e) { out.fails.push('2.0 server pay (' + tag + '): ' + String(e).split('\n')[0].slice(0, 200)); }
    await ctx.close();
  }

  /* 3 + 4: the Yard */
  { const calls = [];
    const { ctx, pg, errs } = await page(1366, 768, calls, (fn, a) => fn === 'v2GameStart' ? { ok: true, id: 'gmadeup0001' } : fn === 'v2GameSave' ? { ok: true, cents: 140, paid: [] } : { ok: false }, BOY);
    try {
      await pg.goto('http://v2.test/games/yard/index.html?lv=B1'); await pg.waitForFunction(() => window.__yard, null, { timeout: 60000 });
      const lad = await pg.evaluate(() => window.__yard.B.levels.length);
      for (let k = 0; k < 40; k++) {
        await pg.waitForFunction(() => { const s = window.__yard.state(); return !s.R || s.armed; }, null, { timeout: 90000 });
        const c = await pg.evaluate(() => { const s = window.__yard.state(); return s.R ? s.cur : null; }); if (!c) break;
        await pg.evaluate(v => window.__yard.send(v), B.judge(c.lv, c.i, '__').right);
      }
      await pg.waitForSelector('.yd-endcard', { timeout: 30000 });
      const card = await pg.textContent('.yd-endcard'), save = calls.find(c => c.fn === 'v2GameSave');
      if (!calls.find(c => c.fn === 'v2GameStart' && c.args[2] === 'yard')) out.fails.push('2.0 server pay (Yard): the run did not open a 2.0 server round');
      const R3 = save && save.args[3];
      if (!R3 || R3.id !== 'gmadeup0001' || R3.level !== 'B1' || R3.answers.length < 20 || R3.answers.some((x, i) => x.n !== i || typeof x.ok !== 'boolean' || typeof x.ms !== 'number') || !(R3.score > 0) || R3.answers.filter(x => x.ok).length < R3.score)
        out.fails.push('2.0 server pay (Yard): v2GameSave must carry the round, the level, the score and every answer as { n, ok, ms }: ' + JSON.stringify(R3).slice(0, 300));
      if (!/\$1\.40/.test(card) || /preview/i.test(card)) out.fails.push('2.0 server pay (Yard): the end card must show what the server paid ($1.40, no preview): ' + card.replace(/\s+/g, ' ').slice(0, 200));
      const race = await pg.evaluate(() => { window.__yard.start(null, true); return window.__yard.state().R.q.map(x => x.lv); });
      /* the launch levels: the Yard levels whose skill is the rung of a lesson on the launch list the site serves (lessons/LESSONS.json); the board
         serves 4 lessons (B1-4, E1-3, C1-2, J1-4), the release candidate main's 51 approved (COORD 2026-12-24: the same rule, read from the list) */
      const rungs = new Set((JSON.parse(fs.readFileSync(path.join(dist, 'lessons', 'LESSONS.json'), 'utf8')).lessons || []).map(l => l && l.rung).filter(Boolean));
      const launch = new Set(B.levels.filter(l => rungs.has(l.skill)).map(l => l.id));
      if (!rungs.size || !launch.size || launch.size === B.levels.length) out.fails.push('2.0 server pay (Yard): the launch list must name some, not all, Yard levels (' + rungs.size + ' rungs, ' + launch.size + ' of ' + B.levels.length + ' levels)');
      const off = race.filter(l => !launch.has(l));
      if (off.length) out.fails.push('2.0 server pay (Yard): with the launch list, the Gate Raising draws only launch levels (got ' + off.join(', ') + ')');
      if (errs.length) out.fails.push('2.0 server pay (Yard): page errors ' + errs.join(' | '));
      if (!out.fails.length) out.oks.push('2.0 server pay: lessons report first-try rights and misses (never the check) and show what the server paid; no sign-in stays a preview; a Yard run is a server round with every answer; the Gate Raising offers only the ' + lad + '-level bank\'s launch levels');
    } catch (e) { out.fails.push('2.0 server pay (Yard): ' + String(e).slice(0, 200)); }
    await ctx.close();
  }
  return out;
};
