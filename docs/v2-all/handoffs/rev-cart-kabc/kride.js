// node kride.js <site> <out> <w> <h> <keys|swipe> <u> <g>
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const [DIST, out, W, H, MODE, U, GM] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const CT = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.glb': 'model/gltf-binary', '.json': 'application/json', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
(async () => {
  const br = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const T = MODE === 'swipe'; const ctx = await br.newContext({ viewport: { width: +W, height: +H }, deviceScaleFactor: 1, hasTouch: T, isMobile: T });
  const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await pg.addInitScript(() => { window.__said = []; if (window.speechSynthesis) window.speechSynthesis.speak = (u) => { window.__said.push(u && u.text); }; });
  await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'v2.test') { const f = path.join(DIST, decodeURIComponent(u.pathname.slice(1))); if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: CT[path.extname(f)] || 'application/octet-stream' }); } return r.abort(); });
  const cdp = await ctx.newCDPSession(pg); const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y]) => ({ x, y })) });
  async function swipe(dir) { const y = H * 0.55, x0 = W / 2 - dir * 40, x1 = x0 + dir * Math.max(120, W * 0.3); await touch('touchStart', [[x0, y]]); for (let s = 1; s <= 6; s++) { await touch('touchMove', [[x0 + (x1 - x0) * s / 6, y]]); await sleep(16); } await touch('touchEnd', []); }
  let k = 0; const shot = n => pg.screenshot({ path: path.join(out, String(k++).padStart(2, '0') + '-' + n + '.png') });
  await pg.goto('http://v2.test/k-abc/play.html?u=' + U + '&g=' + GM); await pg.waitForFunction(() => window.__abc && window.__abc.ready, null, { timeout: 60000 }).catch(() => {});
  await sleep(1500); await shot('open');
  if (T) { const b = await pg.evaluate(() => { const r = document.getElementById('play').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }); await pg.touchscreen.tap(b[0], b[1]); } else { await pg.focus('#play'); await pg.keyboard.press('Enter'); } await sleep(800); if (await pg.evaluate(() => { const p = document.getElementById('play'); return p && p.offsetParent && getComputedStyle(p).display !== 'none' && !(window.__abc.step); })) { console.log('play did not start by ' + (T ? 'tap' : 'Enter') + '; clicking'); await pg.click('#play', { force: true }); }
  const log = []; let wrongDone = false, lastStep = -1, t0 = Date.now(), swipeOnlyPicked = null, swapSeen = false;
  const st = () => pg.evaluate(() => { const A = window.__abc; return { name: A.name, step: A.step || 0, round: A.round || 0, rounds: A.rounds, misses: A.misses, firstTry: A.firstTry, stars: A.stars, done: A.name === 'end', next: A.nextScreen && A.nextScreen(), wrong: A.wrongScreen && A.wrongScreen(), me: A.mendyScreen && A.mendyScreen(), said: (A.said || []).slice(-3), caption: (document.querySelector('#say, .say, .caption, #cap') || {}).innerText || '' }; });
  while (Date.now() - t0 < 240000) {
    const s = await st(); if (!s.next || !s.me) { if (s.done) break; await sleep(150); continue; }
    if (s.step === lastStep) { await sleep(150); continue; }
    await sleep(600);   /* let the cards stop and (round 3) switch */
    let s2 = await st(); if (s2.step !== s.step || !s2.next) continue;
    if (/Watch the cards/.test(JSON.stringify(s2.said) + s2.caption)) { swapSeen = true; await sleep(1200); s2 = await st(); await shot('round3-after-switch'); }
    const wantWrong = !wrongDone && s2.wrong; const tgt = wantWrong ? s2.wrong : s2.next;
    const rec = { want: wantWrong ? 'wrong' : 'right', step: s2.step, round: s2.round, wrong: !!wantWrong, me: Math.round(s2.me.x), tgt: Math.round(tgt.x), moves: 0 };
    /* steer with real input until Mendy is under the card, then go */
    const laneOf = x => x < W * 0.38 ? 0 : x > W * 0.62 ? 2 : 1;
    for (let i = 0; i < 4; i++) { const m = await st(); if (m.step !== s2.step) break; const t = (wantWrong ? m.wrong : m.next) || tgt; const d = laneOf(t.x) - laneOf(m.me.x);
      if (!d) break; rec.moves++;
      if (T) { await swipe(d > 0 ? 1 : -1); await sleep(700); const after = await st(); if (after.step !== s2.step && swipeOnlyPicked == null) swipeOnlyPicked = true; }
      else { await pg.keyboard.press(d > 0 ? 'ArrowRight' : 'ArrowLeft'); await sleep(450); } }
    const m2 = await st();
    if (m2.step === s2.step) { if (T) { const t = (wantWrong ? m2.wrong : m2.next) || tgt; await pg.touchscreen.tap(t.x, t.y); rec.go = 'tap card'; } else { await pg.keyboard.press(rec.round % 2 ? 'Space' : 'ArrowUp'); rec.go = rec.round % 2 ? 'Space' : 'ArrowUp'; } }
    else rec.go = 'picked by the steer itself';
    if (wantWrong) { wrongDone = true; await sleep(2200); await shot('wrong'); const w = await st(); rec.saidAfter = w.said; rec.caption = w.caption; }
    else { await sleep(1500); const r = await st(); rec.saidAfter = r.said; rec.caption = r.caption; }
    const aft = await st(); rec.missesAfter = aft.misses; rec.firstAfter = aft.firstTry; log.push(rec); lastStep = s2.step;
  }
  await sleep(2000); await shot('end'); const f = await st();
  const res = { size: W + 'x' + H, mode: MODE, game: 'u' + U + ' ' + GM, errs, swapSeen, swipeOnlyPicked, final: { rounds: f.rounds, misses: f.misses, firstTry: f.firstTry, stars: f.stars, done: f.done }, log, said: await pg.evaluate(() => window.__abc.said.slice()) };
  fs.writeFileSync(path.join(out, 'result.json'), JSON.stringify(res, null, 1)); console.log(JSON.stringify(Object.assign({}, res, { said: res.said.length + ' lines' })).slice(0, 3000)); await br.close();
})();
