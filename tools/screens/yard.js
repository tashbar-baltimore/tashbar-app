/* LOOK HARNESS for The Builders' Yard (Games G-E5; master prompt 2.0, gates 2, 4 and 6; model: tools/screens/midbar-dash.js).
   Plays the built sample as a made-up boy (?auto=1: reads each order, taps the pegs, one miss on purpose) at 1366x768 and 390x844,
   and saves a picture of each moment plus the numbers (frames a second, draw calls, the log) into <out dir>.
     node tools/game-yard/sample/build.js <sample dir>
     node tools/screens/yard.js <sample dir> <out dir> [scale] [extra query, e.g. flat=1]
   Pictures go to <out dir> only (never into the project). Prints any page error. */
'use strict';
const path = require('path'), fs = require('fs');
const [dir, outDir, sc, extra] = process.argv.slice(2); if (!dir || !outDir) { console.log('usage: node tools/screens/yard.js <sample dir> <out dir> [scale] [query]'); process.exit(1); }
fs.mkdirSync(outDir, { recursive: true });
const scale = Number(sc || 1), { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const shots = { wide: [1366, 768], phone: [390, 844] }, report = {};
  for (const [name, [w, h]] of Object.entries(shots)) {
    const pg = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale }), errs = [];
    pg.on('pageerror', (e) => errs.push(String(e))); pg.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
    await pg.goto('file://' + path.resolve(dir, 'index.html') + '?auto=1' + (extra ? '&' + extra : ''));
    const at = [[1800, 'order'], [4600, 'open'], [6800, 'loaded'], [8600, 'lift'], [12500, 'miss-why'], [16500, 'fixed'], [23000, 'next'], [34000, 'course']];
    let t = 0; for (const [ms, tag] of at) { await pg.waitForTimeout(ms - t); t = ms; await pg.screenshot({ path: path.join(outDir, name + '-' + tag + '.png') }); }
    report[name] = { errors: errs, state: await pg.evaluate(() => window.YARD && window.YARD.state()), log: await pg.evaluate(() => (window.YARD ? window.YARD.log : []).filter((l) => l.k !== 'peg')) };
    await pg.close();
  }
  await browser.close();
  fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(report, null, 1));
  for (const [n, r] of Object.entries(report)) console.log(n, 'errors:', r.errors.length, r.errors.slice(0, 3).join(' | '), 'state:', JSON.stringify(r.state));
})().catch((e) => { console.error(e); process.exit(1); });
