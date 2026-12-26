/* DIAG-KABC-DRAG-R15 probe: play one K ABC game as k-abc-paths does (steady stand-in voice, real mouse or real touch),
   log every move with its time, and say whether each drag was taken (step moved) or lost. Env: DIST, CW (candidate checkout), URL, W, H, FPS (cap, 0 none), TOUCH=1, LIMIT ms, OUT */
const path = require('path'), fs = require('fs');
const U = require(path.join(process.env.CW, 'v2/tests/k-abc-unit1.js'));
const W = +process.env.W || 1366, H = +process.env.H || 768, FPS = +process.env.FPS || 0, TOUCH = !!process.env.TOUCH, LIMIT = +process.env.LIMIT || 240000;
(async () => {
  const browser = await require('playwright').chromium.launch();
  const { ctx, pg, errs } = await U.open(browser, process.env.DIST, W, H, '/none.html', TOUCH ? { hasTouch: true } : {}).catch(e => { throw e; });
  await ctx.addInitScript(() => { try { const ss = window.speechSynthesis; if (!ss) return; let tm = [];
    ss.speak = u => { tm.push(setTimeout(() => { if (u && u.onend) u.onend({}); }, 200 + 20 * String((u && u.text) || '').length)); };
    ss.cancel = () => { tm.forEach(clearTimeout); tm = []; }; } catch (e) {} });
  if (FPS) await ctx.addInitScript(f => { const r = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = cb => setTimeout(() => r(cb), 1000 / f); }, FPS);
  await pg.goto('http://v2.test' + process.env.URL);
  const cdp = TOUCH ? await ctx.newCDPSession(pg) : null;
  const touch = async (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  async function act(a) {
    if (!TOUCH || a.kind === 'trace') return U.act ? U.act(pg, a) : actMouse(a);
    if (a.kind === 'tap') { await touch('touchStart', a.x, a.y); await touch('touchEnd'); return; }
    if (a.kind === 'drag') { await touch('touchStart', a.x, a.y); for (let i = 1; i <= 4; i++) await touch('touchMove', a.x + (a.x2 - a.x) * i / 4, a.y + (a.y2 - a.y) * i / 4); await touch('touchEnd'); } }
  async function actMouse(a) {   /* = k-abc-unit1 act() */
    if (a.kind === 'tap') { await pg.mouse.click(a.x, a.y); return; }
    if (a.kind === 'drag') { await pg.mouse.move(a.x, a.y); await pg.mouse.down(); for (let i = 1; i <= 4; i++) await pg.mouse.move(a.x + (a.x2 - a.x) * i / 4, a.y + (a.y2 - a.y) * i / 4); await pg.mouse.up(); return; }
    if (a.kind === 'trace') { const strokes = await pg.evaluate(() => window.__abc.traceStrokes ? window.__abc.traceStrokes() : [window.__abc.tracePts()]);
      for (const pts of strokes) { await pg.mouse.move(pts[0].x, pts[0].y); await pg.mouse.down(); for (let i = 4; i < pts.length; i += 4) await pg.mouse.move(pts[i].x + 3, pts[i].y - 2); await pg.mouse.move(pts[pts.length - 1].x, pts[pts.length - 1].y); await pg.mouse.up(); await pg.waitForTimeout(60); } } }
  await pg.waitForFunction(() => window.__abc && (window.__abc.ready || /nogl|nounit|nogame/.test(window.__abc.name)), null, { timeout: 90000, polling: 100 });
  const fpsReal = await pg.evaluate(() => new Promise(r => { let n = 0; const t = performance.now(); const f = () => { n++; if (performance.now() - t < 2000) requestAnimationFrame(f); else r(n / 2); }; requestAnimationFrame(f); }));
  await pg.click('#play', { force: true });
  const t0 = Date.now(), log = [], rounds = {}; let lost = 0, taken = 0, waitIdle = 0;
  while (Date.now() - t0 < LIMIT) {
    const st = await pg.evaluate(() => ({ name: window.__abc.name, step: window.__abc.step || 0, round: window.__abc.round || 0, next: window.__abc.nextScreen() }));
    if (st.name === 'end') break;
    if (!(st.round in rounds)) rounds[st.round] = Date.now() - t0;
    if (!st.next) { waitIdle += 60; await pg.waitForTimeout(60); continue; }
    const ta = Date.now(); await act(st.next);
    const moved = await pg.waitForFunction(s => window.__abc.step !== s || window.__abc.name === 'end', st.step, { timeout: 5000, polling: 50 }).then(() => true, () => false);
    const e = { t: ta - t0, r: st.round, s: st.step, k: st.next.kind, ms: Date.now() - ta, moved };
    if (st.next.kind === 'drag') { e.from = [Math.round(st.next.x), Math.round(st.next.y)]; e.to = [Math.round(st.next.x2), Math.round(st.next.y2)]; if (moved) taken++; else lost++; }
    log.push(e);
  }
  const last = await pg.evaluate(() => ({ name: window.__abc.name, round: window.__abc.round, step: window.__abc.step }));
  const res = { url: process.env.URL, W, H, FPS, fpsReal, touch: TOUCH, endedIn: Math.round((Date.now() - t0) / 1000), last, dragsTaken: taken, dragsLost: lost, idleWaitS: Math.round(waitIdle / 1000), rounds, errs, log };
  fs.writeFileSync(process.env.OUT, JSON.stringify(res, null, 1));
  console.log(JSON.stringify({ url: res.url, W, FPS, fpsReal, touch: TOUCH, endedIn: res.endedIn, last, dragsTaken: taken, dragsLost: lost, idleWaitS: res.idleWaitS, rounds, errs: errs.length }));
  await browser.close();
})().catch(e => { console.error('PROBE ERROR', e.message); process.exit(2); });
