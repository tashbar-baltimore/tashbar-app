/* v2/app/grammar/g3-67.js: Grammar Level 3, Lesson 67: Adverbs that tell where and when (GRAM.L03.52).
   SOURCE: skill and order from her Grade 3 grammar book (lessons 88-90; the review lesson goes to the game). Our own sentences.
   The rules taught: some adverbs tell where (here, there, inside, outside, up, away). Some tell when (today, yesterday, tomorrow,
   soon, later, then). Ask "Where?" or "When?" about the action.
   Break-tested: inside, outside, up and away only with no noun right after them (inside the sukkah is a phrase: Lessons 70-71);
   today and tomorrow never as the subject (Today is Sunday); first, next and finally left out (Lesson 72); a when-blank is pinned by
   the verb's time (will: tomorrow, later, soon; a past verb: yesterday, then), and every wrong choice is a time word of the other
   time, so no where-word ever fits a when-blank; no place builds but one pinned by its line (Hop did not go out in the rain).
   Time words move to the front, so every build with one lists that order in alt (MISTAKES 65); the big step fixes with picks.
   Two-right test: each tap has one word of the kind it asks for (a second adverb in the line is another kind: come back later).
   Who's right?: Dovid (we), Naftali (L2), Avi (check).
   Builds on: Level 3, Lesson 66 (adverbs that tell how). Story: the rainy sukkah (g1-sukkah). Seat 3L. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var WW = 'Which word fits?', TWH = 'Tap the word that tells where.', TWN = 'Tap the word that tells when.',
  QWH = 'Which word tells where?', QWN = 'Which word tells when?', WR = 'Which one is written right?', BW = 'Build it. Use the word that tells when.';
var BINS = ['Where', 'When'];
GRU({
  id: 'gr-g3-67', code: 'GRAM.L03.52', shufPicks: true, game: { game: 'switch-yard', skill: 'GRAM.L03.52' },
  alt: { "Abba will come home soon.": ["Soon Abba will come home.", "Abba will soon come home."], "Yesterday it rained hard.": ["It rained hard yesterday."], "Last week we ate in the sukkah.": ["We ate last week in the sukkah.", "We ate in the sukkah last week."],   /* a time word can open the sentence too (MISTAKES 65) */
    'We will eat in the sukkah tomorrow.': ["We will eat tomorrow in the sukkah.", 'Tomorrow we will eat in the sukkah.'],
    'Yesterday we hung the chain.': ['We hung the chain yesterday.'],
    'Shmuli will come back soon.': ["Shmuli will soon come back.", 'Soon Shmuli will come back.'],
    'Abba will light the candles later.': ["Abba will later light the candles.", 'Later Abba will light the candles.'],
    'Zeidy will visit tomorrow.': ['Tomorrow Zeidy will visit.'],
    'We will sing in the sukkah later.': ["In the sukkah we will sing later.", "We will later sing in the sukkah.", "We will sing later in the sukkah.", 'Later we will sing in the sukkah.'],
    'Yesterday Hop hid in a boot.': ["In a boot Hop hid yesterday.", "Hop yesterday hid in a boot.", "Hop hid yesterday in a boot.", 'Hop hid in a boot yesterday.'] },
  notRight: {"It rained hard.": "fix the time word: do not leave it out", "Abba will come soon.": "keep home: fix only the time word", "We ate in the sukkah.": "fix the time word: do not leave it out", "Abba will come home.": "fix the word: do not leave it out"},
  skill: 'I can find adverbs for where and when.',
  builds: 'Level 3, Lesson 66: adverbs that tell how',
  photos: [['/pics/g1-sukkah-p2.webp', 'Shmuli stands on a step stool and hangs the paper chain across the sukkah while Eli holds the other end'], ['/pics/g1-sukkah-p5.webp', 'Shmuli and Eli lean on their hands at the table and look happily out at the rain, while Hop sits in a boot by the door'], ['/pics/g1-sukkah-p7.webp', 'Abba, Shmuli, Eli and Zeidy eat soup in the sukkah with challah, chicken and salads on the table']],
  hook: { label: 'The rainy sukkah', title: 'Where? <em>When?</em>',
    pic: '/pics/g1-sukkah-p3.webp', alt: 'Shmuli, Eli and Abba run through the pouring rain with a box of decorations held over their heads, laughing',
    pair: [{ text: 'The boys ran.' }, { text: 'The boys ran <b>outside</b>.' }], point: 'Outside tells where they ran.',
    lines: ['<b>The boys built a sukkah.</b>', 'Then the rain came.', 'Today: words that tell where and when.'] },
  hookb: P(QWH, S('The boys ran outside.'), ['boys', 'ran', 'outside'], 2, 'Where did they run? <b>Outside</b>.', { pay: 'Outside!' }),
  warm: [
    P('Which word tells how?', S('Eli hung the chain carefully.'), ['hung', 'chain', 'carefully'], 2, 'How did he hang it? <b>Carefully</b>.'),
    P(WW, S('Our sukkah is the ___ of all.'), ['big', 'bigger', 'biggest'], 2, 'Of all: <b>biggest</b>.')
  ],
  teach: [
    { label: 'where', title: 'Some adverbs tell <em>where</em>.', text: 'The boys ran outside.',
      steps: [['<b>Ran</b> is the action.', [2], 'hB'], ['Where did they run? <b>Outside</b>.', [3], 'hD']],
      end: 'Ask: where did it happen?' },
    { label: 'when', title: 'Some adverbs tell <em>when</em>.', text: 'Zeidy came to the sukkah later.',
      steps: [['<b>Came</b> is the action.', [1], 'hB'], ['When did he come? <b>Later</b>.', [5], 'hD']],
      end: 'Ask: when did it happen?' },
    { label: 'where or when', title: 'Ask <em>where</em> or <em>when</em>.', text: 'Today we will eat here.',
      steps: [['<b>Today</b> tells when.', [0], 'hA'], ['<b>Here</b> tells where.', [4], 'hD']],
      end: 'Where: here, outside. When: today, soon.' }
  ],
  we: [
    T('Hop hid inside.', ['inside'], TWH, 'Where did Hop hide? <b>Inside</b>.', { hint: 'Find the action. Then ask where.' }),
    W('Which word tells when? Who\'s right?', S('Abba will come home soon.'), ['Avi', 'Home. It is a place.'], ['Dovid', 'Soon. It tells when.'], 1, 'When will he come? <b>Soon</b>. Home tells where.', { c: ['Chaim', 'Will. It means later.'], hint: 'Ask: when?', pay: 'Dovid got it!' }),
    So('Where or when?', BINS, [['here', 0], ['today', 1], ['outside', 0], ['soon', 1]], 'Where: <b>here, outside</b>. When: <b>today, soon</b>.', { hint: 'Ask: where? or when?' }),
    B('We will eat in the sukkah tomorrow.', BW, 'Will means not yet: <b>tomorrow</b>.', ['yesterday'], { show: S('We will eat in the sukkah ___.'), hint: 'Will means it has not happened yet.' })
  ],
  levels: ['Level 1: find it', 'Level 2: pick the word', 'Level 3: build it'],
  L1: [
    T('The rain will stop soon.', ['soon'], TWN, 'When will it stop? <b>Soon</b>.'),
    P(QWH, S('Shmuli looked up.'), ['Shmuli', 'looked', 'up'], 2, 'Where did he look? <b>Up</b>.'),
    T('Eli waited inside.', ['inside'], TWH, 'Where did he wait? <b>Inside</b>.'),
    So('Where or when?', BINS, [['here', 0], ['there', 0], ['outside', 0], ['today', 1], ['later', 1], ['yesterday', 1]], 'Where: <b>here, there, outside</b>. When: <b>today, later, yesterday</b>.'),
    T('We will eat in the sukkah tomorrow.', ['tomorrow'], TWN, 'When will we eat? <b>Tomorrow</b>.'),
    P(QWN, S('Then the sun came out.'), ['Then', 'sun', 'out'], 0, 'When did it come out? <b>Then</b>. Out tells where.')
  ],
  L2: [
    P(WW, S('___ we hung the paper chain.'), ['Yesterday', 'Tomorrow', 'Next week'], 0, 'Hung already happened: <b>Yesterday</b>.'),
    P(WW, S('We will eat in the sukkah ___.'), ['tomorrow', 'yesterday', 'last night'], 0, 'Will means not yet: <b>tomorrow</b>.'),
    W('Which word tells where? Who\'s right?', S('Hop sat there.'), ['Naftali', 'There. It tells where.'], ['Shmuli', 'Sat. It is the action.'], 0, 'Where did he sit? <b>There</b>.', { c: ['Avi', 'Hop. He is in the sukkah.'], pay: 'Naftali got it!' }),
    P(WW, S('Abba lit the candles ___.'), ['yesterday', 'tomorrow', 'next week'], 0, 'Lit already happened: <b>yesterday</b>.'),
    P(QWH, S('Hop hopped away.'), ['Hop', 'hopped', 'away'], 2, 'Where did he hop? <b>Away</b>.'),
    P('Which word tells how?', S('Eli ran outside quickly.'), ['ran', 'outside', 'quickly'], 2, 'How did he run? <b>Quickly</b>. Outside tells where.')
  ],
  L3: [
    B('Shmuli will come back soon.', BW, 'Will means not yet: <b>soon</b>.', ['yesterday'], { show: S('Shmuli will come back ___.') }),
    B('Abba will light the candles later.', BW, 'Will means not yet: <b>later</b>.', ['yesterday'], { show: S('Abba will light the candles ___.') }),
    B('Hop stayed inside.', 'Hop did not go out in the rain. Build it.', 'Not out in the rain: <b>inside</b>.', ['outside'], { show: S('Where did Hop stay?') }),
    B('Yesterday we hung the chain.', BW, 'Hung already happened: <b>Yesterday</b>.', ['tomorrow'], { show: S('___ we hung the chain.') })
  ],
  big: { label: 'The sukkah note', pic: '/pics/g1-sukkah-p6.webp', alt: 'Shmuli and Eli run out of the house and point up at a rainbow over the sukkah',
    lines: ['<b>Eli wrote about the rain.</b>', 'Five time words do not match. Fix them.'],
    steps: [
      B("Yesterday it rained hard.", "Fix it. Build it.", "Rained already happened: <b>Yesterday</b>.", ["Tomorrow", "will"], {"from": "Tomorrow it rained hard.", "to": "*", "pay": "Fixed!"}),
      T("We will eat yesterday.", ["yesterday"], "Tap the wrong word.", "Will means not yet. Use <b>later</b>.", {"from": "We will eat yesterday.", "to": "We will eat later."}),
      B("Abba will come home soon.", "Fix it. Build it.", "Will means not yet. Use <b>soon</b>.", ["last", "week"], {"from": "Abba will come home last week.", "to": "*"}),
      T("The sun came out tomorrow.", ["tomorrow"], "Tap the wrong word.", "Came already happened: <b>yesterday</b>.", {"from": "The sun came out tomorrow.", "to": "The sun came out yesterday."}),
      B("Last week we ate in the sukkah.", "Fix it. Build it.", "Ate already happened: <b>Last week</b>.", ["Tomorrow"], {"from": "Next week we ate in the sukkah.", "to": "*"})
    ] },
  oops: { who: 'Chaim', say: 'Chaim wrote about the sukkah. What went wrong?', wrote: 'We will eat in the sukkah <b>yesterday</b>.',
    opts: ['Will means later: use tomorrow.', 'Sukkah needs a capital.', 'We should be us.'], right: 0,
    why: 'Will means not yet: <b>We will eat in the sukkah tomorrow.</b>', pay: 'Tomorrow!',
    fix: B('Zeidy will visit tomorrow.', BW, 'Will means not yet: <b>tomorrow</b>.', ['yesterday'], { show: S('Zeidy will visit ___.') }) },
  mixed: [
    P('Which word tells how?', S('Abba carried the pot carefully.'), ['carried', 'pot', 'carefully'], 2, 'How did he carry it? <b>Carefully</b>.'),
    P('Which one is punctuated right?', '', ['We had soup, challah, and salad.', 'We had soup challah and salad.', 'We had, soup, challah and salad.'], 0, 'Commas between the three foods: <b>soup, challah, and salad</b>.'),
    P(WW, S('The rain was ___ than the wind.'), ['cold', 'colder', 'coldest'], 1, 'Than: two things. <b>Colder</b>.'),
    P('Which word is the adjective?', S('Eli hung a green chain.'), ['hung', 'green', 'chain'], 1, 'What kind of chain? <b>Green</b>.')
  ],
  check: [
    T('The boys ran outside.', ['outside'], TWH, 'Where did they run? <b>Outside</b>.'),
    P(WW, S('___ it rained on the sukkah.'), ['Yesterday', 'Tomorrow', 'Next week'], 0, 'Rained already happened: <b>Yesterday</b>.'),
    B('We will sing in the sukkah later.', BW, 'Will means not yet: <b>later</b>.', ['yesterday'], { show: S('We will sing in the sukkah ___.') }),
    P(QWN, S('We will eat soon.'), ['will', 'eat', 'soon'], 2, 'When will we eat? <b>Soon</b>.'),
    W('Which word tells where? Who\'s right?', S('Eli waited here.'), ['Naftali', 'Waited. It is the action.'], ['Avi', 'Here. It tells where.'], 1, 'Where did he wait? <b>Here</b>.', { c: ['Dovid', 'Eli. He is the boy.'] }),
    So('Where, when or how?', ['Where', 'When', 'How'], [['inside', 0], ['outside', 0], ['tomorrow', 1], ['soon', 1], ['slowly', 2], ['neatly', 2]], 'Where: <b>inside, outside</b>. When: <b>tomorrow, soon</b>. How: <b>slowly, neatly</b>.'),
    P(QWH, S('Shmuli stood there.'), ['Shmuli', 'stood', 'there'], 2, 'Where did he stand? <b>There</b>.'),
    T('Abba will come back later.', ['later'], TWN, 'When will he come? <b>Later</b>. Back tells where.'),
    B('Yesterday Hop hid in a boot.', BW, 'Hid already happened: <b>Yesterday</b>.', ['tomorrow'], { show: S('___ Hop hid in a boot.') }),
    P(WW, S('Shmuli came back ___.'), ['tomorrow', 'yesterday', 'next week'], 1, 'Came already happened: <b>yesterday</b>.'),
    P('Which word tells how?', S('Hop hopped away quickly.'), ['away', 'quickly', 'Hop'], 1, 'How did he hop? <b>Quickly</b>. Away tells where.'),
    T('Eli stayed inside.', ['inside'], TWH, 'Where did he stay? <b>Inside</b>.')
  ],
  done: { say: 'I can find adverbs for where and when!', pic: '/pics/g1-sukkah-p7.webp', alt: 'Abba, Shmuli, Eli and Zeidy eat soup in the sukkah with challah, chicken and salads on the table',
    made: 'The sukkah note', home: 'At home, tell when you will do your homework: later, soon, today.' }
});
