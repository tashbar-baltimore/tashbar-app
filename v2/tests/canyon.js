/* 2.0 TEST: Canyon Wings (v2/app/games/canyon/), seat ADV-CANYON 2026-12-24, played as a made-up boy.
   1. The bank: 400 runs of each mission: every question's sum is right; three different positive rings, exactly one right; every
      miss line is 10 words or fewer; every "How to do it" equation is true; made-10-and-kept-it is named 'kept', times-that-adds 'add'.
   2. The page (built v2/) at 1366x768 (no tap or 1 2 3 answers: every answer is steered):
      - idle: a boy who touches nothing for 90 s of game time is paid nothing and passes nothing (a ring he never steered for comes back);
      - pause: nothing moves while paused, the question stays, Keep flying goes on;
      - turbo: refused close to a ring; started early it cuts out at least 80 m before the next ring (the time to think stays);
      - a miss: the plane slows, the green ring shows the answer, and the next question waits for Got it;
      - the Cadet mission flown by a robot pilot with the real keys only (arrows, Space, Shift, T, X; no teleport), two misses on purpose:
        both named, both retried unpaid; all three legs, the three stunts, the payoff, the end card's gold button; pay (preview) = a rate
        per first-try right.
   3. At 390x844 (touch): the stick, Gas, Slow, Turbo, Stunt and the question card are on the screen, nothing wider than it.
   No page errors and no missing files anywhere. Run alone: node v2/tests/canyon.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), D = path.join(R, 'v2', 'app', 'games', 'canyon');
const BOT = async function (opts) {   /* runs in the page: the robot pilot presses the real keys */
  const C = window.__canyon, down = {}, miss = new Set(opts.miss || []), out = { stunts: [], turbo: [], asked: 0 };
  const key = (code, on) => { if (!!down[code] === on) return; down[code] = on; dispatchEvent(new KeyboardEvent(on ? 'keydown' : 'keyup', { code, bubbles: true })); };
  const tap = (code) => { dispatchEvent(new KeyboardEvent('keydown', { code, bubbles: true })); dispatchEvent(new KeyboardEvent('keyup', { code, bubbles: true })); };
  let lastQ = null, armed = null, early = null, tLeg = -1, minGap = 999;
  for (let g = 0; g < 6000; g++) {
    if (document.querySelector('.gk-pay')) { out.payoff = true; break; }
    const got = document.querySelector('#howok') || document.querySelector('.gk-miss .gk-gotit'); if (got) { const a = C.state(); C.step(3); const b = C.state(); if (a.state === 'miss' && b.state === 'miss' && !b.rings && b.speed < 10) out.waited = (out.waited || 0) + 1; out.gotit = (out.gotit || 0) + 1; got.click(); }
    const s = C.state(); if (!s || s.state === 'done') { if (g % 10 === 0) await new Promise((r) => setTimeout(r, 50)); C.step(0.2); continue; }
    if (s.cur && s.cur !== lastQ && !s.cur.model) { lastQ = s.cur; out.asked++; }
    if (s.rings && s.state === 'fly') {
      const want = miss.has(out.asked) && !s.cur.tries ? s.rings.find((r) => r.v !== s.cur.ans) : s.rings.find((r) => r.v === s.cur.ans);
      const du = want.u - s.u, dy = want.y - s.y;
      key('ArrowRight', du > 0.8); key('ArrowLeft', du < -0.8); key('ArrowUp', dy > 0.8); key('ArrowDown', dy < -0.8);
      key('ShiftLeft', Math.abs(du) > 6 && s.z - want.z < 60); key('Space', Math.abs(du) < 1.5 && Math.abs(dy) < 1.5 && s.z - want.z > 70);
      if (opts.turbo && s.charges >= 2 && !s.spot && s.turbo <= 0 && tLeg !== s.leg && s.z - s.rings[0].z > 125) { tap('KeyT'); tLeg = s.leg; out.turbo.push(s.leg); }
      if (s.turbo > 0) minGap = Math.min(minGap, s.z - s.rings[0].z);
    } else ['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown', 'ShiftLeft', 'Space'].forEach((c) => key(c, false));
    if (s.spot && s.charges > 0 && s.z - s.spot.z < 110 && s.z - s.spot.z > 80 && early !== s.spot.z) { const c0 = s.charges; tap('KeyX'); early = s.spot.z; if (C.state().charges !== c0 || C.pl.stunt) out.earlyCost = true; }   /* too soon: nothing happens */
    if (s.spot && s.charges > 0 && s.z - s.spot.z < 44 && s.z - s.spot.z > 30 && armed !== s.spot.z) { tap('KeyX'); armed = s.spot.z; out.stunts.push(s.leg); }   /* at NOW */
    C.step(0.2);
    if (g % 40 === 0) await new Promise((r) => setTimeout(r, 0));
  }
  ['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown', 'ShiftLeft', 'Space'].forEach((c) => key(c, false));
  out.minGap = minGap; return out;
};
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = [];
  /* ---------- 1. the bank ---------- */
  const win = {}; new Function('window', fs.readFileSync(path.join(D, 'bank.js'), 'utf8'))(win); const B = win.CANYONBANK;
  const ev = (t) => Function('return (' + t.replace(/\u2212/g, '-').replace(/\u00d7/g, '*').replace(/\u00f7/g, '/') + ')')();
  const words = (t) => t.trim().split(/\s+/).length;
  let n = 0; const pos = {};   /* where the answer sits among the three rings, per kind */
  for (let r = 0; r < 400; r++) for (const M of B.missions) { const d = B.deal(M.id);
    if (d.legs.length !== 3 || d.legs.some((l) => l.length !== 6)) bad.push(M.id + ': a leg has the wrong number of questions');
    { const ks = d.legs.flat().map((it) => /[+\u00d7]/.test(it.q) ? it.q.split(/ [+\u00d7] /).map(Number).sort((x, y) => x - y).join(it.q.includes('+') ? '+' : 'x') : it.q);   /* rev3: no sum twice a flight */
      if (new Set(ks).size !== ks.length) bad.push(M.id + ': the same sum twice in one flight (' + ks.filter((k, i) => ks.indexOf(k) !== i).join(', ') + ')'); }
    for (const it of d.legs.flat()) { n++;
      if (ev(it.q) !== it.ans) bad.push(it.q + ' is not ' + it.ans);
      const right = it.chutes.filter((v) => B.judge(it, v).ok);
      if (it.chutes.length !== 3 || new Set(it.chutes).size !== 3 || right.length !== 1 || it.chutes.some((v) => !(v > 0) || v % 1)) bad.push(M.id + ' ' + it.q + ': rings ' + it.chutes.join('/'));
      it.chutes.forEach((v) => { const j = B.judge(it, v); if (!j.ok && (!j.why || words(j.why) > 10)) bad.push('miss line "' + j.why + '"'); });
      if (it.kind === 'ten' && it.chutes.indexOf(10 + it.b) >= 0 && B.judge(it, 10 + it.b).slip !== 'kept') bad.push('kept-it not named: ' + it.q);
      if (/fact/.test(it.kind) && it.chutes.indexOf(it.a + it.b) >= 0 && B.judge(it, it.a + it.b).slip !== 'add') bad.push('times-that-adds not named: ' + it.q);
      const o = it.chutes.slice().sort((x, y) => x - y).indexOf(it.ans); (pos[it.kind] = pos[it.kind] || [0, 0, 0])[o]++;
      const how = B.howTo(it); if (!how.length) bad.push('no How to do it: ' + it.q);
      how.forEach((s) => { const re = /(\d+(?:\s*[-+\u2212\u00d7\u00f7]\s*\d+)+)\s*=\s*(\d+)/g; let x; while ((x = re.exec(s))) if (ev(x[1]) !== +x[2]) bad.push('How to do it is wrong: ' + s); });
    } }
  /* rev2: a boy must not find the answer by its size (always the middle, always the largest) */
  for (const [k, c] of Object.entries(pos)) { const t = c[0] + c[1] + c[2]; if (c.some((x) => x / t > 0.45)) bad.push(k + ': the answer is smallest/middle/largest ' + c.map((x) => Math.round(100 * x / t) + '%').join('/')); }
  [...new Set(bad)].slice(0, 12).forEach((b) => out.fails.push('Canyon Wings bank: ' + b));
  if (!bad.length) out.oks.push('Canyon Wings bank: ' + n + ' questions, one right ring each, every miss line 10 words or fewer, every How to do it true, the answer smallest, middle or largest evenly, no sum twice in a flight');
  if (!browser) return out;

  /* ---------- 2. the page ---------- */
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2cw-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Canyon Wings: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary' };
  const page = async (w, h, touch) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: !!touch, isMobile: !!touch }), errs = [];
    await ctx.route('**/*', (r) => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: 'not found' }); }
      return r.abort(); });
    await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.GKIT_SPEED = 20; });
    const pg = await ctx.newPage(); pg.on('pageerror', (e) => errs.push(e.message));
    pg.on('response', (r) => { if (r.status() === 404) errs.push('missing file ' + r.url()); });
    await pg.goto('http://v2.test/games/canyon/index.html'); await pg.waitForFunction(() => window.__canyon && window.__canyon.W, null, { timeout: 90000 });
    return { ctx, pg, errs };
  };
  try {
    const { ctx, pg, errs } = await page(1366, 768);
    const tapGone = await pg.evaluate(() => { const C = window.__canyon; C.begin('K'); C.step(8); return { buttons: document.querySelectorAll('button.cw-ringnum').length, aim: typeof C.aim }; });
    if (tapGone.buttons || tapGone.aim !== 'undefined') out.fails.push('Canyon Wings: a ring can still be answered by tapping ' + JSON.stringify(tapGone));
    else out.oks.push('Canyon Wings: no tap-to-answer: the ring numbers are labels; every answer is steered');
    /* idle */
    await pg.evaluate(() => window.__canyon.begin('A'));
    const idle = await pg.evaluate(() => { const C = window.__canyon; C.step(90); const s = C.state(); return { cents: window.STAGE.state().cents, first: s.first, misses: s.misses, log: s.log, leg: s.leg }; });
    if (idle.cents !== 0 || idle.first !== 0 || idle.misses !== 0 || idle.log !== 0 || idle.leg !== 0) out.fails.push('Canyon Wings: an idle boy was paid or passed something ' + JSON.stringify(idle));
    else out.oks.push('Canyon Wings: idle 90 s earns nothing and passes nothing (unsteered rings come back)');
    /* pause */
    await pg.evaluate(() => { const C = window.__canyon; C.begin('K'); C.step(8); });
    await pg.keyboard.press('KeyP');
    const pz = await pg.evaluate(() => { const C = window.__canyon, a = C.state(); C.step(5); const b = C.state(); return { moved: Math.abs(b.z - a.z), paused: b.paused, box: !!document.querySelector('#pause'), card: (document.querySelector('#card') || {}).textContent || '' }; });
    await pg.click('#resume');
    const after = await pg.evaluate(() => window.__canyon.state().paused);
    if (pz.moved > 0.01 || !pz.paused || !pz.box || !/[0-9]/.test(pz.card) || after) out.fails.push('Canyon Wings: pause ' + JSON.stringify(pz) + ' resumed paused=' + after);
    else out.oks.push('Canyon Wings: P pauses (nothing moves, the question stays), Keep flying resumes');
    /* turbo refused near a ring */
    const tr = await pg.evaluate(() => { const C = window.__canyon; C.pl.charges = 1; let s = C.state(); for (let i = 0; i < 200 && !(s.rings && s.z - s.rings[0].z < 105 && s.state === 'fly'); i++) { C.step(0.2); s = C.state(); }
      C.turbo(); const t = C.state(); C.pl.charges = 0; return { turbo: t.turbo, charges: t.charges, gap: t.rings && t.z - t.rings[0].z }; });
    /* the Cadet mission by the robot pilot, two misses on purpose, a turbo in each leg */
    await pg.evaluate(() => window.__canyon.begin('K'));
    const run = await pg.evaluate(BOT, { miss: [3, 10], turbo: true });
    await pg.waitForTimeout(500);
    const end = await pg.evaluate(() => ({ end: window.__cwEnd, st: window.STAGE.state(), rate: (window.STAGE.rates || {}).right, pay: !!document.querySelector('.gk-pay') }));
    const e = end.end || {};
    if (tr.turbo > 0 || tr.charges !== 1) out.fails.push('Canyon Wings: a turbo started close to a ring ' + JSON.stringify(tr));
    else if (!run.turbo.length || run.minGap < 80) out.fails.push('Canyon Wings: the turbo ate the time to think (closest ring in a turbo ' + Math.round(run.minGap) + ' m) ' + JSON.stringify(run.turbo));
    else out.oks.push('Canyon Wings: the turbo is refused close to a ring and cuts out ' + Math.round(run.minGap) + ' m before the next one');
    if (!run.payoff || !end.pay) out.fails.push('Canyon Wings: the robot did not reach the payoff ' + JSON.stringify(run).slice(0, 300));
    else if (!e.log || [0, 1, 2].some((L) => !e.log.some((l) => l.leg === L))) out.fails.push('Canyon Wings: a leg was not played');
    else if (e.stunts !== 3 || run.stunts.length !== 3 || run.earlyCost) out.fails.push('Canyon Wings: stunts flown ' + e.stunts + ' (pressed ' + run.stunts.length + '; a too-soon press cost power: ' + !!run.earlyCost + ')');
    else if (run.gotit !== 2 || !run.waited) out.fails.push('Canyon Wings: after a miss the next question did not wait for Got it ' + JSON.stringify({ gotit: run.gotit, waited: run.waited }));
    else if (!e.slips || Object.values(e.slips).reduce((a, b) => a + b, 0) !== 2) out.fails.push('Canyon Wings: the two misses were not both named ' + JSON.stringify(e.slips));
    else if (e.first !== e.log.filter((l) => l.ok && l.first).length || end.st.firstTry !== e.first || e.log.filter((l) => l.ok && !l.first).length !== 2 || e.first !== e.total - 2) out.fails.push('Canyon Wings: first tries ' + e.first + ' of ' + e.total + ' (stage ' + end.st.firstTry + '); a retried question must not count');
    else if (end.rate && end.st.cents < e.first * end.rate) out.fails.push('Canyon Wings: pay ' + end.st.cents + ' for ' + e.first + ' first tries');
    else out.oks.push('Canyon Wings: the Cadet mission flown with the real keys: 3 legs, 3 stunts, the payoff; the stunts at NOW only; 2 misses named, the next question waited for Got it, retried unpaid; ' + e.first + '/' + e.total + ' first tries paid; ' + e.decisionsPerMin + ' decisions a minute');
    await pg.click('.gk-payok'); await pg.waitForTimeout(300);
    if (!(await pg.evaluate(() => !!document.querySelector('.cw-end .st-go')))) out.fails.push('Canyon Wings: no end card with its gold button');
    errs.forEach((x) => out.fails.push('Canyon Wings 1366: ' + x));
    await ctx.close();
  } catch (x) { out.fails.push('Canyon Wings 1366 crashed: ' + String(x).slice(0, 200)); }
  try {
    const { ctx, pg, errs } = await page(390, 844, true);
    await pg.evaluate(() => { window.__canyon.begin('K'); window.__canyon.step(1); }); await pg.waitForTimeout(800);
    const fit = await pg.evaluate(() => { const vw = innerWidth, vh = innerHeight, on = (q) => { const e = document.querySelector(q); if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.left >= 0 && r.right <= vw + 1 && r.top >= 0 && r.bottom <= vh + 1; };
      return { stick: on('#stick'), gas: on('#bg'), slow: on('#bb'), turbo: on('#bt'), stunt: on('#bs'), card: on('#card'), wide: document.documentElement.scrollWidth > vw + 1 }; });
    if (Object.entries(fit).some(([k, v]) => (k === 'wide' ? v : !v))) out.fails.push('Canyon Wings 390: ' + JSON.stringify(fit));
    else out.oks.push('Canyon Wings 390: the stick, Gas, Slow, Turbo, Stunt and the question are on the screen');
    errs.forEach((x) => out.fails.push('Canyon Wings 390: ' + x));
    await ctx.close();
  } catch (x) { out.fails.push('Canyon Wings 390 crashed: ' + String(x).slice(0, 200)); }
  fs.rmSync(dist, { recursive: true, force: true });
  return out;
};
if (require.main === module) {
  (async () => { const { chromium } = require('playwright'); const b = await chromium.launch(); const r = await module.exports(b); await b.close();
    r.oks.forEach((o) => console.log('ok   ' + o)); r.fails.forEach((f) => console.log('FAIL ' + f)); console.log(r.oks.length + ' ok, ' + r.fails.length + ' fails'); process.exitCode = r.fails.length ? 1 : 0; })();
}
