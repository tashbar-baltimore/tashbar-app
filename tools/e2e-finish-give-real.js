/* REAL-PLAY END-TO-END for claude/v2-finish-give (private candidate; no deploy, no pull request). Run: V2_API_URL=http://localhost:8899/api node v2/build.js && ROBOT=<claude/v2-all v2/tests/g2-math-pv.js> W=1366 node tools/e2e-finish-give-real.js (and W=390).
   the real server code (server/runtime.js on a stand-in Firestore), MADE-UP people only. The lesson and game steps are shortened
   Nothing is injected: the lesson is answered with real taps by the 2.0 robot's own answer loop (it reads the right answer from the stage, as in every robot play), and the game is skied gate by gate with real key presses (the right gate looked up in the game's bank on the test side, as v2/tests/cedar-peak.js does). */
const path = require('path'), vm = require('vm'), http = require('http'), fs = require('fs');
const ROOT = path.join(__dirname, '..'), R = path.join(ROOT, 'server') + '/';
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
  /* the 2.0 part of Give Work (the board's screen, LIVE-GIVE): who, which lesson (search), when, Give; the Given list below */
  const sel = async (css, re) => { const r = await t.evaluate(([css, re]) => { const x = [...document.querySelectorAll(css)].find(x => x.offsetParent && (!re || new RegExp(re).test(x.innerText))); if (x && !x.disabled) { x.click(); return true; } return false; }, [css, re || '']); await t.waitForTimeout(500); return r; };
  const rowOf = async re => { await sel('[data-again2]'); await t.waitForTimeout(1200); return t.evaluate(re => [...document.querySelectorAll('.trow')].map(x => x.innerText.replace(/\s+/g, ' ')).find(x => new RegExp(re).test(x)) || '', re); };
  ok(await tap(t, '^\\s*Give Work'), 'teacher opens Give Work'); await t.waitForSelector('#g2q', { timeout: 15000 }).catch(() => {});
  const NL = (await run('v2bGiveSetup', T.token)).result.lessons.length; ok(NL === 51, `the 2.0 lessons offered = the server's approved list (${NL}; no test account named)`);
  ok(await sel('[data-boy2]', 'Yanky'), 'teacher picks the made-up boy Yanky');
  await t.fill('#g2q', 'Slips'); await t.waitForTimeout(500); ok(await sel('[data-it2]', 'Slips'), "teacher finds and picks Zeidy's Slips (pv2)"); ok(await sel('[data-give2]'), 'teacher taps Give');
  await t.waitForTimeout(1200); const g1 = (await t.evaluate(() => (document.querySelector('.tgo .tmsg') || {}).innerText || '')) + ' | ' + await rowOf('Slips'); ok(/Given: 1 lesson/.test(g1) && /Yanky[^|]*Slips[^]*Given/.test(g1), 'Give Work says "' + g1.slice(0, 140) + '"');
  // 2. the boy signs in: his Math tile is the given lesson
  const k = await page(); await code(k, '3907'); await k.screenshot({path: process.env.S + '/e2e-boy-' + W + '.png'}); out.push('boy sees: ' + (await k.evaluate(() => document.body.innerText.replace(/\s+/g,' '))).slice(0,300));
  await tap(k, '^\\s*Start\\s*$'); await k.waitForSelector('.dktile', {timeout:15000}).catch(() => {}); const desk = await k.evaluate(() => [...document.querySelectorAll('.dktile')].map(x => x.innerText.replace(/\s+/g, ' ')));
  ok(desk.some(x => /Slips/.test(x)), 'the boy\'s desk shows the given lesson Zeidy\'s Slips: ' + JSON.stringify(desk).slice(0, 160));
  ok(await tap(k, 'Slips'), 'he opens it'); await k.waitForTimeout(2500);
  const fr = await (await k.waitForSelector('.lplay iframe')).contentFrame(); ok(/g2-math\/pv2/.test(fr.url()), 'the lesson page opens: ' + fr.url().replace(/^.*localhost:8899/, ''));
  ok(/Started/.test(await rowOf('Slips')), 'staff list: Started (his page told the server he opened it)');
  // 3. he passes the check and LEAVES before the game: not done
  // 3. he ANSWERS the lesson and its check himself (real taps in the lesson frame)
  const RB = fs.readFileSync(process.env.ROBOT, 'utf8').split('\n'), a0 = RB.findIndex(l => l.includes("let last = '', same = 0")), a1 = RB.findIndex((l, i) => i > a0 && l.startsWith('    const end = await pg.evaluate'));
  const AF = (async () => {}).constructor, loop = new AF('pg', 'page', 'w', 'h', 'miss', 'bad', 'out', 'long', RB.slice(a0, a1).join('\n') + '\nreturn { wide };');
  const pgF = new Proxy(fr, { get: (t, p) => p === 'screenshot' ? (o => k.screenshot(o)) : (typeof t[p] === 'function' ? t[p].bind(t) : t[p]) });
  const robo = { picks: [] }, rbad = [];
  const gameFrame = () => k.frames().find(f => /games\/cedar-peak/.test(f.url()));
  const played = loop(pgF, 'g2-math/pv2', W, Hh, false, m => rbad.push(m), robo, new Set()).then(() => 'loop ended', e => 'loop stopped: ' + String(e.message).split('\n')[0]);
  let gfr = null; for (let i = 0; i < 900 && !gfr; i++) { gfr = gameFrame(); if (!gfr) { const r = await Promise.race([played, k.waitForTimeout(1000).then(() => null)]); if (r) { await k.waitForTimeout(3000); gfr = gameFrame(); if (!gfr) { rbad.push(r); break; } } } }
  const chk = await fr.evaluate(() => ({ id: (window.__pv || {}).id, h: (document.querySelector('h1,h2') || {}).innerText || '' })).catch(() => ({}));
  ok(!rbad.length && /^check/.test(chk.id || '') && /got \d+ of \d+/.test(chk.h), 'he answered the whole lesson and its check with taps: "' + chk.h + '"' + (rbad.length ? ' ' + rbad.join(' | ').slice(0, 200) : ''));
  ok(!!gfr, 'passing the check opens the game over the lesson by itself');
  const s1 = await rowOf('Slips'); ok(/Started/.test(s1) && !/Done/.test(s1), 'staff list while he is in the game: Started, not Done: "' + s1.slice(0, 100) + '"');
  // 4. he plays the real game to its end card
  const g = gfr; ok(/nomoney=1/.test(g.url()), 'the game runs with no money: ' + g.url().replace(/^.*\/games/, '/games'));
  const win = {}; win.window = win; ['bank.js', 'help.js'].forEach(f => new Function('window', fs.readFileSync(path.join(ROOT, 'v2', 'app', 'games', 'cedar-peak', f), 'utf8'))(win)); const BK = win.PEAKBANK;
  await g.waitForFunction(() => window.__peak, null, { timeout: 30000 });
  if (await g.$('#go')) { await g.click('#go'); await g.waitForTimeout(1500); } await g.click('.gk-skip', { timeout: 4000 }).catch(() => {});
  await g.waitForFunction(() => window.__peak.state().R, null, { timeout: 20000 });
  await g.waitForTimeout(1500); const fk = await g.evaluate(() => document.hasFocus());
  if (process.env.NOCLICK) ok(fk, 'the game frame has keyboard focus when it opens over the lesson (no click: the run plays with keys only)');
  else { await g.locator('body').click({ position: { x: 40, y: 30 } }); await g.waitForTimeout(300);
    ok(true, 'note: the game frame had keyboard focus when it opened: ' + fk + '; the run clicks once at its top-left, then uses keys'); }
  let gates = 0, right = 0, pushes = 0; const t0 = Date.now();
  while (Date.now() - t0 < 600000) {
    await g.waitForFunction(() => { const s = window.__peak.state(); return !s.R || (s.armed && window.__peak.W.gatesUp()); }, null, { timeout: 90000 });
    const s = await g.evaluate(() => { const s = window.__peak.state(); return { R: !!s.R, cur: s.cur, seq: s.seq }; }); if (!s.R) break;
    const words = await g.evaluate(() => window.__peak.W.stats().gates), lane = words.indexOf(BK.judge(s.cur.lv, s.cur.i, '').right);
    await g.locator('body').press(String(lane + 1)); gates++; if (lane >= 0) right++;
    let moved = false; for (let tr = 0; tr < 40 && !moved; tr++) { moved = await g.waitForFunction(q => !window.__peak.state().R || window.__peak.state().seq !== q, s.seq, { timeout: 1500 }).then(() => true, () => false); if (!moved) { await g.locator('body').press(String(lane + 1)); await g.locator('body').press('Space'); pushes++; } }
    if (!moved) { await k.screenshot({ path: process.env.S + '/e2e-real-gate-' + W + '.png' }); throw new Error('gate ' + gates + ' never crossed'); }
  }
  ok(gates >= 5 && right === gates, `he skied the run: ${gates} gates, each picked by its number key and pushed through with Space (${pushes} pushes; ${Math.round((Date.now() - t0) / 1000)} s, normal speed)`);
  await g.waitForSelector('.gk-pay button, .gk-go, .sl-end', { timeout: 60000 }).catch(() => {}); await g.waitForTimeout(800);
  if (await g.$('.gk-pay button, .gk-go')) { await g.click('.gk-pay button, .gk-go').catch(() => {}); await g.waitForTimeout(800); }
  await k.screenshot({ path: process.env.S + '/e2e-real-end-' + W + '.png' });
  ok(await g.$('.sl-end #go'), 'the game shows its end card with "Back to the lesson"'); await g.click('.sl-end #go'); await k.waitForTimeout(3000);
  const c2 = await txt(k, '.ldone .ldcard'); ok(/✓ Saved/.test(c2), 'end card after the game: "' + c2.slice(0, 100) + '"');
  // 5. reopen: back to the desk, sign in again
  await k.click('.ldback'); await k.waitForTimeout(1200);
  const k2 = await page(); await code(k2, '3907'); await tap(k2, '^\\s*Start\\s*$'); await k2.waitForSelector('.dktile', {timeout:15000}).catch(() => {}); const desk2 = await k2.evaluate(() => [...document.querySelectorAll('.dktile')].map(x => x.innerText.replace(/\s+/g, ' ')));
  ok(!desk2.some(x => /Slips/.test(x) && !/Done/.test(x)), 'reopened: the given lesson is no longer waiting: ' + JSON.stringify(desk2).slice(0, 160));
  // 6. staff log
  const s2 = await rowOf('Slips'); ok(/Done/.test(s2), 'staff list: Done: "' + s2.slice(0, 100) + '"');
  const st = (await run('v2bGiven', T.token, {})).result.list.find(x => /pv2/.test(x.lesson)); ok(st && st.state === 'done', 'server: the given row is done (' + (st && st.state) + ')');
  // 7. honest refusals on the same server
  const KT = (await run('msSignInCode', '3907', 'v2')).result, no = x => !!(x.error || !x.result || x.result.ok === false);
  const L2 = (await run('v2bGiveSetup', T.token)).result.lessons[0].id;
  ok(no(await run('v2bGive', KT.token, { boys: [A.id], lessons: [L2], due: '2026-12-24' })), 'refused: the boy himself gives work');
  ok(no(await run('v2bGive', T.token, { boys: [A.id], lessons: ['g3-math-not-approved'], due: '2026-12-24' })), 'refused: a lesson not on the approved list');
  ok(no(await run('v2bGive', T.token, { boys: [A.id], lessons: [L2] })), 'refused: no due day');
  ok(no(await run('v2bGiven', KT.token, {})), 'refused: the boy reads the staff list');
  ok(no(await run('v2bGive', 'not-a-token', { boys: [A.id], lessons: [L2], due: '2026-12-24' })), 'refused: no sign-in');
  ok(!calls.some(x => /^ms(Spend|Award|Money)|gameRight|gameStreak/.test(x)), 'no money call');
  ok(!t.errs.length && !k.errs.length && !k2.errs.length, 'no page errors ' + JSON.stringify([...t.errs, ...k.errs, ...k2.errs]).slice(0, 200));
  console.log(W + '\n' + out.join('\n') + '\nserver calls: ' + [...new Set(calls)].join(' ') + '\nFAILS ' + fails.length);
  await b.close(); S.close(); process.exit(fails.length ? 1 : 0);
})().catch(e => { console.log((globalThis.OUT || []).join('\n')); console.log('CRASH', String(e.message).split('\n')[0]); process.exit(2); });
