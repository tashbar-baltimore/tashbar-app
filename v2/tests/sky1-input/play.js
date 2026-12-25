// Sky Command driver: node skyplay.js <url> <w> <h> <mode> [maxSecs] [shotPrefix]
// modes: keys (number row picks), touch (tap tiles), steer (arrow keys toward the answer), idle, wrong (WRONG=list of question numbers answered wrong), slow (L slow mode, wait 6 s before answering)
const { chromium } = require('playwright');
const [url, W, H, mode = 'keys', maxS = '420', shots = ''] = process.argv.slice(2);
const WRONG = (process.env.WRONG || '').split(',').filter(Boolean).map(Number);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const touch = mode === 'touch';
  const ctx = await b.newContext({ viewport: { width: +W, height: +H }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 1 });
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', (e) => errs.push(String(e).slice(0, 200))); p.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 160)); });
  await p.addInitScript(() => { try { if (!sessionStorage.getItem('kept')) { localStorage.clear(); sessionStorage.setItem('kept', 1); } } catch (e) {} });
  if (process.env.PLANE) await p.addInitScript((pl) => { try { if (!sessionStorage.getItem('planeSet')) { localStorage.setItem('sky-command', JSON.stringify({ lvlOpen: 4, best: {}, medals: ['supply', 'storm', 'master'], flights: 1, checks: [], veh: pl })); sessionStorage.setItem('planeSet', 1); } } catch (e) {} }, process.env.PLANE);   // fly an earned plane (its own model)
  await p.addInitScript({ path: require('path').join(__dirname, 'perf-probe.js') });
  await p.goto(url); await p.waitForTimeout(2500);
  if (shots) await p.screenshot({ path: shots + '-start.png' });
  if (touch) await p.tap('#stGo'); else await p.keyboard.press('Enter');
  const t0 = Date.now(); let lat = [], boostLog = [], thrLog = []; let seen = -1, qn = 0, shotAt = { 0: 0, 1: 0, 2: 0, 3: 0 }, holds = [], fpsLog = [], touch1 = null;
  if (mode === 'slow') { await p.waitForTimeout(500); await p.keyboard.press('KeyL'); } if (mode === 'numpad') await p.keyboard.press('NumpadEnter');
  while ((Date.now() - t0) / 1000 < +maxS) {
    await p.waitForTimeout(400);
    const s = await p.evaluate(() => ({ st: window.__sky.state(), cur: window.__cur, end: window.__end || null }));
    if (s.st.fps) fpsLog.push(s.st.fps);
    if (s.end) break;
    if (await p.evaluate(() => document.getElementById('twice').style.display === 'flex')) { if (shots) await p.screenshot({ path: shots + '-twice.png' }); await p.waitForTimeout(800); await p.keyboard.press('Enter'); continue; }
    if (!touch1 && await p.evaluate(() => window.__sky.P.landed)) { touch1 = await p.evaluate(() => { const K = window.__sky, b = new K.THREE.Box3().setFromObject(K.M.plane); return { wheelsAboveGround: +(b.min.y - K.lk.floor(K.P.s, K.P.off)).toFixed(2) }; }); if (shots) { for (const [w, n] of [[500, 'a'], [900, 'b'], [1200, 'c']]) { await p.waitForTimeout(w); await p.screenshot({ path: shots + '-touch' + n + '.png' }); } } }   /* the moment his wheels touch: the plane on the runway, before the card */
    if (shots && s.st.st <= 3 && !shotAt[s.st.st] && s.st.cur && !s.st.cur.done && s.st.cur.dist < 30 && s.st.cur.dist > 8) { shotAt[s.st.st] = 1; await p.screenshot({ path: shots + '-part' + (s.st.st + 1) + '.png' }); }
    const c = s.cur; if (!c || c.i === seen || !s.st.cur || s.st.cur.done) continue;
    if (c.worked) { seen = c.i; continue; }
    if (mode === 'idle') continue;
    if (mode === 'slow' && s.st.cur.dist > 10) continue;   // wait until time slows right in front of the choice
    if (process.env.WAIT && s.st.cur.dist > 10) continue;   // a slow reader: let the plane reach the hold point, then read for WAIT ms
    if (process.env.WAIT) { const h0 = await p.evaluate(() => window.__sky.state()); await p.waitForTimeout(+process.env.WAIT); const h1 = await p.evaluate(() => window.__sky.state());
      holds.push({ i: c.i, st: c.st, d0: h0.cur && h0.cur.dist, d1: h1.cur && h1.cur.dist, ts: h1.ts, place0: h0.place, place1: h1.place, same: !!(h1.cur && h1.cur.i === c.i && !h1.cur.done) }); }
    seen = c.i; qn++;
    let j = c.right; if (WRONG.includes(qn)) j = (j + 1) % 3; if (process.env.WRONGST && c.st === +process.env.WRONGST && !c.re) j = (c.right + 1) % 3;   // miss every first asking in one part
    if (mode === 'steer' && c.st !== 1) { // steer with arrows toward the option
      const off = c.sp[j];
      for (let k = 0; k < 40; k++) { const st = await p.evaluate(() => window.__sky.state()); if (!st.cur || st.cur.done || st.cur.i !== c.i) break; const d = off - st.off;
        if (Math.abs(d) < 1.2) { await p.waitForTimeout(150); continue; } const key = d > 0 ? 'ArrowRight' : 'ArrowLeft'; await p.keyboard.down(key); await p.waitForTimeout(Math.min(260, Math.abs(d) * 40)); await p.keyboard.up(key); await p.waitForTimeout(120); }
      continue; }
    if (mode === 'steer' && c.st === 1) { await p.keyboard.press('Digit' + (j + 1)); continue; }
    const tp = Date.now(); if (touch) await p.tap('#lanes button[data-j="' + j + '"]'); else await p.keyboard.press((mode === 'numpad' ? 'Numpad' : 'Digit') + (j + 1));
    for (let k = 0; k < 40; k++) { const pk = await p.evaluate(() => { const c = window.__sky.state().cur; return c ? c.pick : -2; }); if (pk !== -1) break; await p.waitForTimeout(10); } lat.push(Date.now() - tp);
    if (process.env.BOOST) { await p.waitForTimeout(2600); const b0 = await p.evaluate(() => window.__P.boosts);
      if (b0 > 0) { if (touch) await p.tap('#boostB'); else await p.keyboard.press(mode === 'numpad' ? 'NumpadEnter' : 'KeyB'); await p.waitForTimeout(300);
        const b1 = await p.evaluate(() => ({ b: window.__P.boosts, surge: +window.__P.surge.toFixed(2), v: +window.__P.v.toFixed(1), s: window.__sky.state() })); boostLog.push({ q: qn, before: b0, after: b1.b, surge: b1.surge, nextChoice: b1.s.cur && b1.s.cur.i, part: b1.s.st }); } }
    if (process.env.THR && (qn === 3 || qn === 6)) { const fast = qn === 3, key = mode === 'numpad' ? (fast ? 'NumpadAdd' : 'NumpadSubtract') : fast ? 'KeyE' : 'KeyQ';
      const a0 = await p.evaluate(() => ({ thr: +window.__P.thr.toFixed(2), v: +window.__P.v.toFixed(1) }));
      if (touch) { const bb = await p.locator(fast ? '#fastB' : '#slowB').boundingBox(); await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.mouse.down(); await p.waitForTimeout(1500); await p.mouse.up(); }
      else { await p.keyboard.down(key); await p.waitForTimeout(1500); await p.keyboard.up(key); }
      await p.waitForTimeout(1500); const a1 = await p.evaluate(() => ({ thr: +window.__P.thr.toFixed(2), v: +window.__P.v.toFixed(1), ts: +window.__P.ts.toFixed(2) })); thrLog.push({ q: qn, fast, key: touch ? 'button' : key, before: a0, after: a1 }); }
  }
  const out = await p.evaluate(() => ({ probe: window.__probe ? window.__probe.report() : null, plane: window.__sky.M.planeFile, gear: (() => { const K = window.__sky, b = new K.THREE.Box3().setFromObject(K.M.plane); return { landed: K.P.landed, wheelsAboveGround: +(b.min.y - K.lk.floor(K.P.s, K.P.off)).toFixed(2), propHub: K.M.prop ? K.M.prop.getWorldPosition(new K.THREE.Vector3()).sub(b.getCenter(new K.THREE.Vector3())).toArray().map((v) => +v.toFixed(2)) : null }; })(), hangar: JSON.parse(localStorage.getItem('sky-command') || 'null'), end: window.__end || null, state: window.__sky.state(), log: window.__log, check: window.__check || null, twice: window.__twice || 0, models: window.__models, meter: { fps: window.__sky.meter.fps, slow: window.__sky.meter.slow, frames: window.__sky.meter.frames } }));
  if (shots) await p.screenshot({ path: shots + '-end.png' });
  const lg = out.log.filter((x) => x.a != null);
  const extra = await p.evaluate(() => ({ man: window.__sky.MAN, life: window.__life, plane: window.__sky.veh && window.__sky.veh(), mission: window.__sky.mis && window.__sky.mis() })); lat.sort((a, b) => a - b);
  const sound = await p.evaluate(() => { const A = window.__aud; if (!A) return null; const n = {}; A.log.forEach((x) => { n[x.e] = (n[x.e] || 0) + 1; }); return { running: A.running(), plays: A.stats.plays, events: n }; });   // proof 11
  console.log(JSON.stringify({ sound, plane: out.plane, gear: out.gear, touch: touch1, probe: out.probe, hangar: out.hangar, extra, latMed: lat[lat.length >> 1], latMax: lat[lat.length - 1], holds, boostLog, thrLog, mode, W, H, secs: Math.round((Date.now() - t0) / 1000), end: out.end, state: out.state, answers: lg.length, splash: out.log.filter((x) => x.splash).length, boosts: out.log.filter((x) => x.boost).length, wrong: lg.filter((x) => !x.ok).length, hows: [...new Set(lg.map((x) => x.how))], held: lg.map((x) => x.held), twice: out.twice, models: out.models, fpsMed: fpsLog.sort((a, b) => a - b)[fpsLog.length >> 1], errs: errs.slice(0, 8) }));
  await b.close();
})();
