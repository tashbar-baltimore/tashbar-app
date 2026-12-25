/* probe: tests/lib/k1fast.js alone with a copy of run.js openPage (FAKE server, route); N runs */
const R = process.argv[2], N = +process.argv[3] || 2; process.chdir(R);
const fs = require('fs'), B = require(R + '/tests/lib/build.js'), { chromium } = require('playwright');
const src = fs.readFileSync(R + '/tests/run.js', 'utf8'), FAKE = eval(/const FAKE = (\(\{ tools, parts \}\) => \{[\s\S]*?\n\});/.exec(src)[1]);
async function openPage(browser, html, init, throttle) {
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } });
  if (init) await ctx.addInitScript(FAKE, { tools: init.tools, parts: init.parts });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push('page error: ' + String(e).slice(0, 200)));
  let navs = 0; pg.on('framenavigated', f => { if (f === pg.mainFrame()) navs++; }); pg.navs = () => navs;
  await pg.route('**/*', r => r.request().url() === 'http://app.test/' ? r.fulfill({ contentType: 'text/html', body: html }) : r.abort());
  if (throttle) { const cdp = await ctx.newCDPSession(pg); await cdp.send('Emulation.setCPUThrottlingRate', { rate: throttle }); }
  return { ctx, pg, errs };
}
(async () => { const K = B.kid(), browser = await chromium.launch();
  for (let i = 0; i < N; i++) { const r = await require(R + '/tests/lib/k1fast.js')(browser, openPage, K); console.log('k1fast run', i, 'fails', r.fails.length, r.fails.map(f => f.slice(0, 150)).join(' || ')); }
  await browser.close(); })();
