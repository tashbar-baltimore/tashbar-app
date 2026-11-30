/* share (src/CoreKitActs.html, KIT-WISHLIST line 25, kit-4, 2026-11-30): he shares place-value pieces (or $100/$10/$1 bills) into equal boxes,
   inside the REAL One Bite player, by tap only, as a TEST- boy. Blocks and money, 2-digit and 3-digit numbers, a remainder and none, ask both,
   each and none: every one plays to "mastered". One to each with too few pieces and a Trade of a place that can still go around are notes,
   never misses; a Check with shares that are not equal, pieces of a bigger place on the table, or ones that could still go around is a miss
   that says where to look and never the answer; the typed answer is checked; bad data is refused for its reason. No sideways scroll, every
   control 44 px or more and none under the Check bar. Run at 360, 390 px and 1366 x 768 from tests/lib/core.js. */
module.exports = async function (pg) {
  const fails = [], oks = [];
  const r = await pg.evaluate(async (stepSrc) => {
    const out = { bad: [], seen: {}, did: {}, wide: innerWidth > 600 }, sleep = ms => new Promise(x => setTimeout(x, ms)), step = (0, eval)('(' + stepSrc + ')');
    if (window.speechSynthesis && !window.__shSpeak) { window.__shSpeak = speechSynthesis.speak; speechSynthesis.speak = u => { try { if (u && u.onend) u.onend(); } catch (e) {} }; }
    for (let i = 0; i < 100 && !(window.TLCORE && TLCORE.actsJoined); i++) await sleep(50);
    if (!OBK.types.share) { out.bad.push('share did not join the Activity Kit'); return out; }
    const T = OBK.types.share, D = o => Object.assign({ type: 'share' }, o);
    /* bad data, each refused for its own reason */
    [[D({ n: 9, groups: 3 }), /10 to 999/], [D({ n: 1000, groups: 3 }), /10 to 999/], [D({ n: 15.5, groups: 3 }), /10 to 999/], [D({ groups: 3 }), /10 to 999/],
     [D({ n: 50, groups: 1 }), /2 to 9/], [D({ n: 50, groups: 10 }), /2 to 9/], [D({ n: 50 }), /2 to 9/], [D({ n: 10, groups: 9, money: 'yes' }), /true or false/],
     [D({ n: 50, groups: 3, group: 'Grandson' }), /one short word/], [D({ n: 50, groups: 3, group: 'two boys' }), /one short word/], [D({ n: 50, groups: 3, ask: 'all' }), /both, each or none/]]
      .forEach(([d, re]) => { const e = OBK.err(d, 'B23'); if (!re.test(e)) out.bad.push('bad data not refused for its reason (want ' + re + '): ' + (e || 'accepted') + ' ' + JSON.stringify(d)); });
    const G = [D({ n: 157, groups: 6, money: true, group: 'grandson' }), D({ n: 84, groups: 3, group: 'class' }), D({ n: 832, groups: 4, ask: 'each' }),
      D({ n: 95, groups: 9, ask: 'none' }), D({ n: 350, groups: 8, money: true, group: 'boy' })];
    G.forEach(d => { const e = OBK.err(d, 'B23'); if (e) out.bad.push('good data was refused: ' + e + ' ' + JSON.stringify(d)); });
    /* the rules themselves */
    { const d = G[0], s = OBK.init(d);
      if (!/\$157/.test(OBK.say(d)) || !/6 grandsons/.test(OBK.say(d))) out.bad.push('the orange line must say what is shared and among whom (got "' + OBK.say(d) + '")');
      if (/\b26\b|\bR ?1\b/.test(T.how(d) + OBK.say(d))) out.bad.push('the How line or the orange line gives the answer');
      if (s.tb.h !== 1 || s.tb.t !== 5 || s.tb.o !== 7) out.bad.push('157 must start as 1 hundred, 5 tens and 7 ones on the table');
      OBK.tap(d, s, 'deal', 'h'); if (s.tb.h !== 1 || !/not enough for one each/.test(s.msg || '') || !/Trade it\./.test(s.msg || '')) out.bad.push('One to each with 1 hundred for 6 must be a note that says to trade (got "' + s.msg + '")');
      s.msg = ''; OBK.tap(d, s, 'trade', 'h'); if (s.tb.h || s.tb.t !== 15 || !/became 10 \$10 bills/.test(s.tell)) out.bad.push('Trade must make 1 $100 bill into 10 $10 bills and say so (got ' + JSON.stringify(s.tb) + ', "' + s.tell + '")');
      OBK.tap(d, s, 'trade', 't'); if (s.tb.t !== 15 || !/Give one to each first/.test(s.msg || '')) out.bad.push('trading 15 tens that can still go to 6 must be refused with a note (got "' + s.msg + '")');
      s.msg = ''; OBK.tap(d, s, 'pile', 't'); OBK.tap(d, s, 'grp', '0'); if (s.g[0].t !== 1 || s.tb.t !== 14) out.bad.push('tap a pile, then a box: one piece must go into that box');
      if (!OBK.ready(d, s)) out.bad.push('Check must turn on once a piece is given');
      let j = OBK.judge(d, s); if (j.ok || j.soft || !/some grandsons have more \$10 bills\. Make the shares equal/.test(j.msg) || /\b26\b/.test(j.msg)) out.bad.push('unequal shares must be a miss that says so, never the answer (got ' + JSON.stringify(j) + ')');
      OBK.tap(d, s, 'clear'); if (s.tb.t !== 5 || s.tb.h !== 1 || s.g.some(x => x.h + x.t + x.o)) out.bad.push('Start over must put every piece back as it was');
      OBK.tap(d, s, 'trade', 'h'); OBK.tap(d, s, 'deal', 't'); OBK.tap(d, s, 'deal', 't'); j = OBK.judge(d, s);
      if (j.ok || !/3 \$10 bills are still on the table/.test(j.msg) || !/Trade, then share/.test(j.msg)) out.bad.push('tens left on the table must be a miss that says to trade (got "' + j.msg + '")');
      OBK.tap(d, s, 'trade', 't'); if (s.tb.o !== 37) out.bad.push('3 tens traded must give 30 more ones (37 in all)');
      OBK.tap(d, s, 'deal', 'o'); j = OBK.judge(d, s); if (j.ok || !/enough for one more each/.test(j.msg)) out.bad.push('ones that can still go around must be a miss that says so (got "' + j.msg + '")');
      for (let i = 0; i < 5; i++) OBK.tap(d, s, 'deal', 'o'); OBK.tap(d, s, 'deal', 'o'); if (!/It is left over/.test(s.msg || '')) out.bad.push('One to each with 1 one for 6 must say it is left over (got "' + s.msg + '")');
      j = OBK.judge(d, s); if (j.ok || !j.soft || s.phase !== 'ask' || !/1 \$1 bill is left/.test(s.tell)) out.bad.push('fair shares must move on to the typed answer (soft, not a miss) and say what is left (got ' + JSON.stringify(j) + ', "' + s.tell + '")');
      if (!/Type what each grandson gets, and what is left/.test(OBK.say(d, s))) out.bad.push('on the answer step the orange line must say what to type (got "' + OBK.say(d, s) + '")');
      '62'.split('').forEach(k => OBK.tap(d, s, 'key', k)); if (s.ty.e !== '62' && s.ty.e !== '6' ) out.bad.push('the keypad must type into the first box');
      s.ty = { e: '62', l: '1' }; j = OBK.judge(d, s); if (j.ok || !/Look at one grandson/.test(j.msg) || s.ty.e !== '') out.bad.push('a wrong share must be a miss that says to look at one grandson, and clear the box (got "' + j.msg + '")');
      s.ty = { e: '26', l: '3' }; j = OBK.judge(d, s); if (j.ok || !/What is left there/.test(j.msg)) out.bad.push('a wrong leftover must be a miss that says to look at the table (got "' + j.msg + '")');
      s.ty = { e: '26', l: '1' }; if (!OBK.judge(d, s).ok) out.bad.push('26 and 1 left must be right for $157 among 6');
      const v = T.view(d, s, {}); if (!/= \$26/.test(v)) out.bad.push('when it is done each box must show its share (= $26)'); }
    { const d = G[3], s = OBK.init(d); OBK.tap(d, s, 'deal', 't'); OBK.tap(d, s, 'trade', 't'); OBK.tap(d, s, 'deal', 'o'); if (!OBK.judge(d, s).ok) out.bad.push('ask none: fair shares must finish it'); }
    { const d = G[2], s = OBK.init(d); T.solve(d, s); if (s.ty.e !== '208' || s.tb.o !== 0 || s.g.some(x => x.h !== 2 || x.t !== 0 || x.o !== 8)) out.bad.push('Show me for 832 among 4 must give each box 2 hundreds, 0 tens, 8 ones');
      const v = T.view(d, s, {}); if (/Left over/.test(v)) out.bad.push('ask each must not ask what is left'); }
    { const d = G[1], s = OBK.init(d), v = T.view(d, s, { hint: true }); if (!/obk-pulse[^>]*data-obk="deal" data-k="t"|cksh-deal obk-pulse" data-obk="deal" data-k="t"/.test(v)) out.bad.push('on a learn card the next right button (One to each, tens) must glow');
      if (!/aria-label="Class 1/.test(v) || !/The 3 classes/.test(v)) out.bad.push("the boxes must be named by group (The 3 classes; Class 1 for a reader)"); }
    if (OBK.err(D({ n: 999, groups: 2 }), 'B23') || OBK.err(D({ n: 10, groups: 9 }), 'B23')) out.bad.push('the ends (999 among 2, 10 among 9) must be good data');
    /* in the real player, at this screen size */
    const hiddenUnder = (els) => { const phone = innerWidth < 600; if (phone) scrollTo(0, document.documentElement.scrollHeight);
      const ft = (document.querySelector('#app .ob-foot') || { getBoundingClientRect: () => ({ top: innerHeight }) }).getBoundingClientRect().top;
      const bad = els.filter(el => { const b = el.getBoundingClientRect(); return b.width > 0 && b.bottom > ft + 1; }); if (phone) scrollTo(0, 0); return bad; };
    const app = document.getElementById('app'), FIX = 'MATH.OPS.L02.09', keep = ONE_BITE[FIX], prev = window.OB_LIVE; window.OB_LIVE = 'test';
    const base = { band: 'E45', pic: '💵', today: 'Kit test lesson', why: 'Testing share.', watch: { q: 'Watch', steps: ['One.', 'Two.'] }, oops: { wrong: '1', right: '2', why: 'x' }, ways: ['a', 'b'] };
    const cloze = { type: 'cloze', t: 'What is left is the ___.', o: ['remainder', 'divisor'], a: 'remainder' }, order = { type: 'order', steps: ['Share the hundreds.', 'Trade, then share the tens.', 'Share the ones.'] };
    for (let i = 0; i < G.length; i++) {
      ONE_BITE[FIX] = Object.assign({}, base, { do: [Object.assign({}, G[i]), Object.assign({}, cloze)], your: [Object.assign({}, G[(i + 1) % G.length]), Object.assign({}, order), Object.assign({}, cloze)] });
      A.overlay = null; A.play = null; A.res = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.view = 'hub'; render();
      await sleep(15); startMission('MATH', FIX, 'skill'); await sleep(20);
      const p = A.play; if (!p || !p.ob) { out.bad.push('the made-up lesson did not open'); break; }
      let n = 0, err = '', lastSig = '';
      while (A.view === 'play' && A.play === p && n++ < 600) {
        const st = p.ob.stage;
        if (st === 'do' || st === 'your') { const k = p.ob.kit, d = k.acts[k.i], s0 = k.s;
          if (d.type === 'share') { const sig = st + k.i + ':' + s0.phase + JSON.stringify(s0.tb) + JSON.stringify(s0.g) + JSON.stringify(s0.ty) + s0.misses;
            if (sig !== lastSig) { lastSig = sig; await sleep(20); out.seen[d.money ? 'money' : 'blocks'] = 1; out.seen[d.ask || 'both'] = 1; if (d.n >= 100) out.seen.three = 1;
              if (document.documentElement.scrollWidth > innerWidth + 1) { err = 'scrolls sideways at ' + innerWidth + ' px'; break; }
              const ctl = [...app.querySelectorAll('.obk button[data-obk]')].filter(el => el.getBoundingClientRect().width > 0);
              const small = ctl.filter(el => { const b = el.getBoundingClientRect(); return Math.min(b.width, b.height) < 44; });
              if (small.length) { const b = small[0].getBoundingClientRect(); err = 'a control is smaller than 44 px (' + Math.round(b.width) + 'x' + Math.round(b.height) + ': ' + small[0].outerHTML.slice(0, 70) + ')'; break; }
              const under = hiddenUnder(ctl); if (under.length) { err = 'a control is under the Check bar at ' + innerWidth + ' px even after scrolling (' + st + ' ' + d.n + '/' + d.groups + ', ' + s0.phase + (s0.misses ? ', after a miss' : '') + ': ' + under[0].outerHTML.slice(0, 70) + ')'; break; }
              const boxes = app.querySelectorAll('.cksh-g'); if (boxes.length !== d.groups) { err = 'there must be ' + d.groups + ' boxes (got ' + boxes.length + ')'; break; }
              if (s0.phase === 'ask' && !app.querySelector('.cksh-keys')) { err = 'the answer step has no keypad'; break; }
              if (s0.phase === 'ask') out.did.ask = 1;
              if (st === 'do' && s0.misses && !out.did.miss) { const strip = [...app.querySelectorAll('.ob-now, .obk-msg')].find(e => /Make the shares equal/.test(e.textContent || ''));
                if (!strip || hiddenUnder([strip]).length) { err = 'the miss reason is not shown where he can see it at ' + innerWidth + ' px'; break; } out.did.miss = 1; }
              if (s0.over && s0.solved) out.did.solved = 1; }
            if (innerWidth > 600 && st === 'do' && i === 0 && s0.phase === 'deal' && !s0.misses && !out.did.drag) {   /* a drag of a pile onto a box gives one piece (drag is also a tap-tap; on a phone he taps) */
              const pile = app.querySelector('.cksh-pile[data-obk-drag]'), box = app.querySelector('.cksh-g[data-k="1"]');
              if (pile && box) { const a = pile.getBoundingClientRect(), b = box.getBoundingClientRect(), ev = (t, x, y) => document.dispatchEvent(new PointerEvent(t, { clientX: x, clientY: y, bubbles: true }));
                pile.dispatchEvent(new PointerEvent('pointerdown', { clientX: a.left + 10, clientY: a.top + 10, bubbles: true })); ev('pointermove', a.left + 40, a.top + 40); ev('pointermove', b.left + b.width / 2, b.top + b.height / 2); ev('pointerup', b.left + b.width / 2, b.top + b.height / 2); await sleep(30);
                const g = A.play && A.play.ob.kit && A.play.ob.kit.s.g[1]; if (!g || g.h + g.t + g.o !== 1) { err = 'dragging a pile onto box 2 did not give it one piece'; break; }
                out.did.drag = 1; { const c = app.querySelector('[data-obk=clear]'); if (c) c.click(); } await sleep(20); lastSig = ''; continue; } }
            const a = step(st === 'do'); if (/^no |unknown|share:/.test(a || '')) { err = st + ' ' + (k.i + 1) + ': ' + a; break; }
            await sleep(3); continue; }
          const a = step(false); if (/^no |unknown/.test(a || '')) { err = st + ' ' + (k.i + 1) + ' (' + d.type + '): ' + a; break; } await sleep(3); continue; }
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
  await pg.evaluate(() => { if (window.__shSpeak && window.speechSynthesis) { speechSynthesis.speak = window.__shSpeak; delete window.__shSpeak; } }).catch(() => {});
  r.bad.forEach(b => fails.push('share: ' + b));
  const missing = ['money', 'blocks', 'three', 'both', 'each', 'none'].filter(k => !r.seen[k]).concat(['ask', 'miss'].concat(r.wide ? ['drag'] : []).filter(k => !r.did[k]).map(k => 'the ' + k + ' step'));
  if (missing.length) fails.push('share: never played: ' + missing.join(', '));
  if (!fails.length) oks.push('share: blocks and money, with and without a remainder, ask both, each and none play by tap and by drag to "mastered"; too few to go around and trading too soon are notes; unequal shares, pieces left to trade or to share are misses that say where to look; bad data refused for its reason');
  return { fails, oks };
};
