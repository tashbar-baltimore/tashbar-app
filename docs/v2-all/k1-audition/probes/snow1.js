// node snow1.js W H tag skill seconds   : opens Snowline as the lesson would, a G1 boy who cannot read; logs speech, screens; plays by keys/touch with no reading
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path'); const ROOT = '/tmp/claude-0/s/324797888978/scratchpad/k1b';
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.glb': 'model/gltf-binary', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg' };
(async () => { const [W, H, tag, skill, secs = '40'] = process.argv.slice(2); const touch = +W < 500;
  const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0); const port = srv.address().port;
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const p = await (await b.newContext({ viewport: { width: +W, height: +H }, hasTouch: touch, isMobile: touch })).newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
  await p.addInitScript({ path: __dirname + '/voice.js' }); await p.goto(`http://localhost:${port}/games/snowline/?skill=${skill}&from=lesson`); await p.waitForTimeout(4000);
  const txt = async () => p.evaluate(() => ({ words: document.body.innerText.split(/\s+/).filter(Boolean).length, vis: document.body.innerText.replace(/\s+/g, ' ').slice(0, 400), btn: [...document.querySelectorAll('button')].filter((x) => x.offsetParent).map((x) => (x.innerText || x.getAttribute('aria-label') || '').trim().slice(0, 24)) }));
  await p.screenshot({ path: tag + '-0.png' }); console.log('SCREEN0', JSON.stringify(await txt()));
  // a boy who cannot read taps the big gold button (or Enter)
  const gold = p.locator('button.st-go:visible').first(); if (await gold.count()) { console.log('tap gold:', (await gold.innerText()).trim()); touch ? await gold.tap() : await gold.click(); } else await p.keyboard.press('Enter');
  await p.waitForTimeout(3500); await p.screenshot({ path: tag + '-1.png' }); console.log('SCREEN1', JSON.stringify(await txt()));
  // then does nothing (idle) for secs, as a boy who did not understand
  const s0 = await p.evaluate(() => window.__snow && window.__snow.state ? JSON.stringify(window.__snow.state()).slice(0, 300) : Object.keys(window).filter((k) => k.startsWith('__')).join(','));
  await p.waitForTimeout(+secs * 1000); await p.screenshot({ path: tag + '-2.png' }); console.log('SCREEN2', JSON.stringify(await txt())); console.log('STATE0', s0);
  const said = await p.evaluate(() => window.__said); console.log('SAID', JSON.stringify(said)); console.log('errs', errs); await b.close(); srv.close(); })();
