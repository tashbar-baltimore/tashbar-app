// REV-FIX-FRAC3B-SETB-3 probe (3CC): logs every question frac3b asks, answers after a delay like a boy; misses all of sets A, B (and C if MISSC).
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = process.argv[2], LOADS = +(process.env.LOADS || 12), MISSC = !!process.env.MISSC;
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.json': 'application/json', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.startsWith('/pics/')) p = '/../../art' + p; const f = path.join(ROOT, 'v2', 'app', p); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); }).listen(8897);
(async () => {
  const b = await chromium.launch(); const all = [];
  for (let L = 0; L < LOADS; L++) {
    const vw = L % 2 ? { width: 390, height: 844 } : { width: 1366, height: 768 };
    const pg = await (await b.newContext({ viewport: vw })).newPage(); const errs = []; pg.on('pageerror', e => errs.push(String(e)));
    await pg.addInitScript(missC => { window.__log = []; let ckSet = 0, inCk = false;
      const hook = () => { if (window.PV && PV.ask && !PV.ask.__mine) { const ask = PV.ask; PV.ask = function (sc, it, mode, done, extra) { const r = ask.apply(this, arguments);
          const m = /(\d+)\/(\d+)\/(\d+)/.exec(it.short || ''); const head = extra && extra.head || '';
          if (mode === 'check' && /· 1 of/.test(head)) ckSet++;
          const ent = { mode, sec: sc && sc.sec, id: sc && sc.id, short: it.short, say: it.say, n: it.n, d: it.d, pair: m ? [+m[1], +m[2], +m[3]] : null, then: it.then ? it.then.say : null, set: mode === 'check' ? ckSet : 0 }; window.__log.push(ent);
          const wrong = mode === 'check' && (ckSet <= 2 || (missC && ckSet === 3));
          if (done) setTimeout(() => done(!wrong, it, wrong ? 'x' : it.n), 80); return r; }; PV.ask.__mine = 1; }
        const e = document.getElementById('next'); if (e && !e.__c && e.offsetParent) { e.__c = 1; window.__log.push({ btn: e.textContent }); setTimeout(() => e.click(), 60); }
        setTimeout(hook, 20); };
      hook(); }, MISSC);
    await pg.goto('http://localhost:8897/g3-math/frac3b.html?seed=' + L);
    await pg.waitForFunction(() => window.__log.some(e => e.btn === 'Learn it again') && window.__log.filter(e => e.set === 3).length >= 6 || /Done|stars/.test(document.body.innerText) && window.__log.some(e => e.set >= 3), null, { timeout: 240000 }).catch(e => errs.push('timeout ' + e.message.slice(0, 80)));
    await pg.waitForTimeout(1500);
    const log = await pg.evaluate(() => window.__log); all.push({ load: L, vw: vw.width, log, errs }); await pg.context().close();
    process.stdout.write(L + ':' + log.filter(e => e.set).length + ' ');
  }
  fs.writeFileSync(process.env.OUT, JSON.stringify(all)); srv.close(); await b.close(); console.log('done');
})();
