/* THE GAME DUEL look harness (Games row G-E8, docs/games/designs/G-E8.md; master prompt 2.0, gate 6):
   two made-up boys play a real Game Duel on two kid pages; every Arena call runs on the real server code (server/runtime.js) with made-up
   boys only. The host (Grade 5, on Times 7) opens a Times 7 duel from the Games tile; the guest (Grade 6, past Times 7) joins with the code;
   both answer all 10 (the host misses question 4); pictures of every screen. Pictures go to OUT (default: a folder in the system temp
   folder), never into the project (master prompt: no screenshots stored in the project).
   Run: node tools/screens/game-duel.js            (1366x768)
        W=390 H=844 node tools/screens/game-duel.js (phone) */
const path0 = require('path'), ROOT = path0.join(__dirname, '..', '..'), vm = require('vm'), OUT = process.env.OUT || path0.join(require('os').tmpdir(), 'game-duel-shots');
require('fs').mkdirSync(OUT, { recursive: true });
const src = require('fs').readFileSync(ROOT + '/tests/run.js', 'utf8');
const FAKE = eval('(' + /const FAKE = (\(\{ tools, parts \}\) => \{[\s\S]*?\n\});/.exec(src)[1] + ')');
const B = require(ROOT + '/tests/lib/build.js'), { chromium } = require('playwright'), { createRuntime } = require(ROOT + '/server/runtime.js');
const BOOK = 'SELFTEST_GDX', store = { books: {}, props: { SCHOOL_STAGING_DATABASE_ID: BOOK } }, rt = createRuntime({ store });
const ev = s => JSON.parse(vm.runInContext('JSON.stringify(' + s + ')', rt.ctx)), res = (fn, ...a) => { try { return rt.call(fn, a); } catch (e) { return { error: String(e && e.message || e) }; } };
const TABLES = ev('TABLES'), bk = store.books[BOOK] = { tabs: {}, order: [] };
TABLES.forEach(n => { bk.tabs['TL ' + n] = { rows: [['Record ID', 'Record JSON', 'Updated at (UTC)', 'Updated by']] }; bk.order.push('TL ' + n); });
res('msBootstrap');
const H = (s, c) => vm.runInContext('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')', rt.ctx);
const boys = [['TESTGDX1', 'Made-up Ari', '7531', 'grade 5'], ['TESTGDX2', 'Made-up Benny', '7532', 'grade 6']];
const roster = bk.tabs.MS_Roster.rows; boys.forEach((b, i) => { const row = roster[0].map(() => ''); row[0] = b[0]; row[1] = b[1]; row[5] = 's' + i; row[6] = H('s' + i, b[2]); row[7] = true; row[8] = b[3]; roster.push(row); });
const tok = [res('msSignInFast', '7531').token, res('msSignInFast', '7532').token];
const put = (sid, game, upto) => vm.runInContext(`(function () { var G = GC_GAMES['${game}'], st = gcState_('${sid}', '${game}'), i = gcIdx_(G, '${upto}');
  G.levels.slice(0, i).forEach(function (lv) { st.lv[lv.id] = { s: 'built' }; }); st.days['2026-12-07'] = { f: 1 }; gcPutState_('${sid}', '${game}', st); })()`, rt.ctx);
