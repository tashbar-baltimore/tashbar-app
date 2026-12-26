/* VERIFY-SW-START-1366 (session_01T5wrco47A5hZZ6LhGnpp1T): can a boy start Switch Yard from a batch-2 grammar lesson?
   Opens the game exactly as half.js does (?skill=..&from=lesson) on a built candidate site, waits for 'Start the line', then
   samples the button for 2 s (box, animations, what is on top at its centre), then starts it the boy's way: MODE=mouse (page.mouse.click at its
   centre, no wait-for-still), touch (touchscreen.tap, 390), key (Tab to it, Enter). Reports ms from the press to his first live question.
   Run: node swstart.js <dist> ; env W=1366|390 MODE=mouse|touch|key */
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg', '.glb': 'model/gltf-binary', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.ogg': 'audio/ogg' };
const SK = ['GRAM.L05.02', 'GRAM.L05.03', 'GRAM.L05.04', 'GRAM.L06.02', 'GRAM.L06.03', 'GRAM.L06.04', 'GRAM.L06.05'];
(async () => { const ROOT = process.argv[2], W = +(process.env.W || 1366), H = W < 500 ? 844 : 768, MODE = process.env.MODE || 'mouse', SHOT = process.env.SHOT || '';
  const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
  const b = await chromium.launch(); let bad = 0;
  for (const sk of SK) { const ctx = await b.newContext({ viewport: { width: W, height: H }, hasTouch: MODE === 'touch', isMobile: W < 500 }), p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push(String(e).slice(0, 140))); await p.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    const url = 'http://localhost:' + srv.address().port + '/games/switch-yard/index.html?skill=' + sk + '&from=lesson'; const t0 = Date.now();
    await p.goto(url); const L = p.locator('button:visible', { hasText: /^\s*Start the line\s*$/ }).first();
    const seen = await L.waitFor({ timeout: 30000 }).then(() => Date.now() - t0, () => null);
    if (seen == null) { bad++; console.log('FAIL', W, MODE, sk, 'no Start the line in 30 s', JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('button')].filter(x => x.offsetParent).map(x => x.innerText.trim())))); await ctx.close(); continue; }
    const smp = []; for (let i = 0; i < 10; i++) { smp.push(await p.evaluate(() => { const x = [...document.querySelectorAll('button')].find(b => b.offsetParent && /^\s*Start the line\s*$/.test(b.innerText)); const r = x.getBoundingClientRect(), cx = r.x + r.width / 2, cy = r.y + r.height / 2, top = document.elementFromPoint(cx, cy);
      const an = x.getAnimations({ subtree: true }).map(a => (a.animationName || a.constructor.name) + ':' + (a.effect && a.effect.getTiming().iterations)), anc = []; for (let e = x.parentElement; e && anc.length < 6; e = e.parentElement) e.getAnimations().forEach(a => anc.push((e.className || e.tagName) + ':' + (a.animationName || '?')));
      return { box: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)], hit: top === x || x.contains(top), on: top ? (top.className || top.tagName) : null, an, anc: anc.slice(0, 4), live: !!(window.__sw && window.__sw.state && window.__sw.state().armed) }; })); await p.waitForTimeout(200); }
    const moved = smp.some(s => s.box.join() !== smp[0].box.join()), hits = smp.filter(s => s.hit).length, autoLive = smp.some(s => s.live);
    if (SHOT && sk === SK[0]) await p.screenshot({ path: SHOT + '-' + W + '-before.png' });
    const c = smp[smp.length - 1].box, cx = c[0] + c[2] / 2, cy = c[1] + c[3] / 2, tp = Date.now();
    if (MODE === 'mouse') await p.mouse.click(cx, cy); else if (MODE === 'touch') await p.touchscreen.tap(cx, cy);
    else { let k = 0; for (; k < 30; k++) { await p.keyboard.press('Tab'); if (await p.evaluate(() => /^\s*Start the line\s*$/.test((document.activeElement || {}).innerText || ''))) break; } await p.keyboard.press('Enter'); }
    const live = await p.waitForFunction(() => window.__sw && window.__sw.state && window.__sw.state().armed && window.__sw.state().cur, null, { timeout: 30000 }).then(() => Date.now() - tp, () => null);
    if (SHOT && sk === SK[0]) await p.screenshot({ path: SHOT + '-' + W + '-live.png' });
    const ok = live != null && !errs.length && hits === smp.length; if (!ok) bad++;
    console.log(ok ? 'ok  ' : 'FAIL', W, MODE, sk, 'Start seen ' + seen + ' ms; box ' + (moved ? 'MOVES ' + smp[0].box + ' -> ' + c : 'still ' + c) + '; centre is the button ' + hits + '/10' + (hits < 10 ? ' (on top: ' + smp.find(s => !s.hit).on + ')' : '') +
      '; animations ' + JSON.stringify(smp[0].an) + (smp[0].anc.length ? ' parents ' + JSON.stringify(smp[0].anc) : '') + (autoLive ? '; LIVE before the press' : '') + '; first live question ' + (live == null ? 'NEVER (30 s)' : live + ' ms after the press') + (errs.length ? '; page errors ' + errs[0] : ''));
    await ctx.close(); }
  console.log('FAILS', bad); await b.close(); srv.close(); })();
