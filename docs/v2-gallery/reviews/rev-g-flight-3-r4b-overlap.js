/* offOf overlap sampler: geometry of many roof turns (answers given by choose() to move on; GKIT_SPEED 20). node fo.js site W H N */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), http = require('http');
const [site, W, H, N] = [process.argv[2], +process.argv[3], +process.argv[4], +process.argv[5]];
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.json': 'application/json' };
(async () => { const srv = http.createServer((q, s) => { let f = path.join(site, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); s.end(d); }); });
  await new Promise(ok => srv.listen(0, ok)); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await b.newContext({ viewport: { width: W, height: H }, hasTouch: W < 600 }); await ctx.addInitScript(() => { window.GKIT_SPEED = 20; if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
  const pg = await ctx.newPage(); await pg.goto('http://127.0.0.1:' + srv.address().port + '/games/flight/index.html?lv=G1'); await pg.waitForFunction(() => window.__flight && window.__flight.state().armed, null, { timeout: 60000 });
  await pg.evaluate(() => { window.__flight.state().P.floodSeen = 1; window.__flight.start('R1'); });
  const rows = [];
  for (let n = 0; n < N; n++) {
    for (let tr = 0; ; tr++) { try { await pg.waitForFunction(() => { const s = window.__flight.state(); return s.armed && s.cur && s.cur.lv === 'R1' && s.cur.ok == null && !document.querySelector('.gk-miss'); }, null, { timeout: 12000 }); break; } catch (e) { if (tr > 3) throw e; await pg.evaluate(() => { document.querySelectorAll('.gk-miss button, #why button, #gotit').forEach(x => x.offsetParent && x.click()); window.__flight.start('R1'); }); } }
    const r = await pg.evaluate(() => { const F = window.__flight, c = F.state().cur; let rk = null; for (let x = 0; x <= 10 && !rk; x++) for (let y = 0; y <= 10; y++) if (F.B.judge(c.lv, c.i, x + ',' + y, c).ok) { rk = x + ',' + y; break; }
      const hs = F.W.roofScreen().map(o => { const B = o.box, key = o.p.join(','); let n = 0, tot = 0; for (let i = 1; i < 24; i++) for (let j = 1; j < 24; j++) { const x = B.x0 + (B.x1 - B.x0) * i / 24, y = B.y0 + (B.y1 - B.y0) * j / 24; tot++; const pk = F.W.pickAt(x, y, true); if (pk && pk.roof && pk.x + ',' + pk.y === key) n++; } const a = (B.x1 - B.x0) * (B.y1 - B.y0); return { key, a: Math.round(a), tap: Math.round(a * n / tot) }; });
      const me = hs.find(h => h.key === rk), others = hs.filter(h => h.key !== rk).map(h => h.key);
      F.choose(rk, { at: rk.split(',').map(Number) }); return { kind: c.kind, rk, tap: me && me.tap, area: me && me.a, frac: me ? +(me.tap / me.a).toFixed(2) : null, others }; });
    rows.push(r); await pg.waitForTimeout(300); await pg.evaluate(() => { const b = [...document.querySelectorAll('.gk-miss button, #why button, #gotit')].find(x => x.offsetParent); if (b) b.click(); });
  }
  rows.sort((a, b) => a.tap - b.tap); console.log(JSON.stringify({ W, n: rows.length, worst: rows.slice(0, 5), median: rows[rows.length >> 1] })); await b.close(); srv.close(); })();
