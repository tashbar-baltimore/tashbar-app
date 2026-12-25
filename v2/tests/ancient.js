/* 2.0 TEST: Ancient Expedition (v2/app/games/ancient/), seat ADV-ANCIENT 2026-12-25, played as a made-up boy.
   1. The bank, built from the Level 6 Word Study lessons themselves (g6-words ws1-ws7): 300 digs of each site: 18 finds, no word twice;
      every word's parts spell it; each plate set has the word's parts and at least one wrong plate; the three doorways never share
      the asked meaning or hold the asked root; every miss line is 10 words or fewer; the look-alike root (vis/vid, scribe/script),
      wrong order, ph-for-f and doorway slips are each named.
   2. The page (built v2/) at 1366x768, a robot explorer with the real keys only (arrows to walk, Space to act, letters and Enter
      on the tablet; it walks the map's own paths, no teleport), Site 4 from Watch me to the end card:
      - idle 40 s after Watch me pays nothing and moves no find on; pause freezes him;
      - a wrong plate, a wrong doorway (it caves in and sends him back) and a misspelled tablet, on purpose: each named;
      - the run is refused next to a find; each find is judged once; first-try rights = the finds he got right alone;
      - all three chambers, the payoff, the end card's gold button.
   3. At 390x844 (touch): the card, the word bar, the stick, Run and pause fit; dragging the stick walks him.
   No page errors and no missing files. Run alone: node docs/v2-all/program/run-test.js $PWD/v2/tests/ancient.js */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), D = path.join(R, 'v2', 'app', 'games', 'ancient');

/* runs in the page: the robot explorer presses the real keys */
const BOT = async function (opts) {
  const C = window.__anc, W = C.W, T = W.T, down = {}, out = { finds: 0, keys: 0, misses: [], legs: [], runNear: null, caveBack: null, payoff: false };
  const key = (code, on) => { if (!!down[code] === on) return; down[code] = on; out.keys++; dispatchEvent(new KeyboardEvent(on ? 'keydown' : 'keyup', { code, key: code, bubbles: true })); };
  const tap = (code, k) => { dispatchEvent(new KeyboardEvent('keydown', { code, key: k || code, bubbles: true })); dispatchEvent(new KeyboardEvent('keyup', { code, key: k || code, bubbles: true })); out.keys++; };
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
    if (f.kind === 'plates') {
      const want = it.parts[f.at], pl = bad ? f.plates.find((p) => p.k !== 'right' && p.t !== want) : f.plates.find((p) => p.t === want);
      const d = walkTo(s, pl.x, pl.y);
      if (d < 16) { stop(); if (s.speed < 25 && s.act === 'Set ' + pl.t && g - lastAct > 6) { if (bad) done.add(tag); tap('Space'); lastAct = g; } }
    } else if (f.kind === 'tunnel') {
      if (opts.runCheck && out.runNear == null && Math.hypot(s.x - f.x, s.y - f.y) < T * 4) { const c0 = s.charges; tap('KeyT'); C.step(0.05); out.runNear = { before: c0, after: C.state().charges, run: C.state().run }; }
      const k = bad ? [0, 1, 2].find((x) => x !== it.ans && f.doors[x].state !== 'shut') : it.ans, d0 = f.doors[k];
      const near = d0.y + f.side * T * 1.3, far = d0.y - f.side * T * 1.5, key2 = tag + ':' + k;
      if (!done.has(key2) && walkTo(s, d0.x, near) < 14) done.add(key2);
      if (done.has(key2)) walkTo(s, d0.x, far);
      if (bad && s.misses > (out.m0 || 0)) done.add(tag);
    } else if (f.kind === 'tablet') {
      if (s.panel) { stop();
        const api = C.panel(); if (!api) { C.step(0.05); continue; }
        const v = bad ? (/ph/.test(it.w) ? it.w.replace(/ph/g, 'f') : it.w.slice(0, -1) + (it.w.slice(-1) === 'e' ? 'a' : 'e')) : it.w;
        if (typedFor !== tag + s.state + it.tries) { typedFor = tag + s.state + it.tries; if (bad) done.add(tag); for (let x = 0; x < 18; x++) tap('Backspace', 'Backspace'); for (const ch of v) tap('Key' + ch.toUpperCase(), ch); tap('Enter', 'Enter'); }
      } else { const d = walkTo(s, f.x, f.y); if (d < 58) { stop(); if (s.act === 'Read' && g - lastAct > 6) { tap('Space'); lastAct = g; } } }
    }
    if (s.misses > (out.m0 || 0)) {
      const l = s.log[s.log.length - 1]; out.misses.push(l ? l.kind + ':' + l.slip : '?'); out.m0 = s.misses;
      if (l && l.kind === 'tunnel' && f && f.doors) { const d0 = f.doors[l.v]; out.caveBack = { shut: d0.state === 'shut', away: Math.abs(C.state().y - d0.y) > T * 0.9 }; }
    }
    C.step(0.05);
  }
  stop();
  const s = C.state() || {}; out.first = s.first; out.log = s.log; out.total = s.total; out.g = g;
  return out;
};

