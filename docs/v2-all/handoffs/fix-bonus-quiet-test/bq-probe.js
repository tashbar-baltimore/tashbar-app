/* FIX-BONUS-QUIET-TEST probe: the 1.0 boy page as tests/run.js opens it (tests/lib/build.js B.kid()), then what core.js runs back to back:
   quietmode.js, then bonustests.page (1366, then 390). N rounds on one page (as CI: the page lives on). Run from the repo root:
   N=8 THROTTLE=4 NODE_PATH=$(npm root -g) node docs/v2-all/handoffs/fix-bonus-quiet-test/bq-probe.js */
const path = require('path'), R = path.resolve(__dirname, '..', '..', '..', '..');
const B = require(path.join(R, 'tests', 'lib', 'build.js'));
(async () => {
  const K = B.kid(); if (K.loadErrors.length) console.log('load errors', K.loadErrors.slice(0, 3));
  const b = await require('playwright').chromium.launch(), ctx = await b.newContext({ viewport: { width: 1366, height: 768 } });
  const RS = require('fs').readFileSync(path.join(R, 'tests', 'run.js'), 'utf8'), a = RS.indexOf('const FAKE = '), z = RS.indexOf('\n};\n', a) + 3;   /* run.js's own fake server, as its openPage installs it */
  const FAKE = new Function('return (' + RS.slice(a + 'const FAKE = '.length, z - 1).trim().replace(/;$/, '') + ')')();
  await ctx.addInitScript(FAKE, { tools: K.tools, parts: K.parts });
  await ctx.addInitScript(() => { setInterval(() => { try { document.documentElement.dispatchEvent(new WheelEvent('wheel', { bubbles: true })); } catch (e) {} }, 30000); });
  const pg = await ctx.newPage();
  await pg.route('**/*', r => r.request().url() === 'http://app.test/' ? r.fulfill({ contentType: 'text/html', body: K.page }) : r.abort());
  await pg.goto('http://app.test/'); await pg.waitForFunction(() => window.TLT && typeof BANK_ALL !== 'undefined' && Object.keys(BANK_ALL).length > 500, null, { timeout: 180000 });
  await pg.waitForFunction(() => window.OB && OB.quietSync && window.tlQuiet && window.TLBT, null, { timeout: 180000 }); await pg.waitForTimeout(20000);   /* as run.js kidPage: 20 s after the lessons */
  if (+process.env.THROTTLE) { const cdp = await ctx.newCDPSession(pg); await cdp.send('Emulation.setCPUThrottlingRate', { rate: +process.env.THROTTLE }); }
  let bad = 0; const N = +process.env.N || 6;
  for (let i = 0; i < N; i++) {
    await pg.setViewportSize({ width: 1366, height: 768 });
    const qm = await require(path.join(R, 'tests', 'lib', 'quietmode.js'))(pg).catch(e => ({ fails: ['quietmode crashed ' + e], oks: [] }));
    if (process.env.FORCE) await pg.evaluate(() => { A.res = { id: 'SS.JHIST.L08.04', outcome: 'mastered', payout: [] }; A.view = 'result'; window.tlQuiet(); A.view = 'hub'; A.res = null; OB.quietSync(); });   /* FORCE=1: the CI moment, a quiet lesson ended just now (OneBite's own 15 s linger) */
    const bo = await require(process.env.BQ_LIB || path.join(R, 'tests', 'lib', 'bonustests.js')).page(pg).catch(e => ({ fails: ['bonus crashed ' + e], oks: [] }));
    const f = qm.fails.concat(bo.fails); if (f.length) bad++;
    console.log('round ' + (i + 1) + ': ' + (f.length ? 'FAIL ' + f.map(x => x.slice(0, 240)).join(' || ') : 'ok'));
  }
  console.log('FAILED ROUNDS ' + bad + ' of ' + N); await b.close();
})();
