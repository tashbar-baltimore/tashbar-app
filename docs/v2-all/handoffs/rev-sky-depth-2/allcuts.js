const { chromium } = require('playwright');
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] }); const p = await b.newPage();
 await p.goto(process.argv[2] + '/lab/sky1/relief.html?snd=0&n=6&level=2'); await p.waitForFunction(() => window.__netRule, null, { timeout: 90000 });
 const r = await p.evaluate(() => { const R = window.__netRule, out = {}; const rowsBy = { T2: [3,4,6], T3: [7,8,9], T4: [3,4,6,7,8,9] };
   for (const lv in rowsBy) for (const a of rowsBy[lv]) { const bad = []; for (let k = 1; k < a; k++) if (!R.ok(lv, a, k)) bad.push(k + '+' + (a - k)); out[lv + ' rows ' + a] = bad.length ? 'refused: ' + bad.join(' ') : 'EVERY cut right'; } return out; });
 console.log(JSON.stringify(r, null, 1)); await b.close(); })();
