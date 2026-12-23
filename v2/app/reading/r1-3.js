/* v2/app/reading/r1-3.js: Reading Level 1, Lesson 3: Words from the word bank (RDG.L01.03). Seat RD (session_01T4M7XmBPAWixA958vhZtTx).
   SOURCE: her Stories for You and Me and her decodable readers (canva.md section 4). Our own telling (plan:
   docs/v2-all/pieces/reading-L1-plan.md, Lesson 3, The Nest: shiluach haken). Three eggs, not six, so the library's nest picture
   (kabc-pic-nest, three eggs) matches. The halacha: send the mother away, then you may take; the story never has him take chicks.
   KODESH: a rebbe looks at it after it is live.
   Engine: gr-unit.js as it is, as in r1-1 and r1-2. Rule 11 (Level 1): every word he reads is taught by the end of Word Study
   Level 1, a heart word, a name or a Hebrew word (mitzvah). "bird", "her" and "word" are kept out by hand (er sound): the bird is
   "the mom", and the screen says "bank words" (the voice says "word bank"). The bank (hook, teach 1 end) holds every word a bank
   question keys: nest, egg, eggs, tree, send, hand, mitzvah (rd16-fresh review).
   Rules taught: a bank word is a word to use; read the line with the word in it; does it fit?
   Break-tested: each fill-in has one word that makes sense ("Three ___ are in it": eggs, not trees or hands); "We must ___ the
   mom off" has no "see" (see off); each "Which bank word is in it?" has one choice in that part.
   Who's right?: Avi (we), Moshe (L1), Shimon (check). Builds on: r1-2 (the spot and the time). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var RT = 'Who\'s right?', FIT = 'Which bank word fits?', IN = 'Which bank word is in it?';
var CH = [
  'Chaim and Abba see a nest in a tree.',
  'A mom sits on the nest. Three eggs are in it.',
  '“Can I take an egg?” Chaim asks.',
  '“We must send the mom off,” said Abba.',
  '“Then we may take an egg. It is a mitzvah.”',
  'Chaim waves his hand. The mom flaps off.',
  'Chaim takes one egg. “I did a mitzvah!” he said.'
];
var bl = function (s) { return '<b>' + s + '</b>'; };
/* RD-NEWCHECK2 2026-12-23 (Meir's r7-2 review: "a check on a new story"): the check is mostly a NEW short story he has not seen,
   told on the library picture g2-farm-stand-wide (Zeidy at his farm stand, two boys, crates by the hay, a big tree behind), with its
   own bank (farm, help, crates, hay, tree, sell): he reads the new story, fits bank words into its lines and finds them, then 2 review
   questions on The Nest. Level 1 words only (rd-read.js). */
var NS = { title: 'The Farm Stand', pic: '/pics/g2-farm-stand-wide.webp',
  alt: 'Zeidy in a green apron stands at his wooden farm stand; two boys smile at him; crates sit by the hay and a big tree is behind them',
  text: 'Zeidy has a stand on his farm. Avi and Dov come to help him. Crates sit next to the hay. A big tree is in the back. Zeidy waits at the stand. \u201cLet us sell!\u201d he said.' };
