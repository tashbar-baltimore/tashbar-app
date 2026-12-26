// REV-SKY-AV-2 own check: a brand-new boy (no flights). Watches what the coach does if he does the WRONG thing first,
// whether the coach box covers the card, the targets' labels or the hold row, and what is spoken in what order.
const { chromium } = require('playwright');
const [base, shots] = process.argv.slice(2);
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), out = [];
 for (const [game, w, h] of [['valley', 1366, 768], ['valley', 390, 844], ['relief', 390, 844], ['relief', 1366, 768]]) {
  const touch = w < 600, ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 1 }), p = await ctx.newPage(), errs = [];
  p.on('pageerror', (e) => errs.push(String(e).slice(0, 150)));
  await p.addInitScript(() => { localStorage.clear(); window.__said = []; const S = window.speechSynthesis; let busy = 0, tm;
    if (S) { Object.defineProperty(S, 'speaking', { get: () => !!busy }); S.cancel = () => { if (busy) window.__said.push({ t: Math.round(performance.now()), cut: 1 }); busy = 0; clearTimeout(tm); };
      S.speak = (u) => { S.cancel(); busy = 1; window.__said.push({ t: Math.round(performance.now()), text: u.text }); tm = setTimeout(() => { busy = 0; if (u.onend) u.onend({}); }, 400 + 60 * u.text.length); }; } });
  await p.goto(base + '/lab/sky1/' + game + '.html?level=2&n=6&snd=0'); await p.waitForFunction(() => window.__models && window.__coach, null, { timeout: 90000 });
  await p.waitForTimeout(800);
  if (touch) await p.tap('#stGo'); else await p.keyboard.press('Enter');
  await p.waitForTimeout(1200);
  const look = async (tag) => { const r = await p.evaluate(() => { const L = document.getElementById('coachL'), q = (id) => { const e = document.getElementById(id); if (!e) return null; const r = e.getBoundingClientRect(); return r.width ? r : null; };
      const lr = L.style.display === 'block' ? L.getBoundingClientRect() : null, hit = (a, c) => a && c && a.left < c.right && c.left < a.right && a.top < c.bottom && c.top < a.bottom;
      const over = ['card', 'hud', 'hold', 'toast', 'pads'].filter((id) => hit(lr, q(id)) && id !== 'pads');
      const labels = [...document.querySelectorAll('.flag, .tag, .lbl, [class*=flag]')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && hit(lr, r); }).map((e) => e.textContent.trim()).slice(0, 6);
      const btnUnder = [...document.querySelectorAll('#pads button')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && hit(lr, r); }).map((e) => e.id);
      return { c: window.__coach.state(), box: lr && { l: Math.round(lr.left), t: Math.round(lr.top), r: Math.round(lr.right), b: Math.round(lr.bottom) }, over, labels, btnUnder, card: document.getElementById('cardB').textContent }; });
    if (shots) await p.screenshot({ path: shots + '/cc-' + game + '-' + w + '-' + tag + '.png' }); return Object.assign({ tag }, r, { c: { step: r.c.step, line: r.c.line, lit: r.c.lit } }); };
  const rows = [await look('s0')];
  // wrong thing first: he turns before flying faster (does the coach move on? it should not, but nothing breaks)
  const tapId = async (id) => { const r = await p.evaluate((id) => { const q = document.getElementById(id).getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2 }; }, id); await p.touchscreen.tap(r.x, r.y); };
  if (touch) await tapId('leftB'); else { await p.keyboard.down('ArrowLeft'); await p.waitForTimeout(150); await p.keyboard.up('ArrowLeft'); }
  await p.waitForTimeout(600); rows.push(await look('wrongfirst'));
  await p.waitForTimeout(8500); rows.push(await look('after9s'));
  if (touch) await tapId('fastB'); else { await p.keyboard.down('KeyW'); await p.waitForTimeout(150); await p.keyboard.up('KeyW'); }
  await p.waitForTimeout(700); rows.push(await look('s1'));
  if (touch) await tapId('rightB'); else { await p.keyboard.down('ArrowRight'); await p.waitForTimeout(150); await p.keyboard.up('ArrowRight'); }
  await p.waitForTimeout(700); rows.push(await look('s2'));
  if (touch) await tapId('dropB'); else await p.keyboard.press('Space');
  await p.waitForTimeout(1500); rows.push(await look('end'));
  const said = await p.evaluate(() => window.__said);
  out.push({ game, w, rows, said: said.map((x) => x.cut ? '[cut]' : Math.round(x.t / 100) / 10 + 's ' + x.text), errs });
  await ctx.close(); }
 await b.close(); console.log(JSON.stringify(out, null, 1)); })();
