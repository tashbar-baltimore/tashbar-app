/* JOURNEY-B2B-GAMES (session_01T5wrco47A5hZZ6LhGnpp1T, 2026-12-26): batch 2b. Each made-up boy starts at the rung of ONE lesson
   (JKIDS below: g6-math-dec7, g6-math-fdp7, g7-math-dec8 on Harbour; grammar-g5-5 on The Case Files) and only that subject's tile is played;
   the JPLAY robot gains Harbour and Case Files (their kit tests' hooks). Run: node docs/v2-all/handoffs/journey-b2b-games/journey-b2b.js
   (JW=1366 or 390, JMONEY=on, JONLY=dec7,fdp7,dec8,g5-5). Copied from JOURNEY-G57-GAMES:
   JOURNEY-G57-GAMES variant of journey.js: the linked game is PLAYED to its own end (JPLAY robot below), no day-round; JMONEY=on turns the
   server's money on. Same made-up boys. Original header follows.
   JOURNEY-G57 (session_01T5wrco47A5hZZ6LhGnpp1T, 2026-12-25; Meir 15:14 ET: "independently verify the complete student journey incl. sign-in,
   teach, practice, linked game, save and return at Chromebook sizes"). An independent probe, not a kit test.
   A MADE-UP Grade 5, 6 and 7 boy each, on the real school server code (server/runtime.js on a stand-in Firestore), the candidate's own
   Grade 5-7 slice switch (V2B_TEST_GRADES=5,6,7, V2B_TEST_BOYS: only these made-up boys; approved list empty), money off (the default).
   Signed up one at a time by a made-up teacher, each at the FIRST rung of his grade on all four ladders. In a real browser, 1366x768 keys/mouse
   and 390x844 touch, through the screens only:
   - Royal Gate: his code brings him in; Start opens his desk; every tile is his own grade (no lower grade, no other boy's);
   - each tile: the lesson answered with real taps (the stage robot of v2/tests/g2-math-pv.js), the check passed; its game opens over it;
     the game is NOT driven (any game): HALF_DAY + HALF_ROUND_MS (games/half.js) end it after one short round; it is left for that round and must show no page error, then "Great playing!" hands
     back to the lesson; Back to the subject; the desk then shows the next lesson in that subject;
   - the server: v2LessonStart / v2LessonSave received, v2bFinished for each lesson; a fresh sign-in (new page) shows the next lesson.
   Run: node docs/v2-all/handoffs/journey-g57/journey.js   (JG=G5,G6,G7  JW=1366,390  JROUND=20000)
   Pictures: /tmp/journey-g57/<boy>-<size>-*.png (not stored in the project). */
const path = require('path'), fs = require('fs'), os = require('os'), vm = require('vm'), cp = require('child_process');
const R = path.resolve(process.env.JREPO || path.resolve(__dirname, '..', '..', '..', '..')), S = path.join(R, 'server') + '/';
const { fake } = require(S + 'fakefs.js'), { FsServer } = require(S + 'fsstore.js'), { createRuntime } = require(S + 'runtime.js');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.svg': 'image/svg+xml', '.glb': 'model/gltf-binary', '.woff2': 'font/woff2', '.ogg': 'audio/ogg', '.wav': 'audio/wav' };
const SHOTS = process.env.JSHOTS || '/tmp/journey-b2b'; fs.mkdirSync(SHOTS, { recursive: true });
const ROUND = +(process.env.JROUND || 20000), MONEY = process.env.JMONEY === 'on', GAME_MS = +(process.env.JGAMEMS || 1500000);

