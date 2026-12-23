/* 2.0 TEST: THE ARENA ROOM RACE (seat ARENA-RACE, 2026-12-23), private proof: v2/arena/relay.js + v2/app/arena/.
   Two SEPARATE browsers (two Chromium processes) race in one teacher-made room; a third browser is the teacher.
   1. Rules alone (Node): the same seed gives every pilot the same question order and the same three answers; a miss comes back 3 later;
      "no answer" (not through a ring, or no steering) never scores; the judge is CARTBANK.judge.
   2. The room: teacher makes a T2 room for 2; pilot A (1366x768, keyboard) and pilot B (390x844 phone, touch only) join; the teacher
      starts; both count down on the room's clock (start times within 0.3 s); both see each other on the course.
   3. Pilot A answers right on purpose, once wrong on purpose, and once flies with no input through a gate: the room scores right /
      wrong / no answer exactly as the page says (no mismatch), and the teacher's board shows the same numbers.
   4. Pilot B drops mid-race (page closed) and comes back: same seat, his course place (within 40 m) and his score are kept, and he finishes.
   5. Performance (EMULATION: headless Chromium with software graphics in a container, not a Chromebook): frames a second for each pilot.
   Run alone: node v2/tests/arena-race.js [--shots dir]. Writes the evidence JSON to $ARENA_OUT (default: scratch dir in os.tmpdir()). */
