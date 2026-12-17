/* 2.0 TEST: the shared game parts (v2/app/stage/game-kit.js, seat GSHARED), on the model page v2/app/stage/game-kit-demo.html,
   at 1366x768 and 390x844, with real taps:
   1. The opening plays by itself: 3 scenes come one after another with no tap, each with its painted picture loaded from /pics/
      and its people, one line of at most 12 words in the stage font (Andika, RULES 13); then it closes by itself. Skip ends it at once.
   2. The miss: one line (at most 10 words), one gold "Got it", "How to do it" beside it; the bar fits the screen and sits at the
      bottom half; "Got it" closes it and moves on.
   3. The payoff: the painted place, its people (pictures loaded), 3 stars, one line, one gold button that closes it.
   4. Music: with the stage muted, no loop plays.
   Skip and Next stop the voice (speechSynthesis.cancel); the payoff people sit inside the screen, above the card, overlapping
   each other by at most a third.
   5. Every tap target at least 48px tall; nothing wider than the screen; no page errors; GKIT.warnings is empty.
   Run alone: node v2/tests/game-kit.js (G2SHOTS=<dir> keeps a picture of each part). Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] };
  const src = fs.readFileSync(path.join(R, 'v2', 'app', 'stage', 'game-kit.js'), 'utf8');
  if (/createElement\(['"]canvas|arc\(|fillRect/.test(src)) out.fails.push('game-kit.js draws shapes in code (RULES 17: pictures only from art/)');
  if (!browser) return out;
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2gk-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Game kit: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg' };
  const shots = process.env.G2SHOTS;
  for (const [w, h] of [[1366, 768], [390, 844]]) {
    const tag = 'Game kit ' + w + 'x' + h, bad = [];
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { window.GKIT_SPEED = 6; window.__cancel = 0; if (window.speechSynthesis) { window.speechSynthesis.speak = () => {}; window.speechSynthesis.cancel = () => { window.__cancel++; }; } window.HTMLMediaElement.prototype.play = function () { return Promise.resolve(); }; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    try {
      await pg.goto('http://v2.test/stage/game-kit-demo.html'); await pg.waitForFunction(() => window.GKIT && window.STAGE, null, { timeout: 30000 });
      const small = async sel => pg.$$eval(sel, (els, w) => els.filter(e => e.offsetParent !== null || getComputedStyle(e).position === 'fixed').map(e => { const r = e.getBoundingClientRect(); return (r.height < 48 ? 'short ' : '') + (r.right > w + 1 || r.left < -1 ? 'wide ' : ''); }).filter(Boolean), w);
      const wide = () => pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
      /* 1. the opening plays by itself */
      await pg.click('#d-open');
      await pg.waitForSelector('.gk-open .gk-scene.on');
      const seen = new Set(); const t0 = Date.now();
      while (Date.now() - t0 < 15000) { const s = await pg.evaluate(() => GKIT.state.opening && GKIT.state.opening.scene); if (s != null && s >= 0) seen.add(s); if (await pg.evaluate(() => GKIT.state.opening.done)) break; if (shots && s === 1 && !seen.has('shot')) { seen.add('shot'); await pg.waitForTimeout(500); await pg.screenshot({ path: path.join(shots, 'gk-open-' + w + '.png') }); } await pg.waitForTimeout(100); }
      const op = await pg.evaluate(() => GKIT.state.opening);
      if (!op.done || op.skipped) bad.push('the opening did not finish by itself');
      if (![0, 1, 2].every(i => seen.has(i))) bad.push('the opening did not show all 3 scenes (saw ' + [...seen].filter(x => typeof x === 'number').join(',') + ')');
      await pg.waitForTimeout(600);
      if (await pg.$('.gk-open')) bad.push('the opening stayed on screen after it ended');
      await pg.click('#d-open'); await pg.waitForSelector('.gk-open .gk-scene.on');
      const pics = await pg.$$eval('.gk-open img', els => els.map(e => [e.getAttribute('src'), e.complete && e.naturalWidth > 0]));
      pics.forEach(([s, okp]) => { if (!/^\/pics\//.test(s)) bad.push('opening picture not from /pics/: ' + s); else if (!okp) bad.push('opening picture did not load: ' + s); });
      const font = await pg.$eval('.gk-scene.on .gk-line', e => getComputedStyle(e).fontFamily);
      if (!/Andika/.test(font)) bad.push('opening line font is ' + font + ' (RULES 13: Andika)');
      (await small('.gk-skip')).forEach(x => bad.push('Skip button ' + x));
      const c0 = await pg.evaluate(() => window.__cancel); await pg.click('.gk-skip'); await pg.waitForTimeout(700);
      if (await pg.evaluate(() => window.__cancel) <= c0) bad.push('Skip did not stop the voice');
      if (await pg.$('.gk-open') || !(await pg.evaluate(() => GKIT.state.opening.skipped))) bad.push('Skip did not end the opening');
      /* 2. the miss: one short line */
      await pg.click('#d-miss'); await pg.waitForSelector('.gk-miss');
      const m = await pg.evaluate(() => { const b = document.querySelector('.gk-miss'), r = b.getBoundingClientRect(); return { lines: b.querySelectorAll('.gk-missline').length, gold: b.querySelectorAll('.st-go').length, how: !!b.querySelector('.gk-how'), text: b.querySelector('.gk-missline').textContent, top: r.top, right: r.right, left: r.left }; });
      if (m.lines !== 1 || m.gold !== 1 || !m.how) bad.push('the miss bar is not one line, one gold Got it and How to do it');
      if (m.text.trim().split(/\s+/).length > 10) bad.push('the miss line is longer than 10 words');
      if (m.top < h / 2 || m.right > w + 1 || m.left < -1) bad.push('the miss bar is not at the bottom inside the screen');
      (await small('.gk-miss button')).forEach(x => bad.push('miss button ' + x));
      if (shots) await pg.screenshot({ path: path.join(shots, 'gk-miss-' + w + '.png') });
      await pg.click('.gk-gotit'); if (await pg.$('.gk-miss')) bad.push('Got it did not close the miss bar');
      /* 3. the payoff */
      await pg.click('#d-pay'); await pg.waitForSelector('.gk-pay'); await pg.waitForTimeout(1600);
      const p = await pg.evaluate(() => ({ stars: document.querySelectorAll('.gk-stars b.on').length, gold: document.querySelectorAll('.gk-pay .st-go').length, who: [...document.querySelectorAll('.gk-pay .gk-who')].map(e => e.complete && e.naturalWidth > 0), bg: (() => { const e = document.querySelector('.gk-pay .gk-bg'); return e.complete && e.naturalWidth > 0; })() }));
      if (p.stars !== 3 || p.gold !== 1) bad.push('the payoff does not show 3 stars and one gold button');
      if (!p.bg || p.who.length < 1 || p.who.some(x => !x)) bad.push('the payoff place or its people did not load');
      if (await wide()) bad.push('the page is wider than the screen');
      if (shots) await pg.screenshot({ path: path.join(shots, 'gk-pay-' + w + '.png') });
      (await small('.gk-payok')).forEach(x => bad.push('payoff button ' + x));
      /* the people stand side by side inside the screen, never a third on top of each other, and above the card */
      const ppl = await pg.$$eval('.gk-pay .gk-who', els => els.map(e => { const r = e.getBoundingClientRect(); return [r.left, r.right, r.top, r.bottom]; }));
      const card = await pg.$eval('.gk-paycard', e => { const r = e.getBoundingClientRect(); return [r.left, r.right, r.top, r.bottom]; });
      ppl.forEach((a, i) => { if (a[0] < -1 || a[1] > w + 1) bad.push('a payoff person is cut off at the edge');
        const ox = Math.min(a[1], card[1]) - Math.max(a[0], card[0]), oy = Math.min(a[3], card[3]) - Math.max(a[2], card[2]); if (ox > (a[1] - a[0]) * 0.12 && oy > (a[3] - a[2]) * 0.15) bad.push('a payoff person stands behind the card');
        ppl.slice(i + 1).forEach(b => { const o = Math.min(a[1], b[1]) - Math.max(a[0], b[0]); if (o > Math.min(a[1] - a[0], b[1] - b[0]) / 3) bad.push('two payoff people overlap by more than a third'); }); });
      const c1 = await pg.evaluate(() => window.__cancel);
      await pg.click('.gk-payok'); if (await pg.$('.gk-pay')) bad.push('the payoff button did not close it');
      if (await pg.evaluate(() => window.__cancel) <= c1) bad.push('Next on the payoff did not stop the voice');
      /* 4. music stays quiet when muted */
      const mu = await pg.evaluate(() => { STAGE.mute = true; GKIT.music.play('game-music-play'); const n = GKIT.music.now(); STAGE.mute = false; GKIT.music.stop(); return n; });
      if (mu) bad.push('music played while muted');
      const warn = await pg.evaluate(() => GKIT.warnings);
      if (warn.length) bad.push('GKIT warnings: ' + warn.slice(0, 3).join('; '));
    } catch (e) { bad.push('stopped: ' + String(e).slice(0, 200)); }
    if (errs.length) bad.push('page errors: ' + errs.slice(0, 2).join('; '));
    if (bad.length) out.fails.push(tag + ': ' + bad.join('; ')); else out.oks.push(tag + ': the opening plays its 3 scenes by itself and Skip ends it; the miss is one line with Got it and How to do it; the payoff shows the place, its people and 3 stars; music quiet when muted');
    await ctx.close();
  }
  return out;
};
if (require.main === module) (async () => { const { chromium } = require('playwright'); const b = await chromium.launch(); const r = await module.exports(b); await b.close();
  r.oks.forEach(x => console.log('ok  ', x)); r.fails.forEach(x => console.log('FAIL', x)); process.exit(r.fails.length ? 1 : 0); })();
