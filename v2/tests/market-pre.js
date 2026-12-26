/* v2/tests/market-pre.js: K1-MARKET, the pre-reader street of Market Street (K shops). HANDOFF: v2/app/games/market/G-MKT-HANDOFF.md.
   Real clicks at 1366x768 on the built site, a stand-in voice that takes time to speak:
   1. K ribbon shop, first time: the first corner is a Watch me (the wagon picks by itself, not counted); the first errand is a
      Watch me (the hand shows it), then Together (a wrong tap costs nothing: same errand, no miss), then his own, scored.
      His own errand left alone 13 s: the ask is said again and every choice pulses. The same mistake twice: Watch me again.
   2. ?pre=0 and a Grade 1 shop: no pre-reader street at all (his own errands from the first one). */
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }; if (!browser) return out;
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2mkpre-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Market Street pre-reader: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const VOICE = () => { window.__said = []; const sy = { speaking: false, cur: null, q: [], getVoices() { return [{ lang: 'en-US', name: 'Stand-in' }]; },
    speak(u) { if (this.cur) this.cancel(); this.q.push(u); this._n(); }, _n() { if (this.cur || !this.q.length) return; const u = this.cur = this.q.shift(); this.speaking = true; window.__said.push(String(u.text));
      u._t = setTimeout(() => { this.cur = null; this.speaking = false; if (u.onend) u.onend({}); this._n(); }, 200 + String(u.text).split(/\s+/).length * 120); },
    cancel() { this.q = []; const u = this.cur; if (!u) return; (window.__cut = window.__cut || []).push(String(u.text)); clearTimeout(u._t); this.cur = null; this.speaking = false; if (u.onerror) u.onerror({}); } };
    Object.defineProperty(window, 'speechSynthesis', { value: sy, configurable: true }); window.SpeechSynthesisUtterance = function (t) { this.text = t; };
    window.parent.postMessage = function () {};
    /* steer to the right sign like a boy (the demo corner ignores keys) */
    setInterval(() => { const D = window.MKDRIVE; if (!D || !D.running || !D.corner || !D.corner.shown || D.corner.passed || D.paused) return; const l = D.race && D.race.lane, r = D.corner.right; if (l == null) return;
      const k = l === r ? 'ArrowRight' : l > r ? 'ArrowUp' : 'ArrowDown'; if (k === 'ArrowRight' && !D.corner.waiting) return;
      window.dispatchEvent(new KeyboardEvent('keydown', { key: k })); window.dispatchEvent(new KeyboardEvent('keyup', { key: k })); }, 150); };
  async function open(q) {
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160))); await pg.addInitScript(VOICE);
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    await pg.goto('http://v2.test/games/market/index.html?' + q + '&from=lesson'); await pg.waitForSelector('#go', { timeout: 20000 }); await pg.click('#go');
    await pg.waitForTimeout(800); const skip = await pg.$('.gk-skip'); if (skip) await skip.click().catch(() => {});
    return { ctx, pg, errs };
  }
  const cur = pg => pg.evaluate(() => { const c = window.__mkpre && __mkpre.cur(), R = window.__mkpre && __mkpre.R(); return { c, seq: R && R.k, misses: R && R.misses, firsts: R && R.firsts, hand: !!document.getElementById('mkphand'), demo: window.MKDRIVE && MKDRIVE.stats.preDemo, on: !!(window.__mkpre && __mkpre.on()) }; });
  async function until(pg, f, ms) { const t = Date.now(); while (Date.now() - t < ms) { const s = await cur(pg); if (f(s)) return s; await sleep(250); } return null; }
  const tapV = (pg, kind, v) => pg.click(kind === 'len' ? '#card [data-v="' + v + '"]' : '#card .mk-cell[data-v="' + v + '"]');
  const wrongOf = (pg) => pg.evaluate(() => { const r = String(__mkpre.cur().right); const b = [...document.querySelectorAll('#card [data-v]')].find(x => x.dataset.v !== r); return b && b.dataset.v; });
  /* ---------- 1. the K ribbon shop, first time ---------- */
  { const { ctx, pg, errs } = await open('skill=MATH.MEAS.L01.01'); const bad = m => out.fails.push('Market Street pre-reader (K ribbons): ' + m), ok = [];
    try {
      let s = await until(pg, x => x.c && x.c.pre === 'watch', 60000);
      if (!s) bad('the first errand never opened as a Watch me');
      else {
        if (!s.demo) bad('the first corner was not a Watch me corner (stats.preDemo ' + s.demo + ')'); else ok.push('first corner a Watch me');
        if (s.c.kind !== 'len') bad('the first Watch me is ' + s.c.kind + ', not the ribbons'); const sigW = s.c.sig;
        const h = await until(pg, x => x.hand || !x.c || x.c.pre !== 'watch', 9000); if (!h || !h.hand) bad('no hand during Watch me'); else ok.push('the hand shows the right ribbon');
        await tapV(pg, 'len', 0).catch(() => {});   /* a tap during Watch me does nothing */
        s = await until(pg, x => x.c && x.c.pre === 'together', 15000);
        if (!s) bad('Watch me never handed over to Together');
        else { await until(pg, x => x.hand, 6000); const w = await wrongOf(pg); await tapV(pg, 'len', w); await sleep(2500); const s2 = await cur(pg);
          if (s2.seq !== s.seq || s2.misses) bad('a wrong tap in Together moved on or counted a miss (misses ' + s2.misses + ')'); else ok.push('Together: a wrong tap costs nothing');
          const sigT = s2.c.sig; await until(pg, x => x.hand, 6000); await tapV(pg, 'len', s2.c.right);
          s = await until(pg, x => x.c && !x.c.pre && x.seq > s2.seq, 15000);
          if (!s) bad('Together never handed over to his own errand');
          else {
            if (s.c.sig === sigW || s.c.sig === sigT) bad('his first own errand is the one he just watched or did together'); else ok.push('his first own errand is a new example');
            const cut = await pg.evaluate(() => (window.__cut || []).filter(t => /steer|pick the way|Watch me|with my help|Now you do it/i.test(t)));
            if (cut.length) bad('teaching lines cut off: ' + JSON.stringify(cut).slice(0, 200)); else ok.push('no teaching line cut');
            if (s.misses || s.firsts) bad('the coached errands were scored (firsts ' + s.firsts + ', misses ' + s.misses + ')'); else ok.push('Watch me and Together not scored');
            const n0 = await pg.evaluate(() => window.__said.length); await sleep(13500);
            const re = await pg.evaluate(n => window.__said.slice(n), n0), pulse = await pg.evaluate(() => document.querySelectorAll('.mk-ppulse').length);
            if (!re.some(t => t === s.c.ask) || !pulse) bad('left alone 13 s, the ask was not said again with the choices pulsing (said ' + JSON.stringify(re).slice(0, 120) + ', pulsing ' + pulse + ')'); else ok.push('idle: the ask again and ' + pulse + ' pulsing');
            /* the same mistake twice: Watch me again */
            for (let i = 0; i < 2; i++) { const x = await until(pg, y => y.c && !y.c.pre && y.c.kind === 'len', 30000); if (!x) break; const w2 = await wrongOf(pg); await tapV(pg, 'len', w2).catch(() => {});
              const mb = await pg.waitForSelector('.gk-miss button.st-go, .mk-why button.mk-gold, .gk-go', { state: 'visible', timeout: 8000 }).catch(() => null); if (mb) { await sleep(1500); await mb.click().catch(() => {}); } await sleep(800); }
            const again = await until(pg, y => y.c && y.c.pre === 'watch', 40000);
            if (!again) bad('the same mistake twice did not bring Watch me back'); else ok.push('two misses: Watch me again (misses ' + again.misses + ')');
          } } }
      if (errs.length) bad('page errors: ' + errs.join(' | '));
    } catch (e) { bad(String(e).slice(0, 200)); }
    if (!out.fails.some(f => /K ribbons/.test(f))) out.oks.push('Market Street pre-reader (K ribbons, 1366, real clicks): ' + ok.join('; '));
    await ctx.close(); }
  /* ---------- 2. off: ?pre=0 and a Grade 1 shop ---------- */
  for (const q of ['skill=MATH.MEAS.L01.01&pre=0', 'skill=MATH.MEAS.L02.02']) {
    const { ctx, pg, errs } = await open(q);
    try { const s = await until(pg, x => x.c, 60000);
      if (!s) out.fails.push('Market Street pre-reader off (' + q + '): no errand opened');
      else if (s.on || s.c.pre || s.demo) out.fails.push('Market Street pre-reader off (' + q + '): the pre-reader street ran (pre ' + s.c.pre + ', demo ' + s.demo + ')');
      else if (errs.length) out.fails.push('Market Street pre-reader off (' + q + '): page errors: ' + errs.join(' | '));
      else out.oks.push('Market Street pre-reader off (' + q + '): his own errands from the first one, no demo corner');
    } catch (e) { out.fails.push('Market Street pre-reader off (' + q + '): ' + String(e).slice(0, 200)); }
    await ctx.close(); }
  fs.rmSync(dist, { recursive: true, force: true });
  return out;
};
if (require.main === module) {
  (async () => { let browser = null; try { browser = await require('playwright').chromium.launch(); } catch (e) {}
    const r = await module.exports(browser); if (browser) await browser.close();
    r.oks.forEach(x => console.log(' ok ' + x)); r.fails.forEach(x => console.log(' FAIL ' + x)); console.log('FAILS ' + r.fails.length); process.exit(r.fails.length ? 1 : 0); })();
}
