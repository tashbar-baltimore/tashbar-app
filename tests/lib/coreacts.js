/* Core Growth (job T, T-6): the new activity kinds (src/CoreKitActs.html) inside the REAL One Bite player, played by tap only, as a TEST- boy.
   Each kind: a made-up lesson whose do/your use it; one wrong tap where the kind has a wrong answer (the miss must name what to look for, never
   just "wrong"), then the right taps; Check where the kind has one; the lesson plays on to "mastered". Also: every kind's err() refuses bad data,
   every kind joined OBK.types, and the screens fit at 390 px (no sideways scroll, every tap target 44 px or more). */
module.exports = async function (pg, shots) {
  const fails = [], oks = [];
  const r = await pg.evaluate(async () => {
    const out = { bad: [], kinds: {}, shots: [] }, sleep = ms => new Promise(x => setTimeout(x, ms));
    for (let i = 0; i < 100 && !(window.TLCORE && TLCORE.actsJoined); i++) await sleep(50);
    const KINDS = ['evidence', 'combine', 'storymap', 'parts', 'cloze', 'dictation', 'order', 'map', 'timeline', 'label', 'organizer', 'graph', 'fbar', 'write', 'area', 'edit', 'sequence', 'voice', 'clock', 'polygon', 'numberline', 'ruler', 'partition', 'protractor', 'longdiv'];
    KINDS.forEach(k => { if (!OBK.types[k]) out.bad.push(k + ' did not join the Activity Kit'); });
    /* bad data is refused */
    const badData = { evidence: { type: 'evidence', p: ['One.'], a: 0, q: 'x' }, combine: { type: 'combine', a: 'A.', b: 'B.', o: ['and', 'but'], j: 'so' }, storymap: { type: 'storymap', slots: ['Who'], cards: ['x'] },
      parts: { type: 'parts', parts: ['un', 'kind'] }, cloze: { type: 'cloze', t: 'No gap here.', o: ['a', 'b'], a: 'a' }, dictation: { type: 'dictation', hear: 'The cat sat.', w: ['The', 'dog', 'sat.'] }, order: { type: 'order', steps: ['only one'] }, map: { type: 'map', map: 'moon', steps: [] }, timeline: { type: 'timeline', cards: ['A'], events: [] }, label: { type: 'label', pic: 'plant', spots: [{ at: 'flower' }, { at: 'flower' }] }, organizer: { type: 'organizer', shape: 'chain', cards: ['only one'] }, graph: { type: 'graph', kind: 'bar', cats: ['A'], data: [1] } , fbar: { type: 'fbar', d: 12, a: 1 }, write: { type: 'write', q: 'Write a headline.', keys: [['seed', 'seeds']], model: 'Water is good for plants.' } , area: { type: 'area', w: 9, h: 2 }, edit: { type: 'edit', t: 'The cat sat.', fix: [{ at: 'dog', to: 'cat', o: ['cow'] }] }, sequence: { type: 'sequence', steps: [{ pic: 'pea-pod-open', cap: 'Seeds' }, { pic: 'no-such-picture', cap: 'A sprout' }, { pic: 'pea-plant-flowers', cap: 'Flowers' }] }, voice: { type: 'voice', text: 'Too short.' }, clock: { type: 'clock', h: 13, m: 0 }, polygon: { type: 'polygon', want: 'circle' }, ruler: { type: 'ruler', unit: 'in', to: 8, from: 6, len: 5, name: 'crayon' }, protractor: { type: 'protractor', mode: 'measure', angle: 63 }, longdiv: { type: 'longdiv', n: 5, d: 7 } };
    KINDS.forEach(k => { if (!OBK.err(badData[k], 'B23')) out.bad.push(k + ': bad data was not refused'); });
    /* the organizer refuses each kind of bad data, and names it */
    [{ type: 'organizer', shape: 'tree', cards: ['a', 'b'] }, { type: 'organizer', shape: 'compare', cols: ['A', 'B'], rows: ['x'], cards: ['1', '2', '3'] },
     { type: 'organizer', shape: 'compare', cols: ['A'], rows: ['x'], cards: ['1'] }, { type: 'organizer', shape: 'page', cards: ['Frogs', 'A frog sits.'] }, { type: 'organizer', shape: 'page', pic: '🐸', img: '🐸', cards: ['Frogs', 'A frog sits.'] },
     { type: 'organizer', shape: 'compare', cols: ['A', 'B'], rows: ['x'], cards: ['1', '2'] }, { type: 'organizer', shape: 'chain', cards: ['a', 'a', 'b'] }, { type: 'organizer', shape: 'chain', cards: ['a', 'b', 'c'], extra: ['z', 'z'] },
     { type: 'organizer', shape: 'page', img: ' ', cards: ['Frogs', 'A frog sits.'] }, { type: 'organizer', shape: 'web', center: 'd1', cards: ['d1', 'd2'] }, { type: 'organizer', shape: 'compare', cols: ['A', 'A'], rows: ['x', 'y'], cards: ['1', '2', '3', '4'] }, { type: 'organizer', shape: 'compare', cols: ['A', 'B'], rows: ['x', 'x'], cards: ['1', '2', '3', '4'] }, { type: 'organizer', shape: 'chain', cards: ['a', 'b'], extra: ['a '] }, { type: 'organizer', shape: 'chain', cards: ['a', 'b'], tell: { q: 'not a card' } }, { type: 'organizer', shape: 'chain', cards: ['a', 'b'], tell: ['a'] },
     { type: 'organizer', shape: 'chain', title: 'x'.repeat(61), cards: ['a', 'b'] }, { type: 'organizer', shape: 'chain', join: 'therefore so', cards: ['a', 'b'] }, { type: 'organizer', shape: 'chain', cards: ['a'.repeat(81), 'b'] },
     { type: 'organizer', shape: 'chain', cards: ['a', 'b'], extra: ['x', 'y', 'z'] }, { type: 'organizer', shape: 'chain', cards: ['a', 'b', 'c'], show: [3] }, { type: 'organizer', shape: 'compare', cols: ['A', 'B'], rows: ['1', '2', '3', '4', '5'], cards: '0123456789'.split('') },
     { type: 'organizer', shape: 'compare', cols: ['A', 'B', 'C'], rows: ['1', '2', '3', '4'], cards: 'abcdefghijkl'.split('') }, { type: 'organizer', shape: 'compare', cols: ['A', 'B', 'C'], rows: [''], cards: ['a', 'b', 'c'], extra: ['z', 'z '] }, { type: 'organizer', shape: 'compare', cols: ['A', 'B'], rows: ['x', 'y'], cards: ['1', '2', '1', '3'] },
     { type: 'organizer', shape: 'chain', cards: ['a', {}] }, { type: 'organizer', shape: 'web', cards: ['big', 'big', 'd2'] }, { type: 'organizer', shape: 'web', center: '  ', cards: ['d1', 'd2'] },
     { type: 'organizer', shape: 'mountain', cards: ['a', 'b'] }, { type: 'organizer', shape: 'web', cards: ['big', 'd1'] },
     { type: 'organizer', shape: 'chain', cards: ['a', 'b', 'c'], show: [0, 1] }, { type: 'organizer', shape: 'chain', cards: ['a', 'b'], extra: ['a'] },
     { type: 'organizer', shape: 'chain', cards: ['a', 'b'], slots: ['only one name'] }].forEach(d => { if (!OBK.err(d, 'B23')) out.bad.push('organizer: bad data was not refused (' + JSON.stringify(d) + ')'); });
    [{ type: 'edit', t: 'Hi there', fix: [{ at: 'Hi', to: 'Hello', o: ['Hey'] }] }, { type: 'edit', t: 'the cat and the dog ran.', fix: [{ at: 'the', to: 'a', o: ['an'] }] }, { type: 'edit', t: 'The cat sat down.', fix: [{ at: 'sat', to: 'sit ', o: ['sit'] }] }, { type: 'edit', t: 'The cat sat down.', fix: [{ at: 'sat', n: '0', to: 'sit', o: ['set'] }] }, { type: 'edit', t: 'The cat sat down.', hear: 7, fix: [{ at: 'sat', to: 'sit', o: ['set'] }] }, { type: 'edit', t: 'The cat sat down.', fix: [{ at: 'sat', to: 'sit', o: ['set'], hint: 'Try sit.' }] }, { type: 'edit', t: 'The cat sat down.', fix: [{ at: 'sat', to: 'sit', o: ['sat'] }] }, { type: 'edit', t: 'Tomorrow we goed home.', fix: [{ at: 'goed', to: 'will go', o: ['went'], hint: 'Say: we will go.' }] }, { type: 'edit', t: 'We went to the park, then home.', fix: [{ at: 'park', to: 'park.', o: ['park?'] }] }, { type: 'edit', t: 'one two three four five six seven eight nine ten eleven.', fix: [{ at: 'one', to: 'One', o: ['ONE'] }] },
     { type: 'edit', t: 'The cat sat down.', fix: [{ at: 'sat', to: 'sat', o: ['sit'] }] }, { type: 'edit', t: 'The cat sat down.', fix: [{ at: 'sat', to: 'sit', o: ['sit'] }] },
     { type: 'edit', t: 'The cat sat down.', fix: [{ at: 'sat', to: 'sit', o: [] }] }, { type: 'edit', t: 'The cat sat down.', fix: [{ at: 'sat', to: 'sit', o: ['x'] }, { at: 'sat', to: 'set', o: ['y'] }] },
     { type: 'edit', t: 'The cat sat down.', fix: [{ at: 'sat', to: 'sit', o: ['x'], why: 'one two three four five six seven eight nine ten eleven' }] }, { type: 'edit', t: 'The cat sat down.', fix: [] },
     { type: 'edit', t: 'The cat and the dog ran.', fix: [{ at: 'the', n: 2, to: 'a', o: ['an'] }] }].forEach(d => { if (!OBK.err(d, 'B23')) out.bad.push('edit: bad data was not refused (' + JSON.stringify(d) + ')'); });
    if (OBK.err({ type: 'edit', t: 'On pesach we went to the park', fix: [{ at: 'pesach', to: 'Pesach', o: ['PESACH'] }, { at: 'park', to: 'park.', o: ['park?'] }] }, 'B23')) out.bad.push('edit: good data (a capital and an end mark) was refused');
    { /* edit, tap by tap: a right word is a miss that fixes nothing; the glow waits for 2 wrong words; a wrong choice fades and is a miss once; the tray glow waits for 2 wrong choices; n picks a repeated word */
      const d = { type: 'edit', t: 'the boy and the girl goed home.', fix: [{ at: 'the', n: 1, to: 'a', o: ['an', 'one'] }, { at: 'goed', to: 'went', o: ['go', 'gone'], hint: 'Go changes.' }] }, s = OBK.init(d), V = () => OBK.view(d, s, { hint: true }), T = (a, k) => OBK.tap(d, s, a, String(k), null, { hint: true });
      const e = [];
      if (OBK.err(d, 'B23')) e.push('refused good data: ' + OBK.err(d, 'B23'));
      if (T('w', 1) !== 'bump' || Object.keys(s.done).length) e.push('a right word was not a miss, or it fixed something');
      if (!/^“boy” is right\. Read it out loud/.test(s.msg)) e.push('a right word tapped must say “word” is right, read it out loud (got "' + s.msg + '")');
      if (/obk-pulse/.test(V())) e.push('a mistake glows after only 1 miss (even when the player says hint)');
      if (T('w', 0) !== 'bump') e.push('"the" (the first one, not asked) was not a miss: n was ignored');
      if (!/cke-w[^"]*obk-pulse" data-obk="w" data-k="3"/.test(V())) e.push('after 2 wrong words the next mistake (word 4) does not glow');
      T('w', 3); if (s.sel !== 0 || !/cke-tray/.test(V())) e.push('tapping the mistake did not open its tray');
      if (/cka-lbt[^"]*obk-pulse/.test(V())) e.push('the tray glows its answer before any wrong choice');
      const bad = s.ch[0].indexOf('an'); if (T('fx', bad) !== 'bump' || s.done[0] || !/does not fit/.test(s.msg)) e.push('a wrong choice was not a miss that says so');
      if (!new RegExp('cka-lbt off[^"]*" data-obk="fx" data-k="' + bad + '" disabled').test(V())) e.push('a wrong choice did not fade out (disabled)');
      if (T('fx', bad) !== undefined || s.mf !== 1) e.push('a faded choice counted as another miss');
      T('fx', s.ch[0].indexOf('one')); if (!new RegExp('cka-lbt[^"]*obk-pulse" data-obk="fx" data-k="' + s.ch[0].indexOf('a') + '"').test(V())) e.push('after 2 wrong choices the right one does not glow');
      if (T('fx', s.ch[0].indexOf('a')) !== undefined || !s.done[0] || /obk-pulse/.test(V())) e.push('the right choice did not fix it, or a glow stayed on');
      T('w', 5); if (T('w', 2) !== 'bump' || s.sel !== -1) e.push('a right word tapped with the tray open did not close it as a miss');
      T('w', 5); const r = T('fx', s.ch[1].indexOf('went')); if (r !== 'ok' || !/went/.test(V()) || !/You fixed every mistake/.test(V())) e.push('fixing the last mistake did not finish');
      { const s2 = OBK.init(d); OBK.tap(d, s2, 'w', '6', null, {}); if (!/^“home” is right/.test(s2.msg)) e.push('a right word with its period must be named without it (got "' + s2.msg + '")'); }
      e.forEach(x => out.bad.push('edit: ' + x)); }
    { /* edit mode:'weak' (KIT-WISHLIST 19): weak words, not mistakes; any strong word that fits (to or ok) is right; nothing calls the old word wrong */
      const e = [], W = (x) => Object.assign({ type: 'edit', mode: 'weak', t: 'Bubby gave us a nice blanket.' }, x);
      [W({ mode: 'strong', fix: [{ at: 'nice', to: 'cozy', o: ['okay'] }] }), { type: 'edit', t: 'Bubby gave us a nice blanket.', fix: [{ at: 'nice', to: 'cozy', ok: ['warm'], o: ['okay'] }] },
       W({ fix: [{ at: 'nice', to: 'cozy', ok: 'warm', o: ['okay'] }] }), W({ fix: [{ at: 'nice', to: 'cozy', ok: ['warm', 'soft', 'snug'], o: ['okay'] }] }), W({ fix: [{ at: 'nice', to: 'cozy', ok: ['okay'], o: ['okay'] }] }),
       W({ fix: [{ at: 'nice', to: 'cozy', ok: ['cozy'], o: ['okay'] }] }), W({ fix: [{ at: 'nice', to: 'cozy', ok: ['warm'], o: ['okay'], hint: 'Is it warm?' }] }),
       W({ fix: [{ at: 'nice', to: 'cozy', ok: ['warm'], o: ['okay'], why: 'Cozy shows how it feels.' }] })].forEach(d => { if (!OBK.err(d, 'E45')) e.push('bad data was not refused (' + JSON.stringify(d) + ')'); });
      const d = W({ t: 'Bubby gave us a nice blanket. The soup was good.', fix: [{ at: 'nice', to: 'cozy', ok: ['warm'], o: ['delicious', 'okay'], why: 'Now you can feel the blanket.', hint: 'How does a blanket feel?' }, { at: 'good', to: 'steaming', o: ['fine', 'freezing'] }] });
      if (OBK.err(d, 'E45')) e.push('refused good data: ' + OBK.err(d, 'E45'));
      const s = OBK.init(d), V = () => OBK.view(d, s, {}), T = (a, k) => OBK.tap(d, s, a, String(k), null, {});
      if (!/^Find the two weak words\. Make each one stronger\.$/.test(OBK.say(d))) e.push('the say line must ask for weak words to make stronger (got "' + OBK.say(d) + '")');
      if (!/tells very little/.test(OBK.types.edit.how(d)) || /wrong/.test(OBK.types.edit.how(d))) e.push('the how line must talk about weak words, never wrong ones');
      if (!/Made 0 of 2 words stronger/.test(V()) || /mistake/i.test(V())) e.push('the screen must count words made stronger and never say mistake');
      if (T('w', 0) !== 'bump' || !/^“Bubby” is fine\. Look for a word that tells very little\.$/.test(s.msg)) e.push('a word not on the list must be "fine", not "right ... sounds wrong" (got "' + s.msg + '")');
      T('w', 4); if (!/Pick a stronger word for “nice”/.test(V())) e.push('the tray must ask for a stronger word');
      if (s.ch[0].length !== 4 || s.ch[0].indexOf('warm') < 0) e.push('the tray must hold to, ok and o (got ' + s.ch[0].join(', ') + ')');
      if (T('fx', s.ch[0].indexOf('delicious')) !== 'bump' || !/^“delicious” does not show this moment\. How does a blanket feel\?/.test(s.msg)) e.push('a word that does not fit must be a miss that says it does not show this moment, with its hint (got "' + s.msg + '")');
      if (T('fx', s.ch[0].indexOf('warm')) !== undefined || !s.done[0]) e.push('an ok word that fits (warm) was not accepted');
      if (!/cke-w fixed weak" aria-label="made stronger: warm"><i aria-hidden="true">nice<\/i>warm/.test(V()) || /<s[ >]/.test(V())) e.push('the swap must show "warm" with the old word in grey, never crossed out (and not the to word cozy)');
      if (!/✓ warm/.test(V())) e.push('the top panel must show the word he picked');
      T('w', 9); const r = T('fx', s.ch[1].indexOf('steaming')); if (r !== 'ok' || !/Every word paints a picture now/.test(V())) e.push('the last swap did not finish with "Every word paints a picture now"');
      const ds = W({ fix: [{ at: 'nice', to: 'cozy', o: ['okay'] }] }); if (OBK.say(ds) !== 'Find the weak word. Make it stronger.') e.push('one weak word: the say line is wrong (' + OBK.say(ds) + ')');
      e.forEach(x => out.bad.push('edit weak: ' + x)); }
    /* drag: a card dropped on a box goes in; dropped on a filled-in example box it does not */
    { const d = { type: 'organizer', shape: 'chain', cards: ['A1', 'B2', 'C3'], show: [0] }, s = OBK.init(d), j = s.pool.indexOf('B2');
      OBK.tap(d, s, 'card', j, { a: 'slot', k: 0 }); if (s.at[0] !== -1) out.bad.push('organizer: a card dropped on an example box went in');
      OBK.tap(d, s, 'card', j, { a: 'slot', k: 1 }); if (s.at[1] !== j) out.bad.push('organizer: a card dragged onto its box did not go in');
      if (!/data-obk-drop="slot"/.test(OBK.view(d, s, {})) || !/data-obk-drag="card"/.test(OBK.view(d, s, {}))) out.bad.push('organizer: boxes or cards lost their drag-and-drop marks');
      OBK.tap(d, s, 'slot', 1); if (s.at[1] !== -1 || s.used[j]) out.bad.push('organizer: tapping a filled box did not send its card back');
      const c = { type: 'organizer', shape: 'compare', cols: ['A', 'B'], rows: ['x', 'y'], cards: ['a1', 'b1', 'a2', 'b2'] }, t = OBK.init(c), q = t.pool.indexOf('b2');
      OBK.tap(c, t, 'card', q, { a: 'slot', k: 3 }); if (t.at[3] !== q) out.bad.push('organizer: a card dragged onto a chart box did not go in');
      /* every box full but wrong: the note must not say which cards are right */
      const w = { type: 'organizer', shape: 'compare', cols: ['A', 'B'], rows: [''], cards: ['a', 'b'], extra: ['z'] }, u = OBK.init(w);
      OBK.tap(w, u, 'card', u.pool.indexOf('z'), { a: 'slot', k: 0 }); OBK.tap(w, u, 'card', u.pool.indexOf('b'), { a: 'slot', k: 1 }); const note = OBK.view(w, u, {});
      if (!/Every box is full/.test(note) || /fit no box/i.test(note)) out.bad.push('organizer: with every box full the note gives the answer away');
      OBK.judge(w, u); u.misses = 1; if (!/obk-pulse/.test(OBK.view(w, u, {}))) out.bad.push('organizer: no glow after a miss');
      const tw = { type: 'organizer', shape: 'compare', cols: ['A', 'B'], rows: [''], cards: ['a', 'b'], extra: ['z'], tell: { z: 'Moshe told that, not A or B.' } }, tu = OBK.init(tw);
      OBK.tap(tw, tu, 'card', tu.pool.indexOf('z'), { a: 'slot', k: 0 }); OBK.tap(tw, tu, 'card', tu.pool.indexOf('b'), { a: 'slot', k: 1 }); const tj = OBK.judge(tw, tu);
      if (tj.ok || !/^Look again: Moshe told that/.test(tj.msg) || tu.at[0] !== -1 || tu.at[1] < 0) out.bad.push('organizer: a wrong card with a tell line did not teach with it (' + JSON.stringify(tj) + ')');
      OBK.tap(w, u, 'card', u.pool.indexOf('a'), { a: 'slot', k: 0 }); if (/obk-pulse/.test(OBK.view(w, u, {}))) out.bad.push('organizer: the glow stays on after his next placement'); }
    ['chain', 'compare', 'web', 'mountain', 'page'].forEach(sh => { const m = { type: 'organizer', shape: sh, cards: sh === 'compare' ? ['a', 'b', 'c', 'd'] : sh === 'mountain' ? ['a', 'b', 'c'] : ['a', 'b', 'c'] };
      if (sh === 'compare') Object.assign(m, { cols: ['A', 'B'], rows: ['x', 'y'] }); if (sh === 'page') m.img = '🐝';
      if (!(window.OB && OB.model && /cko-slot/.test(OB.model(m)))) out.bad.push('organizer: the ' + sh + ' picture did not draw on a learn card'); });
    /* the area kind refuses each kind of bad data, and names it */
    [{ type: 'area' }, { type: 'area', w: 1, h: 1 }, { type: 'area', w: 6, h: 6 }, { type: 'area', shape: ['xx', 'x'] }, { type: 'area', shape: ['xo', 'xx'] }, { type: 'area', shape: ['xx', 'x.'], w: 2, h: 2 },
     { type: 'area', w: 3, h: 2, ask: 'guess' }, { type: 'area', shape: ['xx', 'x.'], ask: 'multiply' }, { type: 'area', w: 3, h: 2, o: ['6', '5'], a: '7' }, { type: 'area', w: 3, h: 2, o: ['6', '6'], a: '6' },
     { type: 'area', shape: ['xx', 'x.'], sides: true }, { type: 'area', shape: ['x.', '.x'] }, { type: 'area', shape: ['xxx', '...'] }, { type: 'area', w: 7, h: 2 },
     { type: 'area', w: 3, h: 2, unit_side: 'a very long side unit' }, { type: 'area', w: 3, h: 2, ask: 'none', o: ['6', '5'], a: '6' }, { type: 'area', w: 3, h: 2, a: '6' },
     { type: 'area', w: 3, h: 2, askq: 'Which fact shows the rows of chairs that Shalom set up for the kiddush?' }].forEach(d => { if (!OBK.err(d, 'B23')) out.bad.push('area: bad data was not refused (' + JSON.stringify(d) + ')'); });
    { const a = { type: 'area', w: 4, h: 3, unit: 'square feet' }, u = OBK.init(a); if (u.order.indexOf('12') < 0 || u.order.indexOf('7') < 0) out.bad.push('area: the choices must hold the area (12) and the add-the-sides mistake (7)');
      OBK.tap(a, u, 'sq', 999); if (Object.keys(u.on).length) out.bad.push('area: a square outside the shape could be covered');
      OBK.tap(a, u, 'sq', 0); OBK.tap(a, u, 'sq', 0); if (u.on[0]) out.bad.push('area: tapping a mat again did not lift it');
      [0, 1, 2, 3, 100, 101, 102, 103, 200, 201, 202, 203].forEach(k => OBK.tap(a, u, 'sq', k)); if (u.phase !== 'ask') out.bad.push('area: covering every square did not move on to the question');
      const wr = OBK.tap(a, u, 'pick', u.order.indexOf('7')); if (wr !== 'bump' || !/not the sides/.test(u.msg)) out.bad.push('area: adding the sides did not get its own Look again line');
      if (OBK.tap(a, u, 'pick', u.order.indexOf('12')) !== 'ok') out.bad.push('area: the right area was not accepted');
      /* no generated wrong choice may be true: every size, both modes */
      for (let w = 1; w <= 6; w++) for (let h = 1; h <= 8; h++) { if (w * h < 2 || w * h > 30) continue; ['count', 'multiply'].forEach(ask => { const d = { type: 'area', w, h, ask }; if (OBK.err(d, 'B23')) return; const st = OBK.init(d), right = ask === 'multiply' ? h + ' × ' + w + ' = ' + w * h : String(w * h);
        st.order.forEach(o => { if (o === right) return; const v = ask === 'multiply' ? +o.split('=')[1] : +o; const true2 = ask === 'multiply' ? v === w * h : v === w * h; if (true2) out.bad.push('area: a wrong choice is also true for ' + w + 'x' + h + ' ' + ask + ': ' + o); }); }); }
      { const e = { type: 'area', w: 4, h: 3 }, es = OBK.init(e); [0, 1, 2, 3, 100, 101, 102, 103, 200, 201, 202, 203].forEach(k => OBK.tap(e, es, 'sq', k)); OBK.tap(e, es, 'pick', es.order.indexOf('14')); if (!/edge around it/.test(es.msg)) out.bad.push('area: the edge mistake (14) did not get its own line'); }
      if (!(window.OB && OB.model && /cka-ac on/.test(OB.model({ type: 'area', shape: ['xxx', 'x..'], unit: 'square feet' })))) out.bad.push('area: the picture did not draw on a learn card'); }
    /* the graph refuses each kind of bad data, and names it */
    [{ type: 'graph', kind: 'pie', cats: ['A', 'B'], data: [1, 2] }, { type: 'graph', kind: 'bar', cats: ['A', 'B'], data: [1] }, { type: 'graph', kind: 'bar', cats: ['A', 'B'], data: [3, 4], scale: 2 },
     { type: 'graph', kind: 'bar', cats: ['A', 'B'], data: [3, 4], scale: 3 }, { type: 'graph', kind: 'bar', cats: ['A', 'B'], data: [9, 4], max: 8 }, { type: 'graph', kind: 'bar', cats: ['A', 'B'], data: [1, 2], max: 20 },
     { type: 'graph', kind: 'picture', cats: ['A', 'B'], data: [1, 2] }, { type: 'graph', kind: 'line', cats: ['1', '2'], raw: ['1', '3', '2'] }, { type: 'graph', kind: 'bar', cats: ['A', 'A'], data: [1, 2] },
     { type: 'graph', kind: 'bar', cats: ['A', 'B'], data: [0, 0] }, { type: 'graph', kind: 'bar', cats: ['A', 'B'], data: [1, 2], show: [0] }, { type: 'graph', kind: 'bar', cats: ['A', 'B'], data: [1, 2], tell: { C: 'x' } },
     { type: 'graph', kind: 'bar', cats: ['A', 'B'], data: [1, 2], source: 'list' }, { type: 'graph', kind: 'line', cats: ['1/2', '1/4', '3/4'], data: [1, 2, 1] },
     { type: 'graph', kind: 'line', cats: ['1', '2', '4'], data: [1, 2, 1] }, { type: 'graph', kind: 'bar', cats: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'], data: [1, 2, 3, 4, 5] },
     { type: 'graph', kind: 'bar', cats: ['A', 'B'], data: [2, 4], scale: '2' }, { type: 'graph', kind: 'line', cats: ['1', '2'], data: [1, 2], scale: 2 }].forEach(d => { if (!OBK.err(d, 'B23')) out.bad.push('graph: bad data was not refused (' + JSON.stringify(d) + ')'); });
    { const g = { type: 'graph', kind: 'bar', cats: ['A', 'B', 'C'], data: [2, 3, 1], tell: { B: 'B has three.' } }, u = OBK.init(g);
      OBK.tap(g, u, 'cell', '0-2'); OBK.tap(g, u, 'cell', '1-2'); OBK.tap(g, u, 'cell', '2-1'); const j = OBK.judge(g, u);
      if (j.ok || !/^Look again: B has three/.test(j.msg) || u.at[0] !== 2 || !u.wrong[1] || u.wrong[0]) out.bad.push('graph: a wrong column did not shake alone with its tell line (' + JSON.stringify(j) + ')');
      OBK.tap(g, u, 'cell', '1-3'); if (!OBK.judge(g, u).ok) out.bad.push('graph: the right graph was not accepted');
      OBK.tap(g, u, 'cell', '2-1'); if (u.at[2] !== 0) out.bad.push('graph: tapping the top of a column did not lower it'); }
    { const f5 = { type: 'graph', kind: 'bar', cats: ['A', 'B', 'C'], data: [15, 25, 10], scale: 5 }, v5 = OBK.view(f5, OBK.init(f5), {});
      if (OBK.err(f5, 'B23') || !/<i>25<\/i>/.test(v5) || !/<i>5<\/i>/.test(v5) || /<i>30<\/i>/.test(v5)) out.bad.push('graph: a scale-5 bar axis is not 0 to 25 by fives');
      const f8 = { type: 'graph', kind: 'line', cats: ['8/8', '9/8', '10/8', '11/8'], data: [1, 2, 1, 1] }; if (OBK.err(f8, 'B23')) out.bad.push('graph: a 10/8 line plot was refused: ' + OBK.err(f8, 'B23'));
      if (!OBK.err({ type: 'graph', kind: 'line', cats: ['2', '21/2', '3'], data: [1, 1, 1] }, 'B23')) out.bad.push('graph: marks 2, 21/2, 3 were accepted (21/2 is not 2 1/2)');
      { const two = { type: 'graph', kind: 'bar', cats: ['A', 'B', 'C'], data: [2, 3, 1] }, t2 = OBK.init(two); OBK.tap(two, t2, 'cell', '0-3'); OBK.tap(two, t2, 'cell', '1-2'); OBK.tap(two, t2, 'cell', '2-1'); const r2 = OBK.judge(two, t2);
        if (!/^2 bars are off/.test(r2.msg)) out.bad.push('graph: two wrong bars were not both named (' + r2.msg + ')'); OBK.tap(two, t2, 'cell', '0-2'); if (!t2.wrong[1] || t2.wrong[0]) out.bad.push('graph: fixing one bar cleared the mark on the other'); }
      { const ln = { type: 'graph', kind: 'line', cats: ['1', '2'], raw: ['1', '2', '2'] }, ls = OBK.init(ln); OBK.tap(ln, ls, 'raw', 1); if (!ls.crossed[1] || !/ckg-m off/.test(OBK.view(ln, ls, {}))) out.bad.push('graph: a measurement could not be crossed off'); }
      const fr = { type: 'graph', kind: 'line', cats: ['1/4', '1/2', '3/4', '1'], raw: ['1/4', '1/2', '1/2', '1'] }; if (OBK.err(fr, 'B23')) out.bad.push('graph: a fraction line plot in order was refused: ' + OBK.err(fr, 'B23'));
      const z = { type: 'graph', kind: 'bar', cats: ['A', 'B'], data: [0, 2] }, zs = OBK.init(z); OBK.tap(z, zs, 'cell', '0-1'); OBK.tap(z, zs, 'cell', '1-2'); const zj = OBK.judge(z, zs); zs.misses = 1;
      if (zj.ok || !/all the way down/.test(zj.msg) || !/obk-pulse[^>]*data-k="0-1"|data-k="0-1"[^>]*obk-pulse/.test(OBK.view(z, zs, {})) && !/class="[^"]*obk-pulse[^"]*" data-obk="cell" data-k="0-1"/.test(OBK.view(z, zs, {}))) out.bad.push('graph: an empty column that is wrong gets no glow or no "take it down" line');
      const ld = { type: 'graph', kind: 'line', cats: ['1', '2'], data: [1, 2] }; if (OBK.err(ld, 'B23')) out.bad.push('graph: a line plot with data and no source was refused: ' + OBK.err(ld, 'B23')); }
    ['bar', 'picture', 'line'].forEach(kd => { const m = kd === 'line' ? { type: 'graph', kind: 'line', cats: ['1', '2', '3'], raw: ['1', '2', '2', '3'] } : { type: 'graph', kind: kd, cats: ['A', 'B'], data: [2, 4], scale: 2, pic: '🍎' };
      if (!(window.OB && OB.model && /ckg-c/.test(OB.model(m)))) out.bad.push('graph: the ' + kd + ' picture did not draw on a learn card'); });
    if (!(window.OB && OB.model) || !/cko-chain/.test(OB.model({ type: 'organizer', shape: 'chain', cards: ['The heater broke.', 'The shul got cold.'] }))) out.bad.push('organizer: a learn card m:{type:organizer} did not draw in the lesson player');
    if (!(window.TLCORE && TLCORE.orgModel && /cko-slot/.test(TLCORE.orgModel({ type: 'organizer', shape: 'web', center: 'Frogs live two lives', cards: ['in water', 'on land'] })))) out.bad.push('organizer: the learn-card picture (m:{type:organizer}) did not draw');
    /* the number line (KIT-WISHLIST line 21): bad data refused and named; no answer printed; marks found exactly; each miss teaches */
    [{ type: 'numberline', from: 0, to: 1, step: '1/4' }, { type: 'numberline', from: 0, to: 1, step: '1/4', pts: ['1/3'] }, { type: 'numberline', from: 0, to: 1, step: '1/4', pts: ['1'] },
     { type: 'numberline', from: 0, to: 1, step: '1/4', pts: ['5/4'] }, { type: 'numberline', from: 0, to: 2, step: '1/4', pts: ['1'] }, { type: 'numberline', from: 0, to: 1, step: '1/4', pts: ['1/2'], show: ['1/2'] },
     { type: 'numberline', from: 0, to: 1, step: '0.01', pts: ['0.5'] }, { type: 'numberline', from: 1, to: 0, step: '1/4', pts: ['1/2'] }, { type: 'numberline', from: 0, to: 1, step: '1/4', d: 4, pts: ['1/2'] },
     { type: 'numberline', from: 0, to: 1, step: 'half', pts: ['1/2'] }, { type: 'numberline', from: 0, to: 1, step: '1/4', pts: ['1/4', '2/8'] }, { type: 'numberline', from: 0, to: 1, step: '0.1', pts: ['0.3'], cut: true },
     { type: 'numberline', from: 0, to: 1, step: '1/4', pts: ['1/4'], then: 'compare' }, { type: 'numberline', from: 0, to: 1, step: '1/4', pts: ['1/4', '3/4'], then: 'round' }, { type: 'numberline', from: 0, to: 1, step: '1/4', pts: ['1/4'], then: 'order' },
     { type: 'numberline', from: 0, to: 1, step: '1/4', pts: ['1/4'], names: ['A', 'B'] }, { type: 'numberline', from: 0, to: 1, step: '1/4', pts: ['1/4', '2/4', '3/4', '1/2'] }, { type: 'numberline', from: 0, to: 1, step: '0.3', pts: ['0.3'] },
     { type: 'numberline', from: 0, to: 1, step: '1/4', pts: ['abc'] }, { type: 'numberline', from: 0, to: 1, step: '1/4', pts: ['1/4'], show: ['1/3'] },
     { type: 'numberline', from: 0, to: 1, step: '1/16', pts: ['3/16'], cut: true }, { type: 'numberline', from: 0, to: 1, step: '1/4', pts: ['1/2'], cut: true }, { type: 'numberline', from: 0, to: 2, d: 4, pts: ['1 1/2'], cut: true },
     { type: 'numberline', from: 0, to: 1, step: '0.05', pts: ['0.35'], show: ['0.05', '0.1'] }, { type: 'numberline', from: 0, to: 1, step: '0.1', pts: ['0.3', '0.30'] },
     { type: 'numberline', from: 243, to: 253, step: 1, pts: [248], then: 'round' }, { type: 'numberline', from: 0, to: 2, step: '0.2', pts: ['1.2'], then: 'round' }, { type: 'numberline', from: 0, to: 2000000, step: 200000, pts: [400000] },
     { type: 'numberline', from: 0, to: 1, step: '2/4', pts: ['1/2'] }, { type: 'numberline', from: 0, to: 3, step: '3/4', pts: ['3/2'] }, { type: 'numberline', from: -1, to: 1, step: '0.5', pts: ['0.5'] }].forEach(d => { if (!OBK.err(d, 'B23')) out.bad.push('numberline: bad data was not refused (' + JSON.stringify(d) + ')'); });
    { const N = OBK.types.numberline, d = { type: 'numberline', from: 0, to: 2, d: 4, pts: ['1 3/4', '3/4'], cut: true };
      if (OBK.err(d, 'B23')) out.bad.push('numberline: a fair mixed-number line was refused (' + OBK.err(d, 'B23') + ')');
      if (N.goal(d).join() !== '7,3') out.bad.push('numberline: 1 3/4 and 3/4 on fourths from 0 to 2 must be marks 7 and 3 (got ' + N.goal(d).join() + ')');
      const dec = { type: 'numberline', from: '0', to: '1', step: '0.05', pts: ['0.75', '0.4'], then: 'compare' }; if (N.goal(dec).join() !== '15,8' || N.cmp(dec) !== 'gt') out.bad.push('numberline: 0.75 and 0.4 by 0.05 must be marks 15 and 8, and 0.75 > 0.4');
      const big = { type: 'numberline', from: 240, to: 250, step: 1, pts: [245], then: 'round' }; if (N.goal(big)[0] !== 5 || N.rnd(big) !== 1) out.bad.push('numberline: 245 is exactly halfway and must round up to 250');
      if (N.rnd({ type: 'numberline', from: 240, to: 250, step: 1, pts: [243], then: 'round' }) !== 0) out.bad.push('numberline: 243 must round down to 240');
      const s = OBK.init(d), v0 = OBK.view(d, s, {}); if (s.phase !== 'cut' || !/data-obk="cut"/.test(v0)) out.bad.push('numberline: cut:true did not start with the cut buttons');
      if (!/ckn-chip/.test(v0)) out.bad.push('numberline: the points to cut for are not shown while he cuts');
      { const pv = OBK.view(dec, OBK.init(dec), {}), svg = (pv.match(/<svg[\s\S]*<\/svg>/) || [''])[0], txt = (svg.match(/>[^<]+<\/text>/g) || []).map(x => x.slice(1, -7));
        if (!/ckn-chip/.test(pv) || txt.indexOf('0') < 0 || txt.indexOf('1') < 0 || txt.some(x => x === '0.75' || x === '0.4')) out.bad.push('numberline: before he places them, the line must print its ends and never the points (' + txt.join(' ') + ')'); }
      { const td = { type: 'numberline', from: 0, to: 1, step: '0.1', pts: ['8/10'] }, tds = OBK.init(td); tds.at = [7]; if (/Change 8\/10/.test(OBK.judge(td, tds).msg || '')) out.bad.push('numberline: 8/10 on a line of tenths is already tenths: it must not say "change it"'); }
      { const wl = OBK.view({ type: 'numberline', from: 0, to: 2, step: '0.1', pts: ['1.3'] }, OBK.init({ type: 'numberline', from: 0, to: 2, step: '0.1', pts: ['1.3'] }), {}); if (!/>1<\/text>/.test(wl)) out.bad.push('numberline: a decimal line from 0 to 2 must print the whole number 1 as an anchor'); }
      if (/Each part is 1\/4/.test(OBK.how({ type: 'numberline', from: 0, to: 1, d: 4, pts: ['3/4'], cut: true }))) out.bad.push('numberline: the How to do it gives away the cut');
      { const fd = { type: 'numberline', from: 0, to: 1, step: '0.1', pts: ['80/100'] }, fds = OBK.init(fd); fds.at = [7]; if (!/Change 80\/100 to tenths first/.test(OBK.judge(fd, fds).msg || '')) out.bad.push('numberline: a fraction on a decimal line must say to change it to tenths first'); }
      { const ft = { type: 'numberline', from: '0.05', to: '1.05', step: '0.1', pts: ['0.35'] }, fs = OBK.init(ft); fs.at = [2]; const jf = OBK.judge(ft, fs); if (!/0\.15, 0\.25, 0\.35/.test(jf.msg || '')) out.bad.push('numberline: counting from 0.05 by 0.1 must say 0.15, 0.25, 0.35 (' + jf.msg + ')'); }
      { const eq = { type: 'numberline', from: 0, to: 1, step: '0.1', pts: ['0.3', '0.30'], then: 'compare' }; if (OBK.err(eq, 'B23') || N.cmp(eq) !== 'eq') out.bad.push('numberline: 0.3 and 0.30 must be a fair compare whose answer is ='); }
      if (!/Count the parts from 0\. 1 3\/4 is 1 whole and 3 more parts\./.test(OBK.how(d)) || /top number tells how many parts to count from 0/.test(OBK.how(d))) out.bad.push('numberline: the How to do it for a mixed number must say count the parts (' + OBK.how(d) + ')');
      OBK.tap(d, s, 'cut', 1); const j1 = OBK.judge(d, s); if (j1.ok || !j1.soft || !/cut more parts/.test(j1.msg)) out.bad.push('numberline: too few parts did not say "cut more parts" softly (a cut slip must not use up his placing tries) (' + j1.msg + ')');
      OBK.tap(d, s, 'cut', 1); OBK.tap(d, s, 'cut', 1); const j2 = OBK.judge(d, s); if (!j2.soft || s.phase !== 'place') out.bad.push('numberline: the right cut did not move on to placing');
      if (OBK.ready(d, s)) out.bad.push('numberline: Check is on before every point is placed');
      OBK.tap(d, s, 'at', '7'); if (s.at[0] !== 7 || s.sel !== 1) out.bad.push('numberline: a tap on the line did not place the point and pick the next one');
      OBK.tap(d, s, 'mv', 1); OBK.tap(d, s, 'mv', 1); OBK.tap(d, s, 'mv', 1); OBK.tap(d, s, 'mv', 1); const j3 = OBK.judge(d, s);
      if (j3.ok || !/3\/4 is too far right/.test(j3.msg) || !s.bad[1] || s.bad[0]) out.bad.push('numberline: 3/4 on mark 4 did not say "too far right" for that point only (' + j3.msg + ')');
      OBK.tap(d, s, 'mv', -1); if (!OBK.judge(d, s).ok) out.bad.push('numberline: both points on their marks were not accepted');
      OBK.tap(d, s, 'at', '0'); OBK.tap(d, s, 'at', '8'); if (s.at[1] !== 3) out.bad.push('numberline: a point could be put on an end of the line');
      const ds = OBK.init(dec); ds.at = [15, 8]; const jd = OBK.judge(dec, ds); if (!jd.soft || ds.phase !== 'then') out.bad.push('numberline: compare did not follow the right placing');
      if (OBK.tap(dec, ds, 'cmp', 'lt') !== 'bump' || !/further right is more/.test(ds.msg)) out.bad.push('numberline: the wrong sign did not teach "further right is more"');
      if (OBK.tap(dec, ds, 'cmp', 'gt') !== 'ok' || !/ckn-sent done[\s\S]*&gt;/.test(OBK.view(dec, ds, {}))) out.bad.push('numberline: the right sign was not accepted, or the finished sentence (0.75 > 0.4) did not show');
      { const fs2 = OBK.init(dec); fs2.over = true; fs2.ok = true; fs2.at = [15, 8]; const fv = OBK.view({ type: 'numberline', from: 0, to: 1, step: '0.05', pts: ['0.75', '0.4'] }, fs2, {}); if (/data-obk="(mv|pt|at)"|ckn-svg live/.test(fv)) out.bad.push('numberline: the finished screen still shows buttons that do nothing'); }
      { const rs = OBK.init(dec); OBK.solve(dec, rs); if (!/ckn-sent done/.test(OBK.view(dec, rs, {}))) out.bad.push('numberline: after the rescue the compare answer is not shown'); }
      const dw = OBK.init(dec); dw.at = [14, 8]; const jw = OBK.judge(dec, dw); if (!/Count from 0: 0\.05, 0\.1, 0\.15/.test(jw.msg || '')) out.bad.push('numberline: a decimal miss did not show how to count the spaces (' + jw.msg + ')');
      const bs = OBK.init(big); bs.at = [5]; OBK.judge(big, bs); if (OBK.tap(big, bs, 'rnd', 0) !== 'bump' || !/[Hh]alfway rounds up/.test(bs.msg)) out.bad.push('numberline: rounding 245 down did not teach "halfway rounds up"');
      if (!/^(Cut|Put) /.test(OBK.say(d)) || OBK.say(dec).split(/\s+/).length > 12) out.bad.push('numberline: the say line must start with an action word and have 12 words or fewer');
      const pic = TLCORE.nlModel({ type: 'numberline', from: 0, to: 1, d: 4, pts: ['3/4'] }); if (!/ckn-svg/.test(pic) || !/3<\/text>/.test(pic)) out.bad.push('numberline: the picture (m:{type:numberline}) did not draw 3/4 on the line');
      if (TLCORE.nlModel({ type: 'numberline', from: 0, to: 1, d: 4, pts: ['1/3'] })) out.bad.push('numberline: the picture drew a point that is not on a mark');
      if (!(window.OB && OB.model && /ckn-svg/.test(OB.model({ type: 'numberline', from: 0, to: 1, step: '0.1', pts: ['0.7'] })))) out.bad.push('numberline: the picture did not draw on a learn card'); }
    /* the clock (KIT-WISHLIST line 10): bad data refused and named; geared hands; each miss teaches; the elapsed counter */
    [{ type: 'clock', h: 0, m: 0 }, { type: 'clock', h: 3, m: 60 }, { type: 'clock', h: 3, m: 7 }, { type: 'clock', h: 3, m: 35, step: 15 }, { type: 'clock', h: 3, m: 0, step: 7 },
     { type: 'clock', h: 3, m: 0, add: 0 }, { type: 'clock', h: 3, m: 0, add: 720 }, { type: 'clock', h: 3, m: 0, add: 25, step: 15 }, { type: 'clock', h: 2.5, m: 0 }].forEach(d => { if (!OBK.err(d, 'B23')) out.bad.push('clock: bad data was not refused (' + JSON.stringify(d) + ')'); });
    { const C = OBK.types.clock, d = { type: 'clock', h: 7, m: 35 }, s = OBK.init(d); OBK.tap(d, s, 'mf'); OBK.tap(d, s, 'mf'); OBK.tap(d, s, 'mf'); const hd = C.hands(d, s);
      if (hd.min !== 90 || Math.abs(hd.hour - 7.5) > 1e-9) out.bad.push('clock: moving the long hand 15 minutes did not move the short hand 7.5 degrees (geared) ' + JSON.stringify(hd));
      OBK.tap(d, s, 'hf'); if (C.hands(d, s).min !== 90 || Math.abs(C.hands(d, s).hour - 37.5) > 1e-9) out.bad.push('clock: the hour arrow moved the long hand, or the short hand the wrong way');
      if (/7:35/.test(OBK.view(d, Object.assign(OBK.init(d), { t: 455, moved: true }), {}))) out.bad.push('clock: the answer is printed on the screen while he must find it');
      if (!/ckc-read/.test(OBK.view(d, s, { guided: true }))) out.bad.push('clock: no digital time in "Do it with me"');
      const msg = (dd, t) => (OBK.types.clock.judge(dd, Object.assign(OBK.init(dd), { t, moved: true })) || {}).msg || '';
      if (!/Swap them/.test(msg({ type: 'clock', h: 3, m: 0 }, 15))) out.bad.push('clock: swapped hands (12:15 for 3:00) did not say "Swap them" (' + msg({ type: 'clock', h: 3, m: 0 }, 15) + ')');
      [[{ type: 'clock', h: 7, m: 40 }, 455], [{ type: 'clock', h: 8, m: 45 }, 520], [{ type: 'clock', h: 12, m: 30 }, 180], [{ type: 'clock', h: 6, m: 0 }, 90]].forEach(([dd, t]) => { if (/Swap them/.test(msg(dd, t))) out.bad.push('clock: "Swap them" said when the hands are not swapped (' + dd.h + ':' + dd.m + ' with his clock at ' + t + ' minutes)'); });
      if (/count by 5s/.test(msg({ type: 'clock', h: 7, m: 30 }, 420))) out.bad.push('clock: a half-hour clock must not say "count by 5s"');
      { const cm = TLCORE.clockModel({ type: 'clock', h: 7, m: 45 }); if (!/ckc-still/.test(cm) || !/between 7 and 8/.test(cm)) out.bad.push('clock: the still clock picture (m:{type:clock}) did not draw 7:45 with the short hand between 7 and 8');
        if (TLCORE.clockModel({ type: 'clock', h: 13, m: 0 })) out.bad.push('clock: the still clock picture drew bad data');
        if (!/ckc-sm/.test(OBK.pic('clock:7:45'))) out.bad.push('clock: pic "clock:7:45" (a still clock on a card) did not draw a clock');
        if (!/^Show /.test(OBK.say({ type: 'clock', h: 2, m: 15, add: 45 }))) out.bad.push('clock: the elapsed say line must start with an action word'); }
      { const ce = { type: 'clock', h: 9, m: 5, add: 45 }; if (!/Count the minutes/.test(OBK.types.clock.how(ce)) || /next hour/.test(OBK.types.clock.how(ce))) out.bad.push('clock: the elapsed "How to do it" must not send him to the next hour first'); }
      if (!/just before 3\. It is still the 2 o.clock hour/.test(msg({ type: 'clock', h: 2, m: 50 }, 230))) out.bad.push('clock: 3:50 for 2:50 did not get the next-hour message (' + msg({ type: 'clock', h: 2, m: 50 }, 230) + ')');
      if (!/hour is right/.test(msg({ type: 'clock', h: 2, m: 50 }, 160))) out.bad.push('clock: right hour, wrong minutes did not say the hour is right');
      if (!/long hand is right/.test(msg({ type: 'clock', h: 2, m: 50 }, 350))) out.bad.push('clock: right minutes, wrong hour did not say the long hand is right');
      const e = { type: 'clock', h: 2, m: 15, add: 45 }, es = OBK.init(e); OBK.tap(e, es, 'mf'); OBK.tap(e, es, 'mf');
      if (!/\+30 minutes/.test(OBK.view(e, es, {})) || !/ckc-arc/.test(OBK.view(e, es, {}))) out.bad.push('clock: elapsed shows no +30 minutes counter or no shaded arc');
      const ej = OBK.judge(e, es); if (ej.ok || !/30 minutes.*15 minutes more/.test(ej.msg)) out.bad.push('clock: an elapsed miss did not say how far he went and how far to go (' + ej.msg + ')');
      OBK.tap(e, es, 'drag', '45'); if (!OBK.judge(e, es).ok) out.bad.push('clock: a drag to 45 minutes later was not accepted'); }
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
      { const f4 = OBK.init(kite); f4.text = 'Shimon got his kite back from his brother.'; for (let i = 0; i < 4; i++) W.judge(kite, f4); f4.over = true;
        const v = W.view(kite, f4, {}); if (/Another good way/.test(v) || /cka-out lit[^>]*>[^<]*<b class="cka-wrt">Your/.test(v)) out.bad.push('write: after a 4th miss his words must not look right (no green box, no "Another good way")'); }
      { /* order:[...] (KIT-WISHLIST line 20): a retell's start, middle, end and lesson must come in that order; a lesson word in the middle does not count */
        const rt = { type: 'write', what: 'retell', q: 'Write the retell.', min: 10, max: 40, order: [0, 1, 2, 3], model: 'First Shalom got a puzzle. Then nothing fit, and he wanted to give up. At the end Tuvia helped, and they finished it. Keep trying.',
          keys: [{ w: ['puzzle'], tip: 'Look again: what did Shalom get?' }, { neg: false, w: ['nothing fit', 'stuck', 'give up', 'hard'], tip: 'Look again: what went wrong in the middle?' },
            { w: ['tuvia', 'finished', 'together'], tip: 'Look again: how did it end?' }, { neg: false, w: ['keep trying', 'try again', 'never give up', 'ask for help'], tip: 'Look again: end with the lesson.' }] };
        if (OBK.err(rt, 'B23')) out.bad.push('write order: good data was refused (' + OBK.err(rt, 'B23') + ')');
        ['First Shalom got a puzzle. Then nothing fit and he was stuck. At the end Tuvia helped and they finished it. Keep trying.', 'Shalom got a big puzzle. It was hard and he wanted to give up. Tuvia helped, and they finished it together. Never give up.',
          'Shalom was stuck on a big puzzle. His cousin Tuvia helped him. They finished it. Always ask for help.', 'Shalom had a hard puzzle. Tuvia helped him, and they finished it. Never give up.']
          .forEach(t => { const r = judge(rt, t); if (!r.ok) out.bad.push('write order: a fair retell in order was refused: "' + t + '" (' + r.msg + ')'); });
        { const r = judge(rt, 'Keep trying. At the end Tuvia helped and they finished it. Then nothing fit. First Shalom got a puzzle.'); if (r.ok || !/order/.test(r.msg || '')) out.bad.push('write order: a retell told backwards must be sent back to tell it in order (got "' + r.msg + '")'); }
        { const r = judge(rt, 'Shalom got a puzzle and nothing fit, so he would try again. Tuvia helped and they finished it.'); if (r.ok || !/lesson/.test(r.msg || '')) out.bad.push('write order: "try again" in the middle must not count as the lesson at the end (got "' + r.msg + '")'); }
        [{ order: [0] }, { order: [0, 0] }, { order: [0, 9] }, { order: 'x' }].forEach(o => { if (!OBK.err(Object.assign({}, rt, o), 'B23')) out.bad.push('write order: bad order data was not refused: ' + JSON.stringify(o)); });
        { const r = judge(Object.assign({}, rt, { need: 3, model: 'First Shalom got a puzzle. Then nothing fit. At the end Tuvia helped, and they finished it.' }), 'First Shalom got a puzzle. At the end Tuvia helped and they finished it. Keep trying.'); if (!r.ok) out.bad.push('write order: a key that need lets him leave out must not be asked for "in order" (' + r.msg + ')'); }
        { const li = { type: 'write', what: 'sentence', q: 'Write it.', keys: [['puzzle']], min: 4, max: 10, model: 'Tuvia helped Shalom finish the puzzle.' };
          if (judge(li, 'Tuvia helping finish puzzle').ok) out.bad.push('write: a bare word list with an -ing word was offered the finish');
          const ls = { type: 'write', what: 'lesson', q: 'What is the lesson?', keys: [['keep', 'never', 'always']], min: 3, max: 10, model: 'Always keep trying hard.' };
          if (OBK.err(ls, 'B23') || !judge(ls, 'Keep trying, never quitting.').ok) out.bad.push('write: a fair lesson like "Always keep trying hard." must be a sentence'); } }
      { /* a starter's own words (two "the") must not count against his answer (found in READ.LIT.L05.01, 2026-11-30) */
        const st = { type: 'write', q: 'Finish it.', start: 'Chananya wanted the waterfall, but Abba missed the exit. So', keys: [['map']], min: 4, max: 20, model: 'Chananya wanted the waterfall, but Abba missed the exit. So he read the map. They got to the waterfall.' };
        if (OBK.err(st, 'E45')) out.bad.push('write: the starter\'s "the" words counted against his own answer (' + OBK.err(st, 'E45') + ')'); }
      { /* quote check (KIT-WISHLIST line 27): marks around only the spoken words, the end mark inside, a speaker tag outside */
        const qd = { type: 'write', what: 'sentence', q: 'Write what Tzvi whispers.', keys: [['duck']], min: 4, max: 15, quote: true, model: '“Look at the duck!” Tzvi whispered.' };
        if (OBK.err(qd, 'B23')) out.bad.push('write quote: good data was refused (' + OBK.err(qd, 'B23') + ')');
        if (!OBK.err(Object.assign({}, qd, { model: 'Tzvi whispered look at the duck.' }), 'B23')) out.bad.push('write quote: a model with no quotation marks was not refused');
        ['“Look at the duck!” Tzvi whispered.', 'Tzvi whispered, "Look at the duck!"', '"Look at the duck," Tzvi whispered to Abba.', '“Is that a duck?” asked Tzvi.'].forEach(x => { if (!judge(qd, x).ok) out.bad.push('write quote: a right line of dialogue was refused: ' + x + ' (' + judge(qd, x).msg + ')'); });
        [['Tzvi said look at the duck.', /Put quotation marks/], ['“Look at the duck, said Tzvi.”', /only the spoken words/], ['"Look at the duck", Tzvi whispered.', /comma goes inside/], ['"Look at the duck" Tzvi whispered.', /end the spoken words/],
         ['"Look at the duck! Tzvi whispered.', /in pairs/], ['"Look at the duck!" he wanted to see it.', /Add who said it/]].forEach(([x, re]) => { const r = judge(qd, x); if (r.ok || !re.test(r.msg || '')) out.bad.push('write quote: "' + x + '" must get the tip ' + re + ', got "' + r.msg + '"'); });
        ['“Look,” whispered Tzvi, “a duck!”', 'Abba said, “Sit down.” Tzvi whispered, “Look at the duck!”', '“Shh, look at the duck!” Tzvi whispered.', '“Look at the duck!” Tzvi whisperd.', '“Look at the duck!” Tzvi muttered.', '“I said look at the duck!” Tzvi whispered.'].forEach(x => { if (!judge(qd, x).ok) out.bad.push('write quote: a right line was refused: ' + x + ' (' + judge(qd, x).msg + ')'); });
        [['Tzvi whispered “Look at the duck!”', /comma after who/], ['Tzvi whispered that "the duck is here."', /exact words/], ['“Look at the duck.” Tzvi whispered.', /comma, not a period/], ['Tzvi whispered, "Look at the duck!".', /extra/], ['Tzvi whispered, "Look at the duck,"', /period, ! or \?/],
         ['“Look at the duck, said Tzvi.” Abba said.', /only the spoken words/], ["Tzvi whispered, 'Look at the duck!'", /double/]].forEach(([x, re]) => { const r = judge(qd, x); if (r.ok || !re.test(r.msg || '')) out.bad.push('write quote: "' + x + '" must get the tip ' + re + ', got "' + r.msg + '"'); });
        const plain = Object.assign({}, qd, { quote: false, model: 'Tzvi whispered that he saw a duck.' }); if (!judge(plain, 'Tzvi whispered that he saw a duck.').ok) out.bad.push('write quote: without quote:true no marks are needed'); }
      { /* missing-word trap (KIT-WISHLIST line 20): {adj:true} matches only words that touch, so "went to shul" is fine and "went shul" gets a soft note */
        const mw = { type: 'write', what: 'sentence', q: 'Where did you go?', keys: [['shul']], min: 3, max: 12, model: 'I went to shul with Abba.', traps: [{ adj: true, w: ['went shul'] }] };
        if (OBK.err(mw, 'B23')) out.bad.push('write missing-word: good data was refused (' + OBK.err(mw, 'B23') + ')');
        if (!judge(mw, 'I went to shul with Abba.').ok || !judge(mw, 'We all went into shul together.').ok) out.bad.push('write missing-word: a sentence with the small word was refused');
        { const s = OBK.init(mw); s.text = 'I went shul with Abba.'; const r = W.judge(mw, s) || {}; if (s.selfOk || !r.soft || !/small word/.test(r.msg || '') || s.misses) out.bad.push('write missing-word: "went shul" must get a soft "is a small word missing?" note, not a try (got ' + JSON.stringify(r) + ')'); }
        if (!OBK.err(Object.assign({}, mw, { traps: [{ adj: true, w: ['shul'] }] }), 'B23')) out.bad.push('write missing-word: a one-word missing-word trap was not refused');
        { const s = OBK.init(mw); s.text = 'I went shul with Abba.'; const r = W.judge(mw, s) || {}; if (!/went shul/.test(r.msg || '')) out.bad.push('write missing-word: the note must name the spot ("went shul"), got "' + r.msg + '"'); }
        ['We went. Shul was full, and we sat with Abba.', 'I went: shul, then home with Abba.', 'I went — shul was near — with Abba.'].forEach(t => { const s = OBK.init(mw); s.text = t; const r = W.judge(mw, s) || {}; if (/small word/.test(r.msg || '')) out.bad.push('write missing-word: words split by . : or a dash are not a missing word: "' + t + '"'); }); }
      ['kite stuck tree brother got it down the a', 'kite stuck they got it down a a'].forEach(t => { if (judge(kite, t).ok) out.bad.push('write: a word list padded with small words was offered the finish: "' + t + '"'); });
      ["Shimon's kite got stuck in a tree, and his brother helped him get it. It flew again."].forEach(t => { const r = judge(kite, t); if (!r.ok) out.bad.push('write: a word repeated across a full stop ("it. It") is not an extra word, but this fair answer was refused: "' + t + '" (' + r.msg + ')'); });
      { const c = OBK.init(kite); c.text = 'Shimon got his kite back from his brother.'; W.judge(kite, c); W.judge(kite, c); c.text = kite.model; const r1 = W.judge(kite, c), r2 = W.judge(kite, c);
        if (r2.ok === false || !c.selfOk || c.misses !== 3) out.bad.push('write: a word-for-word copy, twice, must never fail him: he may finish, and it counts one try');
        const nc = OBK.init(kite); nc.text = 'Shimon got his kite back from his brother.'; W.judge(kite, nc); W.judge(kite, nc); nc.text = "Shimon's kite got stuck in a tree, and Yehuda helped get it down."; const n1 = W.judge(kite, nc);
        if (/word for word/.test(n1.msg || '') || !nc.selfOk) out.bad.push('write: a near copy in his own words was called a copy');
        const q = OBK.init(kite); q.text = kite.model; W.judge(kite, q); if (!/data-obk="hearq"/.test(W.view(kite, q, {}))) out.bad.push('write: the compare question needs its read-aloud button'); }
      { const o = OBK.init(kite); o.text = "Shimon's kite got stuck in a tree and his brother helped him get it down."; W.judge(kite, o); W.tap(kite, o, 'self', '0'); const r1 = W.judge(kite, o), r2 = W.judge(kite, o);
        if (r1.ok === false || r2.ok === false || /word for word|your way/i.test((r1.msg || '') + (r2.msg || '')) || !o.selfOk) out.bad.push('write: his own words, checked again after "Let me fix mine", were called a copy'); }
      { const k = OBK.init(kite); k.text = 'kite stuck'; for (let i = 0; i < 3; i++) W.judge(kite, k); if (!k.compare) out.bad.push('write: after 3 soft notes he must see one good way as help'); }
      { const h = OBK.init(kite); h.text = 'קייט נתקע בעץ'; const r = W.judge(kite, h); if (!/English/.test(r.msg || '')) out.bad.push('write: a Hebrew answer must be asked for in English'); }
      const g2 = { type: 'write', q: 'Write about cats.', keys: [['cat']], min: 3, max: 8, caps: true, model: 'Cats chase mice.' };
      ['Cats chase mice.', 'Cats purr softly.'].forEach(t => { if (!judge(g2, t).ok) out.bad.push('write: a short real sentence was refused: "' + t + '"'); });
      if (!judge(g2, 'cats chase mice.').soft) out.bad.push('write: a missing capital must be a soft note, not a miss'); 
      { /* write math mode (KIT-WISHLIST 24): math steps the way boys write them pass; the number must still be right */
        const mm = { type: 'write', mode: 'math', q: 'How many minutes is 3 hours and 20 minutes?', keys: [{ w: ['200'], tip: 'An hour is 60 minutes. Count 3 hours, then add 20.' }], max: 20, model: '3 x 60 is 180, plus 20 is 200 minutes.' };
        if (OBK.err(mm, 'E45')) out.bad.push('write math: good data was refused (' + OBK.err(mm, 'E45') + ')');
        if (!OBK.err(Object.assign({}, mm, { mode: 'maths' }), 'E45')) out.bad.push('write math: a bad mode was not refused');
        ['3 x 60 is 180 plus 20 is 200 minutes', '3 x 60 = 180, 180 + 20 = 200', '200', '200 minutes', '200min', '60 60 60 is 180 and 20 more is 200'].forEach(t => { const r = judge(mm, t); if (!r.ok) out.bad.push('write math: fair math steps were refused: "' + t + '" (' + r.msg + ')'); });
        ['180', '320 minutes', '3 x 60 = 180'].forEach(t => { if (judge(mm, t).ok) out.bad.push('write math: a wrong answer was offered the finish: "' + t + '"'); });
        const ft = { type: 'write', mode: 'math', q: 'How wide is it?', keys: [{ w: ['6'], tip: 'Share the 12 feet between the two short sides.' }], model: '12 / 2 = 6 feet' };
        if (OBK.err(ft, 'E45') || !judge(ft, '6ft').ok || !judge(ft, '12 - 6 = 6 ft').ok) out.bad.push('write math: "6ft" must count as 6');
        if (judge(ft, '60ft').ok || judge(ft, '16 feet').ok) out.bad.push('write math: 60ft or 16 feet must not count as 6');
        const th = { type: 'write', mode: 'math', q: 'How many?', keys: [{ w: ['1000'], tip: 'Add them.' }], model: '600 + 400 = 1000' };
        if (!judge(th, '600 + 400 = 1,000').ok) out.bad.push('write math: 1,000 must count as 1000');
        if (judge(Object.assign({}, mm, { mode: undefined, min: 1 }), '3 x 60 = 180, 180 + 20 = 200').ok) out.bad.push('write math: without math mode the one-letter x still gets its note (the mode is what changes it)'); 
        ['it would be 200 minutes', 'it will be 200', 'almost 3 hours, so 200 minutes'].forEach(t => { if (!judge(mm, t).ok) out.bad.push('write math: would, will or almost must not cancel the number: "' + t + '"'); });
        { const r = judge(mm, '200 + 20 = 220'); if (r.ok || !/last = sign/.test(r.msg || '')) out.bad.push('write math: 200 + 20 = 220 (the right number in a wrong step) was offered the finish or not told to look after the last ='); }
        if (judge(mm, '3 x 60 = 180, 180 + 20 = 220').ok) out.bad.push('write math: a wrong final answer was offered the finish');
        if (!judge(mm, '3x60=180+20=200').ok) out.bad.push('write math: 3x60=180+20=200 (no spaces) must pass');
        if (!judge(ft, '30 - 18 = 12, 12 / 2 = 6').ok || judge(ft, '6 x 2 = 12 so 12 feet').ok) out.bad.push('write math: the number after the last = decides (6 passes, 12 does not)');
        [{ w: ['2.5'], tip: 'x' }, { w: ['1/2'], tip: 'x' }].forEach(k => { if (!/whole numbers/.test(OBK.err(Object.assign({}, mm, { keys: [k] }), 'E45') || '')) out.bad.push('write math: a decimal or fraction key must be refused by name'); }); } }
    /* write: the full-sentence note never holds back a real sentence (KIT-WISHLIST line 30) */
    { const W = OBK.types.write, op = { type: 'write', what: 'sentence', q: 'Write your opinion.', min: 4, max: 14, model: 'Every boy should learn to swim this year.' };
      const msg = t => { const s = OBK.init(op); s.text = t; const r = W.judge(op, s) || {}; return r.msg || ''; };
      ['It would bring fathers and sons closer together.', 'Every boy should take swimming lessons this year.', 'Zeidy always takes two big pieces.', 'Swimming keeps every boy safe near water.']
        .forEach(t => { if (/full sentence/.test(msg(t))) out.bad.push('write: a real sentence was told to be a full sentence: "' + t + '"'); });
      ['fathers sons closer together trip', 'boys swimming lessons summer pool'].forEach(t => { if (!/full sentence|list of words/.test(msg(t))) out.bad.push('write: a bare word list was not held back: "' + t + '"'); }); }
    /* longdiv: long division round by round (KIT-WISHLIST line 26) */
    { [{ type: 'longdiv' }, { type: 'longdiv', n: 5, d: 7 }, { type: 'longdiv', n: 100, d: 1 }, { type: 'longdiv', n: 100, d: 100 }, { type: 'longdiv', n: 123456, d: 3 }, { type: 'longdiv', n: 74.5, d: 3 }]
       .forEach(d => { if (!OBK.err(d, 'E45')) out.bad.push('longdiv: bad data was not refused (' + JSON.stringify(d) + ')'); });
      const Ld = OBK.types.longdiv, g = { type: 'longdiv', n: 612, d: 3 }; if (OBK.err(g, 'E45')) out.bad.push('longdiv: good data was refused');
      const Fg = Ld.fields(g); if (Fg.map(f => f.want).join(',') !== '2,6,0,down,0,0,1,down,4,12,0') out.bad.push('longdiv: 612 ÷ 3 must go 2,6,0 / 0,0,1 / 4,12,0 (a 0 on top when 1 cannot be shared), got ' + Fg.map(f => f.want).join(','));
      const type = (st, str) => { String(str).split('').forEach(k => Ld.tap(g, st, 'key', k)); Ld.tap(g, st, 'key', 'next'); };
      const gs = OBK.init(g); Ld.tap(g, gs, 'key', '1'); Ld.tap(g, gs, 'key', '2'); if (gs.typing !== '2') out.bad.push('longdiv: a top digit is one digit; a second press replaces it (typed 1 then 2, got ' + gs.typing + ')');
      Ld.tap(g, gs, 'key', 'del'); type(gs, 3); type(gs, 9); if (gs.at !== 0 || !/Too big: 9 is more than 6/.test(gs.note || '')) out.bad.push('longdiv: a product bigger than the number must be named at once and go back to the top digit (' + gs.note + ')');
      type(gs, 1); type(gs, 3); type(gs, 3); if (gs.at !== 0 || !/3 or more/.test(gs.note || '')) out.bad.push('longdiv: a difference of d or more must say another d fits (' + gs.note + ')');
      type(gs, 2); Ld.tap(g, gs, 'key', '1'); Ld.tap(g, gs, 'key', '2'); Ld.tap(g, gs, 'key', '3'); if (gs.typing !== '1') out.bad.push('longdiv: a product may not be longer than the number above it');
      Ld.tap(g, gs, 'key', 'del'); type(gs, 6); type(gs, 0); Ld.tap(g, gs, 'down');
      ['1', '0', '1'].forEach(x => type(gs, x)); Ld.tap(g, gs, 'down'); ['4', '12', '0'].forEach(x => type(gs, x));
      if (!Ld.ready(g, gs)) out.bad.push('longdiv: all parts filled must be ready to check');
      let j = Ld.judge(g, gs); if (j.ok || !/round 2/.test(j.msg) || !/does not fit/.test(j.msg) || gs.at !== 4) out.bad.push('longdiv: a missing 0 on top must say the divisor does not fit and clear from there (' + (j.msg || '') + ')');
      ['0', '0', '1'].forEach(x => type(gs, x)); Ld.tap(g, gs, 'down'); ['4', '11', '1'].forEach(x => type(gs, x));
      j = Ld.judge(g, gs); if (j.ok || !/round 3/.test(j.msg) || !/multiply/.test(j.msg) || /\b12\b/.test(j.msg)) out.bad.push('longdiv: a wrong product must say multiply, without the answer (' + (j.msg || '') + ')');
      ['12', '0'].forEach(x => type(gs, x)); if (!Ld.judge(g, gs).ok) out.bad.push('longdiv: the right long division must be accepted');
      if (!/612 ÷ 3 = 204/.test(Ld.view(g, Object.assign({}, gs, { ok: true }), {}))) out.bad.push('longdiv: the solved frame must show 612 ÷ 3 = 204');
      const sv = OBK.init({ type: 'longdiv', n: 1187, d: 8 }); type(sv, 1); Ld.tap({ type: 'longdiv', n: 1187, d: 8 }, sv, 'key', '8'); const vh = Ld.view({ type: 'longdiv', n: 1187, d: 8 }, sv, {}), row = (vh.match(/ckld-row ckld-p[^]*?<\/div>/) || [''])[0], cells = row.split('ckld-c').slice(1);
      if (!/ckld-g">−/.test(row) || cells.slice(0, 2).some(c => /−/.test(c))) out.bad.push('longdiv: the minus sign must stand left of the whole number (11 − 8), not inside it');
      const h8 = { type: 'longdiv', n: 1187, d: 8 }, T8 = (st, str) => { String(str).split('').forEach(k => Ld.tap(h8, st, 'key', k)); Ld.tap(h8, st, 'key', 'next'); };
      let hs = OBK.init(h8); T8(hs, 1); T8(hs, 12); if (hs.at !== 1 || hs.v[0] !== '1' || !/Check your product/.test(hs.note || '')) out.bad.push('longdiv: a product slip must keep the right top digit and stay on the product (' + hs.note + ')');
      hs = OBK.init(h8); T8(hs, 1); T8(hs, 8); T8(hs, 9); if (hs.at !== 2 || hs.v[0] !== '1' || !/Check your subtraction/.test(hs.note || '')) out.bad.push('longdiv: a subtraction slip must keep the top digit and stay on the difference (' + hs.note + ')');
      hs = OBK.init(h8); T8(hs, 1); T8(hs, 3); T8(hs, 8); if (hs.at !== 3 || /fits/.test(hs.note || '')) out.bad.push('longdiv: a wrong product with a matching difference must not blame the top digit (' + hs.note + ')');
      hs = OBK.init(h8); Ld.tap(h8, hs, 'key', '2'); Ld.tap(h8, hs, 'key', '1'); if (hs.typing !== '1') out.bad.push('longdiv: a second press on the top digit must replace it');
      const z = { type: 'longdiv', n: 7008, d: 7 }; if (Ld.fields(z).filter(f => f.k === 'q').map(f => f.want).join('') !== '1001') out.bad.push('longdiv: 7008 ÷ 7 must give top digits 1 0 0 1');
      const b = { type: 'longdiv', n: 157, d: 6 }, bs = OBK.init(b); if (Ld.fields(b)[0].want !== '2') out.bad.push('longdiv: 157 ÷ 6 starts with 15 (2 on top)');
      Ld.solve(b, bs); if (!Ld.judge(b, bs).ok || !/= 26 R1/.test(Ld.view(b, Object.assign(bs, { ok: true }), {}))) out.bad.push('longdiv: the shown answer must be right and read 26 R1');
      const ds = OBK.init(g); type(ds, '2'); Ld.tap(g, ds, 'key', '5'); Ld.tap(g, ds, 'key', 'del'); Ld.tap(g, ds, 'key', 'del'); Ld.tap(g, ds, 'key', 'del'); if (ds.at !== 0 || ds.typing !== '') out.bad.push('longdiv: rub out must step back to the top digit and clear it');
      if (/\b204\b/.test(Ld.how(g) + Ld.say(g))) out.bad.push('longdiv: the How or spoken line gives the answer'); }
    /* protractor: measure or draw an angle, reading from the right 0 (KIT-WISHLIST line 22) */
    { [{ type: 'protractor' }, { type: 'protractor', mode: 'look', angle: 60 }, { type: 'protractor', mode: 'measure', angle: 0 }, { type: 'protractor', mode: 'measure', angle: 180 }, { type: 'protractor', mode: 'measure', angle: 62 },
       { type: 'protractor', mode: 'measure', angle: 60, base: 'up' }, { type: 'protractor', mode: 'measure', angle: 60, start: 90 }, { type: 'protractor', mode: 'draw', angle: 90 }, { type: 'protractor', mode: 'draw', angle: 60, start: 3 }]
       .forEach(d => { if (!OBK.err(d, 'B23')) out.bad.push('protractor: bad data was not refused (' + JSON.stringify(d) + ')'); });
      const Pr = OBK.types.protractor, m = { type: 'protractor', mode: 'measure', angle: 60 }; if (OBK.err(m, 'B23')) out.bad.push('protractor: good data was refused');
      const ms = OBK.init(m); '120'.split('').forEach(k => Pr.tap(m, ms, 'key', k)); let j = Pr.judge(m, ms); if (j.ok || !/other row/.test(j.msg) || ms.typed) out.bad.push('protractor: reading the other scale (120 for 60) must be named and clear the box');
      '65'.split('').forEach(k => Pr.tap(m, ms, 'key', k)); j = Pr.judge(m, ms); if (j.ok || !/start at 0 on the flat/.test(j.msg)) out.bad.push('protractor: another wrong size must say where to start');
      '60'.split('').forEach(k => Pr.tap(m, ms, 'key', k)); if (!Pr.judge(m, ms).ok) out.bad.push('protractor: the right size must be accepted');
      const dr = { type: 'protractor', mode: 'draw', angle: 110, base: 'left' }, ds = OBK.init(dr); if (ds.ray !== 90) out.bad.push('protractor: draw starts at 90 by default');
      Pr.tap(dr, ds, 'turn', '-10'); Pr.tap(dr, ds, 'turn', '-10'); j = Pr.judge(dr, ds); if (j.ok || !/other row/.test(j.msg)) out.bad.push('protractor: drawing 70 for 110 must be named as the other scale');
      Pr.tap(dr, ds, 'turn', '10'); j = Pr.judge(dr, ds); if (j.ok || !/too small/.test(j.msg)) out.bad.push('protractor: a too-small draw must say so');
      Pr.tap(dr, ds, 'turn', '10'); Pr.tap(dr, ds, 'turn', '10'); Pr.tap(dr, ds, 'turn', '10'); if (!Pr.judge(dr, ds).ok) out.bad.push('protractor: the right draw must be accepted');
      const e = OBK.init(dr); e.ray = 170; Pr.tap(dr, e, 'turn', '10'); if (e.ray !== 170) out.bad.push('protractor: the ray must not turn past 175');
      if (!/ckpr-glow/.test(Pr.view(m, OBK.init(m), { hint: true }))) out.bad.push('protractor: after two misses the right 0 must glow');
      if (/\b60\b/.test(Pr.how(m) + Pr.say(m))) out.bad.push('protractor: the measure How or spoken line gives the answer');
      const sv = OBK.init(dr); Pr.solve(dr, sv); if (!Pr.judge(dr, sv).ok) out.bad.push('protractor: the shown answer must be right'); }

    /* polygon: draw a shape on a dot grid (KIT-WISHLIST line 16); real sides counted, crossing and straight lines named */
    { [{ type: 'polygon' }, { type: 'polygon', want: 2 }, { type: 'polygon', want: 9 }, { type: 'polygon', want: 'pentagon', cols: 3 }, { type: 'polygon', want: 'pentagon', cols: 8 },
       { type: 'polygon', want: 'pentagon', rows: 7 }, { type: 'polygon', want: 8, cols: 7, rows: 4 }, { type: 'polygon', want: 4.5 }].forEach(d => { if (!OBK.err(d, 'B23')) out.bad.push('polygon: bad data was not refused (' + JSON.stringify(d) + ')'); });
      const P = OBK.types.polygon, draw = (d, pts) => { const st = OBK.init(d); pts.concat([pts[0]]).forEach(p => P.tap(d, st, 'dot', p.join(','))); return st; };
      const pen = { type: 'polygon', want: 'pentagon' }; if (OBK.err(pen, 'B23')) out.bad.push('polygon: good data was refused');
      let st = draw(pen, [[2, 0], [4, 1], [4, 3], [0, 3], [0, 1]]); if (!st.closed || !P.judge(pen, st).ok) out.bad.push('polygon: a real pentagon must be accepted');
      st = draw(pen, [[0, 0], [2, 0], [4, 0], [4, 3], [0, 3]]); let j = P.judge(pen, st); if (j.ok || !/4 sides \(dots on one straight line make one side\)/.test(j.msg)) out.bad.push('polygon: dots on one straight line must count as one side (got "' + (j.msg || '') + '")');
      if (st.closed || st.v.length !== 5) out.bad.push('polygon: a miss must keep his drawing, reopened, so he can fix it');
      st = draw(pen, [[0, 0], [4, 3], [4, 0], [0, 3], [2, 4]]); j = P.judge(pen, st); if (j.ok || !/cross/.test(j.msg)) out.bad.push('polygon: sides that cross must be refused and named');
      const sq = { type: 'polygon', want: 'square' }; st = draw(sq, [[1, 1], [4, 1], [4, 3], [1, 3]]); j = P.judge(sq, st); if (j.ok || !/same length/.test(j.msg)) out.bad.push('polygon: a rectangle that is not a square must be refused for a square');
      st = draw(sq, [[0, 0], [3, 0], [4, 3], [1, 3]]); if (P.judge(sq, st).ok) out.bad.push('polygon: a slanted shape with no square corners passed as a square');
      st = draw(sq, [[2, 0], [4, 2], [2, 4], [0, 2]]); if (!P.judge(sq, st).ok) out.bad.push('polygon: a tilted square (equal sides, square corners) must be accepted');
      const re = { type: 'polygon', want: 'rectangle' }; st = draw(re, [[1, 1], [4, 1], [4, 3], [1, 3]]); if (!P.judge(re, st).ok) out.bad.push('polygon: a rectangle must be accepted');
      st = OBK.init(pen); P.tap(pen, st, 'dot', '1,1'); P.tap(pen, st, 'dot', '2,2'); P.tap(pen, st, 'dot', '2,2'); if (st.v.length !== 2 || !/already a corner/.test(st.msg || '')) out.bad.push('polygon: tapping a corner again must say so');
      P.tap(pen, st, 'back'); if (st.v.length !== 1) out.bad.push('polygon: Take back must remove the last corner');
      { const ln = draw(pen, [[0, 0], [1, 0], [2, 0]]), jl = P.judge(pen, ln); if (jl.ok || !/straight line, not a shape/.test(jl.msg)) out.bad.push('polygon: three dots in a line must be named as a line'); }
      { const q = OBK.init(pen); [[2, 0], [4, 1], [4, 3]].forEach(p => P.tap(pen, q, 'dot', p.join(','))); if (/\b3\b|corners: /i.test(P.view(pen, q, {}).replace(/<[^>]*>/g, ' ').replace(/dot \d+ across, \d+ down[^"]*/g, '')) || /\b5\b/.test(P.how(pen))) out.bad.push('polygon: the screen must not count the corners for him before Check, and the How line must not give the number'); }
      [3, 4, 5, 6, 7, 8, 'triangle', 'quadrilateral', 'pentagon', 'hexagon', 'square', 'rectangle'].forEach(w => { const d = { type: 'polygon', want: w, cols: 7, rows: 6 }, x = OBK.init(d); P.solve(d, x); if (!P.judge(d, x).ok) out.bad.push('polygon: the shown answer for ' + w + ' is not right'); });
      [3, 4, 5, 6, 'square', 'rectangle'].forEach(w => { const d = { type: 'polygon', want: w, cols: 4, rows: 4 }, x = OBK.init(d); P.solve(d, x); if (!P.judge(d, x).ok) out.bad.push('polygon: on the smallest grid, the shown answer for ' + w + ' is not right'); }); }
    /* ruler: slide to 0, type the length (KIT-WISHLIST line 15); bad data refused, each mistake named */
    { [{ type: 'ruler' }, { type: 'ruler', unit: 'mm', to: 8, from: 1, len: 3, name: 'x' }, { type: 'ruler', unit: 'in', to: 13, from: 1, len: 3, name: 'x' }, { type: 'ruler', unit: 'cm', to: 31, from: 1, len: 3, name: 'x' },
       { type: 'ruler', unit: 'in', to: 8, from: 1.5, len: 3, name: 'x' }, { type: 'ruler', unit: 'in', to: 8, from: 1, len: 0, name: 'x' }, { type: 'ruler', unit: 'in', to: 8, from: 1, len: 3 },
       { type: 'ruler', unit: 'in', to: 8, from: 1, len: 3, name: 'a very long name of a thing' }, { type: 'ruler', unit: 'in', to: 8, from: 1, len: 3, name: 'x', slide: 'no' }, { type: 'ruler', unit: 'in', to: 8, from: 0, len: 3, name: 'x', slide: false }, { type: 'ruler', unit: 'in', to: 8, from: 0, len: 3, name: 'x' }]
       .forEach(d => { if (!OBK.err(d, 'B23')) out.bad.push('ruler: bad data was not refused (' + JSON.stringify(d) + ')'); });
      const R = OBK.types.ruler, d = { type: 'ruler', unit: 'in', to: 8, from: 2, len: 5, name: 'crayon' }; if (OBK.err(d, 'B23')) out.bad.push('ruler: good data was refused (' + OBK.err(d, 'B23') + ')');
      const s = OBK.init(d); if (s.pos !== 2) out.bad.push('ruler: the thing must start where the data puts it');
      R.tap(d, s, 'key', '7'); let j = R.judge(d, s); if (j.ok || !/7 is where it ends. It starts at the 2/.test(j.msg)) out.bad.push('ruler: reading the end of a thing not at 0 must be named (got "' + (j.msg || '') + '")');
      if (s.typed) out.bad.push('ruler: a miss must clear the typed number');
      R.tap(d, s, 'key', '6'); j = R.judge(d, s); if (j.ok || !/spaces between the numbers, not the lines/.test(j.msg)) out.bad.push('ruler: one too many (counting lines) must be named');
      R.tap(d, s, 'mv', '-1'); R.tap(d, s, 'mv', '-1'); R.tap(d, s, 'mv', '-1'); if (s.pos !== 0) out.bad.push('ruler: ◀ must slide it to 0 and stop there');
      R.tap(d, s, 'mv', '1'); R.tap(d, s, 'mv', '1'); R.tap(d, s, 'mv', '1'); R.tap(d, s, 'mv', '1'); if (s.pos !== 3) out.bad.push('ruler: ▶ must stop where the thing reaches the end of the ruler');
      R.tap(d, s, 'key', '5'); if (!R.judge(d, s).ok) out.bad.push('ruler: the right length must be accepted wherever the thing lies');
      const c = Object.assign({}, d, { slide: false }), cs = OBK.init(c); R.tap(c, cs, 'mv', '-1'); if (cs.pos !== 2 || /data-obk="mv"/.test(R.view(c, cs, {}))) out.bad.push('ruler: slide:false must not slide');
      const h = OBK.init(d); if (!/obk-pulse/.test(R.view(d, h, { hint: true }))) out.bad.push('ruler: after 2 misses the slide button must glow');
      if (/\b5\b/.test(R.how(d)) || /\b5\b/.test(R.say(d))) out.bad.push('ruler: the How line or the spoken line gives the answer'); }
    /* sequence: real pictures of a process in order (KIT-WISHLIST line 13); bad data refused, a wrong frame teaches, a right one locks */
    { const P3 = [{ pic: 'frog-eggs-in-pond', cap: 'Eggs in the pond' }, { pic: 'tadpoles', cap: 'Tadpoles swim' }, { pic: 'bullfrog', cap: 'A grown frog' }];
      [{ type: 'sequence' }, { type: 'sequence', steps: P3.slice(0, 2) }, { type: 'sequence', steps: P3.concat(P3, P3).slice(0, 7) }, { type: 'sequence', steps: [P3[0], P3[0], P3[2]] },
       { type: 'sequence', steps: [P3[0], P3[1], { pic: 'bullfrog' }] }, { type: 'sequence', steps: [P3[0], P3[1], { pic: 'bullfrog', cap: 'Eggs in the pond' }] },
       { type: 'sequence', steps: [P3[0], P3[1], { pic: 'bullfrog', cap: 'The big green frog sits on the dry grass' }] }, { type: 'sequence', steps: P3, words: ['First', 'Next'] },
       { type: 'sequence', steps: P3, words: ['First', 'First', 'Last'] }, { type: 'sequence', steps: P3, cycle: 'yes' }, { type: 'sequence', steps: P3, end: 'And again!' },
       { type: 'sequence', steps: P3, show: [0, 1] }, { type: 'sequence', steps: P3, show: [3] }, { type: 'sequence', steps: P3, show: [0, 0] }, { type: 'sequence', steps: [P3[0], P3[1], Object.assign({}, P3[2], { why: ' ' })] },
       { type: 'sequence', steps: ['frog-eggs-in-pond', 'tadpoles', 'bullfrog'] }].forEach(d => { if (!OBK.err(d, 'B23')) out.bad.push('sequence: bad data was not refused (' + JSON.stringify(d).slice(0, 140) + ')'); });
      const ok = { type: 'sequence', steps: P3, words: ['First', 'Next', 'Finally'], cycle: true, end: 'The frog lays new eggs!' };
      if (OBK.err(ok, 'B23')) out.bad.push('sequence: good data was refused (' + OBK.err(ok, 'B23') + ')');
      const T = OBK.types.sequence, s = OBK.init(ok);
      if (s.ord.length !== 3 || s.ord.every((j, i) => j === i)) out.bad.push('sequence: the pictures must start shuffled, never in the right order');
      if (T.tap(ok, s, 'box', '0') || !/First tap a picture/.test(s.msg || '')) out.bad.push('sequence: tapping a box first must say to tap a picture first');
      T.tap(ok, s, 'pic', '2'); if (T.tap(ok, s, 'box', '0') !== 'bump' || s.at[2] || !/Look at the picture again/.test(s.msg || '')) out.bad.push('sequence: a picture in the wrong box must go back and say what to look at');
      const w2 = Object.assign({}, ok, { steps: [P3[0], Object.assign({}, P3[1], { why: 'Look: tadpoles hatch from the eggs.' }), P3[2]] }), s2 = OBK.init(w2);
      T.tap(w2, s2, 'pic', '1'); T.tap(w2, s2, 'box', '0'); if (s2.msg !== 'Look: tadpoles hatch from the eggs.') out.bad.push('sequence: a wrong box must teach with that step\'s why line');
      T.tap(ok, s, 'pic', '0'); if (T.tap(ok, s, 'box', '0') !== undefined || !s.at[0]) out.bad.push('sequence: the right picture in its box must lock in');
      if (T.tap(ok, s, 'pic', '1', { a: 'box', k: '1' }) !== undefined || !s.at[1]) out.bad.push('sequence: dragging the right picture to its box must lock it in');
      T.tap(ok, s, 'pic', '2'); if (T.tap(ok, s, 'box', '2') !== 'ok' || s.msg !== 'The frog lays new eggs!') out.bad.push('sequence: the last picture must finish it and say the end line');
      const v = T.view(ok, s, {}); if (!/cka-sqback lit/.test(v) || (v.match(/<img /g) || []).length !== 3) out.bad.push('sequence: when done, every picture shows in its frame and the cycle arrow lights');
      const h = OBK.init(ok); if (!/obk-pulse/.test(T.view(ok, h, { hint: true }))) out.bad.push('sequence: after 2 misses the next picture must glow');
      const sh = Object.assign({}, ok, { show: [0] }), ss = OBK.init(sh); if (ss.ord.indexOf(0) >= 0 || !ss.at[0]) out.bad.push('sequence: a shown step starts in its frame');
      if (!(window.OB && OB.model && /cka-sq still/.test(OB.model(Object.assign({ type: 'sequence' }, ok))))) out.bad.push('sequence: the picture did not draw on a learn card'); }
    /* partition: equal rows and columns by tapping dots on the edges, then count (KIT-WISHLIST line 17) */
    { const P = { type: 'partition', rows: 2, cols: 3, unit: 'panes' };
      [[{ type: 'partition', rows: 0, cols: 3 }, /1 to 6/], [{ type: 'partition', rows: 2, cols: 7 }, /1 to 6/], [{ type: 'partition', rows: 2.5, cols: 3 }, /whole numbers/], [{ type: 'partition', rows: 1, cols: 1 }, /nothing to split/],
       [{ type: 'partition', rows: 2, cols: 3, ask: 'add' }, /ask must be/], [{ type: 'partition', rows: 1, cols: 4, ask: 'multiply' }, /at least 2 rows/], [{ type: 'partition', rows: 2, cols: 3, ask: 'none', o: ['6', '5'], a: '6' }, /leave out o and a/],
       [{ type: 'partition', rows: 2, cols: 3, a: '6' }, /needs o/], [{ type: 'partition', rows: 2, cols: 3, o: ['5', '7'], a: '6' }, /must be one of o/], [{ type: 'partition', rows: 2, cols: 3, unit: ' ' }, /unit must be/], [{ type: 'partition', rows: 2, cols: 3, o: ['5', '6'], a: '5' }, /true answer: 6/], [{ type: 'partition', rows: 2, cols: 3, ask: 'multiply', o: ['2 × 3 = 6', '2 + 3 = 5'], a: '2 + 3 = 5' }, /true answer/]]
        .forEach(x => { const e = OBK.err(x[0], 'B23'); if (!e || !x[1].test(e)) out.bad.push('partition: bad data was not refused with its reason (' + JSON.stringify(x[0]) + ' got "' + e + '")'); });
      if (OBK.err(P, 'B23')) out.bad.push('partition: good data was refused (' + OBK.err(P, 'B23') + ')');
      const T = OBK.types.partition, s = OBK.init(P);
      if (!/3 equal columns/.test(OBK.say(P)) || !/2 equal rows/.test(OBK.say(P))) out.bad.push('partition: the orange line must say how many equal rows and columns');
      const v0 = T.view(P, s, {}); if ((v0.match(/class="cka-ptd/g) || []).length !== 5 + 3) out.bad.push('partition: the edges must show a dot every half square (5 on top, 3 on the side for 2 by 3)');
      if (/cka-ptd half|cka-ptd [a-z]*half/.test(v0)) out.bad.push('partition: whole-square dots must look the same as half-square dots (no give-away)');
      T.tap(P, s, 'cut', 'c3'); T.tap(P, s, 'cut', 'c3'); if (Object.keys(s.c).length) out.bad.push('partition: tapping a line again must take it away');
      T.tap(P, s, 'cut', 'c1'); T.tap(P, s, 'cut', 'c4'); const r1 = T.tap(P, s, 'cut', 'r2');
      if (r1 !== undefined || !/not the same size/.test(s.msg || '') || !s.bad.c1 || s.bad.c4) out.bad.push('partition: lines that make unequal parts get a note (not a miss: a finger can slip one dot), the wrong line turning red');
      const r2 = T.tap(P, s, 'cut', 'c5'); if (r2 !== undefined || !/need 2 lines/.test(s.msg || '')) out.bad.push('partition: too many lines must be a note (how many lines), never a miss');
      if (!s.bad.c1) out.bad.push('partition: a red line must stay red until he moves it');
      const st2 = OBK.init(P); ['r2', 'c2', 'c3'].forEach(k => T.tap(P, st2, 'cut', k)); const r3 = T.tap(P, st2, 'cut', 'c4');   /* r2, c2, c3, c4: one line too many */
      if (r3 !== undefined || st2.phase !== 'cut' || !/Tap a dot to take one away/.test(st2.msg || '')) out.bad.push('partition: one line too many must not finish it, and the note says to tap a dot to take one away');
      const r4 = T.tap(P, st2, 'cut', 'c3');   /* take the extra away: the right lines are left */
      if (r4 !== undefined || st2.phase !== 'ask') out.bad.push('partition: taking away the extra line must check it at once (it was stuck with the right lines on screen)');
      s.c = { 2: 1, 4: 1 }; s.r = { 2: 1 }; s.bad = {}; s.phase = 'ask';
      const v1 = T.view(P, s, {}); if (!/Count the squares/.test(OBK.say(P, s))) out.bad.push('partition: on the counting step the orange line must say to count'); if ((v1.match(/class="cka-ptq"/g) || []).length !== 6 || !/How many panes in all/.test(v1)) out.bad.push('partition: after equal lines, the 6 squares fill in and he is asked how many panes');
      const wj = s.order.findIndex(o => o !== '6'); if (T.tap(P, s, 'pick', String(wj)) !== 'bump' || !/Look again/.test(s.msg || '')) out.bad.push('partition: a wrong count must be a miss that says what to look at');
      if (T.tap(P, s, 'pick', String(s.order.indexOf('6'))) !== 'ok') out.bad.push('partition: the right count must finish it');
      const N = { type: 'partition', rows: 3, cols: 1, ask: 'none' }, sn = OBK.init(N); T.tap(N, sn, 'cut', 'r2'); if (T.tap(N, sn, 'cut', 'r4') !== 'ok') out.bad.push('partition: with ask none, equal lines finish it');
      const M = { type: 'partition', rows: 2, cols: 4, ask: 'multiply' }; if (OBK.err(M, 'B23') || T.opts(M).indexOf('2 × 4 = 8') < 0) out.bad.push('partition: ask multiply must offer rows × columns');
      const h = OBK.init(P); if ((T.view(P, h, { hint: true }).match(/obk-pulse/g) || []).length !== 3) out.bad.push('partition: after two misses the right dots glow (2 on top, 1 on the side)');
      const h2 = OBK.init(P); T.tap(P, h2, 'cut', 'c1'); if ((T.view(P, h2, { hint: true }).match(/obk-pulse/g) || []).length !== 4) out.bad.push('partition: with the hint, the dot of a line in the wrong place glows too');
      if (/Skip one dot|every other dot/i.test(T.how(P) + OBK.say(P)) || [...Object.values(ONE_BITE)].some(b => [].concat(b.play || [], b.do || [], b.your || []).some(a => a && a.type === 'partition' && /Skip one dot|every other dot/i.test(String(a.how) + String(a.say))))) out.bad.push('partition: the help must not give away the spacing ("skip one dot")');
      const sv = OBK.init(P); T.solve(P, sv); if (!/cka-ptq/.test(T.view(P, sv, {}))) out.bad.push('partition: Show me must draw the equal parts'); }
    /* voice: hear the reader, pick the good reader, read it out loud, tap the hard words and hear them, read it again (KIT-WISHLIST line 14); the microphone stays off */
    { const V = { type: 'voice', text: 'Avi and Moshe / baked muffins / in the kitchen / on Friday.', focus: 'scoops', goal: 9, tell: 'Smooth scoops sound like talking!' };
      const bad = [[{ type: 'voice' }, /text must be/], [{ type: 'voice', text: 'Go now' }, /3 to 40/], [{ type: 'voice', text: '/ Avi ran home.' }, /never first or last/], [{ type: 'voice', text: 'Avi ran home. /' }, /never first or last/],
        [{ type: 'voice', text: 'Avi / / ran home.' }, /two scoop marks/], [{ type: 'voice', text: 'Avi/ran home today.' }, /space on each side/], [{ type: 'voice', text: 'Avi ran home.', focus: 'loud' }, /focus must be/],
        [{ type: 'voice', text: 'Avi ran home.', goal: 200 }, /whole seconds/], [{ type: 'voice', text: 'Avi ran home.', goal: 2.5 }, /whole seconds/], [{ type: 'voice', text: 'one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen', goal: 3 }, /half a second/], [{ type: 'voice', text: 'Avi ran home.', focus: 'scoops' }, /needs scoop marks/], [{ type: 'voice', text: 'Avi ran home', focus: 'marks' }, /needs a period/], [{ type: 'voice', text: 'Avi took a bite of cake.' }, /bite/], [{ type: 'voice', text: 'Avi has 3 cats.' }, /numbers as words/], [{ type: 'voice', text: 'Avi ate a crêpe today.' }, /plain English/],
        [{ type: 'voice', text: 'Avi ran home.', tell: ' ' }, /tell must/], [{ type: 'voice', text: 'Avi ran home.', tell: 'one two three four five six seven eight nine ten eleven twelve thirteen' }, /tell must/], [{ type: 'voice', text: 'Avi ran home.', he: true }, /Hebrew/],
        [{ type: 'voice', text: 'Avi said שלום to Moshe.' }, /Hebrew letters/], [{ type: 'voice', text: 'Avi ran — home fast.' }, /needs letters/], [{ type: 'voice', text: new Array(42).join('word ') }, /3 to 40/]];
      const VOICE_LEFT = () => { try { return speechSynthesis.speaking; } catch (e) { return false; } };
      bad.forEach(x => { const e = OBK.err(x[0], 'B23'); if (!e || !x[1].test(e)) out.bad.push('voice: bad data was not refused with its reason (' + JSON.stringify(x[0]).slice(0, 90) + ' got "' + e + '")'); });
      if (OBK.err(V, 'B23')) out.bad.push('voice: good data was refused (' + OBK.err(V, 'B23') + ')');
      const T = OBK.types.voice, md = navigator.mediaDevices; let asked = 0; const gum = md && md.getUserMedia;
      const stage = document.createElement('div'); stage.className = 'cka-vtext'; stage.hidden = true; document.body.appendChild(stage);   /* the voice screen is "on" while these taps run (the reader stops when it is gone) */
      if (md) md.getUserMedia = function () { asked++; return Promise.reject(new Error('no')); };
      const s = OBK.init(V), sayAt = () => OBK.say(Object.assign({ say: 'Listen to the reader read the scoops.' }, V), s);
      if (TLCORE.voiceMic !== false || !s.nomic) out.bad.push('voice: the microphone must be OFF until the HoS decides (TLCORE.voiceMic false, nothing recorded)');
      if (sayAt() !== 'Listen to the reader read the scoops.') out.bad.push('voice: on the first step the orange line must be the lesson\'s own say');
      T.tap(V, s, 'go'); if (s.step !== 0) out.bad.push('voice: he must hear the reader to the end before going on');
      T.tap(V, s, 'model'); if (s.heard || s.play !== 'good') out.bad.push('voice: tapping the reader must not count until the reader has finished');
      for (let w = 0; w < 120 && !s.heard; w++) await sleep(50);
      if (!s.heard) out.bad.push('voice: the reader never finished (no speech and no fallback in 6 s)');
      T.tap(V, s, 'go'); if (s.step !== 1) out.bad.push('voice: after the reader, the two readers did not open');
      if (!/good scoops/.test(sayAt())) out.bad.push('voice: on the two-readers step the orange line must say to pick the one with good scoops');
      if (T.tap(V, s, 'pick', '0') !== undefined || s.step !== 1) out.bad.push('voice: he must hear both readers before he picks');
      s.h = { 0: 1, 1: 1 };
      const g = T.tap(V, s, 'pick', String(1 - s.good)); if (g !== 'miss' || !/middle of a scoop/.test(s.msg || '') || !s.off[1 - s.good]) out.bad.push('voice: picking the broken reader must be a miss that says why');
      T.tap(V, s, 'pick', String(s.good)); if (s.step !== 2) out.bad.push('voice: picking the good reader did not open his turn');
      T.tap(V, s, 'go'); if (!s.rec) out.bad.push('voice: Start did not start his reading');
      if (asked) out.bad.push('voice: the browser was asked for the microphone while it is off');
      if (!/Tap Done/.test(sayAt())) out.bad.push('voice: while he reads the orange line must say to tap Done at the end');
      if (T.tap(V, s, 'stop') !== undefined || s.rec || s.step !== 2 || !/Too fast/.test(s.msg || '')) out.bad.push('voice: Done right away (faster than anyone reads) must say to read every word, never a miss, and start that read over');
      T.tap(V, s, 'go'); s.t0 = Date.now() - 12000; T.tap(V, s, 'stop'); if (s.step !== 3 || !(s.sec[0] >= 11.9)) out.bad.push('voice: the first read did not save its time and move to the hard words');
      if (!/hard for you/.test(sayAt())) out.bad.push('voice: on the hard-words step the orange line must say to tap the hard words');
      T.tap(V, s, 'word', '3'); T.tap(V, s, 'next'); if (s.step !== 3 || !/each hard word/i.test(s.msg || '')) out.bad.push('voice: he must hear each hard word he tapped before the next step');
      if (!/data-obk="next" disabled/.test(T.view(V, s, {}))) out.bad.push('voice: Next must stay off until he heard each hard word');
      T.tap(V, s, 'vsay', '3'); T.tap(V, s, 'next'); if (s.step !== 4) out.bad.push('voice: after hearing the hard words, the second read did not open');
      T.tap(V, s, 'go'); s.t0 = Date.now() - 8000; const r = T.tap(V, s, 'stop');
      if (r !== 'ok' || s.msg !== V.tell) out.bad.push('voice: the second read must finish it and say the tell line');
      s.over = true; const v = T.view(V, s, {}); if (!/1st read<\/b>12 s/.test(v) || !/You beat the goal/.test(v) || /tomorrow|faster/i.test(v)) out.bad.push('voice: the end must show both times and the goal (no speed race, nothing promised for tomorrow)');
      const s0 = OBK.init(V), v0 = T.view(V, s0, {});
      if ((v0.match(/class="cka-vsc"/g) || []).length !== 4) out.bad.push('voice: the scoops must show as 4 groups');
      if (/[\/]/.test(v0.replace(/<\/[a-z]+>/g, ''))) out.bad.push('voice: a scoop mark (/) is printed on screen');
      /* the HoS may turn the microphone on later: then each read is recorded in memory only, "Hear mine" plays it, and the microphone stops */
      if (md && window.MediaRecorder) { const MR0 = window.MediaRecorder; let started = 0, stopped = 0; const track = () => ({ getTracks: () => [{ stop() { stopped++; } }] });
        window.MediaRecorder = function () { const me = this; me.state = 'inactive'; me.mimeType = 'audio/webm'; me.start = () => { started++; me.state = 'recording'; }; me.stop = () => { me.state = 'inactive'; me.ondataavailable({ data: new Blob(['x'], { type: 'audio/webm' }) }); me.onstop(); }; };
        md.getUserMedia = () => Promise.resolve(track());
        TLCORE.voiceMic = true; const m = OBK.init(V); m.heard = true; T.tap(V, m, 'go'); m.h = { 0: 1, 1: 1 }; T.tap(V, m, 'pick', String(m.good)); T.tap(V, m, 'go'); await sleep(30);
        m.t0 = Date.now() - 8000; T.tap(V, m, 'stop'); await sleep(30);
        if (m.nomic || !started || !/data-obk="mine"/.test(T.view(V, m, {}))) out.bad.push('voice: with the microphone on, his reading must be recorded and "Hear mine" offered');
        if (!stopped) out.bad.push('voice: with the microphone on, Done must stop the microphone');
        stopped = 0; let resolve; md.getUserMedia = () => new Promise(x => { resolve = x; });
        const m2 = OBK.init(V); m2.heard = true; T.tap(V, m2, 'go'); m2.h = { 0: 1, 1: 1 }; T.tap(V, m2, 'pick', String(m2.good)); T.tap(V, m2, 'go'); T.tap(V, m2, 'stop'); resolve(track()); await sleep(30);
        if (!stopped) out.bad.push('voice: Done before the browser answered must still stop the microphone when it answers');
        TLCORE.voiceMic = false; window.MediaRecorder = MR0; OBK.init(V); }
      if (md) md.getUserMedia = gum;
      { const sp = TLCORE.voiceSpoken, g1 = sp(V, 'good').str, b1 = sp(V, 'bad').str, r1 = sp({ text: 'Avi ran home fast.' }, 'bad').str;
        if (!/Moshe, baked muffins, in the kitchen, on Friday/.test(g1)) out.bad.push('voice: the good reader must pause at the end of each scoop (got "' + g1 + '")');
        if (!/baked, muffins/.test(b1) || /Moshe,/.test(b1)) out.bad.push('voice: the broken reader must pause in the middle of the scoops (got "' + b1 + '")');
        if (r1 !== 'Avi. ran. home. fast.') out.bad.push('voice: with no scoops the broken reader must read like a robot (got "' + r1 + '")'); }
      stage.remove(); await sleep(450); if (VOICE_LEFT()) out.bad.push('voice: when the voice screen is gone, the reader must stop'); }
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
      /* the organizer, one fixture per shape (all type 'organizer'; the keys only name the shape) */
      organizer: [{ type: 'organizer', shape: 'chain', cards: ['The heater broke.', 'The shul got cold.', 'The men wore their coats.'], show: [0], extra: ['It was Purim.'] }, null, 'org'],
      orgCompare: [{ type: 'organizer', shape: 'compare', cols: ['Frogs', 'Both', 'Toads'], rows: ['Skin', 'Eggs'], cards: ['smooth and wet', 'need water or damp', 'bumpy and dry', 'in a jelly clump', 'laid in water', 'in long strings'] }, null, 'org'],
      orgWeb: [{ type: 'organizer', shape: 'web', cards: ['Bees help plants', 'They carry pollen', 'They make seeds grow', 'They help fruit form'], extra: ['Bees can sting'] }, null, 'org'],
      orgMountain: [{ type: 'organizer', shape: 'mountain', cards: ['Avi loses his siddur.', 'He looks everywhere.', 'Shloimy finds it in the car.', 'Avi says thank you.'] }, null, 'org'],
      orgOneRow: [{ type: 'organizer', shape: 'compare', cols: ['Only the paper', 'Both', 'Only Avi'], rows: [''], cards: ['They walked for miles', 'They were out all night', 'They stayed put'], extra: ['They blew whistles', 'Moshe felt better'] }, null, 'org'],
      graph: [{ type: 'graph', kind: 'bar', title: 'Pages learned', cats: ['Sun', 'Mon', 'Tue'], data: [8, 5, 7], source: 'table', label: 'pages' }, null, 'gr'],
      grPic: [{ type: 'graph', kind: 'picture', cats: ['Moshe', 'Eli', 'Dov'], data: [4, 8, 6], scale: 2, pic: '🍎', source: 'tally', show: [0] }, null, 'gr'],
      grLine: [{ type: 'graph', kind: 'line', title: 'Sprout heights (inches)', cats: ['1', '2', '3', '4'], raw: ['2', '3', '2', '1', '3', '2', '4'] }, null, 'gr'],
      area: [{ type: 'area', w: 4, h: 3, unit: 'square feet', sides: true, unit_side: 'ft' }, null, 'ar'],
      areaL: [{ type: 'area', shape: ['xxxx', 'xx..', 'xx..'], unit: 'square units' }, null, 'ar'],
      areaMul: [{ type: 'area', w: 5, h: 2, ask: 'multiply' }, null, 'ar'],
      areaWide: [{ type: 'area', w: 6, h: 2, unit: 'square feet', sides: true, unit_side: 'ft' }, null, 'ar'],
      orgPage: [{ type: 'organizer', shape: 'page', img: '🐝', cards: ['How Bees Help', 'A bee carries pollen to a flower.'] }, null, 'org'],
      edit: [{ type: 'edit', hear: 'Yesterday Avi bringed a siddur.', t: 'Yesterday Avi bringed a siddur to shul. We swimmed a lap.', fix: [{ at: 'bringed', to: 'brought', o: ['brang', 'bring'], why: 'Bring changes: brought.' }, { at: 'swimmed', to: 'swam', o: ['swum'], hint: 'Swim is like sing.' }] }, null, 'ed'],
      label: [{ type: 'label', pic: 'plant', extra: ['trunk'], spots: [{ at: 'flower', tell: 'The flower makes the seeds.' }, { at: 'leaf' }, { at: 'roots', hint: 'Look under the ground.' }] }, null, 'lb'],
      fbar: [{ type: 'fbar', x: [1, 2], y: [3, 8] }, null, 'fb'],
      fbarCut: [{ type: 'fbar', cut: 4, a: 1, shape: 'pie' }, null, 'fb'], fbarEq: [{ type: 'fbar', eq: [1, 2], d: 4 }, null, 'fb'], fbarShade: [{ type: 'fbar', d: 6, a: 4 }, null, 'fb'],
      protractor: [{ type: 'protractor', mode: 'measure', angle: 60, base: 'right' }, null, 'pr'],
      protDraw: [{ type: 'protractor', mode: 'draw', angle: 130, base: 'left' }, null, 'pr'],
      longdiv: [{ type: 'longdiv', n: 1187, d: 8 }, null, 'ld'], ldZero: [{ type: 'longdiv', n: 70081, d: 7 }, null, 'ld'],
      polygon: [{ type: 'polygon', want: 'pentagon' }, null, 'pg'],
      polySquare: [{ type: 'polygon', want: 'square', cols: 5, rows: 4 }, null, 'pg'],
      sequence: [{ type: 'sequence', steps: [{ pic: 'apple-blossom-branch', cap: 'Blossoms open' }, { pic: 'tiny-green-apples-on-branch', cap: 'Tiny apples grow', why: 'Look: tiny apples come after the blossoms.' }, { pic: 'apple-tree-with-apples', cap: 'The apples turn red' }, { pic: 'apple-barrels-orchard', cap: 'We pick the apples' }], words: ['In spring', 'Next', 'Later', 'Finally'] }, null, 'sq'],
      seqCycle: [{ type: 'sequence', steps: [{ pic: 'frog-eggs-in-pond', cap: 'Eggs in the pond' }, { pic: 'tadpoles', cap: 'Tadpoles swim' }, { pic: 'bullfrog', cap: 'A grown frog' }], cycle: true, end: 'The frog lays new eggs!' }, null, 'sq'],
      seqShow: [{ type: 'sequence', steps: [{ pic: 'hen-in-nest-box-with-eggs', cap: 'A hen waits by her eggs' }, { pic: 'chick-hatching-egg', cap: 'A chick hatches' }, { pic: 'yellow-chicks-eggshells', cap: 'Chicks dry off' }], show: [0] }, null, 'sq'],
      partition: [{ type: 'partition', rows: 3, cols: 4, unit: 'tiles' }, null, 'pt'], partNone: [{ type: 'partition', rows: 2, cols: 2, ask: 'none' }, null, 'pt'],
      voice: [{ type: 'voice', text: 'Mendy and Yossi / swept the porch / after lunch.', focus: 'scoops', q: 'Read it in scoops: who, did what, when.' }, null, 'vo'],
      ruler: [{ type: 'ruler', unit: 'in', to: 8, from: 2, len: 5, name: 'crayon' }, null, 'ru'],
      rulerCm: [{ type: 'ruler', unit: 'cm', to: 20, from: 4, len: 13, name: 'pencil', slide: false }, null, 'ru'],
      write: [{ type: 'write', q: 'Write a headline for this paragraph.', what: 'headline', p: ['Seeds need water.', 'Then they sprout.'], keys: [{ w: ['seed', 'seeds'], tip: 'Look again: what is it about? Name it.' }, { w: ['grow', 'sprout'], tip: 'Look again: what do the seeds do? Add it.' }], min: 3, max: 10, bank: ['seeds', 'sprout', 'water'], model: 'Seeds sprout when they get water.' }, null, 'wr'],
      clock: [{ type: 'clock', h: 7, m: 35 }, null, 'ck'], clockAdd: [{ type: 'clock', h: 2, m: 15, add: 45 }, null, 'ck'],
      numberline: [{ type: 'numberline', from: 0, to: 1, d: 4, pts: ['3/4'], cut: true }, null, 'nl'], nlDec: [{ type: 'numberline', from: 0, to: 1, step: '0.05', show: ['0.5'], pts: ['0.75', '0.4'], names: ['Avi', 'Yehuda'], then: 'compare' }, null, 'nl'],
      nlMixed: [{ type: 'numberline', from: 0, to: 3, step: '1/2', pts: ['1 1/2', '5/2', '1/2'] }, null, 'nl'], nlRound: [{ type: 'numberline', from: 240, to: 250, step: 1, pts: [247], then: 'round' }, null, 'nl'] };
    Object.keys(F).forEach(k => { const e = OBK.err(F[k][0], 'B23'); if (e) out.bad.push('test fixture ' + k + ' is refused by its own kind (' + e + '): it would never be played'); });
    const app = document.getElementById('app'), Q = s => app.querySelector(s), click = el => { if (!el || el.disabled) return false; if (el.click) el.click(); else el.dispatchEvent(new MouseEvent('click', { bubbles: true })); return true; };   /* a pie slice is an SVG shape: no .click() */
    /* one tap toward solving the current screen of one of the new kinds */
    function step(d, s, wrongOnce) {
      if (s.over && d.type === 'voice' && !s.__end) { s.__end = 1; click(Q('[data-obk=model]')); return s.play === 'good' ? 'reader on the last screen' : 'no sound: the reader button on the finished screen did nothing'; }
      if (s.over) return click(Q('.ob-foot [data-ob=knext]')) ? 'next' : 'no next';
      if (s.phase === 'why') { const j = d.why.o.indexOf(d.why.a); return click(Q('[data-obk=why][data-k="' + j + '"]')) ? 'why' : 'no why'; }
      const f = F[d.type]; if (!f) return 'unknown';
      if (wrongOnce && f[1] && !s.__w) { s.__w = 1; return click(Q('[data-obk="' + f[1][0] + '"][data-k="' + f[1][1] + '"]')) ? 'wrong' : 'no wrong target'; }
      const chk = () => click(Q('.ob-foot [data-obk=check]')) ? 'check' : 'no check';
      if (Array.isArray(f[2])) { const t = f[2].find(x => !Q('[data-obk="' + x[0] + '"][data-k="' + x[1] + '"][disabled]')) || f[2][0]; return click(Q('[data-obk="' + t[0] + '"][data-k="' + t[1] + '"]')) ? 'tap' : 'no target ' + t.join(); }
      if (f[2] === 'pr') { const wr = wrongOnce && !s.__w, want = wr ? 180 - d.angle : d.angle;
        if (d.mode === 'draw') { if (s.ray !== want) { const st = s.ray < want ? (want - s.ray >= 10 ? 10 : 5) : (s.ray - want >= 10 ? -10 : -5); return click(Q('[data-obk=turn][data-k="' + st + '"]')) ? 'turn' : 'no turn button'; }
          if (wr) { s.__w = 1; return chk() === 'check' ? 'wrong' : 'no check'; } return chk(); }
        const w2 = String(want); if (s.typed !== w2) { if (s.typed && w2.indexOf(s.typed) !== 0) return click(Q('[data-obk=key][data-k="del"]')) ? 'del' : 'no rub out'; return click(Q('[data-obk=key][data-k="' + w2[s.typed.length] + '"]')) ? 'key' : 'no key'; }
        if (wr) { s.__w = 1; return chk() === 'check' ? 'wrong' : 'no check'; } return chk(); }

      if (f[2] === 'ld') { const FL = OBK.types.longdiv.fields(d);
        OBK.types.longdiv.mount(app);   /* the player runs this after every screen (and again 150 ms later); a key may then still not sit under the footer */
        const hid = [...app.querySelectorAll('.ckld-keys button:not([disabled])')].find(b => b.getBoundingClientRect().bottom > (document.querySelector('.ob-foot') || { getBoundingClientRect: () => ({ top: innerHeight }) }).getBoundingClientRect().top + 1); if (hid) return 'no room: the ' + (hid.textContent.trim() || hid.getAttribute('aria-label')) + ' key is under the footer at ' + innerWidth + ' px';
        if (s.at >= FL.length) { if (wrongOnce && !s.__w) { s.__w = 1; return chk() === 'check' ? 'wrong' : 'no check'; } return chk(); }
        const fl = FL[s.at]; if (fl.k === 'b') return click(Q('[data-obk=down]')) ? 'down' : 'no bring down';
        const want = wrongOnce && !s.__w && s.at === 0 ? String(+fl.want < 9 ? +fl.want + 1 : +fl.want - 1) : fl.want, ty = s.typing || '';
        if (ty !== want) { if (ty && want.indexOf(ty) !== 0) return click(Q('[data-obk=key][data-k="del"]')) ? 'del' : 'no rub out'; return click(Q('[data-obk=key][data-k="' + want[ty.length] + '"]')) ? 'key' : 'no key'; }
        return click(Q('[data-obk=key][data-k="next"]')) ? 'next part' : 'no next key'; }
      if (f[2] === 'pg') { if (s.closed) { if (wrongOnce && !s.__w) { s.__w = 1; return chk() === 'check' ? 'wrong' : 'no check'; } return chk(); }
        const W = { pentagon: [[2, 0], [4, 1], [4, 3], [0, 3], [0, 1]], square: [[1, 0], [3, 0], [3, 2], [1, 2]] }, bad = [[0, 0], [3, 0], [3, 3], [0, 3], [0, 1]];
        const path = wrongOnce && !s.__w ? (d.want === 'square' ? [[0, 0], [3, 0], [3, 2], [0, 2]] : bad) : W[d.want]; if (s.v.length && (s.v.length > path.length || s.v.some((p, i) => !path[i] || p[0] !== path[i][0] || p[1] !== path[i][1]))) return click(Q('[data-obk=clear]')) ? 'clear' : 'no clear';
        const nx = s.v.length < path.length ? path[s.v.length] : path[0]; return click(Q('.ckp-dot[data-obk=dot][data-k="' + nx.join(',') + '"]')) ? 'dot' : 'no dot ' + nx; }
      if (f[2] === 'ru') { if (d.slide !== false && s.pos > 0 && !(wrongOnce && !s.__w)) return click(Q('[data-obk=mv][data-k="-1"]')) ? 'slide' : 'no slide button';
        const want = wrongOnce && !s.__w ? String(s.pos > 0 ? s.pos + d.len : d.len + 1) : String(d.len);
        if (s.typed !== want) { if (s.typed && !want.startsWith(s.typed)) return click(Q('[data-obk=key][data-k="del"]')) ? 'del' : 'no rub out'; return click(Q('[data-obk=key][data-k="' + want[s.typed.length] + '"]')) ? 'key' : 'no key'; }
        if (want !== String(d.len)) { s.__w = 1; return chk() === 'check' ? 'wrong' : 'no check'; } return chk(); }
      if (f[2] === 'sq') { const j = d.steps.findIndex((x, jj) => !s.at[jj]); if (j < 0) return 'no picture left';
        if (s.sel !== j) return click(Q('.cka-sqc[data-obk=pic][data-k="' + j + '"]')) ? 'picture' : 'no picture';
        if (wrongOnce && !s.__w) { s.__w = 1; const o = d.steps.findIndex((x, ii) => ii !== j && !s.at[ii]); return click(Q('.cka-sqf[data-obk=box][data-k="' + o + '"]')) ? 'wrong' : 'no box'; }
        return click(Q('.cka-sqf[data-obk=box][data-k="' + j + '"]')) ? 'box' : 'no box'; }
      if (f[2] === 'pt') { const D = OBK.types.partition, tapK = (a, k) => click(Q('[data-obk="' + a + '"][data-k="' + k + '"]'));
        if (s.phase === 'ask') { const want = String(d.rows * d.cols); if (wrongOnce && !s.__w) { s.__w = 1; return tapK('pick', s.order.findIndex(o => o !== want)) ? 'wrong' : 'no pick'; } return tapK('pick', s.order.indexOf(want)) ? 'pick' : 'no pick'; }
        if (!s.__strip && !Object.keys(s.c).length) { s.__strip = 1; const st = Q('.cka-pts.c'); if (!st) return 'no top strip'; const r = st.getBoundingClientRect();   /* a real tap on the strip, a third of the way along, lands on the nearest dot */
          st.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: r.left + r.width * 2 / (2 * d.cols) + 1, clientY: r.top + 10 })); return s.c[2] ? 'tap on the strip' : 'no line: a tap on the strip did not draw the line at its dot'; }
        if (!s.__slip) { const nc = Object.keys(s.c).length, nr = Object.keys(s.r).length;   /* the last line goes one dot off: a note and a red line, never a miss */
          if (nc === d.cols - 1 && nr === d.rows - 2) { s.__slip = 1; const m0 = s.misses; if (!tapK('cut', 'r1')) return 'no dot button'; return s.misses === m0 && Q('.cka-ptl.bad') ? 'slip' : 'no red line, or a slip one dot off was counted as a miss'; } }
        for (const k of Object.keys(s.c)) if (+k % 2) return tapK('cut', 'c' + k) ? 'lift' : 'no line button';
        for (const k of Object.keys(s.r)) if (+k % 2) return tapK('cut', 'r' + k) ? 'lift' : 'no line button';
        for (let i = 1; i < d.cols; i++) if (!s.c[i * 2]) return tapK('cut', 'c' + i * 2) ? 'line' : 'no dot button';
        for (let i = 1; i < d.rows; i++) if (!s.r[i * 2]) return tapK('cut', 'r' + i * 2) ? 'line' : 'no dot button';
        return 'no step'; }
      if (f[2] === 'vo') { if (s.step === 0) { if (!s.heard) { s.heard = true; return click(Q('[data-obk=model]')) ? 'listen' : 'no reader button'; } return click(Q('[data-obk=go]')) ? 'go on' : 'no go-on button'; }
        if (s.step === 1) { if (!(s.h[0] && s.h[1])) { s.h = { 0: 1, 1: 1 }; return click(Q('[data-obk=ab][data-k="0"]')) ? 'hear' : 'no reader 1'; }
          if (wrongOnce && !s.__w) { s.__w = 1; return click(Q('[data-obk=pick][data-k="' + (1 - s.good) + '"]')) ? 'wrong' : 'no pick'; } return click(Q('[data-obk=pick][data-k="' + s.good + '"]')) ? 'pick' : 'no pick'; }
        if (s.step === 2 || s.step === 4) { if (!s.rec) return click(Q('[data-obk=go]')) ? 'start' : 'no start'; s.t0 = Date.now() - 9000; return click(Q('[data-obk=stop]')) ? 'done' : 'no Done'; }
        if (s.step === 3) { if (!Object.keys(s.hard).length) return click(Q('[data-obk=word][data-k="1"]')) ? 'hard word' : 'no word to tap';
          if (!s.prac[1]) return click(Q('[data-obk=vsay][data-k="1"]')) ? 'hear word' : 'no hard-word button'; return click(Q('[data-obk=next]')) ? 'next' : 'no next'; }
        return 'no step'; }
      if (f[2] === 'tl') { const j = d.events.findIndex((x, jj) => s.at[jj] == null); if (s.sel !== j) return click(Q('.cka-tle[data-obk=ev][data-k="' + j + '"]')) ? 'event' : 'no event';
        if (wrongOnce && !s.__w) { s.__w = 1; return click(Q('.cka-tlc[data-obk=card][data-k="' + ((d.events[j][1] + 1) % 2) + '"]')) ? 'wrong' : 'no card'; }
        return click(Q('.cka-tlc[data-obk=card][data-k="' + d.events[j][1] + '"]')) ? 'card' : 'no card'; }
      if (f[2] === 'wr') { const box = Q('.cka-wrin'); if (!box) return 'no writing box';
        if (s.compare && s.selfOk && box.value === d.model) return click(Q('[data-obk=self][data-k="1"]')) ? 'self' : 'no "Mine says it all" button';
        const want = wrongOnce && !s.__w ? 'Water is good.' : d.model; if (box.value !== want) { box.value = want; box.dispatchEvent(new Event('input', { bubbles: true })); return 'type'; }
        if (!Q('.ob-foot [data-obk=check]:not([disabled])')) return 'no check: typing did not turn the Check button on';
        if (want !== d.model) { s.__w = 1; click(Q('.ob-foot [data-obk=check]')); return 'wrong'; } return chk(); }
      if (f[2] === 'fb') { const rel = () => { const v = d.x[0] * d.y[1] - d.y[0] * d.x[1]; return v > 0 ? 'gt' : v < 0 ? 'lt' : 'eq'; }, B = d.x ? [d.x, d.y] : d.eq ? [[d.eq[0] * d.d / d.eq[1], d.d]] : [[d.a, d.d || d.cut]];
        if (d.cut && s.n[0] !== d.cut) return click(Q('[data-obk=cut][data-k="' + (s.n[0] < d.cut ? 1 : -1) + '"]')) ? 'cut' : 'no cut';
        const extra = wrongOnce && !s.__w && !d.x ? 1 : 0;   /* the wrong try for one bar: one part too many, then Check; after the miss, take it back */
        for (let b = 0; b < B.length; b++) { const c = Object.keys(s.sh[b]).length, want = (B[b][0] || 0) + (b === 0 ? extra : 0), key = j => d.shape === 'pie' ? j : b + ':' + j;
          if (want && c < want) return click(Q('[data-obk=part][data-k="' + key(c) + '"]')) ? 'part' : 'no part';
          if (B[b][0] && c > want) return click(Q('[data-obk=part][data-k="' + key(c - 1) + '"]')) ? 'part' : 'no part'; }
        const wantRel = d.x ? (wrongOnce && !s.__w ? (rel() === 'gt' ? 'lt' : 'gt') : rel()) : '';
        if (d.x && s.rel !== wantRel) return click(Q('[data-obk=rel][data-k="' + wantRel + '"]')) ? 'rel' : 'no rel';
        if (wrongOnce && !s.__w) { s.__w = 1; return chk() === 'check' ? 'wrong' : 'no check'; }
        return chk(); }
      if (f[2] === 'nl') { const N = OBK.types.numberline, g = N.goal(d), n = N.n(d), wr = wrongOnce && !s.__w;   /* the wrong try: the first point one mark off, then Check */
        if (s.phase === 'cut') { const want = N.parts(d); if (wr && s.parts === 1) { s.__w = 1; return chk() === 'check' ? 'wrong' : 'no check'; } if (s.parts !== want) return click(Q('[data-obk=cut][data-k="' + (s.parts < want ? 1 : -1) + '"]')) ? 'cut' : 'no cut'; return chk(); }
        if (s.phase === 'place') { const want = g.map((x, ii) => wr && ii === 0 ? (x + 1 < n ? x + 1 : x - 1) : x), i = s.at.findIndex((x, ii) => x !== want[ii]);
          if (i < 0) { if (wr) { s.__w = 1; return chk() === 'check' ? 'wrong' : 'no check'; } return chk(); }
          if (s.sel !== i) return click(Q('[data-obk=pt][data-k="' + i + '"]')) ? 'point' : 'no point chip';
          if (s.at[i] == null && !wr) { const sv = Q('svg.ckn-svg.live'); if (!sv) return 'no line to tap'; const rc = sv.getBoundingClientRect(), vb = sv.getAttribute('viewBox').split(' ').map(Number), x = rc.left + (30 + want[i] * 360 / n) / vb[2] * rc.width, y = rc.top + rc.height * 0.6;
            ['pointerdown', 'pointerup'].forEach(t => sv.dispatchEvent(new PointerEvent(t, { clientX: x, clientY: y, bubbles: true, pointerId: 7 })));   /* a real tap on the line: mount() finds the mark */
            return s.at[i] === want[i] ? 'line' : 'no line: a tap on mark ' + want[i] + ' did not place the point (it is on ' + s.at[i] + ')'; }
          return click(Q('[data-obk=mv][data-k="' + (s.at[i] == null || s.at[i] < want[i] ? 1 : -1) + '"]')) ? 'arrow' : 'no arrow'; }
        if (s.phase === 'then') { if (d.then === 'compare') { const c = N.cmp(d), x = wr ? (c === 'lt' ? 'gt' : 'lt') : c; if (wr) s.__w = 1; return click(Q('[data-obk=cmp][data-k="' + x + '"]')) ? (wr ? 'wrong' : 'sign') : 'no sign'; }
          const r = N.rnd(d), x = wr ? 1 - r : r; if (wr) s.__w = 1; return click(Q('[data-obk=rnd][data-k="' + x + '"]')) ? (wr ? 'wrong' : 'end') : 'no end'; }
        return 'no numberline step (' + s.phase + ')'; }
      if (f[2] === 'ck') { const C = OBK.types.clock, st = C.step(d), el = d.add != null, wr = wrongOnce && !s.__w;   /* the wrong try: one step off (same hour), then Check */
        if (el) { const want = d.add - (wr ? st : 0); if (s.e !== want) return click(Q('[data-obk=' + (s.e < want ? 'mf' : 'mb') + ']')) ? 'hand' : 'no hand';
          if (wr) { s.__w = 1; return chk() === 'check' ? 'wrong' : 'no check'; } return chk(); }
        const g = C.goal(d), want = wr ? (g % 60 >= st ? g - st : g + st) : g, t = s.t;
        if (t !== want) { const dm = ((want % 60) - (t % 60) + 60) % 60; if (dm) return click(Q('[data-obk=' + (dm <= 30 ? 'mf' : 'mb') + ']')) ? 'hand' : 'no hand';
          const dh = ((want - t) + 720) % 720; return click(Q('[data-obk=' + (dh <= 360 ? 'hf' : 'hb') + ']')) ? 'hand' : 'no hand'; }
        if (wr) { s.__w = 1; return chk() === 'check' ? 'wrong' : 'no check'; } return chk(); }
      if (f[2] === 'org') { const n = d.cards.length, sh = {}; (d.show || []).forEach(i => { sh[i] = 1; }); const open = [...Array(n).keys()].filter(i => !sh[i]);
        if (OBK.ready(d, s)) { if (wrongOnce && !s.__w) { s.__w = 1; return chk() === 'check' ? 'wrong' : 'no check'; } return chk(); }
        const i = open.find(x => s.at[x] < 0), want = String(wrongOnce && !s.__w ? ((d.extra || []).length && i === open[0] ? d.extra[0] : d.cards[open[(open.indexOf(i) + 1) % open.length]]) : d.cards[i]);   /* the wrong try puts a decoy in the first box when there is one */
        const fit = (j) => wrongOnce && !s.__w ? s.pool[j] === want && !s.used[j] : !s.used[j] && OBK.types.organizer.fits(d, s, j, i);
        if (s.sel < 0 || !(wrongOnce && !s.__w ? s.pool[s.sel] === want : OBK.types.organizer.fits(d, s, s.sel, i))) { const j = s.pool.findIndex((x, jj) => fit(jj)); return click(Q('.cka-card[data-obk=card][data-k="' + j + '"]')) ? 'card' : 'no card'; }
        return click(Q('.cko-slot[data-obk=slot][data-k="' + i + '"]')) ? 'slot' : 'no slot'; }
      if (f[2] === 'ed') { const tk = d.t.trim().split(/\s+/), core = w => w.replace(/^[^A-Za-z0-9\u0590-\u05FF']+|[^A-Za-z0-9\u0590-\u05FF']+$/g, ''), wi = x => tk.map((w, ii) => w === x.at || core(w) === x.at ? ii : -1).filter(ii => ii >= 0)[x.n || 0];
        const i = d.fix.findIndex((x, ii) => !s.done[ii]); if (i < 0) return 'no mistake left';
        if (wrongOnce && !s.__w && s.sel === i) { s.__w = 1; return click(Q('.cke-tray [data-obk=fx][data-k="' + s.ch[i].findIndex((o, j) => o !== String(d.fix[i].to) && !(s.off[i] || {})[j]) + '"]')) ? 'wrong' : 'no fix'; }   /* the wrong try: a wrong choice in the tray (the word misses are checked tap by tap above) */
        if (s.sel !== i) return click(Q('.cke-w[data-obk=w][data-k="' + wi(d.fix[i]) + '"]')) ? 'word' : 'no word';
        return click(Q('.cke-tray [data-obk=fx][data-k="' + s.ch[i].indexOf(String(d.fix[i].to)) + '"]')) ? 'fix' : 'no fix'; }
      if (f[2] === 'lb') { const i = d.spots.findIndex((x, ii) => s.at[ii] == null), j = s.pool.findIndex((x, jj) => x.i === i && !s.used[jj]); if (s.sel !== j) return click(Q('.cka-lbt[data-obk=lab][data-k="' + j + '"]')) ? 'label' : 'no label';
        if (wrongOnce && !s.__w) { s.__w = 1; const o = d.spots.findIndex((x, ii) => ii !== i && s.at[ii] == null); return click(Q('.cka-lbp[data-obk=spot][data-k="' + o + '"]')) ? 'wrong' : 'no spot'; }
        return click(Q('.cka-lbp[data-obk=spot][data-k="' + i + '"]')) ? 'spot' : 'no spot'; }
      if (f[2] === 'gr') { const sc = d.kind === 'line' ? 1 : (d.scale || 1), dt = (d.kind === 'line' && d.raw) ? d.cats.map(c => d.raw.filter(x => String(x) === String(c)).length) : d.data, sh = {}; (d.show || []).forEach(i => { sh[i] = 1; });
        const L = OBK.types.graph.view ? Math.round((d.max || Math.max(Math.ceil(Math.max(...dt) / sc) * sc, sc * (d.kind === 'line' ? 3 : 4))) / sc) : 4, first = d.cats.findIndex((c, i) => !sh[i]);
        const want = d.cats.map((c, i) => wrongOnce && !s.__w && i === first ? (dt[i] / sc === L ? L - 1 : dt[i] / sc + 1) : dt[i] / sc);
        const i = d.cats.findIndex((c, k) => !sh[k] && s.at[k] !== want[k]);
        if (i < 0) { if (wrongOnce && !s.__w) { s.__w = 1; return chk() === 'check' ? 'wrong' : 'no check'; } return chk(); }
        return click(Q('.ckg-c[data-obk=cell][data-k="' + i + '-' + (want[i] > 0 ? want[i] : 1) + '"]')) ? 'cell' : 'no cell'; }
      if (f[2] === 'ar') { const cells = []; if (Array.isArray(d.shape)) d.shape.forEach((r, y) => String(r).split('').forEach((ch, x) => { if (ch === 'x') cells.push(y * 100 + x); })); else for (let y = 0; y < d.h; y++) for (let x = 0; x < d.w; x++) cells.push(y * 100 + x);
        if (s.phase === 'tile') { const k = cells.find(c => !s.on[c]); return click(Q('.cka-ac[data-obk=sq][data-k="' + k + '"]')) ? 'sq' : 'no square'; }
        const n = cells.length, W0 = Array.isArray(d.shape) ? String(d.shape[0]).length : d.w, H0 = Array.isArray(d.shape) ? d.shape.length : d.h, ans = d.ask === 'multiply' ? H0 + ' × ' + W0 + ' = ' + n : String(n);
        if (wrongOnce && !s.__w) { s.__w = 1; const j = s.order.findIndex(o => o !== ans); return click(Q('[data-obk=pick][data-k="' + j + '"]')) ? 'wrong' : 'no pick'; }
        return click(Q('[data-obk=pick][data-k="' + s.order.indexOf(ans) + '"]')) ? 'pick' : 'no pick'; }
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
                    { do: ['organizer', 'cloze'], your: ['orgCompare', 'order', 'orgWeb', 'evidence', 'orgMountain'], wrongAt: { do0: 1, your2: 1, your4: 1 } },
                    { do: ['orgPage', 'cloze'], your: ['orgWeb', 'combine', 'organizer', 'parts', 'orgCompare'], wrongAt: { your0: 1, your4: 1 } },
                    { do: ['orgOneRow', 'cloze'], your: ['orgMountain', 'order', 'orgPage', 'evidence', 'organizer'], wrongAt: { do0: 1, your0: 1 } } ,
                    { do: ['area', 'cloze'], your: ['areaL', 'order', 'areaMul', 'evidence', 'areaWide'], wrongAt: { do0: 1, your0: 1, your2: 1 } },
                    { do: ['graph', 'cloze'], your: ['grLine', 'order', 'grPic', 'evidence', 'combine'], wrongAt: { do0: 1, your0: 1, your2: 1 } },
                    { do: ['cloze', 'label'], your: ['order', 'label', 'evidence', 'combine', 'parts'], wrongAt: { do1: 1, your1: 1 } } ,
                    { do: ['edit', 'cloze'], your: ['order', 'edit', 'evidence', 'combine', 'parts'], wrongAt: { do0: 1, your1: 1 } },
                    { do: ['fbar', 'cloze'], your: ['order', 'fbar', 'evidence', 'combine', 'parts'], wrongAt: { do0: 1, your1: 1 } },
                    { do: ['fbarCut', 'cloze'], your: ['fbarEq', 'order', 'fbarShade', 'evidence', 'combine'], wrongAt: { do0: 1, your0: 1 } },
                    { do: ['write', 'cloze'], your: ['order', 'write', 'combine', 'parts', 'storymap'], wrongAt: { do0: 1 } },
                    { do: ['sequence', 'cloze'], your: ['seqCycle', 'seqShow', 'evidence', 'combine', 'parts'], wrongAt: { do0: 1, your0: 1, your1: 1 } },
                    { do: ['voice', 'cloze'], your: ['order', 'voice', 'evidence', 'combine', 'parts'], wrongAt: { do0: 1, your1: 1 } },
                    { do: ['clock', 'cloze'], your: ['clockAdd', 'order', 'clock', 'evidence', 'combine'], wrongAt: { do0: 1, your0: 1 } },
                    { do: ['polygon', 'cloze'], your: ['polySquare', 'order', 'evidence', 'combine', 'parts'], wrongAt: { do0: 1, your0: 1 } },
                    { do: ['numberline', 'cloze'], your: ['nlDec', 'order', 'nlMixed', 'evidence', 'nlRound'], wrongAt: { do0: 1, your0: 1, your2: 1 } },
                    { do: ['ruler', 'cloze'], your: ['rulerCm', 'order', 'evidence', 'combine', 'parts'], wrongAt: { do0: 1, your0: 1 } },
                    { do: ['partition', 'cloze'], your: ['partNone', 'order', 'evidence', 'combine', 'parts'], wrongAt: { do0: 1, do1: 1 } },
                    { do: ['protractor', 'cloze'], your: ['protDraw', 'order', 'evidence', 'combine', 'parts'], wrongAt: { do0: 1, your0: 1 } },
                    { do: ['longdiv', 'cloze'], your: ['ldZero', 'order', 'evidence', 'combine', 'parts'], wrongAt: { do0: 1, your0: 1 } } ];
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
            const tiny = () => [...app.querySelectorAll('.obk [data-obk]')].filter(el => { const r = el.getBoundingClientRect(); return r.width > 0 && Math.min(r.width, r.height) < 44; });
            let small = tiny(); if (small.length) { await sleep(400); small = tiny(); }   /* a screen that is still animating in (or a word still snapping into place) is measured again: only a target that STAYS under 44 px fails */
            if (small.length) { const r = small[0].getBoundingClientRect(); err = d.type + ': a tap target is smaller than 44 px (' + small[0].className + ', ' + Math.round(r.width) + 'x' + Math.round(r.height) + ')'; break; }
            if (d.type === 'edit') { const hid = [...app.querySelectorAll('.cke-w[data-obk=w]')].filter(el => el.textContent.length > 3).find(el => { const r = el.getBoundingClientRect(); return [r.left + 1, r.right - 1].some(x => { const h = document.elementFromPoint(x, r.top + r.height / 2); return h && h.closest('.cke-w') && h.closest('.cke-w') !== el; }); });
              if (hid) { err = 'edit: the edge of "' + hid.textContent + '" is covered by the word next to it (a tap there hits the wrong word)'; break; } }
          if (d.type === 'organizer') out.shapes = Object.assign(out.shapes || {}, { [d.shape]: 1 });
            const shotKey = d.type === 'organizer' ? 'organizer-' + d.shape : d.type;
            if (window.__ckaShotsOn && !(window.__ckaShot || {})[shotKey]) { (window.__ckaShot = window.__ckaShot || {})[shotKey] = 1; out.shots.push(shotKey); window.__ckaWait = shotKey; for (let w = 0; w < 100 && window.__ckaWait; w++) await sleep(30); } }
          const wrong = !!plan.wrongAt[st + k.i] && !k.s.__w;
          const s0 = k.s, a = step(d, k.s, wrong);   /* s0: this activity's own state (after a finishing tap the player may already show the next one) */
          if (d.type === 'organizer' && !plan.wrongAt[key] && s0.misses) { err = 'organizer ' + d.shape + ': a right answer was marked wrong'; break; }
          if (d.type === 'organizer' && k.s === s0 && OBK.ready(d, s0) && document.documentElement.scrollWidth > innerWidth + 1) { err = 'organizer ' + d.shape + ': the filled chart scrolls sideways at ' + innerWidth + ' px'; break; }
          if (/^no |unknown/.test(a)) { err = st + ' ' + (k.i + 1) + ' (' + d.type + '): ' + a; break; }
          if (a === 'wrong' && d.type === 'organizer') { await sleep(10); if (!app.querySelector('.cko .obk-pulse, .cko-pool .obk-pulse')) { err = 'organizer ' + d.shape + ': no glow on the right card or box after a miss'; break; } }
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
  const missing = ['evidence', 'combine', 'storymap', 'parts', 'cloze', 'dictation', 'order', 'map', 'timeline', 'label', 'organizer', 'graph', 'fbar', 'write', 'area', 'edit', 'sequence', 'voice', 'clock', 'polygon', 'numberline', 'ruler', 'partition', 'protractor', 'longdiv'].filter(k => !r.kinds[k]);
  const noShape = ['chain', 'compare', 'web', 'mountain', 'page'].filter(k => !(r.shapes || {})[k]); if (!r.bad.length && noShape.length) fails.push('new activity kinds: organizer shapes never played: ' + noShape.join(', '));
  if (missing.length) fails.push('new activity kinds: never played: ' + missing.join(', '));
  if (!fails.length) oks.push('new activity kinds: evidence, combine, story map, word parts, fill the gap, dictation, story order, the build-a-map map, the timeline, label-the-picture, the organizer (chain, compare, web, mountain, page), build-a-graph (bar, picture, line plot), fraction bars, short writing (typed, checked for key ideas, then compared with one good way), cover-the-area, fix-the-mistakes (edit), real pictures put in order, read-it-out-loud (voice, microphone off), the clock (set the hands, elapsed time), draw-a-shape, the number line (cut, place, compare, round), the slide-to-0 ruler the protractor (measure, draw) and long division (round by round) play by tap inside the real lesson player to "mastered"; misses say what to do; bad data refused');
  return { fails, oks };
};
