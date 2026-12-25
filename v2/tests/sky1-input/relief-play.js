// Island Relief driver (made-up player, emulated): node relief-play.js <url> <w> <h> <keys|numpad|touch> [maxSecs] [shotPrefix]
// It flies by its own choices: the nearest boat whose number answers a crate (WRONG=list of pick numbers takes a look-alike instead).
// WAIT=ms: a slow thinker who waits before each choice with no input (and turns on Slow flying). Logs facts per minute, waits, drops.
const { chromium } = require('playwright');
const [url, W, H, mode = 'keys', maxS = '600', shots = ''] = process.argv.slice(2);
const wrapA = (d) => { while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d; };
const WRONG = (process.env.WRONG || '').split(',').filter(Boolean).map(Number), WAIT = +(process.env.WAIT || 0);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const touch = mode === 'touch';
  const p = await (await b.newContext({ viewport: { width: +W, height: +H }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 1 })).newPage(); const errs = [];
  p.on('pageerror', (e) => errs.push(String(e).slice(0, 200))); p.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 160)); });
  await p.addInitScript({ path: require('path').join(__dirname, 'perf-probe.js') });
  if (process.env.AUDPROBE) await p.addInitScript({ path: require('path').join(__dirname, 'audprobe.js') });   // proof 13: the real audio graph (REV-SKY-AV probe)
  if (process.env.OFFDBG) await p.addInitScript(() => { window.__pev = []; addEventListener('DOMContentLoaded', () => { const b = document.getElementById('slowB'); ['pointerdown', 'pointerup', 'pointerleave', 'pointercancel', 'pointerout'].forEach((ev) => b.addEventListener(ev, (e) => { if (window.__pev.length < 60) window.__pev.push(ev + ':' + e.pointerType + '@' + (performance.now() / 1000).toFixed(2) + (e.relatedTarget ? '>' + (e.relatedTarget.id || e.relatedTarget.className) : '')); })); }); });   // proof 9b: frames by landing phase, model load, on-screen overlap
  if (process.env.PLANE) await p.addInitScript((pl) => { localStorage.setItem('sky-command', JSON.stringify({ lvlOpen: 4, best: {}, medals: ['supply', 'storm', 'master'], flights: 1, checks: [], veh: pl })); }, process.env.PLANE);   // fly an earned plane
  await p.goto(url); await p.waitForTimeout(3000); if (shots) await p.screenshot({ path: shots + '-start.png' });
  if (touch) await p.tap('#stGo'); else await p.keyboard.press('Enter'); const t0 = Date.now(); await p.waitForTimeout(600);
  const st = () => p.evaluate(() => window.__relief.state());
  const IDLE = +(process.env.IDLE || 0); let idle = null, pz = null;
  if (IDLE) { const a = await st(); await p.waitForTimeout(IDLE * 1000); const z = await st(); idle = { secs: IDLE, counted: z.askedFirst + z.misses - a.askedFirst - a.misses, holdSame: JSON.stringify(a.hold) === JSON.stringify(z.hold), inBay: Math.hypot(z.x, z.z) < 420 }; }
  if (process.env.PAUSECHK) { if (touch) await p.tap('#pause'); else await p.keyboard.press('KeyP'); await p.waitForTimeout(400); const a2 = await st(); await p.waitForTimeout(3000); const z = await st(); await p.click('#goon'); await p.waitForTimeout(800); const y = await st();
    pz = { moved: +Math.hypot(z.x - a2.x, z.z - a2.z).toFixed(2), counted: z.askedFirst + z.misses - a2.askedFirst - a2.misses, movesAfter: Math.hypot(y.x - z.x, y.z - z.z) > 1 }; }
  if (WAIT) { if (touch) await p.tap('#pause'); else await p.keyboard.press('KeyP'); await p.waitForTimeout(300); await p.click('#slowMode'); await p.click('#goon'); }
  let taps = 0, pick = 0, goal = null, waits = [], drops = 0, empty = 0, held = { l: 0, r: 0, w: 0, s: 0 }, comeRounds = [], lastAp = null, lastCard = '', BAD = process.env.BADLAND ? 'fast' : process.env.BADLINE ? 'line' : process.env.BADCROSS ? 'cross' : '', OFFM = /line|cross/.test(process.env.BADLINE ? 'line' : process.env.BADCROSS ? 'cross' : '') ? (process.env.BADLINE ? 'line' : 'cross') : '', OFFR = require('./offline.js').rec(OFFM), offStep = require('./offline.js'), shotN = 0, lastShot = 0, boosts = 0, landings = 0, wasLanding = 0;
  const MAN = touch && !!process.env.MANUAL, MT = { n: 0, loops: 0, apLoops: 0 }, finger = async (w) => { for (const k of ['l', 'r', 's']) if (k !== w) await key(k, 0); if (w) await key(w, 1); };   /* MANUAL=1 on a phone: one finger on one button at a time, never a flag or Home tap */
  const key = async (k, on) => { on = !!on;   /* true/false always: a 0 or 1 here once made the phone driver lift its finger every loop */ const kk = { l: mode === 'numpad' ? 'Numpad4' : 'ArrowLeft', r: mode === 'numpad' ? 'Numpad6' : 'ArrowRight', w: mode === 'numpad' ? 'Numpad8' : 'KeyW', s: mode === 'numpad' ? 'Numpad2' : 'KeyS' }[k];
    if (touch && k !== 'w') { if (on === !!held[k]) return; const id = { l: '#leftB', r: '#rightB', s: '#slowB' }[k]; const bb = await p.locator(id).boundingBox(); if (on) { await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.mouse.down(); } else await p.mouse.up(); held[k] = on; return; }
    if (on && !held[k]) await p.keyboard.down(kk); if (!on && held[k]) await p.keyboard.up(kk); held[k] = on; };
  const NETX = { log: [], waits: [], secs: [] };
  while ((Date.now() - t0) / 1000 < +maxS) {
    await p.waitForTimeout(90); const s = await st(); if (s.done) break;
    if (process.env.AIMSHOTS && (globalThis.__aimN = globalThis.__aimN || 0) < 4) { const a = await p.evaluate(() => window.__aim); if (a != null && a !== globalThis.__aimLast) { globalThis.__aimN++; await p.screenshot({ path: process.env.AIMSHOTS + '-' + globalThis.__aimN + '.png' }); } globalThis.__aimLast = a; }   // proof 11: the drop circle as he comes in
    if (s.net) {   // proof 10, SPLIT THE NET: cut the rows into two parts he knows (arrows + Space, or tap a line), then the total (type + Enter, or tap the pad + Load it)
      const n = s.net, kn = n.known, NW = (process.env.WRONGNET || '').split(',').filter(Boolean).map(Number).includes(s.netN);
      if (process.env.NETSHOTS && (NETX.lastPh !== n.ph + s.netN) && (NETX.shots = (NETX.shots || 0) + 1) <= 8) { NETX.lastPh = n.ph + s.netN; await p.waitForTimeout(300); await p.screenshot({ path: process.env.NETSHOTS + '-' + NETX.shots + '-' + n.ph + '.png' }); }
      if (!NETX.t0 && n.ph === 'split') NETX.t0 = Date.now();
      if (WAIT && NETX.waited !== s.netN) { NETX.waited = s.netN; const a = await st(); await p.waitForTimeout(WAIT); const z = await st(); NETX.waits.push({ ms: WAIT, counted: z.askedFirst - a.askedFirst + z.firstTry - a.firstTry, sameNet: JSON.stringify(z.net) === JSON.stringify(a.net) }); continue; }
      if (n.ph === 'split') { const LS = { 3: 2, 4: 2, 6: 3, 7: 5, 8: 4, 9: 5 }, good = LS[n.a] || kn.filter((x) => x < n.a && kn.includes(n.a - x)).sort((x, y) => y - x)[0]   /* he cuts the way the lesson showed (times2 6 = 3 + 3, times3 7 = 5 + 2 ...) */, bad = [...Array(n.a - 1).keys()].map((x) => x + 1).find((x) => !(kn.includes(x) && kn.includes(n.a - x)));
        const want = NW && bad && !NETX.badCut ? (NETX.badCut = bad) : good;
        if (touch) await p.locator('#netG .cut[data-k="' + want + '"]').tap(); else { if (n.k !== want) { await p.keyboard.press(n.k > want ? 'ArrowUp' : 'ArrowDown'); continue; } await p.keyboard.press('Space'); }
        await p.waitForTimeout(250); continue; }
      if (n.ph === 'total') { const v = n.a * n.b, typed = NW && !NETX.badTotal ? (NETX.badTotal = v + n.b) : v; NETX.log.push({ fact: n.a + '×' + n.b, cut: n.k + '+' + (n.a - n.k), typed, ok: typed === v });
        if (touch) { for (const ch of String(typed)) await p.locator('#netK button', { hasText: new RegExp('^' + ch + '$') }).tap(); await p.locator('#netK button.go').tap(); }
        else { for (const ch of String(typed)) await p.keyboard.press((mode === 'numpad' ? 'Numpad' : 'Digit') + ch); await p.keyboard.press(mode === 'numpad' ? 'NumpadEnter' : 'Enter'); }
        await p.waitForTimeout(400); if (typed === v) { NETX.secs.push(+((Date.now() - NETX.t0) / 1000).toFixed(1)); NETX.t0 = 0; } continue; }
      continue; }
    if (MAN || !touch) { MT.loops++; MT.apLoops += await p.evaluate(() => window.__relief.P.goal ? 1 : 0); }   /* the autopilot never flies for him */
    if (s.landing && !wasLanding) landings++; wasLanding = s.landing; if (s.landing && OFFM && OFFR.ph && !OFFR.done) { OFFR.landed = true; OFFR.landAt = OFFR.landAt || { ap: s.ap, v: s.v, prev: OFFR.lastAp || null }; } if (OFFM && !OFFR.done && s.ap) OFFR.lastAp = { a: s.ap.a, b: s.ap.b, dh: s.ap.dh, v: s.v };   /* where he was when the game landed him */
    if (lastAp && !s.landing && !s.hold.length && ((s.ap && s.ap.a < lastAp.a - 50) || (!s.ap && lastAp.a > -45)) && /Come round/.test(lastCard)) comeRounds.push(lastCard);
    lastAp = s.ap; if (s.ap && s.ap.a > -40) lastCard = await p.evaluate(() => document.getElementById('cardB').textContent + ' | ' + document.getElementById('toast').textContent);
    if (process.env.LANDSHOTS && s.landing && s.landing !== (globalThis.__lph || null) && (globalThis.__lsn = (globalThis.__lsn || 0)) < 12 && !(globalThis.__lsn === 0 && s.landing === 'go')) { globalThis.__lsn++; await p.screenshot({ path: process.env.LANDSHOTS + '-' + globalThis.__lsn + '-' + s.landing + '.png' }); } globalThis.__lph = s.landing || null;   // the landing, phase by phase
    if (shots && Date.now() - lastShot > 20000 && shotN < 6) { lastShot = Date.now(); await p.screenshot({ path: shots + '-' + (shotN++) + '.png' }); }
    if (s.landing) { goal = null; await key('l', 0); await key('r', 0); await key('s', 0); continue; }
    // choose: home when the hold is empty, else the nearest flag that answers a crate (or a look-alike on purpose)
    if (!s.hold.length) {   // land on the home runway: onto its line (keys) or tap Home (touch), then hold Slower
      const R = s.rw, bad = BAD && (OFFM ? !OFFR.done : !comeRounds.length); let o = null;
      if (!goal || !goal.home) { goal = { home: 1, leg: 1, e: Math.sin(s.h) * R.dx - Math.cos(s.h) * R.dz >= 0 ? 1 : -1 }; await key('l', 0); await key('r', 0); await key('s', 0); }
      if (touch && !MAN && !(OFFM && !OFFR.done)) { const g = await p.evaluate(() => { const G = window.__relief.P.goal; return !!(G && G.home); }); if (!g && Date.now() - (goal.tap || 0) > 1500) { goal.tap = Date.now(); await key('s', 0); const box = await p.evaluate(() => { const e = document.querySelector('.tg.home'); if (!e || e.style.display === 'none') return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }); if (box) { await p.mouse.click(box.x, box.y); taps++; } } }
      else { const ux = R.dx * goal.e, uz = R.dz * goal.e, a = (s.x - R.cx) * ux + (s.z - R.cz) * uz, bb = -(s.x - R.cx) * uz + (s.z - R.cz) * ux, hd = Math.atan2(ux, -uz); let tx, tz;
        o = OFFM && bad ? offStep(s, R, goal.e, OFFM, OFFR, touch ? 22 : 16, 95, touch ? 300 : 190) : null;   // proof 9b: a real approach off the middle line, or straight across the runway: must be refused
        if (o) { [tx, tz] = o.t; if (s.landing) OFFR.landed = true; if (o.zone) { const c = await p.evaluate(() => document.getElementById('cardB').textContent + ' | ' + (document.getElementById('toast').classList.contains('on') ? document.getElementById('toast').textContent : '')); if (!OFFR.cards.includes(c)) OFFR.cards.push(c); } }
        else { if (goal.leg === 1 && (a > -60 || Math.abs(bb) > 6 || Math.abs(wrapA(s.h - hd)) > 0.4)) { tx = R.cx - ux * 130; tz = R.cz - uz * 130; if (Math.hypot(tx - s.x, tz - s.z) < 20) goal.leg = 2; } else { goal.leg = 2; tx = R.cx - ux * 8; tz = R.cz - uz * 8; }
          if (a > -12) { goal.e = -goal.e; goal.leg = 1; } }
        const da = wrapA(Math.atan2(tx - s.x, -(tz - s.z)) - s.h); if (o && process.env.OFFDBG) console.error(JSON.stringify({ ph: OFFR.ph, v: s.v, a: +a.toFixed(0), b: +bb.toFixed(1), da: +da.toFixed(2), held, goal: await p.evaluate(() => { const G = window.__relief.P.goal; return G ? (G.home ? 'home' : 'flag ' + G.v + ' done ' + G.done) : null; }), btn: await p.evaluate(() => { const r = document.getElementById('slowB').getBoundingClientRect(), e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return document.getElementById('slowB').className + ' top=' + (e && (e.id || e.className)); }) })); if (o && o.zone) { OFFR.apFrames = (OFFR.apFrames || 0) + await p.evaluate(() => window.__relief.P.goal ? 1 : 0); OFFR.twoFingers = (OFFR.twoFingers || 0) + (touch && held.s && (held.l || held.r) ? 1 : 0); }   /* no autopilot, never two buttons at once */ if (o && touch) { OFFR.tick = (OFFR.tick || 0) + 1; if (Math.abs(da) > (o.slow ? 0.3 : 0.06) && !(o.slow && s.v > (s.landV || 19) - 5 && OFFR.tick % 2)) { await key('s', 0); await key(da < 0 ? 'r' : 'l', 0); await key(da < 0 ? 'l' : 'r', 1); } else { await key('l', 0); await key('r', 0); await key('s', o.slow); } continue; }   // one finger: turn, or hold Slower; too fast while turning, his finger goes to Slower every other moment (proof 9c: a slow crossing on a phone)
        if (MAN) { MT.n++; const sw = !!(s.ap && Math.abs(s.ap.b) < 30); await finger(Math.abs(da) > 0.05 && !(sw && s.v > 18 && MT.n % 2) ? (da < 0 ? 'l' : 'r') : sw ? 's' : null); continue; }   /* MANUAL: he lines up and slows with one finger himself, no Home tap */
        await key('l', da < -0.05); await key('r', da > 0.05); }
      await key('s', o ? o.slow : !(bad && BAD === 'fast') && !!(s.ap && Math.abs(s.ap.b) < 30)); if (BAD === 'fast' && !touch) { if (bad && s.ap) { if (!held.w) { await p.keyboard.down('KeyW'); held.w = 1; } } else if (held.w) { await p.keyboard.up('KeyW'); held.w = 0; } }
      continue; }
    await key('s', 0);
    if (!goal || goal.home || !s.targets.some((t) => t.v === goal.v)) {
      if (WAIT && goal !== 'waited') { await key('l', 0); await key('r', 0); const a = await st(); await p.waitForTimeout(WAIT); const z = await st(); waits.push({ ms: WAIT, lostTargets: a.targets.length - z.targets.filter((t) => a.targets.some((q) => q.v === t.v)).length, countedWhileWaiting: z.askedFirst - a.askedFirst + z.misses - a.misses, holdSame: JSON.stringify(a.hold) === JSON.stringify(z.hold) }); }
      pick++; const wantWrong = WRONG.includes(pick); const list = s.targets.filter((t) => (wantWrong ? !t.ok : t.ok)); const pool = list.length ? list : s.targets.filter((t) => t.ok);
      pool.sort((a, c) => Math.hypot(a.x - s.x, a.z - s.z) - Math.hypot(c.x - s.x, c.z - s.z)); goal = pool[0]; if (!goal) continue;
      if (touch && !MAN) { const box = await p.evaluate((v) => { const T = window.__relief.TG.find((t) => !t.done && t.v === v); if (!T) return null; const r = T.el.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, goal.v); if (box) await p.mouse.click(box.x, box.y); } goal && (goal.wrong = wantWrong); }
    if (touch && !MAN && goal && !goal.home && Date.now() - (goal.tap || 0) > 1200) { const g = await p.evaluate(() => { const G = window.__relief.P.goal; return G && !G.home ? G.v : null; }); if (g !== goal.v) { goal.tap = Date.now(); taps++; const box = await p.evaluate((v) => { const T = window.__relief.TG.find((t) => !t.done && t.v === v); if (!T) return null; const r = T.el.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, goal.v); if (box) await p.mouse.click(box.x, box.y); } }
    // fly to it: turn with the keys (touch: the tapped flag steers; the pads only if far off)
    if (!goal) continue;
    const dx = goal.x - s.x, dz = goal.z - s.z, d = Math.hypot(dx, dz); let want = Math.atan2(dx, -dz), da = want - s.h; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
    if (!touch) { await key('l', da < -0.06); await key('r', da > 0.06); } else if (MAN) await finger(Math.abs(da) > 0.06 ? (da < 0 ? 'l' : 'r') : null);   /* MANUAL: steers to the boat himself with the arrow buttons, no flag tap */
    if (!WAIT && !goal.home && d > 90 && Math.abs(da) < 0.3 && s.boosts > 0) { if (touch) await p.tap('#boostB'); else await p.keyboard.press(mode === 'numpad' ? 'NumpadAdd' : 'KeyB'); boosts++; }
    const aimT = s.targets.find((t) => t.v === s.aim);
    if (goal && !goal.home && aimT && (goal.wrong ? !aimT.ok : aimT.ok)) { await key('l', 0); await key('r', 0); if (touch) await p.tap('#dropB'); else await p.keyboard.press(mode === 'numpad' ? 'Numpad0' : 'Space'); drops++; goal = WAIT ? null : null; await p.waitForTimeout(250); }
    // missed the flag and flying away: come round again (still the same choice)
    if (!goal || goal.home) continue;
  }
  await key('l', 0); await key('r', 0);
  if (process.env.OFFDBG) console.error('PEV ' + JSON.stringify(await p.evaluate(() => window.__pev)));
  const out = await p.evaluate(() => ({ hangar: JSON.parse(localStorage.getItem('sky-command') || 'null'), probe: window.__probe ? window.__probe.report() : null, plane: window.__relief.M.planeFile, dropsLog: window.__drops, end: window.__end || null, s: window.__relief.state(), log: window.__relief.log , aud: window.__aud ? { set: window.__aud.set, loaded: window.__aud.loaded(), stats: window.__aud.stats, now: window.__aud.now || null, running: window.__aud.running(), log: window.__aud.log } : null}));
  out.graph = process.env.AUDPROBE ? await require('./audgraph.js')(p) : null;   // proof 13: real starts and the level at the speakers
  if (shots) await p.screenshot({ path: shots + '-end.png' });
  const secs = (Date.now() - t0) / 1000, right = out.log.filter((x) => x.ok).length;
  console.log(JSON.stringify({ graph: out.graph, sound: (() => { const A = out.aud; if (!A) return null; const n = {}; A.log.forEach((x) => { n[x.e] = (n[x.e] || 0) + 1; });
    const judged = out.log.filter((x) => x.kind !== 'net' && x.kind !== 'pass'), late = judged.map((x) => { const e = A.log.filter((y) => y.e === (x.ok ? 'right' : 'miss')).map((y) => Math.abs(y.gt - x.t)); return e.length ? Math.min(...e) : 99; });
    const pl = {}; A.log.forEach((x) => (x.played || []).forEach((k) => { pl[x.e + '>' + k] = (pl[x.e + '>' + k] || 0) + 1; }));
    return { set: A.set, loaded: A.loaded.length, played: pl, running: A.running, plays: A.stats.plays, loops: A.stats.loops, engineNow: A.now, events: n, judgedWithSoundSameFrame: late.filter((d) => d <= 0.051).length + ' of ' + judged.length, notMatched: judged.filter((x, i) => late[i] > 0.051).map((x) => ({ t: x.t, ok: x.ok, how: x.how, kind: x.kind })) }; })(), net: { n: out.s.netN, ok: out.s.netOk, log: NETX.log, secs: NETX.secs, waits: NETX.waits, badCut: NETX.badCut || null, lessons: out.log.filter((x) => x.kind === 'net') }, hangar: out.hangar, manual: MAN || !touch ? { loops: MT.loops, autopilotLoops: MT.apLoops, taps } : undefined, mode, W, H, wait: WAIT, secs: Math.round(secs), end: out.end, right, wrong: out.log.filter((x) => !x.ok).length, factsPerMin: +(right / secs * 60).toFixed(1), dropsLog: process.env.DBG ? out.dropsLog : undefined, attemptsPerMin: +(out.log.length / secs * 60).toFixed(1),
    drops, landings, comeRounds, idle, pause: pz, plane: out.plane, probe: out.probe, offTest: OFFM ? OFFR : undefined, boosts, retaps: taps, gameFactsPerMin: out.end ? +(right / out.end.t * 60).toFixed(1) : null, ts: out.log.map((x) => x.t), waits: waits.length, waitFair: waits.every((w) => w.countedWhileWaiting === 0 && w.holdSame && w.lostTargets === 0), fps: out.s.fps, errs: errs.slice(0, 6) }));
  await b.close();
})();
