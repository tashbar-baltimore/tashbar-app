/* Harbour fresh look (session_015qUdtmpGrUMuMvnC96qe7r, 2026-12-24): real keys / touch driver. Serve a build (V2_OUT=<dir> node v2/build.js; python3 -m http.server 8826 in <dir>), then: node play.js <lv> <w> <h> <right|wrong|slow|idle|riveridle> <secs> [shots]. Not a test (subfolder). */
// node hbplay.js <lv> <w> <h> <mode: right|wrong|slow|idle> <secs> [shots]
const { chromium } = require('playwright');
const [lv, W, H, mode, secs, shots] = [process.argv[2], +process.argv[3], +process.argv[4], process.argv[5], +process.argv[6], process.argv[7]];
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const touch = W < 500, ctx = await b.newContext({ viewport: { width: W, height: H }, hasTouch: touch, isMobile: touch }), pg = await ctx.newPage(), errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 150)));
  await pg.addInitScript(() => { window.__fr = 0; const f = () => { window.__fr++; requestAnimationFrame(f); }; requestAnimationFrame(f); });
  await pg.goto(`http://localhost:8826/games/harbour/index.html?lv=${lv}`); await pg.waitForFunction(() => window.__harbour && window.__harbour.state().cur, null, { timeout: 90000 });
  const t0 = Date.now(), log = { locks: 0, first: 0, misses: 0, helps: 0, gates: 0, gRight: 0, gWrong: 0, pays: 0, idleMoves: null, why: [], fps: [], kinds: {} };
  const tap = async sel => { const e = await pg.$(sel); if (!e) return false; const r = await e.boundingBox(); if (!r) return false; if (touch) await pg.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2); else await pg.mouse.click(r.x + r.width / 2, r.y + r.height / 2); return true; };
  const shot = async n => { if (shots) await pg.screenshot({ path: `hblook/${W}-${lv}-${mode}-${n}.png` }); };
  let shotN = 0, lastSeq = -1, missedThis = 0, f0 = await pg.evaluate(() => window.__fr), ft = Date.now();
  if (mode === 'idle') { const s0 = await pg.evaluate(() => ({ seq: window.__harbour.state().seq, done: window.__harbour.state().R.done, jar: (document.querySelector('.st-jar,.st-money,[class*=jar]') || {}).textContent }));
    await shot('idle-a'); await pg.waitForTimeout(secs * 1000);
    const s1 = await pg.evaluate(() => ({ seq: window.__harbour.state().seq, done: window.__harbour.state().R.done, jar: (document.querySelector('.st-jar,.st-money,[class*=jar]') || {}).textContent, run: !!document.querySelector('.hb-run:not(.lk)') }));
    await shot('idle-b'); console.log(JSON.stringify({ lv, W, mode, s0, s1, errs })); await b.close(); return; }
  while (Date.now() - t0 < secs * 1000) {
    if (Date.now() - ft > 5000) { const f = await pg.evaluate(() => window.__fr); log.fps.push(Math.round((f - f0) / ((Date.now() - ft) / 1000))); f0 = f; ft = Date.now(); }
    if (await pg.$('.hb-end')) { log.end = await pg.evaluate(() => document.querySelector('.hb-end').innerText.replace(/\s+/g, ' ').slice(0, 300)); await shot('end'); break; }
    if (await pg.$('.gk-pay')) { log.pays++; await pg.waitForTimeout(500); await tap('.gk-payok'); await pg.waitForTimeout(500); continue; }
    if (await pg.$('.hb-help')) { log.helps++; if (log.helps === 1) await shot('help'); await tap('#gotit'); await pg.waitForTimeout(400); continue; }
    if (await pg.$('.hb-run:not(.lk)')) {   // the river: steer for real toward the target span
      const st = await pg.evaluate(() => window.HBRUN.api.state()); if (st.right < 0 || !st.spans) { await pg.waitForTimeout(150); continue; }
      const gi = st.gi, wrong = mode === 'wrong' && gi === 0 && log.gWrong < 2, lane = wrong ? (st.right + 1) % 3 : st.right;
      if (log.gates < 2 && shotN < 12) { await shot('river' + (shotN++)); }
      let down = null; const hold = async k => { if (down === k) return; if (down) { if (touch) await pg.mouse.up(); else await pg.keyboard.up(down); } down = k; if (k) { if (touch) { const r = await (await pg.$(`.hb-run-b[data-k="${k === 'ArrowLeft' ? 'L' : 'R'}"]`)).boundingBox(); await pg.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await pg.mouse.down(); } else await pg.keyboard.down(k); } };
      if (mode === 'slow' && !touch) await pg.keyboard.down('ArrowDown');
      if (mode === 'riveridle') { await pg.waitForFunction(g => !document.querySelector('.hb-run:not(.lk)') || window.HBRUN.api.state().gi > g, gi, { timeout: 60000 }).catch(() => {}); log.idleGate = (log.idleGate || 0) + 1; }
      else for (let i = 0; i < 400; i++) { const s = await pg.evaluate(() => { const a = window.HBRUN && window.HBRUN.api.state(); return a && document.querySelector('.hb-run:not(.lk)') ? a : null; }); if (!s || s.gi > gi) break;
        const sp = s.spans.filter(x => x[0]); const xs = s.spans.slice(gi * 3, gi * 3 + 3).map(x => x[2]); const tx = (lane - 1) * 4.9;
        const dx = tx - s.x; await hold(Math.abs(dx) < 0.6 ? null : dx > 0 ? 'ArrowRight' : 'ArrowLeft'); await pg.waitForTimeout(80); }
      await hold(null); if (mode === 'slow' && !touch) await pg.keyboard.up('ArrowDown');
      const s2 = await pg.evaluate(() => window.HBRUN && window.HBRUN.api.state()); if (s2 && s2.last) { log.gates++; if (s2.last.caught) log.gRight++; else log.gWrong++;
        if (!s2.last.caught) { log.why.push(await pg.evaluate(() => (document.querySelector('.hb-run-why') || {}).textContent || '')); await shot('gate-wrong' + log.gWrong); } }
      continue; }
    const s = await pg.evaluate(() => { const s = window.__harbour.state(); return s.cur && !s.busy && document.querySelector('#open') ? { seq: s.cur.seq, kind: s.cur.it.kind, t: s.cur.it.t, ans: s.cur.it.ans, slip: s.cur.it.slip, k: s.cur.it.k, step: s.cur.it.g && s.cur.it.g.step, lvl: s.cur.lvl, missed: s.cur.missed } : null; });
    if (!s) { await pg.waitForTimeout(250); continue; }
    if (s.seq !== lastSeq) { lastSeq = s.seq; missedThis = 0; log.locks++; log.kinds[s.kind] = (log.kinds[s.kind] || 0) + 1; if (shotN < 30 && log.locks <= 4) await shot('lock' + log.locks); }
    if (mode === 'slow') await pg.waitForTimeout(12000);
    const wantWrong = mode === 'wrong' && missedThis === 0 && log.locks <= 4;
    if (s.kind === 'fill') { const target = wantWrong ? s.k + s.step : s.k;
      for (let i = 0; i < 60; i++) { const l = await pg.evaluate(() => window.__harbour.state().cur.lvl); if (l === target) break;
        const d = target - l, big = Math.abs(d) >= 100 && s.step < 100, u = d > 0 ? 1 : -1, amt = big ? 100 : s.step;
        if (touch) await tap(`.hb-ctl [data-d="${u * amt}"]`); else await pg.keyboard.press((big ? 'Shift+' : '') + (u > 0 ? 'ArrowUp' : 'ArrowDown')); await pg.waitForTimeout(60); }
      const l2 = await pg.evaluate(() => window.__harbour.state().cur.lvl); if (l2 !== target) log.stuck = (log.stuck || 0) + 1;
    } else if (s.kind === 'pick') { const v = await pg.evaluate(a => { const b = [...document.querySelectorAll('.hb-pick [data-v]')]; return b.map(x => x.textContent.trim()); }, 0); log.pickOpts = v; }
    else { const v = String(wantWrong ? (s.slip != null ? s.slip : s.ans + '1') : s.ans);
      for (const c of v) { if (touch) await tap(`.hb-pad [data-k="${c}"]`); else await pg.keyboard.press(c); await pg.waitForTimeout(60); } }
    if (s.kind === 'pick') { const ok = await pg.evaluate(() => { const s = window.__harbour.state(); return s.cur.it.ans; }); log.pickAns = ok; if (touch) await tap(`.hb-pick [data-v]`); else await pg.keyboard.press('1'); }
    else { if (touch) await tap('#open'); else await pg.keyboard.press('Enter'); }
    await pg.waitForTimeout(900);
    const after = await pg.evaluate(() => ({ why: (document.querySelector('.hb-why') || {}).textContent || '', missed: window.__harbour.state().cur && window.__harbour.state().cur.missed }));
    if (after.why && after.missed && missedThis === 0) { missedThis++; log.misses++; log.why.push(after.why.slice(0, 160)); await shot('miss' + log.misses); }
    else if (!wantWrong && missedThis === 0) log.first++;
  }
  log.secs = Math.round((Date.now() - t0) / 1000); log.jar = await pg.evaluate(() => [...document.querySelectorAll('[class*=jar],[class*=money]')].map(e => e.textContent.trim()).filter(Boolean)[0]);
  log.errs = errs; console.log(JSON.stringify(Object.assign({ lv, W, mode }, log))); await b.close(); })();
