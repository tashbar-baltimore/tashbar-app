/* JOURNEY-K1 (session_012D4Av6HF3r7TXAumKnNgpV): JOURNEY-G24's probe; a game frame is any /k-<name>/ folder too (K ABC at /k-abc/). Run: JG=G0,G1 node docs/v2-all/handoffs/journey-k1/journey.js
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
const R = path.resolve(__dirname, '..', '..', '..', '..'), S = path.join(R, 'server') + '/';
const { fake } = require(S + 'fakefs.js'), { FsServer } = require(S + 'fsstore.js'), { createRuntime } = require(S + 'runtime.js');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.svg': 'image/svg+xml', '.glb': 'model/gltf-binary', '.woff2': 'font/woff2', '.ogg': 'audio/ogg', '.wav': 'audio/wav' };
const SHOTS = process.env.JSHOTS || '/tmp/journey-k1'; fs.mkdirSync(SHOTS, { recursive: true });
const ROUND = +(process.env.JROUND || 20000);

module.exports = async function (browser) {
  const out = { fails: [], oks: [], notes: [] }, bad = m => { out.fails.push(m); console.log('FAIL ' + m); }, ok = m => { out.oks.push(m); console.log('ok   ' + m); }, note = m => { out.notes.push(m); console.log('note ' + m); };
  const probe = createRuntime({ store: { books: {}, props: {} } }), ev = x => vm.runInContext(x, probe.ctx), H = (s, c) => ev('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')');
  const LADDER = JSON.parse(ev('JSON.stringify(V2_LADDER)')), CAND = JSON.parse(ev('JSON.stringify(typeof V2_CANDIDATE === "undefined" ? [] : V2_CANDIDATE)'));
  const gOf = {}; LADDER.forEach(L => L.rungs.forEach(r => { gOf[L.key + ' ' + r.k] = Number(r.g); }));
  const firstRung = (key, g) => { const L = LADDER.find(x => x.key === key); const r = L && L.rungs.find(r => Number(r.g) === g); return r ? r.k : 'none'; };
  const GR = (process.env.JG || 'G5,G6,G7').split(',').map(t => +t.replace(/\D/g, ''));
  const SIZES = (process.env.JW || '1366,390').split(',').map(Number);
  const KIDS = [];
  SIZES.forEach((W, si) => GR.forEach((g, gi) => KIDS.push({ tag: 'G' + g, g, W, code: '7' + (si + 4) + g + '1', first: ['Nachum', 'Pinchas', 'Reuven', 'Shimshon'][gi % 4] + (si ? 'i' : ''),
    levels: { MATH: firstRung('MATH', g), WORDS: firstRung('WORDS', g), GRAMMAR: firstRung('GRAMMAR', g), READING: firstRung('READING', g) } })));
  const db = fake(0), MAIN = 'SELFTEST_900571', props = Object.assign({ SCHOOL_STAGING_DATABASE_ID: MAIN, V2B_TEST_GRADES: GR.join(',') }, process.env.JAPPROVED_EMPTY ? { V2B_TEST_APPROVED: '[]' } : {});  /* JOURNEY-G24: real approved list unless JAPPROVED_EMPTY=1 */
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
  const run = (fn, ...a) => srv.run(fn, a), calls = []; let pace = Promise.resolve(), paceAt = 0;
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
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await ctx.addInitScript(r => { window.HALF_ROUND_MS = r; window.HALF_DAY = true; if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; }, ROUND);
    await ctx.route('**/*', async r => { const u = new URL(r.request().url());
      if (u.host === 'api.test') { let res; try { const b = JSON.parse(r.request().postData() || '{}'); calls.push(b.fn);
          const gap = { v2LessonSave: 1600, v2GameSave: 700 }[b.fn]; if (gap) { const go = pace.then(() => new Promise(ok => setTimeout(ok, Math.max(0, gap - (Date.now() - paceAt))))); pace = go.then(() => { paceAt = Date.now(); }); await go; paceAt = Date.now(); }
          const x = await run(b.fn, ...(b.args || [])); res = x.error ? { ok: false, error: x.error } : { ok: true, result: x.result };
          if (x.error && /^v2/.test(b.fn)) note('server said no to ' + b.fn + ': ' + String(x.error).slice(0, 120)); } catch (e) { res = { ok: false, error: String(e).slice(0, 200) }; }
        return r.fulfill({ contentType: 'application/json', body: JSON.stringify(res) }); }
      if (u.host === 'v2.test') { let p = decodeURIComponent(u.pathname); if (p.endsWith('/')) p += 'index.html'; const f = path.join(dist, p.slice(1));
        if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await pg.goto('http://v2.test/'); await pg.waitForTimeout(1500);
    return { ctx, pg, errs };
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
      const subs = t0.map(t => t.split(' ')[0] === 'Word' ? 'Word Study' : t.split(' ')[0]);
      for (let k = 0; k < subs.length; k++) {
        const cur = await tiles(pg), ki = cur.findIndex(t => t.startsWith(subs[k] + ' ')), ttl = cur[ki] || subs[k], tg = tag + ' [' + ttl.slice(0, 60) + ']', c0 = calls.length, e0 = w.errs.length;
        if (ki < 0) { bad(tg + ': no tile for ' + subs[k] + ' on his desk'); continue; }
        const tl = pg.locator('.dktile').nth(ki); await tl.click({ timeout: 10000 });
        const fe = await pg.waitForSelector('.lplay iframe', { timeout: 15000 }).catch(() => null);
        if (!fe) { bad(tg + ': the tile did not open the lesson'); await pg.screenshot({ path: shot(k + '-stuck-tile') }); continue; }
        const fr = await fe.contentFrame(); await fr.waitForFunction(() => window.PV && document.querySelector('#next'), null, { timeout: 30000 }).catch(() => {});
        const page = fr.url().replace(/^.*v2\.test\//, '').replace(/\.html.*$/, '');
        const pgF = new Proxy(fr, { get: (t, p) => p === 'screenshot' ? (o => pg.screenshot(o)) : p === 'evaluate' ? (async (...a) => { await fr.waitForTimeout(300); return t.evaluate(...a); }) : (typeof t[p] === 'function' ? t[p].bind(t) : t[p]) });
        const rbad = [], gameFrame = () => pg.frames().find(f => f !== fr && f !== pg.mainFrame() && /\/games\/|\/k-[a-z]+\/|\/lab\//.test(f.url()));
        const tL = Date.now(), played = robot(pgF, page, W, Hh, W < 500, m => rbad.push(m), { picks: [] }, new Set()).then(() => 'ended', e => 'stopped: ' + String(e.message).split('\n')[0]);
        let gfr = null, how = null; for (let i = 0; i < 900 && !gfr; i++) { gfr = gameFrame(); if (!gfr) how = await Promise.race([played, pg.waitForTimeout(1000).then(() => null)]); if (how && !gfr) { await pg.waitForTimeout(4000); gfr = gameFrame(); break; } }
        if (rbad.length) bad(tg + ': the lesson robot: ' + rbad.slice(0, 3).join(' | '));
        await pg.screenshot({ path: shot(k + '-a-lesson-end') });
        const lsec = Math.round((Date.now() - tL) / 1000);
        if (!gfr) { const halfLess = await fr.evaluate(() => !!(window.PV && PV.L && !PV.L.game)).catch(() => null);
          if (halfLess) note(tg + ': ' + page + ' names no game (its Done came after ' + lsec + ' s)'); else bad(tg + ': passing the check did not open the game (' + (how || 'timeout') + ', ' + lsec + ' s)'); }
        else {
          ok(tg + ': ' + page + ' answered with taps in ' + lsec + ' s; its game opened: ' + gfr.url().replace(/^.*v2\.test/, '').slice(0, 80));
          await pg.waitForTimeout(4000); await pg.screenshot({ path: shot(k + '-b-game') });
          if (process.env.JHOME) { await pg.waitForTimeout(3000); const hm = await gfr.$('#home'); if (hm) { await hm.click({ force: true }).catch(() => {}); await pg.waitForTimeout(3000);
            const st = await fr.evaluate(() => ({ log: window.PV && PV.log ? Object.assign({}, PV.log) : null, done: document.body.innerText.replace(/\s+/g, ' ').slice(0, 200) })).catch(e => String(e));
            note(tg + ': JHOME tapped the game\'s home 3 s after it opened: ' + JSON.stringify(st)); await pg.screenshot({ path: shot(k + '-home-tapped') }); } else note(tg + ': JHOME: no #home in this game'); }
          const back = await fr.waitForSelector('.half-round button', { timeout: ROUND + 60000 }).catch(() => null);
          const ge = w.errs.slice(e0);
          if (ge.length) bad(tg + ': page errors while the game ran: ' + ge.slice(0, 2).join(' | '));
          if (!back) { bad(tg + ': the game\'s day-round never ended with "Great playing!"'); await pg.screenshot({ path: shot(k + '-stuck-game') }); const x = await fr.$('.half-exit'); if (x) await x.click({ force: true }).catch(() => {}); }
          else { await back.click(); ok(tg + ': the game ran one round with no page error and handed back'); }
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
      for (const p of b.plan) { const s = (day.subjects || []).find(x => x.key === p.key) || {}; if (s.lesson && s.lesson.id === p.id) same.push(p.key + ' ' + p.id); else moved.push(p.key + ' -> ' + (s.lesson ? s.lesson.id : '(' + s.note + ')')); }
      if (same.length) bad(tag + ': after finishing, his day still gives ' + same.join(', ')); else ok(tag + ': the server moved him on: ' + moved.join(', '));
      await w.ctx.close(); w = await open(W, Hh);
      if (!await signIn(w.pg, b, shot('9-desk-next-day'))) bad(tag + ': a fresh sign-in did not open his desk'); else ok(tag + ': fresh sign-in desk: ' + (await tiles(w.pg)).join(' | '));
      if (w.errs.length) bad(tag + ': page errors: ' + w.errs.slice(0, 2).join(' | '));
    } catch (e) { bad(tag + ': crashed: ' + String(e).slice(0, 240)); }
    finally { try { if (w) await w.ctx.close(); } catch (x) {} }
  }
  out.calls = [...new Set(calls)];
  fs.rmSync(dist, { recursive: true, force: true });
  return out;
};
if (require.main === module) (async () => { const b = await require('playwright').chromium.launch(); const r = await module.exports(b); await b.close();
  console.log('calls: ' + (r.calls || []).join(' ') + '\nFAILS ' + r.fails.length + '\nOKS ' + r.oks.length); process.exit(r.fails.length ? 1 : 0); })();
