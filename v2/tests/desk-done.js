/* 2.0 TEST: the desk after his lesson (FIX-DESK-DONE, 2026-12-24; FIX-PLAY-K1 gap c). Preview school (?demo), made-up boy 8888, at 1366x768 and 390x844.
   1. Only one Math lesson is approved: he finishes it -> the desk keeps its tile as Done, says ONE Math line ("Done! Your next lesson is not
      ready yet."), and never the generic "No lesson yet. Your teacher will give you one." (before the fix the tile vanished and both lines showed).
   2. The real list: he finishes it -> the next lesson takes its place with Start (he moves on; the Done one is not shown instead).
   No page errors. The finish is the lesson frame's own message ({tl2:'done', passed:true}); the page then asks the server (demo) for his day. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary', '.json': 'application/json', '.png': 'image/png' };
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }; if (!browser) return out;
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2desk-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('desk-done: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  for (const only of [true, false]) for (const [w, h] of [[1366, 768], [390, 844]]) {
    const tag = `desk-done ${w}px (${only ? 'his only Math lesson' : 'a next lesson exists'})`, errs = [];
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 500, isMobile: w < 500 });
    try {
      await ctx.route('**/*', (r) => { const u = new URL(r.request().url()); if (u.host !== 'v2.test') return r.abort();
        const f = path.join(dist, decodeURIComponent(u.pathname.slice(1)));
        if (!f.startsWith(dist) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { errs.push('missing ' + u.pathname); return r.fulfill({ status: 404, body: 'not found' }); }
        if (only && /lessons\/LESSONS\.json$/.test(u.pathname)) { const j = JSON.parse(fs.readFileSync(f, 'utf8')); j.lessons = j.lessons.map((l) => l.id === 'g2-math-pv1' ? l : Object.assign({}, l, { approvedBy: '' })); return r.fulfill({ body: JSON.stringify(j), contentType: 'application/json' }); }
        return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); });
      await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
      const pg = await ctx.newPage(); pg.on('pageerror', (e) => errs.push(e.message));
      await pg.goto('http://v2.test/index.html?demo'); await pg.waitForTimeout(3000);
      for (const d of '8888') { await pg.keyboard.press(d); await pg.waitForTimeout(200); }
      await pg.waitForFunction(() => document.querySelector('[data-go="@today"]'), null, { timeout: 60000 });
      await pg.evaluate(() => document.querySelector('[data-go="@today"]').click());
      await pg.waitForSelector('.dktile', { timeout: 60000 });
      const first = await pg.evaluate(() => document.querySelector('.dktile span').textContent);
      await pg.evaluate(() => document.querySelector('.dktile').click()); await pg.waitForSelector('.lplay iframe, iframe', { timeout: 60000 });
      const fr = await (await pg.$('iframe')).contentFrame(); await fr.waitForLoadState('domcontentloaded');
      await fr.evaluate(() => parent.postMessage({ tl2: 'done', passed: true, of: 10, right: 10 }, '*'));
      await pg.waitForSelector('.ldcard .gold', { timeout: 30000 }); await pg.click('.ldcard .gold');
      await pg.waitForFunction((f0) => { const t = document.querySelector('.dk'); return t && (/Done/.test(t.innerText) || !t.innerText.includes(f0)); }, first, { timeout: 30000 }).catch(() => {});
      await pg.waitForTimeout(800);
      const dk = await pg.evaluate(() => ({ text: document.querySelector('.dk').innerText, tiles: [...document.querySelectorAll('.dktile')].map((t) => t.innerText.replace(/\s+/g, ' ').trim()) }));
      const bad = [];
      if (/No lesson yet\. Your teacher will give you one/.test(dk.text)) bad.push('the generic "No lesson yet" line shows beside the subject lines');
      if (only) {
        if (!dk.tiles.some((t) => t.includes(first) && /Done/.test(t))) bad.push('his finished lesson is not on the desk as Done (tiles: ' + JSON.stringify(dk.tiles) + ')');
        if ((dk.text.match(/Math:/g) || []).length !== 1 || !/Math: Done! Your next lesson is not ready yet\./.test(dk.text)) bad.push('Math should say one line: "Done! Your next lesson is not ready yet."');
      } else if (!dk.tiles.some((t) => !t.includes(first) && /Start/.test(t))) bad.push('the next lesson did not take his finished one\'s place with Start (tiles: ' + JSON.stringify(dk.tiles) + ')');
      if (errs.length) bad.push('page errors: ' + errs.slice(0, 3).join(' | '));
      if (bad.length) bad.forEach((b) => out.fails.push(tag + ': ' + b)); else out.oks.push(tag + ': ' + (only ? 'the finished lesson stays Done, one Math line' : 'the next lesson opens with Start'));
    } catch (e) { out.fails.push(tag + ': ' + String(e.message || e).split('\n')[0].slice(0, 200)); }
    await ctx.close();
  }
  fs.rmSync(dist, { recursive: true, force: true });
  return out;
};
if (require.main === module) (async () => { const { chromium } = require('playwright'); const b = await chromium.launch(); const r = await module.exports(b); await b.close();
  r.oks.forEach((x) => console.log('ok   ' + x)); r.fails.forEach((x) => console.log('FAIL ' + x)); console.log(r.oks.length + ' ok, ' + r.fails.length + ' fails'); process.exit(r.fails.length ? 1 : 0); })();
