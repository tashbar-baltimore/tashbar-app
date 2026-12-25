// REV-SKY-AV-2: fresh boy does steps 1-2 of the coach, then flies (turning now and then) for 25 s WITHOUT dropping, as a boy who is
// still looking for the answer. Every 250 ms: number labels (.tg) visible on screen that overlap the coach bubble, and pad buttons under it.
const { chromium } = require('playwright'); const [base, game, W, H, shot] = process.argv.slice(2);
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), touch = +W < 600;
  const p = await (await b.newContext({ viewport: { width: +W, height: +H }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 1 })).newPage();
  await p.addInitScript(() => { localStorage.clear(); if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
  await p.goto(base + '/lab/sky1/' + game + '.html?level=2&snd=0'); await p.waitForFunction(() => window.__models && window.__coach, null, { timeout: 90000 }); await p.waitForTimeout(800);
  const tapId = async (id) => { const r = await p.evaluate((id) => { const q = document.getElementById(id).getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2 }; }, id); await p.touchscreen.tap(r.x, r.y); };
  if (touch) await p.tap('#stGo'); else await p.keyboard.press('Enter'); await p.waitForTimeout(1000);
  if (touch) await tapId('fastB'); else await p.keyboard.press('KeyW'); await p.waitForTimeout(600);
  if (touch) await tapId('leftB'); else await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(600);
  let n = 0, hid = 0, hidNums = new Set(), btns = new Set(), shotDone = false;
  for (let i = 0; i < 100; i++) {
    if (i % 12 === 0) { if (touch) await tapId(i % 24 ? 'rightB' : 'leftB'); else { const k = i % 24 ? 'ArrowRight' : 'ArrowLeft'; await p.keyboard.down(k); await p.waitForTimeout(300); await p.keyboard.up(k); } }
    const r = await p.evaluate(() => { const L = document.getElementById('coachL'); if (L.style.display !== 'block') return null; const c = L.getBoundingClientRect();
      const hit = (q) => q.width && q.left < c.right && c.left < q.right && q.top < c.bottom && c.top < q.bottom;
      const tg = [...document.querySelectorAll('#labels .tg')].filter((e) => e.style.display !== 'none' && hit(e.getBoundingClientRect())).map((e) => e.textContent.replace('➜', '').trim());
      const bt = [...document.querySelectorAll('#pads button')].filter((e) => hit(e.getBoundingClientRect())).map((e) => e.id);
      return { step: window.__coach.state().step, tg, bt, box: [c.left|0, c.top|0, c.right|0, c.bottom|0] }; });
    if (!r) break; n++; if (r.tg.length) { hid++; r.tg.forEach((x) => hidNums.add(x + '@step' + r.step + JSON.stringify(r.box))); if (!shotDone && shot) { await p.evaluate(() => window.__valley && window.__valley.pause && 0); await p.screenshot({ path: shot }); await p.evaluate(() => { document.getElementById('coachL').style.visibility = 'hidden'; }); await p.screenshot({ path: shot.replace('.png', '-nocoach.png') }); await p.evaluate(() => { document.getElementById('coachL').style.visibility = ''; }); shotDone = true; } } r.bt.forEach((x) => btns.add(x));
    await p.waitForTimeout(250); }
  console.log(JSON.stringify({ game, W, samplesWithCoach: n, samplesWithHiddenNumber: hid, hiddenNumbers: [...hidNums], buttonsUnder: [...btns] }));
  await b.close(); })();
