// Draw every generator of the five MATH-G6 lessons many times in the real page; print items as JSON lines.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const APP = path.resolve('v2/app'), N = +process.env.N || 400;
(async () => { const b = await chromium.launch(), out = fs.createWriteStream(process.argv[2]);
  for (const L of ['pv6a', 'mul6', 'div6a', 'div6b', 'ord6']) {
    const pg = await b.newPage();
    await pg.route('**/*', r => { const u = new URL(r.request().url()); const f = path.join(APP, decodeURIComponent(u.pathname));
      if (u.host === 'x.test' && fs.existsSync(f) && fs.statSync(f).isFile()) { let body = fs.readFileSync(f, 'utf8');
        if (f.endsWith('g5-math/' + L + '.js')) body = body.replace('G4.checkScreen(S, checkSet, box);', 'window.__LV=LEVELS;window.__CS=checkSet;G4.checkScreen(S, checkSet, box);');
        return r.fulfill({ body, contentType: f.endsWith('.js') ? 'text/javascript' : f.endsWith('.css') ? 'text/css' : 'text/html' }); }
      return r.abort(); });
    await pg.goto('http://x.test/g5-math/' + L + '.html'); await pg.waitForTimeout(300);
    const items = await pg.evaluate(N => { const o = [], S = it => { const c = {}; for (const k in it) { const v = it[k]; if (typeof v !== 'function' && k !== 'show') c[k] = (k === 't') ? PV.xtxt(v) : v; } c.showText = String(it.show || '').replace(/<[^>]+>/g, ''); return c; };
      for (let i = 0; i < N; i++) { window.__LV.forEach((lv, li) => { for (let k = 0; k < lv.n; k++) o.push(Object.assign({ src: 'L' + (li + 1) + '.' + k }, S(lv.gen(k)))); });
        window.__CS().forEach((it, k) => o.push(Object.assign({ src: 'C.' + k }, S(it)))); } return o; }, N);
    items.forEach(it => out.write(JSON.stringify(Object.assign({ L }, it)) + '\n')); await pg.close(); console.log(L, items.length);
  } out.end(); await b.close(); })();
