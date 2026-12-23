// Hover Run no-input run (race6 before / race7 after). Usage: node passive.js <url> <w> <h> [secs] [shot.png]
// no-input run: open page, never press anything, record score over time
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const [url, w, h, secs, shot] = [process.argv[2], +process.argv[3], +process.argv[4], +(process.argv[5]||90), process.argv[6]];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: w, height: h } }); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.goto(url); const t0 = Date.now(); const samples = [];
  while (Date.now() - t0 < secs * 1000) { await p.waitForTimeout(5000);
    const s = await p.evaluate(() => ({ s: window.__race && +window.__race.P.s.toFixed(0), gates: document.getElementById('gates').textContent, crosses: (window.__r5 || window.__r7 || {}).crosses ? (window.__r5 || window.__r7).crosses.length : null, nones: window.__r7 ? window.__r7.nones : null, fps: window.__race && window.__race.M && window.__race.M ? window.__race.M.fps : null, done: !!(window.__raceLog) }));
    samples.push(s); if (s.done) break; }
  if (shot) await p.screenshot({ path: shot });
  const last = samples[samples.length - 1];
  console.log(JSON.stringify({ url, w, h, secs: (Date.now() - t0) / 1000, last, samples: samples.map(x => x.gates + '@' + x.s), errs }));
  await b.close(); })();
