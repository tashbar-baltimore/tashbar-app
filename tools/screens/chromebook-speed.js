/* CHROMEBOOK SPEED (Esti 2026-11-30): the boy's home as a MADE-UP boy with the world pictures, CPU slowed 4x like a school Chromebook,
   idle 10 s. Prints busy time (long tasks), frames a second, blur layers, running animations, hidden nodes, memory; saves OUT/home-g<GRADE>.png.
   Run: node tools/screens/chromebook-speed.js <repo path> [grade]. Measure before and after every change to the shell. */
const REPO = process.argv[2], GR = +(process.argv[3] || 4), OUT = process.env.OUT || require('os').tmpdir(); const S = require(REPO + '/tests/lib/screens.js');
(async () => {
  /* Timers: every setInterval is wrapped from the first line of the page, so we can count which ones still fire and how long they take. */
  const init = () => { const T = window.__tm = {}, si = window.setInterval.bind(window);
    window.setInterval = (fn, ms, ...a) => { if (typeof fn !== 'function') return si(fn, ms, ...a); const k = (String(fn.__src || fn).replace(/\s+/g, ' ').slice(0, 70)) + ' @' + ms;
      const r = T[k] = T[k] || { n: 0, ms: 0, made: 0 }; r.made++; return si(function () { if (window.__tmOn) { r.n++; const t = performance.now(); try { return fn.apply(this, arguments); } finally { r.ms += performance.now() - t; } } return fn.apply(this, arguments); }, ms, ...a); };
    window.__mo = 0; const MO = window.MutationObserver; if (MO) window.MutationObserver = class extends MO { constructor(cb) { super(function () { if (window.__tmOn) window.__mo++; return cb.apply(this, arguments); }); } }; };
  const { browser, pg, errs } = await S.kidPage({ width: 1366, height: 768, pics: true, grade: GR, init });
  const cdp = await pg.context().newCDPSession(pg); await cdp.send('Performance.enable');
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await pg.evaluate(() => { window.__lt = []; new PerformanceObserver(l => l.getEntries().forEach(e => window.__lt.push(e.duration))).observe({ type: 'longtask', buffered: false });
    window.__fr = 0; const f = () => { window.__fr++; requestAnimationFrame(f); }; requestAnimationFrame(f); for (const k in window.__tm) { window.__tm[k].n = 0; window.__tm[k].ms = 0; } window.__mo = 0; window.__tmOn = 1; });
  const t0 = Date.now(); await pg.waitForTimeout(10000); const secs = (Date.now() - t0) / 1000;
  const m = await cdp.send('Performance.getMetrics'); const M = {}; m.metrics.forEach(x => M[x.name] = x.value);
  const info = await pg.evaluate(secs => {
    const all = [...document.querySelectorAll('*')], vis = all.filter(e => e.offsetParent || e === document.body);
    const cs = all.map(e => getComputedStyle(e));
    const blur = cs.filter(s => s.backdropFilter && s.backdropFilter !== 'none').length, filt = cs.filter(s => s.filter && s.filter !== 'none').length;
    const anim = document.getAnimations().length, imgs = [...document.images], big = imgs.filter(i => i.naturalWidth * i.naturalHeight > 2e6);
    const hidden = all.length - vis.length, canv = document.querySelectorAll('canvas').length;
    const ids = ['sh-home', 'gm', 'w3d', 'sg6bg', 'hl', 'app'].map(i => i + ':' + (document.getElementById(i) ? (document.getElementById(i).offsetParent ? 'shown' : 'hidden') : '-'));
    return { nodes: all.length, hiddenNodes: hidden, blurLayers: blur, filterLayers: filt, animations: anim, canvases: canv, images: imgs.length, bigImages: big.length,
      bigImgMP: Math.round(big.reduce((a, i) => a + i.naturalWidth * i.naturalHeight, 0) / 1e6), fps: Math.round(window.__fr / secs), longTasks: window.__lt.length, longMs: Math.round(window.__lt.reduce((a, b) => a + b, 0)),
      intervals: Object.values(window.__tm).filter(r => r.n).length, intervalRuns: Object.values(window.__tm).reduce((a, r) => a + r.n, 0), intervalMs: Math.round(Object.values(window.__tm).reduce((a, r) => a + r.ms, 0)), observerRuns: window.__mo,
      topTimers: Object.entries(window.__tm).filter(e => e[1].n).sort((a, b) => b[1].ms - a[1].ms).slice(0, +(window.__TOP || 40)).map(e => Math.round(e[1].ms) + 'ms ' + e[1].n + 'x ' + e[0]), styles: document.styleSheets.length, cssRules: [...document.styleSheets].reduce((a, s) => { try { return a + s.cssRules.length; } catch (e) { return a; } }, 0), parts: ids };
  }, secs);
  info.jsHeapMB = Math.round(M.JSHeapUsedSize / 1048576); info.layoutsPerSec = Math.round(M.LayoutCount / 1) ; info.recalcStyle = Math.round(M.RecalcStyleCount);
  console.log(JSON.stringify(info, null, 1)); await pg.screenshot({ path: OUT + '/home-g' + GR + '.png' }); if (errs.length) console.log('errs', errs.slice(0, 3)); await browser.close();
})();
