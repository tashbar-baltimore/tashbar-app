const { chromium } = require('playwright');
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
 for (const g of ['valley','relief']) for (const t of [1,0]) { const c = await b.newContext({ viewport: { width: t?390:1366, height: t?844:768 }, hasTouch: !!t, isMobile: !!t }); const p = await c.newPage();
  await p.goto(process.argv[2] + '/lab/sky1/' + g + '.html?snd=0&level=2'); await p.waitForTimeout(8000);
  const r = await p.evaluate(() => [...document.querySelectorAll('#pads button small, #pads button kbd')].map((e) => getComputedStyle(e).display !== 'none' && e.textContent.trim()).filter(Boolean));
  console.log(g, t ? '390 touch' : '1366 keys', 'key names shown:', JSON.stringify(r)); await c.close(); }
 await b.close(); })();
