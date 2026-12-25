/* REV-G-YARD-5: a quick boy at 390 builds the exact order with the crane, then taps Send the moment it opens (the last pieces still going in).
   Real taps only. Logs what was judged and what the wagon holds. */
const { chromium, devices } = require('playwright');
const SLOW = !!process.env.SLOW;   /* SLOW=1: wait until the wagon stops changing before Send (control run) */
(async () => {
  const b = await chromium.launch(), pg = await (await b.newContext({ ...devices['iPhone 13'], viewport: { width: 390, height: 844 } })).newPage(), errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await pg.addInitScript(() => { localStorage.setItem('yard2', JSON.stringify({ lv: {}, miss: {}, chSeen: { c00: 1, c0: 1, c2: 1 } })); });
  await pg.goto('http://localhost:8877/games/yard/index.html?lv=B1');
  await pg.waitForFunction(() => window.__yard && window.__yard.W && window.__yard.W.cab && window.__yard.state().armed && window.__yard.W.cab.state().on, null, { timeout: 120000 });
  const S = () => pg.evaluate(() => { const s = window.__yard.state(), i = window.__yard.inp(); return { seq: s.seq, armed: s.armed, right: s.R.right, cur: s.cur, load: i.h * 100 + i.t * 10 + i.o, send: document.getElementById('send') && document.getElementById('send').disabled, held: window.__yard.W.cab.state().held.n, moving: window.__yard.W.cab.state().moving }; });
  for (let round = 1; round <= 3; round++) {
    const s0 = await S(); const want = Number(await pg.evaluate(it => window.YARDBANK.judge(it.lv, it.i, '__').right, s0.cur)); const g = [Math.floor(want / 100) % 10, Math.floor(want / 10) % 10, want % 10];
    for (const [p, k] of [[0, 'slab'], [1, 'beam'], [2, 'block']]) { if (!g[p]) continue;
      for (let j = 0; j < g[p]; j++) { const xy = await pg.evaluate(k => window.__yard.W.cab.screenOf(k), k); await pg.touchscreen.tap(xy.x, xy.y); await pg.waitForFunction(n => window.__yard.W.cab.state().held.n >= n, j + 1, { timeout: 20000 }); }
      await pg.tap('#cact');
      if (p < 2 || SLOW) { let l0 = -1, tS = Date.now(); for (;;) { const s = await S(); if (s.held === 0 && s.load !== l0) { l0 = s.load; tS = Date.now(); } else if (s.held === 0 && Date.now() - tS > 1200) break; await pg.waitForTimeout(80); } } }
    if (!SLOW) await pg.waitForFunction(() => !document.getElementById('send').disabled, null, { timeout: 20000, polling: 20 });
    const pre = await S(); await pg.tap('#send');
    await pg.waitForTimeout(3000); const post = await S(); const card = await pg.evaluate(() => document.body.innerText.replace(/\s+/g, ' ')); const line = (card.match(/[^.!]*(missing|too many|Got it)[^.!]*/i) || [''])[0];
    console.log(`round ${round}: order ${want}; Send tapped with load ${pre.load}; wagon now ${post.load}; right count ${s0.right} -> ${post.right}; ${post.right > s0.right ? 'JUDGED RIGHT' : 'JUDGED WRONG: ' + line.trim().slice(0, 120)}`);
    await pg.screenshot({ path: 'shots/eager390-' + (SLOW ? 'slow' : 'quick') + '-' + round + '.png' });
    if (post.right > s0.right) await pg.waitForFunction(q => window.__yard.state().seq !== q && window.__yard.state().armed, s0.seq, { timeout: 120000 });
    else { const got = await pg.$('text=Got it'); if (got) await got.tap(); await pg.waitForFunction(() => window.__yard.state().armed, null, { timeout: 60000 }); await pg.waitForTimeout(800);
      const r = await S(); if (r.cur && r.cur.i === s0.cur.i) { console.log('  same order again; wagon ' + r.load + ' (stopping)'); break; } }
  }
  console.log('errors', errs.join(' | ') || 'none'); await b.close();
})().catch(e => { console.log('ERROR', e.message.slice(0, 500)); process.exit(1); });
