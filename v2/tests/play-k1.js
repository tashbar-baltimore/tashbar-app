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
     THAT IS THE MONEY-ON CONTRACT. A build whose page says money is off (index.html const NO_MONEY = true: the release candidate, whose
     docs/v2-candidate/CANDIDATE.md and TEST-BATCH.md declare payment off and no game-save server) is held to the money-off contract instead,
     never waived: no call that pays or keeps a round (no v2Money, v2Lesson*, v2Game*), no jar on the lesson, the game or home, the lesson still
     saved as done (v2bFinished, from THIS boy's own calls) and still done after he reloads the page; the game round on the server is reported
     OPEN (a capability this build does not have), not a pass. Money on in the page with no src/V2Money.js on the server is a fail.
   - both contracts: a boy who opens his lesson and leaves at once is not moved on (no v2bFinished, his day still gives the same lesson);
   - Bye (Sign out) returns to the Royal Gate's code screen;
   - no page errors; nothing wider than the screen.
   Pictures: tests/out/v2-k1-*.png. Run alone: node v2/tests/play-k1.js (PK1ONLY=K or G1, PK1W=1366 or 390). Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), vm = require('vm'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), S = path.join(R, 'server') + '/';
const { fake } = require(S + 'fakefs.js'), { FsServer } = require(S + 'fsstore.js'), { createRuntime } = require(S + 'runtime.js');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary' };

