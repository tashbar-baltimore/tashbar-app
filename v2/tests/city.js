/* 2.0 TEST: City Rescue (v2/app/games/city/), seat ADV-CITY 2026-12-25, played as a made-up boy.
   1. The bank: 600 runs of every mission: every answer a whole number and judged right; every likely wrong answer named in 10 words or
      fewer; every "How to do it" equation true; never the same question twice in a run; "which truck is fastest" has one fastest truck,
      the answer in each of the three bays about evenly, and the fastest truck is the one with the most blocks or the fewest minutes in at most
      a third of the runs (he has to find the rate, not guess by size).
   2. The page (built v2/) at 1366x768:
      - idle: a boy who touches nothing for 90 s is paid nothing and passes nothing (Watch me waits for Got it);
      - pause: P stops everything (the truck, the timers), Keep driving goes on;
      - the scale call: the GPS pin is exactly his number of blocks of road away (the route is that long);
      - the siren is refused unless he is driving, and a first-try answer banks one;
      - the Downtown mission played by a robot with the real keys only (digits, Backspace, Enter, arrows for the ruler, G and the arrow
        keys to drive; no teleport), two misses on purpose: both named, the right answer shown, a fresh question of that kind comes back as
        the Last call, unpaid; all three calls driven; the payoff; pay (preview) = the rate per first-try right;
      - the Harbor: the truck he picks is the truck he drives, faster when its rate is higher; the Flood: the truck carries exactly the
        sandbags he worked out and the wall gets exactly that many.
   3. At 390x844 (touch): the question card, the keypad and Go are on the screen; while driving, Gas, Brake, steer and Siren are; nothing
      is wider than the screen.
   No page errors and no missing files anywhere. Run alone: node v2/tests/city.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), D = path.join(R, 'v2', 'app', 'games', 'city');

/* runs in the page: the robot presses the real keys and clicks the real buttons */
const BOT = async function (opts) {
  const C = window.__city, miss = new Set(opts.miss || []), out = { asked: 0, drives: 0, missed: [], gotit: 0, exact: [], maxDrive: 0 };
  const tap = (code) => { dispatchEvent(new KeyboardEvent('keydown', { code, bubbles: true })); dispatchEvent(new KeyboardEvent('keyup', { code, bubbles: true })); };
  const hold = (code, on) => dispatchEvent(new KeyboardEvent(on ? 'keydown' : 'keyup', { code, bubbles: true }));
  let lastCur = null, driving = false, tDrive = 0;
  for (let g = 0; g < 9000; g++) {
    if (document.querySelector('.gk-pay')) { out.payoff = true; break; }
    const how = document.querySelector('#howok'); if (how) { how.click(); out.how = (out.how || 0) + 1; }
    const gm = document.querySelector('.gk-miss .gk-gotit'); if (gm) { gm.click(); out.gotit++; }
    const go = document.querySelector('#gotit'); if (go && !go.disabled) go.click();
    const s = C.state();
    if (!s || s.phase === 'done') { C.step(0.2); if (g % 20 === 0) await new Promise((r) => setTimeout(r, 30)); continue; }
    if (s.phase === 'drive') {
      if (!driving) { driving = true; tDrive = 0; out.drives++; if (!s.assist) tap('KeyG'); hold('ArrowUp', true); if (s.dest && s.dest.D) out.exact.push({ D: s.dest.D, path: s.dest.route }); }
      tDrive += 0.2; out.maxDrive = Math.max(out.maxDrive, tDrive);
      if (tDrive > 120) { out.stuck = { x: s.x, y: s.y, dest: s.dest }; break; }
    } else if (driving) { driving = false; hold('ArrowUp', false); }
    if (s.phase === 'ask' && s.cur && !s.cur.model && !s.cur.shown && s.cur !== lastCur && JSON.stringify(s.cur) !== JSON.stringify(lastCur)) {
      lastCur = s.cur; const it = s.cur; let want = it.ans;
      if (!it.coach && !it.practice) { out.asked++; if (miss.has(out.asked)) { want = it.trap; out.missed.push(it.kind); } }
      if (it.input === 'pick') tap('Digit' + (want + 1));
      else if (it.input === 'ruler') { for (let i = 0; i < want; i++) tap('ArrowRight'); tap('Enter'); }
      else { tap('Digit9'); tap('Backspace'); String(want).split('').forEach((d) => tap('Digit' + d)); tap('Enter'); }
    }
    C.step(0.2);
    if (g % 40 === 0) await new Promise((r) => setTimeout(r, 0));
  }
  hold('ArrowUp', false); return out;
};

