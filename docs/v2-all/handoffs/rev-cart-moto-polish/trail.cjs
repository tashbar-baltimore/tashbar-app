// cold real-input probe of the High Trail stops at 29b1b17b1: node trail.cjs <w> <h> <keys|touch> <lv>
const { chromium } = require('playwright'); const [W, H, mode, lv] = process.argv.slice(2); const touch = mode === 'touch'; const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: +W, height: +H }, hasTouch: touch, isMobile: touch }); const p = await ctx.newPage(); const errs = [], O = { W, mode, lv, notes: [] };
  p.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
  await p.goto(`http://localhost:8474/games/trail/index.html?lv=${lv}&fresh=1`); 
  const st = () => p.evaluate(() => { const s = window.__trail && window.__trail.state(); return { tag: (document.getElementById('tag') || {}).textContent, stop: s && s.cur && s.cur.stop, n: s && s.cur && s.cur.n, done: s && s.cur && s.cur.done, q: ((document.querySelector('.tr-qline') || {}).innerText || '').slice(0, 120), stopn: (document.getElementById('stopn') || {}).textContent, gauge: (document.getElementById('gauge') || {}).style ? document.getElementById('gauge').style.width : null }; });
  for (let i = 0; i < 60; i++) { const s = await st(); if (s.stop) break; const go = await p.$('.st-go:visible'); if (go) { try { touch ? await go.tap() : await go.click(); } catch (e) {} } await sleep(500); }
  let s = await st(); O.notes.push('at stop: ' + JSON.stringify(s)); if (!s.stop) { console.log(JSON.stringify(O)); await b.close(); return; }
  await p.screenshot({ path: `/root/probe/trail-${lv}-${W}.png` });
  // hold to load/pump past the stated size: does it stop at the cap?
  if (touch) { const r = await (await p.$('#stopadd')).boundingBox(); await p.touchscreen.tap(r.x + 5, r.y + 5); await p.evaluate(() => { const a = document.getElementById('stopadd'), r = a.getBoundingClientRect(); a.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'touch', clientX: r.x + 5, clientY: r.y + 5 })); }); await sleep(14000); await p.evaluate(() => document.getElementById('stopadd').dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerType: 'touch' }))); }
  else { await p.keyboard.down('Space'); await sleep(14000); await p.keyboard.up('Space'); }
  s = await st(); O.notes.push('after holding 14 s: ' + JSON.stringify(s));
  // now set the right number by -1 / hold and finish with Enter / Hitch
  const ans = await p.evaluate(() => { const c = window.__trail.state().cur; return window.__trail.ST.answer(c._x || {}) ; }).catch(() => null);
  const ans2 = await p.evaluate(() => { const T = window.__trail, s = T.state(); return s.cur; });
  O.notes.push('cur keys: ' + JSON.stringify(ans2).slice(0, 300));
  const want = await p.evaluate(() => { const c = window.__trail.state().cur; const n = c.x.n; return n[0] * n[1] / 100; });
  for (let k = s.n; k > want; k--) { if (touch) await (await p.$('#stopm')).tap(); else await p.keyboard.press('ArrowDown'); await sleep(150); }
  O.notes.push('set to ' + (await st()).n + ' (answer ' + want + ')'); await p.screenshot({ path: `/root/probe/trail-${lv}-${W}-set.png` });
  if (touch) await (await p.$('#stopgo')).tap(); else await p.keyboard.press('Enter');
  for (let i = 0; i < 12; i++) { await sleep(700); const t = await st(); O.notes.push((i * 0.7).toFixed(1) + 's tag ' + t.tag + ' stop ' + t.stop + ' done ' + t.done); }
  console.log(JSON.stringify(O, null, 1)); console.log('errs', errs); await b.close(); })().catch((e) => { console.error('DRIVER', e); process.exit(1); });
