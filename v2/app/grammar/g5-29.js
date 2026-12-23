/* v2/app/grammar/g5-29.js: Grammar Level 5, Lesson 29: Has, have and had with the right verb form (GRAM.L05.25). Seat G5-TAIL (plan grammar-3L3-G5D-PLAN.md, rows of seat GR-B split 2026-12-22).
   SOURCE: skill and order from her Grade 5 grammar book, lesson 34. Our own sentences (her rule).
   One step past g5-28 (the main verb and the helping verb): the helper has, have or had takes the past form of the main verb.
   The rules taught (each checked against words that could break them):
   - has or have + the past form (has climbed, have packed); never the plain verb (has climb) or the -ing form (has climbing).
   - One (he, she, it, a name, one thing): has. I, you, we, they and many: have.
   - had + the past form shows the earlier of two past things (The rain had stopped before we left.).
      - will have + the past form: done by a time to come (By Shabbos, we will have packed.).
   Break cases kept out: verbs with two right past forms (proved/proven, dreamed/dreamt);
   irregular third forms other than seen and found (g5-32 teaches them); has or have as a main verb alone (has a map).
   Two-right test: every build's decoys are the other helper and the plain verb; sentences with a moving part (before we left) carry
   the other order in alt. tworight.js run.
   Who's right?: Avrumi right in Together, Yehuda in the big step, Binyamin in the check.
   Builds on: g5-28: the main verb and the helping verb. Engine: gr-unit.js.
   Story: Book B2, Ridge Trail: Ranger Morales writes his report. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var TH = 'Tap the helper and its verb.', FIT = 'Which word fits?', FIRST = 'Tap the verb that happened first.',
  HH = 'Has or have?', HB = ['has', 'have'];
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-29', code: 'GRAM.L05.25', shufPicks: true,
  skill: 'I can use has, have and had with the right verb.',
  builds: 'g5-28: the main verb and the helping verb',
  game: { game: 'switch-yard', skill: 'GRAM.L05.25' },
  alt: {
    'The rain had stopped before we left.': ['Before we left the rain had stopped.'],
    'By dawn we will have reached the top.': ['We will have reached the top by dawn.'],
    'We had rested before the storm came.': ['Before the storm came we had rested.'],
    'The deer had raced off before Scout came.': ['Before Scout came the deer had raced off.']
  },
  photos: [['/pics/core-c45-b2-ch8.webp', 'Scout the search dog licks Tzvi Hirsch; Ranger Morales arrives'], ['/pics/core-c45-b2-ch5.webp', 'Night under the ledge, the Big Dipper, a far light']],
  hook: { label: 'Which sounds right?', title: 'Which one is right?',
    pic: '/pics/core-c45-b2-ch8.webp', alt: 'Scout the search dog licks Tzvi Hirsch; Ranger Morales arrives',
    pair: [{ text: 'Scout has find them.' }, { text: 'Scout has <b>found</b> them.' }], point: 'After has, use the past form: found.',
    lines: ['Scout has find them.', 'Scout has found them.'] },
  hookb: P('Which one is right?', '', ['has packed', 'has packing', 'has pack'], 0, '<b>has</b>, then the past form: <b>packed</b>.', { pay: 'Yes!' }),
  warm: [
    P('Which word is the helping verb?', S('Scout was running ahead.'), ['was', 'running', 'Scout'], 0, '<b>was</b> helps. <b>running</b> is the main verb.'),
    P('Which verb keeps the story in the past?', S('We hiked up. Then we ___ lunch.'), ['ate', 'eat', 'will eat'], 0, 'The story is in the past: <b>ate</b>.')
  ],
  teach: [
    { label: 'has + past form', title: 'The helper and the past form', text: 'Avrumi has climbed the ridge.',
      steps: [['<b>has</b> is the helper.', [1], 'hA'],
        ['<b>climbed</b> is the past form.', [2], 'hB']],
      end: 'Has or have, then the past form.' },
    { label: 'has or have', title: 'One or many?', text: 'The boys have packed the tent.',
      steps: [['<b>The boys</b>: more than one.', [0, 1], 'hA'],
        ['So it is <b>have packed</b>.', [2, 3], 'hB']],
      end: 'One: has. Many, I, you or we: have.' },
    { label: 'had', title: 'What came first', text: 'The rain had stopped before we left.',
      steps: [['First the rain stopped: <b>had stopped</b>.', [2, 3], 'hA'],
        ['Then <b>we left</b>.', [5, 6], 'hB']],
      end: 'Had shows what happened first.' },
    { label: 'will have', title: 'Done by a time to come', text: 'By Shabbos, we will have packed.',
      steps: [['<b>By Shabbos</b>: a time to come.', [0, 1], 'hA'],
        ['<b>will have packed</b>: done by then.', [4, 5, 6], 'hB']],
      end: 'Will have: done by a time to come.' }
  ],
  we: [
    T('We have hiked since dawn.', ['have', 'hiked'], TH, '<b>have hiked</b>: the helper, then the past form.', { hint: 'Find have. Then the verb after it.' }),
    P(FIT, S('Scout has ___ the cap.'), ['found', 'finding', 'find'], 0, 'After <b>has</b>: the past form, <b>found</b>.', { hint: 'Has takes the past form.' }),
    W('Who is right?', S('Tzvi Hirsch ___ the slope.'), ['Avrumi', '<b>has climbed</b>.<br>One boy. Has, then the past form.'], ['Yehuda', '<b>has climb</b>.<br>Has takes the plain verb.'], 0, '<b>has</b> + the past form: <b>has climbed</b>.', { c: ['Binyamin', '<b>have climbed</b>.<br>A name takes have.'], hint: 'One boy: has. Then the past form.', pay: 'Avrumi got it!' }),
    B('The boys have packed the tent.', 'Use have. Build it.', 'Many boys: <b>have packed</b>.', ['has', 'pack'], { show: S('The boys ___ the tent. (pack)'), hint: 'Many boys take have.' })
  ],
  levels: ['Level 1: the past form', 'Level 2: has or have', 'Level 3: had first'],
  L1: [
    T('Avrumi has tied the rope.', ['has', 'tied'], TH, '<b>has tied</b>: the helper, then the past form.'),
    P(FIT, S('We have ___ the map.'), ['checked', 'checking', 'check'], 0, 'After <b>have</b>: the past form, <b>checked</b>.'),
    F('Which words fit after has? Tap each one.', ['climbed', 'climb', 'packed', 'pack', 'rested'], ['climbed', 'packed', 'rested'], 'Has takes the past form: <b>climbed, packed, rested</b>.'),
    T('The ranger has called twice.', ['has', 'called'], TH, '<b>has called</b>: the helper, then the past form.'),
    P('Which one is right?', '', ['have climbed', 'have climbing', 'have climb'], 0, '<b>have</b>, then the past form: <b>climbed</b>.')
  ],
  L2: [
    So(HH, HB, [['Scout ___ barked.', 0], ['The boys ___ waited.', 1], ['I ___ rested.', 1], ['Avrumi ___ called.', 0]], 'One: has. Many, I, you or we: have.'),
    B('Avrumi has waved to the drone.', 'Use has. Build it.', 'One boy: <b>has waved</b>.', ['have', 'wave'], { show: S('Avrumi ___ to the drone. (wave)') }),
    B('We have reached the ledge.', 'Use have. Build it.', 'We takes <b>have</b>: <b>have reached</b>.', ['has', 'reach'], { show: S('We ___ the ledge. (reach)') }),
    B('The ranger has spotted the arrow.', 'Use has. Build it.', 'One ranger: <b>has spotted</b>.', ['have', 'spot'], { show: S('The ranger ___ the arrow. (spot)') })
  ],
  L3: [
    T('The storm had passed before we woke.', ['had', 'passed'], FIRST, '<b>had passed</b>: the storm passed first. Then we woke.'),
    P(FIT, S('When Scout came, we ___ waited all night.'), ['had', 'will', 'has'], 0, '<b>had waited</b>: the waiting came first.'),
    B('We had rested before the storm came.', 'Use had. Build it.', '<b>had rested</b>: the rest came first.', ['have', 'rest'], { show: S('We ___ before the storm came. (rest)') }),
    B('By dawn we will have reached the top.', 'Use will have. Build it.', '<b>will have reached</b>: done by dawn.', ['has', 'reach'], { show: S('By dawn we ___ the top. (will have, reach)') }),
    T('Ranger Morales had spotted the arrow before he called.', ['had', 'spotted'], FIRST, '<b>had spotted</b>: he spotted it first. Then he called.')
  ],
  big: { label: 'Fix the ranger\'s report', pic: '/pics/core-c45-b2-ch8.webp', alt: 'Scout the search dog licks Tzvi Hirsch; Ranger Morales arrives',
    lines: ['<b>Ranger Morales\'s report, first try:</b>', 'The boys has camp. Scout have find them. The drone have land. The deer has raced off before Scout came.'],
    steps: [
      B('The boys have camped.', 'Fix the verb. Build it.', 'Many boys: <b>have camped</b>.', ['has', 'camp'], { from: 'The boys has camp.', to: '*', pay: 'In the report!' }),
      B('Scout has found them.', 'Fix the verb. Build it.', 'One dog: <b>has found</b>.', ['have', 'find'], { from: 'Scout have find them.', to: '*' }),
      B('The drone has landed.', 'Fix the verb. Build it.', 'One drone: <b>has landed</b>.', ['have', 'land'], { from: 'The drone have land.', to: '*' }),
      B('The deer had raced off before Scout came.', 'It raced off first. Use had. Build it.', '<b>had raced</b>: the deer raced off first.', ['has', 'have'], { from: 'The deer has raced off before Scout came.', to: '*' }),
      W('Who is right?', S('Avrumi ___ at Scout.'), ['Yehuda', '<b>has waved</b>.<br>One boy. Has, then the past form.'], ['Binyamin', '<b>have waved</b>.<br>A name takes have.'], 0, 'One boy: <b>has</b>, then the past form <b>waved</b>.', { c: ['Tzvi Hirsch', '<b>has wave</b>.<br>Has takes the plain verb.'] })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>We have walk all day.</b>',
    opts: ['Have needs the past form.', 'We goes with has, not have.', 'Nothing is wrong. It is right.'], right: 0,
    why: 'Have, then the past form: <b>We have walked all day.</b>', pay: 'You got it!',
    fix: B('We have walked all day.', 'Fix the verb. Build it.', '<b>have walked</b>: the past form.', ['has', 'walk'], { show: S('We have ___ all day. (walk)') }) },
  mixed: [
    P('Which word is the main verb?', S('The boys were hiking fast.'), ['hiking', 'were', 'boys'], 0, '<b>were</b> helps. <b>hiking</b> is the main verb.'),
    P('Which one tells about tomorrow?', '', ['We will hike.', 'We hiked.', 'We hike.'], 0, '<b>will</b> + verb tells what is to come.'),
    P('Which words are the prepositional phrase?', S('The cap fell into the creek.'), ['into the creek', 'the cap', 'fell'], 0, '<b>into</b> starts it. <b>creek</b> ends it.'),
    P('Which one is right?', S('One ranger owns the radio.'), ['the ranger\'s radio', 'the rangers\' radio', 'the rangers radio'], 0, 'One owner: <b>ranger\'s</b>.')
  ],
  check: [
    T('Tzvi Hirsch has found his cap.', ['has', 'found'], TH, '<b>has found</b>: the helper, then the past form.'),
    P(FIT, S('The boys have ___ the fire.'), ['started', 'starting', 'start'], 0, 'After <b>have</b>: the past form, <b>started</b>.'),
    B('Scout has followed the trail.', 'Use has. Build it.', 'One dog: <b>has followed</b>.', ['have', 'follow'], { show: S('Scout ___ the trail. (follow)') }),
    W('Who is right?', S('We ___ the stones.'), ['Binyamin', '<b>have stacked</b>.<br>We takes have, then the past form.'], ['Avrumi', '<b>has stacked</b>.<br>We takes has.'], 0, 'We: <b>have</b>, then the past form <b>stacked</b>.', { c: ['Yehuda', '<b>have stack</b>.<br>Have takes the plain verb.'] }),
    So(HH, HB, [['The drone ___ landed.', 0], ['We ___ packed.', 1], ['You ___ helped.', 1], ['The ranger ___ arrived.', 0]], 'One: has. Many, I, you or we: have.'),
    T('The fire had died before the boys woke.', ['had', 'died'], FIRST, '<b>had died</b>: the fire died first.'),
    P(FIT, S('Look! Scout ___ reached the top.'), ['has', 'having', 'have'], 0, 'One dog: <b>has reached</b>.'),
    B('The boys have climbed the trail.', 'Use have. Build it.', 'Many boys: <b>have climbed</b>.', ['has', 'climb'], { show: S('The boys ___ the trail. (climb)') }),
    T('I have counted the stones.', ['have', 'counted'], TH, '<b>have counted</b>: the helper, then the past form.'),
    P(FIT, S('By tonight, the ranger ___ found us.'), ['will have', 'has', 'had'], 0, 'By tonight is to come: <b>will have found</b>.'),
    F('Which words fit after have? Tap each one.', ['waited', 'wait', 'called', 'call', 'jumped'], ['waited', 'called', 'jumped'], 'Have takes the past form: <b>waited, called, jumped</b>.'),
    B('The rain had stopped before we left.', 'Use had. Build it.', '<b>had stopped</b>: the rain stopped first.', ['has', 'stop'], { show: S('The rain ___ before we left. (stop)') })
  ],
  done: { say: 'I can use has, have and had!', pic: '/pics/core-c45-b2-ch10.webp', alt: 'Tzvi Hirsch tells the story at the campfire; the ranger holds up the red cap',
    made: 'The ranger\'s report', home: 'Tell three things you have done today.' }
});
