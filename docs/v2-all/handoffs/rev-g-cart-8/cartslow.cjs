// 3CC: real slow race, every gate right by tapping/clicking the answer, brake held between gates; read the real end card
const { chromium } = require('playwright'); const [W, H, mode, brake = '1'] = process.argv.slice(2); const sleep = (ms) => new Promise((r) => setTimeout(r, ms)); const touch = mode === 'touch';
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await (await b.newContext({ viewport: { width: +W, height: +H }, hasTouch: touch, isMobile: touch })).newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
  await p.goto('http://localhost:8472/games/focus-cart/index.html?lv=T3&skip=1&fresh=1&nomoney=0'); await p.waitForSelector('#go', { timeout: 30000 }); if (touch) await p.tap('#go'); else await p.click('#go');
  await p.waitForFunction(() => window.__run.R && window.__run.G.started, null, { timeout: 30000 }); const t0 = Date.now(); let seen = -1, taps = 0;
  if (brake === '1' && !touch) await p.keyboard.down('KeyB');
  while (Date.now() - t0 < 400000) { const s = await p.evaluate(() => { const G = window.__run.G; const end = [...document.querySelectorAll('.dr-end')].pop(); return { open: G.open, n: G.log.length, end: end ? end.innerText : null, gi: (window.__run.R.G.list.find((x) => x.q && !x.done) || {}).i }; });
    if (s.end) { console.log(JSON.stringify({ W, mode, secs: ((Date.now() - t0) / 1000).toFixed(0), taps, log: await p.evaluate(() => window.__run.G.log.map((l) => l.ok ? 1 : 0).join('')), first: await p.evaluate(() => window.__run.G.first), end: s.end.replace(/\s+/g, ' ').slice(0, 400), errs })); await p.screenshot({ path: `cart-end-${W}.png` }); break; }
    if (s.open && s.gi !== seen) { await sleep(900); const k = await p.evaluate(() => { const g = window.__run.R.G.list.find((x) => x.q && !x.done); return g ? g.q.items.findIndex((x) => x.right) : -1; }); if (k >= 0) { const sel = `#lanes span[data-k="${k}"]`; try { if (touch) await p.tap(sel, { timeout: 3000 }); else await p.click(sel, { timeout: 3000 }); taps++; seen = s.gi; } catch (e) {} } }
    await sleep(150); }
  await b.close(); })();
