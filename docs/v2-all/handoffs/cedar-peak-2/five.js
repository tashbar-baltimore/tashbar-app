// node cp2.js <site> <out> <w> <h> <keys|touch>   CEDAR-PEAK-2 checks with real inputs (keyboard or synthetic touch)
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const [DIST, out, W, H, MODE] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms)), T = MODE === 'touch';
const CT = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.glb': 'model/gltf-binary', '.json': 'application/json', '.mp3': 'audio/mpeg', '.svg': 'image/svg+xml' };
const res = []; const ok = (name, pass, info) => { res.push({ name, pass: !!pass, info }); console.log((pass ? 'ok   ' : 'FAIL ') + name + ' ' + JSON.stringify(info)); };
(async () => {
  const br = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await br.newContext({ viewport: { width: +W, height: +H }, deviceScaleFactor: 1, hasTouch: T, isMobile: T }); const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
  await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'v2.test') { const f = path.join(DIST, decodeURIComponent(u.pathname.slice(1))); if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: CT[path.extname(f)] || 'application/octet-stream' }); } return r.abort(); });
  const cdp = await ctx.newCDPSession(pg);
  let k = 0; const shot = n => pg.screenshot({ path: path.join(out, String(k++).padStart(2, '0') + '-' + n + '.png') });
  const st = () => pg.evaluate(() => { const P = window.__peak, s = P.state(), x = P.W.stats(), R = s.R || {}; return { armed: s.armed, seq: s.seq, up: P.W.gatesUp(), going: P.W.going(), x: x.x, tx: x.tx, thr: x.thr, sp: x.speed, Tr: x.Tr, clock: P.W.clock(), paused: P.W.isPaused(),
    why: !!document.querySelector('#why') && !document.querySelector('#why').hidden, pz: !!document.querySelector('#pz'), end: !!document.querySelector('.sl-end, .gk-pay'), right: R.right, asked: R.asked, k: R.k, streak: R.streak, turbo: R.turbo || 0, fired: R.fired || 0, skips: R.skips || 0, again: (R.again || []).length, cur: s.cur, lv: s.cur && s.cur.lv, stage: s.stage }; });
  const center = async sel => { const b = await pg.$(sel + ':not([hidden])'); if (!b) return null; const bb = await b.boundingBox(); return bb && [bb.x + bb.width / 2, bb.y + bb.height / 2]; };
  const tap = async (x, y) => { if (T) await pg.touchscreen.tap(x, y); else await pg.mouse.click(x, y); };
  const tapSel = async sel => { const c = await center(sel); if (!c) return false; await tap(c[0], c[1]); return true; };
  const touch = (type, x, y, id = 1) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id }] });
  const right = () => pg.evaluate(() => { const P = window.__peak, it = P.state().cur; return P.W.stats().gates.findIndex(w => P.B.judge(it.lv, it.i, w).ok); });
  const waitGates = async (ms = 60000) => { await pg.waitForFunction(() => { const P = window.__peak, s = P.state(); return (s.armed && P.W.gatesUp()) || !document.querySelector('#why') || !document.querySelector('#why').hidden; }, null, { timeout: ms }).catch(() => {}); return st(); };
  const answer = async (lane) => { const s0 = await st(); if (T) { const p = await pg.evaluate(l => { const q = window.__peak.W.screenOf(l); return [q.x, q.y]; }, lane); await tap(p[0], p[1]); await sleep(250); await tapSel('#skigo'); } else await pg.keyboard.press(String(lane + 1));
    await pg.waitForFunction(q => window.__peak.state().seq !== q || (document.querySelector('#why') && !document.querySelector('#why').hidden), s0.seq, { timeout: 30000 }).catch(() => {}); };
  const clearWhy = async () => { for (let i = 0; i < 4; i++) { const s = await st(); if (!s.why) return; await sleep(400); if (!(await tapSel('#gotit'))) await tapSel('#skion'); await sleep(500); } };
  const betweenGates = async () => { await pg.waitForFunction(() => { const P = window.__peak; return !P.W.gatesUp() && P.W.stats().speed > 4 && document.querySelector('#why') && document.querySelector('#why').hidden; }, null, { timeout: 30000 }).catch(() => {}); };

  const MS = +(process.env.PLAY_MS || 300000), t0 = Date.now(); const L = { gates: 0, right: 0, wrong: 0, turboEarned: 0, turboFired: 0, pauses: 0, runs: 0, ends: 0, thinkMs: [] };
  await pg.goto('http://v2.test/games/cedar-peak/index.html'); await pg.waitForFunction(() => window.__peak && document.querySelector('#go'), null, { timeout: 30000 });
  const startRun = async () => { L.runs++; await pg.evaluate(() => window.__peak.start('P1')); for (let i = 0; i < 8; i++) { const b = await pg.$('#skion, .gk-skip, #go'); if (!b) break; await b.click().catch(() => {}); await sleep(500); } };
  await startRun(); let lastSeq = -1, n = 0, paused = false;
  while (Date.now() - t0 < MS) {
    const s = await st();
    if (s.end || !(await pg.evaluate(() => !!window.__peak.state().R))) { L.ends += s.end ? 1 : 0; await sleep(1500); const g = await pg.$('.gk-pay button, .gk-go'); if (g) { await g.click().catch(() => {}); await sleep(600); } await startRun(); lastSeq = -1; continue; }
    if (s.why) { await sleep(700); await clearWhy(); continue; }
    if (!s.up || !s.armed) {   /* between gates: use the turbo when he has one, sometimes hold Faster */
      if (s.turbo > 0 && !s.up) { if (T) await tapSel('#turbo'); else await pg.keyboard.press('t'); await sleep(200); const a = await st(); if (a.fired > s.fired) L.turboFired++; }
      else if (!s.up && n % 3 === 1) { if (T) { const c = await center('#pdup'); if (c) { await touch('touchStart', c[0], c[1], 7); await sleep(700); await touch('touchEnd'); } } else { await pg.keyboard.down('ArrowUp'); await sleep(700); await pg.keyboard.up('ArrowUp'); } }
      else await sleep(150); continue; }
    if (s.seq === lastSeq) { await sleep(120); continue; }
    lastSeq = s.seq; n++; const tA = Date.now(); await sleep(1200 + (n % 4) * 400);   /* he reads */
    if (!paused && n === 7) { paused = true; L.pauses++; if (T) await tapSel('#pzbtn'); else await pg.keyboard.press('p'); await sleep(4000); if (T) await tapSel('#pzgo'); else await pg.keyboard.press('p'); await sleep(300); }
    const r = await right(); const wrong = n % 7 === 3; await answer(wrong ? (r + 1) % 3 : r); L.thinkMs.push(Date.now() - tA); L.gates++; if (wrong) L.wrong++; else L.right++;
    const a = await st(); if (a.turbo > s.turbo) L.turboEarned++;
  }
  const min = MS / 60000; L.decisionsPerMin = +(L.gates / min).toFixed(1); L.medianThinkS = +(L.thinkMs.sort((a, b) => a - b)[L.thinkMs.length >> 1] / 1000).toFixed(1); delete L.thinkMs; L.errs = errs; L.size = W + 'x' + H; L.mode = MODE;
  await shot('five-last'); fs.writeFileSync(path.join(out, 'five.json'), JSON.stringify(L, null, 1)); console.log(JSON.stringify(L)); await br.close();
})();
