/* coins (src/CoreKitActs.html, KIT-WISHLIST line 11): make an amount with drawn coins (and a dollar bill) inside the REAL One Bite player, by tap only,
   as a TEST- boy. Plain, fewest-coins and dollar amounts play to "mastered"; a wrong Check is a miss that says what to look at; the right amount with
   too many coins (fewest) is a soft nudge, not a miss; the How line counts on to THIS amount; bad data is refused. No sideways scroll, every control
   44 px or more. Run at 390 px and at 1366 x 768 from tests/lib/core.js. */
module.exports = async function (pg) {
  const fails = [], oks = [];
  const r = await pg.evaluate(async (stepSrc) => {
    const out = { bad: [], seen: {}, did: {} }, sleep = ms => new Promise(x => setTimeout(x, ms)), step = (0, eval)('(' + stepSrc + ')');
    for (let i = 0; i < 100 && !(window.TLCORE && TLCORE.actsJoined); i++) await sleep(50);
    if (!OBK.types.coins) { out.bad.push('coins did not join the Activity Kit'); return out; }
    [{ type: 'coins', total: 0 }, { type: 'coins', total: 501 }, { type: 'coins', total: 7, coins: ['x'] }, { type: 'coins', total: 3, coins: ['n', 'd'] }, { type: 'coins', total: 99, coins: ['p'] }]
      .forEach(d => { if (!OBK.err(d, 'B23')) out.bad.push('bad data was not refused: ' + JSON.stringify(d)); });
    const C = [{ type: 'coins', total: 41 }, { type: 'coins', total: 65, fewest: true }, { type: 'coins', total: 135 }];
    C.forEach(d => { const e = OBK.err(d, 'B23'); if (e) out.bad.push('good data was refused: ' + e); });
    if (!/25¢, 35¢, 40¢, 41¢/.test(OBK.how(C[0]))) out.bad.push('the How line does not count on to 41¢ (got "' + OBK.how(C[0]) + '")');
    { const d = C[1], s = OBK.init(d); ['d', 'd', 'd', 'd', 'd', 'd', 'n'].forEach(k => OBK.tap(d, s, 'add', k)); const j = OBK.judge(d, s);
      if (j.ok || !j.soft || !/look/i.test(j.msg)) out.bad.push('65¢ with 7 coins (fewest) must be a soft nudge, not right and not a miss'); else out.did.soft = 1; }
    const app = document.getElementById('app'), FIX = 'MATH.PV.L03.02', keep = ONE_BITE[FIX], prev = window.OB_LIVE; window.OB_LIVE = 'test';
    const base = { band: 'B23', pic: '🪙', today: 'Kit test lesson', why: 'Testing coins.', watch: { q: 'Watch', steps: ['One.', 'Two.'] }, oops: { wrong: '1', right: '2', why: 'x' }, ways: ['a', 'b'] };
    const cloze = { type: 'cloze', t: 'A dime is ___ cents.', o: ['10', '5'], a: '10' }, order = { type: 'order', steps: ['Quarters first.', 'Then dimes.', 'Then pennies.'] };
    for (let i = 0; i < C.length; i++) {
      ONE_BITE[FIX] = Object.assign({}, base, { do: [Object.assign({}, C[i]), Object.assign({}, cloze)], your: [Object.assign({}, C[(i + 1) % C.length]), Object.assign({}, order), Object.assign({}, cloze)] });
      A.overlay = null; A.play = null; A.res = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.view = 'hub'; render();
      await sleep(15); startMission('MATH', FIX, 'skill'); await sleep(20);
      const p = A.play; if (!p || !p.ob) { out.bad.push('the made-up lesson did not open'); break; }
      let n = 0, err = '', last = '';
      while (A.view === 'play' && A.play === p && n++ < 400) {
        const st = p.ob.stage;
        if (st === 'do' || st === 'your') { const k = p.ob.kit, d = k.acts[k.i], key = st + k.i, s0 = k.s;
          if (key !== last) { last = key; await sleep(30);
            if (d.type === 'coins') { out.seen[d.total] = 1;
              if (document.documentElement.scrollWidth > innerWidth + 1) { err = 'coins: scrolls sideways at ' + innerWidth + ' px'; break; }
              const small = [...app.querySelectorAll('.obk button[data-obk]')].filter(el => { const b = el.getBoundingClientRect(); return b.width > 0 && Math.min(b.width, b.height) < 44; });
              if (small.length) { err = 'coins: a control is smaller than 44 px (' + small[0].outerHTML.slice(0, 80) + ')'; break; } } }
          const w = d.type === 'coins' && st === 'do' && !s0.misses && s0.bag.length > 0 && !k.s.over, before = s0.misses, a = step(w);
          if (/^no |unknown/.test(a)) { err = st + ' ' + (k.i + 1) + ' (' + d.type + '): ' + a; break; }
          if (w && a === 'check') { await sleep(10); if (s0.misses <= before) { err = 'coins: a wrong amount was not a miss'; break; }
            if (!/look/i.test(s0.msg || '')) { err = 'coins: the miss does not say what to look at (got "' + s0.msg + '")'; break; } out.did.miss = 1; }
          await sleep(3); continue; }
        if (st !== 'q') { const o = app.querySelector('[data-ob=rpick]:not([disabled])'); if (o) { const q = p.ob.bite.ready[p.ob.ri]; app.querySelector('[data-ob=rpick][data-k="' + q.o.indexOf(q.a) + '"]').click(); await sleep(3); continue; }
          const go = app.querySelector('.ob-foot .ob-go'); if (!go) { err = st + ': no forward button'; break; } go.click(); await sleep(3); continue; }
        const it = p.items[p.i]; p.shownAt = 0; p.cool = 0; if (it.t === 'write') p.text = new Array((it.min || 5) + 2).join('word ');
        answer(it.t === 'num' ? String(it.a) : it.t === 'write' ? p.text : it.correct); await sleep(2); next(); await sleep(2); }
      if (!err && !(A.st.skills[FIX] && A.st.skills[FIX].m)) err = 'the lesson did not reach "mastered" (stage ' + (A.play && A.play.ob && A.play.ob.stage) + ')';
      if (err) out.bad.push('lesson ' + (i + 1) + ': ' + err);
    }
    if (keep) ONE_BITE[FIX] = keep; else delete ONE_BITE[FIX]; window.OB_LIVE = prev; A.overlay = null; A.play = null; A.view = 'hub'; render();
    return out;
  }, require('./onebite.js').obkStep.toString()).catch(e => ({ bad: ['crashed: ' + String(e).slice(0, 300)], seen: {}, did: {} }));
  r.bad.forEach(b => fails.push('coins: ' + b));
  const missing = ['41', '65', '135'].filter(k => !r.seen[k]).concat(['miss', 'soft'].filter(k => !r.did[k]).map(k => 'the ' + k + ' check'));
  if (missing.length) fails.push('coins: never played: ' + missing.join(', '));
  if (!fails.length) oks.push('coins: make 41¢, 65¢ (fewest) and $1.35 with drawn coins and a bill, by tap to "mastered"; a wrong amount says what to look at; too many coins is a nudge; bad data refused');
  return { fails, oks };
};
