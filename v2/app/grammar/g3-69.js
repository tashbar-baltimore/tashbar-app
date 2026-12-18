/* v2/app/grammar/g3-69.js: Grammar Level 3, Lesson 69: Using more and most (GRAM.L03.54).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 93). Our own sentences.
   The rules taught: long words do not add -er or -est. To compare two, use more (more careful than). To compare three or more,
   use most (the most careful of all). An -ly word uses more and most too (more slowly). Never both: more faster is wrong.
   Short words still add -er and -est (Lessons 64, 68).
   Break-tested: only long words where -er is plainly wrong (careful, helpful, colorful, famous, exciting, wonderful) and -ly adverbs
   (slowly, quietly, carefully); never two-syllable words that take both (quiet, happy, gentle: quieter and more quiet are both
   right), and never slower or louder as a wrong choice (people say read slower), so a wrong choice is a made-up form (slowlier,
   helpfulest), the other count (most ... than), or more with a short word (more tall). Every blank is pinned by than, the ... of
   all / of the three, or very. Two names around than swap and stay right: builds list the swap in alt (MISTAKES 65).
   Every count choice (two, three or more, none) is right at least once in practice and in the check (MISTAKES 47).
   Two-right test: every tap asks for the 2 words that compare and its line has one compare pair.
   Who's right?: Chaim (we), Dovid (L2), Naftali (check).
   Builds on: Level 3, Lesson 68 (adverbs that compare). Story: Eli reads (g1-reads). Seat 3L. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var WW = 'Which words fit?', TC = 'Tap the 2 words that compare.', FB = 'Fix it. Build it.', RT = 'Which words fit? Who\'s right?',
  HM = 'How many does it compare?', WR = 'Which one is written right?';
var BINS = ['-er: two', '-est: three or more'], LONG = ['Add -er', 'Use more'];
GRU({
  id: 'gr-g3-69', code: 'GRAM.L03.54', shufPicks: true, game: { game: 'switch-yard', skill: 'GRAM.L03.54' },
  alt: {   /* the two names around than swap and stay right (MISTAKES 65) */
    'Shmuli is more careful than Eli.': ['Eli is more careful than Shmuli.'],
    'Eli read more slowly than Shmuli.': ['Shmuli read more slowly than Eli.'],
    'Hop is more famous than Pita.': ['Pita is more famous than Hop.'],
    'Shmuli turned the pages more carefully than Eli.': ['Eli turned the pages more carefully than Shmuli.'] },
  skill: 'I can compare with more and most.',
  builds: 'Level 3, Lesson 68: adverbs that compare',
  photos: [['/pics/g1-reads-p2.webp', 'Shmuli in glasses and pajamas smiling, and Eli, in pajamas and kippah, tugs Shmuli\'s sleeve with a pleading look'], ['/pics/g1-reads-p5.webp', 'Shmuli hands a brown book to Eli, who sits up and reaches for it eagerly; Abba watches smiling from behind the bed'], ['/pics/g1-reads-p7.webp', 'Shmuli and Eli hug each other, laughing, with Abba hugging them both from behind, on the bed beside the open book']],
  hook: { label: 'Eli reads', title: 'Slowly, <em>more slowly</em>',
    pic: '/pics/g1-reads-p4.webp', alt: 'Shmuli reads aloud in bed while Eli snuggles beside him, smiling',
    pair: [{ text: 'Eli read slowly.' }, { text: 'Eli read <b>more slowly</b> than Shmuli.' }], point: 'More slowly compares two readers.',
    lines: ['<b>Shmuli read a book to Eli.</b>', 'Then Eli read it too.', 'Today: more and most.'] },
  hookb: P(WW, S('This book is ___ than that one.'), ['more exciting', 'excitinger', 'most exciting'], 0, 'A long word, two books: <b>more exciting</b>.', { pay: 'More!' }),
  warm: [
    P('Which word fits?', S('Eli ran ___ than Hop.'), ['fast', 'faster', 'fastest'], 1, 'Than: two. <b>Faster</b>.'),
    P('Which word tells how?', S('Shmuli read softly.'), ['Shmuli', 'read', 'softly'], 2, 'How did he read? <b>Softly</b>.')
  ],
  teach: [
    { label: 'more', title: 'Long word, two things: <em>more</em>.', text: 'This book is more exciting than that one.',
      steps: [['<b>Exciting</b> is a long word.', [4], 'hB'], ['Two books: <b>more</b> exciting <b>than</b>.', [3, 5], 'hD']],
      end: 'Long word and than: more.' },
    { label: 'most', title: 'Three or more: <em>most</em>.', text: 'Hop is the most helpful of all.',
      steps: [['<b>Of all</b>: many.', [5, 6], 'hB'], ['<b>The most</b> helpful.', [2, 3], 'hD']],
      end: 'Long word and of all: the most.' },
    { label: '-ly words', title: 'An <em>-ly</em> word uses more.', text: 'Eli read more slowly than Shmuli.',
      steps: [['<b>Slowly</b> is an -ly word.', [3], 'hB'], ['<b>More</b> slowly. Never slowlier.', [2], 'hD']],
      end: 'Short word: -er. Long word: more.' }
  ],
  we: [
    T('Eli read more slowly than Shmuli.', ['more', 'slowly'], TC, 'Two readers: <b>more slowly</b>.', { hint: 'Find the words before than.' }),
    W(RT, S('Hop is the ___ helper of all.'), ['Avi', 'More helpful. Use more.'], ['Chaim', 'Most helpful. Of all means many.'], 1, 'Of all: <b>most helpful</b>.', { c: ['Dovid', 'Helpfulest. Add -est.'], hint: 'Look for of all.', pay: 'Chaim got it!' }),
    So('Add -er, or use more?', LONG, [['fast', 0], ['tall', 0], ['careful', 1], ['slowly', 1]], 'Short words: <b>faster, taller</b>. Long words: <b>more careful, more slowly</b>.', { hint: 'Is it a long word or an -ly word?' }),
    B('Shmuli is more careful than Eli.', FB, 'Careful is long: <b>more careful</b>.', ['carefuller'], { show: fixit('Shmuli is carefuller than Eli.'), hint: 'Long word: use more.' })
  ],
  levels: ['Level 1: find it', 'Level 2: pick the words', 'Level 3: fix it'],
  L1: [
    T('This book is more colorful than that one.', ['more', 'colorful'], TC, 'Two books: <b>more colorful</b>.'),
    So('Add -er, or use more?', LONG, [['loud', 0], ['soft', 0], ['high', 0], ['helpful', 1], ['quietly', 1], ['exciting', 1]], 'Short words: <b>-er</b>. Long words: <b>more</b>.'),
    P(HM, S('Hop is the most helpful of all.'), ['two', 'three or more', 'none'], 1, 'The most helpful of all: <b>three or more</b>.'),
    T('Shmuli read the most quietly of all.', ['most', 'quietly'], TC, 'Of all: <b>most quietly</b>.'),
    P(HM, S('Eli read more slowly than Shmuli.'), ['two', 'three or more', 'none'], 0, 'More slowly than Shmuli: <b>two</b>.'),
    P(HM, S('The book is very colorful.'), ['two', 'three or more', 'none'], 2, 'Very colorful compares nothing: <b>none</b>.')
  ],
  L2: [
    P(WW, S('This book is ___ than that one.'), ['more colorful', 'colorfuller', 'most colorful'], 0, 'Than: <b>more colorful</b>.'),
    P(WW, S('Hop is the ___ bunny of all.'), ['more famous', 'famousest', 'most famous'], 2, 'Of all: <b>most famous</b>.'),
    W(RT, S('Eli read ___ than Shmuli.'), ['Dovid', 'More quietly. Than means two.'], ['Avi', 'Most quietly. He was very quiet.'], 0, 'Than: two readers. <b>More quietly</b>.', { c: ['Naftali', 'Quietlier. Add -er.'], pay: 'Dovid got it!' }),
    P(WW, S('Shmuli turned the pages ___ than Eli.'), ['more carefully', 'carefullier', 'most carefully'], 0, 'Than: <b>more carefully</b>.'),
    P(WW, S('It was the ___ story of all.'), ['more wonderful', 'most wonderful', 'wonderfuller'], 1, 'Of all: <b>most wonderful</b>.'),
    P('Which word fits?', S('Eli is ___ than Hop.'), ['taller', 'more tall', 'most tall'], 0, 'Tall is short: <b>taller</b>.')
  ],
  L3: [
    B('This book is more exciting than that one.', FB, 'Exciting is long: <b>more exciting</b>.', ['excitinger'], { show: fixit('This book is excitinger than that one.') }),
    B('Hop is the most helpful of all.', FB, 'Of all: <b>the most helpful</b>.', ['helpfulest'], { show: fixit('Hop is the helpfulest of all.') }),
    B('Eli read more slowly than Shmuli.', FB, 'An -ly word: <b>more slowly</b>.', ['slowlier'], { show: fixit('Eli read slowlier than Shmuli.') }),
    B('It was the most wonderful night of all.', FB, 'Of all: <b>the most wonderful</b>.', ['wonderfulest'], { show: fixit('It was the wonderfulest night of all.') })
  ],
  big: { label: 'The book note', pic: '/pics/g1-reads-p6.webp', alt: 'Eli, tongue out, points a finger under the lines of the open book showing a hopping bunny while Shmuli and Abba look on',
    lines: ['<b>Shmuli wrote about the book.</b>', 'Five words compare wrong. Fix them.'],
    steps: [
      P(WR, S('<b>This book is excitinger than that one.</b>'), ['This book is more exciting than that one.', 'This book is excitinger than that one.', 'This book is most exciting than that one.'], 0, 'Long word, two books: <b>more exciting</b>.', { from: 'This book is excitinger than that one.', to: 'This book is more exciting than that one.', pay: 'Fixed!' }),
      P(WR, S('<b>Hop is the helpfulest bunny of all.</b>'), ['Hop is the most helpful bunny of all.', 'Hop is the helpfulest bunny of all.', 'Hop is the more helpful bunny of all.'], 0, 'Of all: <b>most helpful</b>.', { from: 'Hop is the helpfulest bunny of all.', to: 'Hop is the most helpful bunny of all.' }),
      P(WR, S('<b>Eli read slowlier than Abba.</b>'), ['Eli read more slowly than Abba.', 'Eli read slowlier than Abba.', 'Eli read most slowly than Abba.'], 0, 'An -ly word: <b>more slowly</b>.', { from: 'Eli read slowlier than Abba.', to: 'Eli read more slowly than Abba.' }),
      P(WR, S('<b>It is the more colorful book of all.</b>'), ['It is the most colorful book of all.', 'It is the more colorful book of all.', 'It is the colorfulest book of all.'], 0, 'Of all: <b>most colorful</b>.', { from: 'It is the more colorful book of all.', to: 'It is the most colorful book of all.' }),
      P(WR, S('<b>Eli held it more carefuller than Abba.</b>'), ['Eli held it more carefully than Abba.', 'Eli held it more carefuller than Abba.', 'Eli held it most carefully than Abba.'], 0, 'Never both: <b>more carefully</b>.', { from: 'Eli held it more carefuller than Abba.', to: 'Eli held it more carefully than Abba.' })
    ] },
  oops: { who: 'Naftali', say: 'Naftali wrote about Hop. What went wrong?', wrote: 'Hop is the <b>helpfulest</b> of all.',
    opts: ['Helpful is long: use most helpful.', 'Hop needs a small letter.', 'All should be alls.'], right: 0,
    why: 'A long word: <b>Hop is the most helpful of all.</b>', pay: 'Most helpful!',
    fix: B('Eli is the most careful of all.', FB, 'Of all: <b>the most careful</b>.', ['carefulest'], { show: fixit('Eli is the carefulest of all.') }) },
  mixed: [
    P('Which word fits?', S('Shmuli jumped the ___ of all.'), ['high', 'higher', 'highest'], 2, 'Of all: <b>highest</b>.'),
    P('Which word tells when?', S('We will read tomorrow.'), ['will', 'read', 'tomorrow'], 2, 'When will we read? <b>Tomorrow</b>.'),
    P('Which word tells how?', S('Eli read the words slowly.'), ['read', 'words', 'slowly'], 2, 'How did he read? <b>Slowly</b>.'),
    P('Which one is punctuated right?', '', ['Eli read, laughed, and yawned.', 'Eli read laughed and yawned.', 'Eli, read laughed, and yawned.'], 0, 'Three actions: <b>read, laughed, and yawned</b>.')
  ],
  check: [
    T('Shmuli read more quietly than Abba.', ['more', 'quietly'], TC, 'Two readers: <b>more quietly</b>.'),
    P(WW, S('It was the ___ book of all.'), ['more exciting', 'most exciting', 'excitingest'], 1, 'Of all: <b>most exciting</b>.'),
    B('Hop is more famous than Pita.', FB, 'Famous is long: <b>more famous</b>.', ['famouser'], { show: fixit('Hop is famouser than Pita.') }),
    P(HM, S('This book is more colorful than that one.'), ['two', 'three or more', 'none'], 0, 'More colorful than that one: <b>two</b>.'),
    W(RT, S('Hop is the ___ of all.'), ['Chaim', 'More helpful. Add more.'], ['Naftali', 'Most helpful. Of all means many.'], 1, 'Of all: <b>most helpful</b>.', { c: ['Avi', 'Helpfuler. Add -er.'] }),
    So('Add -er, or use more?', LONG, [['soft', 0], ['high', 0], ['long', 0], ['colorful', 1], ['quietly', 1], ['wonderful', 1]], 'Short words: <b>-er</b>. Long words: <b>more</b>.'),
    P('Which word fits?', S('Shmuli is ___ than Eli.'), ['older', 'more old', 'most old'], 0, 'Old is short: <b>older</b>.'),
    P(HM, S('Eli read the most slowly of all.'), ['two', 'three or more', 'none'], 1, 'The most slowly of all: <b>three or more</b>.'),
    B('Shmuli turned the pages more carefully than Eli.', FB, 'An -ly word: <b>more carefully</b>.', ['carefullier'], { show: fixit('Shmuli turned the pages carefullier than Eli.') }),
    P(WW, S('Abba is very ___.'), ['helpful', 'more helpful', 'most helpful'], 0, 'Very: nothing to compare. <b>Helpful</b>.'),
    T('Hop was the most famous bunny of all.', ['most', 'famous'], TC, 'Of all: <b>most famous</b>.'),
    P(HM, S('The pictures are very colorful.'), ['two', 'three or more', 'none'], 2, 'Very colorful compares nothing: <b>none</b>.')
  ],
  done: { say: 'I can compare with more and most!', pic: '/pics/g1-reads-p8.webp', alt: 'Hop sits up on the bed and looks at Eli, who reads to him from a brown book, while Shmuli leans back on the pillow',
    made: 'The book note', home: 'At home, tell which book is the most exciting.' }
});
