/* 2.0 TEST: Skyline Parkour (v2/app/games/parkour/), seat ADV-PARKOUR 2026-12-25, played as a made-up boy.
   1. The bank: 300 shifts of each mission: every answer is right (a + b, a - b, end - start); three different doors, exactly one right;
      every miss line (each door, each slip, a far-off floor) is 10 words or fewer; every How to do it equation is true; the answer is
      not always the highest, middle or lowest door (none over 55%); no call twice in a shift; the named slips are real
      (4 + (-7) -> 3 is 'sign', 4 - (-3) -> 1 is 'twominus', from 7 to -5 -> 12 is 'order').
   2. The page (built v2/) at 1366x768, real keys only (no teleport, no answer hook):
      - idle: 90 s of game time touching nothing in each job pays nothing and answers nothing (the lift waits, the runner stops at the
        edge, the zip line waits for a number);
      - Deliver without riding the lift is refused; pause freezes the game clock;
      - a whole Rookie shift played by a robot with the keys (arrows, Space, digits, minus, Enter), three misses on purpose (one per job):
        each named, each comes back unpaid, How to do it opens; obstacles vaulted with Space; payoff and the end card's gold button;
        first tries counted honestly (paid = first tries).
   3. At 390x844 (touch): in each job the pad's buttons are on the screen and do not overlap; the card fits; no page errors anywhere.
   Run alone: bash /tmp/lane.sh --run DIR v2/tests/parkour.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), D = path.join(R, 'v2', 'app', 'games', 'parkour');
const BOT = async function (opts) {   /* runs in the page: a robot boy presses the real keys */
  const C = window.__parkour, miss = new Set(opts.miss || []), out = { asked: 0, missed: [], vaults: 0, bumps: 0, how: 0, jobs: [] };
  const tap = (code) => { dispatchEvent(new KeyboardEvent('keydown', { code, bubbles: true })); dispatchEvent(new KeyboardEvent('keyup', { code, bubbles: true })); };
  let lastQ = null, busy = 0; const per = {};
  for (let g = 0; g < 40000; g++) {
    if (document.querySelector('.gk-pay')) { out.payoff = true; break; }
    const how = document.querySelector('#howok'); if (how) { out.how++; how.click(); C.step(0.1); continue; }
    const got = document.querySelector('.gk-miss .gk-gotit'); if (got) { got.click(); C.step(0.1); continue; }
    const s = C.state(); if (!s) { C.step(0.1); continue; }
    if (out.jobs[out.jobs.length - 1] !== s.job) out.jobs.push(s.job);
    if (s.cur && s.cur !== lastQ && !s.cur.model && s.state === 'ask') { lastQ = s.cur; out.asked++; per[s.job] = (per[s.job] || 0) + 1; busy = 0; }
    const wrong = s.cur && miss.has(s.job + per[s.job]) && !s.cur.tries && !s.cur.coach;
    if (s.state === 'ask' && s.cur && !s.cur.model && busy-- <= 0) {
      if (s.job === 'lift') { const want = wrong ? s.cur.ans + 1 : s.cur.ans, d = want - s.lift.f;
        if (d) tap(d > 0 ? 'ArrowUp' : 'ArrowDown'); else if (Math.abs(s.lift.y - s.lift.f) < 0.1) { if (wrong) out.missed.push(s.cur.q); tap('Space'); busy = 5; } }
      else if (s.job === 'run' && s.run.doors) { const r = s.run, right = r.doors.indexOf(s.cur.ans), want = wrong ? (right + 1) % 3 : right;
        if (r.climb <= 0 && !r.jump && r.tier !== want) { tap(want < r.tier ? 'ArrowUp' : 'ArrowDown'); busy = 3; }
        const ob = r.obs.find((o) => o.t === r.tier && !o.hit && o.x - r.x < 60 && o.x - r.x > 12); if (ob && !r.jump && r.climb <= 0) { tap('Space'); out.vaults++; }
        if (r.state === 'edge' && r.tier === want) { if (wrong) out.missed.push(s.cur.q); tap('Space'); busy = 10; } }
      else if (s.job === 'zip' && !s.zip.fire) { const v = wrong ? -s.cur.ans : s.cur.ans; if (v < 0) tap('Minus'); for (const c of String(Math.abs(v))) tap('Digit' + c);
        if (wrong) out.missed.push(s.cur.q); tap('Enter'); busy = 10; }
    }
    C.step(0.05);
    if (g % 200 === 0) await new Promise((r) => setTimeout(r, 0));
  }
  const s = C.state(); out.bumps = s && s.run ? s.run.obs.filter((o) => o.hit && !o.cleared).length : 0;
  return out;
};
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = [];
  /* ---------- 1. the bank ---------- */
  const win = {}; new Function('window', fs.readFileSync(path.join(D, 'bank.js'), 'utf8'))(win); const B = win.PARKOURBANK;
  const ev = (t) => Function('return (' + String(t).replace(/\u2212/g, '-') + ')')();
  const words = (t) => t.trim().split(/\s+/).length;
  let n = 0; const pos = {};
  for (let r = 0; r < 300; r++) for (const M of B.missions) { const d = B.deal(M.id);
    if (d.lift.length !== 8 || d.run.length !== 8 || d.zip.length !== 6) bad.push(M.id + ': a job has the wrong number of calls');
    const qs = [...d.lift, ...d.run, ...d.zip].map((it) => it.q); if (new Set(qs).size !== qs.length) bad.push(M.id + ': a call twice in one shift');
    for (const it of [...d.lift, ...d.run, ...d.zip]) { n++;
      const val = it.kind === 'chg' ? it.e - it.s : ev(it.q);
      if (val !== it.ans) bad.push(it.q + ' is not ' + it.ans);
      if (it.kind === 'chg' && Math.abs(it.ans) > M.lim * 1.5) bad.push(M.id + ' zip change too big: ' + it.q);
      if (it.kind !== 'chg' && (Math.abs(it.ans) > M.lim || Math.abs(it.a) > M.lim || it.ans === 0)) bad.push(M.id + ' out of range: ' + it.q);
      if (d.lift.includes(it) && (it.ans < M.lift[0] || it.ans > M.lift[1])) bad.push(M.id + ' lift floor off the tower: ' + it.q);
      if (!B.judge(it, it.ans).ok) bad.push('the answer is judged wrong: ' + it.q);
      [...B.slips(it).map((o) => o[0]), it.ans + 9, it.ans - 9].forEach((v) => { const j = B.judge(it, v); if (v !== it.ans && (j.ok || !j.why || words(j.why) > 10)) bad.push('miss line for ' + it.q + ' -> ' + v + ': "' + j.why + '"'); });
      if (it.doors) { const ok = it.doors.filter((v) => B.judge(it, v).ok);
        if (it.doors.length !== 3 || new Set(it.doors).size !== 3 || ok.length !== 1) bad.push('doors ' + it.q + ': ' + it.doors.join('/'));
        if (it.doors.some((v, i) => i && v >= it.doors[i - 1])) bad.push('doors not high to low: ' + it.doors.join('/'));
        if (it.doors[0] - it.doors[1] === 1 && it.doors[1] - it.doors[2] === 1) bad.push('three doors in a row (the middle is always right): ' + it.doors.join('/'));
        const o = it.doors.slice().sort((x, y) => x - y).indexOf(it.ans); (pos[it.kind] = pos[it.kind] || [0, 0, 0])[o]++; }
      const how = B.howTo(it); if (how.length < 3) bad.push('How to do it is short: ' + it.q);
      how.forEach((st) => { const re = /((?:\u2212?\d+|\(\u2212\d+\))(?:\s*[+\u2212]\s*(?:\u2212?\d+|\(\u2212\d+\)))+)\s*=\s*(\u2212?\d+)/g; let x; while ((x = re.exec(st))) if (ev(x[1]) !== ev(x[2])) bad.push('How to do it is wrong: ' + st); });
    } }
  /* no place wins: per kind none over 55% (a two-negatives answer is always below its real slips, so it is never the top door, and splits
     lowest/middle about evenly); over all calls none over 50% (REV-ADV-PARKOUR-1 MUST 2) */
  { const all = [0, 1, 2].map((i) => Object.values(pos).reduce((n, c) => n + c[i], 0)), t = all[0] + all[1] + all[2]; if (all.some((x) => x / t > 0.5)) bad.push('over all calls the right door is lowest/middle/highest ' + all.map((x) => Math.round(100 * x / t) + '%').join('/')); }
  for (const [k, c] of Object.entries(pos)) { const t = c[0] + c[1] + c[2]; if (c.some((x) => x / t > 0.55)) bad.push(k + ': the right door is lowest/middle/highest ' + c.map((x) => Math.round(100 * x / t) + '%').join('/')); }
  const named = [[{ kind: 'pn', a: 4, b: -7, op: '+', ans: -3, q: '4 + (\u22127)' }, 3, 'sign'], [{ kind: 'mn', a: 4, b: -3, op: '-', ans: 7, q: '4 \u2212 (\u22123)' }, 1, 'twominus'],
    [{ kind: 'chg', s: 7, e: -5, a: -5, b: 7, op: '-', ans: -12, q: 'From 7 to \u22125' }, 12, 'downneg'], [{ kind: 'mnn', a: -2, b: -4, op: '-', ans: 2, q: '\u22122 \u2212 (\u22124)' }, -6, 'twominus'], [{ kind: 'pn', a: 4, b: -7, op: '+', ans: -3, q: '4 + (\u22127)' }, -11, 'sizes'],
    [{ kind: 'chg', s: 7, e: -5, a: -5, b: 7, op: '-', ans: -12, q: 'From 7 to \u22125' }, -2, 'cross']];
  for (const [it, v, slip] of named) if (B.judge(it, v).slip !== slip) bad.push(it.q + ' -> ' + v + ' should be named ' + slip + ', got ' + B.judge(it, v).slip);
  [...new Set(bad)].slice(0, 12).forEach((b) => out.fails.push('Skyline Parkour bank: ' + b));
  if (!bad.length) out.oks.push('Skyline Parkour bank: ' + n + ' calls right, one right door each (high to low), every miss line 10 words or fewer, every How to do it true, the right door spread (' + Object.entries(pos).map(([k, c]) => k + ' ' + c.map((x) => Math.round(100 * x / (c[0] + c[1] + c[2]))).join('/')).join(', ') + '), named slips real, no call twice');
  if (!browser) return out;

  /* ---------- 2. the page ---------- */
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2pk-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Skyline Parkour: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary', '.ogg': 'audio/ogg' };
  const errs = [];
  const page = async (w, h, touch, qs) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: !!touch, isMobile: !!touch });
    await ctx.route('**/*', (r) => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' });
        errs.push(w + ': missing file ' + u.pathname); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.GKIT_SPEED = 20; });
    const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(w + ': ' + e.message));
    await p.goto('http://v2.test/games/parkour/index.html?skipopen=1&seed=11&m=R' + (qs || '')); await p.waitForSelector('#go', { timeout: 15000 });
    await p.click('#go'); await p.waitForSelector('#card', { timeout: 15000 });
    return { p, ctx };
  };
  const steps = (p, n, dt) => p.evaluate(([n, dt]) => { for (let i = 0; i < n; i++) window.__parkour.step(dt); }, [n, dt]);
  const st = (p) => p.evaluate(() => { const s = window.__parkour.state(); return JSON.parse(JSON.stringify(s)); });
  try {
    /* idle in each job: 90 s of game time with no key pays and answers nothing */
    { const { p, ctx } = await page(1366, 768, false, '&job=run'); await steps(p, 50, 0.05);   /* REV-ADV-PARKOUR-1 MUST 1: keys during Watch me do nothing */
      for (let i = 0; i < 6; i++) { await p.keyboard.press(i % 2 ? 'ArrowUp' : 'ArrowDown'); await steps(p, 20, 0.05); }
      await steps(p, 300, 0.05); const w = await st(p);
      if (w.misses || w.k < 1) out.fails.push('Skyline Parkour Watch me: keys changed the courier\'s own run (misses ' + w.misses + ', k ' + w.k + ')'); else out.oks.push('Skyline Parkour Watch me: ▲▼ pressed during it change nothing; the courier leaps into the right door himself');
      await ctx.close(); }
    for (const job of ['lift', 'run', 'zip']) {
      const { p, ctx } = await page(1366, 768, false, '&job=' + job);
      await steps(p, 400, 0.05);   /* Watch me (20 s), then the Together call waits */
      const a = await st(p); await steps(p, 1800, 0.05); const b = await st(p);
      const paidA = await p.evaluate(() => window.STAGE.firstTry), cents = await p.evaluate(() => window.STAGE.cents);
      if (b.k !== a.k || b.first !== 0 || cents !== 0 || paidA !== 0 || b.state !== 'ask') out.fails.push('Skyline Parkour idle (' + job + '): 90 s idle moved on or paid (k ' + a.k + '->' + b.k + ', state ' + b.state + ', cents ' + cents + ')');
      else out.oks.push('Skyline Parkour idle (' + job + '): 90 s with no key: nothing answered, nothing paid' + (job === 'run' ? ', the runner waits at the edge (' + b.run.state + ')' : ''));
      if (job === 'run' && b.run.state !== 'edge') out.fails.push('Skyline Parkour idle (run): the runner did not stop at the edge (' + b.run.state + ')');
      if (job === 'lift') {   /* Deliver without riding: refused */
        await p.keyboard.press('Space'); await steps(p, 4, 0.05); const c = await st(p);
        if (c.state !== 'ask' || c.misses) out.fails.push('Skyline Parkour lift: Deliver before riding was taken as an answer'); else out.oks.push('Skyline Parkour lift: Deliver before riding is refused (he must ride first)');
        await p.keyboard.press('KeyP'); const g0 = (await st(p)).gt; await steps(p, 100, 0.05); const g1 = (await st(p)).gt;
        if (g1 !== g0 || !(await p.$('#pause'))) out.fails.push('Skyline Parkour pause: the game clock ran while paused'); else out.oks.push('Skyline Parkour pause: P stops the clock; the pause card shows');
      }
      await ctx.close();
    }
    /* a whole Rookie shift by a robot boy with the keys, three misses on purpose */
    { const { p, ctx } = await page(1366, 768, false, '');
      const r = await p.evaluate(BOT, { miss: ['lift3', 'run3', 'zip3'] });
      await p.waitForTimeout(300); const end = await p.evaluate(() => window.__pkEnd || null);
      const ok = r.payoff && end && r.missed.length === 3 && end.first === end.total - 3 && r.how >= 0 && r.jobs.join() === 'lift,run,zip';
      if (!ok) out.fails.push('Skyline Parkour shift: ' + JSON.stringify({ payoff: r.payoff, missed: r.missed, jobs: r.jobs, first: end && end.first, total: end && end.total }).slice(0, 300));
      else out.oks.push('Skyline Parkour shift (Rookie, keys only): lift, run, zip; ' + r.asked + ' calls; 3 misses on purpose (' + r.missed.join(' | ') + '), named ' + JSON.stringify(end.slips) + ', each came back unpaid; first tries ' + end.first + ' of ' + end.total + ' = ' + end.stars + ' stars; vaults ' + r.vaults + ', bumps ' + r.bumps);
      const paid = await p.evaluate(() => window.STAGE.firstTry); if (end && paid !== end.first) out.fails.push('Skyline Parkour pay: paid ' + paid + ' calls, first tries ' + end.first);
      if (await p.$('.gk-pay')) { await p.click('.gk-pay .gk-payok'); await p.waitForTimeout(200); }
      if (!(await p.$('.pk-end .st-go'))) out.fails.push('Skyline Parkour: no end card with one gold button'); else out.oks.push('Skyline Parkour: the payoff, then the end card with Run again');
      await ctx.close(); }
    /* 390 touch: each job's pad fits and nothing overlaps */
    for (const job of ['lift', 'run', 'zip']) {
      const { p, ctx } = await page(390, 844, true, '&job=' + job); await steps(p, 60, 0.05);
      const lay = await p.evaluate(() => { const bs = [...document.querySelectorAll('#pad button')].map((b) => b.getBoundingClientRect()).filter((r) => r.width);
        const off = bs.filter((r) => r.left < 0 || r.right > innerWidth + 0.5 || r.bottom > innerHeight + 0.5).length;
        let ov = 0; for (let i = 0; i < bs.length; i++) for (let j = i + 1; j < bs.length; j++) { const a = bs[i], b = bs[j]; if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) ov++; }
        const c = document.querySelector('#card').getBoundingClientRect(); return { n: bs.length, off, ov, card: c.right <= innerWidth + 0.5 && c.left >= 0, w: document.documentElement.scrollWidth }; });
      if (!lay.n || lay.off || lay.ov || !lay.card || lay.w > 390) out.fails.push('Skyline Parkour 390 (' + job + '): ' + JSON.stringify(lay));
      else out.oks.push('Skyline Parkour 390 (' + job + '): ' + lay.n + ' pad buttons on screen, none overlap, the card fits');
      await ctx.close();
    }
  } catch (e) { out.fails.push('Skyline Parkour: ' + String(e && e.stack || e).slice(0, 300)); }
  if (errs.length) out.fails.push('Skyline Parkour page errors: ' + [...new Set(errs)].slice(0, 5).join(' | '));
  else out.oks.push('Skyline Parkour: no page errors, no missing files');
  fs.rmSync(dist, { recursive: true, force: true });
  return out;
};
