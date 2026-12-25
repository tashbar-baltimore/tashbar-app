/* runner: the real 1.0 kid page as tests/run.js opens it, then (optionally games.js) and gametower.page; RAF=ms delays each animation frame; CPU=n throttle */
const R = process.argv[2], which = process.argv[3] || 'gametower.js', path = require('path'), fs = require('fs');
process.chdir(R); const B = require(R + '/tests/lib/build.js'); const { chromium } = require('playwright');
(async () => { const browser = await chromium.launch(); const K = B.kid(); console.log('loadErrors', K.loadErrors.length);
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } });
  const src = fs.readFileSync(R + '/tests/run.js', 'utf8').split('\n'), a = src.findIndex(l => l.startsWith('const FAKE =')), z = src.findIndex(l => l.startsWith('async function openPage'));
  const FAKE = eval('(' + src.slice(a, z).join('\n').replace(/^const FAKE = /, '').replace(/;\s*$/, '') + ')'); await ctx.addInitScript(FAKE, K);
  await ctx.addInitScript(() => { setInterval(() => { try { document.documentElement.dispatchEvent(new WheelEvent('wheel', { bubbles: true })); } catch (e) {} }, 30000); });
  if (+process.env.RAF) await ctx.addInitScript(d => { const o = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = f => o(t => setTimeout(() => f(performance.now()), d)); }, +process.env.RAF);
  const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await pg.route('**/*', r => r.request().url() === 'http://app.test/' ? r.fulfill({ contentType: 'text/html', body: K.page }) : r.abort());
  if (+process.env.CPU) { const c = await ctx.newCDPSession(pg); await c.send('Emulation.setCPUThrottlingRate', { rate: +process.env.CPU }); }
  await pg.goto('http://app.test/'); await pg.waitForFunction(() => window.window.TLT && typeof BANK_ALL !== 'undefined' && Object.keys(BANK_ALL).length > 500, null, { timeout: 180000 }); await pg.waitForTimeout(+process.env.SETTLE || 5000);
  if (process.env.GAMES) { const gm = await require(R + '/tests/lib/games.js').page(pg); console.log('games fails', JSON.stringify(gm.fails).slice(0, 300)); }
  const t0 = Date.now(); let gt; try { gt = await require(R + '/tests/lib/' + which).page(pg); } catch (e) { gt = { fails: ['CRASH ' + String(e).slice(0, 200)], oks: [] }; }
  console.log(which, 'fails', JSON.stringify(gt.fails), 'oks', gt.oks.length, 'secs', (Date.now() - t0) / 1000, 'pageerrs', errs.length); await browser.close(); })();
