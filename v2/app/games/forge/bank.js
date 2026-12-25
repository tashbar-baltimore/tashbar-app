/* v2/app/games/forge/bank.js: WORDSMITH'S FORGE, the words (seat ADV-FORGE, 2026-12-25).
   Every word comes from Mrs. Khaver's Words Books units that teach word parts:
     Chapter 1 "Not and again"  Level 4 Unit 6 (un, in, re, sub) and Level 5 Unit 17 (un, dis, non, re, under, sub, over, mis)
     Chapter 2 "Endings"        Level 5 Unit 21 (ly, ful, ion, ous, ic, able, ty, ness) and Level 4 Unit 28 (prefix and suffix)
     Chapter 3 "Carry, look, pull" Level 5 Unit 26 (the roots port, spect, tract)
     Chapter 4 "One, two, three"   Level 5 Unit 27 (uni, bi, tri)
   Three kinds of order (each is a different thing he does with his hands):
     build: a villager says what he needs (the meaning). He takes the parts off the racks and joins them at the anvil.
     stamp: the hot bar shows base + ending. He stamps the whole word, letter by letter, with the right spelling change.
     split: a broken tool comes in. He cuts the word at its joins (prefix | base | ending); the pieces go back on the racks.
   Each order: kind, word, parts [{t, k:'pre'|'base'|'suf', mean}], need (the villager's line, plain words), and for build the rack offer
   (the right parts and a few others, each a real part). why(order, answer) names the slip in one short line (10 words or fewer). */
