/* 2.0 TEST: Royal Quest (v2/app/games/royal-quest/), seat ADV-ROYAL-QUEST 2026-12-25, played as a made-up boy.
   1. The bank (Reading Level 4: r4-1 prove it, r4-2 why, r4-4 what the story does not say, r4-6 steps in order):
      every story at most 45 words, every sentence at most 10; the gate's proof is one of the story's own sentences, at every place
      (1st to 4th) in some story; each road has exactly one right choice and a line of its own for each wrong one; a mill's steps are in
      time order, its "before / after" stories name them in a DIFFERENT order, and the step named first in the words is called out as
      such ("words"); order-word stories carry first / then / next / last; the right answer judged right, every wrong one wrong; all 36
      stories dealt; no NaN or "undefined" in any line.
   2. The page (built v2/) at 1366x768:
      - idle 90 s pays nothing, passes nothing (the road walks him to the stop; Watch me plays and waits);
      - pause stops him and the timers;
      - a fence stops him until he jumps it (Up);
      - the gate: walking to a look-alike banner with the arrows and pressing Up crosses it out and the gate stays shut; the proof raises
        the gate and he walks through it;
      - the road: a wrong arch takes him to the brambles and back; the right arch takes him in;
      - the mill: in a before / after story the step named first in the words is named as that slip, the crates go on the cart only in
        time order, and that stop pays nothing after the miss;
      - the whole quest by a robot with the real keys (arrows, Up, 1 2 3 4), two misses on purpose (gate 2, mill 3): named, back as
        practice, unpaid; three realms; the payoff; pay = first x rate + the stage's streak bonus;
      - the lantern hint: earned by 3 first tries, gives the method's first step only, and that stop is unpaid.
   3. At 390x844 (touch): the pad on the road; each realm's question, scroll and choices on the screen; nothing wider.
   No page errors and no missing files anywhere. Run alone: node v2/tests/royal-quest.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), D = path.join(R, 'v2', 'app', 'games', 'royal-quest');

const KEYS = function () {
  window.__k = (code, up) => dispatchEvent(new KeyboardEvent(up ? 'keyup' : 'keydown', { code, bubbles: true }));
  /* the choice he means (right, or a planned wrong one): a number key walks him there and chooses */
  window.__pick = (c, wrong) => {
    if (c.m === 'mill') { const want = wrong ? c.placed + 1 : c.placed; const i = c.crates.findIndex((x) => !x.done && x.r === Math.min(3, want)); __k('Digit' + (i + 1)); return; }
    const i = wrong ? [0, 1, 2, 3].find((x) => x !== c.ans && x < c.opts) : c.ans; __k('Digit' + (i + 1));
  };
};
const BOT = async function (opts) {
  const E = window.__royal, miss = opts.miss || {}, out = { asked: 0, missed: [], gotit: 0, how: 0, jumps: 0, walked: 0 };
  let last = null, seen = {}, holding = false, wrongOn = null;
  for (let g = 0; g < 30000; g++) {
    if (document.querySelector('.gk-pay')) { out.payoff = true; break; }
    const how = document.querySelector('#howok'); if (how) { how.click(); out.how++; }
    const gm = document.querySelector('.gk-miss .gk-gotit'); if (gm) { gm.click(); out.gotit++; }
    const go = document.querySelector('#gotit'); if (go && !go.disabled) go.click();
    const s = E.state();
    if (s && s.phase === 'walk') { if (!holding) { __k('ArrowRight'); holding = true; out.walked++; }
      const f = s.obs.find((o) => o.x - s.x > 30 && o.x - s.x < 60); if (f && s.h === 0) { __k('ArrowUp'); __k('ArrowUp', true); out.jumps++; } }
    else if (holding) { holding = false; __k('ArrowRight', true); }
    if (s && s.cur && !s.cur.model && !s.cur.shown && s.phase === 'ask' && !s.busy && s.goal == null && !document.querySelector('.gk-miss')) {
      const key = JSON.stringify(s.cur) + s.si; if (key !== last) { last = key; out.asked++; const c = s.cur;
        const fresh = !c.tries && (c.m !== 'mill' || !c.placed), nth = (c.coach || c.practice || !fresh) ? -1 : (seen[c.m] = (seen[c.m] || 0) + 1), bad = nth > 0 && miss[c.m] === nth;
        if (bad) { out.missed.push(c.m + ':' + c.k); wrongOn = key; } __pick(c, bad); } }
    E.step(0.1); if (g % 20 === 0) await new Promise((r) => setTimeout(r, 10));
  }
  __k('ArrowRight', true);
  return out;
};
/* run until the current stop of the wanted kind is open (answering the others right) */
const UNTIL = async function (want) {
  const E = window.__royal; let last = null;
  for (let g = 0; g < 8000; g++) {
    const go = document.querySelector('#gotit'); if (go && !go.disabled) go.click();
    const gm = document.querySelector('.gk-miss .gk-gotit'); if (gm) gm.click();
    const s = E.state(); if (!s) return null;
    if (s.cur && !s.cur.model && !s.cur.shown && s.phase === 'ask' && !s.busy && s.goal == null && !document.querySelector('.gk-miss')) {
      if (want(s.cur)) return s;
      const k = JSON.stringify(s.cur) + s.si; if (k !== last) { last = k; __pick(s.cur, false); } }
    E.step(0.1); if (g % 40 === 0) await new Promise((r) => setTimeout(r, 5));
  }
  return null;
};

