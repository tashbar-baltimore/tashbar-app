// 3CC FIX-KABC-RECEIPT r2 acceptance on the REAL server code (server/runtime.js via FsServer on a stand-in Firestore, server/fakefs.js), a made-up K boy.
// usage: node realkabc.cjs <tree> <on|off> <train|drum|idle> <1366|390>. Money 'off' = the default no-money setting (no V2B_TEST_MONEY prop).
const [TREE, MONEY, PLAY, W] = process.argv.slice(2); const path = require('path'), fs = require('fs'), os = require('os'), vm = require('vm'), cp = require('child_process');
const S = path.join(TREE, 'server') + '/', { fake } = require(S + 'fakefs.js'), { FsServer } = require(S + 'fsstore.js'), { createRuntime } = require(S + 'runtime.js');
const { chromium } = require('playwright'); const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => { const out = { tree: path.basename(TREE), money: MONEY, play: PLAY, W };
  const probe = createRuntime({ store: { books: {}, props: {} } }), H = (s, c) => vm.runInContext('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')', probe.ctx);
  const db = fake(0), MAIN = 'SELFTEST_900377', props = { SCHOOL_STAGING_DATABASE_ID: MAIN }; if (MONEY === 'on') props.V2B_TEST_MONEY = 'on';
  let srv = new FsServer(db, { ns: MAIN, props, preload: true }); const per = (n) => (/Log/i.test(n) ? 400 : 20);
  const seed = async (book, tabs) => { await srv.bookRef(book).set({ tabs: Object.keys(tabs) }); for (const [n, rows] of Object.entries(tabs)) { const p = per(n); await srv.tabRef(book, n).set({ ver: 1, nRows: rows.length, per: p, shift: 0, incFrom: 1, text: {} }); for (let c = 0; c * p < rows.length; c++) await srv.tabRef(book, n).collection('chunks').doc('c' + c).set({ rows: JSON.stringify(rows.slice(c * p, (c + 1) * p)) }); } };
  await seed(MAIN, { MS_Roster: [['student_id', 'name', 'math_range', 'read_range', 'writ_range', 'code_salt', 'code_hash', 'active', 'note']], MS_Staff: [['id', 'name', 'salt', 'hash', 'active', 'role'], ['TT1', 'Made-up Teacher', 's1', H('s1', '4321'), true, 'teacher']],
    MS_Parents: [['parent_id', 'name', 'code_salt', 'code_hash', 'sids', 'school_id', 'active', 'email', 'phone', 'created', 'last_in', 'title']], MS_Classes: [['id', 'staff_id', 'staff_name', 'name', 'subject', 'sids', 'created', 'active']], MS_State: [['student_id', 'state_json', 'updated_at', 'version']] });
  const run = (fn, ...a) => srv.run(fn, a); const T = (await run('msSignInCode', '4321')).result;
  const up = await run('v2bSignUp', T.token, { first: 'Kalman', lastInitial: 'M', grade: 0, code: '7409', levels: { MATH: '/g0-math/look5.html', WORDS: 'none', GRAMMAR: 'none', READING: 'none' } }); if (up.error) throw new Error('sign-up ' + up.error);
  srv = new FsServer(db, { ns: MAIN, props, preload: true }); const boy = (await run('msSignInCode', '7409', 'v2')).result; out.role = boy.role;
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'kabcreal-')); cp.execFileSync(process.execPath, [path.join(TREE, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist, V2_API_URL: 'http://api.test/' }), stdio: 'pipe' });
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.glb': 'model/gltf-binary', '.svg': 'image/svg+xml' };
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] }); const touch = W === '390';
  const ctx = await b.newContext(touch ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } : { viewport: { width: 1366, height: 768 } });
  const calls = []; let pace = Promise.resolve(), paceAt = 0;
  await ctx.route('**/*', async (r) => { const u = new URL(r.request().url());
    if (u.host === 'api.test') { let res; try { const bd = JSON.parse(r.request().postData() || '{}');
        const gap = { v2GameSave: 700 }[bd.fn]; if (gap) { const go = pace.then(() => new Promise((ok) => setTimeout(ok, Math.max(0, gap - (Date.now() - paceAt))))); pace = go.then(() => { paceAt = Date.now(); }); await go; paceAt = Date.now(); }
        const x = await run(bd.fn, ...(bd.args || [])); res = x.error ? { ok: false, error: x.error } : { ok: true, result: x.result }; calls.push({ fn: bd.fn, args: bd.args, res: x.error ? { error: x.error } : x.result }); } catch (e) { res = { ok: false, error: String(e.message || e) }; }
      return r.fulfill({ contentType: 'application/json', body: JSON.stringify(res) }); }
    if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
    return r.abort(); });
  await ctx.addInitScript((s) => { sessionStorage.setItem('tl2-session', JSON.stringify(s)); if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; }, { token: boy.token, sid: boy.sid });
  const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
  await pg.goto('http://v2.test/k-abc/play.html?u=' + (PLAY === 'train' ? '1&g=train' : '3&g=d-hunt')); await pg.waitForFunction(() => window.__abc && window.__abc.ready, null, { timeout: 90000 }); await sleep(3000);
  let idled = false, tapped = false;
  if (PLAY === 'train') { const KA = require(path.join(TREE, 'v2/tests/k-abc-unit1.js')); const r = await KA.play(pg, { wrong: true, limit: 240000 }); out.robotSlips = r.wrongs; }
  else { await (touch ? pg.tap('#play', { force: true }) : pg.click('#play', { force: true })); const t0 = Date.now(); let xy = null;
    while (Date.now() - t0 < 240000) { const s = await pg.evaluate(() => ({ name: window.__abc.name, rounds: window.__abc.rounds, next: window.__abc.nextScreen ? window.__abc.nextScreen() : null, last: window.__abc.said.map((x) => (x.text || x) + '').pop() || '' }));
      if (s.name === 'end' || (PLAY === 'idle' && s.rounds >= 5)) break; if (PLAY === 'idle') { await sleep(400); continue; }
      if (s.next && s.next.kind === 'tap' && s.next.x != null) { xy = { x: s.next.x, y: s.next.y };
        if (!idled && /^d[a-z]*$/.test(s.last)) { idled = true; await pg.waitForFunction(() => window.__abc.said.some((x) => /Next time, tap the drum/.test(x.text || x)), null, { timeout: 40000 }); continue; }
        await (touch ? pg.touchscreen.tap(s.next.x, s.next.y) : pg.mouse.click(s.next.x, s.next.y)); await sleep(1500); continue; }
      if (xy && !tapped && /^[a-ce-z][a-z]*$/.test(s.last)) { tapped = true; await (touch ? pg.touchscreen.tap(xy.x, xy.y) : pg.mouse.click(xy.x, xy.y)); await sleep(1500); continue; }
      await sleep(150); } }
  await sleep(9000);
  const A = await pg.evaluate(() => ({ name: window.__abc.name, rounds: window.__abc.rounds, first: window.__abc.firstTry, waited: window.__abc.said.filter((x) => /^Good waiting!/.test(x.text || x)).length, jar: [...document.querySelectorAll('#st-jar,.st-coin,#money')].filter((x) => x.getBoundingClientRect().width > 0).length, nomoneyClass: document.body.classList.contains('st-nomoney') }));
  const saves = calls.filter((c) => c.fn === 'v2GameSave'), sent = saves.reduce((a, c) => a.concat(c.args[3].answers || []), []);
  const money = (await run('v2Money', boy.token)).result;
  Object.assign(out, { misses: { letGoByTwice: idled, wrongTap: tapped }, game: A, starts: calls.filter((c) => c.fn === 'v2GameStart').map((c) => ({ game: c.args[2], nopay: c.res && c.res.nopay, ok: c.res && c.res.ok })), answers: sent.length, right: sent.filter((x) => x.ok).length,
    saves: saves.map((c) => ({ n: (c.args[3].answers || []).length, score: c.args[3].score, ok: c.res && c.res.ok, cents: c.res && c.res.cents, why: c.res && (c.res.why || c.res.error) })), balance: money && money.balance, errs });
  console.log(JSON.stringify(out)); await b.close(); fs.rmSync(dist, { recursive: true, force: true }); })().catch((e) => { console.log('ERROR ' + String(e.stack || e).slice(0, 400)); process.exit(1); });
