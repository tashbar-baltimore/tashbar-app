const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const t = require(require('path').resolve(process.argv[2]));
  const out = await t(b); await b.close(); console.log(JSON.stringify({ fails: out.fails, oks: (out.oks||[]).length, okl: process.env.SHOWOK ? out.oks : undefined }, null, 1)); })();
