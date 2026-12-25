// 3CC: K boy at 390 touch, page capped at FPS. Drum round (u3 d-hunt): tap on a not-d picture (wrong), wait on a d picture (miss), then right.
const { chromium } = require('playwright'); const [fps = '4', W = '390'] = process.argv.slice(2); const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const ctx = await b.newContext(W === '1366' ? { viewport: { width: 1366, height: 768 }, hasTouch: true } : { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  await ctx.addInitScript((fps) => { const raf = window.requestAnimationFrame.bind(window); let last = 0; window.requestAnimationFrame = (f) => raf(function tick(t) { if (t - last >= 1000 / fps - 2) { last = t; f(t); } else raf(tick); }); }, +fps);
  await ctx.addInitScript(() => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', 1); localStorage.setItem('kabc-stars', JSON.stringify({ 'u3.d-hunt': 1, 'u1.x': 3 })); } }); const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
  await p.goto('http://localhost:8475/k-abc/play.html?u=3&g=d-hunt'); await p.waitForFunction(() => window.__abc && window.__abc.ready, null, { timeout: 90000 }).catch(() => {}); await sleep(1500);
  await p.tap('#play', { force: true }).catch(() => {}); const T0 = Date.now(), log = []; let n = 0, plan = ['tapWrong', 'idleD'], state = {};
  const dWords = new Set(['dog', 'dad', 'duck', 'door', 'doll', 'deer', 'desk', 'dime', 'dig', 'drum', 'dinner', 'dish', 'dive', 'dot', 'dime', 'dart', 'donut', 'dice']);
  const drumXY = async () => p.evaluate(() => { const c = document.querySelector('canvas'); const r = c.getBoundingClientRect(); return null; });
  while (Date.now() - T0 < 240000) { const s = await p.evaluate(() => ({ said: window.__abc.said.map((x) => (x.text || x) + ''), name: window.__abc.name, first: window.__abc.firstTry, misses: window.__abc.misses, rounds: window.__abc.rounds, stars: window.__abc.stars, next: window.__abc.nextScreen ? window.__abc.nextScreen() : null }));
    while (n < s.said.length) { log.push(((Date.now() - T0) / 1000).toFixed(1) + 's ' + s.said[n].slice(0, 80)); n++; }
    if (s.name === 'end') { state.end = s; break; }
    const nx = s.next; if (nx && nx.kind === 'tap' && nx.x != null) {   // the game says where to tap for the right move
      const w = s.said[s.said.length - 1]; const isD = /^d/i.test(w || '');
      state.xy = { x: nx.x, y: nx.y }; if (isD && !state.idled) { state.idled = Date.now(); log.push('… idle on ' + w); await sleep(9000); continue; }
      await p.touchscreen.tap(nx.x, nx.y); log.push('tap drum (right) on ' + w); await sleep(1500); continue; }
    { const lw = s.said[s.said.length - 1] || ''; if (state.xy && !state.wrongDone && /^[a-ce-z][a-z]*$/.test(lw)) { state.wrongDone = 1; const wm = state.xy; if (wm && wm.x != null) { await p.touchscreen.tap(wm.x, wm.y); log.push('tap drum (wrong: not d)'); await sleep(1500); continue; } } }
    await sleep(150); }
  state.saved = await p.evaluate(() => localStorage.getItem('kabc-stars')); await p.reload(); await sleep(3000); state.afterReload = await p.evaluate(() => localStorage.getItem('kabc-stars')); state.menu = await p.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(0, 200));
  console.log(JSON.stringify({ saved: state.saved, afterReload: state.afterReload, menu: state.menu, fps: +fps, secs: ((Date.now() - T0) / 1000).toFixed(0), end: state.end && { first: state.end.first, misses: state.end.misses, rounds: state.end.rounds, stars: state.end.stars }, log, errs }, null, 1)); await b.close(); })();
