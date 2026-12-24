/* v2/perf/chromebook.js: HOW 2.0 FEELS ON A SCHOOL CHROMEBOOK (CONTINUE-PROMPT section 5, seat PERF, 2026-12-21).
   Run by hand (not in the test kit: timing on shared test machines is noisy and slow):
     node v2/perf/chromebook.js                      every page, writes docs/v2-all/perf/latest.json
     PERF_ONLY=index,g2-math/pv1 node v2/perf/chromebook.js     some pages (nothing written)
     PERF_DIST=<built site>                          skip the build
   A baseline, not a real device: desktop Chromium with the CPU slowed 4x and the network slowed to 1.6 Mbps down, 150 ms round
   trips (the usual "slow phone" profile; a cheap Chromebook sharing busy school Wi-Fi with a class is about this). Text files are
   sent gzipped, as the live host does. Window 1366x768.
   Two visits per page:
     first  = empty cache (a new Chromebook, or after the cache was cleared); the cache works as normal, so a picture asked for
              twice is fetched once (with the cache switched off the 3D games looked like they fetched textures 2-6 times: they do not)
     second = the next morning: everything is in the cache but must be re-checked with the host (the live host keeps pictures
              for an hour and makes scripts re-check every time; a re-check that finds no change costs a round trip, no bytes)
   Numbers:
     ready  = ms until the first button can be seen and tapped (visible, nothing covering its middle). On the home page the keys
              are ten gold coins drawn in 3D, so there ready = the keypad band turns gold (checked twice a second).
     lcp    = ms until the biggest picture or text block is painted
     cls    = how much the screen jumped (good is under 0.1)
     block  = ms the page was frozen by long scripts (tasks over 50 ms, minus the 50), until the network is quiet
     kbReady / kb / settle = KB downloaded by ready / KB by the time the network is quiet / that time in ms (up to 60 s)
     fps    = frames a second over 4 s after ready. NOT a real number for 3D pages: this container has no graphics card, so WebGL
              draws in software (Sky Bridges, Snowline, Cedar Peak and the home page all draw about 5 frames a second here, even
              with the CPU not slowed). 3D frame rate, and the 3D pages' ready and block, need a real Chromebook. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process'), http = require('http'), zlib = require('zlib'), crypto = require('crypto');
const R = path.join(__dirname, '..', '..');
const TYPES = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.json': 'application/json', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg',
  '.wav': 'audio/wav', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.m4a': 'audio/mp4' };
const PAGES = [
  'index', 'g2-math/pv1', 'g2-math/add1', 'g4-math/fact12', 'g6-math/vol7', 'reading/r3-1', 'g2-words/ws1', 'g6-words/ws5',
  'grammar/g3-1', 'games/snowline/index', 'games/cedar-peak/index', 'games/sky-bridges/index', 'games/yard/index',
  'games/focus-cart/index', 'games/case/index', 'games/word-tower/index', 'games/market/index', 'games/bakery/index'];
const THREE_D = /^(index|games\/(snowline|cedar-peak|sky-bridges|yard|case|focus-cart)\/index)$/;
const MODE = { next: false };
const PROFILE = { cpu: 4, down: 1.6e6 / 8, up: 0.75e6 / 8, rtt: 150 };

async function goldKeys(pg, t0) {   /* home page: the keypad band (y 610-720, x 150-1200) at least 4% gold pixels */
  while (Date.now() - t0 < 60000) {
    const buf = await pg.screenshot({ clip: { x: 150, y: 610, width: 1050, height: 110 }, scale: 'css' });
    const [g, n] = await pg.evaluate(async b64 => { const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode();
      const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
      const d = x.getImageData(0, 0, c.width, c.height).data; let g = 0, n = 0;
      for (let i = 0; i < d.length; i += 16) { n++; if (d[i] > 170 && d[i + 1] > 120 && d[i + 2] < 110 && d[i] - d[i + 2] > 90) g++; } return [g, n]; }, buf.toString('base64'));
    if (n && g / n > 0.04) return;
    await pg.waitForTimeout(500);
  }
  throw new Error('the gold coin keypad never showed');
}

