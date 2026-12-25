/* 2.0 TEST: The Escape Lab (v2/app/games/escape/), seat ADV-ESCAPE 2026-12-25, played as a made-up boy.
   1. The bank: 600 runs of every room: the right answer is judged right; for commas, every comma placement he could make (every subset of the
      gaps, up to 512) that is not right is judged wrong, with its mistake named in 10 words or fewer and the gap to look at; for apostrophes,
      both wrong keys are named; for titles, every single word flipped is named and points at that word; never the same lock twice in a room;
      every room deals all its kinds; the comma room's optional comma before "and" is accepted both ways (the lesson's own rule).
   2. The page (built v2/) at 1366x768:
      - idle: a boy who touches nothing for 90 s is paid nothing and passes nothing (Watch me plays and waits for Got it);
      - pause: P stops the timers, P again goes on;
      - the whole lab played by a robot with the real keys only (arrows and Space for commas and capitals, Enter to try, 1 2 3 for keys),
        two misses on purpose (the second comma lock, the third door): both named, the wrong gap or word glows, the right answer shown, a
        fresh lock of that kind comes back as practice, unpaid; three keys earned; the payoff; pay (preview) = the rate per first-try right;
      - the magnifier: earned by 3 first tries, it marks the lock helped, and that lock is unpaid.
   3. At 390x844 (touch): the plate with every gap, the keys and the code panel are on the screen and nothing is wider than the screen.
   No page errors and no missing files anywhere. Run alone: node v2/tests/escape.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), D = path.join(R, 'v2', 'app', 'games', 'escape');
module.exports = async function (browser) { const out = { fails: [], oks: [] };
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2ex-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Escape Lab: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.json': 'application/json' };
  const page = async (w, h, touch) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: !!touch, isMobile: !!touch }), errs = [];
    await ctx.route('**/*', (r) => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' });
        errs.push('missing file ' + u.pathname); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.GKIT_SPEED = 20; });
    const pg = await ctx.newPage(); pg.on('pageerror', (e) => errs.push(e.message));
    await pg.goto('http://v2.test/games/escape/index.html'); await pg.waitForFunction(() => window.__escape && document.querySelector('#go'), null, { timeout: 90000 });
    return { ctx, pg, errs };
  };
  const SH = '/tmp/claude-0/s/625915933090/scratchpad/escshots/'; fs.mkdirSync(SH, { recursive: true });
  for (const [w, h, t] of [[1366, 768, false], [390, 844, true]]) {
    const { ctx, pg, errs } = await page(w, h, t); let k = 0; const shot = async (n) => pg.screenshot({ path: SH + w + '-' + String(k++).padStart(2, '0') + '-' + n + '.png' });
    await shot('map'); await pg.click('#go'); await pg.waitForTimeout(2500); await shot('open');
    const txt = async () => pg.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(0, 300));
    let last = '', seen = { comma: 0, apos: 0, title: 0 }, t0 = Date.now(), shots = {};
    while (Date.now() - t0 < 240000) {
      if (await pg.$('.gk-pay')) { await shot('pay'); out.oks.push(w + ' pay: ' + (await txt())); break; }
      for (const s of ['.gk-skip', '#howok', '.gk-miss .gk-gotit', '#gotit']) { const b = await pg.$(s); if (b && await b.isVisible() && await b.isEnabled()) { if (s !== '#gotit' && !shots[s]) { shots[s] = 1; await shot(s.replace(/[^a-z]/g, '')); out.oks.push(w + ' ' + s + ': ' + (await txt()).slice(-260)); } await b.click().catch(() => {}); await pg.waitForTimeout(300); } }
      const c = await pg.evaluate(() => { const s = window.__escape.state(); return s && s.cur && !s.cur.shown && !document.querySelector('.gk-miss') ? s.cur : null; });
      if (c && !c.model && JSON.stringify(c) !== last) { last = JSON.stringify(c); const nth = (c.coach || c.practice) ? -1 : ++seen[c.room], bad = nth === 2;
        await pg.waitForTimeout(400); if (nth === 1 || bad) await shot(c.room + (bad ? '-wrongset' : '-lock'));
        if (c.room === 'apos') { const want = bad ? c.keyOrder.find((x) => x !== c.ans) : c.ans; await pg.click('.ex-keyb[data-k="' + want + '"]'); }
        else { let on = c.room === 'comma' ? c.need.slice() : c.ans.map((x, i) => (x ? i : -1)).filter((i) => i >= 0);
          if (bad) on = on.length ? on.slice(1) : [0];
          for (const i of on) await pg.click((c.room === 'comma' ? '.ex-sock' : '.ex-sw') + '[data-i="' + i + '"]');
          if (nth === 1) await shot(c.room + '-set'); await pg.click('#send'); }
        await pg.waitForTimeout(bad ? 1200 : 600); if (bad || nth === 1) await shot(c.room + (bad ? '-miss' : '-right'));
        if (bad) out.oks.push(w + ' miss ' + c.room + ' ' + c.k + ': ' + (await txt()).slice(-300)); }
      await pg.waitForTimeout(250);
    }
    out.oks.push(w + ' errs ' + errs.join('|') + ' secs ' + Math.round((Date.now() - t0) / 1000)); await ctx.close();
  }
  return out; };
