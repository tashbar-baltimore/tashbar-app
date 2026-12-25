// Island Relief driver (made-up player, emulated): node relief-play.js <url> <w> <h> <keys|numpad|touch> [maxSecs] [shotPrefix]
// It flies by its own choices: the nearest boat whose number answers a crate (WRONG=list of pick numbers takes a look-alike instead).
// WAIT=ms: a slow thinker who waits before each choice with no input (and turns on Slow flying). Logs facts per minute, waits, drops.
const { chromium } = require('playwright');
const [url, W, H, mode = 'keys', maxS = '600', shots = ''] = process.argv.slice(2);
const WRONG = (process.env.WRONG || '').split(',').filter(Boolean).map(Number), WAIT = +(process.env.WAIT || 0);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const touch = mode === 'touch';
  const p = await (await b.newContext({ viewport: { width: +W, height: +H }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 1 })).newPage(); const errs = [];
  p.on('pageerror', (e) => errs.push(String(e).slice(0, 200))); p.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 160)); });
  await p.goto(url); await p.waitForTimeout(3000); if (shots) await p.screenshot({ path: shots + '-start.png' });
  if (touch) await p.tap('#stGo'); else await p.keyboard.press('Enter'); const t0 = Date.now(); await p.waitForTimeout(600);
  if (WAIT) { if (touch) await p.tap('#pause'); else await p.keyboard.press('KeyP'); await p.waitForTimeout(300); await p.click('#slowMode'); await p.click('#goon'); }
  const st = () => p.evaluate(() => window.__relief.state());
  let taps = 0, pick = 0, goal = null, waits = [], drops = 0, empty = 0, held = { l: 0, r: 0, w: 0 }, shotN = 0, lastShot = 0, boosts = 0, landings = 0, wasLanding = 0;
  const key = async (k, on) => { const kk = { l: mode === 'numpad' ? 'Numpad4' : 'ArrowLeft', r: mode === 'numpad' ? 'Numpad6' : 'ArrowRight', w: mode === 'numpad' ? 'Numpad8' : 'KeyW' }[k];
    if (touch && k !== 'w') { const id = k === 'l' ? '#leftB' : '#rightB'; const bb = await p.locator(id).boundingBox(); if (on) { await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.mouse.down(); } else await p.mouse.up(); held[k] = on; return; }
    if (on && !held[k]) await p.keyboard.down(kk); if (!on && held[k]) await p.keyboard.up(kk); held[k] = on; };
  while ((Date.now() - t0) / 1000 < +maxS) {
    await p.waitForTimeout(90); const s = await st(); if (s.done) break;
    if (s.landing && !wasLanding) landings++; wasLanding = s.landing;
    if (shots && Date.now() - lastShot > 20000 && shotN < 6) { lastShot = Date.now(); await p.screenshot({ path: shots + '-' + (shotN++) + '.png' }); }
    if (s.landing) { goal = null; continue; }
    // choose: home when the hold is empty, else the nearest flag that answers a crate (or a look-alike on purpose)
    if (!s.hold.length) { if (!goal || !goal.home) { goal = { x: 0, z: 0, home: 1 }; if (touch) { const box = await p.evaluate(() => { const e = [...document.querySelectorAll('.tg.home')][0]; if (!e || e.style.display === 'none') return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }); if (box) await p.mouse.click(box.x, box.y); else goal = null; } } }
    else if (!goal || goal.home || !s.targets.some((t) => t.v === goal.v)) {
      if (WAIT && goal !== 'waited') { await key('l', 0); await key('r', 0); const a = await st(); await p.waitForTimeout(WAIT); const z = await st(); waits.push({ ms: WAIT, lostTargets: a.targets.length - z.targets.filter((t) => a.targets.some((q) => q.v === t.v)).length, countedWhileWaiting: z.askedFirst - a.askedFirst + z.misses - a.misses, holdSame: JSON.stringify(a.hold) === JSON.stringify(z.hold) }); }
      pick++; const wantWrong = WRONG.includes(pick); const list = s.targets.filter((t) => (wantWrong ? !t.ok : t.ok)); const pool = list.length ? list : s.targets.filter((t) => t.ok);
      pool.sort((a, c) => Math.hypot(a.x - s.x, a.z - s.z) - Math.hypot(c.x - s.x, c.z - s.z)); goal = pool[0]; if (!goal) continue;
      if (touch) { const box = await p.evaluate((v) => { const T = window.__relief.TG.find((t) => !t.done && t.v === v); if (!T) return null; const r = T.el.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, goal.v); if (box) await p.mouse.click(box.x, box.y); } goal && (goal.wrong = wantWrong); }
    if (touch && goal && !goal.home && Date.now() - (goal.tap || 0) > 1200) { const g = await p.evaluate(() => { const G = window.__relief.P.goal; return G && !G.home ? G.v : null; }); if (g !== goal.v) { goal.tap = Date.now(); taps++; const box = await p.evaluate((v) => { const T = window.__relief.TG.find((t) => !t.done && t.v === v); if (!T) return null; const r = T.el.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, goal.v); if (box) await p.mouse.click(box.x, box.y); } }
    // fly to it: turn with the keys (touch: the tapped flag steers; the pads only if far off)
    if (!goal) continue;
    const dx = goal.x - s.x, dz = goal.z - s.z, d = Math.hypot(dx, dz); let want = Math.atan2(dx, -dz), da = want - s.h; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
    if (!touch) { await key('l', da < -0.06); await key('r', da > 0.06); }
    if (!WAIT && !goal.home && d > 90 && Math.abs(da) < 0.3 && s.boosts > 0) { if (touch) await p.tap('#boostB'); else await p.keyboard.press(mode === 'numpad' ? 'NumpadAdd' : 'KeyB'); boosts++; }
    const aimT = s.targets.find((t) => t.v === s.aim);
    if (goal && !goal.home && aimT && (goal.wrong ? !aimT.ok : aimT.ok)) { await key('l', 0); await key('r', 0); if (touch) await p.tap('#dropB'); else await p.keyboard.press(mode === 'numpad' ? 'Numpad0' : 'Space'); drops++; goal = WAIT ? null : null; await p.waitForTimeout(250); }
    // missed the flag and flying away: come round again (still the same choice)
    if (!goal || goal.home) continue;
  }
  await key('l', 0); await key('r', 0);
  const out = await p.evaluate(() => ({ dropsLog: window.__drops, end: window.__end || null, s: window.__relief.state(), log: window.__relief.log }));
  if (shots) await p.screenshot({ path: shots + '-end.png' });
  const secs = (Date.now() - t0) / 1000, right = out.log.filter((x) => x.ok).length;
  console.log(JSON.stringify({ mode, W, H, wait: WAIT, secs: Math.round(secs), end: out.end, right, wrong: out.log.filter((x) => !x.ok).length, factsPerMin: +(right / secs * 60).toFixed(1), dropsLog: process.env.DBG ? out.dropsLog : undefined, attemptsPerMin: +(out.log.length / secs * 60).toFixed(1),
    drops, landings, boosts, retaps: taps, ts: out.log.map((x) => x.t), waits: waits.length, waitFair: waits.every((w) => w.countedWhileWaiting === 0 && w.holdSame && w.lostTargets === 0), fps: out.s.fps, errs: errs.slice(0, 6) }));
  await b.close();
})();
