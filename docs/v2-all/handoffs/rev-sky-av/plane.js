const { chromium } = require('playwright');
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const p = await (await b.newContext({ viewport: { width: 1366, height: 768 } })).newPage();
  await p.addInitScript((pl) => { localStorage.setItem('sky-command', JSON.stringify({ lvlOpen: 4, best: {}, medals: ['supply', 'storm', 'master'], flights: 1, checks: [], veh: pl })); }, process.argv[3]);
  await p.goto(process.argv[2]); await p.waitForFunction(() => window.__models, null, { timeout: 90000 }); await p.waitForTimeout(1500); await p.keyboard.press('Enter'); await p.waitForTimeout(4000);
  console.log(JSON.stringify(await p.evaluate(() => ({ file: window.__valley && window.__valley.M.planeFile, hasPlane: !!(window.__valley && window.__valley.M.plane), pl: !!(window.__valley && window.__valley.M.pl), strip: !!(window.__valley && window.__valley.M.strip) }))));
  await p.screenshot({ path: process.argv[4] }); await b.close(); })();
