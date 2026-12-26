const { chromium } = require('playwright'); const MODE = process.env.MODE || 'slowvoice';
(async () => { const b = await chromium.launch(); const t0 = Date.now(); const nc = b.newContext.bind(b);
  b.newContext = async (...a) => { const c = await nc(...a);
    if (MODE === 'slowvoice') await c.addInitScript(() => { const of = window.fetch; void of;
      try { speechSynthesis.speak = () => {}; } catch (e) {} });
    c.on('request', r => { if (/tts-/.test(r.url())) (global.tts = (global.tts || 0) + 1); });
    return c; };
  const r = await require(process.argv[2])(b); console.log(JSON.stringify(r.fails)); console.log('tts requests', global.tts || 0, 'secs', (Date.now() - t0) / 1000); await b.close(); })();
