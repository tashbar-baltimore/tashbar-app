/* v2/app/grammar/g3-59.js: Grammar Level 3, Lesson 59: Contractions with pronouns (GRAM.L03.45).
   SOURCE: skill and order from her Grade 3 grammar book (lessons 77-78). Our own sentences.
   The rules taught: these contractions join a pronoun and a verb into one word. The apostrophe takes the place of the missing letters.
   am, is, are: I'm, he's, it's, we're, they're. have: I've, we've, they've. will: I'll, we'll.
   Break-tested: he's and it's can also mean he has / it has (he's been): every he's/it's here means is, and the sentence has no
   been or got after it; 'd (had or would) is never used; you're/your waits for Lesson 60; were (a real word) is the decoy for we're,
   so every we're blank has a note that gives 'we are'. Eli's (a noun that owns) is never a contraction (the tap items test it).
   Two-right test: every pick names the two words in a note ('(we are)'), so only one contraction fits; decoys are the other
   contractions of the same pronoun (we'll, we've), which give a different meaning, or a word with no apostrophe.
   Who's right?: Avrumi (we), Yehuda (L2), Tzvi Hirsch (check).
   Builds on: Level 3, Lesson 54 (subject pronouns) and Level 2, Lesson 25 (I'm, he's, we're). Story: Blue Clues (g2-clue). Seat 3L. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var WC = 'Which contraction fits?', TC = 'Tap every pronoun contraction.', UC = 'Use a contraction. Build it.', RT = 'Which one is right? Who\'s right?', W2 = 'Which two words make it?';
var BINS = ['am, is or are', 'have', 'will'];
GRU({
  id: 'gr-g3-59', code: 'GRAM.L03.45', game: { game: 'switch-yard', skill: 'GRAM.L03.45' },
  alt: {},
  skill: 'I can join a pronoun and a verb.',
  builds: 'Level 3, Lesson 54: subject pronouns',
  photos: [['/pics/g2-clue-c1p2.webp', 'Shmuli holds a card up high while Eli bounces in his chair and Hop sits on the windowsill'], ['/pics/g2-clue-c1p4.webp', 'At the pen Pita the donkey chews a blue card while Eli points and Shmuli gasps'], ['/pics/g2-clue-c3p2.webp', 'Inside the barn a shiny blue wagon with a red ribbon is full of fruit and juice as the boys gasp']],
  hook: { label: 'Blue clues', title: '<em>We are</em> or <em>we\'re</em>?',
    pic: '/pics/g2-clue-cover.webp', alt: 'On Zeidy\'s farm Shmuli and Eli run with blue cards while Pita the donkey holds a blue card in his mouth',
    pair: [{ text: '<b>We are</b> on a hunt!' }, { text: '<b>We\'re</b> on a hunt!' }], point: 'We\'re is we are, joined. The apostrophe takes the place of a.',
    lines: ['<b>Zeidy hid blue clues on the farm.</b>', 'Eli yelled, "We\'re on a hunt!"', 'Today: contractions with pronouns.'] },
  hookb: P(WC, S('___ on a hunt! (We are)'), ['We\'ll', 'We\'re', 'Were'], 1, 'We are: <b>We\'re</b>.', { pay: 'We\'re!' }),
  warm: [
    P('Which pronoun fits?', S('Zeidy hid the card. ___ hid it well. (Zeidy)'), ['Him', 'His', 'He'], 2, 'Zeidy does it: <b>He</b> hid it.'),
    P('Which word fits?', S('Eli says: The blue card is ___.'), ['mine', 'my', 'myself'], 0, 'No noun after it: <b>mine</b>.')
  ],
  teach: [
    { label: 'we\'re', title: 'Two words, one word.', text: 'We are hot. We\'re hot.',
      steps: [['Two words: <b>We are</b>.', [0, 1], 'hA'], ['One word: <b>We\'re</b>. The apostrophe takes the place of a.', [4], 'hD']],
      end: 'These contractions join a pronoun and a verb.' },
    { label: 'I\'ve', title: 'Have: <em>\'ve</em>.', text: 'I have found it. I\'ve found it.',
      steps: [['Two words: <b>I have</b>.', [0, 1], 'hA'], ['One word: <b>I\'ve</b>. The apostrophe takes the place of h and a.', [5], 'hD']],
      end: 'I\'ve, we\'ve, they\'ve mean I have, we have, they have.' },
    { label: 'we\'ll', title: 'Will: <em>\'ll</em>.', text: 'We will find it. We\'ll find it.',
      steps: [['Two words: <b>We will</b>.', [0, 1], 'hA'], ['One word: <b>We\'ll</b>. The apostrophe takes the place of w and i.', [5], 'hD']],
      end: 'I\'ll and we\'ll mean I will and we will.' }
  ],
  we: [
    P(WC, S('___ at Zeidy\'s farm. (I am)'), ['I\'ll', 'I\'m', 'Im'], 1, 'I am: <b>I\'m</b>.', { hint: 'Which one means I am?' }),
    W(RT, S('Which two words make they\'re?'), ['Chaim', 'There are. They sound the same.'], ['Naftali', 'They were. Both start with they.'], 2, '<b>They\'re</b> is they are.', { c: ['Avrumi', 'They are. The apostrophe takes the place of a.'], hint: 'Put the missing letter back.', pay: 'Avrumi got it!' }),
    T('Eli\'s card is wet. It\'s blue.', ['It\'s'], TC, 'It is: <b>It\'s</b>. Eli\'s tells whose card.', { hint: 'Which one is two words joined?' }),
    B('We\'ll look in the barn.', UC, 'We will: <b>We\'ll look in the barn.</b>', ['well'], { show: S('<b>We will</b> look in the barn.'), hint: 'We will: we\'ll.' })
  ],
  levels: ['Level 1: find the contraction', 'Level 2: pick the contraction', 'Level 3: build it'],
  L1: [
    T('I\'m by the pen. Pita\'s card is wet.', ['I\'m'], TC, 'I am: <b>I\'m</b>. Pita\'s tells whose card.'),
    So('Sort the words.', BINS, [['I\'m', 0], ['they\'re', 0], ['I\'ve', 1], ['we\'ve', 1], ['I\'ll', 2], ['we\'ll', 2]], 'Am, is, are: <b>I\'m, they\'re</b>. Have: <b>I\'ve, we\'ve</b>. Will: <b>I\'ll, we\'ll</b>.'),
    P(W2, S('they\'ve'), ['they have', 'they are', 'they will'], 0, '<b>They\'ve</b> is they have.'),
    T('They\'re in the shed. Zeidy\'s truck is red.', ['They\'re'], TC, 'They are: <b>They\'re</b>. Zeidy\'s tells whose truck.'),
    P(W2, S('we\'ll'), ['we are', 'we will', 'we have'], 1, '<b>We\'ll</b> is we will.'),
    P(W2, S('he\'s'), ['he will', 'he was', 'he is'], 2, 'Here <b>he\'s</b> is he is.')
  ],
  L2: [
    P(WC, S('Eli says: ___ found a clue! (I have)'), ['I\'ve', 'I\'m', 'I\'ll'], 0, 'I have: <b>I\'ve</b>.'),
    P(WC, S('Pita chewed the card. ___ wet now. (It is)'), ['Its', 'It\'s', 'It\'ll'], 1, 'It is: <b>It\'s</b>.'),
    P(WC, S('___ look in the truck next. (We will)'), ['We\'re', 'We\'ve', 'We\'ll'], 2, 'We will: <b>We\'ll</b>.'),
    W(RT, S('Eli is sad. Shmuli says, "___ sad." (He is)'), ['Yehuda', 'He\'s sad. He is, joined.'], ['Chaim', 'His sad. It sounds the same.'], 0, 'He is: <b>He\'s</b> sad.', { c: ['Binyamin', 'He\'ll sad. It is about Eli.'], pay: 'Yehuda got it!' }),
    P(WC, S('The boys ran far. ___ found the barn! (They have)'), ['They\'re', 'They\'ve', 'Their'], 1, 'They have: <b>They\'ve</b>.'),
    P(WC, S('Shmuli says: ___ help Eli. (I will)'), ['I\'ll', 'Ill', 'I\'ve'], 0, 'I will: <b>I\'ll</b>.')
  ],
  L3: [
    B('I\'m on the hay.', UC, 'I am: <b>I\'m on the hay.</b>', ['Im'], { show: S('<b>I am</b> on the hay.') }),
    B('We\'ve found a wagon!', UC, 'We have: <b>We\'ve found a wagon!</b>', ['weve'], { show: S('<b>We have</b> found a wagon!') }),
    B('They\'re in the barn.', UC, 'They are: <b>They\'re in the barn.</b>', ['their'], { show: S('<b>They are</b> in the barn.') }),
    B('It\'s a blue card.', UC, 'It is: <b>It\'s a blue card.</b>', ['its'], { show: S('<b>It is</b> a blue card.') }),
    B('I\'ll pull the rope.', UC, 'I will: <b>I\'ll pull the rope.</b>', ['Ill'], { show: S('<b>I will</b> pull the rope.') }),
    B('He\'s in the wagon.', 'Use he\'s. Build it.', 'He is: <b>He\'s in the wagon.</b>', ['his'], { show: S('Pita sat down. <b>He is</b> in the wagon.') })
  ],
  big: { label: 'The clue note', pic: '/pics/g2-clue-c3p4.webp', alt: 'Pita sits in the shiny blue wagon eating a plum while Shmuli and Eli tug the rope and Zeidy laughs',
    lines: ['<b>Eli wrote a note to Zeidy.</b>', 'It sounds stiff. Use contractions.'],
    steps: [
      B('We\'re back from the barn.', 'Use a contraction for we are.', 'We are: <b>We\'re back from the barn.</b>', ['were'], { from: 'We are back from the barn.', to: 'We\'re back from the barn.' }),
      B('I\'ve found the wagon.', 'Use a contraction for I have.', 'I have: <b>I\'ve found the wagon.</b>', ['Ive'], { from: 'I have found the wagon.', to: 'I\'ve found the wagon.' }),
      B('It\'s full of fruit.', 'Use a contraction for it is.', 'It is: <b>It\'s full of fruit.</b>', ['its'], { from: 'It is full of fruit.', to: 'It\'s full of fruit.' }),
      B('He\'s eating a plum.', 'Use a contraction for he is.', 'He is: <b>He\'s eating a plum.</b>', ['his'], { from: 'He is eating a plum.', to: 'He\'s eating a plum.' }),
      B('We\'ll share it.', 'Use a contraction for we will.', 'We will: <b>We\'ll share it.</b>', ['well'], { from: 'We will share it.', to: 'We\'ll share it.' })
    ] },
  oops: { who: 'Dovid', say: 'Dovid wrote about the hunt. What went wrong?', wrote: '<b>Were</b> on a hunt for clues.',
    opts: ['We are: we\'re needs an apostrophe.', 'Hunt needs a capital.', 'Clues needs no s.'], right: 0,
    why: 'We are: <b>We\'re on a hunt for clues.</b>', pay: 'We\'re!',
    fix: B('We\'re on a hunt for clues.', 'Fix it. Build it.', 'We are: <b>We\'re on a hunt for clues.</b>', ['were'], { show: fixit('Were on a hunt for clues.') }) },
  mixed: [
    P('Which pronoun fits?', S('Zeidy hugged ___. (Shmuli and Eli)'), ['they', 'them', 'their'], 1, 'After hugged: <b>them</b>.'),
    P('Which word fits?', S('Pita ate ___ plum. (It is Pita\'s.)'), ['he', 'his', 'him'], 1, 'It is Pita\'s: <b>his</b> plum.'),
    P('Which word fits?', S('Eli hid ___ in the hay. (He hid. No one else hid him.)'), ['himself', 'hisself', 'his'], 0, 'Eli is the doer: <b>himself</b>.'),
    P('Which one is right?', '', ['They pulls.', 'They pull.', 'He pull.'], 1, 'They: no -s. <b>They pull.</b>')
  ],
  check: [
    T('It\'s a clue. Eli\'s hat fell.', ['It\'s'], TC, 'It is: <b>It\'s</b>. Eli\'s tells whose hat.'),
    P(WC, S('___ at the pen. (We are)'), ['We\'re', 'Wer\'e', 'We\'ll'], 0, 'We are: <b>We\'re</b>.'),
    B('They\'ve found a card.', UC, 'They have: <b>They\'ve found a card.</b>', ['theyve'], { show: S('<b>They have</b> found a card.') }),
    P(W2, S('I\'ll'), ['I will', 'I am', 'I have'], 0, '<b>I\'ll</b> is I will.'),
    W(RT, S('Which two words make we\'ve?'), ['Tzvi Hirsch', 'We have. The apostrophe takes the place of h and a.'], ['Naftali', 'We are. Both start with we.'], 0, '<b>We\'ve</b> is we have.', { c: ['Avi', 'We will. It is about later.'] }),
    So('Sort the words.', BINS, [['they\'re', 0], ['we\'re', 0], ['they\'ve', 1], ['I\'ve', 1], ['we\'ll', 2], ['I\'ll', 2]], 'Am, is, are: <b>they\'re, we\'re</b>. Have: <b>they\'ve, I\'ve</b>. Will: <b>we\'ll, I\'ll</b>.'),
    P(WC, S('Shmuli says: ___ cold. (I am)'), ['I\'m', 'I\'ll', 'I\'ve'], 0, 'I am: <b>I\'m</b>.'),
    B('It\'s in the shed.', UC, 'It is: <b>It\'s in the shed.</b>', ['its'], { show: S('<b>It is</b> in the shed.') }),
    P(WC, S('___ pull the wagon. (We will)'), ['We\'re', 'Well', 'We\'ll'], 2, 'We will: <b>We\'ll</b>.'),
    T('Pita\'s pen is open. He\'s out!', ['He\'s'], TC, 'He is: <b>He\'s</b>. Pita\'s tells whose pen.'),
    P(WC, S('The boys are glad. ___ happy. (They are)'), ['They\'ve', 'They\'re', 'They\'ll'], 1, 'They are: <b>They\'re</b>.'),
    B('I\'m by the wagon.', UC, 'I am: <b>I\'m by the wagon.</b>', ['Im'], { show: S('<b>I am</b> by the wagon.') })
  ],
  done: { say: 'I can use contractions!', pic: '/pics/g2-clue-c3p3.webp', alt: 'Zeidy steps out from behind the hay with open arms and a big smile as Eli points at Pita',
    made: 'The clue note', home: 'Say three things with I\'m, we\'re and I\'ll.' }
});
