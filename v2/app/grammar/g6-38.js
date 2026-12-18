/* v2/app/grammar/g6-38.js: Grammar Level 6, Lesson 38: Quotation marks and italics (MECH.L06.04).
   Seat 3L4. SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule); season: Shvat, winter
   (snow, cocoa, the newsletter). Story: The Winter Newsletter goes on: the boys fix the marks in the report on the Chanukah concert.
   The rules taught, each checked against words that could break it:
   - Quotation marks go around a speaker's exact words. A period or comma goes inside the closing mark (American rule, her book).
   - When the quote asks, the question mark goes inside. A whole sentence that asks about a quote (? outside) is kept out.
   - Not his exact words (said that ..., asked if ...): no marks. Split quotes ("Dov," said Avi, "is late.") are only the hook.
   - Titles: a song, a chapter, a short story in quotation marks; a book, a newspaper, a magazine in italics (slanted letters).
     Poems are kept out (a long poem takes italics). Sefarim names are kept out. Every title is made up (no real book or paper).
   ENGINE: builds show only . ? ! , so the marks are picks and taps; builds are the "no marks" way (Dov said that it was cold.).
   Teach cards keep quote marks (gr-unit.js, 3L4).
   TWO-RIGHT TEST: every choice put in; "said that" builds accept the line without "that" (alt); tworight.js run.
   Who's right?: Binyamin right in Together, Yehuda in the check.
   Builds on: Level 6, Lesson 37 (semicolons and colons). Engine: gr-unit.js (C.per 5, shufPicks). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, So = GR.sort;
var RIGHTW = 'Which one is written right?', WRONG = 'Which one is written wrong?', IN = 'Which words go inside the marks?',
  NOQ = 'Say it with no marks. Build it.', HOW = 'How do you show it?', MK = ['quotation marks', 'italics: slanted letters', 'nothing'],
  NEEDQ = 'Which one needs quotation marks?';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-38', code: 'MECH.L06.04', per: 5, shufPicks: true,
  skill: 'I can use quotation marks and italics.',
  builds: 'Level 6, Lesson 37: semicolons and colons',
  game: { game: 'case', skill: 'MECH.L06.04' },
  alt: { 'Dov said that it was cold.': ['Dov said it was cold.'], 'Avi said that he was cold.': ['Avi said he was cold.'],
    'Ezra said that the bus was late.': ['Ezra said the bus was late.'] },
  photos: [['/pics/lang-mech7-choir-concert.webp', 'A boys\' choir in white shirts sings at a school Chanukah concert while a boy in the front row takes notes'], ['/pics/lang-mech-newsletter-desk.webp', 'A boy with glasses marks a printed newsletter page with a red pen while a friend leans over his shoulder']],
  hook: { label: 'Who said it?', title: 'Who is late?',
    pic: '/pics/lang-mech7-choir-concert.webp', alt: 'A boys\' choir in white shirts sings at a school Chanukah concert while a boy in the front row takes notes',
    pair: [{ text: '<b>Dov said, “Avi is late.”</b> Avi is late.' }, { text: '<b>“Dov,” said Avi, “is late.”</b> Dov is late.' }],
    point: 'Quotation marks show who said which words.',
    lines: ['Dov said, “Avi is late.” Avi is late.', '“Dov,” said Avi, “is late.” Dov is late.'] },
  hookb: P(IN, S('Rabbi Gold said, You sang well.'), ['You sang well.', 'Rabbi Gold said,', 'said, You sang'], 0, 'His exact words: <b>Rabbi Gold said, “You sang well.”</b>', { pay: 'His words!' }),
  warm: [
    P(RIGHTW, '', ['The snow fell; we stayed home.', 'The snow fell, we stayed home.', 'The snow; fell we stayed home.'], 0, 'Two whole sentences, no and: a semicolon.'),
    P('What goes in the blank?', S('We need three things ___ milk, eggs, and jam.'), ['a colon', 'a semicolon', 'nothing'], 0, 'A whole sentence, then a list: a colon.')
  ],
  teach: [
    { label: 'exact words', title: 'Marks go around his exact words', text: 'Dov said, “It is cold.”',
      steps: [['His exact words: <b>It is cold.</b>', [4, 5, 6], 'hA'], ['Marks open and close them. The period goes inside.', [3, 7, 8], 'hB']],
      end: 'His words first? A comma inside: “It is cold,” Dov said.' },
    { label: 'asks and tells', title: 'A question, and words he did not say', text: 'Ezra asked, “Is it snowing?”',
      steps: [['He asks, so the question mark goes inside.', [7], 'hA'], ['The marks open and close his words.', [3, 8], 'hB']],
      end: 'Not his exact words? No marks: Ezra asked if it was snowing.' },
    { label: 'titles', title: 'Short works and long works', vs: 'We read the book <i>Sled Day</i>.', text: 'We sang the song “Shabbos Is Near.”',
      steps: [['A song, a chapter, a short story: quotation marks.', [4, 9], 'hB'], ['A book, a newspaper, a magazine: <i>italics</i>, slanted letters, like sentence 1.', [], 'hA']],
      end: 'When you write by hand, draw a line under a book title.' }
  ],
  we: [
    T('Ezra said, We sold every coat.', ['We', 'sold', 'every', 'coat'], 'Tap the words Ezra said.', 'His exact words: <b>Ezra said, “We sold every coat.”</b>', { hint: 'Which words came out of his mouth?' }),
    P(RIGHTW, '', ['“It is late,” Abba said.', '“It is late.” Abba said.', '“It is late”, Abba said.'], 0, 'His words first: a comma inside the marks.', { hint: 'Where does the comma go?' }),
    P(HOW, S('a book title'), MK, 1, 'A book: <i>italics</i>, slanted letters.', { hint: 'Is a book short or long?' }),
    W('Who is right?', '<b>Dov said that he was hungry.</b> Does it need quotation marks?', ['Binyamin', 'No. They are not his exact words.'], ['Avrumi', 'Yes. Dov is talking.'], 0, 'Said that: not his exact words. No marks.', { c: ['Yehuda', 'Yes. Put marks around he was hungry.'], pay: 'Binyamin got it!' })
  ],
  levels: ['Level 1: his exact words', 'Level 2: questions, and words he did not say', 'Level 3: titles'],
  L1: [
    P(RIGHTW, '', ['Dov said, “It is cold.”', 'Dov said, “It is cold”.', 'Dov “said, It is cold.”'], 0, 'The period goes inside the marks.'),
    T('Abba said, Put on your boots.', ['Put', 'on', 'your', 'boots'], 'Tap the words Abba said.', 'His exact words: <b>Abba said, “Put on your boots.”</b>'),
    P(IN, S('Ezra said, The snow is deep.'), ['The snow is deep.', 'Ezra said,', 'said, The snow'], 0, 'His exact words: <b>Ezra said, “The snow is deep.”</b>'),
    P(WRONG, '', ['“The bus is late”, Dov said.', '“The bus is late,” Dov said.', 'Dov said, “The bus is late.”'], 0, 'The comma goes inside: <b>“The bus is late,” Dov said.</b>'),
    P(NEEDQ, '', ['Avi said, I lost my mitten.', 'Avi said that he lost his mitten.', 'Avi lost his mitten.'], 0, 'His exact words: <b>Avi said, “I lost my mitten.”</b>'),
    P(RIGHTW, '', ['“We won!” the boys shouted.', '“We won”! the boys shouted.', 'We won! “the boys shouted.”'], 0, 'The ! is part of his words: it goes inside.')
  ],
  L2: [
    P(RIGHTW, '', ['Ezra asked, “Is it snowing?”', 'Ezra asked, “Is it snowing”?', 'Ezra asked, “is it snowing?”'], 0, 'He asks: the question mark goes inside.'),
    P(WRONG, '', ['Dov said that “he was cold.”', 'Dov said that he was cold.', 'Dov said, “I am cold.”'], 0, 'Said that: not his exact words. No marks.'),
    B('Dov said that it was cold.', NOQ, 'Not his exact words: no marks.', [], { show: S('Dov said, “It is cold.”') }),
    P(HOW, S('Rabbi Gold said that we sang well.'), MK, 2, 'Said that: not his exact words. No marks.'),
    P(RIGHTW, '', ['“Can I help?” Eli asked.', '“Can I help”? Eli asked.', '“Can I help,” Eli asked?'], 0, 'He asks: the question mark goes inside.'),
    P(NEEDQ, '', ['Abba asked, Who wants cocoa?', 'Abba asked who wanted cocoa.', 'Abba made cocoa.'], 0, 'His exact words: <b>Abba asked, “Who wants cocoa?”</b>')
  ],
  L3: [
    P(HOW, S('a song title'), MK, 0, 'A song is short: quotation marks.'),
    P(RIGHTW, '', ['We read the chapter “The First Snow.”', 'We read the chapter The First Snow.', 'We read the chapter “The First Snow”.'], 0, 'A chapter: quotation marks, the period inside.'),
    So('Marks or italics?', ['quotation marks', 'italics'], [['a song', 0], ['a chapter', 0], ['a short story', 0], ['a book', 1], ['a newspaper', 1], ['a magazine', 1]], 'Short works: <b>marks</b>. Long works: <b>italics</b>.'),
    P(RIGHTW, '', ['Dov reads <i>The Glen Avenue News</i>.', 'Dov reads “The Glen Avenue News”.', 'Dov reads the glen avenue news.'], 0, 'A newspaper: <i>italics</i>.'),
    P(HOW, S('a magazine name'), MK, 1, 'A magazine is long: <i>italics</i>.'),
    P(WRONG, '', ['We sang <i>Shabbos Is Near</i>.', 'We sang “Shabbos Is Near.”', 'We read the book <i>Sled Day</i>.'], 0, 'A song is short: marks, not italics.')
  ],
  big: { label: 'Fix the concert report', pic: '/pics/lang-mech7-choir-concert.webp', alt: 'A boys\' choir in white shirts sings at a school Chanukah concert while a boy in the front row takes notes',
    lines: ['<b>The report on the concert is missing marks:</b>', 'Rabbi Gold said, The boys sang well. We sang Shabbos Is Near. Did you like it? Avi asked. Dov said that he was proud. Read more in the book Songs of Winter.'],
    steps: [
      P(IN, '', ['The boys sang well.', 'Gold said, The boys', 'sang well.'], 0, 'His exact words: <b>The boys sang well.</b>', { from: 'Rabbi Gold said, The boys sang well.', to: 'Rabbi Gold said, “The boys sang well.”' }),
      P('How do you show the song title?', '', MK, 0, 'A song: quotation marks.', { from: 'We sang Shabbos Is Near.', to: 'We sang “Shabbos Is Near.”' }),
      P(RIGHTW, '', ['“Did you like it?” Avi asked.', '“Did you like it”? Avi asked.', '“Did you like it,” Avi asked?'], 0, 'He asks: the question mark goes inside.', { from: 'Did you like it? Avi asked.', to: '“Did you like it?” Avi asked.' }),
      P(HOW, '', MK, 2, 'Said that: not his exact words. No marks.', { from: 'Dov said that he was proud.', to: 'Dov said that he was proud.' }),
      P('How do you show the book title?', '', MK, 1, 'A book: <i>italics</i>.', { from: 'Read more in the book Songs of Winter.', to: 'Read more in the book <i>Songs of Winter</i>.' })
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>Avi said, “I am cold”.</b>',
    opts: ['The period goes inside the marks.', 'Cold needs a capital letter.', 'Nothing is wrong with it.'], right: 0,
    why: 'The period goes inside: <b>Avi said, “I am cold.”</b>', pay: 'Inside!',
    fix: B('Avi said that he was cold.', NOQ, 'Not his exact words: no marks.', [], { show: S('Avi said, “I am cold.”') }) },
  mixed: [
    P(RIGHTW, '', ['Pack two things: a hat and gloves.', 'Pack: two things a hat and gloves.', 'Pack two things; a hat and gloves.'], 0, 'A whole sentence, then a colon, then the list.'),
    P('Where does the comma go?', S('Well the snow is deep.'), ['after Well', 'after snow', 'after is'], 0, 'An opening word: <b>Well,</b> the snow is deep.'),
    P('Which word needs a capital?', S('We read the book on monday.'), ['monday', 'book', 'read'], 0, 'A day: <b>Monday</b>.'),
    P('Which verb fits?', S('Everyone ___ a coat.'), ['needs', 'need', 'needing'], 0, 'Everyone is one: <b>needs</b>.')
  ],
  check: [
    P(RIGHTW, '', ['Eli said, “The cocoa is hot.”', 'Eli said, “The cocoa is hot”.', 'Eli said, The cocoa is “hot.”'], 0, 'Marks around all his words, the period inside.'),
    T('Zeidy said, Come in from the snow.', ['Come', 'in', 'from', 'the', 'snow'], 'Tap the words Zeidy said.', 'His exact words: <b>Zeidy said, “Come in from the snow.”</b>'),
    P(RIGHTW, '', ['“Where is my hat?” Dov asked.', '“Where is my hat”? Dov asked.', '“Where is my hat,” Dov asked?'], 0, 'He asks: the question mark goes inside.'),
    W('Who is right?', '<b>“We won” Avi said.</b> What is missing?', ['Avrumi', 'A period after said.'], ['Yehuda', 'A comma inside the marks.'], 1, 'His words first: a comma inside. <b>“We won,” Avi said.</b>', { c: ['Binyamin', 'A question mark after won.'] }),
    P(HOW, S('a newspaper name'), MK, 1, 'A newspaper is long: <i>italics</i>.'),
    B('Ezra said that the bus was late.', NOQ, 'Not his exact words: no marks.', [], { show: S('Ezra said, “The bus is late.”') }),
    P(HOW, S('a short story title'), MK, 0, 'A short story: quotation marks.'),
    P(WRONG, '', ['Avi said that “he was tired.”', 'Avi said that he was tired.', 'Avi said, “I am tired.”'], 0, 'Said that: not his exact words. No marks.'),
    P(NEEDQ, '', ['Abba said, Bring the sled.', 'Abba said that we should bring the sled.', 'Abba brought the sled.'], 0, 'His exact words: <b>Abba said, “Bring the sled.”</b>'),
    P(RIGHTW, '', ['We read the chapter “The Big Hill.”', 'We read the chapter The Big Hill.', 'We read the chapter “The Big Hill”.'], 0, 'A chapter: quotation marks, the period inside.'),
    P(HOW, S('Rabbi Gold asked if we were ready.'), MK, 2, 'Asked if: not his exact words. No marks.'),
    P(RIGHTW, '', ['“Shabbos is near,” Abba said.', '“Shabbos is near” Abba said.', '“Shabbos is near,” Abba said”.'], 0, 'His words first: a comma inside the marks.')
  ],
  done: { say: 'I can use quotation marks and italics!', pic: '/pics/lang-mech7-choir-concert.webp', alt: 'A boys\' choir in white shirts sings at a school Chanukah concert while a boy in the front row takes notes',
    made: 'The concert report, fixed', home: 'Write one thing Abba said today. Use quotation marks.' }
});
