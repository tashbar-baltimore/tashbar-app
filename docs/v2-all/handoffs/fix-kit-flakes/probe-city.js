const R = process.argv[2], N = +process.argv[3] || 2; process.chdir(R);
const fs = require('fs'), B = require(R + '/tests/lib/build.js'), { chromium } = require('playwright');
const src = fs.readFileSync(R + '/tests/run.js', 'utf8'), FAKE = eval(/const FAKE = (\(\{ tools, parts \}\) => \{[\s\S]*?\n\});/.exec(src)[1]);
(async () => { const K = B.kid(), browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } }); await ctx.addInitScript(FAKE, { tools: K.tools, parts: K.parts });
  const pg = await ctx.newPage(); await pg.route('**/*', r => r.request().url() === 'http://app.test/' ? r.fulfill({ contentType: 'text/html', body: K.page }) : r.abort());
  await pg.goto('http://app.test/'); await pg.waitForFunction(() => window.TLT && typeof BANK_ALL !== 'undefined' && Object.keys(BANK_ALL).length > 500, null, { timeout: 180000 }); await pg.waitForTimeout(20000);
  const km = require(R + '/tests/lib/kidmap.js')();
  await pg.evaluate(() => { SRV.token = 't'; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.view = 'hub'; render(); });
  for (let i = 0; i < N; i++) { const r = await require(R + '/tests/lib/zz-probe-city.js').page(pg, km.map); console.log('city run', i, 'fails', r.fails.length, r.fails.map(f => f.slice(0, 300)).join(' || ')); }
  await browser.close(); })();
