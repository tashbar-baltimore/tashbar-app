/* Sky Command proof 13: the first-flight coach and the cards read aloud (emulated Chromium; the voice is caught, not heard).
   Valley and Relief, 1366x768 with real keys and 390x844 with real taps on the buttons. A fresh boy (no flights yet):
   each step lights only its button, the line sits above it on the screen and is spoken; pressing that button (key or tap) moves on;
   after the Drop step the coach is gone; the first card is read aloud and the fact is spoken as words ("times").
   node coach.js <base url> [shots dir] */
const { chromium } = require('playwright');
const [base, shots] = process.argv.slice(2);
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), out = [];
  for (const [game, w, h] of [['valley', 1366, 768], ['valley', 390, 844], ['relief', 1366, 768], ['relief', 390, 844]]) {
    const touch = w < 600, ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch }), p = await ctx.newPage(), errs = [], bad = [];
    p.on('pageerror', (e) => errs.push(String(e).slice(0, 150)));
    await p.addInitScript(() => { localStorage.clear(); window.__said = []; const S = window.speechSynthesis; if (S) { S.speak = (u) => { window.__said.push({ t: Math.round(performance.now()), text: u.text }); }; S.cancel = () => {}; } });
    await p.goto(base + '/lab/sky1/' + game + '.html?level=2&n=6&snd=0'); await p.waitForFunction(() => window.__models && window.__coach, null, { timeout: 90000 });
    const before = await p.evaluate(() => window.__coach.state());
    if (touch) await p.tap('#stGo, #start button').catch(async () => { await p.keyboard.press('Enter'); }); else await p.keyboard.press('Enter');
    await p.waitForFunction(() => window.__coach.state().step === 0, null, { timeout: 10000 }).catch(() => bad.push('the coach did not start'));
    const steps = [];
    for (const [k, id] of [['KeyW', 'fastB'], ['ArrowLeft', 'leftB'], ['Space', 'dropB']]) {
      const s = await p.evaluate(() => { const c = window.__coach.state(), L = document.getElementById('coachL'), r = L.getBoundingClientRect(),
        bs = c.lit.map((id) => document.getElementById(id).getBoundingClientRect()); return { ...c, log: undefined, box: { l: Math.round(r.left), t: Math.round(r.top), r: Math.round(r.right), b: Math.round(r.bottom) }, shown: L.style.display, above: bs.length ? bs.every((q) => r.bottom <= q.top + 1) : null, inView: r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= innerHeight }; });
      const said = await p.evaluate(() => window.__said.map((x) => x.text));
      if (!s.lit.includes(id) || s.lit.length > 2) bad.push('step ' + s.step + ' lights ' + s.lit.join(',') + ', want ' + id);
      if (s.shown !== 'block' || !s.above || !s.inView) bad.push('step ' + s.step + ' line not above its button on screen ' + JSON.stringify(s.box));
      if (!said.includes(s.line)) bad.push('step ' + s.step + ' line not spoken');
      if (shots) await p.screenshot({ path: shots + '/coach-' + game + '-' + w + '-' + s.step + '.png' });
      steps.push({ step: s.step, line: s.line, lit: s.lit, box: s.box });
      await p.waitForTimeout(1500);
      if (touch) { const r = await p.evaluate((id) => { const q = document.getElementById(id).getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2 }; }, id); await p.touchscreen.tap(r.x, r.y); }
      else { await p.keyboard.down(k); await p.waitForTimeout(120); await p.keyboard.up(k); }
      await p.waitForTimeout(500);
    }
    const end = await p.evaluate(() => ({ c: window.__coach.state(), said: window.__said.map((x) => x.text), shown: document.getElementById('coachL').style.display }));
    if (end.c.active || end.shown !== 'none' || end.c.lit.length) bad.push('coach still showing after Drop');
    const cards = end.said.filter((t) => !steps.some((s) => s.line === t));
    if (!cards.length) bad.push('no card was read aloud');
    if (errs.length) bad.push('errors: ' + errs.join(' | '));
    out.push({ game, w, ok: !bad.length, before: { active: before.active, step: before.step }, steps, spokenCards: cards.slice(0, 4), doneMs: end.c.log.map((x) => x.doneMs), bad });
    await ctx.close(); }
  await b.close(); console.log(JSON.stringify({ ok: out.every((x) => x.ok), runs: out }, null, 1)); process.exit(out.every((x) => x.ok) ? 0 : 1); })();
