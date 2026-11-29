/* Core Growth (job T, T-6): the new activity kinds (src/CoreKitActs.html) inside the REAL One Bite player, played by tap only, as a TEST- boy.
   Each kind: a made-up lesson whose do/your use it; one wrong tap where the kind has a wrong answer (the miss must name what to look for, never
   just "wrong"), then the right taps; Check where the kind has one; the lesson plays on to "mastered". Also: every kind's err() refuses bad data,
   every kind joined OBK.types, and the screens fit at 390 px (no sideways scroll, every tap target 44 px or more). */
module.exports = async function (pg, shots) {
  const fails = [], oks = [];
  const r = await pg.evaluate(async () => {
    const out = { bad: [], kinds: {}, shots: [] }, sleep = ms => new Promise(x => setTimeout(x, ms));
    for (let i = 0; i < 100 && !(window.TLCORE && TLCORE.actsJoined); i++) await sleep(50);
    const KINDS = ['evidence', 'combine', 'storymap', 'parts', 'cloze', 'dictation', 'order', 'map', 'timeline', 'write'];
    KINDS.forEach(k => { if (!OBK.types[k]) out.bad.push(k + ' did not join the Activity Kit'); });
    /* bad data is refused */
    const badData = { evidence: { type: 'evidence', p: ['One.'], a: 0, q: 'x' }, combine: { type: 'combine', a: 'A.', b: 'B.', o: ['and', 'but'], j: 'so' }, storymap: { type: 'storymap', slots: ['Who'], cards: ['x'] },
      parts: { type: 'parts', parts: ['un', 'kind'] }, cloze: { type: 'cloze', t: 'No gap here.', o: ['a', 'b'], a: 'a' }, dictation: { type: 'dictation', hear: 'The cat sat.', w: ['The', 'dog', 'sat.'] }, order: { type: 'order', steps: ['only one'] }, map: { type: 'map', map: 'moon', steps: [] }, timeline: { type: 'timeline', cards: ['A'], events: [] }, write: { type: 'write', q: 'Write a headline.', keys: [['seed', 'seeds']], model: 'Water is good for plants.' } };
    KINDS.forEach(k => { if (!OBK.err(badData[k], 'B23')) out.bad.push(k + ': bad data was not refused'); });
    /* write: fair answers pass and bad ones are refused (two strict reviews, 2026-11-29); every miss says what to do */
    { const W = OBK.types.write, kite = { type: 'write', what: 'GIST', q: 'Write the GIST.', min: 6, max: 18, model: "Shimon's kite got stuck in a tree, and his brother helped get it down.",
        keys: [{ neg: false, w: ['kite', 'kit'], tip: 'Look again: name it.' }, { neg: false, w: ['stuck', 'caught', 'tangled', 'trapped', 'in a tree', 'in the tree', 'from the tree', 'out of the tree', 'into a tree'], tip: 'Look again: add the problem.' },
          { w: ['brother', 'Yehuda', 'boys', 'help', 'pole'], tip: 'Look again: who helped?' }, { w: ['down', 'got it', 'get it', 'free', 'flew', 'again', 'rescue', 'out of the tree', 'from the tree'], tip: 'Look again: add the end.' }] };
      const judge = (d, t) => { const s = OBK.init(d); s.text = t; const r = W.judge(d, s) || {}; return { ok: !!(s.selfOk && !s.coach), soft: !!r.soft && !s.coach, msg: r.msg }; };
      ["Shimons kite got stuck in a tree and Yehuda got it down.", "Shimon’s kite got stuk in a tre and his bruther helpt get it down.", "Yehuda helped free Shimon's stuck kite.", "Shimon's kite was trapped up high until Yehuda rescued it.",
        "Shimon couldn't reach his kite in the tree, so his brother got it.", "Shimon got his kite back from the tree with Yehuda's help.", "The kite got stuck, Yehuda got the kite down, and Shimon flew the kite again."]
        .forEach(t => { const r = judge(kite, t); if (!r.ok) out.bad.push('write: a fair answer was refused: "' + t + '" (' + r.msg + ')'); });
      ["kite, tree, shed, pole, brother, afternoon", "kite tree brother kite tree brother", "I like to fly my kite near a tree with my brother.", "Shimon's kite got stuck in a tree and he never flew it again.",
        "Shimon's kite got stuck in a tree and his brother could not help.", "Shimon's kite got stuck in a tree for a few minutes.", "Shimon got his kite back from his brother."]
        .forEach(t => { const r = judge(kite, t); if (r.ok) out.bad.push('write: a wrong answer was marked right: "' + t + '"'); else if (!/look|try|write/i.test(r.msg || '')) out.bad.push('write: a miss must say what to do ("' + r.msg + '")'); });
      { const s = OBK.init(kite); s.text = 'Shimon got his kite back from his brother.'; const a = W.judge(kite, s), b = W.judge(kite, s);
        if (!a.soft || !b.soft || !s.compare || s.misses !== 2) out.bad.push('write: a missing idea must coach (soft, counted as a try), and after 2 tries show one good way to compare');
        const j = OBK.init(kite); j.text = 'asdf asdf asdf qwer qwer qwer'; W.judge(kite, j); W.judge(kite, j); if (W.tap(kite, j, 'self', '1') === 'ok') out.bad.push('write: junk must never finish with "Mine says it all"');
        const g = OBK.init(kite); g.text = kite.model; const r = W.judge(kite, g); if (r.ok || !g.compare || !g.selfOk) out.bad.push('write: even a complete answer is checked by the boy against one good way, never marked right by key words alone');
        const g2b = OBK.init(kite); g2b.text = kite.model; W.judge(kite, g2b); g2b.text = 'asdf qwer zxcv'; if (W.tap(kite, g2b, 'self', '1') === 'ok') out.bad.push('write: changing the words after Check must take away "Mine says it all"');
        const nm = OBK.init(kite); nm.text = "Shimon's kite got stuck in a tree."; W.judge(kite, nm); W.judge(kite, nm); if (nm.selfOk) out.bad.push('write: an answer still missing a part must never be offered "Mine says it all"');
        if (W.tap(kite, g, 'self', '1') !== 'ok') out.bad.push('write: "Mine says it all" must finish a complete answer'); }
      ["Shimon's kite got stuck in a tree, and Yehuda got it", "Shimon's kite got stuck in a tree and his brother used a pole to get"].forEach(t => { const s = OBK.init(kite); s.text = t; try { W.judge0(kite, s); } catch (e) { out.bad.push('write: Check crashed on an answer with no end mark: "' + t + '" (' + e + ')'); } });
      ["Shimon's kite got stuck in a tree, and his brother almost got it down.", "Shimon's kite got stuck in a tree, and they never got it back.", "Kite. Stuck. Tree. Got it down.", "asdf kite stuck tree got it down qwer zxcv"]
        .concat(["Kite stuck, asked Yehuda, got a pole, pulled it down, flew it again", "blah blah kite stuck in a tree, got it down"])
        .forEach(t => { if (judge(kite, t).ok) out.bad.push('write: a wrong or junk answer was offered the finish: "' + t + '"'); });
      if (!judge(kite, "Shimon's kite got stuck in a tree, and his brothr helped get it down.").ok) out.bad.push('write: the slip "brothr" must still count as brother');
      const g2 = { type: 'write', q: 'Write about cats.', keys: [['cat']], min: 3, max: 8, caps: true, model: 'Cats chase mice.' };
      ['Cats chase mice.', 'Cats purr softly.'].forEach(t => { if (!judge(g2, t).ok) out.bad.push('write: a short real sentence was refused: "' + t + '"'); });
      if (!judge(g2, 'cats chase mice.').soft) out.bad.push('write: a missing capital must be a soft note, not a miss'); }
    /* one fixture per kind: [activity, wrong tap (a, k) or null, right taps [[a,k],...]] */
    const F = {
      evidence: [{ type: 'evidence', q: 'Which sentence shows Dovid was surprised?', p: ['Dovid walked to shul.', 'Dovid gasped.', 'He sat down.'], a: 1, look: 'how Dovid felt' }, ['sent', 0], [['sent', 1]]],
      combine: [{ type: 'combine', a: 'Avi was tired.', b: 'He kept walking.', o: ['but', 'so', 'because'], j: 'but' }, ['join', 'so'], [['join', 'but']]],
      storymap: [{ type: 'storymap', slots: ['Who', 'Where', 'Problem'], cards: ['Dovid and Zaidy', 'the shul', 'The key is missing'] }, null, 'map'],
      parts: [{ type: 'parts', parts: ['un', 'help', 'ful'], extra: ['re'], mean: 'not helpful' }, null, 'seq'],
      cloze: [{ type: 'cloze', t: 'The ant carried a ___ twice its size.', o: ['crumb', 'cloud', 'song'], a: 'crumb' }, null, 'cloze'],
      dictation: [{ type: 'dictation', hear: 'The cat sat on the mat.', w: ['The', 'cat', 'sat', 'on', 'the', 'mat.'], extra: ['sit'] }, null, 'seq'],
      order: [{ type: 'order', steps: ['Dovid saw paw prints.', 'He followed them.', 'He found Biscuit.'] }, null, 'seq'],
      map: [{ type: 'map', map: 'eretz', extra: ['arabia'], steps: [{ tap: 'lebanon', line: 'To the north is Lebanon.', say: 'Tap Lebanon.' }, { tap: 'egypt', line: 'To the southwest is Egypt.', say: 'Tap Egypt.' }] }, ['place', 'arabia'], 'gm'],
      timeline: [{ type: 'timeline', start: 'Start', end: 'Today', cards: ['Bavel', 'Persia', 'Greece'], open: 2, events: [['the first Churban', 0, 'Reread: Bavel did it.'], ['Koresh lets them go home', 1], ['Purim', 1]] }, null, 'tl'],
      write: [{ type: 'write', q: 'Write a headline for this paragraph.', what: 'headline', p: ['Seeds need water.', 'Then they sprout.'], keys: [{ w: ['seed', 'seeds'], tip: 'Look again: what is it about? Name it.' }, { w: ['grow', 'sprout'], tip: 'Look again: what do the seeds do? Add it.' }], min: 3, max: 10, bank: ['seeds', 'sprout', 'water'], model: 'Seeds sprout when they get water.' }, null, 'wr'] };
    const app = document.getElementById('app'), Q = s => app.querySelector(s), click = el => { if (!el || el.disabled) return false; el.click(); return true; };
    /* one tap toward solving the current screen of one of the new kinds */
    function step(d, s, wrongOnce) {
      if (s.over) return click(Q('.ob-foot [data-ob=knext]')) ? 'next' : 'no next';
      if (s.phase === 'why') { const j = d.why.o.indexOf(d.why.a); return click(Q('[data-obk=why][data-k="' + j + '"]')) ? 'why' : 'no why'; }
      const f = F[d.type]; if (!f) return 'unknown';
      if (wrongOnce && f[1] && !s.__w) { s.__w = 1; return click(Q('[data-obk="' + f[1][0] + '"][data-k="' + f[1][1] + '"]')) ? 'wrong' : 'no wrong target'; }
      const chk = () => click(Q('.ob-foot [data-obk=check]')) ? 'check' : 'no check';
      if (Array.isArray(f[2])) { const t = f[2].find(x => !Q('[data-obk="' + x[0] + '"][data-k="' + x[1] + '"][disabled]')) || f[2][0]; return click(Q('[data-obk="' + t[0] + '"][data-k="' + t[1] + '"]')) ? 'tap' : 'no target ' + t.join(); }
      if (f[2] === 'tl') { const j = d.events.findIndex((x, jj) => s.at[jj] == null); if (s.sel !== j) return click(Q('.cka-tle[data-obk=ev][data-k="' + j + '"]')) ? 'event' : 'no event';
        if (wrongOnce && !s.__w) { s.__w = 1; return click(Q('.cka-tlc[data-obk=card][data-k="' + ((d.events[j][1] + 1) % 2) + '"]')) ? 'wrong' : 'no card'; }
        return click(Q('.cka-tlc[data-obk=card][data-k="' + d.events[j][1] + '"]')) ? 'card' : 'no card'; }
      if (f[2] === 'wr') { const box = Q('.cka-wrin'); if (!box) return 'no writing box';
        if (s.compare && s.selfOk && box.value === d.model) return click(Q('[data-obk=self][data-k="1"]')) ? 'self' : 'no "Mine says it all" button';
        const want = wrongOnce && !s.__w ? 'Water is good.' : d.model; if (box.value !== want) { box.value = want; box.dispatchEvent(new Event('input', { bubbles: true })); return 'type'; }
        if (!Q('.ob-foot [data-obk=check]:not([disabled])')) return 'no check: typing did not turn the Check button on';
        if (want !== d.model) { s.__w = 1; click(Q('.ob-foot [data-obk=check]')); return 'wrong'; } return chk(); }
      if (f[2] === 'gm') { const st = d.steps[s.k]; return st && click(Q('.cka-pin[data-obk=place][data-k="' + st.tap + '"]')) ? 'pin' : 'no pin'; }
      if (f[2] === 'cloze') { if (OBK.ready(d, s)) return chk(); return click(Q('[data-obk=word][data-k="' + d.a + '"]')) ? 'word' : 'no word'; }
      if (f[2] === 'map') { if (OBK.ready(d, s)) return chk(); const i = s.at.indexOf(-1), want = d.cards[i]; if (s.sel < 0) { const j = s.pool.findIndex((x, jj) => x === want && !s.used[jj]); return click(Q('[data-obk=card][data-k="' + j + '"]')) ? 'card' : 'no card'; } return click(Q('[data-obk=box][data-k="' + i + '"]')) ? 'box' : 'no box'; }
      if (f[2] === 'seq') { if (OBK.ready(d, s)) return chk(); const list = d.parts || d.w || d.steps, i = s.slots.indexOf(-1), want = String(list[i]); const j = s.pool.findIndex((x, jj) => x === want && !s.used[jj]);
        const a = d.type === 'parts' ? 'part' : d.type === 'order' ? 'strip' : 'tile'; return click(Q('[data-obk=' + a + '][data-k="' + j + '"]')) ? a : 'no ' + a; }
      return 'no plan'; }
    const worldOf = id => { const pre = id.split('.')[0]; return WORLD[pre] ? pre : WORLD.READ ? 'READ' : Object.keys(WORLD)[0]; };
    const fresh = () => { A.overlay = null; A.play = null; A.res = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.view = 'hub'; render(); };
    const FIX = Object.keys(BANK_ALL).find(x => /^READ\.COMP\.L04\./.test(x)) || Object.keys(BANK_ALL).find(x => /^READ\./.test(x));
    const keep = ONE_BITE[FIX], prev = window.OB_LIVE; window.OB_LIVE = 'test';
    const base = { band: 'B23', pic: '📖', today: 'Kit test lesson', why: 'Testing the new activities.', watch: { q: 'Watch', steps: ['One.', 'Two.'] }, oops: { wrong: '1', right: '2', why: 'x' }, ways: ['a', 'b'] };
    const plans = [ { do: ['evidence', 'combine'], your: ['storymap', 'parts', 'cloze', 'dictation', 'order'], wrongAt: { do0: 1, do1: 1 } },
                    { do: ['order', 'cloze'], your: ['combine', 'evidence', 'dictation', 'parts', 'storymap'], wrongAt: { your0: 1, your1: 1 } },
                    { do: ['map', 'cloze'], your: ['order', 'evidence', 'combine', 'parts', 'storymap'], wrongAt: { do0: 1 } },
                    { do: ['timeline', 'cloze'], your: ['order', 'evidence', 'combine', 'parts', 'storymap'], wrongAt: { do0: 1 } },
                    { do: ['write', 'cloze'], your: ['order', 'write', 'combine', 'parts', 'storymap'], wrongAt: { do0: 1 } } ];
    for (const plan of plans) {
      ONE_BITE[FIX] = Object.assign({}, base, { do: plan.do.map(k => Object.assign({}, F[k][0])), your: plan.your.map(k => Object.assign({}, F[k][0])) });
      fresh(); await sleep(15); startMission(worldOf(FIX), FIX, 'skill'); await sleep(20);
      const p = A.play; if (!p || !p.ob) { out.bad.push('the made-up lesson did not open as a One Bite lesson'); break; }
      let n = 0, lastKey = '', err = '';
      while (A.view === 'play' && A.play === p && n++ < 400) {
        const st = p.ob.stage;
        if (st === 'do' || st === 'your') { const k = p.ob.kit, d = k.acts[k.i], key = st + k.i;
          if (key !== lastKey) { lastKey = key; out.kinds[d.type] = (out.kinds[d.type] || 0) + 1; await sleep(20);
            if (document.documentElement.scrollWidth > innerWidth + 1) { err = d.type + ': scrolls sideways at ' + innerWidth + ' px'; break; }
            const small = [...app.querySelectorAll('.obk [data-obk]')].filter(el => { const r = el.getBoundingClientRect(); return r.width > 0 && Math.min(r.width, r.height) < 44; });
            if (small.length) { err = d.type + ': a tap target is smaller than 44 px (' + small[0].className + ')'; break; }
            if (window.__ckaShotsOn && !(window.__ckaShot || {})[d.type]) { (window.__ckaShot = window.__ckaShot || {})[d.type] = 1; out.shots.push(d.type); window.__ckaWait = d.type; for (let w = 0; w < 100 && window.__ckaWait; w++) await sleep(30); } }
          const wrong = !!plan.wrongAt[st + k.i] && !k.s.__w; const before = k.s.misses;
          const a = step(d, k.s, wrong);
          if (/^no |unknown/.test(a)) { err = st + ' ' + (k.i + 1) + ' (' + d.type + '): ' + a; break; }
          if (a === 'wrong') { await sleep(10); const msg = (Q('.ob-soft') || {}).textContent || k.s.msg || ''; if (!/look|read|does it make sense|try/i.test(msg)) err = d.type + ': a miss must say what to do next (got "' + msg + '")'; if (err) break; }
          await sleep(3); continue; }
        if (st !== 'q') { const opt2 = Q('[data-ob=rpick]:not([disabled])'); if (opt2) { const q = p.ob.bite.ready[p.ob.ri]; click(Q('[data-ob=rpick][data-k="' + q.o.indexOf(q.a) + '"]')); await sleep(3); continue; }
          if (!click(Q('.ob-foot .ob-go'))) { err = st + ': no forward button'; break; } await sleep(3); continue; }
        const it = p.items[p.i]; p.shownAt = 0; p.cool = 0; if (it.t === 'write') p.text = new Array((it.min || 5) + 2).join('word ');
        answer(it.t === 'num' ? String(it.a) : it.t === 'write' ? p.text : it.correct); await sleep(2); next(); await sleep(2); }
      if (!err && !(A.st.skills[FIX] && A.st.skills[FIX].m)) err = 'the lesson did not reach "mastered" (stage ' + (A.play && A.play.ob && A.play.ob.stage) + ')';
      if (err) out.bad.push('plan ' + (plans.indexOf(plan) + 1) + ': ' + err);
    }
    if (keep) ONE_BITE[FIX] = keep; else delete ONE_BITE[FIX]; window.OB_LIVE = prev; fresh();
    return out;
  }).catch(e => ({ bad: ['crashed: ' + String(e).slice(0, 300)], kinds: {}, shots: [] }));
  r.bad.forEach(b => fails.push('new activity kinds: ' + b));
  const missing = ['evidence', 'combine', 'storymap', 'parts', 'cloze', 'dictation', 'order', 'map', 'timeline', 'write'].filter(k => !r.kinds[k]);
  if (missing.length) fails.push('new activity kinds: never played: ' + missing.join(', '));
  if (!fails.length) oks.push('new activity kinds: evidence, combine, story map, word parts, fill the gap, dictation, story order, the build-a-map map, the timeline and short writing (typed, checked for key ideas and length) play by tap and typing inside the real lesson player to "mastered"; misses say what to do; bad data refused');
  return { fails, oks };
};
