const { chromium } = require('playwright'), path = require('path'), fs = require('fs'); const ROOT = process.argv[2];
(async () => { const b = await chromium.launch(); const pg = await (await b.newContext({ viewport: { width: 1366, height: 768 } })).newPage(); const errs = []; pg.on('pageerror', e => errs.push(String(e)));
 await pg.route('**/*', r => { const u = new URL(r.request().url()), f = path.join(ROOT, decodeURIComponent(u.pathname)); return u.host === 'v2.test' && fs.existsSync(f) ? r.fulfill({ body: fs.readFileSync(f), contentType: f.endsWith('.js') ? 'text/javascript' : 'text/html' }) : r.abort(); });
 await pg.goto('http://v2.test/v2/app/lab/orbital-expedition/index.html'); await pg.click('#launch'); await pg.focus('#scene');
 const pos = () => pg.evaluate(() => { const s = window.__orbital.state(); return [+s.ship.x.toFixed(2), +s.ship.y.toFixed(2)]; });
 await pg.keyboard.down('ArrowUp'); await pg.waitForTimeout(500); await pg.evaluate(() => window.dispatchEvent(new Event('blur'))); const a = await pos(); await pg.waitForTimeout(900); const c = await pos();
 await pg.keyboard.up('ArrowUp'); await pg.waitForTimeout(300); const d = await pos();
 // a key held through a page reload of focus: press after blur steps one square again
 await pg.keyboard.press('ArrowRight', { delay: 60 }); await pg.waitForTimeout(400); const e = await pos();
 // idle 8 s: no credit, no movement
 const s0 = await pg.evaluate(() => window.__orbital.state()); await pg.waitForTimeout(8000); const s1 = await pg.evaluate(() => window.__orbital.state());
 console.log(JSON.stringify({ atBlur: a, after900: c, afterUp: d, afterRightTap: e, idleMoved: JSON.stringify(s0.ship) !== JSON.stringify(s1.ship), idleCredit: s1.total - s0.total, decisions: s1.decisions, errs }));
 await b.close(); })();
