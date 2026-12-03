/* LOOK HARNESS for The Builders' Yard (Games G-E5; master prompt 2.0, gates 2, 4 and 6; model: tools/screens/midbar-dash.js).
   Plays the built sample as a made-up boy (?auto=1: reads each order, taps the pegs, one miss on purpose) at 1366x768 and 390x844,
   and saves a picture of each moment plus the numbers (frames a second, draw calls, the log) into <out dir>.
     node tools/game-yard/sample/build.js <sample dir>
     node tools/screens/yard.js <sample dir> <out dir> [scale] [extra query, e.g. flat=1]
   Pictures go to <out dir> only (never into the project). Prints any page error. */
'use strict';
const path = require('path'), fs = require('fs');
const [dir, outDir, sc, extra] = process.argv.slice(2), SLOW = 2;   /* the page runs every move twice as long (?slow=2) so a software GPU still catches each moment */ if (!dir || !outDir) { console.log('usage: node tools/screens/yard.js <sample dir> <out dir> [scale] [query]'); process.exit(1); }
fs.mkdirSync(outDir, { recursive: true });
const scale = Number(sc || 1), { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const shots = { wide: [1366, 768], phone: [390, 844] }, report = {};
  for (const [name, [w, h]] of Object.entries(shots)) {
    const pg = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale }), errs = [];
    pg.on('pageerror', (e) => errs.push(String(e))); pg.on('requestfailed', (r) => errs.push('request failed: ' + r.url().slice(0, 90))); pg.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
    await pg.goto('file://' + path.resolve(dir, 'index.html') + '?auto=1&slow=' + SLOW + (extra ? '&' + extra : ''));
    /* each picture is taken a set time after a moment in the game's log (the same moment at any speed) */
    const L = () => pg.evaluate(() => (window.YARD ? window.YARD.log : []));
    const when = async (fn, after, tag) => { const t0 = Date.now(); while (Date.now() - t0 < 90000) { const l = await L(); const hit = fn(l); if (hit) {
        await pg.waitForFunction((at) => performance.now() >= at, hit.t + after * SLOW, { polling: 50, timeout: 60000 }).catch(() => {});   /* the page's own clock: after = ms after that moment */
        return pg.screenshot({ path: path.join(outDir, name + '-' + tag + '.png') }); } await pg.waitForTimeout(150); } errs.push('no moment for ' + tag); };
    const nth = (l, k, i, f) => l.filter((x) => x.k === k && (!f || f(x)))[i];
    await when((l) => nth(l, 'item', 0), 1500, 'order');
    await when((l) => nth(l, 'answer', 0), 100, 'loaded');
    await when((l) => nth(l, 'answer', 0), 1800, 'lift');
    await when((l) => nth(l, 'item', 1), 2200, 'next');
    await when((l) => nth(l, 'answer', 0, (x) => !x.ok), 900, 'miss-why');
    await when((l) => nth(l, 'answer', 0, (x) => x.retry), 200, 'fixed');
    await when((l) => nth(l, 'item', 4), 1500, 'later');
    await when((l) => nth(l, 'end', 0), 2800, 'end');
    report[name] = { errors: errs, state: await pg.evaluate(() => window.YARD && window.YARD.state()), log: await pg.evaluate(() => (window.YARD ? window.YARD.log : []).filter((l) => l.k !== 'peg')) };
    await pg.close();
  }
  await browser.close();
  fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(report, null, 1));
  for (const [n, r] of Object.entries(report)) console.log(n, 'errors:', r.errors.length, r.errors.slice(0, 3).join(' | '), 'state:', JSON.stringify(r.state));
})().catch((e) => { console.error(e); process.exit(1); });
