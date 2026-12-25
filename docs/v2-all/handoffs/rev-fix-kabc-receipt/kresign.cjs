// 3CC REV-FIX-KABC-RECEIPT: what a signed-in made-up boy's K ABC play sends to the (recorded, fake) school server.
// usage: node kpay.cjs <mode: drum|idle|train|nosign> <390|1366>. Serves a 2.0 build made with V2_API_URL=https://api.v2.test/x.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'); const [mode = 'drum', W = '390'] = process.argv.slice(2);
const dist = '/tmp/claude-0/s/410353458362/scratchpad/krdist', sleep = (ms) => new Promise((r) => setTimeout(r, ms)), BOY = { token: 'tok-made-up', sid: 'TESTPAY01' };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.json': 'application/json', '.mp3': 'audio/mpeg', '.png': 'image/png' };
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] }); const touch = W === '390';
  const ctx = await b.newContext(touch ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } : { viewport: { width: 1366, height: 768 }, hasTouch: true });
  const calls = []; await ctx.route('**/*', async (r) => { const u = new URL(r.request().url());
    if (u.host === 'api.v2.test') { const bd = JSON.parse(r.request().postData() || '{}'); calls.push(bd); return r.fulfill({ body: JSON.stringify({ ok: true, result: bd.fn === 'v2GameStart' ? { ok: true, id: 'gmadeup' + calls.length } : bd.fn === 'v2GameSave' ? { ok: true, cents: 0, paid: [] } : { ok: false } }), contentType: 'application/json' }); }
    if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
    return r.abort(); });
  
  if (mode === 'drum') await ctx.addInitScript(() => { const raf = window.requestAnimationFrame.bind(window); let last = 0; window.requestAnimationFrame = (f) => raf(function tick(t) { if (t - last >= 248) { last = t; f(t); } else raf(tick); }); });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e).slice(0, 160))); const out = [];
  for (const phase of ['signed in', 'signed out', 'signed in again']) { const c0 = calls.length;
    await p.goto('http://v2.test/k-abc/index.html'); await p.evaluate(([ph, s]) => { if (ph === 'signed out') sessionStorage.removeItem('tl2-session'); else sessionStorage.setItem('tl2-session', JSON.stringify(s)); }, [phase, BOY]);
    await p.goto('http://v2.test/k-abc/play.html?u=3&g=d-hunt'); await p.waitForFunction(() => window.__abc && window.__abc.ready, null, { timeout: 90000 }).catch(() => {}); await sleep(1500); await p.tap('#play', { force: true }).catch(() => {});
    await p.waitForFunction(() => window.__abc.rounds >= 1, null, { timeout: 60000 }).catch(() => {}); await sleep(4000);
    const c = calls.slice(c0); out.push({ phase, rounds: await p.evaluate(() => window.__abc.rounds), fns: c.map((x) => x.fn + (x.fn === 'v2GameStart' ? ':' + x.args[2] + ':' + x.args[0] : '')) }); }
  console.log(JSON.stringify({ out, errs }, null, 1)); await b.close(); })();
