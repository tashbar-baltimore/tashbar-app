/* v2/app/reading/r8-2.js: Reading Level 8, Lesson 2: Explain a quote and why it matters (RDG.L08.02). Seat RD-BUILD-78.
   SOURCE: her Expressions: Characters chapter shape (canva.md section 4) and the quote "what I gave to tzedakah is truly
   mine" from story 13 of her Our Sages Showed the Way, "The Sealed Letter" (pages 140-145; docs/v2-all/pieces/reading-sages.md),
   retold in our own words: only the part about his list of wealth and Tisha b'Av 1492 (the book's text is not copied).
   It is a story told about Don Yitzchak Abarbanel; the expulsion of 1492 and his leaving his wealth behind are history.
   Kodesh/history: reviewed by a rebbe once live.
   Engine: ../grammar/gr-unit.js as it is (one engine), shaped like r7-1..r8-1.
   Rules taught: quote marks hold a person's exact words; explain a quote: who said it, to whom, what it means in plain words
   (what "that" points to), why he said it, and why it matters (what it teaches, how it comes true later).
   The oops: a reading that the quote means he was poor.
   Story paragraphs he taps have no quote marks (r7-1 note); the quote itself is shown in panels and teach cards only.
   Two-right test: "can be taken or truly his" cards were checked against the quote: houses, fields, gold can be taken;
   tzedakah given, mitzvos, Torah learned stay his. Who's right?: Avrumi (we), Yehuda (L2), Binyamin (check); oops Chaim.
   Builds on: Level 8, Lesson 1 (theme across a long story). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var RT = 'Who\'s right?', TK = 'Can it be taken, or truly his?';
var BINS = ['can be taken', 'truly his'];
var Q = '<b>\u201cThis is what I gave to tzedakah. Only that is truly mine. Everything else, the king can take any day.\u201d</b>';
var CH = [
  'Don Yitzchak Abarbanel was the treasurer of the king of Spain. He was wise, and he was very rich.',
  'Some ministers were jealous of him. They told the king that Don Yitzchak was hiding his money.',
  'The king asked him for a list of everything he owned. Don Yitzchak handed him a short list with a small sum.',
  'The king grew angry. Everyone knew Don Yitzchak had houses, fields and gold. Why was the sum so small?',
  'The king was quiet. He saw that Don Yitzchak was not hiding anything. He was counting a different kind of riches.',
  'In 1492, on Tisha b\'Av, the Jews had to leave Spain. Don Yitzchak left his houses, his fields and his gold behind.',
  'But his mitzvos went with him. What he gave to tzedakah was still truly his.'
];
var PIC = '/pics/core-gm-world-chumash.webp', ALT = 'A closed sefer with a blue velvet cover and gold edges';
GRU({
  id: 'rd-r8-2', code: 'RDG.L08.02', game: { game: 'word-tower', skill: 'RDG.L08.02' }, shufPicks: true, per: 5,
  grower: { label: 'Quote card', slots: 40 },
  skill: 'I can explain a quote and why it matters.',
  builds: 'Level 8, Lesson 1: theme across a long story',
  photos: [[PIC, ALT], ['/pics/brown-cardboard-box.webp', 'A stack of boxes with lids']],
  hook: { label: 'The Short List', title: 'Explain a quote', pic: PIC, alt: ALT,
    lines: ['<b>The Short List</b>', 'A rich man writes a very small sum.', 'Today: explain what a person said.'] },
  hookb: P('Why write such a small sum?', CH[2], ['He counts something else.', 'He forgot how to count big numbers.', 'He has no money at all.'], 0, 'He is counting <b>something else</b>. Read on to see what.', { pay: 'Read on to find out!' }),
  warm: [
    P('Which is a theme?', '', ['Good can come from bad.', 'a ship at sea', 'the old city of Cordoba in Spain'], 0, 'A lesson for life: <b>good can come from bad</b>.'),
    P('Where does a theme show?', '', ['in many parts of the story', 'only in the title', 'only in the very last line of it'], 0, 'A theme shows up <b>in many parts</b>.')
  ],
  teach: [
    { label: 'exact words', title: 'Quote marks hold his words', text: '\u201cOnly that is truly mine.\u201d', marks: true,
      steps: [['Quote marks show <b>his exact words</b>.', [0, 7], 'hB'], ['Who said it? <b>Don Yitzchak</b>, to the king.', [], 'hA']],
      end: 'First find who said it, and to whom.' },
    { label: 'what it means', title: 'Say it in plain words', text: 'Only that is truly mine.',
      steps: [['<b>that</b> = what he gave to tzedakah.', [1], 'hD'], ['<b>truly mine</b> = no one can take it away.', [3, 4], 'hA']],
      end: 'Say the quote in your own plain words.' },
    { label: 'why it matters', title: 'Why does it matter?', text: 'In 1492 he lost his gold but kept his mitzvos.',
      steps: [['He lost <b>his gold</b>.', [3, 4, 5], 'hB'], ['But he <b>kept his mitzvos</b>. The quote came true.', [7, 8, 9], 'hA']],
      end: 'A quote matters when it teaches, or comes true later.' }
  ],
  we: [
    P('Who said these words?', Q, ['Don Yitzchak', 'the king', 'the ministers'], 0, 'He answered the king: <b>Don Yitzchak</b>.', { hint: 'Who handed the king a list?' }),
    T(CH[1], ['jealous'], 'How did the ministers feel? Tap the word.', 'They were <b>jealous</b> of him.', { hint: 'Read the first sentence.' }),
    So(TK, BINS, [['his houses', 0], ['the tzedakah he gave', 1], ['his gold', 0], ['his mitzvos', 1]], 'Can be taken: <b>houses, gold</b>. Truly his: <b>tzedakah, mitzvos</b>.', { hint: 'Could the king take it?' }),
    W(RT, 'What does the quote mean?', ['Avrumi', 'Money can be taken. Tzedakah you gave stays yours.'], ['Naftali', 'He wanted the king to take his gold.'], 0, 'Avrumi says it in plain words: <b>tzedakah stays yours</b>.', { c: ['Chaim', 'He was poor.'], hint: 'What does that point to?', pay: 'Avrumi explained it!' })
  ],
  levels: ['Level 1: whose words', 'Level 2: The Short List', 'Level 3: why it matters'],
  L1: [
    P('Who said it?', 'Abba smiled and said, <b>\u201cA job done well is its own prize.\u201d</b>', ['Abba', 'the boy', 'the rebbe'], 0, 'The words after said: <b>Abba</b>.'),
    P('What do quote marks show?', '', ['a person\u2019s exact words', 'the name of the book', 'where a chapter comes to an end'], 0, 'Quote marks hold <b>exact words</b>.'),
    P('What does it mean?', '<b>\u201cA job done well is its own prize.\u201d</b>', ['Doing it well is the reward.', 'You get money for every job.', 'Jobs are not fun at all.'], 0, 'In plain words: <b>doing it well is the reward</b>.'),
    T('The rebbe said that a kind word costs nothing.', ['kind', 'word'], 'What costs nothing? Tap 2 words.', 'A <b>kind word</b> costs nothing.'),
    P('What does the rebbe mean?', 'The rebbe said that a kind word costs nothing.', ['Be kind. It is easy to give.', 'Words are cheap to buy in a store.', 'Do not talk in class.'], 0, 'In plain words: <b>be kind, it is easy to give</b>.'),
    So(TK, BINS, [['a new bike', 0], ['a chessed he did', 1], ['a nice coat', 0], ['Torah he learned', 1]], 'Can be taken: <b>a bike, a coat</b>. Truly his: <b>chessed, Torah</b>.'),
    P('To explain a quote, what comes first?', '', ['who said it, and to whom', 'how long it is', 'what page of the book it is on'], 0, 'First: <b>who said it, and to whom</b>.')
  ],
  L2: [
    T(CH[0], ['treasurer'], 'What was his job? Tap the word.', 'He was the king\u2019s <b>treasurer</b>.'),
    T(CH[1], ['hiding'], 'What did they say he was doing? Tap the word.', 'They said he was <b>hiding</b> his money.'),
    T(CH[2], ['small', 'sum'], 'What did his list show? Tap 2 words.', 'A short list with a <b>small sum</b>.'),
    T(CH[3], ['angry'], 'How did the king feel? Tap the word.', 'The king grew <b>angry</b>.'),
    W(RT, 'Why did Don Yitzchak say it?', ['Yehuda', 'To show the king what riches he counted.'], ['Chaim', 'To make the ministers laugh.'], 0, 'Yehuda sees why: he counted <b>a different kind of riches</b>.', { c: ['Avrumi', 'To ask for more gold.'], pay: 'Yehuda saw why!' }),
    T(CH[4], ['different'], 'What kind of riches? Tap the word.', 'He counted a <b>different</b> kind of riches.'),
    P('What does that point to in the quote?', Q, ['what he gave to tzedakah', 'the king\u2019s gold', 'the ministers who were jealous of him'], 0, '<b>That</b> = what he gave to tzedakah.')
  ],
  L3: [
    T(CH[5], ['behind'], 'What did he do with his gold? Tap the word.', 'He left it all <b>behind</b>.'),
    T(CH[6], ['went', 'with'], 'What did his mitzvos do? Tap 2 words.', 'His mitzvos <b>went with</b> him.'),
    P('How did the quote come true?', CH[5] + ' ' + CH[6], ['He lost his gold, but his tzedakah stayed his.', 'The king gave him more gold and two more houses.', 'He hid his gold in Spain.'], 0, 'Just as he said: <b>gold was taken, tzedakah stayed</b>.'),
    So(TK, BINS, [['his fields', 0], ['his mitzvos', 1], ['his houses', 0], ['the tzedakah he gave', 1]], 'Left in Spain: <b>fields, houses</b>. Went with him: <b>mitzvos, tzedakah</b>.'),
    P('What does the quote teach us?', '', ['What you give stays yours.', 'Keep all of your money hidden away.', 'Kings are always angry.'], 0, 'The lesson: <b>what you give stays yours</b>.'),
    B('Tzedakah you give is truly yours.', 'Build the lesson.', 'In plain words: <b>tzedakah you give is truly yours</b>.', ['gold']),
    P('Why does this quote matter?', '', ['It came true, and it teaches us.', 'It is very short and easy to read aloud.', 'A king said it to a minister.'], 0, 'It <b>came true in 1492</b>, and it teaches a lesson for life.')
  ],
  big: { label: 'My quote card', pic: PIC, alt: ALT,
    lines: ['<b>Make a quote card.</b>', 'Who, what it means, why it matters.'],
    steps: [
      P('Who said it, and to whom?', Q, ['Don Yitzchak, to the king', 'the king, to Don Yitzchak', 'a minister, to the king'], 0, '<b>Don Yitzchak</b> said it <b>to the king</b>.', { to: 'Who: Don Yitzchak, to the king.' }),
      T(CH[3], ['houses', 'fields'], 'What did he own? Tap 2 words.', 'He had <b>houses, fields</b> and gold.', { to: 'He had houses, fields and gold.' }),
      P('What does it mean?', Q, ['Tzedakah given can never be taken.', 'He has no money left at all, not even a coin.', 'The king may keep his list.'], 0, 'In plain words: <b>tzedakah given can never be taken</b>.', { to: 'It means: tzedakah given can never be taken.' }),
      T(CH[5], ['leave', 'Spain'], 'What happened in 1492? Tap 2 words.', 'The Jews had to <b>leave Spain</b>.', { to: 'In 1492 he had to leave Spain.' }),
      P('Why does it matter?', CH[6], ['It came true: his mitzvos went with him.', 'He wrote a very long list of all his gold.', 'The king was quiet.'], 0, 'It <b>came true</b>.', { to: 'It matters: it came true.' })
    ] },
  oops: { who: 'Chaim', say: 'Chaim explained the quote. What went wrong?', wrote: 'Chaim writes: <b>The quote means Don Yitzchak was poor.</b>',
    opts: ['He was rich. He counted only tzedakah as his.', 'The quote is really from the king, not from him.', 'Poor is spelled wrong.'], right: 0,
    why: 'He had houses, fields and gold. He said <b>only tzedakah is truly his</b>.', pay: 'Now it is explained!',
    fix: B('Only his tzedakah is truly his.', 'Fix it. Build what it means.', 'In plain words: <b>only his tzedakah is truly his</b>.', ['poor'], { show: fixit('The quote means Don Yitzchak was poor.') }) },
  mixed: [
    P('Which is a topic?', '', ['captives', 'Good can come from bad.', 'Do not give up.'], 0, 'A word or two: <b>captives</b>.'),
    P('Which question word fits?', 'Answer: <b>in 1492</b>', ['When', 'Who', 'Where'], 0, 'A time: <b>When</b>.'),
    P('What does a summary keep?', '', ['the big points', 'every small detail', 'only the title'], 0, 'A summary keeps <b>the big points</b>.'),
    P('Who speaks?', '<b>THE KING:</b> <i>(holding the list)</i> Why is this so small?', ['the king', 'Don Yitzchak', 'a minister'], 0, 'The name before the words: <b>THE KING</b>.')
  ],
  check: [
    P('Who said these words?', Q, ['Don Yitzchak', 'a jealous minister', 'the king'], 0, '<b>Don Yitzchak</b> said them to the king.'),
    T(CH[0], ['wise'], 'What was he besides rich? Tap the word.', 'He was <b>wise</b>, and very rich.'),
    T(CH[2], ['everything'], 'What should the list show? Tap the word.', 'A list of <b>everything</b> he owned.'),
    So(TK, BINS, [['his gold', 0], ['his mitzvos', 1], ['his fields', 0], ['the tzedakah he gave', 1]], 'Can be taken: <b>gold, fields</b>. Truly his: <b>mitzvos, tzedakah</b>.'),
    W(RT, 'What does the quote mean?', ['Binyamin', 'What you give to tzedakah stays yours.'], ['Yehuda', 'Kings take all the money.'], 0, 'Binyamin says it plainly: <b>what you give stays yours</b>.', { c: ['Naftali', 'He hid his gold well.'] }),
    T(CH[4], ['quiet'], 'How was the king after? Tap the word.', 'The king was <b>quiet</b>.'),
    P('What does that point to?', Q, ['what he gave to tzedakah', 'the list of his houses and fields', 'the king\u2019s land'], 0, '<b>That</b> = what he gave to tzedakah.'),
    P('How did the quote come true?', CH[5] + ' ' + CH[6], ['His gold stayed, but tzedakah went with him.', 'He kept all his houses, fields and gold in Spain.', 'The king came with him.'], 0, 'His gold stayed in Spain. <b>His tzedakah went with him.</b>'),
    P('When did the Jews leave Spain?', CH[5], ['on Tisha b\u2019Av, 1492', 'on Purim, 1492', 'on Shabbos, 1592'], 0, '<b>On Tisha b\u2019Av, 1492</b>.'),
    P('What do quote marks show?', '', ['a person\u2019s exact words', 'the title of a story', 'a hard word'], 0, 'Quote marks hold <b>exact words</b>.'),
    P('What does the quote teach?', '', ['What you give stays yours.', 'Count all of your gold every single day.', 'Never write a list.'], 0, 'The lesson: <b>what you give stays yours</b>.'),
    P('Why does the quote matter?', '', ['It came true and teaches a lesson.', 'It has a hard word in it that we can learn.', 'It is the first line.'], 0, 'It <b>came true</b>, and it teaches us.')
  ],
  done: { say: 'I can explain a quote!', pic: PIC, alt: ALT,
    made: 'My quote card', home: 'Ask someone at home for a saying they love. What does it mean? Why does it matter?' }
});
