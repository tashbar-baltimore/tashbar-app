// node downhill.js <site> <out> <w> <h> <keys|touch> [lv] [secs]
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const [DIST, out, W, H, MODE, LV, SECS] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const SP = [-3.7, 0, 3.7], sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const br = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const T = MODE === 'touch'; const ctx = await br.newContext({ viewport: { width: +W, height: +H }, deviceScaleFactor: 1, hasTouch: T, isMobile: T });
  const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
  await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'v2.test') { const f = path.join(DIST, decodeURIComponent(u.pathname.slice(1))); if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: ({ '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.glb': 'model/gltf-binary', '.json': 'application/json', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' })[path.extname(f)] || 'application/octet-stream' }); } return r.abort(); });
  const cdp = await ctx.newCDPSession(pg); const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y]) => ({ x, y })) });
  async function swipe(dir) { const y = H * 0.42, x0 = W / 2, x1 = x0 + dir * Math.max(80, W * 0.2); await touch('touchStart', [[x0, y]]); for (let s = 1; s <= 5; s++) { await touch('touchMove', [[x0 + (x1 - x0) * s / 5, y]]); await sleep(16); } await touch('touchEnd', []); }
  let k = 0; const shot = n => pg.screenshot({ path: path.join(out, String(k++).padStart(2, '0') + '-' + n + '.png') });
  await pg.goto('http://v2.test/games/focus-cart/index.html?lv=' + (LV || 'T3') + '&skip=1&fresh=1'); await pg.waitForSelector('#go', { timeout: 30000 }); await shot('start');
  if (T) await pg.tap('#go'); else { await pg.focus('#go'); await pg.keyboard.press('Enter'); }
  await pg.waitForFunction(() => window.__run.R && window.__run.G.started, null, { timeout: 60000 });
  const gates = [], seenGate = {}; let n = 0, held = null, t0 = Date.now(), swipes = 0, taps = 0, keysUsed = 0, lastShot = -1;
  while (Date.now() - t0 < (+SECS || 240) * 1000) {
    const s = await pg.evaluate(() => { const G = window.__run.G, R = window.__run.R, c = document.getElementById('card');
      const gi = c && c.className !== 'hide' && c.dataset.gate != null ? +c.dataset.gate : null, cur = gi != null && G.cur[gi];
      return { end: !!window.__runEnd, gi, card: c ? c.innerText.replace(/\s+/g, ' ') : '', cls: c && c.className, kind: cur && cur.q.kind, re: cur && cur.re,
        right: cur ? cur.q.items.findIndex(x => x.right) : -1, chips: [].map.call(document.querySelectorAll('#lanes span'), e => e.style.display === 'none' ? null : e.textContent),
        off: R.P.off, v: R.P.v, sPos: R.P.s, place: R.P.place, log: G.log.length, howto: !!document.querySelector('.dr-cover'), banner: [].map.call(document.querySelectorAll('.st-banner, .dr-banner, .banner'), b => b.innerText).join(' | '),
        say: [].map.call(document.querySelectorAll('.dr-say, .say, .quip'), b => b.innerText).join(' | ') }; });
    if (s.end) break;
    if (s.howto) { gates.push({ howto: true }); await shot('howto'); if (T) await pg.tap('.dr-cover .st-go'); else await pg.keyboard.press('Enter'); await sleep(400); continue; }
    if (s.gi != null && !seenGate[s.gi] && s.cls !== 'ok' && s.cls !== 'why') {
      const wrong = (n % 4) === 2; let want = s.right; if (wrong) want = [0, 1, 2].find(j => j !== s.right && s.chips[j] != null);
      seenGate[s.gi] = { gi: s.gi, kind: s.kind, re: s.re, card: s.card, chips: s.chips.filter(Boolean), wrong, want, shownAt: Date.now(), log0: s.log, v0: +s.v.toFixed(1) }; n++; held = s.gi;
      if (T && n % 2 === 0) { await pg.tap('#lanes span[data-k="' + want + '"]').then(() => taps++).catch(() => {}); seenGate[s.gi].how = 'tap chip'; }
      else seenGate[s.gi].how = T ? 'swipe' : 'keys';
      if (s.gi === 1 || (s.kind && s.kind !== 'fact' && lastShot < 0)) { await sleep(300); await shot('card-' + s.kind); if (s.kind !== 'fact') lastShot = s.gi; }
    }
    const g = held != null && seenGate[held];
    if (g && s.log === g.log0) {  /* steer to the wanted lane with real input */
      const d = SP[g.want] - s.off;
      if (g.how === 'keys') { if (Math.abs(d) > 0.6) { const key = d > 0 ? 'ArrowRight' : 'ArrowLeft'; await pg.keyboard.down(key); await sleep(Math.min(250, 60 + Math.abs(d) * 50)); await pg.keyboard.up(key); keysUsed++; } }
      else if (g.how === 'swipe') { if (Math.abs(d) > 1.6) { await swipe(d > 0 ? 1 : -1); swipes++; await sleep(500); } }
    }
    if (g && s.log > g.log0 && !g.done) { g.done = true; g.thinkS = +((Date.now() - g.shownAt) / 1000).toFixed(1);
      await sleep(350); const after = await pg.evaluate(() => { const G = window.__run.G, l = G.log[G.log.length - 1]; const c = document.getElementById('card'); return { ok: l.ok, chose: l.chose, lane: l.lane, card: c.innerText.replace(/\s+/g, ' '), v: window.__run.R.P.v, place: window.__run.R.P.place }; });
      Object.assign(g, { ok: after.ok, chose: after.chose, lane: after.lane, after: after.card, v1: +after.v.toFixed(1), place: after.place });
      if (!after.ok && !gates.some(x => x.shotWhy)) { g.shotWhy = true; await shot('why'); } gates.push(g); held = null; }
    if (Math.random() < 0.02) { if (T) { } else await pg.keyboard.press('Space'); }
    await sleep(80);
  }
  await sleep(2500); await shot('end');
  const end = await pg.evaluate(() => ({ end: window.__runEnd, box: (document.querySelector('.dr-end, #ui .end, .st-finish') || document.getElementById('ui')).innerText.replace(/\s+/g, ' ').slice(0, 500), log: window.__run.G.log }));
  const res = { size: W + 'x' + H, mode: MODE, lv: LV || 'T3', errs, swipes, taps, keysUsed, gates, end };
  fs.writeFileSync(path.join(out, 'result.json'), JSON.stringify(res, null, 1));
  const kinds = {}; gates.forEach(g => g.kind && (kinds[g.kind] = (kinds[g.kind] || 0) + 1));
  const bad = gates.filter(g => g.kind && g.ok !== !g.wrong);
  console.log(JSON.stringify({ size: res.size, mode: MODE, gates: gates.filter(g => g.kind).length, howto: gates.filter(g => g.howto).length, kinds, swipes, taps, keysUsed, mismatch: bad.map(b => b.gi + ':' + b.how + ' want ' + b.want + ' got lane ' + b.lane), think: gates.filter(g => g.thinkS).map(g => g.thinkS), errs, end: end.end }));
  await br.close();
})();
