/* Sky Command proof 10b (REV-SKY-DEPTH MUST-A2): every split the lessons show must be a cut the net accepts, at the level that teaches it.
   times2.js: 3 = 2 + 1, 4 = 2 + 2, 6 = 3 + 3 (Sea Wind, T2). times3.js: 7 = 5 + 2, 8 = 4 + 4, 9 = 5 + 4 (Storm Wing, T3).
   Reads the game's own rule (window.__netRule) from the page. node netsplits.js <base url> */
const { chromium } = require('playwright');
const [base] = process.argv.slice(2);
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const p = await b.newPage();
  await p.goto(base + '/lab/sky1/relief.html?snd=0&n=6&level=2'); await p.waitForFunction(() => window.__netRule, null, { timeout: 90000 });
  const cases = [['T2', 3, 2], ['T2', 4, 2], ['T2', 6, 3], ['T3', 7, 5], ['T3', 8, 4], ['T3', 9, 5], ['T4', 6, 3], ['T4', 8, 4]];
  const res = await p.evaluate((cs) => cs.map(([lv, a, k]) => ({ lv, rows: a, cut: k + ' + ' + (a - k), ok: window.__netRule.ok(lv, a, k) })), cases);
  const bad = res.filter((r) => !r.ok); console.log(JSON.stringify({ ok: !bad.length, cases: res })); await b.close(); process.exit(bad.length ? 1 : 0); })();
