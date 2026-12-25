/* 2.0 TEST: The Escape Lab (v2/app/games/escape/), seat ADV-ESCAPE 2026-12-25, played as a made-up boy.
   1. The bank: 600 runs of every room: the right answer is judged right; for commas, every comma placement he could make (every subset of the
      gaps, up to 512) that is not right is judged wrong, with its mistake named in 10 words or fewer and the gap to look at; for apostrophes,
      both wrong keys are named; for titles, every single word flipped is named and points at that word; never the same lock twice in a room;
      every room deals all its kinds; the comma room's optional comma before "and" is accepted both ways (the lesson's own rule).
   2. The page (built v2/) at 1366x768:
      - idle: a boy who touches nothing for 90 s is paid nothing and passes nothing (Watch me plays and waits for Got it);
      - pause: P stops the timers, P again goes on;
      - the whole lab played by a robot with the real keys only (arrows and Space for commas and capitals, Enter to try, 1 2 3 for keys),
        two misses on purpose (the second comma lock, the third door): both named, the wrong gap or word glows, the right answer shown, a
        fresh lock of that kind comes back as practice, unpaid; three keys earned; the payoff; pay (preview) = the rate per first-try right;
      - the magnifier: earned by 3 first tries, it marks the lock helped, and that lock is unpaid.
   3. At 390x844 (touch): the plate with every gap, the keys and the code panel are on the screen and nothing is wider than the screen.
   No page errors and no missing files anywhere. Run alone: node v2/tests/escape.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), D = path.join(R, 'v2', 'app', 'games', 'escape');

const BOT = async function (opts) {
  const E = window.__escape, miss = opts.miss || {}, out = { asked: 0, missed: [], gotit: 0, glow: 0, wrongword: 0, how: 0 };
  const tap = (code) => { dispatchEvent(new KeyboardEvent('keydown', { code, bubbles: true })); dispatchEvent(new KeyboardEvent('keyup', { code, bubbles: true })); };
  let last = null, seen = { comma: 0, apos: 0, title: 0 };
  for (let g = 0; g < 6000; g++) {
    if (document.querySelector('.gk-pay')) { out.payoff = true; break; }
    const how = document.querySelector('#howok'); if (how) { how.click(); out.how++; }
    const gm = document.querySelector('.gk-miss .gk-gotit'); if (gm) { if (document.querySelector('.ex-badspot')) out.glow++; if (document.querySelector('.ex-wrongword') && document.querySelector('.ex-rightword')) out.wrongword++; gm.click(); out.gotit++; }
    const go = document.querySelector('#gotit'); if (go && !go.disabled) go.click();
    const s = E.state();
    if (s && s.cur && !s.cur.model && !s.cur.shown && !document.querySelector('.gk-miss') && JSON.stringify(s.cur) !== last) {
      last = JSON.stringify(s.cur); out.asked++; const c = s.cur;
      const nth = (c.coach || c.practice) ? -1 : ++seen[c.room], bad = nth > 0 && miss[c.room] === nth;
      if (c.room === 'apos') {
        const want = bad ? c.keyOrder.find((k) => k !== c.ans) : c.ans; if (bad) out.missed.push(c.room + ':' + c.k);
        tap('Digit' + (c.keyOrder.indexOf(want) + 1));
      } else {
        let on = c.room === 'comma' ? c.need.slice() : c.ans.map((x, i) => (x ? i : -1)).filter((i) => i >= 0);
        if (bad) { out.missed.push(c.room + ':' + c.k);
          /* the planned mistake: drop a needed comma; a "doer" lock needs none, so put one where it does not belong (REV-ADV-ESCAPE MUST-T1) */
          if (c.room === 'comma' && !on.length) { const okk = c.ok || []; let gx = 0; while (okk.indexOf(gx) >= 0) gx++; on = [gx]; } else on = on.slice(1); }
        const n = c.room === 'comma' ? c.words.length - 1 : c.words.length;
        for (let i = 0; i < n; i++) { if (on.indexOf(i) >= 0) tap('Space'); tap('ArrowRight'); }
        tap('Enter');
      }
    }
    E.step(0.25); if (g % 10 === 0) await new Promise((r) => setTimeout(r, 15));
  }
  return out;
};