module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = [];
  /* ---------- 1. the bank, from the lesson files ---------- */
  const win = { __WS: [] }, loc = { search: '' };
  for (let u = 1; u <= 7; u++) new Function('WSU', fs.readFileSync(path.join(R, 'v2', 'app', 'g6-words', 'ws' + u + '.js'), 'utf8'))((c) => win.__WS.push(c));
  new Function('window', 'location', fs.readFileSync(path.join(D, 'bank.js'), 'utf8'))(win, loc); const B = win.ANCBANK;
  const words = (t) => t.trim().split(/\s+/).filter((x) => x !== '+').length;
  let n = 0; const slips = {};
  if (B.ORDER.length !== 7) bad.push('the bank found ' + B.ORDER.length + ' of the 7 lesson units');
  for (const u of B.ORDER) for (let r = 0; r < 300; r++) { const d = B.deal(u), all = d.legs.flat();
    if (d.legs.length !== 3 || d.legs.some((l) => l.length !== 6)) bad.push('site ' + u + ': a chamber has the wrong number of finds');
    const cnt = {}; all.forEach((i) => { cnt[i.w] = (cnt[i.w] || 0) + 1; });
    if (Object.values(cnt).some((c) => c > 2) || all.some((i, k) => k && all[k - 1].w === i.w) || (u > 1 && Object.keys(cnt).length !== 18)) bad.push('site ' + u + ': a word comes twice running, three times, or twice where the unit has enough words');
    if (!all[0].model || all.filter((i) => i.model).length !== 1) bad.push('site ' + u + ': Watch me is not the first find alone');
    for (const it of all) { n++;
      if (it.kind !== 'tunnel' && it.parts.join('') !== it.w) bad.push(it.w + ': parts ' + it.parts.join('+') + ' do not spell it');
      if (it.kind === 'plates') {
        const ts = it.plates.map((p) => p.t); if (it.parts.some((p) => ts.indexOf(p) < 0)) bad.push(it.w + ': a part has no plate');
        if (!it.plates.some((p) => p.k !== 'right')) bad.push(it.w + ': no wrong plate');
        it.parts.forEach((p, i) => { if (!B.judgePlate(it, i, p).ok) bad.push(it.w + ': the right plate is judged wrong'); });
        it.plates.forEach((p) => it.parts.forEach((x, i) => { const j = B.judgePlate(it, i, p.t); if (!j.ok) { slips[j.slip] = (slips[j.slip] || 0) + 1; if (!j.why || words(j.why) > 10) bad.push('miss line "' + j.why + '"'); } }));
      }
      if (it.kind === 'tunnel') {
        if (it.doors.length !== 3 || it.doors[it.ans].w !== it.w) bad.push(it.w + ': the doorways are wrong');
        it.doors.forEach((x, k) => { if (k === it.ans) return; if (B.sense(x.root) === B.sense(it.root) || B.family(it.root).some((r) => x.w.indexOf(r) >= 0)) bad.push(it.w + ': doorway ' + x.w + ' also fits (same meaning family)');
          const j = B.judgeDoor(it, k); slips[j.slip] = (slips[j.slip] || 0) + 1; if (words(j.why) > 10) bad.push('miss line "' + j.why + '"'); });
      }
      if (it.kind === 'tablet') {
        if (!B.judgeTyped(it, it.w).ok || !B.judgeTyped(it, it.w.toUpperCase()).ok) bad.push(it.w + ': the right spelling is judged wrong');
        [it.w.slice(0, -1), it.w.replace(/ph/g, 'f'), B.PARTNER[it.root] ? it.w.replace(it.root, B.PARTNER[it.root]) : 'zz', 'q'].forEach((v) => { if (v === it.w) return; const j = B.judgeTyped(it, v);
          if (j.ok) bad.push(it.w + ': "' + v + '" passes'); else { slips[j.slip] = (slips[j.slip] || 0) + 1; if (words(j.why) > 10) bad.push('miss line "' + j.why + '"'); } });
      }
      if (!B.howTo(it).length) bad.push('no How to do it: ' + it.w);
    } }
  ['partner', 'order', 'root', 'door', 'ph', 'spell'].forEach((k) => { if (!slips[k]) bad.push('the slip "' + k + '" never comes up'); });
  [...new Set(bad)].slice(0, 12).forEach((b) => out.fails.push('Ancient Expedition bank: ' + b));
  if (!bad.length) out.oks.push('Ancient Expedition bank: ' + n + ' finds from the 7 lesson units, parts spell every word, doorways never ambiguous, miss lines 10 words or fewer, slips named (' + Object.keys(slips).map((k) => k + ' ' + slips[k]).join(', ') + ')');
  if (!browser) return out;

  /* ---------- 2. the page ---------- */
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2ae-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Ancient Expedition: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.png': 'image/png', '.json': 'application/json', '.ogg': 'audio/ogg' };
  const page = async (w, h, touch) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: !!touch, isMobile: !!touch });
    const pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', (e) => errs.push(e.message));
    await pg.route('**/*', (route) => { const u = new URL(route.request().url()); if (u.hostname !== 'v2.test') return route.abort();
      let f = path.join(dist, decodeURIComponent(u.pathname)); if (f.endsWith('/')) f += 'index.html';
      if (!fs.existsSync(f)) { errs.push('missing ' + u.pathname); return route.fulfill({ status: 404, body: '' }); }
      route.fulfill({ status: 200, body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); });
    await pg.addInitScript(() => { window.__aeManual = true; window.GKIT_SPEED = 8; try { localStorage.clear(); } catch (e) {} if (window.speechSynthesis) { try { speechSynthesis.speak = () => {}; } catch (e) {} } });
    await pg.goto('http://v2.test/games/ancient/index.html?skipopen=1&nomoney=1&skill=WS.G6.U04');
    await pg.waitForFunction(() => window.__anc && document.querySelector('#go'));
    return { pg, ctx, errs };
  };
  try {
    const { pg, ctx, errs } = await page(1366, 768);
    await pg.click('#go'); await pg.waitForFunction(() => __anc.state());
    const site = await pg.evaluate(() => __anc.state().n);
    if (site !== 4) out.fails.push('Ancient Expedition: the lesson\'s unit (WS.G6.U04) did not pick Site 4 (' + site + ')'); else out.oks.push('Ancient Expedition: a lesson handoff (?skill=WS.G6.U04) opens Site 4, its roots rupt, struct, mot');
    const idle = await pg.evaluate(() => { for (let i = 0; i < 80 && __anc.state().k < 1; i++) __anc.step(0.5); const a = __anc.state(); __anc.step(40); const b = __anc.state(); return { k0: a.k, k1: b.k, first: b.first, log: b.log.length, state: b.state, moved: Math.hypot(b.x - a.x, b.y - a.y) }; });
    if (idle.k1 !== 1 || idle.first || idle.log || idle.moved > 1) out.fails.push('Ancient Expedition: idle 40 s moved the finds on or paid (' + JSON.stringify(idle) + ')'); else out.oks.push('Ancient Expedition: idle 40 s after Watch me pays nothing and moves nothing (Watch me sets the plates itself, then waits)');
    const pz = await pg.evaluate(() => { const m = __anc.W.me; __anc.keys.ArrowRight = true; __anc.pause(true); const a = { x: m.x, y: m.y }; __anc.step(3); const p = !!document.querySelector('#pausecard'); __anc.pause(false); __anc.keys.ArrowRight = false; return { moved: Math.hypot(m.x - a.x, m.y - a.y), card: p }; });
    if (pz.moved > 0.5 || !pz.card) out.fails.push('Ancient Expedition: pause did not freeze him (' + JSON.stringify(pz) + ')'); else out.oks.push('Ancient Expedition: pause freezes the explorer and the clock, with Keep digging');
    const t0 = Date.now();
    const bot = await pg.evaluate(BOT, { wrong: ['0-3', '1-2', '2-3'], runCheck: true });
    await pg.waitForTimeout(300);
    const sl = bot.misses.join(' ');
    if (!bot.payoff) out.fails.push('Ancient Expedition: the robot did not reach the payoff (' + JSON.stringify({ legs: bot.legs, misses: bot.misses, g: bot.g, state: await pg.evaluate(() => { const s = __anc.state(); return s && { leg: s.leg, k: s.k, st: s.state, kind: s.cur && s.cur.kind, w: s.cur && s.cur.w, x: Math.round(s.x), y: Math.round(s.y), act: s.act, panel: s.panel }; }) }) + ')');
    else out.oks.push('Ancient Expedition: a robot explorer with the real keys (' + bot.keys + ' key presses, walking the map\'s paths, no teleport) dug all 3 chambers to the payoff in ' + Math.round((Date.now() - t0) / 1000) + ' s of test time');
    if (!/plates:(partner|root|piece|order)/.test(sl) || !/tunnel:door/.test(sl) || !/tablet:(ph|spell|root)/.test(sl)) out.fails.push('Ancient Expedition: the mistakes on purpose were not named (' + sl + ')'); else out.oks.push('Ancient Expedition: the wrong plate, the wrong doorway and the misspelling are each named (' + sl + ')');
    if (!bot.caveBack || !bot.caveBack.shut || !bot.caveBack.away) out.fails.push('Ancient Expedition: the wrong doorway did not cave in and send him back (' + JSON.stringify(bot.caveBack) + ')'); else out.oks.push('Ancient Expedition: the wrong doorway caves in and sends him back; the right one glows');
    if (!bot.runNear || bot.runNear.after !== bot.runNear.before || bot.runNear.run > 0) out.fails.push('Ancient Expedition: the run was not refused next to a find (' + JSON.stringify(bot.runNear) + ')'); else out.oks.push('Ancient Expedition: the run is refused next to a find (a place to think)');
    const log = bot.log || [], perFind = {}; log.forEach((l) => { const k = l.w + (l.again ? '+' : ''); perFind[k] = (perFind[k] || 0) + 1; });
    const twice = Object.keys(perFind).filter((k) => perFind[k] > 1);
    const firstOK = log.filter((l) => !l.model && !l.together && !l.again && l.first && l.ok).length;
    if (twice.length || bot.first > bot.total || bot.first !== firstOK) out.fails.push('Ancient Expedition: a find was judged twice or the first-try count is off (' + JSON.stringify({ twice, first: bot.first, firstOK, total: bot.total }) + ')');
    else out.oks.push('Ancient Expedition: each find is judged once; first-try rights ' + bot.first + ' of ' + bot.total + ' = the finds he got right alone (Watch me, Together and finds that came back pay nothing)');
    const end = await pg.evaluate(async () => { const b = document.querySelector('.gk-payok'); if (b) b.click(); await new Promise((r) => setTimeout(r, 400)); return { back: !!document.querySelector('#back'), again: !!document.querySelector('#again') }; });
    if (!end.back || !end.again) out.fails.push('Ancient Expedition: the end card has no gold button or Dig again (' + JSON.stringify(end) + ')'); else out.oks.push('Ancient Expedition: the end card has the gold button and Dig again');
    if (errs.length) out.fails.push('Ancient Expedition 1366: ' + errs.slice(0, 4).join(' | ')); else out.oks.push('Ancient Expedition 1366: no page errors, no missing files');
    await ctx.close();
  } catch (e) { out.fails.push('Ancient Expedition 1366: ' + String(e).slice(0, 300)); }
  try {
    const { pg, ctx, errs } = await page(390, 844, true);
    await pg.tap('#go'); await pg.waitForFunction(() => __anc.state());
    await pg.evaluate(() => { for (let i = 0; i < 80 && !(__anc.state().k >= 1 && __anc.state().state === 'walk'); i++) __anc.step(0.5); });
    const fit = await pg.evaluate(() => { const W = innerWidth, H = innerHeight, r = (q) => { const e = document.querySelector(q); if (!e || e.hidden) return null; const b = e.getBoundingClientRect(); return { l: b.left, r: b.right, t: b.top, b: b.bottom }; };
      const items = ['#card', '#word', '#joy', '#brun', '#pz'].map((q) => [q, r(q)]);
      return { W, H, items, wide: document.documentElement.scrollWidth }; });
    const off = fit.items.filter(([q, b]) => !b || b.l < 0 || b.r > fit.W + 1 || b.t < 0 || b.b > fit.H + 1).map(([q]) => q);
    if (off.length || fit.wide > fit.W + 1) out.fails.push('Ancient Expedition 390: not on the screen: ' + off.join(', ') + ' (page ' + fit.wide + ' wide)');
    else out.oks.push('Ancient Expedition 390: the card, the word bar, the stick, Run and pause are on the screen, nothing wider than it');
    const mv = await pg.evaluate(() => { const m = __anc.W.me, a = { x: m.x, y: m.y }, j = document.querySelector('#joy'), b = j.getBoundingClientRect(), cx = b.left + b.width / 2, cy = b.top + b.height / 2;
      const ev = (t, x, y) => j.dispatchEvent(new PointerEvent(t, { bubbles: true, clientX: x, clientY: y, pointerId: 1 }));
      ev('pointerdown', cx + 40, cy); ev('pointermove', cx + 50, cy - 10); __anc.step(1); ev('pointerup', cx, cy); __anc.step(0.3); return { d: Math.hypot(m.x - a.x, m.y - a.y) }; });
    if (!(mv.d > 20)) out.fails.push('Ancient Expedition 390: dragging the stick did not walk him (' + JSON.stringify(mv) + ')'); else out.oks.push('Ancient Expedition 390: dragging the stick walks the explorer');
    if (errs.length) out.fails.push('Ancient Expedition 390: ' + errs.slice(0, 4).join(' | '));
    await ctx.close();
  } catch (e) { out.fails.push('Ancient Expedition 390: ' + String(e).slice(0, 300)); }
  try { fs.rmSync(dist, { recursive: true, force: true }); } catch (e) {}
  return out;
};
module.exports.BOT = BOT;
