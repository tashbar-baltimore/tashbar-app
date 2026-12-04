// Looks at the camp demo as a boy would: node shoot.js <demo dir> <shots dir> [w h] [only]
// Uses Playwright (PLAYWRIGHT=path to the playwright module if it is not installed here).
const path = require('path'), fs = require('fs');
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const DEMO = path.resolve(process.argv[2]), OUT = path.resolve(process.argv[3]), W = +process.argv[4] || 1366, H = +process.argv[5] || 768, ONLY = process.argv[6] || '';
const tag = W < H ? 'phone-' : ''; fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--allow-file-access-from-files'] });
  const want = (n) => !ONLY || ONLY.split(',').includes(n);
  const open = async (q) => { const pg = await b.newPage({ viewport: { width: W, height: H } }); const errs = [];
    pg.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.text()); }); pg.on('pageerror', (e) => errs.push(String(e)));
    await pg.goto('file://' + path.join(DEMO, 'index.html') + '?test&mute&' + q); await pg.waitForFunction(() => document.body.classList.contains('ready'), null, { timeout: 90000 });
    pg.errs = errs; return pg; };
  const run = async (pg, ms) => { await pg.evaluate((s) => __camp.debug.advance(s), ms / 1000); await pg.waitForTimeout(500); };
  const snap = async (pg, n) => { await pg.screenshot({ path: path.join(OUT, tag + n + '.png') }); console.log('shot', tag + n, pg.errs.length ? pg.errs.slice(0, 3) : ''); };
  if (want('empty')) { const pg = await open('state=empty&light=60'); await run(pg, 1500); await snap(pg, '01-empty'); await pg.close(); }
  if (want('some')) { const pg = await open('state=some&light=120'); await run(pg, 1500); await snap(pg, '02-some');
    await pg.evaluate(() => __camp.debug.tap('well')); await run(pg, 1200); await snap(pg, '03-card');
    await pg.click('.mc-yes'); await run(pg, 450); await snap(pg, '04-orbs-fly');
    await run(pg, 750); await snap(pg, '05-rising'); await run(pg, 2500); await snap(pg, '06-built');
    await pg.close(); }
  if (want('need')) { const pg = await open('state=some&light=10'); await run(pg, 800); await pg.evaluate(() => __camp.debug.tap('tent2')); await run(pg, 800); await snap(pg, '07-need-more'); await pg.close(); }
  if (want('walk')) { const pg = await open('state=some&light=120'); await run(pg, 800);
    await pg.evaluate(() => __camp.debug.walkTo(-3, -9)); await run(pg, 1500); await snap(pg, '08-walk-away');
    await pg.evaluate(() => __camp.debug.walkTo(3, 7)); await run(pg, 2000); await snap(pg, '09-walk-toward'); await pg.close(); }
  if (want('full')) { const pg = await open('state=full&light=200'); await run(pg, 2000); await snap(pg, '10-full-dusk');
    await pg.evaluate(() => __camp.debug.tap('pen')); await run(pg, 900); await snap(pg, '11-full-upgrade-card'); await pg.close(); }
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
