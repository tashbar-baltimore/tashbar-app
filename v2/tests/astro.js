/* 2.0 TEST: Astro Mission (v2/app/games/astro/), seat ADV-ASTRO 2026-12-25, played as a made-up boy.
   1. The bank: 800 deals of every mission: the right answer judged right; the lesson's likely mistakes named, in 10 words or fewer:
      times for a product of powers ("Times adds the powers."), adding for a quotient or a power of a power, the sign of a small number,
      counting digits for places, the point moved the wrong way or one place off; no NaN or "undefined" in any line; the farthest planet
      sits in each gate about evenly and has the biggest front number in at most a third of deals.
   2. The page (built v2/) at 1366x768:
      - idle 90 s pays nothing, passes nothing (the ship flies itself to the beacon; Watch me waits);
      - pause stops the ship and the timers;
      - a power IS the jump: a wrong power lands the ship on its own ring (nothing there), the shown answer takes it to the true ring, a
        right power jumps straight there;
      - a number written out stretches the relay beam to exactly its ring; "how many times as far" stretches the scanner from the moon base
        by exactly that many rings (log 10 of his number);
      - a gate is chosen by flying the ship through it (arrow keys only);
      - the whole mission by a robot with the real keys (arrows, digits, minus, point, Enter, 1 2 3), two misses on purpose (belt 2, run 3):
        named, shown, back as practice, unpaid; three missions; the payoff; pay = first x rate + the stage's streak bonus;
      - the scanner hint: earned by 3 first tries, gives the rule only, and that beacon is unpaid.
   3. At 390x844 (touch): the pad while flying; each kind of beacon's question and keypad or gates on the screen; nothing wider.
   No page errors and no missing files anywhere. Run alone: node v2/tests/astro.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), D = path.join(R, 'v2', 'app', 'games', 'astro');

/* in the page: answer the current station with real keys (or a planned wrong answer) */
const KEYS = function () {
  window.__k = (code, up) => dispatchEvent(new KeyboardEvent(up ? 'keyup' : 'keydown', { code, bubbles: true }));
  window.__type = (txt) => { for (const ch of String(txt)) __k(ch === '.' ? 'Period' : ch === '-' ? 'Minus' : 'Digit' + ch); };
  window.__answer = (c, wrong) => {
    if (c.input === 'pick') { const i = wrong ? [0, 1, 2].find((x) => x !== c.ans) : c.ans; __k('Digit' + (i + 1)); return; }
    let v = c.ans; if (wrong) v = c.input === 'pow' ? (c.kind === 'mul' ? c.a * c.b : c.kind === 'times' ? c.p * c.r : c.ans + 1) : c.ans * 10;
    __type(String(v)); __k('Enter');
  };
};
const BOT = async function (opts) {
  const E = window.__astro, miss = opts.miss || {}, out = { asked: 0, missed: [], gotit: 0, how: 0, swam: 0 };
  let last = null, seen = {}, holding = false;
  for (let g = 0; g < 20000; g++) {
    if (document.querySelector('.gk-pay')) { out.payoff = true; break; }
    const how = document.querySelector('#howok'); if (how) { how.click(); out.how++; }
    const gm = document.querySelector('.gk-miss .gk-gotit'); if (gm) { gm.click(); out.gotit++; }
    const go = document.querySelector('#gotit'); if (go && !go.disabled) go.click();
    const s = E.state();
    if (s && s.phase === 'fly' && s.beacon) { const dx = s.beacon.x - E.ship.x, dy = s.beacon.y - E.ship.y; ['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].forEach((k) => __k(k, true));
      if (Math.abs(dx) > 20) __k(dx > 0 ? 'ArrowRight' : 'ArrowLeft'); if (Math.abs(dy) > 20) __k(dy > 0 ? 'ArrowDown' : 'ArrowUp'); if (!holding) { holding = true; out.swam++; } }
    else if (holding) { holding = false; ['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].forEach((k) => __k(k, true)); }
    if (s && s.cur && !s.cur.model && !s.cur.shown && s.phase === 'ask' && !s.warping && !document.querySelector('.gk-miss') && JSON.stringify(s.cur) + s.phase !== last) {
      last = JSON.stringify(s.cur) + s.phase; out.asked++; const c = s.cur;
      const nth = (c.coach || c.practice) ? -1 : (seen[c.m] = (seen[c.m] || 0) + 1), bad = nth > 0 && miss[c.m] === nth;
      if (bad) out.missed.push(c.m + ':' + c.k); __answer(c, bad);
    }
    E.step(0.1); if (g % 20 === 0) await new Promise((r) => setTimeout(r, 10));
  }
  ['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].forEach((k) => __k(k, true));
  return out;
};
/* run until the current station of the wanted kind is open (answering the others right) */
const UNTIL = async function (want) {
  const E = window.__astro; let last = null;
  for (let g = 0; g < 6000; g++) {
    const go = document.querySelector('#gotit'); if (go && !go.disabled) go.click();
    const gm = document.querySelector('.gk-miss .gk-gotit'); if (gm) gm.click();
    const s = E.state(); if (!s) return null;
    if (s.cur && !s.cur.model && !s.cur.shown && s.phase === 'ask' && !s.warping && !document.querySelector('.gk-miss')) {
      if (want(s.cur)) return s;
      const k = JSON.stringify(s.cur); if (k !== last) { last = k; __answer(s.cur, false); } }
    E.step(0.1); if (g % 40 === 0) await new Promise((r) => setTimeout(r, 5));
  }
  return null;
};

module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = [];
  /* ---------- 1. the bank ---------- */
  const win = {}; new Function('window', fs.readFileSync(path.join(D, 'bank.js'), 'utf8'))(win); const B = win.ASTROBANK;
  const words = (t) => t.trim().split(/\s+/).length;
  const TRAP = { mul: (it) => [[it.a * it.b, 'times']], div: (it) => [[it.a + it.b, 'add'], [-it.ans, 'sign']], divNeg: (it) => [[it.a + it.b, 'add'], [-it.ans, 'sign']], pow: (it) => [[it.a + it.b, 'add']], zero: (it) => [[0, 'zero']],
    big: (it) => [[-it.ans, 'sign'], [it.ans + 1, 'count']], small: (it) => [[-it.ans, 'sign'], [it.ans - 1, 'count']], times: (it) => [[it.p * it.r, 'times']],
    out: (it) => [[+(it.c * Math.pow(10, -it.e)).toPrecision(9), 'sign'], [+(it.c * Math.pow(10, it.e + 1)).toPrecision(9), 'count']], howMany: (it) => [[it.a / it.b, 'power'], [(it.a / it.b) * Math.pow(10, it.p + it.s), 'add']] };
  let n = 0, nf = 0, front = 0; const pos = [0, 0, 0], kinds = new Set(), slips = new Set();
  for (let r = 0; r < 800; r++) for (const M of B.missions) {
    const d = B.deal(M.id), its = [d.model, d.together].concat(d.items, [B.again(d.items[0])]);
    if (d.items.length !== 5) bad.push(M.id + ': not five beacons');
    for (const it of its) { n++; kinds.add(it.k);
      if (!B.judge(it, it.ans).ok) bad.push('the right answer judged wrong: ' + (it.q || it.kind));
      const wr = it.input === 'pick' ? [0, 1, 2].filter((i) => i !== it.ans) : it.input === 'pow' ? [it.ans + 2, it.ans - 2, 0, 20].filter((v) => v !== it.ans) : [it.ans * 7, it.ans + 1, 0];
      for (const v of wr) { const j = B.judge(it, v); slips.add(j.slip); if (j.ok || !j.why || words(j.why) > 10 || !j.slip) bad.push(it.kind + ': miss line "' + (j.why || '') + '" for ' + v); }
      (TRAP[it.kind] ? TRAP[it.kind](it) : []).forEach(([v, slip]) => { if (v === it.ans) return; const j = B.judge(it, v); slips.add(j.slip); if (j.slip !== slip || words(j.why) > 10) bad.push(it.kind + ': ' + v + ' is named "' + j.slip + '", not "' + slip + '"'); });
      if (it.input === 'pick') { nf++; pos[it.ans]++; if (new Set(it.list.map((x) => x.k)).size !== 3) bad.push('two planets with the same power'); if (it.list.reduce((m, x, i) => (x.c > it.list[m].c ? i : m), 0) === it.ans) front++; }
      if (it.kind === 'out' && Math.abs(it.ans - it.c * Math.pow(10, it.e)) > 1e-9 * Math.abs(it.ans)) bad.push('out: the answer is not c x 10^e');
      if ((it.kind === 'big' || it.kind === 'small') && Math.abs(it.x - it.c * Math.pow(10, it.ans)) > 1e-9 * it.x) bad.push('sci: the number is not c x 10^power');
      if (it.kind === 'howMany' && Math.abs(it.ans - (it.a * Math.pow(10, it.p)) / (it.b * Math.pow(10, it.s))) > 1e-6) bad.push('howMany: the answer is not the ratio');
      if (it.input === 'pow' && (it.ans < -6 || it.ans > 12)) bad.push('a ring off the map: ' + it.ans);
      B.howTo(it).concat([B.shown(it), it.q || '']).forEach((t) => { if (!t || /NaN|undefined/.test(t)) bad.push('a broken line: ' + t); });
    } }
  if (pos.some((x) => x / nf > 0.4)) bad.push('the farthest planet sits in gates ' + pos.map((x) => Math.round(100 * x / nf) + '%').join('/'));
  if (front / nf > 1 / 3) bad.push('the farthest planet has the biggest front number in ' + Math.round(100 * front / nf) + '%');
  ['mul', 'div', 'divNeg', 'pow', 'zero', 'big', 'small', 'out', 'times', 'howMany', 'far'].forEach((k) => { if (!kinds.has(k)) bad.push('kind never dealt: ' + k); });
  [...new Set(bad)].slice(0, 12).forEach((b) => out.fails.push('Astro bank: ' + b));
  if (!bad.length) out.oks.push('Astro bank: ' + n + ' beacons in 11 kinds, all judged right; the lesson\'s mistakes named in 10 words or fewer (' + [...slips].join(', ') + '); no broken lines; gates ' + pos.map((x) => Math.round(100 * x / nf) + '%').join('/') + ', the biggest front number is the farthest in only ' + Math.round(100 * front / nf) + '%');
  if (!browser) return out;

  /* ---------- 2. the page ---------- */
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2as-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Astro: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.json': 'application/json' };
  const page = async (w, h, touch) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: !!touch, isMobile: !!touch }), errs = [];
    await ctx.route('**/*', (r) => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' });
        errs.push('missing file ' + u.pathname); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.GKIT_SPEED = 20; window.__astroManual = true; });
    const pg = await ctx.newPage(); pg.on('pageerror', (e) => errs.push(e.message));
    await pg.goto('http://v2.test/games/astro/index.html?skipopen=1'); await pg.waitForFunction(() => window.__astro && document.querySelector('#go'), null, { timeout: 90000 });
    await pg.evaluate(KEYS); await pg.evaluate(`window.__UNTIL = ${UNTIL.toString()}`);
    return { ctx, pg, errs };
  };
  const allErrs = [];
  try {
    const { ctx, pg, errs } = await page(1366, 768);
    const idle = await pg.evaluate(() => { const E = window.__astro; E.begin('all'); E.step(90); const s = E.state(); return { cents: window.STAGE.state().cents, first: s.first, misses: s.misses, log: s.log, model: s.cur && s.cur.model, gotit: !!document.querySelector('#gotit') }; });
    if (idle.cents !== 0 || idle.first !== 0 || idle.misses !== 0 || idle.log !== 0 || !idle.model || !idle.gotit) out.fails.push('Astro: idle 90 s ' + JSON.stringify(idle));
    else out.oks.push('Astro: idle 90 s earns nothing and passes nothing; the ship flies itself to the beacon, Watch me plays and waits for Got it');
    const pz = await pg.evaluate(() => { const E = window.__astro; document.querySelector('#gotit').click(); E.step(0.5); __k('ArrowRight'); E.step(0.5); __k('KeyP'); const x0 = E.ship.x; E.step(5); const x1 = E.ship.x, p = E.state().paused, box = !!document.querySelector('#pause'); __k('KeyP'); __k('ArrowRight', true); return { p, box, still: Math.abs(x1 - x0) < 0.5, after: E.state().paused }; });
    if (!pz.p || !pz.box || !pz.still || pz.after) out.fails.push('Astro: pause ' + JSON.stringify(pz)); else out.oks.push('Astro: P stops the ship and the timers; P again goes on');
    /* a power is the jump */
    const jp = await pg.evaluate(async () => { const E = window.__astro, res = {}; E.begin('belt');
      let s = await __UNTIL((c) => c.k === 'mul' || c.k === 'pow'); const c = s.cur, his = c.k === 'mul' ? c.a * c.b : c.a + c.b; __type(his); __k('Enter'); E.step(2); s = E.state();
      res.wrong = { ring: s.ring, his: Math.max(-6, Math.min(12, his)), seen: s.target.seen, ans: c.ans, label: true };
      const gm = document.querySelector('.gk-miss .gk-gotit'); if (gm) gm.click(); E.step(2); res.shown = { ring: E.state().ring, seen: E.state().target.seen };
      document.querySelector('#gotit') && document.querySelector('#gotit').click();
      s = await __UNTIL((c2) => c2.input === 'pow'); __type(s.cur.ans); __k('Enter'); E.step(2); res.right = { ring: E.state().ring, ans: s.cur.ans, seen: E.state().target.seen };
      return res; });
    const nr = (a, b) => Math.abs(a - b) < 0.05;
    if (!nr(jp.wrong.ring, jp.wrong.his) || jp.wrong.seen || !nr(jp.shown.ring, jp.wrong.ans) || !jp.shown.seen || !nr(jp.right.ring, jp.right.ans) || !jp.right.seen) out.fails.push('Astro: the jump ' + JSON.stringify(jp));
    else out.oks.push('Astro: a power is the jump: a wrong power (' + jp.wrong.his + ') lands the ship on the ring of 10^' + jp.wrong.his + ' with nothing there, the shown answer takes it to ring ' + jp.wrong.ans + '; a right power jumps straight to ring ' + jp.right.ans);
    /* the relay beam, the scanner and the gates */
    const bm = await pg.evaluate(async () => { const E = window.__astro, res = {};
      E.begin('relay'); let s = await __UNTIL((c) => c.kind === 'out'); const c = s.cur, his = c.ans * 10; __type(String(his)); __k('Enter'); E.step(2); s = E.state();
      res.out = { to: s.beam.to, want: Math.log10(his), ok: s.beam.ok, target: s.target.n, right: Math.log10(c.ans) };
      E.begin('run'); s = await __UNTIL((c2) => c2.kind === 'howMany'); __type(String(s.cur.ans)); __k('Enter'); E.step(2); const s2 = E.state();
      res.how = { to: s2.beam.to, from: s2.target.from, his: s.cur.ans, target: s2.target.n, ok: s2.beam.ok };
      E.begin('run'); s = await __UNTIL((c3) => c3.kind === 'far'); const want = s.cur.ans;
      for (let g = 0; g < 600 && E.state().chosen == null; g++) { const gp = E.gatePos(want), dx = gp.x - E.ship.x, dy = gp.y - E.ship.y; ['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].forEach((k) => __k(k, true));
        if (Math.abs(dx) > 6) __k(dx > 0 ? 'ArrowRight' : 'ArrowLeft'); if (Math.abs(dy) > 6) __k(dy > 0 ? 'ArrowDown' : 'ArrowUp'); E.step(0.05); }
      ['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].forEach((k) => __k(k, true)); res.gate = { chosen: E.state().chosen, want };
      return res; });
    if (Math.abs(bm.out.to - bm.out.want) > 1e-6 || bm.out.ok || Math.abs(bm.how.to - (bm.how.from + Math.log10(bm.how.his))) > 1e-6 || Math.abs(bm.how.to - bm.how.target) > 1e-6 || !bm.how.ok || bm.gate.chosen !== bm.gate.want) out.fails.push('Astro: beam, scanner, gates ' + JSON.stringify(bm));
    else out.oks.push('Astro: the relay beam stretches to exactly the ring of his number (10 times too big ends one ring past the satellite); "how many times as far" stretches the scanner from the moon base by log 10 of his number and reaches the planet; flying through a gate with the arrows chose gate ' + (bm.gate.chosen + 1));
    await pg.evaluate(() => { document.querySelectorAll('.gk-miss').forEach((x) => x.remove()); window.__astro.begin('all'); });
    const run = await pg.evaluate(BOT, { miss: { belt: 2, run: 3 } });
    const end = await pg.evaluate(() => ({ end: window.__astroEnd, st: window.STAGE.state(), rate: (window.STAGE.rates || {}).right, srate: (window.STAGE.rates || {}).streak, pay: !!document.querySelector('.gk-pay') }));
    const e = end.end || {}, pr = (e.log || []).filter((x) => x.practice);
    if (!run.payoff || !end.pay) out.fails.push('Astro: the robot did not reach the payoff ' + JSON.stringify(run).slice(0, 300));
    else if (run.missed.length !== 2 || e.misses !== 2 || run.gotit < 2) out.fails.push('Astro: the misses ' + JSON.stringify({ run, misses: e.misses }));
    else if (pr.length !== 2 || pr.some((x) => !x.ok) || pr.map((x) => x.m + ':' + x.kind).sort().join() !== run.missed.slice().sort().join()) out.fails.push('Astro: practice of the missed kinds ' + JSON.stringify(pr));
    else if (!(end.rate > 0) || end.st.cents !== e.first * end.rate + end.st.bonuses * end.srate) out.fails.push('Astro: pay ' + end.st.cents + ' is not ' + e.first + ' x ' + end.rate + ' + ' + end.st.bonuses + ' x ' + end.srate);
    else out.oks.push('Astro: the robot flew the whole mission with real keys: ' + run.swam + ' flights, ' + run.asked + ' beacons, 2 misses named (' + Object.keys(e.slips).join(', ') + '), both back as practice, unpaid; ' + e.places.length + ' places reached, ' + e.gems + ' crystals; ' + e.first + ' of 15 first try, ' + e.stars + ' stars; pay (preview) ' + end.st.cents + ' = ' + e.first + ' x ' + end.rate + (end.st.bonuses ? ' + ' + end.st.bonuses + ' ten-in-a-row bonus x ' + end.srate : ''));
    const hn = await pg.evaluate(async () => { const E = window.__astro; document.querySelectorAll('.gk-pay').forEach((x) => x.remove()); E.begin('belt'); let used = null, c0 = 0, c1 = null;
      for (let k = 0; k < 8 && !used; k++) { const s = await __UNTIL((c) => !c.coach); if (!s) break;
        if (s.hints) { c0 = window.STAGE.state().cents; __k('KeyH'); used = { helped: E.state().cur.helped, coach: (document.querySelector('#coach') || {}).textContent || '', ans: s.cur.ans }; __answer(s.cur, false); E.step(0.2); c1 = window.STAGE.state().cents; }
        else { __answer(s.cur, false); E.step(0.3); } }
      return { used, c0, c1 }; });
    if (!hn.used || !hn.used.helped || hn.c1 !== hn.c0 || hn.used.coach.length < 10 || /=/.test(hn.used.coach)) out.fails.push('Astro: scanner hint ' + JSON.stringify(hn));
    else out.oks.push('Astro: three first tries earn the scanner hint; it gives the rule only ("' + hn.used.coach.slice(3, 40).trim() + '") and that beacon is paid nothing');
    errs.forEach((x) => allErrs.push('1366: ' + x)); await ctx.close();
  } catch (err) { out.fails.push('Astro: crashed: ' + String(err && err.stack || err).slice(0, 400)); }
  try {
    const { ctx, pg, errs } = await page(390, 844, true);
    const ph = await pg.evaluate(async () => { const E = window.__astro, W = innerWidth, H = innerHeight, res = {};
      const onScreen = (q) => { const els = [...document.querySelectorAll(q)]; return els.length > 0 && els.every((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.left >= 0 && r.right <= W + 1 && r.top >= 0 && r.bottom <= H + 1; }); };
      E.begin('belt'); for (let g = 0; g < 100 && E.state().phase !== 'fly'; g++) { const go = document.querySelector('#gotit'); if (go) go.click(); E.step(0.2); }
      res.flyPad = onScreen('.as-pb');
      for (const [m, want, q] of [['belt', (c) => c.k === 'divNeg' || c.k === 'mul', '.as-q, .as-ans, .as-k'], ['relay', (c) => c.kind === 'out', '.as-q, .as-ans, .as-k'], ['run', (c) => c.kind === 'far', '.as-q, .as-pk, .as-pb'], ['run', (c) => c.kind === 'howMany', '.as-q, .as-k']]) {
        E.begin(m); const s = await __UNTIL(want); res[m + ':' + (s && s.cur.kind)] = { parts: !!s && onScreen(q), wide: document.documentElement.scrollWidth > W + 1 }; }
      return res; });
    const badp = Object.keys(ph).filter((k) => k !== 'flyPad' && (!ph[k].parts || ph[k].wide));
    if (!ph.flyPad || badp.length) out.fails.push('Astro phone: off the screen ' + JSON.stringify(ph));
    else out.oks.push('Astro phone (390x844, touch): the pad while flying; ' + (Object.keys(ph).length - 1) + ' kinds of beacon with the question and its keypad or gates on the screen, nothing wider');
    errs.forEach((x) => allErrs.push('390: ' + x)); await ctx.close();
  } catch (err) { out.fails.push('Astro phone: crashed: ' + String(err && err.stack || err).slice(0, 300)); }
  if (allErrs.length) out.fails.push('Astro: page errors or missing files: ' + [...new Set(allErrs)].slice(0, 6).join(' | '));
  else out.oks.push('Astro: no page errors and no missing files at 1366 and 390');
  try { fs.rmSync(dist, { recursive: true, force: true }); } catch (e) {}
  return out;
};
if (require.main === module) {
  (async () => { let browser = null; try { browser = await require('playwright').chromium.launch(); } catch (e) {}
    const r = await module.exports(browser); if (browser) await browser.close();
    r.oks.forEach((o) => console.log('OK  ' + o)); r.fails.forEach((f) => console.log(' F  ' + f)); console.log('FAILS ' + r.fails.length); console.log('OKS ' + r.oks.length); process.exit(r.fails.length ? 1 : 0); })();
}
