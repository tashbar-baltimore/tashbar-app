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
  if (mode !== 'nosign') await ctx.addInitScript((s) => sessionStorage.setItem('tl2-session', JSON.stringify(s)), BOY);
  if (mode === 'drum') await ctx.addInitScript(() => { const raf = window.requestAnimationFrame.bind(window); let last = 0; window.requestAnimationFrame = (f) => raf(function tick(t) { if (t - last >= 248) { last = t; f(t); } else raf(tick); }); });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
  const url = mode === 'train' ? 'k-abc/play.html?u=1&g=train' : 'k-abc/play.html?u=3&g=d-hunt';
  await p.goto('http://v2.test/' + url); await p.waitForFunction(() => window.__abc && window.__abc.ready, null, { timeout: 90000 }).catch(() => {}); await sleep(1500);
  const T0 = Date.now(), log = []; let n = 0; const st = {};
  if (mode === 'train') { const KA = require('/tmp/claude-0/s/410353458362/scratchpad/kr/v2/tests/k-abc-unit1.js'); await KA.play(p, { wrong: true, limit: 240000 }).catch((e) => log.push('robot: ' + String(e).slice(0, 160))); }
  else { await p.tap('#play', { force: true }).catch(() => {});
    while (Date.now() - T0 < (mode === 'idle' ? 240000 : 200000)) { const s = await p.evaluate(() => ({ said: window.__abc.said.map((x) => (x.text || x) + ''), name: window.__abc.name, next: window.__abc.nextScreen ? window.__abc.nextScreen() : null }));
      while (n < s.said.length) { log.push(((Date.now() - T0) / 1000).toFixed(1) + 's ' + s.said[n].slice(0, 70)); n++; }
      if (s.name === 'end' || mode === 'idle' || mode === 'nosign' && Date.now() - T0 > 30000) { if (s.name === 'end' || mode === 'nosign') break; await sleep(500); continue; }
      const lw = s.said[s.said.length - 1] || ''; const nx = s.next;
      if (nx && nx.kind === 'tap' && nx.x != null) { st.xy = { x: nx.x, y: nx.y }; if (/^d[a-z]*$/.test(lw) && !st.idled) { st.idled = 1; log.push('… idle through both tries on ' + lw); await sleep(16000); continue; }
        await p.touchscreen.tap(nx.x, nx.y); log.push('tap drum (right)'); await sleep(1500); continue; }
      if (st.xy && !st.wrong && /^[a-ce-z][a-z]*$/.test(lw)) { st.wrong = 1; await p.touchscreen.tap(st.xy.x, st.xy.y); log.push('tap drum on ' + lw + ' (wrong)'); await sleep(1500); continue; }
      await sleep(150); } }
  await sleep(5000);
  const A = await p.evaluate(() => ({ name: window.__abc.name, rounds: window.__abc.rounds, first: window.__abc.firstTry, misses: window.__abc.misses, stars: window.__abc.stars }));
  const answers = calls.filter((c) => c.fn === 'v2GameSave').reduce((a, c) => a.concat((c.args[3].answers || []).map((x) => x.ok)), []);
  const ends = calls.filter((c) => c.fn === 'v2GameSave' && c.args[3].score != null).map((c) => ({ level: c.args[3].level, score: c.args[3].score }));
  console.log(JSON.stringify({ mode, W, secs: ((Date.now() - T0) / 1000).toFixed(0), game: A, fns: calls.map((c) => c.fn), starts: calls.filter((c) => c.fn === 'v2GameStart').map((c) => c.args[2]), answersOk: answers, ends, log: log.filter((l) => /tap|idle|Good|Next time|Listen|Try again|Drum, drum|robot/.test(l)), errs }, null, 1)); await b.close(); })();
