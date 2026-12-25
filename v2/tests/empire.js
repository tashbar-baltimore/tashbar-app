/* 2.0 TEST: Market Empire (v2/app/games/empire/), seat ADV-MARKET-EMPIRE 2026-12-25, played as a made-up boy.
   1. The bank (Level 7 percents, pct8, MATH.ALG.L08.02): 3000 business days: 3 places of 6 jobs, Watch me first and alone; every
      price, sale and change is whole dollars and cuts evenly on the lesson's price bar (2, 4, 5 or 10 parts); every deal has one cheaper
      wagon that is not found by the lower price or the bigger percent alone, on both sides; the right answer is judged right; every slip
      (just the part, dollars for percent, took off, added on a sale, the sign, divided by the new amount, dollars for the change,
      lower price, bigger percent) is named in 10 words or fewer; a job that comes back has NEW numbers.
   2. The page (built v2/) at 1366x768, a robot merchant with the real keys only (arrows to walk, Space to act, digits, minus and
      Enter on the price bar, which it cuts and shades with real taps; it walks the map's own paths, no teleport):
      - idle 40 s after Watch me pays nothing and moves no job on; pause freezes him;
      - wrong on purpose: a price that is just the part, a sale that adds, a change with the wrong sign, the wrong wagon: each named;
      - sprint refused next to a job; each job judged once; first-try rights = the jobs he got right alone;
      - all three places, the payoff, the end card's gold button.
   3. At 390x844 (touch): the card, the stick, Sprint and pause fit; the price bar fits; dragging the stick walks him.
   No page errors and no missing files. Run alone: node docs/v2-all/program/run-test.js $PWD/v2/tests/empire.js */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), D = path.join(R, 'v2', 'app', 'games', 'empire');