const GAME = process.env.GAME || 'sky', LV = process.env.LV || 'M7', GR = (process.env.GRADES || '5,6').split(',').map(Number);
const nextOf = (g, id) => ev(`(function () { var L = GC_GAMES['${g}'].levels, i = gcIdx_(GC_GAMES['${g}'], '${id}'); return L[Math.min(L.length - 1, i + 2)].id; })()`);
put('TESTGDX1', GAME, LV); put('TESTGDX1', GAME === 'sky' ? 'tower' : 'sky', GAME === 'sky' ? 'S1' : 'M3'); put('TESTGDX2', GAME, nextOf(GAME, LV));
roster.forEach(r => { if (r[0] === 'TESTGDX1') r[8] = 'grade ' + GR[0]; if (r[0] === 'TESTGDX2') r[8] = 'grade ' + GR[1]; });
const W = +(process.env.W || 1366), Hh = +(process.env.H || 768), tag = GAME + '-' + LV + '-' + W + 'x' + Hh;
(async () => {
  const K = B.kid(), km = require(ROOT + '/tests/lib/kidmap.js')(), browser = await chromium.launch();
  const open = async who => {
    const ctx = await browser.newContext({ viewport: { width: W, height: Hh }, deviceScaleFactor: 1 }); await ctx.addInitScript(FAKE, K);
    const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
    await pg.exposeFunction('__srv', (fn, args) => JSON.stringify(res(fn, tok[who], ...args.slice(1))));
    await pg.route('**/*', r => { const u = r.request().url(); if (u === 'http://app.test/') return r.fulfill({ contentType: 'text/html', body: K.page });
      const m = /^http:\/\/app\.test\/(.+)$/.exec(u.split('?')[0]), fs = require('fs'), path = require('path');
      if (m) for (const base of [ROOT + '/web/public', ROOT + '/web', ROOT, ROOT + '/art']) { const f = path.join(base, decodeURIComponent(m[1])); if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ path: f }); }
      return r.abort(); });
    await pg.goto('http://app.test/');
    await pg.waitForFunction(() => window.TLT && typeof BANK_ALL !== 'undefined' && Object.keys(BANK_ALL).length > 500, null, { timeout: 180000 }); await pg.waitForTimeout(6000);
    await pg.evaluate(([M, id, name, grade]) => {
      const G = window.google.script.run;
      const chain = (okf, nof) => new Proxy({}, { get(_, k) { if (k === 'withSuccessHandler') return f => chain(f, nof); if (k === 'withFailureHandler') return f => chain(okf, f); if (k === 'withUserObject') return () => chain(okf, nof);
        if (/^ar/.test(k)) return (...a) => { window.__srv(k, a).then(j => { const v = JSON.parse(j); if (v && v.error && !v.code) { nof && nof(new Error(v.error)); } else okf && okf(v); }); };
        let b = G; if (okf) b = b.withSuccessHandler(okf); if (nof) b = b.withFailureHandler(nof); return (...a) => b[k](...a); } });
      Object.defineProperty(window.google.script, 'run', { configurable: true, get: () => chain(null, null) });
      const MM = JSON.parse(JSON.stringify(M)); MM.sid = id; MM.grade = grade; window.TL_MAP = MM; SRV.token = 't'; SRV.pendingEv = SRV.pendingEv || [];
      A.st = loadStudent({ id, name }); A.st.skills = A.st.skills || {}; A.view = 'hub'; A.play = null; render(); SHK.closeAll(); SHK.go('arena');
    }, [km.map, boys[who][0], boys[who][1], GR[who]]);
    await pg.waitForTimeout(800); return { pg, errs };
  };
  const [P, Q] = [await open(0), await open(1)];
  const shot = async (p, n) => { await p.pg.screenshot({ path: OUT + '/' + tag + '-' + n + '.png' }); };
  const click = async (p, sel) => { const ok = await p.pg.evaluate(sel => { const b = document.querySelector('#shk-arena ' + sel); if (b) b.click(); return !!b; }, sel); if (!ok) throw new Error('no ' + sel); await p.pg.waitForTimeout(400); };
  await click(P, '[data-cy="new"]'); await P.pg.waitForTimeout(800); await shot(P, '1-subjects');
  await click(P, '[data-cy="subj"][data-k="GAMES"]'); await shot(P, '2-levels');
  await click(P, '[data-cy="gall"][data-g="' + GAME + '"]').catch(() => {}); await click(P, `[data-cy="glv"][data-g="${GAME}"][data-l="${LV}"]`); await P.pg.waitForTimeout(800); await shot(P, '3-code');
  const c = await P.pg.evaluate(() => window.SHC.arena.m.code);
  /* Benny joins with the code */
  await click(Q, '[data-cy="join"]'); for (const d of c) await click(Q, `[data-cy="key"][data-k="${d}"]`);
  await Q.pg.waitForTimeout(1500); await shot(Q, '4-countdown');
  await Q.pg.waitForFunction(() => window.SHC.arena.v === 'play', null, { timeout: 15000 }); await P.pg.waitForFunction(() => window.SHC.arena.v === 'play', null, { timeout: 15000 });
  await P.pg.waitForTimeout(300); await shot(P, '5-duel');
  const right = ev(`arGet_('${c}').a`), nO = ev(`arGet_('${c}').qs.map(function (q) { return q.o.length; })`);
  const N = ev(`arGet_('${c}').qs.length`); for (let i = 0; i < N; i++) {
    for (const [p, wrongAt] of [[P, 3], [Q, -1]]) { const k = i === wrongAt ? (right[i] + 1) % nO[i] : right[i];
      await p.pg.waitForFunction(i => window.SHC.arena.i === i && window.SHC.arena.v === 'play', i, { timeout: 8000 }).catch(() => {});
      await p.pg.evaluate(sel => { const b = document.querySelector(sel); if (b) b.click(); }, `#shk-arena .cy-op[data-cy="ans"][data-k="${k}"]`); }
    if (i === 3) { await P.pg.waitForTimeout(300); await shot(P, '6-miss'); }
    await P.pg.waitForTimeout(1400);
  }
  await P.pg.waitForFunction(() => window.SHC.arena.v === 'done' && window.SHC.arena.reveal === 2, null, { timeout: 15000 }).catch(() => {});
  await P.pg.waitForTimeout(800); await shot(P, '7-end-host'); await P.pg.evaluate(() => { const r = document.querySelector('#shk-arena .cy-rv'); if (r) r.scrollIntoView({ block: 'center' }); }); await P.pg.waitForTimeout(300); await shot(P, '8-end-review');
  console.log('pictures in ' + OUT); console.log(JSON.stringify({ res: ev(`arGet_('${c}').res`), errsP: P.errs, errsQ: Q.errs, ev: await P.pg.evaluate(() => SRV.pendingEv.slice(-3).map(e => e.skill + ' ' + e.phase + ' ' + e.ok)) }));
  await browser.close();
})().catch(e => { console.log('CRASH', e && e.stack || e); process.exit(1); });
