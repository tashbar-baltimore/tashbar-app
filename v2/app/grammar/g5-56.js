/* v2/app/grammar/g5-56.js: Grammar Level 5, Lesson 56: Compare with more and most (GRAM.L05.45). Seat G5-TAIL (took rows 55-68 over 2026-12-22; plan grammar-3L4-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book. Our own sentences (her rule).
   One step past g5-55 (-er and -est): long words compare with more (two things) and most (three or more); never both.
   The rules taught (each checked against words that could break them):
   - Long words (careful, beautiful, important, helpful, surprising, delicious) take more and most: more careful, most careful.
   - Short words keep -er and -est (taller, tallest), as in g5-55.
   - Never both: more taller, most carefullest are wrong.
   Break cases kept out: two-part words that go both ways (quiet, simple, gentle, narrow, polite, clever); good and bad (g5-57).
   Two-right test: every item says how many things (two, of all, of the three), so only more or only most fits. tworight.js run.
   Who's right?: Yehuda right in Together, Binyamin in the big step, Tzvi Hirsch in the check.
   Builds on: g5-55: compare with -er and -est. Engine: gr-unit.js.
   Story: Book B1, the lost esrog: the boys pick the most important clue. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var WF = 'Which words fit?', TC = 'Tap the words that compare.', BC = 'Count the things. Build it.', MM = 'more or most?';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-56', code: 'GRAM.L05.45', shufPicks: true,
  skill: 'I can compare with more and most.',
  builds: 'g5-55: compare with -er and -est',
  game: { game: 'switch-yard', skill: 'GRAM.L05.45' },
  notRight: { 'The bag was more important than the leaf.': 'the case notes say the leaf was the clue that mattered' },
  photos: [['/pics/core-c45-b1-ch7.webp', 'The boys lean close over a pencil drawing of an esrog'], ['/pics/core-c45-b1-ch8.webp', 'The boys crowd the doorway of the Rav\'s office holding a notebook, a drawing and a tiny bag']],
  hook: { label: 'Long words', title: 'Which one is right?',
    pic: '/pics/core-c45-b1-ch7.webp', alt: 'The boys lean close over a pencil drawing of an esrog',
    pair: [{ text: 'This drawing is beautifuller.' }, { text: 'This drawing is <b>more beautiful</b>.' }], point: 'beautiful is a long word. Use more.',
    lines: ['This drawing is beautifuller.', 'This drawing is more beautiful.'] },
  hookb: P(WF, S('Of all the clues, the dot was the ___.'), ['most important', 'more important', 'importantest'], 0, 'All the clues: three or more. Long word: <b>most important</b>.', { pay: 'Yes!' }),
  warm: [
    P('Which word fits?', S('Of the two stones, this one is ___.'), ['bigger', 'biggest', 'biger'], 0, 'Two stones: -er. Double the g: <b>bigger</b>.'),
    P('Which word is an adjective?', S('Avrumi made a careful drawing.'), ['careful', 'made', 'drawing'], 0, '<b>careful</b> tells what kind of drawing.')
  ],
  teach: [
    { label: 'more', title: 'Two things: more', text: 'Dovid was more careful than Nosson.',
      steps: [['Two boys. careful is a long word.', [0, 3, 5], 'hA'],
        ['Put <b>more</b> before it: <b>more careful</b>.', [2, 3], 'hB']],
      end: 'Long word, two things: more.' },
    { label: 'most', title: 'Three or more: most', text: 'Of all the clues, the dot was the most important.',
      steps: [['All the clues: three or more.', [1, 2, 3], 'hA'],
        ['<b>most important</b>.', [9, 10], 'hB']],
      end: 'Long word, three or more: most.' },
    { label: 'never both', title: 'Never both', text: 'taller more careful',
      steps: [['Short word: <b>taller</b>. No more.', [0], 'hA'],
        ['Long word: <b>more careful</b>. No -er.', [1, 2], 'hB']],
      end: 'Never more taller. Never carefuller.' }
  ],
  we: [
    P('Which word fits?', S('Of the two drawings, this one is ___ colorful.'), ['more', 'most', 'much'], 0, 'Two drawings: <b>more</b> colorful.', { hint: 'How many drawings?' }),
    T('Of all the boys, Avrumi was the most helpful.', ['most', 'helpful'], TC, 'All the boys: <b>most helpful</b>.', { hint: 'Find most.' }),
    W('Who is right?', S('This clue is ___ than that clue.'), ['Yehuda', '<b>more surprising</b>.<br>Two clues. A long word takes more.'], ['Binyamin', '<b>surprisinger</b>.<br>Two clues, so -er.'], 0, 'Long word, two clues: <b>more surprising</b>.', { c: ['Tzvi Hirsch', '<b>most surprising</b>.<br>It is very surprising.'], hint: 'Is surprising a long word?', pay: 'Yehuda got it!' }),
    B('The leaf was more important than the bag.', BC, 'Two clues. Long word: <b>more important</b>.', ['most', 'importanter'], { show: S('The leaf was ___ than the bag. (important)'), hint: 'Two clues.' })
  ],
  levels: ['Level 1: more or most', 'Level 2: short or long word', 'Level 3: both'],
  L1: [
    So(MM, ['more', 'most'], [['Of the two notes, this one is ___ careful.', 0], ['Of all the notes, this one is the ___ careful.', 1], ['The Rav was ___ patient than we were.', 0], ['Of the three boys, Dovid was the ___ careful.', 1]], 'Two: more. Three or more: most.'),
    P(WF, S('Of all the snacks, the esrog jam was the ___.'), ['most delicious', 'more delicious', 'deliciousest'], 0, 'All the snacks: <b>most delicious</b>.'),
    B('Of the three boys, Dovid was the most careful.', BC, 'Three boys. Long word: <b>most careful</b>.', ['more', 'carefullest'], { show: S('Of the three boys, Dovid was the ___. (careful)') }),
    T('The dot was more important than the bag.', ['more', 'important'], TC, 'Two clues: <b>more important</b>.')
  ],
  L2: [
    So('-er or more?', ['-er', 'more'], [['tall', 0], ['careful', 1], ['cold', 0], ['beautiful', 1], ['fast', 0], ['helpful', 1]], 'Short words: -er. Long words: more.'),
    P(WF, S('Yehuda is ___ than Dovid. (tall)'), ['taller', 'more taller', 'more tall'], 0, 'tall is short: <b>taller</b>. Never more taller.'),
    W('Who is right?', S('Of the two boys, Nosson was ___. (helpful)'), ['Yehuda', '<b>more helpful</b>.<br>A long word takes more.'], ['Tzvi Hirsch', '<b>more helpfuller</b>.<br>More and -er make it strong.'], 0, 'Never both: <b>more helpful</b>.', { c: ['Binyamin', '<b>helpfuller</b>.<br>Two boys, so -er.'] }),
    F('Tap every one that is right.', ['more careful', 'more taller', 'fastest', 'most helpful', 'beautifuller', 'colder'], ['more careful', 'fastest', 'most helpful', 'colder'], 'Short: -er, -est. Long: more, most. Never both.')
  ],
  L3: [
    B('This drawing is more colorful than that one.', BC, 'Two drawings. Long word: <b>more colorful</b>.', ['most', 'colorfuller'], { show: S('This drawing is ___ than that one. (colorful)') }),
    P(WF, S('Of all the rooms, the attic was the ___. (dark)'), ['darkest', 'more dark', 'most darkest'], 0, 'dark is short: <b>darkest</b>.'),
    T('Of all the days, Sukkos was the most exciting.', ['most', 'exciting'], TC, 'All the days: <b>most exciting</b>.'),
    P(WF, S('Of the two notes, mine was ___. (short)'), ['shorter', 'more shorter', 'most short'], 0, 'short is short: <b>shorter</b>. Never both.')
  ],
  big: { label: 'Write the note to the Rav', pic: '/pics/core-c45-b1-ch8.webp', alt: 'The boys crowd the doorway of the Rav\'s office holding a notebook, a drawing and a tiny bag',
    lines: ['<b>The note to the Rav, first try:</b>', 'The dot was the importantest clue. Dovid was carefuller than Nosson. The bag was most surprising than the leaf.'],
    steps: [
      B('The dot was the most important clue.', 'Fix the words. Build it.', 'Long word, of all the clues: <b>most important</b>.', ['more', 'importantest'], { from: 'The dot was the importantest clue.', to: '*', pay: 'In the note!' }),
      B('Dovid was more careful than Nosson.', 'Fix the words. Build it.', 'Long word, two: <b>more careful</b>.', ['most', 'carefuller'], { from: 'Dovid was carefuller than Nosson.', to: '*' }),
      B('The bag was more surprising than the leaf.', 'Fix the words. Build it.', 'Two clues: <b>more</b>, not most.', ['most', 'surprisinger'], { from: 'The bag was most surprising than the leaf.', to: '*' }),
      W('Who is right?', S('Of all the rebbeim, Rabbi Feldman is the ___. (patient)'), ['Binyamin', '<b>most patient</b>.<br>All the rebbeim. A long word takes most.'], ['Tzvi Hirsch', '<b>patientest</b>.<br>Just add -est.'], 0, 'All: <b>most patient</b>.', { c: ['Yehuda', '<b>more patient</b>.<br>He is very patient.'] })
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>Yehuda is more taller than Dovid.</b>',
    opts: ['tall is short: taller. No more.', 'It needs most taller.', 'Nothing is wrong with this sentence.'], right: 0,
    why: 'Never both: <b>Yehuda is taller than Dovid.</b>', pay: 'You got it!',
    fix: B('Yehuda is taller than Dovid.', BC, 'tall is short: <b>taller</b>.', ['more', 'tallest'], { show: S('Yehuda is ___ than Dovid. (tall)') }) },
  mixed: [
    P('Which word fits?', S('Of all the stairs, these were the ___. (muddy)'), ['muddiest', 'muddyest', 'muddier'], 0, 'All: -est. y to i: <b>muddiest</b>.'),
    P('Which verb fits?', S('The leaves on the stairs ___ wet.'), ['were', 'was', 'is'], 0, 'Cover <b>on the stairs</b>. The leaves <b>were</b>.'),
    P('Which verb fits the story?', S('Dovid opened the box. He ___ a leaf.'), ['found', 'finds', 'will find'], 0, 'opened is the past. Stay there: <b>found</b>.'),
    P('Which is the main verb?', S('The boys have searched the stairs.'), ['searched', 'have', 'the stairs'], 0, 'The last verb: <b>searched</b>.')
  ],
  check: [
    P('Which word fits?', S('Of the three clues, this one is the ___ important.'), ['most', 'more', 'much'], 0, 'Three clues: <b>most</b>.'),
    T('Nosson was more patient than Avrumi.', ['more', 'patient'], TC, 'Two boys: <b>more patient</b>.'),
    B('Of all the drawings, this one is the most beautiful.', BC, 'All the drawings. Long word: <b>most beautiful</b>.', ['more', 'beautifullest'], { show: S('Of all the drawings, this one is the ___. (beautiful)') }),
    W('Who is right?', S('This box is ___ than that box. (heavy)'), ['Tzvi Hirsch', '<b>heavier</b>.<br>heavy is short: -er. y to i.'], ['Yehuda', '<b>more heavier</b>.<br>More makes it stronger.'], 0, 'heavy is short: <b>heavier</b>.', { c: ['Binyamin', '<b>most heavy</b>.<br>It is very heavy.'] }),
    So('-er or more?', ['-er', 'more'], [['cold', 0], ['important', 1], ['wet', 0], ['delicious', 1]], 'Short words: -er. Long words: more.'),
    P(WF, S('Of the two boys, Dovid was ___. (careful)'), ['more careful', 'carefuller', 'most careful'], 0, 'Two boys. Long word: <b>more careful</b>.'),
    B('The custodian was more helpful than the sign.', BC, 'Two. Long word: <b>more helpful</b>.', ['most', 'helpfuller'], { show: S('The custodian was ___ than the sign. (helpful)') }),
    F('Tap every one that is right.', ['most careful', 'most tallest', 'colder', 'more helpful', 'surprisinger', 'biggest'], ['most careful', 'colder', 'more helpful', 'biggest'], 'Short: -er, -est. Long: more, most. Never both.'),
    P('Which word fits?', S('The jam was ___ delicious than the cake.'), ['more', 'most', 'much'], 0, 'Two foods: <b>more</b>.'),
    T('Of all the days, the last day was the most exciting.', ['most', 'exciting'], TC, 'All the days: <b>most exciting</b>.'),
    B('Of the three boys, Avrumi was the fastest.', BC, 'fast is short: <b>fastest</b>.', ['most', 'faster'], { show: S('Of the three boys, Avrumi was the ___. (fast)') }),
    P(WF, S('The Rav was ___ than the boys. (calm)'), ['calmer', 'more calmer', 'most calm'], 0, 'calm is short: <b>calmer</b>.')
  ],
  done: { say: 'I can compare with more and most!', pic: '/pics/core-c45-b1-ch9b.webp', alt: 'Rabbi Feldman and the six boys lean in, delighted',
    made: 'The note to the Rav', home: 'Say which fruit is the most delicious.' }
});
