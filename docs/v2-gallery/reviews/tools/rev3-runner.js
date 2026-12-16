const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const r = await require(require('path').resolve(process.argv[2]))(b);
  console.log('OKS', r.oks.length); r.oks.forEach(x=>console.log(' ok', String(x).slice(0,200))); console.log('FAILS', r.fails.length); r.fails.forEach(x=>console.log(' FAIL', String(x).slice(0,300))); await b.close(); })();
