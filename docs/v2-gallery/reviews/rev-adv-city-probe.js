/* REV-ADV-CITY probe (reviewer session_01T5wrcksQfsfWNhLYhMvfid): serve a 2.0 build of 22db42f on 127.0.0.1:8836. play.js <W> <H> <A|B|C> <secs> <missFirst 0|1> plays in real time with real keys; dbg.js shows the Go on button below the screen at 1366x768 after a Together miss in the Flood. */
/* REV-ADV-CITY probe: real time, real keys (no step()), serve the build on 8836. node play.js <W> <H> <mission A|B|C> <secs> <missFirst 0|1> */
const { chromium } = require('playwright');
const [W, H, MIS, SECS, MISS] = [+process.argv[2], +process.argv[3], process.argv[4], +process.argv[5], process.argv[6] === '1'];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const touch = W < 500, ctx = await b.newContext({ viewport: { width: W, height: H }, hasTouch: touch, isMobile: touch }), pg = await ctx.newPage(), errs = [];
  pg.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
  await pg.goto('http://127.0.0.1:8836/games/city/index.html'); await pg.waitForFunction(() => window.__city && document.querySelector('#go'), null, { timeout: 90000 });
  const shot = async (n) => pg.screenshot({ path: `/tmp/claude-0/s/821971106108/cp/${W}-${MIS}-${n}.png` });
  await shot('title');
  await pg.evaluate((m) => { localStorage.clear(); window.__city.begin(m); }, MIS);
  const tap = async (sel) => { const e = await pg.$(sel); if (!e) return false; const r = await e.boundingBox(); if (!r) return false; if (touch) await pg.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2); else await pg.mouse.click(r.x + r.width / 2, r.y + r.height / 2); return true; };
  const t0 = Date.now(), log = { asks: 0, wrong: 0, drives: 0, why: [], phases: {} }; let lastKey = '', driving = false, shots = {}, missed = 0;
  while (Date.now() - t0 < SECS * 1000) {
    const s = await pg.evaluate(() => window.__city.state()); log.phases[s.phase] = (log.phases[s.phase] || 0) + 1;
    if (s.phase !== 'drive' && driving) { await pg.keyboard.up('ArrowUp'); driving = false; log.dt.push(Math.round((Date.now() - log.dstart) / 1000)); }
    if (await pg.$('#gotit')) { if (!shots.got) { shots.got = 1; await shot('watch'); } await tap('#gotit'); await pg.waitForTimeout(300); continue; }
    const why = await pg.evaluate(() => { const e = document.querySelector('.gk-missline'); return e && e.textContent.trim(); });
    if (why) { log.why.push(why.slice(0, 120)); await shot('miss' + log.why.length); await pg.waitForTimeout(900); await tap('.gk-gotit'); await pg.waitForTimeout(500); continue; }
    if (s.phase === 'ask' && s.cur && !s.cur.model && !s.cur.shown) {
      const key = s.callN + ':' + s.cur.kind + ':' + s.cur.tries + ':' + s.cur.ans; if (key === lastKey) { await pg.waitForTimeout(400); continue; } lastKey = key;
      log.asks++; if (!shots[s.cur.kind]) { shots[s.cur.kind] = 1; await shot('ask-' + s.cur.kind); }
      let a = s.cur.ans; if (MISS && missed < 2 && !s.cur.practice && s.cur.trap != null && s.cur.tries === 0) { a = s.cur.trap; missed++; log.wrong++; }
      if (s.cur.input === 'ruler') { for (let k = 0; k < a; k++) await pg.keyboard.press('ArrowRight'); await pg.keyboard.press('Enter'); }
      else if (s.cur.input === 'pick') { await pg.keyboard.press('Digit' + (a + 1 > 3 ? a : a + 1)); }
      else { await pg.keyboard.type(String(a), { delay: 60 }); await pg.keyboard.press('Enter'); }
      await pg.waitForTimeout(700); continue; }
    if (s.phase === 'drive') { if (!driving) { log.drives++; log.dt = log.dt || []; log.dstart = Date.now(); log.assist0 = s.assist; await pg.keyboard.down('ArrowUp'); if (!s.assist) await pg.keyboard.press('KeyG'); driving = true; await pg.waitForTimeout(1500); await shot('drive' + log.drives); } }
    for (const sel of ['.gk-payok', '#next', '.st-go']) if (await pg.$(sel)) { if (!shots.end) { shots.end = 1; await shot('end'); } }
    await pg.waitForTimeout(400);
  }
  const s = await pg.evaluate(() => ({ st: window.__city.state(), end: window.__crEnd && { stars: window.__crEnd.stars, dpm: window.__crEnd.decisionsPerMin }, jar: (document.querySelector('[class*=jar]') || {}).textContent }));
  console.log(JSON.stringify({ W, MIS, ...log, first: s.st.first, misses: s.st.misses, total: s.st.total, fps: s.st.fps, end: s.end, jar: s.jar, errs }));
  await b.close();
})();

/* ---- dbg.js ---- */
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] }); const pg = await b.newPage({ viewport: { width: 1366, height: 768 } });
  await pg.goto('http://127.0.0.1:8836/games/city/index.html'); await pg.waitForFunction(() => window.__city && document.querySelector('#go'));
  await pg.evaluate(() => { localStorage.clear(); window.__city.begin('C'); });
  for (let i = 0; i < 60; i++) { const s = await pg.evaluate(() => window.__city.state()); const g = await pg.$('#gotit');
    if (g) { await g.click(); await pg.waitForTimeout(300); continue; }
    if (s.phase === 'ask' && s.cur && !s.cur.model && !s.cur.shown) { await pg.keyboard.type(String(s.cur.trap), { delay: 50 }); await pg.keyboard.press('Enter'); await pg.waitForTimeout(1200); break; } await pg.waitForTimeout(400); }
  await pg.click('.gk-gotit'); await pg.waitForTimeout(1500);
  const info = await pg.evaluate(() => { const s = window.__city.state(); const g = document.querySelector('#gotit'); let r = g && g.getBoundingClientRect(); const top = r && document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    return { phase: s.phase, shown: s.cur && s.cur.shown, kind: s.cur && s.cur.kind, coach: s.cur && s.cur.coach, gotit: !!g, rect: r && [r.x, r.y, r.width, r.height].map(Math.round), topEl: top && (top.id || top.className), text: (document.querySelector('#coach') || {}).textContent }; });
  console.log(JSON.stringify(info)); await pg.screenshot({ path: 'dbg.png' });
  if (info.gotit) { await pg.click('#gotit').catch(e => console.log('click err', String(e).slice(0, 200))); await pg.waitForTimeout(1500); console.log(JSON.stringify(await pg.evaluate(() => { const s = window.__city.state(); return { phase: s.phase, kind: s.cur && s.cur.kind, shown: s.cur && s.cur.shown }; }))); }
  await b.close(); })();
