// Bakery Delivery Run, real-time player driver (no speed override). usage: node ride.js <lv> <w> <h> <mode> <secs> [shot]
// modes: right (keys) | wrong1 (keys, one wrong family on box 3) | touch (tap the family label) | idle (no input) | slow (Left = brake held, answers right) | stop ("Stop at each family", Enter after choosing)
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const [lv, w, h, mode, secs, shot] = [process.argv[2], +process.argv[3], +process.argv[4], process.argv[5], +process.argv[6] || 200, process.argv[7]];
(async () => { const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: mode === 'touch' }); const p = await ctx.newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('http://localhost:8825/games/bakery/index.html?ride=' + lv); await p.waitForTimeout(3000);
  const startB = p.getByRole('button', { name: 'Start' }); if (await startB.count()) { if (mode === 'touch') { const q = await startB.first().boundingBox(); await p.touchscreen.tap(q.x + q.width / 2, q.y + q.height / 2); } else await p.keyboard.press('Enter').then(() => p.waitForTimeout(400)).then(async () => { if (await startB.count() && await startB.first().isVisible()) await startB.first().click(); }); }
  await p.waitForTimeout(1500);
  if (mode === 'stop') { await p.click('#rstop'); }
  const t0 = Date.now(), log = [], hints = new Set(); let boxes = 0, lastGot = -1, lastMiss = 0, wrongDone = 0, shots = 0, slowHeld = false, waits = 0, stuck = 0;
  while (Date.now() - t0 < secs * 1000) {
    const st = await p.evaluate(() => { const s = window.BAKERIDE && window.BAKERIDE.state(); const hn = document.querySelector('.bk-rhint, #rhint'); return s && Object.assign(s, { hint: hn ? hn.textContent : '', end: !!window.__bake.rideDone }); });
    if (!st) { await p.waitForTimeout(300); continue; } if (st.hint) hints.add(st.hint); if (st.end || st.mode === 'end') break;
    if (mode === 'idle') { await p.waitForTimeout(400); continue; }
    if (mode === 'slow' && !slowHeld) { await p.keyboard.down('ArrowLeft'); slowHeld = true; }
    const rk = st.labels.indexOf(st.right); let want = rk;
    if (mode === 'wrong1' && st.got === 2 && !wrongDone && rk >= 0) want = (rk + 1) % 3;
    if (mode === 'wrong2' && st.got === 2 && st.misses < 2 && rk >= 0) want = (rk + 1) % 3;
    if (st.got !== lastGot) { lastGot = st.got; }
    if (st.misses > lastMiss) { lastMiss = st.misses; wrongDone = 1; }
    if (want >= 0 && st.gap != null) {
      if (mode === 'touch') { if (st.gap < w * 0.75 && st.lane !== want) { const r = await p.evaluate((k) => { const e = document.querySelectorAll('#rsigns .bk-rsign'); for (const x of e) if ((x.getAttribute('aria-label') || '').startsWith('Lane ' + (k + 1) + ':')) { const q = x.getBoundingClientRect(); if (q.x > 0 && q.x < innerWidth) return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; } return null; }, want); if (r) await p.touchscreen.tap(r.x, r.y); } }
      else if (st.lane < want) await p.keyboard.press('ArrowDown'); else if (st.lane > want) await p.keyboard.press('ArrowUp');
    }
    if (st.waiting) { waits++; if (mode !== 'touch') { await p.waitForTimeout(mode === 'slow' ? 4000 : 800); await p.keyboard.press('Enter'); } }
    if (shot && shots < 2 && st.gap != null && st.gap < w * 0.45 && st.got >= 3 + shots * 4) { shots++; await p.screenshot({ path: shot + '-' + shots + '.png' }); }
    log.push({ t: Date.now() - t0, got: st.got, v: Math.round(st.v), waiting: st.waiting }); await p.waitForTimeout(120);
  }
  if (slowHeld) await p.keyboard.up('ArrowLeft');
  const done = await p.evaluate(() => window.__bake.rideDone || null), st = await p.evaluate(() => window.BAKERIDE.state && window.BAKERIDE.state());
  const endTxt = await p.evaluate(() => { const e = document.querySelector('.bk-rend, #rend, .bk-end'); return e ? e.innerText.slice(0, 400) : document.body.innerText.slice(-400); });
  if (shot) await p.screenshot({ path: shot + '-end.png' });
  console.log(JSON.stringify({ lv, w, mode, secs: Math.round((Date.now() - t0) / 1000), done, state: st && { got: st.got, firsts: st.firsts, misses: st.misses, waiting: st.waiting, t: Math.round(st.t), fps: st.fps }, waits, hints: [...hints].slice(0, 12), endTxt, errs: errs.slice(0, 4) })); await b.close(); })();
