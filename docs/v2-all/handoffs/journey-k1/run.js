const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const out = await require(process.argv[2])(b); await b.close();
 (out.oks||[]).forEach(x => console.log('ok   ' + String(x).slice(0, 260))); (out.fails||[]).forEach(x => console.log('FAIL ' + String(x).slice(0, 400))); console.log('FAILS ' + (out.fails||[]).length); })();
