/* keys only, build: the ring decides; on a miss move it on (a boy sees the ring). node keys.js (from worktree) */
const R = process.cwd(), K = require(R + '/v2/tests/k-abc-unit1.js');
(async () => { const { chromium } = require('playwright'), b = await chromium.launch(), res = [];
  for (let run = 0; run < 3; run++) { const { ctx, pg, errs } = await K.open(b, process.env.DIST, 1366, 768, '/k-abc/play.html?u=pilot&g=build&fast=1');
    await pg.waitForFunction(() => window.__abc && window.__abc.ready, null, { timeout: 60000 }); await pg.focus('#play'); await pg.keyboard.press('Enter');
    let presses = 0; const t0 = Date.now();
    while (Date.now() - t0 < 120000) { const s = await pg.evaluate(() => ({ name: window.__abc.name, foc: window.__pilot && window.__pilot.focus, ph: window.__pilot && window.__pilot.phase, m: window.__pilot ? window.__pilot.misses : 0, step: window.__abc.step || 0, nx: (() => { const x = window.__abc.next; const f = x && (x.from || x.at); return f && f.data ? (f.data.head ? 'head' : f.name + (f.data.k != null ? f.data.k : '')) : null; })() }));
      if (s.name === 'end') break; if (!s.foc || !s.nx) { await pg.waitForTimeout(80); continue; }
      if (s.foc !== s.nx) { await pg.keyboard.press('ArrowRight'); presses++; await pg.waitForTimeout(40); continue; }
      await pg.keyboard.press('Enter'); presses++;
      const r = await pg.waitForFunction(x => (window.__abc.step || 0) !== x.step || window.__abc.name === 'end' || window.__pilot.misses > x.m, s, { timeout: 8000, polling: 50 }).then(() => pg.evaluate(m => window.__pilot.misses > m, s.m)).catch(() => false);
      if (r) { await pg.waitForTimeout(600); await pg.keyboard.press('ArrowRight'); presses++; } }
    const p = await pg.evaluate(() => Object.assign({}, window.__pilot, { log: undefined }));
    res.push('run ' + run + ': done ' + p.done + ' own ' + p.ownFirst + '/' + p.own + ' helped ' + p.helped + ' misses ' + p.misses + ' reteach ' + p.reteach + ' presses ' + presses + ' errs ' + errs.length); await ctx.close(); }
  console.log(res.join('\n')); await b.close(); })();
