/* 2.0 TEST: City Rescue (v2/app/games/city/), seat ADV-CITY 2026-12-25, played as a made-up boy.
   1. The bank: 400 runs of each mission: one right answer for every call (16 ruler marks, 3 roads, typed amounts); every miss line is 10
      words or fewer; every How to do it equation is true; the added-not-times slip is named 'add', the 2-cm-as-1-cm slip 'scale1',
      most-meters 'most'; the fastest road is never the one with the most meters or the fewest minutes; it sits left, middle or right
      about a third of the time each.
   2. The page (built v2/) at 1366x768: a robot driver with the real keys only (arrows, Shift, H; the keypad digits and Enter in the
      panels; no teleport), the Rookie shift from Watch me to the end card:
      - idle: 40 s touching nothing pays nothing and moves no call on;
      - a wrong stop on the ruler (on purpose): the miss bar names it, the right mark glows, he must drive there (the call comes back unpaid);
      - a wrong load (the added-not-times slip, on purpose): named 'add'; a wrong road (on purpose): deep water, the truck crawls;
      - pause stops the truck and the clock; the siren boost is refused next to the ruler;
      - all three districts, the payoff, the end card's gold button; first-try rights = the calls he got right alone.
   3. At 390x844 (touch): the card, the scale, the pad (◀ ▶ Gas Brake) and the action button fit, nothing wider than the screen.
   No page errors and no missing files anywhere. Run alone: node docs/v2-all/program/run-test.js $PWD/v2/tests/city.js */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), D = path.join(R, 'v2', 'app', 'games', 'city');

