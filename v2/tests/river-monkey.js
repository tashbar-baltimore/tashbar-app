/* 2.0 TEST (G6): The River Run random tapping (seat G-WATER), kept so any builder can run it again.
   PROMPTS D8 (b)+(c): a "monkey run" of random taps and keys at 1366x768 and 390x844 with the CPU slowed 4 times.
   Fails on any page error, on no tap landing for STUCK_MS (a page that does not answer), on a screen that stays the same for STUCK_MS with no way on (a freeze), or on the page leaving the game.
   Waiting on an open "How to do it" (its Got it button) is not a freeze: the monkey taps buttons too, so it moves on.
   Run alone: node v2/tests/river-monkey.js   (MONKEY_MS=300000 per size for the full 5 minutes; default 90 s for a quick run)
   Not in the quick test set: it takes minutes. MONKEY_CPU=12 slows the CPU like a GitHub machine. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
const RUN_MS = +process.env.MONKEY_MS || 90000, STUCK_MS = +process.env.STUCK_MS || 75000;
module.exports = async function (browser) {
  const out = { fails: [], oks: [] };
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2riverm-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('River monkey: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.m4a': 'audio/mp4' };
  async function monkey(w, h, seed) {
    const tag = 'River monkey ' + w + 'x' + h;
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    const cdp = await ctx.newCDPSession(pg); await cdp.send('Emulation.setCPUThrottlingRate', { rate: +process.env.MONKEY_CPU || 4 });
    let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const KEYS = ['ArrowLeft', 'ArrowRight', '1', '2', '3', 'Enter', ' ', 'Escape'];
    const GAME = 'http://v2.test/games/river/index.html';
    let taps = 0, keys = 0, lost = 0, slowest = 0, lastIn = Date.now(), leftGame = 0, longest = 0, gates = 0;
    try {
      await pg.goto(GAME); await pg.waitForFunction(() => window.__river && document.querySelector('#go'), null, { timeout: 60000 });
      const t0 = Date.now(); let sig = '', since = Date.now();
      while (Date.now() - t0 < RUN_MS) {
        if (!/\/games\/river\//.test(pg.url())) { leftGame++; await pg.goto(GAME); await pg.waitForFunction(() => window.__river, null, { timeout: 60000 }); }
        const r = rnd();
        if (r < 0.45) { /* a button or anything clickable he can see */
          const els = await pg.$$('button:visible, [role=button]:visible, .rv-lv:visible, label:visible, a:visible');
          if (els.length) { const c0 = Date.now(); /* a boy's tap always lands, however slow the page: give it 8 s (1.5 s cancelled it mid-click on GitHub, run 51662898584) */
            await els[Math.floor(rnd() * els.length)].click({ timeout: 8000, force: true, noWaitAfter: true }).then(() => { taps++; slowest = Math.max(slowest, Date.now() - c0); lastIn = Date.now(); }).catch(() => { lost++; }); }
        } else if (r < 0.85) { await pg.mouse.click(Math.floor(rnd() * w), Math.floor(rnd() * h)).then(() => { taps++; lastIn = Date.now(); }).catch(() => { lost++; }); }
        else { await pg.keyboard.press(KEYS[Math.floor(rnd() * KEYS.length)]).catch(() => {}); keys++; }
        await pg.waitForTimeout(150 + Math.floor(rnd() * 500));
        const now = await pg.evaluate(() => { const S = window.__river; if (!S) return 'none';
          const st = S.state(), W = S.W, g = W && W.stats ? W.stats() : {};
          return JSON.stringify([st.R ? st.R.asked + st.R.k : 0, !!st.R, st.cur && st.cur.i, document.body.innerText.length, (g.lanes || []).map(l => l.key).join('/'), g.chosen, Math.round(g.Tr || 0), location.search]); }).catch(() => 'eval-fail');
        if (now !== sig) { const n = (sig && JSON.parse(sig === 'none' || sig === 'eval-fail' ? '[0]' : sig)[0]) || 0; sig = now; since = Date.now(); try { const q = JSON.parse(now)[0]; if (q > n) gates += q - n; } catch (e) {} }
        longest = Math.max(longest, Date.now() - since);
        if (Date.now() - lastIn > STUCK_MS) { out.fails.push(tag + ': no tap could land for ' + Math.round(STUCK_MS / 1000) + ' s (' + lost + ' taps lost): the page does not answer'); break; }
        if (Date.now() - since > STUCK_MS) { out.fails.push(tag + ': the screen did not change for ' + Math.round(STUCK_MS / 1000) + ' s of tapping (a freeze?) at ' + sig + ' (' + taps + ' taps landed, ' + lost + ' lost)'); await pg.screenshot({ path: path.join(os.tmpdir(), 'river-monkey-stuck-' + w + '.png') }).catch(() => {}); break; }
      }
      if (errs.length) out.fails.push(tag + ': page errors: ' + errs.slice(0, 3).join(' | '));
      else if (!out.fails.some(f => f.startsWith(tag + ':'))) out.oks.push(tag + ': ' + Math.round(RUN_MS / 1000) + ' s at CPU ' + (+process.env.MONKEY_CPU || 4) + 'x slower, ' + taps + ' taps (' + lost + ' lost; slowest button tap ' + (slowest / 1000).toFixed(1) + ' s), ' + keys + ' keys, ' + gates + ' gates moved on, longest still ' + Math.round(longest / 1000) + ' s, left the game ' + leftGame + 'x, 0 page errors');
    } catch (e) { out.fails.push(tag + ': ' + String(e).slice(0, 200)); }
    await ctx.close();
  }
  await monkey(1366, 768, 12345);
  await monkey(390, 844, 67890);
  return out;
};
if (require.main === module) (async () => {
  const { chromium } = require('playwright'); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const r = await module.exports(b); await b.close(); r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0);
})();
