const { chromium } = require('playwright'); const path = require('path'), fs = require('fs'); const ROOT = process.env.ORB_ROOT || process.cwd();
(async () => { const b = await chromium.launch(); const pg = await (await b.newContext({ viewport: { width: 1366, height: 768 } })).newPage();
 await pg.route('**/*', r => { const u = new URL(r.request().url()); const f = path.join(ROOT, decodeURIComponent(u.pathname)); if (u.host === 'v2.test' && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: f.endsWith('.js') ? 'text/javascript' : 'text/html' }); return r.abort(); });
 await pg.goto('http://v2.test/v2/app/lab/orbital-expedition/index.html'); await pg.click('#launch'); await pg.focus('#scene');
 const pos = () => pg.evaluate(() => { const S = window.__orbital.state(); return [+S.ship.x.toFixed(2), +S.ship.y.toFixed(2)]; });
 for (const ms of [40, 80, 120, 160, 200, 300]) { const a = await pos(); await pg.keyboard.down('ArrowRight'); await pg.waitForTimeout(ms); await pg.keyboard.up('ArrowRight'); await pg.waitForTimeout(700); console.log('hold', ms, 'ms', a, '->', await pos()); }
 // repeat-rate typing: 5 taps of 90ms
 const a = await pos(); for (let k = 0; k < 5; k++) { await pg.keyboard.down('ArrowUp'); await pg.waitForTimeout(90); await pg.keyboard.up('ArrowUp'); await pg.waitForTimeout(120); } await pg.waitForTimeout(700); console.log('5 taps of 90ms up', a, '->', await pos());
 await b.close(); })();
