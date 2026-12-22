/* 2.0 TEST: Watch me lines are said to the end, and a Watch me can be skipped (seat NARRATION, MONDAY START HERE; COORD-ROUTE-6 section 1).
   On one page of each Watch me engine (MW.watch g1-math/coins, the reading room reading/t0044, Word Study g3-words/ws1, PV.sceneDemo g2-math/fact1),
   with a stand-in voice (0.6 s + 0.38 s a word, end event sent), at 1366x768 and 390x844:
   1. The first Watch me says its first line to the end: no line is cut by the next one before it is said.
   2. It shows one Skip: at least 48 px tall, on screen, not gold.
   3. A tap on Skip stops the voice, says nothing more, and the demo reaches its end (the Next button) within 8 s; then the Skip is gone.
   Run alone: node v2/tests/watch-skip.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
const PAGES = (process.env.SKIP_PAGES ? process.env.SKIP_PAGES.split(',') : ['g1-math/coins.html', 'reading/t0044.html', 'g3-words/ws1.html', 'g2-math/fact1.html']);
const VOICE = () => { const log = window.__vlog = []; let until = 0, cur = null; const ss = window.speechSynthesis; if (!ss) return;
  Object.defineProperty(ss, 'speaking', { get: () => Date.now() < until, configurable: true });
  const cut = by => { if (Date.now() < until && cur && cur.text.trim()) log.push({ cut: cur.text, by, scr: (window.__pv || {}).id }); };
  ss.cancel = () => { cut('cancel'); until = 0; };
  ss.speak = u => { cut('speak'); cur = u; const d = 600 + u.text.split(/\s+/).length * 380; until = Date.now() + d; log.push({ say: u.text, scr: (window.__pv || {}).id, at: Date.now() });
    setTimeout(() => { if (cur === u && u.onend) try { u.onend({}); } catch (e) {} }, d); }; };
module.exports = async function (browser) {
  const out = { fails: [], oks: [] };
  const st = fs.readFileSync(path.join(R, 'v2', 'app', 'stage', 'stage.js'), 'utf8');
  if (!/speakThen:/.test(st) || !/skipButton:/.test(st)) out.fails.push('stage.js has no speakThen or no Watch me Skip');
  if (!browser) return out;
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2skip-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Watch me Skip: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.glb': 'model/gltf-binary', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.json': 'application/json' };
  for (const pageUrl of PAGES) for (const [w, h] of [[1366, 768], [390, 844]]) {
    const tag = 'Watch me ' + pageUrl + ' ' + w + 'x' + h, bad = [];
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(VOICE);
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    try {
      await pg.goto('http://v2.test/' + pageUrl); await pg.waitForFunction(() => window.PV && window.__pv, null, { timeout: 30000 });
      let found = false;
      for (let i = 0; i < 8 && !found; i++) {
        try { await pg.waitForSelector('.st-skip', { timeout: 2500 }); found = true; } catch (e) { await pg.evaluate(() => { if (window.speechSynthesis) speechSynthesis.cancel(); window.__vlog.length = 0; PV.go(); }); }
      }
      if (!found) throw new Error('no Watch me with a Skip in the first 8 screens');
      await pg.evaluate(() => { window.__vlog.length = 0; });
      await pg.waitForFunction(() => window.__vlog.some(x => x.say), null, { timeout: 15000 });
      await pg.waitForFunction(() => window.__vlog.filter(x => x.say).length >= 2 || !speechSynthesis.speaking, null, { timeout: 15000 });
      const cuts = await pg.evaluate(() => window.__vlog.filter(x => x.cut));
      if (cuts.length) bad.push('line cut before it was said: "' + cuts[0].cut.slice(0, 60) + '"');
      const b = await pg.$eval('.st-skip', e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return { h: r.height, l: r.left, r: r.right, t: r.top, bg: s.backgroundColor }; });
      if (b.h < 48) bad.push('Skip only ' + Math.round(b.h) + ' px tall'); if (b.l < 0 || b.r > w) bad.push('Skip off the screen');
      if (/rgb\(2[2-5]\d, 1[6-9]\d, [0-6]?\d\)/.test(b.bg)) bad.push('Skip looks gold (' + b.bg + ')');
      const scr = await pg.evaluate(() => window.__pv.id);
      await pg.click('.st-skip'); const t0 = Date.now();
      await pg.evaluate(() => { window.__vlog.length = 0; });
      await pg.waitForFunction(s => (window.__pv && window.__pv.id !== s) || !!document.querySelector('#nav button'), scr, { timeout: 8000 }).catch(() => bad.push('the demo did not reach its Next within 8 s of Skip'));
      const said = await pg.evaluate(() => window.__vlog.filter(x => x.say).length), left = await pg.$('.st-skip');
      if (said) bad.push(said + ' line(s) said after Skip'); if (left) bad.push('Skip still on screen after the demo ended');
      if (errs.length) bad.push('page errors: ' + errs.slice(0, 2).join('; '));
      if (!bad.length) out.oks.push(tag + ': the Watch me line is said to the end; one plain Skip (48 px+); Skip ends the demo in ' + ((Date.now() - t0) / 1000).toFixed(1) + ' s, silent, and goes away');
    } catch (e) { bad.push('stopped: ' + String(e).slice(0, 200)); }
    if (bad.length) out.fails.push(tag + ': ' + bad.join('; '));
    await ctx.close();
  }
  try { fs.rmSync(dist, { recursive: true, force: true }); } catch (e) {}
  return out;
};
if (require.main === module) (async () => { const { chromium } = require('playwright'); const b = await chromium.launch(); const r = await module.exports(b); await b.close();
  r.oks.forEach(x => console.log('ok  ', x)); r.fails.forEach(x => console.log('FAIL', x)); process.exit(r.fails.length ? 1 : 0); })();