async function visit(ctx, url, P, warm) {
  const pg = await ctx.newPage(); const errs = []; let bytes = 0, inflight = 0, lastNet = Date.now(), reqs = 0;
  pg.on('pageerror', e => errs.push(e.message));
  const cdp = await ctx.newCDPSession(pg);
  await cdp.send('Network.enable');
  MODE.next = !!warm;   /* first visit: a fresh browser profile (empty cache that works normally); second: the next morning */
  if (warm) { await pg.goto(url, { waitUntil: 'load', timeout: 60000 }).catch(() => {}); await pg.waitForTimeout(P === 'index' ? 20000 : 3000); }   /* fill the cache, untimed */
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: PROFILE.rtt, downloadThroughput: PROFILE.down, uploadThroughput: PROFILE.up });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: PROFILE.cpu });
  cdp.on('Network.requestWillBeSent', () => { inflight++; reqs++; lastNet = Date.now(); });
  cdp.on('Network.loadingFinished', e => { bytes += e.encodedDataLength || 0; inflight = Math.max(0, inflight - 1); lastNet = Date.now(); });
  cdp.on('Network.loadingFailed', () => { inflight = Math.max(0, inflight - 1); lastNet = Date.now(); });
  await pg.addInitScript(() => {
    window.__perf = { cls: 0, lcp: 0, block: 0 };
    try { new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__perf.cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); } catch (e) {}
    try { new PerformanceObserver(l => { for (const e of l.getEntries()) window.__perf.lcp = Math.round(e.startTime); }).observe({ type: 'largest-contentful-paint', buffered: true }); } catch (e) {}
    try { new PerformanceObserver(l => { for (const e of l.getEntries()) window.__perf.block += Math.max(0, e.duration - 50); }).observe({ type: 'longtask', buffered: true }); } catch (e) {}
  });
  const row = {};
  try {
    const t0 = Date.now();
    await pg.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    if (P === 'index') await goldKeys(pg, t0);
    else await pg.waitForFunction(() => [...document.querySelectorAll('button,[role=button],.tlk-btn')].some(b => { const r = b.getBoundingClientRect();
      if (r.width < 20 || r.height < 20 || r.bottom < 0 || r.top > innerHeight) return false;
      const st = getComputedStyle(b); if (st.visibility === 'hidden' || +st.opacity < 0.5) return false;
      const x = Math.min(innerWidth - 1, Math.max(0, r.left + r.width / 2)), y = Math.min(innerHeight - 1, Math.max(0, r.top + r.height / 2)), top = document.elementFromPoint(x, y);
      return !!top && (top === b || b.contains(top)); }), null, { timeout: 60000, polling: 100 });
    row.ready = Date.now() - t0; row.kbReady = Math.round(bytes / 1024);
    row.fps = Math.round(await pg.evaluate(() => new Promise(z => { let n = 0; const s = performance.now(); (function f() { n++; if (performance.now() - s < 4000) requestAnimationFrame(f); else z(n / ((performance.now() - s) / 1000)); })(); })));
    while (Date.now() - t0 < 60000 && (inflight > 0 || Date.now() - lastNet < 1500)) await pg.waitForTimeout(250);
    const p = await pg.evaluate(() => window.__perf);
    Object.assign(row, { settle: lastNet - t0, kb: Math.round(bytes / 1024), files: reqs, lcp: p.lcp, cls: +p.cls.toFixed(3), block: Math.round(p.block) });
    if (errs.length) row.errors = errs.slice(0, 3).map(e => e.slice(0, 160));
  } catch (e) { row.error = String(e.message || e).split('\n')[0].slice(0, 200); }
  await pg.close();
  return row;
}

module.exports = async function (browser) {
  const out = { fails: [], oks: [], rows: [] };
  const dist = process.env.PERF_DIST || fs.mkdtempSync(path.join(os.tmpdir(), 'v2perf-'));
  if (!process.env.PERF_DIST) {
    try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
    catch (e) { out.fails.push('perf: build failed: ' + String(e.stderr || e).slice(0, 300)); return out; }
  }
  const etags = {};
  const server = http.createServer((req, res) => {   /* like the live host: gzip for text, an ETag on every file, "no change" answered with 304 */
    const u = new URL(req.url, 'http://x'); let f = path.join(dist, decodeURIComponent(u.pathname));
    if (!f.startsWith(dist)) { res.writeHead(403); return res.end(); }
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
    const tag = etags[f] || (etags[f] = '"' + crypto.createHash('sha1').update(fs.readFileSync(f)).digest('hex').slice(0, 16) + '"');
    const h = { 'Cache-Control': MODE.next || /\.(html|json|js)$/.test(f) ? 'no-cache' : 'max-age=3600', ETag: tag };   /* the live host's headers (v2/deploy.py: scripts re-checked every time, the rest kept an hour); the next morning the hour is over, so every file is re-checked */
    if (req.headers['if-none-match'] === tag) { res.writeHead(304, h); return res.end(); }
    const ext = path.extname(f), gz = /\.(html|js|css|json|svg)$/.test(ext) && /gzip/.test(req.headers['accept-encoding'] || '');
    res.writeHead(200, Object.assign(h, { 'Content-Type': TYPES[ext] || 'application/octet-stream' }, gz ? { 'Content-Encoding': 'gzip' } : {}));
    if (gz) fs.createReadStream(f).pipe(zlib.createGzip()).pipe(res); else fs.createReadStream(f).pipe(res);
  });
  await new Promise(z => server.listen(0, '127.0.0.1', z));
  const base = 'http://127.0.0.1:' + server.address().port + '/';
  const only = (process.env.PERF_ONLY || '').split(',').filter(Boolean);
  try {
    for (const P of only.length ? only : PAGES) {
      if (!fs.existsSync(path.join(dist, P + '.html'))) { out.fails.push(`perf ${P}: page not in the build`); continue; }
      const row = { page: P, threeD: THREE_D.test(P) };
      for (const [k, warm] of [['first', false], ['second', true]]) {
        const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } });
        row[k] = await visit(ctx, base + P + '.html', P, warm); await ctx.close();
      }
      out.rows.push(row);
      for (const k of ['first', 'second']) { const r = row[k], tag = `perf ${P} (${k} visit)`;
        if (r.error) out.fails.push(`${tag}: ${r.error}`);
        else { if (r.errors) out.fails.push(`${tag}: script error: ${r.errors[0]}`);
          out.oks.push(`${tag}: ready ${r.ready} ms (${r.kbReady} KB), lcp ${r.lcp}, cls ${r.cls}, block ${r.block} ms, ${r.kb} KB in ${r.files} files by ${r.settle} ms, fps ${r.fps}${row.threeD ? ' (3D: software drawing)' : ''}`); } }
    }
  } finally { server.close(); }
  if (!only.length) {
    const dir = path.join(R, 'docs', 'v2-all', 'perf'); fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'latest.json'), JSON.stringify({ when: new Date().toISOString(), profile: PROFILE, viewport: '1366x768', rows: out.rows }, null, 1) + '\n');
  }
  return out;
};

if (require.main === module) (async () => {
  const { chromium } = require('playwright'); const b = await chromium.launch();
  const r = await module.exports(b); await b.close();
  for (const o of r.oks) console.log('ok   ' + o); for (const f of r.fails) console.log('FAIL ' + f);
  process.exitCode = r.fails.length ? 1 : 0;
})();
