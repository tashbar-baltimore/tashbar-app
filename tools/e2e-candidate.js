/* RELEASE CANDIDATE TEST SCOPE, end to end on the real page (COORD 2026-12-24; private candidate, no deploy, no pull request).
   Run: V2_API_URL=http://localhost:8899/api node v2/build.js && ROBOT=<claude/v2-all v2/tests/g2-math-pv.js> W=1366|390 S=<dir> node tools/e2e-candidate.js
   The built 2.0 site and the real school server code (server/runtime.js on a stand-in Firestore) with the REAL lists: V2_APPROVED (the 51 live)
   and V2_CANDIDATE (the ready lessons), MADE-UP people only. Two made-up Grade 2 boys start Math at the same rung (Subtract across tens, sub2:
   ready, not approved). Only Yanky is named as a test account (V2B_TEST_BOYS). Checks, all through the screens:
   - Dovi (not named): his day has no candidate lesson (Math says no lesson is ready at his level); his Math tile never opens a candidate page;
   - Yanky (test): his desk shows sub2; he opens it and answers the lesson and its check with real taps (the robot's own answer loop); the game opens;
   - the teacher: Give Work lists the 51, then the candidate marked "Test only"; giving a candidate lesson to Dovi is refused on screen; to Yanky
     it is given and staff see Opened when he opens it; no money call; no page errors. */
