/* Kriah brain (HoS 2026-12-14: "the assessment would be the actual learning itself ... as the kid is learning, it can be assessing ...
   where the issue is and how to fix it"). Plain-words plan: docs/kriah/KRIAH-ENGINE.md. Ladder data: docs/kriah/ladder.js.
   No screens here: this decides WHAT he does next and WHY, from every answer he gives. A screen (1.0 or 2.0) calls:
     const k = Kriah.create();           // one boy
     k.plan(day, {adult})                // today's session: [{item, mode, why}]
     k.options(item)                     // the taps to show, each tagged with what a wrong tap would mean
     k.record({item, mode, ok, code, ms, day})   // every answer, right or wrong, with its time
     k.holes()                           // where the hole is, what it probably means, how to fix it
     k.report()                          // the gap map for his rebbe and parents
   Every number below (targets, thresholds, intervals) is a starting point, to be tuned from real boys' answers. */
const L = require('./ladder-v0.js');

const BOX_DAYS = [0, 1, 2, 4, 7, 14, 30];   // spaced review: right AND fast moves him up a box; wrong sends him back to box 1
const STEP = Object.fromEntries(L.STEPS.map(s => [s.id, s]));
const TWIN_OF = {};                            // 'ב' -> [{other:'כ', kind, cue}]
L.TWINS.forEach(([a, b, kind, cue]) => { (TWIN_OF[a] = TWIN_OF[a] || []).push({ other: b, kind, cue }); (TWIN_OF[b] = TWIN_OF[b] || []).push({ other: a, kind, cue }); });
const NTWIN_OF = {};
L.NEKUDA_TWINS.forEach(([a, b, kind, cue]) => { (NTWIN_OF[a] = NTWIN_OF[a] || []).push({ other: b, kind, cue }); (NTWIN_OF[b] = NTWIN_OF[b] || []).push({ other: a, kind, cue }); });
const pairKey = (a, b) => [a, b].sort().join('|');

// What each hole means and how it is fixed. Written for a parent or rebbe; the boy never sees these words.
const HOLES = {
  PART: { means: 'He cannot read this beat because one of its parts (the letter or the nekuda) is not solid yet. The beat is not the problem.',
    fix: 'Go back to that one part: practice it alone until it is right and fast, then return to beats.', tonight: 'Point to the part and have him say its sound 5 times in a mix.' },
  TWIN: { means: 'He mixes up two look-alikes (or sound-alikes). He knows both; his brain filed them in the same drawer.',
    fix: 'Teach them apart: first the one he knows better alone, then the other alone, with a spoken cue of what to look for. Only when both are solid, a short contrast drill of just the two.',
    tonight: 'Say the cue together, then a row of 10 with only these two.' },
  BLEND: { means: 'He knows the letters and the nekudos, but does not slide them into one sound. He says the parts, not the beat.',
    fix: 'Blend sound into sound, never by names: hold the first sound and slide into the nekuda (mmm-aw = maw). Start with letters you can hold (m, l, sh, s, n).',
    tonight: 'Three beats, slide with your finger under them as he says them.' },
  EAR: { means: 'The gap is in hearing sounds, not in seeing letters: even with no page, he cannot put sounds together or pull them apart.',
    fix: 'Work with no page first: put sounds together and pull them apart out loud, a few minutes a day. Letters come back once his ear can do it.',
    tonight: 'Say "b ... aw" and have him say the beat. Then "what is baw without the b?"' },
  MEMORY: { means: 'He reads words he knows by heart much better than new words. He is remembering, not yet reading.',
    fix: 'Practice made-up words he cannot have memorized, beat by beat, with a card that uncovers one beat at a time.',
    tonight: 'Cover the word; uncover one beat at a time; he reads each beat before you show the next.' },
  GUESS: { means: 'He reads the first beat and guesses the rest of a word that starts the same.',
    fix: 'Slow down: every beat is read before the next is uncovered. Praise reading every beat, not speed, until the guessing stops.',
    tonight: 'Same uncover card, and ask "Show me where you saw that" when he guesses.' },
  ORDER: { means: 'He reads the right sounds in the wrong order (שם read as "mesh"): direction is not automatic yet.',
    fix: 'Finger under the first letter on the right every time; arrow on the card; read with a finger slide right to left.',
    tonight: 'Finger on the right letter before every word.' },
  SLOW: { means: 'He is right, but slow. Right-but-slow is the stage where things are forgotten: it is not finished.',
    fix: 'Short one-minute sprints on these items every day, with his own number on a chart, until he is right AND fast.',
    tonight: 'One-minute race on these items; write his number; beat it tomorrow.' },
  FORGET: { means: 'He gets it, then loses it after a day or two away. The learning is not overlearned yet.',
    fix: 'Shorter gaps between reviews for now, 2 extra days of practice past "right" before moving on, and no new items until the old ones hold.',
    tonight: 'Two minutes of yesterday\'s items before anything new.' },
  STUCK: { means: 'This step is not coming yet, though the steps under it are in place. The teaching step was too big.',
    fix: 'Teach it again from "I do", in smaller pieces, with fewer new items at a time.', tonight: 'Show one example, do one together, then let him do one.' },
  'ASK-ADULT': { means: 'He is slow across many steps, including the no-page sound tasks. This pattern is worth a closer look by a reading specialist.',
    fix: 'Keep the daily practice going. Ask the school\'s reading specialist to see him, and check vision and hearing.',
    tonight: 'Nothing different: short, daily, ending on a win.' },
};

