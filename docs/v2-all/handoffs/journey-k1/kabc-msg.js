const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const root = process.argv[2], art = process.argv[3];
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg', '.json': 'application/json', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/host.html') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<iframe id="f" style="width:390px;height:700px" src="/k-abc/play.html?u=1&g=train&from=lesson"></iframe><script>window.msgs=[];addEventListener("message",e=>msgs.push(e.data))</script>'); }
  const m = u.match(/^\/(pics|models|sounds)\/(.*)$/), f = m ? path.join(art, m[1], m[2]) : path.join(root, u); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(8831);
(async () => { const b = await chromium.launch(); const out = [];
  for (const c of [['home, mid-game', '#home', false], ['home, end card on', '#home', true], ['next, end card on', '#next', true]]) {
    const p = await b.newPage(); await p.goto('http://localhost:8831/host.html'); await p.waitForTimeout(4000); const fr = p.frame({ url: /play\.html/ });
    if (c[2]) await fr.evaluate(() => document.getElementById('end').classList.add('on'));
    await fr.evaluate((s) => document.querySelector(s).click(), c[1]); await p.waitForTimeout(500);
    out.push(c[0] + ' -> ' + JSON.stringify(await p.evaluate(() => window.msgs))); await p.close(); }
  console.log(out.join('\n')); await b.close(); srv.close(); })();
