/* K1-SKY cold look: Sky Bridges as a G1 boy who reads at K level (add1: ?skill=MATH.OPS.L02.01&lv=A5,A6&from=lesson).
   A stand-in voice logs every line (start, end, cut); every banner and card text is logged with the time it appears. He answers right
   with the keypad / the choice buttons, reading nothing (the probe reads the fact from the page state, as a boy who hears it).
   node docs/v2-all/k1-audition/probes/sky1.js [width height] */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..', '..', '..'), W0 = +process.argv[2] || 1366, H0 = +process.argv[3] || 768, Q = process.env.SKYQ || 'skill=MATH.OPS.L02.01&lv=A5,A6&from=lesson';
(async () => {
  const { chromium } = require('playwright'); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'sky1-')); cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' });
  const ctx = await b.newContext(Object.assign({ viewport: { width: W0, height: H0 } }, W0 < 600 ? { hasTouch: true, isMobile: true } : {})), pg = await ctx.newPage(), errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await pg.addInitScript(() => { window.__said = []; window.__seen = []; const t0 = performance.now(), T = () => Math.round(performance.now() - t0);
    const sy = { speaking: false, pending: false, q: [], cur: null, getVoices() { return [{ lang: 'en-US', name: 'Stand-in Male' }]; },
      speak(u) { this.q.push(u); this._n(); }, _n() { if (this.cur || !this.q.length) return; const u = this.cur = this.q.shift(); this.speaking = true; const r = { t: String(u.text), s: T(), e: null, cut: false }; u._r = r; window.__said.push(r);
        u._tm = setTimeout(() => { r.e = T(); this.cur = null; this.speaking = false; if (u.onend) u.onend({}); this._n(); }, 300 + r.t.split(/\s+/).length * 330); },
      cancel() { this.q = []; const u = this.cur; if (!u) return; clearTimeout(u._tm); u._r.cut = true; u._r.e = T(); this.cur = null; this.speaking = false; if (u.onerror) u.onerror({}); } };
    Object.defineProperty(window, 'speechSynthesis', { value: sy, configurable: true }); window.SpeechSynthesisUtterance = function (t) { this.text = t; };
    try { Object.defineProperty(navigator, 'userActivation', { value: { hasBeenActive: false } }); } catch (e) {}
    const last = {}; setInterval(() => { ['#banner', '#card h2', '.sk-intro', '#why'].forEach(s => { const el = document.querySelector(s), tx = el && !el.hidden ? el.textContent.replace(/\s+/g, ' ').trim() : ''; if (tx && tx !== last[s]) window.__seen.push({ s, t: T(), x: tx.slice(0, 140) }); last[s] = tx; }); }, 200); });
  await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp' }[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); } return r.abort(); });
  await pg.goto('http://v2.test/games/sky-bridges/index.html?' + Q);
  await pg.waitForFunction(() => window.__sky && window.__sky.state().R, null, { timeout: 60000 });
  const moves = [];
  for (let g = 0; g < 12; g++) {
    await pg.waitForFunction(() => window.__sky.state().armed, null, { timeout: 90000 }).catch(() => {});
    const s = await pg.evaluate(() => { const s = window.__sky.state(); return { cur: s.cur, move: s.R.move, right: s.cur && window.SKYBANK.judge(s.cur.lv, s.cur.i, '').right }; });
    moves.push(s.move); if (g === 3) await pg.screenshot({ path: path.join(os.tmpdir(), 'sky1-' + W0 + '.png') });
    await pg.waitForTimeout(2500);
    await pg.evaluate(v => window.__sky.answer(v), s.right);
    await pg.waitForTimeout(1500);
  }
  const said = await pg.evaluate(() => window.__said), seen = await pg.evaluate(() => window.__seen);
  console.log(JSON.stringify({ moves, errs, said: said.map(x => (x.cut ? 'CUT ' : '') + x.s + '-' + x.e + ' ' + x.t), banners: seen.filter(x => x.s === '#banner' || x.s === '.sk-intro').map(x => x.t + ' ' + x.x) }, null, 1));
  await b.close();
})();
