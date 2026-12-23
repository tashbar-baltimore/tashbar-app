// node swrev.js <site> <out> <w> <h> <keys|touch> [lv]   independent Switch Yard play: selection, pause, wrong, idle, the end card
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const [DIST, out, W, H, MODE, LV] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms)), T = MODE === 'touch';
const CT = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.glb': 'model/gltf-binary', '.json': 'application/json', '.mp3': 'audio/mpeg', '.svg': 'image/svg+xml' };
const R = { size: W + 'x' + H, mode: MODE, cars: [], notes: {} };
(async () => {
  const br = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await br.newContext({ viewport: { width: +W, height: +H }, deviceScaleFactor: 1, hasTouch: T, isMobile: T }); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
  await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'v2.test') { const f = path.join(DIST, decodeURIComponent(u.pathname.slice(1))); if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: CT[path.extname(f)] || 'application/octet-stream' }); } return r.abort(); });
  const cdp = await ctx.newCDPSession(pg); let k = 0; const shot = n => pg.screenshot({ path: path.join(out, String(k++).padStart(2, '0') + '-' + n + '.png') });
  const WHY = '#card .sw-why.no';
  const st = () => pg.evaluate(w => { const s = window.__sw.state(), d = window.__sw.drive(); return { seq: s.seq, armed: s.armed, lv: s.lv, cur: s.cur, R: s.R, d, cents: s.stage && s.stage.cents, why: !!document.querySelector(w), end: !!document.querySelector('.sw-end') }; }, WHY);
  const center = async sel => { const b = await pg.$(sel); if (!b) return null; const bb = await b.boundingBox(); return bb && [bb.x + bb.width / 2, bb.y + bb.height / 2]; };
  const tap = async (x, y) => T ? pg.touchscreen.tap(x, y) : pg.mouse.click(x, y);
  const hold = async (sel, ms) => { const c = await center(sel); if (T) { if (!c) return false; await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: c[0], y: c[1], id: 5 }] }); await sleep(ms); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); } else { await pg.keyboard.down('ArrowUp'); await sleep(ms); await pg.keyboard.up('ArrowUp'); } return true; };
  await pg.goto('http://v2.test/games/switch-yard/index.html?lv=' + (LV || 'AV2')); await pg.waitForFunction(() => window.__sw && document.querySelector('.sw-intro #go'), null, { timeout: 60000 });
  await shot('intro'); R.notes.intro = await pg.evaluate(() => document.querySelector('.sw-intro').innerText.replace(/\s+/g, ' ').slice(0, 400));
  await pg.click('.sw-intro #go'); await sleep(1500);
  R.notes.buttons = await pg.evaluate(() => [].filter.call(document.querySelectorAll('button'), b => b.offsetParent).map(b => (b.id || '') + ':' + (b.textContent.trim() || b.getAttribute('aria-label') || '').slice(0, 24)));
  let n = 0, last = -1; const t0 = Date.now();
  while (Date.now() - t0 < 480000 && n < 16) {
    const s = await st(); if (s.end) break;
    if (s.why) { await sleep(700); if (!R.notes.why) { await shot('why'); R.notes.why = await pg.evaluate(w => document.querySelector(w).innerText.replace(/\s+/g, ' ').slice(0, 300), WHY);
        R.notes.whyButtons = await pg.evaluate(() => [].filter.call(document.querySelectorAll('button'), b => b.offsetParent).map(b => (b.id || '') + ':' + b.textContent.trim().slice(0, 24))); }
      const g = await pg.$('#nextcar'); if (g) { const bb = await g.boundingBox(); if (bb) await tap(bb.x + bb.width / 2, bb.y + bb.height / 2); } else await sleep(500); await sleep(600); continue; }
    if (!s.armed || s.seq === last || !s.cur) { await sleep(150); continue; }
    last = s.seq; n++;
    const info = await pg.evaluate(() => { const s = window.__sw.state(), B = window.__sw.B, it = B.item(s.cur.lv, s.cur.i), right = B.judge(s.cur.lv, s.cur.i, '').right; const lv = [].map.call(document.querySelectorAll('.sw-lv[data-k]'), b => b.textContent.trim());
      return { card: (document.querySelector('#card') || {}).innerText.replace(/\s+/g, ' ').slice(0, 160), levers: lv, right, rk: it.levers.indexOf(right), ptsAtArm: window.__sw.drive() && window.__sw.drive().pts }; });
    const c = Object.assign({ n, again: s.cur.again }, info);
    if (n === 1) { const a = await st(); await sleep(20000); const b = await st(); c.idle = { seqSame: a.seq === b.seq, first: [a.R.first, b.R.first], z: [a.d && a.d.z, b.d && b.d.z], v: b.d && b.d.v, cents: [a.cents, b.cents] }; }
    if (n === 2) { const a = await st(); await pg.keyboard.press('p'); await pg.keyboard.press('Escape'); await sleep(2500); const b = await st(); c.pauseKeys = { zMoved: a.d && b.d ? +(a.d.z - b.d.z).toFixed(2) : null, seq: [a.seq, b.seq] };
      c.pauseBtn = await pg.evaluate(() => [].filter.call(document.querySelectorAll('button,[role=button]'), b => b.offsetParent && /pause|break|rest|stop/i.test(b.textContent + (b.getAttribute('aria-label') || ''))).map(b => b.textContent.trim())); }
    const wrong = n === 2 || n === 5; const want = wrong ? (info.rk + 1) % info.levers.length : info.rk;
    const ls = await pg.$$('.sw-lv[data-k]'); if (T) { const bb = await ls[want].boundingBox(); await tap(bb.x + bb.width / 2, bb.y + bb.height / 2); } else await pg.keyboard.press(String(want + 1));
    await sleep(120);
    c.sel = await pg.evaluate(() => [].map.call(document.querySelectorAll('.sw-lv[data-k]'), b => { const cs = getComputedStyle(b); return { t: b.textContent.trim(), set: b.classList.contains('set'), pressed: b.getAttribute('aria-pressed'), shadow: cs.boxShadow.slice(0, 60), op: cs.opacity }; }));
    if (n === 1 || n === 3) await shot('selected-' + n);
    c.chose = want; c.wrong = wrong;
    await hold('#pgo', 1500);
    await pg.waitForFunction(([q, w]) => window.__sw.state().seq !== q || !!document.querySelector(w) || !window.__sw.state().lv, [s.seq, WHY], { timeout: 60000 }).catch(() => {});
    const a = await st(); c.after = { first: a.R && a.R.first, fresh: a.R && a.R.fresh, why: a.why }; R.cars.push(c);
  }
  await pg.waitForSelector('.sw-end', { timeout: 120000 }).catch(() => {}); await sleep(800); await shot('end');
  R.notes.end = await pg.evaluate(() => { const e = document.querySelector('.sw-end'); return e && e.innerText.replace(/\s+/g, ' ').slice(0, 500); });
  R.errs = errs; fs.writeFileSync(path.join(out, 'result.json'), JSON.stringify(R, null, 1));
  console.log(JSON.stringify({ notes: R.notes, cars: R.cars.map(c => ({ n: c.n, ok: !c.wrong, again: c.again, ptsAtArm: c.ptsAtArm, idle: c.idle, pauseKeys: c.pauseKeys, pauseBtn: c.pauseBtn, sel: c.sel.map(x => x.t + (x.set ? '*' : '')).join('|'), after: c.after })), errs }));
  await br.close();
})();
