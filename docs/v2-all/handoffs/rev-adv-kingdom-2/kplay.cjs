/* REV-ADV-KINGDOM-2 cold play (reviewer, not the builder). Real time (no manual step), fresh storage, title -> opening -> Night 1.
   Driving: in-page key events by heading (the game's own key listener); digits + Enter for numbers. Usage: node kplay.cjs <1366|390> [missKind] */
const { chromium, devices } = require('playwright');
const size = +(process.argv[2] || 1366), MISS = process.argv[3] || '';
const log = (...a) => console.log(...a);
(async () => {
  const b = await chromium.launch();
  const ctx = size === 390 ? await b.newContext({ ...devices['iPhone 13'], viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 }) : await b.newContext({ viewport: { width: 1366, height: 768 } });
  const pg = await ctx.newPage(), errs = [], bad = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200))); pg.on('response', r => { if (r.status() >= 400) bad.push(r.status() + ' ' + r.url()); });
  const shot = n => pg.screenshot({ path: (process.env.SD || 'shots') + '/k' + size + '-' + n + '.png' });
  await pg.goto('http://localhost:8878/games/kingdom/index.html'); await pg.waitForSelector('#start', { timeout: 120000 }); await pg.waitForTimeout(2500); await shot('title');
  const t0 = Date.now(); await pg.click('#start');
  for (let i = 0; i < 3; i++) { await pg.waitForTimeout(i ? 3500 : 1800); await shot('open' + (i + 1)); }
  await pg.waitForFunction(() => window.__kingdom && window.__kingdom.state() && window.__kingdom.state().mode, null, { timeout: 60000 });
  log('opening ends after', ((Date.now() - t0) / 1000).toFixed(1), 's');
  let shotN = 0, stop = false; const seen = {};
  (async () => { while (!stop) { await pg.waitForTimeout(2500); if (stop) break; try { const q = await pg.evaluate(() => { const s = window.__kingdom.state(), c = document.querySelector('#compass'); return { m: s.mode, model: !!(s.cur && s.cur.model), kind: s.cur && s.cur.kind, wave: s.wave, extra: !!s.extra, comp: c && !c.hidden }; });
      const tag = q.m + (q.model ? '-watch' : '') + '-' + (q.kind || '') + '-w' + q.wave + (q.extra ? 'x' : '') + (q.comp ? '-comp' : '');
      if (!seen[tag] || (q.extra && q.comp && shotN < 40)) { seen[tag] = (seen[tag] || 0) + 1; if (seen[tag] <= (/lay/.test(tag) ? 6 : 1)) { shotN++; await shot('run-' + String(shotN).padStart(2, '0') + '-' + tag); } } } catch (e) {} } })();
  const R = await pg.evaluate(async ({ MISS, t0n }) => {
    let fr = 0; (function f() { fr++; requestAnimationFrame(f); })(); const C = window.__kingdom, out = { ev: [] }, T = () => +(performance.now() / 1000).toFixed(1); const start = performance.now() / 1000;
    const key = (code, on) => dispatchEvent(new KeyboardEvent(on ? 'keydown' : 'keyup', { code, key: code.replace('Digit', ''), bubbles: true }));
    const tap = c => { key(c, true); key(c, false); }, up = () => ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].forEach(c => key(c, false));
    const wait = ms => new Promise(r => setTimeout(r, ms)); const ev = (k, x) => out.ev.push(Object.assign({ t: +(performance.now() / 1000 - start).toFixed(1), fps: +(fr / Math.max(1, performance.now() / 1000 - start)).toFixed(1), k }, x || {}));
    const goTo = async (tx, tz, near, slow) => { for (let i = 0; i < 2400; i++) { const s = C.state(); if (!s || (s.mode !== 'drive' && s.mode !== 'lay') || s.paused) { up(); if (s && s.paused) { await wait(100); continue; } return s && s.mode; }
        const want = Math.atan2(tx - s.x, tz - s.z); let dh = want - s.h; while (dh > Math.PI) dh -= 2 * Math.PI; while (dh < -Math.PI) dh += 2 * Math.PI; const d = Math.hypot(tx - s.x, tz - s.z);
        if (d < near) { up(); return 'there'; }
        key('ArrowLeft', dh > 0.06); key('ArrowRight', dh < -0.06); const vmax = slow ? 4 : d < 8 ? 4 : 99; key('ArrowUp', (Math.abs(dh) < 1.0 && s.v < vmax) || s.v < 1.2); key('ArrowDown', (Math.abs(dh) > 1.4 && s.v > 1) || s.v > vmax + 1);
        await wait(50); } up(); return 'timeout'; };
    const hub = p => (p.z < -25 ? -36 : 4);
    const route = async t => { const s = C.state(); const pts = [[s.x, hub(s)], [0, hub(s)], [0, hub(t)], [t.x, hub(t)], [t.x, t.z]];
      for (const [x, z] of pts) { if (Math.hypot(x - C.state().x, z - C.state().z) < 1) continue; const r = await goTo(x, z, x === t.x && z === t.z ? 0.8 : 1.6); if (r !== 'there') return r; } return 'there'; };
    let missed = 0, guard = 0, lastWave = -1; const end = performance.now() + 28 * 60000;
    while (guard++ < 600 && performance.now() < end) {
      if (document.querySelector('.gk-pay')) { ev('payoff'); break; }
      const s = C.state(); if (!s) break; if (s.wave !== lastWave) { lastWave = s.wave; ev('wave', { w: s.wave }); }
      const ok = document.querySelector('.gk-gotit, #howok'); if (ok) { await wait(1500); ok.click(); ev('ok-pressed'); await wait(300); continue; }
      if (s.mode === 'storm') { ev('storm'); while (C.state().mode === 'storm') await wait(200); continue; }
      if (s.mode === 'drive') { const next = s.sites.find(x => x && !x.done); if (!next) { await wait(200); continue; }
        const comp = document.querySelector('#compass'); ev('drive-to', { name: next.name || '', kind: next.kind, compass: comp && !comp.hidden ? document.querySelector('#cdist').textContent : '' });
        const r = await route(next); if (r === 'timeout') { ev('stuck', { at: [s.x, s.z] }); break; } continue; }
      if ((s.mode === 'build' || s.mode === 'anim' || s.mode === 'lay' || s.mode === 'result') && s.cur && s.cur.model) { ev('watch', { kind: s.cur.kind }); while (C.state().cur && C.state().cur.model && ['build', 'anim', 'lay', 'result'].indexOf(C.state().mode) >= 0) await wait(200); continue; }
      if (s.mode === 'build' && s.cur) { const j = s.cur; let v = j.ans; if (MISS && j.kind === MISS && !missed) { missed = 1; v = j.kind === 'roof' ? (j.R - 1) * j.C : j.ans + 2; }
        await wait(1200); String(v).split('').forEach(d => tap('Digit' + d)); await wait(300); ev('own', { kind: j.kind, v, ans: j.ans, ask: j.ask }); tap('Enter'); await wait(400); continue; }
      if (s.mode === 'lay') { for (let lap = 0; lap < 3 && C.state().mode === 'lay'; lap++) { const sl = C.state().slots; if (!sl) break;
          const cx = sl.reduce((a, p) => a + p.x, 0) / sl.length, cz = sl.reduce((a, p) => a + p.z, 0) / sl.length;
          const pts = sl.map(p => { const dx = p.x - cx, dz = p.z - cz, ax = Math.abs(dx) > Math.abs(dz); return { x: p.x + (ax ? Math.sign(dx) * 1.3 : 0), z: p.z + (ax ? 0 : Math.sign(dz) * 1.3) }; });
          const st = C.state(); let k0 = 0, bd = 1e9; pts.forEach((p, k) => { const d = Math.hypot(p.x - st.x, p.z - st.z); if (d < bd) { bd = d; k0 = k; } });
          for (let k = 0; k <= pts.length && C.state().mode === 'lay'; k++) { const p = pts[(k0 + k) % pts.length]; if (C.state().slots && C.state().slots[(k0 + k) % pts.length].bag) continue; await goTo(p.x, p.z, 1.0, true); } }
        if (C.state().mode === 'lay') { ev('lay-stuck'); break; } continue; }
      if (s.mode === 'anim' || s.mode === 'result') { const bar = document.querySelector('.gk-miss .gk-missline'); if (bar && !out.missline) { out.missline = bar.textContent; ev('miss', { line: bar.textContent }); } await wait(200); continue; }
      await wait(200); }
    out.cents = window.STAGE.state ? window.STAGE.state().cents : window.STAGE.cents; return out; }, { MISS });
  stop = true; R.ev.forEach(e => log(JSON.stringify(e).slice(0, 260))); log('cents', R.cents, 'missline', R.missline || '-');
  log('page errors', errs.length, errs.slice(0, 3).join(' | '), 'bad responses', bad.length, bad.slice(0, 3).join(' | '));
  await shot('end'); await b.close();
})().catch(e => { console.log('ERR', String(e).slice(0, 400)); process.exit(1); });
