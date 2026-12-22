/* barmodel (src/CoreKitActs.html, KIT-WISHLIST line 6, HoS 2026-11-29): a word problem he solves with a bar model, inside the REAL One Bite player,
   by tap only, as a TEST- boy. Every shape (join, compare, times) and asked place plays to "mastered". A wrong move at each step (model, place, sign,
   answer) gets a message that says what to look at; only wrong answers count as misses, so two wrong ANSWERS show the answer. The two parts of a join go either way round, and a number
   can be dragged onto its place. Bad data is refused. No sideways scroll, every control 44 px or more and above the Check bar (on a Chromebook without
   scrolling; on a phone once he scrolls to the bottom). Run at 390 px and at 1366 x 768 from tests/lib/core.js. */
module.exports = async function (pg) {
  const fails = [], oks = [];
  const r = await pg.evaluate(async (stepSrc) => {
    const out = { bad: [], seen: {}, did: {} }, sleep = ms => new Promise(x => setTimeout(x, ms)), step = (0, eval)('(' + stepSrc + ')');
    for (let i = 0; i < 100 && !(window.TLCORE && TLCORE.actsJoined); i++) await sleep(50);
    if (!OBK.types.barmodel) { out.bad.push('barmodel did not join the Activity Kit'); return out; }
    const B = (o) => Object.assign({ type: 'barmodel', story: 'The story has ' + Object.values(o.vals || {}).join(' and ') + ' in it.' }, o);   /* holds its numbers, so each bad case fails for its own reason */
    [B({ shape: 'ring', vals: {}, ask: 'x' }), B({ shape: 'join', vals: { part: 5, part2: 7 }, ask: 'big' }), B({ shape: 'join', vals: { part: 5 }, ask: 'whole' }),
     B({ shape: 'compare', vals: { big: 10, small: 12 }, ask: 'diff' }), B({ shape: 'times', vals: { big: 10, times: 3 }, ask: 'small' }),
     B({ shape: 'times', vals: { small: 2, times: 12 }, ask: 'big' }), B({ shape: 'join', vals: { part: 5, part2: 7, whole: 12 }, ask: 'whole' }), B({ story: 'Hi', shape: 'join', vals: { part: 5, part2: 7 }, ask: 'whole' }),
     B({ shape: 'join', vals: { part: 5, part2: 7 }, ask: 'whole', choose: ['compare', 'times'] }), B({ shape: 'join', vals: { part: 0, part2: 7 }, ask: 'whole' }),
     B({ story: 'Avi has 5 apples and 9 pears.', shape: 'join', vals: { part: 5, part2: 7 }, ask: 'whole' }), B({ story: 'Avi has 5 apples and 7 pears: 12 in all.', shape: 'join', vals: { part: 5, part2: 7 }, ask: 'whole' }),
     B({ story: 'Avi has 5. Eli has 7 more.', shape: 'compare', vals: { small: 5, diff: 7 }, ask: 'big', names: { big: 'Eli 2' } }), B({ story: 'Avi has 5. Eli has 7 more.', shape: 'compare', vals: { small: 5, diff: 7 }, ask: 'big', names: { whole: 'Eli' } }),
     B({ story: 'Avi has 5 apples and 7 pears.', shape: 'join', vals: { part: 5, part2: 7 }, ask: 'whole', choose: ['join', 'join'] })]
      .forEach(d => { if (!OBK.err(d, 'B23')) out.bad.push('bad data was not refused: ' + JSON.stringify(d)); });
    const A3 = [B({ story: 'Avi has 24 stickers. Moshe has 15 more than Avi. How many does Moshe have?', shape: 'compare', vals: { small: 24, diff: 15 }, ask: 'big', names: { big: 'Moshe', small: 'Avi' } }),
      B({ story: 'Shira baked 18 rolls. Then she baked 27 more. How many rolls in all?', shape: 'join', vals: { part: 18, part2: 27 }, ask: 'whole' }),
      B({ story: 'Dovid has 6 seforim. His shul has 4 times as many. How many does the shul have?', shape: 'times', vals: { small: 6, times: 4 }, ask: 'big' }),
      B({ story: 'There are 52 boys. 30 are in the shul. How many are outside?', shape: 'join', vals: { whole: 52, part: 30 }, ask: 'part2', choose: ['join', 'compare'] }),
      B({ story: 'Eli read 45 pages. Yossi read 28. How many more did Eli read?', shape: 'compare', vals: { big: 45, small: 28 }, ask: 'diff', names: { big: 'Eli', small: 'Yossi' } }),
      B({ story: 'The shul has 24 chairs in 4 equal rows. How many in each row?', shape: 'times', vals: { big: 24, times: 4 }, ask: 'small' }),
      B({ story: 'Yehuda got 14 marbles. Now he has 31. How many did he have at first?', shape: 'join', vals: { part2: 14, whole: 31 }, ask: 'part' }),
      B({ story: 'Chaim has 50 cards. That is 18 more than Naftali. How many does Naftali have?', shape: 'compare', vals: { big: 50, diff: 18 }, ask: 'small', names: { big: 'Chaim', small: 'Naftali' } }),
      B({ story: 'A small box holds 5 pencils. A big box holds 35. How many times as many?', shape: 'times', vals: { small: 5, big: 35 }, ask: 'times' })];
    A3.forEach(d => { const e = OBK.err(d, 'B23'); if (e) out.bad.push('good data was refused: ' + e); });
    /* the named reasons for the key refusals, and fair equal numbers allowed */
    [[B({ shape: 'compare', vals: { small: 5, diff: 7 }, ask: 'big' }), /names/], [B({ story: '16 shared into 4 equal groups.', shape: 'times', vals: { big: 16, times: 4 }, ask: 'small' }), /may not equal a number in the story/], [B({ shape: 'times', vals: { small: 1, times: 5 }, ask: 'big' }), /2 or more/],
     [B({ story: 'Avi has 5 and 9.', shape: 'join', vals: { part: 5, part2: 7 }, ask: 'whole' }), /must hold both/], [B({ story: 'Avi has 5 and 7: 12 in all.', shape: 'join', vals: { part: 5, part2: 7 }, ask: 'whole' }), /must not hold the answer/]]
      .forEach(([d, re]) => { const e = OBK.err(d, 'B23'); if (!re.test(e)) out.bad.push('refused for the wrong reason (want ' + re + '): ' + e); });
    if (OBK.err(B({ story: 'Avi has 12 red and 12 blue. How many in all?', shape: 'join', vals: { part: 12, part2: 12 }, ask: 'whole' }), 'B23')) out.bad.push('equal parts (12 + 12) were refused');
    /* the two parts of a join either way round; a drop works like tap-tap */
    { const d = A3[1], s = OBK.init(d); OBK.tap(d, s, 'shape', 'join');
      const j18 = s.pool.indexOf('18'), j27 = s.pool.indexOf('27'), jq = s.pool.indexOf('?');
      OBK.tap(d, s, 'tile', String(j27), { a: 'slot', k: 'part' }); OBK.tap(d, s, 'tile', String(j18), { a: 'slot', k: 'part2' }); OBK.tap(d, s, 'tile', String(jq), { a: 'slot', k: 'whole' });
      if (s.step !== 'solve') out.bad.push('join: the parts the other way round (or a drop) was not accepted'); }
    /* on a Chromebook nothing may need scrolling; on a phone (the page scrolls) every control must come above the Check bar at the bottom */
    const hiddenUnder = (els) => { const phone = innerWidth < 600; if (phone) scrollTo(0, document.documentElement.scrollHeight);
      const ft = (document.querySelector('#app .ob-foot') || { getBoundingClientRect: () => ({ top: innerHeight }) }).getBoundingClientRect().top;
      const bad = els.filter(el => { const b = el.getBoundingClientRect(); return b.width > 0 && b.bottom > ft + 1; }); if (phone) scrollTo(0, 0); return bad; };
    const app = document.getElementById('app'), FIX = 'MATH.OPS.L02.09', keep = ONE_BITE[FIX], prev = window.OB_LIVE; window.OB_LIVE = 'test';
    const base = { band: 'B23', pic: '📊', today: 'Kit test lesson', why: 'Testing the bar model.', watch: { q: 'Watch', steps: ['One.', 'Two.'] }, oops: { wrong: '1', right: '2', why: 'x' }, ways: ['a', 'b'] };
    const cloze = { type: 'cloze', t: 'A bar model shows the ___.', o: ['story', 'sky'], a: 'story' }, order = { type: 'order', steps: ['Read the story.', 'Draw the bars.', 'Solve.'] };
    for (let i = 0; i < A3.length; i++) {
      ONE_BITE[FIX] = Object.assign({}, base, { do: [Object.assign({}, A3[i]), Object.assign({}, cloze)], your: [Object.assign({}, A3[(i + 1) % A3.length]), Object.assign({}, order), Object.assign({}, cloze)] });
      A.overlay = null; A.play = null; A.res = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.view = 'hub'; render();
      await sleep(15); startMission('MATH', FIX, 'skill'); await sleep(20);
      const p = A.play; if (!p || !p.ob) { out.bad.push('the made-up lesson did not open'); break; }
      let n = 0, err = '', lastSig = ''; const wrongs = {};
      while (A.view === 'play' && A.play === p && n++ < 500) {
        const st = p.ob.stage;
        if (st === 'do' || st === 'your') { const k = p.ob.kit, d = k.acts[k.i], key = st + k.i, s0 = k.s;
          if (d.type === 'barmodel') { const sig = key + s0.step + (s0.op ? 'op' : '');
            if (sig !== lastSig) { lastSig = sig; await sleep(40); out.seen[d.shape + ':' + d.ask] = 1;
              if (document.documentElement.scrollWidth > innerWidth + 1) { err = d.shape + ': scrolls sideways at ' + innerWidth + ' px'; break; }
              const ctl = [...app.querySelectorAll('.obk button[data-obk]')].filter(el => el.getBoundingClientRect().width > 0);
              const small = ctl.filter(el => { const b = el.getBoundingClientRect(); return Math.min(b.width, b.height) < 44; });
              if (small.length) { err = d.shape + ' (' + s0.step + '): a control is smaller than 44 px (' + small[0].outerHTML.slice(0, 80) + ')'; break; }
              const ft = (app.querySelector('.ob-foot') || { getBoundingClientRect: () => ({ top: innerHeight }) }).getBoundingClientRect().top;
              const under = hiddenUnder(ctl); if (under.length) { err = d.shape + ' (' + s0.step + '): a control is under the Check bar at ' + innerWidth + ' px (' + under[0].outerHTML.slice(0, 60) + ')'; break; }
              if (d.ask === 'times' && s0.step !== 'shape' && (app.querySelectorAll('.cka-bm-cells .cell').length || !app.querySelector('.cka-bm-bar.broken'))) { err = 'times: the drawing shows the copies or is to scale, so it gives the answer away'; break; }
              const hb = app.querySelector('[data-obk=hear]'); if (!hb || d.hear !== d.story) { err = d.shape + ': no read-aloud for the story'; break; } out.did.hear = 1; } }
          /* one wrong move at each step in "do" (model, place, sign, answer); a second wrong answer shows the answer */
          let w = false, ws = '';
          if (d.type === 'barmodel' && st === 'do' && !s0.over) { ws = s0.step === 'solve' ? (s0.op ? 'ans' : 'op') : s0.step;
            w = (wrongs[ws] || 0) < (ws === 'ans' || (ws === 'shape' && !d.choose) ? 2 : 1) && !(ws === 'place' && s0.sel >= 0); }
          const before = ws === 'ans' ? s0.misses : (s0.tries || 0), Q = sel => app.querySelector(sel), PL = { join: ['part', 'part2', 'whole'], compare: ['big', 'small', 'diff'], times: ['small', 'times', 'big'] }[d.shape];
          const fits = (x, q) => { const want = z => z === d.ask ? '?' : String(d.vals[z]); return d.shape === 'join' && (q === 'part' || q === 'part2') ? (x === want('part') || x === want('part2')) : x === want(q); };
          let a = '';
          if (w && ws === 'shape') { const b = Q('[data-obk=shape]:not([disabled]):not([data-k="' + d.shape + '"])'); a = b ? (b.click(), 'shape') : 'no wrong shape'; }
          else if (w && ws === 'place') { const j = s0.pool.findIndex((x, jj) => !s0.usedJ[jj]), q = PL.find(z => s0.at[z] == null && !fits(s0.pool[j], z));
            if (!q) w = false, a = step(false); else { Q('[data-obk=tile][data-k="' + j + '"]').click(); await sleep(5); Q('[data-obk=slot][data-k="' + q + '"]').click(); a = 'slot'; } }
          else if (w && ws === 'op') { const right = { join: d.ask === 'whole' ? '+' : '−', compare: d.ask === 'big' ? '+' : '−', times: d.ask === 'big' ? '×' : '÷' }[d.shape];
            const b = [...app.querySelectorAll('.cka-bm-o:not([disabled])')].find(x => x.getAttribute('data-k') !== right); a = b ? (b.click(), 'op') : 'no wrong sign'; }
          else if (w && ws === 'ans') { while (s0.typed) { Q('[data-obk=key][data-k=del]').click(); await sleep(3); } Q('[data-obk=key][data-k="1"]').click(); await sleep(10);
            const cb = Q('.ob-foot [data-obk=check]:not([disabled])'); a = cb ? (cb.click(), 'check') : 'no check'; }
          else a = step(false);
          if (/^no |unknown/.test(a || '')) { err = st + ' ' + (k.i + 1) + ' (' + d.type + '): ' + a; break; }
          if (w) { wrongs[ws] = (wrongs[ws] || 0) + 1; await sleep(10);
            if ((ws === 'ans' ? s0.misses : (s0.tries || 0)) <= before) { err = d.shape + ': the wrong ' + ws + ' was not caught'; break; }
            if (ws !== 'ans' && s0.misses) { err = d.shape + ': a wrong ' + ws + ' was counted as a miss (it would bring the answer early)'; break; }
            if (s0.solved) { out.did.solved = 1; const want = (() => { const v = Object.assign({}, d.vals), q = d.ask; if (d.shape === 'join') v[q] = q === 'whole' ? v.part + v.part2 : v.whole - (q === 'part' ? v.part2 : v.part); else if (d.shape === 'compare') v[q] = q === 'big' ? v.small + v.diff : q === 'small' ? v.big - v.diff : v.big - v.small; else v[q] = q === 'big' ? v.small * v.times : q === 'small' ? v.big / v.times : v.big / v.small; return v[q]; })();
              if (s0.typed !== String(want) || PL.some(z => s0.at[z] == null)) { err = d.shape + ': after two wrong answers the picture does not show the answer'; break; } }
            else if (!/look/i.test(s0.msg || '')) { err = d.shape + ': the ' + ws + ' miss does not say what to look at (got "' + s0.msg + '")'; break; }
            else if ((d.names && Object.values(d.names).some(n => s0.msg.indexOf(' ' + n.toLowerCase()) >= 0)) || /\bthe (how|times)\b/.test(s0.msg)) { err = d.shape + ': the ' + ws + ' message reads badly ("' + s0.msg + '")'; break; }
            else if (ws !== 'ans' && (s0.tryN || {})[ws] === 1 && app.querySelector('.obk .obk-pulse')) { err = d.shape + ': after ONE wrong ' + ws + ' the right one already glows'; break; }
            else { out.did[ws] = 1;
              /* after a SECOND wrong model pick, the message names the right kind of story and the right model glows */
              if (ws === 'shape' && (s0.tryN || {}).shape === 2) { if (!app.querySelector('.cka-bm-sh.obk-pulse[data-k="' + d.shape + '"]') || !/This story/.test(s0.msg)) { err = d.shape + ': after two wrong models there is no glow or no reason'; break; } out.did.step2 = 1; } } }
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
  r.bad.forEach(b => fails.push('barmodel: ' + b));
  const missing = ['compare:big', 'join:whole', 'times:big', 'join:part2', 'compare:diff', 'times:small', 'join:part', 'compare:small', 'times:times'].filter(k => !r.seen[k]).concat(['shape', 'place', 'op', 'ans', 'solved', 'hear', 'step2'].filter(k => !r.did[k]).map(k => 'the ' + k + ' miss'));
  if (missing.length) fails.push('barmodel: never played: ' + missing.join(', '));
  if (!fails.length) oks.push('barmodel: join, compare and times bar models (every asked place) play by tap to "mastered"; misses at the model, place, sign and answer say what to look at; two wrong answers show the answer; join parts go either way; a drop places a number; bad data refused');
  return { fails, oks };
};
