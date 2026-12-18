/* v2/app/grammar/g3-64.js: Grammar Level 3, Lesson 64: Adjectives that compare (GRAM.L03.49).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 84). Our own sentences.
   The rules taught: to compare two things, add -er and use than (faster than). To compare three or more, add -est and use the
   (the fastest of all).
   The test: look for than (two things: -er) or the ... of all / of the three (three or more: -est).
   Break-tested: only words that just add -er and -est (tall, fast, loud, small, long, cold, old, slow, soft, high, warm, short):
   words that double a letter (big), drop e (nice) or change y (happy) are Lesson 65; more and most are Lesson 69, so long words
   (beautiful) never come; good/bad (better, best) never come.
   Every compare word describes a noun after is/was (Eli is faster), never an action (ran faster is an adverb: Lesson 68).
   Two-right test: every blank is pinned by than (-er), by the ... of all / of the three / of the week (-est), or by very (the
   plain word: very louder is wrong); a pick never offers two forms that fit.
   Every count choice (two, three or more, none) is right at least once in practice and once in the check (MISTAKES 47).
   The sort is by meaning (how many things are compared), never by the ending a boy can see.
   Who's right?: Dovid (we), Naftali (L2), Avi (check).
   Builds on: Level 3, Lesson 61 (adjectives). Story: Zeidy's bell (g1-ding). Seat 3L. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var WW = 'Which word fits?', TC = 'Tap every adjective that compares.', FB = 'Fix it. Build it.', RT = 'Which word fits? Who\'s right?', HM = 'How many things does it compare?';
var BINS = ['-er: two things', '-est: three or more'];
GRU({
  id: 'gr-g3-64', code: 'GRAM.L03.49', shufPicks: true, game: { game: 'switch-yard', skill: 'GRAM.L03.49' },
  alt: {   /* two nouns around than swap and stay right (MISTAKES 65) */
    'Eli is faster than Shmuli.': ['Shmuli is faster than Eli.'], 'Eli is taller than Avi.': ['Avi is taller than Eli.'],
    'The rope is longer than the post.': ['The post is longer than the rope.'], 'The bell is louder than the drum.': ['The drum is louder than the bell.'],
    'The bell was louder than a drum.': ['A drum was louder than the bell.'] },
  skill: 'I can compare with -er and -est.',
  builds: 'Level 3, Lesson 61: adjectives',
  photos: [['/pics/g1-ding-p1.webp', 'Zeidy smiles as he hangs a big brass bell on a wooden frame while Shmuli and Eli clap'], ['/pics/g1-ding-p5.webp', 'Shmuli and Eli run and run toward the swinging bell with their tongues out'], ['/pics/g1-ding-p7.webp', 'Eli points and laughs as Pita pulls the bell rope with her teeth, making the bell ring']],
  hook: { label: 'Zeidy\'s bell', title: 'Fast, <em>faster</em>, <em>fastest</em>',
    pic: '/pics/g1-ding-p2.webp', alt: 'Shmuli and Eli race happily toward the swinging bell on its post while Hop peeks out of a barrel',
    pair: [{ text: 'Eli is fast.' }, { text: 'Eli is <b>faster</b> than Shmuli.' }], point: 'Faster compares two boys.',
    lines: ['<b>Zeidy hung a big bell.</b>', 'The boys raced to ring it.', 'Today: words that compare.'] },
  hookb: P(WW, S('Eli is ___ than Shmuli.'), ['fast', 'faster', 'fastest'], 1, 'Than: two boys. <b>Faster</b>.', { pay: 'Faster!' }),
  warm: [
    P('Which word is the adjective?', S('Zeidy has a loud bell.'), ['has', 'loud', 'bell'], 1, 'What kind of bell? <b>Loud</b>.'),
    P('Which one is punctuated right?', '', ['Monday, June 1, 2026', 'Monday June 1 2026', 'Monday, June, 1 2026'], 0, 'After the weekday and before the year: <b>Monday, June 1, 2026</b>.')
  ],
  teach: [
    { label: '-er', title: 'Two things: add <em>-er</em>.', text: 'Eli is faster than Shmuli.',
      steps: [['Two boys: <b>Eli</b> and <b>Shmuli</b>.', [0, 4], 'hB'], ['<b>Faster than</b>: -er, then than.', [2, 3], 'hD']],
      end: 'Short words: -er and than.' },
    { label: '-est', title: 'Three or more: add <em>-est</em>.', text: 'Zeidy has the loudest bell of all.',
      steps: [['<b>Of all</b>: many bells.', [5, 6], 'hB'], ['<b>The loudest</b>: -est.', [2, 3], 'hD']],
      end: 'Short words: the -est.' },
    { label: 'than or of all', title: 'Look for <em>than</em> or <em>of all</em>.', text: 'The post is taller than Eli. The tree is the tallest.',
      steps: [['<b>Taller than</b> Eli: two things.', [3, 4], 'hA'], ['<b>The tallest</b>: of all the things.', [10, 11], 'hD']],
      end: 'Than: -er. The ... of all: -est.' }
  ],
  we: [
    P(WW, S('It is the ___ of all the bells.'), ['loud', 'louder', 'loudest'], 2, 'Of all the bells: <b>loudest</b>.', { hint: 'Look for of all.' }),
    W(RT, S('Shmuli is ___ than Pita.'), ['Avi', 'Tallest. He is very big.'], ['Dovid', 'Taller. Than means two.'], 1, 'Than: two. <b>Taller</b>.', { c: ['Binyamin', 'Tall. Just say tall.'], hint: 'Look for than.', pay: 'Dovid got it!' }),
    T('The post is taller than Eli. The tree is the tallest.', ['taller', 'tallest'], TC, 'Taller than Eli: two. <b>The tallest</b>: of all.', { hint: 'Find -er and -est.' }),
    B('Eli is faster than Shmuli.', FB, 'Than: two boys. <b>Eli is faster than Shmuli.</b>', ['fastest'], { show: fixit('Eli is fastest than Shmuli.'), hint: 'Look for than.' })
  ],
  levels: ['Level 1: find it', 'Level 2: pick the word', 'Level 3: fix it'],
  L1: [
    T('Eli is faster than Shmuli.', ['faster'], TC, 'Than: <b>faster</b>.'),
    So('Which ending fits?', BINS, [['Eli and Shmuli', 0], ['the two bells', 0], ['Pita and Hop', 0], ['all the boys', 1], ['all the runners', 1], ['the three bells', 1]], 'Two: <b>-er</b>. Three or more: <b>-est</b>.'),
    P(HM, S('The bell is very loud.'), ['two', 'three or more', 'none'], 2, 'Very loud compares nothing: <b>none</b>.'),
    P(HM, S('Pita is slower than Eli.'), ['two', 'three or more', 'none'], 0, 'Slower than Eli: <b>two</b>.'),
    T('The bell is louder than the drum.', ['louder'], TC, 'Than: <b>louder</b>.'),
    P(HM, S('Zeidy is the oldest of us all.'), ['two', 'three or more', 'none'], 1, 'The oldest of all: <b>three or more</b>.')
  ],
  L2: [
    P(WW, S('Shmuli is ___ than Eli.'), ['tall', 'taller', 'tallest'], 1, 'Than: <b>taller</b>.'),
    P(WW, S('Hop is the ___ of all the animals.'), ['small', 'smaller', 'smallest'], 2, 'Of all: <b>smallest</b>.'),
    W(RT, S('The rope is ___ than the post.'), ['Naftali', 'Longer. Than means two.'], ['Avrumi', 'Longest. It is very long.'], 0, 'Than: two things. <b>Longer</b>.', { c: ['Chaim', 'Long. No ending.'], pay: 'Naftali got it!' }),
    P(WW, S('Today is ___ than yesterday.'), ['cold', 'colder', 'coldest'], 1, 'Than: <b>colder</b>.'),
    P(WW, S('Pita was the ___ runner of the three.'), ['slow', 'slower', 'slowest'], 2, 'Of the three: <b>slowest</b>.'),
    P(WW, S('The bell is very ___.'), ['loud', 'louder', 'loudest'], 0, 'Nothing to compare: <b>loud</b>.')
  ],
  L3: [
    B('Eli is taller than Hop.', FB, 'Than: <b>Eli is taller than Hop.</b>', ['tallest'], { show: fixit('Eli is tallest than Hop.') }),
    B('Zeidy has the loudest bell of all.', FB, 'Of all: <b>Zeidy has the loudest bell of all.</b>', ['louder'], { show: fixit('Zeidy has the louder bell of all.') }),
    B('Shmuli is faster than Pita.', FB, 'Than: <b>Shmuli is faster than Pita.</b>', ['fastest'], { show: fixit('Shmuli is fastest than Pita.') }),
    B('Hop is the smallest of all.', FB, 'Of all: <b>Hop is the smallest of all.</b>', ['smaller'], { show: fixit('Hop is the smaller of all.') }),
    B('The rope is longer than the post.', FB, 'Than: <b>The rope is longer than the post.</b>', ['longest'], { show: fixit('The rope is longest than the post.') }),
    B('This is the coldest day of the year.', FB, 'Of the year: <b>This is the coldest day of the year.</b>', ['colder'], { show: fixit('This is the colder day of the year.') })
  ],
  big: { label: 'The race note', pic: '/pics/g1-ding-p5.webp', alt: 'Shmuli and Eli run and run toward the swinging bell with their tongues out and sweating',
    lines: ['<b>Eli wrote about the race.</b>', 'Five words compare wrong. Fix them.'],
    steps: [
      B('Shmuli was faster than me.', 'Fix the first sentence.', 'Than: <b>Shmuli was faster than me.</b>', ['fastest'], { from: 'Shmuli was fastest than me.', to: 'Shmuli was faster than me.' }),
      B('The bell was louder than a drum.', 'Fix the next one.', 'Than: <b>The bell was louder than a drum.</b>', ['loudest'], { from: 'The bell was loudest than a drum.', to: 'The bell was louder than a drum.' }),
      B('Pita was the slowest of all.', 'Fix the next one.', 'Of all: <b>Pita was the slowest of all.</b>', ['slower'], { from: 'Pita was the slower of all.', to: 'Pita was the slowest of all.' }),
      B('Zeidy is older than Abba.', 'Fix the next one.', 'Than: <b>Zeidy is older than Abba.</b>', ['oldest'], { from: 'Zeidy is oldest than Abba.', to: 'Zeidy is older than Abba.' }),
      B('It was the longest race of all!', 'Fix the last one.', 'Of all: <b>It was the longest race of all!</b>', ['longer'], { from: 'It was the longer race of all!', to: 'It was the longest race of all!' })
    ] },
  oops: { who: 'Avi', say: 'Avi compared two boys. What went wrong?', wrote: 'Eli is <b>tallest</b> than Avi.',
    opts: ['Two boys and than: use taller.', 'Eli needs a small letter.', 'Than should be then.'], right: 0,
    why: 'Than means two: <b>Eli is taller than Avi.</b>', pay: 'Taller!',
    fix: B('Eli is taller than Avi.', FB, 'Than: <b>Eli is taller than Avi.</b>', ['tallest'], { show: fixit('Eli is tallest than Avi.') }) },
  mixed: [
    P('Which one is punctuated right?', '', ['Eli ran, jumped, and rang the bell.', 'Eli ran jumped and rang the bell.', 'Eli, ran jumped, and rang the bell.'], 0, 'Three actions: <b>ran, jumped, and rang</b>.'),
    P(WW, S('Zeidy hung ___ old bell.'), ['a', 'an', 'two'], 1, 'Old starts with o: <b>an</b> old bell.'),
    P('Which word tells what kind?', S('Pita has a long rope.'), ['has', 'long', 'rope'], 1, 'What kind of rope? <b>Long</b>.'),
    P(WW, S('The bell swung on ___ post.'), ['it\'s', 'its', 'it'], 1, 'Whose post: <b>its</b>.')
  ],
  check: [
    T('Pita is slower than Hop.', ['slower'], TC, 'Than: <b>slower</b>.'),
    P(WW, S('Eli is the ___ boy of the three.'), ['fast', 'faster', 'fastest'], 2, 'Of the three: <b>fastest</b>.'),
    B('The bell is louder than the drum.', FB, 'Than: <b>The bell is louder than the drum.</b>', ['loudest'], { show: fixit('The bell is loudest than the drum.') }),
    P(HM, S('This post is shorter than that one.'), ['two', 'three or more', 'none'], 0, 'Shorter than: <b>two</b>.'),
    W(RT, S('Hop is the ___ of all.'), ['Chaim', 'Smaller. He is small.'], ['Naftali', 'Small. No ending.'], 2, 'Of all: <b>smallest</b>.', { c: ['Avi', 'Smallest. Of all means many.'] }),
    So('Which ending fits?', BINS, [['the bell and the drum', 0], ['Zeidy and Abba', 0], ['two ropes', 0], ['all the bells', 1], ['every boy in the race', 1], ['the four posts', 1]], 'Two: <b>-er</b>. Three or more: <b>-est</b>.'),
    P(WW, S('Shmuli is ___ than Eli.'), ['old', 'older', 'oldest'], 1, 'Than: <b>older</b>.'),
    P(HM, S('Eli is the fastest of the three boys.'), ['two', 'three or more', 'none'], 1, 'The fastest of the three: <b>three or more</b>.'),
    B('Hop is the softest of all.', FB, 'Of all: <b>Hop is the softest of all.</b>', ['softer'], { show: fixit('Hop is the softer of all.') }),
    P(WW, S('The rope is very ___.'), ['long', 'longer', 'longest'], 0, 'Nothing to compare: <b>long</b>.'),
    P(HM, S('Pita is very slow.'), ['two', 'three or more', 'none'], 2, 'Very slow compares nothing: <b>none</b>.'),
    P(WW, S('Today is the ___ day of the week.'), ['warm', 'warmer', 'warmest'], 2, 'Of the week: <b>warmest</b>.')
  ],
  done: { say: 'I can compare with -er and -est!', pic: '/pics/g1-ding-cover.webp', alt: 'Shmuli and Eli run across a green meadow toward a big brass bell on a wooden post',
    made: 'The race note', home: 'Compare two things at home with -er.' }
});
