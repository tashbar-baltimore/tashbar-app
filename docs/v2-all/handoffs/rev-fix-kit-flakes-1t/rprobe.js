/* REV-FIX-KIT-FLAKES-1T probe (reviewer's own): the 1.0 kid page as tests/run.js opens it, then quietmode.js and bonustests.page back to back
   N times (the order core.js uses), CPU slowed THR x. Logs, per pass: quietmode fails, bonus fails, whether tl-quiet was on when bonus began,
   and how long the bonus pass took. node rprobe.js <repo> [N]   (THR env, default 6) */
const R = process.argv[2], N = +process.argv[3] || 6, THR = +process.env.THR || 6;
process.chdir(R);
const B = require(R + '/tests/lib/build.js'), { chromium } = require('playwright'), fs = require('fs');
(async () => {
  const K = B.kid(), browser = await chromium.launch(), ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } }), pg = await ctx.newPage();
  await pg.route('**/*', r => r.request().url() === 'http://app.test/' ? r.fulfill({ contentType: 'text/html', body: K.page }) : r.abort());
  const m = /const FAKE = (\(\{ tools, parts \}\) => \{[\s\S]*?\n\});/.exec(fs.readFileSync(R + '/tests/run.js', 'utf8')); await ctx.addInitScript(eval(m[1]), { tools: K.tools, parts: K.parts });
  await pg.goto('http://app.test/'); await pg.waitForFunction(() => window.TLT && window.TLBT && typeof BANK_ALL !== 'undefined' && Object.keys(BANK_ALL).length > 500, null, { timeout: 180000 }); await pg.waitForTimeout(20000);   /* as tests/run.js kidPage */
  const cdp = await ctx.newCDPSession(pg); await cdp.send('Emulation.setCPUThrottlingRate', { rate: THR });
  let qf = 0, bf = 0, quietAtStart = 0;
  for (let i = 0; i < N; i++) {
    const q = await require(R + '/tests/lib/quietmode.js')(pg); qf += q.fails.length;
    const on = await pg.evaluate(() => document.body.classList.contains('tl-quiet')); if (on) quietAtStart++;
    const t0 = Date.now(), b = await require(R + '/tests/lib/bonustests.js').page(pg); bf += b.fails.length;
    console.log('pass ' + i + ': quiet fails ' + q.fails.length + ', tl-quiet at bonus start ' + on + ', bonus fails ' + b.fails.length + ' (' + Math.round((Date.now() - t0) / 1000) + ' s) ' + b.fails.map(f => f.slice(0, 140)).join(' || ') + (q.fails.length ? ' QUIET: ' + q.fails.map(f => f.slice(0, 140)).join(' || ') : ''));
  }
  console.log('TOTAL passes ' + N + ' THR ' + THR + ': quietmode fails ' + qf + ', bonus fails ' + bf + ', tl-quiet on at bonus start ' + quietAtStart);
  await browser.close();
})();
