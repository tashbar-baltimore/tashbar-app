/* REV-G-YARD-5 cold play (reviewer, not the builder). Real input only: keys at 1366, touch taps at 390. window.__yard is read, never written.
   Right answers come from the same bank the page uses. Usage: node play.cjs <lv> <1366|390> <orders> [missOrders comma] */
const { chromium, devices } = require('playwright');
const lv = process.argv[2] || 'B1', size = +(process.argv[3] || 1366), N = +(process.argv[4] || 6), missS = process.argv[5] || '';
const MISS = missS ? missS.split(',').map(Number) : [], SHOTS = process.env.SHOTS || '';
const log = (...a) => console.log(...a);
(async () => {
  const b = await chromium.launch();
  const ctx = size === 390 ? await b.newContext({ ...devices['iPhone 13'], viewport: { width: 390, height: 844 } }) : await b.newContext({ viewport: { width: 1366, height: 768 } });
  const pg = await ctx.newPage(), errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await pg.addInitScript(() => { window.__YARD_ROBOT = { fork: 'right', speed: 8 }; localStorage.setItem('yard2', JSON.stringify({ lv: {}, miss: {}, chSeen: { c00: 1, c0: 1, c2: 1 } })); });
  await pg.goto('http://localhost:8877/games/yard/index.html?lv=' + lv);
  const st = () => pg.evaluate(() => { const s = window.__yard.state(), c = window.__yard.W.cab.state(), i = window.__yard.inp(); return { tag: (document.querySelector('#card') || { innerText: '' }).innerText.replace(/\s+/g, ' ').slice(0, 60), seq: s.seq, armed: s.armed, cur: s.cur, right: s.R && s.R.right, streak: s.R && s.R.streak, cab: c, busy: !!(window.__yard.cabBusy && window.__yard.cabBusy()), load: i ? (i.m || 0) * 1000 + (i.h || 0) * 100 + (i.t || 0) * 10 + (i.o || 0) : null, wk: window.__yard.W.cab.wagonKind ? window.__yard.W.cab.wagonKind() : null }; });
  const ans = it => pg.evaluate(it => window.YARDBANK.judge(it.lv, it.i, '__').right, it);
  const until = async (f, ms, what) => { const e = Date.now() + ms; while (Date.now() < e) { const s = await st(); if (f(s)) return s; await pg.waitForTimeout(80); } throw new Error('timeout ' + what + ' ' + JSON.stringify(await st()).slice(0, 400)); };
  const shot = async n => { if (SHOTS) await pg.screenshot({ path: SHOTS + '/y-' + lv + '-' + size + '-' + n + '.png' }); };
  const X = { slab: -2.4, beam: 0, block: 2.4 }, KN = { 0: 'slab', 1: 'beam', 2: 'block' };
  const res = { orders: [], wrongLift: 0, drives: 0 };
  /* keys: hold the arrow while watching the crane, let go near the stop (as a boy would) */
  async function drive(tg) {
    { const ks = (await st()).cab.kinds, xs = ks.length === 4 ? [-3.3, -1.1, 1.1, 3.3] : ks.length === 3 ? [-2.4, 0, 2.4] : ks.length === 2 ? [-1.4, 1.4] : [0]; ks.forEach((k, i) => { X[k] = xs[i]; }); }   /* the stack places the page uses (world.js 677) */
    for (let t = 0; t < 30; t++) { const s = (await st()).cab; if (s.over === tg && !s.moving) { res.drives += t; return; }
      let kx = null, kz = null;
      if (tg === 'wagon') { if (s.over !== 'wagon') kz = 'ArrowDown'; } else { if (Math.abs(X[tg] - s.x) > 0.35) kx = X[tg] > s.x ? 'ArrowRight' : 'ArrowLeft'; if (s.z > -2.9) kz = 'ArrowUp'; }
      if (!kx && !kz) { await pg.waitForTimeout(250); continue; }
      if (kx) await pg.keyboard.down(kx); if (kz) await pg.keyboard.down(kz);
      const near = kx && Math.abs(X[tg] - s.x) < 1.2, e = Date.now() + (near ? 25 : 1500); while (Date.now() < e) { const c = (await st()).cab; const okx = !kx || Math.abs(X[tg] - c.x) < 1.0, okz = !kz || (tg === 'wagon' ? c.over === 'wagon' : c.z <= -2.9); if (okx && okz) break; await pg.waitForTimeout(30); }
      if (kx) await pg.keyboard.up(kx); if (kz) await pg.keyboard.up(kz); await pg.waitForTimeout(350); }
    { const z = await st(); await shot('stuck-' + tg); for (const k of ['ArrowRight', 'd', 'ArrowLeft']) { await pg.keyboard.down(k); await pg.waitForTimeout(700); await pg.keyboard.up(k); await pg.waitForTimeout(500); log('  probe ' + k + ' -> x ' + (await st()).cab.x + ' focus ' + (await pg.evaluate(() => document.activeElement && (document.activeElement.id || document.activeElement.tagName)))); } throw new Error('could not drive to ' + tg + ' armed=' + z.armed + ' load=' + z.load + ' ' + JSON.stringify(z.cab) + ' panel: ' + (await pg.evaluate(() => document.body.innerText.replace(/\s+/g, ' '))).slice(0, 300)); } }
  async function grabDrop(kind, n) {   /* n pieces of kind onto the wagon */
    if (size === 390) { for (let j = 0; j < n; j++) { const p = await pg.evaluate(k => window.__yard.W.cab.screenOf(k), kind); await pg.touchscreen.tap(p.x, p.y); await until(s => s.cab.held.n === j + 1, 15000, 'grab'); }
      await pg.tap('#cact'); }
    else { await drive(kind); for (let j = 0; j < n; j++) { await pg.keyboard.press(' '); await until(s => s.cab.held.n === j + 1, 15000, 'grab'); } await drive('wagon'); await pg.keyboard.press(' '); }
    if (process.env.EAGER && kind === 'block') { await pg.waitForTimeout(300); return; }   /* a quick boy: Enter right after the drop starts */
    await until(s => s.cab.held.n === 0 && !s.cab.moving && !s.busy, 20000, 'drop'); }
  async function liftOff(kind, n) {   /* n pieces of kind off his wagon, back to their stack */
    for (let j = 0; j < n; j++) {
      if (size === 390) { const w = await pg.evaluate(() => window.__yard.W.cab.screenOf('wagon')); let got = false;
        for (const dx of [0, -45, 45, -90, 90, -25, 25]) { const s0 = await st(); await pg.touchscreen.tap(w.x + dx, w.y + 10); await until(s => s.cab.held.n > s0.cab.held.n, 15000, 'lift'); await pg.waitForTimeout(200);
          if ((await st()).cab.held.k === kind) { got = true; break; } res.wrongLift++; await pg.tap('#cundo'); await until(s => s.cab.held.n === 0, 8000, 'undo lift'); }
        if (!got) throw new Error('could not lift a ' + kind);
        await pg.tap('#cact'); }
      else { await drive('wagon'); let tries = 0, dir = 'ArrowLeft';
        const seen = []; while ((await st()).wk !== kind && tries++ < 24) { const q = await st(); seen.push(q.cab.x + ':' + q.wk); if (tries === 12) dir = 'ArrowRight'; await pg.keyboard.down(dir); await pg.waitForTimeout(60); await pg.keyboard.up(dir); await pg.waitForTimeout(300); }
        if ((await st()).wk !== kind) { await shot('stuck-lift'); throw new Error('keys: could not put the hook over a ' + kind + ' load ' + (await st()).load + ' order ' + JSON.stringify((await st()).cur) + ' seen ' + seen.join(' ')); }
        await pg.keyboard.press(' '); await until(s => s.cab.held.n > 0, 15000, 'lift key');
        if ((await st()).cab.held.k !== kind) { res.wrongLift++; log('  lifted ' + (await st()).cab.held.k + ' wanted ' + kind); }
        await drive(kind); await pg.keyboard.press(' '); }
      await until(s => s.cab.held.n === 0 && !s.cab.moving, 20000, 'put back'); await pg.waitForTimeout(600); log('  AFTERLIFT', JSON.stringify(await pg.evaluate(() => { const b = document.querySelector('#send'); return { dis: b && b.disabled, txt: b && b.textContent, v: window.__yard.inp && window.__yard.inp().v }; })), 'load', (await st()).load); } }
  await pg.waitForFunction(() => window.__yard && window.__yard.W && window.__yard.W.cab, null, { timeout: 120000 }); await until(s => s.armed && s.cur, 120000, 'first order'); await shot('0-first');
  for (let o = 1; o <= N; o++) {
    const s = await until(s => s.armed && s.cur && !s.cab.moving, 150000, 'order ' + o); const it = s.cur, a = await ans(it), t0 = Date.now(); let want = Number(a), how = '';
    const wrong = MISS.includes(o); if (wrong && !it.pick) want = want + 10;
    if (it.pick) { how = 'pick'; await pg.waitForFunction(() => [...document.querySelectorAll('.yd-wpick')].length && [...document.querySelectorAll('.yd-wpick')].every(b => !b.disabled), null, { timeout: 15000 });
      let j = it.pick.map(String).indexOf(String(a)); if (wrong) j = (j + 1) % it.pick.length; const bt = (await pg.$$('.yd-wpick'))[j]; if (size === 390) await bt.tap(); else await bt.click(); }
    else if (s.cab.on) { how = it.fix != null ? 'fix ' + it.fix : 'crane';
      const d = x => [Math.floor(x / 100) % 10, Math.floor(x / 10) % 10, x % 10]; const have = d(s.load || 0), g = d(want);
      if (Math.floor((s.load || 0) / 1000) || Math.floor(want / 1000)) throw new Error('thousands not handled ' + want);
      for (const p of [0, 1, 2]) if (have[p] > g[p]) await liftOff(KN[p], have[p] - g[p]);
      for (const p of [0, 1, 2]) if (have[p] < g[p]) await grabDrop(KN[p], g[p] - have[p]);
      if (!process.env.EAGER) { let l0 = -1, tS = Date.now(); for (;;) { const l = (await st()).load; if (l !== l0) { l0 = l; tS = Date.now(); } else if (Date.now() - tS > 900) break; await pg.waitForTimeout(100); } }
      const got = (await st()).load; if (got !== want) log('  !! load ' + got + ' want ' + want);
      if (o === 1 || (it.fix != null && !res.fixShot)) { if (it.fix != null) res.fixShot = 1; await shot('o' + o + '-built'); }
      const pre = await st(); if (size === 390) await pg.tap('#send'); else await pg.keyboard.press('Enter'); if (process.env.EAGER) { log('  Send pressed with load ' + pre.load + ' (built ' + want + ')'); await pg.waitForTimeout(2500); await shot('o' + o + '-eager'); log('  2.5 s later the wagon holds ' + (await st()).load + '; panel: ' + (await pg.evaluate(() => document.body.innerText.replace(/\s+/g, ' '))).match(/[^.]*missing[^.]*\.|[^.]*too many[^.]*\.|Got it/gi)); } }
    else { log('  order ' + o + ' is not a crane order (' + it.op + ', lv ' + it.lv + '), stopping'); break; }
    const secs = (Date.now() - t0) / 1000;
    await until(x => !x.armed || x.seq !== s.seq, 8000, 'sent'); const after = await until(x => x.seq !== s.seq || x.right !== s.right || x.armed, 90000, 'verdict').catch(async e => { if (wrong || await pg.$('text=Got it')) return await st(); throw e; });
    const tag = await pg.evaluate(() => { const o = document.querySelector('#card'); return o ? o.innerText.replace(/\s+/g, ' ').slice(0, 80) : ''; });
    if (!wrong && after.right === s.right) { await shot('o' + o + '-zero'); log('  ZERO: ' + (await pg.evaluate(() => document.body.innerText.replace(/\s+/g, ' '))).slice(0, 400)); }
    const rec = { o, tag: s.tag, lv: it.lv, op: it.op, d: it.d, how, start: s.load, want: a, sent: wrong ? 'WRONG ' + want : want, secs: +secs.toFixed(1), rightAdded: after.right - s.right };
    res.orders.push(rec); log('  ' + JSON.stringify(rec));
    if (wrong) { await pg.waitForTimeout(1200); await shot('o' + o + '-miss'); const t = await pg.evaluate(() => (document.getElementById('panel') || document.body).innerText.replace(/\s+/g, ' '));
      log('  after the miss the panel says: ' + t.slice(0, 220)); const g = await pg.$('text=Got it'); if (g) { if (size === 390) await g.tap(); else await g.click(); } await until(x => x.armed, 60000, 'armed after Got it'); }
  }
  log('drive re-tries', res.drives, 'wrong lifts', res.wrongLift, 'page errors', errs.length, errs.slice(0, 3).join(' | '));
  log('crane order secs: ' + res.orders.filter(x => /crane|fix/.test(x.how) && !String(x.sent).startsWith('WRONG')).map(x => x.secs + 's(' + x.start + '->' + x.want + ')').join(' '));
  await shot('end'); await b.close();
})().catch(e => { console.log('ERROR', e.message.slice(0, 900)); process.exit(1); });
process.on('unhandledRejection', e => console.log('UNHANDLED', String(e).slice(0, 300)));
