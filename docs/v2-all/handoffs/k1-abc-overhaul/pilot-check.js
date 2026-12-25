/* K1-ABC-OVERHAUL pilot check: robot play at 1366 and 390, keys only, touch only, idle, a struggling boy. node pilot.js (from repo root) */
const path = require('path'), fs = require('fs'), R = process.cwd(), K = require(R + '/v2/tests/k-abc-unit1.js');
const fails = [], oks = [], bad = m => { fails.push(m); console.log('FAIL', m); }, ok = m => { oks.push(m); console.log('ok', m); };
const P = pg => pg.evaluate(() => Object.assign({}, window.__pilot, { log: undefined, abc: { rounds: window.__abc.rounds, firstTry: window.__abc.firstTry, name: window.__abc.name, said: window.__abc.said.slice() }, quiet: window.TLS ? !!window.TLS.pilotQuiet : 'noTLS' }));
const want = { hear: 5, build: 3, blend: 2 };
async function waitPhase(pg, ph, ms = 60000) { await pg.waitForFunction(p => window.__pilot && window.__pilot.phase === p && window.__abc.nextScreen(), ph, { timeout: ms, polling: 100 }); }
async function nextIs(pg) { return pg.evaluate(() => { const s = window.__abc.next; if (!s) return null; const f = s.from || s.at; return f && f.data ? (f.data.head ? 'head' : f.name + (f.data.k != null ? f.data.k : '')) : null; }); }
async function steps(pg) { return pg.evaluate(() => window.__abc.step || 0); }
(async () => {
  const { chromium } = require('playwright'), b = await chromium.launch(), dist = K.build(); const only = process.env.ONLY || 'robot,keys,touch,idle,struggle';
  for (const f of ['units/upilot.js']) if (!fs.existsSync(path.join(dist, 'k-abc', f))) bad(f + ' not built');
  for (const pic of ['magnet', 'muffin', 'six', 'sandbox', 'sunset', 'hen', 'jet', 'rug', 'wig', 'yak']) if (!fs.existsSync(path.join(dist, 'pics', 'kabc-pic-' + pic + '-cut.webp'))) bad('pic not built: ' + pic);
  const shotDir = process.env.SHOTS;
  /* 1. robot: every mission to the end at both sizes; all own rounds first-try, nothing helped, guided never counted */
  if (only.includes('robot')) for (const g of ['hear', 'build', 'blend']) for (const [w, h] of [[1366, 768], [390, 844]]) {
    const L = g + ' ' + w, { ctx, pg, errs, outside } = await K.open(b, dist, w, h, '/k-abc/play.html?u=pilot&g=' + g + '&fast=1');
    try { const shot = shotDir ? async nm => { if (/round2|round3/.test(nm)) await pg.screenshot({ path: shotDir + '/' + g + '-' + w + '-' + nm + '.png' }); } : null;
      const r = await K.play(pg, { shot, limit: 180000 }); const p = await P(pg);
      if (!p.done) bad(L + ': not done'); if (p.ownFirst !== want[g] || p.own !== want[g]) bad(L + ': own ' + p.own + ' first ' + p.ownFirst + ' (want ' + want[g] + ')');
      if (p.helped) bad(L + ': helped ' + p.helped); if (!p.guided) bad(L + ': no guided try'); if (p.abc.firstTry !== want[g] || p.abc.rounds !== want[g]) bad(L + ': engine counted ' + p.abc.firstTry + '/' + p.abc.rounds + ' (guided/demo must not count)');
      if (p.quiet !== true && p.quiet !== 'noTLS') bad(L + ': TLS not quiet'); if (errs.length) bad(L + ': page errors ' + errs.join(' | ')); if (outside.length) bad(L + ': outside ' + outside.join(','));
      p.abc.said.forEach(t => { if (t.split(/\s+/).length > 12) bad(L + ': long line ' + t); if (/(^|[^'\w])[b-hj-zB-HJ-Z](?=[\s!,.?]|$)/.test(t) || /\bbites?\b/i.test(t)) bad(L + ': letter name or bad word: ' + t); });
      ok(L + ': stars ' + r.stars + ' own ' + p.ownFirst + '/' + p.own + ' guided ' + p.guided + ' lines ' + p.abc.said.length + ' TLS ' + p.quiet);
    } catch (e) { bad(L + ': ' + String(e).slice(0, 300)); } await ctx.close(); }
  /* 2. keys only (arrows + Enter), no mouse after Play */
  if (only.includes('keys')) for (const g of ['hear', 'build', 'blend']) { const L = 'keys ' + g, { ctx, pg, errs } = await K.open(b, dist, 1366, 768, '/k-abc/play.html?u=pilot&g=' + g + '&fast=1');
    try { await pg.waitForFunction(() => window.__abc && window.__abc.ready, null, { timeout: 60000 }); await pg.focus('#play'); await pg.keyboard.press('Enter');
      const t0 = Date.now(); while (Date.now() - t0 < 150000) { const st = await pg.evaluate(() => ({ name: window.__abc.name, step: window.__abc.step || 0, foc: window.__pilot && window.__pilot.focus })); if (st.name === 'end') break;
        const tgt = await nextIs(pg); if (!tgt || !st.foc) { await pg.waitForTimeout(80); continue; }
        if (st.foc !== tgt) { await pg.keyboard.press('ArrowRight'); await pg.waitForTimeout(40); continue; }
        await pg.keyboard.press('Enter'); await pg.waitForFunction(s => (window.__abc.step || 0) !== s || window.__abc.name === 'end', st.step, { timeout: 8000, polling: 50 }).catch(() => {}); }
      const p = await P(pg); if (!p.done || p.ownFirst !== want[g]) bad(L + ': done ' + p.done + ' own ' + p.ownFirst + '/' + p.own); else if (!p.keys) bad(L + ': no keys counted'); else ok(L + ': finished with keys only (' + p.keys + ' presses), own ' + p.ownFirst + '/' + p.own);
      if (errs.length) bad(L + ': page errors ' + errs.join(' | ')); } catch (e) { bad(L + ': ' + String(e).slice(0, 300)); } await ctx.close(); }
  /* 3. touch only on a phone: taps (no drags) */
  if (only.includes('touch')) for (const g of ['hear', 'blend', 'build']) { const L = 'touch ' + g, { ctx, pg, errs } = await K.open(b, dist, 390, 844, '/k-abc/play.html?u=pilot&g=' + g + '&fast=1', { hasTouch: true, isMobile: true });
    try { await pg.waitForFunction(() => window.__abc && window.__abc.ready, null, { timeout: 60000 }); await pg.tap('#play', { force: true });
      const t0 = Date.now(); while (Date.now() - t0 < 150000) { const st = await pg.evaluate(() => ({ name: window.__abc.name, step: window.__abc.step || 0, n: window.__abc.nextScreen() })); if (st.name === 'end') break; if (!st.n) { await pg.waitForTimeout(80); continue; }
        await pg.touchscreen.tap(Math.round(st.n.x), Math.round(st.n.y)); await pg.waitForFunction(s => (window.__abc.step || 0) !== s || window.__abc.name === 'end', st.step, { timeout: 8000, polling: 50 }).catch(() => {}); }
      const p = await P(pg); if (!p.done || p.ownFirst !== want[g]) bad(L + ': done ' + p.done + ' own ' + p.ownFirst + '/' + p.own); else ok(L + ': finished with taps only, own ' + p.ownFirst + '/' + p.own);
      if (errs.length) bad(L + ': page errors ' + errs.join(' | ')); } catch (e) { bad(L + ': ' + String(e).slice(0, 300)); } await ctx.close(); }
  /* 4. idle: he waits 6 s in each phase: the ask repeats, nothing is answered or counted */
  if (only.includes('idle')) for (const g of ['hear', 'build', 'blend']) { const L = 'idle ' + g, { ctx, pg, errs } = await K.open(b, dist, 1366, 768, '/k-abc/play.html?u=pilot&g=' + g + '&fast=1&idle=1500');
    try { await pg.waitForFunction(() => window.__abc && window.__abc.ready, null, { timeout: 60000 }); await pg.click('#play', { force: true });
      await waitPhase(pg, 'guided'); const a = await P(pg); await pg.waitForTimeout(6000); const b2 = await P(pg);
      await waitPhase(pg, 'guided'); const before = await P(pg);
      if (b2.idle < 2) bad(L + ': the ask did not repeat (' + b2.idle + ')'); if (b2.own !== a.own || b2.guided !== a.guided || b2.abc.rounds !== a.abc.rounds || b2.phase !== 'guided') bad(L + ': something counted while idle');
      /* now play the guided, and idle again in his own part */
      const t0 = Date.now(); while (Date.now() - t0 < 60000) { const ph = await pg.evaluate(() => window.__pilot.phase); if (ph === 'own') break; const n = await pg.evaluate(() => window.__abc.nextScreen()); if (n) { if (n.kind === 'drag') { await pg.mouse.move(n.x, n.y); await pg.mouse.down(); await pg.mouse.move((n.x + n.x2) / 2, (n.y + n.y2) / 2); await pg.mouse.move(n.x2, n.y2); await pg.mouse.up(); } else await pg.mouse.click(n.x, n.y); } await pg.waitForTimeout(300); }
      await waitPhase(pg, 'own'); const c = await P(pg); await pg.waitForTimeout(6000); const d = await P(pg);
      if (d.idle <= c.idle) bad(L + ': no repeat in his own part'); if (d.own !== c.own || d.ownFirst !== c.ownFirst || d.abc.rounds !== c.abc.rounds || d.abc.name === 'end') bad(L + ': counted while idle (own ' + c.own + '->' + d.own + ')');
      else ok(L + ': idle repeats ' + d.idle + ', nothing counted (own ' + d.own + ', engine rounds ' + d.abc.rounds + ')');
      if (errs.length) bad(L + ': page errors ' + errs.join(' | ')); } catch (e) { bad(L + ': ' + String(e).slice(0, 300)); } await ctx.close(); }
  /* 5. struggling: two misses on his first own item -> shown again, a NEW item, that item never counts */
  if (only.includes('struggle')) for (const g of ['hear', 'blend', 'build']) { const L = 'struggle ' + g, { ctx, pg, errs } = await K.open(b, dist, 1366, 768, '/k-abc/play.html?u=pilot&g=' + g + '&fast=1');
    try { await pg.waitForFunction(() => window.__abc && window.__abc.ready, null, { timeout: 60000 }); await pg.click('#play', { force: true });
      let wr = 0; const t0 = Date.now(); while (Date.now() - t0 < 180000) { const st = await pg.evaluate(() => ({ name: window.__abc.name, step: window.__abc.step || 0, ph: window.__pilot && window.__pilot.phase, n: window.__abc.nextScreen(), w: window.__abc.wrongScreen(), m: window.__pilot && window.__pilot.misses })); if (st.name === 'end') break; if (!st.n) { await pg.waitForTimeout(80); continue; }
        let a = st.n; if (st.ph === 'own' && wr < 2 && st.w && (g !== 'blend' || st.n.kind === 'tap')) { a = st.w; wr++; }   /* blend: miss on the picture pick (joining is not scored) */
        if (a.kind === 'drag') { await pg.mouse.move(a.x, a.y); await pg.mouse.down(); for (let i = 1; i <= 4; i++) await pg.mouse.move(a.x + (a.x2 - a.x) * i / 4, a.y + (a.y2 - a.y) * i / 4); await pg.mouse.up(); } else await pg.mouse.click(a.x, a.y);
        if (a === st.w) await pg.waitForFunction(m => window.__pilot.misses > m, st.m, { timeout: 8000, polling: 50 }).catch(() => {}); else await pg.waitForFunction(s => (window.__abc.step || 0) !== s || window.__abc.name === 'end', st.step, { timeout: 8000, polling: 50 }).catch(() => {}); }
      const p = await P(pg); const firstOwn = want[g];
      if (!p.done) bad(L + ': not done'); if (wr < 2) bad(L + ': only ' + wr + ' wrong moves made'); if (!p.reteach) bad(L + ': no reteach after 2 misses');
      if (g === 'hear') { if (p.ownFirst !== firstOwn || p.own !== firstOwn) bad(L + ': the missed item should be replaced by a new one: own ' + p.ownFirst + '/' + p.own); }
      else if (p.ownFirst !== firstOwn - 1 || p.helped !== 1) bad(L + ': the helped item must not count: first ' + p.ownFirst + ' helped ' + p.helped);
      const why = p.abc.said.filter(t => /We need mmm|first sound|Look for a stick|We made|Not yet\. First/.test(t)); if (!why.length) bad(L + ': no reason said');
      ok(L + ': wrong ' + wr + ', reteach ' + p.reteach + ', own first ' + p.ownFirst + '/' + p.own + ' helped ' + p.helped + ' engine ' + p.abc.firstTry + '/' + p.abc.rounds + '; reason: "' + (why[0] || '') + '"');
      if (errs.length) bad(L + ': page errors ' + errs.join(' | ')); } catch (e) { bad(L + ': ' + String(e).slice(0, 300)); } await ctx.close(); }
  console.log('FAILS', fails.length, 'OK', oks.length); fs.rmSync(dist, { recursive: true, force: true }); await b.close();
})();
