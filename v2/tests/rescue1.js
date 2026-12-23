/* 2.0 TEST: Sky Rescue Academy proof 1 (v2/app/lab/rescue1/, private lab page; handoff docs/v2-all/pieces/RESCUE-HANDOFF.md),
   at 1366x768 and 390x844:
   0. In the file: pictures only from the library (no canvas drawing of pictures: only fillRect for the snow flakes), no weapons words.
   1. The opening screen shows the academy airfield and one Start; the page runs with no errors.
   2. Labels while flying: all three numbers on screen, at least 30 px tall, never touching, at the start, middle and end of the approach.
   3. Keyboard: ArrowLeft moves the helicopter left; ArrowUp makes the approach faster (the ledges come sooner).
   4. Touch: tapping a number flies over that ledge and the basket goes down there.
   5. The rescue path: the right number brings the traveler up and counts him; a wrong number is empty (no traveler), shows why,
      and that fact comes back 3 travelers later; a whole run ends with all 10 saved and the wings saved on the device.
   6. Pace: with taps on the right number, a traveler takes under 9 s from the question to the basket (fast flying once he chose).
   Run alone: node v2/tests/rescue1.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] };
  const src = fs.readFileSync(path.join(R, 'v2', 'app', 'lab', 'rescue1', 'index.html'), 'utf8');
  if (/\.arc\(|fillText|bezierCurveTo|createElement\(['"]canvas/.test(src)) out.fails.push('rescue1 draws pictures in code (only the snow flakes may be drawn)');
  if (/\b(gun|weapon|missile|bomb|shoot)/i.test(src.replace(/<!--[\s\S]*?-->/g, '').replace(/no weapons/gi, ''))) out.fails.push('rescue1 has weapon words (a civilian rescue: no combat)');
  if (!browser) return out;
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2rescue-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Sky Rescue: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
  const open = async (w, h) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 600 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { if (window.speechSynthesis) { window.speechSynthesis.speak = () => {}; } });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1)) + (u.pathname.endsWith('/') ? 'index.html' : '')); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    await pg.goto('http://v2.test/lab/rescue1/?voice=0&lv=T2');
    return { ctx, pg, errs };
  };
  const st = (pg) => pg.evaluate(() => { const X = window.__rescue, R = X.R; return { ph: R.phase, p: R.p, hx: R.hx, k: R.q ? R.q.items.findIndex(x => x.right) : -1, fact: R.q ? R.q.it.a + 'x' + R.q.it.b : '', n: X.log.length, done: X.done || null }; });
  const waitPh = (pg, ph, ms) => pg.waitForFunction((p) => window.__rescue.R.phase === p, ph, { timeout: ms || 20000 });
  const labels = (pg) => pg.evaluate(() => { const r = [...document.querySelectorAll('.plaque')].map(e => e.getBoundingClientRect());
    const bad = []; r.forEach((a, i) => { if (a.height < 30) bad.push('number ' + i + ' only ' + Math.round(a.height) + ' px tall'); if (a.left < 0 || a.right > innerWidth || a.top < 0 || a.bottom > innerHeight) bad.push('number ' + i + ' off screen');
      r.forEach((b, j) => { if (j > i && a.right > b.left - 2 && b.right > a.left - 2 && a.bottom > b.top && b.bottom > a.top) bad.push('numbers ' + i + ' and ' + j + ' touch'); }); }); return bad; });
  for (const [w, h] of [[1366, 768], [390, 844]]) {
    const tag = 'Sky Rescue ' + w + 'x' + h, bad = [], notes = [];
    let o = null;
    try {
      o = await open(w, h); const pg = o.pg;
      await pg.waitForSelector('#open', { state: 'visible', timeout: 15000 });
      const open1 = await pg.evaluate(() => ({ bg: getComputedStyle(document.getElementById('open')).backgroundImage, gold: document.querySelectorAll('#open .st-go').length }));
      if (!/game-rescue-base/.test(open1.bg) || open1.gold !== 1) bad.push('opening screen: want the airfield picture and one Start');
      await pg.click('#start'); await waitPh(pg, 'fly');
      /* 2 + 3: labels at three points of the approach; ArrowLeft and ArrowUp */
      let lb = await labels(pg); if (lb.length) bad.push('start of approach: ' + lb[0]);
      const h0 = (await st(pg)).hx; await pg.keyboard.down('ArrowLeft'); await pg.waitForTimeout(300); await pg.keyboard.up('ArrowLeft');
      const h1 = (await st(pg)).hx; if (!(h1 < h0 - 0.15)) bad.push('ArrowLeft did not move the helicopter (' + h0.toFixed(2) + ' -> ' + h1.toFixed(2) + ')');
      const pA = (await st(pg)).p; await pg.waitForTimeout(800); const pB = (await st(pg)).p;
      await pg.keyboard.down('ArrowUp'); await pg.waitForTimeout(800); await pg.keyboard.up('ArrowUp'); const pC = (await st(pg)).p;
      if (!((pC - pB) > 1.8 * (pB - pA))) bad.push('ArrowUp did not fly faster (' + (pB - pA).toFixed(3) + ' vs ' + (pC - pB).toFixed(3) + ' in 0.8 s)');
      lb = await labels(pg); if (lb.length) bad.push('middle of approach: ' + lb[0]);
      /* 4 + 5: the first traveler: tap the right number (touch on the phone) */
      const playOne = async (wrong) => { const s = await st(pg), k = wrong ? (s.k + 1) % 3 : s.k, sel = '.plaque.l' + k;
        if (w < 600) { const b = await pg.locator(sel).boundingBox(); await pg.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); } else await pg.dispatchEvent(sel, 'pointerdown');
        const t0 = Date.now(); await waitPh(pg, 'lower');
        const lane = await pg.evaluate(() => window.__rescue.R.lane); if (lane !== k - 1) bad.push(s.fact + ': tapped ledge ' + k + ' but the basket went to ' + (lane + 1));
        const lb2 = await labels(pg); if (lb2.length && !wrong) bad.push('end of approach: ' + lb2[0]);
        await pg.waitForFunction(() => /lift|why/.test(window.__rescue.R.phase), null, { timeout: 5000 });
        const r = await pg.evaluate(() => { const X = window.__rescue, l = X.log[X.log.length - 1]; return { ph: X.R.phase, ok: l.ok, secs: l.secs, card: document.getElementById('card').className, saved: document.getElementById('saved').textContent }; });
        return { s, k, r, ms: Date.now() - t0 }; };
      const one = await playOne(false);
      if (!one.r.ok || one.r.ph !== 'lift' || !/^1 of/.test(one.r.saved)) bad.push('right number did not rescue: ' + JSON.stringify(one.r));
      await waitPh(pg, 'fly', 15000);
      const two = await playOne(true);
      if (two.r.ok || two.r.ph !== 'why' || two.r.card !== 'why') bad.push('wrong number did not show why: ' + JSON.stringify(two.r));
      /* the rest of the run: always right; the missed fact must come back within 3 travelers */
      const missed = two.s.fact, seen = []; const secs = [];
      for (let i = 0; i < 16; i++) { const d = (await st(pg)).done; if (d) break;
        try { await waitPh(pg, 'fly', 15000); } catch (e) { if ((await st(pg)).done) break; throw e; }
        const r = await playOne(false); seen.push(r.s.fact); secs.push(r.r.secs); if (!r.r.ok) bad.push(r.s.fact + ': the right number was judged wrong'); }
      const back = seen.indexOf(missed); if (back < 0 || back > 2) bad.push('missed fact ' + missed + ' came back at ' + back + ' (want within 3 travelers)');
      await pg.waitForFunction(() => window.__rescue.done, null, { timeout: 15000 });
      const done = await pg.evaluate(() => ({ d: window.__rescue.done, wings: localStorage.getItem('rescue-wings'), end: getComputedStyle(document.getElementById('end')).display }));
      if (done.d.saved !== 10 || done.end !== 'flex') bad.push('run end: ' + JSON.stringify(done.d));
      if (!/"has":true/.test(done.wings || '')) bad.push('wings not saved after 10 of 10 with 9 first try');
      const slow = secs.filter(x => x > 9); if (slow.length) bad.push('pace: ' + slow.length + ' travelers over 9 s from question to basket (' + slow.join(', ') + ')');
      notes.push('saved ' + done.d.saved + ', first try ' + done.d.firstTry + ', asked ' + done.d.asked + ', pace ' + Math.min(...secs) + '-' + Math.max(...secs) + ' s, missed fact back after ' + back);
      if (o.errs.length) bad.push('page errors: ' + o.errs[0]);
    } catch (e) { bad.push('stopped: ' + String(e).slice(0, 200)); }
    if (o) await o.ctx.close();
    if (bad.length) out.fails.push(tag + ': ' + bad.join('; ')); else out.oks.push(tag + ': labels clear while flying, ArrowLeft and ArrowUp work, ' + (w < 600 ? 'touch taps' : 'taps') + ' fly to the ledge, right rescues and wrong shows why; ' + notes.join(''));
  }
  try { fs.rmSync(dist, { recursive: true, force: true }); } catch (e) {}
  return out;
};
if (require.main === module) (async () => { const { chromium } = require('playwright'); const b = await chromium.launch(); const r = await module.exports(b); await b.close();
  r.oks.forEach(x => console.log('ok  ', x)); r.fails.forEach(x => console.log('FAIL', x)); process.exit(r.fails.length ? 1 : 0); })();
