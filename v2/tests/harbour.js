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
    const x0 = await pg.evaluate(() => window.HBRUN.api.state().x); await pg.keyboard.down('ArrowRight'); await pg.waitForTimeout(400); await pg.keyboard.up('ArrowRight');
    const x1 = await pg.evaluate(() => window.HBRUN.api.state().x); rv.steer = Math.max(rv.steer, x1 - x0); rv.n++; await pg.evaluate(() => window.HBRUN.setTimeScale(3));   /* the key probe at real speed, so it does not eat the lead-in to gate 1 */
    let st = await pg.evaluate(() => window.HBRUN.api.state()); const multi = st.right >= 0 && st.gates > 1;
    if (multi) rv.multi = Math.max(rv.multi || 0, st.gates);
    while (st.right >= 0) { const k = st.gi, wrong = opt.wrongAt === rv.gates; rv.gates++; await pg.evaluate(l => window.HBRUN.api.drive({ lane: l }), wrong ? (st.right + 1) % 3 : st.right);
      if (multi && k > 0) { await pg.waitForFunction(n => { const a = document.querySelector('.hb-run-gn'); return a && a.textContent.indexOf('Gate ' + n + ' of') === 0; }, k + 1, { timeout: 8000 }).catch(() => rv.bad.push('gate ' + (k + 1) + ' ask never shown')); }
      await pg.waitForFunction(k => window.HBRUN.api.state().gi > k, k, { timeout: 40000 });
      const g = await pg.evaluate(() => ({ why: (document.querySelector('.hb-run-why') || {}).textContent || '', ok: document.querySelector('.hb-run-why.ok') != null, marked: document.querySelectorAll('.hb-run-buoys .true').length, v: window.HBRUN.api.state().v, base: window.HBRUN.api.state().base, boost: window.HBRUN.api.state().boost, last: window.HBRUN.api.state().last }));
      if (g.marked !== 1 || !g.why) rv.bad.push('gate ' + rv.gates + ': true buoy marked ' + g.marked + ', why "' + g.why + '"');
      if (wrong) { if (g.last && g.last.caught) rv.bad.push('a wrong span was taken as right'); rv.wrong++; } else { if (!(g.last && g.last.caught)) rv.bad.push('the true span was not taken as right (gate ' + (k + 1) + ' of ' + st.gates + ', aimed lane ' + st.right + ', went ' + (g.last && g.last.lane) + ' at x ' + (g.last && g.last.x) + ', v ' + (g.last && g.last.v) + '; aimed at s ' + st.s.toFixed(0) + ')'); else rv.right++; if (!(g.boost > 0)) rv.bad.push('no boost after the true buoy (boost ' + g.boost + ')'); }
      st = await pg.evaluate(() => window.HBRUN.api.state()); }
    if (rv.n && st.gates === undefined) rv.bad.push('no state');
    if (st.gi === 0) await pg.evaluate(() => window.HBRUN.api.drive({ x: 0 }));
    await pg.waitForFunction(() => !document.querySelector('.hb-run'), null, { timeout: 60000 });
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
        if (await pg.$('.hb-end')) { ended = true; break; }
        if (await pg.$('.hb-help')) { taught++; await pg.click('#gotit'); await pg.waitForTimeout(300); }
        if (await pg.$('.hb-run')) { await river(pg, rv, opt); continue; }
        const s = await pg.evaluate(() => { const s = window.__harbour.state(); return s.cur && !s.busy ? { ans: s.cur.it.ans, slip: s.cur.it.slip, k: s.cur.it.k, step: s.cur.it.g && s.cur.it.g.step, missed: s.cur.missed, done: s.R.done } : null; });
        if (!s) { await pg.waitForTimeout(300); continue; }
        if (k === 0) { small = await pg.evaluate(() => Math.min(...[...document.querySelectorAll('.hb-ctl button,.hb-pad button')].map(b => Math.min(b.getBoundingClientRect().width, b.getBoundingClientRect().height))));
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
      else out.oks.push('Harbour ' + tag + ': ' + rv.n + ' river stretches piloted (a held key moved the boat ' + rv.steer.toFixed(1) + '), ' + rv.gates + ' buoy gates, up to ' + (rv.multi || 1) + ' a stretch (' + rv.right + ' true: boost, ' + rv.wrong + ' wrong: the true buoy lit, why shown)');
      if (opt.clean) { await ctx.close(); return; }
      if (!/^You (filled|wrote)/.test(why.trim())) out.fails.push('Harbour ' + tag + ': a miss did not say what he did ("' + why.slice(0, 80) + '")');
      if (taught !== 1) out.fails.push('Harbour ' + tag + ': the same mistake twice opened the teaching ' + taught + ' times, want 1');
      if (!ended) out.fails.push('Harbour ' + tag + ': the run never reached its end card');
      if (small != null && small < 48) out.fails.push('Harbour ' + tag + ': a control is ' + Math.round(small) + ' px, under 48');
      if (wide) out.fails.push('Harbour ' + tag + ': the page is wider than the screen');
      if (!errs.length && taught === 1 && ended && !(small < 48) && !wide && /^You/.test(why.trim())) out.oks.push('Harbour ' + tag + ': a whole stretch, the miss said why, taught again once, end card reached');
    } catch (e) { out.fails.push('Harbour ' + tag + ': ' + String(e).slice(0, 200)); }
    await ctx.close(); }
  await play(1366, 768, 'T2'); await play(390, 844, 'K1'); await play(1366, 768, 'T2', { clean: true, wrongAt: 1 });
  return out;
};
if (require.main === module) (async () => {
  const { chromium } = require('playwright'); const b = await chromium.launch();
  const r = await module.exports(process.env.NOBROWSER ? null : b); await b.close(); r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0);
})();
