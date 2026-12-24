/* Run one v2/tests module alone (for the Math lessons: v2/tests/g2-math-pv.js, which has no runner of its own).
   node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js   (with G2ONLY=..., G2SHOTS=..., STDAUDIT=... as needed) */
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const t = require(process.argv[2]);
  const r = await t(b); await b.close();
  console.log('FAILS', r.fails.length); r.fails.forEach(f => console.log(' F', f)); console.log('OKS', r.oks.length); (r.oks || []).slice(0, 40).forEach(o => console.log(' ok', String(o).slice(0, 200))); })();