const path = require('path'), vm = require('vm'), http = require('http'), fs = require('fs');
const ROOT = path.join(__dirname, '..'), R = path.join(ROOT, 'server') + '/';
const { fake } = require(R + 'fakefs.js'), { FsServer } = require(R + 'fsstore.js'), { createRuntime } = require(R + 'runtime.js');
const { chromium } = require('playwright');
(async () => {
  const db = fake(0), MAIN = 'SELFTEST_900304', base = { SCHOOL_STAGING_DATABASE_ID: MAIN };
  let srv = new FsServer(db, { ns: MAIN, props: Object.assign({}, base), preload: true });
  const probe = createRuntime({ store: { books: {}, props: {} } }), ev = x => vm.runInContext(x, probe.ctx), H = (s, c) => ev('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')');
  const LADDER = JSON.parse(ev('JSON.stringify(V2_LADDER)')), NAP = JSON.parse(ev('V2_APPROVED.length')), CAND = JSON.parse(ev('JSON.stringify(V2_CANDIDATE)'));
  const per = n => (/Log/i.test(n) ? 400 : 20);
  const seed = async (book, tabs) => { await srv.bookRef(book).set({ tabs: Object.keys(tabs) });
    for (const [n, rows] of Object.entries(tabs)) { const p = per(n); await srv.tabRef(book, n).set({ ver: 1, nRows: rows.length, per: p, shift: 0, incFrom: 1, text: {} });
      for (let c = 0; c * p < rows.length; c++) await srv.tabRef(book, n).collection('chunks').doc('c' + c).set({ rows: JSON.stringify(rows.slice(c * p, (c + 1) * p)) }); } };
  await seed(MAIN, {
    MS_Roster: [['student_id', 'name', 'math_range', 'read_range', 'writ_range', 'code_salt', 'code_hash', 'active', 'note']],
    MS_Staff: [['id', 'name', 'salt', 'hash', 'active', 'role'], ['TT1', 'Made-up Teacher', 's1', H('s1', '4321'), true, 'teacher']],
    MS_Parents: [['parent_id', 'name', 'code_salt', 'code_hash', 'sids', 'school_id', 'active', 'email', 'phone', 'created', 'last_in', 'title']],
    MS_Classes: [['id', 'staff_id', 'staff_name', 'name', 'subject', 'sids', 'created', 'active'], ['C1', 'TT1', 'Made-up Teacher', 'Made-up 2A', 'MATH', '[]', '', true]],
    MS_State: [['student_id', 'state_json', 'updated_at', 'version']] });
  const run = async (fn, ...a) => srv.run(fn, a);
  let T = (await run('msSignInCode', '4321')).result;
  const first = k => LADDER.find(s => s.key === k).rungs[0].k, RUNG = '/g2-math/sub2.html', LID = 'g2-math-sub2';
  const form = (first_, code) => ({ first: first_, lastInitial: 'M', grade: 2, code, levels: { MATH: RUNG, WORDS: first('WORDS'), GRAMMAR: first('GRAMMAR'), READING: 'none' } });
  const A = (await run('v2bSignUp', T.token, form('Yanky', '3907'))).result, B = (await run('v2bSignUp', T.token, form('Dovi', '7031'))).result;
  await run('v2bAddToClass', T.token, A.id, 'C1'); await run('v2bAddToClass', T.token, B.id, 'C1');
  srv = new FsServer(db, { ns: MAIN, props: Object.assign({}, base, { V2B_TEST_BOYS: A.id }), preload: true });   /* the setting, as on the live server */
  const calls = [];
  const DIST = path.join(ROOT, 'v2', 'dist'), types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary' };
  const S = http.createServer(async (q, r) => {
    if (q.method === 'POST' && q.url.startsWith('/api')) { let b = ''; q.on('data', d => b += d); q.on('end', async () => { const j = JSON.parse(b); calls.push(j.fn); const x = await run(j.fn, ...(j.args || []));
      r.writeHead(200, { 'content-type': 'application/json' }); r.end(JSON.stringify(x.error ? { ok: false, error: x.error } : { ok: true, result: x.result })); }); return; }
    let u = decodeURIComponent(q.url.split('?')[0]); if (u.endsWith('/')) u += 'index.html'; const f = path.join(DIST, u);
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise(ok => S.listen(8899, ok));
  const b = await chromium.launch(); globalThis.OUT = []; const out = globalThis.OUT, fails = [], ok = (c, m) => { out.push((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails.push(m); };
  const W = +(process.env.W || 1366), Hh = W < 500 ? 844 : 768;
  const page = async () => { const c = await b.newContext({ viewport: { width: W, height: Hh }, hasTouch: W < 500 }); const p = await c.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(e.message)); await p.goto('http://localhost:8899/'); await p.waitForTimeout(1500); return p; };
  const code = async (p, c) => { for (const k of c) { await p.keyboard.press(k); await p.waitForTimeout(150); } await p.waitForFunction(() => document.body.classList.contains('atdoors') || document.querySelector('.tool,.tcard,.dktile'), null, {timeout:25000}).catch(() => {}); await p.waitForTimeout(1500); };
  const tap = async (p, re) => { const r = await p.evaluate(re => { const x = [...document.querySelectorAll('button,[role=button]')].find(x => new RegExp(re).test(x.innerText) && x.offsetParent); if (x) { x.click(); return true; } return false; }, re); await p.waitForTimeout(400); return r; };
  const txt = async (p, sel) => p.evaluate(s => { const t = [...document.querySelectorAll(s)].find(x => x.offsetParent); return t ? t.innerText.replace(/\s+/g, ' ') : ''; }, sel);
  const desk = async p => { const t0 = Date.now(); await tap(p, '^\\s*Start\\s*$'); let open = await p.waitForSelector('.dktile, .dknone', {timeout:15000}).then(() => true, () => false);
    if (!open) { const ok2 = await tap(p, '^\\s*Start\\s*$'); open = await p.waitForSelector('.dktile, .dknone', {timeout:15000}).then(() => true, () => false); out.push('NOTE the first Start tap did not open his desk in 15 s; a second tap ' + (ok2 ? 'was made and the desk ' + (open ? 'opened' : 'still did not open') : 'found no Start button') + ' (' + Math.round((Date.now() - t0) / 1000) + ' s)'); }
    await p.waitForTimeout(500);
    return p.evaluate(() => ({ tiles: [...document.querySelectorAll('.dktile')].map(x => x.innerText.replace(/\s+/g, ' ')), lines: [...document.querySelectorAll('.dklines p')].map(x => x.innerText) })); };
  const sub2 = CAND.find(x => x.id === LID); ok(!!sub2 && !JSON.parse(ev('JSON.stringify(V2_APPROVED.map(function (x) { return x.id; }))')).includes(LID), 'the lists: ' + NAP + ' approved, ' + CAND.length + ' candidate; ' + LID + ' is a candidate lesson ("' + (sub2 || {}).title + '")');
  // 1. Dovi (not a test account)
  const d = await page(); await code(d, '7031'); const dd = await desk(d); await d.screenshot({ path: process.env.S + '/rc-dovi-' + W + '.png' });
  ok(!dd.tiles.some(x => x.includes(sub2.title)) && dd.lines.some(x => /^Math: No lesson is ready at your level yet/.test(x)), 'Dovi (not named) at sub2: no candidate tile; his desk says "' + (dd.lines.find(x => /^Math/.test(x)) || '') + '"; tiles ' + JSON.stringify(dd.tiles).slice(0, 140));
  ok(!(await d.evaluate(() => typeof LESSONS !== 'undefined' && LESSONS.some(l => l.test)).catch(() => false)), 'Dovi\'s page never loaded the candidate list');
  // 2. Yanky (the test account)
  const k = await page(); await code(k, '3907'); const kd = await desk(k); await k.screenshot({ path: process.env.S + '/rc-yanky-' + W + '.png' });
  ok(kd.tiles.some(x => x.includes(sub2.title)), 'Yanky (test account) at sub2: his desk shows "' + sub2.title + '": ' + JSON.stringify(kd.tiles).slice(0, 160));
  // 3. the teacher: Give Work (the 2.0 part: who, which lesson (search), when, Give; then the Given list)
  const t = await page(); await code(t, '4321');
  const sel = async (css, re) => { const r = await t.evaluate(([css, re]) => { const x = [...document.querySelectorAll(css)].find(x => x.offsetParent && (!re || new RegExp(re).test(x.innerText))); if (x && !x.disabled) { x.click(); return true; } return false; }, [css, re || '']); await t.waitForTimeout(500); return r; };
  const find = async q => { await t.fill('#g2q', q); await t.waitForTimeout(500); return t.evaluate(() => [...document.querySelectorAll('[data-it2]')].map(x => x.innerText.replace(/\s+/g, ' '))); };
  const msg2 = () => t.evaluate(() => (document.querySelector('.tgo .tmsg') || {}).innerText || '');
  ok(await tap(t, '^\\s*Give Work'), 'teacher opens Give Work'); await t.waitForSelector('#g2q', { timeout: 15000 }).catch(() => {});
  const setup = (await run('v2bGiveSetup', T.token)).result, nTest = setup.lessons.filter(l => l.test && /^Test only: /.test(l.title)).length;
  ok(setup.lessons.length === NAP + CAND.length && nTest === CAND.length, `Give Work's list: the ${NAP} approved, then the ${CAND.length} candidate marked "Test only" (${setup.lessons.length} in all, ${nTest} marked)`);
  const f1 = await find('Subtract within 1,000');
  ok(f1.some(x => /^Test only: /.test(x) && x.includes(sub2.title)), 'searching "Subtract within 1,000" on screen shows "Test only: ' + sub2.title + '": ' + JSON.stringify(f1).slice(0, 160));
  ok(await sel('[data-boy2]', 'Dovi'), 'teacher picks Dovi'); ok(await sel('[data-it2]', 'Test only: ' + sub2.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), 'teacher picks "Test only: ' + sub2.title + '"');
  await sel('[data-give2]'); await t.waitForTimeout(1200); const m1 = await t.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));
  ok(/only for the test accounts/.test(m1), 'giving it to Dovi is refused on screen: "' + ((/[^.]*only for the test accounts\./.exec(m1) || [''])[0]).trim() + '"');
  const gl = (await run('v2bGiven', T.token, {})).result.list; ok(!gl.length, 'nothing was given in that try (' + gl.length + ' rows)');
  await sel('[data-boy2]', 'Dovi'); await sel('[data-boy2]', 'Yanky'); await sel('[data-give2]'); await t.waitForTimeout(1200);
  const g1 = await msg2(); ok(/Given: 1 lesson/.test(g1), 'given to Yanky: "' + g1 + '"');
  // 4. Yanky opens it and answers it with real taps; the game opens
  await k.reload(); await k.waitForTimeout(2500); const still = await k.evaluate(() => /Sign out/.test(document.body.innerText)); out.push('note: after the reload he is ' + (still ? 'still signed in (no code typed)' : 'asked for his code again')); if (!still) await code(k, '3907'); const kd2 = await desk(k); await k.screenshot({ path: process.env.S + '/rc-yanky-again-' + W + '.png' }); if (!kd2.tiles.length) out.push('note: after the reload he sees: ' + (await k.evaluate(() => document.body.innerText.replace(/\s+/g, ' '))).slice(0, 300));
  ok(await tap(k, sub2.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), 'Yanky taps his Math tile: ' + JSON.stringify(kd2.tiles).slice(0, 120)); await k.waitForTimeout(2500);
  const fr = await (await k.waitForSelector('.lplay iframe')).contentFrame(); ok(/g2-math\/sub2/.test(fr.url()), 'the candidate lesson opens: ' + fr.url().replace(/^.*localhost:8899/, ''));
  await t.waitForTimeout(800); await sel('[data-again2]'); await t.waitForTimeout(1200);
  const row = await t.evaluate(() => [...document.querySelectorAll('.trow')].map(x => x.innerText.replace(/\s+/g, ' ')).find(x => /Yanky/.test(x)) || '');
  ok(/Started/.test(row), 'staff Given list after he opens it: "' + row.slice(0, 120) + '"');
  const RB = fs.readFileSync(process.env.ROBOT, 'utf8').split('\n'), a0 = RB.findIndex(l => l.includes("let last = '', same = 0")), a1 = RB.findIndex((l, i) => i > a0 && l.startsWith('    const end = await pg.evaluate'));
  const AF = (async () => {}).constructor, loop = new AF('pg', 'page', 'w', 'h', 'miss', 'bad', 'out', 'long', RB.slice(a0, a1).join('\n') + '\nreturn { wide };');
  const pgF = new Proxy(fr, { get: (t, p) => p === 'screenshot' ? (o => k.screenshot(o)) : (typeof t[p] === 'function' ? t[p].bind(t) : t[p]) });
  const rbad = [], gameFrame = () => k.frames().find(f => /\/games\//.test(f.url()));
  const played = loop(pgF, 'g2-math/sub2', W, Hh, false, m => rbad.push(m), { picks: [] }, new Set()).then(() => 'loop ended', e => 'loop stopped: ' + String(e.message).split('\n')[0]);
  let gfr = null; for (let i = 0; i < 900 && !gfr; i++) { gfr = gameFrame(); if (!gfr) { const r = await Promise.race([played, k.waitForTimeout(1000).then(() => null)]); if (r) { await k.waitForTimeout(3000); gfr = gameFrame(); break; } } }
  const chk = await fr.evaluate(() => ({ id: (window.__pv || {}).id, h: (document.querySelector('h1,h2') || {}).innerText || '' })).catch(() => ({}));
  ok(!rbad.length && /got \d+ of \d+/.test(chk.h || ''), 'he answered the whole lesson and its check with taps: "' + (chk.h || '') + '"' + (rbad.length ? ' ' + rbad.join(' | ').slice(0, 200) : ''));
  ok(!!gfr, 'passing the check opens its game over the lesson: ' + (gfr ? gfr.url().replace(/^.*\/games/, '/games').slice(0, 90) : 'none'));
  await k.screenshot({ path: process.env.S + '/rc-yanky-game-' + W + '.png' });
  ok(!calls.some(x => /^ms(Spend|Award)|gameRight|gameStreak/.test(x)), 'nothing paid (no money call that pays)');
  ok(!t.errs.length && !k.errs.length && !d.errs.length, 'no page errors ' + JSON.stringify([...t.errs, ...k.errs, ...d.errs]).slice(0, 200));
  console.log(W + '\n' + out.join('\n') + '\nserver calls: ' + [...new Set(calls)].join(' ') + '\nFAILS ' + fails.length);
  await b.close(); S.close(); process.exit(fails.length ? 1 : 0);
})().catch(e => { console.log((globalThis.OUT || []).join('\n')); console.log('CRASH', String(e.message).split('\n')[0]); process.exit(2); });
