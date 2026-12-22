const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const t = require(process.argv[2]);
  const r = await t(b); await b.close();
  console.log('FAILS', r.fails.length); r.fails.forEach(f => console.log(' F', f)); console.log('OKS', r.oks.length);
  console.log(JSON.stringify({ fails: r.fails, oks: r.oks })); })();
