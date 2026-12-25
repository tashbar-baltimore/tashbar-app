/* REV-G-FLIGHT-3-R5 cold driver (independent). Plays the flood chapter R1/R2/R3 with real input:
   mode 'keys' = held arrow keys + Space at 1366 (mouse for gate picks); mode 'tap' = touch taps at 390.
   MISS=k makes every k-th fresh decision a planned wrong (a real wrong crossing/gate). Oracle only decides WHAT to aim at. */
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const DIST = path.join(__dirname, process.env.DIST || 'dist'), OUT = path.join(__dirname, 'shots');
fs.mkdirSync(OUT, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.svg': 'image/svg+xml' };
const [lv, w, h, mode, MISS, SHOTS] = [process.argv[2], +process.argv[3], +process.argv[4], process.argv[5], +(process.argv[6] || 0), process.argv[7] === 'shots'];
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: mode === 'tap', isMobile: mode === 'tap' });
  await ctx.route('**/*', r => { const u = new URL(r.request().url());
    if (u.host === 'v2.test') { const f = path.join(DIST, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(DIST) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
    return r.abort(); });
  await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(e.message));
  const t0 = Date.now();
  await pg.goto('http://v2.test/games/flight/index.html?lv=' + lv); await pg.waitForFunction(() => window.__flight && window.__flight.state().R, null, { timeout: 60000 });
  const log = { lv, w, h, mode, turns: [], text: [], errs, fps: [] };
  const st = () => pg.evaluate(() => { const F = window.__flight, s = F.state(); return { armed: s.armed, cur: s.cur, R: s.R && { k: s.R.k, right: s.R.right, asked: s.R.asked }, end: !!document.querySelector('.fl-end'), miss: !!document.querySelector('.gk-miss'), why: !!(document.querySelector('#why') && !document.querySelector('#why').hidden), q: (document.querySelector('.fl-qt') || {}).textContent, hint: (document.querySelector('#hint') && !document.querySelector('#hint').hidden) ? document.querySelector('#hint').textContent : '' }; });
  const oracle = (wrong) => pg.evaluate((wrong) => { const F = window.__flight, c = F.state().cur, B = F.B; const ctx = c;
    if (c.keys) { const rk = c.keys.find(k => B.judge(c.lv, c.i, k, ctx).ok); const k = wrong ? (c.keys.find(k => k !== rk && B.judge(c.lv, c.i, k, ctx).slip) || c.keys.find(k => k !== rk)) : rk; return { gate: c.keys.indexOf(k), key: k }; }
    const R = []; for (let x = 0; x <= 10; x++) for (let y = 0; y <= 10; y++) if (B.judge(c.lv, c.i, x + ',' + y, ctx).ok) R.push([x, y]);
    let p = R[0]; if (wrong) { const roofs = c.d && c.d.roofs; const cand = (roofs || []).filter(q => !R.some(r => r[0] === q[0] && r[1] === q[1])); p = cand.length ? cand[0] : [p[1] === p[0] ? (p[0] + 1) % 11 : p[1], p[0]]; if (R.some(r => r[0] === p[0] && r[1] === p[1])) p = [(p[0] + 1) % 11, p[1]]; }
    return { at: p, right: R.length };
  }, wrong);
  const screenOf = (t, cur) => pg.evaluate(({ t, kind }) => { const W = window.__flight.W;
    if (t.gate != null) { const g = W.screenOfGate(t.gate); return g && { x: g.x, y: g.y, gate: 1 }; }
    if (/^roof/.test(kind)) { const r = W.roofScreen().find(r => r.p[0] === t.at[0] && r.p[1] === t.at[1]); if (r) return { x: r.roof.x, y: r.roof.y, roof: 1 }; }
    const s = W.screenAtPoint(t.at); return { x: s.x, y: s.y }; }, { t, kind: cur.kind });
  let fresh = 0, n = 0;
  while (Date.now() - t0 < (+process.env.MAXMIN || 12) * 60000) {
    let s; try { await pg.waitForFunction(() => { const s = window.__flight.state(); return (s.armed && s.cur && s.cur.ok == null) || document.querySelector('.fl-end') || document.querySelector('.gk-miss') || (document.querySelector('#why') && !document.querySelector('#why').hidden); }, null, { timeout: 45000 }); } catch (e) { log.stall = JSON.stringify(await st()); break; }
    s = await st();
    if (s.end) break;
    if (s.miss || s.why) { log.text.push('MISS/WHY: ' + (await pg.evaluate(() => ((document.querySelector('.gk-miss') || document.querySelector('#why')) || {}).innerText || '').catch(() => '')).replace(/\s+/g, ' ').slice(0, 200));
      if (SHOTS && n < 40) await pg.screenshot({ path: path.join(OUT, `${lv}-${w}-miss-${n}.png`) });
      const bb = await pg.evaluate(() => { const b = [...document.querySelectorAll('.gk-miss button, #why button')].find(b => b.offsetParent && b.getBoundingClientRect().width > 0); if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, t: b.textContent }; }); log.text.push('BTN ' + (bb && bb.t)); if (bb) { if (mode === 'tap') await pg.touchscreen.tap(bb.x, bb.y); else await pg.mouse.click(bb.x, bb.y); } else await pg.keyboard.press('Enter'); await sleep(400); continue; }
    n++; const c = s.cur, wrong = MISS && !c.again && !c.more && (++fresh % MISS === 0) && !(c.done && c.done.length);
    const t = await oracle(wrong), ta = Date.now();
    if (SHOTS && n <= 3) await pg.screenshot({ path: path.join(OUT, `${lv}-${w}-turn${n}.png`) });
    const qtext = (s.q || '').replace(/\s+/g, ' ');
    let tgt = await screenOf(t, c);
    if (!tgt) { log.text.push('NO TARGET ' + JSON.stringify(t)); break; }
    const onScreen = tgt.x >= 0 && tgt.x <= w && tgt.y >= 0 && tgt.y <= h;
    const hit = await pg.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e ? e.tagName + '.' + e.className + ' ' + (e.textContent || '').trim().slice(0, 20) : 'none'; }, [tgt.x, tgt.y]);
    if (!/^CANVAS/.test(hit)) { console.log('BLOCKED turn', n, c.kind, JSON.stringify(tgt), hit, JSON.stringify(await pg.evaluate(() => ({ a0: window.__flight.W.screenAtPoint([0, 0]), card: document.querySelector('.fl-qt') && Math.round(document.querySelector('.fl-qt').getBoundingClientRect().bottom), hint: (document.querySelector('#hint') && !document.querySelector('#hint').hidden) ? document.querySelector('#hint').textContent : '', vv: visualViewport && [visualViewport.height, visualViewport.offsetTop], ih: innerHeight, sy: scrollY })))); await pg.screenshot({ path: path.join(OUT, `${lv}-${w}-BLOCKED-${n}.png`) }); }
    if (mode === 'tap') { await pg.touchscreen.tap(tgt.x, tgt.y); }
    else if (tgt.gate) { await pg.mouse.click(tgt.x, tgt.y); }
    else { /* fly with held arrows until the ring is over the target crossing, then Space */
      const goal = t.at, tf = Date.now(); let down = {};
      const setK = async (k, on) => { if (!!down[k] === on) return; down[k] = on; on ? await pg.keyboard.down(k) : await pg.keyboard.up(k); };
      while (Date.now() - tf < 25000) {
        const o = await pg.evaluate(() => { const W = window.__flight.W, a = W.over(), p = W.planeScreen(), s = window.__flight.state(); return { a, p, armed: s.armed, ok: s.cur && s.cur.ok }; });
        if (!o.armed || o.ok != null) break;
        if (o.a && o.a.type === 'cross' && o.a.x === goal[0] && o.a.y === goal[1]) { await pg.keyboard.press('Space'); await sleep(120); const s2 = await st(); if (s2.cur && s2.cur.ok != null || !s2.armed) break; }
        tgt = await screenOf(t, c); const dx = tgt.x - o.p.x, dy = tgt.y - o.p.y, m = 6;
        await setK('ArrowRight', dx > m); await setK('ArrowLeft', dx < -m); await setK('ArrowDown', dy > m); await setK('ArrowUp', dy < -m);
        await sleep(40);
      }
      for (const k of Object.keys(down)) await setK(k, false);
    }
    await pg.waitForFunction(() => { const s = window.__flight.state(); return !s.armed || (s.cur && s.cur.ok != null) || document.querySelector('.gk-miss') || document.querySelector('.fl-end'); }, null, { timeout: 30000 }).catch(() => log.text.push('NO JUDGE turn ' + n));
    const r = await pg.evaluate(() => { const s = window.__flight.state(); return { ok: s.cur && s.cur.ok, phase: s.cur && s.cur.phase, done: s.cur && s.cur.done && s.cur.done.length }; });
    console.log('T', n, c.kind, JSON.stringify(t.at||t.key), wrong?'W':'', r.ok, Date.now()-ta); log.turns.push({ n, kind: c.kind, q: qtext.slice(0, 90), at: t.at || t.key, wrong, ok: r.ok, ms: Date.now() - ta, onScreen, roofs: c.d && c.d.roofs, again: c.again, more: c.more });
  }
  log.fps = await pg.evaluate(() => new Promise(res => { let f = 0, t = performance.now(); (function L() { f++; if (performance.now() - t < 2000) requestAnimationFrame(L); else res(f / 2); })(); }));
  log.endText = await pg.evaluate(() => ((document.querySelector('.fl-end') || {}).innerText || '').replace(/\s+/g, ' ').slice(0, 400));
  await pg.screenshot({ path: path.join(OUT, `${lv}-${w}-${mode}-end.png`) });
  log.wide = await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  log.mins = ((Date.now() - t0) / 60000).toFixed(1);
  fs.writeFileSync(path.join(OUT, `${lv}-${w}-${mode}-${MISS}.json`), JSON.stringify(log, null, 1));
  console.log(JSON.stringify({ lv, w, mode, MISS, turns: log.turns.length, right: log.turns.filter(t => t.ok).length, wrongPlanned: log.turns.filter(t => t.wrong).length, avgMs: Math.round(log.turns.reduce((a, t) => a + t.ms, 0) / Math.max(1, log.turns.length)), stall: log.stall, errs: errs.slice(0, 3), fps: log.fps, wide: log.wide, mins: log.mins, end: log.endText.slice(0, 200) }));
  await b.close();
})();
