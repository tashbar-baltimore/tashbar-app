/* probe: kid page, then quietmode.js + bonustests.page N times, as core.js runs them back to back */
const R = process.argv[2], N = +process.argv[3] || 3, SKIPQ = process.env.SKIPQ;
process.chdir(R);
const B = require(R + '/tests/lib/build.js'), { chromium } = require('playwright');
(async () => {
  const K = B.kid(); const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } });
  const pg = await ctx.newPage(); const fs = require('fs');
  await pg.route('**/*', r => r.request().url() === 'http://app.test/' ? r.fulfill({ contentType: 'text/html', body: K.page }) : r.abort());
  const src = fs.readFileSync(R + '/tests/run.js', 'utf8'); const m = /const FAKE = (\(\{ tools, parts \}\) => \{[\s\S]*?\n\});/.exec(src); const FAKE = eval(m[1]); await ctx.addInitScript(FAKE, { tools: K.tools, parts: K.parts });
  await pg.goto('http://app.test/'); await pg.waitForFunction(() => window.A && window.TLBT && window.BANK_ALL && Object.keys(BANK_ALL).length > 1000, null, { timeout: 120000 }).catch(e => console.log('wait', e.message));
  const cdp = await ctx.newCDPSession(pg); await cdp.send('Emulation.setCPUThrottlingRate', { rate: +process.env.THR || 4 });
  for (let i = 0; i < N; i++) {
    if (!SKIPQ) { const q = await require(R + '/tests/lib/quietmode.js')(pg); console.log('quiet', q.fails.length); }
    const b = await require(R + '/tests/lib/bonustests.js').page(pg); console.log('bonus run', i, 'fails', b.fails.length, b.fails.map(f => f.slice(0, 160)).join(' || '));
  }
  await browser.close();
})();
