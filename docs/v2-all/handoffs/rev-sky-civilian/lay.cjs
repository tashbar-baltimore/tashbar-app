const { chromium } = require('playwright'); const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const out = [];
  for (const game of ['valley', 'relief']) for (const [w, h, z, t] of [[1366, 768, 1, 0], [1366, 768, 1.25, 0], [1366, 768, 1.5, 0], [1280, 720, 1.5, 0], [1920, 1080, 1.5, 0], [390, 844, 1, 1], [390, 844, 1.5, 1], [360, 640, 1, 1], [768, 1024, 1, 1]]) {
    const p = await (await b.newContext({ viewport: { width: Math.round(w / z), height: Math.round(h / z) }, deviceScaleFactor: z, hasTouch: !!t, isMobile: !!t })).newPage();
    await p.goto(`http://localhost:8471/lab/sky1/${game}.html?snd=0&n=6`); await p.waitForFunction(() => window.__models, null, { timeout: 90000 }); await sleep(800);
    if (t) await p.tap('#stGo'); else await p.keyboard.press('Enter'); await sleep(2500);
    const r = await p.evaluate(() => { const ids = ['leftB', 'rightB', 'fastB', 'slowB', 'boostB', 'dropB', 'pause', 'card', 'hold', 'hudN']; const res = { css: innerWidth + 'x' + innerHeight, hidden: [], off: [] };
      for (const id of ids) { const el = document.getElementById(id); if (!el) continue; const q = el.getBoundingClientRect(); if (!q.width) continue; if (q.left < 0 || q.top < 0 || q.right > innerWidth || q.bottom > innerHeight) res.off.push(id);
        if (/B$|pause/.test(id)) { const pts = [[0.5, 0.5], [0.2, 0.5], [0.8, 0.5]]; const cov = pts.filter(([fx, fy]) => { const e = document.elementFromPoint(q.x + q.width * fx, q.y + q.height * fy); return !(e && (e === el || el.contains(e))); }).length; if (cov) { const e = document.elementFromPoint(q.x + q.width / 2, q.y + q.height / 2); res.hidden.push(id + ' ' + cov + '/3 covered by ' + (e ? (e.id || e.className || e.tagName) : 'none')); } } }
      return res; });
    out.push(game + ' ' + w + 'x' + h + '@' + z + (t ? ' touch' : '') + ' css ' + r.css + ' hidden:' + JSON.stringify(r.hidden) + ' off:' + JSON.stringify(r.off));
    if ((r.hidden.length || r.off.length) && !t) await p.screenshot({ path: `shots/lay-${game}-${w}-${z}.png` }); await p.close(); }
  console.log(out.join('\n')); await b.close(); })();