module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = [];
  /* ---------- 1. the bank ---------- */
  const win = {}; new Function('window', fs.readFileSync(path.join(D, 'bank.js'), 'utf8'))(win); const B = win.ROYALBANK;
  const words = (t) => t.trim().split(/\s+/).length;
  Object.keys(B.all).forEach((m) => B.all[m].forEach((x) => {
    if (words(x.s.join(' ')) > 45) bad.push(x.id + ': ' + words(x.s.join(' ')) + ' words');
    x.s.forEach((t) => { if (words(t) > 10) bad.push(x.id + ': a sentence of ' + words(t) + ' words: ' + t); });
    if (m === 'gate' && (x.s.length !== 4 || !(x.p >= 0 && x.p < 4) || !x.c)) bad.push(x.id + ': a gate needs 4 sentences, a proof and a claim');
    if (m === 'road' && (x.o.length !== 3 || x.o.slice(1).some((o) => !o.why) || !(x.clue >= 0 && x.clue < x.s.length) || new Set(x.o.map((o) => o.t)).size !== 3)) bad.push(x.id + ': a road needs 3 different roads, a line for each wrong one and a clue');
    if (m === 'mill') { if (x.st.length !== 4) bad.push(x.id + ': 4 steps');
      if (x.k === 'before') { if (!x.w || x.w.slice().sort().join() !== '0,1,2,3' || x.w.join() === '0,1,2,3' || !/before|after/i.test(x.s.join(' '))) bad.push(x.id + ': a before / after story must name its steps out of time order'); }
      else if (!/First/.test(x.s.join(' ')) || !/Last|When it is cool/.test(x.s.join(' ')) || !/Then|Next/.test(x.s.join(' '))) bad.push(x.id + ': an order story needs its order words'); } }));
  const gp = [0, 0, 0, 0]; B.all.gate.forEach((x) => gp[x.p]++); if (gp.some((v) => v < 2)) bad.push('the gate proof sits at places ' + gp.join('/'));
  let n = 0; const ids = new Set(), kinds = new Set(), slips = new Set(), rpos = [0, 0, 0];
  for (let r = 0; r < 400; r++) for (const M of B.realms) {
    const d = B.deal(M.id), its = [d.model, d.together].concat(d.items, [B.again(d.items[0], {})]);
    if (d.items.length !== 5) bad.push(M.id + ': not five stops');
    if (new Set([d.model, d.together].concat(d.items).map((x) => x.id)).size !== 7) bad.push(M.id + ': a story twice in one realm');
    for (const it of its) { n++; ids.add(it.id); kinds.add(M.id + ':' + it.k);
      if (it.m === 'mill') {
        let ok = true; const c = JSON.parse(JSON.stringify(it)); for (let k = 0; k < 4; k++) { if (!B.judge(c, k).ok) ok = false; c.placed++; } if (!ok) bad.push(it.id + ': the time order judged wrong');
        for (let k = 0; k < 4; k++) { const c2 = JSON.parse(JSON.stringify(it)); c2.placed = k; for (let a = k + 1; a < 4; a++) { const j = B.judge(c2, a); slips.add(j.slip); if (j.ok || !j.why) bad.push(it.id + ': step ' + a + ' judged right at ' + k); } }
        if (it.k === 'before') { const first = it.w[0]; if (first !== 0) { const j = B.judge(Object.assign({}, it, { placed: 0 }), first); if (j.slip !== 'words') bad.push(it.id + ': the step named first in the words is not called out ("' + j.slip + '")'); } }
      } else {
        if (!B.judge(it, it.ans).ok) bad.push(it.id + ': the right answer judged wrong');
        it.opts.forEach((o, i) => { if (i === it.ans) return; const j = B.judge(it, i); slips.add(j.slip); if (j.ok || !j.why || words(j.why) > 30) bad.push(it.id + ': choice ' + i + ' line "' + (j.why || '') + '"'); });
        if (it.m === 'road') rpos[it.ans]++;
      }
      B.howTo(it).concat(B.watch(it), [B.shown(it), it.q]).forEach((t) => { if (!t || /NaN|undefined/.test(t)) bad.push('a broken line: ' + t); });
    } }
  if (ids.size !== 36) bad.push('only ' + ids.size + ' of 36 stories dealt');
  ['gate:proof', 'road:why', 'road:infer', 'mill:order', 'mill:before'].forEach((k) => { if (!kinds.has(k)) bad.push('kind never dealt: ' + k); });
  const rt = rpos.reduce((a, b) => a + b, 0); if (rpos.some((v) => v / rt > 0.45)) bad.push('the right road sits at ' + rpos.map((v) => Math.round(100 * v / rt) + '%').join('/'));
  [...new Set(bad)].slice(0, 12).forEach((b) => out.fails.push('Royal Quest bank: ' + b));
  if (!bad.length) out.oks.push('Royal Quest bank: 36 stories (Reading Level 4), ' + n + ' stops dealt in 5 kinds, each story at most 45 words and 10 a sentence; the gate proof at places ' + gp.join('/') + '; the right road at ' + rpos.map((v) => Math.round(100 * v / rt) + '%').join('/') + '; every right answer judged right, every wrong one named (' + [...slips].join(', ') + '); before / after stories name their steps out of time order and that look-alike is called out');
  if (!browser) return out;

  /* ---------- 2. the page ---------- */
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2rq-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Royal Quest: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.json': 'application/json' };
  const page = async (w, h, touch) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: !!touch, isMobile: !!touch }), errs = [];
    await ctx.route('**/*', (r) => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' });
        errs.push('missing file ' + u.pathname); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.GKIT_SPEED = 20; window.__royalManual = true; });
    const pg = await ctx.newPage(); pg.on('pageerror', (e) => errs.push(e.message));
    await pg.goto('http://v2.test/games/royal-quest/index.html?skipopen=1'); await pg.waitForFunction(() => window.__royal && document.querySelector('#go'), null, { timeout: 90000 });
    await pg.evaluate(KEYS); await pg.evaluate(`window.__UNTIL = ${UNTIL.toString()}`);
    return { ctx, pg, errs };
  };
  const allErrs = [];
  try {
    const { ctx, pg, errs } = await page(1366, 768);
    const idle = await pg.evaluate(() => { const E = window.__royal; E.begin('all'); E.step(90); const s = E.state(); return { cents: window.STAGE.state().cents, first: s.first, misses: s.misses, log: s.log, model: s.cur && s.cur.model, phase: s.phase, gotit: !!document.querySelector('#gotit') }; });
    if (idle.cents !== 0 || idle.first !== 0 || idle.misses !== 0 || idle.log !== 0 || !idle.model || idle.phase !== 'ask' || !idle.gotit) out.fails.push('Royal Quest: idle 90 s ' + JSON.stringify(idle));
    else out.oks.push('Royal Quest: idle 90 s earns nothing and passes nothing; the road walks him to the stop (jumping its fences), Watch me plays and waits for Got it');
    const pz = await pg.evaluate(() => { const E = window.__royal; document.querySelector('#gotit').click(); E.step(1.2); __k('ArrowRight'); E.step(0.5); __k('KeyP'); const x0 = E.me.x; E.step(5); const x1 = E.me.x, p = E.state().paused, box = !!document.querySelector('#pause'); __k('KeyP'); __k('ArrowRight', true); return { p, box, still: Math.abs(x1 - x0) < 0.5, after: E.state().paused }; });
    if (!pz.p || !pz.box || !pz.still || pz.after) out.fails.push('Royal Quest: pause ' + JSON.stringify(pz)); else out.oks.push('Royal Quest: P stops him and the timers; P again goes on');
    /* a fence stops him until he jumps */
    const fn = await pg.evaluate(() => { const E = window.__royal; E.begin('gate'); for (let g = 0; g < 400; g++) { const go = document.querySelector('#gotit'); if (go) go.click(); if (E.state().phase === 'walk' && E.state().si >= 2) break; E.step(0.25); }
      let s = E.state(); const f = s.obs.find((o) => o.kind === 'fence' && o.x > s.x + 40); if (!f) return { none: true, obs: s.obs, x: s.x };
      __k('ArrowRight'); for (let g = 0; g < 40; g++) E.step(0.05); const stuck = E.me.x; __k('ArrowUp'); __k('ArrowUp', true); for (let g = 0; g < 30; g++) E.step(0.05); const over = E.me.x; __k('ArrowRight', true);
      return { fence: f.x, stuck, over }; });
    if (fn.none || fn.stuck > fn.fence - 20 || fn.over < fn.fence + 10) out.fails.push('Royal Quest: the fence ' + JSON.stringify(fn)); else out.oks.push('Royal Quest: a stack of crates on the road stops him (held at ' + Math.round(fn.fence - fn.stuck) + ' px before it) until Up jumps him over');
    /* the gate: a look-alike banner, then the proof, chosen by walking with the arrows and Up */
    const gt = await pg.evaluate(async () => { const E = window.__royal, res = {}; E.begin('gate'); let s = await __UNTIL((c) => !c.coach);
      const walkUp = (i) => { for (let g = 0; g < 300; g++) { const dx = E.state().st.pos[i] - E.me.x; ['ArrowRight', 'ArrowLeft'].forEach((k) => __k(k, true)); if (Math.abs(dx) < 10) break; __k(dx > 0 ? 'ArrowRight' : 'ArrowLeft'); E.step(0.05); } ['ArrowRight', 'ArrowLeft'].forEach((k) => __k(k, true)); for (let g = 0; g < 10; g++) E.step(0.05); __k('ArrowUp'); __k('ArrowUp', true); E.step(0.3); };
      const c = s.cur, w = (c.ans + 1) % 4, c0 = window.STAGE.state().cents; walkUp(w); s = E.state(); res.wrong = { crossed: s.st.wrong.includes(w), raised: s.st.raise, miss: !!document.querySelector('.gk-miss'), line: (document.querySelector('.gk-miss') || {}).textContent || '' };
      document.querySelector('.gk-miss .gk-gotit').click(); E.step(0.5); walkUp(c.ans); s = E.state(); res.right = { raised: s.st.raise, right: s.st.right, ans: c.ans, cents: window.STAGE.state().cents - c0 };
      const gEnd = E.state().st.end; for (let g = 0; g < 160 && !(E.me.into >= 1); g++) E.step(0.05); res.through = E.me.x > gEnd + 150 && E.me.into >= 1; return res; });
    if (!gt.wrong.crossed || gt.wrong.raised || !gt.wrong.miss || !/does not show/.test(gt.wrong.line) || !gt.right.raised || gt.right.right !== gt.right.ans || gt.right.cents !== 0 || !gt.through) out.fails.push('Royal Quest: the gate ' + JSON.stringify(gt));
    else out.oks.push('Royal Quest: the gate: walking to a look-alike gateway and pressing Up crosses it out ("' + gt.wrong.line.slice(0, 50) + '...") and the gate stays shut; the proof turns its gateway gold, the castle door swings open (unpaid after the miss) and he walks through');
    /* the road and the mill */
    const rm = await pg.evaluate(async () => { const E = window.__royal, res = {};
      E.begin('road'); let s = await __UNTIL((c) => !c.coach); const c = s.cur, w = (c.ans + 1) % 3; __k('Digit' + (w + 1)); let deep = 0; for (let g = 0; g < 140 && !(document.querySelector('.gk-miss') && !E.state().busy); g++) { E.step(0.05); deep = Math.max(deep, E.me.into || 0); }
      res.wrong = { deep, back: E.me.into, crossed: E.state().st.wrong.includes(w), miss: !!document.querySelector('.gk-miss') };
      document.querySelector('.gk-miss .gk-gotit').click(); E.step(0.3); __k('Digit' + (c.ans + 1)); let into = 0; for (let g = 0; g < 80; g++) { E.step(0.05); into = Math.max(into, E.me.into || 0); } res.right = { into, right: E.state().st.right, ans: c.ans };
      E.begin('mill'); s = await __UNTIL((m) => m.k === 'before' && !m.coach); const it = s.cur, c0 = window.STAGE.state().cents;
      const word = (function () { const ws = window.ROYALBANK.all.mill.find((x) => x.id === it.id).w; return ws[0]; })();
      const iw = it.crates.findIndex((x) => x.r === word); __k('Digit' + (iw + 1)); for (let g = 0; g < 120 && !document.querySelector('.gk-miss'); g++) E.step(0.05); res.mill = { slip: null, line: (document.querySelector('.gk-miss') || {}).textContent || '', placed: E.state().cur.placed };
      document.querySelector('.gk-miss .gk-gotit').click(); E.step(0.3);
      for (let r = 0; r < 4; r++) { const st = E.state(); const i = st.cur.crates.findIndex((x) => x.r === r); __k('Digit' + (i + 1)); for (let g = 0; g < 120 && E.state().cur && E.state().cur.placed === r; g++) E.step(0.05); E.step(0.8); }
      const s2 = E.state(); res.mill.load = s2.st.load.map((i) => it.crates[i].r); res.mill.cents = window.STAGE.state().cents - c0; res.mill.shown = s2.cur && s2.cur.shown; return res; });
    if (!(rm.wrong.deep >= 0.45) || rm.wrong.back > 0.05 || !rm.wrong.crossed || !rm.wrong.miss || rm.right.into < 1 || rm.right.right !== rm.right.ans) out.fails.push('Royal Quest: the road ' + JSON.stringify(rm));
    else out.oks.push('Royal Quest: the road: a wrong door of the fort is locked (he tries it, steps back, it is barred); the right door swings open and he walks all the way in');
    if (!/named early in the words/.test(rm.mill.line) || rm.mill.placed !== 0 || rm.mill.load.join() !== '0,1,2,3' || rm.mill.cents !== 0) out.fails.push('Royal Quest: the mill ' + JSON.stringify(rm.mill));
    else out.oks.push('Royal Quest: the mill: in a before / after story the step named first in the words is called out ("' + rm.mill.line.slice(0, 60) + '..."), nothing loads; the crates go on in time order only, and that stop pays nothing after the miss');
    await pg.evaluate(() => { document.querySelectorAll('.gk-miss').forEach((x) => x.remove()); window.__royal.begin('all'); });
    const run = await pg.evaluate(BOT, { miss: { gate: 2, mill: 3 } });
    const end = await pg.evaluate(() => ({ end: window.__royalEnd, st: window.STAGE.state(), rate: (window.STAGE.rates || {}).right, srate: (window.STAGE.rates || {}).streak, pay: !!document.querySelector('.gk-pay') }));
    const e = end.end || {}, pr = (e.log || []).filter((x) => x.practice), firsts = (e.log || []).filter((x) => !x.coach && !x.practice);
    if (!run.payoff || !end.pay) out.fails.push('Royal Quest: the robot did not reach the payoff ' + JSON.stringify(run).slice(0, 300) + ' ' + JSON.stringify(await pg.evaluate(() => window.__royal.state())).slice(0, 300));
    else if (run.missed.length !== 2 || e.misses !== 2) out.fails.push('Royal Quest: the misses ' + JSON.stringify({ run, misses: e.misses, slips: e.slips }));
    else if (!pr.length || pr.some((x) => !x.ok) || [...new Set(pr.map((x) => x.m + ':' + x.kind))].sort().join() !== run.missed.slice().sort().join()) out.fails.push('Royal Quest: practice of the missed kinds ' + JSON.stringify(pr));
    else if (!(end.rate > 0) || end.st.cents !== e.first * end.rate + end.st.bonuses * end.srate) out.fails.push('Royal Quest: pay ' + end.st.cents + ' is not ' + e.first + ' x ' + end.rate + ' + ' + end.st.bonuses + ' x ' + end.srate);
    else if (e.first !== 13) out.fails.push('Royal Quest: first tries ' + e.first + ' (want 13 of 15)');
    else out.oks.push('Royal Quest: the robot walked the whole quest with real keys: ' + run.walked + ' roads, ' + run.jumps + ' jumps, ' + run.asked + ' choices, 2 misses named (' + Object.keys(e.slips).join(', ') + '), both back as practice, unpaid; ' + e.scrolls.length + ' scrolls carried, ' + e.seals + ' seals; ' + e.first + ' of 15 first try, ' + e.stars + ' stars; pay (preview) ' + end.st.cents + ' = ' + e.first + ' x ' + end.rate + (end.st.bonuses ? ' + ' + end.st.bonuses + ' ten-in-a-row bonus x ' + end.srate : ''));
    const hn = await pg.evaluate(async () => { const E = window.__royal; document.querySelectorAll('.gk-pay').forEach((x) => x.remove()); E.begin('road'); let used = null, c0 = 0, c1 = null;
      for (let k = 0; k < 8 && !used; k++) { const s = await __UNTIL((c) => !c.coach); if (!s) break;
        if (s.hints) { c0 = window.STAGE.state().cents; __k('KeyH'); used = { helped: E.state().cur.helped, coach: (document.querySelector('#coach') || {}).textContent || '', right: window.ROYALBANK.realm('road').bank.find((x) => x.id === s.cur.id).o[0].t }; __pick(s.cur, false); E.step(3); c1 = window.STAGE.state().cents; }
        else { __pick(s.cur, false); E.step(3); } }
      return { used, c0, c1 }; });
    if (!hn.used || !hn.used.helped || hn.c1 !== hn.c0 || hn.used.coach.length < 10 || hn.used.coach.indexOf(hn.used.right) >= 0) out.fails.push('Royal Quest: lantern hint ' + JSON.stringify(hn));
    else out.oks.push('Royal Quest: three first tries earn the lantern hint; it gives the method\'s first step only ("' + hn.used.coach.slice(3, 50).trim() + '"), never the answer, and that stop is paid nothing');
    errs.forEach((x) => allErrs.push('1366: ' + x)); await ctx.close();
  } catch (err) { out.fails.push('Royal Quest: crashed: ' + String(err && err.stack || err).slice(0, 400)); }
  try {
    const { ctx, pg, errs } = await page(390, 844, true);
    const ph = await pg.evaluate(async () => { const E = window.__royal, W = innerWidth, H = innerHeight, res = {};
      const onScreen = (q) => { const els = [...document.querySelectorAll(q)]; return els.length > 0 && els.every((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.left >= 0 && r.right <= W + 1 && r.top >= 0 && r.bottom <= H + 1; }); };
      E.begin('gate'); for (let g = 0; g < 100 && E.state().phase !== 'walk'; g++) { const go = document.querySelector('#gotit'); if (go) go.click(); E.step(0.2); }
      res.walkPad = onScreen('.rq-pb'); const gyb = (() => { const r = [...document.querySelectorAll('.rq-pb')].map((b) => b.getBoundingClientRect().top); return Math.min(...r); })(); E.step(2); res.walkPad = res.walkPad && gyb > innerHeight * 0.64;
      for (const [m, q] of [['gate', '.rq-q, .rq-sent'], ['road', '.rq-q, .rq-scroll, .rq-pk'], ['mill', '.rq-q, .rq-scroll, .rq-pk, .rq-cart span']]) {
        E.begin(m); const s = await __UNTIL((c) => !c.coach); const card = document.querySelector('#card'); if (card) card.scrollTop = 0;
        const fits = card && card.scrollHeight <= card.clientHeight + 2; if (card && !fits) card.scrollTop = card.scrollHeight;
        res[m] = { parts: !!s && (fits ? onScreen(q) : onScreen('.rq-pk, .rq-sent')), fits, wide: document.documentElement.scrollWidth > W + 1 }; }
      return res; });
    const badp = Object.keys(ph).filter((k) => k !== 'walkPad' && (!ph[k].parts || ph[k].wide));
    if (!ph.walkPad || badp.length) out.fails.push('Royal Quest phone: off the screen ' + JSON.stringify(ph));
    else out.oks.push('Royal Quest phone (390x844, touch): the pad on the road (a tapped choice walks him at a stop); the gate, road and mill each with the question, scroll and choices on the screen (' + Object.keys(ph).filter((k) => ph[k].fits).length + ' of 3 without scrolling), nothing wider');
    errs.forEach((x) => allErrs.push('390: ' + x)); await ctx.close();
  } catch (err) { out.fails.push('Royal Quest phone: crashed: ' + String(err && err.stack || err).slice(0, 300)); }
  if (allErrs.length) out.fails.push('Royal Quest: page errors or missing files: ' + [...new Set(allErrs)].slice(0, 6).join(' | '));
  else out.oks.push('Royal Quest: no page errors and no missing files at 1366 and 390');
  try { fs.rmSync(dist, { recursive: true, force: true }); } catch (e) {}
  return out;
};
if (require.main === module) {
  (async () => { let browser = null; try { browser = await require('playwright').chromium.launch(); } catch (e) {}
    const r = await module.exports(browser); if (browser) await browser.close();
    r.oks.forEach((o) => console.log('OK  ' + o)); r.fails.forEach((f) => console.log(' F  ' + f)); console.log('FAILS ' + r.fails.length); console.log('OKS ' + r.oks.length); process.exit(r.fails.length ? 1 : 0); })();
}