module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = [];
  /* ---------- 1. the bank ---------- */
  const win = {}; new Function('window', fs.readFileSync(path.join(D, 'bank.js'), 'utf8'))(win); const B = win.CITYBANK || win.ESCBANK;
  const words = (t) => t.trim().split(/\s+/).length;
  const named = (j, where) => { if (j.ok) bad.push(where + ': a wrong answer judged right'); else if (!j.why || words(j.why) > 10 || !j.slip) bad.push(where + ': miss line "' + (j.why || '') + '"'); };
  let n = 0, tried = 0; const kinds = {}, slips = new Set();
  for (let r = 0; r < 600; r++) for (const M of B.rooms) {
    const d = B.deal(M.id), its = [d.model, d.together].concat(d.items); kinds[M.id] = kinds[M.id] || new Set();
    if (d.items.length !== 5) bad.push(M.id + ': not five locks');
    const sig = its.map((it) => JSON.stringify(it.words || [it.base, it.after])); if (new Set(sig).size !== sig.length) bad.push(M.id + ': the same lock twice in a room');
    for (const it of its.concat([B.again(d.items[0])])) { n++; kinds[M.id].add(it.k);
      if (it.room === 'comma') {
        const g = it.words.length - 1, right = (set) => B.judge(it, set).ok;
        if (!right(it.need.slice())) bad.push('comma: the right commas judged wrong: ' + it.words.join(' '));
        (it.ok || []).forEach((o) => { if (!right(it.need.concat([o]))) bad.push('comma: the optional comma is refused: ' + it.words.join(' ')); });
        for (let m = 0; m < (1 << g); m++) { const set = []; for (let i = 0; i < g; i++) if (m & (1 << i)) set.push(i);
          const want = it.need.every((x) => set.indexOf(x) >= 0) && set.every((x) => it.need.indexOf(x) >= 0 || (it.ok || []).indexOf(x) >= 0);
          const j = B.judge(it, set); tried++;
          if (!!j.ok !== want) { bad.push('comma: ' + JSON.stringify(set) + ' judged ' + (j.ok ? 'right' : 'wrong') + ' in ' + it.words.join(' ')); continue; }
          if (!j.ok) { named(j, 'comma ' + it.rule); slips.add(j.slip); if (!(j.at >= 0 && j.at < g)) bad.push('comma: no gap to point at'); } }
      } else if (it.room === 'apos') {
        if (!B.judge(it, it.ans).ok) bad.push('apos: the right key judged wrong: ' + it.word);
        B.KEYS.filter((k) => k !== it.ans).forEach((k) => { const j = B.judge(it, k); tried++; named(j, 'apos ' + it.kind); slips.add(j.slip); });
        if (!/\(/.test(it.hint)) bad.push('apos: no owner hint');
      } else {
        if (!B.judge(it, it.ans.slice()).ok) bad.push('title: the right capitals judged wrong: ' + it.right);
        if (it.right.split(' ').map((w, i) => (w[0] === w[0].toUpperCase()) === it.ans[i]).some((x) => !x)) bad.push('title: the shown title does not match: ' + it.right);
        if (it.ans[0] !== true || it.ans[it.ans.length - 1] !== true) bad.push('title: first or last word not capital: ' + it.right);
        it.ans.forEach((v, i) => { const a = it.ans.slice(); a[i] = !v; const j = B.judge(it, a); tried++; named(j, 'title ' + it.words[i]); slips.add(j.slip); if (j.at !== i) bad.push('title: points at word ' + j.at + ' not ' + i); });
      }
      if (!B.howTo(it).length || B.howTo(it).some((s) => !s)) bad.push(it.room + ': no How to do it');
      if (!B.shown(it)) bad.push(it.room + ': no answer to show');
    } }
  const need = { comma: ['open', 'nameStart', 'nameEnd', 'list', 'doer', 'big'], apos: ['one', 'many', 'irr', 'none'], title: ['title', 'long'] };
  Object.keys(need).forEach((r) => need[r].forEach((k) => { if (!kinds[r] || !kinds[r].has(k)) bad.push(r + ': kind never dealt: ' + k); }));
  [...new Set(bad)].slice(0, 12).forEach((b) => out.fails.push('Escape Lab bank: ' + b));
  if (!bad.length) out.oks.push('Escape Lab bank: ' + n + ' locks, ' + tried + ' wrong answers tried (every comma placement), all judged right, every mistake named in 10 words or fewer and pointed at; mistakes named: ' + [...slips].join(', '));
  if (!browser) return out;

  /* ---------- 2. the page ---------- */
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2ex-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Escape Lab: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.json': 'application/json' };
  const page = async (w, h, touch) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: !!touch, isMobile: !!touch }), errs = [];
    await ctx.route('**/*', (r) => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' });
        errs.push('missing file ' + u.pathname); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.GKIT_SPEED = 20; window.__exManual = true; });
    const pg = await ctx.newPage(); pg.on('pageerror', (e) => errs.push(e.message));
    await pg.goto('http://v2.test/games/escape/index.html?skipopen=1'); await pg.waitForFunction(() => window.__escape && document.querySelector('#go'), null, { timeout: 90000 });
    return { ctx, pg, errs };
  };
  const allErrs = [];
  try {
    const { ctx, pg, errs } = await page(1366, 768);
    /* idle */
    const idle = await pg.evaluate(() => { const E = window.__escape; E.begin('all'); E.step(90); const s = E.state(); return { cents: window.STAGE.state().cents, first: s.first, misses: s.misses, log: s.log, model: s.cur && s.cur.model, gotit: !!document.querySelector('#gotit') }; });
    if (idle.cents !== 0 || idle.first !== 0 || idle.misses !== 0 || idle.log !== 0 || !idle.model || !idle.gotit) out.fails.push('Escape Lab: idle 90 s ' + JSON.stringify(idle));
    else out.oks.push('Escape Lab: idle 90 s earns nothing and passes nothing; Watch me plays and then waits for Got it');
    /* pause */
    const pz = await pg.evaluate(() => { const E = window.__escape; document.querySelector('#gotit').click(); dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyP' })); const a = E.state(); E.step(10); const b = E.state();
      const box = !!document.querySelector('#pause'); dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyP' })); return { p: a.paused && b.paused, box, same: JSON.stringify(a.cur) === JSON.stringify(b.cur), after: E.state().paused }; });
    if (!pz.p || !pz.box || !pz.same || pz.after) out.fails.push('Escape Lab: pause ' + JSON.stringify(pz)); else out.oks.push('Escape Lab: P pauses (the lock waits, the timers stop), P again goes on');
    /* the whole lab */
    await pg.evaluate(() => { window.__escape.begin('all'); });
    const run = await pg.evaluate(BOT, { miss: { comma: 2, apos: 3 } });
    const end = await pg.evaluate(() => ({ end: window.__exEnd, st: window.STAGE.state(), rate: (window.STAGE.rates || {}).right, pay: !!document.querySelector('.gk-pay'), keys: (window.__escape.state() || {}).keys }));
    const e = end.end || {}, pr = (e.log || []).filter((x) => x.practice);
    if (!run.payoff || !end.pay) out.fails.push('Escape Lab: the robot did not reach the payoff ' + JSON.stringify(run).slice(0, 300));
    else if (run.missed.length !== 2 || e.misses !== 2 || run.gotit < 2 || run.glow < 1 || run.wrongword < 1) out.fails.push('Escape Lab: the misses ' + JSON.stringify({ run, misses: e.misses }));
    else if (pr.length !== 2 || pr.some((x) => !x.ok) || pr.map((x) => x.room + ':' + x.kind).sort().join() !== run.missed.slice().sort().join()) out.fails.push('Escape Lab: practice of the missed kinds ' + JSON.stringify(pr));
    else if ((end.keys || []).length !== 3) out.fails.push('Escape Lab: keys ' + JSON.stringify(end.keys));
    else if (!(end.rate > 0) || end.st.cents !== (e.first - e.helped * 0) * end.rate) out.fails.push('Escape Lab: pay ' + end.st.cents + ' is not ' + e.first + ' first-try x ' + end.rate);
    else out.oks.push('Escape Lab: the robot escaped the whole lab with real keys: ' + run.asked + ' locks, 2 misses named (' + Object.keys(e.slips).join(', ') + '; the wrong gap glowed, the wrong spelling showed), both back as practice, unpaid; 3 keys; ' + e.first + ' of 15 first try, ' + e.stars + ' stars; pay (preview) ' + end.st.cents + ' = ' + e.first + ' x ' + end.rate);
    /* the magnifier: earned by 3 first tries, marks the lock helped and unpaid */
    const mg = await pg.evaluate(async () => { const E = window.__escape; document.querySelectorAll('.gk-pay').forEach((x) => x.remove()); E.begin('title'); let c0 = 0, used = null;
      for (let g = 0; g < 3000; g++) { const go = document.querySelector('#gotit'); if (go && !go.disabled) go.click(); const s = E.state(); if (document.querySelector('.gk-pay')) break;
        if (s && s.cur && !s.cur.model && !s.cur.shown && !document.querySelector('.gk-miss')) {
          if (s.lenses && !used && !s.cur.coach) { c0 = window.STAGE.state().cents; dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyM' })); used = { lensed: E.state().cur.lensed, coach: (document.querySelector('#coach') || {}).textContent || '' }; }
          const ans = s.cur.ans; document.querySelectorAll('.ex-sw').forEach((b, i) => { if (ans[i] !== b.classList.contains('on')) b.click(); }); document.querySelector('#send').click();
          if (used && used.c1 == null) { used.c1 = window.STAGE.state().cents; } }
        E.step(0.25); }
      return { used, c0 }; });
    if (!mg.used || !mg.used.lensed || mg.used.c1 !== mg.c0 || !/capital|Small words/i.test(mg.used.coach)) out.fails.push('Escape Lab: magnifier ' + JSON.stringify(mg));
    else out.oks.push('Escape Lab: three first tries earn the magnifier; it points at the rule ("' + mg.used.coach.slice(2, 60) + '...") and that lock is paid nothing');
    errs.forEach((x) => allErrs.push('1366: ' + x)); await ctx.close();
  } catch (err) { out.fails.push('Escape Lab: crashed: ' + String(err && err.stack || err).slice(0, 300)); }
  try {
    const { ctx, pg, errs } = await page(390, 844, true);
    const ph = await pg.evaluate(async () => { const E = window.__escape, W = innerWidth, H = innerHeight, res = {};
      const onScreen = (q) => [...document.querySelectorAll(q)].every((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.left >= 0 && r.right <= W + 1 && r.top >= 0 && r.bottom <= H + 1; });
      for (const id of ['comma', 'apos', 'title']) { E.begin(id); for (let g = 0; g < 200; g++) { const go = document.querySelector('#gotit'); if (go && !go.disabled) go.click(); const s = E.state(); if (s.cur && s.cur.coach) break; E.step(0.25); }
        res[id] = { parts: onScreen(id === 'comma' ? '.ex-sock, #send' : id === 'apos' ? '.ex-keyb, #hole' : '.ex-sw, #send'), wide: document.documentElement.scrollWidth > W + 1 }; }
      return res; });
    const badp = Object.keys(ph).filter((k) => !ph[k].parts || ph[k].wide);
    if (badp.length) out.fails.push('Escape Lab phone: off the screen ' + JSON.stringify(ph));
    else out.oks.push('Escape Lab phone (390x844, touch): every comma gap and the wheel button, the three keys and the keyhole, every title switch and Run the code on the screen, nothing wider');
    errs.forEach((x) => allErrs.push('390: ' + x)); await ctx.close();
  } catch (err) { out.fails.push('Escape Lab phone: crashed: ' + String(err && err.stack || err).slice(0, 300)); }
  if (allErrs.length) out.fails.push('Escape Lab: page errors or missing files: ' + [...new Set(allErrs)].slice(0, 6).join(' | '));
  else out.oks.push('Escape Lab: no page errors and no missing files at 1366 and 390');
  try { fs.rmSync(dist, { recursive: true, force: true }); } catch (e) {}
  return out;
};
if (require.main === module) {
  (async () => { let browser = null; try { browser = await require('playwright').chromium.launch(); } catch (e) {}
    const r = await module.exports(browser); if (browser) await browser.close();
    r.oks.forEach((o) => console.log('OK  ' + o)); r.fails.forEach((f) => console.log(' F  ' + f)); console.log('FAILS ' + r.fails.length); console.log('OKS ' + r.oks.length); process.exit(r.fails.length ? 1 : 0); })();
}
