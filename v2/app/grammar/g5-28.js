/* v2/app/grammar/g5-28.js: Grammar Level 5, Lesson 28: Main verb and helping verb (GRAM.L05.24). Seat G5-TAIL (took GR-B over 2026-12-22; plan grammar-3L3-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book, lesson 32. Our own sentences (her rule).
   One step past Level 4, Lesson 15 (helping verbs): the main verb is the last verb; the helping verb comes before it, even with not
   or the subject in between.
   The rules taught (each checked against words that could break them):
   - The main verb is the last verb. It tells the action (rung, climbing, see).
   - A helping verb comes before it: has, have, had, is, are, was, were, will, can, could, should, must, do, did.
   - not is never a verb (has not seen). In a question the subject can sit between them (Did you find it?).
   Break cases kept out: is, has, had, do alone (a main verb then, g5-30); two-word main verbs (look up); a helping verb with no main verb after it.
   Two-right test: builds have one word order (questions marked in alt where the plain order also fits). tworight.js run.
   Who's right?: Tzvi Hirsch right in Together, Avrumi in the big step, Yehuda in the check.
   Builds on: Level 4, Lesson 15: helping verbs. Engine: gr-unit.js.
   Story: Book B5, the lighthouse: the boys write the keeper's log. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var TH = 'Tap the helping verb, then the main verb.', MV = 'Which is the main verb?', HV = 'Which is the helping verb?', AH = 'Add the helping verb. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-28', code: 'GRAM.L05.24', shufPicks: true,
  skill: 'I can find the main verb and the helping verb.',
  builds: 'Level 4, Lesson 15: helping verbs',
  game: { game: 'switch-yard', skill: 'GRAM.L05.24' },
  photos: [['/pics/core-c45-b5-ch5.webp', 'Reb Shimon climbs to the lantern room with a flashlight; the boys watch'], ['/pics/core-c45-b5-ch12.webp', 'A boy rings the fog bell at sunset']],
  hook: { label: 'Two verbs', title: 'Which word is the action?',
    pic: '/pics/core-c45-b5-ch5.webp', alt: 'Reb Shimon climbs to the lantern room with a flashlight; the boys watch',
    pair: [{ text: 'Reb Shimon <b>is</b> climbing.' }, { text: 'Reb Shimon is <b>climbing</b>.' }], point: 'climbing is the action: the main verb. is helps it.',
    lines: ['The action is the word is.', 'The action is the word climbing.'] },
  hookb: P(MV, S('Reb Shimon is climbing.'), ['climbing', 'is', 'Reb Shimon'], 0, 'The last verb is the main verb: <b>climbing</b>.', { pay: 'Yes!' }),
  warm: [
    P('Keep it in the past. Which verb?', S('We climbed the stairs. We ___ the lamp.'), ['saw', 'see', 'will see'], 0, 'climbed is the past. Stay there: <b>saw</b>.'),
    P('Which verb fits?', S('Yesterday Cody ___ the rope. (carry)'), ['carried', 'carryed', 'carries'], 0, 'carry: y turns to i. <b>carried</b>.')
  ],
  teach: [
    { label: 'last verb', title: 'The main verb is last', text: 'The boys have rowed out.',
      steps: [['The last verb is the action: <b>rowed</b>. The main verb.', [3], 'hB'],
        ['<b>have</b> comes before it. The helping verb.', [2], 'hA']],
      end: 'Main verb last. Helping verb before it.' },
    { label: 'not', title: 'not is not a verb', text: 'Cody has not seen the light.',
      steps: [['<b>has</b>: the helping verb.', [1], 'hA'],
        ['<b>not</b> sits between. It is not a verb.', [2], 'hC'],
        ['<b>seen</b>: the main verb.', [3], 'hB']],
      end: 'Skip not. Find the last verb.' },
    { label: 'question', title: 'In a question', text: 'Did you find the key?',
      steps: [['<b>Did</b>: the helping verb.', [0], 'hA'],
        ['<b>find</b>: the main verb. you sits between.', [2], 'hB']],
      end: 'Helping verbs: has, is, was, will, can, did.' }
  ],
  we: [
    T('Cody will ring the bell.', ['will', 'ring'], TH, '<b>will</b> helps. <b>ring</b> is the main verb.', { hint: 'The main verb is the last verb.' }),
    P(MV, S('Nosson has not eaten.'), ['eaten', 'has', 'Nosson'], 0, 'Skip not. The last verb: <b>eaten</b>.', { hint: 'not is not a verb.' }),
    W('Who is right?', S('The boys were watching the waves.'), ['Tzvi Hirsch', 'The main verb is <b>watching</b>.<br>It is the last verb.'], ['Yehuda', 'The main verb is <b>were</b>.<br>It comes first.'], 0, '<b>were</b> helps. <b>watching</b> is the main verb.', { c: ['Avrumi', 'The main verb is <b>waves</b>.<br>It is the last word.'], hint: 'Find the last verb, not the last word.', pay: 'Tzvi Hirsch got it!' }),
    B('The boys can see the light.', AH, '<b>can</b> helps <b>see</b>.', ['sees', 'seen'], { show: S('The boys ___ see the light. (can)'), hint: 'The helping verb goes before see.' })
  ],
  levels: ['Level 1: two verbs side by side', 'Level 2: not between', 'Level 3: questions'],
  L1: [
    T('Reb Shimon is fixing the lamp.', ['is', 'fixing'], TH, '<b>is</b> helps. <b>fixing</b> is the main verb.'),
    P(HV, S('The waves were pounding the rocks.'), ['were', 'pounding', 'rocks'], 0, '<b>were</b> comes before the main verb.'),
    F('Tap every helping verb.', ['will', 'ring', 'has', 'climbed', 'can', 'light'], ['will', 'has', 'can'], '<b>will</b>, <b>has</b>, <b>can</b> help a main verb.'),
    B('The storm had pushed the boat.', AH, '<b>had</b> helps <b>pushed</b>.', ['push', 'pushing'], { show: S('The storm ___ pushed the boat. (had)') })
  ],
  L2: [
    T('Cody has not seen the light.', ['has', 'seen'], TH, '<b>has</b> helps. Skip not. <b>seen</b> is the main verb.'),
    P(MV, S('The bell did not ring.'), ['ring', 'did', 'the bell'], 0, 'Skip not. The last verb: <b>ring</b>.'),
    W('Who is right?', S('We should not open the door.'), ['Tzvi Hirsch', 'The verbs are <b>should</b> and <b>open</b>.<br>not is not a verb.'], ['Avrumi', 'The verbs are <b>should</b> and <b>not</b>.<br>They come together.'], 0, '<b>should</b> helps. Skip not. <b>open</b> is the main verb.', { c: ['Yehuda', 'The only verb is <b>open</b>.<br>should is not a verb.'] }),
    B('The light was not shining.', AH, '<b>was</b> helps <b>shining</b>. not sits between.', ['were', 'shines'], { show: S('The light ___ not shining. (was)') })
  ],
  L3: [
    T('Did you find the key?', ['Did', 'find'], TH, '<b>Did</b> helps. <b>find</b> is the main verb.'),
    P(MV, S('Can Cody ring the bell?'), ['ring', 'Can', 'bell'], 0, '<b>Can</b> helps. The main verb: <b>ring</b>.'),
    T('Will the boat come back?', ['Will', 'come'], TH, '<b>Will</b> helps. <b>come</b> is the main verb.'),
    B('Has the storm stopped?', AH, '<b>Has</b> helps <b>stopped</b>.', ['Have', 'stops'], { show: S('___ the storm stopped? (has)') })
  ],
  big: { label: 'Fix the keeper\'s log', pic: '/pics/core-c45-b5-ch12.webp', alt: 'A boy rings the fog bell at sunset',
    lines: ['<b>The keeper\'s log, first try:</b>', 'The fog rolling in. Cody ring the bell. The boat not come back.'],
    steps: [
      B('The fog is rolling in.', AH, '<b>is</b> helps <b>rolling</b>.', ['are', 'rolls'], { show: S('The fog ___ rolling in. (is)'), from: 'The fog rolling in.', to: '*', pay: 'In the log!' }),
      B('Cody will ring the bell.', AH, '<b>will</b> helps <b>ring</b>.', ['rings', 'rang'], { show: S('Cody ___ ring the bell. (will)'), from: 'Cody ring the bell.', to: '*' }),
      B('The boat has not come back.', AH, '<b>has</b> helps <b>come</b>. not sits between.', ['have', 'came'], { show: S('The boat ___ not come back. (has)'), from: 'The boat not come back.', to: '*' }),
      W('Who is right?', S('Should we wait for the boat?'), ['Avrumi', 'The main verb is <b>wait</b>.<br>Should helps it.'], ['Yehuda', 'The main verb is <b>Should</b>.<br>It comes first.'], 0, '<b>Should</b> helps. <b>wait</b> is the main verb.', { c: ['Tzvi Hirsch', 'The main verb is <b>boat</b>.<br>It is the last word.'] })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>In "Cody has not seen it," the verbs are has and not.</b>',
    opts: ['not is not a verb. The main verb is seen.', 'has is not a verb.', 'Nothing is wrong. has and not are the verbs.'], right: 0,
    why: '<b>has</b> helps. Skip not. <b>seen</b> is the main verb.', pay: 'Sharp!',
    fix: T('Cody has not seen it.', ['has', 'seen'], TH, '<b>has</b> helps. Skip not. <b>seen</b> is the main verb.') },
  mixed: [
    P('Keep it in the past. Which verb?', S('Cody came up. He ___ the lamp.'), ['fixed', 'fixes', 'will fix'], 0, 'came is the past. Stay there: <b>fixed</b>.'),
    P('Which verb fits?', S('Tomorrow we ___ home.'), ['will row', 'rowed', 'will rowed'], 0, '<b>Tomorrow</b> is later: <b>will row</b>.'),
    P('Which verb fits?', S('The boxes in the cabin ___ wet.'), ['were', 'was', 'is'], 0, 'Cover <b>in the cabin</b>. The boxes <b>were</b>.'),
    P('Which verb is stronger?', S('The light ___ across the water. (shone brightly)'), ['blazed', 'shone a bit', 'flickered softly'], 0, 'Shone brightly: <b>blazed</b>.')
  ],
  check: [
    T('The boys are watching the sea.', ['are', 'watching'], TH, '<b>are</b> helps. <b>watching</b> is the main verb.'),
    P(MV, S('Reb Shimon has climbed the stairs.'), ['climbed', 'has', 'the stairs'], 0, 'The last verb: <b>climbed</b>.'),
    B('Cody must ring the bell.', AH, '<b>must</b> helps <b>ring</b>.', ['rings', 'rung'], { show: S('Cody ___ ring the bell. (must)') }),
    W('Who is right?', S('The boat could not reach the dock.'), ['Yehuda', 'The verbs are <b>could</b> and <b>reach</b>.<br>not is not a verb.'], ['Tzvi Hirsch', 'The verbs are <b>could</b> and <b>not</b>.<br>They come together.'], 0, '<b>could</b> helps. Skip not. <b>reach</b> is the main verb.', { c: ['Avrumi', 'The only verb is <b>reach</b>.<br>could is not a verb.'] }),
    T('Did the bell ring?', ['Did', 'ring'], TH, '<b>Did</b> helps. <b>ring</b> is the main verb.'),
    P(HV, S('We had eaten the Shabbos meal.'), ['had', 'eaten', 'meal'], 0, '<b>had</b> comes before the main verb.'),
    F('Tap every helping verb.', ['should', 'rowed', 'did', 'waves', 'are', 'see'], ['should', 'did', 'are'], '<b>should</b>, <b>did</b>, <b>are</b> help a main verb.'),
    T('The waves have not stopped.', ['have', 'stopped'], TH, '<b>have</b> helps. Skip not. <b>stopped</b> is the main verb.'),
    P(MV, S('Will the fog lift?'), ['lift', 'Will', 'fog'], 0, '<b>Will</b> helps. The main verb: <b>lift</b>.'),
    B('The boys were singing zemiros.', AH, '<b>were</b> helps <b>singing</b>.', ['was', 'sing'], { show: S('The boys ___ singing zemiros. (were)') }),
    T('Reb Shimon can see the boat.', ['can', 'see'], TH, '<b>can</b> helps. <b>see</b> is the main verb.'),
    P(MV, S('The lamp is not working.'), ['working', 'is', 'the lamp'], 0, 'Skip not. The last verb: <b>working</b>.')
  ],
  done: { say: 'I can find the main verb and the helping verb!', pic: '/pics/core-c45-b5-ch4.webp', alt: 'The Shabbos meal and zemiros in the lighthouse',
    made: 'The keeper\'s log', home: 'Say: I will help at home. Which is the helping verb?' }
});
