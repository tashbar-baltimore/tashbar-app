// node snow2.js W H tag skill plan   plan e.g. "w,w,r,r,r" (w = ski a wrong gate, r = right, i = idle through the gate)
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path'); const ROOT = '/tmp/claude-0/s/324797888978/scratchpad/k1b';
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.glb': 'model/gltf-binary', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
(async () => { const [W, H, tag, skill, plan] = process.argv.slice(2); const touch = +W < 500;
  const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const p = await (await b.newContext({ viewport: { width: +W, height: +H }, hasTouch: touch, isMobile: touch })).newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
  await p.addInitScript({ path: __dirname + '/voice.js' }); await p.goto(`http://localhost:${srv.address().port}/games/snowline/?skill=${skill}&from=lesson`); await p.waitForTimeout(4000);
  const go = p.locator('button:visible').filter({ hasText: /^Go!$/ }).first(); const st = () => p.evaluate(() => { const s = window.__snow.state(); return { seq: s.seq, armed: s.armed, cur: s.cur, right: s.R.right, asked: s.R.asked, x: window.__snow.W.state ? null : null, card: (document.querySelector('#why:not([hidden]), .sl-why, .st-why') || {}).innerText || '' }; });
  const said0 = async () => p.evaluate(() => window.__said.length); let n0 = 0;
  if (touch) await go.tap().catch(() => {}); else await p.keyboard.press('Enter'); await p.waitForTimeout(1500);
  const steps = plan.split(','); let k = 0;
  for (const s of steps) { k++; let c = await st(); const t0 = Date.now(); while ((!c.cur || !c.cur.gates) && Date.now() - t0 < 20000) { await p.waitForTimeout(300); c = await st(); }
    const g = c.cur.gates || []; const words = g.map((x) => (typeof x === 'object' ? x.v || x.w || x.t || JSON.stringify(x) : x));
    const ok = await p.evaluate(([lv, i, ws]) => ws.map((w) => !!window.__snow.B.judge(lv, i, String(w)).ok), [c.cur.lv, c.cur.i, words]); const ri = ok.indexOf(true); const wi = ok.indexOf(false);
    const want = s === 'r' ? ri : s === 'w' ? wi : -1; const mid = (g.length - 1) / 2; const seq0 = c.seq, r0 = c.right, a0 = c.asked;
    if (want >= 0) { const d = want - mid, key = d < 0 ? 'ArrowLeft' : 'ArrowRight'; for (let j = 0; j < Math.round(Math.abs(d) * (g.length === 3 ? 1 : 1)); j++) { if (touch) { await p.touchscreen.tap(d < 0 ? 40 : +W - 40, +H * 0.6); } else await p.keyboard.press(key); await p.waitForTimeout(250); } }
    if (k === 1) await p.screenshot({ path: tag + '-aim.png' });
    if (want >= 0) { const g2 = p.locator('button:visible').filter({ hasText: /^Go!$/ }).first(); if (touch && await g2.count()) await g2.tap(); else await p.keyboard.press('Space'); }
    let e = await st(); const t1 = Date.now(); while (e.seq === seq0 && Date.now() - t1 < (want >= 0 ? 40000 : 30000)) { await p.waitForTimeout(250); e = await st(); }
    await p.waitForTimeout(700); e = await st(); const said = await p.evaluate((n) => window.__said.slice(n), n0); n0 = await said0();
    if (s === 'w' && k <= 2) await p.screenshot({ path: tag + '-miss' + k + '.png' });
    console.log('GATE', k, s, 'kind', c.cur.kind, 'gates', JSON.stringify(words), 'right', ri, 'aimed', want, '| right', r0, '->', e.right, 'asked', a0, '->', e.asked, '| secs', ((Date.now() - t0) / 1000).toFixed(1), '| SAID', JSON.stringify(said.map((x) => x[1]).filter((x) => x !== 'END')).slice(0, 500));
  }
  console.log('errs', errs); await b.close(); srv.close(); })();