/* runs in the page: the robot driver presses the real keys */
const BOT = async function (opts) {
  const C = window.__city, down = {}, out = { calls: 0, misses: [], legs: [], deep: 0, slowest: 0, boostNear: null, keys: 0 };
  const key = (code, on) => { if (!!down[code] === on) return; down[code] = on; out.keys++; dispatchEvent(new KeyboardEvent(on ? 'keydown' : 'keyup', { code, key: code, bubbles: true })); };
  const tap = (code, k) => { dispatchEvent(new KeyboardEvent('keydown', { code, key: k || code, bubbles: true })); dispatchEvent(new KeyboardEvent('keyup', { code, key: k || code, bubbles: true })); out.keys++; };
  const all = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'ShiftLeft'];
  const P = C.W.P, NX = C.W.NX, NY = C.W.NY;
  const near = (v) => Math.round(v / P) * P;
  /* the route: along the street he is on to the nearest corner, then along the grid to the target's corner, then to the target */
  let route = null, routeFor = null;
  const plan = (s, t) => { const ix = Math.max(0, Math.min(NX * P, near(s.x))), iy = Math.max(0, Math.min(NY * P, near(s.y))), tx = near(t.x), ty = near(t.y);
    const pts = [{ x: ix, y: iy }]; if (ix !== tx) pts.push({ x: tx, y: iy }); if (iy !== ty) pts.push({ x: tx, y: ty }); pts.push({ x: t.x, y: t.y, end: true });
    if (Math.hypot(s.x - t.x, s.y - t.y) < 140 && (Math.abs(s.x - t.x) < 30 || Math.abs(s.y - t.y) < 30)) return [{ x: t.x, y: t.y, end: true }];
    return pts; };
  const drive = (s, p, stopAt) => { const a = Math.atan2(p.y - s.y, p.x - s.x), da = Math.atan2(Math.sin(a - s.h), Math.cos(a - s.h)), d = Math.hypot(p.x - s.x, p.y - s.y);
    key('ArrowLeft', da < -0.08); key('ArrowRight', da > 0.08);
    const want = Math.abs(da) > 0.9 ? 60 : stopAt ? Math.min(200, 20 + d * 1.3) : 200;
    key('ArrowUp', s.v < want - 10 && (Math.abs(da) < 1.6 || s.v < 25)); key('ArrowDown', s.v > want + 25 || (Math.abs(da) > 1.6 && s.v > 40)); return d; };
  const wrongNext = new Set(opts.wrong || []);
  let lastCur = null, missFor = null;
  for (let g = 0; g < (opts.maxG || 30000); g++) {
    if (opts.untilSrc && (opts.until = opts.until || (0, eval)(opts.untilSrc)) && C.state() && opts.until(C.state())) break;
    if (document.querySelector('.gk-pay')) { out.payoff = true; break; }
    const how = document.querySelector('#howok'); if (how) { how.click(); }
    const got = document.querySelector('.gk-miss .gk-gotit'); if (got) { all.forEach((c) => key(c, false)); got.click(); C.step(0.1); continue; }
    const s = C.state(); if (!s) { C.step(0.1); continue; }
    if (s.state === 'done') break;
    if (s.cur !== lastCur) { lastCur = s.cur; route = null; if (s.cur && !s.cur.model && !s.cur.together && !s.cur.tries) out.calls++; if (out.legs[s.leg] == null) out.legs[s.leg] = g; }
    if (!s.cur) { C.step(0.1); continue; }
    const it = s.cur, n = out.calls, mistake = it && !it.model && !it.together && !it.tries && wrongNext.has(it.kind + n);
    if (s.state === 'model' || s.state === 'legdone' || s.state === 'hose' || s.state === 'unload' || s.state === 'pumping' || s.state === 'miss') { all.forEach((c) => key(c, false)); C.step(0.1); if (g % 50 === 0) await new Promise((r) => setTimeout(r, 0)); continue; }
    if (s.panel) { all.forEach((c) => key(c, false));
      const ans = it.kind === 'ratio' ? (mistake && it.add !== it.ans ? it.add : it.ans) : (mistake ? it.ans + 1 : it.ans);
      if (it.kind === 'pump') { const pa = C.panel(); pa.set(0); }
      if (mistake) missFor = it;
      String(ans).split('').forEach((d) => tap('Digit' + d, d)); tap('Enter', 'Enter'); C.step(0.2); continue; }
    if (s.state === 'drive' || s.state === 'fix') {
      /* on the ruler: drive along it and stop on the mark (Shift to crawl), then H */
      if (it.kind === 'scale' && s.read && s.read.on) {
        const target = s.state === 'fix' || !mistake ? it.d : (it.d <= 4 ? it.d + 1 : it.d - 1);
        if (mistake && s.state !== 'fix') missFor = it;
        const r = C.R.ruler, fwd = Math.cos(s.h) * r.dx + Math.sin(s.h) * r.dy, facing = fwd > 0 ? 1 : -1, err = target - s.read.s, along = err * facing;
        if (opts.dbg && g % 100 === 0) console.log('RULER', JSON.stringify({ g, s: +s.read.s.toFixed(2), off: Math.round(s.read.off), fwd: +fwd.toFixed(3), v: Math.round(s.v), target, st: s.state, x: +s.x.toFixed(1), y: +s.y.toFixed(1), down, gk: Object.keys(C.keys).filter((k) => C.keys[k]), slow: s.slow }));
        if (Math.abs(fwd) < 0.8 || along < -0.6) {   /* turn to face the mark first (a U-turn when it is behind) */
          key('ShiftLeft', false); const a = Math.max(0, Math.min(9, s.read.s + Math.sign(err || 1) * 1.6)); drive(s, { x: r.x0 + r.dx * a * C.W.CM, y: r.y0 + r.dy * a * C.W.CM }, true); C.step(0.05); continue; }
        const ax = Math.atan2(r.dy * facing, r.dx * facing), he = Math.atan2(Math.sin(ax - s.h), Math.cos(ax - s.h)), lat = s.read.off * facing, steerFix = he * 2 - lat * 0.02;
        key('ArrowLeft', steerFix < -0.05 && s.v > 5); key('ArrowRight', steerFix > 0.05 && s.v > 5);
        key('ShiftLeft', Math.abs(along) < 1.2);
        if (along > 0.04) { const w = Math.max(8, along * 60); key('ArrowDown', s.v > w); key('ArrowUp', s.v < w - 4); }
        else if (along < -0.04) { const w = Math.max(6, -along * 50); key('ArrowUp', s.v > 2); key('ArrowDown', s.v > -w); }
        else { key('ArrowUp', false); key('ArrowDown', s.v > 20); if (Math.abs(s.v) < 4) { all.forEach((c) => key(c, false)); if (opts.boostCheck && out.boostNear == null) { const c0 = s.charges; tap('KeyT', 't'); out.boostNear = { charges: c0, after: C.state().charges, boost: C.state().boost }; } tap('KeyH', 'h'); C.step(0.1); continue; } }
        C.step(0.05); continue; }
      /* at the fork: pick the road (or the wrong one on purpose) by steering into it */
      if (it.kind === 'road' && s.fork && s.fork.exits && s.fork.chosen == null) {
        let k = it.ans; if (mistake) { k = it.roads.indexOf(it.most); missFor = it; }
        const e = s.fork.exits[k], F = s.fork, inX = Math.hypot(s.x - F.x, s.y - F.y) < 30;
        const p = inX || route === 'fork' ? { x: F.x + e.d[0] * 200, y: F.y + e.d[1] * 200 } : { x: F.x, y: F.y };
        if (inX) route = 'fork'; drive(s, p, false); C.step(0.05); continue; }
      if (it.kind === 'scale' && C.R.ruler && (!s.target || Math.hypot(s.x - s.target.x, s.y - s.target.y) < 45)) { const r = C.R.ruler; drive(s, { x: r.x0 + r.dx * 2 * C.W.CM, y: r.y0 + r.dy * 2 * C.W.CM }, true); C.step(0.05); continue; }
      const t = s.target; if (!t) { all.forEach((c) => key(c, false)); C.step(0.1); continue; }
      if (s.act && s.act !== 'Hook up') { key('ArrowUp', false); key('ArrowDown', s.v > 1); key('ArrowLeft', false); key('ArrowRight', false); if (Math.abs(s.v) < 4) { tap('KeyH', 'h'); C.step(0.1); } else C.step(0.05); continue; }
      if (!route || route === 'fork' || routeFor !== t) { route = plan(s, t); routeFor = t; }
      const p = route[0]; const d = drive(s, p, !!p.end); if (opts.dbg && g % 200 === 0) console.log(JSON.stringify({ g, x: Math.round(s.x), y: Math.round(s.y), h: +s.h.toFixed(2), v: Math.round(s.v), p, route: route.length, k: s.k }));
      if (d < (p.end ? 14 : 34) && route.length > 1) route.shift();
      if (s.slow && s.slow < 70) out.deep++;
      C.step(0.05); if (g % 60 === 0) await new Promise((r) => setTimeout(r, 0)); continue;
    }
    C.step(0.1);
  }
  all.forEach((c) => key(c, false));
  const s = C.state() || {}; out.first = s.first; out.asked = s.asked; out.log = s.log; out.misses = (s.log || []).filter((l) => !l.ok).map((l) => l.kind + ':' + l.slip);
  return out;
};

