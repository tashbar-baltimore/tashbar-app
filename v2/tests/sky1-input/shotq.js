const { chromium } = require('playwright');
const [url, W, H, out] = process.argv.slice(2);
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const touch = +W < 600;
 const p = await (await b.newContext({ viewport: { width: +W, height: +H }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 1 })).newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
 await p.goto(url); await p.waitForTimeout(2500); if (touch) await p.tap('#stGo'); else await p.keyboard.press('Enter');
 for (let i = 0; i < 200; i++) { await p.waitForTimeout(300); const s = await p.evaluate(() => window.__sky.state()); if (s.cur && !s.cur.worked && !s.cur.done && s.cur.pick < 0 && s.cur.dist < 12) break; }
 await p.waitForTimeout(1500); await p.screenshot({ path: out + '-q.png' });
 const c = await p.evaluate(() => window.__cur); const j = (c.right + 1) % 3; if (touch) await p.tap('#lanes button[data-j="' + j + '"]'); else await p.keyboard.press('Digit' + (j + 1));
 await p.waitForTimeout(400); await p.screenshot({ path: out + '-picked.png' });
 for (let i = 0; i < 60; i++) { await p.waitForTimeout(250); const s = await p.evaluate(() => window.__sky.state()); if (!s.cur || s.cur.done || s.cur.i !== c.i) break; }
 await p.waitForTimeout(300); await p.screenshot({ path: out + '-wrong.png' }); console.log(out, errs); await b.close(); })();
