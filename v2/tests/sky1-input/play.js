// Sky Command (lab/sky1) real-input driver: node play.js <url> <w> <h> <mode> [maxSecs] [shotPrefix]; modes keys, numpad, touch (tap tiles), steer (arrow keys into the canyon or wind), idle, slow (Slow mode, answers only once time has slowed); WRONG=2,5 answers those questions wrong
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
  await p.goto(url); await p.waitForTimeout(2500);
  if (shots) await p.screenshot({ path: shots + '-start.png' });
  if (touch) await p.tap('#stGo'); else await p.keyboard.press('Enter');
  const t0 = Date.now(); let seen = -1, qn = 0, shotAt = { 0: 0, 1: 0, 2: 0, 3: 0 }, holds = [], fpsLog = [];
  if (mode === 'slow') await p.keyboard.press('KeyL'); if (mode === 'numpad') await p.keyboard.press('NumpadEnter');
  while ((Date.now() - t0) / 1000 < +maxS) {
    await p.waitForTimeout(400);
    const s = await p.evaluate(() => ({ st: window.__sky.state(), cur: window.__cur, end: window.__end || null }));
    if (s.st.fps) fpsLog.push(s.st.fps);
    if (s.end) break;
    if (await p.evaluate(() => document.getElementById('twice').style.display === 'flex')) { if (shots) await p.screenshot({ path: shots + '-twice.png' }); await p.waitForTimeout(800); await p.keyboard.press('Enter'); continue; }
    if (shots && s.st.st <= 3 && !shotAt[s.st.st] && s.st.cur && !s.st.cur.done && s.st.cur.dist < 30 && s.st.cur.dist > 8) { shotAt[s.st.st] = 1; await p.screenshot({ path: shots + '-part' + (s.st.st + 1) + '.png' }); }
    const c = s.cur; if (!c || c.i === seen || !s.st.cur || s.st.cur.done) continue;
    if (c.worked) { seen = c.i; continue; }
    if (mode === 'idle') continue;
    if (mode === 'slow' && s.st.cur.dist > 10) continue;   // wait until time slows right in front of the choice
    seen = c.i; qn++;
    let j = c.right; if (WRONG.includes(qn)) j = (j + 1) % 3;
    if (mode === 'steer' && c.st !== 1) { // steer with arrows toward the option
      const off = c.sp[j];
      for (let k = 0; k < 40; k++) { const st = await p.evaluate(() => window.__sky.state()); if (!st.cur || st.cur.done || st.cur.i !== c.i) break; const d = off - st.off;
        if (Math.abs(d) < 1.2) { await p.waitForTimeout(150); continue; } const key = d > 0 ? 'ArrowRight' : 'ArrowLeft'; await p.keyboard.down(key); await p.waitForTimeout(Math.min(260, Math.abs(d) * 40)); await p.keyboard.up(key); await p.waitForTimeout(120); }
      continue; }
    if (mode === 'steer' && c.st === 1) { await p.keyboard.press('Digit' + (j + 1)); continue; }
    if (touch) await p.tap('#lanes button[data-j="' + j + '"]'); else await p.keyboard.press((mode === 'numpad' ? 'Numpad' : 'Digit') + (j + 1));
  }
  const out = await p.evaluate(() => ({ end: window.__end || null, state: window.__sky.state(), log: window.__log, check: window.__check || null, twice: window.__twice || 0, models: window.__models, meter: { fps: window.__sky.meter.fps, slow: window.__sky.meter.slow, frames: window.__sky.meter.frames } }));
  if (shots) await p.screenshot({ path: shots + '-end.png' });
  const lg = out.log.filter((x) => x.a != null);
  console.log(JSON.stringify({ mode, W, H, secs: Math.round((Date.now() - t0) / 1000), end: out.end, state: out.state, answers: lg.length, splash: out.log.filter((x) => x.splash).length, boosts: out.log.filter((x) => x.boost).length, wrong: lg.filter((x) => !x.ok).length, hows: [...new Set(lg.map((x) => x.how))], held: lg.map((x) => x.held), twice: out.twice, models: out.models, fpsMed: fpsLog.sort((a, b) => a - b)[fpsLog.length >> 1], errs: errs.slice(0, 8) }));
  await b.close();
})();
