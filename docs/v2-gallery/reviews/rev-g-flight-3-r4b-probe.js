/* REV-G-FLIGHT-3-R4 cold probe (exact 634b0f745): real mouse (1366) / touch (390), real speed. node fp.js site W H */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), http = require('http');
const [site, W, H] = [process.argv[2], +process.argv[3], +process.argv[4]], touch = W < 600;
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.json': 'application/json', '.mp3': 'audio/mpeg' };
(async () => {
  const srv = http.createServer((q, s) => { let f = path.join(site, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); s.end(d); }); });
  await new Promise(ok => srv.listen(0, ok));
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await b.newContext({ viewport: { width: W, height: H }, hasTouch: touch }); const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(e.message.slice(0, 150)));
  await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
  await pg.goto('http://127.0.0.1:' + srv.address().port + '/games/flight/index.html?lv=G1'); await pg.waitForFunction(() => window.__flight && window.__flight.state().armed, null, { timeout: 60000 });
  await pg.evaluate(() => { const F = window.__flight; window.__JL = []; const j = F.B.judge; F.B.judge = function (lv, i, k, st) { if (st) window.__JL.push(k); return j.apply(this, arguments); };
    window.__right = () => { const c = F.state().cur; for (let x = 0; x <= 10; x++) for (let y = 0; y <= 10; y++) if (j.call(F.B, c.lv, c.i, x + ',' + y, c).ok) return x + ',' + y; return null; }; });
  const out = { W, rows: [], errs };
  let LV = 'R1'; const armedNow = (ms) => pg.waitForFunction((LV) => { const s = window.__flight.state(); return s.armed && s.cur && s.cur.lv === LV && s.cur.ok == null && !document.querySelector('.gk-miss') && document.querySelector('#why').hidden; }, LV, { timeout: ms || 60000 });
  const tapAt = async (x, y) => { if (touch) await pg.touchscreen.tap(x, y); else await pg.mouse.click(x, y); };
  const clearCards = async () => { for (let k = 0; k < 10; k++) { const c = await pg.evaluate(() => { const b = [...document.querySelectorAll('.gk-miss button, #why button, .gk-miss .gk-gotit, #gotit')].find(x => x.offsetParent && !/lesson/i.test(x.textContent)); if (b) { const t = b.textContent; b.click(); return t; } return null; }); if (!c) break; await pg.waitForTimeout(600); } };
  /* drop: once the plane is at its goal, press Space and the Drop button */
  const finishDrop = async () => { for (let k = 0; k < 120; k++) { const s = await pg.evaluate(() => ({ goal: !!window.__flight.W.goal(), jl: window.__JL.length })); if (s.jl) return true; if (s.goal) { await pg.keyboard.press(' '); await pg.evaluate(() => { const b = document.querySelector('#dropgo'); if (b && b.offsetParent) b.click(); }); } await pg.waitForTimeout(150); } return false; };
  /* a roof's screen: parts of its box a tap would pick as that house (houses mode), and the same point without houses mode */
  const houseInfo = () => pg.evaluate(() => { const F = window.__flight, r = window.__right(), rs = F.W.roofScreen();
    return rs.map(o => { const B = o.box; let n = 0, tot = 0, best = null, bd = 1e9; const key = o.p.join(',');
      for (let i = 1; i < 20; i++) for (let j = 1; j < 20; j++) { const x = B.x0 + (B.x1 - B.x0) * i / 20, y = B.y0 + (B.y1 - B.y0) * j / 20; tot++; const pk = F.W.pickAt(x, y, true); if (pk && pk.roof && pk.x + ',' + pk.y === key) { n++; const d = Math.hypot(x - o.roof.x, y - o.roof.y); if (d < bd) { bd = d; best = { x, y }; } } }
      return { key, right: key === r, area: Math.round((B.x1 - B.x0) * (B.y1 - B.y0)), tapPx: Math.round((B.x1 - B.x0) * (B.y1 - B.y0) * n / tot), best, ground: o.ground, lift: Math.round(o.ground.y - (best ? best.y : o.ground.y)) }; }); });
  const turn = async (plan, tag) => {
    await armedNow(); const st = await pg.evaluate(() => { const s = window.__flight.state(); return { lv: s.cur.lv, i: s.cur.i, kind: s.cur.kind, right: window.__right(), roofs: window.__flight.W.roofsShown(), t: (document.querySelector('.fl-qt h2') || {}).textContent }; });
    const row = { tag, ...st, plan }; const hs = /^roof/.test(st.kind) ? await houseInfo() : [];
    if (hs.length) row.houses = hs.map(h => h.key + (h.right ? '*' : '') + ':' + h.tapPx + '/' + h.area + 'px');
    let x, y, want;
    if (plan === 'idle') { const t0 = Date.now(); const seen = []; while (Date.now() - t0 < 30000) { const h = await pg.evaluate(() => { const e = document.querySelector('#hint'); return e && !e.hidden ? e.textContent : ''; }); if (h && seen[seen.length - 1] !== h) seen.push(Math.round((Date.now() - t0) / 1000) + 's:' + h.slice(0, 60)); await pg.waitForTimeout(500); }
      row.idle = { hints: seen, stillArmed: await pg.evaluate(() => window.__flight.state().armed && window.__flight.state().cur.ok == null) }; plan = 'roof'; }
    if (plan === 'roof' || plan === 'wrongroof') { const h = hs.find(q => plan === 'roof' ? q.right : !q.right); if (!h || !h.best) { row.err = 'no tappable house'; out.rows.push(row); return row; } x = h.best.x; y = h.best.y; want = h.key; row.lift = h.lift; }
    else if (plan === 'groundright' || plan === 'cross') { const p = st.right.split(',').map(Number); const sc = await pg.evaluate((p) => window.__flight.W.screenAtPoint(p), p); x = sc.x; y = sc.y; want = st.right; }
    else if (plan === 'crosswrong') { const p = st.right.split(',').map(Number); const q = [p[0], p[1] < 9 ? p[1] + 2 : p[1] - 2]; const sc = await pg.evaluate((p) => window.__flight.W.screenAtPoint(p), q); x = sc.x; y = sc.y; want = q.join(','); }
    else if (plan === 'emptycross') { const taken = new Set(hs.map(h => h.key)); let q = null; for (let dx = 2; dx < 6 && !q; dx++) for (const c of [[0, 0], [10, 10], [0, 10], [10, 0], [5, 0], [0, 5]]) { const k = c.join(','); if (!taken.has(k)) { q = c; break; } } const sc = await pg.evaluate((p) => window.__flight.W.screenAtPoint(p), q); x = sc.x; y = sc.y; want = q.join(','); }
    await pg.evaluate(() => { window.__JL = []; }); await tapAt(x, y); row.tap = [Math.round(x), Math.round(y)]; row.want = want;
    const ok = await finishDrop(); row.judged = ok ? await pg.evaluate(() => window.__JL[0]) : 'no drop';
    const ci = st.i; await pg.waitForFunction((ci) => { const s = window.__flight.state(); return document.querySelector('.gk-miss') || !document.querySelector('#why').hidden || (s.armed && s.cur && (s.cur.i !== ci || s.cur.ok == null)); }, ci, { timeout: 25000 }).catch(() => {}); await pg.waitForTimeout(400);
    const m = await pg.evaluate(() => ({ miss: document.querySelector('.gk-miss') ? document.querySelector('.gk-miss').innerText.replace(/\s+/g, ' ').slice(0, 140) : '', marks: window.__flight.W.missMarks().map(p => p.join(',')), why: !document.querySelector('#why').hidden ? document.querySelector('#why').innerText.replace(/\s+/g, ' ').slice(0, 100) : '', go: [...document.querySelectorAll('.gk-miss button')].map(b => b.textContent).join('|') }));
    Object.assign(row, m); out.rows.push(row); await clearCards(); return row; };
  try {
    await pg.evaluate(() => { window.__flight.state().P.floodSeen = 1; window.__flight.start('R1'); });
    for (const [p, t] of [['roof', 'R1 roof right'], ['wrongroof', 'R1 roof wrong'], ['roof', 'R1 after miss'], ['groundright', 'R1 ground of right house'], ['emptycross', 'R1 empty crossing (repeat slip?)'], ['emptycross', 'R1 empty crossing again'], ['roof', 'R1 roof'], ['idle', 'R1 idle 30 s then roof'], ['roof', 'R1 roof'], ['roof', 'R1 roof']]) await turn(p, t);
    LV = 'G1'; await clearCards(); await pg.evaluate(() => { window.__flight.start('G1'); });
    for (let k = 0; k < 8; k++) { await armedNow(); const keys = await pg.evaluate(() => !!window.__flight.state().cur.keys); if (keys) { await pg.evaluate(() => { const F = window.__flight, c = F.state().cur; const i = c.keys.findIndex(k => F.B.judge(c.lv, c.i, k, c).ok); window.__JL = []; F.choose(c.keys[i], { gate: i }); }); await pg.waitForTimeout(3000); await clearCards(); continue; } await turn(k === 2 ? 'crosswrong' : 'cross', 'G1 turn ' + k); }
  } catch (e) { out.err = String(e.message || e).split('\n')[0].slice(0, 300); out.state = await pg.evaluate(() => { const s = window.__flight.state(); return { lv: s.R && s.R.lv, armed: s.armed, cur: s.cur && { kind: s.cur.kind, ok: s.cur.ok }, miss: !!document.querySelector('.gk-miss'), why: !document.querySelector('#why').hidden }; }).catch(() => null); }
  console.log(JSON.stringify(out)); await b.close(); srv.close();
})();
