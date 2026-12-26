/* REV-K1-SHAPE-OVERHAUL probe (session_01T5wrco47A5hZZ6LhGnpp1T): Shape Train Town at REAL speed (no ?fast) with a stand-in device voice
   (speaks for 55 ms a letter, records when two lines sound at once), the school voice blocked (as here). Plays all 3 missions as a boy:
   right answers by drag (1366) or tap-tap (390); on purpose two misses on one own item in each mission; counting taps at a child's quick pace
   (350 ms); records overlaps, cuts, timing, items; then the Home button inside a parent frame (what it tells the lesson).
   node docs/v2-all/handoffs/rev-k1-shape-overhaul/play.js  (RW=1366|390, RKEYS=1 for keys only at 1366) */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.resolve(__dirname, '..', '..', '..', '..'), SH = process.env.RSHOTS || '/tmp/rev-ksp';
fs.mkdirSync(SH, { recursive: true });
(async () => {
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'rksp-'));
  cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' });
  fs.writeFileSync(path.join(dist, 'parent.html'), '<!doctype html><body style="margin:0"><iframe id=f src="/k-shapes/pilot/" style="border:0;width:100vw;height:100vh"></iframe><script>window.msgs=[];addEventListener("message",e=>msgs.push(e.data))</script>');
  const b = await require('playwright').chromium.launch(), W = +(process.env.RW || 1366), H = W < 600 ? 844 : 768, touch = W < 600, KEYS = !!process.env.RKEYS;
  const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, hasTouch: touch }), pg = await ctx.newPage(), errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await ctx.addInitScript(() => {
    window.__v = { now: 0, max: 0, over: [], lines: [] };
    const S = window.speechSynthesis; if (!S) return;
    S.speak = (u) => { const v = window.__v; v.now++; if (v.now > 1) v.over.push(u.text + ' | over: ' + v.lines.filter(l => l.on).map(l => l.t).join(' / ')); v.max = Math.max(v.max, v.now);
      const L = { t: u.text, on: true, at: performance.now() }; v.lines.push(L);
      L.timer = setTimeout(() => { L.on = false; v.now--; u.onend && u.onend(); }, 300 + u.text.length * 55); u.__L = L; };
    S.cancel = () => { const v = window.__v; v.lines.forEach(l => { if (l.on) { clearTimeout(l.timer); l.on = false; v.now--; } }); };
  });
  await ctx.route('**/*', r => { const u = new URL(r.request().url()); if (u.host !== 'v2.test') return r.abort();
    let p = decodeURIComponent(u.pathname); if (p.endsWith('/')) p += 'index.html'; const f = path.join(dist, p.slice(1));
    return fs.existsSync(f) && fs.statSync(f).isFile() ? r.fulfill({ path: f }) : r.fulfill({ status: 404, body: '' }); });
  const log = [], note = m => { log.push(m); console.log(m); };
  const S = () => pg.evaluate(() => { const W = window.__pilot; return { phase: W.phase, mission: W.mission, n: W.items.length, items: W.items, said: W.said.length, cuts: W.cuts, done: W.done, stars: W.stars, result: W.result }; });
  const P = () => pg.evaluate(() => window.__pilot.pts ? window.__pilot.pts() : {});
  const quiet = () => pg.waitForFunction(() => window.__v.now === 0, null, { timeout: 30000 }).catch(() => {});
  const tap = async (pt) => { if (touch) await pg.touchscreen.tap(pt.x, pt.y); else await pg.mouse.click(pt.x, pt.y); };
  const drag = async (a, c) => { if (touch) { await tap(a); await pg.waitForTimeout(250); await tap(c); return; }
    await pg.mouse.move(a.x, a.y); await pg.mouse.down(); await pg.mouse.move(a.x + 14, a.y - 14, { steps: 3 }); await pg.mouse.move(c.x, c.y, { steps: 12 }); await pg.mouse.up(); };
  await pg.goto('http://v2.test/k-shapes/pilot/'); await pg.waitForFunction(() => window.__pilot && window.__pilot.ready);
  const t0 = Date.now(); let first = 0, firstOwn = 0;
  await pg.screenshot({ path: path.join(SH, W + '-0-start.png') });
  if (KEYS) { await pg.focus('#start'); await pg.keyboard.press('Enter'); } else await pg.locator('#start').click({ force: true });
  let missedOnce = { 1: false, 2: false, 3: false }, shots = {}, lastN = -1, stuck = 0;
  while (true) {
    const s = await S(); if (s.done) break;
    if (Date.now() - t0 > 900000) { note('TIMEOUT at ' + s.phase + ' m' + s.mission); break; }
    if (s.n === lastN && !['count', 'most'].includes(s.phase)) { stuck++; } else stuck = 0; lastN = s.n;
    const it = s.items[s.n - 1]; const pts = await P();
    if (s.phase === 'intro' || s.phase === 'demo' || s.phase === 'start' || !it) { await pg.waitForTimeout(400); continue; }
    await quiet();
    const k = 'm' + s.mission + '-' + s.phase; if (!shots[k]) { shots[k] = 1; await pg.screenshot({ path: path.join(SH, W + '-' + k + '.png') }); }
    if (s.phase === 'count') { if (!first) first = Date.now() - t0;
      for (const c of (pts.count || []).filter(c => !c.done)) { await tap(c); await pg.waitForTimeout(350); } await pg.waitForTimeout(1500); continue; }
    if (s.phase === 'most') { const cars = pts.cars || []; if (!cars.length) { await pg.waitForTimeout(300); continue; }
      const want = s.items[s.n - 1].kind === 'fewest' ? Math.min(...cars.map(c => c.n)) : Math.max(...cars.map(c => c.n));
      await tap(cars.find(c => c.n === want)); await pg.waitForTimeout(1500); continue; }
    if (it.first || it.helped || (it.misses === 0 && it._done)) { await pg.waitForTimeout(300); continue; }
    const wrongNow = it.mode === 'own' && !missedOnce[s.mission] && it.misses < 2;
    if (!first) first = Date.now() - t0; if (it.mode === 'own' && !firstOwn) firstOwn = Date.now() - t0;
    if (s.mission === 1 && pts.pieces) { const right = pts.pieces.find(p => p.k === it.kind && !p.gone), wrong = pts.pieces.find(p => p.k !== it.kind && !p.gone);
      if (!right || !wrong || !pts.slot) { await pg.waitForTimeout(400); continue; }
      if (KEYS) { const i = pts.pieces.indexOf(wrongNow ? wrong : right); await pg.locator('.piece').nth(i).focus(); await pg.keyboard.press('Enter'); await pg.keyboard.press('Enter'); }
      else await drag(wrongNow ? wrong : right, pts.slot); }
    else if (s.mission === 2 && pts.pieces) { const pc = pts.pieces[0]; if (pc.gone) { await pg.waitForTimeout(300); continue; }
      const car = (pts.cars || []).find(c => wrongNow ? c.k !== it.kind : c.k === it.kind); if (!car) { await pg.waitForTimeout(400); continue; }
      if (KEYS) { await pg.locator('.piece').first().focus(); await pg.keyboard.press('Enter'); const ci = pts.cars.indexOf(car); for (let i = 0; i < ci; i++) await pg.keyboard.press('ArrowRight'); await pg.keyboard.press('Enter'); }
      else await drag(pc, car); }
    else if (s.mission === 3) { const G = { tri: [[1, 3], [4, 3], [1, 0]], square: [[1, 0], [3, 0], [3, 2], [1, 2]], rect: [[0, 1], [4, 1], [4, 3], [0, 3]] }, BAD = { tri: [[0, 0], [2, 0], [2, 2], [0, 2]], square: [[0, 0], [3, 0], [3, 1], [0, 1]], rect: [[0, 0], [2, 0], [2, 2], [0, 2]] };
      if (!pts.pegs || (pts.path || []).length) { await pg.waitForTimeout(400); continue; } const seq = (wrongNow ? BAD : G)[it.kind]; for (const [c, r] of seq.concat([seq[0]])) { await tap(pts.pegs.find(p => p.c === c && p.r === r)); await pg.waitForTimeout(450); } }
    if (wrongNow) { await pg.waitForTimeout(600); const s2 = await S(); const x = s2.items[s2.n - 1]; if (x.misses >= 2) missedOnce[s.mission] = true; else if (x.misses === 1) { /* second miss on the same item */ } }
    await pg.waitForTimeout(900);
    if (stuck > 60) { note('STUCK at ' + s.phase + ' m' + s.mission + ' item ' + JSON.stringify(it)); await pg.screenshot({ path: path.join(SH, W + '-stuck.png') }); break; }
  }
  const s = await S(), v = await pg.evaluate(() => window.__v);
  await pg.screenshot({ path: path.join(SH, W + '-end.png') });
  const own = s.items.filter(i => i.mode === 'own'), by = m => s.items.filter(i => i.m === m).map(i => i.mode[0] + ':' + i.kind + (i.helped ? '(helped)' : i.misses ? '(x' + i.misses + ')' : '')).join(' ');
  note(W + (KEYS ? ' keys' : touch ? ' touch' : ' mouse') + ': total ' + Math.round((Date.now() - t0) / 1000) + ' s; first touch ' + (first / 1000).toFixed(1) + ' s; first own ' + (firstOwn / 1000).toFixed(1) + ' s; stars ' + s.stars + '; result ' + JSON.stringify(s.result));
  [1, 2, 3].forEach(m => note('  m' + m + ': ' + by(m)));
  note('  voice: most at once ' + v.max + ', overlaps ' + v.over.length + (v.over.length ? ': ' + v.over.slice(0, 6).join(' || ') : '') + '; game cuts ' + s.cuts.length + (s.cuts.length ? ': ' + s.cuts.slice(0, 6).join(' | ') : ''));
  note('  page errors: ' + (errs.length ? errs.join(' | ') : 'none'));
  /* the Home button inside a parent (as a lesson's game half would open it) */
  const p2 = await ctx.newPage(); await p2.goto('http://v2.test/parent.html'); const fr = p2.frames()[1]; await fr.waitForFunction(() => window.__pilot && window.__pilot.ready);
  await fr.locator('#start').click({ force: true }); await p2.waitForTimeout(3000); await fr.locator('#home').click({ force: true }); await p2.waitForTimeout(800);
  note('  Home pressed 3 s after Start, inside a parent: parent heard ' + JSON.stringify(await p2.evaluate(() => window.msgs)));
  fs.writeFileSync(path.join(SH, W + (KEYS ? 'k' : '') + '-log.txt'), log.join('\n'));
  await b.close(); fs.rmSync(dist, { recursive: true, force: true });
})();
