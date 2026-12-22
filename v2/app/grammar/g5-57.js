/* v2/app/grammar/g5-57.js: Grammar Level 5, Lesson 57: Compare with good and bad (GRAM.L05.46). Seat G5-TAIL (took rows 55-68 over 2026-12-22; plan grammar-3L4-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book. Our own sentences (her rule).
   One step past g5-56 (more and most): good and bad change into new words when they compare.
   The rules taught (each checked against words that could break them):
   - good, better (two things), best (three or more).
   - bad, worse (two things), worst (three or more).
   - Never more better, never gooder or baddest.
   Break cases kept out: well (an adverb, g5-61); gooder, goodest, badder, baddest appear only as a wrong line in "Who's right?"; ill.
   Two-right test: every item says how many things (two, of all, of the three). tworight.js run.
   Who's right?: Binyamin right in Together, Tzvi Hirsch in the big step, Avrumi in the check.
   Builds on: g5-56: compare with more and most. Engine: gr-unit.js.
   Story: Book B4, the map in Zeidy's attic: the boys rate the old maps. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var WF = 'Which word fits?', TC = 'Tap the word that compares.', BC = 'Count the things. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-57', code: 'GRAM.L05.46', shufPicks: true,
  skill: 'I can compare with good and bad.',
  builds: 'g5-56: compare with more and most',
  game: { game: 'switch-yard', skill: 'GRAM.L05.46' },
  photos: [['/pics/core-c45-b4-ch2-map.webp', 'Six boys and Zeidy study the old harbor map'], ['/pics/core-c45-b4-ch4-archive.webp', 'The archivist opens a water-stained minute book']],
  hook: { label: 'New words', title: 'Which one is right?',
    pic: '/pics/core-c45-b4-ch2-map.webp', alt: 'Six boys and Zeidy study the old harbor map',
    pair: [{ text: 'This map is more good than that one.' }, { text: 'This map is <b>better</b> than that one.' }], point: 'good changes: better.',
    lines: ['This map is more good than that one.', 'This map is better than that one.'] },
  hookb: P(WF, S('Of all the maps, this one is the ___.'), ['best', 'better', 'good'], 0, 'All the maps: three or more. <b>best</b>.', { pay: 'Yes!' }),
  warm: [
    P(WF, S('Of all the clues, the dot was the ___. (important)'), ['most important', 'more important', 'importantest'], 0, 'All. Long word: <b>most important</b>.'),
    P(WF, S('This box is ___ than that box. (old)'), ['older', 'oldest', 'more older'], 0, 'Two boxes: <b>older</b>.')
  ],
  teach: [
    { label: 'good', title: 'good changes', text: 'good better best',
      steps: [['One thing: <b>good</b>.', [0], 'hA'],
        ['Two things: <b>better</b>.', [1], 'hB'],
        ['Three or more: <b>best</b>.', [2], 'hC']],
      end: 'good, better, best.' },
    { label: 'bad', title: 'bad changes', text: 'bad worse worst',
      steps: [['One thing: <b>bad</b>.', [0], 'hA'],
        ['Two things: <b>worse</b>.', [1], 'hB'],
        ['Three or more: <b>worst</b>.', [2], 'hC']],
      end: 'bad, worse, worst.' },
    { label: 'in a line', title: 'Count the things', text: 'Of the three maps, the wet one was the worst.',
      steps: [['Three maps.', [2, 3], 'hA'],
        ['bad, three or more: <b>worst</b>.', [10], 'hB']],
      end: 'Never more good. Never more better.' }
  ],
  we: [
    P(WF, S('This light is ___ than the candle.'), ['better', 'best', 'more good'], 0, 'Two lights: <b>better</b>.', { hint: 'How many lights?' }),
    T('Of all the pages, this one was the worst.', ['worst'], TC, 'All the pages: <b>worst</b>.', { hint: 'Which word compares?' }),
    W('Who is right?', S('Of the two photos, this one is ___. (bad)'), ['Binyamin', '<b>worse</b>.<br>Two photos: worse.'], ['Avrumi', '<b>worst</b>.<br>It is very bad.'], 0, 'Two photos: <b>worse</b>.', { c: ['Tzvi Hirsch', '<b>badder</b>.<br>Two photos, so -er.'], hint: 'Count the photos.', pay: 'Binyamin got it!' }),
    B('This map is better than that map.', BC, 'Two maps: <b>better</b>.', ['best', 'more'], { show: S('This map is ___ than that map. (good)'), hint: 'Two maps.' })
  ],
  levels: ['Level 1: good', 'Level 2: bad', 'Level 3: both'],
  L1: [
    So('better or best?', ['better', 'best'], [['Of the two maps, this one is ___.', 0], ['Of all the maps, this one is the ___.', 1], ['Zeidy\'s box is ___ than mine.', 0], ['Of the three boxes, his is the ___.', 1]], 'Two: better. Three or more: best.'),
    P(WF, S('Of the three lamps, this one is the ___. (good)'), ['best', 'better', 'most good'], 0, 'Three lamps: <b>best</b>.'),
    B('Of all the stories, Zeidy told the best one.', BC, 'All the stories: <b>best</b>.', ['better', 'most'], { show: S('Of all the stories, Zeidy told the ___ one. (good)') }),
    T('The new map was better than the old map.', ['better'], TC, 'Two maps: <b>better</b>.')
  ],
  L2: [
    So('worse or worst?', ['worse', 'worst'], [['This page is ___ than that page.', 0], ['Of all the pages, this one is the ___.', 1], ['The rain was ___ than the wind.', 0], ['Of the three nights, this was the ___.', 1]], 'Two: worse. Three or more: worst.'),
    P(WF, S('The wet page was ___ than the dry page. (bad)'), ['worse', 'worst', 'more bad'], 0, 'Two pages: <b>worse</b>.'),
    B('Of all the roads, this one was the worst.', BC, 'All the roads: <b>worst</b>.', ['worse', 'most'], { show: S('Of all the roads, this one was the ___. (bad)') }),
    T('The storm was worse than the fog.', ['worse'], TC, 'Two: <b>worse</b>.')
  ],
  L3: [
    F('Tap every one that is right.', ['better', 'more good', 'worst', 'more better', 'best', 'most bad'], ['better', 'worst', 'best'], 'good, better, best. bad, worse, worst.'),
    P(WF, S('Of the two boys, Nosson felt ___. (bad)'), ['worse', 'worst', 'more worse'], 0, 'Two boys: <b>worse</b>.'),
    B('Zeidy\'s map was the best of all.', BC, 'All: <b>best</b>.', ['better', 'most'], { show: S('Zeidy\'s map was the ___ of all. (good)') }),
    P(WF, S('This plan is ___ than that plan. (good)'), ['better', 'more better', 'best'], 0, 'Two plans: <b>better</b>. Never more better.')
  ],
  big: { label: 'Rate the old maps', pic: '/pics/core-c45-b4-ch4-archive.webp', alt: 'The archivist opens a water-stained minute book',
    lines: ['<b>Yehuda\'s notes on the maps, first try:</b>', 'The harbor map is more good than the street map. Of all the maps, the wet one is the most bad. The minute book is more better than the paper.'],
    steps: [
      B('The harbor map is better than the street map.', 'Fix the word. Build it.', 'Two maps: <b>better</b>.', ['more', 'best'], { from: 'The harbor map is more good than the street map.', to: '*', pay: 'In the notes!' }),
      B('Of all the maps, the wet one is the worst.', 'Fix the word. Build it.', 'All the maps: <b>worst</b>.', ['most', 'worse'], { from: 'Of all the maps, the wet one is the most bad.', to: '*' }),
      B('The minute book is better than the paper.', 'Fix the word. Build it.', 'Two: <b>better</b>. Never more better.', ['more', 'best'], { from: 'The minute book is more better than the paper.', to: '*' }),
      W('Who is right?', S('Of the three photos, this one is the ___. (good)'), ['Tzvi Hirsch', '<b>best</b>.<br>Three photos: best.'], ['Avrumi', '<b>better</b>.<br>It is good, so better.'], 0, 'Three photos: <b>best</b>.', { c: ['Binyamin', '<b>goodest</b>.<br>Three photos, so -est.'] })
    ] },
  oops: { who: 'Nosson', say: 'Nosson wrote this. What went wrong?', wrote: 'Nosson wrote: <b>Of the two boxes, this one is best.</b>',
    opts: ['Two boxes: better.', 'It needs most best.', 'Nothing is wrong with this sentence.'], right: 0,
    why: 'Two boxes: <b>Of the two boxes, this one is better.</b>', pay: 'You got it!',
    fix: B('Of the two boxes, this one is better.', BC, 'Two boxes: <b>better</b>.', ['best', 'more'], { show: S('Of the two boxes, this one is ___. (good)') }) },
  mixed: [
    P(WF, S('Of all the boys, Avrumi was the most ___. (helpful)'), ['helpful', 'helpfuller', 'more helpful'], 0, 'most is there: just <b>helpful</b>.'),
    P(WF, S('This rock is ___ than that rock. (big)'), ['bigger', 'biggest', 'biger'], 0, 'Two rocks. Double the g: <b>bigger</b>.'),
    P('Which verb fits?', S('Yesterday we ___ to the archive. (go)'), ['went', 'goed', 'will go'], 0, 'go changes: <b>went</b>.'),
    P('Which word is an adjective?', S('Zeidy kept an old map.'), ['old', 'kept', 'map'], 0, '<b>old</b> tells what kind of map.')
  ],
  check: [
    P(WF, S('Of the two lamps, this one is ___. (good)'), ['better', 'best', 'more good'], 0, 'Two lamps: <b>better</b>.'),
    T('Of all the days, Friday was the best.', ['best'], TC, 'All the days: <b>best</b>.'),
    B('The fog was worse than the rain.', BC, 'Two: <b>worse</b>.', ['worst', 'more'], { show: S('The fog was ___ than the rain. (bad)') }),
    W('Who is right?', S('Of all the maps, this one is the ___. (bad)'), ['Avrumi', '<b>worst</b>.<br>All the maps: worst.'], ['Binyamin', '<b>worse</b>.<br>It is bad, so worse.'], 0, 'All the maps: <b>worst</b>.', { c: ['Tzvi Hirsch', '<b>baddest</b>.<br>All the maps, so -est.'] }),
    So('better or best?', ['better', 'best'], [['This box is ___ than that one.', 0], ['Of the three boxes, this is the ___.', 1], ['Of all the maps, mine is the ___.', 1], ['My map is ___ than his.', 0]], 'Two: better. Three or more: best.'),
    P(WF, S('Of the three pages, this one is the ___. (bad)'), ['worst', 'worse', 'most bad'], 0, 'Three pages: <b>worst</b>.'),
    B('Of all the stories, this one is the best.', BC, 'All: <b>best</b>.', ['better', 'most'], { show: S('Of all the stories, this one is the ___. (good)') }),
    T('The wet map was worse than the dry map.', ['worse'], TC, 'Two maps: <b>worse</b>.'),
    F('Tap every one that is right.', ['worse', 'most bad', 'best', 'more better', 'better', 'most good'], ['worse', 'best', 'better'], 'good, better, best. bad, worse, worst.'),
    P(WF, S('The new lamp is ___ than the old lamp. (good)'), ['better', 'more better', 'best'], 0, 'Two lamps: <b>better</b>.'),
    B('Of the three roads, this one was the worst.', BC, 'Three roads: <b>worst</b>.', ['worse', 'most'], { show: S('Of the three roads, this one was the ___. (bad)') }),
    P(WF, S('This plan is ___ than that one. (bad)'), ['worse', 'worst', 'more worse'], 0, 'Two plans: <b>worse</b>.')
  ],
  done: { say: 'I can compare with good and bad!', pic: '/pics/core-c45-b4-ch5-box.webp', alt: 'After Havdalah, Zeidy gives back the box',
    made: 'The notes on the maps', home: 'Say the best food at your Shabbos table.' }
});
