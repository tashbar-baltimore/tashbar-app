const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), D = path.join(R, 'v2', 'app', 'games', 'speedway');

const KEYS = function () {
  window.__k = (code) => { dispatchEvent(new KeyboardEvent('keydown', { code, bubbles: true })); dispatchEvent(new KeyboardEvent('keyup', { code, bubbles: true })); };
  /* steer racer i into lane want with the real keys */
  window.__to = (i, want) => { const E = window.__speed, duo = E.state().mode === 'duo'; for (let g = 0; g < 4; g++) { const P = E.state().racers[i]; if (P.lane === want) break;
    __k(want < P.lane ? (duo && i === 1 ? 'ArrowLeft' : 'KeyA') : (duo && i === 1 ? 'ArrowRight' : 'KeyD')); }
    if (!E.state().racers[i].chose) __k(duo && i === 1 ? 'ArrowUp' : 'KeyW'); };
  /* drive until racer 0 is through the gate at z */
  window.__thru = (z) => { const E = window.__speed; for (let g = 0; g < 800; g++) { const c = E.state().racers[0].cur; if (!c || c.z !== z) return; E.step(0.05); } };
};
/* drive until the race ends; miss = { racerIndex: [race gate numbers to miss, 1-based] } */
const BOT = async function (opts) {
  const E = window.__speed, miss = opts.miss || {}, out = { steers: 0, missed: [], hints: 0 };
  for (let g = 0; g < 40000; g++) {
    const s = E.state(); if (!s || s.done) break;
    s.racers.forEach((P, i) => { const c = P.cur; if (!c || c.model) return;
      const n = c.race ? P.log - 2 + 1 : 0, bad = c.race && (miss[i] || []).includes(n);
      const want = bad ? (c.ans + 1) % 3 : c.ans; if ((P.lane !== want || !P.chose) && c.z - P.z < 30 * 200) { __to(i, want); out.steers++; if (bad && !out.missed.includes(i + ':' + n)) out.missed.push(i + ':' + n); } });
    E.step(0.1); if (g % 40 === 0) await new Promise((r) => setTimeout(r, 5));
  }
  return out;
};
module.exports = async function (browser) { const out = { fails: [], oks: [] };
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2sw-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Speedway: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.json': 'application/json' };
  const page = async (w, h, touch) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: !!touch, isMobile: !!touch }), errs = [];
    await ctx.route('**/*', (r) => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' });
        errs.push('missing file ' + u.pathname); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.GKIT_SPEED = 20; });
    const pg = await ctx.newPage(); pg.on('pageerror', (e) => errs.push(e.message));
    await pg.goto('http://v2.test/games/speedway/index.html?skipopen=1'); await pg.waitForFunction(() => window.__speed && document.querySelector('#go'), null, { timeout: 90000 });
    await pg.evaluate(KEYS);
    return { ctx, pg, errs };
  };
  const SH = '/tmp/claude-0/s/625915933090/scratchpad/spshots/'; fs.mkdirSync(SH, { recursive: true });
  for (const [w, h, t] of [[1366, 768, false], [390, 844, true]]) {
    const { ctx, pg, errs } = await page(w, h, t); await pg.screenshot({ path: SH + w + '-0-title.png' });
    await pg.evaluate((w) => window.__speed.begin('solo', [w > 700 ? 'times' : 'spell']), w);
    for (const s of [3, 7, 12]) { await pg.waitForTimeout(s === 3 ? 3000 : 4500); await pg.screenshot({ path: SH + w + '-solo-' + s + 's.png' }); }
    out.oks.push(w + ' solo state ' + JSON.stringify(await pg.evaluate(() => { const s = window.__speed.state(); return { t: s && s.t, racers: s && s.racers && s.racers.map((r) => ({ right: r.right, miss: r.miss, asked: r.asked })) }; })).slice(0, 300));
    if (w > 700) { await pg.evaluate(() => window.__speed.begin('duo', ['add20', 'spell'])); await pg.waitForTimeout(6000); await pg.screenshot({ path: SH + w + '-duo.png' }); }
    out.oks.push(w + ' errs ' + errs.join('|')); await ctx.close(); }
  return out; };
