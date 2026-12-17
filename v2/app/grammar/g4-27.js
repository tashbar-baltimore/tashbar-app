/* v2/app/grammar/g4-27.js: Grammar Level 4, Lesson 27: Adjectives that compare, -er and -est (GRAM.L04.26). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against words that could break them):
   - -er compares two things (Cody is taller than Dovid). -est compares three or more (Yehuda is the tallest of all).
   - Spelling: short vowel + one consonant, double it (big, bigger, biggest); ends in e, add -r or -st (nice, nicer, nicest);
     consonant + y, change y to i (happy, happier, happiest). Else just add (tall, taller, tallest).
   Every item says how many things are compared ("than" = two; "of all", "in the class", "of the three" = three or more).
   Left out on purpose: more and most (Lesson 28), good and bad (Lesson 29), fun (funner is not right), long words
   (careful), and words that take both (quieter / more quiet).
   Builds on: Level 4, Lesson 25: adjectives.
   Engine: gr-unit.js. Story: Book B4, The Map in Zeidy's Attic (the oldest map, the biggest box). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var FIT = 'Which word fits?';
var SP = 'Which one is spelled right?';
var TW = 'Tap the 2 words that are wrong.';
var CB = 'Build it. Compare them.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g4-27', shufPicks: true, code: 'GRAM.L04.26',
  skill: 'I can compare with -er and -est.',
  builds: 'Level 4, Lesson 25: adjectives',
  game: { game: 'switch-yard', skill: 'GRAM.L04.26' },
  alt: {},
  photos: [['/pics/core-c45-b4-ch6-tape.webp', 'Two boys tape the key back under the box in the attic'], ['/pics/core-c45-b4-ch4-archive.webp', 'The archivist opens a water-stained old book for the boys'], ['/pics/core-c45-b4-ch1-photo.webp', 'Zeidy holds an old photograph on Chanukah night']],
  hook: { label: 'Old, older, oldest', title: 'Two things, or <em>more than two</em>?',
    pic: '/pics/core-c45-b4-ch6-tape.webp', alt: 'Two boys tape the key back under the box in the attic',
    pair: [{ text: 'The box is <b>older</b> than the key.' }, { text: 'The map is the <b>oldest</b> of all.' }], point: '<b>-er</b> compares two. <b>-est</b> compares three or more.',
    lines: ['The box is <b>older</b> than the key.', 'The map is the <b>oldest</b> of all.', 'Today: -er and -est.'] },
  hookb: P(FIT, '<b>Of the three boxes, this one is the ___.</b>', ['old', 'older', 'oldest'], 2, 'Three boxes: <b>-est</b>. <b>Oldest</b>.', { pay: 'Oldest!' }),
  warm: [
    P('Which one is in the right order?', '', ['a brown big box', 'a big brown box', 'an old big box'], 1, 'Size, then color: <b>a big brown box</b>.'),
    T('The tall boy found a tiny key.', ['tall', 'tiny'], 'Tap every word that tells about a noun.', '<b>Tall</b> boy. <b>Tiny</b> key.')
  ],
  teach: [
    { label: 'two: -er', title: 'Two things: add <em>-er</em>.', text: 'Cody is taller than Dovid.',
      steps: [['Two boys: <b>Cody</b> and <b>Dovid</b>.', [0, 4], 'hA'], ['<b>Taller</b>: tall + -er.', [2], 'hB'], ['<b>Than</b> often comes next.', [3], 'hD']],
      end: '-er compares two things.' },
    { label: 'three: -est', title: 'Three or more: add <em>-est</em>.', text: 'Yehuda is the tallest of all.',
      steps: [['<b>Of all</b>: more than two boys.', [4, 5], 'hA'], ['<b>Tallest</b>: tall + -est.', [3], 'hB'], ['<b>The</b> often comes before it.', [2], 'hD']],
      end: '-est compares three or more.' },
    { label: 'spelling', title: 'Watch the <em>spelling</em>.', text: 'Big, bigger. Nice, nicer. Happy, happier.',
      steps: [['<b>Bigger</b>: short vowel, one last letter. Double it.', [0, 2], 'hA'], ['<b>Nicer</b>: it ends in e. Just add r.', [4, 6], 'hB'], ['<b>Happier</b>: change y to i.', [8, 10], 'hD']],
      end: 'Double it, add just r, or change y to i.' }
  ],
  we: [
    P(FIT, '<b>The box is ___ than the key.</b>', ['big', 'bigger', 'biggest'], 1, 'Two things, and <b>than</b>: <b>bigger</b>.', { hint: 'How many things?' }),
    T('Cody is tallest than Dovid, and Yehuda is the taller of all.', ['tallest', 'taller'], TW, 'Two boys: <b>taller than</b>. Of all: <b>the tallest</b>.', { hint: 'Count the things compared.' }),
    So('Sort the words.', ['One thing', 'Two things', 'Three or more'], [['big', 0], ['bigger', 1], ['biggest', 2], ['nice', 0], ['nicer', 1], ['nicest', 2]], 'One: <b>big, nice</b>. Two: <b>bigger, nicer</b>. Three or more: <b>biggest, nicest</b>.'),
    W('Who is right?', '<b>Today is ___ than yesterday.</b>', ['Yehuda', 'colder'], ['Dovid', 'coldest'], 0, 'Two days, and <b>than</b>: <b>colder</b>.', { c: ['Avrumi', 'more cold'], pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: two, or more?', 'Level 2: spell it right', 'Level 3: build it'],
  L1: [
    P(FIT, '<b>Of all the boys, Yehuda is the ___.</b>', ['short', 'shorter', 'shortest'], 2, 'Of all: <b>shortest</b>.'),
    P(FIT, '<b>The rope is ___ than the string.</b>', ['long', 'longer', 'longest'], 1, 'Two things: <b>longer</b>.'),
    P(FIT, '<b>The map is very ___.</b>', ['older', 'old', 'oldest'], 1, 'One thing, no compare: <b>old</b>.'),
    P(FIT, '<b>This is the ___ box of the three.</b>', ['small', 'smaller', 'smallest'], 2, 'Of the three: <b>smallest</b>.'),
    P(FIT, '<b>Zeidy is ___ than Abba.</b>', ['old', 'older', 'oldest'], 1, 'Two men: <b>older</b>.'),
    P(FIT, '<b>Avrumi is the ___ in the class.</b>', ['fastest', 'faster', 'fast'], 0, 'The whole class: <b>fastest</b>.')
  ],
  L2: [
    P(SP, '<b>The box is ___ than the key.</b>', ['biger', 'bigger', 'bigest'], 1, 'Short vowel, one last letter: double it. <b>Bigger</b>.'),
    T('The map is the wetest page, and it is sader than the rest.', ['wetest', 'sader'], TW, 'Double it: <b>wettest</b>, <b>sadder</b>.'),
    P(SP, '<b>This coat is the ___ of all.</b>', ['nicest', 'niceest', 'nicst'], 0, 'It ends in e: just add -st. <b>Nicest</b>.'),
    P(SP, '<b>Zeidy was ___ than ever.</b>', ['happyer', 'happyest', 'happier'], 2, 'Change y to i: <b>happier</b>.'),
    T('The hall is wideer than the attic, and the attic is the dustyest room.', ['wideer', 'dustyest'], TW, '<b>Wider</b>: just add r. <b>Dustiest</b>: y to i.'),
    P(SP, '<b>Of the three boys, Dovid is the ___.</b>', ['thinest', 'thinnest', 'thinnist'], 1, 'Double it: <b>thinnest</b>.')
  ],
  L3: [
    B('The box is heavier than the map.', CB, 'Two things: <b>heavier than</b>. Y to i.', ['heaviest', 'heavyer'], { show: S('The box is ___ than the map. (heavy)') }),
    B('Yehuda is the tallest boy of all.', CB, 'Of all: <b>the tallest</b>.', ['taller'], { show: S('Yehuda is the ___ boy of all. (tall)') }),
    B('The attic is hotter than the cellar.', CB, 'Double it: <b>hotter</b>.', ['hoter', 'hottest'], { show: S('The attic is ___ than the cellar. (hot)') }),
    B('This is the safest place of all.', CB, 'Ends in e: <b>safest</b>.', ['safer', 'safeest'], { show: S('This is the ___ place of all. (safe)') }),
    B('Cody is younger than Nosson.', CB, 'Two boys: <b>younger than</b>.', ['youngest'], { show: S('Cody is ___ than Nosson. (young)') }),
    B('That was the funniest story of all.', CB, 'Y to i: <b>funniest</b>.', ['funnyest', 'funnier'], { show: S('That was the ___ story of all. (funny)') })
  ],
  big: { label: 'Fix the archive notes', pic: '/pics/core-c45-b4-ch4-archive.webp', alt: 'The archivist opens a water-stained old book for the boys',
    lines: ['<b>Nosson\'s notes at the archive:</b>', 'This book is oldest than the map. It is the bigest book in the room. The room is colder than outside. It was the happyest day of the trip.'],
    steps: [
      T('This book is oldest than the map. It is the bigest book in the room. The room is colder than outside. It was the happyest day of the trip.', ['oldest', 'bigest', 'happyest'], 'Tap the 3 words that are wrong.', 'Two things: <b>older than</b>. <b>Biggest</b>: double it. <b>Happiest</b>: y to i. <b>Colder than</b> is right.', { pay: 'All three!' }),
      B('This book is older than the map.', 'Fix it. Two things: -er.', 'Two things, and than: <b>older</b>.', ['oldest'], { from: 'This book is oldest than the map.', to: 'This book is older than the map.' }),
      B('It is the biggest book in the room.', 'Fix it. Double the g.', 'Short vowel, one last letter: <b>biggest</b>.', ['bigest'], { from: 'It is the bigest book in the room.', to: 'It is the biggest book in the room.' }),
      B('It was the happiest day of the trip.', 'Fix it. Change y to i.', 'Y to i: <b>happiest</b>.', ['happyest'], { from: 'It was the happyest day of the trip.', to: 'It was the happiest day of the trip.' }),
      B('The map is the oldest of all.', 'Add the end. Of all: -est.', 'Of all: <b>the oldest</b>.', ['older'], { to: '*', show: S('The map is the ___ of all. (old)') })
    ] },
  oops: { who: 'Tzvi', say: 'Tzvi wrote this. What went wrong?', wrote: 'Tzvi wrote: <b>Of all the boxes, this one is the larger.</b>',
    opts: ['Of all means more than two: the largest.', 'It should be the more large.', 'Nothing is wrong with it.'], right: 0,
    why: 'Of all: three or more. <b>This one is the largest.</b>', pay: 'Largest!',
    fix: B('Of all the boxes, this one is the largest.', 'Fix it. Build it.', 'Of all: <b>largest</b>.', ['larger']) },
  mixed: [
    P('Which one is in the right order?', '', ['two old maps', 'old two maps', 'big two maps'], 0, 'How many first: <b>two old maps</b>.'),
    P('Which word is the adjective?', '<b>The key was rusty.</b>', ['key', 'was', 'rusty'], 2, '<b>Rusty</b> tells about the key.'),
    P('Which word fits?', '<b>Look over ___!</b>', ['their', 'there', 'they\'re'], 1, 'A place: <b>there</b>.')
  ],
  check: [
    P(FIT, '<b>The map is ___ than the photo.</b>', ['older', 'oldest', 'old'], 0, 'Two things: <b>older</b>.'),
    T('Dovid is fastest than Cody, and he is the stronger boy of all.', ['fastest', 'stronger'], TW, 'Two boys: <b>faster than</b>. Of all: <b>the strongest</b>.'),
    B('The key is smaller than the box.', CB, 'Two things: <b>smaller than</b>.', ['smallest'], { show: S('The key is ___ than the box. (small)') }),
    P(SP, '<b>This is the ___ day of the year.</b>', ['hotest', 'hottest', 'hottist'], 1, 'Double it: <b>hottest</b>.'),
    W('Who is right?', '<b>Of the three ladders, this one is the ___.</b>', ['Avrumi', 'taller'], ['Binyamin', 'tall'], 2, 'Of the three: <b>tallest</b>.', { c: ['Yehuda', 'tallest'] }),
    P(FIT, '<b>The night was ___ than the day.</b>', ['coldest', 'cold', 'colder'], 2, 'Two things: <b>colder</b>.'),
    T('The cellar is the darkst room. It is wettr than the hall.', ['darkst', 'wettr'], TW, '<b>Darkest</b> and <b>wetter</b> need their e.'),
    P(SP, '<b>Zeidy told the ___ joke.</b> (of all the jokes)', ['funnyest', 'funniest', 'funnyist'], 1, 'Y to i: <b>funniest</b>.'),
    B('Nosson is the youngest of all.', CB, 'Of all: <b>the youngest</b>.', ['younger'], { show: S('Nosson is the ___ of all. (young)') }),
    P(SP, '<b>This rope is ___ than that one.</b>', ['wideer', 'wider', 'widr'], 1, 'Ends in e: just add r. <b>Wider</b>.'),
    W('Who is right?', '<b>Today is ___ than yesterday.</b>', ['Tzvi Hirsch', 'sunnyer'], ['Avrumi', 'sunnier'], 1, 'Y to i: <b>sunnier</b>.', { c: ['Dovid', 'sunniest'] }),
    P(FIT, '<b>Of all the rooms, the attic is the ___.</b>', ['dustier', 'dustiest', 'dusty'], 1, 'Of all: <b>dustiest</b>.')
  ],
  done: { say: 'I can compare with -er and -est!', pic: '/pics/core-c45-b4-ch1-photo.webp', alt: 'Zeidy holds an old photograph on Chanukah night',
    made: 'Nosson\'s archive notes, fixed', home: 'Compare three things at home: big, bigger, biggest.' }
});
