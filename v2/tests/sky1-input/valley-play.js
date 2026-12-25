// Valley Post driver (made-up player, emulated): node valley-play.js <url> <w> <h> <keys|numpad|touch> [maxSecs] [shotPrefix]
// It flies by its own choices: the nearest house whose number answers a sack (WRONG=list of pick numbers takes a look-alike instead).
// Hold empty: it picks the nearest airstrip, flies onto its line itself (keys) or taps the airstrip chip (touch), and holds Slower to land.
// WAIT=ms: a slow thinker who waits before each choice with no input (and turns on Slow flying). IDLE=secs: does nothing at all first.
const { chromium } = require('playwright');
const [url, W, H, mode = 'keys', maxS = '600', shots = ''] = process.argv.slice(2);
const WRONG = (process.env.WRONG || '').split(',').filter(Boolean).map(Number), WAIT = +(process.env.WAIT || 0), IDLE = +(process.env.IDLE || 0);
const wrapA = (d) => { while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d; };
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const touch = mode === 'touch';
  const p = await (await b.newContext({ viewport: { width: +W, height: +H }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 1 })).newPage(); const errs = [];
  p.on('pageerror', (e) => errs.push(String(e).slice(0, 200))); p.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 160)); });
  await p.addInitScript({ path: require('path').join(__dirname, 'perf-probe.js') });   // proof 9b: frames by landing phase, model load, on-screen overlap
  if (process.env.PLANE) await p.addInitScript((pl) => { localStorage.setItem('sky-command', JSON.stringify({ lvlOpen: 4, best: {}, medals: ['supply', 'storm', 'master'], flights: 1, checks: [], veh: pl })); }, process.env.PLANE);   // fly an earned plane
  await p.goto(url); await p.waitForFunction(() => window.__models, null, { timeout: 90000 }); await p.waitForTimeout(1500); if (shots) await p.screenshot({ path: shots + '-start.png' });
  if (touch) await p.tap('#stGo'); else await p.keyboard.press('Enter'); const t0 = Date.now(); await p.waitForTimeout(600);
  const st = () => p.evaluate(() => window.__valley.state());
  let idle = null; if (IDLE) { const a = await st(); await p.waitForTimeout(IDLE * 1000); const z = await st(); idle = { secs: IDLE, counted: z.askedFirst + z.misses - a.askedFirst - a.misses, holdSame: JSON.stringify(a.hold) === JSON.stringify(z.hold), inValley: Math.abs(Math.hypot(z.x, z.z) - 320) < 110, ground: z.ground, y: z.y }; }
  let pz = null; if (process.env.PAUSECHK) { const a = await st(); if (touch) await p.tap('#pause'); else await p.keyboard.press('KeyP'); await p.waitForTimeout(400); const a2 = await st(); await p.waitForTimeout(3000); const z = await st(); if (touch) await p.tap('#goon'); else await p.click('#goon'); await p.waitForTimeout(800); const y = await st();
    pz = { movedBeforeKey: +Math.hypot(a2.x - a.x, a2.z - a.z).toFixed(2), moved: +Math.hypot(z.x - a2.x, z.z - a2.z).toFixed(2), counted: z.askedFirst + z.misses - a.askedFirst - a.misses, holdSame: JSON.stringify(a.hold) === JSON.stringify(z.hold), movesAfter: Math.hypot(y.x - z.x, y.z - z.z) > 1 }; }
  if (WAIT) { if (touch) await p.tap('#pause'); else await p.keyboard.press('KeyP'); await p.waitForTimeout(300); await p.click('#slowMode'); await p.click('#goon'); }
  let taps = 0, pick = 0, goal = null, waits = [], drops = 0, held = { l: 0, r: 0, s: 0 }, shotN = 0, lastShot = 0, landings = 0, wasLand = null, goArounds = 0, lastAp = null, passCards = [], lastCard = '', BAD = process.env.BADLAND ? 'fast' : process.env.BADLINE ? 'line' : process.env.BADCROSS ? 'cross' : '', OFFM = (process.env.BADLINE || process.env.BADCROSS) ? (process.env.BADLINE ? 'line' : 'cross') : '', OFFR = require('./offline.js').rec(OFFM), offStep = require('./offline.js'), kitSeen = [];
  const key = async (k, on) => { on = !!on;   /* true/false always: a 0 or 1 here once made the phone driver lift its finger every loop */ const kk = { l: mode === 'numpad' ? 'Numpad4' : 'ArrowLeft', r: mode === 'numpad' ? 'Numpad6' : 'ArrowRight', s: mode === 'numpad' ? 'Numpad2' : 'KeyS' }[k];
    if (touch) { const id = { l: '#leftB', r: '#rightB', s: '#slowB' }[k]; if (on === !!held[k]) return; const bb = await p.locator(id).boundingBox(); if (on) { await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.mouse.down(); } else await p.mouse.up(); held[k] = on; return; }
    if (on && !held[k]) await p.keyboard.down(kk); if (!on && held[k]) await p.keyboard.up(kk); held[k] = on; };
  const tapEl = async (fn, arg) => { const box = await p.evaluate(fn, arg); if (box) { await p.mouse.click(box.x, box.y); taps++; } return !!box; };
  while ((Date.now() - t0) / 1000 < +maxS) {
    await p.waitForTimeout(90); const s = await st(); if (s.done) break;
    if (s.land && !wasLand) landings++; if (s.land && OFFM && OFFR.ph && !OFFR.done) OFFR.landed = true; if (!s.land && wasLand === 'glide') goArounds++; wasLand = s.land;
    if (lastAp && !s.land && !s.hold.length && ((s.ap && s.ap.a < lastAp.a - 50) || (!s.ap && lastAp.a > -45)) && /Come round/.test(lastCard)) { goArounds++; passCards.push(lastCard); }   /* a come-round the game asked for (not the autopilot flying on past to the other end) */ lastAp = s.ap; if (s.ap && s.ap.a > -30) lastCard = await p.evaluate(() => document.getElementById('cardB').textContent + ' | ' + document.getElementById('toast').textContent);
    kitSeen = s.kit;
    if (process.env.LANDSHOTS && s.land && s.land !== (globalThis.__lph || null) && (globalThis.__lsn = (globalThis.__lsn || 0)) < 12 && !(globalThis.__lsn === 0 && s.land === 'go')) { globalThis.__lsn++; await p.screenshot({ path: process.env.LANDSHOTS + '-' + globalThis.__lsn + '-' + s.land + '.png' }); } globalThis.__lph = s.land || null;   // the landing, phase by phase
    if (shots && Date.now() - lastShot > 15000 && shotN < 8) { lastShot = Date.now(); await p.screenshot({ path: shots + '-' + (shotN++) + '.png' }); }
    if (s.land) { goal = null; await key('l', 0); await key('r', 0); await key('s', 0); continue; }
    if (process.env.DBG && !s.hold.length) console.error(JSON.stringify(await p.evaluate(() => { const v = window.__valley, s = v.state(), G = v.P.goal; return { t: +v.P.t.toFixed(1), ap: s.ap, v: s.v, land: s.land, gk: G && G.post ? G.post.k : G ? 'flag' : null, leg: G && G.leg, e: G && G.e, slowKey: !!0 }; })) + ' held.s=' + held.s);
    if (!s.hold.length) {   // land: nearest airstrip, onto its line, slow down
      if (!goal || !goal.post) { const P = s.posts.slice().sort((a, c) => Math.hypot(a.cx - s.x, a.cz - s.z) - Math.hypot(c.cx - s.x, c.cz - s.z))[0]; const f = [Math.sin(s.h), -Math.cos(s.h)]; goal = { post: P, e: f[0] * P.dx + f[1] * P.dz >= 0 ? 1 : -1, leg: 1 };
        if (touch && !(OFFM && !OFFR.done)) { await key('l', 0); await key('r', 0); await key('s', 0); await tapEl((k) => { const e = window.__valley.POSTS[k].el; if (!e || e.style.display === 'none') return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, P.k); } }
      const P = goal.post, ux = P.dx * goal.e, uz = P.dz * goal.e, ax = s.x - P.cx, az = s.z - P.cz, a = ax * ux + az * uz, bb = -ax * uz + az * ux, hd = Math.atan2(ux, -uz);
      if (touch && !(OFFM && !OFFR.done)) { const g = await p.evaluate(() => { const G = window.__valley.P.goal; return G && G.post ? G.post.k : null; }); if (g !== P.k && Date.now() - (goal.tap || 0) > 1500) { goal.tap = Date.now(); await key('s', 0); await tapEl((k) => { const e = window.__valley.POSTS[k].el; if (!e || e.style.display === 'none') return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, P.k); } }
      else { let tx, tz; const o = OFFM && !OFFR.done ? offStep(s, P, goal.e, OFFM, OFFR, touch ? 28 : 24, 42) : null;   // proof 9b: a real approach off the middle line, or straight across the strip: must be refused
        if (o) { [tx, tz] = o.t; const dA = wrapA(Math.atan2(tx - s.x, -(tz - s.z)) - s.h);
          if (touch) { if (Math.abs(dA) > (o.slow ? 0.3 : 0.06)) { await key('s', 0); await key(dA < 0 ? 'r' : 'l', 0); await key(dA < 0 ? 'l' : 'r', 1); } else { await key('l', 0); await key('r', 0); await key('s', o.slow); } }   // one finger: turn, or hold Slower
          else await key('s', o.slow);
          if (o.zone) { const c = await p.evaluate(() => document.getElementById('cardB').textContent + ' | ' + (document.getElementById('toast').classList.contains('on') ? document.getElementById('toast').textContent : '')); if (!OFFR.cards.includes(c)) OFFR.cards.push(c); }
          if (!touch) { await key('l', dA < -0.05); await key('r', dA > 0.05); } continue; }
        if (goal.leg === 1 && (a > -60 || Math.abs(bb) > 8 || Math.abs(wrapA(s.h - hd)) > 0.4)) { tx = P.cx - ux * 120; tz = P.cz - uz * 120; if (Math.hypot(tx - s.x, tz - s.z) < 22) goal.leg = 2; } else { goal.leg = 2; tx = P.cx - ux * 10; tz = P.cz - uz * 10; }
        if (a > -16) { goal.e = -goal.e; goal.leg = 1; }
        const da = wrapA(Math.atan2(tx - s.x, -(tz - s.z)) - s.h); await key('l', da < -0.05); await key('r', da > 0.05); }
      const bad = BAD && !OFFM && !goArounds; await key('s', !bad && !!(s.ap && s.ap.a > -150 && Math.abs(s.ap.b) < 30)); if (BAD === 'fast' && !touch) { if (bad && s.ap) { if (!held.w) { await p.keyboard.down('KeyW'); held.w = 1; } } else if (held.w) { await p.keyboard.up('KeyW'); held.w = 0; } }
      continue; }
    await key('s', 0); if (goal && goal.post) goal = null;
    if (!goal || !s.targets.some((t) => t.v === goal.v)) {
      if (WAIT && goal !== 'waited') { await key('l', 0); await key('r', 0); const a = await st(); await p.waitForTimeout(WAIT); const z = await st(); waits.push({ ms: WAIT, lostTargets: a.targets.length - z.targets.filter((t) => a.targets.some((q) => q.v === t.v)).length, countedWhileWaiting: z.askedFirst - a.askedFirst + z.misses - a.misses, holdSame: JSON.stringify(a.hold) === JSON.stringify(z.hold) }); }
      pick++; const wantWrong = WRONG.includes(pick); const list = s.targets.filter((t) => (wantWrong ? !t.ok : t.ok)); const pool = list.length ? list : s.targets.filter((t) => t.ok);
      pool.sort((a, c) => Math.hypot(a.x - s.x, a.z - s.z) - Math.hypot(c.x - s.x, c.z - s.z)); goal = pool[0]; if (!goal) continue; goal.wrong = wantWrong; }
    if (touch && Date.now() - (goal.tap || 0) > 1200) { const g = await p.evaluate(() => { const G = window.__valley.P.goal; return G && !G.post ? G.v : null; }); if (g !== goal.v) { goal.tap = Date.now(); await tapEl((v) => { const T = window.__valley.TG.find((t) => !t.done && t.v === v); if (!T) return null; const r = T.el.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, goal.v); } }
    const dx = goal.x - s.x, dz = goal.z - s.z; const da = wrapA(Math.atan2(dx, -dz) - s.h);
    if (!touch) { await key('l', da < -0.06); await key('r', da > 0.06); }
    const aimT = s.targets.find((t) => t.v === s.aim);
    if (aimT && (goal.wrong ? !aimT.ok : aimT.ok)) { await key('l', 0); await key('r', 0); if (touch) await p.tap('#dropB'); else await p.keyboard.press(mode === 'numpad' ? 'Numpad0' : 'Space'); drops++; goal = null; await p.waitForTimeout(250); }
  }
  await key('l', 0); await key('r', 0); await key('s', 0);
  const out = await p.evaluate(() => ({ probe: window.__probe ? window.__probe.report() : null, plane: window.__valley.M.planeFile, end: window.__end || null, s: window.__valley.state(), log: window.__valley.log }));
  if (shots) await p.screenshot({ path: shots + '-end.png' });
  const secs = (Date.now() - t0) / 1000, right = out.log.filter((x) => x.ok).length;
  console.log(JSON.stringify({ mode, W, H, wait: WAIT, secs: Math.round(secs), end: out.end, right, wrong: out.log.filter((x) => !x.ok).length, factsPerMin: +(right / secs * 60).toFixed(1), gameFactsPerMin: out.end ? +(right / out.end.t * 60).toFixed(1) : null, attemptsPerMin: +(out.log.length / secs * 60).toFixed(1),
    drops, landings, goArounds, passCards, retaps: taps, kit: kitSeen, idle, pause: pz, plane: out.plane, probe: out.probe, offTest: OFFM ? OFFR : undefined, waits: waits.length, waitFair: waits.every((w) => w.countedWhileWaiting === 0 && w.holdSame && w.lostTargets === 0), fps: out.s.fps, errs: errs.slice(0, 6) }));
  await b.close();
})();
