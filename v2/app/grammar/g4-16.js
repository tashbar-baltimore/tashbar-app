/* v2/app/grammar/g4-16.js: Grammar Level 4, Lesson 16: Progressive verbs (GRAM.L04.15). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against words that could break them):
   - An -ing verb with a helper shows an action that is going on.
   - Now: am, is, are + -ing (I am holding, Reb Shimon is climbing, the boys are eating).
   - Before: was, were + -ing (Cody was waving, the boys were watching).
   - Later: will be + -ing (we will be sailing).
   - The helper matches the subject (one: is, was; many: are, were; I: am), as in Lesson 14.
   Left out on purpose: -ing spelling (running, making) is never asked, only read; -ing words that are not verbs (morning,
   ceiling, building) never appear; "is" with no -ing after it (a linking verb, Lesson 17). Every blank says when.
   Builds on: Level 4, Lesson 15: main and helping verbs.
   Engine: gr-unit.js. Story: Book B5, The Lighthouse (the night watch, the green boat light). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var ING = 'Tap every word of the verb.';
var WHEN3 = 'When is it going on?';
var NBL = ['Now', 'Before', 'Later'];
var SORTW = 'Sort: now, before, or later?';
var FITV = 'Which verb fits?';
var ADD = 'Build it. Show it going on.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  /* CHECK2 (docs/v2-all/program/tworight.js, 2026-12-18): other right orders the tiles make */
  alt2: {"Tomorrow we will be sailing home.":["We will be sailing home tomorrow."],"The gulls were calling loudly.":["Loudly the gulls were calling."]},
  id: 'gr-g4-16', code: 'GRAM.L04.15',
  skill: 'I can use verbs that show an action going on.',
  builds: 'Level 4, Lesson 15: main and helping verbs',
  game: { game: 'switch-yard', skill: 'GRAM.L04.15' },
  alt: {},
  photos: [['/pics/core-c45-b5-ch5.webp', 'Reb Shimon climbs to the lantern room with a flashlight as the boys watch'], ['/pics/core-c45-b5-ch6.webp', 'The boys spot a tiny green boat light far out on the water'], ['/pics/core-c45-b5-ch1.webp', 'The workboat and the lighthouse on iron legs']],
  hook: { label: 'Going on', title: 'An action <em>going on</em>',
    pic: '/pics/core-c45-b5-ch5.webp', alt: 'Reb Shimon climbs to the lantern room with a flashlight as the boys watch',
    pair: [{ text: 'Reb Shimon <b>climbs</b> the stairs.' }, { text: 'Reb Shimon <b>is climbing</b> the stairs.' }], point: '<b>Is climbing</b> shows the action going on right now.',
    lines: ['Reb Shimon <b>climbs</b> the stairs.', 'Reb Shimon <b>is climbing</b> the stairs.', 'Today: verbs that show an action <b>going on</b>.'] },
  hookb: P('Which one is going on right now?', '', ['Reb Shimon climbed all the stairs.', 'Reb Shimon is climbing the stairs.', 'Reb Shimon will climb the stairs.'], 1, '<b>Is climbing</b>: he is on the stairs right now.', { pay: 'Right now!' }),
  warm: [
    T('The boys have found the light.', ['have', 'found'], 'Tap the helping verb and the main verb.', 'Helper: <b>have</b>. Main verb: <b>found</b>.'),
    P(FITV, '<b>The crew ___ the boat.</b>', ['paint', 'paints', 'paintes'], 1, 'A crew is one group: <b>paints</b>.')
  ],
  teach: [
    { label: 'going on now', title: 'Now: <em>am, is, are</em> + -ing', text: 'Reb Shimon is climbing the stairs.',
      steps: [['<b>Is</b> is the helper.', [2], 'hA'], ['<b>Climbing</b> ends in -ing.', [3], 'hD'], ['Together they show it going on now.', [2, 3], 'hB']],
      end: 'Am, is or are with an -ing verb: most of the time, it is going on now.' },
    { label: 'going on before', title: 'Before: <em>was, were</em> + -ing', text: 'The boys were watching the waves.',
      steps: [['<b>Were</b> is the helper. It is the past.', [2], 'hA'], ['<b>Watching</b>: the action kept going.', [3], 'hD'], ['One boy: <b>was</b>. Many boys: <b>were</b>.', []]],
      end: 'Was or were with an -ing verb: it was going on.' },
    { label: 'going on later', title: 'Later: <em>will be</em> + -ing', text: 'Tomorrow we will be sailing home.',
      steps: [['<b>Will be</b> are the helpers.', [2, 3], 'hA'], ['<b>Sailing</b> ends in -ing.', [4], 'hD'], ['It will be going on later.', [2, 3, 4], 'hB']],
      end: 'Will be with an -ing verb: it will be going on.' }
  ],
  we: [
    T('The waves are crashing on the rocks.', ['are', 'crashing'], ING, 'Helper: <b>are</b>. The -ing verb: <b>crashing</b>.', { hint: 'Find the -ing word and its helper.' }),
    P(FITV, '<b>Right now, Nosson ___ the bell.</b>', ['is ringing', 'are ringing', 'ringing'], 0, 'One boy, right now: <b>is ringing</b>. An -ing verb needs a helper.', { hint: 'One boy, now.' }),
    So(SORTW, NBL, [['the boys are eating', 0], ['Cody was waving', 1], ['we will be sailing', 2], ['the waves were crashing', 1]], 'Now: <b>are eating</b>. Before: <b>was waving, were crashing</b>. Later: <b>will be sailing</b>.', { hint: 'Look at the helper.' }),
    W('Who is right?', '<b>Yesterday the boys ___ fishing.</b>', ['Yehuda', 'were'], ['Dovid', 'was'], 0, 'Yesterday, many boys: <b>were fishing</b>.', { c: ['Avrumi', 'are'], pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: find the whole verb', 'Level 2: now, before, or later?', 'Level 3: build it going on'],
  L1: [
    T('Reb Shimon is lighting the lamp.', ['is', 'lighting'], ING, 'The verb: <b>is lighting</b>.'),
    T('The boys were sleeping on the floor.', ['were', 'sleeping'], ING, 'The verb: <b>were sleeping</b>.'),
    T('Cody was steering the boat.', ['was', 'steering'], ING, 'The verb: <b>was steering</b>.'),
    T('We will be watching the light.', ['will', 'be', 'watching'], ING, 'The verb: <b>will be watching</b>. Three words!'),
    T('The gulls are flying over the boat.', ['are', 'flying'], ING, 'The verb: <b>are flying</b>.'),
    T('I am holding the rope.', ['am', 'holding'], ING, 'The verb: <b>am holding</b>.')
  ],
  L2: [
    P(WHEN3, '<b>The boys were singing.</b>', NBL, 1, '<b>Were</b> is the past: it was going on before.', { keep: true }),
    P(WHEN3, '<b>Reb Shimon is reading the log.</b>', NBL, 0, '<b>Is</b>: it is going on now.', { keep: true }),
    So(SORTW, NBL, [['I am pulling', 0], ['the gulls were calling', 1], ['Cody will be steering', 2], ['the lamp is turning', 0]], 'Now: <b>am pulling, is turning</b>. Before: <b>were calling</b>. Later: <b>will be steering</b>.'),
    P(WHEN3, '<b>We will be sailing home.</b>', NBL, 2, '<b>Will be</b>: it will be going on later.', { keep: true }),
    P(FITV, '<b>Last night, the boys ___ the stars.</b>', ['are watching', 'were watching', 'was watching'], 1, 'Last night, many boys: <b>were watching</b>.'),
    P(FITV, '<b>Right now, I ___ the rope.</b>', ['is pulling', 'are pulling', 'am pulling'], 2, 'Right now, I: <b>am pulling</b>.')
  ],
  L3: [
    B('Reb Shimon is climbing the stairs.', ADD, 'Now, one man: <b>is climbing</b>.', ['climbs', 'are'], { show: S('(now) Reb Shimon ___ the stairs. (climb)') }),
    B('The boys were watching the waves.', ADD, 'Before, many boys: <b>were watching</b>.', ['was', 'watched'], { show: S('(before) The boys ___ the waves. (watch)') }),
    B('Tomorrow we will be sailing home.', ADD, 'Later: <b>will be sailing</b>.', ['sailed', 'is'], { show: S('Tomorrow we ___ home. (sail)') }),
    B('Cody was waving at us.', ADD, 'Before, one boy: <b>was waving</b>.', ['were', 'waves'], { show: S('(before) Cody ___ at us. (wave)') }),
    B('The gulls are flying low.', ADD, 'Now, many gulls: <b>are flying</b>.', ['is', 'flew'], { show: S('(now) The gulls ___ low. (fly)') }),
    B('I am holding the rope.', ADD, 'Now, I: <b>am holding</b>.', ['is', 'held'], { show: S('(now) I ___ the rope. (hold)') })
  ],
  big: { label: 'Fix the night log', pic: '/pics/core-c45-b5-ch6.webp', alt: 'The boys spot a tiny green boat light far out on the water',
    lines: ['<b>Reb Shimon\'s night log:</b>', 'The wind is blow hard right now. The boys was watching the water. A green light were blinking far away. We will be calling the boat.'],
    steps: [
      T('The wind is blow hard right now. The boys was watching the water. A green light were blinking far away. We will be calling the boat.', ['blow', 'was', 'were'], 'Tap the 3 verb words that are wrong.', '<b>Is blowing</b> needs -ing. <b>The boys were</b>. <b>A light was</b>.', { pay: 'All three!' }),
      B('The wind is blowing hard right now.', 'Fix it. Add the -ing.', 'Is needs an -ing verb: <b>is blowing</b>.', ['blow', 'blows'], { from: 'The wind is blow hard right now.', to: 'The wind is blowing hard right now.' }),
      B('The boys were watching the water.', 'Fix it. Many boys: were.', 'Many boys: <b>were watching</b>.', ['was'], { from: 'The boys was watching the water.', to: 'The boys were watching the water.' }),
      B('A green light was blinking far away.', 'Fix it. One light: was.', 'One light: <b>was blinking</b>.', ['were'], { from: 'A green light were blinking far away.', to: 'A green light was blinking far away.' }),
      B('Cody was steering the boat.', 'Add a line. What was Cody doing?', 'Before, one boy: <b>was steering</b>.', ['were', 'steers'], { to: '*', show: S('Cody ___ the boat. (steer)') })
    ] },
  oops: { who: 'Tzvi Hirsch', say: 'Tzvi Hirsch wrote this. What went wrong?', wrote: 'Tzvi Hirsch wrote: <b>Right now the boys is fishing.</b>',
    opts: ['Many boys: it should be are fishing.', 'Drop is. It should be the boys fishing.', 'Nothing is wrong with it.'], right: 0,
    why: 'Many boys: <b>Right now the boys are fishing.</b>', pay: 'Are fishing!',
    fix: B('Right now the boys are fishing.', 'Fix it. Build it.', 'Many boys, now: <b>are fishing</b>.', ['is']) },
  mixed: [
    P('Which is the main verb?', '<b>Reb Shimon has lit the lamp.</b>', ['has', 'lamp', 'lit'], 2, '<b>Lit</b> tells the action. <b>Has</b> helps.'),
    P(FITV, '<b>Tomorrow, the boat ___ the dock.</b>', ['will leave', 'left', 'leave'], 0, 'Tomorrow: <b>will leave</b>.'),
    P('Which word fits?', '<b>The ___ cap blew away.</b> (one captain)', ['captains', 'captain\'s', 'captains\''], 1, 'One owner: <b>captain\'s</b>.')
  ],
  check: [
    T('The boys are rowing the boat.', ['are', 'rowing'], ING, 'The verb: <b>are rowing</b>.'),
    P(WHEN3, '<b>Cody was fixing the net.</b>', NBL, 1, '<b>Was</b> is the past: it was going on before.', { keep: true }),
    So(SORTW, NBL, [['we are eating', 0], ['the bell was ringing', 1], ['the boys will be resting', 2], ['Reb Shimon is singing', 0]], 'Now: <b>are eating, is singing</b>. Before: <b>was ringing</b>. Later: <b>will be resting</b>.'),
    B('The gulls were calling loudly.', ADD, 'Before, many gulls: <b>were calling</b>.', ['was', 'called'], { show: S('(before) The gulls ___ loudly. (call)') }),
    W('Who is right?', '<b>Right now, Dovid ___ the map.</b>', ['Avrumi', 'are reading'], ['Binyamin', 'is reading'], 1, 'Now, one boy: <b>is reading</b>.', { c: ['Tzvi Hirsch', 'reading'] }),
    P(FITV, '<b>Next week, we ___ the lighthouse.</b>', ['will be visiting', 'were visiting', 'is visiting'], 0, 'Next week: <b>will be visiting</b>.'),
    T('Reb Shimon was turning the lamp.', ['was', 'turning'], ING, 'The verb: <b>was turning</b>.'),
    P(WHEN3, '<b>We will be waiting at the dock.</b>', NBL, 2, '<b>Will be</b>: it will be going on later.', { keep: true }),
    P(FITV, '<b>Right now, I ___ the bell.</b>', ['am ringing', 'is ringing', 'are ringing'], 0, 'Now, I: <b>am ringing</b>.'),
    B('Nosson is pointing at the light.', ADD, 'Now, one boy: <b>is pointing</b>.', ['are', 'points'], { show: S('(now) Nosson ___ at the light. (point)') }),
    W('Who is right?', '<b>Last night, the waves ___ crashing.</b>', ['Yehuda', 'was'], ['Tzvi Hirsch', 'were'], 1, 'Last night, many waves: <b>were crashing</b>.', { c: ['Dovid', 'are'] }),
    T('The boys will be sleeping soon.', ['will', 'be', 'sleeping'], ING, 'The verb: <b>will be sleeping</b>.')
  ],
  done: { say: 'I can show an action going on!', pic: '/pics/core-c45-b5-ch1.webp', alt: 'The workboat and the lighthouse on iron legs',
    made: 'Reb Shimon\'s night log, fixed', home: 'Say what your family is doing right now.' }
});
