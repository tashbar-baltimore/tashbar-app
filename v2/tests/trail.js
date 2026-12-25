/* 2.0 TEST: The Trail Riders (v2/app/games/trail/), the dirt-bike trail (seat G-MOTO), played as a made-up student.
   1. The bank: every level names a built lesson and a skill; every item has 3 different boards with its key among them; the two wrong
      boards are each a named mistake with a WHY line of at most 10 words and a teaching for that mistake ("How to do it" when it comes
      twice); a smaller answer lands short and a bigger one overshoots; the item on the page never holds which board is right.
   2. The page: builds v2/, plays a run of Ribbon Ridge at 1366x768 to the end card, with the SAME mistake twice (the second opens the
      teaching for it); then 4 jumps at 390x844. No page errors; nothing wider than the screen. SHOTS=<dir> saves a picture of each screen.
   3. Chapter 2 (The High Trail): 3 jumps of H4 at 390x844 from its ?lv= link.
   Run alone: node v2/tests/trail.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), D = path.join(R, 'v2', 'app', 'games', 'trail');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] };
  /* ---------- 1. the bank ---------- */
  const win = {}; win.window = win; ['bank.js', 'help.js'].forEach(f => new Function('window', fs.readFileSync(path.join(D, f), 'utf8'))(win));
  const B = win.TRAILBANK, H = win.TRAILHELP; let n = 0, bad = 0;
  B.levels.forEach(l => {
    if (!fs.existsSync(path.join(R, 'v2', 'app', l.lesson + '.html'))) out.fails.push('Trail ' + l.id + ': no lesson page ' + l.lesson);
    if (!l.skill) out.fails.push('Trail ' + l.id + ': no skill code');
    if (l.items.length < 30) out.fails.push('Trail ' + l.id + ': only ' + l.items.length + ' items');
    if (!H.steps(l.id).length) out.fails.push('Trail ' + l.id + ': no How to do it');
    l.items.forEach((d, i) => { n++; const it = B.item(l.id, i), a = B.judge(l.id, i, '').right, tag = 'Trail ' + l.id + '#' + i + ' (' + d.t + ' ' + a + ')';
      const f0 = out.fails.length;
      if (/"right"|"v":/.test(JSON.stringify(it))) out.fails.push(tag + ': the item on the page holds its key');
      if (it.keys.length !== 3 || new Set(it.keys).size !== 3) out.fails.push(tag + ': boards ' + it.keys.join(' / '));
      if (it.keys.indexOf(a) < 0) out.fails.push(tag + ': the right answer is not a board');
      if (!B.judge(l.id, i, a).ok) out.fails.push(tag + ': the judge says its own key is wrong');
      if (!H.prompt(it).say || !H.prompt(it).html) out.fails.push(tag + ': no prompt');
      it.keys.filter(k => k !== a).forEach(k => { const j = B.judge(l.id, i, k), w = d.wrong.find(x => x.key === k);
        if (!j.slip || j.slip === 'other') out.fails.push(tag + ': board ' + k + ' is not a named mistake');
        if (String(j.why).split(/\s+/).length > 10) out.fails.push(tag + ': WHY over 10 words: ' + j.why);
        if (!H.teach(l.id, j.slip)) out.fails.push(tag + ': no teaching for the mistake ' + j.slip);
        if (!isNaN(w.v) && !isNaN(d.right.v) && j.land !== (w.v > d.right.v ? 'over' : 'short')) out.fails.push(tag + ': board ' + k + ' lands ' + j.land); });
      if (out.fails.length > f0) bad++; });
  });
  if (!bad) out.oks.push('Trail bank: ' + n + ' items in ' + B.levels.length + ' levels, every wrong board a named mistake with its line and teaching');
  /* the fork (year-long levels, fork.js): every sign pair recomputed here from its own words; the right sign left and right about evenly */
  { const fw = {}; fw.window = fw; new Function('window', fs.readFileSync(path.join(D, 'fork.js'), 'utf8'))(fw); const F = fw.TRAILFORK, CV = { quarters: 25, dimes: 10, nickels: 5 };
    const val = (lv, t) => { let m;
      if (lv === 'R3') { m = t.match(/^(\d+):(\d\d)$/); return m && -(+m[1] * 60 + +m[2]); }
      if (lv === 'R4') { m = t.match(/^(\d+) (quarters|dimes|nickels)$/); return m && +m[1] * CV[m[2]]; }
      if (lv === 'R5') { m = t.match(/(\d+)¢$/); return m && 100 - +m[1]; }
      if (lv === 'H1') { m = t.match(/^(\d+) for \$(\d+)$/); return m && -(+m[2] / +m[1]); }
      if (lv === 'H2') { m = t.match(/^(\d+) miles in (\d+) hours?$/); return m && +m[1] / +m[2]; }
      if (lv === 'H3') { m = t.match(/^(\d+)% of (\d+)$/); return m && +m[1] * +m[2] / 100; }
      if (lv === 'H4') { m = t.match(/^(\d+) → (\d+)$/); return m && (+m[2] - +m[1]) / +m[1]; } };
    let fn = 0, fbad = 0; const side = [0, 0];
    F.levels.forEach(lv => { if (!B.level(lv)) out.fails.push('Trail fork: no level ' + lv);
      for (let i = 0; i < 400; i++) { fn++; const f = F.make(lv), a = val(lv, f.signs[0]), b = val(lv, f.signs[1]); side[f.right]++;
        if (a == null || b == null || a === b || (a > b ? 0 : 1) !== f.right || String(f.why).split(/\s+/).length > 18) { if (++fbad < 4) out.fails.push('Trail fork ' + lv + ': ' + JSON.stringify(f)); } } });
    if (F.make('R1') || F.make('R2')) out.fails.push('Trail fork: R1/R2 must have no fork (they teach the ride and the rocks)');
    if (Math.min(side[0], side[1]) < fn * 0.4) out.fails.push('Trail fork: the right sign is mostly on one side ' + side.join('/'));
    if (!fbad) out.oks.push('Trail fork: ' + fn + ' sign pairs in ' + F.levels.length + ' levels recomputed, all right; right sign left ' + side[0] + ' / right ' + side[1]); }
  /* THE STOPS (stops.js, G-MOTO depth 2026-12-25): every load and fuel item recomputed here from its own words; whole numbers 2..MAX;
     the judge takes the answer and turns down one more and one fewer, each with a named slip and a WHY of at most 10 words */
  { const sw = {}; sw.window = sw; new Function('window', fs.readFileSync(path.join(D, 'stops.js'), 'utf8'))(sw); const T = sw.TRAILSTOPS; let sn = 0, sbad = 0;
    const calc = (lv, kind, t) => { let m;
      if (lv === 'H1' && kind === 'load') { m = t.match(/^For every (\d+) sacks of sugar, load (\d+) sacks of flour\. The bakery wants (\d+) sacks of sugar\. Load the flour\.$/); return m && +m[3] * +m[2] / +m[1]; }
      if (lv === 'H1') { m = t.match(/^(\d+) liters take the bike (\d+) km\. The next hut is (\d+) km away\. Pump the liters\.$/); return m && +m[3] * +m[1] / +m[2]; }
      if (lv === 'H2' && kind === 'load') { m = t.match(/^(\d+) families get (\d+) sacks of potatoes\. Each family gets the same\. Load sacks for (\d+) families\.$/); return m && +m[2] / +m[1] * +m[3]; }
      if (lv === 'H2') { m = t.match(/^The bike rode (\d+) km on (\d+) liters\. The next hut is (\d+) km away\. Pump the liters\.$/); return m && +m[3] / (+m[1] / +m[2]); }
      if (lv === 'H3') { m = t.match(/holds (\d+) (sacks|liters)\. Fill it (\d+)% full\.$/); return m && +m[1] * +m[3] / 100; }
      if (lv === 'H4') { m = t.match(/ (\d+) (?:crates of apples|liters)\. This (?:week it wants|ride is) (\d+)% (more|longer|fewer|shorter)\./); return m && +m[1] * (1 + (/more|longer/.test(m[3]) ? 1 : -1) * +m[2] / 100); } };
    B.levels.forEach(l => ['load', 'fuel'].forEach(kind => { const all = T.all(l.id, kind);
      if (/^H/.test(l.id) && all.length < 15) out.fails.push('Trail stops ' + l.id + ' ' + kind + ': only ' + all.length + ' items');
      if (/^R/.test(l.id) && all.length) out.fails.push('Trail stops: ' + l.id + ' (Grade 2) must have no stop');
      all.forEach(x => { sn++; const a = T.answer(x), c = calc(l.id, kind, x.t), it = { _x: x }, bad = [];
        if (!Number.isInteger(a) || a < 2 || a > T.MAX || a + 2 > T.CAP) bad.push('answer ' + a);
        if (l.id === 'H3' && kind === 'fuel' && !(a < x.n[0])) bad.push('the tank of ' + x.n[0] + ' is full at the answer');
        if (c !== a) bad.push('words give ' + c + ', answer ' + a);
        if (!T.judge(it, a).ok) bad.push('the judge turns down its own answer');
        [a - 1, a + 1].forEach(g => { const j = T.judge(it, g); if (j.ok || !j.slip || String(j.why).split(/\s+/).length > 10 || (g > a) !== !!j.more) bad.push(g + ': ' + JSON.stringify(j)); });
        if (x.steps.length < 2 || x.steps.join(' ').indexOf(String(a)) < 0) bad.push('steps do not reach ' + a);
        if (x.t.split(/(?<=\.)\s+/).some(z => z.split(/\s+/).length > 12)) bad.push('a sentence over 12 words');
        if (bad.length && ++sbad < 5) out.fails.push('Trail stop ' + l.id + ' ' + kind + ' "' + x.t + '": ' + bad.join('; ')); }); }));
    if (!sbad) out.oks.push('Trail stops: ' + sn + ' load and fuel items recomputed from their words, all whole, judged right, one off either way a named miss'); }
  /* the lesson-side lines: each lesson that half.js sends here opens a level that exists */
  try { const hs = fs.readFileSync(path.join(R, 'v2', 'app', 'games', 'half.js'), 'utf8'); (hs.match(/'[^']+': \{ game: 'trail'[^}]*\}/g) || []).forEach(line => {
    const lv = (line.match(/lv: '([^']+)'/) || [])[1]; (lv || '').split(',').filter(Boolean).forEach(x => { if (!B.level(x)) out.fails.push('Trail half.js: no level ' + x + ' (' + line.slice(0, 60) + ')'); }); }); } catch (e) {}

  /* ---------- 2. the page ---------- */
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2trail-')), SHOTS = process.env.SHOTS;
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Trail: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
  async function play(w, h, jumps, full, lv, so) {
    const tag = 'Trail ' + w + 'x' + h + (lv ? ' ' + lv : ''), ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: !!so && w < 700 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    const shot = async (nm) => { if (SHOTS) await pg.screenshot({ path: path.join(SHOTS, 'trail-' + w + '-' + nm + '.png') }); };
    /* THE STOPS: he loads or pumps himself (Space held, or a tap per sack), takes extra off with − / ↓, and hitches up (Enter / the gold button).
       so.idle: Hitch up with nothing loaded gives no credit; so.first 'over': the first stop is 2 too many, a miss with its slip, and a sack
       falls off at the next landing; else right: counted once (a second Enter counts nothing). */
    const touch = w < 700; let stopsDone = 0, dropWatch = null, padsLater = false, padCheck = null;
    async function doStop() {
      const S0 = () => pg.evaluate(() => { const s = window.__trail.state(); return { stop: s.cur.stop, ans: window.__trail.ST.answer(s.cur.x), n: s.cur.n, done: s.cur.done, isAgain: s.cur.again, asked: s.R.asked, right: s.R.right, tr: window.__trail.W.trailerN(), heavy: s.R.heavy, again: s.R.again.filter(a => a.it && a.it.stop).length, slips: Object.assign({}, s.P.slips) }; });
      const s0 = await S0(), mode = stopsDone === 0 && so && so.first || 'right', want = mode === 'over' ? s0.ans + 2 : s0.ans, st = tag + ' stop ' + s0.stop;
      if (stopsDone === 0) await shot('stop');
      if (stopsDone === 0 && so && so.idle) { await pg.waitForTimeout(2500); if (touch) await pg.tap('#stopgo'); else await pg.keyboard.press('Enter'); await pg.waitForTimeout(300);
        const s1 = await S0(); if (s1.asked === s0.asked && !s1.done && s1.n === 0) out.oks.push(st + ': Hitch up with nothing loaded counts nothing'); else out.fails.push(st + ': empty hitch-up counted ' + JSON.stringify(s1)); }
      if (touch) for (let i = 0; i < want; i++) { await pg.tap('#stopadd'); await pg.waitForTimeout(60); }
      else { await pg.keyboard.down(' '); await pg.waitForFunction(x => window.__trail.state().cur.n >= x, want, { timeout: 40000 }); await pg.keyboard.up(' '); }
      await pg.waitForTimeout(350); for (let n = (await S0()).n; n > want; n--) { if (touch) await pg.tap('#stopm'); else await pg.keyboard.press('ArrowDown'); }
      const s2 = await S0(); if (s2.n !== want || (s0.stop === 'load' && s2.tr !== want)) out.fails.push(st + ': loaded ' + s2.n + ' (trailer ' + s2.tr + '), wanted ' + want);
      if (s2.asked !== s0.asked) out.fails.push(st + ': counted before he hitched up');
      if (touch) await pg.tap('#stopgo'); else { await pg.keyboard.press('Enter'); await pg.keyboard.press('Enter'); }
      await pg.waitForTimeout(400); const s3 = await S0();
      if (mode === 'over') { const sl = Object.keys(s3.slips).find(k => (s3.slips[k] || 0) > (s0.slips[k] || 0));
        if (s3.asked === s0.asked + 1 && s3.right === s0.right && sl && s3.heavy === 2 && s3.again === s0.again + 1) out.oks.push(st + ': 2 too many is a miss (' + sl + '), the bike is heavy, the stop comes back');
        else out.fails.push(st + ': too many ' + JSON.stringify(s3) + ' slip ' + sl);
        if (s0.stop === 'load') dropWatch = { n: want, asked: s3.asked };
        await pg.waitForSelector('.gk-miss .gk-gotit, #why:not([hidden]) #gotit', { timeout: 30000 }); await shot('stopmiss');
        if (await pg.$('#why:not([hidden]) #gotit')) await pg.click('#why #gotit'); else await pg.click('.gk-miss .gk-gotit'); }
      else { const add = s0.isAgain ? 0 : 1; if (s3.done && s3.asked === s0.asked + add && s3.right === s0.right + add) out.oks.push(st + ': ' + want + ' ' + (s0.stop === 'load' ? 'loaded' : 'pumped') + ' by ' + (touch ? 'taps' : 'holding Space') + ', counted ' + (add ? 'once' : 'not at all (a stop come back)')); else out.fails.push(st + ': right answer scored ' + JSON.stringify(s3)); }
      stopsDone++; await pg.waitForTimeout(500);
      if (padsLater && !(await stopOpen())) { padsLater = false; await pg.waitForTimeout(1500); await padCheck(); }
    }
    const stopOpen = () => pg.evaluate(() => { const s = window.__trail && window.__trail.state(); return !!(s && s.cur && s.cur.stop && !s.cur.done && document.querySelector('#stopadd:not(:disabled)')); });
    try {
      if (lv) await pg.goto('http://v2.test/games/trail/index.html?lv=' + lv);   /* a High Trail level straight from its link */
      else { await pg.goto('http://v2.test/games/trail/index.html'); await pg.waitForSelector('.tr-title #go', { timeout: 60000 }); await shot('title');
      await pg.click('#go'); await pg.waitForSelector('.gk-open, .gk-opening, .tr-mapcard', { timeout: 20000 });
      for (let k = 0; k < 6 && !(await pg.$('.tr-mapcard')); k++) { const s = await pg.$('.gk-skip, .gk-open button, .gk-opening button'); if (s) await s.click().catch(() => {}); await pg.waitForTimeout(500); }
      await pg.waitForSelector('.tr-mapcard #go', { timeout: 20000 }); await shot('map');
      await pg.click('.tr-mapcard #go'); }
      /* GAME LOOP FIRST: he rides it himself. Nothing moves until he holds Ride; then the robot holds → like a boy */
      await pg.waitForSelector('#ridebtn', { timeout: 20000 }); await pg.waitForTimeout(4200);
      const sat = await pg.evaluate(() => window.__trail.W.speedNow());
      if (sat > 0.3) out.fails.push(tag + ': the bike rode by itself (speed ' + sat.toFixed(1) + ') before he held Ride'); else out.oks.push(tag + ': the bike waits until he holds Ride');
      padCheck = async () => { const pads = await pg.evaluate(() => [...document.querySelectorAll('.tr-pad:not([hidden])')].map(b => { const r = b.getBoundingClientRect(); return Math.min(r.width, r.height); }));
        if (pads.length !== 2 || pads.some(x => x < 44)) out.fails.push(tag + ': Ride and Hop buttons missing or under 44px: ' + JSON.stringify(pads)); };
      if (await stopOpen()) padsLater = true; else await padCheck();   /* at a stop the Ride and Hop pads step aside; they are checked once he rides on */
      await pg.keyboard.down('ArrowRight');
      let done = 0, misses = 0, slip = null, taught = false, forked = false;
      while (done < jumps) {
        const st = await pg.waitForFunction(() => { if (!window.__trail) return 0; const s = window.__trail.state(); return (s.armed && document.querySelector('.tr-board:not(:disabled)')) || (s.cur && s.cur.stop && !s.cur.done && document.querySelector('#stopadd:not(:disabled)')) || document.querySelector('.tr-end, .gk-pay') ? 1 : 0; }, null, { timeout: 60000 });
        if (await pg.$('.tr-end, .gk-pay')) break;
        if (dropWatch) { const d = await pg.evaluate(() => ({ tr: window.__trail.W.trailerN(), asked: window.__trail.state().R.asked })); if (d.asked > dropWatch.asked) {
          if (d.tr === dropWatch.n - 1) out.oks.push(tag + ': the over-loaded trailer lost a sack at the next jump'); else out.fails.push(tag + ': over-loaded trailer has ' + d.tr + ' after the next jump (loaded ' + dropWatch.n + ')'); dropWatch = null; } }
        if (await stopOpen()) { await pg.keyboard.up('ArrowRight'); await doStop(); await pg.keyboard.down('ArrowRight'); continue; }
        const c = await pg.evaluate(() => { const s = window.__trail.state(), B = window.__trail.B, right = B.judge(s.cur.lv, s.cur.i, '').right;
          return { keys: s.cur.keys, right, asked: s.R ? s.R.asked : 0, slips: s.cur.keys.map(k => k === right ? null : B.judge(s.cur.lv, s.cur.i, k).slip), again: false }; });
        let pick = c.keys.indexOf(c.right);
        if (full && misses < 2 && done >= 1) { const j = c.slips.findIndex(s => s && (slip == null || s === slip)); if (j >= 0) { pick = j; slip = c.slips[j]; misses++; } }
        if (done === 0) await shot('wait');
        await pg.click('.tr-board[data-i="' + pick + '"]'); done++;
        if (lv && pick === c.keys.indexOf(c.right) && !forked) {   /* a year-long level: the fork comes after a right jump; tap the right sign */
          /* FIX-TRAIL-R4 (run 51662898584): the fork comes 800 ms after the bike LANDS (game.js landed), not after the tap; on GitHub (about 5 frames
             a second, each frame's step capped) the ride to the gap and the jump took most of the 9 s, so first wait for the landing, then 9 s for the fork */
          await pg.waitForFunction(a0 => { const s = window.__trail.state(); return !s.R || s.R.asked > a0 || !!document.querySelector('.tr-end, .gk-pay'); }, c.asked, { timeout: 90000 }).catch(() => {});
          const fr = await pg.waitForFunction(() => { const d = document.querySelector('#fork:not([hidden]) .tr-sign'), s = window.__trail.state(); return d && s.R && s.R.fork ? s.R.fork.right + 1 : 0; }, null, { timeout: 9000 }).then(h => h.jsonValue()).catch(() => 0);
          if (fr) { await shot('fork'); await pg.keyboard.press(String(fr)); await pg.waitForTimeout(300);   /* the signs ride by with the trail: the keys 1 / 2 (a tap works the same, forkPick) */
            const n = await pg.evaluate(() => window.__trail.state().R.forks); forked = true;
            if (n === 1) out.oks.push(tag + ': the fork came up and the right sign gave the shortcut'); else out.fails.push(tag + ': fork picked right but forks = ' + n); }
        }
        if (pick !== c.keys.indexOf(c.right)) {
          await pg.waitForSelector('.gk-miss .gk-gotit, #why:not([hidden]) #gotit', { timeout: 30000 }); await shot('miss' + misses);
          if (await pg.$('#why:not([hidden]) #gotit')) { taught = true; await pg.click('#why #gotit'); } else await pg.click('.gk-miss .gk-gotit');
        }
      }
      if (full) {
        if (misses === 2 && taught) out.oks.push(tag + ': the same mistake twice (' + slip + ') opens its teaching'); else out.fails.push(tag + ': same mistake twice: misses ' + misses + ', teaching ' + taught);
        for (const t1 = Date.now() + 420000; Date.now() < t1 && !(await pg.$('.tr-end'));) {
          if (await pg.$('.gk-pay .gk-payok')) { await shot('payoff'); await pg.click('.gk-pay .gk-payok'); break; }
          const ok = await pg.evaluate(() => { const s = window.__trail.state(); if (!s.armed || !document.querySelector('.tr-board:not(:disabled)')) return false; const r = window.__trail.B.judge(s.cur.lv, s.cur.i, '').right; window.__trail.choose(s.cur.keys.indexOf(r)); return true; });
          await pg.waitForTimeout(ok ? 1500 : 800); const m = await pg.$('.gk-miss .gk-gotit'); if (m) await m.click().catch(() => {});
        }
        await pg.waitForSelector('.tr-end', { timeout: 60000 }).catch(() => {}); await shot('end');
        if (!await pg.$('.tr-end')) out.fails.push(tag + ': no end card'); else out.oks.push(tag + ': a full run plays to the end card');
      }
      if (lv) {
        if (!forked) out.fails.push(tag + ': no fork came up on a year-long level');
        /* Pause: P stops the bike and covers the screen; Escape goes on from the same spot */
        await pg.waitForFunction(() => { const s = window.__trail.state(); return s.R && document.querySelector('.tr-run'); }, null, { timeout: 20000 });
        await pg.keyboard.press('p'); await pg.waitForTimeout(200); const x0 = await pg.evaluate(() => window.__trail.W.x()); await pg.waitForTimeout(1200); await shot('pause');
        const pz = await pg.evaluate(x0 => ({ cover: !!document.querySelector('.tr-pause'), still: Math.abs(window.__trail.W.x() - x0) < 0.01, paused: window.__trail.W.isPaused() }), x0);
        await pg.keyboard.press('Escape'); await pg.keyboard.down('ArrowRight'); await pg.waitForTimeout(300);   /* a boy presses Ride again after a break */ const back = await pg.evaluate(() => !document.querySelector('.tr-pause') && !window.__trail.state().R.paused);
        if (pz.cover && pz.still && pz.paused && back) out.oks.push(tag + ': Pause stops the bike under a cover; Escape goes on'); else out.fails.push(tag + ': Pause ' + JSON.stringify(pz) + ' resumed ' + back);
        /* Turbo: banked (5 in a row), fired by him with T only on the trail between jumps; never while the boards are up */
        await pg.evaluate(() => window.__trail.earnTurbo()); const vis = await pg.evaluate(() => !document.querySelector('#turbobtn').hidden);
        const fired = await pg.waitForFunction(() => { const W = window.__trail.W, s = window.__trail.state(); if (W.turboOn()) return true; if (s.cur && s.cur.stop && !s.cur.done) { const a = window.__trail.ST.answer(s.cur.x); for (let k = 0; k < 25 && window.__trail.state().cur.n < a; k++) window.__trail.stopAdd(1); window.__trail.stopDone(); return false; } if (s.armed) { const r = window.__trail.B.judge(s.cur.lv, s.cur.i, '').right; window.__trail.choose(s.cur.keys.indexOf(r)); return false; }
          document.dispatchEvent(new KeyboardEvent('keydown', { key: 't', bubbles: true })); window.dispatchEvent(new KeyboardEvent('keydown', { key: 't' })); return W.turboOn(); }, null, { timeout: 30000, polling: 250 }).then(() => true).catch(() => false);
        if (vis && fired) out.oks.push(tag + ': a banked turbo shows its button and fires with T'); else out.fails.push(tag + ': turbo button ' + vis + ', fired ' + fired);
      }
      if (await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) out.fails.push(tag + ': wider than the screen');
      const small = await pg.evaluate(() => [...document.querySelectorAll('.tr-board')].filter(b => { const r = b.getBoundingClientRect(); return r.width < 44 || r.height < 44; }).length);
      if (small) out.fails.push(tag + ': ' + small + ' ramp boards smaller than 44 px');
      if (errs.length) out.fails.push(tag + ': page errors: ' + errs.slice(0, 3).join(' | ')); else out.oks.push(tag + ': ' + done + ' jumps, no page errors');
    } catch (e) { out.fails.push(tag + ': ' + String(e.message || e).slice(0, 200) + (errs.length ? ' (page: ' + errs[0] + ')' : '')); }
    await ctx.close();
  }
  await play(1366, 768, 6, true);
  await play(390, 844, 4, false);
  await play(390, 844, 3, false, 'H4', { idle: true, first: 'over' });   /* chapter 2, The High Trail, on a phone: the trailer stop by taps, empty and over-loaded */
  await play(1366, 768, 3, false, 'H2');   /* the stops by keys: Space held to load, Enter to hitch up */
  await play(1366, 768, 3, false, 'R4');   /* a growing-skill level: the creek and the coin fork */
  return out;
};
if (require.main === module) (async () => {
  const { chromium } = require('playwright'); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const r = await module.exports(b); await b.close(); r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0);
})();
