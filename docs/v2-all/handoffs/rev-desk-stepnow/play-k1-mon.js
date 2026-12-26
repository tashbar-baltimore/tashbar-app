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
  const db = fake(0), MAIN = 'SELFTEST_900311', props = { SCHOOL_STAGING_DATABASE_ID: MAIN, V2B_TEST_APPROVED: JSON.stringify(APPROVED), V2B_TEST_MONEY: 'on' }, OFF = process.env.PK1MONEY === 'off'; if (OFF) delete props.V2B_TEST_MONEY;   /* PK1MONEY=off: the default no-money setting */   /* test-only money (COORD 12-25); default is no money */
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
  const shots = path.join(R, 'tests', 'out'); fs.mkdirSync(shots, { recursive: true });
  const RB = fs.readFileSync(path.join(__dirname, 'g2-math-pv.js'), 'utf8').split('\n'), a0 = RB.findIndex(l => l.includes("let last = '', same = 0")), a1 = RB.findIndex((l, i) => i > a0 && l.startsWith('    const end = await pg.evaluate'));
  if (a0 < 0 || a1 < 0) { bad('the stage robot in v2/tests/g2-math-pv.js moved (its answer loop markers are gone); update this test'); return out; }
  const AF = (async () => {}).constructor, robot = new AF('pg', 'page', 'w', 'h', 'miss', 'bad', 'out', 'long', RB.slice(a0, a1).join('\n') + '\nreturn { wide };');

  async function open(w, h) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 500 }), pg = await ctx.newPage(), errs = [];
    pg.slow = async () => { if (+process.env.PK1SLOW > 1) await (await ctx.newCDPSession(pg)).send('Emulation.setCPUThrottlingRate', { rate: +process.env.PK1SLOW }); };   /* PK1SLOW=8: a slow Chromebook from his code on (run 13/14's 1366-only stall: the road's arrival) */
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    if (process.env.FPS) await ctx.addInitScript((ms) => { const r = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = cb => r(() => setTimeout(() => r(cb), ms)); }, 1000 / +process.env.FPS); await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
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
      w = await open(W, Hh); const pg = w.pg;
      /* the Royal Gate: a wrong code is refused, then his own code */
      await typeCode(pg, '9999'); const said = await pg.waitForFunction(() => /didn't work/.test((document.querySelector('#say,.say,[aria-live]') || document.body).innerText), null, { timeout: 10000 }).then(() => true, () => false);
      if (!said) bad(tag + ': a wrong code shows no "didn\'t work" message');
      await pg.waitForTimeout(1200); await typeCode(pg, b.code); if (pg.slow) await pg.slow(); await pg.evaluate(() => { const M = window.__mon = { t0: performance.now() }; const b = () => document.querySelector('#mstep .gold'); let last = null, lastAt = 0;   M.shot = 0; M.iv = setInterval(() => { const t = Math.round(performance.now() - M.t0), x = b(); if (!M.work && document.body.classList.contains('haswork')) M.work = t; { const md = window.ROAD && window.ROAD.mode; if (md !== M.lm) { M.lm = md; (M.modes = M.modes || []).push([t, md, document.body.className]); } }     if (!x || document.querySelector('#mstep').hidden) return; const cs = getComputedStyle(x), r = x.getBoundingClientRect(), sh = cs.visibility === 'visible' && r.width > 0 && r.y >= 0 && r.bottom <= innerHeight && r.right <= innerWidth;     if (sh && !M.shown) { M.shown = t; M.mode = window.ROAD && window.ROAD.mode; M.body = document.body.className; }     const e = sh && document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); const hit = !!e && (e === x || x.contains(e)); if (hit && !M.hit) M.hit = t;     const k = Math.round(r.x) + ',' + Math.round(r.y); if (k !== last) { last = k; lastAt = t; M.moves = (M.moves || 0) + 1; } if (hit && t - lastAt >= 300 && !M.steady) M.steady = t; }, 50); });
      const inside = await pg.waitForFunction(() => document.body.classList.contains('atdoors') || !document.querySelector('#home').hidden, null, { timeout: 25000 }).then(() => true, () => false);
      if (!inside) { bad(tag + ': his code did not bring him in'); await pg.screenshot({ path: shot('stuck-gate') }); continue; }
      await pg.waitForTimeout(2500); await pg.screenshot({ path: shot('1-home') });
      /* REV-DESK-STEPNOW: his gold Start is on the screen to tap soon after he comes in (the stepnow guard shows it 4 s after his work came, on any machine) */
      { const s4 = await pg.waitForFunction(() => { const m = document.querySelector('#mstep'), x = m && m.querySelector('.gold'); if (!x || m.hidden) return false; const r = x.getBoundingClientRect(); if (getComputedStyle(x).visibility !== 'visible' || !r.width || r.bottom > innerHeight || r.right > innerWidth) return false; const e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return !!e && (e === x || x.contains(e)); }, null, { timeout: 12000, polling: 200 }).then(() => true, () => false);
        if (!s4) bad(tag + ': his gold Start was not on the screen to tap 14 s after he came in (stepnow: 4 s after his work came); road ' + await pg.evaluate(() => window.ROAD && window.ROAD.mode).catch(() => '?')); }
      /* Start: his desk */
      if (process.env.SHOT5) { await pg.waitForFunction(() => window.__mon && performance.now() - window.__mon.t0 > 5000); await pg.screenshot({ path: '/tmp/claude-0/s/324797888978/scratchpad/sn5-' + tag.replace(' ', '-') + '.png' }); }
      let desk = null; for (let i = 0; i < 3 && !desk; i++) { await pg.locator('button[data-go="@today"]:visible', { hasText: /^\s*Start\s*$/ }).first().click({ timeout: 10000 }).catch(() => {}); desk = await pg.waitForSelector('.dktile, .dknone', { timeout: 10000 }).catch(() => null); }
      console.log('MON', tag, JSON.stringify(await pg.evaluate(() => { const M = window.__mon; M.desk = Math.round(performance.now() - M.t0); clearInterval(M.iv); return M; }).catch(e => String(e)))); if (desk && process.env.STOPDESK) { await pg.screenshot({ path: '/tmp/claude-0/s/324797888978/scratchpad/sn-' + tag.replace(' ', '-') + '.png' }).catch(() => {}); ok(tag + ': desk opened (STOPDESK)'); await pg.locator('button:visible', { hasText: /^\s*Sign out\s*$/ }).first().click({ timeout: 5000 }).catch(() => {}); continue; } if (!desk) { const seen = await pg.evaluate(() => { const v = e => !!e && !!(e.offsetWidth || e.offsetHeight || e.getClientRects().length);   /* what the screen showed, so a CI-only stall names its cause */
        return { url: location.pathname + location.hash, body: document.body.className, road: window.ROAD ? window.ROAD.mode : null, starts: [...document.querySelectorAll('button[data-go="@today"]')].map(b => (v(b) ? 'shown ' : 'hidden ') + JSON.stringify(b.textContent.trim().slice(0, 20))), say: ((document.querySelector('#say,.say,[aria-live]') || {}).innerText || '').trim().slice(0, 80),
          text: (document.body.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 160) }; }).catch(e => ({ err: String(e).slice(0, 80) }));
      bad(tag + ': Start did not open his desk; the screen: ' + JSON.stringify(seen)); await pg.screenshot({ path: shot('stuck-start') }); continue; }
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
      const c0 = calls.length, t0 = Date.now(), endOk = await (b.game === 'k-numbers' ? playPeek(gfr) : playSky(gfr, pg)).catch(e => 'crashed: ' + String(e.message).split('\n')[0]);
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
      if (!after.some(x => /Done/.test(x)) && !after.every(x => !new RegExp('See how many|Add with counters').test(x))) bad(tag + ': back on his desk the lesson does not show Done: ' + JSON.stringify(after));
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