(function () {
  const P = (t, k, mean) => ({ t, k, mean });
  /* the parts and what they mean (only what the units teach) */
  const PRE = { un: 'not', in: 'not', dis: 'not', non: 'not', re: 'again', mis: 'wrong', under: 'under', over: 'too much', sub: 'under',
    trans: 'across', ex: 'out', im: 'in', at: 'toward', uni: 'one', bi: 'two', tri: 'three' };
  const pre = (t, mean) => P(t, 'pre', mean || PRE[t] || '');
  const base = (t, mean) => P(t, 'base', mean || '');
  const suf = (t, mean) => P(t, 'suf', mean || '');

  /* ---------------- Chapter 1: not and again ---------------- */
  const C1 = {
    build: [
      { word: 'unsafe', parts: [pre('un'), base('safe')], need: 'I need a word that means not safe.' },
      { word: 'unfriendly', parts: [pre('un'), base('friendly')], need: 'I need a word that means not friendly.' },
      { word: 'unfinished', parts: [pre('un'), base('finished')], need: 'I need a word that means not finished.' },
      { word: 'unaware', parts: [pre('un'), base('aware')], need: 'I need a word that means not aware.' },
      { word: 'incorrect', parts: [pre('in'), base('correct')], need: 'I need a word that means not correct.' },
      { word: 'incomplete', parts: [pre('in'), base('complete')], need: 'I need a word that means not complete.' },
      { word: 'dishonest', parts: [pre('dis'), base('honest')], need: 'I need a word that means not honest.' },
      { word: 'refill', parts: [pre('re'), base('fill')], need: 'I need a word that means fill again.' },
      { word: 'retell', parts: [pre('re'), base('tell')], need: 'I need a word that means tell again.' },
      { word: 'regain', parts: [pre('re'), base('gain')], need: 'I need a word that means gain again.' },
      { word: 'refreeze', parts: [pre('re'), base('freeze')], need: 'I need a word that means freeze again.' },
      { word: 'rewrap', parts: [pre('re'), base('wrap')], need: 'I need a word that means wrap again.' },
      { word: 'reunite', parts: [pre('re'), base('unite')], need: 'I need a word that means unite again.' },
      { word: 'underwater', parts: [pre('under'), base('water')], need: 'I need a word that means under the water.' },
      { word: 'misguide', parts: [pre('mis'), base('guide')], need: 'I need a word that means guide the wrong way.' }
    ],
    stamp: [
      { word: 'unnatural', parts: [pre('un'), base('natural')], rule: 'Keep both n’s.' },
      { word: 'misspell', parts: [pre('mis'), base('spell')], rule: 'Keep both s’s.' },
      { word: 'nonspecific', parts: [pre('non'), base('specific')], rule: 'Keep the whole base.' },
      { word: 'rediscover', parts: [pre('re'), base('discover')], rule: 'Keep the whole base.' },
      { word: 'submerge', parts: [pre('sub'), base('merge')], rule: 'Keep the whole base.' }
    ],
    split: [
      { word: 'unimportant', parts: [pre('un'), base('important')] },
      { word: 'disconnect', parts: [pre('dis'), base('connect')] },
      { word: 'unblock', parts: [pre('un'), base('block')] },
      { word: 'subway', parts: [pre('sub'), base('way')] },
      { word: 'replenish', parts: [pre('re'), base('plenish')], skip: true },   /* "plenish" is not a word he knows: not used */
      { word: 'discourage', parts: [pre('dis'), base('courage')] },
      { word: 'unpack', parts: [pre('un'), base('pack')] }
    ].filter((o) => !o.skip)
  };

  /* ---------------- Chapter 2: endings (the spelling change at the join) ---------------- */
  const C2 = {
    stamp: [
      { word: 'carefully', parts: [base('care'), suf('ful'), suf('ly')], rule: 'care + ful + ly: two l’s.' },
      { word: 'usually', parts: [base('usual'), suf('ly')], rule: 'usual ends with l. Add ly: two l’s.' },
      { word: 'finally', parts: [base('final'), suf('ly')], rule: 'final ends with l. Add ly: two l’s.' },
      { word: 'eventually', parts: [base('eventual'), suf('ly')], rule: 'eventual ends with l. Add ly: two l’s.' },
      { word: 'completely', parts: [base('complete'), suf('ly')], rule: 'ly starts with a consonant. Keep the e.' },
      { word: 'safety', parts: [base('safe'), suf('ty')], rule: 'ty starts with a consonant. Keep the e.' },
      { word: 'happily', parts: [base('happy'), suf('ly')], rule: 'happy ends with y. Change y to i.' },
      { word: 'furious', parts: [base('fury'), suf('ous')], rule: 'fury ends with y. Change y to i.' },
      { word: 'microscopic', parts: [base('microscope'), suf('ic')], rule: 'ic starts with a vowel. Drop the e.' },
      { word: 'activity', parts: [base('active'), suf('ity')], rule: 'ity starts with a vowel. Drop the e.' },
      { word: 'allergic', parts: [base('allergy'), suf('ic')], rule: 'ic starts with a vowel. The y goes.' },
      { word: 'eruption', parts: [base('erupt'), suf('ion')], rule: 'erupt + ion. No change.' },
      { word: 'direction', parts: [base('direct'), suf('ion')], rule: 'direct + ion. No change.' },
      { word: 'forgetful', parts: [base('forget'), suf('ful')], rule: 'forget + ful. One l in ful.' },
      { word: 'comfortable', parts: [base('comfort'), suf('able')], rule: 'comfort + able. No change.' },
      { word: 'sickness', parts: [base('sick'), suf('ness')], rule: 'sick + ness. No change.' },
      { word: 'kindly', parts: [base('kind'), suf('ly')], rule: 'kind + ly. No change.' }
    ],
    build: [
      { word: 'careful', parts: [base('care'), suf('ful', 'full of')], need: 'I need a word that means full of care.' },
      { word: 'forgetful', parts: [base('forget'), suf('ful', 'full of')], need: 'I need a word for someone who forgets a lot.' },
      { word: 'sickness', parts: [base('sick'), suf('ness', 'being')], need: 'I need a word that means being sick.' },
      { word: 'kindness', parts: [base('kind'), suf('ness', 'being')], need: 'I need a word that means being kind.' },
      { word: 'comfortable', parts: [base('comfort'), suf('able', 'can')], need: 'I need a word for a chair that gives comfort.' },
      { word: 'kindly', parts: [base('kind'), suf('ly', 'in a way')], need: 'I need a word that means in a kind way.' },
      { word: 'unkind', parts: [pre('un'), base('kind')], need: 'I need a word that means not kind.' }
    ],
    split: [
      { word: 'unkindly', parts: [pre('un'), base('kind'), suf('ly')] },
      { word: 'reaction', parts: [pre('re'), base('act'), suf('ion')] },
      { word: 'unchanged', parts: [pre('un'), base('change'), suf('d')], skip: true },   /* "d" alone is not taught as an ending here */
      { word: 'carefully', parts: [base('care'), suf('ful'), suf('ly')] },
      { word: 'direction', parts: [base('direct'), suf('ion')] },
      { word: 'kindness', parts: [base('kind'), suf('ness')] },
      { word: 'action', parts: [base('act'), suf('ion')] }
    ].filter((o) => !o.skip)
  };

  /* ---------------- Chapter 3: carry, look, pull (the roots) ---------------- */
  const R = { port: 'carry', spect: 'look', tract: 'pull' };
  const root = (t) => P(t, 'base', R[t]);
  const C3 = {
    build: [
      { word: 'transport', parts: [pre('trans'), root('port')], need: 'I need a word that means carry across.' },
      { word: 'export', parts: [pre('ex'), root('port')], need: 'I need a word that means carry out of the land.' },
      { word: 'import', parts: [pre('im'), root('port')], need: 'I need a word that means carry into the land.' },
      { word: 'portable', parts: [root('port'), suf('able', 'can')], need: 'I need a word that means it can be carried.' },
      { word: 'inspect', parts: [pre('in', 'into'), root('spect')], need: 'I need a word that means look into it closely.' },
      { word: 'inspector', parts: [pre('in', 'into'), root('spect'), suf('or', 'a person who')], need: 'I need a word for a man who looks closely at things.' },
      { word: 'spectator', parts: [root('spect'), suf('ator', 'a person who')], need: 'I need a word for a person who looks at a game.' },
      { word: 'tractor', parts: [root('tract'), suf('or', 'a thing that')], need: 'I need a word for a machine that pulls.' },
      { word: 'distract', parts: [pre('dis', 'away'), root('tract')], need: 'I need a word that means pull his mind away.' },
      { word: 'subtraction', parts: [pre('sub', 'under or away'), root('tract'), suf('ion')], need: 'I need a word for taking away numbers.' },
      { word: 'attraction', parts: [pre('at'), root('tract'), suf('ion')], need: 'I need a word for something that pulls people to it.' }
    ],
    stamp: [
      { word: 'transportation', parts: [pre('trans'), root('port'), suf('ation')], rule: 'trans + port + ation. No change.' },
      { word: 'respect', parts: [pre('re', 'back'), root('spect')], rule: 're + spect. No change.' },
      { word: 'attraction', parts: [pre('at'), root('tract'), suf('ion')], rule: 'at + tract: two t’s.' }
    ],
    split: [
      { word: 'inspector', parts: [pre('in', 'into'), root('spect'), suf('or')] },
      { word: 'transportation', parts: [pre('trans'), root('port'), suf('ation')] },
      { word: 'distract', parts: [pre('dis', 'away'), root('tract')] },
      { word: 'portable', parts: [root('port'), suf('able')] },
      { word: 'export', parts: [pre('ex'), root('port')] },
      { word: 'tractor', parts: [root('tract'), suf('or')] }
    ]
  };

  /* ---------------- Chapter 4: one, two, three ---------------- */
  const C4 = {
    build: [
      { word: 'unicycle', parts: [pre('uni'), base('cycle', 'wheel')], need: 'I need a word for a bike with one wheel.' },
      { word: 'bicycle', parts: [pre('bi'), base('cycle', 'wheel')], need: 'I need a word for a bike with two wheels.' },
      { word: 'tricycle', parts: [pre('tri'), base('cycle', 'wheel')], need: 'I need a word for a bike with three wheels.' },
      { word: 'tripod', parts: [pre('tri'), base('pod', 'foot')], need: 'I need a word for a stand with three feet.' },
      { word: 'biweekly', parts: [pre('bi'), base('weekly')], need: 'I need a word that means every two weeks.' },
      { word: 'triangle', parts: [pre('tri'), base('angle')], need: 'I need a word for a shape with three angles.' },
      { word: 'bisect', parts: [pre('bi'), base('sect', 'cut')], need: 'I need a word that means cut into two parts.' },
      { word: 'triple', parts: [pre('tri'), base('ple')], need: 'I need a word that means three times as much.', skip: true }
    ].filter((o) => !o.skip),
    stamp: [
      { word: 'binoculars', parts: [pre('bi'), base('noculars')], skip: true },
      { word: 'unison', parts: [pre('uni'), base('son')], skip: true },
      { word: 'unify', parts: [pre('uni'), suf('fy')], skip: true }
    ].filter((o) => !o.skip),
    split: [
      { word: 'tricycle', parts: [pre('tri'), base('cycle')] },
      { word: 'bicycle', parts: [pre('bi'), base('cycle')] },
      { word: 'unicycle', parts: [pre('uni'), base('cycle')] },
      { word: 'triangle', parts: [pre('tri'), base('angle')] },
      { word: 'biweekly', parts: [pre('bi'), base('week'), suf('ly')] },
      { word: 'tripod', parts: [pre('tri'), base('pod')] }
    ]
  };

  /* each chapter: two rounds of three orders and its machine. The order of kinds is the plan below (build first: he learns the parts). */
  const CH = [
    { id: 1, name: 'Not and again', unit: 'g5-ws17', units: ['g4-ws6', 'g5-ws17', 'WS.G4.U06', 'WS.G5.U17'], machine: 'bridge', set: C1, plan: [['build', 'build', 'split'], ['build', 'stamp', 'split']],
      goal: 'The bridge over the stream is broken. Forge six planks!', fix: 'The bridge is fixed! The village can cross.' },
    { id: 2, name: 'Endings', unit: 'g5-ws21', units: ['g5-ws21', 'g4-ws28', 'WS.G5.U21', 'WS.G4.U28'], machine: 'wheel', set: C2, plan: [['stamp', 'build', 'stamp'], ['stamp', 'split', 'stamp']],
      goal: 'The mill wheel lost its paddles. Forge six new ones!', fix: 'The mill wheel turns! There is flour again.' },
    { id: 3, name: 'Carry, look, pull', unit: 'g5-ws26', units: ['g5-ws26', 'WS.G5.U26'], machine: 'arch', set: C3, plan: [['build', 'build', 'split'], ['build', 'stamp', 'split']],
      goal: 'The stones fell out of the village gate. Forge six stones!', fix: 'The gate stands! The wagons can come in.' },
    { id: 4, name: 'One, two, three', unit: 'g5-ws27', units: ['g5-ws27', 'WS.G5.U27'], machine: 'lamps', set: C4, plan: [['build', 'build', 'split'], ['build', 'split', 'build']],
      goal: 'The road lamps are dark. Forge six lamps!', fix: 'The road is lit! Everyone gets home safe.' }
  ];

  /* the racks: every part that can hang there in a chapter (right parts plus real parts from the same chapter) */
  function rackFor(ch) { const seen = {}, out = { pre: [], base: [], suf: [] };
    ['build', 'split', 'stamp'].forEach((k) => (ch.set[k] || []).forEach((o) => o.parts.forEach((p) => { const key = p.k + ':' + p.t; if (!seen[key]) { seen[key] = 1; out[p.k].push(p); } })));
    return out; }

  let seed = 1; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const shuf = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* the offer on the racks for one build order: its parts, plus others of the same kind (at most 5 on a rack) */
  function offer(ch, o) { const all = rackFor(ch), racks = { pre: [], base: [], suf: [] };
    ['pre', 'base', 'suf'].forEach((k) => { const need = o.parts.filter((p) => p.k === k), rest = shuf(all[k].filter((p) => !need.some((n) => n.t === p.t)));
      if (!need.length && k === 'suf' && !o.parts.some((p) => p.k === 'suf')) { racks[k] = shuf(rest).slice(0, 3); return; }
      racks[k] = shuf(need.concat(rest.slice(0, Math.max(0, (k === 'base' ? 4 : 4) - need.length)))); });
    /* "not" in the meaning: make sure another "not" prefix hangs there too (un / in / dis is the real choice) */
    if (o.parts.some((p) => p.k === 'pre' && p.mean === 'not')) ['un', 'in', 'dis'].forEach((t) => { if (!racks.pre.some((p) => p.t === t) && racks.pre.length < 6) racks.pre.push(pre(t)); });
    return racks; }

  function make(n, kind, used) {
    const ch = CH[n - 1], list = (ch.set[kind] || []).filter((o) => !used || !used[o.word]);
    const src = list.length ? list : ch.set[kind];
    const o = JSON.parse(JSON.stringify(pick(src)));
    o.kind = kind; o.ch = n;
    if (kind === 'build') o.racks = offer(ch, o);
    if (kind === 'split') { let at = 0; o.cuts = []; o.parts.forEach((p, i) => { at += p.t.length; if (i < o.parts.length - 1) o.cuts.push(at); }); }
    o.how = how(o);
    return o; }
  function how(o) {
    if (o.kind === 'build') { const np = o.parts.find((p) => p.k === 'pre' && p.mean === 'not'), nb = o.parts.find((p) => p.k === 'base');
      const say = np && nb ? ['Say each: ' + ['un', 'in', 'dis'].map((t) => t + nb.t).join(', ') + '. Which is a real word?'] : [];   /* REV-ADV-FORGE SHOULD: un, in or dis is chosen by ear */
      return ['Find what each word part means.', o.parts.map((p) => p.t + (p.mean ? ' = ' + p.mean : '')).join(', ') + '.'].concat(say, ['Take ' + o.parts.map((p) => p.t).join(' + ') + '.', 'Join them: ' + o.word + '.']); }
    if (o.kind === 'stamp') return ['Say the parts: ' + o.parts.map((p) => p.t).join(' + ') + '.', o.rule, 'Spell it: ' + o.word.split('').join('-') + '.'];
    return ['Find the base word first.', 'Cut off what comes before it and after it.', o.parts.length + ' parts: ' + o.parts.map((p) => p.t).join(' | ') + '.']; }

  function round(n, s) {
    if (s != null) seed = s % 2147483646 + 1; else seed = (Date.now() % 2147483646) + 1;
    const ch = CH[n - 1], used = {};
    const rounds = ch.plan.map((row) => row.map((k) => { const o = make(n, k, used); used[o.word] = 1; return o; }));
    if (n === 1) rounds[0].forEach((o, i) => { if (i < 3) o.watch = (rounds[0].findIndex((x) => x.kind === o.kind) === i); });   /* Chapter 1: the first of each kind is shown first (Watch me) */
    return { ch, rounds }; }

  /* why: one short line that names the real slip (10 words or fewer) */
  function why(o, a) {
    if (o.kind === 'build') {
      const got = a || [], want = o.parts;
      const gp = got.find((p) => p.k === 'pre'), wp = want.find((p) => p.k === 'pre');
      const gb = got.find((p) => p.k === 'base'), wb = want.find((p) => p.k === 'base');
      const gs = got.find((p) => p.k === 'suf'), ws = want.find((p) => p.k === 'suf');
      if (wp && gp && gp.t !== wp.t) {
        if (PRE[gp.t] === wp.mean) return gp.t + wb.t + ' is not a word. Say ' + o.word + '.';
        return gp.t + ' means ' + (gp.mean || PRE[gp.t]) + '. You need ' + wp.mean + ': ' + wp.t + '.'; }
      if (wp && !gp) return 'Add the part that means ' + wp.mean + '.';
      if (!wp && gp) return o.word + ' has no part in front.';
      if (wb && gb && gb.t !== wb.t) return 'That says ' + gb.t + '. He asked for ' + (wb.mean || wb.t) + '.';
      if (ws && gs && gs.t !== ws.t) return gs.t + ' does not fit. Use ' + ws.t + '.';
      if (ws && !gs) return 'Add the ending ' + ws.t + '.';
      if (!ws && gs) return o.word + ' has no ending.';
      return 'Check each part. Say ' + o.word + '.'; }
    if (o.kind === 'stamp') { const w = o.word, t = String(a || '');
      const base0 = o.parts[0].k === 'base' ? o.parts[0].t : (o.parts[1] || {}).t || '';
      if (t.replace(/(.)\1/g, '$1') === w.replace(/(.)\1/g, '$1') && t.length < w.length) return /two/.test(o.rule) ? o.rule : 'You lost a letter at the join.';
      if (/y$/.test(base0) && t.indexOf(base0) >= 0 && w.indexOf(base0) < 0) return 'Change the y to i. ' + w + '.';
      if (/e$/.test(base0) && t.indexOf(base0) >= 0 && w.indexOf(base0) < 0) return 'Drop the e. ' + w + '.';
      if (/e$/.test(base0) && t.indexOf(base0) < 0 && w.indexOf(base0) >= 0) return 'Keep the e. ' + w + '.';
      if (t.length > w.length) return 'One letter too many. Spell ' + w + '.';
      return o.rule; }
    /* split: a = the cut places he made */
    const cuts = (a || []).slice().sort((x, y) => x - y), want = o.cuts;
    const b = o.parts.find((p) => p.k === 'base');
    if (cuts.length < want.length) return 'One more cut. Find ' + b.t + '.';
    return 'The base word is ' + b.t + '. Cut around it.'; }

  window.FORGEBANK = { CH, PRE, round, make, why, rackFor, offer, get seed() { return seed; } };
})();
