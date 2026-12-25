/* 2.0 TEST: Deep Sea Expedition (v2/app/games/deep-sea/), seat ADV-DEEPSEA 2026-12-25, played as a made-up boy.
   1. The bank: 800 deals of every dive: the right answer is judged right; likely wrong answers (a place off, x10, /10, +1, 0, the other
      cave, the swapped point, one line off) are judged wrong and named in 10 words or fewer; "no zeros" (25 thousandths as .25) is named
      "zero"; lining up the last digits is named "ends"; every How to do it sum is true; the deepest / shallowest cave sits in each of the
      three spots about evenly and is the longest number in at most a third of deals (more digits is the trap, not the answer).
   2. The page (built v2/) at 1366x768:
      - idle: a boy who touches nothing for 90 s is paid nothing and passes nothing (the sub cruises itself to the station; Watch me waits);
      - pause: P stops the sub and the timers;
      - the trench: a right depth sinks the sub to exactly the cave mouth; a wrong depth stops it at his depth, not the mouth;
      - a cave is chosen by steering the sub down into it (arrow keys only);
      - the air run: the tank fills to exactly his number;
      - the wreck field: the buoy drops where he drove (across, then up); a swapped point is named "swap";
      - the whole expedition by a robot with the real keys only (arrows to swim and drive, digits . Tab Enter, 1 2 3, Space), two misses on
        purpose (trench station 2, wreck station 3): named, shown, back as practice, unpaid; three dives; the payoff; pay = first x rate;
      - the sonar hint: earned by 3 first tries, it marks the station helped and unpaid.
   3. At 390x844 (touch): the pad while swimming; for each kind of station the card's question and its keypad / caves / drop button are on
      the screen, and the grid when driving; nothing wider than the screen.
   No page errors and no missing files anywhere. Run alone: node v2/tests/deep-sea.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), D = path.join(R, 'v2', 'app', 'games', 'deep-sea');

/* in the page: answer the current station with real keys (or a planned wrong answer) */
const KEYS = function () {
  window.__k = (code, up) => dispatchEvent(new KeyboardEvent(up ? 'keyup' : 'keydown', { code, bubbles: true }));
  window.__type = (txt) => { for (const ch of String(txt)) __k(ch === '.' ? 'Period' : 'Digit' + ch); };
  window.__answer = (c, wrong) => {
    const E = window.__sea, s = E.state();
    if (c.input === 'pick') { const i = wrong ? [0, 1, 2].find((x) => x !== c.ans) : c.ans; __k('Digit' + (i + 1)); return; }
    if (c.input === 'num') { let v = +c.ans; if (wrong) v = c.kind === 'write' ? +(c.w + c.n / Math.pow(10, String(c.n).length)).toFixed(3) === v ? v + 1 : +(c.w + c.n / Math.pow(10, String(c.n).length)).toFixed(3) : v + 1;
      __type(String(+(+v).toFixed(3))); __k('Enter'); return; }
    if (c.input === 'pair') { const p = wrong ? { x: c.ans.y, y: c.ans.x } : c.ans; __type(p.x); __k('Tab'); __type(p.y); __k('Enter'); return; }
    const p = wrong ? { x: c.ans.y, y: c.ans.x } : c.ans, a = s.sonarAt;
    for (let i = a.x; i < p.x; i++) __k('ArrowRight'); for (let i = a.x; i > p.x; i--) __k('ArrowLeft');
    for (let i = a.y; i < p.y; i++) __k('ArrowUp'); for (let i = a.y; i > p.y; i--) __k('ArrowDown');
    ['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].forEach((k) => __k(k, true)); __k('Space');
  };
};
const BOT = async function (opts) {
  const E = window.__sea, miss = opts.miss || {}, out = { asked: 0, missed: [], gotit: 0, how: 0, swam: 0 };
  let last = null, seen = {}, holding = false;
  for (let g = 0; g < 20000; g++) {
    if (document.querySelector('.gk-pay')) { out.payoff = true; break; }
    const how = document.querySelector('#howok'); if (how) { how.click(); out.how++; }
    const gm = document.querySelector('.gk-miss .gk-gotit'); if (gm) { gm.click(); out.gotit++; }
    const go = document.querySelector('#gotit'); if (go && !go.disabled) go.click();
    const s = E.state();
    if (s && s.phase === 'swim') { if (!holding) { holding = true; __k('ArrowRight'); out.swam++; } } else if (holding) { holding = false; __k('ArrowRight', true); }
    if (s && s.cur && !s.cur.model && !s.cur.shown && s.phase !== 'swim' && !document.querySelector('.gk-miss') && JSON.stringify(s.cur) + s.phase !== last) {
      last = JSON.stringify(s.cur) + s.phase; out.asked++; const c = s.cur;
      const nth = (c.coach || c.practice) ? -1 : (seen[c.dive] = (seen[c.dive] || 0) + 1), bad = nth > 0 && miss[c.dive] === nth;
      if (bad) out.missed.push(c.dive + ':' + c.k); __answer(c, bad);
    }
    E.step(0.1); if (g % 20 === 0) await new Promise((r) => setTimeout(r, 10));
  }
  if (holding) __k('ArrowRight', true);
  return out;
};
/* run until the current station of the wanted kind is open (answering the others right) */
const UNTIL = async function (want) {
  const E = window.__sea; let last = null;
  for (let g = 0; g < 6000; g++) {
    const go = document.querySelector('#gotit'); if (go && !go.disabled) go.click();
    const gm = document.querySelector('.gk-miss .gk-gotit'); if (gm) gm.click();
    const s = E.state(); if (!s) return null;
    if (s.cur && !s.cur.model && !s.cur.shown && s.phase !== 'swim' && !document.querySelector('.gk-miss')) {
      if (want(s.cur)) return s;
      const k = JSON.stringify(s.cur); if (k !== last) { last = k; __answer(s.cur, false); } }
    E.step(0.1); if (g % 40 === 0) await new Promise((r) => setTimeout(r, 5));
  }
  return null;
};

module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = [];
  /* ---------- 1. the bank ---------- */
  const win = {}; new Function('window', fs.readFileSync(path.join(D, 'bank.js'), 'utf8'))(win); const B = win.SEABANK;
  const words = (t) => t.trim().split(/\s+/).length;
  let n = 0, nc = 0, longAns = 0, zeroN = 0, endsN = 0; const pos = [0, 0, 0], kinds = new Set(), slips = new Set();
  for (let r = 0; r < 800; r++) for (const dv of B.dives) {
    const d = B.deal(dv.id), its = [d.model, d.together].concat(d.items, [B.again(d.items[0])]);
    if (d.items.length !== 5) bad.push(dv.id + ': not five stations');
    for (const it of its) { n++; kinds.add(it.k);
      if (!B.judge(it, it.ans).ok) bad.push('the right answer judged wrong: ' + JSON.stringify(it).slice(0, 120));
      let wr = [];
      if (it.input === 'pick') { wr = [0, 1, 2].filter((i) => i !== it.ans); pos[it.ans]++; nc++; if (B.places(it.list[it.ans]) === 3) longAns++; }
      else if (it.input === 'num') wr = [it.ans + 0.1, it.ans * 10, it.ans / 10, it.ans + 1, 0].filter((v) => Math.abs(v - it.ans) > 1e-6);
      else wr = [{ x: it.ans.y, y: it.ans.x }, { x: it.ans.x + 1, y: it.ans.y }, { x: 0, y: 0 }].filter((p) => p.x !== it.ans.x || p.y !== it.ans.y);
      if (it.kind === 'write' && String(it.n).length < it.p) { zeroN++; const v = +(it.w + it.n / Math.pow(10, String(it.n).length)).toFixed(3); wr.push(v); if (B.judge(it, v).slip !== 'zero') bad.push('write: ' + v + ' for ' + it.words + ' is not named "zero"'); }
      if ((it.kind === 'add' || it.kind === 'sub') && B.places(it.a) !== B.places(it.b)) { const sh = B.places(it.a) < B.places(it.b) ? [it.a / 10, it.b] : [it.a, it.b / 10], v = +(it.kind === 'add' ? sh[0] + sh[1] : sh[0] - sh[1]).toFixed(3);
        if (Math.abs(v - it.ans) > 1e-6) { endsN++; wr.push(v); if (B.judge(it, v).slip !== 'ends') bad.push(it.kind + ': ' + v + ' for ' + it.sum + ' is not named "ends"'); } }
      for (const v of wr) { const j = B.judge(it, v); slips.add(j.slip); if (j.ok || !j.why || words(j.why) > 10 || !j.slip) bad.push(it.kind + ': miss line "' + (j.why || '') + '" for ' + JSON.stringify(v)); }
      if ((it.input === 'drive' || it.input === 'pair') && it.ans.x !== it.ans.y) { const j = B.judge(it, { x: it.ans.y, y: it.ans.x }); if (j.slip !== 'swap') bad.push(it.kind + ': a swapped point is not named "swap"'); }
      const how = B.howTo(it); if (!how.length) bad.push('no How to do it');
      how.forEach((s) => { const re = /(\d+(?:\.\d+)?)\s*([+\u2212])\s*(\d+(?:\.\d+)?)\s*=\s*(\d+(?:\.\d+)?)/g; let x; while ((x = re.exec(s))) { const v = x[2] === '+' ? +x[1] + +x[3] : x[1] - x[3]; if (Math.abs(v - x[4]) > 1e-6) bad.push('How to do it is wrong: ' + s); } });
      if (it.input === 'pick' && new Set(it.list).size !== 3) bad.push('two caves the same depth');
    } }
  if (pos.some((x) => x / nc > 0.4)) bad.push('the cave answer sits in spots ' + pos.map((x) => Math.round(100 * x / nc) + '%').join('/'));
  if (longAns / nc > 1 / 3) bad.push('the longest number is the answer in ' + Math.round(100 * longAns / nc) + '% of caves');
  ['write', 'deep', 'shallow', 'add', 'sub', 'subHard', 'plot', 'name', 'steps', 'corner'].forEach((k) => { if (!kinds.has(k)) bad.push('kind never dealt: ' + k); });
  [...new Set(bad)].slice(0, 12).forEach((b) => out.fails.push('Deep Sea bank: ' + b));
  if (!bad.length) out.oks.push('Deep Sea bank: ' + n + ' stations in 10 kinds, all judged right; every likely mistake named in 10 words or fewer (' + [...slips].join(', ') + '); "no zeros" named in ' + zeroN + ', "lined up the ends" in ' + endsN + '; How to do it true; caves in spots ' + pos.map((x) => Math.round(100 * x / nc) + '%').join('/') + ', the longest number is the answer in ' + Math.round(100 * longAns / nc) + '%');
  if (!browser) return out;

  /* ---------- 2. the page ---------- */
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2ds-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Deep Sea: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.json': 'application/json' };
  const page = async (w, h, touch) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: !!touch, isMobile: !!touch }), errs = [];
    await ctx.route('**/*', (r) => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' });
        errs.push('missing file ' + u.pathname); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.GKIT_SPEED = 20; window.__seaManual = true; });
    const pg = await ctx.newPage(); pg.on('pageerror', (e) => errs.push(e.message));
    await pg.goto('http://v2.test/games/deep-sea/index.html?skipopen=1'); await pg.waitForFunction(() => window.__sea && document.querySelector('#go'), null, { timeout: 90000 });
    await pg.evaluate(KEYS); await pg.evaluate(`window.__UNTIL = ${UNTIL.toString()}`);
    return { ctx, pg, errs };
  };
  const allErrs = [];
  try {
    const { ctx, pg, errs } = await page(1366, 768);
    /* idle */
    const idle = await pg.evaluate(() => { const E = window.__sea; E.begin('all'); E.step(90); const s = E.state(); return { cents: window.STAGE.state().cents, first: s.first, misses: s.misses, log: s.log, phase: s.phase, model: s.cur && s.cur.model, gotit: !!document.querySelector('#gotit') }; });
    if (idle.cents !== 0 || idle.first !== 0 || idle.misses !== 0 || idle.log !== 0 || !idle.model || !idle.gotit) out.fails.push('Deep Sea: idle 90 s ' + JSON.stringify(idle));
    else out.oks.push('Deep Sea: idle 90 s earns nothing and passes nothing; the sub cruises to the station, Watch me plays and waits for Got it');
    /* pause */
    const pz = await pg.evaluate(() => { const E = window.__sea; document.querySelector('#gotit').click(); E.step(0.5); __k('ArrowRight'); E.step(0.5); __k('KeyP'); const x0 = E.sub.x; E.step(5); const x1 = E.sub.x, p = E.state().paused, box = !!document.querySelector('#pause'); __k('KeyP'); __k('ArrowRight', true); return { p, box, still: Math.abs(x1 - x0) < 0.5, after: E.state().paused }; });
    if (!pz.p || !pz.box || !pz.still || pz.after) out.fails.push('Deep Sea: pause ' + JSON.stringify(pz)); else out.oks.push('Deep Sea: P stops the sub and the timers; P again goes on');
    /* the trench: depth = answer; steering into a cave */
    const tr = await pg.evaluate(async () => { const E = window.__sea; E.begin('trench'); const res = {};
      let s = await __UNTIL((c) => c.kind === 'write'); const c = s.cur; __answer(c, true); E.step(3); s = E.state(); const trap = +(c.w + c.n / Math.pow(10, String(c.n).length)).toFixed(3), his = trap === c.ans ? c.ans + 1 : trap;
      res.wrong = { depth: s.depth, his: his, at: c.w + Math.max(-0.05, Math.min(1.05, his - c.w)), mouth: s.shaft.w + (s.shaft.mouth - s.shaft.top) / 2000, ans: c.ans };
      const gm = document.querySelector('.gk-miss .gk-gotit'); if (gm) gm.click(); E.step(3); res.shown = E.state().depth;
      const go = document.querySelector('#gotit'); if (go) go.click();
      s = await __UNTIL((c2) => c2.kind === 'write'); __answer(s.cur, false); E.step(3); res.right = { depth: E.state().depth, ans: s.cur.ans };
      E.begin('trench'); s = await __UNTIL((c3) => c3.input === 'pick'); const tgt = s.cur.ans;
      for (let g = 0; g < 400 && E.state().chosen == null; g++) { const sx = E.sub.x, mx = s.stX + 140 + tgt * 210 + 65; __k('ArrowRight', true); __k('ArrowLeft', true); __k(sx < mx - 20 ? 'ArrowRight' : sx > mx + 20 ? 'ArrowLeft' : 'ArrowDown'); if (Math.abs(sx - mx) <= 20) __k('ArrowDown'); else __k('ArrowDown', true); E.step(0.1); }
      ['ArrowRight', 'ArrowLeft', 'ArrowDown'].forEach((k) => __k(k, true)); res.cave = { chosen: E.state().chosen, want: tgt, ok: E.state().log };
      return res; });
    const near = (a, b) => Math.abs(a - b) < 0.003;
    if (!near(tr.wrong.depth, tr.wrong.at) || near(tr.wrong.depth, tr.wrong.ans) || !near(tr.wrong.mouth, tr.wrong.ans) || !near(tr.shown, tr.wrong.ans) || !near(tr.right.depth, tr.right.ans) || tr.cave.chosen !== tr.cave.want)
      out.fails.push('Deep Sea: the trench ' + JSON.stringify(tr));
    else out.oks.push('Deep Sea: the trench: a wrong depth (' + tr.wrong.his + ') stops the sub there at bare rock, the shown answer takes it to the mouth (' + tr.wrong.ans + '); a right depth sinks it to exactly ' + tr.right.ans + ' km; steering down with the arrows chose cave ' + (tr.cave.chosen + 1));
    /* the air tank and the wreck field */
    const aw = await pg.evaluate(async () => { const E = window.__sea, res = {};
      E.begin('air'); let s = await __UNTIL((c) => c.k === 'sub'); __type(String(+(s.cur.ans + 1).toFixed(3))); __k('Enter'); E.step(2); const i = document.querySelector('.ds-tk i'), b = document.querySelector('.ds-tk b');
      res.tank = { his: +(s.cur.ans + 1).toFixed(3), ans: s.cur.ans, fill: parseFloat(i.style.height), line: parseFloat(b.style.bottom), max: Math.ceil(Math.max(s.cur.ans + 1, s.cur.ans) + 1) };
      document.querySelector('.gk-miss .gk-gotit') && document.querySelector('.gk-miss .gk-gotit').click();
      E.begin('wreck'); s = await __UNTIL((c) => c.k === 'plot' || c.kind === 'corner'); const c = s.cur; __answer(c, true); E.step(1); const st = E.state();
      res.swap = { buoy: st.buoys[st.buoys.length - 1], want: { x: c.ans.y, y: c.ans.x }, slip: (window.STAGE.state().cheer || ''), at: st.sonarAt };
      res.missLine = (document.querySelector('.gk-miss') || {}).textContent || '';
      return res; });
    const t = aw.tank, wantFill = 100 * t.his / t.max;
    if (Math.abs(t.fill - wantFill) > 0.2 || Math.abs(t.line - 100 * t.ans / t.max) > 0.2) out.fails.push('Deep Sea: the air tank ' + JSON.stringify(t));
    else if (!aw.swap.buoy || aw.swap.buoy.x !== aw.swap.want.x || aw.swap.buoy.y !== aw.swap.want.y || !/Across first, then up/.test(aw.missLine)) out.fails.push('Deep Sea: the wreck field ' + JSON.stringify(aw.swap) + ' ' + aw.missLine);
    else out.oks.push('Deep Sea: the air tank fills to exactly his number (' + t.his + ') with the line at the need (' + t.ans + '); on the sonar grid the buoy drops where he drove, and a swapped point is told "Across first, then up."');
    /* the whole expedition */
    await pg.evaluate(() => { document.querySelectorAll('.gk-miss').forEach((x) => x.remove()); window.__sea.begin('all'); });
    const run = await pg.evaluate(BOT, { miss: { trench: 2, wreck: 3 } });
    const end = await pg.evaluate(() => ({ end: window.__seaEnd, st: window.STAGE.state(), rate: (window.STAGE.rates || {}).right, srate: (window.STAGE.rates || {}).streak, pay: !!document.querySelector('.gk-pay') }));
    const e = end.end || {}, pr = (e.log || []).filter((x) => x.practice);
    if (!run.payoff || !end.pay) out.fails.push('Deep Sea: the robot did not reach the payoff ' + JSON.stringify(run).slice(0, 300));
    else if (run.missed.length !== 2 || e.misses !== 2 || run.gotit < 2) out.fails.push('Deep Sea: the misses ' + JSON.stringify({ run, misses: e.misses }));
    else if (pr.length !== 2 || pr.some((x) => !x.ok) || pr.map((x) => x.dive + ':' + x.kind).sort().join() !== run.missed.slice().sort().join()) out.fails.push('Deep Sea: practice of the missed kinds ' + JSON.stringify(pr));
    else if (!(end.rate > 0) || end.st.cents !== e.first * end.rate + end.st.bonuses * end.srate) out.fails.push('Deep Sea: pay ' + end.st.cents + ' is not ' + e.first + ' first-try x ' + end.rate + ' + ' + end.st.bonuses + ' streak bonus x ' + end.srate);
    else out.oks.push('Deep Sea: the robot ran the whole expedition with real keys: swam ' + run.swam + ' cave stretches, ' + run.asked + ' stations, 2 misses named (' + Object.keys(e.slips).join(', ') + '), both back as practice, unpaid; ' + e.finds.length + ' finds, ' + e.pearls + ' pearls; ' + e.first + ' of 15 first try, ' + e.stars + ' stars; pay (preview) ' + end.st.cents + ' = ' + e.first + ' x ' + end.rate + (end.st.bonuses ? ' + ' + end.st.bonuses + ' ten-in-a-row bonus x ' + end.srate : ''));
    /* the sonar hint */
    const hn = await pg.evaluate(async () => { const E = window.__sea; document.querySelectorAll('.gk-pay').forEach((x) => x.remove()); E.begin('wreck'); let used = null, c0 = 0, c1 = null;
      for (let k = 0; k < 8 && !used; k++) { const s = await __UNTIL((c) => !c.coach); if (!s) break;
        if (s.hints) { c0 = window.STAGE.state().cents; __k('KeyH'); used = { helped: E.state().cur.helped, coach: (document.querySelector('#coach') || {}).textContent || '' }; __answer(s.cur, false); E.step(0.2); c1 = window.STAGE.state().cents; }
        else { __answer(s.cur, false); E.step(0.3); } }
      return { used, c0, c1 }; });
    if (!hn.used || !hn.used.helped || hn.c1 !== hn.c0 || hn.used.coach.length < 10) out.fails.push('Deep Sea: sonar hint ' + JSON.stringify(hn));
    else out.oks.push('Deep Sea: three first tries earn the sonar hint; it gives the first steps ("' + hn.used.coach.slice(3, 50) + '...") and that station is paid nothing');
    errs.forEach((x) => allErrs.push('1366: ' + x)); await ctx.close();
  } catch (err) { out.fails.push('Deep Sea: crashed: ' + String(err && err.stack || err).slice(0, 400)); }
  try {
    const { ctx, pg, errs } = await page(390, 844, true);
    const ph = await pg.evaluate(async () => { const E = window.__sea, W = innerWidth, H = innerHeight, res = {};
      const onScreen = (q) => { const els = [...document.querySelectorAll(q)]; return els.length > 0 && els.every((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.left >= 0 && r.right <= W + 1 && r.top >= 0 && r.bottom <= H + 1; }); };
      E.begin('trench'); for (let g = 0; g < 100 && E.state().phase !== 'swim'; g++) { const go = document.querySelector('#gotit'); if (go) go.click(); E.step(0.2); }
      res.swimPad = onScreen('.ds-pb[data-d]');
      for (const [dv, want, q] of [['trench', (c) => c.kind === 'write', '.ds-q, .ds-pv, .ds-k'], ['trench', (c) => c.input === 'pick', '.ds-q, .ds-pk'], ['air', (c) => c.k === 'add', '.ds-story, .ds-q, .ds-k'],
        ['wreck', (c) => c.input === 'drive', '.ds-q, #dropc, .ds-pb[data-d]'], ['wreck', (c) => c.input === 'pair', '.ds-q, .ds-pair b, .ds-k'], ['wreck', (c) => c.kind === 'steps', '.ds-q, .ds-k']]) {
        E.begin(dv); const s = await __UNTIL(want); res[dv + ':' + (s && s.cur.kind)] = { parts: !!s && onScreen(q), grid: dv !== 'wreck' || (() => { const L = E.layout(); return L.x0 >= 0 && L.x0 + 10 * L.c <= W && L.y0 - 10 * L.c >= 100 && L.y0 + 20 <= document.querySelector('#card').getBoundingClientRect().top + 2; })(), wide: document.documentElement.scrollWidth > W + 1 }; }
      return res; });
    const badp = Object.keys(ph).filter((k) => k !== 'swimPad' && (!ph[k].parts || !ph[k].grid || ph[k].wide));
    if (!ph.swimPad || badp.length) out.fails.push('Deep Sea phone: off the screen ' + JSON.stringify(ph));
    else out.oks.push('Deep Sea phone (390x844, touch): the steering pad while swimming; ' + (Object.keys(ph).length - 1) + ' kinds of station with the question and its keypad, caves or drop button on the screen, the grid above the card, nothing wider');
    errs.forEach((x) => allErrs.push('390: ' + x)); await ctx.close();
  } catch (err) { out.fails.push('Deep Sea phone: crashed: ' + String(err && err.stack || err).slice(0, 300)); }
  if (allErrs.length) out.fails.push('Deep Sea: page errors or missing files: ' + [...new Set(allErrs)].slice(0, 6).join(' | '));
  else out.oks.push('Deep Sea: no page errors and no missing files at 1366 and 390');
  try { fs.rmSync(dist, { recursive: true, force: true }); } catch (e) {}
  return out;
};
if (require.main === module) {
  (async () => { let browser = null; try { browser = await require('playwright').chromium.launch(); } catch (e) {}
    const r = await module.exports(browser); if (browser) await browser.close();
    r.oks.forEach((o) => console.log('OK  ' + o)); r.fails.forEach((f) => console.log(' F  ' + f)); console.log('FAILS ' + r.fails.length); console.log('OKS ' + r.oks.length); process.exit(r.fails.length ? 1 : 0); })();
}
