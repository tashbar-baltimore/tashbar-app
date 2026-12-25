/* node krun.js <tree> [silent]  : runs v2/tests/k-abc-paths.js; silent = the device voice never answers (no events), as on GitHub's runners */
const { chromium } = require('playwright'); const [tree, mode] = process.argv.slice(2);
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const nc = b.newContext.bind(b); const prox = new Proxy(b, { get: (t, k) => k === 'newContext' ? async (o) => { const c = await nc(o);
    if (mode === 'silent') await c.addInitScript(() => { try { const ss = window.speechSynthesis; if (ss) { ss.speak = () => {}; ss.cancel = () => {}; } } catch (e) {} });
    if (mode === 'probe') await c.addInitScript(() => { try { const ss = window.speechSynthesis, o = ss.speak.bind(ss); window.__spk = []; ss.speak = u => { const t0 = performance.now(); ['end', 'error', 'start'].forEach(e => u.addEventListener(e, () => (top.__spk || window.__spk).push(e + ' ' + Math.round(performance.now() - t0)))); o(u); }; } catch (e) {} });
    const np = c.newPage.bind(c); c.newPage = async () => { const pg = await np(); if (process.env.THROTTLE) { const cd = await c.newCDPSession(pg); await cd.send('Emulation.setCPUThrottlingRate', { rate: +process.env.THROTTLE }); } return pg; };
    c.on('close', () => console.error('ctx', (o && o.viewport ? o.viewport.width : '?'), Math.round((Date.now() - c.__t) / 1000) + ' s')); c.__t = Date.now(); return c; } : (typeof t[k] === 'function' ? t[k].bind(t) : t[k]) });
  const t0 = Date.now(); const r = await require(tree + '/v2/tests/k-abc-paths.js')(prox); await b.close();
  console.log(JSON.stringify({ tree, mode, thr: process.env.THROTTLE || 1, only: process.env.KPATHONLY, secs: Math.round((Date.now() - t0) / 1000), oks: r.oks.map(x => x.slice(0, 160)), fails: r.fails.map(x => x.slice(0, 400)) }));
})();
