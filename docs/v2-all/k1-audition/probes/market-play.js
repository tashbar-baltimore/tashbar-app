// node play.js W H tag skill missAt(csv errand numbers to miss) : a K boy who cannot read; never steers; taps answers; logs speech and screens
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path'); const ROOT = '/tmp/claude-0/s/324797888978/scratchpad/mkb';
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.glb': 'model/gltf-binary', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg' };
(async () => { const [W, H, tag, skill, missCsv = '2,3'] = process.argv.slice(2); const touch = +W < 500, MISS = missCsv.split(',').map(Number);
  const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const p = await (await b.newContext({ viewport: { width: +W, height: +H }, hasTouch: touch, isMobile: touch })).newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
  await p.addInitScript({ path: __dirname + '/voice.js' });
  await p.goto('http://localhost:' + srv.address().port + '/games/market/index.html?skill=' + skill + '&from=lesson'); await p.waitForTimeout(2000);
  const tapB = async (re) => { const l = p.locator('button:visible', { hasText: re }).first(); if (await l.count()) { await (touch ? l.tap() : l.click()).catch(() => {}); return true; } return false; };
  await tapB(/^\s*Start\s*$/); const t0 = Date.now(), log = []; let n = 0, lastSeq = null, shotN = 0;
  const snap = async (k) => { if (shotN++ < 14) await p.screenshot({ path: __dirname + '/' + tag + '-' + String(shotN).padStart(2, '0') + '-' + k + '.png' }); };
  while (Date.now() - t0 < 300000) {
    const st = await p.evaluate(() => { const s = window.__market && window.__market.state(); const vis = (q) => [...document.querySelectorAll(q)].filter((x) => x.offsetParent || getComputedStyle(x).position === 'fixed'); return { cur: s && s.cur, done: s && s.done, end: !!document.querySelector('.mk-end, #redo'), btns: [...document.querySelectorAll('button')].filter((x) => x.offsetParent).map((x) => x.innerText.trim()).filter(Boolean), ribs: vis('#card .mk-rib').length + vis('#card #more').length, cells: vis('#card .mk-cell').length, picks: vis('#card .mk-pick').length, why: !!document.querySelector('.mk-again') }; }).catch(() => null);
    if (!st) break;
    const cw = await p.evaluate(() => { const c = window.MKDRIVE && window.MKDRIVE.corner; return c && c.waiting && !c.passed ? { right: c.right, ask: c.ask } : null; }).catch(() => null);
    if (cw && !(global.cwSeen = global.cwSeen || new Set()).has(cw.ask + n)) { global.cwSeen.add(cw.ask + n); const tw = Date.now(); await snap('corner'); const s0 = (await p.evaluate(() => window.__said.length));
      await p.waitForTimeout(+process.env.CW || 20000); const s1 = await p.evaluate(() => window.__said.slice(0)); log.push([Math.round((tw - t0) / 1000), 'CORNER WAIT', cw.ask, 'right ' + cw.right, 'lines said while waiting ' + (s1.length - s0) / 2]);
      const wrong = MISS.includes(-1); const want = wrong ? (cw.right + 1) % 3 : cw.right;
      if (touch) { const box = await p.locator('canvas:visible').first().boundingBox(); const LY = +W < +H ? [0.66, 0.765, 0.875] : [0.715, 0.815, 0.925]; await p.touchscreen.tap(box.x + box.width * 0.6, box.y + box.height * LY[want]); }
      else { for (let i = 0; i < 2; i++) { await p.keyboard.press('ArrowUp'); await p.waitForTimeout(150); } for (let i = 0; i < want; i++) { await p.keyboard.press('ArrowDown'); await p.waitForTimeout(150); } }
      await p.waitForTimeout(3000); const c2 = await p.evaluate(() => window.MKDRIVE.corner); log.push(['CORNER CHOSE', want, JSON.stringify(c2 && { ok: c2.ok, passed: c2.passed, waiting: c2.waiting })]); await snap('corner-after'); continue; }
    if (st.end || st.btns.some((x) => /Back to the lesson/.test(x))) { log.push([Math.round((Date.now() - t0) / 1000), 'END', st.btns.join('|')]); await snap('end'); break; }
    if (st.why) { log.push([Math.round((Date.now() - t0) / 1000), 'TEACH-AGAIN']); await snap('teachagain'); await p.waitForTimeout(6000); await tapB(/Got it/); continue; }
    const gi = st.btns.find((x) => /^(Got it|Go on|Next|OK)$/.test(x)); if (gi) { await p.waitForTimeout(2500); await snap('miss'); await tapB(new RegExp('^' + gi + '$')); continue; }
    if (st.cur && st.cur.seq !== lastSeq && (st.ribs || st.cells || st.picks)) {
      lastSeq = st.cur.seq; n++; const e = st.cur.e; await p.waitForTimeout(2500); if (n <= 2) await snap('ask' + n);
      const miss = MISS.includes(n); let sel = null;
      if (e.kind === 'len') { const L = e.lens.map((x, i) => x + e.offs[i] * 0); const want = e.most ? Math.max(...e.lens) : Math.min(...e.lens); const ri = e.lens.indexOf(want); sel = '#card .mk-rib[data-v="' + (miss ? (ri + 1) % 3 : ri) + '"]'; }
      else if (e.kind === 'put') { const R = { above: [1], below: [7], beside: [3, 5], between: [4] }[e.w]; const wr = e.slots.find((x) => !R.includes(x)); sel = '#card .mk-cell.sl[data-v="' + (miss ? wr : R[0]) + '"]'; }
      if (e.kind === 'units') { const k = e.n + (miss ? 1 : 0); for (let i = 0; i < k; i++) { const m = p.locator('#card #more'); await (touch ? m.tap() : m.click()).catch(() => {}); await p.waitForTimeout(250); } sel = '#card #done'; }
      log.push([Math.round((Date.now() - t0) / 1000), 'ERRAND ' + n, e.kind, e.ask, miss ? 'MISS' : 'right']);
      if (sel) { const l = p.locator(sel); await (touch ? l.tap() : l.click()).catch((x) => log.push(['tapfail', String(x).slice(0, 80)])); }
      continue; }
    await p.waitForTimeout(300);
  }
  const said = await p.evaluate(() => window.__said).catch(() => []); const s = await p.evaluate(() => window.__market.state()).catch(() => ({}));
  console.log(JSON.stringify(log)); console.log('SAID', JSON.stringify(said)); console.log('STATE', JSON.stringify({ done: s.done, mission: s.mission, drive: s.drive && s.drive.stats, firsts: s.firsts, stage: s.stage })); console.log('ERR', errs); await b.close(); srv.close(); })();
