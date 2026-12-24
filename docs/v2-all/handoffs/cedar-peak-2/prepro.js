// node prepro.js <site> <out> <w> <h> <keys|touch>
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const [DIST, out, W, H, MODE] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms)), T = MODE === 'touch';
const CT = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.glb': 'model/gltf-binary', '.json': 'application/json', '.mp3': 'audio/mpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
(async () => {
  const br = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await br.newContext({ viewport: { width: +W, height: +H }, deviceScaleFactor: 1, hasTouch: T, isMobile: T }); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.__pc = 0; addEventListener('pointercancel', () => window.__pc++, true); });
  await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'v2.test') { const f = path.join(DIST, decodeURIComponent(u.pathname.slice(1))); if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: CT[path.extname(f)] || 'application/octet-stream' }); } return r.abort(); });
  const cdp = T ? await ctx.newCDPSession(pg) : null;
  let k = 0; const shot = n => pg.screenshot({ path: path.join(out, String(k++).padStart(2, '0') + '-' + n + '.png') });
  const st = () => pg.evaluate(() => { const P = window.__peak, s = P.state(), x = P.W.stats(); return { armed: s.armed, seq: s.seq, up: P.W.gatesUp(), x: +x.x.toFixed(2), tx: +x.tx.toFixed(2), sp: +x.speed.toFixed(1), why: !document.querySelector('#why').hidden, end: !!document.querySelector('.sl-end, .gk-pay') }; });
  /* hold a side for ms: mouse down/up, or a finger that stays (slide=0) or slides from that side to the far side (slide=1) */
  async function hold(fx, fy, ms, slide) { const x = Math.round(+W * fx), y = Math.round(+H * fy), a = await st(); const pc0 = await pg.evaluate(() => window.__pc);
    if (!T) { await pg.mouse.move(x, y); await pg.mouse.down(); await sleep(ms); await pg.mouse.up(); }
    else { const tp = (type, px) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: px, y, id: 1 }] });
      await tp('touchStart', x); const n = 8; for (let i = 1; i <= n; i++) { await sleep(ms / n); if (slide) await tp('touchMove', Math.round(x + (+W - 2 * x) * i / n)); else await tp('touchMove', x + (i % 2)); } await tp('touchEnd'); }
    const b = await st(); return { at: [fx, fy], slide: !!slide, ms, x0: a.x, x1: b.x, dx: +(b.x - a.x).toFixed(2), up: a.up, cancels: (await pg.evaluate(() => window.__pc)) - pc0 }; }
  /* what is under each point of the lower screen: the slope, or a box over it */
  const cover = () => pg.evaluate(() => { const o = {}; let n = 0, w = 0; for (let i = 0; i < 12; i++) for (let j = 0; j < 6; j++) { const x = innerWidth * (i + 0.5) / 12, y = innerHeight * (0.4 + 0.6 * (j + 0.5) / 6), e = document.elementFromPoint(x, y); n++; if (e && e.id === 'world') w++; else { const id = e ? (e.id || e.className || e.tagName) + '' : 'none'; o[id.slice(0, 30)] = (o[id.slice(0, 30)] || 0) + 1; } } return { slope: w + '/' + n, over: o }; });
  const boards = () => pg.evaluate(() => { const P = window.__peak; return P.W.stats().gates.map((w, l) => { const p = P.W.screenOf(l); const e = p && document.elementFromPoint(p.x, p.y); return { w, at: p && [Math.round(p.x), Math.round(p.y)], top: e ? (e.id || e.className || e.tagName) + '' : 'off' }; }); });
  await pg.goto('http://v2.test/games/cedar-peak/index.html'); await pg.waitForFunction(() => window.__peak && document.querySelector('#go'), null, { timeout: 30000 });
  await pg.evaluate(() => window.__peak.start('P1'));
  for (let i = 0; i < 8; i++) { const b = await pg.$('#skion, .gk-skip, #go'); if (!b) break; await b.click().catch(() => {}); await sleep(600); }
  const R = { size: W + 'x' + H, mode: MODE, between: [], atGates: [], cover: [], boards: [], errs };
  let lastSeq = -1, t0 = Date.now(), n = 0;
  while (Date.now() - t0 < 150000 && n < 4) {
    const s = await st(); if (s.end) break;
    if (s.why) { await sleep(500); const g = await pg.$('#gotit, #skion'); if (g) await g.click().catch(() => {}); await sleep(400); continue; }
    if (!s.up && s.sp > 3 && R.between.length < 4 + n) {   /* between gates, riding: hold left, then right */
      R.between.push(await hold(0.12, 0.8, 700, 0)); R.between.push(await hold(0.88, 0.8, 700, 0)); continue; }
    if (!s.armed || !s.up || s.seq === lastSeq) { await sleep(120); continue; }
    lastSeq = s.seq; await sleep(1500);
    R.cover.push(await cover()); R.boards.push(await boards()); await shot('gates-' + n);
    /* at the gates: a hold on an empty side, a finger slide across, then the answer */
    R.atGates.push(await hold(0.05, 0.9, 800, 0)); R.atGates.push(await hold(0.95, 0.9, 800, 0)); if (T) R.atGates.push(await hold(0.1, 0.9, 900, 1));
    const right = await pg.evaluate(() => { const P = window.__peak, it = P.state().cur; return P.W.stats().gates.findIndex(w => P.B.judge(it.lv, it.i, w).ok); });
    await pg.keyboard.press(String(right + 1)); n++;
    await pg.waitForFunction(q => window.__peak.state().seq !== q, s.seq, { timeout: 20000 }).catch(() => {}); await sleep(400);
  }
  fs.writeFileSync(path.join(out, 'result.json'), JSON.stringify(R, null, 1));
  console.log(JSON.stringify(R));
  await br.close();
})();
