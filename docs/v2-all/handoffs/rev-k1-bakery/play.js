// REV-K1-BAKERY cold play: node play.js dist W H tag [mute] [shots]; real speed, stand-in voice that logs CUT/OVERLAP, B1 from the lesson
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const [dist, W, H, tag, MUTE, SH] = [process.argv[2], +process.argv[3], +process.argv[4], process.argv[5], process.argv[6] === '1', process.argv[7]];
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.json': 'application/json', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
(async () => {
  const touch = W < 500, br = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await br.newContext({ viewport: { width: W, height: H }, hasTouch: touch, isMobile: touch }), pg = await ctx.newPage(), errs = [], log = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await pg.addInitScript({ path: __dirname + '/voice.js' }); await pg.addInitScript(() => { window.parent.postMessage = () => {}; });
  await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.host !== 'v2.test') return r.abort(); const f = path.join(dist, decodeURIComponent(u.pathname.slice(1)));
    return fs.existsSync(f) && fs.statSync(f).isFile() ? r.fulfill({ body: fs.readFileSync(f), contentType: T[path.extname(f)] || 'application/octet-stream' }) : r.fulfill({ status: 404, body: '' }); });
  let k = 0; const shot = async n => { if (SH && k < 14) await pg.screenshot({ path: path.join(SH, tag + '-' + String(k++).padStart(2, '0') + '-' + n + '.png') }); };
  const t0 = Date.now(), sec = () => Math.round((Date.now() - t0) / 100) / 10;
  const st = () => pg.evaluate(() => Object.assign(window.__bake.state(), { first: window.STAGE.firstTry, paidFlag: window.STAGE.paid }));
  const tap = async sel => { const e = await pg.$(sel); if (!e) return false; const b = await e.boundingBox(); if (!b) return false; if (touch) await pg.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); else await pg.mouse.click(b.x + b.width / 2, b.y + b.height / 2); return true; };
  const drag = async (a, b) => { const r = await (await pg.$('#pie')).boundingBox(), s = Math.min(r.width, r.height) / 230, cx = r.x + r.width / 2, cy = r.y + r.height / 2;
    if (touch) { const cd = await ctx.newCDPSession(pg); const pt = (p) => [{ x: cx + p[0] * s, y: cy + p[1] * s }]; await cd.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: pt(a) });
      for (let i = 1; i <= 8; i++) await cd.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: pt([a[0] + (b[0] - a[0]) * i / 8, a[1] + (b[1] - a[1]) * i / 8]) }); await cd.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); return; }
    await pg.mouse.move(cx + a[0] * s, cy + a[1] * s); await pg.mouse.down(); await pg.mouse.move(cx + b[0] * s, cy + b[1] * s, { steps: 8 }); await pg.mouse.up(); };
  const P = (g, r) => [Math.cos(g * Math.PI / 180) * r, Math.sin(g * Math.PI / 180) * r];
  async function doIt(d, miss) {
    if (d[0] === 'cut') { if (miss) return drag([-95, -45], [95, -45]); await drag(P(200, 96), P(20, 96)); if (d[1] === 4) await drag(P(290, 96), P(110, 96)); return; }
    if (d[0] === 'box') { const n = await pg.$$eval('#pie .bk-pc', x => x.length), want = miss ? (d[2] < n ? d[2] + 1 : d[2] - 1) : d[2]; for (let i = 0; i < want; i++) await tap('#pie .bk-pc[data-pc="' + i + '"]'); return tap('#send'); }
    if (d[0] === 'big') { const pies = await pg.$$eval('.bk-two .bk-pie', ss => ss.map(s => s.querySelectorAll('.bk-pc').length)); return tap('#pie' + pies.indexOf(Math.min.apply(null, pies)) + ' .bk-pc'); }
    log.push([sec(), 'unknown kind ' + d[0]]);
  }
  await pg.goto('http://v2.test/games/bakery/index.html?skill=MATH.GEO.L02.02&from=lesson'); await pg.waitForSelector('#go', { timeout: 20000 });
  await tap('#go'); await pg.waitForTimeout(1500); if (await pg.$('.gk-skip')) await tap('.gk-skip');
  if (MUTE) { await pg.waitForSelector('#st-mute', { timeout: 15000 }).catch(() => {}); log.push([sec(), 'mute ' + await tap('#st-mute')]); }
  let lastSeq = null, n = 0, misses = 0, watch = {}, idleDone = false;
  while (Date.now() - t0 < 420000) {
    await pg.waitForTimeout(400);
    if (await pg.$('.bk-end')) { await pg.waitForTimeout(4000); await shot('end'); log.push([sec(), 'END', await pg.$eval('.bk-end', x => x.innerText.replace(/\s+/g, ' ').slice(0, 160))]); break; }
    if (await pg.$('.gk-pay')) { await shot('pay'); await tap('.gk-payok, .gk-pay button'); continue; }
    if (await pg.$('.bk-again')) { const t1 = Date.now(); const dis0 = await pg.$eval('.bk-again button', b => b.disabled); await pg.waitForTimeout(2500); await shot('reteach');
      await pg.waitForFunction(() => !document.querySelector('.bk-again button') || !document.querySelector('.bk-again button').disabled, null, { timeout: 30000 }).catch(() => log.push([sec(), 'RETEACH Got it never enabled']));
      log.push([sec(), 'RETEACH ' + (dis0 ? 'Got it waited ' : 'Got it NOT disabled ') + Math.round((Date.now() - t1) / 100) / 10 + ' s']); await tap('.bk-again button'); await pg.waitForTimeout(800); continue; }
    if (await pg.$('.gk-miss')) { await pg.waitForTimeout(2500); await tap('.gk-miss .gk-gotit'); await pg.waitForTimeout(900); continue; }
    if (await pg.$('.bk-watch')) { const s = await st(); if (!watch[s.cur.kind]) { watch[s.cur.kind] = Date.now(); log.push([sec(), 'WATCH ME ' + s.cur.kind + ' (n=' + s.cur.d[1] + ')']); await pg.waitForSelector('.bk-hand.on', { timeout: 9000 }).catch(() => log.push([sec(), 'no hand'])); await pg.waitForTimeout(1200); await shot('watch-' + s.cur.kind); }
      continue; }
    const ok = await pg.$('.bk-counter.bk-in .bk-work:not(.bk-out):not(.bk-crumbs)'); if (!ok) continue;
    const s = await st(); if (!s.cur || s.cur.seq === lastSeq) continue;
    lastSeq = s.cur.seq; n++;
    const guided = !!(s.cur && watch[s.cur.kind] && !watch[s.cur.kind + 'G']); if (guided) { watch[s.cur.kind + 'G'] = 1; log.push([sec(), 'WATCH ME ' + s.cur.kind + ' ended after ' + Math.round((Date.now() - watch[s.cur.kind]) / 100) / 10 + ' s; guided copy, paidFlag ' + s.paidFlag]); await shot('nowyou-' + s.cur.kind); }
    await pg.waitForTimeout(3000);   /* he listens */
    if (!idleDone && n === 4) { idleDone = true; const a = await pg.evaluate(() => window.__said.length); await pg.waitForTimeout(25000); const said = await pg.evaluate(a => window.__said.slice(a).filter(x => !/^(END|CUT|OVERLAP)$/.test(x[1])).map(x => x[1]), a); log.push([sec(), 'IDLE 25 s: said ' + JSON.stringify(said).slice(0, 200) + ' idles ' + (await st()).idles]); }
    const f0 = (await st()).first, miss = !guided && misses < 2 && (s.cur.kind === 'cut' || s.cur.kind === 'box') && n > 2;
    await doIt(s.cur.d, miss); if (miss) misses++;
    await pg.waitForTimeout(1500); const s2 = await st();
    log.push([sec(), 'ORDER ' + n + ' ' + s.cur.kind + ' ' + JSON.stringify(s.cur.d.slice(1, 3)) + (guided ? ' GUIDED' : '') + (miss ? ' MISS' : '') + ' firstTry ' + f0 + '->' + s2.first]);
  }
  const said = await pg.evaluate(() => window.__said), s = await st().catch(() => ({}));
  const cuts = said.map((x, i) => x[1] === 'CUT' || x[1] === 'OVERLAP' ? [x[0], (said[i - 1] || [])[1], (said[i + 1] || [])[1]] : null).filter(Boolean);
  console.log(JSON.stringify(log, null, 0)); console.log('CUTS', cuts.length, JSON.stringify(cuts).slice(0, 1500));
  console.log('STATE', JSON.stringify({ done: s.done, firsts: s.firsts, guided: s.guided, first: s.first, idles: s.idles, taught: s.taught })); console.log('ERR', errs.length, errs.slice(0, 3));
  await br.close();
})();
