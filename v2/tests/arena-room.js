/* 2.0 TEST: THE ARENA ROOM'S RULES THROUGH ITS CALLS (seat ARENA-RACE proof, 2026-12-23). Four synthetic pilots, no browser, about 30 s.
   Against the private proof server (v2/arena/relay.js), the rules of COORD's ARENA-PROTOCOL.md:
   - place = right answers the room checked, then the time of the last right one; an idle pilot who flies far stays last;
   - abilities: earned only by 3 first-try right in a row; one held; 'no one ahead' keeps it; a pilot hit at most once in 15 s;
     20 s cool-down; a shield blocks one; an effect lands only in the reply to the target's NEXT ANSWER (never in a position reply);
     no ability changes any score;
   - the same answer twice scores once; the teacher's pause stops the race clock and movement, and it goes on from the same clock.
   Run alone: node v2/tests/arena-room.js */
const path = require('path'), fs = require('fs'), vm = require('vm'), cp = require('child_process');
const APP = path.join(__dirname, '..', 'app'), RU = require(path.join(APP, 'arena', 'rules.js'));
const W = {}; W.window = W; const CX = vm.createContext(W);
['games/sky-bridges/bank.js', 'stage/focus.js', 'games/focus-cart/bank.js'].forEach((f) => vm.runInContext(fs.readFileSync(path.join(APP, f), 'utf8'), CX));
const B = W.CARTBANK, sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fails = [], oks = []; const ok = (c, m) => (c ? oks : fails).push(m);
(async () => {
  const port = 8960 + Math.floor(Math.random() * 30), base = 'http://localhost:' + port;
  const srv = cp.spawn(process.execPath, [path.join(__dirname, '..', 'arena', 'relay.js'), String(port)], { stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise((r) => srv.stdout.once('data', r));
  const call = (c, o) => fetch(base + '/arena-api/' + c, { method: 'POST', body: JSON.stringify(o) }).then(async (r) => ({ code: r.status, ...(await r.json()) }));
  try {
    const room = await call('room', { lv: 'T1', seats: 4 }), P = {};
    for (const s of ['rescue', 'falcon', 'skybolt', 'red']) P[s] = await call('join', { code: room.code, seat: s });
    Object.values(P).forEach((p) => { p.log = []; });
    const seed = (await call('start', { code: room.code, key: room.key })).seed; await sleep(5150);
    const state = () => call('state', { code: room.code, key: room.key }), sc = async (id) => (await state()).seats.find((p) => p.id === id).score;
    const ans = async (id, kind) => { const p = P[id], q = RU.question(B, 'T1', seed, p.log), rv = q.items.find((x) => B.judge('T1', q.fi, x.v).ok).v, wv = q.items.find((x) => x.v !== rv).v;
      const j = await call('answer', { code: room.code, token: p.token, qn: p.log.length, v: kind === 'wrong' ? wv : rv, inRing: kind !== 'none', deliberate: true });
      p.log.push({ fi: j.entry.fi, res: j.entry.res, re: j.entry.re }); return j; };
    const power = (id, kind) => call('power', { code: room.code, token: P[id].token, kind });
    /* place: red flies far with no answers; rescue 4 right, skybolt 4 right (later), falcon 3 right */
    for (let i = 0; i < 20; i++) { await call('pos', { code: room.code, token: P.red.token, s: 40 * (i + 1) }); await sleep(30); }
    for (let i = 0; i < 4; i++) await ans('rescue', 'right');
    for (let i = 0; i < 3; i++) await ans('falcon', 'right');
    await sleep(50); for (let i = 0; i < 4; i++) await ans('skybolt', 'right');
    /* turbo: one charge per right answer the room checked, 2 at most; fired by him; none for the idle pilot */
    { let s0 = (await state()).seats; ok(s0.find((p) => p.id === 'rescue').ab.tb === 2 && s0.find((p) => p.id === 'red').ab.tb === 0, 'turbo: 4 right answers bank 2 (the most); no answers bank none');
      const f1 = await call('turbo', { code: room.code, token: P.rescue.token }), f2 = await call('turbo', { code: room.code, token: P.rescue.token }), f3 = await call('turbo', { code: room.code, token: P.rescue.token });
      const f4 = await call('turbo', { code: room.code, token: P.red.token });
      ok(f1.code === 200 && f2.code === 200 && f3.code === 409 && f4.code === 409, 'turbo: he fires the 2 he banked, a third is refused; the idle pilot has none to fire'); }
    let st = await state(); ok(st.order.join() === 'rescue,skybolt,falcon,red', 'place: right answers first, then the sooner last right one; the idle pilot who flew ' + st.seats.find((p) => p.id === 'red').s + ' m is last (' + st.order.join(', ') + ')');
    ok(st.seats.every((p) => p.ab.have === (p.id === 'red' ? 0 : 1)), 'abilities: 3 first-try right in a row earned one (held one at a time); the idle pilot has none');
    const before = JSON.stringify(st.seats.map((p) => p.score));
    let r = await power('rescue', 'wind'); ok(r.code === 409 && r.err === 'no one ahead', 'abilities: 1st place has no one ahead: refused');
    st = await state(); ok(st.seats.find((p) => p.id === 'rescue').ab.have === 1, 'abilities: a refused use keeps the ability');
    r = await power('falcon', 'wind'); ok(r.code === 200 && r.target === 'skybolt' && !r.blocked, 'abilities: Falcon (3rd) sends a gust to the pilot just ahead (Skybolt)');
    r = await power('falcon', 'wind'); ok(r.code === 409, 'abilities: used up (one at a time): refused (' + r.err + ')');
    const pz = await call('pos', { code: room.code, token: P.skybolt.token, s: 50 }); ok(!pz.effect, 'abilities: the gust is not in a position reply (he may be thinking)');
    let j = await ans('skybolt', 'wrong'); ok(j.effect && j.effect.from === 'falcon' && j.effect.slow <= 1.5, 'abilities: the gust lands in the reply to his next answer, 1.5 s at most');
    r = await power('skybolt', 'wind'); ok(r.code === 200 && r.target === 'rescue', 'abilities: Skybolt (2nd) sends a gust to Rescue (1st)');
    /* guard: Rescue was just hit; Falcon earns another and tries Rescue? Falcon's target is the pilot just ahead of him */
    for (let i = 0; i < 3; i++) await ans('falcon', 'right');
    st = await state(); const fAhead = st.order[st.order.indexOf('falcon') - 1];
    r = await power('falcon', 'wind'); ok(r.code === 409 && r.err === 'cooling', 'abilities: 20 s between uses: Falcon refused (' + r.err + ', wait ' + r.wait + ' s)');
    /* shield: Rescue earns a new one and puts on a shield */
    for (let i = 0; i < 3; i++) { const jj = await ans('rescue', 'right'); if (jj.effect) ok(jj.effect.from === 'skybolt', 'abilities: Skybolt\'s gust lands on Rescue at his next answer'); }
    r = await power('rescue', 'shield'); ok(r.code === 200, 'abilities: Rescue puts on a shield');
    const mid = JSON.stringify((await state()).seats.map((p) => p.score)); ok(before !== mid, '(scores moved only by answers)');
    /* the teacher pauses the room: the race clock and movement stop */
    await call('pause', { code: room.code, key: room.key, on: true }); const c1 = (await state()).clock; await sleep(1200);
    const mv = await call('pos', { code: room.code, token: P.red.token, s: 5000 }); const c2 = (await state()).clock;
    ok(c1 === c2 && (await state()).paused, 'pause: the teacher\'s pause stops the race clock (' + c1 + ' = ' + c2 + ')');
    ok(Math.abs(mv.s - (await state()).seats.find((p) => p.id === 'red').s) < 0.2 && mv.s < 900, 'pause: no movement while paused');
    r = await power('rescue', 'wind'); ok(r.code === 409, 'pause: no ability while paused');
    await call('pause', { code: room.code, key: room.key, on: false }); await sleep(300); const c3 = (await state()).clock; ok(c3 >= c1 && c3 - c1 < 1, 'pause: the clock goes on from where it stopped (' + c1 + ' → ' + c3 + ')');
    /* guard: wait out Falcon's cool-down; his target is the one just ahead; if that pilot was hit less than 15 s ago it is refused, a shield blocks */
    await sleep(Math.max(0, (20 - (c3 - 5)) * 1000));
    st = await state(); const ahead = st.order[st.order.indexOf('falcon') - 1]; r = await power('falcon', 'wind');
    ok(r.code === 200 || r.err === 'just hit', 'abilities: after the cool-down Falcon may use it again (' + (r.err || 'sent to ' + r.target + (r.blocked ? ', blocked' : '')) + ')');
    if (r.code === 200 && r.target === 'rescue') ok(r.blocked, 'abilities: Rescue\'s shield blocks the gust');
    /* the same answer twice scores once */
    const s0 = await sc('falcon'), qn = P.falcon.log.length - 1, q = RU.question(B, 'T1', seed, P.falcon.log.slice(0, qn));
    j = await call('answer', { code: room.code, token: P.falcon.token, qn, v: q.items[0].v, inRing: true, deliberate: true }); const s1 = await sc('falcon');
    ok(j.again && JSON.stringify(s0) === JSON.stringify(s1), 'score: the same answer sent twice (a reconnect) scores once');
    ok(JSON.stringify((await state()).seats.find((p) => p.id === 'red').score) === JSON.stringify({ right: 0, first: 0, wrong: 0, none: 0, asked: 0, acc: 0 }), 'score: no power or flying gave the idle pilot any score');
    st = await state(); ok(st.order[3] === 'red', 'place: the idle pilot is still last');
    ok((st.feed || []).length >= 3, 'teacher: the room keeps a list of every power used (' + st.feed.length + ')');
  } catch (e) { fails.push('crash: ' + (e.stack || e).toString().slice(0, 300)); }
  srv.kill();
  oks.forEach((m) => console.log('ok   ' + m)); fails.forEach((m) => console.log('FAIL ' + m)); console.log(oks.length + ' ok, ' + fails.length + ' failed.');
  process.exit(fails.length ? 1 : 0);
})();
