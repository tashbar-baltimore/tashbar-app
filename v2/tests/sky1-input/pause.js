// Sky Command (lab/sky1): exact pause, thinking-time freeze with no input (no answer, no eagle change), parts 1 and 3. node pause.js <base url> <w> <h>
const { chromium } = require('playwright');
const [base, W, H] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] }); const out = {};
  for (const part of [1, 3]) {
    const p = await (await b.newContext({ viewport: { width: +W, height: +H } })).newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
    await p.goto(base + '?level=1&part=' + part); await p.waitForTimeout(2500); await p.keyboard.press('Enter');
    const st = () => p.evaluate(() => Object.assign(window.__sky.state(), { t: +window.__P.t.toFixed(2), eg: window.__sky.EG.map((g) => +g.d.toFixed(2)), money: (window.STAGE && window.STAGE.money) || null, n: window.__log.filter((x) => x.a != null).length }));
    // wait for the first non-worked choice, still far
    for (let i = 0; i < 80; i++) { const s = await st(); if (s.cur && !s.cur.worked && !s.cur.done && s.cur.dist > 25) break; await p.waitForTimeout(250); }
    await p.keyboard.press('KeyP'); await p.waitForTimeout(400); const a = await st(); await p.waitForTimeout(4000); const b1 = await st(); const shown = await p.evaluate(() => document.getElementById('paused').style.display);
    await p.keyboard.press('Enter'); await p.waitForTimeout(1000); const c = await st();
    // idle: no input for 45 s
    await p.waitForTimeout(40000); const d = await st(); await p.waitForTimeout(8000); const e = await st();
    out['part' + part] = { pause: { s: [a.s, b1.s], t: [a.t, b1.t], overlay: shown, movesAfter: c.s > b1.s }, idle: { s: [d.s, e.s], ts: e.ts, dist: e.cur && e.cur.dist, answers: e.n, eagles: [d.eg, e.eg], place: e.place, pick: e.cur && e.cur.pick, card: await p.evaluate(() => document.getElementById('card').innerText.replace(/\n/g, ' | ')) }, errs };
    if (part === 3) await p.screenshot({ path: '/tmp/claude-0/s/678943331725/scratchpad/sk/idle3.png' });
  }
  console.log(JSON.stringify(out)); await b.close();
})();
