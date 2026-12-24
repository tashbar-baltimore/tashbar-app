/* v2/app/grammar/g2-28.js: Grammar Level 2, Lesson 28: Adjectives that compare, -er and -est (GRAM.L02.27).
   SOURCE: skill and order from her grammar books (Grade 2 map row 27). Our own sentences (her rule).
   The rule taught: add -er to compare two (Pita is slower than Hop). Add -est to compare three or more (Hop is the smallest of all).
   Clue words: than means two; of all, of the three mean three or more.
   Checked against breaking words: big, hot, wet, sad double the last letter; happy, muddy, funny change y to i; good, bad change;
   long words take more and most: none of them is used. Every word here just adds -er or -est:
   tall, small, slow, fast, old, soft, long, deep, cold, short, quick, kind, warm, sweet, loud.
   Two-right test (MISTAKES 61): every blank says than (two) or of all / of the three (three or more), so only one ending fits;
   a blank with neither would take -er too. A build that has two names (Pita, Hop) could be built the other way round,
   so it shows what is true first ('Pita is slow. Hop is fast.'), or it fixes a line of the note.
   Builds on: Lesson 26, adjectives. Engine: gr-unit.js. Story: Pita in the mud (g1-pita). Eli writes the note. Pita has no he or she. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var EE = ['-er (two)', '-est (three or more)'];
var SORT = 'Which ending? Sort.';
var FITS = 'Which word fits?';
var RIGHT = 'Which one is right?';
var CMP = 'Tap every word that compares.';
GRU({
  id: 'gr-g2-28', code: 'GRAM.L02.27',
  skill: 'I can compare with -er and -est.',
  builds: 'Lesson 26: adjectives',
  photos: [['/pics/g1-pita-p1.webp', 'Pita sits in the mud by the red barn'], ['/pics/g1-pita-p4.webp', 'The boys pull Pita\'s rope'], ['/pics/g1-pita-p8.webp', 'Pita eats the fig while everyone laughs']],
  hook: { label: 'Pita in the mud', title: 'Two, or three or more?',
    pic: '/pics/g1-pita-p4.webp', alt: 'Shmuli and Eli pull hard on Pita\'s red rope while Pita the donkey sits still in the mud and Hop watches from a fence post',
    pair: [{ text: 'Pita is <b>slower</b> than Hop.' }, { text: 'Pita is the <b>slowest</b> of all.' }], point: 'Slower compares two. Slowest compares three or more.',
    lines: ['<b>Pita is slower than Hop.</b>', '<b>Pita is the slowest of all.</b>', 'Today: -er and -est.'] },
  hookb: P(FITS, S('Pita is ___ than Hop.'), ['slow', 'slowest', 'slower'], 2, 'Than compares two: <b>slower</b>.', { pay: 'Slower, right!' }),
  warm: [
    P('Which word tells what kind?', S('Pita sat in deep mud.'), ['sat', 'deep', 'mud'], 1, 'What kind of mud? <b>Deep</b> mud.'),
    P('Which word tells how many?', S('Zeidy has two ropes.'), ['has', 'two', 'ropes'], 1, 'How many ropes? <b>Two</b>.')
  ],
  teach: [
    { label: '-er', title: 'Add <em>-er</em> to compare two.', text: 'Pita is slower than Hop.',
      steps: [['Two animals: <b>Pita</b> and <b>Hop</b>.', [0, 4], 'hA'], ['Slow + er: <b>slower</b>.', [2], 'hB'], ['<b>Than</b> is the clue: two.', [3], 'hD']],
      end: 'Two? Add -er to most short words.' },
    { label: '-est', title: 'Add <em>-est</em> for three or more.', text: 'Hop is the smallest of all.',
      steps: [['Small + est: <b>smallest</b>.', [3], 'hB'], ['<b>Of all</b> is the clue: three or more.', [4, 5], 'hD']],
      end: 'Three or more? Add -est.' },
    { label: 'the clue', title: 'Find the <em>clue</em> word.', text: 'Zeidy is older than Abba. Zeidy is the oldest of all.',
      steps: [['<b>Than</b>: two people. Older.', [2, 3], 'hA'], ['<b>Of all</b>: three or more. Oldest.', [9, 10, 11], 'hB']],
      end: 'than: -er. of all: -est.' }
  ],
  we: [
    T('Pita is slower than Hop, and Hop is the smallest of all.', ['slower', 'smallest'], CMP, '<b>Slower</b> compares two. <b>Smallest</b> compares all.', { hint: 'Look for -er and -est.' }),
    P(FITS, S('The rope is ___ than the stick.'), ['long', 'longer', 'longest'], 1, 'Than: two things. <b>Longer</b>.', { hint: 'Find the clue word.' }),
    B('Pita is slower than Hop.', 'Build it. Compare Pita and Hop.', 'Two animals, than: <b>slower</b>.', ['slowest'], { show: S('Pita is slow. Hop is fast.'), hint: 'Than means two.' }),
    W('Who\'s right?', 'Which word fits? Hop is ___ than Pita.', ['Avi', 'Smallest. Hop is very small.'], ['Yehuda', 'Smaller. Than means two.'], 1, 'Than: two animals. <b>Smaller</b>. The -est ending is for three or more.', { c: ['Naftali', 'Small. It needs no ending.'], hint: 'Find the clue: than.', pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: find the clue', 'Level 2: pick the ending', 'Level 3: build and spell it'],
  L1: [
    F('Tap every word that compares two.', ['taller', 'tallest', 'softer', 'softest', 'older', 'oldest'], ['taller', 'softer', 'older'], '-er compares two: <b>taller, softer, older</b>.'),
    So(SORT, EE, [['Pita is slow___ than Hop.', 0], ['Hop is the small___ of all.', 1], ['The mud is cold___ than the hay.', 0], ['Zeidy is the tall___ of the three.', 1]], 'than: <b>-er</b>. of all, of the three: <b>-est</b>.'),
    P(FITS, S('Zeidy is ___ than Abba.'), ['older', 'oldest', 'old'], 0, 'Than: two people. <b>Older</b>.'),
    T('Today is warmer than yesterday. Hop is the fastest of all.', ['warmer', 'fastest'], CMP, '<b>Warmer</b> compares two. <b>Fastest</b> compares all.'),
    P(FITS, S('The fig is ___ than the plum.'), ['sweet', 'sweeter', 'sweetest'], 1, 'Than: two things. <b>Sweeter</b>.'),
    F('Tap every word that compares three or more.', ['deepest', 'deeper', 'kindest', 'kinder', 'coldest', 'colder'], ['deepest', 'kindest', 'coldest'], '-est compares three or more: <b>deepest, kindest, coldest</b>.')
  ],
  L2: [
    P(RIGHT, '', ['Pita is the slower of all.', 'Pita is the slowest of all.', 'Pita is the slow of all.'], 1, 'Of all: <b>slowest</b>.'),
    W('Who\'s right?', 'Which word fits? This puddle is ___ than that one.', ['Avrumi', 'Deeper. Than compares two puddles.'], ['Binyamin', 'Deepest. It is very deep.'], 0, 'Than: two puddles. <b>Deeper</b>. The -est ending is for three or more.', { c: ['Dovid', 'Deep. Than needs no ending.'] }),
    So(SORT, EE, [['Eli is quick___ than Pita.', 0], ['This is the warm___ day of all.', 1], ['Hop is short___ than Eli.', 0], ['Pita is the loud___ of the three.', 1]], 'than: <b>-er</b>. of all, of the three: <b>-est</b>.'),
    P(FITS, S('Shmuli\'s rope is the ___ of the three.'), ['shorter', 'short', 'shortest'], 2, 'Of the three: <b>shortest</b>.'),
    P(RIGHT, '', ['Pita is tall than Hop.', 'Pita is taller than Hop.', 'Pita is tallest than Hop.'], 1, 'Than: two. <b>Taller</b>.'),
    P(FITS, S('The mud is ___ than the grass.'), ['colder', 'cold', 'coldest'], 0, 'Than: two things. <b>Colder</b>.')
  ],
  L3: [
    B('Pita is slower than Hop.', 'Build it.', 'Than: <b>slower</b>.', ['slowest'], { show: S('Pita is slow. Hop is fast.') }),
    B('Hop is the smallest of all.', 'Build it.', 'Of all: <b>smallest</b>.', ['smaller']),
    B('Zeidy is older than Shmuli.', 'Build it.', 'Than: <b>older</b>.', ['oldest'], { show: S('Zeidy is old. Shmuli is young.') }),
    GR.spell('softest', 'Spell the word that compares.', 'The hay is the ___ of all.', 'Of all: soft + est, <b>softest</b>.', { tiles: ['s', 'o', 'f', 't', 'e', 's', 't', 'r'], boxes: 8 }),
    B('The rope is longer than the stick.', 'Build it.', 'Than: <b>longer</b>.', ['longest'], { show: S('The rope is long. The stick is short.') }),
    GR.spell('taller', 'Spell the word that compares.', 'Pita is ___ than Hop.', 'Than: tall + er, <b>taller</b>.', { tiles: ['t', 'a', 'l', 'l', 'e', 'r', 'o', 'u'], boxes: 8 })
  ],
  big: { label: 'Fix Eli\'s mud note', pic: '/pics/g1-pita-p6.webp', alt: 'Pita the donkey leaps out of the mud toward Eli and his fig, splashing mud on a surprised Shmuli, while Hop watches from a hay bale',
    lines: ['<b>Eli\'s mud note:</b>', 'Pita is the slower of all. This puddle is deepest than that one. Hop is small than Pita. Zeidy is the old of all.'],
    steps: [
      T('Pita is the slower of all. This puddle is deepest than that one. Hop is small than Pita. Zeidy is the old of all.', ['slower', 'deepest', 'small', 'old'], 'Four words are wrong. Tap them.', 'Find the clue each time: <b>than</b> or <b>of all</b>.', { mark: 'fix', pay: 'You found all four!' }),
      B('Pita is the slowest of all.', 'Fix it. Build it right.', 'Of all: <b>slowest</b>.', ['slower'], { from: 'Pita is the slower of all.', to: 'Pita is the slowest of all.' }),
      B('This puddle is deeper than that one.', 'Fix it. Build it right.', 'Than: <b>deeper</b>.', ['deepest'], { from: 'This puddle is deepest than that one.', to: 'This puddle is deeper than that one.' }),
      B('Hop is smaller than Pita.', 'Fix it. Build it right.', 'Than: <b>smaller</b>.', ['small'], { from: 'Hop is small than Pita.', to: 'Hop is smaller than Pita.' }),
      B('Zeidy is the oldest of all.', 'Fix it. Build it right.', 'Of all: <b>oldest</b>.', ['old'], { from: 'Zeidy is the old of all.', to: 'Zeidy is the oldest of all.' })
    ] },
  oops: { who: 'Shmuli', say: 'Shmuli wrote this. What went wrong?', wrote: 'Shmuli wrote: <b>Pita is the slower of all.</b>',
    opts: ['Nothing is wrong.', 'Of all means three or more: slowest.', 'It needs more: the more slower of all.'], right: 1,
    why: 'Of all is the clue: <b>slowest</b>.', pay: 'Slowest, right!',
    fix: B('Pita is the slowest of all.', 'Fix it. Build it right.', 'Of all: <b>slowest</b>.', ['slower']) },
  mixed: [
    P(RIGHT, '', ['Eli ate a apple.', 'Eli ate an apple.', 'Eli ate an apples.'], 1, 'Apple starts with a: <b>an apple</b>.'),
    P('Which word tells what kind?', S('Pita ate a ripe fig.'), ['Pita', 'ripe', 'fig'], 1, 'What kind of fig? <b>Ripe</b>.'),
    P(FITS, S('Today is ___ than yesterday.'), ['warm', 'warmer', 'warmest'], 1, 'Than: two days. <b>Warmer</b>.'),
    P('Which short word means the same?', S('I am in the mud.'), ['we\'re', 'I\'m', 'he\'s'], 1, 'I am: <b>I\'m</b>.'),
    P('What can take the place of the bold?', S('<b>Zeidy</b> pulls the rope.'), ['He', 'They', 'It'], 0, 'One man: <b>he</b>.')
  ],
  check: [
    F('Tap every word that compares two.', ['faster', 'fastest', 'warmer', 'warmest', 'kinder', 'kindest'], ['faster', 'warmer', 'kinder'], '-er compares two: <b>faster, warmer, kinder</b>.'),
    P(FITS, S('Hop is ___ than Pita.'), ['quick', 'quicker', 'quickest'], 1, 'Than: two. <b>Quicker</b>.'),
    So(SORT, EE, [['The fig is sweet___ than the plum.', 0], ['Pita is the slow___ of all.', 1], ['Zeidy is old___ than Eli.', 0], ['Hop is the small___ of the three.', 1]], 'than: <b>-er</b>. of all, of the three: <b>-est</b>.'),
    B('Hop is the smallest of all.', 'Build it.', 'Of all: <b>smallest</b>.', ['smaller']),
    P(RIGHT, '', ['Zeidy is the tallest of all.', 'Zeidy is the taller of all.', 'Zeidy is the tall of all.'], 0, 'Of all: <b>tallest</b>.'),
    W('Who\'s right?', 'Which word fits? The hay is ___ than the mud.', ['Avi', 'Softest. Hay is very soft.'], ['Naftali', 'Soft. Hay is soft.'], 2, 'Than: two things. <b>Softer</b>.', { c: ['Chaim', 'Softer. Than compares two things.'] }),
    T('Hop is faster than Pita. Zeidy is the tallest of the three.', ['faster', 'tallest'], CMP, '<b>Faster</b> compares two. <b>Tallest</b> compares three.'),
    P(FITS, S('This is the ___ puddle of all.'), ['deeper', 'deepest', 'deep'], 1, 'Of all: <b>deepest</b>.'),
    B('Pita is slower than Hop.', 'Build it.', 'Than: <b>slower</b>.', ['slowest'], { show: S('Pita is slow. Hop is fast.') }),
    So(SORT, EE, [['Eli is tall___ than Hop.', 0], ['This is the cold___ day of all.', 1], ['The rope is long___ than the stick.', 0], ['Hop is the fast___ of the three.', 1]], 'than: <b>-er</b>. of all, of the three: <b>-est</b>.'),
    P(RIGHT, '', ['The rope is long than the stick.', 'The rope is longest than the stick.', 'The rope is longer than the stick.'], 2, 'Than: two. <b>Longer</b>.'),
    GR.spell('oldest', 'Spell the word that compares.', 'Zeidy is the ___ of all.', 'Of all: old + est, <b>oldest</b>.', { tiles: ['o', 'l', 'd', 'e', 's', 't', 'r', 'a'], boxes: 8 })
  ],
  done: { say: 'I can compare with -er and -est!', pic: '/pics/g1-pita-p8.webp', alt: 'Pita the donkey eats the fig while Shmuli, covered in mud, laughs with Eli and Zeidy and Hop sits on his shoulder',
    made: 'Eli\'s mud note you fixed', home: 'Compare at home: taller than, the tallest of all.' }
});
