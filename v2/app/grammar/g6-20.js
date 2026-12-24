/* v2/app/grammar/g6-20.js: Grammar Level 6, Lesson 20: Comparing adjectives (GRAM.L06.20). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule). Story: The Winter Newsletter
   (the snow day).
   The rules taught, each checked against words that could break it:
   - Two things: -er or more. Three or more: -est or most. As ... as: no -er, no -est.
   - Short words add -er, -est (tall, warm, big: double the g); y changes to i (happy, happier); most long words take more, most
     (careful, comfortable). Never both (more taller).
   - Special forms: good, better, best; bad, worse, worst.
   - Breakers: two-beat words that go both ways (quieter / more quiet; simpler / more simple): never used; far (farther/further):
     never; 'the tallest of the two' (books say taller): taught as the mistake; a blank where the plain word also fits (the warm
     coat on the rack): every blank is pinned by than, of all, of the three, or as ... as.
   TWO-RIGHT TEST: every blank checked with each choice; each choice set is one word's three forms, and each form is right somewhere
   (MISTAKES 47); every build checked for another order (no build has two names that could swap).
   Who's right?: Binyamin right in Together, Yehuda in the check.
   Builds on: Level 6, Lesson 19 (adjectives and articles). Engine: gr-unit.js (C.per 5). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var FIT = 'Which word fits?';
var FIXJ = 'Fix the adjective. Build it.';
var CMP = 'Tap the word that compares.';
var WARM = ['warm', 'warmer', 'warmest'], HEAVY = ['heavy', 'heavier', 'heaviest'], GOOD = ['good', 'better', 'best'],
  CARE = ['careful', 'more careful', 'most careful'], BIG = ['big', 'bigger', 'biggest'], BAD = ['bad', 'worse', 'worst'];
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-20', code: 'GRAM.L06.20', per: 5,
  skill: 'I can compare with adjectives.',
  builds: 'Level 6, Lesson 19: adjectives and articles',
  game: { game: 'switch-yard', skill: 'GRAM.L06.20' },
  photos: [['/pics/core-c45-p-snow.webp', 'A quiet snowy street of rowhouses while a father shovels'], ['/pics/lang-mech7-coat-rack.webp', 'A boy holds up a warm coat from the rack']],
  hook: { label: 'Taller or tallest', title: 'Taller or <em>tallest</em>?',
    pic: '/pics/core-c45-p-snow.webp', alt: 'A quiet snowy street of rowhouses while a father shovels',
    pair: [{ text: 'Of the two boys, Akiva is <b>tallest</b>.' }, { text: 'Of the two boys, Akiva is <b>taller</b>.' }],
    point: 'Two boys: <b>taller</b>. Tallest is for three or more.',
    lines: ['Of the two boys, Akiva is tallest.', 'Of the two boys, Akiva is taller.'] },
  hookb: P(FIT, '<b>Ezra\'s coat is ___ than mine.</b>', WARM, 1, 'Two coats, and than: <b>warmer</b>.', { pay: 'Warmer!' }),
  warm: [
    P('What does the bold word tell?', S('We made <b>two</b> snowmen.'), ['how many', 'what kind', 'which one'], 0, '<b>Two</b> tells how many.'),
    F('Tap every one that is right.', ['an igloo', 'a igloo', 'a sled', 'an sled'], ['an igloo', 'a sled'], '<b>An</b> igloo: a vowel sound. <b>A</b> sled: a consonant sound.')
  ],
  teach: [
    { label: 'two things', title: 'Compare <em>two</em>', text: 'Akiva is taller than Ezra.',
      steps: [['Two boys.', [0, 4], 'hA'], ['<b>Taller</b> than: two things take -er.', [2, 3], 'hB'],
        ['Same size? Use <b>as tall as</b>: the plain word, no -er.', [], 'hB']],   /* REV-GR6A 2026-12-22: as ... as was asked in 7 items and never taught */
      end: 'Two things: -er or more. Three or more: -est or most. As ... as: the plain word.' },
    { label: 'three or more', title: 'Three or <em>more</em>', text: 'Dov is the tallest of all.',
      steps: [['Of all: three or more.', [4, 5], 'hA'], ['So: <b>tallest</b>.', [3], 'hB']],
      end: 'Most long words take more and most: more careful, most careful. Never both.' },
    { label: 'special forms', title: 'Special <em>forms</em>', vs: 'This is the goodest cocoa.', text: 'This is the best cocoa.',
      steps: [['Good, better, <b>best</b>.', [3], 'hA'], ['Bad, worse, worst.', [], 'hB']],
      end: 'Good, better, best. Bad, worse, worst. Happy, happier: change y to i. Big, bigger: double the g.' }   /* REV-GR6A: double the g was asked and never taught */
  ],
  we: [
    P(FIT, '<b>My coat is as ___ as yours.</b>', WARM, 0, 'As ... as: no -er. <b>warm</b>.', { hint: 'As ___ as takes the plain word.' }),
    P(FIT, '<b>This box is ___ than that one.</b>', HEAVY, 1, 'Two boxes: change y to i, <b>heavier</b>.', { hint: 'Two boxes.' }),
    F('Tap every one that is right.', ['more careful', 'more taller', 'happier', 'most happiest'], ['more careful', 'happier'], 'Never both. <b>More careful</b> and <b>happier</b> are right.', { hint: 'Never more and -er together.' }),
    W('Who is right?', '<b>Of the two coats, this one is ___.</b> Which fits?', ['Binyamin', 'Warmer. There are two coats.'], ['Avrumi', 'Warmest. It is the most warm.'], 0, 'Two coats: <b>warmer</b>.', { c: ['Yehuda', 'More warmer. It is very warm.'], pay: 'Binyamin got it!' })
  ],
  levels: ['Level 1: two, or three and more', 'Level 2: special forms', 'Level 3: fix the adjective'],
  L1: [
    P(FIT, '<b>This is the ___ box of the three.</b>', HEAVY, 2, 'Three boxes: <b>heaviest</b>.'),
    P(FIT, '<b>Ezra is ___ than Dov.</b>', CARE, 1, 'Two boys, a long word: <b>more careful</b>.'),
    T('Dov is the fastest boy in class.', ['fastest'], CMP, '<b>Fastest</b> compares him to the whole class.'),
    P(FIT, '<b>Our snowman is ___ than theirs.</b>', BIG, 1, 'Two snowmen: double the g, <b>bigger</b>.'),
    P(FIT, '<b>This is the ___ coat of all.</b>', WARM, 2, 'Of all: <b>warmest</b>.'),
    P(FIT, '<b>Yisroel is the ___ of all the boys.</b>', CARE, 2, 'Of all, a long word: <b>most careful</b>.'),
    P(FIT, '<b>The box of books is ___ than the box of hats.</b>', HEAVY, 1, 'Two boxes: <b>heavier</b>.')
  ],
  L2: [
    P(FIT, '<b>Akiva\'s latkes are ___ than mine.</b>', GOOD, 1, 'Good, <b>better</b>, best. Two: better.'),
    P(FIT, '<b>These are the ___ latkes of all.</b>', GOOD, 2, 'Good, better, <b>best</b>. Of all: best.'),
    P(FIT, '<b>The storm today is ___ than yesterday\'s.</b>', BAD, 1, 'Bad, <b>worse</b>, worst. Two: worse.'),
    P(FIT, '<b>It was the ___ storm of the year.</b>', BAD, 2, 'Bad, worse, <b>worst</b>. Of the year: worst.'),
    T('This cocoa is better than mine.', ['better'], CMP, '<b>Better</b> compares two cups of cocoa.'),
    P(FIT, '<b>This box is as ___ as that one.</b>', HEAVY, 0, 'As ... as: the plain word, <b>heavy</b>.'),
    P(FIT, '<b>It is the ___ snowman of all.</b>', BIG, 2, 'Of all: double the g, <b>biggest</b>.')
  ],
  L3: [
    B('Akiva is taller than his brother.', FIXJ, 'Never more and -er together: <b>taller</b>.', ['more'], { show: S('Akiva is more taller than his brother.') }),
    B('Dov\'s cold is worse than mine.', FIXJ, 'Bad, <b>worse</b>, worst.', ['more'], { show: S('Dov\'s cold is more bad than mine.') }),
    B('Ezra is the happiest boy here.', FIXJ, 'Change y to i: <b>happiest</b>.', ['most'], { show: S('Ezra is the happyest boy here.') }),
    B('This coat is more comfortable than mine.', FIXJ, 'A long word: <b>more comfortable</b>.', ['most'], { show: S('This coat is comfortabler than mine.') }),
    B('Our snowman is bigger than theirs.', FIXJ, 'Big: double the g, <b>bigger</b>.', ['more'], { show: S('Our snowman is biger than theirs.') }),
    B('That was the worst storm.', FIXJ, 'Bad, worse, <b>worst</b>.', ['most'], { show: S('That was the baddest storm.') })
  ],
  big: { label: 'Fix the snow day report', pic: '/pics/core-c45-p-snow.webp', alt: 'A quiet snowy street of rowhouses while a father shovels',
    lines: ['<b>Yisroel\'s snow day report:</b>', 'Today was more colder than yesterday. Our snowman is biger than ever. Ezra was the most happiest boy on the block. It was the goodest day of the winter.'],
    steps: [
      B('Today was colder than yesterday.', FIXJ, 'Never both: <b>colder</b>.', ['more'], { from: 'Today was more colder than yesterday.', to: 'Today was colder than yesterday.' }),
      B('Our snowman is bigger than ever.', FIXJ, 'Big: double the g, <b>bigger</b>.', ['more'], { from: 'Our snowman is biger than ever.', to: 'Our snowman is bigger than ever.' }),
      B('Ezra was the happiest boy on the block.', FIXJ, 'Never both: <b>happiest</b>.', ['most'], { from: 'Ezra was the most happiest boy on the block.', to: 'Ezra was the happiest boy on the block.' }),
      B('It was the best day of the winter.', FIXJ, 'Good, better, <b>best</b>.', ['better'], { from: 'It was the goodest day of the winter.', to: 'It was the best day of the winter.' }),
      P('Which word in the report compares two?', '', ['colder', 'happiest', 'best'], 0, '<b>Colder</b> compares today and yesterday.')
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>Ezra is the tallest of the two boys.</b>',
    opts: ['Two boys: use taller.', 'Boys needs a capital letter.', 'Nothing is wrong with it.'], right: 0,
    why: 'Two boys: <b>Ezra is the taller of the two boys.</b>', pay: 'Taller!',
    fix: B('Ezra is the taller of the two boys.', 'Fix it. Build it.', 'Two boys: <b>taller</b>.', ['tallest']) },
  mixed: [
    T('Zeidy sent a warm letter.', ['warm'], 'Tap the word that tells what kind.', '<b>Warm</b> tells what kind of letter.'),
    F('Tap every one that is right.', ['an hour', 'a hour', 'a box', 'an box'], ['an hour', 'a box'], '<b>An</b> hour: a vowel sound. <b>A</b> box: a consonant sound.'),
    T('Who shoveled the steps?', ['Who'], 'Tap the interrogative pronoun.', '<b>Who</b> asks for the doer.'),
    P(FIT, '<b>Bubby\'s cocoa is ___ than mine.</b>', GOOD, 1, 'Two cups, and than: <b>better</b>.')
  ],
  check: [
    P(FIT, '<b>This hat is ___ than that one.</b>', WARM, 1, 'Two hats: <b>warmer</b>.'),
    P(FIT, '<b>Your latkes are as ___ as his.</b>', GOOD, 0, 'As ... as: the plain word, <b>good</b>.'),
    P(FIT, '<b>Be as ___ as Ezra.</b>', CARE, 0, 'As ... as: the plain word, <b>careful</b>.'),
    B('This box is heavier than mine.', FIXJ, 'Change y to i: <b>heavier</b>.', ['more'], { show: S('This box is heavyer than mine.') }),
    P(FIT, '<b>It is not as ___ as last week.</b>', BAD, 0, 'As ... as: the plain word, <b>bad</b>.'),
    P(FIT, '<b>Which is the ___ of the three boxes?</b>', HEAVY, 2, 'Three boxes: <b>heaviest</b>.'),
    P(FIT, '<b>Ours is as ___ as theirs.</b>', BIG, 0, 'As ... as: the plain word, <b>big</b>.'),
    W('Who is right?', '<b>Who is ___, Akiva or Dov?</b> Which fits?', ['Avrumi', 'Tallest. One of them is very tall.'], ['Yehuda', 'Taller. There are two boys.'], 1, 'Two boys: <b>taller</b>.', { c: ['Binyamin', 'More taller. It makes it stronger.'] }),
    P(FIT, '<b>That was the ___ cold I ever had.</b>', BAD, 2, 'Bad, worse, <b>worst</b>.'),
    T('Menachem took the best pictures.', ['best'], CMP, '<b>Best</b> compares all his pictures.'),
    B('Akiva is busier than ever.', FIXJ, 'Change y to i: <b>busier</b>.', ['more'], { show: S('Akiva is busyer than ever.') }),
    P(FIT, '<b>He is the ___ boy of all.</b>', CARE, 2, 'Of all, a long word: <b>most careful</b>.')
  ],
  done: { say: 'I can compare with adjectives!', pic: '/pics/core-c45-p-snow.webp', alt: 'A quiet snowy street of rowhouses while a father shovels',
    made: 'Yisroel\'s snow day report, fixed', home: 'Compare two coats and three hats in sentences.' }
});
