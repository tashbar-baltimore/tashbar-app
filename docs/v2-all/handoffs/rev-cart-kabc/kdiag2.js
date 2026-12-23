const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const DIST = process.argv[2], sleep = ms => new Promise(r => setTimeout(r, ms)); const W = 390, H = 844;
const CT = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.glb': 'model/gltf-binary', '.json': 'application/json', '.mp3': 'audio/mpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
(async () => {
  const br = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] }); const ctx = await br.newContext({ viewport: { width: W, height: H }, hasTouch: true, isMobile: true }); const pg = await ctx.newPage();
  await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'v2.test') { const f = path.join(DIST, decodeURIComponent(u.pathname.slice(1))); if (fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: CT[path.extname(f)] || 'application/octet-stream' }); } return r.abort(); });
  await pg.addInitScript(() => { window.__ev = []; ['pointerdown', 'pointerup'].forEach(t => addEventListener(t, e => window.__ev.push(t[7] + Math.round(e.clientX)), true)); });
  const cdp = await ctx.newCDPSession(pg); const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y]) => ({ x, y })) });
  async function swipe(dir, y) { const x0 = W / 2 - dir * 40, x1 = x0 + dir * 120; await touch('touchStart', [[x0, y]]); for (let s = 1; s <= 6; s++) { await touch('touchMove', [[x0 + (x1 - x0) * s / 6, y]]); await sleep(16); } await touch('touchEnd', []); }
  await pg.goto('http://v2.test/k-abc/play.html?u=5&g=b-hunt'); await pg.waitForFunction(() => window.__abc && window.__abc.ready, null, { timeout: 60000 }); await pg.click('#play', { force: true });
  await pg.waitForFunction(() => window.__abc.step >= 1, null, { timeout: 90000 }); await sleep(800);
  const m = () => pg.evaluate(() => { const A = window.__abc; const e = window.__ev.splice(0); return { me: Math.round(A.mendyScreen().x), nx: Math.round(A.nextScreen().x), ny: Math.round(A.nextScreen().y), step: A.step, misses: A.misses, first: A.firstTry, ev: e.join(' '), said: A.said.slice(-2).join(' / ') }; });
  console.log('start', JSON.stringify(await m()));
  for (const [d, y] of [[-1, H * 0.55], [-1, H * 0.55], [1, H * 0.55], [1, H * 0.55], [1, H * 0.8]]) { await swipe(d, y); await sleep(900); console.log('swipe ' + d + ' at y ' + Math.round(y), JSON.stringify(await m())); }
  await pg.screenshot({ path: process.argv[3] });
  await br.close();
})();
