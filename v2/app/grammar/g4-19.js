/* v2/app/grammar/g4-19.js: Grammar Level 4, Lesson 19: Helpers can, may, must (GRAM.L04.18). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against words that could break them):
   - can: he is able to (Cody can steer). must: he has to, it is a rule (everyone must wear a vest).
   - may: he is allowed to (you may ring the bell), or maybe (it may rain). The sentence tells which.
   - After can, may, must: the plain verb, with no -s and no -ed (can swim, not can swims).
   Left out on purpose: can for leave (Can I go?): in a pick, can and may would both be right, so a "which helper fits"
   never asks for leave; must for "surely" (it must be late); might, should, could (later). Every "which helper fits"
   says why in the sentence (it is the rule; he is strong; we are not sure).
   Builds on: Level 4, Lesson 15: main and helping verbs.
   Engine: gr-unit.js. Story: Book B5, The Lighthouse (the rules at the light, the fog bell). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var MEANS = 'What does the helper mean here?';
var M4 = ['Able to.', 'Has to.', 'Allowed to.', 'Might happen.'];
var HT = 'Tap every helper: can, may or must.';
var TW = 'Tap every verb that is wrong.';
var FITM = 'Which helper fits?';
var MB = 'Build it. Helper first, then the verb.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  /* CHECK2 (docs/v2-all/program/tworight.js, 2026-12-18): other right orders the tiles make */
  alt2: {"It may rain tonight.":["Tonight it may rain."]},
  id: 'gr-g4-19', shufPicks: true, code: 'GRAM.L04.18',
  skill: 'I can use can, may and must.',
  builds: 'Level 4, Lesson 15: main and helping verbs',
  game: { game: 'switch-yard', skill: 'GRAM.L04.18' },
  alt: {},
  photos: [['/pics/core-c45-b5-ch2.webp', 'The workboat in steep waves; Reb Shimon on the radio'], ['/pics/core-c45-b5-ch12.webp', 'A boy rings the fog bell at sunset'], ['/pics/core-c45-b5-ch9.webp', 'Captain Turner shakes hands with the boys; Cody beside him']],
  hook: { label: 'Can and must', title: 'Helpers that <em>change the meaning</em>',
    pic: '/pics/core-c45-b5-ch2.webp', alt: 'The workboat in steep waves; Reb Shimon on the radio',
    pair: [{ text: 'Cody <b>can</b> steer the boat.' }, { text: 'The boys <b>must</b> wear life vests.' }], point: '<b>Can</b> means he is able to. <b>Must</b> means they have to.',
    lines: ['Cody <b>can</b> steer the boat.', 'The boys <b>must</b> wear life vests.', 'Today: <b>can</b>, <b>may</b> and <b>must</b>.'] },
  hookb: P('What does must mean here?', '<b>The boys must wear life vests.</b>', ['They are able to.', 'They have to.', 'Maybe they will.'], 1, '<b>Must</b>: it is a rule. They <b>have to</b>.', { keep: true, pay: 'They have to!' }),
  warm: [
    P('Which past verb is right?', '<b>Yesterday, Cody ___ a crab.</b> (catch)', ['catched', 'caught', 'caughted'], 1, 'Catch changes: <b>caught</b>.'),
    T('Reb Shimon is lighting the lamp.', ['is', 'lighting'], 'Tap every word of the verb.', 'The verb: <b>is lighting</b>.')
  ],
  teach: [
    { label: 'can', title: '<em>Can</em>: he is able to.', text: 'Cody can tie a strong knot.',
      steps: [['<b>Can</b> means he is able to do it.', [1], 'hA'], ['<b>Tie</b> is the main verb.', [2], 'hD'], ['No -s after can: can tie, not can ties.', []]],
      end: 'Can plus a verb: he is able to.' },
    { label: 'must', title: '<em>Must</em>: he has to.', text: 'Everyone must wear a life vest.',
      steps: [['<b>Must</b> means it is a rule.', [1], 'hA'], ['<b>Wear</b> is the main verb.', [2], 'hD'], ['It is not a choice. He has to.', []]],
      end: 'Must plus a verb: he has to.' },
    { label: 'may', title: '<em>May</em>: allowed, or maybe.', text: 'You may ring the bell. It may rain.',
      steps: [['<b>May ring</b>: he is allowed to.', [1, 2], 'hA'], ['<b>May rain</b>: maybe it will.', [7, 8], 'hB'], ['Read the sentence to know which.', []]],
      end: 'May means allowed to, or maybe. The sentence tells you.' }
  ],
  we: [
    P(MEANS, '<b>Nosson can row the boat.</b>', M4, 0, '<b>Can</b>: he is able to row.', { keep: true, hint: 'Is it a rule, or is he able?' }),
    T('Cody can swim, and we must wait.', ['can', 'must'], HT, 'Helpers: <b>can</b> swim, <b>must</b> wait.', { hint: 'Find can, may or must.' }),
    B('Avrumi can climb the stairs.', MB, 'Can plus the plain verb: <b>can climb</b>.', ['climbs', 'climbed'], { show: S('Avrumi ___ the stairs. (can, climb)'), hint: 'No -s after can.' }),
    W('Who is right?', '<b>Cody can ___ the boat.</b>', ['Dovid', 'steer'], ['Avrumi', 'steers'], 0, 'After can, the plain verb: <b>can steer</b>.', { c: ['Yehuda', 'steered'], pay: 'Dovid got it!' })
  ],
  levels: ['Level 1: what does it mean?', 'Level 2: pick and fix', 'Level 3: build it with a helper'],
  L1: [
    P(MEANS, '<b>The boys must stay inside.</b>', M4, 1, '<b>Must</b>: it is a rule. They have to.', { keep: true }),
    P(MEANS, '<b>Reb Shimon can fix the lamp.</b>', M4, 0, '<b>Can</b>: he is able to.', { keep: true }),
    P(MEANS, '<b>Yes, you may ring the bell now.</b>', M4, 2, '<b>May</b> here: he is allowed to.', { keep: true }),
    P(MEANS, '<b>It may snow tonight.</b>', M4, 3, '<b>May</b> here: maybe. It might happen.', { keep: true }),
    P(MEANS, '<b>We must close the hatch.</b>', M4, 1, '<b>Must</b>: we have to.', { keep: true }),
    P(MEANS, '<b>Dovid can read the old map.</b>', M4, 0, '<b>Can</b>: he is able to.', { keep: true })
  ],
  L2: [
    T('Cody can swims, and we must waits.', ['swims', 'waits'], TW, 'After can and must, no -s: <b>can swim</b>, <b>must wait</b>.'),
    P(FITM, '<b>It is the rule. Everyone ___ wear a vest.</b>', ['can', 'may', 'must'], 2, 'A rule: <b>must</b>.'),
    T('You may rings the bell, and Dovid must helps.', ['rings', 'helps'], TW, 'After may and must, no -s: <b>may ring</b>, <b>must help</b>.'),
    P(FITM, '<b>Cody is strong. He ___ lift the net.</b>', ['must', 'can', 'may'], 1, 'He is strong, so he is able: <b>can</b>.'),
    P(FITM, '<b>We are not sure. It ___ rain later.</b>', ['must', 'may', 'can'], 1, 'Not sure: maybe. <b>May</b>.'),
    T('The boys must rows hard, and Cody can steers.', ['rows', 'steers'], TW, 'No -s after a helper: <b>must row</b>, <b>can steer</b>.')
  ],
  L3: [
    B('Cody can steer the boat.', MB, '<b>Can steer</b>: no -s.', ['steers', 'steered'], { show: S('Cody ___ the boat. (can, steer)') }),
    B('Everyone must wear a vest.', MB, '<b>Must wear</b>: no -s.', ['wears', 'wore'], { show: S('Everyone ___ a vest. (must, wear)') }),
    B('It may rain tonight.', MB, '<b>May rain</b>: no -s.', ['rains', 'rained'], { show: S('It ___ tonight. (may, rain)') }),
    B('The boys can row fast.', MB, '<b>Can row</b>: no -s.', ['rows', 'rowed'], { show: S('The boys ___ fast. (can, row)') }),
    B('We must close the hatch.', MB, '<b>Must close</b>: no -s.', ['closes', 'closed'], { show: S('We ___ the hatch. (must, close)') }),
    B('You may ring the bell.', MB, '<b>May ring</b>: no -s.', ['rings', 'rang'], { show: S('You ___ the bell. (may, ring)') })
  ],
  big: { label: 'Fix the rules', pic: '/pics/core-c45-b5-ch12.webp', alt: 'A boy rings the fog bell at sunset',
    lines: ['<b>Rules at the lighthouse:</b>', 'Everyone must wears a vest. You may rings the fog bell. Each boy can helps Reb Shimon. We must stay off the rocks.'],
    steps: [
      T('Everyone must wears a vest. You may rings the fog bell. Each boy can helps Reb Shimon. We must stay off the rocks.', ['wears', 'rings', 'helps'], 'Tap the 3 verbs that are wrong.', 'After a helper, no -s: <b>must wear, may ring, can help</b>. <b>Must stay</b> is right.', { pay: 'All three!' }),
      B('Everyone must wear a vest.', 'Fix it. No -s after must.', '<b>Must wear</b>.', ['wears'], { from: 'Everyone must wears a vest.', to: 'Everyone must wear a vest.' }),
      B('You may ring the fog bell.', 'Fix it. No -s after may.', '<b>May ring</b>.', ['rings'], { from: 'You may rings the fog bell.', to: 'You may ring the fog bell.' }),
      B('Each boy can help Reb Shimon.', 'Fix it. No -s after can.', '<b>Can help</b>.', ['helps'], { from: 'Each boy can helps Reb Shimon.', to: 'Each boy can help Reb Shimon.' }),
      B('We must close the door.', 'Add a rule with must.', 'A rule: <b>must close</b>, no -s.', ['closes', 'may'], { to: '*', show: S('We ___ the door. (must, close)') })
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>Cody can swims fast.</b>',
    opts: ['After can, no -s. It should be can swim.', 'It should be can swam.', 'Nothing is wrong with it.'], right: 0,
    why: 'After can, the plain verb: <b>Cody can swim fast.</b>', pay: 'Can swim!',
    fix: B('Cody can swim fast.', 'Fix it. Build it.', 'After can: <b>swim</b>, no -s.', ['swims']) },
  mixed: [
    P('Which past verb is right?', '<b>Last night, we ___ zemiros.</b> (sing)', ['sanged', 'sang', 'sing'], 1, 'Sing changes: <b>sang</b>.'),
    P('What does the verb do here?', '<b>The waves were huge.</b>', ['It links.', 'It helps an -ing verb.', 'It is an action.'], 0, 'No -ing verb after it: <b>were</b> links.', { keep: true }),
    P('Which verb fits?', '<b>Last night, the boys ___ the stars.</b>', ['are watching', 'were watching', 'was watching'], 1, 'Last night, many boys: <b>were watching</b>.')
  ],
  check: [
    P(MEANS, '<b>The crew must clean the deck.</b>', M4, 1, '<b>Must</b>: they have to.', { keep: true }),
    T('Nosson can row, and we may rest.', ['can', 'may'], HT, 'Helpers: <b>can</b> row, <b>may</b> rest.'),
    B('Dovid can tie the rope.', MB, '<b>Can tie</b>: no -s.', ['ties', 'tied'], { show: S('Dovid ___ the rope. (can, tie)') }),
    P(FITM, '<b>It is the rule. We ___ stay off the rocks.</b>', ['may', 'must', 'can'], 1, 'A rule: <b>must</b>.'),
    W('Who is right?', '<b>Everyone must ___ a vest.</b>', ['Avrumi', 'wears'], ['Binyamin', 'wear'], 1, 'After must, the plain verb: <b>wear</b>.', { c: ['Tzvi Hirsch', 'wore'] }),
    P(MEANS, '<b>It may be foggy tomorrow.</b>', M4, 3, '<b>May</b> here: maybe. It might happen.', { keep: true }),
    T('Cody must ties the boat, and I can helps.', ['ties', 'helps'], TW, 'No -s after a helper: <b>must tie</b>, <b>can help</b>.'),
    P(MEANS, '<b>Binyamin can swim far.</b>', M4, 0, '<b>Can</b>: he is able to.', { keep: true }),
    P(FITM, '<b>We are not sure. The boat ___ come late.</b>', ['may', 'must', 'can'], 0, 'Not sure: maybe. <b>May</b>.'),
    B('The boys must wait here.', MB, '<b>Must wait</b>: no -s.', ['waits', 'waited'], { show: S('The boys ___ here. (must, wait)') }),
    W('Who is right?', '<b>You may ___ the fog bell.</b>', ['Yehuda', 'ring'], ['Avrumi', 'rings'], 0, 'After may, the plain verb: <b>ring</b>.', { c: ['Dovid', 'rang'] }),
    P(MEANS, '<b>Yes, you may take a lamp.</b>', M4, 2, '<b>May</b> here: he is allowed to.', { keep: true })
  ],
  done: { say: 'I can use can, may and must!', pic: '/pics/core-c45-b5-ch9.webp', alt: 'Captain Turner shakes hands with the boys; Cody beside him',
    made: 'The lighthouse rules, fixed', home: 'Say one thing you can do, and one thing you must do.' }
});