function create(saved) {
  const S = saved || { items: {}, day: 0, placed: false, forgets: 0, reviewsAfterGap: 0 };
  const BANK = L.items(); const ITEM = Object.fromEntries(BANK.map(i => [i.id, i]));
  const st = id => S.items[id] || (S.items[id] = { tries: 0, hist: [], box: 0, due: 0, last: null });
  const targetMs = it => STEP[it.step].target * 1000;

  // ---- What a status means. RIGHT is not the finish line: FAST, and then STILL FAST after days away, is.
  function status(id) {
    const s = S.items[id]; if (!s || !s.tries) return s && s.box ? 'PLACED' : 'NEW';
    const h = s.hist.slice(-5); const right = h.filter(x => x.ok);
    if (right.length < 4) return 'LEARNING';
    const ms = right.map(x => x.ms).sort((a, b) => a - b)[Math.floor(right.length / 2)];
    if (ms > targetMs(ITEM[id])) return 'ACCURATE';
    return s.box >= 4 ? 'RETAINED' : 'FLUENT';
  }
  const solid = id => ['FLUENT', 'RETAINED'].includes(status(id));
  const stepItems = sid => BANK.filter(i => i.step === sid);
  function stepShare(sid, ok) { const xs = stepItems(sid); return xs.filter(i => ok(status(i.id))).length / xs.length; }
  const stepReady = sid => (STEP[sid].needs || []).every(n => S.placedSteps && S.placedSteps[n] || stepShare(n, x => x !== 'NEW' && x !== 'LEARNING') >= 0.8 || stepItems(n).length === 0);

  // ---- The taps to show. Every wrong tap is a twin, a guess, a turned-around word or "other", so a wrong answer tells us WHY.
  function options(id) {
    const it = ITEM[id], out = [{ show: it.show, code: 'RIGHT' }];
    if (it.letter && !it.nekuda) (TWIN_OF[it.letter] || []).forEach(t => out.push({ show: t.other, code: 'TWIN:' + pairKey(it.letter, t.other) }));
    if (it.nekuda && !it.letter) (NTWIN_OF[it.nekuda] || []).forEach(t => out.push({ show: t.other, code: 'NTWIN:' + pairKey(it.nekuda, t.other) }));
    if (it.letter && it.nekuda) {
      (TWIN_OF[it.letter] || []).slice(0, 1).forEach(t => out.push({ show: t.other + it.show.slice(it.letter.length), code: 'TWIN:' + pairKey(it.letter, t.other) }));
      (NTWIN_OF[it.nekuda] || []).slice(0, 1).forEach(t => out.push({ show: it.letter + '·' + t.other, code: 'NTWIN:' + pairKey(it.nekuda, t.other) }));
    }
    if (/^[CRF]/.test(it.step)) {
      const kin = BANK.find(o => o.step === it.step && o.id !== id && o.real && o.show[0] === it.show[0]);
      if (kin) out.push({ show: kin.show, code: 'GUESS' });
      out.push({ show: [...it.show].reverse().join(''), code: 'ORDER' });
    }
    // Always 4 wrong taps, filled with plain other choices, so one twin is at most a 1-in-4 random slip: a pattern must beat that.
    for (let n = 1; out.length < 5; n++) out.push({ show: '(other ' + n + ')', code: 'OTHER' });
    return out.slice(0, 5);
  }

  // ---- Every answer. code: what the wrong tap meant (from options), or what the listening adult tapped for read-aloud
  //      (TWIN:a|b, NTWIN:a|b, GUESS, ORDER, STUCK). 'teach' = I do: shown, not scored.
  function record(r) {
    const s = st(r.item); S.day = Math.max(S.day, r.day);
    if (r.mode === 'teach') { s.seen = (s.seen || 0) + 1; return; }
    const gap = s.last == null ? 0 : r.day - s.last;
    const wasRight = s.hist.length && s.hist[s.hist.length - 1].ok;   // he had it last time; does he still have it after days away?
    if (wasRight && gap >= 2) { S.reviewsAfterGap++; if (!r.ok) { S.forgets++; s.forgot = (s.forgot || 0) + 1; } }
    s.tries++; s.last = r.day; s.hist.push({ ok: r.ok, ms: r.ms, code: r.ok ? null : (r.code || 'OTHER'), day: r.day, mode: r.mode, afterGap: gap >= 2 });
    if (s.hist.length > 30) s.hist.shift();
    const fast = r.ms <= targetMs(ITEM[r.item]);
    if (!r.ok) s.box = 1; else if (fast) s.box = Math.min(6, s.box + 1); else s.box = Math.max(1, s.box);
    const days = BOX_DAYS[s.box];
    s.due = r.day + (S.forgetMode ? Math.ceil(days / 2) : days);
  }

  // ---- Where is the hole? Lowest steps first; a step is never blamed before the steps under it are checked.
  function holes() {
    const out = [], errs = {}, add = (type, where, evidence, extra) => out.push(Object.assign({ type, where, evidence }, HOLES[type], extra || {}));
    // Only recent answers count (last 10 per item), so a hole that is fixed goes away. A slip is not a pattern: a code counts
    // only when it is MUCH more common than a random wrong tap would make it.
    const recent = id => (S.items[id] ? S.items[id].hist.slice(-10).filter(h => h.mode !== 'teach') : []);
    Object.keys(S.items).forEach(id => recent(id).forEach(h => { if (!h.ok) (errs[h.code] = errs[h.code] || []).push(id); }));
    const triesOf = ids => ids.reduce((n, id) => n + recent(id).length, 0), missOf = ids => ids.reduce((n, id) => n + recent(id).filter(h => !h.ok).length, 0);

    // Twins: the same pair chosen again and again, far more than chance.
    Object.keys(errs).filter(c => /^N?TWIN:/.test(c)).forEach(c => {
      const [a, b] = c.split(':')[1].split('|'), n = errs[c].length;
      const ids = BANK.filter(i => [a, b].includes(i.letter) || [a, b].includes(i.nekuda)).map(i => i.id);   // every item with either twin in it
      if (n < 4 || n / triesOf(ids) < 0.15 || n / missOf(ids) < 0.5) return; const row = (c[0] === 'N' ? L.NEKUDA_TWINS : L.TWINS).find(t => pairKey(t[0], t[1]) === pairKey(a, b));
      add('TWIN', a + ' / ' + b, n + ' times he chose one for the other', { cue: row && row[3], kind: row && row[2] });
    });
    // Beats: blame the part first; only if both parts are solid is it blending; then check the ear.
    const beats = BANK.filter(i => i.step[0] === 'B' && S.items[i.id] && S.items[i.id].tries);
    const weakParts = new Set(); let blendMiss = 0, blendTry = 0;
    beats.forEach(i => { const hs = recent(i.id); const miss = hs.filter(h => !h.ok && !/TWIN/.test(h.code)).length;
      const lp = 'L:' + i.letter, np = 'N:' + i.nekuda;
      const shaky = x => S.items[x] && ['NEW', 'LEARNING'].includes(status(x)), ok = x => !['NEW', 'LEARNING'].includes(status(x));
      if (miss && shaky(lp)) weakParts.add(lp); else if (miss && shaky(np)) weakParts.add(np);
      else if (ok(lp) && ok(np)) { blendTry += hs.length; blendMiss += miss; } });
    weakParts.forEach(p => add('PART', ITEM[p].show, 'beats with ' + ITEM[p].show + ' fail and ' + ITEM[p].show + ' alone is not right yet'));
    if (blendTry >= 8 && blendMiss / blendTry > 0.3) {
      const ear = ['E3', 'E4'].flatMap(stepItems).map(i => S.items[i.id]).filter(Boolean).flatMap(s => s.hist);
      const earAcc = ear.length ? ear.filter(h => h.ok).length / ear.length : null;
      if (earAcc !== null && earAcc < 0.7) add('EAR', 'putting sounds together', 'letters and nekudos are right, beats miss ' + Math.round(100 * blendMiss / blendTry) + '%, and with no page he puts sounds together only ' + Math.round(100 * earAcc) + '% right');
      else add('BLEND', 'letter + nekuda into one beat', 'letters and nekudos are right but beats miss ' + Math.round(100 * blendMiss / blendTry) + '%' + (earAcc === null ? ' (ear check not done yet: give him E3)' : ''));
    }
    // Words: reading or remembering?
    ['C1', 'C2', 'R1', 'F1'].forEach(sid => {
      const hs = r => stepItems(sid).filter(i => i.real === r).flatMap(i => recent(i.id));
      const real = hs(true), made = hs(false); if (real.length < 4 || made.length < 4) return;
      const acc = a => a.filter(h => h.ok).length / a.length;
      if (acc(real) - acc(made) >= 0.3) add('MEMORY', STEP[sid].can, 'siddur words ' + Math.round(100 * acc(real)) + '% right, made-up words ' + Math.round(100 * acc(made)) + '%');
    });
    const words = BANK.filter(i => /^[CRF]/.test(i.step)).map(i => i.id), wt = triesOf(words), wm = missOf(words);
    const pattern = c => (errs[c] || []).length >= 3 && errs[c].length / wt >= 0.12 && errs[c].length / wm >= 0.5;
    if (pattern('GUESS')) add('GUESS', 'longer words', errs.GUESS.length + ' times he took a word that only starts the same');
    if (pattern('ORDER')) add('ORDER', 'right-to-left', errs.ORDER.length + ' times the sounds came in the wrong order');
    // A step that is just not coming: blame the ear if it is a no-page step; otherwise only if the steps under it are in place.
    // (The first try after days away is evidence about memory, not about learning, so it is left out here.)
    L.STEPS.forEach(sp => { const hs = stepItems(sp.id).flatMap(i => recent(i.id)).filter(h => !h.afterGap);
      const days = new Set(hs.map(h => h.day)).size;   // "not coming" means over several days, not one hard first day
      if (sp.stage === 0 ? (hs.length < 6 || days < 2) : (hs.length < 15 || days < 3)) return;
      if (hs.filter(h => h.ok).length / hs.length >= 0.6) return;
      if (sp.stage === 0) { if (!out.some(h => h.type === 'EAR')) add('EAR', sp.can, 'with no page, only ' + Math.round(100 * hs.filter(h => h.ok).length / hs.length) + '% right'); return; }
      const under = (sp.needs || []).every(n => stepItems(n).every(i => !['NEW', 'LEARNING'].includes(status(i.id))));
      if (under && !out.some(h => h.type === 'TWIN' || h.type === 'PART')) add('STUCK', sp.can, 'only ' + Math.round(100 * hs.filter(h => h.ok).length / hs.length) + '% right lately');
    });
    // Right but slow, per step.
    const slowSteps = [];
    L.STEPS.forEach(sp => { const hs = stepItems(sp.id).flatMap(i => (S.items[i.id] || { hist: [] }).hist.slice(-5)).filter(h => h.mode !== 'teach');
      if (hs.length < 6) return; const right = hs.filter(h => h.ok); if (right.length / hs.length < 0.85) return;
      const med = right.map(h => h.ms).sort((a, b) => a - b)[Math.floor(right.length / 2)];
      if (med > 1.3 * sp.target * 1000) slowSteps.push(sp); });
    slowSteps.forEach(sp => add('SLOW', sp.can, 'right, but his middle time is well over ' + sp.target + ' seconds'));
    if (S.reviewsAfterGap >= 8 && S.forgets / S.reviewsAfterGap >= 0.35) add('FORGET', 'after a day or two away', S.forgets + ' of ' + S.reviewsAfterGap + ' things he had mastered were lost after a gap');
    if (slowSteps.length >= 3 && new Set(slowSteps.map(s => s.stage)).size >= 2 && slowSteps.some(s => s.stage === 0)) add('ASK-ADULT', 'speed across the board', 'slow in ' + slowSteps.length + ' steps, including the no-page sound steps');
    const order = ['EAR', 'PART', 'TWIN', 'BLEND', 'STUCK', 'ORDER', 'MEMORY', 'GUESS', 'FORGET', 'SLOW', 'ASK-ADULT'];
    return out.sort((a, b) => order.indexOf(a.type) - order.indexOf(b.type));
  }

  // ---- Today's session (about 10 minutes): warm-up wins, reviews that are due, the fix for the top hole, at most a few
  //      new things (none while he is forgetting), a one-minute sprint, and an easy last item so he ends on a win.
  function plan(day, opt) {
    opt = opt || {}; const out = [], push = (id, mode, why) => out.push({ item: id, mode: mode || (opt.adult && out.length % 3 === 2 ? 'aloud' : 'tap'), why });
    if (!S.placed) { // First day: a short climb up the ladder. It is not a test he passes or fails: it only decides where to start.
      L.STEPS.filter(s => s.stage <= 4).forEach(sp => stepItems(sp.id).slice(0, 2).forEach(i => push(i.id, 'tap', 'starting point')));
      return out;
    }
    const H = holes(); S.forgetMode = H.some(h => h.type === 'FORGET');
    const known = BANK.filter(i => solid(i.id)), shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
    shuffle(known).slice(0, 3).forEach(i => push(i.id, 'tap', 'warm-up win'));
    BANK.filter(i => S.items[i.id] && (S.items[i.id].tries || S.items[i.id].box) && S.items[i.id].due <= day).sort((a, b) => S.items[a.id].due - S.items[b.id].due)
      .slice(0, 14).forEach(i => push(i.id, null, 'review: due today'));
    const top = H[0];
    if (top) {
      const why = 'fix: ' + top.type;
      if (top.type === 'TWIN') {
        const [a, b] = top.where.split(' / '); const ia = BANK.find(i => (i.letter === a && !i.nekuda) || (i.nekuda === a && !i.letter)), ib = BANK.find(i => (i.letter === b && !i.nekuda) || (i.nekuda === b && !i.letter));
        const pair = [ia, ib].filter(Boolean);
        const weak = pair.filter(i => !solid(i.id));
        if (weak.length === 2) { push(weak[0].id, 'teach', why + ' (one at a time)'); for (let n = 0; n < 4; n++) push(weak[0].id, 'tap', why); }
        else for (let n = 0; n < 8; n++) push(pair[(Math.random() * pair.length) | 0].id, 'tap', why + ' (contrast drill)');
      } else if (top.type === 'PART') { const p = BANK.find(i => i.show === top.where && !i.nekuda || i.show === top.where); for (let n = 0; n < 5; n++) push(p.id, 'tap', why); }
      else if (top.type === 'STUCK') { const sp = L.STEPS.find(x => x.can === top.where); stepItems(sp.id).slice(0, 3).forEach(i => { push(i.id, 'teach', why); push(i.id, 'tap', why); }); }
      else if (top.type === 'EAR') ['E3', 'E4'].flatMap(stepItems).forEach(i => push(i.id, 'tap', why));
      else if (top.type === 'BLEND') stepItems('B1').slice(0, 5).forEach(i => { push(i.id, 'teach', why + ' (slide)'); push(i.id, 'aloud', why); });
      else if (['MEMORY', 'GUESS', 'ORDER'].includes(top.type)) BANK.filter(i => /^[CRF]/.test(i.step) && !i.real && S.items[i.id]).slice(0, 5).forEach(i => push(i.id, 'aloud', why + ' (uncover one beat at a time)'));
    }
    // New: from the lowest step he is ready for; a twin waits until its partner is RETAINED; none while forgetting.
    const maxNew = S.forgetMode ? 0 : (top && top.type !== 'SLOW' ? 1 : 3);
    const fresh = BANK.filter(i => status(i.id) === 'NEW' && stepReady(i.step) && !(TWIN_OF[i.letter] || []).some(t => {
      const o = BANK.find(x => x.letter === t.other && !x.nekuda); return o && S.items[o.id] && S.items[o.id].tries && status(o.id) !== 'RETAINED'; }));
    fresh.sort((a, b) => STEP[a.step].stage - STEP[b.step].stage).slice(0, maxNew).forEach(i => { push(i.id, 'teach', 'new: I do'); push(i.id, 'tap', 'new: we do'); push(i.id, 'tap', 'new: you do'); });
    const sprint = BANK.filter(i => ['ACCURATE', 'FLUENT'].includes(status(i.id)));
    for (let n = 0; n < Math.min(10, sprint.length * 2); n++) push(sprint[n % sprint.length].id, 'sprint', 'one-minute sprint');
    if (known.length) push(known[0].id, 'tap', 'last one: an easy win');
    return out;
  }
  function finishPlacement() { // after the first day: steps he got fully right are "placed" (they still come back in review to prove it)
    S.placed = true; S.placedSteps = {};
    L.STEPS.forEach(sp => { const tried = stepItems(sp.id).filter(i => S.items[i.id] && S.items[i.id].tries);
      if (tried.length && tried.every(i => S.items[i.id].hist.every(h => h.ok))) { S.placedSteps[sp.id] = true;
        stepItems(sp.id).forEach(i => { const s = st(i.id); if (!s.tries) { s.box = 2; s.due = S.day + 1; s.tries = 0; } }); } });
  }
  function report() {
    const map = L.STEPS.map(sp => { const xs = stepItems(sp.id); const tried = xs.filter(i => S.items[i.id] && S.items[i.id].tries);
      const share = ok => tried.filter(i => ok(status(i.id))).length / Math.max(1, tried.length);
      const g = share(x => x === 'RETAINED' || x === 'FLUENT'); const y = share(x => x === 'ACCURATE');
      return { step: sp.id, can: sp.can, light: !tried.length ? (S.placedSteps && S.placedSteps[sp.id] ? 'placed' : 'not yet') : g >= 0.8 ? 'green' : g + y >= 0.6 ? 'yellow' : 'red' }; });
    return { map, holes: holes() };
  }
  return { state: S, options, record, holes, plan, finishPlacement, report, status, items: BANK };
}

module.exports = { create, HOLES };
