/* 2.0 TEST: Snowline's pre-reader slope (K1-SNOW, docs/v2-all/K1-GAME-OVERHAUL.md lane 4; game.js section "K1-SNOW").
   A first-grade boy who may read at K level opens Snowline from his lesson (?skill=WS.G1.U01&from=lesson). A stand-in voice records every
   line the game says (start, end, cut). Checks, played with real keys at 1366x768 and real taps at 390x844:
   1. nothing is said before his first tap; the big Start is there with a hand on it; after it, ONE short line, said to its end (never cut);
   2. Watch me: the skier steers to the gate that says the word and skis through by itself, a hand on that board; nothing counted;
   3. Together: a wrong gate costs nothing (not counted), the voice says what that gate said, the same word comes again; a right one goes on;
   4. his own gates: he steers with an arrow (or taps a board) and lets go, and he skis through by himself (no Space, no Go!); each one counts;
   5. idle 15 s at a gate: no answer, no push; the word and how to play are said again;
   6. two misses in a row: Watch me again, then Together, then on (the misses counted, the shown gates not);
   7. the spoken prompts of every Level 1 gate: never "blank"; rhyme and fit gates say their three gate words, read/find/sort gates never do;
   8. muted: Watch me still runs to its end (reading clock), the hand shows; ?pre=0 turns it all off (the older run, unchanged).
   Run alone: node v2/tests/snowline-pre.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
const VOICE = () => {   /* a stand-in voice: logs each line it is given, with when it started and ended, and whether it was cut */
  window.__said = [];
  const sy = { speaking: false, pending: false, q: [], cur: null, getVoices() { return [{ lang: 'en-US', name: 'Stand-in Male' }]; },
    speak(u) { this.q.push(u); this.pending = true; this._next(); },
    _next() { if (this.cur || !this.q.length) { this.pending = this.q.length > 0; return; } const u = this.cur = this.q.shift(); this.pending = this.q.length > 0; this.speaking = true;
      const rec = { t: String(u.text), s: Math.round(performance.now()), e: null, cut: false }; u._rec = rec; window.__said.push(rec);
      u._tm = setTimeout(() => { rec.e = Math.round(performance.now()); this.cur = null; this.speaking = false; if (u.onend) u.onend({}); this._next(); }, 300 + rec.t.split(/\s+/).length * 220); },
    cancel() { this.q = []; this.pending = false; const u = this.cur; if (!u) return; clearTimeout(u._tm); u._rec.cut = true; u._rec.e = Math.round(performance.now()); this.cur = null; this.speaking = false; if (u.onerror) u.onerror({}); } };
  Object.defineProperty(window, 'speechSynthesis', { value: sy, configurable: true });
  window.SpeechSynthesisUtterance = function (t) { this.text = t; };
  /* a lesson's game frame he has not touched yet (headless Chromium reports one as touched) */
  try { Object.defineProperty(navigator, 'userActivation', { value: { hasBeenActive: false, isActive: false }, configurable: true }); } catch (e) {}
};
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, D = path.join(R, 'v2', 'app', 'games', 'snowline');
  const F = (m) => out.fails.push(m), OK = (m) => out.oks.push(m);
  /* ---------- 7. every Level 1 prompt, as the page says it ---------- */
  const src = fs.readFileSync(path.join(D, 'game.js'), 'utf8');
  if (!/const PRE = PREQ === '1' \|\| \(PREQ !== '0' && \(B\.mountain \|\| 2\) <= 1\)/.test(src)) F('Snowline pre: PRE is not on for the Level 1 mountain (and ?pre=1 / ?pre=0)');
  if (!browser) return out;
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2snowpre-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { F('Snowline pre: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg' };
  async function open(w, h, q, touch) {
    const ctx = await browser.newContext(Object.assign({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }, touch ? { hasTouch: true, isMobile: true } : {})), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(VOICE);
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    if (process.env.SNOWPRE_THR) { const cdp = await ctx.newCDPSession(pg); await cdp.send('Emulation.setCPUThrottlingRate', { rate: +process.env.SNOWPRE_THR }); }   /* a slower machine, on request */
    await pg.goto('http://v2.test/games/snowline/index.html?' + q);
    await pg.waitForFunction(() => window.__snow && document.body.classList.contains('sl-ready'), null, { timeout: 60000 });
    return { ctx, pg, errs };
  }
  const st = (pg) => pg.evaluate(() => { const s = window.__snow.state(), R = s.R || {}; return { pre: s.pre, cur: s.cur, armed: s.armed, up: window.__snow.W.gatesUp(), asked: R.asked || 0, answers: (R.answers || []).length, reteach: R.reteach || 0, line: window.__snow.W.lineLane(), gates: window.__snow.W.stats().gates, k: R.k || 0, seen: !!(s.P.pre && s.P.pre.seen) }; });
  const until = async (pg, fn, ms, what) => { const t0 = Date.now(); for (;;) { const s = await st(pg); if (fn(s)) return s; if (Date.now() - t0 > ms) throw new Error('waited ' + ms + ' ms for ' + what + ': ' + JSON.stringify(s).slice(0, 300)); await pg.waitForTimeout(150); } };
  const said = (pg) => pg.evaluate(() => window.__said.slice());
  const judge = (pg, cur) => pg.evaluate(c => window.SNOWBANK.judge(c.lv, c.i, '').right, cur);
  async function steerTo(pg, lane, touch) {   /* real input: hold an arrow until his line is on that gate, then let go (touch: tap the board) */
    if (touch) { const p = await pg.evaluate(l => window.__snow.W.screenOf(l), lane); await pg.touchscreen.tap(p.x, p.y); return; }
    let s = await st(pg); if (s.line === lane) { const away = lane > 0 ? 'ArrowLeft' : 'ArrowRight'; await pg.keyboard.down(away); await pg.waitForTimeout(160); await pg.keyboard.up(away); await pg.waitForTimeout(200); }
    /* REV-K1-SNOW-2 note 1: hold the arrow until his line is on that lane (while an arrow is held nothing pushes him on), then let go and
       check it stays there; a slow machine's drift is steered back the same way */
    for (let k = 0; k < 12; k++) { s = await st(pg); if (!s.up) return;
      if (s.line !== lane) { const key = s.line > lane ? 'ArrowLeft' : 'ArrowRight'; await pg.keyboard.down(key);
        const t0 = Date.now(); while (Date.now() - t0 < 4000) { const x = await st(pg); if (x.line === lane || !x.up) break; await pg.waitForTimeout(40); }
        await pg.keyboard.up(key); }
      await pg.waitForTimeout(200); s = await st(pg); if (!s.up || s.line === lane) return; }
  }
  async function gateUp(pg, what) { return until(pg, s => s.armed && s.up && s.cur, 90000, what); }
  async function run(w, h, touch) {
    const tag = w + 'x' + h + (touch ? ' touch' : ' keys');
    const { ctx, pg, errs } = await open(w, h, 'skill=WS.G1.U01&from=lesson', touch);
    try {
      /* 1. the opening */
      await pg.waitForSelector('#prego', { timeout: 15000 });
      await pg.waitForTimeout(1500);
      const before = await said(pg), hand0 = await pg.evaluate(() => !!document.querySelector('#slhand'));
      if (before.length) F('Snowline pre ' + tag + ': said before his first tap: ' + before.map(x => x.t).join(' | ').slice(0, 160));
      else if (!hand0) F('Snowline pre ' + tag + ': no hand on the Start button');
      else OK('Snowline pre ' + tag + ': nothing said before his tap; a big Start with a hand on it');
      if (touch) { const b = await pg.$('#prego'), bb = await b.boundingBox(); await pg.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); } else { await pg.keyboard.press('Enter'); }
      await pg.evaluate(() => window.__snow.W.speed(40));
      /* 2. Watch me: no input at all from here until Together */
      const w0 = await until(pg, s => s.cur && s.cur.pre === 'watch', 30000, 'Watch me');
      const s1 = await said(pg), intro = s1[0];
      if (!intro || intro.cut || /Watch me/.test(intro.t)) F('Snowline pre ' + tag + ': the opening line was cut or missing: ' + JSON.stringify(s1.slice(0, 2)).slice(0, 240));
      else if (intro.t.split(/\s+/).length > 22) F('Snowline pre ' + tag + ': the opening is long (' + intro.t.split(/\s+/).length + ' words)');
      else OK('Snowline pre ' + tag + ': after his tap one line (' + intro.t.split(/\s+/).length + ' words), said to its end: "' + intro.t + '"');
      await gateUp(pg, 'the Watch me gate');
      const wr = await judge(pg, w0.cur), wl = (await st(pg)).gates.map(String).indexOf(wr);
      await pg.waitForTimeout(400);
      const handAt = await pg.evaluate(l => { const h = document.querySelector('#slhand'), p = window.__snow.W.screenOf(l); if (!h || h.hidden || !p) return null; const r = h.getBoundingClientRect(); return Math.abs(r.left + 14 - p.x) < 60; }, wl);
      const t1 = await until(pg, s => s.cur && s.cur.pre === 'together', 60000, 'Together after Watch me');
      const s2 = await said(pg), wline = s2.find(x => /^I heard /.test(x.t));
      if (!handAt) F('Snowline pre ' + tag + ': Watch me has no hand on the right board');
      else if (t1.answers || t1.asked) F('Snowline pre ' + tag + ': Watch me was counted (' + t1.answers + ' answers)');
      else if (!wline || wline.cut || wline.t.indexOf(wr) < 0) F('Snowline pre ' + tag + ': Watch me never said what it did with ' + wr + ': ' + s2.map(x => x.t).join(' | ').slice(-200));
      else OK('Snowline pre ' + tag + ': Watch me skied to "' + wr + '" by itself, hand on its board, said "' + wline.t + '", nothing counted');
      /* 3. Together: first a wrong gate on purpose */
      let s = await gateUp(pg, 'the Together gate'); let tr = await judge(pg, s.cur); const tl = s.gates.map(String).indexOf(tr), wrongL = (tl + 1) % s.gates.length, wrongW = String(s.gates[wrongL]);
      await steerTo(pg, wrongL, touch);
      s = await until(pg, x => x.cur && x.cur.pre === 'together' && x.cur.i === t1.cur.i && !x.armed, 30000, 'the wrong Together gate crossed').catch(e => null);
      s = await until(pg, x => x.armed && x.up && x.cur && x.cur.pre === 'together', 60000, 'Together again after a wrong gate');
      const s3 = await said(pg), wsay = s3.find(x => x.t.indexOf('That gate says ' + wrongW) === 0);
      if (s.cur.i !== t1.cur.i) F('Snowline pre ' + tag + ': after a wrong Together gate a different word came (' + s.cur.i + ' vs ' + t1.cur.i + ')');
      else if (s.answers || s.asked) F('Snowline pre ' + tag + ': a wrong Together gate was counted');
      else if (!wsay) F('Snowline pre ' + tag + ': a wrong Together gate is not explained aloud ("That gate says ' + wrongW + '")');
      else OK('Snowline pre ' + tag + ': a wrong Together gate (steered, let go, no Space) costs nothing; "' + wsay.t + '"; the same word again');
      /* REV-K1-SNOW SHOULD-1: his first own gate is a rhyme or meaning gate (the run's next place set by the test) */
      const rig = await pg.evaluate(() => { const R = window.__snow.state().R, B = window.SNOWBANK, used = R.preUsed || []; let f = null;
        [R.lv].concat(B.levels.map(l => l.id)).some(lv => { const L = B.level(lv); if (!L) return false; const i = L.items.findIndex((d, j) => /^(rhyme|fit)$/.test(B.item(lv, j).kind) && !used.includes(j)); if (i >= 0) { f = { lv, i }; return true; } return false; });
        if (f) R.q[R.k] = Object.assign({}, R.q[R.k], f); return f; });
      tr = await judge(pg, s.cur); await steerTo(pg, s.gates.map(String).indexOf(tr), touch);
      /* 4. his own gates */
      s = await until(pg, x => x.cur && !x.cur.pre && x.armed && x.up, 90000, 'his own gate');
      const s4 = await said(pg); if (!s4.some(x => /^Yes! /.test(x.t))) F('Snowline pre ' + tag + ': a right Together gate is not praised aloud'); else OK('Snowline pre ' + tag + ': a right Together gate: "' + s4.find(x => /^Yes! /.test(x.t)).t + '", then his own');
      if (!touch) {   /* 5. idle: 15 s with no input */
        const a0 = s.answers, n0 = (await said(pg)).length; await pg.waitForTimeout(15000); const s5 = await st(pg), l5 = (await said(pg)).slice(n0);
        if (s5.answers !== a0 || !s5.armed || s5.cur.i !== s.cur.i) F('Snowline pre ' + tag + ': idle 15 s moved him or counted an answer');
        else if (!l5.some(x => /Hold an arrow to steer/.test(x.t))) F('Snowline pre ' + tag + ': idle 15 s: the word and how to play were not said again (' + l5.map(x => x.t).join(' | ').slice(0, 160) + ')');
        else OK('Snowline pre ' + tag + ': idle 15 s: no move, no answer; said again: "' + l5.find(x => /Hold an arrow/.test(x.t)).t + '"');
      }
      let own = 0, rights = 0;
      for (let g = 0; g < 3; g++) {
        s = await until(pg, x => x.cur && !x.cur.pre && x.armed && x.up, 90000, 'own gate ' + g); const a0 = s.answers, r = await judge(pg, s.cur);
        const coached = await pg.evaluate(i => (window.__snow.state().R.preUsed || []).includes(i), s.cur.i); if (coached && s.cur.lv === (await pg.evaluate(() => window.__snow.state().R.lv))) F('Snowline pre ' + tag + ': own gate ' + (g + 1) + ' (#' + s.cur.i + ') was one he was shown or helped on');
        const n0 = (await said(pg)).length;
        await steerTo(pg, s.gates.map(String).indexOf(r), touch);
        if (g === 0 && rig) { await pg.waitForTimeout(500); const l = (await said(pg)).slice(n0);
          if (!/^(rhyme|fit)$/.test(s.cur.kind)) F('Snowline pre ' + tag + ': the test could not set a rhyme/meaning gate (' + s.cur.kind + ')');
          else if (!l.some(x => x.t === String(r))) F('Snowline pre ' + tag + ': on a ' + s.cur.kind + ' gate the word of the board he reached ("' + r + '") was not said: ' + l.map(x => x.t).join(' | ').slice(0, 160));
          else OK('Snowline pre ' + tag + ': on a ' + s.cur.kind + ' gate the board his line reached was said: "' + r + '"'); }
        const s6 = await until(pg, x => x.answers > a0, 30000, 'own gate ' + g + ' crossed by itself').catch(() => null);
        if (!s6) { F('Snowline pre ' + tag + ': his own gate ' + (g + 1) + ' was not skied through after he steered and let go'); break; }
        own++; rights += 1;
      }
      if (own === 3) OK('Snowline pre ' + tag + ': 3 own gates, each by ' + (touch ? 'a tap on its board' : 'an arrow held then let go') + ' (one step, no Space or Go!), each counted');
      /* 6. two misses in a row: Watch me, Together, on */
      const ap = (await st(pg)).answers;
      for (let g = 0; g < 2; g++) { s = await until(pg, x => x.cur && !x.cur.pre && x.armed && x.up && !x.reteach, 90000, 'a gate to miss'); const r = await judge(pg, s.cur), rl = s.gates.map(String).indexOf(r); await steerTo(pg, (rl + 1) % s.gates.length, touch);
        await until(pg, x => x.answers > s.answers || x.reteach, 30000, 'miss ' + (g + 1)).catch(() => null);
        if (g === 0) { await pg.waitForTimeout(300); await pg.click('#skion').catch(() => {}); } }
      const w2 = await until(pg, x => x.cur && x.cur.pre === 'watch', 30000, 'Watch me after two misses').catch(() => null);
      const t2 = w2 && await until(pg, x => x.cur && x.cur.pre === 'together', 60000, 'Together after the reteach').catch(() => null);
      if (!w2 || !t2) F('Snowline pre ' + tag + ': two misses in a row did not bring Watch me then Together');
      else if (t2.answers !== ap + 2) F('Snowline pre ' + tag + ': after two misses ' + (t2.answers - ap) + ' answers counted (want 2: the misses, not the shown gate)');
      else OK('Snowline pre ' + tag + ': two misses in a row: "' + ((await said(pg)).find(x => /Let me show you/.test(x.t)) || {}).t + '", Watch me, then Together; the 2 misses counted, the shown gate not');
      /* REV-K1-SNOW MUST-1: no gate he was shown or helped on still waits in his run */
      const leak = await pg.evaluate(() => { const R = window.__snow.state().R, u = new Set(R.preUsed || []); return R.q.slice(R.k).filter(x => x.lv === R.lv && u.has(x.i)).map(x => x.i).concat((R.again || []).filter(a => a.it.lv === R.lv && u.has(a.it.i)).map(a => a.it.i)); });
      if (leak.length) F('Snowline pre ' + tag + ': gates he was shown or helped on still wait as his own: #' + leak.join(', #')); else OK('Snowline pre ' + tag + ': no shown or helped gate waits in his run (' + (await pg.evaluate(() => (window.__snow.state().R.preUsed || []).length)) + ' coached)');
      const all = await said(pg), cuts = all.filter(x => x.cut && /^(Watch me|I heard|Yes!|That gate says|Now you)/.test(x.t));
      if (cuts.length) F('Snowline pre ' + tag + ': a teaching line was cut: ' + cuts.map(x => x.t).join(' | ').slice(0, 200)); else OK('Snowline pre ' + tag + ': ' + all.length + ' lines said, no Watch me / Together line cut');
      if (all.some(x => /\bblank\b/i.test(x.t))) F('Snowline pre ' + tag + ': the word "blank" was said');
      const wide = await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
      if (wide) F('Snowline pre ' + tag + ': wider than the screen');
      await pg.screenshot({ path: path.join(os.tmpdir(), 'snowpre-' + w + '.png') }).catch(() => {});
    } catch (e) { F('Snowline pre ' + tag + ': ' + String(e.message || e).slice(0, 300)); }
    if (errs.length) F('Snowline pre ' + tag + ': page errors: ' + errs.slice(0, 3).join(' | ')); else OK('Snowline pre ' + tag + ': no page errors');
    await ctx.close();
  }
  async function prompts() {   /* 7 */
    const { ctx, pg, errs } = await open(1366, 768, 'skill=WS.G1.U01&pre=1', false);
    const r = await pg.evaluate(() => { const B = window.SNOWBANK, bad = [], n = { read: 0, fit: 0, rhyme: 0 };
      B.levels.forEach(l => l.items.forEach((d, i) => { const it = B.item(l.id, i), say = window.__snow.preP(window.SNOWHELP.prompt(it), it).say, gs = it.gates.map(String);
        if (/\bblank\b/i.test(say)) bad.push(l.id + '#' + i + ' says blank');
        if (/^(rhyme|fit)$/.test(it.kind)) { n[it.kind]++; if (!gs.every(g => say.indexOf(g) >= 0)) bad.push(l.id + '#' + i + ' ' + it.kind + ' does not say its gates'); }
        if (it.kind === 'read') { n.read++; const others = gs.filter(g => g !== it.word); if (others.some(g => new RegExp('\\b' + g + '\\b').test(say))) bad.push(l.id + '#' + i + ' read says another gate'); } })); return { bad, n, lv: B.levels.length }; });
    if (r.bad.length) F('Snowline pre prompts: ' + r.bad.length + ' problems, e.g. ' + r.bad.slice(0, 4).join('; '));
    else OK('Snowline pre prompts: ' + r.lv + ' Level 1 levels: no "blank" said; ' + r.n.fit + ' fit and ' + r.n.rhyme + ' rhyme gates say their 3 words; ' + r.n.read + ' read gates never say a gate word');
    if (errs.length) F('Snowline pre prompts: page errors ' + errs[0]);
    await ctx.close();
  }
  async function muted() {   /* 8 */
    const { ctx, pg, errs } = await open(1366, 768, 'skill=WS.G1.U01&from=lesson', false);
    try { await pg.evaluate(() => { window.STAGE.mute = true; }); await pg.waitForSelector('#prego', { timeout: 15000 }); await pg.click('#prego'); await pg.evaluate(() => window.__snow.W.speed(40));
      await until(pg, x => x.cur && x.cur.pre === 'watch' && x.armed, 60000, 'muted Watch me gate');
      const hand = await pg.evaluate(() => { const h = document.querySelector('#slhand'); return !!(h && !h.hidden); });
      const t = await until(pg, x => x.cur && x.cur.pre === 'together', 60000, 'muted Together');
      if (!hand) F('Snowline pre muted: no hand in Watch me'); else if (t.answers) F('Snowline pre muted: Watch me counted'); else OK('Snowline pre muted: Watch me shows the hand and skis through on the reading clock, then Together');
    } catch (e) { F('Snowline pre muted: ' + String(e.message || e).slice(0, 200)); }
    if (errs.length) F('Snowline pre muted: page errors ' + errs[0]);
    await ctx.close();
    const o = await open(1366, 768, 'skill=WS.G1.U01&from=lesson&pre=0', false);
    try { await until(o.pg, x => x.cur && x.armed, 60000, 'the first gate with pre=0'); const x = await st(o.pg), tap = await o.pg.evaluate(() => !!document.querySelector('#prego'));
      if (x.pre || x.cur.pre || tap) F('Snowline pre=0: the pre-reader layer is still on'); else OK('Snowline ?pre=0: the older run (no Start tap, no Watch me), as before');
    } catch (e) { F('Snowline pre=0: ' + String(e.message || e).slice(0, 200)); }
    await o.ctx.close();
  }
  const only = (process.env.SNOWPRE_ONLY || 'prompts,1366,390,mute').split(',');
  if (only.includes('prompts')) await prompts();
  if (only.includes('1366')) await run(1366, 768, false);
  if (only.includes('390')) await run(390, 844, true);
  if (only.includes('mute')) await muted();
  return out;
};
if (require.main === module) (async () => {
  const { chromium } = require('playwright'); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const r = await module.exports(b); await b.close(); r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0);
})();
