/* 2.0 TEST: Speedway Arena (v2/app/games/speedway/), seat ADV-SPEEDWAY 2026-12-25, played as a made-up boy.
   1. The bank: every set deals 10 gates, the last two its hard kind; each gate has exactly 3 different boards, one right; the right
      board judged right, each wrong board named by its slip with a line of its own; the math is true (sum, difference, product,
      quotient); no spelling look-alike is the word itself; How to do it never names the answer in its first step; no NaN or
      "undefined" anywhere; the right board in each lane about a third of the time.
   2. The page (built v2/) at 1366x768, one racer:
      - idle 60 s on the road earns nothing and passes nothing but the Watch me gate (he drives himself through it);
      - P pauses the kart and the clock; P again goes on;
      - steering is the answer: in the lane of a look-alike he gets no boost, the slip is named, the gate is unpaid; in the right lane
        he gets the boost and the gate pays;
      - the pace: three right in a row brings the gates closer; misses spread them out (always within 70 to 130);
      - the whole race by a robot with the real keys (A / D and the arrows), two misses on purpose: named, back on the cool-down lap
        as practice, unpaid; pay = first tries x rate + the stage's streak bonus; a new best stores the ghost, and the next race
        shows the ghost kart;
      - the hint (H): earned by 3 in a row, gives the method's first step only, and that gate is unpaid.
   3. Two racers on one Chromebook: the same gates at the same places, each his own set, A / D steer red and the arrows blue, and
      no money moves at all (the stage pays only the signed-in boy, who plays alone).
   4. At 390x844 (touch): the card, its three boards and the steering pad on the screen; nothing wider.
   No page errors and no missing files. Run alone: node v2/tests/speedway.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), D = path.join(R, 'v2', 'app', 'games', 'speedway');

const KEYS = function () {
  window.__k = (code) => { dispatchEvent(new KeyboardEvent('keydown', { code, bubbles: true })); dispatchEvent(new KeyboardEvent('keyup', { code, bubbles: true })); };
  /* steer racer i into lane want with the real keys */
  window.__to = (i, want) => { const E = window.__speed, duo = E.state().mode === 'duo'; for (let g = 0; g < 4; g++) { const P = E.state().racers[i]; if (P.lane === want) break;
    __k(want < P.lane ? (duo && i === 1 ? 'ArrowLeft' : 'KeyA') : (duo && i === 1 ? 'ArrowRight' : 'KeyD')); }
    if (!E.state().racers[i].chose) __k(duo && i === 1 ? 'ArrowUp' : 'KeyW'); };
  /* drive until racer 0 is through the gate at z */
  window.__thru = (z) => { const E = window.__speed; for (let g = 0; g < 800; g++) { const c = E.state().racers[0].cur; if (!c || c.z !== z) return; E.step(0.05); } };
};
/* drive until the race ends; miss = { racerIndex: [race gate numbers to miss, 1-based] } */
const BOT = async function (opts) {
  const E = window.__speed, miss = opts.miss || {}, out = { steers: 0, missed: [], hints: 0 };
  for (let g = 0; g < 40000; g++) {
    const s = E.state(); if (!s || s.done) break;
    s.racers.forEach((P, i) => { const c = P.cur; if (!c || c.model) return;
      const n = c.race ? P.log - 2 + 1 : 0, bad = c.race && (miss[i] || []).includes(n);
      const want = bad ? (c.ans + 1) % 3 : c.ans; if ((P.lane !== want || !P.chose) && c.z - P.z < 30 * 200) { __to(i, want); out.steers++; if (bad && !out.missed.includes(i + ':' + n)) out.missed.push(i + ':' + n); } });
    E.step(0.1); if (g % 40 === 0) await new Promise((r) => setTimeout(r, 5));
  }
  return out;
};
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = [];
  /* ---------- 1. the bank ---------- */
  const win = {}; new Function('window', fs.readFileSync(path.join(D, 'bank.js'), 'utf8'))(win); const B = win.SPEEDBANK;
  const lanes = [0, 0, 0], slips = new Set(); let n = 0;
  const math = (it) => { const v = +it.opts[it.ans].t; if (it.set === 'add20') return v === it.a + it.b; if (it.set === 'sub20') return v === it.a - it.b; if (it.set === 'times') return v === it.a * it.b; if (it.set === 'divide') return v * it.a === it.c; return true; };
  for (let r = 0; r < 300; r++) for (const S of B.sets) {
    const d = B.deal(S.id, 10); if (d.length !== 10) bad.push(S.id + ': not 10 gates');
    if (d.slice(8).some((x) => x.k !== S.hard)) bad.push(S.id + ': the last two are not the hard kind');
    for (const it of d.concat([B.again(d[0])])) { n++;
      if (it.opts.length !== 3 || new Set(it.opts.map((o) => o.s)).size !== 3 || it.opts.filter((o) => o.ok).length !== 1) bad.push(S.id + ': gate ' + it.q + ' boards ' + it.opts.map((o) => o.s).join('/'));
      if (!math(it)) bad.push(S.id + ': wrong math ' + it.q + ' = ' + it.opts[it.ans].s);
      if (!B.judge(it, it.ans).ok) bad.push(S.id + ': the right board judged wrong');
      lanes[it.ans]++;
      it.opts.forEach((o, i) => { if (i === it.ans) return; const j = B.judge(it, i); slips.add(S.id + ':' + j.slip); if (j.ok || !j.why || j.why.length < 10) bad.push(S.id + ': board "' + o.s + '" line "' + j.why + '"');
        if (it.set === 'spell' && o.s.toLowerCase() === it.word.toLowerCase()) bad.push('spell: a look-alike is the word ' + o.s); if (/^-|NaN/.test(o.s)) bad.push(S.id + ': board ' + o.s); });
      const h = B.howTo(it); if (h[0].indexOf(' ' + it.opts[it.ans].s + '.') >= 0 && it.set !== 'spell') bad.push(S.id + ': the first step gives the answer: ' + h[0]);
      h.concat(B.watch(it), [B.shown(it), it.q, it.say || '']).forEach((t) => { if (!t || /NaN|undefined/.test(t)) bad.push('a broken line: ' + t); });
    } }
  const lt = lanes.reduce((a, b) => a + b, 0); if (lanes.some((v) => v / lt < 0.25 || v / lt > 0.42)) bad.push('the right board sits in lanes ' + lanes.map((v) => Math.round(100 * v / lt) + '%').join('/'));
  Object.keys(B.words).forEach((k) => B.words[k].forEach((w) => { if (new Set(w.map((x) => x.toLowerCase())).size !== 3) bad.push('spell: ' + w.join('/')); }));
  [...new Set(bad)].slice(0, 12).forEach((b) => out.fails.push('Speedway bank: ' + b));
  if (!bad.length) out.oks.push('Speedway bank: 5 sets, ' + n + ' gates dealt, true math, 3 different boards each with one right, the right board in lanes ' + lanes.map((v) => Math.round(100 * v / lt) + '%').join('/') + '; every look-alike named (' + slips.size + ' slips); the first step of How to do it never gives the answer');
  if (!browser) return out;
  /* ---------- 2. the page ---------- */
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2sw-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Speedway: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.json': 'application/json' };
  const page = async (w, h, touch) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: !!touch, isMobile: !!touch }), errs = [];
    await ctx.route('**/*', (r) => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' });
        errs.push('missing file ' + u.pathname); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.GKIT_SPEED = 20; window.__speedManual = true; });
    const pg = await ctx.newPage(); pg.on('pageerror', (e) => errs.push(e.message));
    await pg.goto('http://v2.test/games/speedway/index.html?skipopen=1'); await pg.waitForFunction(() => window.__speed && document.querySelector('#go'), null, { timeout: 90000 });
    await pg.evaluate(KEYS);
    return { ctx, pg, errs };
  };
  /* run until racer 0's next gate is a race gate (driving the others right) */
  const UNTIL_RACE = function () { const E = window.__speed; for (let g = 0; g < 4000; g++) { const s = E.state(), P = s.racers[0], c = P.cur; if (c && c.race && !c.practice) return s; if (c && !c.model) __to(0, c.ans); E.step(0.1); } return null; };
  const allErrs = [];
  try {
    const { ctx, pg, errs } = await page(1366, 768);
    const idle = await pg.evaluate(() => { const E = window.__speed; E.begin('solo', ['times']); E.step(60); const s = E.state(), P = s.racers[0]; return { cents: window.STAGE.state().cents, first: P.first, right: P.right, misses: P.misses, none: P.none, z: P.z, startZ: s.startZ }; });
    if (idle.cents !== 0 || idle.first !== 0 || idle.right !== 0 || idle.misses !== 0 || !(idle.none >= 3) || idle.z <= idle.startZ) out.fails.push('Speedway: idle 60 s ' + JSON.stringify(idle));
    else out.oks.push('Speedway: idle 60 s: the kart rolls on, but ' + idle.none + ' gates he never chose count as no answer ("Steer into a gate to answer"): nothing right, nothing paid, nothing guessed for him');
    const pz = await pg.evaluate(() => { const E = window.__speed; E.begin('solo', ['add20']); E.step(2); __k('KeyP'); const z0 = E.state().racers[0].z, t0 = E.state().t; E.step(5); const s = E.state(); const r = { p: s.paused, box: !!document.querySelector('#pause'), still: s.racers[0].z === z0 && s.t === t0 }; __k('KeyP'); E.step(1); r.after = E.state().paused; r.moved = E.state().racers[0].z > z0; return r; });
    if (!pz.p || !pz.box || !pz.still || pz.after || !pz.moved) out.fails.push('Speedway: pause ' + JSON.stringify(pz)); else out.oks.push('Speedway: P stops the kart and the clock; P again drives on');
    /* steering is the answer */
    const ans = await pg.evaluate(`(${UNTIL_RACE.toString()})() && (() => { const E = window.__speed; let c = E.state().racers[0].cur; const w = (c.ans + 1) % 3, c0 = window.STAGE.state().cents; __to(0, w); __thru(c.z);
      const P = E.state().racers[0], note = (document.querySelector('#n0') || {}).textContent || '';
      const wrong = { boost: P.boost > 0, misses: P.misses, cents: window.STAGE.state().cents - c0, note, slips: P.slips };
      c = E.state().racers[0].cur; const c1 = window.STAGE.state().cents; __to(0, c.ans); __thru(c.z);
      const P2 = E.state().racers[0]; return { wrong, right: { boost: P2.boost > 0, first: P2.first, cents: window.STAGE.state().cents - c1, note: (document.querySelector('#n0') || {}).textContent || '' } }; })()`);
    if (!ans || ans.wrong.boost || ans.wrong.misses !== 1 || ans.wrong.cents !== 0 || ans.wrong.note.length < 15 || !Object.keys(ans.wrong.slips).length || !ans.right.boost || ans.right.first !== 1 || !(ans.right.cents > 0) || !/Boost/.test(ans.right.note)) out.fails.push('Speedway: steering is the answer ' + JSON.stringify(ans));
    else out.oks.push('Speedway: steering is the answer: a look-alike lane gives no boost, pays nothing and names the slip ("' + ans.wrong.note.slice(0, 60) + '"); the right lane boosts and pays ' + ans.right.cents + ' cents (preview)');
    /* the robot race, two misses; then the ghost */
    await pg.evaluate(() => { try { localStorage.clear(); } catch (e) {} window.__speed.begin('solo', ['times']); });
    const run = await pg.evaluate(BOT, { miss: { 0: [1, 2] } });
    const end = await pg.evaluate(() => ({ end: window.__speedEnd, st: window.STAGE.state(), rate: (window.STAGE.rates || {}).right, srate: (window.STAGE.rates || {}).streak, pay: !!document.querySelector('.gk-pay') }));
    const e = (end.end || {}), P = (e.racers || [])[0] || {}, pr = (P.log || []).filter((x) => x.practice), race = (P.log || []).filter((x) => x.race);
    if (!end.end || !end.pay) out.fails.push('Speedway: the robot did not reach the payoff ' + JSON.stringify(run).slice(0, 200) + ' ' + JSON.stringify(await pg.evaluate(() => window.__speed.state())).slice(0, 300));
    else if (race.length !== 10 || P.misses !== 2) out.fails.push('Speedway: the race ' + JSON.stringify({ race: race.length, misses: P.misses, run }));
    else if (pr.length !== 2 || pr.some((x) => !x.ok)) out.fails.push('Speedway: cool-down practice ' + JSON.stringify(pr));
    else if (!(end.rate > 0) || end.st.cents !== P.first * end.rate + end.st.bonuses * end.srate) out.fails.push('Speedway: pay ' + end.st.cents + ' is not ' + P.first + ' x ' + end.rate + ' + ' + end.st.bonuses + ' x ' + end.srate);
    else if (!e.gaps.length || e.gaps.some((x) => x < 70 || x > 130)) out.fails.push('Speedway: the pace ' + JSON.stringify(e.gaps));
    else out.oks.push('Speedway: the robot raced with the real keys (' + run.steers + ' steers): 10 gates, 2 misses named (' + Object.keys(P.slips).join(', ') + '), both back on the cool-down lap as practice, unpaid; ' + P.first + ' of 10 first try in ' + P.fin.toFixed(1) + ' s; the gap between gates went ' + e.gaps.join(' -> ') + ' (95 at the start); pay (preview) ' + end.st.cents + ' = ' + P.first + ' x ' + end.rate + (end.st.bonuses ? ' + ' + end.st.bonuses + ' x ' + end.srate : ''));
    const gh = await pg.evaluate(() => { document.querySelectorAll('.gk-pay').forEach((x) => x.remove()); const E = window.__speed; const saved = JSON.parse(localStorage.getItem('speedway-ghost-times') || 'null'); E.begin('solo', ['times']); for (let g = 0; g < 600 && E.state().racers[0].start == null; g++) { const c = E.state().racers[0].cur; if (c && !c.model) __to(0, c.ans); E.step(0.1); } E.step(3); const P = E.state().racers[0]; return { saved: !!(saved && saved.length > 10), ghost: P.ghost, gz: P.ghostZ > E.state().startZ }; });
    if (!gh.saved || !gh.ghost || !gh.gz) out.fails.push('Speedway: the ghost ' + JSON.stringify(gh)); else out.oks.push('Speedway: a new best stores his run; the next race on that set shows his ghost kart driving beside him');
    /* the pace from the other side: misses spread the gates */
    const sp = await pg.evaluate(async () => { const E = window.__speed; E.begin('solo', ['add20']); for (let g = 0; g < 4000; g++) { const s = E.state(), c = s.racers[0].cur; if (s.gaps.length) break; if (c && !c.model) __to(0, c.race ? (c.ans + 1) % 3 : c.ans); E.step(0.1); } return E.state().gaps; });
    if (sp[0] !== 110) out.fails.push('Speedway: three misses should spread the gates to 110 ' + JSON.stringify(sp)); else out.oks.push('Speedway: three misses in a row spread the gates (95 -> 110): more time to think');
    /* the hint */
    const hn = await pg.evaluate(() => { document.querySelectorAll('.gk-pay').forEach((x) => x.remove()); const E = window.__speed; E.begin('solo', ['divide']); let r = null;
      for (let g = 0; g < 6000 && !r; g++) { const s = E.state(), P = s.racers[0], c = P.cur; if (!c) break;
        if (c.race && P.hints > 0 && c.z - P.z > 20 * 200) { const c0 = window.STAGE.state().cents; __k('KeyH'); const line = (document.querySelector('#k0') || {}).textContent || ''; __to(0, c.ans); for (let k = 0; k < 400 && E.state().racers[0].cur && E.state().racers[0].cur.z === c.z; k++) E.step(0.05); r = { line, ans: c.opts[c.ans], paid: window.STAGE.state().cents - c0, helped: E.state().racers[0].helped }; break; }
        if (!c.model) __to(0, c.ans); E.step(0.1); } return r; });
    if (!hn || hn.paid !== 0 || hn.helped !== 1 || hn.line.length < 15 || new RegExp('(^|\\D)' + hn.ans + '\\.').test(hn.line)) out.fails.push('Speedway: the hint ' + JSON.stringify(hn));
    else out.oks.push('Speedway: three in a row earn a hint; H gives the method\'s first step ("' + hn.line.slice(2, 60).trim() + '"), never the answer, and that gate pays nothing');
    /* two racers */
    const du = await pg.evaluate(async () => { const E = window.__speed; const c0 = window.STAGE.state().cents; E.begin('duo', ['add20', 'spell']); const s0 = E.state(); const zs = s0.racers.map((P) => P.cur.z);
      const r = { sameStart: zs[0] === zs[1], sets: s0.racers.map((P) => P.set), lanes: s0.racers.map((P) => P.lane) };
      r.c0 = c0; return r; });
    const drun = await pg.evaluate(BOT, { miss: { 1: [3] } });
    const dend = await pg.evaluate(() => ({ end: window.__speedEnd, cents: window.STAGE.state().cents, card: (document.querySelector('.sw-tcard h1') || {}).textContent || '' }));
    const dr = (dend.end || {}).racers || [];
    if (!du.sameStart || du.sets.join() !== 'add20,spell' || dr.length !== 2 || dr.some((x) => x.fin == null) || dr[0].first !== 10 || dr[1].first !== 9 || dend.cents !== du.c0 || !/wins|tie/i.test(dend.card)) out.fails.push('Speedway: two racers ' + JSON.stringify({ du, drun, dr: dr.map((x) => ({ fin: x.fin, first: x.first })), cents: dend.cents, card: dend.card }));
    else out.oks.push('Speedway: two racers on one Chromebook: the same gates at the same places, each his own set (add to 20 / spelling), A D steer red and the arrows blue; red ' + dr[0].fin.toFixed(1) + ' s, blue ' + dr[1].fin.toFixed(1) + ' s (one miss); "' + dend.card + '"; no money moves');
    errs.forEach((x) => allErrs.push('1366: ' + x)); await ctx.close();
  } catch (err) { out.fails.push('Speedway: crashed: ' + String(err && err.stack || err).slice(0, 400)); }
  try {
    const { ctx, pg, errs } = await page(390, 844, true);
    const ph = await pg.evaluate(() => { const E = window.__speed, W = innerWidth, H = innerHeight;
      const onScreen = (q) => { const els = [...document.querySelectorAll(q)]; return els.length > 0 && els.every((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.left >= 0 && r.right <= W + 1 && r.top >= 0 && r.bottom <= H + 1; }); };
      const res = {}; for (const set of ['spell', 'divide']) { E.begin('solo', [set]); E.step(1); res[set] = { card: onScreen('.sw-q, .sw-lanes span'), pad: onScreen('.sw-pb'), wide: document.documentElement.scrollWidth > W + 1 }; }
      return res; });
    const badp = Object.keys(ph).filter((k) => !ph[k].card || !ph[k].pad || ph[k].wide);
    if (badp.length) out.fails.push('Speedway phone: off the screen ' + JSON.stringify(ph));
    else out.oks.push('Speedway phone (390x844, touch): the card, its three boards and the steering pad on the screen for spelling and division; nothing wider');
    errs.forEach((x) => allErrs.push('390: ' + x)); await ctx.close();
  } catch (err) { out.fails.push('Speedway phone: crashed: ' + String(err && err.stack || err).slice(0, 300)); }
  if (allErrs.length) out.fails.push('Speedway: page errors or missing files: ' + [...new Set(allErrs)].slice(0, 6).join(' | '));
  else out.oks.push('Speedway: no page errors and no missing files at 1366 and 390');
  try { fs.rmSync(dist, { recursive: true, force: true }); } catch (e) {}
  return out;
};
if (require.main === module) {
  (async () => { let browser = null; try { browser = await require('playwright').chromium.launch(); } catch (e) {}
    const r = await module.exports(browser); if (browser) await browser.close();
    r.oks.forEach((o) => console.log('OK  ' + o)); r.fails.forEach((f) => console.log(' F  ' + f)); console.log('FAILS ' + r.fails.length); console.log('OKS ' + r.oks.length); process.exit(r.fails.length ? 1 : 0); })();
}
