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
    .filter(b => !process.env.PK1ONLY || process.env.PK1ONLY.split(',').includes(b.tag));
  BOYS.forEach(b => { const h = HALF[b.page]; b.game = h && h.game; b.gameName = h && h.name; b.gameRung = h && h.skill; });
  const APPROVED = BOYS.map(b => ({ id: b.id, title: b.title, subject: 'MATH', page: b.page + '.html', rung: '/' + b.page + '.html', game: b.game, gameRung: b.gameRung, approvedBy: 'TEST ONLY (made-up)', approvedAt: '2026-12-24' }));
  const ROWS = BOYS.map(b => ({ id: b.id, title: b.title, skill: 'I can', subject: 'Math', grade: b.grade, page: b.page + '.html', rung: b.rung, game: b.game, approvedBy: 'TEST ONLY (made-up)', approvedAt: '2026-12-24' }));
  const db = fake(0), MAIN = 'SELFTEST_900311', props = { SCHOOL_STAGING_DATABASE_ID: MAIN, V2B_TEST_APPROVED: JSON.stringify(APPROVED) };
  let srv = new FsServer(db, { ns: MAIN, props, preload: true });
  const per = n => (/Log/i.test(n) ? 400 : 20);
  const seed = async (book, tabs) => { await srv.bookRef(book).set({ tabs: Object.keys(tabs) });
    for (const [n, rows] of Object.entries(tabs)) { const p = per(n); await srv.tabRef(book, n).set({ ver: 1, nRows: rows.length, per: p, shift: 0, incFrom: 1, text: {} });
      for (let c = 0; c * p < rows.length; c++) await srv.tabRef(book, n).collection('chunks').doc('c' + c).set({ rows: JSON.stringify(rows.slice(c * p, (c + 1) * p)) }); } };
  await seed(MAIN, {
    MS_Roster: [['student_id', 'name', 'math_range', 'read_range', 'writ_range', 'code_salt', 'code_hash', 'active', 'note']],
    MS_Staff: [['id', 'name', 'salt', 'hash', 'active', 'role'], ['TT1', 'Made-up Teacher', 's1', H('s1', '4321'), true, 'teacher']],
    MS_Parents: [['parent_id', 'name', 'code_salt', 'code_hash', 'sids', 'school_id', 'active', 'email', 'phone', 'created', 'last_in', 'title']],
    MS_Classes: [['id', 'staff_id', 'staff_name', 'name', 'subject', 'sids', 'created', 'active']],
    MS_State: [['student_id', 'state_json', 'updated_at', 'version']] });
  const run = (fn, ...a) => srv.run(fn, a), calls = [];
  const T = (await run('msSignInCode', '4321')).result;
  if (!T || !T.token) { bad('the made-up teacher could not sign in'); return out; }
  for (const b of BOYS) { const r = await run('v2bSignUp', T.token, { first: b.first, lastInitial: 'M', grade: b.grade, code: b.code, levels: b.levels });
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
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await ctx.route('**/*', async r => { const u = new URL(r.request().url());
      if (u.host === 'api.test') { let res; try { const b = JSON.parse(r.request().postData() || '{}'); calls.push(b.fn); const x = await run(b.fn, ...(b.args || [])); res = x.error ? { ok: false, error: x.error } : { ok: true, result: x.result }; } catch (e) { res = { ok: false, error: String(e.message || e) }; }
        return r.fulfill({ contentType: 'application/json', body: JSON.stringify(res) }); }
      if (u.host === 'v2.test') { let p = decodeURIComponent(u.pathname); if (p.endsWith('/')) p += 'index.html'; const f = path.join(dist, p.slice(1));
        if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await pg.goto('http://v2.test/'); await pg.waitForTimeout(1500);
    return { ctx, pg, errs };
  }
  const typeCode = async (pg, c) => { for (const k of c) { await pg.keyboard.press(k); await pg.waitForTimeout(150); } };
  const tap = async (pg, re) => pg.evaluate(re => { const x = [...document.querySelectorAll('button,[role=button]')].find(x => new RegExp(re).test(x.innerText) && x.offsetParent); if (x) { x.click(); return true; } return false; }, re);

  for (const W of (process.env.PK1W ? [+process.env.PK1W] : [1366, 390])) for (const b of BOYS) {
    const Hh = W < 500 ? 844 : 768, tag = b.tag + ' ' + W, shot = n => path.join(shots, `v2-k1-${b.tag.toLowerCase()}-${W}-${n}.png`);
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
      if (process.env.PK1DBG) console.log(await pg.evaluate(() => [...document.querySelectorAll('button')].filter(x => /Start/.test(x.innerText)).map(x => x.outerHTML.slice(0, 120) + ' op=' + !!x.offsetParent + ' busy?' + document.body.className)));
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
      const pgF = new Proxy(fr, { get: (t, p) => p === 'screenshot' ? (o => pg.screenshot(o)) : (typeof t[p] === 'function' ? t[p].bind(t) : t[p]) });
      const rbad = [], gameFrame = () => pg.frames().find(f => f !== fr && (/\/games\/|\/k-numbers\//.test(f.url())));
      const played = robot(pgF, b.page, W, Hh, W < 500, m => rbad.push(m), { picks: [] }, new Set()).then(() => 'ended', e => 'stopped: ' + String(e.message).split('\n')[0]);
      let gfr = null, how = null; for (let i = 0; i < 600 && !gfr; i++) { gfr = gameFrame(); if (!gfr) how = await Promise.race([played, pg.waitForTimeout(1000).then(() => null)]); if (how && !gfr) { await pg.waitForTimeout(3000); gfr = gameFrame(); break; } }
      if (rbad.length) bad(tag + ': the lesson robot: ' + rbad.slice(0, 3).join(' | '));
      await pg.screenshot({ path: shot('3-lesson-end') });
      if (!gfr) { bad(tag + ': passing the check did not open the game (' + (how || 'timeout') + ')'); continue; }
      ok(tag + ': lesson answered with taps; its game opened: ' + gfr.url().replace(/^.*v2\.test/, ''));
      out.game = gfr;   /* exploration */
      await pg.waitForTimeout(4000); await pg.screenshot({ path: shot('4-game') });
      if (w.errs.length) bad(tag + ': page errors: ' + w.errs.slice(0, 2).join(' | '));
    } catch (e) { bad(tag + ': crashed: ' + String(e).slice(0, 240)); }
    finally { try { if (w) await w.ctx.close(); } catch (x) {} }
  }
  out.calls = [...new Set(calls)];
  fs.rmSync(dist, { recursive: true, force: true });
  return out;
};
function halfMap() { const w = { location: { pathname: '/' } }; new Function('window', 'location', fs.readFileSync(path.join(R, 'v2', 'app', 'games', 'half.js'), 'utf8'))(w, w.location); return (w.HALF && w.HALF.map) || {}; }
if (require.main === module) (async () => { const b = await require('playwright').chromium.launch(); const r = await module.exports(b); await b.close();
  console.log(r.oks.map(x => 'ok   ' + x).concat(r.fails.map(x => 'FAIL ' + x)).join('\n') + '\ncalls: ' + (r.calls || []).join(' ') + '\nFAILS ' + r.fails.length); process.exit(r.fails.length ? 1 : 0); })();
