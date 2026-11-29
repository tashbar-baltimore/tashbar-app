/* QUICK QUALITY GATE (HoS 2026-11-29): runs only tests/lib/obquality.js in about 15 seconds, so a builder can check lessons while writing them.
   node tools/lesson-redesign/qcheck.js [ID,ID-prefix,...]   (no ids: the whole gate). The full node tests/run.js (or the online test) is still the gate. */
const { chromium } = require('playwright');
const B = require('../../tests/lib/build.js'), FAKE = require('../audit/fake.js');
const IDS = String(process.argv[2] || '').split(',').filter(Boolean);
(async () => {
  const K = B.kid(), br = await chromium.launch();
  const ctx = await br.newContext({ viewport: { width: 1366, height: 768 } }); await ctx.addInitScript(FAKE, { tools: K.tools, parts: K.parts });
  const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 300)));
  await pg.route('**/*', r => r.request().url() === 'http://app.test/' ? r.fulfill({ contentType: 'text/html', body: K.page }) : r.abort());
  await pg.goto('http://app.test/');
  await pg.waitForFunction(() => window.TLT && typeof BANK_ALL !== 'undefined' && Object.keys(BANK_ALL).length > 500, null, { timeout: 180000 }); await pg.waitForTimeout(8000);
  const q = await require('../../tests/lib/obquality.js')(pg);
  const rel = s => !IDS.length || IDS.some(i => s.includes(i));
  q.fails.filter(rel).forEach(f => console.log('FAIL', f));
  q.oks.filter(rel).forEach(f => console.log('ok', String(f).slice(0, 300)));
  q.oks.filter(f => /^Quality gate/.test(f) && IDS.length).forEach(f => console.log('ok', f));
  console.log(q.fails.length ? q.fails.length + ' FAIL(S) in the whole gate' : 'quality gate: no fails');
  errs.forEach(e => console.log('PAGEERR', e));
  await br.close();
})();
