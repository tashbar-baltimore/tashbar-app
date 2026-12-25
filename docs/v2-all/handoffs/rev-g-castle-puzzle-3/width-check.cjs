/* REV-G-CASTLE-PUZZLE-3 width check: serve the repo root on 8875 (python3 -m http.server 8875), then node width-check.cjs. Prints the castle canvas left edge and width in the courtyard and the Gate Wing. Before CASTLE-WIDTH.patch: 1366x768 cvX 731 cvW 626; after: cvX 9 cvW 1348. */
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const out = {};
 for (const [w,h,pv] of [[1366,768,3],[1280,800,3],[1920,1080,3]]) {
  const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage();
  await p.goto(`http://localhost:8875/v2/app/lab/castle-puzzle-${pv}/index.html`); await p.waitForFunction(() => window.CASTLE);
  await p.click('#cGo'); await p.waitForTimeout(500);
  const m = async () => p.evaluate(() => { const c = document.getElementById('cv').getBoundingClientRect(), s = document.getElementById('say'); return { cvX: Math.round(c.left), cvW: Math.round(c.width), say: getComputedStyle(s).display }; });
  const a = await m(); const c = await p.evaluate(([x, y]) => CASTLE.toClient(x, y), [3.5, 0.5]); await p.mouse.click(c.x, c.y);
  const seq = []; for (let i = 0; i < 12; i++) { await p.waitForTimeout(400); seq.push(await m()); }
  out[`${w}x${h} p${pv}`] = { court: a, wing: [...new Set(seq.map(x => JSON.stringify(x)))] };
  if (w === 1366 && pv === 3) await p.screenshot({ path: 'lay-1366-p3.png' }); if (w === 1366 && pv === 2) await p.screenshot({ path: 'lay-1366-p2.png' });
 } console.log(JSON.stringify(out, null, 1)); await b.close(); })();