/* runs in the page: the robot merchant presses the real keys */
const BOT = async function (opts) {
  const C = window.__emp, W = C.W, T = W.T, down = {}, out = { keys: 0, taps: 0, misses: [], legs: [], runNear: null, payoff: false };
  const key = (code, on) => { if (!!down[code] === on) return; down[code] = on; out.keys++; dispatchEvent(new KeyboardEvent(on ? 'keydown' : 'keyup', { code, key: code, bubbles: true })); };
  const tap = (code, k) => { dispatchEvent(new KeyboardEvent('keydown', { code, key: k || code, bubbles: true })); dispatchEvent(new KeyboardEvent('keyup', { code, key: k || code, bubbles: true })); out.keys++; };
  const click = (q) => { const e = document.querySelector(q); if (e) { e.click(); out.taps++; } return !!e; };
  const arrows = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'], stop = () => arrows.forEach((c) => key(c, false));
  const wrong = new Set(opts.wrong || []), done = new Set();
  let path = null, goal = null, lastPlan = 0, typedFor = null, lastAct = 0, g = 0;
  const walkTo = (s, x, y) => {
    if (!goal || Math.hypot(goal.x - x, goal.y - y) > 4 || g - lastPlan > 40 || !path) { goal = { x, y }; path = W.path(s.x, s.y, x, y) || [{ x, y }]; lastPlan = g; }
    while (path.length > 1 && Math.hypot(path[0].x - s.x, path[0].y - s.y) < 14) path.shift();
    const p = path[0], dx = p.x - s.x, dy = p.y - s.y;
    key('ArrowRight', dx > 5); key('ArrowLeft', dx < -5); key('ArrowDown', dy > 5); key('ArrowUp', dy < -5);
    return Math.hypot(x - s.x, y - s.y);
  };
  let apFor = null, apAt = null;   /* a free spot beside a wagon, stall or book, as a boy would walk up to it from the open side */
  const approach = (s, o) => { if (apFor === o) return apAt; const rr = (o.r || 16) + 16; let best = null;
    [[0, 1], [0, -1], [1, 0], [-1, 0], [0.7, 0.7], [-0.7, 0.7], [0.7, -0.7], [-0.7, -0.7]].forEach((d) => { const ax = o.x + d[0] * rr, ay = o.y + d[1] * rr;
      const p = W.free(Math.floor(ax / T), Math.floor(ay / T)) && W.path(s.x, s.y, ax, ay); if (p && (!best || p.length < best.n)) best = { x: ax, y: ay, n: p.length }; });
    apFor = o; apAt = best || { x: o.x, y: o.y + rr }; return apAt; };
  const wrongVal = (it) => it.kind === 'price' ? it.part : it.kind === 'sale' ? it.C + it.part : -it.p;
  { const s0 = C.state(); out.m0 = s0 ? s0.misses : 0; }
  const until = opts.untilSrc ? new Function('s', 'return (' + opts.untilSrc + ')(s)') : null;
  for (; g < (opts.maxG || 60000); g++) {
    if (document.querySelector('.gk-pay')) { out.payoff = true; break; }
    if (until) { const s0 = C.state(); if (s0 && until(s0)) { out.stopped = true; break; } }
    const how = document.querySelector('#howok'); if (how) { stop(); how.click(); C.step(0.1); continue; }
    const sb = document.querySelector('.gk-sendback button'); if (sb) { stop(); out.sendBack = (out.sendBack || 0) + 1; sb.click(); C.step(0.1); continue; }
    const got = document.querySelector('.gk-miss .gk-gotit'); if (got) { stop(); got.click(); C.step(0.1); continue; }
    const s = C.state(); if (!s) { C.step(0.05); continue; }
    if (out.legs[out.legs.length - 1] !== s.leg) out.legs.push(s.leg);
    const it = s.cur, f = s.find, tag = it ? it.leg + '-' + it.i : '';
    if (!it || !f || f.done || /^(model|open|legdone|miss|done)$/.test(s.state)) { stop(); C.step(0.05); continue; }
    const bad = wrong.has(tag) && !it.again && !done.has(tag) && !it.tries;
    if (f.kind === 'deal') {
      if (opts.runCheck && out.runNear == null && Math.hypot(s.x - f.x, s.y - f.y) < T * 3.5) { const c0 = s.charges; tap('KeyT'); C.step(0.05); out.runNear = { before: c0, after: C.state().charges, run: C.state().run }; }
      const k = bad ? 1 - it.ans : (f.hint != null ? f.hint : it.ans), w = f.wagons[k];
      walkTo(s, w.x, w.y + T * 0.9);
      if (bad && s.misses > (out.m0 || 0)) done.add(tag);
    } else if (s.panel) { stop();
      const v = bad ? wrongVal(it) : it.ans;
      if (typedFor !== tag + s.state + it.tries) { typedFor = tag + s.state + it.tries; if (bad) done.add(tag);
        click('[data-cut="' + it.k + '"]'); const parts = Math.abs(it.p) * it.k / 100; for (let i = 0; i < parts && it.kind !== 'chg'; i++) click('[data-pt="' + i + '"]');
        for (let x = 0; x < 6; x++) tap('Backspace', 'Backspace');
        const cur = document.querySelector('.me-typed'); if (cur && /−/.test(cur.textContent) !== (v < 0)) tap('Minus', '-');
        for (const ch of String(Math.abs(v))) tap('Digit' + ch, ch); tap('Enter', 'Enter'); }
    } else {
      const tgt = f.kind === 'price' && f.step === 'buy' ? f.goal : f.kind === 'price' || f.kind === 'sale' ? s.stall : f.goal;
      const ap = approach(s, tgt), d = walkTo(s, ap.x, ap.y);
      if (d < 20 || s.act) { stop(); if (s.act && s.speed < 25 && g - lastAct > 6) { tap('Space'); lastAct = g; } }
    }
    if (s.misses > (out.m0 || 0)) { const l = s.log[s.log.length - 1]; out.misses.push(l ? l.kind + ':' + l.slip : '?'); out.m0 = s.misses; }
    C.step(0.05);
  }
  stop();
  const s = C.state() || {}; out.first = s.first; out.log = s.log; out.total = s.total; out.g = g; out.till = s.till;
  return out;
};

