const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage(); p.on('response', (r) => { if (r.status() >= 400) console.log(r.status(), r.url()); });
  await p.goto(process.argv[2]); await p.waitForTimeout(6000); await p.keyboard.press('Enter'); await p.waitForTimeout(6000); await b.close(); })();
