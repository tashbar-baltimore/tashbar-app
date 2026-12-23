// Manual real-input check for the Downhill Run (synthetic boy): arrows, Space, touch hold, swipes, lane taps; answer labels and pace while moving.
// Build: V2_OUT=/tmp/site node v2/build.js; serve /tmp/site; node v2/tests/focus-run-input.js http://localhost:PORT 1366 768 OUTDIR (and 390 844)
// node drive.js <base> <W> <H> <outdir>
const { chromium } = require('playwright');
const [base, W, H, out] = [process.argv[2], +process.argv[3], +process.argv[4], process.argv[5]];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, hasTouch: true, isMobile: W < 600 });
  const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error' && !/tts|Failed to load resource/.test(m.text())) errs.push(m.text()); });
  const cdp = await ctx.newCDPSession(pg); const res = { size: W + 'x' + H };
  const touch = async (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y]) => ({ x, y })) });
  const st = () => pg.evaluate(() => { const R = window.__run.R; return { off: +R.P.off.toFixed(2), air: R.P.air, y: +R.P.y.toFixed(2), v: +R.P.v.toFixed(1), s: +R.P.s.toFixed(0), logN: window.__run.G.log.length }; });
  await pg.goto(base + '/games/focus-cart/index.html?lv=T3&skip=1&fresh=1'); await pg.waitForSelector('#go', { timeout: 30000 });
  await pg.click('#go'); await pg.waitForFunction(() => window.__run.R && window.__run.G.started, null, { timeout: 60000 }); await sleep(800);
  // A arrows
  let a = await st(); await pg.keyboard.down('ArrowRight'); await sleep(600); await pg.keyboard.up('ArrowRight'); let b1 = await st();
  await pg.keyboard.down('ArrowLeft'); await sleep(1100); await pg.keyboard.up('ArrowLeft'); let c = await st();
  res.arrows = { off: [a.off, b1.off, c.off], ok: b1.off > a.off + 0.4 && c.off < b1.off - 0.4 };
  // B Space
  await sleep(400); await pg.keyboard.press('Space'); let airSeen = false, ymax = 0; for (let t = 0; t < 12; t++) { const s = await st(); airSeen = airSeen || s.air; ymax = Math.max(ymax, s.y); await sleep(60); }
  res.space = { air: airSeen, ymax, ok: airSeen && ymax > 0.3 }; await sleep(900);
  // C touch hold on the right / left of the road
  a = await st(); await touch('touchStart', [[W * 0.85, H * 0.6]]); await sleep(600); await touch('touchEnd', []); b1 = await st();
  await touch('touchStart', [[W * 0.15, H * 0.6]]); await sleep(1100); await touch('touchEnd', []); c = await st();
  res.touchHold = { off: [a.off, b1.off, c.off], ok: b1.off > a.off + 0.4 && c.off < b1.off - 0.4 };
  // D swipe right then left (finger starts mid-screen, moves 35% of the width in 200 ms)
  const swipe = async (dir) => { const x0 = W * 0.5, y = H * 0.62, s0 = await st(); await touch('touchStart', [[x0, y]]); for (let k = 1; k <= 8; k++) { await touch('touchMove', [[x0 + dir * W * 0.35 * k / 8, y]]); await sleep(25); } await touch('touchEnd', []); let air = false; for (let t = 0; t < 5; t++) { air = air || (await st()).air; await sleep(100); } const s1 = await st(); return { from: s0.off, to: s1.off, jumped: air }; };
  await sleep(900); const sr = await swipe(1); await sleep(1500); const sr2 = await swipe(1); await sleep(1500); const sl = await swipe(-1); await sleep(1500); const sEnd = (await st()).off;
  res.swipe = { right: sr, right2: sr2, left: sl, leftSettled: sEnd, ok: sr.to > sr.from + 0.8 && sr2.to > sr2.from + 0.8 && sEnd < sl.from - 0.8 };
  // E lane-chip tap on the right answer, F wrong by arrows; pace + visibility while moving
  const gates = []; const shot = async (n) => pg.screenshot({ path: out + '/' + res.size + '-' + n + '.png' });
  const vis = () => pg.evaluate(async () => { const THREE = await import("/lib/three.module.min.js"); const R = window.__run.R, g = R.G.list.find((x) => x.q && !x.done); if (!g || !g.wl) return null; const cam = R.camera, rc = new THREE.Raycaster(), cv = R.renderer.domElement.getBoundingClientRect();
    const card = document.getElementById('card').getBoundingClientRect(), top = document.getElementById('top').getBoundingClientRect();
    return { d: Math.round(g.s - R.P.s), labs: g.wl.map((w) => { const p = new THREE.Vector3(); w.lab.getWorldPosition(p); const n = p.clone().project(cam); const x = (n.x + 1) / 2 * cv.width, y = (1 - n.y) / 2 * cv.height;
      const e = new THREE.Vector3(); w.lab.getWorldScale(e); const p2 = p.clone().add(new THREE.Vector3(0, 0.87 * e.y, 0)).project(cam); const hPx = Math.abs((p2.y - n.y) / 2 * cv.height) * 2;
      rc.setFromCamera({ x: n.x, y: n.y }, cam); const hits = rc.intersectObjects(R.scene.children, true).filter((h) => h.object.visible && h.object.material && (h.object.material.opacity == null || h.object.material.opacity > 0.3) && h.object !== w.glow && h.object !== w.ring && !(h.object.geometry && h.object.geometry.type === 'BufferGeometry' && h.object.material.transparent && h.object.material.opacity < 0.6));
      const first = hits[0] && hits[0].object, blocked = !!first && first !== w.lab && hits[0].distance < p.distanceTo(cam.position) - 0.3 && !w.lab.material.depthTest === false;
      const inCard = x > card.left && x < card.right && y > card.top && y < card.bottom && !document.getElementById('card').classList.contains('hide'), underTop = y < top.bottom;
      return { v: w.v, x: Math.round(x), y: Math.round(y), hPx: Math.round(hPx), shown: w.lab.visible && w.lab.material.opacity > 0.5, blockedBy: first && first !== w.lab && hits[0].distance < p.distanceTo(cam.position) - 0.3 ? (first.name || first.geometry.type) : null, offScreen: x < 0 || x > cv.width || y < 0 || y > cv.height, inCard, underTop }; }) }; });
  for (let gi = 0; gi < 4; gi++) {
    await pg.waitForFunction(() => { const c = document.getElementById('card'); return !c.classList.contains('hide') && c.dataset.gate != null && window.__run.R.G.list.some((x) => x.q && !x.done && x.wl); }, null, { timeout: 60000 });
    const g = await pg.evaluate(() => { const R = window.__run.R, g = R.G.list.find((x) => x.q && !x.done); return { i: g.i, d: Math.round(g.s - R.P.s), rk: g.q.items.findIndex((x) => x.right), items: g.q.items.map((x) => x.v), t: performance.now() }; });
    const samples = []; const wrong = gi % 2 === 1, want = wrong ? (g.rk + 1) % 3 : g.rk;
    if (!wrong) { const chip = await pg.$(`#lanes span[data-k="${want}"]`); const bb = await chip.boundingBox(); await pg.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); }
    let shotN = 0;
    while (true) { const s = await pg.evaluate((i) => { const R = window.__run.R, g = R.G.list[i]; return { done: !!g.done, d: g.s - R.P.s, off: R.P.off, sp: g.sp }; }, g.i); if (s.done) break;
      if (wrong) { const dd = s.sp[want] - s.off; if (Math.abs(dd) > 0.5) { const k = dd < 0 ? 'ArrowLeft' : 'ArrowRight'; await pg.keyboard.down(k); await sleep(120); await pg.keyboard.up(k); } }
      if ((s.d < 70 && shotN === 0) || (s.d < 35 && shotN === 1) || (s.d < 16 && shotN === 2)) { const v = await vis(); samples.push(v); await shot('g' + gi + '-' + shotN); shotN++; }
      await sleep(80); }
    const t1 = await pg.evaluate(() => performance.now()); const t1w = 0; const fb = await pg.evaluate(() => { const c = document.getElementById('card'); return { cls: c.className, text: c.innerText.replace(/\s+/g, ' ').trim(), log: window.__run.G.log.slice(-1)[0] }; });
    await shot('g' + gi + '-fb'); const u0 = Date.now(); for (let t = 0; t < 80; t++) { const same = await pg.evaluate((tx) => { const c = document.getElementById('card'); return !c.classList.contains('hide') && c.innerText.replace(/\s+/g, ' ').trim() === tx; }, fb.text); if (!same) break; await sleep(60); } const up = Date.now() - u0 + Math.round(t1w ? Date.now() - t1w : 0) * 0;
    gates.push({ i: g.i, by: wrong ? 'arrows (wrong on purpose)' : 'lane tap (right)', items: g.items, openAtM: g.d, secsCardToGate: +((t1 - g.t) / 1000).toFixed(1), ok: fb.log && fb.log.ok, feedback: fb.text.slice(0, 160), feedbackShownMs: up, vis: samples });
  }
  res.gates = gates; res.fps = await pg.evaluate(() => Math.round(window.__run.R.M.fps)); res.errors = errs;
  console.log(JSON.stringify(res, null, 1)); await b.close();
})().catch((e) => { console.log('DRIVER ERROR', e.message); process.exit(1); });
