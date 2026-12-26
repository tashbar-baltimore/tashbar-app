// 3CC: cap the page at FPS frames a second (a weak Chromebook), play K ABC u3 d-hunt (drum) cold, idle on the first (not-d) picture.
// Measures: game clock vs wall clock; the real seconds the drum ring gives him; what is said. node kclock.cjs <fps> <w> <h>
const { chromium } = require('playwright'); const [fps = '3', W = '1366', H = '768'] = process.argv.slice(2); const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const ctx = await b.newContext({ viewport: { width: +W, height: +H }, hasTouch: +W < 600, isMobile: +W < 600 });
  await ctx.addInitScript((fps) => { const raf = window.requestAnimationFrame.bind(window); let last = 0; window.requestAnimationFrame = (f) => raf(function tick(t) { if (t - last >= 1000 / fps - 2) { last = t; f(t); } else raf(tick); }); }, +fps);
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
  await p.goto('http://localhost:8475/k-abc/play.html?u=3&g=d-hunt'); await p.waitForFunction(() => window.__abc && window.__abc.ready !== undefined, null, { timeout: 60000 }); await sleep(2000);
  const ck = async (ms) => { const a = await p.evaluate(() => [window.__abc.t ? window.__abc.t() : null, performance.now()]); await sleep(ms); const b2 = await p.evaluate(() => [window.__abc.t ? window.__abc.t() : null, performance.now()]); return +((b2[0] - a[0]) / ((b2[1] - a[1]) / 1000)).toFixed(2); };
  const out = { fps: +fps, W, clockRate: null, ring: null, errs };
  try { await p.click('#play', { force: true, timeout: 20000 }); } catch (e) { out.noplay = String(e).slice(0, 100); }
  out.clockRate = await ck(5000);   // game seconds per real second
  // wait for the first expect (ring) and time it with no input: the first picture is never d, so waiting is right
  const t0 = Date.now(); let seenExpect = null, done = null;
  while (Date.now() - t0 < 120000) { const s = await p.evaluate(() => ({ step: window.__abc.step, round: window.__abc.round, said: window.__abc.said.slice(-1)[0], first: window.__abc.firstTry, rounds: window.__abc.rounds, ring: !!window.__abc.S && false }));
    const said = (s.said && (s.said.text || s.said)) + ''; if (!seenExpect && /Let it go by|wait/i.test(said)) seenExpect = Date.now();
    if (/Good waiting/.test(said)) { done = Date.now(); out.good = said; break; } await sleep(100); }
  out.ringWindowSecs = seenExpect && done ? +((done - seenExpect) / 1000).toFixed(1) : null; out.saidTail = (await p.evaluate(() => window.__abc.said.slice(-6))).map((x) => (x.text || x) + '').map((x) => x.slice(0, 70));
  console.log(JSON.stringify(out)); await b.close(); })();