module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = [];
  /* ---------- 1. the bank ---------- */
  const win = {}; new Function('window', fs.readFileSync(path.join(D, 'bank.js'), 'utf8'))(win); const B = win.EMPBANK;
  const words = (t) => t.trim().split(/\s+/).length, slips = {}, dealSide = [0, 0], short = [0, 0]; let n = 0, fresh = 0;
  for (let r = 0; r < 3000; r++) { const d = B.deal(), all = d.legs.flat();
    if (d.legs.length !== 3 || d.legs.some((l) => l.length !== 6)) bad.push('a place has the wrong number of jobs');
    if (!all[0].model || all.filter((i) => i.model).length !== 1) bad.push('Watch me is not the first job alone');
    for (const it of all) { n++;
      if (!B.judge(it, it.ans).ok) bad.push(it.kind + ': the right answer is judged wrong (' + it.q + ')');
      if (it.kind === 'deal') { dealSide[it.ans]++; const [a, b] = it.wagons;
        if (a.net === b.net || it.wagons[it.ans].net !== Math.min(a.net, b.net)) bad.push('deal: no single cheaper wagon');
        if (it.lowList === it.bigPct) bad.push('deal: the lower price and the bigger percent point the same way'); short[it.ans === it.lowList ? 0 : 1]++;
        const j = B.judge(it, 1 - it.ans); slips[j.slip] = (slips[j.slip] || 0) + 1; if (words(j.why) > 10) bad.push('miss line "' + j.why + '"');
      } else {
        const whole = it.kind === 'price' ? it.W : it.kind === 'sale' ? it.C : it.O;
        if ([2, 4, 5, 10].indexOf(it.k) < 0 || whole % it.k || (100 / it.k * Math.round(Math.abs(it.p) * it.k / 100)) !== Math.abs(it.p) || it.ans % 1) bad.push(it.kind + ': does not cut evenly (' + it.q + ')');
        const tries = it.kind === 'price' ? [it.part, it.W + it.p, it.W - it.part, it.ans + 1] : it.kind === 'sale' ? [it.part, it.C + it.part, it.C - it.p, it.ans + 1] : [-it.p, it.byNew % 1 ? 9999 : it.byNew * Math.sign(it.p), it.N - it.O, it.ans + 1];
        tries.forEach((v) => { if (v === it.ans) return; const j = B.judge(it, v); if (j.ok) bad.push(it.kind + ': ' + v + ' passes (' + it.q + ')'); else { slips[it.kind + ':' + j.slip] = (slips[it.kind + ':' + j.slip] || 0) + 1; if (words(j.why) > 10) bad.push('miss line "' + j.why + '"'); } });
      }
      const a = B.again(it); if (!a.again || a.kind !== it.kind) bad.push(it.kind + ': a job that comes back is not marked again'); if (a.q !== it.q) fresh++;
      if (!B.howTo(it).length) bad.push('no How to do it: ' + it.kind);
    } }
  ['price:part', 'price:pct', 'price:off', 'sale:part', 'sale:add', 'sale:pct', 'chg:sign', 'chg:new', 'chg:dollars', 'list', 'pct'].forEach((k) => { if (!slips[k]) bad.push('the slip "' + k + '" never comes up'); });
  if (Math.min(short[0], short[1]) < (short[0] + short[1]) * 0.2) bad.push('one shortcut (lower price / bigger percent) nearly always wins ' + short);
  if (fresh < n * 0.9) bad.push('jobs that come back keep their numbers too often (' + fresh + ' of ' + n + ' new)');
  if (Math.min(dealSide[0], dealSide[1]) < dealSide[0] * 0.3) bad.push('the cheaper wagon is nearly always on one side ' + dealSide);
  [...new Set(bad)].slice(0, 12).forEach((b) => out.fails.push('Market Empire bank: ' + b));
  if (!bad.length) out.oks.push('Market Empire bank: ' + n + ' jobs; each cuts evenly on the price bar, every deal needs both prices worked out (lower price wins ' + short[0] + ', bigger percent wins ' + short[1] + '), ' + Math.round(fresh / n * 100) + '% of returning jobs have new numbers, the cheaper wagon left ' + dealSide[0] + ' / right ' + dealSide[1] + ', slips named in 10 words or fewer (' + Object.keys(slips).map((k) => k + ' ' + slips[k]).join(', ') + ')');
  if (!browser) return out;

  /* ---------- 2. the page ---------- */
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2me-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Market Empire: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.png': 'image/png', '.json': 'application/json', '.ogg': 'audio/ogg' };
  const page = async (w, h, touch) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: !!touch, isMobile: !!touch });
    const pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', (e) => errs.push(e.message));
    await pg.route('**/*', (route) => { const u = new URL(route.request().url()); if (u.hostname !== 'v2.test') return route.abort();
      let f = path.join(dist, decodeURIComponent(u.pathname)); if (f.endsWith('/')) f += 'index.html';
      if (!fs.existsSync(f)) { errs.push('missing ' + u.pathname); return route.fulfill({ status: 404, body: '' }); }
      route.fulfill({ status: 200, body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); });
    await pg.addInitScript(() => { window.__meManual = true; window.GKIT_SPEED = 8; try { localStorage.clear(); } catch (e) {} if (window.speechSynthesis) { try { speechSynthesis.speak = () => {}; } catch (e) {} } });
    await pg.goto('http://v2.test/games/empire/index.html?skipopen=1&nomoney=1&skill=MATH.ALG.L08.02');
    await pg.waitForFunction(() => window.__emp && document.querySelector('#go'));
    return { pg, ctx, errs };
  };
  try {
    const { pg, ctx, errs } = await page(1366, 768);
    await pg.click('#go'); await pg.waitForFunction(() => __emp.state());
    const idle = await pg.evaluate(() => { for (let i = 0; i < 80 && __emp.state().k < 1; i++) __emp.step(0.5); const a = __emp.state(); __emp.step(40); const b = __emp.state(); return { k0: a.k, k1: b.k, first: b.first, log: b.log.length, state: b.state, till: b.till - a.till }; });
    if (idle.k1 !== 1 || idle.first || idle.log || idle.till) out.fails.push('Market Empire: idle 40 s moved the jobs on or paid (' + JSON.stringify(idle) + ')'); else out.oks.push('Market Empire: idle 40 s after Watch me pays nothing and moves no job on');
    const pz = await pg.evaluate(() => { const m = __emp.W.me; __emp.keys.ArrowRight = true; __emp.pause(true); const a = { x: m.x, y: m.y }; __emp.step(3); const p = !!document.querySelector('#pausecard'); __emp.pause(false); __emp.keys.ArrowRight = false; return { moved: Math.hypot(m.x - a.x, m.y - a.y), card: p }; });
    if (pz.moved > 0.5 || !pz.card) out.fails.push('Market Empire: pause did not freeze him (' + JSON.stringify(pz) + ')'); else out.oks.push('Market Empire: pause freezes the merchant and the clock, with Keep going');
    const t0 = Date.now();
    const plan = await pg.evaluate(() => __emp.R.deal.legs.map((l) => l.map((i) => i.kind + (i.model ? 'M' : i.together ? 'T' : ''))));
    const pick = (kind) => { for (let l = 0; l < 3; l++) for (let i = 0; i < 6; i++) if (plan[l][i] === kind) return l + '-' + i; return null; };
    const wrongs = ['price', 'sale', 'chg', 'deal'].map(pick).filter(Boolean);
    const bot = await pg.evaluate(BOT, { wrong: wrongs, runCheck: true });
    await pg.waitForTimeout(300);
    const sl = bot.misses.join(' ');
    if (!bot.payoff) out.fails.push('Market Empire: the robot did not reach the payoff (' + JSON.stringify({ legs: bot.legs, misses: bot.misses, g: bot.g, state: await pg.evaluate(() => { const s = __emp.state(); return s && { leg: s.leg, k: s.k, st: s.state, kind: s.cur && s.cur.kind, act: s.act, x: s.x, y: s.y }; }) }) + ')');
    else out.oks.push('Market Empire: a robot merchant with the real keys (' + bot.keys + ' key presses, ' + bot.taps + ' taps on the price bar, walking the map\'s paths, no teleport) ran all 3 places to the payoff in ' + Math.round((Date.now() - t0) / 1000) + ' s of test time; till $' + bot.till);
    if (!/price:part/.test(sl) || !/sale:add/.test(sl) || !/chg:sign/.test(sl) || !/deal:(list|pct)/.test(sl)) out.fails.push('Market Empire: the mistakes on purpose were not named (' + sl + ' for ' + wrongs + ')'); else out.oks.push('Market Empire: the wrong price (just the part), the sale that adds, the change with the wrong sign and the wrong wagon are each named: ' + sl);
    if (!bot.runNear || bot.runNear.after !== bot.runNear.before || bot.runNear.run > 0) out.fails.push('Market Empire: the sprint was not refused next to a job (' + JSON.stringify(bot.runNear) + ')'); else out.oks.push('Market Empire: the sprint is refused next to the wagons: a place to think');
    const log = bot.log || [], perJob = {}; log.forEach((l, i) => { const k = l.leg + '-' + l.i + (l.again ? '+' : ''); perJob[k] = (perJob[k] || 0) + 1; });
    const twice = Object.keys(perJob).filter((k) => perJob[k] > 1);
    const firstOK = log.filter((l) => !l.model && !l.together && !l.again && l.first && l.ok).length;
    if (twice.length || bot.first > bot.total || bot.first !== firstOK) out.fails.push('Market Empire: a job was judged twice or the first-try count is off (' + JSON.stringify({ twice, first: bot.first, firstOK, total: bot.total }) + ')');
    else out.oks.push('Market Empire: each job is judged once; first-try rights ' + bot.first + ' of ' + bot.total + ' = the jobs he got right alone (Watch me, Together and jobs that came back pay nothing)');
    const end = await pg.evaluate(async () => { const b = document.querySelector('.gk-payok'); if (b) b.click(); await new Promise((r) => setTimeout(r, 400)); return { back: !!document.querySelector('#back'), again: !!document.querySelector('#again') }; });
    if (!end.back || !end.again) out.fails.push('Market Empire: the end card has no gold button or Play again (' + JSON.stringify(end) + ')'); else out.oks.push('Market Empire: the end card has the gold button and Play again');
    if (errs.length) out.fails.push('Market Empire 1366: ' + errs.slice(0, 4).join(' | ')); else out.oks.push('Market Empire 1366: no page errors, no missing files');
    await ctx.close();
  } catch (e) { out.fails.push('Market Empire 1366: ' + String(e).slice(0, 300)); }
  for (const [w, h] of [[1366, 768], [1366, 650]]) try {   /* review 1 MUST: the price bar's gold button stays on a Chromebook screen */
    const { pg, ctx, errs } = await page(w, h);
    await pg.click('#go'); await pg.waitForFunction(() => __emp.state());
    const seen = [];
    for (const kind of ['price', 'chg']) {
      await pg.evaluate(BOT, { untilSrc: 's => s.panel && s.state === "panel" && !s.cur.model && s.cur.kind === "' + kind + '"', maxG: 40000 });
      seen.push(await pg.evaluate(() => { const d = document.querySelector('#done'), b = d && d.getBoundingClientRect(), p = document.querySelector('#panel').getBoundingClientRect();
        return { kind: __emp.state().cur.kind, ok: !!b && b.top >= 0 && b.bottom <= innerHeight + 1 && p.bottom <= innerHeight + 1, b: b && Math.round(b.bottom), H: innerHeight }; }));
      await pg.evaluate(() => { const it = __emp.R.cur, api = __emp.panel(); if (api) { api.type(it.ans); api.done(); } __emp.step(3); });
    }
    const bad2 = seen.filter((x) => !x.ok);
    if (bad2.length) out.fails.push('Market Empire ' + w + 'x' + h + ': the gold button is off the screen (' + JSON.stringify(bad2) + ')'); else out.oks.push('Market Empire ' + w + 'x' + h + ': the price bar and its gold button fit the window (' + seen.map((x) => x.kind + ' button bottom ' + x.b + ' of ' + x.H).join(', ') + ')');
    if (errs.length) out.fails.push('Market Empire ' + w + 'x' + h + ': ' + errs.slice(0, 3).join(' | '));
    await ctx.close();
  } catch (e) { out.fails.push('Market Empire ' + w + 'x' + h + ': ' + String(e).slice(0, 300)); }
  try {
    const { pg, ctx, errs } = await page(390, 844, true);
    await pg.tap('#go'); await pg.waitForFunction(() => __emp.state());
    await pg.evaluate(() => { for (let i = 0; i < 80 && !(__emp.state().k >= 1 && __emp.state().state === 'walk'); i++) __emp.step(0.5); });
    const box = (qs) => pg.evaluate((qs) => { const W = innerWidth, H = innerHeight, r = (q) => { const e = document.querySelector(q); if (!e || e.hidden) return null; const b = e.getBoundingClientRect(); return { l: b.left, r: b.right, t: b.top, b: b.bottom }; };
      return { W, H, items: qs.map((q) => [q, r(q)]), wide: document.documentElement.scrollWidth }; }, qs);
    const offOf = (fit) => fit.items.filter(([q, b]) => !b || b.l < 0 || b.r > fit.W + 1 || b.t < 0 || b.b > fit.H + 1).map(([q]) => q);
    const fit = await box(['#card', '#joy', '#brun', '#pz']), off = offOf(fit);
    if (off.length || fit.wide > fit.W + 1) out.fails.push('Market Empire 390: not on the screen: ' + off.join(', ') + ' (page ' + fit.wide + ' wide)');
    else out.oks.push('Market Empire 390: the card, the stick, Sprint and pause are on the screen, nothing wider than it');
    const mv = await pg.evaluate(() => { const m = __emp.W.me, a = { x: m.x, y: m.y }, j = document.querySelector('#joy'), b = j.getBoundingClientRect(), cx = b.left + b.width / 2, cy = b.top + b.height / 2;
      const ev = (t, x, y) => j.dispatchEvent(new PointerEvent(t, { bubbles: true, clientX: x, clientY: y, pointerId: 1 }));
      ev('pointerdown', cx + 40, cy); ev('pointermove', cx + 50, cy - 10); __emp.step(1); ev('pointerup', cx, cy); __emp.step(0.3); return { d: Math.hypot(m.x - a.x, m.y - a.y) }; });
    if (!(mv.d > 20)) out.fails.push('Market Empire 390: dragging the stick did not walk him (' + JSON.stringify(mv) + ')'); else out.oks.push('Market Empire 390: dragging the stick walks the merchant');
    /* the price bar on a phone: walk to the first panel job and open it */
    await pg.evaluate(BOT, { untilSrc: 's => s.panel', maxG: 8000 });
    const pf = await box(['#panel', '#done', '.me-bar']), poff = offOf(pf);
    if (poff.length) out.fails.push('Market Empire 390: the price bar does not fit: ' + poff.join(', ')); else out.oks.push('Market Empire 390: the price bar, its keys and the gold button fit the phone');
    if (errs.length) out.fails.push('Market Empire 390: ' + errs.slice(0, 4).join(' | '));
    await ctx.close();
  } catch (e) { out.fails.push('Market Empire 390: ' + String(e).slice(0, 300)); }
  try { fs.rmSync(dist, { recursive: true, force: true }); } catch (e) {}
  return out;
};
module.exports.BOT = BOT;
