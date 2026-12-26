const R = process.cwd(), K = require(R + '/v2/tests/k-abc-unit1.js');
(async () => { const { chromium } = require('playwright'), b = await chromium.launch(), out = [];
  for (const g of ['hear', 'build', 'blend']) { const { ctx, pg } = await K.open(b, process.env.DIST, 1366, 768, '/k-abc/play.html?u=pilot&g=' + g);
    await pg.waitForFunction(() => window.__abc && window.__abc.ready, null, { timeout: 60000 }); await pg.click('#play', { force: true }); const rec = [];
    for (let k = 0; k < 600; k++) { const s = await pg.evaluate(() => ({ name: window.__abc.name, step: window.__abc.step || 0, ph: window.__pilot && window.__pilot.phase, own: window.__pilot ? window.__pilot.own : 0, n: window.__abc.nextScreen() }));
      if (s.name === 'end' || rec.length >= 3) break; if (!s.n) { await pg.waitForTimeout(100); continue; }
      if (s.ph === 'own') { await pg.waitForTimeout(1200); const n0 = await pg.evaluate(() => window.__abc.said.length); await pg.click('#again', { force: true }); await pg.waitForTimeout(2500); rec.push('before step ' + s.step + ' (own ' + s.own + ', next ' + s.n.kind + '): ' + JSON.stringify(await pg.evaluate(n => window.__abc.said.slice(n), n0))); }
      const a = s.n; if (a.kind === 'drag') { await pg.mouse.move(a.x, a.y); await pg.mouse.down(); for (let i = 1; i <= 4; i++) await pg.mouse.move(a.x + (a.x2 - a.x) * i / 4, a.y + (a.y2 - a.y) * i / 4); await pg.mouse.up(); } else await pg.mouse.click(a.x, a.y);
      await pg.waitForFunction(x => (window.__abc.step || 0) !== x || window.__abc.name === 'end', s.step, { timeout: 15000, polling: 60 }).catch(() => {}); }
    out.push(g + ':\n  ' + rec.join('\n  ')); await ctx.close(); }
  console.log(out.join('\n')); await b.close(); })();
