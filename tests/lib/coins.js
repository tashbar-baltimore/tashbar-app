/* coins (src/CoreKitActs.html, KIT-WISHLIST line 11): make an amount with drawn coins (and a dollar bill) inside the REAL One Bite player, by tap only,
   as a TEST- boy. Plain, fewest-coins and dollar amounts play to "mastered"; a wrong Check is a miss that says what to look at (no totals), and two show the answer; the purse takes 20 and says when it is full; the right amount with
   too many coins (fewest) is a soft nudge, not a miss; the How line counts on to THIS amount; bad data is refused. No sideways scroll, every control
   44 px or more. Run at 390 px and at 1366 x 768 from tests/lib/core.js. */
module.exports = async function (pg) {
  const fails = [], oks = [];
  const r = await pg.evaluate(async (stepSrc) => {
    const out = { bad: [], seen: {}, did: {} }, sleep = ms => new Promise(x => setTimeout(x, ms)), step = (0, eval)('(' + stepSrc + ')');
    for (let i = 0; i < 100 && !(window.TLCORE && TLCORE.actsJoined); i++) await sleep(50);
    if (!OBK.types.coins) { out.bad.push('coins did not join the Activity Kit'); return out; }
    [{ type: 'coins', total: 0 }, { type: 'coins', total: 501 }, { type: 'coins', total: 7, coins: ['x'] }, { type: 'coins', total: 3, coins: ['n', 'd'] }, { type: 'coins', total: 99, coins: ['p'] },
     { type: 'coins', total: 50, coins: ['q', 'q'] }, { type: 'coins', total: 50, fewest: 'yes' }, { type: 'coins', total: 2.5 }, { type: 'coins', total: 50, coins: [] },
     { type: 'coins', total: 50, hide: 'yes' }, { type: 'coins', total: 50, coins: ['D', 'q'] }, { type: 'coins', total: 455, coins: ['q', 'd', 'p'] }]
      .forEach((d, i) => { const e = OBK.err(d, 'B23'), why = [/whole cents/, /whole cents/, /list of/, /cannot be made/, /more than 20/, /repeat/, /true or false/, /whole cents/, /list of/, /true or false/, /dollar bill/, /more than 20/][i];
        if (!e || !why.test(e)) out.bad.push('bad data was not refused for the right reason: ' + JSON.stringify(d) + ' -> ' + (e || 'accepted')); });
    const C = [{ type: 'coins', total: 41 }, { type: 'coins', total: 65, fewest: true }, { type: 'coins', total: 135, hide: true }];
    C.forEach(d => { const e = OBK.err(d, 'B23'); if (e) out.bad.push('good data was refused: ' + e); });
    C.forEach(d => { const h = OBK.how(d), b = OBK.types.coins; if (!/count on/i.test(h)) out.bad.push('the How line does not say to count on (got "' + h + '")');
      const s = OBK.init(d); b.solve(d, s); let run = 0; const sums = s.bag.slice(0, -1).map(k => (run += ({ p: 1, n: 5, d: 10, q: 25, D: 100 })[k])).filter(v => v !== d.total);
      if (sums.some(v => h.includes((v < 100 ? v + '¢' : '$' + (v / 100).toFixed(2))))) out.bad.push('the How line gives away the running totals of the answer (shown from the start in Do it with me): "' + h + '"'); });
    { const d = C[1], s = OBK.init(d); ['d', 'd', 'd', 'd', 'd', 'd', 'n'].forEach(k => OBK.tap(d, s, 'add', k)); s.g = true; const j = OBK.judge(d, s);
      if (j.ok || !j.soft || !/look/i.test(j.msg)) out.bad.push('65¢ with 7 coins (fewest) must be a soft nudge, not right and not a miss'); else out.did.soft = 1;
      const j2 = OBK.judge(d, s);   /* one gentle nudge only; the next counts as a miss (not "right first time") and names how many; two misses show the answer */
      if (j2.soft || j2.ok || !/4 coins/.test(j2.msg)) out.bad.push('fewest: the second Check must be a counted miss naming 4 coins (' + j2.msg + ')');
      const s3 = OBK.init(d); s3.bag = ['d', 'd', 'd', 'd', 'd', 'd', 'n']; s3.g = false; const j4 = OBK.judge(d, s3); if (j4.soft || j4.ok) out.bad.push('fewest on his own (Your turn): too many coins must be a counted miss, not a free nudge'); }
    /* a wrong amount: no totals in the message (counting is his job) */
    { const d = C[0], s = OBK.init(d); OBK.tap(d, s, 'add', 'q'); OBK.tap(d, s, 'rm', 'x'); OBK.tap(d, s, 'rm', '5'); if (s.bag.length !== 1) out.bad.push('a bad remove index took a coin out'); const lo = OBK.judge(d, s); OBK.tap(d, s, 'add', 'q'); const hi = OBK.judge(d, s);
      if (/\d/.test(lo.msg + hi.msg) || !/not enough/.test(lo.msg) || !/too much/.test(hi.msg)) out.bad.push('wrong-amount messages must say too much / not enough without numbers (' + lo.msg + ' | ' + hi.msg + ')');
      OBK.tap(d, s, 'rm', '1'); if (s.bag.length !== 1) out.bad.push('tapping a coin in the purse did not take it out'); }
    /* the purse holds 20 and says so */
    { const d = C[0], s = OBK.init(d); for (let i = 0; i < 21; i++) { s.msg = ''; OBK.tap(d, s, 'add', 'p'); } if (s.bag.length !== 20 || !/full/.test(s.msg)) out.bad.push('the 21st coin must not go in, and the purse must say it is full'); }
    /* the fewest-coins count works for any coin set (no nickel), and solve() uses it */
    { const d1 = { type: 'coins', total: 30, coins: ['q', 'd'] }, d2 = { type: 'coins', total: 30, coins: ['q', 'd', 'p'] };
      if (!OBK.err(d1, 'B23')) out.bad.push('30¢ with quarters and dimes must be refused: biggest-first takes a quarter and then nothing fits');
      if (OBK.err(d2, 'B23')) out.bad.push('30¢ with q, d, p (no fewest) was refused: ' + OBK.err(d2, 'B23'));
      if (!OBK.err(Object.assign({ fewest: true }, d2), 'B23')) out.bad.push('fewest with q, d, p for 30¢ must be refused: biggest-first (quarter + 5 pennies) is not the fewest (3 dimes)');
      const s2 = OBK.init(d2); OBK.solve(d2, s2); if (OBK.types.coins.fewest(d2) !== 3 || s2.bag.join('') !== 'ddd') out.bad.push('30¢ from q, d, p: the fewest is 3 dimes (got ' + s2.bag.join('') + ')'); }
    { const h = OBK.how({ type: 'coins', total: 35, coins: ['q', 'd'], hide: true }); if (/penny|nickel/.test(h) || !/dime/.test(h)) out.bad.push('hide: the How line names coins the lesson does not show (' + h + ')'); }
    if (!/fewest coins and bills/.test(OBK.say({ type: 'coins', total: 135, fewest: true }))) out.bad.push('with a bill, fewest must say coins and bills');
    /* hide:true leaves the values off the bank labels */
    { const d = { type: 'coins', total: 41, hide: true }, s = OBK.init(d), h = OBK.view(d, s, {}); const s9 = OBK.init({ type: 'coins', total: 135 }); s9.bag = ['D', 'q']; if (!/1 bill, 1 coin/.test(OBK.view({ type: 'coins', total: 135 }, s9, {}))) out.bad.push('the purse count must say bills and coins'); if (/¢/.test(h.replace(/aria-label="[^"]*"/g, ''))) out.bad.push('hide:true still shows coin values'); }
    const hiddenUnder = (els) => { const phone = innerWidth < 600; if (phone) scrollTo(0, document.documentElement.scrollHeight);
      const ft = (document.querySelector('#app .ob-foot') || { getBoundingClientRect: () => ({ top: innerHeight }) }).getBoundingClientRect().top;
      const bad = els.filter(el => { const b = el.getBoundingClientRect(); return b.width > 0 && b.bottom > ft + 1; }); if (phone) scrollTo(0, 0); return bad; };
    const T0 = (d, s) => s.bag.reduce((a, k) => a + ({ p: 1, n: 5, d: 10, q: 25, D: 100 })[k], 0);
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
              if (small.length) { err = 'coins: a control is smaller than 44 px (' + small[0].outerHTML.slice(0, 80) + ')'; break; }
              const ctl = () => [...app.querySelectorAll('.obk button[data-obk]')].filter(el => el.getBoundingClientRect().width > 0);
              { const cb = app.querySelector('.obk-bank [data-obk=add]'), ft0 = (document.querySelector('#app .ob-foot') || { getBoundingClientRect: () => ({ top: innerHeight }) }).getBoundingClientRect().top;   /* the first coin is in sight before any scrolling (review 2026-11-29) */
                if (cb && cb.getBoundingClientRect().bottom > Math.min(ft0, innerHeight) + 1) { err = 'coins: the first coin is hidden under the Check bar at ' + innerWidth + ' px before scrolling'; break; } }
              { const under = hiddenUnder(ctl()); if (under.length) { err = 'coins: a coin is under the Check bar at ' + innerWidth + ' px even after scrolling (' + under[0].outerHTML.slice(0, 60) + ')'; break; } }
              if (st === 'do' && d.total >= 100 && !out.did.full) { const pb = app.querySelector('.obk-bank [data-obk=add][data-k=p]');   /* a nearly full purse (19 coins) pushes the bank down: still reachable */
                for (let i = 0; i < 19; i++) { pb && app.querySelector('.obk-bank [data-obk=add][data-k=p]').click(); await sleep(5); }
                const under = hiddenUnder(ctl()); if (s0.bag.length !== 19 || under.length) { err = 'coins: with a nearly full purse (' + s0.bag.length + ' coins) a control is under the Check bar at ' + innerWidth + ' px'; break; }
                for (let i = 0; i < 19; i++) { const r = app.querySelectorAll('.obk-purse [data-obk=rm]'); if (r.length) r[r.length - 1].click(); await sleep(5); }
                if (s0.bag.length) { err = 'coins: tapping purse coins did not empty it'; break; } out.did.full = 1; }
              if (st === 'your' && /¢|\$/.test((app.querySelector('.obk-count') || {}).textContent || '')) { err = 'coins: practice shows the purse total (counting is his job)'; break; } } }
          if (d.type === 'coins') { const bill = app.querySelector('.obk-pc.bill'); if (bill) { const b = bill.getBoundingClientRect(), g = bill.querySelector('svg').getBoundingClientRect(); if (g.width > b.width + 1) { err = 'coins: the dollar bill spills out of its place in the purse'; break; } out.did.bill = 1; }
            if (d.hide && /¢|\$/.test([...app.querySelectorAll('.obk-cb span')].map(e => e.textContent).join(' ') + (s0.over ? '' : (app.querySelector('.obk-count') || {}).textContent || ''))) { err = 'coins: hide:true still shows coin values in the player'; break; } }
          const w = d.type === 'coins' && st === 'do' && s0.misses < 2 && s0.bag.length > 0 && !k.s.over && T0(d, s0) !== d.total, before = s0.misses, cb = app.querySelector('.ob-foot [data-obk=check]:not([disabled])');
          const a = w && before > 0 && cb ? (cb.click(), 'check') : step(w);   /* obkStep makes only the first wrong Check; the second is a plain Check */
          if (/^no |unknown/.test(a)) { err = st + ' ' + (k.i + 1) + ' (' + d.type + '): ' + a; break; }
          if (w && a === 'check') { await sleep(10); if (s0.misses <= before) { err = 'coins: a wrong amount was not a miss'; break; }
            if (s0.solved) { if (T0(d, s0) !== d.total) { err = 'coins: after two misses the purse does not show the answer'; break; } out.did.solved = 1; }
            else if (!/look/i.test(s0.msg || '')) { err = 'coins: the miss does not say what to look at (got "' + s0.msg + '")'; break; } out.did.miss = 1; }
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
  const missing = ['41', '65', '135'].filter(k => !r.seen[k]).concat(['miss', 'soft', 'solved', 'bill', 'full'].filter(k => !r.did[k]).map(k => 'the ' + k + ' check'));
  if (missing.length) fails.push('coins: never played: ' + missing.join(', '));
  if (!fails.length) oks.push('coins: make 41¢, 65¢ (fewest) and $1.35 with drawn coins and a bill, by tap to "mastered"; a wrong amount says what to look at; too many coins is a nudge; bad data refused');
  return { fails, oks };
};
