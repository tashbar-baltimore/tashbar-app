const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.glb': 'model/gltf-binary', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.jpg': 'image/jpeg' };
(async () => { const ROOT = process.argv[2]; const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
  const b = await chromium.launch();
  for (const [W, H] of [[1366, 768], [1366, 650], [390, 844]]) for (const sk of ['GRAM.L05.02', 'GRAM.L06.05']) { const p = await (await b.newContext({ viewport: { width: W, height: H } })).newPage();
    await p.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await p.goto('http://localhost:' + srv.address().port + '/games/switch-yard/index.html?skill=' + sk + '&from=lesson'); await p.locator('button:visible', { hasText: /^\s*Start the line\s*$/ }).first().waitFor({ timeout: 30000 }); await p.waitForTimeout(800);
    const r = await p.evaluate(() => { const go = [...document.querySelectorAll('button')].find(b => b.offsetParent && /Start the line/.test(b.innerText)), gr = go.getBoundingClientRect();
      let sc = go.parentElement; while (sc && !(sc.scrollHeight > sc.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(sc).overflowY))) sc = sc.parentElement;
      const cov = () => { const out = []; const w = document.createTreeWalker(go.closest('div[class]').parentElement || document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { if (go.contains(n) || !n.textContent.trim()) continue; const rg = document.createRange(); rg.selectNodeContents(n); for (const q of rg.getClientRects()) { if (q.width < 2) continue; const g = go.getBoundingClientRect(); if (q.right > g.left && q.left < g.right && q.bottom > g.top && q.top < g.bottom) { out.push(n.textContent.trim().slice(0, 50)); break; } } } return out; };
      const top = cov(); let end = null; if (sc) { sc.scrollTop = sc.scrollHeight; end = cov(); }
      return { pos: getComputedStyle(go).position + '/' + getComputedStyle(go.parentElement).position, scroller: sc ? (sc.className || sc.tagName) + ' ' + sc.scrollHeight + '>' + sc.clientHeight : 'none', coveredAtTop: top, coveredScrolledToEnd: end }; });
    console.log(W + 'x' + H, sk, JSON.stringify(r)); await p.context().close(); }
  await b.close(); srv.close(); })();
