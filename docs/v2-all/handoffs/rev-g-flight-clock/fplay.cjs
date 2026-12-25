// 3CC REV-G-FLIGHT-CLOCK: Valley Flight R3 (night boat + rope) at a capped frame rate; rope by his own controls with one short-rope miss.
// usage: node fplay.cjs <port> <fps> <1366|390>. Times every scripted move (W.sail/rope/drop/through/fly) in real seconds.
const { chromium } = require('playwright'); const fs = require('fs'); const [port = '8476', fps = '4', W = '1366', lv = 'R3'] = process.argv.slice(2); const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const helper = fs.readFileSync('/tmp/claude-0/s/410353458362/scratchpad/fc/v2/tests/flight.js', 'utf8').match(/content: `([\s\S]*?)` \}\)/)[1]; // answer lookup only (__right/__wrong)
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] }); const touch = W === '390';
  const ctx = await b.newContext(touch ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } : { viewport: { width: 1366, height: 768 } });
  await ctx.addInitScript((fps) => { const raf = window.requestAnimationFrame.bind(window); let last = 0; window.requestAnimationFrame = (f) => raf(function tick(t) { if (t - last >= 1000 / fps - 2) { last = t; f(t); } else raf(tick); }); }, +fps);
  await ctx.addInitScript(() => { const said = window.__said = []; const ss = { speaking: false, pending: false, paused: false, getVoices: () => [], cancel() {}, pause() {}, resume() {}, addEventListener() {}, removeEventListener() {},
    speak(u) { said.push(u.text); setTimeout(() => { u.onstart && u.onstart({}); }, 30); setTimeout(() => { u.onend && u.onend({}); u.dispatchEvent && u.dispatchEvent(new Event('end')); }, 300 + 60 * (u.text || '').length); } };
    Object.defineProperty(window, 'speechSynthesis', { value: ss, configurable: true }); });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
  await p.goto('http://localhost:' + port + '/games/flight/index.html?lv=G1'); await p.waitForFunction(() => window.__flight, null, { timeout: 60000, polling: 250 }); await p.addScriptTag({ content: helper });
  await p.evaluate(() => { const W = window.__flight.W; window.__mv = []; ['sail', 'rope', 'drop', 'through', 'fly'].forEach(k => { const o = W[k]; if (typeof o !== 'function') return; W[k] = function () { const t0 = performance.now(), r = o.apply(this, arguments); Promise.resolve(r).then(() => window.__mv.push(k + ' ' + ((performance.now() - t0) / 1000).toFixed(1))); return r; }; }); });
  const armed = () => p.waitForFunction(() => { const s = window.__flight.state(); return (s.armed && s.cur && s.cur.ok == null && !((()=>{const m=document.querySelector('.gk-miss');return !!(m&&m.getClientRects().length&&getComputedStyle(m).visibility!=='hidden')})())) || document.querySelector('.fl-end'); }, null, { timeout: 60000, polling: 250 }).catch(async (e) => { await p.screenshot({ path: 'shots/fplay-stuck.png' }); throw new Error('stuck: ' + JSON.stringify(await p.evaluate(() => ({ s: window.__flight.state().stage, armed: window.__flight.state().armed, said: window.__said.slice(-4), cur: window.__flight.state().cur, miss: !!(()=>{const m=document.querySelector('.gk-miss');return !!(m&&m.getClientRects().length&&getComputedStyle(m).visibility!=='hidden')})(), body: document.body.innerText.slice(0, 200) })))); });
  await armed(); await p.evaluate((lv) => { window.__flight.state().P.floodSeen = 1; window.__flight.start(lv); }, lv); await p.waitForFunction((lv) => { const c = window.__flight.state().cur; return c && c.lv === lv; }, lv, { timeout: 60000, polling: 250 });
  const tap = async (sel) => { const x = await (await p.$(sel)).boundingBox(); if (touch) await p.touchscreen.tap(x.x + x.width / 2, x.y + x.height / 2); else await p.mouse.click(x.x + x.width / 2, x.y + x.height / 2); };
  var T0 = Date.now(); const log = []; const _p = log.push.bind(log); log.push = (x) => { console.error(((Date.now() - T0) / 1000).toFixed(0) + 's ' + x); return _p(x); }; let ropes = 0; var T0 = Date.now();
  for (let k = 0; k < 30 && Date.now() - T0 < 1100000; k++) {
    const ok = await armed().then(() => true, () => false); if (!ok) { log.push('no new turn in 60 s; screen: ' + (await p.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(0, 260)))); await p.screenshot({ path: 'shots/fplay-' + W + '-' + port + '.png' }); break; } if (await p.$('.fl-end')) break;
    const s = await p.evaluate(() => { const c = window.__flight.state().cur; return { kind: c.kind, lv: c.lv, i: c.i, q: (document.querySelector('.fl-qt h2') || {}).textContent }; });
    if (s.lv !== lv) break;
    const t1 = Date.now();
    if (s.kind === 'rope') { const d = await p.evaluate(() => +window.__right().key); const n = ropes++ === 0 ? d - 1 : d;
      if (!touch) await p.keyboard.press(n === 10 ? '0' : String(n)); else { let now = +(await p.textContent('#reeln')); while (now !== n) { await tap(now < n ? '#reelup' : '#reeldn'); now = +(await p.textContent('#reeln')); } }
      if (touch) await tap('#reelgo'); else await p.keyboard.press('Enter');
      log.push('rope ' + n + ' of ' + d + (n === d ? ' (right)' : ' (short, miss)'));
    } else { const a = await p.evaluate(() => { const a = window.__right(); window.__flight.choose(a.key, a.w); return a.key; }); log.push(s.kind + ' ' + a + ' (right, via choose)'); }
    await p.waitForFunction(() => { const s = window.__flight.state(); return (()=>{const m=document.querySelector('.gk-miss');return !!(m&&m.getClientRects().length&&getComputedStyle(m).visibility!=='hidden')})() || document.querySelector('.fl-end') || (s.cur && s.cur.ok != null) || !s.armed; }, null, { timeout: 60000, polling: 250 }).catch(() => {});
    await p.waitForFunction(() => (()=>{const m=document.querySelector('.gk-miss');return !!(m&&m.getClientRects().length&&getComputedStyle(m).visibility!=='hidden')})() || document.querySelector('.fl-end') || window.__flight.state().armed, null, { timeout: 120000, polling: 250 }).catch(() => {});
    const miss = await p.$('.gk-miss:visible'); if (miss) { log.push('  miss card: ' + (await miss.textContent()).replace(/\s+/g, ' ').slice(0, 120)); await tap('.gk-miss .gk-gotit'); }
    log[log.length - (miss ? 2 : 1)] += '  [' + ((Date.now() - t1) / 1000).toFixed(1) + ' s to next turn]';
  }
  const st = await p.evaluate(() => ({ mv: window.__mv, saved: window.__flight.state().P.saved, end: (document.querySelector('.fl-end') || {}).textContent }));
  console.log(JSON.stringify({ port, fps: +fps, W, secs: ((Date.now() - T0) / 1000).toFixed(0), log, moves: st.mv, saved: st.saved, end: st.end && st.end.replace(/\s+/g, ' ').slice(0, 200), errs }, null, 1)); await b.close(); })();
