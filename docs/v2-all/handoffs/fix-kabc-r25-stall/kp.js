const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const t0 = Date.now();
  const r = await require(process.argv[2])(b); console.log(JSON.stringify(r).slice(0, 1500)); console.log('secs', (Date.now() - t0) / 1000); await b.close(); })();
