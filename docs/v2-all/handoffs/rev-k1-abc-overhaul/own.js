/* REV-K1-ABC-OVERHAUL reviewer play (own). Real speed (no fast), cold. node own.js <g> <w> <h> [touch]  (run from the worktree root) */
const R = process.cwd(), K = require(R + '/v2/tests/k-abc-unit1.js'), fs = require('fs'), path = require('path');
const [g, w, h, tch] = [process.argv[2], +process.argv[3], +process.argv[4], process.argv[5] === 'touch'];
const SH = path.join(__dirname, 'shots'), out = [], note = m => { out.push(m); };
(async () => {
  const { chromium } = require('playwright'), b = await chromium.launch(), dist = process.env.DIST || K.build();
  const { ctx, pg, errs, outside } = await K.open(b, dist, w, h, '/k-abc/play.html?u=pilot&g=' + g, tch ? { hasTouch: true, isMobile: true } : {});
  const reqs = []; pg.on('request', r => { const u = r.url(); if (!/v2\.test\/(k-abc|pics|sounds|models|stage|fonts|app)|^data:|v2\.test\/[a-z0-9-]+\.(js|css|webp|png|glb|mp3|ogg|woff2?)/.test(u)) reqs.push(r.method() + ' ' + u.slice(0, 90)); });
  await pg.waitForFunction(() => window.__abc && window.__abc.ready, null, { timeout: 60000 });
  const t0 = Date.now(), T = () => ((Date.now() - t0) / 1000).toFixed(1); let shotN = 0;
  const shot = async nm => { await pg.screenshot({ path: path.join(SH, `${g}-${w}-${String(++shotN).padStart(2, '0')}-${nm}.png`) }); };
  await shot('start'); if (tch) await pg.tap('#play', { force: true }); else await pg.click('#play', { force: true });
  const st = () => pg.evaluate(() => ({ name: window.__abc.name, step: window.__abc.step || 0, ph: window.__pilot && window.__pilot.phase, n: window.__abc.nextScreen(), w: window.__abc.wrongScreen && window.__abc.wrongScreen(), m: window.__pilot ? window.__pilot.misses : 0, own: window.__pilot ? window.__pilot.own : 0 }));
  const act = async a => { if (a.kind === 'drag') { if (tch) { await pg.touchscreen.tap(Math.round(a.x), Math.round(a.y)); return; } await pg.mouse.move(a.x, a.y); await pg.mouse.down(); for (let i = 1; i <= 6; i++) { await pg.mouse.move(a.x + (a.x2 - a.x) * i / 6, a.y + (a.y2 - a.y) * i / 6); await pg.waitForTimeout(30); } await pg.mouse.up(); } else if (tch) await pg.touchscreen.tap(Math.round(a.x), Math.round(a.y)); else await pg.mouse.click(a.x, a.y); };
  /* the demo: does it move with no voice? sample the pixels twice during the demo */
  await pg.waitForFunction(() => window.__pilot && window.__pilot.phase === 'demo', null, { timeout: 30000 }).catch(() => {});
  await pg.waitForTimeout(2500); const d1 = await pg.screenshot(); await shot('demo-a'); await pg.waitForTimeout(1200); const d2 = await pg.screenshot(); await shot('demo-b');
  note('demo frames differ: ' + !d1.equals(d2));
  const demoStart = Date.now(); await pg.waitForFunction(() => window.__pilot.phase !== 'demo', null, { timeout: 90000 }).catch(() => {}); note('demo lasted ' + ((Date.now() - demoStart) / 1000 + 3.7).toFixed(1) + ' s with no voice');
  let missesWanted = g === 'hear' ? [1, 2] : [1], ownItem = -1, lastOwn = -1, wrongDone = 0, again = false, guidedShot = false, ownShot = 0;
  for (let guard = 0; guard < 4000 && Date.now() - t0 < 8 * 60000; guard++) {
    const s = await st(); if (s.name === 'end') break; if (!s.n) { await pg.waitForTimeout(100); continue; }
    if (s.ph === 'guided' && !guidedShot) { guidedShot = true; await shot('guided'); }
    if (s.ph === 'own' && !again) { again = true; const n0 = await pg.evaluate(() => window.__abc.said.length); await pg.waitForTimeout(500); if (tch) await pg.tap('#again', { force: true }); else await pg.click('#again', { force: true }); await pg.waitForTimeout(2500);
      const said = await pg.evaluate(n => window.__abc.said.slice(n), n0); note('hear-it-again said: ' + JSON.stringify(said));
      const txt = await pg.evaluate(() => [...document.querySelectorAll('body *')].filter(e => e.children.length === 0 && e.offsetParent && e.innerText && e.innerText.trim() && getComputedStyle(e).visibility !== 'hidden' && +getComputedStyle(e).opacity > 0.1).map(e => e.innerText.trim()).slice(0, 12)); note('visible words in his own part: ' + JSON.stringify(txt)); await shot('own'); continue; }
    if (s.ph === 'own' && s.own !== lastOwn) { lastOwn = s.own; ownItem++; wrongDone = 0; if (ownShot < 2 && ownItem > 0) { ownShot++; await shot('own' + ownItem); } }
    const want = s.ph === 'own' && (g !== 'blend' || s.n.kind === 'tap') ? (missesWanted[ownItem] || 0) : 0;
    let a = s.n; if (wrongDone < want && s.w) { a = s.w; wrongDone++; note(T() + ' wrong on own item ' + ownItem); }
    await act(a);
    if (a === s.w) { await pg.waitForFunction(m => window.__pilot.misses > m, s.m, { timeout: 15000, polling: 60 }).catch(() => {}); if (wrongDone === 2) await shot('reteach'); await pg.waitForTimeout(300); }
    else await pg.waitForFunction(x => (window.__abc.step || 0) !== x || window.__abc.name === 'end', s.step, { timeout: 15000, polling: 60 }).catch(() => {});
  }
  await pg.waitForTimeout(1500); await shot('end');
  const P = await pg.evaluate(() => Object.assign({}, window.__pilot, { log: undefined, said: window.__abc.said.slice(), rounds: window.__abc.rounds, firstTry: window.__abc.firstTry, quiet: window.TLS ? !!window.TLS.pilotQuiet : 'noTLS' }));
  note('time ' + T() + ' s; done ' + P.done + ' stars ' + P.stars + ' own ' + P.own + ' first ' + P.ownFirst + ' helped ' + P.helped + ' reteach ' + P.reteach + ' guided ' + P.guided + ' misses ' + P.misses + ' engine ' + P.firstTry + '/' + P.rounds + ' TLS ' + P.quiet);
  note('lines (' + P.said.length + '): ' + P.said.join(' | '));
  note('long lines: ' + JSON.stringify(P.said.filter(t => t.split(/\s+/).length > 10)));
  note('errors ' + errs.length + ' ' + errs.join(' | ') + '; outside hosts ' + JSON.stringify([...new Set(outside)]) + '; other requests ' + JSON.stringify(reqs.slice(0, 8)));
  console.log(g + ' ' + w + (tch ? ' touch' : '') + '\n' + out.join('\n')); await ctx.close(); await b.close();
})();
