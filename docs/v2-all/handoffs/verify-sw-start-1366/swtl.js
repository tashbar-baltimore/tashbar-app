const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.glb': 'model/gltf-binary', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.jpg': 'image/jpeg' };
(async () => { const ROOT = process.argv[2]; const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1366, height: 768 } })).newPage();
  await p.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
  const t0 = Date.now(); await p.goto('http://localhost:' + srv.address().port + '/games/switch-yard/index.html?skill=GRAM.L05.02&from=lesson'); let last = '';
  for (let i = 0; i < 60; i++) { const s = await p.evaluate(() => { const go = [...document.querySelectorAll('button')].find(b => /Start the line/.test(b.innerText)); if (!go) return 'none'; const cs = getComputedStyle(go), r = go.getBoundingClientRect(); let o = 1, e = go; while (e) { o *= +getComputedStyle(e).opacity; e = e.parentElement; }
      const t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return 'op ' + o.toFixed(2) + ' pe ' + cs.pointerEvents + ' dis ' + go.disabled + ' vis ' + cs.visibility + ' y ' + Math.round(r.y) + ' hit ' + (t === go || go.contains(t) ? 'self' : (t && (t.className || t.tagName))); });
    if (s !== last) { console.log(Date.now() - t0, s); last = s; } await p.waitForTimeout(150); }
  await b.close(); srv.close(); })();
