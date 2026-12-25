const { chromium } = require('playwright'); const F = 'file:///tmp/claude-0/s/324797888978/scratchpad/sprout-zip/Tashbar_Sprout_and_Sort.html';
(async () => { const [W, H, band] = process.argv.slice(2); const touch = +W < 500; const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: +W, height: +H }, hasTouch: touch, isMobile: touch })).newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
  await p.goto(F); await p.waitForTimeout(500); const t0 = Date.now();
  const tap = async (loc) => { if (touch) await loc.tap(); else await loc.click(); await p.waitForTimeout(200); };
  const btn = (re) => p.locator('button:visible').filter({ hasText: re }).first();
  await tap(p.locator('button:visible').filter({ hasText: /Plant a number/ }).nth(band === 'g1' ? 1 : 0)); await tap(btn(/My turn/));
  for (let r = 0; r < 4; r++) { const m = await p.evaluate(() => document.getElementById('mission').innerText); const n = +(m.match(/Plant (\d+)/) || [])[1];
    const soil = p.locator('#activity button:visible'); const cnt = await soil.count(); for (let i = 0; i < n; i++) await tap(soil.nth(i));
    await tap(btn(/^Check$/)); const d = await p.evaluate(() => ({ fb: document.getElementById('feedback').innerText, led: document.getElementById('ledger').innerText.split('\n').filter((x) => /first|grown/.test(x)).join(' / '), btns: [...document.querySelectorAll('button')].filter((x) => x.offsetParent && !x.disabled).map((x) => x.innerText.trim()).filter(Boolean) }));
    console.log('round', r + 1, 'target', n, 'soil', cnt, '|', d.fb, '|', d.led, '|', d.btns.slice(-3).join(','), '|', ((Date.now() - t0) / 1000).toFixed(1) + 's');
    if (r === 1) await p.screenshot({ path: 'fl-' + W + '-' + band + '.png' });
    const nx = d.btns.find((x) => /New practice|Another|Next round|Keep/.test(x)); if (!nx) { console.log('next buttons', d.btns); break; } await tap(btn(new RegExp(nx))); }
  console.log('errs', errs); await b.close(); })();
