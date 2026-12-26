const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.glb': 'model/gltf-binary', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.jpg': 'image/jpeg' };
(async () => { const ROOT = process.argv[2]; const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
  for (const args of [[], ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']]) for (const W of [1366, 390]) {
    const b = await chromium.launch({ args }); const p = await (await b.newContext({ viewport: { width: W, height: W < 500 ? 844 : 768 }, hasTouch: W < 500, isMobile: W < 500 })).newPage();
    await p.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await p.goto('http://localhost:' + srv.address().port + '/games/switch-yard/index.html?skill=GRAM.L05.02&from=lesson'); await p.waitForTimeout(4500);
    const fps = await p.evaluate(() => new Promise(res => { let n = 0; const t0 = performance.now(); const f = () => { n++; if (performance.now() - t0 < 2000) requestAnimationFrame(f); else res((n / ((performance.now() - t0) / 1000)).toFixed(1)); }; requestAnimationFrame(f); }));
    const t = Date.now(); const r = await p.locator('button:visible', { hasText: 'Start the line' }).first().click({ timeout: 4000 }).then(() => 'clicked in ' + (Date.now() - t) + ' ms', e => 'TIMEOUT: ' + String(e.message).split('\n').filter(l => /waiting|not stable|intercept|scroll/.test(l)).slice(-3).join(' | ').slice(0, 300));
    console.log(args.length ? 'swiftshader' : 'default', W, 'frames/s ' + fps, r); await b.close(); }
  srv.close(); })();