const path = require('path'), fs = require('fs'), os = require('os'), vm = require('vm'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), APP = path.join(R, 'v2', 'app');
const { chromium } = require('playwright');
const SHOTS = process.argv.includes('--shots') ? process.argv[process.argv.indexOf('--shots') + 1] : null;
const OUT = process.env.ARENA_OUT || path.join(os.tmpdir(), 'arena-race.json');
const fails = [], oks = [], ev = {}; const ok = (c, m) => (c ? oks : fails).push(m);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  /* ---------- 1. the rules alone ---------- */
  const W = {}; W.window = W; const CX = vm.createContext(W);
  ['games/sky-bridges/bank.js', 'stage/focus.js', 'games/focus-cart/bank.js'].forEach((f) => vm.runInContext(fs.readFileSync(path.join(APP, f), 'utf8'), CX));
  const B = W.CARTBANK, RU = require(path.join(APP, 'arena', 'rules.js'));
  { const q1 = RU.question(B, 'T2', 'seedX:1', []), q2 = RU.question(B, 'T2', 'seedX:1', []);
    ok(JSON.stringify(q1) === JSON.stringify(q2), 'rules: same seed, same first question and answers for two pilots');
    const log = [RU.judge(B, 'T2', 'seedX:1', [], { v: q1.items.find((x) => !B.judge('T2', q1.fi, x.v).ok).v, inRing: true, deliberate: true })];
    ok(log[0].res === 'wrong', 'rules: a wrong ring is wrong');
    for (let i = 0; i < 2; i++) { const q = RU.question(B, 'T2', 'seedX:1', log); log.push(RU.judge(B, 'T2', 'seedX:1', log, { v: q.items.find((x) => B.judge('T2', q.fi, x.v).ok).v, inRing: true, deliberate: true })); }
    const q3 = RU.question(B, 'T2', 'seedX:1', log); ok(q3.fi === q1.fi && q3.re, 'rules: the missed fact comes back 3 questions later');
    const qa = RU.question(B, 'T2', 'seedX:1', log), rv = qa.items.find((x) => B.judge('T2', qa.fi, x.v).ok).v;
    ok(RU.judge(B, 'T2', 'seedX:1', log, { v: rv, inRing: false, deliberate: true }).res === 'none', 'rules: the right value outside the ring is no answer');
    ok(RU.judge(B, 'T2', 'seedX:1', log, { v: rv, inRing: true, deliberate: false }).res === 'none', 'rules: the right ring with no steering is no answer');
    ok(RU.judge(B, 'T2', 'seedX:1', log, { v: '999', inRing: true, deliberate: true }).res === 'none', 'rules: a value that was not offered is no answer');
    const s = RU.score(log); ok(s.right === 2 && s.wrong === 1 && s.acc === 67, 'rules: score 2 right, 1 wrong, 67%'); }
  /* ---------- 2. the room ---------- */
  const port = 8800 + Math.floor(Math.random() * 150), base = 'http://localhost:' + port;
  const srv = cp.spawn(process.execPath, [path.join(R, 'v2', 'arena', 'relay.js'), String(port)], { stdio: ['ignore', 'pipe', 'pipe'] });
  await new Promise((r) => srv.stdout.once('data', r));
  const bT = await chromium.launch(), bA = await chromium.launch(), bB = await chromium.launch(), bC = await chromium.launch();   /* four separate browser processes: teacher + 3 pilots */
  const errs = [];
  try {
    const teacher = await (await bT.newContext({ viewport: { width: 1366, height: 768 } })).newPage();
    await teacher.goto(base + '/arena/'); await teacher.selectOption('#lv', 'T2'); await teacher.click('#n button[data-n="3"]'); await teacher.click('#mk'); await teacher.waitForSelector('#code:not(:empty)');
    const code = (await teacher.textContent('#code')).trim(), key = await teacher.evaluate((c) => sessionStorage.getItem('arena-key-' + c), code);
    ok(/^[A-Z]{5}$/.test(code), 'room: the teacher made room ' + code); ev.code = code;
    const cA = await bA.newContext({ viewport: { width: 1366, height: 768 } }), cB = await bB.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
    const open = async (ctx, seat) => { const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(seat + ': ' + e.message)); await p.goto(base + '/arena/hover.html?room=' + code + '&seat=' + seat + '&voice=0'); return p; };
    const pA = await open(cA, 'rescue'); let pB = await open(cB, 'falcon'); const pC = await open(await bC.newContext({ viewport: { width: 1366, height: 768 } }), 'skybolt');   /* C: an idle pilot, never touches anything */
    await pC.waitForSelector('#wait', { state: 'visible' });
    await pA.waitForSelector('#wait', { state: 'visible' }); await pB.waitForSelector('#wait', { state: 'visible' });
    await pA.waitForFunction(() => /Falcon/.test(document.getElementById('waitSeats').textContent), null, { timeout: 5000 }).catch(() => {}); const seatedTxt = await pA.textContent('#waitSeats'); ok(/Rescue Pilot/.test(seatedTxt) && /Falcon Pilot/.test(seatedTxt), 'room: both pilots see the two seats in the waiting room');
    if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); await teacher.screenshot({ path: path.join(SHOTS, '1-teacher-lobby.png') }); await pB.screenshot({ path: path.join(SHOTS, '2-phone-waiting.png') }); }
    await teacher.waitForFunction(() => !document.getElementById('go').disabled); await teacher.click('#go');
    /* both start on the room's clock */
    const startOf = (p) => p.evaluate(() => new Promise((r) => { const t = setInterval(() => { if (window.__arena && window.__arena.started) { clearInterval(t); r(Date.now()); } }, 20); }));
    await Promise.all([startOf(pA), startOf(pB)]); const lags = await Promise.all([pA, pB].map((p) => p.evaluate(() => window.__arena.startLag)));
    ev.startLagMs = lags; ev.startSkewMs = Math.abs(lags[0] - lags[1]);
    ok(lags.every((x) => x >= 0 && x < 300), 'start: both pilots start on the room clock, ' + lags.map((x) => x.toFixed(0)).join(' and ') + ' ms after the start time (one frame at software-graphics speed)');
    if (SHOTS) await pA.screenshot({ path: path.join(SHOTS, '3-desktop-flying.png') });
    /* robot pilots. A: keyboard; B: touch only (CDP touch events, held). plan(i): 'right' | 'wrong' | 'idle' */
    const steer = (plan) => `(() => { const R = window.__r, A = window.__arena, P = R.P, g = R.G.cur; if (!g || g.done || !g.q || P.done) return { k: null };
      const kind = (${JSON.stringify(plan)})[A.log.length] || 'right'; const rk = g.q.items.findIndex((x) => x.right), k = kind === 'wrong' ? (rk + 1) % 3 : rk;
      return { kind, dx: g.sp[k] - P.off, dy: g.hy[k] - P.y, gap: g.s - P.s, n: A.log.length, done: P.done }; })()`;
    const planA = { 2: 'wrong', 4: 'idle', 14: 'wrong' }   /* 5 and 7 are facts coming back; 8-10 are a first-try streak that earns a power */, planB = { 1: 'wrong' };
    const runA = (async () => {   /* the keyboard pilot steers in short taps sized to how far the ring is (a held key at 16 frames a second overshoots) */
      const nextIdle = `(() => { const A = window.__arena, g = window.__r.G.cur; return (${JSON.stringify(planA)})[A.log.length + 1] === 'idle' && g && !g.done && g.s - window.__r.P.s < 90; })()`;
      for (let n = 0; n < 3000; n++) { const s = await pA.evaluate(steer(planA)).catch(() => null); if (!s) break; if (await pA.evaluate(() => window.__r.P.done)) break;
        if (n % 25 === 10 && await pA.evaluate(() => !document.getElementById('abTurbo').disabled)) await pA.keyboard.press('Space');   /* fire a banked turbo now and then */
        /* a power he earned: Q (the room decides: a gust to the pilot ahead, or 'no one ahead' if he leads) */
        if (await pA.evaluate(() => document.getElementById('abil').style.display !== 'none' && !document.getElementById('abWind').disabled)) { await pA.keyboard.press('KeyQ'); await sleep(300); }
        else if (await pA.evaluate(() => document.getElementById('abil').style.display !== 'none' && document.getElementById('abWind').disabled && !document.getElementById('abShield').disabled)) { await pA.keyboard.press('KeyE'); await sleep(300); }   /* the leader cannot send a gust: he takes the shield */
        /* his own pause, once: P, 2 s, P */
        if (!ev.selfPause && s.n >= 9 && !(await pA.evaluate(() => window.__snapPaused = window.__arena.pWhy))) { const sb = await pB.evaluate(() => window.__r.P.s).catch(() => null); await pA.keyboard.press('KeyP'); await sleep(400); const a0 = await pA.evaluate(() => window.__r.P.s);
          await sleep(1600); const a1 = await pA.evaluate(() => window.__r.P.s), seen = await pA.evaluate(() => getComputedStyle(document.getElementById('paused')).display), sb1 = await pB.evaluate(() => window.__r.P.s).catch(() => null);
          await pA.keyboard.press('KeyP'); ev.selfPause = { a0, a1, sheet: seen, b0: sb, b1: sb1 }; }
        if (s.dx === undefined || s.kind === 'idle' || await pA.evaluate(nextIdle)) { await sleep(50); continue; }   /* no gate, or the gate he must fly with no hands: let go */
        const ks = []; if (Math.abs(s.dx) > 0.3) ks.push(s.dx < 0 ? 'ArrowLeft' : 'ArrowRight'); if (Math.abs(s.dy) > 0.3) ks.push(s.dy > 0 ? 'ArrowUp' : 'ArrowDown');
        if (!ks.length) { await sleep(50); continue; }
        const ms = Math.max(30, Math.min(160, 1000 * Math.max(Math.abs(s.dx) / 9, Math.abs(s.dy) / 5.5) * 0.6));
        for (const k of ks) await pA.keyboard.down(k); await sleep(ms); for (const k of ks) await pA.keyboard.up(k); await sleep(40); } })();
    let dropped = false; const dropAt = 4;
    const touchDrive = async (page) => { const cdp = await page.context().newCDPSession(page); let held = null;
      const put = async (pt) => { if (JSON.stringify(pt) === JSON.stringify(held)) return; if (!pt) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); held = null; return; }
        await cdp.send('Input.dispatchTouchEvent', { type: held ? 'touchMove' : 'touchStart', touchPoints: [{ x: pt[0], y: pt[1], id: 1 }] }); held = pt; };
      for (let n = 0; n < 2400; n++) { const s = await page.evaluate(steer(planB)).catch(() => null); if (!s) return 'gone'; if (await page.evaluate(() => window.__r.P.done).catch(() => true)) break;
        if (!dropped && s.n >= dropAt) return 'drop';
        if (await page.evaluate(() => !!window.__arena.pWhy)) { await put(null); await sleep(100); continue; }   /* a paused race: lift the finger (a finger held over the pause screen does not steer after it) */
        if (s.k === null && s.dx === undefined) { await put(null); await sleep(60); continue; }
        const x = s.dx < -0.35 ? 40 : s.dx > 0.35 ? 350 : 195, y = s.dy > 0.35 ? 320 : s.dy < -0.35 ? 640 : 420;   /* sides steer, top climbs, bottom dives (the middle band is neutral) */
        if (x === 195 && y === 420) { await put(null); await sleep(50); continue; }
        const ms = Math.max(30, Math.min(160, 1000 * Math.max(Math.abs(s.dx) / 9, Math.abs(s.dy) / 5.5) * 0.6)); await put([x, y]); await sleep(ms); await put(null); await sleep(40); }   /* short touches sized to the distance, like the keyboard pilot */
      await put(null); return 'done'; };
    /* the teacher pauses the whole room once, when A has 6 answers */
    const tPause = (async () => { for (let i = 0; i < 1200; i++) { const n = await pA.evaluate(() => window.__arena && window.__arena.log ? window.__arena.log.length : 0).catch(() => 0); if (n >= 6) break; await sleep(250); }
      await teacher.click('#pz'); await sleep(1500); const s0 = await Promise.all([pA, pC].map((p) => p.evaluate(() => window.__r.P.s))); const sheet = await pC.evaluate(() => document.getElementById('pausedT').textContent);
      await sleep(1500); const s1 = await Promise.all([pA, pC].map((p) => p.evaluate(() => window.__r.P.s))); const c0 = (await (await fetch(base + '/arena-api/state', { method: 'POST', body: JSON.stringify({ code, key }) })).json()).clock;
      await teacher.click('#pz'); await sleep(1500); const s2 = await pC.evaluate(() => window.__r.P.s); ev.teacherPause = { s0, s1, s2, sheet, c0 }; })();
    let rB = await touchDrive(pB);
    if (rB === 'drop') { /* 4. B drops: the page is closed mid-race, then opened again on the same computer */
      const before = await pB.evaluate(() => ({ s: window.__r.P.s, n: window.__arena.log.length })); await sleep(400);
      const roomBefore = await (await fetch(base + '/arena-api/state', { method: 'POST', body: JSON.stringify({ code, key }) })).json();
      await pB.close(); dropped = true; await sleep(3500);
      const off = await (await fetch(base + '/arena-api/state', { method: 'POST', body: JSON.stringify({ code, key }) })).json();
      ok(!off.seats.find((p) => p.id === 'falcon').online, 'reconnect: the room sees Falcon drop');
      pB = await cB.newPage(); pB.on('pageerror', (e) => errs.push('falcon2: ' + e.message)); await pB.goto(base + '/arena/hover.html?room=' + code + '&voice=0');
      await pB.waitForFunction(() => window.__arena && window.__arena.started, null, { timeout: 20000 });
      const after = await pB.evaluate(() => ({ s: window.__r.P.s, n: window.__arena.log.length, seat: document.querySelector('#board .me') && document.querySelector('#board .me').textContent }));
      const gS = roomBefore.seats.find((p) => p.id === 'falcon');
      ev.reconnect = { before, after, roomScoreBefore: gS.score };
      ok(/Falcon/.test(after.seat || ''), 'reconnect: back in his own seat (Falcon) with no seat pick');
      ok(after.n === before.n && Math.abs(after.s - before.s) < 40, 'reconnect: his answers (' + after.n + ') and course place (' + after.s.toFixed(0) + ' vs ' + before.s.toFixed(0) + ') are kept');
      if (SHOTS) await pB.screenshot({ path: path.join(SHOTS, '4-phone-back-after-drop.png') });
      rB = await touchDrive(pB); }
    await runA; await tPause;
    /* both finish; the room ends the race */
    await Promise.all([pA, pB, pC].map((p) => p.waitForFunction(() => window.__arenaEnd, null, { timeout: 300000 })));
    const endA = await pA.evaluate(() => window.__arenaEnd), endB = await pB.evaluate(() => window.__arenaEnd);
    const fin = await (await fetch(base + '/arena-api/state', { method: 'POST', body: JSON.stringify({ code, key }) })).json();
    ev.room = fin.seats.map((p) => ({ id: p.id, fin: p.fin, score: p.score })); ev.order = fin.order;
    const sA = fin.seats.find((p) => p.id === 'rescue').score, sB = fin.seats.find((p) => p.id === 'falcon').score;
    ok(fin.state === 'done' && fin.seats.every((p) => !p.taken || p.fin != null), 'room: the race ended with all three pilots finished');
    const sC = fin.seats.find((p) => p.id === 'skybolt'); ok(fin.order[2] === 'skybolt' && sC.score.right === 0, 'place: the idle pilot (no keys, no touch) is last with 0 right (' + fin.order.join(', ') + '; he flew the whole course, ' + sC.fin + ' s)');
    const tp = ev.teacherPause || {}; ok(tp.s0 && tp.s0.every((x, i) => Math.abs(x - tp.s1[i]) < 0.5) && /teacher paused/.test(tp.sheet) && tp.s2 > tp.s1[1] + 5, 'pause: the teacher\'s pause stopped every pilot for 1.5 s and showed it; then they flew on ' + JSON.stringify(tp));
    const sp = ev.selfPause || {}; ok(sp.a0 != null && Math.abs(sp.a1 - sp.a0) < 0.5 && sp.sheet === 'flex' && (sp.b0 == null || sp.b1 > sp.b0 + 5), 'pause: his own pause stops only him (the others fly on) ' + JSON.stringify(sp));
    const pw = await pA.evaluate(() => ({ used: window.__arena.used || [], refused: window.__arena.refused || [] })); ev.powersA = pw; ev.feed = fin.feed;
    ok(pw.used.length >= 1 && pw.refused.length <= 2, 'abilities: A earned a power and used it (Q, or E when he leads); the room ruled on it ' + JSON.stringify(pw));
    const hitsB = await pB.evaluate(() => window.__arena.hits || []); ev.hitsB = hitsB;
    const tbA = await pA.evaluate(() => window.__arena.turbos || []); ev.turbosA = tbA; ok(tbA.length >= 1, 'turbo: A fired banked turbos with Space (' + tbA.length + ')');
    const usedB = await pB.evaluate(() => (window.__arena.used || []).length); ok(usedB === 0, 'abilities: the touch pilot never pressed a power by accident while steering (' + usedB + ')');
    ok(endA.mismatch === 0 && endB.mismatch === 0, 'score: the page and the room agree on every answer (A ' + endA.sent.length + ', B ' + endB.sent.length + ')');
    ok(endA.sent.every((x) => x.room === x.local), 'score: every answer of A judged the same by page and room');
    const a2 = endA.sent[2], a4 = endA.sent[4]; ev.planned = { a2, a4 };
    const aw = [endA.sent[2], endA.sent[14]].filter(Boolean); ev.planned.wrongs = aw; ok(aw.some((x) => x.room === 'wrong') && aw.every((x) => x.room !== 'right'), 'score: A\'s planned wrong rings count wrong, never right (' + aw.map((x) => x.room).join(', ') + ')');
    ok(a4 && a4.room === 'none' && !a4.deliberate, 'score: A\'s gate flown with no input is no answer (no passive credit)');
    ok(sA.right === endA.sent.filter((x) => x.room === 'right').length && sA.wrong >= 1 && sA.none >= 1, 'score: A ' + sA.right + ' right, ' + sA.wrong + ' wrong, ' + sA.none + ' no answer, ' + sA.acc + '%');
    ok(sB.wrong >= 1 && sB.right >= 8, 'score: B (touch only, dropped once) ' + sB.right + ' right, ' + sB.wrong + ' wrong, ' + sB.none + ' no answer');
    const tb = await teacher.$$eval('#rows tr', (rs) => rs.map((r) => [r.dataset.seat, ...[...r.children].slice(3, 6).map((c) => +c.textContent)]));
    ok(tb.every(([id, r, w, n]) => { const s = fin.seats.find((p) => p.id === id).score; return s.right === r && s.wrong === w && s.none === n; }), 'teacher: the board shows the room\'s numbers ' + JSON.stringify(tb));
    /* 5. performance (emulation) */
    const fps = (p) => p.evaluate(() => new Promise((r) => { const t = []; let l = performance.now(); const f = (n) => { t.push(n - l); l = n; if (t.length < 90) requestAnimationFrame(f); else { t.sort((a, b) => a - b); r({ fps: +(1000 / (t.reduce((a, b) => a + b) / t.length)).toFixed(1), p95: +t[Math.floor(t.length * 0.95)].toFixed(1) }); } }; requestAnimationFrame(f); }));
    ev.perfEnd = { A: await fps(pA), B: await fps(pB), C: await fps(pC) };
    ev.perfRace = { A: await pA.evaluate(() => window.__r.ctx.M && window.__r.ctx.M.report ? window.__r.ctx.M.report() : null).catch(() => null) };
    if (SHOTS) { await pA.screenshot({ path: path.join(SHOTS, '5-desktop-end.png') }); await pB.screenshot({ path: path.join(SHOTS, '6-phone-end.png') }); await teacher.screenshot({ path: path.join(SHOTS, '7-teacher-end.png') }); }
    /* the teacher starts a second race in the same room: both pages start fresh (new order, score from zero) */
    await teacher.click('#go');
    const again = await Promise.all([pA, pB].map((p) => p.waitForFunction(() => window.__arena && window.__arena.started && window.__r && window.__r.raceNo === 2, null, { timeout: 30000 }).then(() => true, () => false)));
    const st2 = await (await fetch(base + '/arena-api/state', { method: 'POST', body: JSON.stringify({ code, key }) })).json();
    ok(again.every(Boolean) && st2.race === 2 && st2.seats.every((p) => p.score.asked === 0), 'race again: both pilots start race 2 in the same room, scores from zero');
    /* a page that claims a jump to the finish: the room keeps him where a craft could be */
    { const post = (c, o) => fetch(base + '/arena-api/' + c, { method: 'POST', body: JSON.stringify(o) }).then((r) => r.json());
      const rm = await post('room', { lv: 'T1', seats: 2 }), a = await post('join', { code: rm.code, seat: 'rescue' }); await post('join', { code: rm.code, seat: 'falcon' });
      await post('start', { code: rm.code, key: rm.key }); await sleep(5300); let last; for (let i = 0; i < 100; i++) last = await post('pos', { code: rm.code, token: a.token, s: 2470, fin: true });
      ev.teleport = last; ok(last.fin == null && last.s < 120, 'room: 100 claimed jumps to the finish are refused (kept at ' + last.s + ')'); }
    ev.endA = { place: endA.place, score: endA.score, fin: endA.fin }; ev.endB = { place: endB.place, score: endB.score, fin: endB.fin };
    ev.sentA = endA.sent; ev.sentB = endB.sent;
  } catch (e) { fails.push('crash: ' + (e.stack || e).toString().slice(0, 400)); }
  ok(!errs.length, 'no page errors' + (errs.length ? ': ' + errs.slice(0, 3).join(' | ') : ''));
  await Promise.all([bT, bA, bB, bC].map((b) => b.close())); srv.kill();
  ev.fails = fails; ev.oks = oks; fs.writeFileSync(OUT, JSON.stringify(ev, null, 1));
  oks.forEach((m) => console.log('ok   ' + m)); fails.forEach((m) => console.log('FAIL ' + m)); console.log(oks.length + ' ok, ' + fails.length + ' failed. Evidence: ' + OUT);
  process.exit(fails.length ? 1 : 0);
})();