var FIT2 = 'Bank: farm, help, hay, sell, tree, crates. Which one fits?';
RDU({
  checkStory: NS,
  pages: CH, pics: ['/pics/dove-sitting-on-its-nest.webp','/pics/dove-sitting-on-its-nest.webp','/pics/dove-sitting-on-its-nest.webp','/pics/dove-sitting-on-its-nest.webp','/pics/kabc-pic-nest.webp','/pics/kabc-pic-nest.webp','/pics/kabc-pic-nest.webp'],
  id: 'rd-r1-3', code: 'RDG.L01.03', game: { game: 'word-tower', skill: 'RDG.L01.03' }, shufPicks: true,
  grower: { label: 'Story shelf', slots: 40 },
  skill: 'I can use bank words when I read.',
  builds: 'Reading Level 1, Lesson 2: the spot and the time',
  photos: [['/pics/kabc-pic-nest.webp', 'A twig nest holding three blue eggs']],
  hook: { label: 'The Nest', title: 'Read it. Use the bank.',
    pic: '/pics/dove-sitting-on-its-nest.webp', alt: 'A dove sitting on its nest in a green bush',
    lines: ['<b>A mom sits on a nest.</b>', 'Can Chaim take an egg?', 'Bank: nest, egg, eggs, tree, send, hand, mitzvah'] },
  hookb: P('What is in the tree?', CH[0], ['a nest', 'a cat', 'a kite'], 0, 'It says: a <b>nest</b> in a tree.', { pay: 'You got it!' }),
  warm: [
    P('What spot is Dov in?', 'Dov is in the yard. He has a big net.', ['in the yard', 'in bed', 'in shul'], 0, 'It says: Dov is <b>in the yard</b>.'),
    P('What does Dov have?', 'Dov is in the yard. He has a big net.', ['a big net', 'a big nest', 'a red hat'], 0, 'It says: a big <b>net</b>. Net, not nest!')
  ],
  teach: [
    { label: 'bank', title: 'Use the bank.', text: 'Three eggs are in the nest.',
      steps: [['A bank word: <b>eggs</b>.', [1], 'hA'], ['A bank word: <b>nest</b>.', [5], 'hB']],
      end: 'Bank: nest, egg, eggs, tree, send, hand, mitzvah. Find them as you read.' },
    { label: 'fit it', title: 'Which one fits?', text: 'Chaim and Abba see a nest in a tree.',
      steps: [['A nest is in a <b>tree</b>.', [8], 'hA'], ['Read it with the word. Does it fit? Yes.', [5, 6, 7, 8], 'hD']],
      end: 'Put the word in. Read it. Does it make sense?' },
    { label: 'mitzvah', title: 'A big one: mitzvah', text: 'We must send the mom off.',
      steps: [['<b>Send the mom off</b>.', [2, 3, 4, 5], 'hA'], ['Then we may take an egg. That is the <b>mitzvah</b>.', [2], 'hB']],
      end: 'Send the mom off. Then take an egg.' }
  ],
  we: [
    P(FIT, bl('Three ___ are in the nest.'), ['eggs', 'trees', 'hands'], 0, 'Three <b>eggs</b> are in the nest.', { hint: 'Put the word in. Read it.' }),
    W(RT, CH[3] + ' What must they do to the mom?', ['Avi', 'Send the mom off.'], ['Yehuda', 'Take an egg.'], 0, 'Abba said: we must <b>send the mom off</b>.', { c: ['Dovid', 'Take the nest.'], hint: 'Read it. Do not guess.', pay: 'Avi got it!' }),
    T(CH[1], ['nest', 'eggs'], 'Tap the 2 bank words: nest, eggs.', 'The <b>nest</b>. Three <b>eggs</b>.', { hint: 'Find nest. Find eggs.' }),
    P(FIT, bl('Chaim and Abba see a nest in a ___.'), ['tree', 'egg', 'mom'], 0, 'A nest in a <b>tree</b>.', { hint: 'Where can a nest be?' })
  ],
  levels: ['Level 1: find it', 'Level 2: fill it in', 'Level 3: show it'],
  L1: [
    P(IN, CH[0], ['nest', 'send', 'hand'], 0, 'It says: a <b>nest</b> in a tree.'),
    P(IN, CH[2], ['egg', 'nest', 'tree'], 0, 'It says: can I take an <b>egg</b>?'),
    P(IN, CH[3], ['send', 'eggs', 'tree'], 0, 'It says: we must <b>send</b> the mom off.'),
    P(IN, CH[4], ['mitzvah', 'nest', 'hand'], 0, 'It says: it is a <b>mitzvah</b>.'),
    P(IN, CH[5], ['hand', 'tree', 'eggs'], 0, 'It says: Chaim waves his <b>hand</b>.'),
    W(RT, CH[1] + ' Which bank word is in it?', ['Moshe', 'nest'], ['Yehuda', 'send'], 0, 'It says: a mom sits on the <b>nest</b>.', { c: ['Dovid', 'tree'], pay: 'Moshe got it!' })
  ],
  L2: [
    P(FIT, bl('A mom sits on the ___.'), ['nest', 'send', 'mitzvah'], 0, 'A mom sits on the <b>nest</b>.'),
    P(FIT, 'A mom sits on the nest. ' + bl('Three ___ are in it.'), ['eggs', 'trees', 'hands'], 0, 'Three <b>eggs</b> are in it.'),
    P(FIT, bl('“We must ___ the mom off,” said Abba.'), ['send', 'sit', 'eat'], 0, 'We must <b>send</b> the mom off.'),
    P(FIT, 'Then we may take an egg. ' + bl('It is a ___.'), ['mitzvah', 'tree', 'hand'], 0, 'It is a <b>mitzvah</b>.'),
    P(FIT, bl('Chaim waves his ___.'), ['hand', 'egg', 'nest'], 0, 'Chaim waves his <b>hand</b>.'),
    P(FIT, bl('Chaim takes one ___.'), ['egg', 'tree', 'mom'], 0, 'Chaim takes one <b>egg</b>.')
  ],
  L3: [
    T(CH[1], ['Three'], 'How many eggs? Tap the word that shows it.', '<b>Three</b> eggs are in it.'),
    T(CH[3], ['send'], 'What must they do to the mom? Tap the word that shows it.', 'We must <b>send</b> the mom off.'),
    T(CH[5], ['flaps'], 'What does the mom do? Tap the word that shows it.', 'The mom <b>flaps</b> off.'),
    T(CH[5], ['waves'], 'What does Chaim do with his hand? Tap the word that shows it.', 'Chaim <b>waves</b> his hand.'),
    T(CH[6], ['one'], 'How many eggs does Chaim take? Tap the word that shows it.', 'Chaim takes <b>one</b> egg.'),
    T(CH[0], ['tree'], 'What is the nest in? Tap the word that shows it.', 'A nest in a <b>tree</b>.')
  ],
  big: { label: 'The nest card', pic: '/pics/kabc-pic-nest.webp', alt: 'A twig nest holding three blue eggs',
    lines: ['<b>Make a card for The Nest.</b>', 'Then hunt for ee.'],
    steps: [
      P('What do they see?', '', ['a nest with three eggs', 'a cat up in a tree', 'a red kite up in a tree'], 0, 'They see <b>a nest with three eggs</b>.', { to: 'They see: a nest, three eggs' }),
      P('What must they do first?', '', ['Send the mom off.', 'Take all the eggs.', 'Take the nest home.'], 0, 'First, <b>send the mom off</b>.', { to: 'First: send the mom off.' }),
      P('What does Chaim take?', '', ['one egg', 'the mom', 'the nest and the tree'], 0, 'Chaim takes <b>one egg</b>.', { to: 'Then: Chaim takes one egg.' }),
      P('What does Chaim do?', '', ['a mitzvah', 'a mess', 'a nap in bed'], 0, 'He did <b>a mitzvah</b>!', { to: 'He did a mitzvah!' }),
      T('Three eggs. We see a green tree.', ['Three', 'see', 'green', 'tree'], 'Tap every word with ee.', 'ee: <b>Three, see, green, tree</b>.', { pay: 'All four!' }),
      So('Sort the words.', ['ee', 'e', 'ea'], [['tree', 0], ['see', 0], ['nest', 1], ['egg', 1], ['eat', 2], ['sea', 2]], 'ee: <b>tree, see</b>. e: <b>nest, egg</b>. ea: <b>eat, sea</b>.')
    ] },
  oops: { who: 'Naftali', say: 'Naftali read the story. What went wrong?', wrote: 'Chaim takes <b>the mom</b>.',
    opts: ['He sends the mom off. He takes an egg.', 'Mom needs a big M.', 'It needs a dot at the end.'], right: 0,
    why: 'The mom flaps off. <b>Chaim takes one egg.</b>', pay: 'One egg!',
    fix: B('Chaim takes one egg.', 'Fix it. Build it.', 'The mom flaps off: <b>Chaim takes one egg.</b>', ['mom'], { show: fixit('Chaim takes the mom.') }) },
  mixed: [
    P('What comes first?', '', ['Chaim and Abba see a nest.', 'The mom flaps off.', 'Chaim takes one egg.'], 0, 'First, <b>they see a nest</b>. The rest comes after.'),
    P('Which word has ee?', '', ['tree', 'ten', 'tea'], 0, '<b>tree</b>: t, r, ee. Tea has ea.'),
    P('When is it?', 'The moon is up. Avi is in bed.', ['The moon is up.', 'The sun is up.', 'It is time for lunch.'], 0, 'It says: <b>the moon is up</b>.'),
    P('What comes last?', '', ['Chaim takes one egg.', 'The mom flaps off.', 'Chaim asks for an egg.'], 0, 'Last, <b>Chaim takes one egg</b>.')
  ],
  check: [
    P('What does Zeidy have?', NS.text, ['a stand on his farm', 'a bus', 'a shop in town'], 0, 'It says: <b>Zeidy has a stand on his farm</b>.'),
    P('Who comes to help?', NS.text, ['Avi and Dov', 'Chaim and Abba', 'the mom'], 0, 'It says: <b>Avi and Dov come to help him</b>.'),
    P('What sits next to the hay?', NS.text, ['crates', 'a cat', 'a bike'], 0, 'It says: <b>Crates sit next to the hay</b>.'),
    P('What is in the back?', NS.text, ['a big tree', 'a big truck', 'a pond'], 0, 'It says: <b>A big tree is in the back</b>.'),
    P('Where does Zeidy wait?', NS.text, ['at the stand', 'in shul', 'on the bus'], 0, 'It says: <b>Zeidy waits at the stand</b>.'),
    P('What does Zeidy say?', NS.text, ['Let us sell!', 'Go home!', 'I am sad.'], 0, 'He said: <b>Let us sell</b>!'),
    P(FIT2, bl('Zeidy has a stand on his ___.'), ['farm', 'help', 'sell'], 0, 'Zeidy has a stand on his <b>farm</b>.'),
    P(FIT2, bl('Avi and Dov come to ___ him.'), ['help', 'hay', 'farm'], 0, 'They come to <b>help</b> him.'),
    P(FIT2, bl('Crates sit next to the ___.'), ['hay', 'help', 'sell'], 0, 'Crates sit next to the <b>hay</b>.'),
    P(FIT2, bl('\u201cLet us ___!\u201d he said.'), ['sell', 'hay', 'farm'], 0, 'Let us <b>sell</b>!'),
    T(NS.text, ['tree'], 'Find the bank word tree. Tap it.', 'A big <b>tree</b> is in the back.'),
    T(NS.text, ['Crates'], 'Find the bank word crates. Tap it.', '<b>Crates</b> sit next to the hay.'),
    P('Back to The Nest. How many eggs are in it?', CH[1], ['three', 'six', 'ten'], 0, 'It says: <b>three</b> eggs.'),
    P('Back to The Nest. What must they do first?', CH[3], ['send the mom off', 'take the nest', 'take all three eggs'], 0, 'Abba said: <b>send the mom off</b>.')
  ],
  done: { say: 'I can use bank words!', pic: '/pics/dove-sitting-on-its-nest.webp', alt: 'A dove sitting on its nest in a green bush',
    made: 'The nest card', home: 'Tell it at home. Say the bank words.' }
});
