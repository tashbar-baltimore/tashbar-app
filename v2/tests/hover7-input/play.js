// Hover Run proof 7 (lab/race7) real-input driver, seat G-HOVER-FLIGHT, session_015qUdtmpGrUMuMvnC96qe7r. Usage: node play.js <url> <w> <h> right|wrong2|numpad|touch|tiles|tiletap [secs] [shotPrefix]
// real-input player: holds arrow keys (or numpad, or touch) to fly into a chosen ring. mode: right | wrong2 (2nd and 5th question wrong) | numpad | touch
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const [url, w, h, mode, secs, shotPfx] = [process.argv[2], +process.argv[3], +process.argv[4], process.argv[5] || 'right', +(process.argv[6] || 110), process.argv[7]];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: mode === 'touch' || mode === 'tiletap', isMobile: mode === 'touch' || mode === 'tiletap' });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(url); await p.waitForTimeout(1500);
  const cdp = mode === 'touch' ? await ctx.newCDPSession(p) : null;
  const K = mode === 'numpad' ? { l: 'Numpad4', r: 'Numpad6', up: 'Numpad8', dn: 'Numpad2' } : { l: 'ArrowLeft', r: 'ArrowRight', up: 'ArrowUp', dn: 'ArrowDown' };
  const down = {}; let touchAt = null;
  const set = async (want) => {
    if (cdp) { // one finger: x by side, y by up/down
      const x = want.l ? w * 0.15 : want.r ? w * 0.85 : w * 0.5, y = want.up ? h * 0.25 : want.dn ? h * 0.8 : h * 0.52;
      const none = !want.l && !want.r && !want.up && !want.dn;
      if (none && want.lift) { if (touchAt) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); touchAt = null; } return; }   // a resting finger stays down in the middle (no steer, no climb)
      if (!touchAt) await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y, id: 1 }] });
      else if (touchAt.x !== x || touchAt.y !== y) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y, id: 1 }] });
      touchAt = { x, y }; return; }
    for (const k of ['l', 'r', 'up', 'dn']) { if (want[k] && !down[k]) { await p.keyboard.down(K[k]); down[k] = 1; } if (!want[k] && down[k]) { await p.keyboard.up(K[k]); down[k] = 0; } } };
  const t0 = Date.now(); let qn = 0, lastQ = null, shots = 0, whyShot = 0; const picks = [];
  // tutorial: do each step for real
  while (Date.now() - t0 < secs * 1000) {
    const st = await p.evaluate(() => { const R = window.__race, g = R.G.cur, P = R.P, help = document.getElementById('help');
      const ring = g && g.q && !g.done ? { i: g.i, s: g.s, sp: g.sp.slice(), hy: g.hy.slice(), right: g.q.items.findIndex(x => x.right), ahead: g.s - P.s } : null;
      return { P: { s: P.s, off: P.off, y: P.y, v: P.v, done: P.done }, ring, tut: help.classList.contains('tut') ? help.textContent : null, right: document.getElementById('gates').textContent, end: !!window.__raceLog }; });
    if (st.end || st.P.done) break;
    let want = {};
    if (st.tut) { want = /steer/.test(st.tut) ? { r: 1 } : /up|top/.test(st.tut) ? { up: 1 } : { dn: 1 }; }
    else if (st.ring) {
      if (st.ring.i !== lastQ) { lastQ = st.ring.i; qn++; }
      const wrong = mode === 'wrong2' && (qn === 2 || qn === 5);
      const k = wrong ? (st.ring.right + 1) % 3 : st.ring.right; if (!picks.length || picks[picks.length - 1].i !== st.ring.i) picks.push({ i: st.ring.i, k, wrong });
      const tx = st.ring.sp[k], ty = st.ring.hy[k] + 2.8 - (0.3 + 2.53 / 2);
      const dx = tx - st.P.off, dy = ty - st.P.y;
      want = { l: dx < -0.35, r: dx > 0.35, up: dy > 0.3, dn: dy < -0.3 };
      if (mode === 'tiles' || mode === 'tiletap') { want = {}; if (!picks[picks.length - 1].done) { picks[picks.length - 1].done = 1; if (mode === 'tiles') await p.keyboard.press('Digit' + (k + 1)); else await p.tap('#lanes button[data-k="' + k + '"]'); } }
      if (shotPfx && shots < 3 && st.ring.ahead < 26 && st.ring.ahead > 14) { shots++; await p.screenshot({ path: shotPfx + '-ring' + shots + '.png' }); }
    }
    if (shotPfx && !whyShot && await p.evaluate(() => document.getElementById('card').className === 'why')) { whyShot = 1; await p.waitForTimeout(300); await p.screenshot({ path: shotPfx + '-why.png' }); }
    await set(want); await p.waitForTimeout(60);
  }
  await set({ lift: 1 });
  const r = await p.evaluate(() => ({ r7: window.__r7 || window.__r5, log: window.__raceLog || null, fps: window.__race.M.fps, slow: window.__race.M.slow, frames: window.__race.M.frames, worst: Math.round(window.__race.M.worst), s: window.__race.P.s, len: window.__race.C.len }));
  if (shotPfx) await p.screenshot({ path: shotPfx + '-end.png' });
  const cr = r.r7.crosses, mins = (cr.length ? cr[cr.length - 1].t - (r.r7.shows[0] || { t: 0 }).t : 1) / 60;
  console.log(JSON.stringify({ mode, w, h, secs: (Date.now() - t0) / 1000, done: !!r.log, s: Math.round(r.s), len: Math.round(r.len), crosses: cr.length, right: cr.filter(x => x.ok).length, wrong: cr.filter(x => !x.ok).length, turbo: cr.filter(x => x.turbo).length, nones: r.r7.nones && r.r7.nones.length, nonesList: r.r7.nones, perMin: +(cr.length / mins).toFixed(1), fps: r.fps, slow: r.slow, frames: r.frames, worstMs: r.worst, picks: picks.length, wrongPicks: picks.filter(x => x.wrong).map(x => x.i), crossOk: cr.map(x => (x.ok ? 'R' : 'W') + (x.turbo ? 't' : '')).join(''), errs }));
  await b.close(); })();
