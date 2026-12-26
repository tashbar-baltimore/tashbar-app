/* Yard M7 by real keys: log each item, what he types, what the slip shows, and whether the gate count moves */
const fs = require('fs'), path = require('path'); const DIST = process.env.DIST;
(async () => { const br = await require('playwright').chromium.launch(); const ctx = await br.newContext({ viewport: { width: 1366, height: 768 } }); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 150)));
  await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = u => setTimeout(() => { try { u.onend && u.onend(); } catch (e) {} }, 300); });
  await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'v2.test') { let f = path.join(DIST, decodeURIComponent(u.pathname.slice(1))); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); return fs.existsSync(f) ? r.fulfill({ path: f }) : r.fulfill({ status: 404, body: '' }); } return r.abort(); });
  await pg.goto('http://v2.test/games/yard/index.html?skill=MATH.PV.L06.01&from=lesson&nomoney=1');
  const t0 = Date.now(); let n = 0, lastKey = '';
  while (Date.now() - t0 < 200000 && n < 14) {
    const s = await pg.evaluate(() => { const vis = e => e && e.getClientRects().length && !e.hidden; const G = window.__yard; if (!G) return { w: 'hook' };
      for (const sel of ['.gk-skip', '.gk-payok', '.gk-gotit', '#gotit']) { const e = document.querySelector(sel); if (vis(e)) { e.click(); return { w: 'btn ' + sel }; } }
      const go = [...document.querySelectorAll('button')].find(b => vis(b) && /^(start|go|build|got it)\b/i.test(b.textContent.trim())); const st = G.state();
      if (!st.R) { if (go) { go.click(); return { w: 'start' }; } return { w: 'no R' }; }
      if (!st.armed || !st.cur) { if (go) { go.click(); return { w: 'go ' + go.textContent.trim() }; } return { w: 'arm' }; }
      const right = String(G.B.judge(st.cur.lv, st.cur.i, '__').right); const it = G.B.item ? G.B.item(st.cur.lv, st.cur.i) : null;
      return { key: st.cur.lv + '#' + st.cur.i + st.seq, op: st.cur.op, right, q: (document.querySelector('.yd-qt') || {}).innerText, gates: (document.querySelector('.yd-gs, [class*=gate]') || {}).innerText, done: st.R.done, right_n: st.R.right };
    });
    if (!s.key) { await pg.waitForTimeout(500); continue; }
    if (s.key === lastKey) { await pg.waitForTimeout(500); continue; } lastKey = s.key; n++;
    await pg.waitForTimeout(1500);
    for (const c of s.right.replace(/[^0-9.]/g, '')) await pg.keyboard.press(c === '.' ? 'Period' : c);
    const slip = await pg.evaluate(() => ({ slip: [...document.querySelectorAll('.yd-pad, .yd-slip, [class*=slip], [class*=rows], [class*=cols]')].map(e => e.innerText.replace(/\s+/g, ' ').slice(0, 80)).slice(0, 3), send: (document.querySelector('#send') || {}).disabled }));
    await pg.keyboard.press('Enter'); await pg.waitForTimeout(2500);
    const after = await pg.evaluate(() => { const st = window.__yard.state(); return { done: st.R && st.R.done, right: st.R && st.R.right, miss: [...document.querySelectorAll('[class*=why], [class*=miss]')].filter(e => e.getClientRects().length).map(e => e.innerText.slice(0, 80)) }; });
    console.log(JSON.stringify({ n, op: s.op, q: (s.q || '').replace(/\s+/g, ' '), right: s.right, slip: slip.slip, sendDisabled: slip.send, before: s.done, after }));
  }
  console.log('errs', errs.length, errs[0] || ''); await br.close(); })();
