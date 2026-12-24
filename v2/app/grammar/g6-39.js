/* v2/app/grammar/g6-39.js: Grammar Level 6, Lesson 39: Apostrophes, hyphens, dashes, parentheses (MECH.L06.05).
   Seat 3L4. SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule); season: Shvat, winter
   (coats, sleds, mittens). Story: The Winter Newsletter goes on: the boys fix the marks in the sled day notice.
   The rules taught, each checked against words that could break it:
   - One owner: 's (Dov's hat). Many owners whose word ends in s: ' after the s (the boys' coats). A plural with no s: 's (the men's,
     the children's). Names that end in s are kept out (Moshe's is fine; Chris's or Chris' is kept out).
   - The boy's coats and the boys' coats are both real English, so every owner build names how many own it in the ask
     ("Many boys own them."), and every owner pick asks "Which one shows one owner?" or "many owners".
   - Contractions: the ' stands for missing letters (can't, don't, we're, they're, it's). its (owns) and it's (it is).
   - A hyphen in number words from twenty-one to ninety-nine. Hyphens in words before a noun are kept out.
   - A dash shows a sudden break; parentheses hold extra facts. A dash and a hyphen are never shown in the same choice set as the
     only difference unless the ask names which one ("a sudden break", "a number word").
   ENGINE: builds show only words with ' and . ? ! , so builds are the apostrophe items; hyphens, dashes and parentheses are picks.
   Teach card 3 uses marks: true (gr-unit.js, 3L4).
   TWO-RIGHT TEST: every choice put in; tworight.js run.
   Who's right?: Avrumi right in Together, Binyamin in the check.
   Builds on: Level 6, Lesson 38 (quotation marks and italics). Engine: gr-unit.js (C.per 5, shufPicks). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, So = GR.sort, F = GR.find;
var FR = 'Tap every sentence written right.', FW = 'Tap every sentence written wrong.', MKS = ['a hyphen', 'a dash', 'parentheses'], MKSAY = 'Sort each one: which mark does it use?',
  MKWHY = 'Inside a number word: a hyphen. A sudden break: a dash. Extra facts: parentheses.', HY = 'Tap the two words a hyphen joins.';
var RIGHTW = 'Which one is written right?', WRONG = 'Which one is written wrong?', FIT = 'Which word fits?', MANY = 'Many boys own them. Build it.',
  MARK = 'Which mark is it?', MEAN = 'What does it mean?', ONE = 'Which one shows one owner?', MANYO = 'Which one shows many owners?';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-39', code: 'MECH.L06.05', per: 5, shufPicks: true,
  skill: 'I can use apostrophes, hyphens, dashes, and parentheses.',
  builds: 'Level 6, Lesson 38: quotation marks and italics',
  game: { game: 'case', skill: 'MECH.L06.05' },
  photos: [['/pics/lang-mech7-coat-rack.webp', 'At the chesed sale a boy in a navy sweater holds up a warm winter coat to show a younger boy'], ['/pics/lang-mech7-red-pen-proof.webp', 'A boy with glasses circles a word on a sale flyer with a red pen while a friend points']],
  hook: { label: 'One mark, two meanings', title: '<em>the boy\'s coats</em> or <em>the boys\' coats</em>?',
    pic: '/pics/lang-mech7-coat-rack.webp', alt: 'At the chesed sale a boy in a navy sweater holds up a warm winter coat to show a younger boy',
    pair: [{ text: '<b>the boy\'s coats</b>: one boy owns them.' }, { text: '<b>the boys\' coats</b>: many boys own them.' }],
    point: 'Where the apostrophe goes tells how many own it.',
    lines: ['The boy\'s coats: one boy owns them.', 'The boys\' coats: many boys own them.'] },
  hookb: P(RIGHTW, '', ['It\'s snowing!', 'Its snowing!', 'Its\' snowing!'], 0, 'It is snowing: <b>It\'s</b>.', { pay: 'It\'s!' }),
  warm: [
    P(RIGHTW, '', ['Eli said, “The sled is fast.”', 'Eli said, “The sled is fast”.', 'Eli “said, The sled is fast.”'], 0, 'Marks around his words, the period inside.'),
    P('How do you show it?', S('a book title'), ['quotation marks', 'italics: slanted letters', 'nothing'], 1, 'A book: <i>italics</i>.')
  ],
  teach: [
    { label: 'owners', title: 'One owner, many owners', text: 'The boy\'s hat and the boys\' coats.',
      steps: [['One boy owns it: an apostrophe and s, <b>\'s</b>', [1], 'hA'], ['Many boys, ending in s: just an apostrophe <b>\'</b> after the s.', [5], 'hB']],
      end: 'No s at the end? Add \'s: the men\'s coats, the children\'s sleds.' },
    { label: 'short forms', title: 'Short forms, and its or it\'s', vs: 'The sled lost its rope.', text: 'It\'s cold, and we\'re ready.',
      steps: [['<b>It\'s</b> = it is. The apostrophe stands for the missing i.', [0], 'hB'], ['<b>we\'re</b> = we are.', [4], 'hB']],
      end: 'In sentence 1 the sled owns the rope: <b>its</b>, with no apostrophe.' },
    { label: 'hyphens, dashes, parentheses', title: 'Hyphens, dashes, parentheses', marks: true, text: 'Rabbi Gold (our rebbe) has twenty-one sleds\u2014a lot!',
      steps: [['Extra facts go in parentheses.', [2, 3, 4, 5], 'hA'], ['A number word from 21 to 99 gets a hyphen.', [7], 'hB'], ['A dash shows a sudden break.', [9], 'hA']],
      end: 'A hyphen is short: -. A dash is long: \u2014.' }
  ],
  we: [
    B('The boys\' coats are wet.', MANY, 'Many boys, ending in s: <b>boys\'</b>', ['boy\'s'], { show: S('the coats of the boys'), hint: 'Many boys: where does the \' go?' }),
    P(RIGHTW, '', ['The sled lost its rope.', 'The sled lost it\'s rope.', 'The sled lost its\' rope.'], 0, 'The sled owns it: <b>its</b>, with no \'.', { hint: 'Does it mean it is?' }),
    P('Which one needs a hyphen?', '', ['We have twenty one sleds.', 'We have ten sleds.', 'We have a red sled.'], 0, 'A number word from 21 to 99: <b>twenty-one</b>.', { hint: 'Look for a number word.' }),
    W('Who is right?', '<b>the childrens\' sleds</b> Is it right?', ['Avrumi', 'No. Children has no s at the end: children\'s.'], ['Yehuda', 'Yes. Many children own them.'], 0, 'No s at the end: <b>the children\'s sleds</b>.', { c: ['Binyamin', 'No. Write childrens\'s.'], pay: 'Avrumi got it!' })
  ],
  levels: ['Level 1: owners', 'Level 2: short forms, its and it\'s', 'Level 3: hyphens, dashes, parentheses'],
  L1: [
    B('Dov\'s hat is red.', 'Dov owns the hat. Build it.', 'One owner: <b>Dov\'s</b>', ['Dovs'], { show: S('the hat of Dov') }),
    B('The boys\' sleds are fast.', MANY, 'Many boys: <b>boys\'</b>', ['boy\'s'], { show: S('the sleds of the boys') }),
    So('One owner or many owners?', ['One owner', 'Many owners'], [['the rebbe\'s desk', 0], ['the rebbes\' desk', 1], ['the boy\'s sled', 0], ['the boys\' sleds', 1]], 'One owner: <b>\'s</b>. Many owners that end in s: <b>s\'</b>.'),
    B('The men\'s coats hang here.', 'The men own the coats. Build it.', 'Men has no s at the end: <b>men\'s</b>', ['mens'], { show: S('the coats of the men') }),
    B('Zeidy\'s soup is hot.', 'Zeidy owns the soup. Build it.', 'One owner: <b>Zeidy\'s</b>', ['Zeidys'], { show: S('the soup of Zeidy') }),
    F('Tap every one that shows many owners.', ['the boys\' mittens', 'the boy\'s mittens', 'the rebbes\' room', 'the rebbe\'s room'], ['the boys\' mittens', 'the rebbes\' room'], 'Many owners that end in s: <b>s\'</b>. <b>boys\'</b> and <b>rebbes\'</b>.')
  ],
  L2: [
    F(FR, ['It\'s cold today.', 'Its cold today.', 'The bird flapped its wings.', 'The bird flapped it\'s wings.'], ['It\'s cold today.', 'The bird flapped its wings.'], 'It is cold: <b>It\'s</b>. The bird owns them: <b>its</b>, with no \'.'),
    P(MEAN, S('We\'re ready.'), ['We are ready.', 'We were ready.', 'Our ready.'], 0, '<b>we\'re</b> = we are.'),
    B('We can\'t go out.', 'Use a short form for cannot. Build it.', 'cannot: <b>can\'t</b>', ['cant'], { show: S('We cannot go out.') }),
    P(FIT, S('The bird flapped ___ wings.'), ['its', 'it\'s', 'it'], 0, 'The bird owns them: <b>its</b>.'),
    B('It\'s time for Maariv.', 'Use a short form for It is. Build it.', 'It is: <b>It\'s</b>', ['its'], { show: S('It is time for Maariv.') }),
    F(FW, ['The cat licked it\'s paw.', 'The cat licked its paw.', 'It\'s a cold night.', 'The dog wagged it\'s tail.'], ['The cat licked it\'s paw.', 'The dog wagged it\'s tail.'], 'The cat and the dog own them: <b>its</b>, with no \'.')
  ],
  L3: [
    F(FR, ['We sold thirty-five coats.', 'We sold thirty five coats.', 'We opened the door\u2014snow was everywhere!', 'We opened\u2014the door snow was everywhere!'], ['We sold thirty-five coats.', 'We opened the door\u2014snow was everywhere!'], 'A number word from 21 to 99: a hyphen. A sudden break: a dash after <b>door</b>.'),
    T('We sold forty five hats.', ['forty', 'five'], HY, 'A number word from 21 to 99: <b>forty-five</b>.'),
    P('What goes in the parentheses?', S('Rabbi Gold ( ___ ) came to the sale.'), ['our rebbe', 'came', 'the sale'], 0, 'Extra facts go in parentheses: <b>(our rebbe)</b>.'),
    P(RIGHTW, '', ['Rabbi Gold (our rebbe) came early.', 'Rabbi Gold (our rebbe came early.)', 'Rabbi (Gold our rebbe) came early.'], 0, 'Only the extra facts go inside.'),
    So(MKSAY, MKS, [['twenty-two', 0], ['It was quiet\u2014too quiet.', 1], ['Avi (my cousin) came.', 2]], MKWHY),
    So(MKSAY, MKS, [['The bus came\u2014finally!', 1], ['forty-one', 0], ['Dov (age ten) sang.', 2]], MKWHY)
  ],
  big: { label: 'Fix the sled day notice', pic: '/pics/lang-mech7-coat-rack.webp', alt: 'At the chesed sale a boy in a navy sweater holds up a warm winter coat to show a younger boy',
    lines: ['<b>The sled day notice is missing marks:</b>', 'The boys sleds are by the door. Its a sled day! We have twenty one sleds. Rabbi Gold our rebbe will come. Dont forget your mittens.'],
    steps: [
      B('The boys\' sleds are by the door.', MANY, 'Many boys: <b>boys\'</b>', ['boy\'s'], { from: 'The boys sleds are by the door.', to: 'The boys\' sleds are by the door.' }),
      B('It\'s a sled day!', 'It is a sled day. Fix it.', 'It is: <b>It\'s</b>', ['its'], { from: 'Its a sled day!', to: 'It\'s a sled day!' }),
      P(RIGHTW, '', ['We have twenty-one sleds.', 'We have twenty one sleds.', 'We have twenty-one-sleds.'], 0, 'A number word: <b>twenty-one</b>.', { from: 'We have twenty one sleds.', to: 'We have twenty-one sleds.' }),
      P(RIGHTW, '', ['Rabbi Gold (our rebbe) will come.', 'Rabbi Gold (our rebbe will come.)', 'Rabbi (Gold our rebbe) will come.'], 0, 'Extra facts: <b>(our rebbe)</b>.', { from: 'Rabbi Gold our rebbe will come.', to: 'Rabbi Gold (our rebbe) will come.' }),
      B('Don\'t forget your mittens.', 'Do not forget. Fix it.', 'do not: <b>don\'t</b>', ['dont'], { from: 'Dont forget your mittens.', to: 'Don\'t forget your mittens.' })
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>The dog wagged it\'s tail.</b>',
    opts: ['It\'s means it is. The dog owns it: its.', 'Tail needs a capital letter.', 'Nothing is wrong with it.'], right: 0,
    why: 'The dog owns the tail: <b>The dog wagged its tail.</b>', pay: 'Its!',
    fix: B('The dog wagged its tail.', 'Fix it. Build it.', 'Owns: <b>its</b>, with no \'.', ['it\'s']) },
  mixed: [
    P(RIGHTW, '', ['“Is it time?” Avi asked.', '“Is it time”? Avi asked.', '“Is it time,” Avi asked?'], 0, 'He asks: the question mark goes inside.'),
    P('What goes in the blank?', S('We need ___ sleds and mittens.'), ['a colon', 'a semicolon', 'nothing'], 2, 'No mark right after <b>need</b>.'),
    P('Where does the comma go?', S('No the bus is not here.'), ['after No', 'after bus', 'after not'], 0, 'An opening word: <b>No,</b> the bus is not here.'),
    P('Which word needs a capital?', S('We went to baltimore.'), ['baltimore', 'went', 'to'], 0, 'A place: <b>Baltimore</b>.')
  ],
  check: [
    B('Ezra\'s sled is blue.', 'Ezra owns the sled. Build it.', 'One owner: <b>Ezra\'s</b>', ['Ezras'], { show: S('the sled of Ezra') }),
    B('The boys\' hats are on the shelf.', MANY, 'Many boys: <b>boys\'</b>', ['boy\'s'], { show: S('the hats of the boys') }),
    P(FIT, S('I think ___ going to snow.'), ['it\'s', 'its', 'its\''], 0, 'It is going to snow: <b>it\'s</b>.'),
    W('Who is right?', '<b>We cant go out.</b> What is missing?', ['Avrumi', 'A comma after We.'], ['Binyamin', 'An apostrophe: can\'t.'], 1, 'cannot: <b>can\'t</b>.', { c: ['Yehuda', 'A hyphen: can-t.'] }),
    T('Zeidy is seventy two.', ['seventy', 'two'], HY, 'A number word from 21 to 99: <b>seventy-two</b>.'),
    So(MKSAY, MKS, [['Avi (age twelve) won the game.', 2], ['The snow fell\u2014and fell.', 1], ['eighty-one', 0]], MKWHY),
    B('The children\'s coats are dry.', 'The children own the coats. Build it.', 'Children has no s at the end: <b>children\'s</b>', ['childrens'], { show: S('the coats of the children') }),
    B('It\'s time to go.', 'It is time. Fix it.', 'It is: <b>It\'s</b>', ['its'], { show: S('Its time to go.') }),
    F(FW, ['The sled lost it\'s rope.', 'The sled lost its rope.', 'It\'s a long hill.', 'The hill lost it\'s snow.'], ['The sled lost it\'s rope.', 'The hill lost it\'s snow.'], 'The sled and the hill own them: <b>its</b>, with no \'.'),
    P(MANYO, '', ['the rebbes\' room', 'the rebbe\'s room', 'the rebbes room'], 0, 'Many rebbes: <b>rebbes\'</b>.'),
    P(MEAN, S('They\'re here.'), ['They are here.', 'They were here.', 'Their here.'], 0, '<b>they\'re</b> = they are.')
  ],
  done: { say: 'I can use apostrophes, hyphens, dashes, and parentheses!', pic: '/pics/lang-mech7-red-pen-proof.webp', alt: 'A boy with glasses circles a word on a sale flyer with a red pen while a friend points',
    made: 'The sled day notice, fixed', home: 'Write two things your family owns. Use \'s.' }
});
