/* v2/app/grammar/g2-25.js: Grammar Level 2, Lesson 25: Contractions with pronouns, I'm, he's, we're (GRAM.L02.24).
   SOURCE: skill and order from her grammar books (Grade 2 map row 24). Our own sentences (her rule).
   The rule taught: join a pronoun and am, is or are. The mark takes the place of the letter left out:
   I am, I'm (a goes); he is, he's (i goes); we are, we're (a goes). Were, with no mark, is another word (before).
   Checked against breaking words: he's can also mean he has (he's got): only he is is used, and every he's is followed by
   a place, a feeling or -ing; they're, you're and it's are not in the map row and are left out (their/there and its come in Level 4).
   Two-right test: no open blank offers I'm / he's / we're (all three fit "___ in the bakery"): each ask shows the long way,
   or the time word decides we're or were; "were" is never a wrong card in a spelled-right task, since it is a real word (MISTAKES 69).
   Builds on: Lesson 21, contractions with not. Engine: gr-unit.js. Story: Hop in Abba's hat (g1-hop). Shmuli tells parts. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var WW = ['we\'re', 'were'];
var SHORT = 'Build it the short way.';
var RIGHT = 'Which one is right?';
GRU({
  /* CHECK2 (docs/v2-all/program/tworight.js, 2026-12-18): other right orders the tiles make */
  alt2: {"Now I'm happy.":["I'm happy now."]},
  id: 'gr-g2-25', code: 'GRAM.L02.24',
  skill: 'I can write I\'m, he\'s and we\'re.',
  builds: 'Lesson 21: contractions with not',
  photos: [['/pics/g1-hop-p1.webp', 'Shmuli hugs Hop in the bakery'], ['/pics/g1-hop-p4.webp', 'Abba looks in his coat pocket'], ['/pics/g1-hop-p8.webp', 'Abba holds his hat with Hop inside while the boys laugh']],
  hook: { label: 'In the bakery', title: 'I am, or I\'m?',
    pic: '/pics/g1-hop-p1.webp', alt: 'Shmuli sits on a flour sack in the bakery, hugging Hop the bunny and smiling',
    pair: [{ text: '<b>I am</b> in the bakery.' }, { text: '<b>I\'m</b> in the bakery.' }], point: 'I\'m means I am. The apostrophe takes the place of the a.',
    lines: ['<b>I am in the bakery.</b>', '<b>I\'m in the bakery.</b>', 'Today: I\'m, he\'s, we\'re.'] },
  hookb: P('Which short word means the same?', S('I am in the bakery.'), ['he\'s', 'I\'m', 'we\'re'], 1, '<b>I\'m</b> is I + am.', { pay: 'I\'m is I am!' }),
  warm: [
    P('Which word means do not?', S('We do not see the hat.'), ['didn\'t', 'doesn\'t', 'don\'t'], 2, 'Do not: <b>don\'t</b>.'),
    P('What can take the place of the bold?', S('<b>Abba</b> looks for the hat.'), ['It', 'He', 'They'], 1, 'One man: <b>he</b>.')
  ],
  teach: [
    { label: 'I\'m', title: 'I am: <em>I\'m</em>.', text: 'I\'m in the bakery.',
      steps: [['Two words, <b>I</b> and <b>am</b>, join into one.', [0], 'hA'], ['The <b>a</b> goes out. The apostrophe goes in: <b>I\'m</b>.', [0], 'hD']],
      end: 'I\'m means I am.' },
    { label: 'he\'s', title: 'He is: <em>he\'s</em>.', text: 'Abba is sad. He\'s looking for his hat.',
      steps: [['He is: <b>he\'s</b>.', [4], 'hA'], ['The <b>i</b> goes out. The apostrophe goes in.', [4], 'hD']],
      end: 'He\'s means he is.' },
    { label: 'we\'re', title: 'We are: <em>we\'re</em>.', text: 'We\'re in the bakery.',
      steps: [['We are: <b>we\'re</b>.', [0], 'hA'], ['The <b>a</b> goes out. The apostrophe goes in.', [0], 'hD']],
      end: 'We\'re means we are.' },
    { label: 'we\'re or were', title: '<em>We\'re</em> is not were.', text: 'We\'re happy now. Last night we were sad.',
      steps: [['<b>We\'re</b> means we are.', [0], 'hA'], ['<b>Were</b> has no apostrophe. It is a word for before.', [7], 'hB']],
      end: 'No apostrophe? Then it is were, not we\'re.' }
  ],
  we: [
    F('Tap every word that is spelled right.', ['I\'m', 'Im', 'he\'s', 'hes', 'we\'re', 'wer\'e'], ['I\'m', 'he\'s', 'we\'re'], 'The apostrophe goes where the letter went out: <b>I\'m, he\'s, we\'re</b>.', { hint: 'Which letter went out?' }),
    P('Which short word means the same?', S('He is in the bakery.'), ['I\'m', 'he\'s', 'we\'re'], 1, 'He is: <b>he\'s</b>.', { hint: 'Find he in the word.' }),
    B('We\'re in the bakery.', SHORT, 'We are: <b>we\'re</b>.', ['were'], { show: S('We are in the bakery.'), hint: 'Which one has the apostrophe?' }),
    W('Who\'s right?', 'Say it short: I am sad.', ['Chaim', 'Im sad.'], ['Avi', 'I\'m sad.'], 1, 'I am: <b>I\'m</b>, with the apostrophe.', { c: ['Dovid', 'I\'am sad.'], hint: 'Which letter goes out?', pay: 'Avi got it!' })
  ],
  levels: ['Level 1: which words?', 'Level 2: pick the right one', 'Level 3: build and spell it'],
  L1: [
    P('Which short word means the same?', S('We are in the bakery.'), ['were', 'we\'re', 'he\'s'], 1, 'We are: <b>we\'re</b>. Were has no apostrophe: it is for before.'),
    F('Tap every word that is spelled right.', ['he\'s', 'he\'is', 'I\'m', 'I\'am', 'we\'re', 'w\'ere'], ['he\'s', 'I\'m', 'we\'re'], 'One letter goes out: <b>he\'s, I\'m, we\'re</b>.'),
    P('Which short word means the same?', S('I am looking for the hat.'), ['he\'s', 'we\'re', 'I\'m'], 2, 'I am: <b>I\'m</b>.'),
    So('We\'re or were? Sort.', WW, [['___ in the bakery now.', 0], ['Yesterday we ___ sad.', 1], ['Now ___ happy!', 0], ['Last night the rolls ___ hot.', 1]], 'Now, we are: <b>we\'re</b>. Before: <b>were</b>.'),
    P('What does he\'s mean here?', S('He\'s in the bakery.'), ['he is', 'I am', 'we are'], 0, '<b>He\'s</b> is he + is.'),
    F('Tap every one that is right.', ['I\'m sad', 'I\'am sad', 'He\'s sad', 'He\'is sad', 'We\'re sad', 'We\'r sad'], ['I\'m sad', 'He\'s sad', 'We\'re sad'], 'One letter goes out: <b>I\'m, He\'s, We\'re</b>.')
  ],
  L2: [
    P(RIGHT, '', ['I\'m in the bakery.', 'I\'s in the bakery.', 'I\'re in the bakery.'], 0, 'I am: <b>I\'m</b>.'),
    P(RIGHT, '', ['He\'re looking for the hat.', 'He\'s looking for the hat.', 'He\'m looking for the hat.'], 1, 'He is: <b>He\'s</b>.'),
    W('Who\'s right?', 'Say it short: We are in the bakery.', ['Avi', 'Were in the bakery.'], ['Dovid', 'We\'re in the bakery.'], 1, 'We are: <b>We\'re</b>. Were is another word.', { c: ['Naftali', 'We\'s in the bakery.'] }),
    P('Which word fits?', S('Yesterday we ___ sad.'), ['we\'re', 'were', 'I\'m'], 1, 'Yesterday is before: <b>were</b>.'),
    P('Which word fits?', S('Now ___ happy! (we are)'), ['were', 'we\'re', 'he\'s'], 1, 'We are, now: <b>we\'re</b>.'),
    P('What does I\'m mean here?', S('I\'m looking for my hat.'), ['he is', 'I am', 'we are'], 1, '<b>I\'m</b> is I + am.')
  ],
  L3: [
    B('I\'m in the bakery.', SHORT, 'I am: <b>I\'m</b>.', ['Im'], { show: S('I am in the bakery.'), low: false }),
    B('He\'s looking for his hat.', SHORT, 'He is: <b>he\'s</b>.', ['hes'], { show: S('He is looking for his hat.') }),
    B('We\'re happy now.', SHORT, 'We are: <b>we\'re</b>.', ['were'], { show: S('We are happy now.') }),
    B('Now I\'m happy.', SHORT, 'I am: <b>I\'m</b>.', ['Im'], { show: S('Now I am happy.') }),
    GR.spell('he\'s', 'Spell the short way of he is.', 'Now ___ looking for his hat.', 'He is: <b>he\'s</b>. The i goes out.', { tiles: ['s', 'h', '\'', 'i', 'e', 'a'], boxes: 6 }),
    GR.spell('we\'re', 'Spell the short way of we are.', 'Now ___ in the bakery.', 'We are: <b>we\'re</b>. The a goes out.', { tiles: ['r', 'w', 'e', '\'', 'a', 'e'], boxes: 6 })
  ],
  big: { label: 'Fix Shmuli\'s bakery note', pic: '/pics/g1-hop-p7.webp', alt: 'Shmuli sits sadly on a stool with his chin in his hands while Abba sits beside him and looks up at his hat floating in the air',
    lines: ['<b>Shmuli\'s bakery note:</b>', 'Im Shmuli. Were in the bakery. Abba is sad. Hes looking for his hat. I\'am sad too.'],
    steps: [
      T('Im Shmuli. Were in the bakery. Abba is sad. Hes looking for his hat. I\'am sad too.', ['Im', 'Were', 'Hes', 'I\'am'], 'Four words are wrong. Tap them.', 'Fix: <b>I\'m, We\'re, He\'s, I\'m</b>. The apostrophe goes where one letter went out.', { pay: 'You found all four!' }),
      B('I\'m Shmuli.', 'Fix it. Build it right.', 'I am: <b>I\'m</b>.', ['Im'], { from: 'Im Shmuli.', to: 'I\'m Shmuli.', low: false }),
      B('We\'re in the bakery.', 'Fix it. Build it right.', 'We are: <b>We\'re</b>.', ['were'], { from: 'Were in the bakery.', to: 'We\'re in the bakery.' }),
      B('He\'s looking for his hat.', 'Fix it. Build it right.', 'He is: <b>He\'s</b>.', ['hes'], { from: 'Hes looking for his hat.', to: 'He\'s looking for his hat.' }),
      B('I\'m sad too.', 'Fix it. Build it right.', 'I am: <b>I\'m</b>.', ['I\'am'], { from: 'I\'am sad too.', to: 'I\'m sad too.', low: false })
    ] },
  oops: { who: 'Naftali', say: 'Naftali wrote this. What went wrong?', wrote: 'Naftali wrote: <b>Were in the bakery.</b> (He means we are.)',
    opts: ['Nothing is wrong.', 'We are needs the apostrophe: we\'re.', 'It needs I am: Im in the bakery.'], right: 1,
    why: 'Were is another word. We are is <b>we\'re</b>.', pay: 'We\'re, right!',
    fix: B('We\'re in the bakery.', 'Fix it. Build it right.', 'We are: <b>We\'re</b>.', ['were']) },
  mixed: [
    P('Which word fits?', S('Abba looks for ___ hat. (It belongs to Abba.)'), ['their', 'his', 'my'], 1, 'One man owns it: <b>his</b>.'),
    P(RIGHT, '', ['Dov and me laugh.', 'Me and Dov laugh.', 'Dov and I laugh.'], 2, 'Take away Dov: <b>I</b> laugh.'),
    P('Which short word means the same?', S('We are happy.'), ['we\'re', 'were', 'I\'m'], 0, 'We are: <b>we\'re</b>.'),
    F('Tap every word that is spelled right.', ['isn\'t', 'is\'nt', 'can\'t', 'ca\'nt', 'don\'t', 'do\'nt'], ['isn\'t', 'can\'t', 'don\'t'], 'The apostrophe goes where the letters went out.')
  ],
  check: [
    P('Which short word means the same?', S('I am in the bakery.'), ['we\'re', 'I\'m', 'he\'s'], 1, 'I am: <b>I\'m</b>.'),
    F('Tap every word that is spelled right.', ['we\'re', 'wer\'e', 'I\'m', 'Im', 'he\'s', 'hes'], ['we\'re', 'I\'m', 'he\'s'], 'One letter goes out: <b>we\'re, I\'m, he\'s</b>.'),
    B('He\'s in the bakery.', SHORT, 'He is: <b>he\'s</b>.', ['hes'], { show: S('He is in the bakery.') }),
    W('Who\'s right?', 'Say it short: I am happy.', ['Avi', 'I\'am happy.'], ['Dovid', 'I\'m happy.'], 1, 'I am: <b>I\'m</b>. The a goes out.', { c: ['Chaim', 'Im happy.'] }),
    So('We\'re or were? Sort.', WW, [['___ in the bakery now.', 0], ['Last week we ___ here.', 1], ['Now ___ at home.', 0], ['Yesterday the rolls ___ hot.', 1]], 'Now, we are: <b>we\'re</b>. Before: <b>were</b>.'),
    P('Which short word means the same?', S('He is looking for the hat.'), ['he\'s', 'I\'m', 'we\'re'], 0, 'He is: <b>he\'s</b>.'),
    GR.spell('I\'m', 'Spell the short way of I am.', 'Now ___ happy.', 'I am: <b>I\'m</b>. The a goes out.', { tiles: ['m', 'I', '\'', 'a'], boxes: 4 }),
    P('Which word fits?', S('Last night we ___ in the bakery.'), ['we\'re', 'were', 'he\'s'], 1, 'Last night is before: <b>were</b>.'),
    B('We\'re looking for the hat.', SHORT, 'We are: <b>we\'re</b>.', ['were'], { show: S('We are looking for the hat.') }),
    P('What does we\'re mean here?', S('We\'re sad.'), ['he is', 'we are', 'I am'], 1, '<b>We\'re</b> is we + are.'),
    P(RIGHT, '', ['I\'re looking for Hop.', 'I\'m looking for Hop.', 'I\'s looking for Hop.'], 1, 'I am: <b>I\'m</b>.'),
    W('Who\'s right?', 'Say it short: We are in the bakery.', ['Naftali', 'Were in the bakery.'], ['Avi', 'We\'re in the bakery.'], 1, 'We are: <b>We\'re</b>. Were is another word.', { c: ['Dovid', 'We\'r in the bakery.'] })
  ],
  done: { say: 'I can write I\'m, he\'s and we\'re!', pic: '/pics/g1-hop-p8.webp', alt: 'Abba holds his hat upside down with Hop the bunny inside it while Shmuli and Dov laugh',
    made: 'Shmuli\'s bakery note you fixed', home: 'Say it short: I am, I\'m. We are, we\'re.' }
});
