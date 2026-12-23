// node peak.js <site> <out> <w> <h> <keys|touch> [level]
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const [DIST, out, W, H, MODE, LV] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms)), T = MODE === 'touch';
const CT = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.glb': 'model/gltf-binary', '.json': 'application/json', '.mp3': 'audio/mpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
(async () => {
  const br = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await br.newContext({ viewport: { width: +W, height: +H }, deviceScaleFactor: 1, hasTouch: T, isMobile: T }); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
  await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'v2.test') { const f = path.join(DIST, decodeURIComponent(u.pathname.slice(1))); if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: CT[path.extname(f)] || 'application/octet-stream' }); } return r.abort(); });
  let k = 0; const shot = n => pg.screenshot({ path: path.join(out, String(k++).padStart(2, '0') + '-' + n + '.png') });
  const tapAt = (x, y) => T ? pg.touchscreen.tap(x, y) : pg.mouse.click(x, y);
  await pg.goto('http://v2.test/games/cedar-peak/index.html'); await pg.waitForFunction(() => window.__peak && document.querySelector('#go'), null, { timeout: 30000 });
  await pg.evaluate(lv => window.__peak.start(lv), LV || 'P1');
  for (let i = 0; i < 8; i++) { const b = await pg.$('#skion, .gk-skip, #go'); if (!b) break; await b.click().catch(() => {}); await sleep(600); }
  const R = { size: W + 'x' + H, mode: MODE, lv: LV || 'P1', gates: [], errs };
  /* pause / take a break: any button for it, and do Escape or P pause? */
  R.pauseButtons = await pg.evaluate(() => [].filter.call(document.querySelectorAll('button,[role=button]'), b => b.offsetParent && /pause|break|stop|rest/i.test(b.textContent + ' ' + (b.getAttribute('aria-label') || ''))).map(b => b.textContent.trim() || b.getAttribute('aria-label')));
  let wrongDone = false, t0 = Date.now(), lastSeq = -1, streak = 0;
  while (Date.now() - t0 < 200000 && R.gates.length < 10) {
    const s = await pg.evaluate(() => { const P = window.__peak, st = P.state(), Wd = P.W; return { armed: st.armed, seq: st.seq, cur: st.cur, up: Wd.gatesUp(), speed: Wd.stats().speed, words: Wd.stats().gates, end: !!document.querySelector('.sl-end, .gk-pay, .cp-end'), why: !document.querySelector('#why').hidden }; });
    if (s.end) break;
    if (s.why) { await sleep(800); await shot('why'); R.whyText = await pg.evaluate(() => document.querySelector('#why').innerText.replace(/\s+/g, ' ').slice(0, 200)); const g = await pg.$('#gotit'); if (g) await g.click(); continue; }
    if (!s.armed || !s.up || s.seq === lastSeq || !s.cur) { await sleep(120); continue; }
    lastSeq = s.seq; const tArm = Date.now();
    const info = await pg.evaluate(() => { const P = window.__peak, it = P.state().cur, ws = P.W.stats().gates; const right = ws.findIndex(w => P.B.judge(it.lv, it.i, w).ok);
      const sc = ws.map((w, l) => P.W.screenOf(l)); return { ws, right, sc: sc.map(p => p && [Math.round(p.x), Math.round(p.y)]), lanes: P.W.lanes() }; });
    /* wait 3 s thinking: does the skier stop dead at the line? */
    const sp = []; for (let i = 0; i < 6; i++) { sp.push(+(await pg.evaluate(() => window.__peak.W.stats().speed)).toFixed(1)); await sleep(500); }
    if (R.gates.length === 0 || R.gates.length === 3) await shot('gates-' + R.gates.length);
    const info2 = await pg.evaluate(() => { const P = window.__peak; return P.W.stats().gates.map((w, l) => { const p = P.W.screenOf(l); return p && [Math.round(p.x), Math.round(p.y)]; }); });
    const wrong = !wrongDone && R.gates.length === 1; const want = wrong ? (info.right + 1) % info.ws.length : info.right;
    if (T) { const p = info2[want]; await tapAt(p[0], p[1]); await sleep(300); const go = await pg.$('#skigo:not([hidden])'); if (go) { const bb = await go.boundingBox(); await tapAt(bb.x + bb.width / 2, bb.y + bb.height / 2); } }
    else await pg.keyboard.press(String(want + 1));
    if (wrong) wrongDone = true;
    await pg.waitForFunction(q => window.__peak.state().seq !== q || !window.__peak.state().armed, s.seq, { timeout: 20000 }).catch(() => {});
    await sleep(900);
    const after = await pg.evaluate(() => ({ speed: window.__peak.W.stats().speed, pops: [].map.call(document.querySelectorAll('.cp-trick, .sl-trick, .gk-trick, .st-banner'), x => x.innerText).join(' | '), score: (document.querySelector('#hud') || {}).innerText }));
    streak = wrong ? 0 : streak + 1;
    R.gates.push({ words: info.ws, right: info.right, chose: want, wrong, boardsAtArm: info.sc, boardsAfter3s: info2, speedWhileThinking: sp, thinkTo: Date.now() - tArm, speedAfter: +after.speed.toFixed(1), pops: after.pops, streak });
  }
  /* pause by keyboard? */
  const pz0 = await pg.evaluate(() => window.__peak.W.isPaused()); await pg.keyboard.press('Escape'); await sleep(300); const pzE = await pg.evaluate(() => window.__peak.W.isPaused()); await pg.keyboard.press('p'); await sleep(300); const pzP = await pg.evaluate(() => window.__peak.W.isPaused());
  R.pauseKeys = { before: pz0, afterEscape: pzE, afterP: pzP };
  await sleep(1500); await shot('last');
  fs.writeFileSync(path.join(out, 'result.json'), JSON.stringify(R, null, 1));
  console.log(JSON.stringify({ size: R.size, mode: MODE, gates: R.gates.length, pauseButtons: R.pauseButtons, pauseKeys: R.pauseKeys, errs, whyText: R.whyText, g: R.gates.map(g => ({ ok: !g.wrong, words: g.words.join('/'), boards: g.boardsAfter3s.map(p => p && p.join(',')).join(' '), sp: g.speedWhileThinking.join(','), after: g.speedAfter, pops: g.pops.slice(0, 60) })) }));
  await br.close();
})();
