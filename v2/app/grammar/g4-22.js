/* v2/app/grammar/g4-22.js: Grammar Level 4, Lesson 22: He runs, they run (pronoun-verb agreement, GRAM.L04.21). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against words that could break them):
   - He and it: the verb gets -s or -es now (he rows, it rings, he fixes). I, we, they: no -s (they row, I ring).
   - Be: I am; he is, it is; we are, they are. In the past: I was, he was, it was; we were, they were.
   - Have: he has, it has; I have, we have, they have.
   Left out on purpose: you (you are, you were: it breaks the "one or many" idea); she (not in this app's stories);
   past verbs other than was and were (they do not change: he rowed, they rowed). Every item is now, or was/were.
   Builds on: Level 4, Lesson 13: subject-verb agreement (with nouns).
   Engine: gr-unit.js. Story: Book B5, The Lighthouse (Shabbos in the lighthouse, the morning after). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var FIT = 'Which verb fits?';
var TW = 'Tap every verb that is wrong.';
var MB = 'Build it. Match the verb.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g4-22', code: 'GRAM.L04.21',
  skill: 'I can match the verb to the pronoun.',
  builds: 'Level 4, Lesson 13: subject-verb agreement',
  game: { game: 'switch-yard', skill: 'GRAM.L04.21' },
  alt: {},
  photos: [['/pics/core-c45-b5-ch7.webp', 'Reb Shimon davens at sunrise; the boys asleep on the floor'], ['/pics/core-c45-b5-ch3.webp', 'Reb Shimon lights Shabbos candles in the lighthouse'], ['/pics/core-c45-b5-ch12.webp', 'A boy rings the fog bell at sunset']],
  hook: { label: 'He or they', title: 'One adds <em>-s</em>. One does not.',
    pic: '/pics/core-c45-b5-ch7.webp', alt: 'Reb Shimon davens at sunrise; the boys asleep on the floor',
    pair: [{ text: '<b>He</b> wake<b>s</b> up early.' }, { text: '<b>They</b> sleep late.' }], point: '<b>He</b> takes a verb with <b>-s</b>. <b>They</b> takes no -s.',
    lines: ['<b>He</b> wakes up early.', '<b>They</b> sleep late.', 'Today: match the verb to the pronoun.'] },
  hookb: P('Which verb fits?', '<b>They ___ late.</b>', ['sleeps', 'sleep', 'sleeping'], 1, '<b>They</b>: no -s. <b>They sleep</b>.', { pay: 'They sleep!' }),
  warm: [
    P('Which pronoun fits?', '<b>Reb Shimon called ___ in.</b>', ['we', 'us', 'they'], 1, 'After called: <b>us</b>.'),
    T('The boys sing, and Cody claps.', ['sing', 'claps'], 'Tap every verb.', 'Verbs: <b>sing</b> and <b>claps</b>.')
  ],
  teach: [
    { label: 'he and it', title: '<em>He</em> and <em>it</em>: add -s.', text: 'He rows, and it rocks.',
      steps: [['<b>He</b>: the verb gets <b>-s</b>. Rows.', [0, 1], 'hA'], ['<b>It</b>: the verb gets <b>-s</b>. Rocks.', [4, 5], 'hB'], ['Ends in s, x, ch or sh? Add -es: he fixes.', []]],
      end: 'He and it: the verb ends in -s.' },
    { label: 'I, we, they', title: '<em>I, we, they</em>: no -s.', text: 'We row, and they rest.',
      steps: [['<b>We</b>: no -s. Row.', [0, 1], 'hA'], ['<b>They</b>: no -s. Rest.', [4, 5], 'hB'], ['I, we and they take the plain verb.', []]],
      end: 'I, we, they: no -s.' },
    { label: 'is and are', title: '<em>Is</em> or <em>are</em>? <em>Has</em> or <em>have</em>?', text: 'He is tired. They are hungry.',
      steps: [['<b>He is</b>. He was, too.', [0, 1], 'hA'], ['<b>They are</b>. They were, too.', [4, 5], 'hB'], ['I am. I was.', []], ['<b>Has</b> or <b>have</b>? He has, it has. I, we, they have.', []]],
      end: 'He is, was, has. They are, were, have.' }
  ],
  we: [
    P(FIT, '<b>He ___ the lamp.</b>', ['light', 'lights', 'lighting'], 1, '<b>He</b>: add -s. <b>He lights</b>.', { hint: 'He: add -s.' }),
    T('They sings, and he hum.', ['sings', 'hum'], TW, '<b>They sing</b>. <b>He hums</b>.', { hint: 'Check each pronoun.' }),
    B('We were tired.', MB, '<b>We</b>: <b>were</b>.', ['was'], { show: S('We ___ tired. (was or were)'), hint: 'We means more than one.' }),
    W('Who is right?', '<b>It ___ every night.</b>', ['Tzvi Hirsch', 'ring'], ['Dovid', 'rings'], 1, '<b>It</b>: add -s. <b>It rings</b>.', { c: ['Avrumi', 'ringing'], pay: 'Dovid got it!' })
  ],
  levels: ['Level 1: add -s or not', 'Level 2: is, are, was, were, has, have', 'Level 3: build and fix'],
  L1: [
    P(FIT, '<b>They ___ the boat.</b>', ['pull', 'pulls', 'pulling'], 0, '<b>They</b>: no -s. <b>They pull</b>.'),
    P(FIT, '<b>It ___ in the wind.</b>', ['shake', 'shaking', 'shakes'], 2, '<b>It</b>: add -s. <b>It shakes</b>.'),
    P(FIT, '<b>I ___ the waves.</b>', ['watches', 'watch', 'watching'], 1, '<b>I</b>: no -s. <b>I watch</b>.'),
    P(FIT, '<b>He ___ the net.</b>', ['fixes', 'fix', 'fixing'], 0, '<b>He</b>: add -es. <b>He fixes</b>.'),
    P(FIT, '<b>We ___ zemiros.</b>', ['sings', 'singing', 'sing'], 2, '<b>We</b>: no -s. <b>We sing</b>.'),
    P(FIT, '<b>He ___ the stairs.</b>', ['climb', 'climbs', 'climbing'], 1, '<b>He</b>: add -s. <b>He climbs</b>.')
  ],
  L2: [
    P(FIT, '<b>They ___ hungry.</b>', ['is', 'am', 'are'], 2, '<b>They are</b>.'),
    T('He are tired, and we is cold.', ['are', 'is'], TW, '<b>He is</b> tired. <b>We are</b> cold.'),
    P(FIT, '<b>I ___ ready.</b>', ['am', 'is', 'are'], 0, '<b>I am</b>.'),
    P(FIT, '<b>Last night, he ___ awake.</b>', ['were', 'was', 'are'], 1, '<b>He was</b>.'),
    T('They has a map, and he have a lamp.', ['has', 'have'], TW, '<b>They have</b> a map. <b>He has</b> a lamp.'),
    P(FIT, '<b>Last night, we ___ scared.</b>', ['was', 'is', 'were'], 2, '<b>We were</b>.')
  ],
  L3: [
    B('He lights the candles.', MB, '<b>He</b>: add -s. <b>He lights</b>.', ['light'], { show: S('He ___ the candles. (light)') }),
    B('They sing zemiros.', MB, '<b>They</b>: no -s. <b>They sing</b>.', ['sings'], { show: S('They ___ zemiros. (sing)') }),
    B('It is late.', MB, '<b>It is</b>.', ['are'], { show: S('It ___ late. (is or are)') }),
    B('We have a long table.', MB, '<b>We have</b>.', ['has'], { show: S('We ___ a long table. (has or have)') }),
    B('He was tired.', MB, '<b>He was</b>.', ['were'], { show: S('He ___ tired. (was or were)') }),
    B('I fix the lamp.', MB, '<b>I</b>: no -s. <b>I fix</b>.', ['fixes'], { show: S('I ___ the lamp. (fix)') })
  ],
  big: { label: 'Fix the Shabbos letter', pic: '/pics/core-c45-b5-ch3.webp', alt: 'Reb Shimon lights Shabbos candles in the lighthouse',
    lines: ['<b>Cody\'s letter home:</b>', 'Reb Shimon light the candles. We sings zemiros. He tell us stories. They are long and good.'],
    steps: [
      T('Reb Shimon light the candles. We sings zemiros. He tell us stories. They are long and good.', ['light', 'sings', 'tell'], 'Tap the 3 verbs that are wrong.', '<b>Reb Shimon lights</b>. <b>We sing</b>. <b>He tells</b>. <b>They are</b> is right.', { pay: 'All three!' }),
      B('Reb Shimon lights the candles.', 'Fix it. He: add -s.', 'One man, like he: <b>lights</b>.', ['light'], { from: 'Reb Shimon light the candles.', to: 'Reb Shimon lights the candles.' }),
      B('We sing zemiros.', 'Fix it. We: no -s.', '<b>We sing</b>.', ['sings'], { from: 'We sings zemiros.', to: 'We sing zemiros.' }),
      B('He tells us stories.', 'Fix it. He: add -s.', '<b>He tells</b>.', ['tell'], { from: 'He tell us stories.', to: 'He tells us stories.' }),
      B('We were happy.', 'Add the end. Was or were?', '<b>We were</b>.', ['was'], { to: '*', show: S('We ___ happy. (was or were)') })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>They was very tired.</b>',
    opts: ['They is more than one. It should be they were.', 'It should be they is.', 'Nothing is wrong with it.'], right: 0,
    why: '<b>They were very tired.</b>', pay: 'They were!',
    fix: B('They were very tired.', 'Fix it. Build it.', '<b>They were</b>.', ['was', 'is']) },
  mixed: [
    P('Which pronoun fits?', '<b>Cody and ___ fixed the net.</b>', ['me', 'I', 'us'], 1, 'Cover <b>Cody and</b>: <b>I fixed</b>.'),
    P('Who or what does it stand for?', '<b>The bell was loud. It rang all night.</b>', ['The bell', 'The night', 'The boys'], 0, '<b>It</b>: one thing, <b>the bell</b>.', { keep: true }),
    P('Which helper fits?', '<b>We are not sure. It ___ rain later.</b>', ['must', 'can', 'may'], 2, 'Not sure: maybe. <b>May</b>.')
  ],
  check: [
    P(FIT, '<b>He ___ the boat.</b>', ['rows', 'row', 'rowing'], 0, '<b>He</b>: add -s. <b>He rows</b>.'),
    T('We has a lamp, and it shine.', ['has', 'shine'], TW, '<b>We have</b> a lamp. <b>It shines</b>.'),
    B('They rest on the rocks.', MB, '<b>They</b>: no -s. <b>They rest</b>.', ['rests'], { show: S('They ___ on the rocks. (rest)') }),
    P(FIT, '<b>We ___ hungry.</b>', ['am', 'is', 'are'], 2, '<b>We are</b>.'),
    W('Who is right?', '<b>He ___ the fog bell.</b>', ['Yehuda', 'ring'], ['Avrumi', 'ringing'], 2, '<b>He</b>: add -s. <b>He rings</b>.', { c: ['Binyamin', 'rings'] }),
    P(FIT, '<b>Last night, they ___ awake.</b>', ['was', 'were', 'is'], 1, '<b>They were</b>.'),
    T('He watch the sea, and I sees a gull.', ['watch', 'sees'], TW, '<b>He watches</b>. <b>I see</b>.'),
    P(FIT, '<b>It ___ late.</b>', ['are', 'am', 'is'], 2, '<b>It is</b>.'),
    B('He has a map.', MB, '<b>He has</b>.', ['have'], { show: S('He ___ a map. (has or have)') }),
    P(FIT, '<b>I ___ the stairs.</b>', ['climb', 'climbs', 'climbing'], 0, '<b>I</b>: no -s. <b>I climb</b>.'),
    W('Who is right?', '<b>We ___ tired.</b>', ['Tzvi Hirsch', 'was'], ['Avrumi', 'were'], 1, '<b>We were</b>.', { c: ['Dovid', 'is'] }),
    P(FIT, '<b>It ___ in the dark.</b>', ['glow', 'glows', 'glowing'], 1, '<b>It</b>: add -s. <b>It glows</b>.')
  ],
  done: { say: 'I can match the verb to the pronoun!', pic: '/pics/core-c45-b5-ch12.webp', alt: 'A boy rings the fog bell at sunset',
    made: 'The Shabbos letter, fixed', home: 'Say what he does each day. Then what they do.' }
});