module.exports = async function (browser) {
  const out = { fails: [], oks: [], notes: [] }, bad = m => { out.fails.push(m); console.log('FAIL ' + m); }, ok = m => { out.oks.push(m); console.log('ok   ' + m); }, note = m => { out.notes.push(m); console.log('note ' + m); };
  const probe = createRuntime({ store: { books: {}, props: {} } }), ev = x => vm.runInContext(x, probe.ctx), H = (s, c) => ev('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')');
  const LADDER = JSON.parse(ev('JSON.stringify(V2_LADDER)')), CAND = JSON.parse(ev('JSON.stringify(typeof V2_CANDIDATE === "undefined" ? [] : V2_CANDIDATE)'));
  const gOf = {}; LADDER.forEach(L => L.rungs.forEach(r => { gOf[L.key + ' ' + r.k] = Number(r.g); }));
  const firstRung = (key, g) => { const L = LADDER.find(x => x.key === key); const r = L && L.rungs.find(r => Number(r.g) === g); return r ? r.k : 'none'; };
  const SIZES = (process.env.JW || '1366,390').split(',').map(Number);
  const PLAN = [{ id: 'g5-5', g: 5, key: 'GRAMMAR', rung: '/grammar/g5-5.html', first: 'Nachum' }, { id: 'dec7', g: 6, key: 'MATH', rung: '/g6-math/dec7.html', first: 'Pinchas' },
    { id: 'fdp7', g: 6, key: 'MATH', rung: '/g6-math/fdp7.html', first: 'Reuven' }, { id: 'dec8', g: 7, key: 'MATH', rung: '/g7-math/dec8.html', first: 'Shimshon' }]
    .filter(p => !process.env.JONLY || process.env.JONLY.split(',').includes(p.id));
  const GR = [...new Set(PLAN.map(p => p.g))];
  const KIDS = [];
  SIZES.forEach((W, si) => PLAN.forEach((p, pi) => { const levels = { MATH: firstRung('MATH', p.g), WORDS: firstRung('WORDS', p.g), GRAMMAR: firstRung('GRAMMAR', p.g), READING: firstRung('READING', p.g) }; levels[p.key] = p.rung;
    KIDS.push({ tag: 'G' + p.g + '-' + p.id, g: p.g, W, only: p.key, code: '8' + (si + 4) + p.g + pi, first: p.first + (si ? 'i' : ''), levels }); }));
  const db = fake(0), MAIN = 'SELFTEST_900571', props = { SCHOOL_STAGING_DATABASE_ID: MAIN, V2B_TEST_APPROVED: '[]', V2B_TEST_GRADES: GR.join(',') }; if (MONEY) props.V2B_TEST_MONEY = 'on';
  let srv = new FsServer(db, { ns: MAIN, props, preload: true });
  const seed = async (book, tabs) => { await srv.bookRef(book).set({ tabs: Object.keys(tabs) });
    for (const [n, rows] of Object.entries(tabs)) { const p = /Log/i.test(n) ? 400 : 20; await srv.tabRef(book, n).set({ ver: 1, nRows: rows.length, per: p, shift: 0, incFrom: 1, text: {} });
      for (let c = 0; c * p < rows.length; c++) await srv.tabRef(book, n).collection('chunks').doc('c' + c).set({ rows: JSON.stringify(rows.slice(c * p, (c + 1) * p)) }); } };
  await seed(MAIN, {
    MS_Roster: [['student_id', 'name', 'math_range', 'read_range', 'writ_range', 'code_salt', 'code_hash', 'active', 'note']],
    MS_Staff: [['id', 'name', 'salt', 'hash', 'active', 'role'], ['TT1', 'Made-up Teacher', 's1', H('s1', '4321'), true, 'teacher']],
    MS_Parents: [['parent_id', 'name', 'code_salt', 'code_hash', 'sids', 'school_id', 'active', 'email', 'phone', 'created', 'last_in', 'title']],
    MS_Classes: [['id', 'staff_id', 'staff_name', 'name', 'subject', 'sids', 'created', 'active']],
    MS_State: [['student_id', 'state_json', 'updated_at', 'version']] });
  const run = (fn, ...a) => srv.run(fn, a), calls = [], gcalls = []; let pace = Promise.resolve(), paceAt = 0;
  const T = (await run('msSignInCode', '4321')).result;
  if (!T || !T.token) { bad('the made-up teacher could not sign in'); return out; }
  for (const b of KIDS) { const r = await run('v2bSignUp', T.token, { first: b.first, lastInitial: 'M', grade: b.g, code: b.code, levels: b.levels });
    if (r.error || !r.result) { bad(b.tag + ' sign-up refused: ' + (r.error || JSON.stringify(r.result))); return out; }
    b.sid = (r.result.boy || r.result).id; props.V2B_TEST_BOYS = (props.V2B_TEST_BOYS ? props.V2B_TEST_BOYS + ',' : '') + b.sid; }
  srv = new FsServer(db, { ns: MAIN, props, preload: true });
  /* what the server gives each boy (the plan the screens must show) */
  for (const b of KIDS) { const tk = (await run('msSignInCode', b.code, 'v2')).result, day = (await run('v2bMyDay', tk.token)).result;
    b.plan = (day.subjects || []).filter(s => s.lesson).map(s => ({ key: s.key, id: s.lesson.id, title: s.lesson.title, page: s.lesson.page || '' }));
    b.off = (day.subjects || []).filter(s => !s.lesson).map(s => s.key + ': ' + s.note);
    note(b.tag + ' ' + b.W + ': his day gives ' + b.plan.length + ' lessons: ' + b.plan.map(p => p.key + ' ' + p.id).join(', ') + (b.off.length ? ' | none: ' + b.off.join('; ') : '')); }

  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2journey-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist, V2_API_URL: 'http://api.test/' }), stdio: 'pipe' }); }
  catch (e) { bad('build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const RB = fs.readFileSync(path.join(R, 'v2', 'tests', 'g2-math-pv.js'), 'utf8').split('\n'), a0 = RB.findIndex(l => l.includes("let last = '', same = 0")), a1 = RB.findIndex((l, i) => i > a0 && l.startsWith('    const end = await pg.evaluate'));
  if (a0 < 0 || a1 < 0) { bad('the stage robot in v2/tests/g2-math-pv.js moved'); return out; }
  const AF = (async () => {}).constructor, robot = new AF('pg', 'page', 'w', 'h', 'miss', 'bad', 'out', 'long', RB.slice(a0, a1).join('\n') + '\nreturn { wide };');

  async function open(w, h) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 500 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => { errs.push(String(e).slice(0, 160)); console.log('PAGEERR ' + String(e.stack || e).replace(/\s+/g, ' ').slice(0, 600)); });
    await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = u => setTimeout(() => { try { u.onstart && u.onstart(); u.onend && u.onend(); } catch (e) {} }, 150 + String(u.text || '').length * 20); });
    await ctx.route('**/*', async r => { const u = new URL(r.request().url());
      if (u.host === 'api.test') { let res; try { const b = JSON.parse(r.request().postData() || '{}'); calls.push(b.fn);
          const gap = { v2LessonSave: 1600, v2GameSave: 700 }[b.fn]; if (gap) { const go = pace.then(() => new Promise(ok => setTimeout(ok, Math.max(0, gap - (Date.now() - paceAt))))); pace = go.then(() => { paceAt = Date.now(); }); await go; paceAt = Date.now(); }
          const x = await run(b.fn, ...(b.args || [])); if (process.env.JSAVEDBG && b.fn === 'v2GameSave') console.log('SAVE', JSON.stringify((b.args || [])[3]).slice(0, 400), '->', JSON.stringify(x.result || x.error).slice(0, 160)); if (/^v2Game/.test(b.fn)) gcalls.push({ fn: b.fn, err: x.error ? String(x.error).slice(0, 80) : '', r: x.result }); res = x.error ? { ok: false, error: x.error } : { ok: true, result: x.result };
          if (x.error && /^v2/.test(b.fn)) note('server said no to ' + b.fn + ': ' + String(x.error).slice(0, 120)); } catch (e) { res = { ok: false, error: String(e).slice(0, 200) }; }
        return r.fulfill({ contentType: 'application/json', body: JSON.stringify(res) }); }
      if (u.host === 'v2.test') { let p = decodeURIComponent(u.pathname); if (p.endsWith('/')) p += 'index.html'; const f = path.join(dist, p.slice(1));
        if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await pg.goto('http://v2.test/'); await pg.waitForTimeout(1500);
    return { ctx, pg, errs };
  }
  const gameLog = [];

  /* JPLAY: plays a linked game to its own end with right answers, at a boy's pace (>= 1.2 s between answers), through each game's own
     test hook (the same hooks its kit test uses; real keys/taps are those tests' job). Generic screen buttons (story Skip, Got it, payoff OK,
     Start) are clicked like a boy would. Ends when the game says half-done (the overlay closes) or GAME_MS. */
  async function playGame(pg, gfr, gname, shotPath) {
    let answers = 0, clicks = 0, started = false, shotDone = false, lastA = 0; const t0 = Date.now();
    while (Date.now() - t0 < GAME_MS) {
      if (gfr.isDetached() || !pg.frames().includes(gfr)) return { how: 'played to its end', answers, clicks };
      let r; try { r = await gfr.evaluate(([gname, canAnswer]) => {
        const vis = e => !!e && !e.hidden && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';
        const btn = (sel) => { const b = [...document.querySelectorAll(sel)].find(vis); if (b) { b.click(); return true; } return false; };
        const byText = (re) => { const b = [...document.querySelectorAll('button, [role=button], a.btn')].find(x => vis(x) && re.test(x.textContent.trim())); if (b) { b.click(); return b.textContent.trim().slice(0, 30); } return ''; };
        const G = { 'sky-bridges': window.__sky, yard: window.__yard, snowline: window.__snow, 'switch-yard': window.__sw, 'word-tower': window.__tower, harbour: window.__harbour, case: window.__case }[gname];
        if (!G) return { wait: 'no hook' };
        let live = false, ended = false;
        if (gname === 'switch-yard') { const st = G.state ? G.state() : {}; live = !!(st.lv || (G.R && G.R())); }
        else if (gname === 'word-tower') { live = !!document.querySelector('.wt-card .wt-ask'); ended = !!document.querySelector('.wt-end'); }
        else if (gname === 'case') { const st = G.state(); live = !!st.R; } else { const st = G.state(); live = !!st.R; }
        for (const sel of ['.gk-skip', '.gk-payok', '.gk-gotit', '#gotit', '.wt-why .wt-gold']) if (btn(sel)) return { click: sel, live };
        if (!live) { const t = byText(/^back to the lesson/i); if (t && (ended || window.__jStarted)) return { click: t, end: true };
          const s2 = byText(/^(start|play|go|let's go|start the line|ski|sail|build)\b/i); if (s2) return { click: s2 }; if (btn('#go')) return { click: '#go' }; return { wait: 'not live' }; }
        window.__jStarted = true; if (!canAnswer) return { wait: 'pace', live };
        if (gname === 'sky-bridges') { const s = G.state(); if (!s.armed || !s.cur) return { wait: 'arm', live }; const right = String(G.B.judge(s.cur.lv, s.cur.i, '').right);
          const ck = [...document.querySelectorAll('#panel [data-c]')].filter(vis); if (ck.length) { const f = (document.querySelector('#ckf .sk-says b') || {}).textContent; const c = ck.find(x => x.dataset.c === (String(f) === right ? 'fits' : 'fix')) || ck[0]; c.click(); return { answer: 'check ' + c.dataset.c }; }
          G.answer(right); return { answer: right }; }
        if (gname === 'yard') { const s = G.state(); if (!s.armed || !s.cur) return { wait: 'arm', live }; const right = G.B.judge(s.cur.lv, s.cur.i, '__').right; G.send(right); return { answer: right }; }
        if (gname === 'snowline') { const s = G.state(); if (!s.armed || !s.cur || !G.W.gatesUp()) return { wait: 'arm', live }; const right = G.B.judge(s.cur.lv, s.cur.i, '').right, lane = G.W.stats().gates.indexOf(right); if (lane < 0) return { wait: 'no lane' }; G.choose(lane); return { answer: right }; }
        if (gname === 'switch-yard') { const s = G.state(); if (!s.armed || !s.cur) return { wait: 'arm', live }; const right = G.B.judge(s.cur.lv, s.cur.i, '').right, it = G.B.item(s.cur.lv, s.cur.i), k = it.levers.indexOf(right); if (k < 0) return { wait: 'no lever' }; G.choose(k); return { answer: right }; }
        if (gname === 'word-tower') { if (document.querySelector('.gk-miss')) return { wait: 'miss' }; const st = G.state(); if (!st.cur) return { wait: 'arm', live };
          const c = [...document.querySelectorAll('.wt-card [data-v]')].filter(vis).find(x => G.B.judge(st.lv, st.cur.i, x.dataset.v).ok); if (!c) return { wait: 'no key' }; c.click(); return { answer: c.dataset.v }; }
        const vb = () => [...document.querySelectorAll('button, [role=button]')].filter(vis).map(x => x.textContent.trim().slice(0, 24)).join('|');
        if ((gname === 'harbour' || gname === 'case') && window.__jStarted) { const t = byText(/^back to the lesson/i); if (t) return { click: t, end: true }; }
        if (gname === 'harbour') { const s = G.state(); if (!s.cur || s.busy || !s.cur.it) { const t = byText(/^back to the lesson/i); if (t) return { click: t, end: true }; return { wait: 'arm', live, chan: s.chan, btns: vb() }; } if (window.__jCur !== s.cur) { window.__jCur = s.cur; window.__jAt = Date.now(); } if (Date.now() - window.__jAt < 2500) return { wait: 'think', live }; const a = String(s.cur.it.ans); G.answer(a); return { answer: a }; }
        if (gname === 'case') { const s = G.state(); if (!s.armed || !s.cur) { const t = byText(/^back to the lesson/i); if (t) return { click: t, end: true }; return { wait: 'arm', live, btns: vb() }; } const a = G.B.judge(s.cur.lv, s.cur.i, '__').right; G.send(a, document.body); return { answer: String(a).slice(0, 20) }; }
        return { wait: '?' };
      }, [gname, Date.now() - lastA > 1200]); } catch (e) { if (/detached|destroyed|Target closed/i.test(String(e))) return { how: 'played to its end', answers, clicks }; r = { wait: 'err ' + String(e).slice(0, 80) }; if (process.env.JDBG && !playGame.es) { playGame.es = 1; console.log('EVALERR ' + String(e).slice(0, 700)); await pg.screenshot({ path: shotPath.replace('.png', '-err.png') }); } }
      if (process.env.JDBG && (r.answer || r.click || Date.now() - (playGame.lg || 0) > 15000)) { playGame.lg = Date.now(); console.log('dbg', gname, Math.round((Date.now() - t0) / 1000) + 's', JSON.stringify(r).slice(0, 160)); }
      if (r.answer) { answers++; lastA = Date.now(); if (!shotDone && answers === 3) { shotDone = true; await pg.screenshot({ path: shotPath }); } }
      if (r.click) clicks++;
      await pg.waitForTimeout(r.answer ? 900 : 400);
    }
    return { how: 'did not end in ' + Math.round(GAME_MS / 60000) + ' min', answers, clicks };
  }
  const typeCode = async (pg, c) => { for (const k of c) { await pg.keyboard.press(k); await pg.waitForTimeout(150); } };
  const signIn = async (pg, b, shot) => { await typeCode(pg, b.code);
    const inside = await pg.waitForFunction(() => document.body.classList.contains('atdoors') || !document.querySelector('#home').hidden, null, { timeout: 25000 }).then(() => true, () => false);
    if (!inside) return false; await pg.waitForTimeout(2000);
    let desk = null; for (let i = 0; i < 3 && !desk; i++) { await pg.locator('button[data-go="@today"]:visible', { hasText: /^\s*Start\s*$/ }).first().click({ timeout: 10000 }).catch(() => {}); desk = await pg.waitForSelector('.dktile, .dknone', { timeout: 10000 }).catch(() => null); }
    await pg.waitForTimeout(700); if (shot) await pg.screenshot({ path: shot }); return !!desk; };
  const tiles = pg => pg.evaluate(() => [...document.querySelectorAll('.dktile')].map(x => x.innerText.replace(/\s+/g, ' ').trim()));

  for (const b of KIDS) { const W = b.W, Hh = W < 500 ? 844 : 768, tag = b.tag + ' ' + W, shot = n => path.join(SHOTS, `${b.tag.toLowerCase()}-${W}-${n}.png`);
    let w; try {
      w = await open(W, Hh); const pg = w.pg;
      if (!await signIn(pg, b, shot('1-desk'))) { bad(tag + ': his code or Start did not open his desk'); await pg.screenshot({ path: shot('stuck-gate') }); continue; }
      const t0 = await tiles(pg), wide = await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
      if (t0.length !== b.plan.length) bad(tag + ': desk shows ' + t0.length + ' tiles, his day has ' + b.plan.length + ' lessons: ' + JSON.stringify(t0));
      else ok(tag + ': desk shows his ' + t0.length + ' lessons: ' + t0.join(' | '));
      const other = t0.filter(t => /Grade (\d)/.test(t) && +t.match(/Grade (\d)/)[1] !== b.g); if (other.length) bad(tag + ': a tile from another grade: ' + other.join(' | '));
      if (wide) bad(tag + ': the desk scrolls sideways');
      /* the desk re-orders and shows the NEXT lesson in a subject as soon as one is saved: so each tile is found by its subject, once */
      const SUBN = { MATH: 'Math', GRAMMAR: 'Grammar', WORDS: 'Word Study', READING: 'Reading' }; const subs = t0.map(t => t.split(' ')[0] === 'Word' ? 'Word Study' : t.split(' ')[0]).filter(x => x === SUBN[b.only]);
      if (!subs.length) bad(tag + ': no ' + SUBN[b.only] + ' tile on his desk: ' + JSON.stringify(t0));
      for (let k = 0; k < subs.length; k++) {
        const cur = await tiles(pg), ki = cur.findIndex(t => t.startsWith(subs[k] + ' ')), ttl = cur[ki] || subs[k], tg = tag + ' [' + ttl.slice(0, 60) + ']', c0 = calls.length, e0 = w.errs.length;
        if (ki < 0) { bad(tg + ': no tile for ' + subs[k] + ' on his desk'); continue; }
        const tl = pg.locator('.dktile').nth(ki); await tl.click({ timeout: 10000 });
        const fe = await pg.waitForSelector('.lplay iframe', { timeout: 15000 }).catch(() => null);
        if (!fe) { bad(tg + ': the tile did not open the lesson'); await pg.screenshot({ path: shot(k + '-stuck-tile') }); continue; }
        const fr = await fe.contentFrame(); await fr.waitForFunction(() => window.PV && document.querySelector('#next'), null, { timeout: 30000 }).catch(() => {});
        const page = fr.url().replace(/^.*v2\.test\//, '').replace(/\.html.*$/, '');
        const pgF = new Proxy(fr, { get: (t, p) => p === 'screenshot' ? (o => pg.screenshot(o)) : p === 'evaluate' ? (async (...a) => { await fr.waitForTimeout(300); return t.evaluate(...a); }) : (typeof t[p] === 'function' ? t[p].bind(t) : t[p]) });
        const rbad = [], gameFrame = () => pg.frames().find(f => f !== fr && f !== pg.mainFrame() && /\/games\/|\/k-numbers\/|\/k-shapes\/|\/lab\//.test(f.url()));
        const tL = Date.now(), played = robot(pgF, page, W, Hh, W < 500, m => rbad.push(m), { picks: [] }, new Set()).then(() => 'ended', e => 'stopped: ' + String(e.message).split('\n')[0]);
        let gfr = null, how = null; for (let i = 0; i < 900 && !gfr; i++) { gfr = gameFrame(); if (!gfr) how = await Promise.race([played, pg.waitForTimeout(1000).then(() => null)]); if (how && !gfr) { await pg.waitForTimeout(4000); gfr = gameFrame(); break; } }
        if (rbad.length) bad(tg + ': the lesson robot: ' + rbad.slice(0, 3).join(' | '));
        await pg.screenshot({ path: shot(k + '-a-lesson-end') });
        const lsec = Math.round((Date.now() - tL) / 1000);
        if (!gfr) { const halfLess = await fr.evaluate(() => !!(window.PV && PV.L && !PV.L.game)).catch(() => null);
          if (halfLess) note(tg + ': ' + page + ' names no game (its Done came after ' + lsec + ' s)'); else bad(tg + ': passing the check did not open the game (' + (how || 'timeout') + ', ' + lsec + ' s)'); }
        else {
          ok(tg + ': ' + page + ' answered with taps in ' + lsec + ' s; its game opened: ' + gfr.url().replace(/^.*v2\.test/, '').slice(0, 80));
          const g0 = gcalls.length, tG = Date.now(), gname = (gfr.url().match(/games\/([^/]+)\//) || [])[1] || '?';
          const res = await playGame(pg, gfr, gname, shot(k + '-b-game'));
          const gs = gcalls.slice(g0), saves = gs.filter(c => c.fn === 'v2GameSave'), acc = saves.filter(c => !c.err && c.r && c.r.ok !== false), ref = saves.filter(c => c.err || !c.r || c.r.ok === false);
          const why = {}; ref.forEach(c => { const w = c.err || (c.r && (c.r.why || c.r.error)) || '?'; why[w] = (why[w] || 0) + 1; });
          const cents = acc.reduce((a, c) => a + (Number(c.r && (c.r.cents || c.r.paid)) || 0), 0);
          const line = gname + ' ' + res.how + ' after ' + Math.round((Date.now() - tG) / 1000) + ' s, ' + res.answers + ' answer taps' + (res.clicks ? ', ' + res.clicks + ' screen buttons' : '') + '; server: ' + calls.slice(c0).filter(x => x === 'v2GameStart').length + ' start, ' + acc.length + ' saves accepted, ' + ref.length + ' refused' + (ref.length ? ' ' + JSON.stringify(why) : '') + (MONEY ? '; paid ' + cents + ' cents (server)' : '') + (saves[0] ? '; save keys ' + Object.keys(saves[0].r || {}).join(',') : '');
          const ge = w.errs.slice(e0);
          if (ge.length) bad(tg + ': page errors while the game ran: ' + ge.slice(0, 2).join(' | '));
          if (res.how !== 'played to its end') { bad(tg + ': ' + line); await pg.screenshot({ path: shot(k + '-stuck-game') }); const x = await fr.$('.half-exit'); if (x) await x.click({ force: true }).catch(() => {}); }
          else if (!saves.length || ref.length) bad(tg + ': ' + line); else ok(tg + ': ' + line);
          gameLog.push({ boy: b.tag, W, lesson: page, line, res, saves: saves.length, acc: acc.length, ref: ref.length, why });
        }
        await pg.waitForTimeout(2000);
        const bk = pg.locator('button:visible', { hasText: /^\s*Back to /i }).first();
        if (await bk.count()) await bk.click({ timeout: 5000 }).catch(() => {}); else { bad(tg + ': no "Back to ..." after the lesson'); await pg.screenshot({ path: shot(k + '-no-back') }); await pg.locator('.lplay .lclose').first().click({ timeout: 5000, force: true }).catch(() => {}); }
        await pg.waitForTimeout(1500);
        const cs = calls.slice(c0); const recv = ['v2LessonStart', 'v2LessonSave', 'v2bFinished'].filter(f => !cs.includes(f));
        if (recv.length) bad(tg + ': the server never got ' + recv.join(', ')); else ok(tg + ': the server received his lesson and saved it (v2LessonStart, v2LessonSave, v2bFinished)');
        const after = await tiles(pg), nx = after.find(t => t.startsWith(subs[k] + ' '));
        if (!nx || nx === ttl) bad(tg + ': back on his desk the ' + subs[k] + ' tile did not move on: ' + JSON.stringify(nx || after)); else ok(tg + ': back on his desk, ' + subs[k] + ' now shows the next lesson: ' + nx.slice(0, 70));
      }
      await pg.screenshot({ path: shot('8-desk-after') });
      /* a fresh sign-in (a new page): his day moved on in every subject he finished */
      const tk = (await run('msSignInCode', b.code, 'v2')).result, day = (await run('v2bMyDay', tk.token)).result, moved = [], same = [];
      for (const p of b.plan.filter(p => p.key === b.only)) { const s = (day.subjects || []).find(x => x.key === p.key) || {}; if (s.lesson && s.lesson.id === p.id) same.push(p.key + ' ' + p.id); else moved.push(p.key + ' -> ' + (s.lesson ? s.lesson.id : '(' + s.note + ')')); }
      if (same.length) bad(tag + ': after finishing, his day still gives ' + same.join(', ')); else ok(tag + ': the server moved him on: ' + moved.join(', '));
      await w.ctx.close(); w = await open(W, Hh);
      if (!await signIn(w.pg, b, shot('9-desk-next-day'))) bad(tag + ': a fresh sign-in did not open his desk'); else ok(tag + ': fresh sign-in desk: ' + (await tiles(w.pg)).join(' | '));
      if (w.errs.length) bad(tag + ': page errors: ' + w.errs.slice(0, 2).join(' | '));
    } catch (e) { bad(tag + ': crashed: ' + String(e).slice(0, 240)); }
    finally { try { if (w) await w.ctx.close(); } catch (x) {} }
  }
  out.calls = [...new Set(calls)]; out.games = gameLog;
  fs.rmSync(dist, { recursive: true, force: true });
  return out;
};
if (require.main === module) (async () => { const b = await require('playwright').chromium.launch(); const r = await module.exports(b); await b.close();
  console.log('calls: ' + (r.calls || []).join(' ') + '\nFAILS ' + r.fails.length + '\nOKS ' + r.oks.length); process.exit(r.fails.length ? 1 : 0); })();
