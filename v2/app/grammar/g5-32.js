/* v2/app/grammar/g5-32.js: Grammar Level 5, Lesson 32: Irregular verbs (GRAM.L05.27). Seat G5-TAIL (plan grammar-3L3-G5D-PLAN.md, rows of seat GR-B split 2026-12-22).
   SOURCE: skill and order from her Grade 5 grammar book, lessons 38-40 (the review lesson goes to the game). Our own sentences (her rule).
   One step past Level 4, Lesson 18 (irregular past forms) and g5-29 (has, have, had + the past form): some verbs have a third form,
   and it is the one that goes after has, have or had.
   The rules taught (each checked against words that could break them):
   - The taught list, three forms each: go went gone, see saw seen, take took taken, write wrote written, bring brought brought,
     ring rang rung, sing sang sung, eat ate eaten, give gave given, know knew known, fly flew flown, begin began begun.
   - No helper: the past form (We went. The bell rang.). After has, have or had: the third form (has gone, have rung).
   Break cases kept out: verbs with two right forms (dove/dived, lit/lighted, shined/shone); lie and lay; brought as a two-form
   question (bring is taught, but never asked as past vs third, since both are brought).
   Two-right test: decoys are the other form and the -ed form; no build has a moving part. tworight.js run.
   Who's right?: Tzvi Hirsch right in Together, Avrumi in the big step, Yehuda in the check.
   Builds on: g5-29: has, have and had with the right verb. Engine: gr-unit.js.
   Story: Book B5, the lighthouse: Tzvi Hirsch writes the lighthouse log. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var FIT = 'Which word fits?', TH = 'Tap the helper and its verb.', PT = 'Which are past forms? Tap each one.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-32', code: 'GRAM.L05.27', shufPicks: true,
  skill: 'I can use irregular verbs.',
  builds: 'g5-29: has, have and had with the right verb',
  game: { game: 'switch-yard', skill: 'GRAM.L05.27' },
  photos: [['/pics/core-c45-b5-ch12.webp', 'A boy rings the fog bell at sunset'], ['/pics/core-c45-b5-ch4.webp', 'The Shabbos meal and zemiros in the lighthouse']],
  hook: { label: 'No -ed', title: 'Which one is right?',
    pic: '/pics/core-c45-b5-ch12.webp', alt: 'A boy rings the fog bell at sunset',
    pair: [{ text: 'Tzvi Hirsch ringed the bell.' }, { text: 'Tzvi Hirsch <b>rang</b> the bell.' }], point: 'Ring does not take -ed. It changes: rang.',
    lines: ['Tzvi Hirsch ringed the bell.', 'Tzvi Hirsch rang the bell.'] },
  hookb: P('Which one is right?', '', ['We have seen it.', 'We have saw it.', 'We have seed it.'], 0, 'After have: the third form, <b>seen</b>.', { pay: 'Yes!' }),
  warm: [
    P(FIT, S('Reb Shimon has ___ the door.'), ['locked', 'locking', 'lock'], 0, 'Has, then the past form: <b>locked</b>.'),
    P('How do you show the title?', S('a book: The Lighthouse Boys'), ['slanted letters', 'quotation marks', 'no marks'], 0, 'A book is long: <b>slanted letters</b>.')
  ],
  teach: [
    { label: 'the past', title: 'Some verbs change', text: 'Yesterday we went to the lighthouse.',
      steps: [['<b>Yesterday</b>: the past.', [0], 'hA'],
        ['<b>went</b> is the past of go. No -ed.', [2], 'hB']],
      end: 'Some verbs change. Go, went.' },
    { label: 'the third form', title: 'After has, have or had', text: 'Reb Shimon has rung the bell.',
      steps: [['<b>has</b> is the helper.', [2], 'hA'],
        ['So the third form: <b>rung</b>.', [3], 'hB']],
      end: 'After has, have or had: the third form.' },
    { label: 'three forms', title: 'Sing, sang, sung', text: 'We sang. We have sung.',
      steps: [['No helper: <b>sang</b>.', [1], 'hA'],
        ['With have: <b>sung</b>.', [4, 5], 'hB']],
      end: 'Most verbs match: packed, has packed. These change.' }
  ],
  we: [
    P(FIT, S('Yesterday Cody ___ a letter.'), ['wrote', 'written', 'writed'], 0, 'No helper: the past form, <b>wrote</b>.', { hint: 'Is there a has, have or had?' }),
    B('The boys have eaten supper.', 'Use have. Build it.', 'After have: the third form, <b>eaten</b>.', ['ate', 'eated'], { show: S('The boys have ___ supper. (eat)'), hint: 'Eat, ate, eaten.' }),
    W('Who is right?', S('Reb Shimon has ___ the boat. (take)'), ['Tzvi Hirsch', '<b>has taken</b>.<br>Has takes the third form.'], ['Yehuda', '<b>has took</b>.<br>Took is right after has.'], 0, 'Take, took, taken. After has: <b>taken</b>.', { c: ['Avrumi', '<b>has taked</b>.<br>Just add -ed.'], hint: 'Has: the third form.', pay: 'Tzvi Hirsch got it!' }),
    So('Which form fits?', ['went', 'gone'], [['Yesterday we ___ home.', 0], ['We have ___ home.', 1], ['The boat ___ out.', 0], ['It has ___ out.', 1]], 'No helper: <b>went</b>. After has or have: <b>gone</b>.')
  ],
  levels: ['Level 1: the past form', 'Level 2: the third form', 'Level 3: which form?'],
  L1: [
    B('We went to the lighthouse.', 'Use the past of go. Build it.', 'Go, <b>went</b>, gone.', ['goed', 'gone'], { show: S('We ___ to the lighthouse. (go)') }),
    P(FIT, S('Last night the boys ___ zemiros.'), ['sang', 'singed', 'sung'], 0, 'No helper: the past form, <b>sang</b>.'),
    B('Captain Turner brought a map.', 'Use the past of bring. Build it.', 'Bring, <b>brought</b>.', ['bringed', 'brang'], { show: S('Captain Turner ___ a map. (bring)') }),
    F(PT, ['knew', 'known', 'flew', 'flown', 'began'], ['knew', 'flew', 'began'], 'Past forms: <b>knew, flew, began</b>. Known and flown need a helper.')
  ],
  L2: [
    B('The boat has gone out.', 'Use has. Build it.', 'After has: the third form, <b>gone</b>.', ['went', 'goed'], { show: S('The boat has ___ out. (go)') }),
    P(FIT, S('Have you ___ the green light?'), ['seen', 'seeing', 'saw'], 0, 'After have: the third form, <b>seen</b>.'),
    B('Reb Shimon had given us candles.', 'Use had. Build it.', 'After had: the third form, <b>given</b>.', ['gave', 'gived'], { show: S('Reb Shimon had ___ us candles. (give)') }),
    T('We have known Cody a long time.', ['have', 'known'], TH, '<b>have known</b>: the helper, then the third form.')
  ],
  L3: [
    So('Which form fits?', ['saw', 'seen'], [['We ___ a green light.', 0], ['We have ___ it before.', 1], ['Cody ___ the boat.', 0], ['Cody has ___ the boat.', 1]], 'No helper: <b>saw</b>. After has or have: <b>seen</b>.'),
    P(FIT, S('The drone has ___ over the bay.'), ['flown', 'flew', 'flied'], 0, 'After has: the third form, <b>flown</b>.'),
    B('The boys began to daven.', 'No helper. Build it.', 'No helper: the past form, <b>began</b>.', ['begun', 'beginned'], { show: S('The boys ___ to daven. (begin)') }),
    T('Tzvi Hirsch had written the date.', ['had', 'written'], TH, '<b>had written</b>: the helper, then the third form.')
  ],
  big: { label: 'Fix the lighthouse log', pic: '/pics/core-c45-b5-ch12.webp', alt: 'A boy rings the fog bell at sunset',
    lines: ['<b>Tzvi Hirsch\'s log, first try:</b>', 'We goed to the light. Reb Shimon rung the bell. We have ate. The fog had began.'],
    steps: [
      B('We went to the light.', 'Fix the verb. Build it.', 'No helper: <b>went</b>.', ['goed', 'gone'], { from: 'We goed to the light.', to: '*', pay: 'In the log!' }),
      B('Reb Shimon rang the bell.', 'Fix the verb. Build it.', 'No helper: the past form, <b>rang</b>.', ['rung', 'ringed'], { from: 'Reb Shimon rung the bell.', to: '*' }),
      B('We have eaten.', 'Fix the verb. Build it.', 'After have: the third form, <b>eaten</b>.', ['ate', 'eated'], { from: 'We have ate.', to: '*' }),
      B('The fog had begun.', 'Fix the verb. Build it.', 'After had: the third form, <b>begun</b>.', ['began', 'beginned'], { from: 'The fog had began.', to: '*' }),
      W('Who is right?', S('The boys have ___ the song. (sing)'), ['Avrumi', '<b>have sung</b>.<br>After have: the third form.'], ['Tzvi Hirsch', '<b>have sang</b>.<br>Sang goes after have.'], 0, 'Sing, sang, sung. After have: <b>sung</b>.', { c: ['Binyamin', '<b>have singed</b>.<br>Just add -ed.'] })
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>Cody has took the rope.</b>',
    opts: ['After has, use taken.', 'Has should be have here.', 'Nothing is wrong. It is right.'], right: 0,
    why: 'Take, took, taken. After has: <b>Cody has taken the rope.</b>', pay: 'You got it!',
    fix: B('Cody has taken the rope.', 'Fix the verb. Build it.', 'After has: the third form, <b>taken</b>.', ['took', 'taked'], { show: S('Cody has ___ the rope. (take)') }) },
  mixed: [
    P('How do you show a product name?', S('Bright Flame oil'), ['no marks', 'marks around it', 'a capital on oil'], 0, 'A product: capitals on the brand, <b>no marks</b>.'),
    P('Which word is the linking verb?', S('The sea looked calm.'), ['looked', 'calm', 'the sea'], 0, 'The sea was calm. <b>looked</b> links.'),
    P(FIT, S('The boys ___ packed the boat.'), ['have', 'has', 'having'], 0, 'Many boys: <b>have</b>.'),
    P('Which word is the helping verb?', S('Cody was waving from the dock.'), ['was', 'waving', 'Cody'], 0, '<b>was</b> helps. <b>waving</b> is the main verb.')
  ],
  check: [
    P(FIT, S('Last week we ___ to the bay.'), ['went', 'gone', 'goed'], 0, 'No helper: the past form, <b>went</b>.'),
    B('The bell has rung twice.', 'Use has. Build it.', 'After has: the third form, <b>rung</b>.', ['rang', 'ringed'], { show: S('The bell has ___ twice. (ring)') }),
    So('Which form fits?', ['ate', 'eaten'], [['We ___ challah.', 0], ['We have ___ challah.', 1], ['Cody ___ an apple.', 0], ['Cody had ___ an apple.', 1]], 'No helper: <b>ate</b>. After has, have or had: <b>eaten</b>.'),
    W('Who is right?', S('Reb Shimon had ___ the log. (write)'), ['Yehuda', '<b>had written</b>.<br>After had: the third form.'], ['Avrumi', '<b>had wrote</b>.<br>Wrote goes after had.'], 0, 'Write, wrote, written. After had: <b>written</b>.', { c: ['Tzvi Hirsch', '<b>had writed</b>.<br>Just add -ed.'] }),
    T('The boys have flown a kite.', ['have', 'flown'], TH, '<b>have flown</b>: the helper, then the third form.'),
    F(PT, ['gave', 'given', 'took', 'taken', 'saw'], ['gave', 'took', 'saw'], 'Past forms: <b>gave, took, saw</b>. Given and taken need a helper.'),
    B('Captain Turner knew the way.', 'No helper. Build it.', 'No helper: the past form, <b>knew</b>.', ['known', 'knowed'], { show: S('Captain Turner ___ the way. (know)') }),
    P(FIT, S('The boys have ___ the candles. (bring)'), ['brought', 'bringed', 'brang'], 0, 'Bring, brought, brought. <b>brought</b>.'),
    T('Cody has seen the green light.', ['has', 'seen'], TH, '<b>has seen</b>: the helper, then the third form.'),
    So('Which form fits?', ['began', 'begun'], [['The rain ___ at night.', 0], ['The rain had ___ by then.', 1], ['Zemiros ___ at eight.', 0], ['Zemiros have ___.', 1]], 'No helper: <b>began</b>. After has, have or had: <b>begun</b>.'),
    B('Reb Shimon gave us the log.', 'No helper. Build it.', 'No helper: the past form, <b>gave</b>.', ['given', 'gived'], { show: S('Reb Shimon ___ us the log. (give)') }),
    P(FIT, S('We have ___ that song before.'), ['sung', 'sang', 'singing'], 0, 'After have: the third form, <b>sung</b>.')
  ],
  done: { say: 'I can use irregular verbs!', pic: '/pics/core-c45-b5-ch9.webp', alt: 'Captain Turner shakes hands with the boys; Cody beside him',
    made: 'The lighthouse log', home: 'Say what you ate and what you have eaten today.' }
});
