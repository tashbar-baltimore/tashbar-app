/* v2/app/grammar/g3-65.js: Grammar Level 3, Lesson 65: Comparing with spelling changes (GRAM.L03.50).
   SOURCE: skill and order from her Grade 3 grammar book (lessons 85-86; 86, the review, goes to the game). Our own sentences.
   The rules taught (three ways the word changes before -er and -est):
   (1) one vowel, then one last consonant: double it (big, bigger, biggest; hot, sad, wet, thin);
   (2) ends in e: just add -r or -st (nice, nicer, nicest; wide, cute, large, safe);
   (3) ends in consonant + y: change y to i (funny, funnier, funniest; happy, tiny, busy).
   Break-tested: words that end in w, x or y after a vowel (new, few, grey) never come; two-vowel words (cool, loud) that do not double
   are Lesson 64, not here; more/most is Lesson 69.
   Two-right test: "Which one is spelled right?" only where every other choice is misspelled (MISTAKES 69); where a real word is a
   wrong choice (happier in an -est blank, biggest with than) the ask is "Which word fits?"; every blank is pinned by than or by
   the ... of all / in town / of the week.
   Who's right?: Yehuda (we), Binyamin (L2), Naftali (check).
   Builds on: Level 3, Lesson 64 (adjectives that compare). Story: Hop in the bakery (g1-hop). Seat 3L. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var WW = 'Which word fits?', SR = 'Which one is spelled right?', TC = 'Tap every adjective that compares.', FB = 'Fix it. Build it.', CF = 'Which word did it come from?';
var RT = 'Which word fits? Who\'s right?', RS = 'Which one is spelled right? Who\'s right?';
var BINS = ['double the last letter', 'ends in e', 'y to i'];
GRU({
  id: 'gr-g3-65', code: 'GRAM.L03.50', shufPicks: true, game: { game: 'switch-yard', skill: 'GRAM.L03.50' },
  alt: {   /* two nouns around than swap and stay right (MISTAKES 65) */
    'This loaf is bigger than that one.': ['That one is bigger than this loaf.'], 'The mat is wetter than the floor.': ['The floor is wetter than the mat.'],
    'My roll is bigger than yours.': ['Yours is bigger than my roll.'], 'Abba is busier than Shmuli.': ['Shmuli is busier than Abba.'],
    'The oven is hotter than the room.': ['The room is hotter than the oven.'],
    'Shmuli is happier now.': ['Shmuli is now happier.'], 'Then I was the happiest boy!': ['I was the happiest boy then!'] },
  skill: 'I can spell words that compare.',
  builds: 'Level 3, Lesson 64: adjectives that compare',
  photos: [['/pics/g1-hop-p2.webp', 'Shmuli laughs while Hop the bunny bounces in three joyful hops across the bakery floor'], ['/pics/g1-hop-p4.webp', 'Shmuli peeks into a big paper bag of flour while Abba searches his coat pocket'], ['/pics/g1-hop-p6.webp', 'Shmuli lifts the cover of a pan of golden rolls while Abba\'s hat jumps off his head']],
  hook: { label: 'The bakery bunny', title: '<em>Big</em>, <em>bigger</em>, <em>biggest</em>',
    pic: '/pics/g1-hop-p1.webp', alt: 'Shmuli sits on a flour sack in the bakery, hugging Hop the bunny and smiling',
    pair: [{ text: 'a big loaf' }, { text: 'a <b>bigger</b> loaf' }], point: 'Big doubles its g: bigger.',
    lines: ['<b>Hop hid in Abba\'s bakery.</b>', 'Where did he go?', 'Today: words that change to compare.'] },
  hookb: P(SR, S('This loaf is ___ than that one.'), ['biger', 'bigger', 'bigeer'], 1, 'Double the g: <b>bigger</b>.', { pay: 'Bigger!' }),
  warm: [
    P(WW, S('Hop is ___ than Pita.'), ['small', 'smaller', 'smallest'], 1, 'Than: <b>smaller</b>.'),
    P('Which one is punctuated right?', '', ['On June 2, 2026, we baked challah.', 'On June 2, 2026 we baked challah.', 'On June, 2 2026, we baked challah.'], 0, 'Words after the year: <b>On June 2, 2026, we</b>.')
  ],
  teach: [
    { label: 'double it', title: '<em>Big</em>: double the g.', text: 'The loaf is bigger than the roll.',
      steps: [['<b>Big</b>: one vowel, then one g.', [3], 'hA'], ['Double the g, add er: <b>bigger</b>.', [3], 'hD']],
      end: 'Big, hot, sad, wet, thin: double the last letter.' },
    { label: 'ends in e', title: 'Ends in <em>e</em>? Add just r or st.', text: 'This roll is nicer than that one.',
      steps: [['<b>Nice</b> ends in e.', [3], 'hA'], ['Add r: <b>nicer</b>. Add st: nicest.', [3], 'hD']],
      end: 'Nice, wide, cute, large: no extra e.' },
    { label: 'y to i', title: '<em>Funny</em>: change y to <em>i</em>.', text: 'Hop is the funniest bunny of all.',
      steps: [['<b>Funny</b> ends in y.', [3], 'hA'], ['Change y to i, add est: <b>funniest</b>.', [3], 'hD']],
      end: 'Funny, happy, tiny, busy: y turns to i.' }
  ],
  we: [
    P(SR, S('The oven is ___ than the stove.'), ['hoter', 'hotter', 'hottter'], 1, 'Double the t: <b>hotter</b>.', { hint: 'Hot: one vowel, then t.' }),
    W(RS, S('Hop is the ___ bunny of all.'), ['Yehuda', 'Cutest. Cute ends in e: add st.'], ['Chaim', 'Cuteest. Add est to cute.'], 0, 'Cute ends in e: <b>cutest</b>.', { c: ['Binyamin', 'Cuttest. Double the t.'], hint: 'Cute ends in e.', pay: 'Yehuda got it!' }),
    So('How does it change?', BINS, [['big', 0], ['hot', 0], ['nice', 1], ['wide', 1], ['happy', 2], ['tiny', 2]], 'Double: <b>big, hot</b>. Ends in e: <b>nice, wide</b>. Y to i: <b>happy, tiny</b>.', { hint: 'Look at the last letter.' }),
    B('Abba is busier than Shmuli.', FB, 'Busy: y to i. <b>Abba is busier than Shmuli.</b>', ['busyer'], { show: fixit('Abba is busyer than Shmuli.'), hint: 'Busy ends in y.' })
  ],
  levels: ['Level 1: find it', 'Level 2: pick the word', 'Level 3: fix it'],
  L1: [
    T('The tiny bunny was happier than Abba.', ['happier'], TC, 'Than: <b>happier</b>. Tiny does not compare.'),
    P(CF, S('funnier'), ['funny', 'funn', 'funni'], 0, 'Change i back to y: <b>funny</b>.'),
    T('This loaf is the hottest of all.', ['hottest'], TC, 'Of all: <b>hottest</b>.'),
    P(CF, S('nicest'), ['nic', 'nice', 'nices'], 1, 'Put the e back: <b>nice</b>.'),
    T('Shmuli was sadder than Dov.', ['sadder'], TC, 'Than: <b>sadder</b>.'),
    P(CF, S('thinner'), ['thinn', 'thine', 'thin'], 2, 'Take off one n and er: <b>thin</b>.')
  ],
  L2: [
    P(SR, S('Hop is ___ than a cat.'), ['tinyer', 'tinier', 'tinnier'], 1, 'Tiny: y to i. <b>Tinier</b>.'),
    P(SR, S('This is the ___ cake of all.'), ['largest', 'largeest', 'larggest'], 0, 'Large ends in e: <b>largest</b>.'),
    W(RT, S('Abba\'s hat was ___ than Dov\'s.'), ['Avi', 'Biger. One g is enough.'], ['Binyamin', 'Bigger. Double the g, add er.'], 1, 'Than, and double the g: <b>bigger</b>.', { c: ['Avrumi', 'Biggest. It is very big.'], pay: 'Binyamin got it!' }),
    P(WW, S('Shmuli was the ___ boy in the bakery.'), ['happyest', 'happiest', 'happier'], 1, 'The ... in the bakery: <b>happiest</b>.'),
    P(SR, S('The new pan is ___ than the old one.'), ['wider', 'widder', 'wideer'], 0, 'Wide ends in e: <b>wider</b>.'),
    P(WW, S('Today the bakery is ___ than ever.'), ['busier', 'busiest', 'busyer'], 0, 'Than, and y to i: <b>busier</b>.')
  ],
  L3: [
    B('The oven is hotter than the room.', FB, 'Double the t: <b>The oven is hotter than the room.</b>', ['hoter'], { show: fixit('The oven is hoter than the room.') }),
    B('Hop is the funniest bunny.', FB, 'Y to i: <b>Hop is the funniest bunny.</b>', ['funnyest'], { show: fixit('Hop is the funnyest bunny.') }),
    B('This loaf is bigger than that one.', FB, 'Double the g: <b>This loaf is bigger than that one.</b>', ['biger'], { show: fixit('This loaf is biger than that one.') }),
    B('Abba made the nicest rolls.', FB, 'Nice ends in e: <b>Abba made the nicest rolls.</b>', ['niceest'], { show: fixit('Abba made the niceest rolls.') }),
    B('Dov was happier than before.', FB, 'Y to i: <b>Dov was happier than before.</b>', ['happyer'], { show: fixit('Dov was happyer than before.') }),
    B('The mat is wetter than the floor.', FB, 'Double the t: <b>The mat is wetter than the floor.</b>', ['weter'], { show: fixit('The mat is weter than the floor.') })
  ],
  big: { label: 'The bakery note', pic: '/pics/g1-hop-p8.webp', alt: 'Abba holds his hat upside down with Hop the bunny inside it while Shmuli and Dov laugh',
    lines: ['<b>Shmuli wrote about Hop.</b>', 'Five words are spelled wrong. Fix them.'],
    steps: [
      B('Hop is tinier than a loaf.', 'Fix the first sentence.', 'Y to i: <b>Hop is tinier than a loaf.</b>', ['tinyer'], { from: 'Hop is tinyer than a loaf.', to: 'Hop is tinier than a loaf.' }),
      B('He hid in the biggest bag.', 'Fix the next one.', 'Double the g: <b>He hid in the biggest bag.</b>', ['bigest'], { from: 'He hid in the bigest bag.', to: 'He hid in the biggest bag.' }),
      B('The oven was hotter than ever.', 'Fix the next one.', 'Double the t: <b>The oven was hotter than ever.</b>', ['hoter'], { from: 'The oven was hoter than ever.', to: 'The oven was hotter than ever.' }),
      B('Abba looked sadder than me.', 'Fix the next one.', 'Double the d: <b>Abba looked sadder than me.</b>', ['sader'], { from: 'Abba looked sader than me.', to: 'Abba looked sadder than me.' }),
      B('Then I was the happiest boy!', 'Fix the last one.', 'Y to i: <b>Then I was the happiest boy!</b>', ['happyest'], { from: 'Then I was the happyest boy!', to: 'Then I was the happiest boy!' })
    ] },
  oops: { who: 'Dovid', say: 'Dovid compared two rolls. What went wrong?', wrote: 'My roll is <b>biger</b> than yours.',
    opts: ['Big doubles its g: bigger.', 'Roll needs a capital.', 'Use biggest.'], right: 0,
    why: 'One vowel, then g: <b>My roll is bigger than yours.</b>', pay: 'Bigger!',
    fix: B('My roll is bigger than yours.', FB, 'Double the g: <b>My roll is bigger than yours.</b>', ['biger'], { show: fixit('My roll is biger than yours.') }) },
  mixed: [
    P(WW, S('Pita is ___ than Hop.'), ['slow', 'slower', 'slowest'], 1, 'Than: <b>slower</b>.'),
    P(WW, S('Abba baked ___ huge loaf.'), ['a', 'an', 'two'], 0, 'Huge starts with h: <b>a</b> huge loaf.'),
    P('Which one is punctuated right?', '', ['Abba mixed, rolled, and baked the dough.', 'Abba mixed rolled and baked the dough.', 'Abba, mixed rolled and baked the dough.'], 0, 'Three actions: <b>mixed, rolled, and baked</b>.'),
    P('Which word tells what kind?', S('Dov ate a warm roll.'), ['ate', 'warm', 'roll'], 1, 'What kind of roll? <b>Warm</b>.')
  ],
  check: [
    T('This pan is thinner than that one.', ['thinner'], TC, 'Than: <b>thinner</b>.'),
    P(SR, S('Hop is the ___ of all.'), ['cutest', 'cuteest', 'cuttest'], 0, 'Cute ends in e: <b>cutest</b>.'),
    B('Shmuli is happier now.', FB, 'Y to i: <b>Shmuli is happier now.</b>', ['happyer'], { show: fixit('Shmuli is happyer now.') }),
    P(CF, S('wettest'), ['wett', 'wet', 'wete'], 1, 'Take off one t and est: <b>wet</b>.'),
    W(RS, S('The roll is ___ than the bun.'), ['Chaim', 'Largeer. Add er.'], ['Avi', 'Larrger. Double the r.'], 2, 'Large ends in e: <b>larger</b>.', { c: ['Naftali', 'Larger. Large ends in e: add r.'] }),
    So('How does it change?', BINS, [['sad', 0], ['wet', 0], ['safe', 1], ['cute', 1], ['busy', 2], ['funny', 2]], 'Double: <b>sad, wet</b>. Ends in e: <b>safe, cute</b>. Y to i: <b>busy, funny</b>.'),
    P(WW, S('That was the ___ day of the week.'), ['busiest', 'busier', 'busyest'], 0, 'Of the week, and y to i: <b>busiest</b>.'),
    T('Hop is the tiniest bunny of all.', ['tiniest'], TC, 'Of all: <b>tiniest</b>.'),
    B('The new oven is bigger.', FB, 'Double the g: <b>The new oven is bigger.</b>', ['biger'], { show: fixit('The new oven is biger.') }),
    P(SR, S('Dov\'s hat is ___ than mine.'), ['nicer', 'niceer', 'nicher'], 0, 'Nice ends in e: <b>nicer</b>.'),
    T('Abba was busier than ever.', ['busier'], TC, 'Than: <b>busier</b>.'),
    P(WW, S('It is the ___ oven in town.'), ['hottest', 'hotter', 'hotest'], 0, 'The ... in town, and double the t: <b>hottest</b>.')
  ],
  done: { say: 'I can spell words that compare!', pic: '/pics/g1-hop-cover.webp', alt: 'Shmuli laughs as he holds up Hop the bunny in the bakery, with trays of challah behind them',
    made: 'The bakery note', home: 'Say big, bigger, biggest about things at home.' }
});
