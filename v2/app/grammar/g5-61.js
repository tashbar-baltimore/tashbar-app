/* v2/app/grammar/g5-61.js: Grammar Level 5, Lesson 61: Adverbs that compare (GRAM.L05.49). Seat G5-TAIL (took rows 55-68 over 2026-12-22; plan grammar-3L4-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book. Our own sentences (her rule).
   One step past g5-55..57 (adjectives that compare) and g5-58 (adverbs): a how-word can compare too.
   The rules taught (each checked against words that could break them):
   - One-part how-words add -er for two, -est for three or more: fast, faster, fastest; hard, harder, hardest; soon, sooner, soonest.
   - -ly how-words take more and most: more slowly, most carefully. Never slowlier.
   - well changes: well, better, best.
   Break cases kept out: early (y to i); quick or slow without -ly (two ways: quicker, more quickly); badly, worse, worst; loud/loudly.
   Two-right test: every item says how many (than one other, of all, of the three). tworight.js run.
   Who's right?: Binyamin right in Together, Tzvi Hirsch in the big step, Avrumi in the check.
   Builds on: g5-55: compare with -er and -est; g5-58: adverbs. Engine: gr-unit.js.
   Story: Book B4, the map in Zeidy's attic: the boys race to the archive. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var WF = 'Which words fit?', TC = 'Tap the words that compare.', BC = 'Count the boys. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-61', code: 'GRAM.L05.49', shufPicks: true,
  skill: 'I can compare with adverbs.',
  builds: 'g5-55: compare with -er and -est',
  game: { game: 'switch-yard', skill: 'GRAM.L05.49' },
  photos: [['/pics/core-c45-b4-ch3-microfilm.webp', 'Reading a 1904 newspaper on microfilm'], ['/pics/core-c45-b4-ch2-map.webp', 'Six boys and Zeidy study the old harbor map']],
  hook: { label: 'How fast?', title: 'Which one is right?',
    pic: '/pics/core-c45-b4-ch2-map.webp', alt: 'Six boys and Zeidy study the old harbor map',
    pair: [{ text: 'Nosson read slowlier than Yehuda.' }, { text: 'Nosson read <b>more slowly</b> than Yehuda.' }], point: 'slowly ends in -ly. Use more.',
    lines: ['Nosson read slowlier than Yehuda.', 'Nosson read more slowly than Yehuda.'] },
  hookb: P(WF, S('Of all the boys, Yehuda ran ___.'), ['fastest', 'faster', 'most fast'], 0, 'All the boys. fast: <b>fastest</b>.', { pay: 'Yes!' }),
  warm: [
    P('Which word is the adverb?', S('Zeidy spoke softly.'), ['softly', 'spoke', 'Zeidy'], 0, '<b>softly</b> tells how he spoke.'),
    P('Which word fits?', S('Of the two maps, this one is ___. (good)'), ['better', 'best', 'more good'], 0, 'Two maps: <b>better</b>.')
  ],
  teach: [
    { label: 'one part', title: 'fast, faster, fastest', text: 'Avrumi ran faster than Dovid.',
      steps: [['How did he run? fast. Two boys.', [0, 4], 'hA'],
        ['Add <b>-er</b>: <b>faster</b>.', [2], 'hB']],
      end: 'Short how-words: -er, -est.' },
    { label: '-ly', title: 'more slowly', text: 'Nosson read more slowly than Yehuda.',
      steps: [['slowly ends in <b>-ly</b>.', [3], 'hA'],
        ['Put <b>more</b> before it. Never slowlier.', [2, 3], 'hB']],
      end: '-ly words: more, most.' },
    { label: 'well', title: 'well changes', text: 'Of all the boys, Dovid drew the best.',
      steps: [['How did he draw? well. All the boys.', [1, 2, 3], 'hA'],
        ['well changes: better, <b>best</b>.', [8], 'hB']],
      end: 'well, better, best.' }
  ],
  we: [
    P(WF, S('Yehuda read ___ than Nosson. (carefully)'), ['more carefully', 'carefullier', 'most carefully'], 0, 'Two boys. -ly: <b>more carefully</b>.', { hint: 'Does it end in -ly?' }),
    T('Of the three boys, Avrumi worked the hardest.', ['hardest'], TC, 'Three boys. hard: <b>hardest</b>.', { hint: 'Find the word with -est.' }),
    W('Who is right?', S('Dovid wrote ___ than Avrumi. (neatly)'), ['Binyamin', '<b>more neatly</b>.<br>neatly ends in -ly.'], ['Avrumi', '<b>neatlier</b>.<br>Two boys, so -er.'], 0, '-ly word: <b>more neatly</b>.', { c: ['Tzvi Hirsch', '<b>most neatly</b>.<br>He wrote very neatly.'], hint: 'Does it end in -ly?', pay: 'Binyamin got it!' }),
    B('Avrumi ran faster than Dovid.', BC, 'Two boys. fast: <b>faster</b>.', ['fastest', 'more'], { show: S('Avrumi ran ___ than Dovid. (fast)'), hint: 'Two boys.' })
  ],
  levels: ['Level 1: -er and -est', 'Level 2: more and most', 'Level 3: well'],
  L1: [
    P(WF, S('Yehuda came ___ than Nosson. (soon)'), ['sooner', 'soonest', 'more soon'], 0, 'Two boys. soon: <b>sooner</b>.'),
    T('Of all the boys, Dovid worked the longest.', ['longest'], TC, 'All the boys: <b>longest</b>.'),
    B('Of the three boys, Yehuda ran the fastest.', BC, 'Three boys. fast: <b>fastest</b>.', ['faster', 'most'], { show: S('Of the three boys, Yehuda ran the ___. (fast)') }),
    So('-er or more?', ['-er', 'more'], [['fast', 0], ['slowly', 1], ['hard', 0], ['carefully', 1], ['soon', 0], ['quietly', 1]], 'Short how-words: -er. -ly words: more.')
  ],
  L2: [
    P(WF, S('Of all the boys, Avrumi read the ___. (carefully)'), ['most carefully', 'more carefully', 'carefulliest'], 0, 'All the boys. -ly: <b>most carefully</b>.'),
    B('Nosson spoke more softly than Zeidy.', BC, 'Two. -ly: <b>more softly</b>.', ['most', 'softlier'], { show: S('Nosson spoke ___ than Zeidy. (softly)') }),
    T('Of the three boys, Dovid wrote the most neatly.', ['most', 'neatly'], TC, 'Three boys. -ly: <b>most neatly</b>.'),
    F('Tap every one that is right.', ['more slowly', 'slowlier', 'faster', 'more faster', 'most quietly', 'hardest'], ['more slowly', 'faster', 'most quietly', 'hardest'], 'Short: -er, -est. -ly: more, most. Never both.')
  ],
  L3: [
    P(WF, S('Of the two boys, Yehuda sang ___. (well)'), ['better', 'best', 'more well'], 0, 'well changes. Two boys: <b>better</b>.'),
    B('Of all the boys, Dovid drew the best.', BC, 'well changes. All: <b>best</b>.', ['better', 'well'], { show: S('Of all the boys, Dovid drew the ___. (well)') }),
    So('better or best?', ['better', 'best'], [['Avrumi reads ___ than Nosson.', 0], ['Of all the boys, Yehuda reads the ___.', 1], ['Of the three boys, Dovid sings the ___.', 1], ['Dovid draws ___ than Nosson.', 0]], 'Two: better. Three or more: best.'),
    W('Who is right?', S('Of the three boys, Nosson spoke the ___. (clearly)'), ['Binyamin', '<b>most clearly</b>.<br>Three boys. -ly: most.'], ['Tzvi Hirsch', '<b>clearliest</b>.<br>Three boys, so -est.'], 0, 'Three boys. -ly: <b>most clearly</b>.', { c: ['Avrumi', '<b>more clearly</b>.<br>He spoke very clearly.'] })
  ],
  big: { label: 'Write who did best', pic: '/pics/core-c45-b4-ch3-microfilm.webp', alt: 'Reading a 1904 newspaper on microfilm',
    lines: ['<b>Yehuda\'s note, first try:</b>', 'Nosson read the paper slowlier than Abba. Of all of us, Dovid found the date the fastest. Avrumi read the bestest.'],
    steps: [
      B('Nosson read the paper more slowly than Abba.', 'Fix the words. Build it.', '-ly: <b>more slowly</b>.', ['most', 'slowlier'], { from: 'Nosson read the paper slowlier than Abba.', to: '*', pay: 'In the note!' }),
      B('Avrumi read the best.', 'Fix the word. Build it.', 'well changes: <b>best</b>.', ['bestest', 'better'], { from: 'Avrumi read the bestest.', to: '*' }),
      P(WF, S('Of all of us, Dovid found the date the ___. (fast)'), ['fastest', 'faster', 'most fast'], 0, 'All of us. fast: <b>fastest</b>. It was right.'),
      W('Who is right?', S('Abba read ___ than the boys. (quietly)'), ['Tzvi Hirsch', '<b>more quietly</b>.<br>quietly ends in -ly.'], ['Avrumi', '<b>quietlier</b>.<br>Two, so -er.'], 0, '-ly: <b>more quietly</b>.', { c: ['Binyamin', '<b>most quietly</b>.<br>He was very quiet.'] })
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>Dovid ran more faster than Nosson.</b>',
    opts: ['fast is short: faster. No more.', 'It needs most faster.', 'Nothing is wrong with this sentence.'], right: 0,
    why: 'Never both: <b>Dovid ran faster than Nosson.</b>', pay: 'You got it!',
    fix: B('Dovid ran faster than Nosson.', BC, 'fast is short: <b>faster</b>.', ['more', 'fastest'], { show: S('Dovid ran ___ than Nosson. (fast)') }) },
  mixed: [
    P('Which word tells how much?', S('Zeidy was so happy.'), ['so', 'happy', 'Zeidy'], 0, '<b>so</b> tells how happy.'),
    P('Which word fits?', S('Of the three boxes, this one is the ___. (old)'), ['oldest', 'older', 'most old'], 0, 'Three boxes: <b>oldest</b>.'),
    P('Which words fit?', S('This map is ___ than that one. (important)'), ['more important', 'most important', 'importanter'], 0, 'Two maps. Long word: <b>more important</b>.'),
    P('Which one is written right?', '', ['Your friend,', 'Your Friend,', 'your friend,'], 0, 'Only the first word of the closing.')
  ],
  check: [
    P(WF, S('Avrumi worked ___ than Nosson. (hard)'), ['harder', 'hardest', 'more hard'], 0, 'Two boys. hard: <b>harder</b>.'),
    T('Of all the boys, Yehuda read the most carefully.', ['most', 'carefully'], TC, 'All the boys. -ly: <b>most carefully</b>.'),
    B('Zeidy spoke more softly than Abba.', BC, 'Two. -ly: <b>more softly</b>.', ['most', 'softlier'], { show: S('Zeidy spoke ___ than Abba. (softly)') }),
    W('Who is right?', S('Of the three boys, Dovid sang the ___. (well)'), ['Avrumi', '<b>best</b>.<br>well changes: best.'], ['Binyamin', '<b>wellest</b>.<br>Three boys, so -est.'], 0, 'well changes. Three boys: <b>best</b>.', { c: ['Tzvi Hirsch', '<b>better</b>.<br>He sang very well.'] }),
    So('-er or more?', ['-er', 'more'], [['soon', 0], ['neatly', 1], ['long', 0], ['clearly', 1]], 'Short how-words: -er. -ly words: more.'),
    P(WF, S('Of all the boys, Nosson came the ___. (soon)'), ['soonest', 'sooner', 'most soon'], 0, 'All the boys: <b>soonest</b>.'),
    B('Of the three boys, Avrumi worked the hardest.', BC, 'Three boys. hard: <b>hardest</b>.', ['harder', 'most'], { show: S('Of the three boys, Avrumi worked the ___. (hard)') }),
    T('Dovid wrote more neatly than Yehuda.', ['more', 'neatly'], TC, 'Two boys. -ly: <b>more neatly</b>.'),
    F('Tap every one that is right.', ['better', 'more better', 'longest', 'most clearly', 'clearlier', 'sooner'], ['better', 'longest', 'most clearly', 'sooner'], 'well: better. Short: -er, -est. -ly: more, most.'),
    P(WF, S('Yehuda sings ___ than Dovid. (well)'), ['better', 'best', 'more well'], 0, 'well changes. Two: <b>better</b>.'),
    B('Of all the boys, Nosson read the most slowly.', BC, 'All the boys. -ly: <b>most slowly</b>.', ['more', 'slowliest'], { show: S('Of all the boys, Nosson read the ___. (slowly)') }),
    P(WF, S('Dovid stayed ___ than Avrumi. (long)'), ['longer', 'longest', 'more long'], 0, 'Two boys. long: <b>longer</b>.')
  ],
  done: { say: 'I can compare with adverbs!', pic: '/pics/core-c45-b4-ch5-box.webp', alt: 'After Havdalah, Zeidy gives back the box',
    made: 'Yehuda\'s note', home: 'Who in your family walks the fastest?' }
});