module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = [];
  /* ---------- 1. the bank ---------- */
  const win = {}; new Function('window', fs.readFileSync(path.join(D, 'bank.js'), 'utf8'))(win); const B = win.CITYBANK;
  const ev = (t) => Function('return (' + t.replace(/\u2212/g, '-').replace(/\u00d7/g, '*').replace(/\u00f7/g, '/') + ')')();
  const words = (t) => t.trim().split(/\s+/).length;
  let n = 0; const pos = [0, 0, 0]; let slipAdd = 0, slipScale = 0;
  for (let r = 0; r < 400; r++) for (const M of B.missions) { const d = B.deal(M.id);
    if (d.legs.length !== 3 || d.legs.some((l) => l.length !== 6)) bad.push(M.id + ': a district has the wrong number of calls');
    for (const it of d.legs.flat()) { n++;
      const cands = it.kind === 'scale' ? B.marks : it.kind === 'road' ? [0, 1, 2] : [it.ans, it.ans + 1, it.ans - 1, it.add, it.rate, it.t0, it.ans * 2].filter((v) => v > 0);
      const okN = [...new Set(cands)].filter((v) => B.judge(it, v).ok).length; if (okN !== 1) bad.push(it.kind + ' ' + it.q + ': ' + okN + ' right answers');
      [...new Set(cands)].forEach((v) => { const j = B.judge(it, v); if (!j.ok && (!j.why || words(j.why) > 10)) bad.push('miss line "' + j.why + '"'); });
      if (it.kind === 'scale') { if (!(it.real === it.d * it.per && it.m0 === it.c0 * it.per && B.marks.indexOf(it.d) >= 0)) bad.push('scale sum wrong: ' + it.q);
        const s1 = it.real / it.m0; if (it.c0 > 1 && B.marks.indexOf(s1) >= 0 && s1 !== it.d) { if (B.judge(it, s1).slip !== 'scale1') bad.push('2-cm slip not named: ' + it.q); else slipScale++; } }
      if (it.kind === 'ratio') { if (it.needA / it.a !== it.k || it.needB / it.b !== it.k || it.knowA / it.a !== it.knowB / it.b) bad.push('ratio not equal: ' + it.recipe + ' / ' + it.q);
        if (it.add !== it.ans && it.add > 0) { if (B.judge(it, it.add).slip !== 'add') bad.push('added-not-times not named: ' + it.q); else slipAdd++; } }
      if (it.kind === 'road') { pos[it.ans]++; if (it.best === it.most || it.best === it.least) bad.push('road found by size alone');
        it.roads.forEach((x) => { if (x.m !== x.rate * x.min) bad.push('road sign wrong: ' + x.name); });
        if (B.judge(it, it.roads.indexOf(it.most)).slip !== 'most') bad.push('most-meters not named'); }
      if (it.kind === 'pump' && it.gal !== it.rate * it.ans) bad.push('pump sum wrong: ' + it.q);
      const how = B.howTo(it); if (!how.length) bad.push('no How to do it: ' + it.q);
      how.forEach((s) => { const re = /(\d+(?:\.\d+)?(?:\s*[-+\u2212\u00d7\u00f7]\s*\d+(?:\.\d+)?)+)\s*=\s*(\d+(?:\.\d+)?)/g; let x; while ((x = re.exec(s))) if (Math.abs(ev(x[1]) - +x[2]) > 1e-9) bad.push('How to do it is wrong: ' + s); });
    } }
  const pt = pos[0] + pos[1] + pos[2]; if (pos.some((x) => x / pt > 0.4)) bad.push('the fastest road sits left/middle/right ' + pos.map((x) => Math.round(100 * x / pt) + '%').join('/'));
  if (!slipAdd || !slipScale) bad.push('the named slips never come up (add ' + slipAdd + ', scale1 ' + slipScale + ')');
  [...new Set(bad)].slice(0, 12).forEach((b) => out.fails.push('City Rescue bank: ' + b));
  if (!bad.length) out.oks.push('City Rescue bank: ' + n + ' calls, one right answer each, miss lines 10 words or fewer, every How to do it true, the slips named (add ' + slipAdd + ', 2-cm ' + slipScale + '), the fastest road left/middle/right ' + pos.map((x) => Math.round(100 * x / pt) + '%').join('/'));
  if (!browser) return out;

  /* ---------- 2. the page ---------- */
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2cr-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('City Rescue: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.png': 'image/png', '.json': 'application/json', '.ogg': 'audio/ogg' };
  const page = async (w, h, touch) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: !!touch, isMobile: !!touch });
    const pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', (e) => errs.push(e.message));
    await pg.route('**/*', (route) => { const u = new URL(route.request().url()); if (u.hostname !== 'v2.test') return route.abort();
      let f = path.join(dist, decodeURIComponent(u.pathname)); if (f.endsWith('/')) f += 'index.html';
      if (!fs.existsSync(f)) { errs.push('missing ' + u.pathname); return route.fulfill({ status: 404, body: '' }); }
      route.fulfill({ status: 200, body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); });
    await pg.addInitScript(() => { window.__crManual = true; window.GKIT_SPEED = 8; try { localStorage.clear(); } catch (e) {} if (window.speechSynthesis) { try { speechSynthesis.speak = () => {}; } catch (e) {} } });
    await pg.goto('http://v2.test/games/city/index.html?skipopen=1&nomoney=1');
    await pg.waitForFunction(() => window.__city && document.querySelector('#go'));
    return { pg, ctx, errs };
  };
  try {
    const { pg, ctx, errs } = await page(1366, 768);
    await pg.click('#go'); await pg.waitForFunction(() => __city.state());
    /* idle 40 s: nothing paid, no call moved on */
    const idle = await pg.evaluate(() => { __city.step(14); const a = __city.state(); __city.step(40); const b = __city.state(); return { k0: a.k, k1: b.k, first: b.first, log: b.log.length, x: b.x - a.x, state: b.state }; });
    if (idle.k1 !== 1 || idle.first || idle.log) out.fails.push('City Rescue: idle 40 s moved the calls on or paid (' + JSON.stringify(idle) + ')'); else out.oks.push('City Rescue: idle 40 s after Watch me pays nothing and moves no call (Watch me drives itself, then waits)');
    /* pause */
    const pz = await pg.evaluate(() => { const T = __city.W.truck; T.v = 120; __city.pause(true); const a = { x: T.x, y: T.y }; __city.step(3); const p = !!document.querySelector('#pausecard'); __city.pause(false); return { moved: Math.hypot(T.x - a.x, T.y - a.y), card: p }; });
    if (pz.moved > 0.5 || !pz.card) out.fails.push('City Rescue: pause did not stop the truck (' + JSON.stringify(pz) + ')'); else out.oks.push('City Rescue: pause stops the truck and the clock, with Keep driving');
    /* the shift, the real keys, mistakes on purpose: a wrong stop (call 2), an added load (call 6), a most-meters road (call 9) */
    const t0 = Date.now();
    const bot = await pg.evaluate(BOT, { wrong: ['scale2', 'ratio6', 'road9'], boostCheck: true, dbg: !!process.env.CRDBG });
    await pg.waitForTimeout(300);
    const sl = (bot.misses || []).join(' ');
    if (!bot.payoff && process.env.CRDBG) console.log('DIAG', JSON.stringify(await pg.evaluate(() => { const T = __city.W.truck, o = []; dispatchEvent(new KeyboardEvent('keydown', { code: 'ArrowUp', bubbles: true }));
      for (let i = 0; i < 4; i++) { const a = { x: T.x, y: T.y, v: T.v, h: T.h }; __city.step(0.05); o.push([a, { x: T.x, y: T.y, v: T.v }, __city.state().state, __city.R.state]); } return { o, paused: __city.state().paused, wait: __city.R.wait.length, slow: T.slow, boost: T.boost }; })));
    if (!bot.payoff) out.fails.push('City Rescue: the robot did not reach the payoff (' + JSON.stringify({ legs: bot.legs, calls: bot.calls, misses: bot.misses, state: await pg.evaluate(() => { const s = __city.state(); return s && { leg: s.leg, k: s.k, st: s.state, kind: s.cur && s.cur.kind, x: Math.round(s.x), y: Math.round(s.y), t: s.target, act: s.act }; }) }) + ')');
    else out.oks.push('City Rescue: a robot driver with the real keys (' + bot.keys + ' key presses, no teleport) drove all 3 districts to the payoff in ' + Math.round((Date.now() - t0) / 1000) + ' s of test time');
    if (!/scale:(short|long)/.test(sl) || !/ratio:add/.test(sl) || !/road:most/.test(sl)) out.fails.push('City Rescue: the mistakes on purpose were not named (' + sl + ')'); else out.oks.push('City Rescue: the wrong stop, the added load and the most-meters road are each named (' + sl + ')');
    if (!(bot.deep > 5)) out.fails.push('City Rescue: the wrong road did not slow the truck (deep frames ' + bot.deep + ')'); else out.oks.push('City Rescue: the wrong road is deep water: the truck crawls (' + bot.deep + ' frames)');
    const alone = (bot.log || []).filter((l) => !l.model && !l.together && l.first);
    const firstOK = alone.filter((l) => l.ok).length;
    const rights = (bot.log || []).filter((l) => l.ok).length;
    if (bot.first > 12 || rights > 18) out.fails.push('City Rescue: a call was judged twice (' + rights + ' right answers logged, ' + bot.first + ' first-try, for 18 calls)'); else out.oks.push('City Rescue: each call is judged once (' + rights + ' right answers logged for 18 calls)');
    if (bot.first !== firstOK) out.fails.push('City Rescue: first-try count ' + bot.first + ' is not the calls right alone (' + firstOK + ')'); else out.oks.push('City Rescue: first-try rights ' + bot.first + ' = the calls he got right alone on the first try (Watch me, Together and calls that came back pay nothing)');
    if (!bot.boostNear || bot.boostNear.after !== bot.boostNear.charges || bot.boostNear.boost > 0) out.fails.push('City Rescue: the siren boost was not refused on the ruler (' + JSON.stringify(bot.boostNear) + ')'); else out.oks.push('City Rescue: the siren boost is refused on the ruler (a place to think)');
    const end = await pg.evaluate(async () => { const b = document.querySelector('.gk-payok'); if (b) b.click(); await new Promise((r) => setTimeout(r, 300)); return { back: !!document.querySelector('#back'), again: !!document.querySelector('#again') }; });
    if (!end.back || !end.again) out.fails.push('City Rescue: the end card has no gold button / Drive again'); else out.oks.push('City Rescue: the end card: the gold button and Drive again');
    if (errs.length) out.fails.push('City Rescue 1366: ' + errs.slice(0, 4).join(' | ')); else out.oks.push('City Rescue 1366: no page errors, no missing files');
    await ctx.close();
  } catch (e) { out.fails.push('City Rescue 1366: ' + String(e).slice(0, 300)); }
  try {
    const { pg, ctx, errs } = await page(390, 844, true);
    await pg.tap('#go'); await pg.waitForFunction(() => __city.state());
    await pg.evaluate(() => { for (let i = 0; i < 60 && !(__city.state().k >= 1 && __city.state().state === 'drive'); i++) __city.step(0.5); });
    const fit = await pg.evaluate(() => { const W = innerWidth, H = innerHeight, r = (q) => { const e = document.querySelector(q); if (!e || e.hidden) return null; const b = e.getBoundingClientRect(); return { l: b.left, r: b.right, t: b.top, b: b.bottom }; };
      const items = ['#card', '#scale', '#bl', '#br', '#bg', '#bb', '#pz'].map((q) => [q, r(q)]);
      return { W, H, items, wide: document.documentElement.scrollWidth }; });
    const off = fit.items.filter(([q, b]) => !b || b.l < 0 || b.r > fit.W + 1 || b.t < 0 || b.b > fit.H + 1).map(([q]) => q);
    if (off.length || fit.wide > fit.W + 1) out.fails.push('City Rescue 390: not on the screen: ' + off.join(', ') + ' (page ' + fit.wide + ' wide)');
    else out.oks.push('City Rescue 390: the card, the scale, ◀ ▶ Gas Brake and pause are on the screen, nothing wider than it');
    /* touch: hold Gas and ▶: the truck moves and turns */
    const mv = await pg.evaluate(async () => { const T = __city.W.truck, a = { x: T.x, y: T.y, h: T.h }; const ev = (id, t) => document.querySelector(id).dispatchEvent(new PointerEvent(t, { bubbles: true }));
      ev('#bg', 'pointerdown'); ev('#br', 'pointerdown'); __city.step(1.2); ev('#bg', 'pointerup'); ev('#br', 'pointerup'); __city.step(0.2); return { d: Math.hypot(T.x - a.x, T.y - a.y), turn: Math.abs(T.h - a.h) }; });
    if (!(mv.d > 20 && mv.turn > 0.2)) out.fails.push('City Rescue 390: Gas and ▶ did not drive and turn (' + JSON.stringify(mv) + ')'); else out.oks.push('City Rescue 390: Gas and ▶ drive and turn the truck');
    if (errs.length) out.fails.push('City Rescue 390: ' + errs.slice(0, 4).join(' | '));
    await ctx.close();
  } catch (e) { out.fails.push('City Rescue 390: ' + String(e).slice(0, 300)); }
  try { fs.rmSync(dist, { recursive: true, force: true }); } catch (e) {}
  return out;
};
module.exports.BOT = BOT;