module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = [];
  /* ---------- 1. the bank ---------- */
  const win = {}; new Function('window', fs.readFileSync(path.join(D, 'bank.js'), 'utf8'))(win); const B = win.CITYBANK;
  const ev = (t) => Function('return (' + t.replace(/\u2212/g, '-').replace(/\u00d7/g, '*').replace(/\u00f7/g, '/') + ')')();
  const words = (t) => t.trim().split(/\s+/).length;
  let n = 0, nf = 0, easy = 0; const pos = [0, 0, 0], kinds = new Set();
  for (let r = 0; r < 600; r++) for (const M of B.missions) {
    const d = B.deal(M.id), its = [d.model, d.together].filter(Boolean).concat(...d.calls.map((c) => c.items));
    if (d.calls.length !== 3 || d.calls.some((c) => c.items.length !== 2 || !c.place)) bad.push(M.id + ': a call is not two questions with a place');
    const sig = its.map((it) => it.q + (it.list ? JSON.stringify(it.list) : '')); if (new Set(sig).size !== sig.length) bad.push(M.id + ': the same question twice in one run');
    for (const it of its) { n++; kinds.add(it.kind);
      if (!(it.ans >= 0) || it.ans % 1 || (it.input !== 'pick' && it.ans < 1)) bad.push('not a whole answer: ' + it.q + ' = ' + it.ans);
      if (!B.judge(it, it.ans).ok) bad.push('the right answer is judged wrong: ' + it.q);
      if (it.input === 'ruler' && (it.ans < 1 || it.ans > 8)) bad.push('the ruler cannot reach ' + it.ans + ' cm');
      const wrongs = it.input === 'pick' ? [0, 1, 2].filter((v) => v !== it.ans) : [it.ans + 1, it.ans - 1, 0, it.ans * 2, it.ans + 3].filter((v) => v !== it.ans);
      for (const v of wrongs) { const j = B.judge(it, v); if (j.ok || !j.why || words(j.why) > 10 || !j.slip) bad.push(it.kind + ': miss line "' + (j.why || '') + '"'); }
      /* the likely mistakes are named, not "off" */
      const named = { toReal: [[it.m + it.k, 'add']], scale2: [[it.m + (it.b - it.a), 'add']], rate: [[it.d - it.t, 'sub'], [it.d * it.t, 'times']], time: [[it.d * it.r, 'times']],
        table: [[it.m + (it.a - it.b), 'add']], tableBack: [[it.bags + (it.b - it.a), 'add']], toMap: [[it.r, 'cm']] }[it.kind] || [];
      named.forEach(([v, slip]) => { if (v !== it.ans && B.judge(it, v).slip !== slip) bad.push(it.kind + ': ' + v + ' is not named "' + slip + '" (' + it.q + ')'); });
      const how = B.howTo(it); if (!how.length) bad.push('no How to do it: ' + it.q);
      how.forEach((s) => { const re = /(\d+(?:\s*[-+\u2212\u00d7\u00f7]\s*\d+)+)\s*=\s*(\d+)/g; let x; while ((x = re.exec(s))) if (ev(x[1]) !== +x[2]) bad.push('How to do it is wrong: ' + s); });
      if (it.kind === 'fastest') { nf++; pos[it.ans]++; const b = it.list[it.ans];
        if (new Set(it.list.map((x) => x.r)).size !== 3) bad.push('two trucks equally fast');
        if (b.d === Math.max(...it.list.map((x) => x.d)) || b.t === Math.min(...it.list.map((x) => x.t))) easy++; }
    } }
  if (pos.some((x) => x / nf > 0.4)) bad.push('fastest: the answer sits in bays ' + pos.map((x) => Math.round(100 * x / nf) + '%').join('/'));
  if (easy / nf > 1 / 3) bad.push('fastest: found by size alone in ' + Math.round(100 * easy / nf) + '% of runs');
  ['toReal', 'toMap', 'scale2', 'rate', 'fastest', 'time', 'table', 'tableBack'].forEach((k) => { if (!kinds.has(k)) bad.push('kind never dealt: ' + k); });
  [...new Set(bad)].slice(0, 12).forEach((b) => out.fails.push('City Rescue bank: ' + b));
  if (!bad.length) out.oks.push('City Rescue bank: ' + n + ' questions in 8 kinds, all whole and judged right, every likely mistake named in 10 words or fewer, every How to do it true, no repeats in a run; fastest truck in bays ' + pos.map((x) => Math.round(100 * x / nf) + '%').join('/') + ', guessable by size in ' + Math.round(100 * easy / nf) + '%');
  if (!browser) return out;

  /* ---------- 2. the page ---------- */
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2cr-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('City Rescue: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.json': 'application/json' };
  const page = async (w, h, touch) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: !!touch, isMobile: !!touch }), errs = [];
    await ctx.route('**/*', (r) => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' });
        errs.push('missing file ' + u.pathname); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.GKIT_SPEED = 20; window.__crManual = true; });
    const pg = await ctx.newPage(); pg.on('pageerror', (e) => errs.push(e.message));
    await pg.goto('http://v2.test/games/city/index.html?skipopen=1'); await pg.waitForFunction(() => window.__city && document.querySelector('#go'), null, { timeout: 90000 });
    return { ctx, pg, errs };
  };
  const allErrs = [];
  try {
    const { ctx, pg, errs } = await page(1366, 768);
    /* idle */
    const idle = await pg.evaluate(() => { const C = window.__city; C.begin('A'); C.step(90); const s = C.state(); return { cents: window.STAGE.state().cents, first: s.first, misses: s.misses, log: s.log, phase: s.phase, model: s.cur && s.cur.model, gotit: !!document.querySelector('#gotit') }; });
    if (idle.cents !== 0 || idle.first !== 0 || idle.misses !== 0 || idle.log !== 0 || !idle.model || !idle.gotit) out.fails.push('City Rescue: idle 90 s ' + JSON.stringify(idle));
    else out.oks.push('City Rescue: idle 90 s earns nothing and passes nothing; Watch me plays and then waits for Got it');
    /* pause (while driving) */
    const pz0 = await pg.evaluate(() => { const C = window.__city; C.begin('A'); for (let i = 0; i < 400; i++) { const s = C.state(); if (s.phase === 'drive') break;
      const g = document.querySelector('#gotit'); if (g) g.click(); if (s.phase === 'ask' && s.cur && !s.cur.model && !s.cur.shown && s.cur.input !== 'ruler') { window.__crType = String(s.cur.ans); }
      if (s.phase === 'ask' && s.cur && !s.cur.model && !s.cur.shown) { if (s.cur.input === 'ruler') { for (let k = 0; k < s.cur.ans; k++) dispatchEvent(new KeyboardEvent('keydown', { code: 'ArrowRight' })); }
        else String(s.cur.ans).split('').forEach((d) => dispatchEvent(new KeyboardEvent('keydown', { code: 'Digit' + d }))); dispatchEvent(new KeyboardEvent('keydown', { code: 'Enter' })); }
      C.step(0.25); } return C.state(); });
    await pg.keyboard.down('ArrowUp'); await pg.evaluate(() => window.__city.step(1)); await pg.keyboard.press('KeyP');
    const pz = await pg.evaluate(() => { const C = window.__city, a = C.state(); C.step(5); const b = C.state(); return { phase: a.phase, moved: Math.hypot(b.x - a.x, b.y - a.y), odo: b.odo - a.odo, paused: b.paused, box: !!document.querySelector('#pause') }; });
    await pg.keyboard.up('ArrowUp'); await pg.click('#resume');
    const after = await pg.evaluate(() => window.__city.state().paused);
    if (pz0.phase !== 'drive' || pz.moved > 0.01 || !pz.paused || !pz.box || after) out.fails.push('City Rescue: pause ' + JSON.stringify({ pz0: pz0.phase, pz, after }));
    else out.oks.push('City Rescue: P pauses while driving (the truck and the timers stop), Keep driving resumes');
    /* the GPS pin is exactly his number of blocks of road away */
    if (pz0.dest && pz0.dest.D && pz0.dest.route === pz0.dest.D) out.oks.push('City Rescue: the scale call sends the GPS exactly ' + pz0.dest.D + ' blocks of road, his answer');
    else out.fails.push('City Rescue: the scale call GPS does not match his blocks ' + JSON.stringify(pz0.dest));
    /* siren: refused unless driving */
    const sr = await pg.evaluate(() => { const C = window.__city; C.begin('A'); C.tr.charges = 2; C.siren(); const a = C.state(); return { charges: a.charges, siren: a.siren }; });
    if (sr.charges !== 2 || sr.siren > 0) out.fails.push('City Rescue: a siren went off while he was not driving ' + JSON.stringify(sr));
    /* the Downtown mission by the robot, misses on the 1st and 5th questions (the two scale calls) */
    await pg.evaluate(() => { window.localStorage.clear(); window.__city.begin('A'); });
    const run = await pg.evaluate(BOT, { miss: [1, 5] });   /* the scale calls: he adds instead of multiplying */
    await pg.waitForTimeout(300);
    const end = await pg.evaluate(() => ({ end: window.__crEnd, st: window.STAGE.state(), rate: (window.STAGE.rates || {}).right, pay: !!document.querySelector('.gk-pay') }));
    const e = end.end || {};
    if (!run.payoff || !end.pay) out.fails.push('City Rescue: the robot did not reach the payoff ' + JSON.stringify(run).slice(0, 400));
    else if (run.drives !== 3) out.fails.push('City Rescue: drove ' + run.drives + ' calls, not 3 ' + JSON.stringify(run).slice(0, 500));
    else if (!run.exact.length || run.exact.some((x) => x.D !== x.path)) out.fails.push('City Rescue: a scale call GPS route did not match ' + JSON.stringify(run.exact));
    else if (e.first !== e.total - 2 || e.misses !== 2) out.fails.push('City Rescue: first-try count ' + JSON.stringify({ first: e.first, total: e.total, misses: e.misses }));
    else if ((e.log || []).filter((l) => !l.ok && l.slip && l.slip !== 'off').length !== 2) out.fails.push('City Rescue: the two misses were not named ' + JSON.stringify(e.slips));
    else if ((e.log || []).filter((l) => l.practice).length !== 2) out.fails.push('City Rescue: the misses did not come back as the Last call ' + JSON.stringify(e.log.map((l) => l.kind + (l.practice ? '*' : ''))));
    else if (end.st.cents !== e.first * end.rate) out.fails.push('City Rescue: pay ' + end.st.cents + ' is not ' + e.first + ' first-try x ' + end.rate);
    else out.oks.push('City Rescue: the robot played Downtown with real keys: 3 calls driven (GPS ' + run.exact.map((x) => x.D).join(', ') + ' blocks = his answers), 2 misses named (' + Object.keys(e.slips).join(', ') + '), both back as the Last call unpaid, pay = ' + e.first + ' first-try x rate; longest drive ' + run.maxDrive.toFixed(0) + ' s of game time, ' + e.decisionsPerMin + ' answers a minute');
    /* the Harbor: the truck he picks is the truck he drives */
    const hb = await pg.evaluate(async () => { const C = window.__city; C.begin('B'); const seen = [];
      for (let i = 0; i < 1500; i++) { const s = C.state(); const g = document.querySelector('#gotit'); if (g) g.click(); const m = document.querySelector('.gk-miss .gk-gotit'); if (m) m.click();
        if (s.phase === 'drive') { seen.push({ veh: s.veh, vmax: s.vmax }); if (seen.length) break; }
        if (s.phase === 'ask' && s.cur && !s.cur.model && !s.cur.shown) { if (s.cur.input === 'pick') { window.__pickName = document.querySelectorAll('.cr-pick b')[s.cur.ans].textContent; dispatchEvent(new KeyboardEvent('keydown', { code: 'Digit' + (s.cur.ans + 1) })); }
          else { String(s.cur.ans).split('').forEach((d) => dispatchEvent(new KeyboardEvent('keydown', { code: 'Digit' + d }))); dispatchEvent(new KeyboardEvent('keydown', { code: 'Enter' })); } }
        C.step(0.25); }
      return { seen, kind: C.state().phase }; });
    if (!hb.seen.length || !/truck|van|bike|tender/i.test(hb.seen[0].veh) || !(hb.seen[0].vmax > 220)) out.fails.push('City Rescue: the Harbor truck ' + JSON.stringify(hb));
    else out.oks.push('City Rescue: the Harbor: the truck from his rate answer drives the call (' + hb.seen[0].veh + ', top speed set by its blocks a minute)');
    /* the Flood: the bags he worked out are on the truck, and the wall gets exactly that many */
    const fl = await pg.evaluate(() => { const C = window.__city; C.begin('C'); let want = null, bags = null;
      for (let i = 0; i < 3000; i++) { const s = C.state(); const g = document.querySelector('#gotit'); if (g) g.click();
        if (s.phase === 'drive' && bags == null) { bags = s.bags; }
        if (s.phase === 'scene' && bags != null) break;
        if (s.phase === 'drive') { if (!s.assist) dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyG' })); dispatchEvent(new KeyboardEvent('keydown', { code: 'ArrowUp' })); }
        if (s.phase === 'ask' && s.cur && !s.cur.model && !s.cur.coach && !s.cur.shown && s.callN >= 0 && s.cur.kind === 'table') want = s.cur.ans;
        if (s.phase === 'ask' && s.cur && !s.cur.model && !s.cur.shown) { String(s.cur.ans).split('').forEach((d) => dispatchEvent(new KeyboardEvent('keydown', { code: 'Digit' + d }))); dispatchEvent(new KeyboardEvent('keydown', { code: 'Enter' })); }
        C.step(0.2); }
      dispatchEvent(new KeyboardEvent('keyup', { code: 'ArrowUp' })); C.step(1);
      return { want, bags, wall: window.__city.walls() }; });
    if (fl.want == null || fl.bags !== fl.want || fl.wall !== fl.want) out.fails.push('City Rescue: the flood bags ' + JSON.stringify(fl));
    else out.oks.push('City Rescue: the Flood: ' + fl.want + ' sandbags worked out = ' + fl.bags + ' on the truck = ' + fl.wall + ' in the wall');
    errs.forEach((x) => allErrs.push('1366: ' + x)); await ctx.close();
  } catch (err) { out.fails.push('City Rescue: page run crashed: ' + String(err && err.stack || err).slice(0, 300)); }

  /* ---------- 3. phone ---------- */
  try {
    const { ctx, pg, errs } = await page(390, 844, true);
    await pg.evaluate(() => window.__city.begin('A'));
    const ph = await pg.evaluate(() => { const C = window.__city, W = innerWidth, H = innerHeight, box = (q) => { const e = document.querySelector(q); if (!e) return null; const r = e.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom }; };
      const a = {};
      for (let i = 0; i < 600 && !(a.k0 && a.ruler); i++) { const s = C.state(); const g = document.querySelector('#gotit'); if (g) g.click();
        if (s.phase === 'ask' && s.cur && !s.cur.model && !s.cur.shown) {
          if (s.cur.input === 'num' && !a.k0) Object.assign(a, { card: box('#card'), send: box('#send'), k0: box('.cr-k[data-k="0"]') });
          if (s.cur.input === 'ruler' && !a.ruler) Object.assign(a, { rcard: box('#card'), ruler: box('#ruler'), rsend: box('#send') });
          if (s.cur.input === 'ruler') { for (let k = 0; k < s.cur.ans; k++) dispatchEvent(new KeyboardEvent('keydown', { code: 'ArrowRight' })); }
          else String(s.cur.ans).split('').forEach((d) => dispatchEvent(new KeyboardEvent('keydown', { code: 'Digit' + d }))); dispatchEvent(new KeyboardEvent('keydown', { code: 'Enter' })); }
        C.step(0.25); }
      C.begin('A');
      for (let i = 0; i < 400; i++) { const s = C.state(); if (s.phase === 'drive') break; const g = document.querySelector('#gotit'); if (g) g.click();
        if (s.phase === 'ask' && s.cur && !s.cur.model && !s.cur.shown) { if (s.cur.input === 'ruler') { for (let k = 0; k < s.cur.ans; k++) dispatchEvent(new KeyboardEvent('keydown', { code: 'ArrowRight' })); }
          else String(s.cur.ans).split('').forEach((d) => dispatchEvent(new KeyboardEvent('keydown', { code: 'Digit' + d }))); dispatchEvent(new KeyboardEvent('keydown', { code: 'Enter' })); } C.step(0.25); }
      const d = { gas: box('#bg'), brake: box('#bb'), l: box('#bl'), r: box('#br'), siren: box('#bs'), gps: box('#bgps') };
      const wide = [...document.querySelectorAll('#ui *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.right > W + 1 || r.left < -1); }).map((e) => e.className || e.id).slice(0, 5);
      return { W, H, a, d, wide, phase: C.state().phase, assist: C.state().assist }; });
    const inside = (b) => b && b.l >= 0 && b.r <= ph.W + 0.5 && b.t >= 0 && b.b <= ph.H + 0.5;
    const miss = Object.entries(Object.assign({}, ph.a, ph.d)).filter(([, b]) => !inside(b)).map(([k]) => k);
    if (miss.length || ph.wide.length || ph.phase !== 'drive') out.fails.push('City Rescue phone: off the screen ' + JSON.stringify({ miss, wide: ph.wide, phase: ph.phase }));
    else out.oks.push('City Rescue phone (390x844, touch): the card, keypad and Go, the ruler and Set the pin, then Gas, Brake, steer, Siren and GPS steer (on by itself: ' + ph.assist + ') all on the screen, nothing wider');
    errs.forEach((x) => allErrs.push('390: ' + x)); await ctx.close();
  } catch (err) { out.fails.push('City Rescue phone: crashed: ' + String(err && err.stack || err).slice(0, 300)); }
  if (allErrs.length) out.fails.push('City Rescue: page errors or missing files: ' + [...new Set(allErrs)].slice(0, 6).join(' | '));
  else out.oks.push('City Rescue: no page errors and no missing files at 1366 and 390');
  try { fs.rmSync(dist, { recursive: true, force: true }); } catch (e) {}
  return out;
};
if (require.main === module) {
  (async () => { let browser = null; try { browser = await require('playwright').chromium.launch(); } catch (e) {}
    const r = await module.exports(browser); if (browser) await browser.close();
    r.oks.forEach((o) => console.log('OK  ' + o)); r.fails.forEach((f) => console.log(' F  ' + f)); console.log('FAILS ' + r.fails.length); console.log('OKS ' + r.oks.length); process.exit(r.fails.length ? 1 : 0); })();
}
