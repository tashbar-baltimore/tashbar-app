/* 2.0 TEST: Sky Bridges' pre-reader road (K1-SKY, docs/v2-all/K1-GAME-OVERHAUL.md lane 4; game.js section "K1-SKY").
   A first-grade boy who may read at K level opens Sky Bridges from his g1-math lesson (?skill=MATH.OPS.L02.01&lv=A5,A6&from=lesson).
   A stand-in voice records every line (start, end, cut). Played with real keys at 1366x768 and real taps at 390x844:
   1. nothing said before his first tap; a big Start with a hand; then ONE line, said to its end;
   2. Watch me: the hand presses the digits and Build by itself, the beam lands, "<fact>. The beam fits!"; his keys do nothing; nothing counted;
   3. Together: a wrong number costs nothing; "Too short/long ... Type N."; he builds N; "Yes! N. Now you do it."; nothing counted;
   4. his own bridges: how to answer is said with the first fact; each right beam counts;
   5. idle 13 s: no answer; the fact and how to answer said again;
   6. two misses in a row: Watch me again, then Together, then on (the 2 misses counted, the shown bridges not);
   7. muted: Watch me runs to its end; ?pre=0 (and a Grade 2 rung) is the older road, unchanged.
   Run alone: node v2/tests/sky-bridges-pre.js (SKYPRE_ONLY=1366,390,mute picks parts). Returns { fails, oks }. */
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
  const out = { fails: [], oks: [] }; const F = (m) => out.fails.push(m), OK = (m) => out.oks.push(m);
  if (!browser) return out;
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2skypre-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { F('Sky pre: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg' };
  const Q = 'skill=MATH.OPS.L02.01&lv=A5,A6&from=lesson';
  async function open(w, h, q, touch) {
    const ctx = await browser.newContext(Object.assign({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }, touch ? { hasTouch: true, isMobile: true } : {})), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(VOICE);
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await pg.goto('http://v2.test/games/sky-bridges/index.html?' + q);
    await pg.waitForFunction(() => window.__sky && window.__sky.state().R, null, { timeout: 60000 });
    return { ctx, pg, errs };
  }
  const st = (pg) => pg.evaluate(() => { const s = window.__sky.state(), R = s.R || {}; return { pre: s.pre, cur: s.cur, armed: s.armed, fix: !!R.fix, move: R.move, answers: (R.answers || []).length, reteach: R.reteach || 0, seq: s.seq, slot: (document.querySelector('#slot') || {}).textContent || '', right: s.cur ? window.SKYBANK.judge(s.cur.lv, s.cur.i, '').right : '', seen: !!(s.P.pre && s.P.pre.seen) }; });
  const until = async (pg, fn, ms, what) => { const t0 = Date.now(); for (;;) { const s = await st(pg); if (fn(s)) return s; if (Date.now() - t0 > ms) throw new Error('waited ' + ms + ' ms for ' + what + ': ' + JSON.stringify(s).slice(0, 300)); await pg.waitForTimeout(150); } };
  const said = (pg) => pg.evaluate(() => window.__said.slice());
  async function enter(pg, v, touch) {   /* real input: the digits, then Build */
    for (const d of String(v)) { if (touch) { const b = await pg.$('#panel .sk-key[data-k="' + d + '"]'); const bb = await b.boundingBox(); await pg.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); } else await pg.keyboard.press(d); await pg.waitForTimeout(120); }
    if (touch) { const b = await pg.$('#send'); const bb = await b.boundingBox(); await pg.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); } else await pg.keyboard.press('Enter');
  }
  const wrongOf = (r) => String(Number(r) + (Number(r) > 3 ? -2 : 2));
  async function run(w, h, touch) {
    const tag = w + 'x' + h + (touch ? ' touch' : ' keys');
    const { ctx, pg, errs } = await open(w, h, Q, touch);
    try {
      await pg.waitForSelector('#prego', { timeout: 15000 }); await pg.waitForTimeout(1500);
      const before = await said(pg), hand0 = await pg.evaluate(() => !!document.querySelector('#skhand'));
      if (before.length) F('Sky pre ' + tag + ': said before his first tap: ' + before.map(x => x.t).join(' | ').slice(0, 160));
      else if (!hand0) F('Sky pre ' + tag + ': no hand on Start'); else OK('Sky pre ' + tag + ': nothing said before his tap; a big Start with a hand on it');
      if (touch) { const bb = await (await pg.$('#prego')).boundingBox(); await pg.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); } else await pg.keyboard.press('Enter');
      const w0 = await until(pg, s => s.cur && s.cur.pre === 'watch' && s.armed, 30000, 'Watch me');
      const intro = (await said(pg))[0];
      if (!intro || intro.cut || intro.t.split(/\s+/).length > 22) F('Sky pre ' + tag + ': the opening line was cut, missing or long: ' + JSON.stringify(intro));
      else OK('Sky pre ' + tag + ': after his tap one line (' + intro.t.split(/\s+/).length + ' words), said to its end: "' + intro.t + '"');
      if (!touch) { await pg.keyboard.press(String((Number(w0.right) + 1) % 10)); await pg.keyboard.press('Enter'); }   /* his keys do nothing while it shows */
      else { const b = await pg.$('#panel .sk-key[data-k="0"]'); if (b) { const bb = await b.boundingBox(); await pg.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); } }
      await pg.waitForTimeout(300); const sl = (await st(pg)).slot;
      const t1 = await until(pg, s => s.cur && s.cur.pre === 'together' && s.armed, 60000, 'Together after Watch me');
      const s2 = await said(pg), fits = s2.find(x => /The beam fits!$/.test(x.t));
      if (sl !== '?' && sl !== String(w0.right).slice(0, sl.length)) F('Sky pre ' + tag + ': his key changed the Watch me number (' + sl + ')');
      else if (!fits || fits.cut || fits.t.indexOf(String(w0.right)) < 0) F('Sky pre ' + tag + ': Watch me never said its fact: ' + s2.map(x => x.t).join(' | ').slice(-220));
      else if (t1.answers) F('Sky pre ' + tag + ': Watch me was counted');
      else OK('Sky pre ' + tag + ': Watch me built ' + w0.right + ' by itself (his key did nothing), "' + fits.t + '", nothing counted');
      /* Together: wrong first */
      const wr = wrongOf(t1.right); await enter(pg, wr, touch);
      const f1 = await until(pg, s => s.fix && s.armed, 60000, 'Together: the right number to build after a miss');
      const s3 = await said(pg), tl = s3.find(x => /^Too (short|long)! .* is \d+\. Type \d+\.$/.test(x.t));
      if (f1.answers) F('Sky pre ' + tag + ': a wrong Together beam was counted'); else if (!tl) F('Sky pre ' + tag + ': a wrong Together beam is not explained aloud'); else OK('Sky pre ' + tag + ': a wrong Together beam (' + wr + ') costs nothing: "' + tl.t + '"');
      await enter(pg, t1.right, touch);
      const o1 = await until(pg, s => s.cur && !s.cur.pre && s.armed, 60000, 'his own bridge');
      const s4 = await said(pg), yes = s4.find(x => /^Yes! .*Now you do it\.$/.test(x.t));
      if (!yes || o1.answers) F('Sky pre ' + tag + ': Together right is not praised, or counted'); else OK('Sky pre ' + tag + ': Together built right: "' + yes.t + '", then his own');
      await pg.waitForTimeout(600); const ask = (await said(pg)).slice(-2).map(x => x.t).join(' | ');
      if (!/Then (press Enter|tap Build)/.test(ask)) F('Sky pre ' + tag + ': his first own fact does not say how to answer (' + ask + ')'); else OK('Sky pre ' + tag + ': his first own fact says how to answer: "' + ask + '"');
      if (!touch) { const n0 = (await said(pg)).length; await pg.waitForTimeout(13500); const s5 = await st(pg), l5 = (await said(pg)).slice(n0);
        if (s5.answers !== o1.answers || s5.seq !== o1.seq) F('Sky pre ' + tag + ': idle moved the road or counted');
        else if (!l5.some(x => /Type the number/.test(x.t))) F('Sky pre ' + tag + ': idle 13 s: the fact and how to answer are not said again'); else OK('Sky pre ' + tag + ': idle 13 s: nothing counted; said again: "' + l5.find(x => /Type the number/.test(x.t)).t + '"'); }
      /* REV-K1-SKY SHOULD-1: the road's mission said once, after Together, to its end */
      const mis = await pg.evaluate(() => { const R = __sky.state().R; return R && R.mis ? R.mis.id : ''; });
      if (mis) { const ml = (await said(pg)).find(x => /^Your mission: /.test(x.t)); if (!ml || ml.cut) F('Sky pre ' + tag + ': the mission (' + mis + ') is not said, or cut: ' + JSON.stringify(ml)); else OK('Sky pre ' + tag + ': the mission said to its end: "' + ml.t + '"'); }
      /* REV-K1-SKY MUST-1: a jump line during the walk is said to its end, action first, and the next fact waits for it */
      let own = 0; for (let g = 0; g < 2; g++) { const s = await until(pg, x => x.cur && !x.cur.pre && x.armed && !x.fix, 60000, 'own bridge ' + g); if (s.move !== 'type') break; await enter(pg, s.right, touch);
        if (g === 0) await pg.evaluate(() => __sky.banner('A stone is rolling at you! Press Space to jump!'));
        await until(pg, x => x.answers > s.answers, 30000, 'own ' + g + ' counted'); own++; }
      await until(pg, x => x.cur && !x.cur.pre && x.armed, 60000, 'the bridge after the jump line'); await pg.waitForTimeout(touch ? 2600 : 1200);
      { const all = await said(pg), ji = all.findIndex(x => /A stone is coming!$/.test(x.t)), jl = all[ji], act = touch ? 'Tap the sky to jump!' : 'Press Space to jump!', after = all.slice(ji + 1).find(x => !/jump/i.test(x.t));
        if (!jl) F('Sky pre ' + tag + ': the stone line is not said');
        else if (jl.cut) F('Sky pre ' + tag + ': the stone line was cut: "' + jl.t + '"');
        else if (jl.t.indexOf(act) !== 0) F('Sky pre ' + tag + ': the stone line does not start with what to do: "' + jl.t + '"');
        else if (!after || after.s < jl.e) F('Sky pre ' + tag + ': the next fact did not wait for the stone line (' + JSON.stringify(after) + ')');
        else OK('Sky pre ' + tag + ': the stone line said whole, action first: "' + jl.t + '"; the next fact after it: "' + after.t.slice(0, 60) + '"'); }
      OK('Sky pre ' + tag + ': ' + own + ' own bridges built by ' + (touch ? 'taps' : 'keys') + ', each counted');
      /* two misses in a row */
      const a0 = (await st(pg)).answers;
      for (let g = 0; g < 2; g++) { const s = await until(pg, x => x.cur && !x.cur.pre && x.armed && !x.fix && x.move === 'type', 60000, 'a bridge to miss'); await enter(pg, wrongOf(s.right), touch);
        await until(pg, x => x.fix && x.armed, 60000, 'fix after miss ' + (g + 1)); await enter(pg, s.right, touch); }
      const w2 = await until(pg, x => x.cur && x.cur.pre === 'watch', 60000, 'Watch me after two misses').catch(() => null);
      const t2 = w2 && await until(pg, x => x.cur && x.cur.pre === 'together', 60000, 'Together after the reteach').catch(() => null);
      if (!w2 || !t2) F('Sky pre ' + tag + ': two misses in a row did not bring Watch me then Together');
      else if (t2.answers !== a0 + 2) F('Sky pre ' + tag + ': after two misses ' + (t2.answers - a0) + ' answers counted (want 2)');
      else OK('Sky pre ' + tag + ': two misses in a row: "Let me show you", Watch me, then Together; the 2 misses counted, the shown bridges not');
      /* as REV-K1-SNOW MUST-1: no fact he was shown or built together still waits as his own counted bridge */
      const leak = await pg.evaluate(() => { const R = window.__sky.state().R, u = new Set(R.preSeen || []); return R.q.slice(R.k).filter(x => u.has(x.lv + ':' + x.i)).map(x => x.lv + ':' + x.i).concat(R.again.filter(a => u.has(a.it.lv + ':' + a.it.i)).map(a => a.it.lv + ':' + a.it.i)); });
      if (leak.length) F('Sky pre ' + tag + ': facts he was shown or helped on still wait as his own: ' + leak.join(', ')); else OK('Sky pre ' + tag + ': no shown or helped fact waits in his road (' + (await pg.evaluate(() => (window.__sky.state().R.preSeen || []).length)) + ' coached)');
      const all = await said(pg), cuts = all.filter(x => x.cut && /^(Watch me|Let me show you|Now you, with my help|Yes!|Too (short|long))|The beam fits!$|jump/i.test(x.t));
      const sym = all.filter(x => /Now you\. Type \d+\.$/.test(x.t) && /[+=−×]/.test(x.t)); if (sym.length) F('Sky pre ' + tag + ': a miss line says symbols: ' + sym[0].t); else OK('Sky pre ' + tag + ': miss lines say the fact in words (' + (all.find(x => /Now you\. Type \d+\.$/.test(x.t)) || { t: 'none' }).t.slice(0, 70) + ')');
      if (cuts.length) F('Sky pre ' + tag + ': a teaching line was cut: ' + cuts.map(x => x.t).join(' | ').slice(0, 200)); else OK('Sky pre ' + tag + ': ' + all.length + ' lines said, no Watch me / Together line cut');
      if (await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) F('Sky pre ' + tag + ': wider than the screen');
      await pg.screenshot({ path: path.join(os.tmpdir(), 'skypre-' + w + '.png') }).catch(() => {});
    } catch (e) { F('Sky pre ' + tag + ': ' + String(e.message || e).slice(0, 300)); }
    if (errs.length) F('Sky pre ' + tag + ': page errors: ' + errs.slice(0, 3).join(' | ')); else OK('Sky pre ' + tag + ': no page errors');
    await ctx.close();
  }
  async function muted() {
    const { ctx, pg, errs } = await open(1366, 768, Q, false);
    try { await pg.evaluate(() => { window.STAGE.mute = true; }); await pg.waitForSelector('#prego', { timeout: 15000 }); await pg.click('#prego');
      await until(pg, x => x.cur && x.cur.pre === 'watch', 30000, 'muted Watch me'); const hand = await pg.waitForFunction(() => { const h = document.querySelector('#skhand'); return !!(h && !h.hidden); }, null, { timeout: 8000 }).then(() => true, () => false);
      const t = await until(pg, x => x.cur && x.cur.pre === 'together', 60000, 'muted Together');
      if (!hand) F('Sky pre muted: no hand in Watch me'); else if (t.answers) F('Sky pre muted: Watch me counted'); else OK('Sky pre muted: Watch me shows the hand pressing the keys and builds on the reading clock, then Together');
    } catch (e) { F('Sky pre muted: ' + String(e.message || e).slice(0, 200)); }
    if (errs.length) F('Sky pre muted: page errors ' + errs[0]); await ctx.close();
    for (const q of [Q + '&pre=0', 'skill=MATH.OPS.L03.03&lv=A1&from=lesson']) { const o = await open(1366, 768, q, false);
      try { const x = await until(o.pg, x => x.cur && x.armed, 60000, 'the first fact'); const tap = await o.pg.evaluate(() => !!document.querySelector('#prego'));
        if (x.pre || x.cur.pre || tap) F('Sky ' + q + ': the pre-reader layer is on'); else OK('Sky ' + q + ': the older road (no Start tap, no Watch me), as before');
      } catch (e) { F('Sky ' + q + ': ' + String(e.message || e).slice(0, 200)); }
      await o.ctx.close(); }
  }
  const only = (process.env.SKYPRE_ONLY || '1366,390,mute').split(',');
  if (only.includes('1366')) await run(1366, 768, false);
  if (only.includes('390')) await run(390, 844, true);
  if (only.includes('mute')) await muted();
  return out;
};
if (require.main === module) (async () => {
  const { chromium } = require('playwright'); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const r = await module.exports(b); await b.close(); r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0);
})();
