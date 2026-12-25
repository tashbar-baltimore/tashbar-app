/* 2.0 TEST: The Harbour Pilot (v2/app/games/harbour/), the decimals game, played as a made-up boy.
   1. The bank: 15 levels, one chapter per decimal lesson (dec3 dec5 adec5 mdec6 dec7 fdp7 dec8); every item's answer is judged right, a slip
      or one mark off is judged wrong and named; a fill item fits on its gauge; the help example never holds his answer.
   2. The map: every Math map row (program.json) and every HALF.map line that names The Harbour Pilot opens a real level of its own skill.
   3. The page: builds v2/, plays a whole stretch at 1366x768 (T2, fill the lock) and 390x844 (K1, the number pad), missing the first lock
      twice the same way. Checks: no page errors; a miss shows his mark and one why line; the same mistake twice opens the teaching;
      the run reaches its end card; the controls are at least 48 px; nothing wider than the screen.
   Run alone: node v2/tests/harbour.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, D = path.join(R, 'v2', 'app', 'games', 'harbour');
  const win = {}; const run = f => new Function('window', fs.readFileSync(path.join(D, f), 'utf8'))(win);
  run('bank.js'); run('help.js'); const B = win.HARBANK, H = win.HARHELP;
  const want = 'T1 T2 T3 K1 K2 Q1 Q2 C1 C2 M1 M2 P1 P2 N1 N2';
  if (B.levels.map(l => l.id).join(' ') !== want) out.fails.push('Harbour bank: levels are ' + B.levels.map(l => l.id).join(' ') + ', want ' + want);
  const bad = []; let n = 0;
  B.levels.forEach(l => { for (let i = 0; i < 300; i++) { const it = B.item(l.id, i); n++;
    if (!it || it.ans == null || !it.t) { bad.push(l.id + '#' + i + ' empty'); continue; }
    if (!B.judge(it, it.ans).right) bad.push(l.id + '#' + i + ' the answer ' + it.ans + ' is judged wrong');
    if (it.slip != null && (String(it.slip) === String(it.ans) || B.judge(it, it.slip).right)) bad.push(l.id + '#' + i + ' the slip is judged right');
    if (B.judge(it, '').right) bad.push(l.id + '#' + i + ' a blank is judged right');
    if (it.kind === 'fill' && it.g && (it.k < 0 || it.k > it.g.max)) bad.push(l.id + '#' + i + ' does not fit on its gauge');
    const ex = H.example(l.id, it.ans) || ''; if (ex.split(/[^0-9.]+/).map(w => w.replace(/\.+$/, '')).includes(String(it.ans))) bad.push(l.id + '#' + i + ' the example holds the answer');
    if (!(H.steps(l.id) || []).length || !it.w) bad.push(l.id + '#' + i + ' no steps or why line'); } });
  if (bad.length) out.fails.push('Harbour bank: ' + bad.length + ' problems, e.g. ' + bad.slice(0, 5).join('; ')); else out.oks.push('Harbour bank: 15 levels, ' + n + ' items: answers, slips, gauges, steps, why lines and examples');
  /* the channel (channel.js): one buoy is truly the same number in another form, the two look-alikes are truly different */
  run('channel.js'); const C = win.HBCHAN, cbad = []; let cn = 0;
  const val = t => { let m; t = String(t); if ((m = t.match(/^(\d+)\/(\d+)$/))) return Math.round(+m[1] * 1000 / +m[2]); if ((m = t.match(/^([\d.]+)%$/))) return Math.round(+m[1] * 10); return B.toK(t); };
  B.levels.forEach(l => { for (let i = 0; i < 120; i++) { const it = B.item(l.id, i), c = C.make(it.k, { pct: !!(it.g && it.g.pct), slip: it.slip }); if (!c) continue; cn++;
    if (c.buoys.filter(b => b.ok).length !== 1 || new Set(c.buoys.map(b => b.t)).size !== 3) cbad.push(l.id + '#' + i + ' not one true buoy of 3 different');
    c.buoys.forEach(b => { if (b.ok !== (val(b.t) === it.k)) cbad.push(l.id + '#' + i + ' buoy ' + b.t + ' for ' + it.ans + ' marked ' + b.ok); }); } });
  { const pos = [0, 0, 0]; let m = 0; for (let i = 0; i < 6000; i++) { const ch = C.make([810, 520, 90, 2600, 340, 75][i % 6], {}); if (ch) { m++; pos[ch.buoys.findIndex(b => b.ok)]++; } }
    const sh = pos.map(x => x / m); if (sh.some(x => x < 0.29 || x > 0.38)) out.fails.push('Harbour channel: the true buoy is Left/Middle/Right ' + sh.map(x => Math.round(100 * x) + '%').join('/') + '; always one side must not beat chance');
    else out.oks.push('Harbour channel: the true buoy is Left/Middle/Right ' + sh.map(x => Math.round(100 * x) + '%').join('/') + ' (no side habit beats chance)'); }
  if (cbad.length || cn < 500) out.fails.push('Harbour channel: ' + cn + ' channels; ' + cbad.slice(0, 5).join('; ')); else out.oks.push('Harbour channel: ' + cn + ' channels, one true buoy each, every look-alike a different number');
  /* the map */
  const ids = new Set(B.levels.map(l => l.id)), mbad = []; let rows = 0;
  (function walk(o) { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') { if (/Harbour Pilot, level/.test(String(o.game || '')) && o.lesson) { rows++;
    const x = String(o.game).match(/level ([A-Z][0-9])/); if (!x || !ids.has(x[1])) mbad.push(o.lesson + ' names no real level'); }
    Object.values(o).forEach(walk); } })(JSON.parse(fs.readFileSync(path.join(R, 'docs', 'v2-all', 'program', 'program.json'), 'utf8')));
  const hw = { location: { pathname: '/' } }; new Function('window', 'location', fs.readFileSync(path.join(R, 'v2', 'app', 'games', 'half.js'), 'utf8'))(hw, hw.location);
  const lines = Object.entries(hw.HALF.map).filter(([, h]) => h.game === 'harbour');
  lines.forEach(([k, h]) => { const ls = String(h.lv || '').split(',').map(B.level);
    if (!ls.length || ls.some(l => !l)) mbad.push(k + ': lv ' + h.lv + ' is not all real levels'); else if (ls.some(l => B.levels.find(x => x.id === l.id).skill !== h.skill)) mbad.push(k + ': a level is not of its skill ' + h.skill); });
  if (rows < 6 || lines.length < 6 || mbad.length) out.fails.push('Harbour map: ' + rows + ' rows, ' + lines.length + ' lesson lines; ' + mbad.join('; '));
  else out.oks.push('Harbour map: ' + rows + ' Math map rows and ' + lines.length + ' lesson lines open real levels of their own skill');
  if (!browser) return out;
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2hb-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Harbour: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg' };
  const fmt = k => { const w = Math.floor(k / 1000), f = String(k % 1000).padStart(3, '0').replace(/0+$/, ''); return w + (f ? '.' + f : ''); };
  /* THE RIVER STRETCH (run.js): a real key moves the boat; then a robot steers like a boy to the true span (or, once, a wrong one) */
  async function river(pg, rv, opt) {
    await pg.waitForFunction(() => { const p = window.HBRUN.api.state().ph; return p === 'river' || !document.querySelector('.hb-run:not(.lk)'); }, null, { timeout: 20000 });   /* out of the lock first: in the chamber the boat is held while the gate opens */
    if (!(await pg.$('.hb-run:not(.lk)'))) return;
    const x0 = await pg.evaluate(() => window.HBRUN.api.state().x); await pg.keyboard.down('ArrowRight'); await pg.waitForTimeout(400); await pg.keyboard.up('ArrowRight');
    const x1 = await pg.evaluate(() => window.HBRUN.api.state().x); rv.steer = Math.max(rv.steer, x1 - x0); rv.n++;   /* the key probe at real speed, so it does not eat the lead-in to gate 1 */
    let st = await pg.evaluate(() => window.HBRUN.api.state()); const multi = st.right >= 0 && st.gates > 1;
    if (st.dock) { rv.docks = (rv.docks || 0) + 1; await pg.evaluate(k => { window.HBRUN.api.drive({ dock: k }); window.HBRUN.setTimeScale(3); }, st.dock.k);   /* the harbour: tie up at the order's berth */
      await pg.waitForFunction(() => !document.querySelector('.hb-run:not(.lk)'), null, { timeout: 60000 }); return; }
    if (multi) rv.multi = Math.max(rv.multi || 0, st.gates);
    while (st.right >= 0) { const k = st.gi, wrong = opt.wrongAt === rv.gates; rv.gates++; await pg.evaluate(l => { window.HBRUN.api.drive({ lane: l }); window.HBRUN.setTimeScale(3); }, wrong ? (st.right + 1) % 3 : st.right);   /* speed up only once the robot has its line */
      if (multi && k > 0) { await pg.waitForFunction(n => { const a = document.querySelector('.hb-run-gn'); return a && a.textContent.indexOf('Gate ' + n + ' of') === 0; }, k + 1, { timeout: 8000 }).catch(() => rv.bad.push('gate ' + (k + 1) + ' ask never shown')); }
      await pg.waitForFunction(k => window.HBRUN.api.state().gi > k, k, { timeout: 40000 });
      const g = await pg.evaluate(() => ({ why: (document.querySelector('.hb-run-why') || {}).textContent || '', ok: document.querySelector('.hb-run-why.ok') != null, marked: document.querySelectorAll('.hb-run-buoys .true').length, v: window.HBRUN.api.state().v, base: window.HBRUN.api.state().base, boost: window.HBRUN.api.state().boost, last: window.HBRUN.api.state().last }));
      if (g.marked !== 1 || !g.why) rv.bad.push('gate ' + rv.gates + ': true buoy marked ' + g.marked + ', why "' + g.why + '"');
      if (wrong) { if (g.last && g.last.caught) rv.bad.push('a wrong span was taken as right'); rv.wrong++; } else { if (!(g.last && g.last.caught)) rv.bad.push('the true span was not taken as right (gate ' + (k + 1) + ' of ' + st.gates + ', aimed lane ' + st.right + ', went ' + (g.last && g.last.lane) + ' at x ' + (g.last && g.last.x) + ', v ' + (g.last && g.last.v) + '; aimed at s ' + st.s.toFixed(0) + ')'); else rv.right++; if (!(g.boost > 0)) rv.bad.push('no boost after the true buoy (boost ' + g.boost + ')'); }
      st = await pg.evaluate(() => window.HBRUN.api.state()); }
    if (rv.n && st.gates === undefined) rv.bad.push('no state');
    if (st.gi === 0) await pg.evaluate(() => { window.HBRUN.api.drive({ x: 0 }); window.HBRUN.setTimeScale(3); });
    await pg.waitForFunction(() => !document.querySelector('.hb-run:not(.lk)'), null, { timeout: 60000 });
  }
  async function play(w, h, lv, opt) {
    opt = opt || {}; const rv = { n: 0, gates: 0, right: 0, wrong: 0, steer: 0, bad: [] };
    const tag = w + 'x' + h + ' ' + lv + (opt && opt.clean ? ' (all right, buoys)' : ''), ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    try {
      await pg.goto('http://v2.test/games/harbour/index.html?lv=' + lv); await pg.waitForFunction(() => window.__harbour && window.__harbour.state().cur, null, { timeout: 90000 });
      let taught = 0, why = '', ended = false, small = null, wide = false;
      for (let k = 0; k < 80; k++) {
        if (await pg.$('.gk-pay')) { await pg.waitForTimeout(600); await pg.click('.gk-payok'); await pg.waitForTimeout(600); }
        if (await pg.$('.hb-end')) { ended = true; const et = await pg.evaluate(() => document.querySelector('.hb-end').textContent); if (rv.docks && !/Deliveries: \d of 3/.test(et)) rv.bad.push('the end card does not show the deliveries'); break; }
        if (await pg.$('.hb-demo')) { await pg.click('#dskip', { timeout: 4000 }).catch(() => {}); await pg.waitForTimeout(300); continue; }   /* the demo may end on its own between the look and the click */
        if (await pg.$('.hb-help')) { taught++; await pg.click('#gotit'); await pg.waitForTimeout(300); }
        if (await pg.$('.hb-run:not(.lk)')) { await river(pg, rv, opt); continue; }
        const s = await pg.evaluate(() => { const s = window.__harbour.state(); return s.cur && !s.busy && !s.cur.demo ? { ans: s.cur.it.ans, slip: s.cur.it.slip, k: s.cur.it.k, step: s.cur.it.g && s.cur.it.g.step, missed: s.cur.missed, done: s.R.done } : null; });
        if (!s) { await pg.waitForTimeout(300); continue; }
        if (small == null) { small = await pg.evaluate(() => Math.min(...[...document.querySelectorAll('.hb-ctl button,.hb-pad button')].map(b => Math.min(b.getBoundingClientRect().width, b.getBoundingClientRect().height))));
          wide = await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1); }
        if (!opt.clean && s.done < 8 && !s.missed && taught === 0) {   /* miss first tries until the same mistake on the same kind of question comes back (it does 3 locks later) */
          const wrong = s.slip != null ? s.slip : fmt(s.k + (s.step || 10)); await pg.evaluate(v => window.__harbour.answer(v), String(wrong)); await pg.waitForTimeout(800);
          why = await pg.evaluate(() => (document.querySelector('.hb-why') || {}).textContent || '');
          continue; }
        if (opt.clean) await pg.evaluate(() => { window.__harbour.state().R.chan.on = true; });   /* steady from lock 1: up to 5 buoy gates, so both a true and a wrong crossing always come */
        await pg.evaluate(v => window.__harbour.answer(v), String(s.ans)); await pg.waitForTimeout(1900);
      }
      if (errs.length) out.fails.push('Harbour ' + tag + ': page errors: ' + errs[0]);
      if (rv.n < 6 || rv.steer < 1 || rv.bad.length || (opt.clean && (rv.gates < 2 || !rv.multi || !rv.right || !rv.wrong))) out.fails.push('Harbour ' + tag + ': river stretches ' + rv.n + ', key steer ' + rv.steer.toFixed(2) + ', gates ' + rv.gates + ' (' + rv.right + ' right, ' + rv.wrong + ' wrong); ' + rv.bad.join('; '));
      else out.oks.push('Harbour ' + tag + ': ' + rv.n + ' river stretches piloted (a held key moved the boat ' + rv.steer.toFixed(1) + '), ' + rv.gates + ' buoy gates, up to ' + (rv.multi || 1) + ' a stretch (' + rv.right + ' true: boost, ' + rv.wrong + ' wrong: the true buoy lit, why shown), ' + (rv.docks || 0) + ' harbour deliveries');
      if (opt.clean) { await ctx.close(); return; }
      if (!/^You (filled|wrote)/.test(why.trim())) out.fails.push('Harbour ' + tag + ': a miss did not say what he did ("' + why.slice(0, 80) + '")');
      if (taught !== 1) out.fails.push('Harbour ' + tag + ': the same mistake twice opened the teaching ' + taught + ' times, want 1');
      if (!ended) out.fails.push('Harbour ' + tag + ': the run never reached its end card');
      if (small != null && small < 48) out.fails.push('Harbour ' + tag + ': a control is ' + Math.round(small) + ' px, under 48');
      if (wide) out.fails.push('Harbour ' + tag + ': the page is wider than the screen');
      if (!errs.length && taught === 1 && ended && !(small < 48) && !wide && /^You/.test(why.trim())) out.oks.push('Harbour ' + tag + ': a whole stretch, the miss said why, taught again once, end card reached');
    } catch (e) { out.fails.push('Harbour ' + tag + ': ' + String(e).slice(0, 200)); }
    await ctx.close(); }
  /* FIRST USE (Meir 00:39): the keeper's worked move plays before his first lock; typed digits move the water; number keys pick;
     the boat never passes a gate he did not steer for; Pause freezes the river. */
  /* after an answer: steer any river stretch that opens (the boat waits for a steer), until the next lock is ready */
  async function settle(pg) {
    for (let t = 0; t < 120; t++) {
      if (await pg.$('.hb-run:not(.lk)')) { await pg.evaluate(() => { window.HBRUN.setTimeScale(4); window.HBRUN.api.drive({ lane: Math.max(0, window.HBRUN.api.state().right) }); }); await pg.waitForTimeout(400); continue; }
      if (await pg.evaluate(() => { const s = window.__harbour.state(); return !!(s.cur && !s.busy && !document.querySelector('.hb-run:not(.lk)')); })) return;
      await pg.waitForTimeout(500); }
    throw new Error('the next lock never came'); }
  async function firstUse(w, h) {
    const tag = 'first use ' + w + 'x' + h, ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [], bad = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    try {
      await pg.goto('http://v2.test/games/harbour/index.html?lv=T1'); await pg.waitForSelector('.hb-demo', { timeout: 90000 });
      await pg.waitForTimeout(1600); const d = await pg.evaluate(() => ({ v: window.__harbour.state().cur.val, why: document.querySelector('#why').textContent }));
      if (!(d.v > 0) || !/tenth/.test(d.why)) bad.push('the worked move did not raise the water counting tenths (' + d.v + ', "' + d.why + '")');
      await pg.screenshot({ path: path.join(os.tmpdir(), 'hb-demo-' + w + '.png') });
      await pg.keyboard.press('Enter'); await pg.waitForFunction(() => { const s = window.__harbour.state(); return s.cur && !s.cur.demo && !s.busy; }, null, { timeout: 8000 });
      await pg.evaluate(() => { window.__harbour.state().R.chan.on = true; });   /* buoy gates from the first stretch */
      let it = await pg.evaluate(() => { const c = window.__harbour.state().cur; return { kind: c.it.kind, ans: c.it.ans, k: c.it.k }; });
      for (let n = 0; it.kind !== 'fill' && n < 6; n++) { await pg.evaluate(v => window.__harbour.answer(v), it.ans); await pg.waitForTimeout(800);
        await settle(pg);
        await pg.evaluate(() => { window.__harbour.state().R.chan.on = true; });
        it = await pg.evaluate(() => { const c = window.__harbour.state().cur; return { kind: c.it.kind, ans: c.it.ans, k: c.it.k }; }); }
      const mis = await pg.evaluate(() => (document.querySelector('.hb-mis') || {}).textContent || '');
      if (!/then open the gate/.test(mis)) bad.push('no one-line mission ("' + mis + '")');
      if (it.kind === 'fill') { for (const c of it.ans) await pg.keyboard.press(c);
        const v = await pg.evaluate(() => ({ v: window.__harbour.state().cur.val, r: document.querySelector('#wv').textContent }));
        if (v.v !== it.k || v.r !== it.ans) bad.push('typing ' + it.ans + ' left the water at ' + v.v + ' (readout "' + v.r + '")');
        await pg.screenshot({ path: path.join(os.tmpdir(), 'hb-typed-' + w + '.png') });
        await pg.keyboard.press('Enter'); await pg.waitForTimeout(500);
        const ok = await pg.evaluate(() => window.__harbour.state().R.right || window.__harbour.state().R.done); if (!ok) bad.push('Enter after typing did not open the gate'); }
      else bad.push('no fill item in T1\'s first 7');
      /* the river: let go of the wheel; the boat must hold before the buoys, credit nothing */
      await pg.waitForSelector('.hb-run:not(.lk)', { timeout: 30000 }).catch(() => {});
      if (await pg.$('.hb-run:not(.lk)')) { await pg.evaluate(() => { window.HBRUN.api.drive(null); window.HBRUN.setTimeScale(3); });
        const g0 = await pg.evaluate(() => window.HBRUN.api.state()), gates = g0.gates;
        if (g0.right >= 0) { await pg.waitForTimeout(5000); const g1 = await pg.evaluate(() => window.HBRUN.api.state());
          if (g1.gi !== 0 || g1.v > 0.01) bad.push('with nobody steering the boat went on (gi ' + g1.gi + ', v ' + g1.v + ')');
          await pg.screenshot({ path: path.join(os.tmpdir(), 'hb-hold-' + w + '.png') });
          await pg.keyboard.press('p'); const p1 = await pg.evaluate(() => ({ p: window.__harbour.state().paused, s: window.HBRUN.api.state().s })); await pg.evaluate(() => window.HBRUN.api.drive({ lane: window.HBRUN.api.state().right })); await pg.waitForTimeout(1500);
          const p2 = await pg.evaluate(() => window.HBRUN.api.state().s); if (!p1.p || Math.abs(p2 - p1.s) > 0.01) bad.push('Pause did not freeze the river (' + p1.p + ', ' + p1.s + ' -> ' + p2 + ')');
          await pg.keyboard.press('p'); await pg.waitForFunction(() => window.HBRUN.api.state().gi > 0, null, { timeout: 30000 }).catch(() => bad.push('after Keep going and steering, the gate was never crossed')); }
        else bad.push('no buoy gate on the first stretch (gates ' + gates + ')'); }
      else bad.push('no river after the first lock');
    } catch (e) { bad.push(String(e).slice(0, 200)); }
    if (errs.length) bad.push('page errors: ' + errs[0]);
    if (bad.length) out.fails.push('Harbour ' + tag + ': ' + bad.join('; ')); else out.oks.push('Harbour ' + tag + ': the keeper raised the water counting tenths, the mission line showed, typed digits moved the water and Enter opened the gate, the boat held before the buoys with nobody steering, P froze the river');
    await ctx.close(); }
  async function pickKeys() {
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), bad = [];
    await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    try { await pg.goto('http://v2.test/games/harbour/index.html?lv=N2&nodemo=1'); await pg.waitForFunction(() => { const s = window.__harbour && window.__harbour.state(); return s && s.cur && !s.busy; }, null, { timeout: 90000 });
      let it = await pg.evaluate(() => { const c = window.__harbour.state().cur; return { kind: c.it.kind, k: c.it.k, ans: c.it.ans }; });
      for (let n = 0; it.kind !== 'pick' && n < 8; n++) { await pg.evaluate(v => window.__harbour.answer(v), it.ans); await pg.waitForTimeout(800);
        await settle(pg);
        it = await pg.evaluate(() => { const c = window.__harbour.state().cur; return { kind: c.it.kind, k: c.it.k, ans: c.it.ans }; }); }
      if (it.kind !== 'pick') bad.push('no pick item in N2\'s first 9');
      else { const d0 = await pg.evaluate(() => window.__harbour.state().R.done); await pg.keyboard.press(String(it.k / 1000)); await pg.waitForTimeout(300); const r = await pg.evaluate(d0 => { const s = window.__harbour.state(); return s.busy || s.R.done > d0; }, d0); if (!r) bad.push('pressing ' + it.k / 1000 + ' did not choose the answer'); }
    } catch (e) { bad.push(String(e).slice(0, 200)); }
    if (bad.length) out.fails.push('Harbour pick keys: ' + bad.join('; ')); else out.oks.push('Harbour pick keys: pressing the number chose the answer');
    await ctx.close(); }
  /* STAGE 3, THE HARBOUR: after lock 4 the river ends at the quay. Idle earns nothing; a wrong berth (by keys or buttons) shows where he
     tied up and lights the right one; he goes back and ties up at the right berth himself. */
  async function dock(w, h, lv) {
    const tag = 'harbour docking ' + w + 'x' + h + ' ' + lv, ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [], bad = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    const D = () => pg.evaluate(() => window.HBRUN.api.state().dock);
    const go = async (to, phone) => { let d = await D(); for (let n = 0; n < 120 && d.dv !== to; n++) { const right = to > d.dv;
        if (phone) await pg.click(right ? '.hb-run-b[data-k="R"]' : '.hb-run-b[data-k="L"]'); else await pg.keyboard.press(right ? 'ArrowRight' : 'ArrowLeft'); d = await D(); }
      if (d.dv !== to) bad.push('could not move to ' + to + ' (at ' + d.dv + ')');
      await pg.waitForTimeout(500); if (phone) await pg.click('#rtie'); else await pg.keyboard.press('Enter'); };
    try {
      await pg.goto('http://v2.test/games/harbour/index.html?lv=' + lv + '&nodemo=1'); await pg.waitForFunction(() => { const s = window.__harbour && window.__harbour.state(); return s && s.cur && !s.busy; }, null, { timeout: 90000 });
      await pg.evaluate(() => { const s = window.__harbour.state(); s.R.done = 3; window.__harbour.answer(s.cur.it.ans); });
      await pg.waitForSelector('.hb-run:not(.lk)', { timeout: 20000 }); await pg.evaluate(() => window.HBRUN.setTimeScale(4));
      await pg.waitForFunction(() => { const d = window.HBRUN.api.state().dock; return d && d.phase === 'line'; }, null, { timeout: 40000 });
      await pg.evaluate(() => window.HBRUN.setTimeScale(1)); await pg.waitForTimeout(2500);
      let d = await D(); if (d.phase !== 'line' || d.tries) bad.push('idle at the quay moved on (' + d.phase + ', tries ' + d.tries + ')');
      const ask = await pg.evaluate(() => (document.querySelector('.hb-run-ask') || {}).textContent || '');
      if (!/Tie up at/.test(ask)) bad.push('no order on screen ("' + ask + '")');
      const wrong = d.k + (d.k + d.step <= 1000 ? d.step : -d.step);
      await go(wrong, w < 700); await pg.waitForFunction(() => window.HBRUN.api.state().dock.tries === 1, null, { timeout: 15000 });
      d = await D(); const why = await pg.evaluate(() => (document.querySelector('#rdmsg') || {}).textContent || '');
      if (d.first !== false || !/^You tied up at/.test(why)) bad.push('a wrong berth was not shown (' + d.first + ', "' + why + '")');
      await pg.screenshot({ path: path.join(os.tmpdir(), 'hb-dock-miss-' + w + lv + '.png') });
      await pg.waitForFunction(() => window.HBRUN.api.state().dock.phase === 'line', null, { timeout: 15000 });
      await go(d.k, w < 700); await pg.waitForFunction(() => window.HBRUN.api.state().dock.phase === 'done', null, { timeout: 15000 });
      await pg.waitForTimeout(500); await pg.screenshot({ path: path.join(os.tmpdir(), 'hb-dock-done-' + w + lv + '.png') });
      await pg.waitForFunction(() => !document.querySelector('.hb-run:not(.lk)'), null, { timeout: 15000 });
      const rd = await pg.evaluate(() => window.__harbour.state().R.docks); if (!rd || !rd[0] || rd[0].first !== false || rd[0].tries !== 2) bad.push('the delivery was not recorded as 2 tries (' + JSON.stringify(rd) + ')');
    } catch (e) { bad.push(String(e).slice(0, 200)); }
    if (errs.length) bad.push('page errors: ' + errs[0]);
    if (bad.length) out.fails.push('Harbour ' + tag + ': ' + bad.join('; ')); else out.oks.push('Harbour ' + tag + ': the order showed, idle at the quay earned nothing, a wrong berth (' + (w < 700 ? 'buttons' : 'keys') + ') said where he tied up and lit the right one, he went back and tied up right, the delivery counted 2 tries');
    await ctx.close(); }
  await dock(1366, 768, 'T2'); await dock(390, 844, 'T1'); if (process.env.HB_DOCK) await dock(390, 844, 'T2');
  if (process.env.HB_DOCK) return out;
  await firstUse(1366, 768); await firstUse(390, 844); await pickKeys();
  if (process.env.HB_FIRST) return out;
  await play(1366, 768, 'T2'); await play(390, 844, 'K1'); await play(1366, 768, 'T2', { clean: true, wrongAt: 1 });
  return out;
};
if (require.main === module) (async () => {
  const { chromium } = require('playwright'); const b = await chromium.launch();
  const r = await module.exports(process.env.NOBROWSER ? null : b); await b.close(); r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0);
})();
