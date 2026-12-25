// node bk-play.js W H tag missAt idleAt : The Bakery B1 (g1-math/half) as a G1 boy who reads at K level; real drags and taps; logs speech
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path'); const ROOT = '/tmp/claude-0/s/324797888978/scratchpad/mkb';
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.glb': 'model/gltf-binary', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg' };
(async () => { const [W, H, tag, missCsv = '2,3', idleAt = '0'] = process.argv.slice(2); const touch = +W < 500, MISS = missCsv.split(',').map(Number);
  const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const p = await (await b.newContext({ viewport: { width: +W, height: +H }, hasTouch: touch, isMobile: touch })).newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
  await p.addInitScript({ path: __dirname + '/voice.js' });
  await p.goto('http://localhost:' + srv.address().port + '/games/bakery/index.html?skill=MATH.GEO.L02.02&from=lesson'); await p.waitForTimeout(2000);
  const tapL = async (l) => (touch ? l.tap({ timeout: 3000 }) : l.click({ timeout: 3000 })).catch((x) => 'fail ' + String(x).slice(0, 60));
  const tapB = async (re) => { const l = p.locator('button:visible', { hasText: re }).first(); if (await l.count()) { await tapL(l); return true; } return false; };
  const drag = async (box, a, z) => { const P = (q) => [box.x + box.width / 2 + q[0] * box.width / 230, box.y + box.height / 2 + q[1] * box.height / 230]; const A = P(a), Z = P(z); await p.mouse.move(A[0], A[1]); await p.mouse.down(); for (let i = 1; i <= 8; i++) await p.mouse.move(A[0] + (Z[0] - A[0]) * i / 8, A[1] + (Z[1] - A[1]) * i / 8); await p.mouse.up(); };
  await tapB(/^\s*Start\s*$/); const t0 = Date.now(), log = []; let n = 0, last = '', shotN = 0; const sec = () => Math.round((Date.now() - t0) / 1000);
  const snap = async (k) => { if (shotN++ < 12) await p.screenshot({ path: __dirname + '/' + tag + '-' + String(shotN).padStart(2, '0') + '-' + k + '.png' }); };
  while (Date.now() - t0 < 300000) {
    const st = await p.evaluate(() => { const t = document.body.innerText; const L = window.__bake.B.levels.find((l) => l.id === 'B1'); const it = L.items.map((d, i) => ({ d, i })).filter((x) => t.includes(x.d[0] === 'box' ? x.d[3] : x.d[2])).pop();
      return { it, btns: [...document.querySelectorAll('button')].filter((x) => x.offsetParent).map((x) => x.innerText.trim()).filter(Boolean), pie: !!document.querySelector('svg.bk-pie:not(.done)'), pcs: document.querySelectorAll('.bk-pc').length, plates: document.querySelectorAll('.bk-plate').length, again: !!document.querySelector('.bk-again, .bk-why') }; }).catch(() => null);
    if (!st) break;
    if (st.btns.some((x) => /Back to the lesson/.test(x)) && !st.btns.some((x) => /Got it/.test(x))) { log.push([sec(), 'END', st.btns.join('|')]); await snap('end'); break; }
    const gi = st.btns.find((x) => /^(Got it|Go on|Next|Next order|OK)$/.test(x)); if (gi) { await p.waitForTimeout(2500); if (shotN < 6) await snap('fb'); await tapB(new RegExp('^' + gi + '$')); await p.waitForTimeout(800); last = ''; continue; }
    const key = st.it ? st.it.i + ':' + st.pcs + ':' + st.plates : ''; 
    if (st.it && key !== last) { last = key; n++; const d = st.it.d; await p.waitForTimeout(2500); if (n <= 2) await snap('ask' + n); const miss = MISS.includes(n);
      if (n === +idleAt) { const s0 = await p.evaluate(() => window.__said.length); await p.waitForTimeout(30000); log.push([sec(), 'IDLE 30s', JSON.stringify(await p.evaluate((a) => window.__said.slice(a), s0))]); }
      log.push([sec(), 'ORDER ' + n, d[0], d[0] === 'box' ? d[3] : d[2], miss ? 'MISS' : 'right']);
      if (d[0] === 'cut') { const box = await p.locator('svg.bk-pie:visible').first().boundingBox(); if (miss) await drag(box, [-110, -40], [110, -60]); else { await drag(box, [-110, 0], [110, 0]); if (d[1] === 4) { await p.waitForTimeout(400); await drag(box, [0, -110], [0, 110]); } } }
      else if (d[0] === 'box') { const k = miss ? (d[2] === d[1] ? d[2] - 1 : d[2] + 1) : d[2]; for (let j = 0; j < k; j++) { await tapL(p.locator('.bk-pc').nth(j)); await p.waitForTimeout(300); } await tapL(p.locator('#send')); }
      else if (d[0] === 'big') { const vals = await p.evaluate(() => [...document.querySelectorAll('.bk-plate')].map((x) => x.dataset.p)); const want = miss ? '4' : '2'; const j = vals.indexOf(want); await tapL(p.locator('.bk-plate').nth(j < 0 ? 0 : j)); log.push(['plates', vals.join(',')]); }
      await p.waitForTimeout(1500); continue; }
    await p.waitForTimeout(300);
  }
  const said = await p.evaluate(() => window.__said).catch(() => []); const s = await p.evaluate(() => window.__bake.state()).catch(() => ({}));
  console.log(JSON.stringify(log)); console.log('SAID', JSON.stringify(said)); console.log('STATE', JSON.stringify({ done: s.done, firsts: s.firsts, taught: s.taught })); console.log('ERR', errs); await b.close(); srv.close(); })();
