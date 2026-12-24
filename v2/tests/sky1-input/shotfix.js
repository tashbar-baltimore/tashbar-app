const { chromium } = require('playwright');
const [W, H, out] = process.argv.slice(2); const B = 'http://localhost:8829/lab/sky1/';
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const touch = +W < 600;
 const mk = async (u) => { const p = await (await b.newContext({ viewport: { width: +W, height: +H }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 1 })).newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(e.message)); await p.goto(B + u); await p.waitForTimeout(2500); await p.keyboard.press('Enter'); return p; };
 // 1. the sea looking ahead to the next stretch (L1: coast then storm at 3400): fly from 3080
 let p = await mk('?level=1&part=2&voice=0'); await p.waitForTimeout(1500); await p.evaluate(() => { window.__P.s = 3080; }); await p.waitForTimeout(2500); await p.screenshot({ path: out + '-seaahead.png' }); const e1 = p.errs;
 // 2. landing: wait while thinking, card text
 p = await mk('?level=2&part=4&voice=0'); for (let i = 0; i < 100; i++) { await p.waitForTimeout(300); const s = await p.evaluate(() => window.__sky.state()); if (s.cur && s.cur.dist < 10 && s.cur.pick < 0) break; } await p.waitForTimeout(1500);
 const card = await p.evaluate(() => document.getElementById('card').innerText.replace(/\n/g, ' | ')); await p.screenshot({ path: out + '-landthink.png' });
 const c = await p.evaluate(() => window.__cur); if (touch) await p.tap('#lanes button[data-j="' + c.right + '"]'); else await p.keyboard.press('Digit' + (c.right + 1));
 for (let i = 0; i < 120; i++) { await p.waitForTimeout(300); if (await p.evaluate(() => !!window.__end)) break; } await p.waitForTimeout(1200); await p.screenshot({ path: out + '-landed.png' }); await p.waitForFunction(() => getComputedStyle(document.getElementById('end')).display !== 'none', null, { timeout: 15000 }).catch(() => {}); await p.waitForTimeout(800); await p.screenshot({ path: out + '-end.png' });
 console.log(out, JSON.stringify(card), e1, p.errs); await b.close(); })();
