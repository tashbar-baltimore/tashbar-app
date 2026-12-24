/* 2.0 TEST: Midbar Rally (v2/app/games/rally/, seat G-RALLY), the desert hover rally for the Grade 3 times facts, played as a made-up boy.
   1. The bank (read from sky-bridges/bank.js + stage/focus.js + focus-cart/bank.js, the same judge as The Downhill Run): every level names a
      built lesson and a skill; every fact's fork has 3 different gate numbers, exactly one the judge says yes to, each wrong one a named
      mistake with a WHY of at most 10 words; every level has facts the canyon can use (2-6 rows of 2-9).
   2. The page at 1366x768 (short course, ?short=1): the title shows one gold button; the first time, the teach screen; then
      - IDLE: he touches nothing: the craft stops before the first gates; no gate is passed, nothing is paid;
      - PAUSE: P stops the world (he does not move), P again goes on;
      - a bot plays the rest (a wrong gate, a right gate, the charge, a wrong storm answer then right): a wrong gate shows the why and the
        fact comes back; turbo cells are banked but never fire by themselves; a storm wall stays shut on a wrong answer and opens on a right one;
      - the end card with stars; no page errors; nothing wider than the screen.
   3. At 1366 (keys): typing a gate's number steers there, three forks in a row.
   4. At 390x844: the title fits; a fork's three gate numbers are on screen and tapping one steers there; the number pad shows in the storm.
   SHOTS=<dir> saves pictures. Run alone: node v2/tests/rally.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), APP = path.join(R, 'v2', 'app'), D = path.join(APP, 'games', 'rally');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] };
  /* ---------- 1. the bank ---------- */
  const w = {}; w.window = w;
  ['games/sky-bridges/bank.js', 'stage/focus.js', 'games/focus-cart/bank.js'].forEach(f => new Function('window', 'document', 'location', fs.readFileSync(path.join(APP, f), 'utf8'))(w, undefined, { search: '' }));
  const B = w.CARTBANK; let n = 0;
  B.levels.forEach(l => {
    if (!fs.existsSync(path.join(APP, l.lesson + '.html'))) out.fails.push('Rally ' + l.id + ': no lesson page ' + l.lesson);
    if (!/^MATH\.OPS\./.test(l.skill)) out.fails.push('Rally ' + l.id + ': no skill code');
    let canyon = 0;
    for (let i = 0; i < l.count; i++) { n++; const it = B.item(l.id, i), tag = 'Rally ' + l.id + '#' + i + ' (' + it.a + '×' + it.b + ')';
      if (it.a >= 2 && it.a <= 6 && it.b >= 2 && it.b <= 9) canyon++;
      for (const close of [1, 2]) { const row = B.row(l.id, i, 2, close), vals = row.map(x => x.v), yes = vals.filter(v => B.judge(l.id, i, v).ok);
        if (vals.length !== 3 || new Set(vals).size !== 3) out.fails.push(tag + ': gates ' + vals.join(' / '));
        if (yes.length !== 1) out.fails.push(tag + ': ' + yes.length + ' gates are right (' + vals.join(' / ') + ')');
        if (yes[0] !== String(it.a * it.b)) out.fails.push(tag + ': the judge says ' + yes[0]);
        row.filter(x => x.v !== yes[0]).forEach(x => { if (!x.kind || !x.why) out.fails.push(tag + ': gate ' + x.v + ' is not a named mistake');
          else if (x.why.split(/\s+/).length > 10) out.fails.push(tag + ': WHY over 10 words: ' + x.why); }); } }
    if (canyon < 3) out.fails.push('Rally ' + l.id + ': only ' + canyon + ' facts for the canyon');
  });
  if (!out.fails.length) out.oks.push('Midbar Rally bank: ' + B.levels.length + ' levels, ' + n + ' facts, every fork one right gate and two named mistakes');
  /* the page names only library art, and every file it names is there */
  const src = ['game.js', 'world.js', 'rally.css', 'index.html'].map(f => fs.readFileSync(path.join(D, f), 'utf8')).join('\n');
  const named = [...src.matchAll(/\/(pics|sounds|models)\/([a-z0-9][a-z0-9-]*\.[a-z0-9]+)/g)].map(m => m[1] + '/' + m[2]);
  const missing = named.filter(f => !fs.existsSync(path.join(R, 'art', f)));
  if (missing.length) out.fails.push('Rally names art that is not in art/: ' + missing.join(', ')); else out.oks.push('Midbar Rally: ' + new Set(named).size + ' library files named, all in art/');
  for (const k of ['dash-gate', 'dash-sandstorm-1', 'game-tex-sand', 'game-tex-canyon', 'game-crystal.glb', 'game-hover-red-left']) if (!src.includes(k)) out.fails.push('Rally: does not name ' + k);

  /* ---------- 2. the page ---------- */
  if (!browser) return out;
  const dist = path.join(R, 'v2', 'dist'); if (!process.env.V2_BUILT) cp.execFileSync('node', [path.join(R, 'v2', 'build.js')], { stdio: 'ignore' });
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
  const SH = process.env.SHOTS;
  async function open(wd, ht, qs) {
    const ctx = await browser.newContext({ viewport: { width: wd, height: ht }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; try { localStorage.removeItem('rally'); } catch (e) {} });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await pg.goto('http://v2.test/games/rally/index.html?' + qs); await pg.waitForFunction(() => window.__rally && window.__rally.W && document.querySelector('#go'), null, { timeout: 60000 });
    return { ctx, pg, errs, shot: async (nm) => { if (SH) await pg.screenshot({ path: path.join(SH, 'rally-' + wd + '-' + nm + '.png') }); } };
  }
  const st = (pg) => pg.evaluate(() => { const A = __rally, r = A.run, W = A.W; return { s: W.player.s, v: W.player.v, stage: r && r.stage, fi: r && r.fi, ci: r && r.ci, wi: r && r.wi, q: r && r.q && r.q.kind, done: r && r.done,
    cells: r && r.cells, turbo: W.turbo, paid: STAGE.cents, miss: !document.querySelector('#miss').hidden, paused: W.paused, gate0: W.C.forks[0].at,
    wall: r && r.q && r.q.kind === 'wall' ? W.walls[r.q.wi].open : null, wide: document.documentElement.scrollWidth > innerWidth + 1 }; });
  /* 1366 */
  { const P = await open(1366, 768, 'lv=T2&short=1&q=0'), pg = P.pg, tag = 'Midbar Rally 1366';
    try {
      const golds = await pg.evaluate(() => document.querySelectorAll('#panel .st-go').length); if (golds !== 1) out.fails.push(tag + ': title has ' + golds + ' gold buttons');
      await P.shot('title'); await pg.click('#go'); await pg.waitForSelector('.gk-skip', { timeout: 8000 }).then(async () => { await P.shot('story'); out.oks.push(tag + ': the story opening plays the first time (Skip shown)'); await pg.click('.gk-skip'); }).catch(() => out.fails.push(tag + ': no story opening the first time'));
      await pg.waitForSelector('#go2'); await P.shot('teach'); await pg.click('#go2');
      /* IDLE: no key at all; the craft cruises to the gates and stops before them */
      await pg.waitForFunction(() => __rally.run && __rally.run.q && __rally.run.q.kind === 'fork', null, { timeout: 60000 });
      await pg.waitForFunction(() => __rally.W.player.v < 0.6 && __rally.W.player.s > __rally.W.C.forks[0].at - 12, null, { timeout: 90000 }).catch(() => {});
      let a = await st(pg); await pg.waitForTimeout(1500); let b = await st(pg);
      if (!(b.s < b.gate0 && b.fi === 0 && Math.abs(b.s - a.s) < 0.6)) out.fails.push(tag + ': idle, the craft did not stop before the first gates (s ' + b.s.toFixed(1) + ', gates at ' + b.gate0 + ', fork ' + b.fi + ')');
      else if (b.paid) out.fails.push(tag + ': idle earned money'); else out.oks.push(tag + ': idle, the craft waits before the gates; nothing passed, nothing paid');
      await P.shot('fork');
      /* PAUSE */
      await pg.keyboard.press('p'); a = await st(pg); await pg.keyboard.down('Space'); await pg.waitForTimeout(1200); b = await st(pg); await pg.keyboard.up('Space');
      if (!b.paused || Math.abs(b.s - a.s) > 0.01) out.fails.push(tag + ': pause did not stop the world'); else out.oks.push(tag + ': P pauses (the gas does nothing while paused)');
      await P.shot('pause'); await pg.keyboard.press('p'); if ((await st(pg)).paused) out.fails.push(tag + ': P did not resume');
      /* the bot plays the rest: the first fork wrong, then right; one storm answer wrong first */
      await pg.addScriptTag({ content: `(function(){ const A = window.__rally, W = A.W, IN = W.input, B = A.B; W.cfg.vmax = 40; let nf = 0, nw = 0; window.__botSeen = { wrongMiss: false, cellsNoFire: true, wallShut: null };
        setInterval(() => { const r = A.run; if (!r || r.done || W.paused) return; IN.gas = true; const q = r.q; if (W.turbo > 0 && !window.__fired) window.__botSeen.cellsNoFire = false;
          if (q && q.kind === 'fork' && !q.bot) { q.bot = 1; let li = q.vals.findIndex(v => B.judge(A.lv, q.i, v).ok); if (nf++ === 0) li = (li + 1) % 3; A.aim(li); }
          if (q && q.kind === 'charge') { q.steered = true; const need = q.it.a - q.rows, nx = W.rows.find(x => !x.got && !x.gone); if (nx) IN.aim = need > 0 ? nx.lane : [0, 1, 2].find(k => k !== nx.lane); }
          if (q && q.kind === 'wall' && !q.busy) { q.busy = 1; const want = q.it.a * q.it.b; const typ = (v) => { String(v).split('').forEach(d => A.typeKey(d)); A.typeKey('go'); };
            setTimeout(() => { if (nw++ === 0) { typ(want + 1); setTimeout(() => { window.__botSeen.wallShut = !W.walls[q.wi].open && W.player.s < W.walls[q.wi].at; typ(want); }, 1500); } else typ(want); }, 500); }
        }, 80); })();` });
      await pg.waitForFunction(() => !document.querySelector('#miss').hidden, null, { timeout: 60000 }).then(async () => { await P.shot('fork-miss');
        const t = await pg.evaluate(() => document.querySelector('#miss').textContent); if (!/=/.test(t)) out.fails.push(tag + ': the wrong gate showed no right answer: ' + t); else out.oks.push(tag + ': a wrong gate shows the right answer and why');
          const zs = await pg.evaluate(() => { const lz = Math.max(0, ...[...document.querySelectorAll('.gfx-label')].map(e => +getComputedStyle(e).zIndex || 0)); return ['#miss', '#panel', '#card'].filter(sel => !(+getComputedStyle(document.querySelector(sel)).zIndex > lz)); });
          if (zs.length) out.fails.push(tag + ': gate numbers can cover ' + zs.join(', ')); else out.oks.push(tag + ': the why, the panel and the question card sit above the gate numbers'); })
        .catch(() => out.fails.push(tag + ': a wrong gate showed no miss line'));
      await pg.waitForFunction(() => __rally.run.stage === 1 && __rally.run.q, null, { timeout: 120000 }).then(() => P.shot('canyon')).catch(() => out.fails.push(tag + ': never reached the canyon'));
      await pg.waitForFunction(() => __rally.run.stage === 2 && __rally.run.q, null, { timeout: 120000 }).then(() => P.shot('storm')).catch(() => out.fails.push(tag + ': never reached the sandstorm'));
      await pg.waitForFunction(() => window.__rallyDone && document.querySelector('.ra-end'), null, { timeout: 180000 }).catch(() => out.fails.push(tag + ': never reached the end card'));
      await P.shot('end');
      const seen = await pg.evaluate(() => window.__botSeen), done = await pg.evaluate(() => window.__rallyDone), s9 = await st(pg);
      if (!seen.cellsNoFire) out.fails.push(tag + ': a turbo fired by itself'); else out.oks.push(tag + ': turbo cells banked, never fired by themselves');
      if (seen.wallShut !== true) out.fails.push(tag + ': a wrong storm answer did not keep the wall shut'); else out.oks.push(tag + ': a wrong storm answer keeps the wall shut; the right one opens it');
      if (done) { if (!(done.stars >= 1 && done.decisions >= 7)) out.fails.push(tag + ': end ' + JSON.stringify(done).slice(0, 200)); else out.oks.push(tag + ': full short mission played: ' + done.decisions + ' decisions, ' + done.stars + ' stars, place ' + done.place); }
      if (s9.wide) out.fails.push(tag + ': something is wider than the screen');
    } catch (e) { out.fails.push(tag + ': ' + String(e).slice(0, 200)); }
    P.errs.forEach(e => out.fails.push(tag + ': page error ' + e)); await P.ctx.close(); }
  /* 1366 KEYS: typing a gate's number steers there, fork after fork (the digits typed at one fork never carry into the next) */
  { const P = await open(1366, 768, 'lv=T3&short=1&q=0'), pg = P.pg, tag = 'Midbar Rally 1366 keys';
    try {
      await pg.click('#go'); await pg.click('.gk-skip').catch(() => {}); await pg.click('#go2'); await pg.keyboard.down('ArrowUp');
      const typedOk = [];
      for (let k = 0; k < 3; k++) {
        await pg.waitForFunction(n => __rally.run.q && __rally.run.q.kind === 'fork' && __rally.run.q.fi === n && !__rally.run.q.chosen, k, { timeout: 90000 });
        const f = await pg.evaluate(() => { const q = __rally.run.q; return { vals: q.vals, li: q.vals.findIndex(v => __rally.B.judge(__rally.lv, q.i, v).ok) }; });
        await pg.keyboard.type(f.vals[f.li], { delay: 120 }); await pg.waitForTimeout(150);
        const a = await pg.evaluate(() => __rally.W.input.aim);
        typedOk.push(a === f.li ? 'ok' : f.vals.join('/') + ' typed ' + f.vals[f.li] + ' aimed ' + f.vals[a]);
        await pg.waitForFunction(n => !__rally.run.q || __rally.run.q.fi !== n, k, { timeout: 60000 });
      }
      if (typedOk.some(x => x !== 'ok')) out.fails.push(tag + ': typing the right gate number went wrong: ' + typedOk.join('; ')); else out.oks.push(tag + ': typing the gate number steers there, 3 forks in a row');
      await pg.keyboard.up('ArrowUp');
    } catch (e) { out.fails.push(tag + ': ' + String(e).slice(0, 200)); }
    P.errs.forEach(e => out.fails.push(tag + ': page error ' + e)); await P.ctx.close(); }
  /* 390 */
  { const P = await open(390, 844, 'lv=T1&short=1&q=0'), pg = P.pg, tag = 'Midbar Rally 390';
    try {
      await P.shot('title');
      const fit = await pg.evaluate(() => { const b = document.querySelector('#go').getBoundingClientRect(); return b.bottom <= innerHeight + 400 && b.right <= innerWidth && document.documentElement.scrollWidth <= innerWidth + 1; });
      if (!fit) out.fails.push(tag + ': the title does not fit');
      await pg.click('#go'); await pg.click('.gk-skip').catch(() => {}); await pg.click('#go2');
      await pg.waitForFunction(() => __rally.run && __rally.run.q && __rally.run.q.kind === 'fork' && __rally.W.player.s > __rally.W.C.forks[0].at - 60, null, { timeout: 90000 });
      await pg.waitForTimeout(600); await P.shot('fork');
      const vis = await pg.evaluate(() => [...document.querySelectorAll('.ra-gate')].filter(e => { const r = e.getBoundingClientRect(); return e.style.visibility !== 'hidden' && r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight; }).length);
      if (vis !== 3) out.fails.push(tag + ': ' + vis + ' of 3 gate numbers on screen'); else out.oks.push(tag + ': all 3 gate numbers on a phone screen');
      /* TAP: his finger on a gate number steers to that gate (the number is the button, not a picture of one) */
      const tp = await pg.evaluate(() => { const q = __rally.run.q, li = q.vals.findIndex(v => __rally.B.judge(__rally.lv, q.i, v).ok), e = document.querySelector('.ra-gate[data-lane="' + li + '"]'), r = e.getBoundingClientRect();
        return { li, x: r.left + r.width / 2, y: r.top + r.height / 2, top: document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) === e }; });
      await pg.mouse.click(tp.x, tp.y); await pg.waitForTimeout(200);
      const ta = await pg.evaluate(() => ({ chosen: __rally.run.q && __rally.run.q.chosen, aim: __rally.W.input.aim }));
      if (!tp.top || !ta.chosen || ta.aim !== tp.li) out.fails.push(tag + ': tapping a gate number did not steer to it (on top ' + tp.top + ', ' + JSON.stringify(ta) + ')'); else out.oks.push(tag + ': tapping a gate number steers to that gate');
      await pg.evaluate(() => { __rally.run.fi = 99; __rally.run.q = null; __rally.W.hold = null; __rally.W.player.s = __rally.plan.s3 + 20; __rally.run.stage = 2; });
      await pg.waitForFunction(() => __rally.run.q && __rally.run.q.kind === 'wall', null, { timeout: 60000 }).catch(() => {});
      const pad = await pg.evaluate(() => { const p = document.querySelector('#pad'), r = p.getBoundingClientRect(); return !p.hidden && r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight; });
      if (!pad) out.fails.push(tag + ': the storm number pad is not on screen'); else out.oks.push(tag + ': the storm number pad fits a phone');
      await P.shot('storm');
    } catch (e) { out.fails.push(tag + ': ' + String(e).slice(0, 200)); }
    P.errs.forEach(e => out.fails.push(tag + ': page error ' + e)); await P.ctx.close(); }
  return out;
};
if (require.main === module) (async () => {
  const { chromium } = require('playwright'); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const r = await module.exports(b); await b.close(); r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0);
})();
