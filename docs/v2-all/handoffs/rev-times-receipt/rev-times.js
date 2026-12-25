/* REV-TIMES-RECEIPT probe (Enterprise 2026-12-25): copy into v2/tests/ of exact 5219fab3d and run: RT_SHOTS=<dir> PK1W=1366|390 node v2/tests/rev-times.js. Adapted from v2/tests/play-k1.js. */
/* 2.0 TEST (v2/tests/, run by tests/run.js): A KINDERGARTEN BOY AND A GRADE 1 BOY, END TO END AT TODAY'S DOOR (FIX-PLAY-K1, MONDAY board 2026-12-24).
   Made-up people only, on the real school server code (server/runtime.js on a stand-in Firestore, server/fakefs.js); nothing real is touched.
   The 2.0 way (HoS 2026-12-20): a boy is signed up one at a time (v2bSignUp, by a made-up teacher) with his grade and his level on each ladder;
   nothing from 1.0. His two lessons are put on the approved list for this test only (the server's V2B_TEST_APPROVED setting, which it reads only on a
   SELFTEST_ book, and the same rows added to the page's lessons/LESSONS.json), because no K or Grade 1 lesson is approved yet.
   For each boy, at Chromebook size (1366x768) and phone size (390x844), through the screens only:
   - the Royal Gate: a wrong code is refused with a message; his own code brings him in;
   - Start opens his desk: one tile, his own grade's lesson (K: Level K Math, See how many; Grade 1: Add one-digit numbers), nothing from
     another grade; the other subjects are off;
   - the tile opens the lesson; he answers the whole lesson and its check with real taps (the stage robot from v2/tests/g2-math-pv.js);
   - passing the check opens the lesson's own game over it (K: K Numbers Peek; Grade 1: The Sky Bridges), at his rung; he plays it to its end
     card and comes back to the lesson;
   - the server paid him (v2Money: lesson pay, set only by the server) and saved the lesson as done (v2bMyDay moves him to his next lesson);
     the game's result is saved (v2GameSave);
   - Bye (Sign out) returns to the Royal Gate's code screen;
   - no page errors; nothing wider than the screen.
   Pictures: tests/out/v2-times-*.png. Run alone: node v2/tests/play-k1.js (PK1ONLY=K or G1, PK1W=1366 or 390). Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), vm = require('vm'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), S = path.join(R, 'server') + '/';
const { fake } = require(S + 'fakefs.js'), { FsServer } = require(S + 'fsstore.js'), { createRuntime } = require(S + 'runtime.js');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary' };

module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = m => out.fails.push('REV-TIMES-RECEIPT: ' + m), ok = m => out.oks.push('REV-TIMES-RECEIPT: ' + m);
  /* ---------- the stand-in school: a made-up teacher signs up two made-up boys ---------- */
  const probe = createRuntime({ store: { books: {}, props: {} } }), ev = x => vm.runInContext(x, probe.ctx), H = (s, c) => ev('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')');
  const LADDER = JSON.parse(ev('JSON.stringify(V2_LADDER)')), HALF = halfMap();
  const BOYS = [
    { tag: 'T1', first: 'Tuvia', grade: 3, code: '7411', page: 'g3-math/times1', id: 'g3-math-times1', title: 'Times 0, 1, 2, 5 and 10', levels: { MATH: '/g3-math/times1.html', WORDS: 'none', GRAMMAR: 'none', READING: 'none' }, deskRe: /Times 0, 1, 2, 5/ },
    { tag: 'T3', first: 'Tzvi', grade: 3, code: '7412', page: 'g3-math/times3', id: 'g3-math-times3', title: 'Times 7, 8 and 9', levels: { MATH: '/g3-math/times3.html', WORDS: 'none', GRAMMAR: 'none', READING: 'none' }, deskRe: /Times 7, 8/ }]
    .filter(b => !process.env.PK1ONLY || process.env.PK1ONLY.split(',').includes(b.tag));   /* PK1ONLY=K,G1,C (C: the 1.0 K boy's castle) */
  BOYS.forEach(b => { const h = HALF[b.page]; b.game = h && h.game; b.gameName = h && h.name; b.gameRung = h && h.skill; });
  const SIZES = process.env.PK1W ? [+process.env.PK1W] : [1366, 390];
  const KIDS = [];   /* one made-up boy per grade and screen size, so each starts fresh (his own code: 73<size 1|2><grade 1|2>) */
  SIZES.forEach((W, si) => BOYS.forEach((b, bi) => KIDS.push(Object.assign({}, b, { W, code: '74' + (si + 1) + (bi + 1), first: b.first + (si ? 'i' : '') }))));
  const APPROVED = BOYS.map(b => ({ id: b.id, title: b.title, subject: 'MATH', page: b.page + '.html', rung: '/' + b.page + '.html', game: b.game, gameRung: b.gameRung, approvedBy: 'TEST ONLY (made-up)', approvedAt: '2026-12-24' }));
  const ROWS = BOYS.map(b => ({ id: b.id, title: b.title, skill: 'I can', subject: 'Math', grade: b.grade, page: b.page + '.html', rung: b.rung, game: b.game, approvedBy: 'TEST ONLY (made-up)', approvedAt: '2026-12-24' }));
  const db = fake(0), MAIN = 'SELFTEST_900412', props = { SCHOOL_STAGING_DATABASE_ID: MAIN }, OFF = true;   /* REV-TIMES-RECEIPT: the real approved list (LESSONS.json), money off (no V2B_TEST_MONEY) */
  let srv = new FsServer(db, { ns: MAIN, props, preload: true });
  const per = n => (/Log/i.test(n) ? 400 : 20);
  const seed = async (book, tabs) => { await srv.bookRef(book).set({ tabs: Object.keys(tabs) });
    for (const [n, rows] of Object.entries(tabs)) { const p = per(n); await srv.tabRef(book, n).set({ ver: 1, nRows: rows.length, per: p, shift: 0, incFrom: 1, text: {} });
      for (let c = 0; c * p < rows.length; c++) await srv.tabRef(book, n).collection('chunks').doc('c' + c).set({ rows: JSON.stringify(rows.slice(c * p, (c + 1) * p)) }); } };
  await seed(MAIN, {
    MS_Roster: [['student_id', 'name', 'math_range', 'read_range', 'writ_range', 'code_salt', 'code_hash', 'active', 'note'],
      ['TESTV2K1', 'Made-up Kinder One', '', '', '', 'k1salt', H('k1salt', '7351'), true, 'grade K']],   /* a 1.0 K boy: the Royal Gate still sends him to the K-1 castle */
    MS_Staff: [['id', 'name', 'salt', 'hash', 'active', 'role'], ['TT1', 'Made-up Teacher', 's1', H('s1', '4321'), true, 'teacher']],
    MS_Parents: [['parent_id', 'name', 'code_salt', 'code_hash', 'sids', 'school_id', 'active', 'email', 'phone', 'created', 'last_in', 'title']],
    MS_Classes: [['id', 'staff_id', 'staff_name', 'name', 'subject', 'sids', 'created', 'active']],
    MS_State: [['student_id', 'state_json', 'updated_at', 'version']] });
  const run = (fn, ...a) => srv.run(fn, a), calls = [], RX = []; let pace = Promise.resolve(), paceAt = 0;
  const T = (await run('msSignInCode', '4321')).result;
  if (!T || !T.token) { bad('the made-up teacher could not sign in'); return out; }
  for (const b of KIDS) { const r = await run('v2bSignUp', T.token, { first: b.first, lastInitial: 'M', grade: b.grade, code: b.code, levels: b.levels });
    if (r.error || !r.result || !r.result.id) { bad(b.tag + ' sign-up refused: ' + (r.error || JSON.stringify(r.result))); return out; } b.sid = r.result.id; }
  props.V2B_TEST_BOYS = KIDS.map(k => k.sid).join(','); srv = new FsServer(db, { ns: MAIN, props, preload: true });

  /* ---------- the built site, with his lessons on its list ---------- */
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2times-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist, V2_API_URL: 'http://api.test/' }), stdio: 'pipe' }); }
  catch (e) { bad('build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  
  const shots = process.env.RT_SHOTS || path.join(R, 'tests', 'out'); fs.mkdirSync(shots, { recursive: true });
  const RB = fs.readFileSync(path.join(__dirname, 'g2-math-pv.js'), 'utf8').split('\n'), a0 = RB.findIndex(l => l.includes("let last = '', same = 0")), a1 = RB.findIndex((l, i) => i > a0 && l.startsWith('    const end = await pg.evaluate'));
  if (a0 < 0 || a1 < 0) { bad('the stage robot in v2/tests/g2-math-pv.js moved (its answer loop markers are gone); update this test'); return out; }
  const AF = (async () => {}).constructor, robot = new AF('pg', 'page', 'w', 'h', 'miss', 'bad', 'out', 'long', RB.slice(a0, a1).join('\n') + '\nreturn { wide };');

  async function open(w, h) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 500 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await ctx.route('**/*', async r => { const u = new URL(r.request().url());
      if (u.host === 'api.test') { let res; try { const b = JSON.parse(r.request().postData() || '{}'); calls.push(b.fn);
          /* a boy's pace at the server: the server pays only answers at least 1.5 s apart in a lesson (0.65 s in a game; src/V2Money.js), so his
             answers reach it in order and spaced like a real boy's (the robot itself waits before each move, so each answer takes him 0.45 s or more) */
          const gap = { v2LessonSave: 1600, v2GameSave: 700 }[b.fn]; if (gap) { const go = pace.then(() => new Promise(ok => setTimeout(ok, Math.max(0, gap - (Date.now() - paceAt))))); pace = go.then(() => { paceAt = Date.now(); }); await go; paceAt = Date.now(); }
          const x = await run(b.fn, ...(b.args || [])); res = x.error ? { ok: false, error: x.error } : { ok: true, result: x.result }; if (/^v2(Lesson|Game)(Start|Save)$/.test(b.fn)) RX.push(b.fn + ' ' + JSON.stringify(res).slice(0, 160)); if (process.env.PK1DBG && /^v2(Lesson|Game)/.test(b.fn)) console.log('DBG', b.fn, JSON.stringify(b.args).slice(0, 300), '=>', JSON.stringify(res).slice(0, 300)); } catch (e) { res = { ok: false, error: String(e.message || e) }; }
        return r.fulfill({ contentType: 'application/json', body: JSON.stringify(res) }); }
      if (u.host === 'v2.test') { let p = decodeURIComponent(u.pathname); if (p.endsWith('/')) p += 'index.html'; const f = path.join(dist, p.slice(1));
        if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await pg.goto('http://v2.test/'); await pg.waitForTimeout(1500);
    return { ctx, pg, errs };
  }
  const typeCode = async (pg, c) => { for (const k of c) { await pg.keyboard.press(k); await pg.waitForTimeout(150); } };
  const tap = async (pg, re) => pg.evaluate(re => { const x = [...document.querySelectorAll('button,[role=button]')].find(x => new RegExp(re).test(x.innerText) && x.offsetParent); if (x) { x.click(); return true; } return false; }, re);

  /* a 1.0 Kindergarten boy (signed in with his 1.0 code): the K-1 castle, not the big palace; its Sign out returns to the gate */
  if (false) for (const W of SIZES) {
    const tag = '1.0 K boy ' + W; let w; try {
      w = await open(W, W < 500 ? 844 : 768); const pg = w.pg; await typeCode(pg, '7351');
      const c = await pg.waitForSelector('.k1 .k1-castle', { timeout: 30000 }).then(() => true, () => false);
      await pg.waitForTimeout(2500); await pg.screenshot({ path: path.join(shots, `v2-times-castle-${W}.png`) });
      const v = await pg.evaluate(() => ({ home: !document.querySelector('#home').hidden, wide: document.documentElement.scrollWidth > innerWidth + 1, bite: /\bbites?\b/i.test(document.body.innerText) }));
      if (!c) bad(tag + ': he did not reach the K-1 castle'); else if (v.home) bad(tag + ': the big palace shows with his castle'); else ok(tag + ': reaches the K-1 castle (not the big palace)');
      if (v.wide) bad(tag + ': the castle scrolls sideways'); if (v.bite) bad(tag + ': the word "bite" shows');
      await pg.locator('[data-k1="out"]:visible').first().click({ timeout: 8000 }).catch(() => {});
      const gate = await pg.waitForFunction(() => !document.querySelector('#signin-ui').hidden && !document.querySelector('.k1'), null, { timeout: 10000 }).then(() => true, () => false);
      if (!gate) bad(tag + ': Sign out in the castle did not return to the code screen'); else ok(tag + ': castle Sign out returns to the code screen');
      if (w.errs.length) bad(tag + ': page errors: ' + w.errs.slice(0, 2).join(' | '));
    } catch (e) { bad(tag + ': crashed: ' + String(e).slice(0, 240)); } finally { try { if (w) await w.ctx.close(); } catch (x) {} }
  }

  for (const b of KIDS) { const W = b.W;
    const Hh = W < 500 ? 844 : 768, tag = b.tag + ' ' + W, shot = n => path.join(shots, `v2-times-${b.tag.toLowerCase()}-${W}-${n}.png`);
    let w; try {
      w = await open(W, Hh); const pg = w.pg;
      /* the Royal Gate: a wrong code is refused, then his own code */
      await typeCode(pg, '9999'); const said = await pg.waitForFunction(() => /didn't work/.test((document.querySelector('#say,.say,[aria-live]') || document.body).innerText), null, { timeout: 10000 }).then(() => true, () => false);
      if (!said) bad(tag + ': a wrong code shows no "didn\'t work" message');
      await pg.waitForTimeout(1200); await typeCode(pg, b.code);
      const inside = await pg.waitForFunction(() => document.body.classList.contains('atdoors') || !document.querySelector('#home').hidden, null, { timeout: 25000 }).then(() => true, () => false);
      if (!inside) { bad(tag + ': his code did not bring him in'); await pg.screenshot({ path: shot('stuck-gate') }); continue; }
      await pg.waitForTimeout(2500); await pg.screenshot({ path: shot('1-home') });
      /* Start: his desk */
      let desk = null; for (let i = 0; i < 3 && !desk; i++) { await pg.locator('button[data-go="@today"]:visible', { hasText: /^\s*Start\s*$/ }).first().click({ timeout: 10000 }).catch(() => {}); desk = await pg.waitForSelector('.dktile, .dknone', { timeout: 10000 }).catch(() => null); }
      if (!desk) { bad(tag + ': Start did not open his desk'); await pg.screenshot({ path: shot('stuck-start') }); continue; }
      await pg.waitForTimeout(600); await pg.screenshot({ path: shot('2-desk') });
      const dk = await pg.evaluate(() => ({ tiles: [...document.querySelectorAll('.dktile')].map(x => x.innerText.replace(/\s+/g, ' ')), lines: [...document.querySelectorAll('.dklines p')].map(x => x.innerText), wide: document.documentElement.scrollWidth > innerWidth + 1 }));
      if (dk.tiles.length !== 1 || !b.deskRe.test(dk.tiles[0])) bad(tag + ': his desk should show one tile, his own lesson "' + b.title + '" (saw ' + JSON.stringify(dk.tiles) + ')');
      else ok(tag + ': desk shows only his own lesson: ' + dk.tiles[0]);
      if (dk.wide) bad(tag + ': the desk scrolls sideways');
      /* his lesson, answered with real taps; its game opens over it */
      await pg.click('.dktile'); const fe = await pg.waitForSelector('.lplay iframe', { timeout: 15000 }).catch(() => null);
      if (!fe) { bad(tag + ': his tile did not open the lesson'); continue; }
      const fr = await fe.contentFrame(); await fr.waitForFunction(() => window.PV && document.querySelector('#next'), null, { timeout: 30000 }).catch(() => {});
      if (!fr.url().includes(b.page)) bad(tag + ': the tile opened ' + fr.url() + ', not ' + b.page);
      const pgF = new Proxy(fr, { get: (t, p) => p === 'screenshot' ? (o => pg.screenshot(o)) : p === 'evaluate' ? (async (...a) => { await fr.waitForTimeout(450); return t.evaluate(...a); }) : (typeof t[p] === 'function' ? t[p].bind(t) : t[p]) });   /* a boy reads before he taps: 0.45 s a look */
      const rbad = [], gameFrame = () => pg.frames().find(f => f !== fr && (/\/games\/|\/k-numbers\//.test(f.url())));
      const played = robot(pgF, b.page, W, Hh, W < 500, m => rbad.push(m), { picks: [] }, new Set()).then(() => 'ended', e => 'stopped: ' + String(e.message).split('\n')[0]);
      let gfr = null, how = null; for (let i = 0; i < 600 && !gfr; i++) { gfr = gameFrame(); if (!gfr) how = await Promise.race([played, pg.waitForTimeout(1000).then(() => null)]); if (how && !gfr) { await pg.waitForTimeout(3000); gfr = gameFrame(); break; } }
      if (rbad.length) bad(tag + ': the lesson robot: ' + rbad.slice(0, 3).join(' | '));
      await pg.screenshot({ path: shot('3-lesson-end') });
      if (!gfr) { bad(tag + ': passing the check did not open the game (' + (how || 'timeout') + ')'); continue; }
      ok(tag + ': lesson answered with taps; its game opened: ' + gfr.url().replace(/^.*v2\.test/, ''));
      await pg.waitForTimeout(2500); await pg.screenshot({ path: shot('4-game') });
      /* the game, played to its end card with right answers; then back to the lesson */
      const c0 = calls.length, t0 = Date.now(), endOk = await playRun(gfr, pg, shot).catch(e => 'crashed: ' + String(e.message).split('\n')[0]);
      if (endOk !== true) { bad(tag + ': the game did not play to its end: ' + endOk); await pg.screenshot({ path: shot('stuck-game') }); continue; }
      ok(tag + ': ' + b.gameName + ' played to its end card in ' + Math.round((Date.now() - t0) / 1000) + ' s');
      const back = await pg.waitForFunction(() => !document.querySelector('.half-game'), null, { timeout: 20000 }).then(() => true, () => false);
      if (!back) { bad(tag + ': the game did not hand back to the lesson'); await pg.screenshot({ path: shot('stuck-back') }); continue; }
      await pg.waitForTimeout(1500); await pg.screenshot({ path: shot('5-lesson-done') });
      /* the server: paid by the server, lesson saved as done, game result saved */
      for (let i = 0; i < 20 && !calls.includes('v2bFinished'); i++) await pg.waitForTimeout(500);
      const tk = (await run('msSignInCode', b.code, 'v2')).result, money = (await run('v2Money', tk.token)).result, day = (await run('v2bMyDay', tk.token)).result;
      const m = (day.subjects || []).find(x => x.key === 'MATH') || {};
      if (!calls.includes('v2bFinished')) bad(tag + ': finishing the lesson never told the server (no v2bFinished)');
      else if (m.lesson && m.lesson.id === b.id) bad(tag + ': after he finished, his day still gives the same lesson');
      else ok(tag + ': the server saved the lesson as done; his Math now says: ' + (m.lesson ? m.lesson.title : m.note));
      if (OFF) { if (!calls.slice(0).includes('v2LessonSave')) bad(tag + ': money off: the server never received his lesson (no v2LessonSave)'); else if (!money || money.balance !== 0) bad(tag + ': money off, but he was paid (balance ' + JSON.stringify(money && money.balance) + ')'); else ok(tag + ': money off: his lesson was received (v2LessonSave) and nothing paid');
        const jar = await fr.evaluate(() => { const j = document.querySelector('#st-jar'); return !!(j && j.offsetParent); }).catch(() => 'gone'); if (jar === true) bad(tag + ': money off, but the jar shows in his lesson'); else ok(tag + ': money off: no jar in his lesson'); }
      else if (!money || !(money.balance > 0)) bad(tag + ': the server paid him nothing for the lesson (balance ' + JSON.stringify(money && money.balance) + ')');
      else ok(tag + ': the server paid him: $' + (money.balance / 100).toFixed(2) + ' in his 2.0 jar');
      const gs = calls.slice(c0).includes('v2GameSave');
      if (b.game === 'k-numbers') ok(tag + ': NOTE (gap, not a fail here): the K Numbers games keep his stars only on this computer and pay nothing (no v2GameStart/v2GameSave; k-numbers/kit.js does not load stage/server.js)' + (gs ? ' (but a save was seen)' : ''));
      else if (!gs) bad(tag + ': ' + b.gameName + ' never sent his round to the server (no v2GameSave)'); else ok(tag + ': ' + b.gameName + ' sent his round to the server (v2GameSave)');
      /* close the lesson, the desk says Done; Home; Bye returns to the Royal Gate */
      const bk = pg.locator('button:visible', { hasText: /^\s*Back to Math\s*$/ }).first();   /* the player's "You did it!" card over the lesson */
      if (await bk.count()) await bk.click({ timeout: 5000 }); else { bad(tag + ': no "Back to Math" after the lesson'); await pg.locator('.lplay .lclose').first().click({ timeout: 5000, force: true }).catch(() => {}); }
      await pg.waitForTimeout(1200); await pg.screenshot({ path: shot('6-desk-after') });
      const after = await pg.evaluate(() => [...document.querySelectorAll('.dktile')].map(x => x.innerText.replace(/\s+/g, ' ')));
      if (!after.some(x => /Done/.test(x)) && !after.every(x => !b.deskRe.test(x))) bad(tag + ': back on his desk the lesson does not show Done: ' + JSON.stringify(after));
      await pg.locator('.page .home:visible').first().click({ timeout: 5000 }).catch(() => {}); await pg.waitForTimeout(1500);
      await pg.locator('#out:visible').first().click({ timeout: 8000 }).catch(e => bad(tag + ': no Sign out button: ' + String(e.message).split('\n')[0]));
      const gate = await pg.waitForFunction(() => !document.querySelector('#signin-ui').hidden && document.querySelector('#home').hidden, null, { timeout: 10000 }).then(() => true, () => false);
      await pg.waitForTimeout(1500); await pg.screenshot({ path: shot('7-bye') });
      if (!gate) bad(tag + ': Sign out did not return to the code screen'); else ok(tag + ': Sign out returns to the Royal Gate code screen');
      /* RE-SIGN-IN: a fresh page (new context, nothing kept in the browser), his code again: his saved progress */
      await w.ctx.close(); w = await open(W, Hh); const p2 = w.pg; await typeCode(p2, b.code);
      const in2 = await p2.waitForFunction(() => document.body.classList.contains('atdoors') || !document.querySelector('#home').hidden, null, { timeout: 25000 }).then(() => true, () => false);
      if (!in2) bad(tag + ': re-sign-in: his code did not bring him back in'); else {
        let d2 = null; for (let i = 0; i < 3 && !d2; i++) { await p2.locator('button[data-go="@today"]:visible', { hasText: /^\s*Start\s*$/ }).first().click({ timeout: 10000 }).catch(() => {}); d2 = await p2.waitForSelector('.dktile, .dknone', { timeout: 10000 }).catch(() => null); }
        await p2.waitForTimeout(800); await p2.screenshot({ path: shot('8-resignin-desk') });
        const t2 = await p2.evaluate(() => [...document.querySelectorAll('.dktile, .dknone')].map(x => x.innerText.replace(/\s+/g, ' ')));
        const day2 = (await run('v2bMyDay', (await run('msSignInCode', b.code, 'v2')).result.token)).result, m2 = (day2.subjects || []).find(x => x.key === 'MATH') || {};
        if (t2.some(x => b.deskRe.test(x) && !/Done/.test(x))) bad(tag + ': re-sign-in: his desk offers the same lesson again as new: ' + JSON.stringify(t2));
        else ok(tag + ': re-sign-in on a fresh page: desk ' + JSON.stringify(t2) + '; server Math: ' + (m2.lesson ? m2.lesson.id : m2.note));
      }
      const wide = await w.pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1); if (wide) bad(tag + ': the desk scrolls sideways after re-sign-in');
      if (w.errs.length) bad(tag + ': page errors: ' + w.errs.slice(0, 2).join(' | '));
    } catch (e) { bad(tag + ': crashed: ' + String(e).slice(0, 240)); }
    finally { try { if (w) await w.ctx.close(); } catch (x) {} }
  }
  out.calls = [...new Set(calls)]; out.rx = RX;
  fs.rmSync(dist, { recursive: true, force: true });
  return out;
};
/* The Downhill Run (games/focus-cart/index.html, run.js): Go, then hold the gas (ArrowUp) and, at each gate, TAP its right answer at the bottom
   (a real click on #lanes span: run.js steers there); until the end card (window.__runEnd), then a real click on "Back to the lesson" */
async function playRun(fr, pg, shot) {
  await fr.waitForSelector('#go', { timeout: 60000 }); await fr.click('#go'); const t0 = Date.now(), seen = new Set(); let shotAt = 0, taps = 0;
  await pg.keyboard.down('ArrowUp');
  while (Date.now() - t0 < 360000) {
    const st = await fr.evaluate(() => { const r = window.__run; if (window.__runEnd) return { end: window.__runEnd }; if (!r || !r.R) return { wait: 1 };
      const g = r.R.G.list.find(x => x.q && !x.done), ls = document.getElementById('lanes'); return { open: r.G.open && ls.className !== 'hide', i: g && g.i, k: g ? g.q.items.findIndex(x => x.right) : -1 }; }).catch(() => ({ gone: 1 }));
    if (st.gone) return 'the game page went away before its end card';
    if (st.end) break;
    if (st.open && st.k >= 0 && !seen.has(st.i)) { seen.add(st.i); await fr.click('#lanes span[data-k="' + st.k + '"]').catch(() => {}); taps++; if (!shotAt++) await pg.screenshot({ path: shot('4b-gate') }); }
    await pg.waitForTimeout(120);
  }
  await pg.keyboard.up('ArrowUp');
  const end = await fr.evaluate(() => window.__runEnd).catch(() => null);
  if (!end) return 'no end card after 6 minutes (' + taps + ' taps)';
  await pg.waitForTimeout(1500); await pg.screenshot({ path: shot('4c-end-card') });
  console.log('RUN END', JSON.stringify(end), 'taps', taps, 'secs', Math.round((Date.now() - t0) / 1000));
  for (let i = 0; i < 40; i++) { const d = await fr.$('#done'); if (d && await d.isVisible()) { await d.click(); return true; } const nx = await fr.$('button:has-text("Next"):visible'); if (nx) await nx.click().catch(() => {}); await pg.waitForTimeout(500); }
  return 'no "Back to the lesson" on the end card';
}
/* K Numbers Peek (v2/app/k-numbers/peek.html): each round, as many apples into the basket as were under the towel, then Check; the end saves his
   stars and hands back by itself (kit.js NK.save, 6 s) */
async function playPeek(fr) {
  const until = (f, t) => fr.waitForFunction(f, null, { timeout: t || 60000, polling: 50 });
  await fr.waitForSelector('#play', { timeout: 20000 }); await fr.click('#play', { force: true });
  for (let r = 0; r < 14; r++) {
    await until(() => window.PEEK && (PEEK.phase === 'answer' || PEEK.phase === 'done'), 90000);
    if (await fr.evaluate(() => PEEK.phase === 'done')) break;
    const t = await fr.evaluate(() => PEEK.target), n0 = await fr.evaluate(() => PEEK.basket || 0);
    for (let i = n0; i < t; i++) { await fr.click('#crate .pa >> nth=0', { force: true }); await fr.waitForTimeout(60); }
    await fr.click('#check', { force: true }); await fr.waitForFunction(() => PEEK.phase !== 'answer', null, { timeout: 30000 });
  }
  const st = await fr.evaluate(() => ({ phase: PEEK.phase, stars: PEEK.stars })).catch(() => ({ phase: 'gone' }));
  return st.phase === 'done' && st.stars >= 2 ? true : 'Peek ended at ' + JSON.stringify(st);
}
/* The Sky Bridges (games/sky-bridges/game.js, window.__sky): each beam, the right answer (the bank's own judge), until the road's payoff;
   Next, then "Back to the lesson" (a real click on the end card) */
async function playSky(fr, pg) {
  await fr.waitForFunction(() => window.__sky, null, { timeout: 90000 });
  for (let k = 0; k < 400; k++) {
    const s = await fr.evaluate(() => { const s = window.__sky.state(); return { R: !!s.R, armed: s.armed }; });
    if (!s.R) break;
    if (!s.armed) { await fr.waitForTimeout(250); continue; }
    await fr.evaluate(() => { const s = window.__sky.state(), B = window.__sky.B; for (let v = 0; v <= 400; v++) if (B.judge(s.cur.lv, s.cur.i, String(v)).ok) return window.__sky.answer(v); return false; });
    await fr.waitForFunction(q => { const s = window.__sky.state(); return !s.R || !s.armed || s.seq !== q; }, await fr.evaluate(() => window.__sky.state().seq), { timeout: 30000 }).catch(() => {});
  }
  for (let i = 0; i < 40; i++) {
    const go = await fr.$('#go'); const txt = go ? await go.innerText() : '';
    if (/Back to the lesson/.test(txt)) { await pg.screenshot({ path: path.join(R, 'tests', 'out', 'v2-times-g1-end-card.png') }).catch(() => {}); await go.click(); return true; }
    const nx = await fr.$('button:has-text("Next"):visible'); if (nx) await nx.click().catch(() => {});
    await fr.waitForTimeout(500);
  }
  return 'no "Back to the lesson" end card';
}
function halfMap() { const w = { location: { pathname: '/' } }; new Function('window', 'location', fs.readFileSync(path.join(R, 'v2', 'app', 'games', 'half.js'), 'utf8'))(w, w.location); return (w.HALF && w.HALF.map) || {}; }
if (require.main === module) (async () => { const b = await require('playwright').chromium.launch(); const r = await module.exports(b); await b.close();
  console.log(r.oks.map(x => 'ok   ' + x).concat(r.fails.map(x => 'FAIL ' + x)).join('\n') + '\ncalls: ' + (r.calls || []).join(' ') + '\nRX:\n' + [...new Set((r.rx || []).map(x => x.replace(/"(id|token)":"[^"]*"/g, '"$1":"…"')))].join('\n') + '\nFAILS ' + r.fails.length); process.exit(r.fails.length ? 1 : 0); })();
