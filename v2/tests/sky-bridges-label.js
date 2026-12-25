/* 2.0 TEST: The Sky Bridges, two things a boy meets on the first road of Grade 1 (FIX-SKY-LABEL, 2026-12-25).
   1. The level name sits right over the sum on the card ("ADD 8 AND 9" over "9 + 2" on a phone, FIX-PLAY-K1-R2 note). A name that reads as an
      order with its own numbers ("Add 8 and 9") tells him to do a different sum. No level name may be "Add/Take away <numbers>"; on the page
      at 390x844 and 1366x768 the line over the sum never names a sum that is not the one asked.
   2. The Sky Boost pressed OFF a crossing (while he thinks), with the real B key at 1366 and a real tap on the rocket at 390 (touch):
      it does not fire, does not spend the boost, does not touch his card (the digit he typed stays, same card), says it waits;
      a wrong answer does not use it; it fires by itself on his next bridge (zoom, one boost spent, counted as fired).
   Run alone: node v2/tests/sky-bridges-label.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, D = path.join(R, 'v2', 'app', 'games', 'sky-bridges');
  const win = {}; new Function('window', fs.readFileSync(path.join(D, 'bank.js'), 'utf8'))(win); const B = win.SKYBANK;
  const ORDER = /^(add|take away|subtract|plus|minus)\s+\d+(\s*,\s*\d+)*(\s+(and|or)\s+\d+)?\b|^(times|multiply by|divide by|divided by|share by)\s+\d+(\s*,\s*\d+)*\s+(and|or)\s+\d+/i;   /* REV-FIX-SKY-LABEL MUST-1: times and divide lists too ("Times 5 and 10" over "6 × 10") */
  const badNames = B.levels.filter(l => ORDER.test(l.name)).map(l => l.id + ' "' + l.name + '"');
  if (badNames.length) out.fails.push('Sky label: level names read as an order with other numbers, over the sum he must do: ' + badNames.join(', '));
  else out.oks.push('Sky label: no level name reads as an order with other numbers (A1, A5, M1, M3, D1 are "Sums with 0, 1 or 2", "Sums with 8 or 9", "Times facts with 0 or 1", "Times facts with 5 or 10", "Divide facts with 1, 2, 5 or 10")');
  if (!browser) return out;
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2skyl-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Sky label: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg' };
  async function open(w, h, lv) {
    const touch = w < 600, ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: touch, isMobile: touch }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; localStorage.clear(); });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    await pg.goto('http://v2.test/games/sky-bridges/index.html?lv=' + lv); await pg.waitForFunction(() => window.__sky && window.__sky.state().armed, null, { timeout: 90000 });
    return { ctx, pg, errs, touch };
  }
  /* 1. the line over the sum, both sizes: the first road of g1-math/add1 (A5), and the times and divide lists (M3, D1) */
  for (const [w, h, lv] of [[390, 844, 'A5'], [1366, 768, 'A5'], [390, 844, 'D1'], [1366, 768, 'M3']]) {
    const bad = []; let o;
    try { o = await open(w, h, lv);
      for (let k = 0; k < 3; k++) {
        const c = await o.pg.evaluate(() => { const s = window.__sky.state(), t = document.querySelector('.sk-qt small'), q = document.querySelector('.sk-qt h2'), r = t && t.getBoundingClientRect(), r2 = q && q.getBoundingClientRect();
          return { a: s.cur.a, b: s.cur.b, seq: s.seq, tag: t ? t.textContent : '', q: q ? q.textContent : '', over: !!(r && r2 && r.bottom <= r2.top + 2) }; });
        const nums = (c.tag.split('·')[0].match(/\d+/g) || []).map(Number);
        if (/^\s*(add|take away)\b/i.test(c.tag) || ORDER.test(c.tag.split('·')[0].trim())) bad.push('"' + c.tag.split('·')[0].trim() + '" over "' + c.q + '"');
        if (!c.over) bad.push('the label is not above the sum');
        if (!nums.some(n => n === c.a || n === c.b)) bad.push('the label "' + c.tag.split('·')[0].trim() + '" names no number of ' + c.q);
        await o.pg.evaluate(() => { const s = window.__sky.state(); window.__sky.answer(window.__sky.B.judge(s.cur.lv, s.cur.i, '').right); });
        await o.pg.waitForFunction(q => window.__sky.state().seq !== q && window.__sky.state().armed, c.seq, { timeout: 60000 });
      }
      if (o.errs.length) bad.push('page errors: ' + o.errs.slice(0, 2).join(' | '));
    } catch (e) { bad.push(String(e).slice(0, 200)); }
    if (o) await o.ctx.close();
    if (bad.length) out.fails.push('Sky label ' + w + 'x' + h + ': ' + bad.join('; ')); else out.oks.push('Sky label ' + w + 'x' + h + ' ' + lv + ': the level name above the sum is not an order and names a number of the sum (3 cards)');
  }
  /* 2. the boost pressed off a crossing: real B key at 1366, a real tap on the rocket at 390 */
  for (const [w, h] of [[1366, 768], [390, 844]]) {
    const bad = []; let o;
    try { o = await open(w, h, 'A2'); const pg = o.pg;
      const st = () => pg.evaluate(() => { const s = window.__sky.state(), W = window.__sky.W; return { seq: s.seq, armed: s.armed, cur: s.cur, boost: s.P.boost || 0, arm: !!(s.R && s.R.boostArm), fired: s.R ? s.R.boosts : 0, crossing: W.crossing(), zooming: W.zooming(), slot: (document.querySelector('#slot') || {}).textContent, btnArmed: !!document.querySelector('#boost.armed'), banner: (document.querySelector('.sk-banner, #banner') || {}).textContent || '' }; });
      const right = s => B.judge(s.cur.lv, s.cur.i, '').right;
      /* earn one boost with a quick right answer, let that bridge finish */
      /* REV-FIX-SKY-LABEL SHOULD-1: answered inside the page (no round trip), up to 3 tries, so a slow machine still gets a quick first try */
      let s = await st();
      for (let t = 0; t < 3 && s.boost < 1; t++) { const q = await pg.evaluate(() => { const c = window.__sky.state(); window.__sky.answer(window.__sky.B.judge(c.cur.lv, c.cur.i, '').right); return c.seq; });
        await pg.waitForFunction(q => window.__sky.state().seq !== q && window.__sky.state().armed && !window.__sky.W.crossing(), q, { timeout: 60000 });   /* the next card comes up while he still walks off the last bridge: wait until he stands still */
        s = await st(); } if (s.boost !== 1) bad.push('a quick right answer banked ' + s.boost + ' boosts, want 1 (cannot test)');
      if (s.crossing) bad.push('the card is up but he is on a crossing');
      /* he types the first digit, then presses the boost while thinking */
      const a = right(s), d0 = String(a)[0];
      const pad = await pg.$('#panel [data-k="' + d0 + '"]'); if (!pad) bad.push('no number pad on this card (cannot test the typed digit)');
      else if (o.touch) await pg.tap('#panel [data-k="' + d0 + '"]'); else await pg.keyboard.press(d0);
      const typed = (await st()).slot;
      if (o.touch) await pg.tap('#boost'); else await pg.keyboard.press('b');
      await pg.waitForTimeout(400); let s1 = await st();
      if (s1.zooming) bad.push('the boost fired off a crossing (zoom while he thinks)');
      if (s1.boost !== 1) bad.push('pressing it off a crossing spent the boost (' + s1.boost + ' left)');
      if (!s1.arm || !s1.btnArmed) bad.push('pressing it off a crossing did not get it ready for the next bridge');
      if (s1.seq !== s.seq || !s1.armed || s1.slot !== typed) bad.push('pressing it touched his card (seq ' + s.seq + '->' + s1.seq + ', slot "' + typed + '"->"' + s1.slot + '")');
      /* pressed again while thinking: still nothing spent */
      if (o.touch) await pg.tap('#boost'); else await pg.keyboard.press('b');
      await pg.waitForTimeout(200); s1 = await st(); if (s1.boost !== 1 || s1.zooming) bad.push('a second press off a crossing spent or fired it');
      /* a wrong answer does not use it */
      const wrong = String(Number(a) + 1); await pg.evaluate(v => window.__sky.answer(v), wrong);
      await pg.waitForFunction(() => { const s = window.__sky.state(); return s.armed && s.R && s.R.fix; }, null, { timeout: 60000 }); await pg.waitForTimeout(300);
      s1 = await st(); if (s1.boost !== 1 || s1.fired !== 0) bad.push('a wrong answer used the boost (' + s1.boost + ' left, ' + s1.fired + ' fired)');
      /* the right answer: it fires by itself on this bridge */
      const fx = await st(); await pg.evaluate(v => window.__sky.answer(v), right(fx));
      await pg.waitForFunction(() => window.__sky.W.crossing(), null, { timeout: 60000 }); await pg.waitForTimeout(250);
      const s2 = await st();
      if (!s2.zooming || s2.boost !== 0 || s2.fired !== 1) bad.push('the ready boost did not fire on his next bridge (zoom ' + s2.zooming + ', ' + s2.boost + ' left, ' + s2.fired + ' fired)');
      if (s2.arm) bad.push('the boost stayed ready after it fired');
      if (o.errs.length) bad.push('page errors: ' + o.errs.slice(0, 2).join(' | '));
    } catch (e) { bad.push(String(e).slice(0, 200)); }
    if (o) await o.ctx.close();
    if (bad.length) out.fails.push('Sky boost off a crossing ' + w + 'x' + h + ': ' + bad.join('; '));
    else out.oks.push('Sky boost off a crossing ' + w + 'x' + h + (w < 600 ? ' (real tap on the rocket)' : ' (real B key)') + ': not fired, not spent, his typed digit and card kept, ready mark shown; a wrong answer does not use it; it fires on his next bridge (zoom, 1 spent)');
  }
  return out;
};
if (require.main === module) (async () => {
  const { chromium } = require('playwright'); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const r = await module.exports(process.env.NOBROWSER ? null : b); await b.close(); r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0);
})();
