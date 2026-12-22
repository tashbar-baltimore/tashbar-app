const { chromium } = require('playwright'); const steps = require('./' + process.argv[2]);
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: +(process.env.W || 1366), height: +(process.env.H || 768) } }); const errs = [];
 p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
 await p.goto('http://localhost:8787/' + (process.env.Q || '')); await p.waitForTimeout(2000);
 for (const s of steps) { try { await s(p); } catch (e) { console.log('STEP FAIL', String(e).slice(0, 300)); break; } await p.waitForTimeout(700); }
 await p.screenshot({ path: process.env.OUT || 'shot.png' }); console.log('TEXT:', (await p.innerText('body')).replace(/\s+/g, ' ').slice(0, 1500)); console.log('ERR', errs.slice(0, 5)); await b.close(); })();
