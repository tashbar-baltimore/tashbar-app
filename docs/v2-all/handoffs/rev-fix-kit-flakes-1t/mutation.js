/* mutation: quiet time that never ends -> the patched wait must name the fail (not hang, not pass) */
const R = process.argv[2]; process.chdir(R);
const B = require(R + '/tests/lib/build.js'), { chromium } = require('playwright'), fs = require('fs');
(async () => { const K = B.kid(), browser = await chromium.launch(), ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } }), pg = await ctx.newPage();
  await pg.route('**/*', r => r.request().url() === 'http://app.test/' ? r.fulfill({ contentType: 'text/html', body: K.page }) : r.abort());
  const m = /const FAKE = (\(\{ tools, parts \}\) => \{[\s\S]*?\n\});/.exec(fs.readFileSync(R + '/tests/run.js', 'utf8')); await ctx.addInitScript(eval(m[1]), { tools: K.tools, parts: K.parts });
  await pg.goto('http://app.test/'); await pg.waitForFunction(() => window.TLT && window.TLBT && typeof BANK_ALL !== 'undefined' && Object.keys(BANK_ALL).length > 500, null, { timeout: 180000 }); await pg.waitForTimeout(20000);
  await pg.evaluate(() => { setInterval(() => document.body.classList.add('tl-quiet'), 50); });
  const t0 = Date.now(), b = await require(R + '/tests/lib/bonustests.js').page(pg);
  console.log('mutation (quiet never ends): ' + Math.round((Date.now() - t0) / 1000) + ' s, fails ' + b.fails.length + ': ' + b.fails.map(f => f.slice(0, 120)).join(' || '));
  await browser.close(); })();