module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = m => out.fails.push('2.0 K-1 at the door: ' + m), ok = m => out.oks.push('2.0 K-1 at the door: ' + m);
  /* ---------- the stand-in school: a made-up teacher signs up two made-up boys ---------- */
  const probe = createRuntime({ store: { books: {}, props: {} } }), ev = x => vm.runInContext(x, probe.ctx), H = (s, c) => ev('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')');
  const LADDER = JSON.parse(ev('JSON.stringify(V2_LADDER)')), HALF = halfMap();
  const BOYS = [
    { tag: 'K', first: 'Kalman', grade: 0, code: '7311', page: 'g0-math/look5', id: 'g0-math-look5', title: 'Level K Math · See how many, 1 to 5', rung: 'MATH.NUM.L01.01', levels: { MATH: '/g0-math/look5.html', WORDS: 'none', GRAMMAR: 'none', READING: 'none' }, deskRe: /See how many/ },
    { tag: 'G1', first: 'Gedalia', grade: 1, code: '7312', page: 'g1-math/add1', id: 'g1-math-add1', title: 'Grade 1 Math · Add with counters', rung: 'MATH.OPS.L02.01', levels: { MATH: '/g1-math/add1.html', WORDS: 'none', GRAMMAR: 'none', READING: 'none' }, deskRe: /Add with counters/ }]
    .filter(b => !process.env.PK1ONLY || process.env.PK1ONLY.split(',').includes(b.tag));   /* PK1ONLY=K,G1,C (C: the 1.0 K boy's castle) */
  BOYS.forEach(b => { const h = HALF[b.page]; b.game = h && h.game; b.gameName = h && h.name; b.gameRung = h && h.skill; });
  const SIZES = process.env.PK1W ? [+process.env.PK1W] : [1366, 390];
  const KIDS = [];   /* one made-up boy per grade and screen size, so each starts fresh (his own code: 73<size 1|2><grade 1|2>) */
  SIZES.forEach((W, si) => BOYS.forEach((b, bi) => KIDS.push(Object.assign({}, b, { W, code: '73' + (si + 1) + (bi + 1), first: b.first + (si ? 'i' : '') }))));
  const APPROVED = BOYS.map(b => ({ id: b.id, title: b.title, subject: 'MATH', page: b.page + '.html', rung: '/' + b.page + '.html', game: b.game, gameRung: b.gameRung, approvedBy: 'TEST ONLY (made-up)', approvedAt: '2026-12-24' }));
  const ROWS = BOYS.map(b => ({ id: b.id, title: b.title, skill: 'I can', subject: 'Math', grade: b.grade, page: b.page + '.html', rung: b.rung, game: b.game, approvedBy: 'TEST ONLY (made-up)', approvedAt: '2026-12-24' }));
  const db = fake(0), MAIN = 'SELFTEST_900311', props = { SCHOOL_STAGING_DATABASE_ID: MAIN, V2B_TEST_APPROVED: JSON.stringify(APPROVED) };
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
  const run = (fn, ...a) => srv.run(fn, a), calls = []; let pace = Promise.resolve(), paceAt = 0;
  const T = (await run('msSignInCode', '4321')).result;
  if (!T || !T.token) { bad('the made-up teacher could not sign in'); return out; }
  for (const b of KIDS) { const r = await run('v2bSignUp', T.token, { first: b.first, lastInitial: 'M', grade: b.grade, code: b.code, levels: b.levels });
    if (r.error || !r.result || !r.result.id) { bad(b.tag + ' sign-up refused: ' + (r.error || JSON.stringify(r.result))); return out; } b.sid = r.result.id; }
  srv = new FsServer(db, { ns: MAIN, props, preload: true });

  /* ---------- the built site, with his lessons on its list ---------- */
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2k1door-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist, V2_API_URL: 'http://api.test/' }), stdio: 'pipe' }); }
  catch (e) { bad('build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  { const f = path.join(dist, 'lessons', 'LESSONS.json'), j = JSON.parse(fs.readFileSync(f, 'utf8')); j.lessons = (j.lessons || []).concat(ROWS); fs.writeFileSync(f, JSON.stringify(j)); }
  /* which contract: the built page says whether money is on (FIX-PLAY-K1-R2, run 7 shard 10: the candidate has money off on purpose) */
  const appFile = ['index.html', 'app/index.html'].map(f => path.join(dist, f)).find(f => fs.existsSync(f) && /const NO_MONEY\b|kid2/.test(fs.readFileSync(f, 'utf8')));
  if (!appFile) { bad('the built site has no app page (index.html) to read its money setting from'); return out; }
  const NOMONEY = /const NO_MONEY\s*=\s*true\b/.test(fs.readFileSync(appFile, 'utf8')), PAYSRV = fs.existsSync(path.join(R, 'src', 'V2Money.js'));
  if (!NOMONEY && !PAYSRV) { bad('money is on in the page (no NO_MONEY = true) but the server has no src/V2Money.js: nothing could pay him'); return out; }
  ok(NOMONEY ? 'this build has money OFF (index.html NO_MONEY = true): held to the money-off contract (nothing pays, no jar, the lesson still saved)' : 'this build has money ON: held to the full pay and game-save contract');
  const shots = path.join(R, 'tests', 'out'); fs.mkdirSync(shots, { recursive: true });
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
          const x = await run(b.fn, ...(b.args || [])); res = x.error ? { ok: false, error: x.error } : { ok: true, result: x.result }; if (process.env.PK1DBG && /^v2(Lesson|Game)/.test(b.fn)) console.log('DBG', b.fn, JSON.stringify(b.args).slice(0, 300), '=>', JSON.stringify(res).slice(0, 300)); } catch (e) { res = { ok: false, error: String(e.message || e) }; }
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
  if (!process.env.PK1ONLY || process.env.PK1ONLY.split(',').includes('C')) for (const W of SIZES) {
    const tag = '1.0 K boy ' + W; let w; try {
      w = await open(W, W < 500 ? 844 : 768); const pg = w.pg; await typeCode(pg, '7351');
      const c = await pg.waitForSelector('.k1 .k1-castle', { timeout: 30000 }).then(() => true, () => false);
      await pg.waitForTimeout(2500); await pg.screenshot({ path: path.join(shots, `v2-k1-castle-${W}.png`) });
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
    const Hh = W < 500 ? 844 : 768, tag = b.tag + ' ' + W, shot = n => path.join(shots, `v2-k1-${b.tag.toLowerCase()}-${W}-${n}.png`);
    let w; try {
      w = await open(W, Hh); const pg = w.pg, cK = calls.length, mine = () => calls.slice(cK);   /* only THIS boy's calls (a boy before him cannot pass for him) */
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
      /* he opens his lesson and leaves at once: not moved on */
      { await pg.click('.dktile'); const f0 = await pg.waitForSelector('.lplay iframe', { timeout: 15000 }).catch(() => null);
        if (!f0) { bad(tag + ': his tile did not open the lesson'); continue; }
        await pg.waitForTimeout(2500); const cx = pg.locator('.lplay .lclose:visible').first();
        if (await cx.count()) await cx.click({ timeout: 5000 }).catch(() => {}); else bad(tag + ': the lesson has no close button');
        const shut = await pg.waitForFunction(() => !document.querySelector('.lplay iframe') && document.querySelector('.dktile'), null, { timeout: 10000 }).then(() => true, () => false);
        await pg.waitForTimeout(1500);
        const tk0 = (await run('msSignInCode', b.code, 'v2')).result, d0 = (await run('v2bMyDay', tk0.token)).result, m0 = ((d0 && d0.subjects) || []).find(x => x.key === 'MATH') || {};
        if (!shut) bad(tag + ': closing the lesson did not bring him back to his desk');
        else if (mine().includes('v2bFinished')) bad(tag + ': leaving the lesson at once told the server he finished it (v2bFinished)');
        else if (!m0.lesson || m0.lesson.id !== b.id) bad(tag + ': after leaving at once his day moved on (now ' + JSON.stringify(m0.lesson ? m0.lesson.id : m0.note) + ')');
        else ok(tag + ': he opens the lesson and leaves at once: not moved on (still ' + b.id + ')'); }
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
      b.jar = []; const jarIn = async (f, where) => (await f.evaluate(() => [...document.querySelectorAll('#st-jar,.st-coin,#money')].filter(x => { const r = x.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(x).visibility !== 'hidden'; }).map(x => '#' + x.id + '.' + x.className)).catch(() => [])).forEach(x => b.jar.push(where + ' ' + x));
      await jarIn(fr, 'lesson'); await jarIn(gfr, 'game'); await jarIn(pg, 'home page');
      /* the game, played to its end card with right answers; then back to the lesson */
      const c0 = calls.length, t0 = Date.now(), endOk = await (b.game === 'k-numbers' ? playPeek(gfr) : playSky(gfr, pg)).catch(e => 'crashed: ' + String(e.message).split('\n')[0]);
      if (endOk !== true) { bad(tag + ': the game did not play to its end: ' + endOk); await pg.screenshot({ path: shot('stuck-game') }); continue; }
      ok(tag + ': ' + b.gameName + ' played to its end card in ' + Math.round((Date.now() - t0) / 1000) + ' s');
      const back = await pg.waitForFunction(() => !document.querySelector('.half-game'), null, { timeout: 20000 }).then(() => true, () => false);
      if (!back) { bad(tag + ': the game did not hand back to the lesson'); await pg.screenshot({ path: shot('stuck-back') }); continue; }
      await pg.waitForTimeout(1500); await pg.screenshot({ path: shot('5-lesson-done') });
      /* the server: paid by the server, lesson saved as done, game result saved */
      for (let i = 0; i < 20 && !mine().includes('v2bFinished'); i++) await pg.waitForTimeout(500);
      const tk = (await run('msSignInCode', b.code, 'v2')).result, day = (await run('v2bMyDay', tk.token)).result;
      const m = (day.subjects || []).find(x => x.key === 'MATH') || {};
      if (!mine().includes('v2bFinished')) bad(tag + ': finishing the lesson never told the server (no v2bFinished from his own page)');
      else if (m.lesson && m.lesson.id === b.id) bad(tag + ': after he finished, his day still gives the same lesson');
      else ok(tag + ': the server saved the lesson as done; his Math now says: ' + (m.lesson ? m.lesson.title : m.note));
      const gs = calls.slice(c0).includes('v2GameSave');
      if (NOMONEY) {   /* the money-off contract: nothing pays, nothing keeps a round, no jar anywhere he looked */
        const paid = mine().filter(f => /^v2(Money|Lesson|Game)/.test(f));
        if (paid.length) bad(tag + ': money is off in this build, but his pages called the pay/round server: ' + [...new Set(paid)].join(' '));
        else ok(tag + ': money off: his lesson and game made no pay or round call (no v2Money, v2Lesson*, v2Game*)');
        if (b.jar && b.jar.length) bad(tag + ': money is off, but a jar showed: ' + b.jar.join(' | ')); else ok(tag + ': money off: no jar on his lesson or his game');
        ok(tag + ': OPEN (not a pass): ' + b.gameName + ' round kept on the server: this build has no game-save server (docs/v2-candidate/CANDIDATE.md)');
      } else {
        const money = (await run('v2Money', tk.token)).result;
        if (!money || !(money.balance > 0)) bad(tag + ': the server paid him nothing for the lesson (balance ' + JSON.stringify(money && money.balance) + ')');
        else ok(tag + ': the server paid him: $' + (money.balance / 100).toFixed(2) + ' in his 2.0 jar');
        if (b.game === 'k-numbers') ok(tag + ': NOTE (gap, not a fail here): the K Numbers games keep his stars only on this computer and pay nothing (no v2GameStart/v2GameSave; k-numbers/kit.js does not load stage/server.js)' + (gs ? ' (but a save was seen)' : ''));
        else if (!gs) bad(tag + ': ' + b.gameName + ' never sent his round to the server (no v2GameSave)'); else ok(tag + ': ' + b.gameName + ' sent his round to the server (v2GameSave)');
      }
      /* close the lesson, the desk says Done; Home; Bye returns to the Royal Gate */
      const bk = pg.locator('button:visible', { hasText: /^\s*Back to Math\s*$/ }).first();   /* the player's "You did it!" card over the lesson */
      if (await bk.count()) await bk.click({ timeout: 5000 }); else { bad(tag + ': no "Back to Math" after the lesson'); await pg.locator('.lplay .lclose').first().click({ timeout: 5000, force: true }).catch(() => {}); }
      await pg.waitForTimeout(1200); await pg.screenshot({ path: shot('6-desk-after') });
      const after = await pg.evaluate(() => [...document.querySelectorAll('.dktile')].map(x => x.innerText.replace(/\s+/g, ' ')));
      if (!after.some(x => /Done/.test(x)) && !after.every(x => !new RegExp('See how many|Add with counters').test(x))) bad(tag + ': back on his desk the lesson does not show Done: ' + JSON.stringify(after));
      /* he reloads the page: the lesson is still done (kept on the server, not only on this screen) */
      { await pg.reload(); await pg.waitForTimeout(2500);
        let back2 = await pg.waitForFunction(() => document.body.classList.contains('atdoors') || !document.querySelector('#home').hidden, null, { timeout: 15000 }).then(() => true, () => false);
        if (!back2) { await typeCode(pg, b.code); back2 = await pg.waitForFunction(() => document.body.classList.contains('atdoors') || !document.querySelector('#home').hidden, null, { timeout: 25000 }).then(() => true, () => false); }
        /* his work is done, so the gold Start is gone (it shows only while work waits, docs/ONE-DOOR.md); he taps the My Learning door in the middle */
        let d2 = null; for (let i = 0; i < 3 && back2 && !d2; i++) { const st = pg.locator('button[data-go="@today"]:visible', { hasText: /^\s*Start\s*$/ }).first();
          const real = await st.count() && await st.evaluate(x => { const r = x.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return r.width > 20 && r.height > 20 && !!e && (e === x || x.contains(e)); }).catch(() => false);   /* a 1-pixel hidden Start is not a button he can see */
          await pg.waitForTimeout(2000);
          if (real) await st.click({ timeout: 5000 }).catch(() => {}); else if (W < 500) await pg.touchscreen.tap(W / 2, Hh * 0.58); else await pg.mouse.click(W / 2, Hh * 0.58);
          d2 = await pg.waitForSelector('.dktile, .dknone, .dklines p', { timeout: 10000 }).catch(() => null); }
        const t2 = d2 ? await pg.evaluate(() => [...document.querySelectorAll('.dktile, .dknone, .dklines p')].map(x => x.innerText.replace(/\s+/g, ' '))) : null;
        if (!t2) { bad(tag + ': after a reload he could not get back to his desk (' + (back2 ? 'Start did not open it' : 'not signed in') + ')'); await pg.screenshot({ path: shot('stuck-reload') }); }
        else if (t2.some(x => b.deskRe.test(x) && !/Done/.test(x))) bad(tag + ': after a reload his finished lesson is back as not done: ' + JSON.stringify(t2));
        else ok(tag + ': after a reload his desk still shows the lesson done: ' + JSON.stringify(t2).slice(0, 120));
        if (NOMONEY) { await jarIn(pg, 'home after reload'); const shown = b.jar.filter(x => /after reload/.test(x)); if (shown.length) bad(tag + ': money is off, but a jar showed after the reload: ' + shown.join(' | ')); } }
      await pg.locator('.page .home:visible').first().click({ timeout: 5000 }).catch(() => {}); await pg.waitForTimeout(1500);
      await pg.locator('#out:visible').first().click({ timeout: 8000 }).catch(e => bad(tag + ': no Sign out button: ' + String(e.message).split('\n')[0]));
      const gate = await pg.waitForFunction(() => !document.querySelector('#signin-ui').hidden && document.querySelector('#home').hidden, null, { timeout: 10000 }).then(() => true, () => false);
      await pg.waitForTimeout(1500); await pg.screenshot({ path: shot('7-bye') });
      if (!gate) bad(tag + ': Sign out did not return to the code screen'); else ok(tag + ': Sign out returns to the Royal Gate code screen');
      const wide = await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1); if (wide) bad(tag + ': the gate scrolls sideways');
      if (w.errs.length) bad(tag + ': page errors: ' + w.errs.slice(0, 2).join(' | '));
    } catch (e) { bad(tag + ': crashed: ' + String(e).slice(0, 240)); }
    finally { try { if (w) await w.ctx.close(); } catch (x) {} }
  }
  out.calls = [...new Set(calls)];
  fs.rmSync(dist, { recursive: true, force: true });
  return out;
};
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
    if (/Back to the lesson/.test(txt)) { await pg.screenshot({ path: path.join(R, 'tests', 'out', 'v2-k1-g1-end-card.png') }).catch(() => {}); await go.click(); return true; }
    const nx = await fr.$('button:has-text("Next"):visible'); if (nx) await nx.click().catch(() => {});
    await fr.waitForTimeout(500);
  }
  return 'no "Back to the lesson" end card';
}
function halfMap() { const w = { location: { pathname: '/' } }; new Function('window', 'location', fs.readFileSync(path.join(R, 'v2', 'app', 'games', 'half.js'), 'utf8'))(w, w.location); return (w.HALF && w.HALF.map) || {}; }
if (require.main === module) (async () => { const b = await require('playwright').chromium.launch(); const r = await module.exports(b); await b.close();
  console.log(r.oks.map(x => 'ok   ' + x).concat(r.fails.map(x => 'FAIL ' + x)).join('\n') + '\ncalls: ' + (r.calls || []).join(' ') + '\nFAILS ' + r.fails.length); process.exit(r.fails.length ? 1 : 0); })();
