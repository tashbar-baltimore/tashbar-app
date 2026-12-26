const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), ROOT = process.argv[2];
(async () => { const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' }[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
  for (const args of [[], ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']]) for (const W of [390, 1366]) {
    const b = await chromium.launch({ args }); const p = await (await b.newContext({ viewport: { width: W, height: W < 500 ? 844 : 768 }, hasTouch: W < 500 })).newPage();
    await p.goto('http://localhost:' + srv.address().port + '/games/word-tower/index.html?skill=RDG.L01.02&from=lesson'); await p.waitForTimeout(2000);
    await p.locator('button:visible', { hasText: /^\s*Start\s*$/ }).first().click().catch(() => {}); await p.waitForTimeout(20000);
    const r = await p.evaluate(() => ({ sailClass: document.body.classList.contains('wt-sail'), sail: !!(window.__tower.sail && window.__tower.sail()), gl: (() => { try { return !!document.createElement('canvas').getContext('webgl'); } catch (e) { return false; } })(), st: window.__tower.state().sail }));
    console.log(args.length ? 'swiftshader' : 'default', W, JSON.stringify(r).slice(0, 300)); await b.close(); }
  srv.close(); })();
