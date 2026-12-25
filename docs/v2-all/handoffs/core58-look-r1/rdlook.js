/* CORE58-LOOK-R1 driver: plays reading pages to Done with the shared robot (docs/v2-all/pieces/live-staff/robot.js),
   1366x768 all right, 390x844 with misses; full-page shots to $G2SHOTS. Usage: node rdlook.js <dist> <outdir> t0010 r4-7 ... */
const fs = require('fs'), path = require('path');
const robot = require('/home/user/tashbar-app/docs/v2-all/pieces/live-staff/robot.js');
const [dist, outDir, ...pages] = process.argv.slice(2);
const CT = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary' };
(async () => {
  const { chromium } = require('playwright'); const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const res = {};
  for (const p of pages) for (const [w, h, miss] of [[1366, 768, false], [390, 844, true]]) {
    const dir = path.join(outDir, p); fs.mkdirSync(dir, { recursive: true }); process.env.G2SHOTS = dir;
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 500 }); const pg = await ctx.newPage(); const errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1)));
      if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: CT[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); } return r.abort(); });
    const bad = []; let r = {};
    try { await pg.goto('http://v2.test/reading/' + p + '.html'); await pg.waitForTimeout(1500);
      await pg.evaluate(() => { try { window.speechSynthesis && (window.speechSynthesis.speak = function (u) { setTimeout(() => u.onend && u.onend(), 30); }); } catch (e) {} });
      await pg.evaluate(() => setInterval(() => { const n = document.querySelector('#next'); if (n && /^On to /.test(n.textContent) && window.__pv && !window.__pv.done) window.__pv = Object.assign({}, window.__pv, { done: true, endText: (document.querySelector('main') || document.body).innerText.slice(0, 400) }); }, 100));
      r = await robot(pg, w, miss, m => bad.push(m));
      res[p + '@' + w + ':end'] = await pg.evaluate(() => (window.__pv || {}).endText || '');
      const done = await pg.evaluate(() => !!(window.__pv && window.__pv.done)); if (!done) bad.push('not at Done');
      await pg.screenshot({ path: path.join(dir, 'lesson-' + w + '-zz-end.png'), fullPage: true });
    } catch (e) { bad.push(String(e).slice(0, 200)); }
    res[p + '@' + w] = { bad, errs, fails: (r.fails || []), oks: (r.oks || []).length };
    console.log(p, w, bad.length || errs.length || (r.fails || []).length ? 'FAIL ' + JSON.stringify({ bad, errs, f: r.fails }) : 'ok');
    await ctx.close();
  }
  fs.writeFileSync(path.join(outDir, 'result.json'), JSON.stringify(res, null, 1)); await b.close();
})();
