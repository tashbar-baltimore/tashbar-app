/* v2/app/grammar/g4-31.js: Grammar Level 4, Lesson 31: Adverbs that compare (GRAM.L04.30). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against words that could break them):
   - Two actions: add -er and say than (ran faster than). Three or more: add -est (ran the fastest of all).
   - Words made with -ly (care + -ly) use more and most: more carefully, most carefully. Never more and -er together.
   Left out on purpose: -ly words that also have a short -er form people say (slower, quicker, louder, quieter, neater, softer),
   so a "more ...ly" answer never has a second right answer; early (it ends in -ly but takes -er); well, better, best (Lesson 29 is good, better, best).
   The short words (fast, hard, high, late, soon) are only used after a verb.
   Builds on: Level 4, Lesson 30: adverbs.
   Engine: gr-unit.js. Story: Book B1, The Missing Esrog (the Glen Avenue Crew follows the leaves up the stairs). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who;
var FIT = 'Which word fits?';
var TC = 'Tap the 2 words that compare.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g4-31', code: 'GRAM.L04.30',
  skill: 'I can compare actions: faster, more carefully.',
  builds: 'Level 4, Lesson 30: adverbs',
  game: { game: 'switch-yard', skill: 'GRAM.L04.30' },
  alt: {},
  photos: [['/pics/core-c45-b1-ch3-leaves.webp', 'Leaves on the stairs going up'], ['/pics/core-c45-b1-ch4-gomez.webp', 'The custodian finds the boys on the third floor'], ['/pics/core-c45-b1-cover.webp', 'Four boys stare into an empty silver box']],
  hook: { label: 'Adverbs that compare', title: 'Who ran <em>faster</em>?',
    pic: '/pics/core-c45-b1-ch3-leaves.webp', alt: 'Leaves on the stairs going up',
    pair: [{ text: 'Dovid ran fast.' }, { text: 'Dovid ran <b>faster</b> than Nosson.' }], point: '<b>Faster</b> compares how two boys ran.',
    lines: ['Dovid ran fast.', 'Dovid ran <b>faster</b> than Nosson.', 'Today: words that compare actions.'] },
  hookb: P('Which word compares the two boys?', '<b>Dovid ran faster than Nosson.</b>', ['ran', 'faster', 'Nosson'], 1, '<b>Faster</b> compares how they ran.', { pay: 'Faster!' }),
  warm: [
    P('Which word tells how?', '<b>Yehuda closed the box gently.</b>', ['closed', 'box', 'gently'], 2, '<b>Gently</b> tells how he closed it.'),
    P('Which word tells where?', '<b>The boys looked upstairs.</b>', ['boys', 'looked', 'upstairs'], 2, '<b>Upstairs</b> tells where they looked.')
  ],
  teach: [
    { label: 'two', title: 'Two? Add <em>-er</em>.', text: 'Dovid ran faster than Nosson.',
      steps: [['<b>Ran</b> is the verb.', [1], 'hA'], ['<b>Faster</b> tells how he ran.', [2], 'hB'], ['<b>Than</b> shows we compare two.', [3], 'hD']],
      end: 'Two: add -er, then say than.' },
    { label: 'three or more', title: 'Three or more? Add <em>-est</em>.', text: 'Avrumi ran the fastest of all.',
      steps: [['<b>Fastest</b> tells how he ran.', [3], 'hB'], ['<b>Of all</b> means more than two.', [4, 5], 'hD']],
      end: 'Three or more: add -est.' },
    { label: '-ly words', title: '-ly words use <em>more</em>.', text: 'Yehuda worked more carefully than Dovid.',
      steps: [['<b>Carefully</b> is care + -ly.', [3], 'hB'], ['So we say <b>more</b> before it.', [2], 'hA'], ['Of all: <b>most carefully</b>.', []]],
      end: 'Words made with -ly use more and most.' }
  ],
  we: [
    P(FIT, '<b>Dovid jumped ___ than Nosson.</b>', ['high', 'higher', 'highest'], 1, 'Two boys and than: <b>higher</b>.', { hint: 'Two boys. Look for than.' }),
    P(FIT, '<b>Of all the boys, Binyamin worked the ___.</b>', ['hard', 'harder', 'hardest'], 2, 'Of all: <b>hardest</b>.', { hint: 'Of all means more than two.' }),
    T('Dovid ran faster than Nosson, but Avrumi ran the fastest.', ['faster', 'fastest'], TC, '<b>Faster</b>: two boys. <b>Fastest</b>: of all.'),
    W('Who is right?', '<b>Avrumi ran ___ than Tzvi.</b> Which word fits?', ['Yehuda', 'fastest'], ['Dovid', 'more fast'], 2, 'Two boys: <b>faster</b>.', { c: ['Binyamin', 'faster'], pay: 'Binyamin got it!' })
  ],
  levels: ['Level 1: -er and -est', 'Level 2: more and most', 'Level 3: build it'],
  L1: [
    P(FIT, '<b>Dovid ran ___ than Nosson.</b>', ['fast', 'faster', 'fastest'], 1, 'Two boys: <b>faster</b> than.'),
    P(FIT, '<b>Of all the boys, Tzvi slept the ___.</b>', ['late', 'later', 'latest'], 2, 'Of all: <b>latest</b>.'),
    P(FIT, '<b>The ball went ___ than the fence.</b>', ['high', 'higher', 'highest'], 1, 'Two things: <b>higher</b> than.'),
    T('Nosson worked harder than Dovid, and Yehuda worked the hardest.', ['harder', 'hardest'], TC, '<b>Harder</b>: two boys. <b>Hardest</b>: of all.'),
    P(FIT, '<b>Of the three boys, Binyamin swam the ___.</b>', ['fast', 'faster', 'fastest'], 2, 'Three boys: <b>fastest</b>.'),
    P(FIT, '<b>The bus came ___ than the van.</b>', ['late', 'later', 'latest'], 1, 'Two things: <b>later</b> than.')
  ],
  L2: [
    P(FIT, '<b>Yehuda wrote ___ than Avrumi.</b>', ['more neatly', 'neatlier', 'most neatly'], 0, 'Two boys: <b>more neatly</b> than.'),
    P(FIT, '<b>Of all the boys, Dovid waited the ___.</b>', ['more patiently', 'patientliest', 'most patiently'], 2, 'Of all: <b>most patiently</b>.'),
    P(FIT, '<b>Tzvi held the box ___ than Nosson.</b>', ['more carefully', 'carefullier', 'most carefully'], 0, 'Two boys: <b>more carefully</b> than.'),
    T('Binyamin spoke more politely than his brother.', ['more', 'politely'], TC, '<b>More politely</b> compares the two.'),
    P(FIT, '<b>Of the six boys, Avrumi answered the ___.</b>', ['more bravely', 'most bravely', 'braveliest'], 1, 'Six boys: <b>most bravely</b>.'),
    P(FIT, '<b>Nosson listened ___ than Dovid.</b>', ['more eagerly', 'eagerlier', 'most eagerly'], 0, 'Two boys: <b>more eagerly</b> than.')
  ],
  L3: [
    B('Dovid ran faster than Nosson.', 'Build it. Compare the two boys.', 'Two boys: <b>faster</b> than.', ['fastest'], { show: S('Dovid ran ___ than Nosson. (fast)'), alt: ['Nosson ran faster than Dovid.'] }),
    B('Avrumi worked the hardest of all.', 'Build it. Compare them all.', 'Of all: <b>hardest</b>.', ['harder'], { show: S('Avrumi worked the ___ of all. (hard)') }),
    B('Yehuda wrote more neatly than Tzvi.', 'Build it. Compare the two boys.', 'Neatly is an -ly word: <b>more neatly</b>.', ['most'], { show: S('Yehuda wrote ___ than Tzvi. (neatly)'), alt: ['Tzvi wrote more neatly than Yehuda.'] }),
    B('Binyamin waited the most patiently of all.', 'Build it. Compare them all.', 'Of all: <b>most patiently</b>.', ['more'], { show: S('Binyamin waited the ___ of all. (patiently)') }),
    B('The ball went higher than the fence.', 'Build it. Compare the two.', 'Two things: <b>higher</b> than.', ['highest'], { show: S('The ball went ___ than the fence. (high)') }),
    B('Nosson came the latest of all.', 'Build it. Compare them all.', 'Of all: <b>latest</b>.', ['later'], { show: S('Nosson came the ___ of all. (late)') })
  ],
  big: { label: 'Fix the stair notes', pic: '/pics/core-c45-b1-ch4-gomez.webp', alt: 'The custodian finds the boys on the third floor',
    lines: ['<b>Avrumi\'s stair notes:</b>', 'We followed the leaves up the stairs. Dovid climbed fastest than Nosson. Binyamin stepped carefullier than Tzvi.'],
    steps: [
      T('We followed the leaves up the stairs. Dovid climbed fastest than Nosson. Binyamin stepped carefullier than Tzvi.', ['fastest', 'carefullier'], 'Tap the 2 wrong words.', '<b>Fastest</b> is for three or more. <b>Carefullier</b> is not a word.', { pay: 'Found both!' }),
      B('Dovid climbed faster than Nosson.', 'Fix the line. Build it.', 'Two boys: <b>faster</b> than.', ['fastest'], { from: 'Dovid climbed fastest than Nosson.', to: '*', alt: ['Nosson climbed faster than Dovid.'] }),
      B('Binyamin stepped more carefully than Tzvi.', 'Fix the line. Build it.', 'An -ly word: <b>more carefully</b>.', ['carefullier'], { from: 'Binyamin stepped carefullier than Tzvi.', to: '*', alt: ['Tzvi stepped more carefully than Binyamin.'] }),
      B('Yehuda climbed the fastest of all.', 'Add a line. Who climbed the fastest?', 'Of all: <b>fastest</b>.', ['faster'], { to: 'Yehuda climbed the fastest of all.', show: S('Yehuda climbed the ___ of all. (fast)') }),
      B('Avrumi climbed the most carefully of all.', 'Add a line. Use most.', 'Of all, an -ly word: <b>most carefully</b>.', ['more'], { to: 'Avrumi climbed the most carefully of all.', show: S('Avrumi climbed the ___ of all. (carefully)') })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>Avrumi ran more faster than Dovid.</b>',
    opts: ['Faster is enough. Take out more.', 'It should be fastest than Dovid.', 'Nothing is wrong with it.'], right: 0,
    why: 'Never more and -er together: <b>Avrumi ran faster than Dovid.</b>', pay: 'Faster!',
    fix: B('Avrumi ran faster than Dovid.', 'Fix it. Build it.', 'Two boys: <b>faster</b> than.', ['more'], { alt: ['Dovid ran faster than Avrumi.'] }) },
  mixed: [
    P('Which word tells how?', '<b>Dovid opened the box slowly.</b>', ['opened', 'box', 'slowly'], 2, '<b>Slowly</b> tells how he opened it.'),
    P(FIT, '<b>This drawing is ___ than that one.</b>', ['good', 'better', 'best'], 1, 'Two drawings: <b>better</b>.'),
    P(FIT, '<b>Of all the clues, the dot was the ___ important.</b>', ['more', 'most', 'much'], 1, 'Of all: <b>most</b> important.')
  ],
  check: [
    P(FIT, '<b>Nosson swam ___ than Dovid.</b>', ['fast', 'faster', 'fastest'], 1, 'Two boys: <b>faster</b> than.'),
    P(FIT, '<b>Of all the boys, Yehuda jumped the ___.</b>', ['high', 'higher', 'highest'], 2, 'Of all: <b>highest</b>.'),
    P(FIT, '<b>Avrumi spoke ___ than Binyamin.</b>', ['more politely', 'politelier', 'most politely'], 0, 'Two boys: <b>more politely</b> than.'),
    P(FIT, '<b>Of the six boys, Dovid worked the ___.</b>', ['more carefully', 'carefullest', 'most carefully'], 2, 'Six boys: <b>most carefully</b>.'),
    T('Tzvi came later than Nosson, but Dovid came the latest.', ['later', 'latest'], TC, '<b>Later</b>: two boys. <b>Latest</b>: of all.'),
    B('Yehuda ran faster than Avrumi.', 'Build it. Compare the two boys.', 'Two boys: <b>faster</b> than.', ['fastest'], { show: S('Yehuda ran ___ than Avrumi. (fast)'), alt: ['Avrumi ran faster than Yehuda.'] }),
    W('Who is right?', '<b>Of all the boys, Nosson worked the ___.</b> Which word fits?', ['Dovid', 'harder'], ['Yehuda', 'hardest'], 1, 'Of all: <b>hardest</b>.', { c: ['Avrumi', 'more hard'] }),
    B('Binyamin waited more patiently than Dovid.', 'Build it. Compare the two boys.', 'An -ly word: <b>more patiently</b>.', ['most'], { show: S('Binyamin waited ___ than Dovid. (patiently)'), alt: ['Dovid waited more patiently than Binyamin.'] }),
    P(FIT, '<b>The rain came ___ than we thought.</b>', ['soon', 'sooner', 'soonest'], 1, 'Two times: <b>sooner</b> than.'),
    P('Which one is right?', '<b>Dovid ran ___ than Tzvi.</b>', ['more faster', 'faster', 'more fast'], 1, 'Just -er: <b>faster</b>.'),
    T('Avrumi read more carefully than Yehuda.', ['more', 'carefully'], TC, '<b>More carefully</b> compares the two.'),
    B('Tzvi swam the fastest of all.', 'Build it. Compare them all.', 'Of all: <b>fastest</b>.', ['faster'], { show: S('Tzvi swam the ___ of all. (fast)') })
  ],
  done: { say: 'I can compare actions!', pic: '/pics/core-c45-b1-cover.webp', alt: 'Four boys stare into an empty silver box',
    made: 'Avrumi\'s stair notes, fixed', home: 'Tell who at home walks the fastest.' }
});
