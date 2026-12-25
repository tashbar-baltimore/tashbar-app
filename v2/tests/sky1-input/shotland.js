const { chromium } = require('playwright');
const [url, W, H, out] = process.argv.slice(2);
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const touch = +W < 600;
 const p = await (await b.newContext({ viewport: { width: +W, height: +H }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 1 })).newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
 await p.goto(url); await p.waitForTimeout(2500); await p.keyboard.press('Enter');
 for (let i = 0; i < 200; i++) { await p.waitForTimeout(300); const s = await p.evaluate(() => window.__sky.state()); if (s.cur && !s.cur.done && s.cur.pick < 0 && s.cur.dist < 12) break; }
 const c = await p.evaluate(() => window.__cur); await p.keyboard.press('Digit' + (c.right + 1)); const ys = [];
 for (let i = 0; i < 40; i++) { await p.waitForTimeout(200); const s = await p.evaluate(() => ({ st: window.__sky.state(), y: window.__P.y })); ys.push([s.st.cur ? s.st.cur.dist : null, +s.y.toFixed(1)]); if (s.st.cur && s.st.cur.dist < 3 && s.st.cur.dist > -2) { await p.screenshot({ path: out + '-thru.png' }); } if (!s.st.cur || s.st.cur.done) break; }
 console.log(JSON.stringify(ys.slice(-8)), errs); await b.close(); })();
