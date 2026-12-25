/* REV-G-SKI-5 probe (reviewer's own, not the builder's test). node cp5.js W H LV MODE
   MODE pick|line. env SCEN=idle|play|over|pause, INPUT=keys|touch|numpad, DIST=<build dir>, SHOTS=dir.
   Real input only: keyboard.down/up, CDP touch holds, taps. Reads state through window.__peak (read only). */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const [W, H, LV, MODE] = [+process.argv[2] || 1366, +process.argv[3] || 768, process.argv[4] || 'P1', process.argv[5] || 'pick'];
const SCEN = process.env.SCEN || 'play', INPUT = process.env.INPUT || (W < 700 ? 'touch' : 'keys'), dist = process.env.DIST, SH = process.env.SHOTS || '/tmp/claude-0/s/324797888978/scratchpad/skishots/' + W + '-' + LV + '-' + MODE + '-' + SCEN;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary' };
const log = (...a) => console.log(a.join(' '));
(async () => {
  fs.rmSync(SH, { recursive: true, force: true }); fs.mkdirSync(SH, { recursive: true });
  const b = await chromium.launch(); const touch = INPUT === 'touch';
  const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, hasTouch: touch, isMobile: false });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await pg.addInitScript(pre => { try { if (!sessionStorage.getItem('cp5')) { localStorage.clear(); if (pre) localStorage.setItem('cedarpeak1', pre); sessionStorage.setItem('cp5', '1'); } } catch (e) {} }, process.env.PRE || '');
  await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); } return r.abort(); });
  const cdp = touch ? await ctx.newCDPSession(pg) : null; let k = 0; const shot = n => pg.screenshot({ path: SH + '/' + String(k++).padStart(2, '0') + '-' + n + '.png' });
  const tStart = async (x, y) => cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y, id: 1 }] }), tEnd = async () => cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await pg.goto('http://v2.test/games/cedar-peak/index.html?lv=' + LV + '&from=lesson&gk5=' + MODE); await pg.waitForFunction(() => window.__peak && window.__peak.state().R, null, { timeout: 60000 });
  await pg.waitForTimeout(1500); await shot('start');
  const S = () => pg.evaluate(() => { const p = window.__peak, s = p.state(), c = s.cur, w = p.W; return { seq: s.seq, armed: s.armed, up: w.gatesUp(), right: s.R && s.R.right, asked: s.R && s.R.asked, c, why: !!(document.querySelector('#why') && !document.querySelector('#why').hidden), whyT: (document.querySelector('#why') || {}).innerText, x: w.stats().x, line: w.pk().line, card: (document.querySelector('.sl-q') || {}).innerText, P: s.P.gk5 }; });
  let held = null; const hold = async (dir) => { if (held === dir) return; if (held) { if (touch) await tEnd(); else await pg.keyboard.up(held === -1 ? 'ArrowLeft' : 'ArrowRight'); } held = dir; if (dir) { if (touch) await tStart(dir < 0 ? W * 0.12 : W * 0.88, H * 0.62); else await pg.keyboard.down(dir < 0 ? 'ArrowLeft' : 'ArrowRight'); } };
  const t0 = Date.now(); let n = 0, did = 0; const res = [];
  while (Date.now() - t0 < 300000 && did < (+process.env.MOVES || 1)) {
    const s = await S(), c = s.c;
    if (s.why) { log('MISSCARD', JSON.stringify(s.whyT).slice(0, 400)); await shot('misscard'); const b2 = await pg.$('#skion'); if (b2) await b2.click().catch(() => {}); await pg.waitForTimeout(400); continue; }
    if (c && c.pk && c.pk.list && !c.pk.judged) {   /* PATROL PICK-UP */
      const r0 = s.right, a0 = s.asked, tf = Date.now(); log('PICK item', c.lv + '#' + c.i, 'order', c.q, 'dig', JSON.stringify(c.pk.dig), 'pieces', c.pk.list.length, 'right', r0, 'asked', a0); await shot('pick-in');
      let extra = SCEN === 'over', shotMid = false, paused = false;
      while (true) { const st = await pg.evaluate(() => { const p = window.__peak, c = p.state().cur; if (!c || !c.pk || c.pk.judged) return null; const w = p.W, s = w.stats(); return { x: s.x, Tr: s.Tr, got: c.pk.got, dig: c.pk.dig, up: w.__pkList().filter(o => o.s > s.Tr + 0.3).sort((a, b) => a.s - b.s).map(o => ({ x: o.x, kind: o.kind, s: o.s })) }; });
        if (!st) break;
        if (SCEN === 'pause' && !paused && st.up.length < c.pk.list.length - 2) { paused = true; await hold(null); const b0 = await S(); await pg.keyboard.press('p'); await pg.waitForTimeout(500); const x0 = (await S()).x; await pg.keyboard.down('ArrowLeft'); await pg.waitForTimeout(3000); await pg.keyboard.up('ArrowLeft'); const s1 = await pg.evaluate(() => { const p = window.__peak, c = p.state().cur, s = p.W.stats(); return { x: s.x, Tr: s.Tr, got: c.pk.got }; }); await shot('pick-paused'); log('PAUSE in field: x', x0.toFixed(2), '->', s1.x.toFixed(2), 'Tr', st.Tr.toFixed(1), '->', s1.Tr.toFixed(1), 'got', JSON.stringify(st.got), '->', JSON.stringify(s1.got)); await pg.keyboard.press('p'); await pg.waitForTimeout(600); continue; }
        if (SCEN === 'idle') { await pg.waitForTimeout(200); continue; }
        if (SCEN === 'play' && ['h', 't', 'o'].some(x => st.got[x] > st.dig[x])) { if (touch) await pg.tap('#pkdrop').catch(() => {}); else await pg.keyboard.press('Backspace'); log('DROP ONE used, got', JSON.stringify(st.got)); globalThis.drops = (globalThis.drops || 0) + 1; await pg.waitForTimeout(150); continue; }
        const want = Object.assign({}, st.dig); if (extra) { const k0 = st.up[0] && st.up[0].kind; if (k0) want[k0]++; if (k0 && st.got[k0] >= want[k0]) extra = false; }
        const nx = st.up[0]; if (!nx) { await hold(null); await pg.waitForTimeout(150); continue; }
        let tx; if (st.got[nx.kind] < want[nx.kind]) tx = nx.x; else { const nn = st.up.slice(1).find(o => st.got[o.kind] < want[o.kind]); const cs = [-4.2, -1.4, 1.4, 4.2].filter(x => Math.abs(x - nx.x) > 2.2).sort((a, b) => Math.abs(a - (nn ? nn.x : st.x)) - Math.abs(b - (nn ? nn.x : st.x))); tx = cs[0]; }
        await hold(st.x < tx - 0.3 ? 1 : st.x > tx + 0.3 ? -1 : null);
        if (!shotMid && st.up.length < c.pk.list.length / 2) { shotMid = true; await shot('pick-mid'); }
        await pg.waitForTimeout(60); }
      await hold(null);
      await pg.waitForFunction(() => { const c = window.__peak.state().cur; return !c || !c.pk || c.pk.judged; }, null, { timeout: 60000 }).catch(() => {});
      const e = await S(); await pg.waitForTimeout(400); await shot('pick-judged');
      log('PICK judged ok', e.c && e.c.ok, 'got', JSON.stringify(e.c && e.c.pk && e.c.pk.got), 'dig', JSON.stringify(e.c && e.c.pk && e.c.pk.dig), 'right', r0, '->', e.right, 'asked', a0, '->', e.asked, 'secs', ((Date.now() - tf) / 1000).toFixed(1), 'P', JSON.stringify(e.P)); log('PICK card', JSON.stringify(e.card).slice(0, 300));
      res.push(e.c && e.c.ok); did++; continue; }
    if (c && c.ln && !c.ln.done && s.line) {   /* TRAIL MARKERS */
      const r0 = s.right, a0 = s.asked, want = +(await pg.evaluate(([lv, i]) => window.__peak.B.judge(lv, i, '').right, [c.lv, c.i])); const tf = Date.now(); log('LINE item', c.lv + '#' + c.i, 'q', c.q, 'start', c.ln.start, 'lo', c.ln.lo, 'hi', c.ln.hi, 'want', want, 'card', JSON.stringify(s.card).slice(0, 160)); await shot('line-in');
      let presses = 0, pausedL = false; const target = SCEN === 'idle' ? null : SCEN === 'over' ? want + 1 : want;
      while (true) { const st = await S(); if (!st.c || !st.c.ln || st.c.ln.done || !st.line) break;
        if (SCEN === 'pause' && !pausedL && st.line.d < 30) { pausedL = true; const d0 = st.line.d; await pg.keyboard.press('p'); await pg.waitForTimeout(3000); const d1 = (await S()).line.d; await shot('line-paused'); log('PAUSE on line: d', d0.toFixed(1), '->', d1.toFixed(1)); await pg.keyboard.press('p'); await pg.waitForTimeout(400); continue; }
        if (!globalThis.nearShot && st.line.d < 7) { globalThis.nearShot = 1; await shot('line-near'); }
        if (target != null && st.line.at !== target) { const r = st.line.at < target; presses++;
          if (touch) await pg.touchscreen.tap(r ? W * 0.9 : W * 0.1, H * 0.62); else if (INPUT === 'numpad') await pg.keyboard.press(r ? 'Numpad6' : 'Numpad4'); else await pg.keyboard.press(r ? 'ArrowRight' : 'ArrowLeft');
          await pg.waitForTimeout(140); if (presses === 3) await shot('line-aim'); if (presses > 80) { log('LINE stuck at', st.line.at, 'target', target); break; } continue; }
        await pg.waitForTimeout(120); }
      await pg.waitForFunction(() => { const c = window.__peak.state().cur; return !c || !c.ln || c.ln.done; }, null, { timeout: 30000 }).catch(() => {});
      const e = await S(); await pg.waitForTimeout(400); await shot('line-judged');
      log('LINE judged ok', e.c && e.c.ok, 'chosen', e.c && e.c.chosen, 'want', e.c && e.c.right, 'presses', presses, 'right', r0, '->', e.right, 'asked', a0, '->', e.asked, 'secs', ((Date.now() - tf) / 1000).toFixed(1), 'P', JSON.stringify(e.P));
      res.push(e.c && e.c.ok); did++; continue; }
    if (s.armed && s.up && c && c.gates && c.gates.length) { n++; const r = String(await pg.evaluate(([lv, i]) => window.__peak.B.judge(lv, i, '').right, [c.lv, c.i])); const g = Math.max(0, c.gates.indexOf(r));
      if (touch) { const sc = await pg.evaluate(g => window.__peak.W.screenOf(g), g); if (sc) await pg.touchscreen.tap(sc.x, sc.y); await pg.waitForTimeout(200); if (await pg.$('#skigo:not([hidden])')) await pg.tap('#skigo').catch(() => {}); } else await pg.keyboard.press(String(g + 1));
      await pg.waitForFunction(q => window.__peak.state().seq !== q, s.seq, { timeout: 40000, polling: 200 }).catch(() => {}); continue; }
    await pg.waitForTimeout(200);
  }
  // after a miss: does the same item come back?
  if (process.env.AFTER) { const t1 = Date.now(); let seen = []; while (Date.now() - t1 < 60000) { const s = await S(); if (s.why) { log('AFTER misscard', JSON.stringify(s.whyT).slice(0, 400)); await shot('after-misscard'); const b2 = await pg.$('#skion'); if (b2) await b2.click().catch(() => {}); } if (s.c && s.armed && s.up) { const key = s.c.lv + '#' + s.c.i; if (!seen.includes(key)) seen.push(key); const r = String(await pg.evaluate(([lv, i]) => window.__peak.B.judge(lv, i, '').right, [s.c.lv, s.c.i])); const g = Math.max(0, s.c.gates.indexOf(r)); await pg.keyboard.press(String(g + 1)); } if (seen.length >= 4) break; await pg.waitForTimeout(300); } log('NEXT gates', seen.join(' ')); }
  log('RESULT', JSON.stringify(res), 'gates', n, 'wide', await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), 'errs', JSON.stringify(errs));
  await b.close();
})();
