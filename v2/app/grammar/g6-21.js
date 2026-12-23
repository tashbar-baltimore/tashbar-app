/* v2/app/grammar/g6-21.js: Grammar Level 6, Lesson 21: Adverbs; comparing adverbs (GRAM.L06.21). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule); her Canva note: the
   sentences carry the season and the parsha (Vayeishev, Mikeitz: Yosef). Story: The Winter Newsletter (the parsha corner).
   The rules taught, each checked against words that could break it:
   - An adverb tells how, when, where or how much about a verb. Many end in -ly; fast, soon, here and hard do not.
   - Compare two: -er or more (faster, more slowly); three or more: -est or most; as ... as takes the plain word. Never both.
   - Special forms: well, better, best; early, earlier (y to i).
   - Breakers: slower / more slowly (both said): 'slower' is never offered; friendly, lovely (-ly adjectives): never asked as
     adverbs; woke up / bowed down (a particle a boy may tap): no tap sentence has one; two names after than (Ezra read faster than
     Dov) in a build: never, the tiles could swap them; every blank pinned by than, of all, of the three, or as ... as.
   TWO-RIGHT TEST: every blank checked with each choice; each choice set is one word's three forms, each right somewhere (MISTAKES
   47); builds checked for other orders (MISTAKES 96). Who's right?: Avrumi right in Together, Binyamin in the check.
   Builds on: Level 6, Lesson 20 (comparing adjectives). Engine: gr-unit.js (C.per 5, shufPicks). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var FIT = 'Which word fits?', TELL = 'What does the bold word tell?';
var FIXD = 'Fix the adverb. Build it.', TA = 'Tap the adverb.';
var FAST = ['fast', 'faster', 'fastest'], SLOW = ['slowly', 'more slowly', 'most slowly'], WELL = ['well', 'better', 'best'],
  EARLY = ['early', 'earlier', 'earliest'], HARD = ['hard', 'harder', 'hardest'];
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-21', code: 'GRAM.L06.21', per: 5, shufPicks: true,
  skill: 'I can use and compare adverbs.',
  builds: 'Level 6, Lesson 20: comparing adjectives',
  game: { game: 'switch-yard', skill: 'GRAM.L06.21' },
  notRight: {"Quietly the boys learned.": "the ask is to fix this sentence as it is written, not to move its words"},   /* CHECK2 2026-12-23: orders tworight.js flags that the ask rules out */
  alt: { 'In Egypt, Yosef worked harder than everyone else.': ['Yosef worked harder than everyone else in Egypt.'] },
  photos: [['/pics/lang-mech-writing-back.webp', 'A boy with a fountain pen thinks at a table in the shul library'], ['/pics/lang-mech-newsletter-desk.webp', 'A boy writes at the newsletter desk']],
  hook: { label: 'Angry or angrily', title: 'Angry or <em>angrily</em>?',
    pic: '/pics/lang-mech-writing-back.webp', alt: 'A boy with a fountain pen thinks at a table in the shul library',
    pair: [{ text: 'The brothers spoke <b>angry</b>.' }, { text: 'The brothers spoke <b>angrily</b>.' }],
    point: 'How did they speak? An adverb tells how: <b>angrily</b>.',
    lines: ['The brothers spoke angry.', 'The brothers spoke angrily.'] },
  hookb: P(TELL, S('Pharaoh spoke <b>kindly</b> to Yosef.'), ['how', 'when', 'where'], 0, '<b>Kindly</b> tells how he spoke.', { pay: 'How!' }),
  warm: [
    P(FIT, '<b>This box is ___ than that one.</b>', ['heavy', 'heavier', 'heaviest'], 1, 'Two boxes: <b>heavier</b>.'),
    T('Menachem took the best pictures.', ['best'], 'Tap the word that compares.', '<b>Best</b> compares all his pictures.')
  ],
  teach: [
    { label: 'adverbs', title: 'How, when, <em>where</em>', text: 'Yaakov cried bitterly.',
      steps: [['<b>Bitterly</b> tells how Yaakov cried.', [1, 2], 'hA'], ['An adverb tells about a verb.', [2], 'hB']],
      end: 'An adverb tells how, when, where or how much. Many end in -ly; fast, soon and here do not.' },
    { label: 'compare two', title: 'Compare <em>two</em>', text: 'Ezra read faster than Dov.',
      steps: [['Two boys: <b>faster</b> than.', [2, 3], 'hA'], ['An -ly word takes more: more slowly.', [], 'hB'], ['Same speed? <b>As fast as</b>: the plain word.', []]],
      end: 'Two: -er or more. Three or more: -est or most. As ... as: the plain word. Never both.' },
    { label: 'special forms', title: 'Special <em>forms</em>', vs: 'Akiva sang more better.', text: 'Akiva sang better.',
      steps: [['Well, <b>better</b>, best.', [2], 'hA'], ['Never more and better together.', [2], 'hB']],
      end: 'Well, better, best. Early, earlier, earliest: change y to i.' }
  ],
  we: [
    P(TELL, S('<b>Soon</b> the brothers came to Egypt.'), ['when', 'how', 'where'], 0, '<b>Soon</b> tells when they came.', { hint: 'How, when, or where?' }),
    P(FIT, '<b>Come as ___ as you can.</b>', EARLY, 0, 'As ... as: the plain word, <b>early</b>.', { hint: 'As ___ as takes the plain word.' }),
    T('The brothers bowed low.', ['low'], TA, '<b>Low</b> tells how they bowed.', { hint: 'Which word tells how?' }),
    W('Who is right?', '<b>Ezra read the pasuk ___ than Dov.</b> Which fits?', ['Avrumi', 'More slowly. Slowly is a long word.'], ['Yehuda', 'Slowlier. Add -er for two.'], 0, 'An -ly word takes more: <b>more slowly</b>.', { c: ['Binyamin', 'Most slowly. He was the slowest.'], pay: 'Avrumi got it!' })
  ],
  levels: ['Level 1: how, when, where', 'Level 2: compare with adverbs', 'Level 3: fix the adverb'],
  L1: [
    P(TELL, S('Yosef\'s brothers sat <b>nearby</b>.'), ['where', 'how', 'when'], 0, '<b>Nearby</b> tells where they sat.'),
    T('Yaakov loved Yosef dearly.', ['dearly'], TA, '<b>Dearly</b> tells how he loved him.'),
    P(TELL, S('<b>Later</b>, Yosef told a second dream.'), ['when', 'where', 'how'], 0, '<b>Later</b> tells when.'),
    F('Tap every adverb.', ['quietly', 'quiet', 'soon', 'kind'], ['quietly', 'soon'], '<b>Quietly</b> tells how; <b>soon</b> tells when. Quiet and kind tell about nouns.'),
    T('Yosef answered Pharaoh wisely.', ['wisely'], TA, '<b>Wisely</b> tells how he answered.'),
    P(TELL, S('The brothers spoke <b>angrily</b>.'), ['how', 'when', 'where'], 0, '<b>Angrily</b> tells how they spoke.'),
    P(TELL, S('The boys learned <b>upstairs</b>.'), ['where', 'when', 'how'], 0, '<b>Upstairs</b> tells where.')
  ],
  L2: [
    P(FIT, '<b>Ezra ran ___ than Dov.</b>', FAST, 1, 'Two boys: <b>faster</b>.'),
    P(FIT, '<b>Of all the boys, Dov ran ___.</b>', FAST, 2, 'Of all: <b>fastest</b>.'),
    P(FIT, '<b>Akiva read the pasuk ___ than Ezra.</b>', SLOW, 1, 'Two boys, an -ly word: <b>more slowly</b>.'),
    P(FIT, '<b>Of all the boys, Yisroel read ___.</b>', SLOW, 2, 'Of all, an -ly word: <b>most slowly</b>.'),
    P(FIT, '<b>Menachem came ___ than Akiva.</b>', EARLY, 1, 'Two boys: change y to i, <b>earlier</b>.'),
    P(FIT, '<b>Akiva sang ___ than last year.</b>', WELL, 1, 'Well, <b>better</b>, best. Two: better.'),
    P(FIT, '<b>Of the three, Ezra worked ___.</b>', HARD, 2, 'Of the three: <b>hardest</b>.')
  ],
  L3: [
    B('The brothers spoke angrily.', FIXD, 'How did they speak? <b>angrily</b>.', ['angry'], { show: S('The brothers spoke angry.') }),
    B('Akiva read faster than before.', FIXD, 'Never both: <b>faster</b>.', ['more'], { show: S('Akiva read more faster than before.') }),
    B('Yosef answered wisely.', FIXD, 'How did he answer? <b>wisely</b>.', ['wise'], { show: S('Yosef answered wise.') }),
    B('Dov sang better than before.', FIXD, 'Well, <b>better</b>, best. Never both.', ['more'], { show: S('Dov sang more better than before.') }),
    B('Menachem came earlier today.', FIXD, 'Change y to i: <b>earlier</b>.', ['more'], { show: S('Menachem came earlyer today.') }),
    B('Ezra read most slowly of all.', FIXD, 'An -ly word takes most: <b>most slowly</b>.', ['more'], { show: S('Ezra read slowliest of all.') })
  ],
  big: { label: 'Fix the parsha corner', pic: '/pics/lang-mech-writing-back.webp', alt: 'A boy with a fountain pen thinks at a table in the shul library',
    lines: ['<b>Akiva\'s parsha corner:</b>', 'Yosef told his dreams open. His brothers spoke angrier than before. Yaakov cried bitter for Yosef. In Egypt, Yosef worked more harder than everyone else.'],
    steps: [
      B('Yosef told his dreams openly.', FIXD, 'How did he tell them? <b>openly</b>.', ['open'], { from: 'Yosef told his dreams open.', to: 'Yosef told his dreams openly.' }),
      B('His brothers spoke more angrily than before.', FIXD, 'An -ly word takes more: <b>more angrily</b>.', ['angrier'], { from: 'His brothers spoke angrier than before.', to: 'His brothers spoke more angrily than before.' }),
      B('Yaakov cried bitterly for Yosef.', FIXD, 'How did he cry? <b>bitterly</b>.', ['bitter'], { from: 'Yaakov cried bitter for Yosef.', to: 'Yaakov cried bitterly for Yosef.' }),
      B('In Egypt, Yosef worked harder than everyone else.', FIXD, 'Never both: <b>harder</b>.', ['more'], { from: 'In Egypt, Yosef worked more harder than everyone else.', to: 'In Egypt, Yosef worked harder than everyone else.' }),
      P('Which word in the corner tells how?', '', ['bitterly', 'Egypt', 'dreams'], 0, '<b>Bitterly</b> tells how Yaakov cried.')
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>Dov sang more louder than before.</b>',
    opts: ['Never both. Use louder.', 'Sang needs a capital letter.', 'Nothing is wrong with it.'], right: 0,
    why: 'Never more and -er together: <b>Dov sang louder than before.</b>', pay: 'Louder!',
    fix: B('Dov sang louder than before.', 'Fix it. Build it.', 'Never both: <b>louder</b>.', ['more']) },
  mixed: [
    P(FIT, '<b>Yosef\'s coat was the ___ of all.</b>', ['colorful', 'more colorful', 'most colorful'], 2, 'Of all, a long word: <b>most colorful</b>.'),
    T('Yosef wore a colorful coat.', ['colorful'], 'Tap the word that tells what kind.', '<b>Colorful</b> tells what kind of coat.'),
    F('Tap every one that is right.', ['an hour', 'a hour', 'a pit', 'an pit'], ['an hour', 'a pit'], '<b>An</b> hour: a vowel sound. <b>A</b> pit: a consonant sound.'),
    P(FIT, '<b>Of all the boys, Akiva sang ___.</b>', WELL, 2, 'Well, better, <b>best</b>. Of all: best.')
  ],
  check: [
    P(TELL, S('The brothers walked <b>slowly</b>.'), ['how', 'when', 'where'], 0, '<b>Slowly</b> tells how they walked.'),
    P(FIT, '<b>Dov ran as ___ as Ezra.</b>', FAST, 0, 'As ... as: the plain word, <b>fast</b>.'),
    T('Yosef spoke kindly to his brothers.', ['kindly'], TA, '<b>Kindly</b> tells how he spoke.'),
    B('The boys learned quietly.', FIXD, 'How did they learn? <b>quietly</b>.', ['quiet'], { show: S('The boys learned quiet.') }),
    P(FIT, '<b>Akiva came the ___ of all.</b>', EARLY, 2, 'Of all: change y to i, <b>earliest</b>.'),
    P(TELL, S('The boys learned <b>downstairs</b>.'), ['where', 'how', 'when'], 0, '<b>Downstairs</b> tells where.'),
    P(FIT, '<b>Read it as ___ as Ezra did.</b>', SLOW, 0, 'As ... as: the plain word, <b>slowly</b>.'),
    W('Who is right?', '<b>Of the two, Ezra worked ___.</b> Which fits?', ['Avrumi', 'Hardest. He worked very hard.'], ['Binyamin', 'Harder. There are two.'], 1, 'Two: <b>harder</b>.', { c: ['Yehuda', 'More harder. It is even more.'] }),
    P(FIT, '<b>Ezra learned ___ than Dov.</b>', HARD, 1, 'Two boys: <b>harder</b>.'),
    P(FIT, '<b>Yisroel sings as ___ as Akiva.</b>', WELL, 0, 'As ... as: the plain word, <b>well</b>.'),
    F('Tap every adverb.', ['soon', 'kindly', 'kind', 'tall'], ['soon', 'kindly'], '<b>Soon</b> tells when; <b>kindly</b> tells how.'),
    P(FIT, '<b>Learn as ___ as you can.</b>', HARD, 0, 'As ... as: the plain word, <b>hard</b>.')
  ],
  done: { say: 'I can use and compare adverbs!', pic: '/pics/lang-mech-writing-back.webp', alt: 'A boy with a fountain pen thinks at a table in the shul library',
    made: 'Akiva\'s parsha corner, fixed', home: 'Write how Yosef spoke to his brothers, with an adverb.' }
});
