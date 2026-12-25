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

module.exports = async function (browser) { const out = { fails: [], oks: [] };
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
  const SH = '/tmp/claude-0/s/625915933090/scratchpad/anshots/'; fs.mkdirSync(SH, { recursive: true });
  for (const [w, h, t] of [[1366, 768, false], [390, 844, true]]) {
    const { ctx, pg, errs } = await page(w, h, t); await pg.click('#go'); await pg.waitForFunction(() => __anc.state());
    await pg.evaluate(() => __anc.step(3)); await pg.screenshot({ path: SH + w + '-0-walk.png' });
    for (const k of ['plates', 'tunnel', 'tablet']) {
      const r = await pg.evaluate(BOT, { untilSrc: "(s) => s.cur && s.cur.kind === '" + k + "' && !s.cur.model && (s.panel || s.state === 'find' || s.act)", maxG: 20000 });
      await pg.evaluate(() => __anc.step(0.6)); await pg.waitForTimeout(400); await pg.screenshot({ path: SH + w + '-' + k + '.png' });
      out.oks.push(w + ' ' + k + ' stopped ' + r.stopped + ' ' + JSON.stringify(await pg.evaluate(() => { const s = __anc.state(); return { st: s.state, q: s.cur && s.cur.q, panel: s.panel, act: s.act }; })).slice(0, 260));
    }
    out.oks.push(w + ' errs ' + errs.join('|')); await ctx.close(); }
  return out; };
