/* END-TO-END for claude/v2-finish-give (private candidate). Run: V2_API_URL=http://localhost:8899/api node v2/build.js && W=1366 node tools/e2e-finish-give.js (and W=390).
   the real server code (server/runtime.js on a stand-in Firestore), MADE-UP people only. The lesson and game steps are shortened
   by sending their own finish messages from inside their frames; every screen and every server call is real. */
const path = require('path'), vm = require('vm'), http = require('http'), fs = require('fs');
const ROOT = __dirname, R = path.join(ROOT, 'server') + '/';
const { fake } = require(R + 'fakefs.js'), { FsServer } = require(R + 'fsstore.js'), { createRuntime } = require(R + 'runtime.js');
const { chromium } = require('playwright');
(async () => {
  const db = fake(0), MAIN = 'SELFTEST_900302', props = { SCHOOL_STAGING_DATABASE_ID: MAIN }, srv = new FsServer(db, { ns: MAIN, props, preload: true });
  const probe = createRuntime({ store: { books: {}, props: {} } }), ev = x => vm.runInContext(x, probe.ctx), H = (s, c) => ev('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')');
  const LADDER = JSON.parse(ev('JSON.stringify(V2_LADDER)'));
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
  const T = (await run('msSignInCode', '4321')).result;
  const first = k => LADDER.find(s => s.key === k).rungs[0].k;
  const A = (await run('v2bSignUp', T.token, { first: 'Yanky', lastInitial: 'M', grade: 2, code: '3907', levels: { MATH: '/g2-math/pv1.html', WORDS: first('WORDS'), GRAMMAR: first('GRAMMAR'), READING: 'none' } })).result;
  await run('v2bAddToClass', T.token, A.id, 'C1');
  const calls = [];
  const DIST = path.join(ROOT, 'v2', 'dist'), types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
  const S = http.createServer(async (q, r) => {
    if (q.method === 'POST' && q.url.startsWith('/api')) { let b = ''; q.on('data', d => b += d); q.on('end', async () => { const j = JSON.parse(b); calls.push(j.fn); const x = await run(j.fn, ...(j.args || []));
      r.writeHead(200, { 'content-type': 'application/json' }); r.end(JSON.stringify(x.error ? { ok: false, error: x.error } : { ok: true, result: x.result })); }); return; }
    let u = decodeURIComponent(q.url.split('?')[0]); if (u.endsWith('/')) u += 'index.html'; const f = path.join(DIST, u);
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise(ok => S.listen(8899, ok));
  const b = await chromium.launch(); globalThis.OUT = []; const out = globalThis.OUT, fails = [], ok = (c, m) => { out.push((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails.push(m); };
  const W = +(process.env.W || 1366), Hh = W < 500 ? 844 : 768;
  const page = async () => { const c = await b.newContext({ viewport: { width: W, height: Hh }, hasTouch: W < 500 }); const p = await c.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(e.message)); await p.goto('http://localhost:8899/'); await p.waitForTimeout(2500); return p; };
  const code = async (p, c) => { for (const k of c) { await p.keyboard.press(k); await p.waitForTimeout(150); } await p.waitForFunction(() => document.body.classList.contains('atdoors') || document.querySelector('.tool,.tcard,.dktile'), null, {timeout:25000}).catch(() => {}); await p.waitForTimeout(1500); };
  const tap = async (p, re) => { const r = await p.evaluate(re => { const x = [...document.querySelectorAll('button,[role=button]')].find(x => new RegExp(re).test(x.innerText) && x.offsetParent); if (x) { x.click(); return true; } return false; }, re); await p.waitForTimeout(900); return r; };
  const txt = async (p, sel) => p.evaluate(s => { const t = [...document.querySelectorAll(s)].find(x => x.offsetParent); return t ? t.innerText.replace(/\s+/g, ' ') : ''; }, sel);
  // 1. teacher gives Zeidy's Slips (pv2) to Yanky through the screen
  const t = await page(); await code(t, '4321');
  ok(await tap(t, '^\\s*Give Work'), 'teacher opens Give Work'); ok(await tap(t, '^2.0 lessons$'), 'teacher opens 2.0 lessons');
  await t.waitForTimeout(1500); ok(await tap(t, 'Yanky'), 'teacher picks the made-up boy Yanky');
  const lessonBtns = await t.evaluate(() => [...document.querySelectorAll('[data-v2l]')].map(x => x.innerText));
  ok(lessonBtns.length === 51, `the 2.0 lessons offered = the server's approved list (${lessonBtns.length})`);
  ok(await tap(t, "Slips"), "teacher picks Zeidy's Slips (pv2)"); ok(await tap(t, '^Give work$'), 'teacher taps Give work');
  await t.waitForTimeout(1200); const g1 = await txt(t, '.tbody'); ok(/Given: 1 lesson/.test(g1) && /Yanky[^]*Slips[^]*Given/.test(g1), 'Give Work says "Given: 1 lesson." and lists Yanky / Zeidy\'s Slips / Given');
  // 2. the boy signs in: his Math tile is the given lesson
  const k = await page(); await code(k, '3907'); await k.screenshot({path: process.env.S + '/e2e-boy-' + W + '.png'}); out.push('boy sees: ' + (await k.evaluate(() => document.body.innerText.replace(/\s+/g,' '))).slice(0,300));
  await tap(k, '^\\s*Start\\s*$'); await k.waitForSelector('.dktile', {timeout:15000}).catch(() => {}); const desk = await k.evaluate(() => [...document.querySelectorAll('.dktile')].map(x => x.innerText.replace(/\s+/g, ' ')));
  ok(desk.some(x => /Slips/.test(x)), 'the boy\'s desk shows the given lesson Zeidy\'s Slips: ' + JSON.stringify(desk).slice(0, 160));
  ok(await tap(k, 'Slips'), 'he opens it'); await k.waitForTimeout(2500);
  const fr = await (await k.waitForSelector('.lplay iframe')).contentFrame(); ok(/g2-math\/pv2/.test(fr.url()), 'the lesson page opens: ' + fr.url().replace(/^.*localhost:8899/, ''));
  await t.waitForTimeout(500); await tap(t, '^Back$'); await tap(t, '^2.0 lessons$'); await t.waitForTimeout(1500);
  ok(/Slips[^]*Opened/.test(await txt(t, '.tbody')), 'staff list: Opened (his page told the server)');
  // 3. he passes the check and LEAVES before the game: not done
  await fr.evaluate(() => parent.postMessage({ tl2: 'done', right: 6, of: 6, passed: true, game: 'exit', gameAt: { id: 'cedar-peak', skill: 'MATH.PV.L03.02' } }, location.origin)); await k.waitForTimeout(1500);
  const c1 = await txt(k, '.ldone .ldcard'); ok(/Play the game to finish/.test(c1), 'after the check, before the game: "' + c1.slice(0, 90) + '"');
  // 4. he plays the game to its end: saved on the server
  await k.click('.ldplay'); await k.waitForTimeout(2500); const g = await (await k.$('.lplay iframe')).contentFrame(); ok(/cedar-peak/.test(g.url()) && /nomoney=1/.test(g.url()), 'the game opens with no money: ' + g.url().replace(/^.*\/games/, '/games'));
  await g.evaluate(() => parent.postMessage('half-done', location.origin)); await k.waitForTimeout(2500);
  const c2 = await txt(k, '.ldone .ldcard'); ok(/✓ Saved/.test(c2), 'end card after the game: "' + c2.slice(0, 100) + '"');
  // 5. reopen: back to the desk, sign in again
  await k.click('.ldback'); await k.waitForTimeout(1200);
  const k2 = await page(); await code(k2, '3907'); await tap(k2, '^\\s*Start\\s*$'); await k2.waitForSelector('.dktile', {timeout:15000}).catch(() => {}); const desk2 = await k2.evaluate(() => [...document.querySelectorAll('.dktile')].map(x => x.innerText.replace(/\s+/g, ' ')));
  ok(!desk2.some(x => /Slips/.test(x) && !/Done/.test(x)), 'reopened: the given lesson is no longer waiting: ' + JSON.stringify(desk2).slice(0, 160));
  // 6. staff log
  await tap(t, '^Back$'); await tap(t, '^2.0 lessons$'); await t.waitForTimeout(1500);
  ok(/Slips[^]*Done/.test(await txt(t, '.tbody')), 'staff list: ✓ Done');
  const st = (await run('v2bGiven', T.token, {})).result.list.find(x => /pv2/.test(x.lesson)); ok(st && st.state === 'done', 'server: the given row is done (' + (st && st.state) + ')');
  ok(!calls.some(x => /^ms(Spend|Award|Money)|gameRight|gameStreak/.test(x)), 'no money call');
  ok(!t.errs.length && !k.errs.length && !k2.errs.length, 'no page errors ' + JSON.stringify([...t.errs, ...k.errs, ...k2.errs]).slice(0, 200));
  console.log(W + '\n' + out.join('\n') + '\nserver calls: ' + [...new Set(calls)].join(' ') + '\nFAILS ' + fails.length);
  await b.close(); S.close(); process.exit(fails.length ? 1 : 0);
})().catch(e => { console.log((globalThis.OUT || []).join('\n')); console.log('CRASH', String(e.message).split('\n')[0]); process.exit(2); });
