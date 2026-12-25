/* REV-G-YARD-5: a piece lifted off the wagon and put back on its stack leaves Send shut (390 taps, B1 order 1). */
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(), ctx = await b.newContext({ ...devices['iPhone 13'], viewport: { width: 390, height: 844 } }), pg = await ctx.newPage();
  await pg.addInitScript(() => { localStorage.setItem('yard2', JSON.stringify({ lv: {}, miss: {}, chSeen: { c00: 1, c0: 1, c2: 1 } })); });
  await pg.goto('http://localhost:8877/games/yard/index.html?lv=B1');
  const S = () => pg.evaluate(() => ({ armed: window.__yard.state().armed, held: window.__yard.W.cab.state().held, mv: window.__yard.W.cab.state().moving, load: window.__yard.inp().o + 10 * window.__yard.inp().t + 100 * window.__yard.inp().h, send: document.querySelector('#send') && document.querySelector('#send').disabled, act: (document.querySelector('#cact') || {}).textContent }));
  const until = async (f, ms) => { const e = Date.now() + ms; while (Date.now() < e) { const s = await S(); if (f(s)) return s; await pg.waitForTimeout(100); } throw new Error('timeout ' + JSON.stringify(await S())); };
  await pg.waitForFunction(() => window.__yard && window.__yard.state().armed && window.__yard.W.cab.state().kinds, null, { timeout: 120000 });
  const p = await pg.evaluate(() => window.__yard.W.cab.screenOf('block'));
  await pg.touchscreen.tap(p.x, p.y); await until(s => s.held.n === 1, 15000); await pg.touchscreen.tap(p.x, p.y); await until(s => s.held.n === 2, 15000);
  await pg.tap('#cact'); const a = await until(s => s.held.n === 0 && s.load === 2 && !s.mv, 20000); console.log('after 2 blocks dropped', JSON.stringify(a));
  const w = await pg.evaluate(() => window.__yard.W.cab.screenOf('wagon')); await pg.touchscreen.tap(w.x, w.y + 10); const l = await until(s => s.held.n === 1, 15000); console.log('lifted one', JSON.stringify(l));
  await pg.tap('#cact'); await until(s => s.held.n === 0 && !s.mv, 20000); await pg.waitForTimeout(2500); const z = await S(); console.log('put back on stack', JSON.stringify(z));
  await pg.screenshot({ path: 'shots/putback-390.png' });
  await b.close(); })().catch(e => { console.log('ERR', String(e).slice(0, 300)); process.exit(1); });
