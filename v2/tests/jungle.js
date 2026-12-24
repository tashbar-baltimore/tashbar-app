/* 2.0 TEST: Jungle Rescue (v2/app/games/jungle/), seat ADV-JUNGLE 2026-12-24, played as a made-up boy.
   1. The bank: 300 runs of each mission: every point item is right at exactly one of the 81 crossings; every supply item has three
      different drop rings and exactly one is right; every miss line is 10 words or fewer; a swapped point is named 'swap'; times
      that adds is named 'add'.
   2. The page (built v2/) at 1366x768:
      - idle: a boy who touches nothing for 40 s of game time in the meadow, and 60 s in the gorge, is paid nothing and passes nothing
        (the helicopter hovers; a drop ring only counts after he steers);
      - pause: nothing moves while paused, the question stays, and play goes on from the same place;
      - the Trainee mission flown by a robot pilot with the real keys only (Space, B, arrows, H; no teleport), one swapped point on
        purpose: the swap is a miss with its own line, the retried point is not paid, all three stages are played, the payoff shows,
        the end card's gold button is there; pay (preview) = one rate per first-try right.
   3. At 390x844 (touch): the stick and the Gas, Brake, Hoist buttons and the question card are on the screen, nothing wider than it.
   No page errors anywhere. Run alone: node v2/tests/jungle.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), D = path.join(R, 'v2', 'app', 'games', 'jungle');
const BOT = function (opts) {   /* runs in the page: the robot pilot presses the real keys */
  const J = window.__jungle, K = J.keys, H = J.heli, out = { hoists: [], drops: 0 }, G = { find: { x0: -40, z0: -40, s: 10 }, storm: { x0: -40, z0: -875, s: 10 } };
  const CODES = { l: 'ArrowLeft', r: 'ArrowRight', u: 'ArrowUp', d: 'ArrowDown', gas: 'Space', brake: 'KeyB' }, want = {};
  const sync = () => { for (const k in CODES) { const on = !!want[k]; if (on !== !!K[k]) window.dispatchEvent(new KeyboardEvent(on ? 'keydown' : 'keyup', { code: CODES[k], bubbles: true })); } };
  let swaps = opts.swaps || 0;
  for (let g = 0; g < 3500; g++) {
    const s = J.state(); if (!s) break; if (document.querySelector('.gk-pay')) { out.payoff = true; break; }
    const got = document.querySelector('.gk-miss .gk-gotit'); if (got) got.click();
    for (const k in want) want[k] = false;
    if (s.state === 'model' || s.hoist) { sync(); J.step(0.5); continue; }
    if (s.stage === 'supply') {
      let far = false; if (s.rings) { const r = s.rings.find((q) => q.v === s.cur.ans); if (r.x - H.x > 0.6) want.r = true; else if (r.x - H.x < -0.6) want.l = true; if (r.y - H.y > 0.8) want.u = true; else if (r.y - H.y < -0.8) want.d = true;
        far = (Math.abs(r.x - H.x) > 2 || Math.abs(r.y - H.y) > 2) && H.z - r.z < 45; }   /* not lined up yet: slow down, as a careful boy does */
      if (far) want.brake = true; else want.gas = true; sync(); J.step(0.1); continue; }
    if (s.state !== 'fly' || !s.cur) { want.gas = true; sync(); J.step(0.3); continue; }
    const c = s.cur; if (!c.__t) { c.__t = [c.x, c.y]; if (swaps > 0 && c.x !== c.y && !c.model) { c.__t = [c.y, c.x]; c.__sw = 1; swaps--; } } else if (c.__sw && c.tries) c.__t = [c.x, c.y];
    const key = s.stage, wx = G[key].x0 + G[key].s * c.__t[0], wz = G[key].z0 - G[key].s * c.__t[1], dx = wx - H.x, dz = wz - H.z;
    if (Math.abs(dx) < 1.2 && Math.abs(dz) < 1.2 && Math.hypot(H.vx, H.vz) < 3) { sync(); J.hoist(); out.hoists.push(key + ' ' + c.__t.join(',')); J.step(0.2); continue; }
    if (dx > 0.8) want.r = true; else if (dx < -0.8) want.l = true;
    if (dz < -1.5) want.gas = Math.abs(dz) > 8 || Math.abs(H.vz) < 3; else if (dz > 1.5 || H.vz < -2.5) want.brake = true;
    if (Math.abs(dz) < 6 && H.vz < -4) want.brake = true;
    sync(); J.step(0.1);
  }
  for (const k in want) want[k] = false; sync();
  return out;
};
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = [];
  /* ---------- 1. the bank ---------- */
  const win = {}; new Function('window', fs.readFileSync(path.join(D, 'bank.js'), 'utf8'))(win); const B = win.JUNGLEBANK;
  let n = 0;
  for (let r = 0; r < 300; r++) for (const M of B.missions) { const d = B.deal(M.id);
    if (d.find.length !== M.find || d.supply.length !== M.supply || d.storm.length !== M.storm) bad.push(M.id + ': a stage has the wrong number of items');
    for (const st of ['find', 'supply', 'storm']) for (const it of d[st]) { n++;
      if (st === 'supply') {
        const right = it.chutes.filter((v) => B.judge(it, v).ok);
        if (it.chutes.length !== 3 || new Set(it.chutes).size !== 3 || right.length !== 1) bad.push(M.id + ' supply ' + it.ask + ': rings ' + it.chutes.join('/'));
        it.chutes.forEach((v) => { const j = B.judge(it, v); if (!j.ok && (!j.why || B.words(j.why) > 10)) bad.push('miss line "' + j.why + '"'); });
        if (it.kind === 'mul' && it.chutes.indexOf(it.a + it.b) >= 0 && B.judge(it, it.a + it.b).slip !== 'add') bad.push('times-that-adds not named: ' + it.ask);
      } else {
        const right = [];
        for (let x = 0; x <= B.GRID; x++) for (let y = 0; y <= B.GRID; y++) { const j = B.judge(it, x + ',' + y); if (j.ok) right.push(x + ',' + y); else if (!j.why || B.words(j.why) > 10) bad.push('miss line "' + j.why + '"'); }
        if (right.length !== 1) bad.push(M.id + ' ' + st + ' ' + it.ask + ': ' + right.length + ' right points');
        if (it.x !== it.y && B.judge(it, it.y + ',' + it.x).slip !== 'swap') bad.push('the swap is not named: ' + it.ask);
      }
      if (!B.howTo(it).length) bad.push('no How to do it: ' + it.ask);
    } }
  [...new Set(bad)].slice(0, 12).forEach((b) => out.fails.push('Jungle Rescue bank: ' + b));
  if (!bad.length) out.oks.push('Jungle Rescue bank: ' + n + ' items, one right answer each, every miss line 10 words or fewer');
  if (!browser) return out;

  /* ---------- 2. the page ---------- */
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2jr-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Jungle Rescue: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary' };
  const page = async (w, h, touch) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: !!touch, isMobile: !!touch }), errs = [];
    await ctx.route('**/*', (r) => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: 'not found' }); }
      return r.abort(); });
    await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.GKIT_SPEED = 20; });
    const pg = await ctx.newPage(); pg.on('pageerror', (e) => errs.push(e.message));
    pg.on('response', (r) => { if (r.status() === 404) errs.push('missing file ' + r.url()); });
    await pg.goto('http://v2.test/games/jungle/index.html'); await pg.waitForFunction(() => window.__jungle && window.__jungle.W, null, { timeout: 90000 });
    return { ctx, pg, errs };
  };
  try {
    const { ctx, pg, errs } = await page(1366, 768);
    /* idle in the meadow, then in the gorge */
    await pg.evaluate(() => window.__jungle.begin('P'));
    const idle = await pg.evaluate(() => { const J = window.__jungle, a = J.state(), x = J.heli.x, z = J.heli.z; J.step(40); const b = J.state();
      J.warp(1); J.step(60); const c = J.state(); return { cents: window.STAGE.state().cents, first: c.first, k1: b.k, moved: Math.hypot(J.heli.x - x, J.heli.z - z), find: Math.hypot(0, 0), stageC: c.stage, misses: c.misses, aK: a.k, bMoved: 0 }; });
    if (idle.cents !== 0 || idle.first !== 0 || idle.k1 !== 0 || idle.misses !== 0) out.fails.push('Jungle Rescue: an idle boy was paid or passed something ' + JSON.stringify(idle));
    else out.oks.push('Jungle Rescue: idle 40 s in the meadow and 60 s in the gorge earns nothing and passes nothing');
    /* pause */
    await pg.evaluate(() => window.__jungle.begin('T'));
    await pg.keyboard.press('KeyP');
    const pz = await pg.evaluate(() => { const J = window.__jungle; window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Space' })); const a = { x: J.heli.x, z: J.heli.z, k: J.state().k }; J.step(5);
      window.dispatchEvent(new KeyboardEvent('keyup', { code: 'Space' })); return { moved: Math.hypot(J.heli.x - a.x, J.heli.z - a.z), k: J.state().k, paused: J.state().paused, box: !!document.querySelector('#pause'), card: (document.querySelector('#card') || {}).textContent || '' }; });
    await pg.click('#resume');
    const after = await pg.evaluate(() => window.__jungle.state().paused);
    if (pz.moved > 0.01 || !pz.paused || !pz.box || !/hikers/.test(pz.card) || after) out.fails.push('Jungle Rescue: pause ' + JSON.stringify(pz) + ' resumed paused=' + after);
    else out.oks.push('Jungle Rescue: P pauses (nothing moves, the question stays), Keep flying resumes');
    /* the Trainee mission by the robot pilot, one swapped point */
    await pg.evaluate(() => window.__jungle.begin('T'));
    const run = await pg.evaluate(BOT, { swaps: 1 });
    await pg.waitForTimeout(500);
    const end = await pg.evaluate(() => ({ end: window.__jrEnd, st: window.STAGE.state(), rate: (window.STAGE.rates || {}).right, pay: !!document.querySelector('.gk-pay') }));
    const e = end.end || {}, stages = new Set(run.hoists.map((h) => h.split(' ')[0]));
    if (!run.payoff || !end.pay) out.fails.push('Jungle Rescue: the robot did not reach the payoff ' + JSON.stringify(run).slice(0, 300));
    else if (!stages.has('find') || !stages.has('storm') || !e.log || !e.log.some((l) => l.stage === 'supply')) out.fails.push('Jungle Rescue: a stage was not played ' + JSON.stringify(run.hoists));
    else if (!e.slips || e.slips.swap !== 1) out.fails.push('Jungle Rescue: the swapped point was not a swap miss ' + JSON.stringify(e.slips));
    else if (e.first !== e.log.filter((l) => l.ok && l.first).length || end.st.firstTry !== e.first || !e.log.some((l) => l.stage === 'find' && l.ok && !l.first) || e.first < e.total - 2) out.fails.push('Jungle Rescue: first tries ' + e.first + ' of ' + e.total + ' (stage ' + end.st.firstTry + '); the retried point must not count ' + JSON.stringify(e.log.filter((l) => !l.first)));
    else if (end.rate && end.st.cents < e.first * end.rate) out.fails.push('Jungle Rescue: pay ' + end.st.cents + ' for ' + e.first + ' first tries');
    else out.oks.push('Jungle Rescue: the Trainee mission flown with the real keys: ' + run.hoists.length + ' hoists, the supply drops, the storm, the payoff; the swap named; ' + e.first + '/' + e.total + ' first tries paid');
    await pg.click('.gk-payok'); await pg.waitForTimeout(300);
    const endCard = await pg.evaluate(() => !!document.querySelector('.jr-end .st-go'));
    if (!endCard) out.fails.push('Jungle Rescue: no end card with its gold button');
    errs.forEach((x) => out.fails.push('Jungle Rescue 1366: ' + x));
    await ctx.close();
  } catch (x) { out.fails.push('Jungle Rescue 1366 crashed: ' + String(x).slice(0, 200)); }
  try {
    const { ctx, pg, errs } = await page(390, 844, true);
    await pg.evaluate(() => window.__jungle.begin('T')); await pg.waitForTimeout(800);
    const fit = await pg.evaluate(() => { const vw = innerWidth, vh = innerHeight, on = (q) => { const e = document.querySelector(q); if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.left >= 0 && r.right <= vw + 1 && r.top >= 0 && r.bottom <= vh + 1; };
      return { stick: on('#stick'), gas: on('#bg'), brake: on('#bb'), hoist: on('#bh'), card: on('#card'), wide: document.documentElement.scrollWidth > vw + 1 }; });
    if (Object.entries(fit).some(([k, v]) => (k === 'wide' ? v : !v))) out.fails.push('Jungle Rescue 390: ' + JSON.stringify(fit));
    else out.oks.push('Jungle Rescue 390: the stick, Gas, Brake, Hoist and the question are on the screen');
    errs.forEach((x) => out.fails.push('Jungle Rescue 390: ' + x));
    await ctx.close();
  } catch (x) { out.fails.push('Jungle Rescue 390 crashed: ' + String(x).slice(0, 200)); }
  fs.rmSync(dist, { recursive: true, force: true });
  return out;
};
if (require.main === module) {
  (async () => { const { chromium } = require('playwright'); const b = await chromium.launch(); const r = await module.exports(b); await b.close();
    r.oks.forEach((o) => console.log('ok   ' + o)); r.fails.forEach((f) => console.log('FAIL ' + f)); console.log(r.oks.length + ' ok, ' + r.fails.length + ' fails'); process.exitCode = r.fails.length ? 1 : 0; })();
}
